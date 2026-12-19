<!--
Source: 26-agent-engineering.html
Title: 26. AI Cost Optimization & LLM Gateways | AI Study | TechToday
Description: Why the AI bill is high and how to cut it: token billing, agent context re-sending, prefill/decode/KV cache, telemetry, LLM gateway, prompt caching, and cost vs quality.
-->

# 26. AI Cost Optimization — Foundations (Agent Engineering) — Conceptual Revision Guide

A concept-first revision guide for `10-agent-engineering` (by Shivank Agrawal). Prices are from the lesson's pricing boards and change often; re-check live pages.

> **Core Mental Model:** *Bill = input tokens × input price + output tokens × output price.* Every optimisation shrinks one of those four numbers. Measure first, then fix the one or two biggest features.

---

## Index

1. [Big Picture](#big-picture)
2. [1. How AI Is Billed](#1-how-ai-is-billed)
3. [2. Why One Question Costs 125× More](#2-why-one-question-costs-125-more)
4. [3. Inside the Model: Prefill, Decode, KV Cache](#3-inside-the-model-prefill-decode-kv-cache)
5. [4. Telemetry: What to Record](#4-telemetry-what-to-record)
6. [5. LLM Gateway](#5-llm-gateway)
7. [6. Where to Optimise First](#6-where-to-optimise-first)
8. [7. Prompt Caching](#7-prompt-caching)
9. [8. Cost vs Quality](#8-cost-vs-quality)
10. [Cheat Sheet and Key Numbers](#cheat-sheet-and-key-numbers)
11. [Quick Self-Check Questions](#quick-self-check-questions)

---

## Big Picture

```mermaid
flowchart LR
    APP["Apps / agents"] --> GW["LLM gateway (LiteLLM)<br/>virtual keys, budgets, PII masking,<br/>caching, routing, fallback"]
    GW --> P1["OpenAI"]
    GW --> P2["Anthropic"]
    GW -.->|"usage + latency + tags"| EV[("Raw events<br/>warehouse")]
    GW -.-> MET["Metrics<br/>Prometheus / Datadog"]
    GW -.-> TR["Traces<br/>Langfuse"]
```

---

## 1. How AI Is Billed

1. Prices are quoted **per 1M tokens**; output is usually **5–6×** input.
2. Token ≈ 4 characters ≈ ¾ word; 1M tokens ≈ 750K words. Non-English text, code, JSON, IDs and emojis tokenise poorly.
3. Hidden **reasoning tokens** are billed as output.
4. Cached input has its own, cheaper rate.
5. Same traffic (1,000 chats × 2,000 in / 300 out) ranges from **$0.78 (gpt-5.4-nano)** to **$17.50 (Claude Opus 4.8)**: model choice is the biggest lever.

```python
cost = in_tokens * PRICE_IN / 1e6 + out_tokens * PRICE_OUT / 1e6
```

## 2. Why One Question Costs 125× More

1. A 17-token question becomes ~11,900 input tokens: system prompt (~675) + tool definitions (~150) + memory (~1,000) + RAG chunks (~2,500) + history.
2. Agents call the model several times and **re-send the whole context each call**. A tool call is output once, then input on every later call.
3. Real figures: $0.000516 bare vs $0.0646 agent (125×); 100K such questions/day ≈ $193,950/month.
4. History re-sending is quadratic: 10 turns × 500 tokens pays for 27,500 tokens for 5,000 new (5.5×).
5. Always cap agent steps and `max_tokens`.

## 3. Inside the Model: Prefill, Decode, KV Cache

```mermaid
flowchart LR
    T["Tokenize"] --> E["Embedding lookup"] --> A["Attention (Q,K,V)"] --> F["Feed-forward"]
    F -->|"repeat 70-100 layers"| A
    F --> N["Pick next token"] -->|"append, loop"| T
```

1. **Prefill:** whole prompt processed in parallel; compute-bound; sets **TTFT**.
2. **Decode:** one token per pass; memory-bound; sets **TPS/TPOT**. This is why output costs more.
3. 70B params × 2 bytes = 140 GB (won't fit one 80 GB H100). Math per token 0.14 ms vs weight read 42 ms (~300×) → ~24 tokens/s for one user; batching shares each weight read.
4. **KV cache** stores K and V of past tokens: ~320 KB/token for a 70B-style model; 128K context ≈ 42 GB. This is why long context is priced higher.
5. Attention work grows quadratically with context; past ~100K tokens it dominates.
6. Multi-head attention splits the vector (d = M/H) so more heads don't cost more.

## 4. Telemetry: What to Record

1. **Metrics** (is something wrong now?), **logs** (what happened in a call?), **traces** (where did time and money go for one request?). Traces matter most for agents.
2. Minimum viable event: **Entity** (timestamp, request_id, trace_id, provider, model), **Attribution** (user, app, version, feature, tenant, session), **Metered** (input/output/cached/reasoning, cost), **Performance** (TTFT, TPS, latency), **Outcome** (status, finish reason, retries, feedback).
3. Tag feature and team from **day one**; missing tags can't be added later.
4. Usage fields differ: OpenAI `prompt_tokens`/`cached_tokens` (cached is *part of* prompt); Anthropic `input_tokens` counts only tokens **after the last cache point**, so add `cache_read_input_tokens` and `cache_creation_input_tokens`; reasoning is already inside output.
5. Day-one alerts: daily spend vs budget (80%), p95 tokens/request, error/retry rate, cache hit rate.

## 5. LLM Gateway

1. Without: N teams × M providers connections; with: one front door.
2. Gives: key custody (virtual keys), budgets/rate limits, PII redaction, audit logs, telemetry, caching, routing, fallback.
3. Costs: up to ~150 ms latency, single point of failure (run ≥2 copies), large blast radius (version-control config).
4. The gateway never counts tokens: it reads the provider's `usage` block, times the call, and multiplies by a price table.
5. Apps use the plain OpenAI SDK pointed at `http://localhost:4000/v1`; switching models changes only the alias.
6. Rate-limit pain (e.g. 250K TPM shared by 10 agents): attribute, separate virtual keys/quotas, spread load, send fewer tokens, queue/batch.

| If you… | Start with |
| --- | --- |
| learn / self-host | LiteLLM |
| Cloudflare / Vercel | their AI gateway |
| single cloud | native option (Bedrock, Azure AI Foundry) |
| prototype many models | OpenRouter (watch markup) |
| enterprise governance | Kong, Portkey, TrueFoundry |

## 6. Where to Optimise First

1. Group spend by feature → take the top 1–2 → look at input:output ratio.
2. High input:output (e.g. 22:1) = **context problem**: caching, trim history, fewer RAG chunks.
3. Low ratio (e.g. 1:3) = **generation problem**: tighter format, output cap, avoid needless reasoning.
4. Other levers: batch APIs (~50% off for non-urgent work), small models for simple jobs, no LLM at all for trivial tasks.

## 7. Prompt Caching

1. Reuses the **KV state of an exact prompt prefix** (hash of tokens from the start; GPU → DRAM → NVMe; expires after a TTL). Answers are still freshly generated. Response caching (whole answers) is different and riskier.
2. Rules: **stable first, changing last** (tools → system → documents → history → new message); byte-identical prefix (no timestamps/IDs/shuffled tools); ≥1,024 tokens; reuse before TTL.

| Provider | Enable | Cost | Lifetime |
| --- | --- | --- | --- |
| OpenAI | automatic; `prompt_cache_key` | GPT-5.x cached input 0.1× | minutes–hour (GPT-5.6 ≥30 min) |
| Anthropic | `cache_control` | read 0.1×, write 1.25× (5 min) / 2× (1 h) | 5 min / 1 h, refreshed on use |
| Gemini | implicit + explicit objects | 75–90% off; explicit pays storage | 1 h default |
| DeepSeek | automatic, on disk | cheap hits | provider managed |

3. Anthropic 5-min break-even: 1 request −25%, 2 requests 32%, 10 requests 78% saved on the prefix.
4. Measured 8-turn run (Sonnet 4.6, ~10K prefix): input cost $0.243 → $0.060 (−75%); turn 1 +25%; later turns ~9× cheaper; 99% served from cache; latency only −7% (bigger gains at 100K+).
5. Breaking it on purpose: a timestamp at the top zeroes cache reads every turn and adds the write premium each time.
6. Compact the conversation in big, occasional steps; everything before the summary still hits.

## 8. Cost vs Quality

1. Aim for the cheapest system that reaches the *needed* quality.
2. Cheaper per token isn't always cheaper overall: large model 92% resolved at ₹4 → ₹16,000 per 1,000 chats; small model 90% at ₹0.60 → ₹15,600 (only ~2.5% cheaper) once ₹150 human escalations are counted.
3. Every cost decision needs an eval and a business number.

---

## Cheat Sheet and Key Numbers

| Idea | Remember |
| --- | --- |
| Bill | in × price_in + out × price_out (per 1M) |
| Token | ≈ 4 chars ≈ ¾ word |
| Output vs input | 5–6× pricier (decode is memory-bound) |
| Agent input | (system + tools + memory + RAG + history) × number of calls |
| Model size | 70B × 2 bytes = 140 GB |
| KV cache | 2 × layers × KV heads × head dim × bytes per token (~320 KB) |
| Caching | prefix first; ≥1,024 tokens; reads ~0.1×; pays from 2nd request |
| Gateway | keys, budgets, PII, telemetry, caching, routing, fallback |

## How All Building Blocks Connect

Tokens explain the bill → agents multiply tokens through re-sent context → the gateway measures every call once → attribution tags show which feature spends → the diagnosis picks a context fix (caching, trimming) or generation fix (format, caps, smaller model) → evals confirm quality held.

## Quick Self-Check Questions

1. A 20-token question and 40-token answer bills 9,000 input tokens. Name three sources.
   <details><summary>Answer</summary>Any three of: system prompt, tool definitions, saved memory, RAG chunks, conversation history, repeated agent calls.</details>
2. Why is output priced higher than input?
   <details><summary>Answer</summary>Prefill handles the prompt in one parallel pass; decode produces one token per pass and moves all weights from memory each time (memory-bound).</details>
3. You add `Current time: {now}` as the first line of the system prompt. Effect on caching?
   <details><summary>Answer</summary>The prefix never matches, so every request misses (and on Anthropic pays the write premium). Move it to the end.</details>
4. A feature has a 25:1 input:output ratio. What do you try first?
   <details><summary>Answer</summary>Context fixes: prompt caching, history compaction, trimmed tool output, fewer/better RAG chunks.</details>
5. Anthropic reports `input_tokens: 3` for a ~10,000-token prompt. Bug?
   <details><summary>Answer</summary>No. Only tokens after the last cache point are counted; add cache read and creation tokens and price each at its own rate.</details>
6. Why isn't an 85% cheaper model always 85% cheaper overall?
   <details><summary>Answer</summary>Lower quality means more failures escalated to expensive humans or retries; measure total cost per outcome.</details>
