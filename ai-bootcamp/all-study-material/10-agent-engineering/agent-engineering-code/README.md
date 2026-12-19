# Agent Engineering — Lab Code

**by Shivank Agrawal · Future with Shivank**

Runnable companion to Lesson 1 (*Foundations: how AI is billed, measured and first optimised*). Scripts in `concepts/` are offline; scripts in `lab/` call real APIs (expected spend: under $1 with small models).

---

## Folder Map

1. **Concept checks (`concepts/`)** — no API keys needed (only `c1` needs `tiktoken`):
   1. `c1_count_tokens.py` — tokenise a sentence and price 1,000 support chats on five models.
   2. `c2_agent_cost.py` — why one "simple" agent question costs ~125× its visible tokens; quadratic history growth.
   3. `c3_gpu_decode_math.py` — decode is memory-bound (math 0.14 ms vs weight read 42 ms); KV cache size per context length.
   4. `c4_caching_breakeven.py` — Anthropic prompt-caching break-even (1.25× write, 0.1× read) and the measured turn-2 saving.
2. **Gateway + observability lab (`lab/`)**:
   1. `config.yaml` — LiteLLM gateway with two aliases (`mesh-mini`, `mesh-nano`) and the `langfuse_otel` callback.
   2. `01_record_event.py` — builds the "minimum viable event" (entity, attribution, metered, performance, outcome) for one OpenAI call.
   3. `02_workload.py` — sends 5 prompts to both aliases through the gateway with `session_id` and `tags` metadata for Langfuse.
   4. `03_openai_prompt_cache.py` — confirms OpenAI prefix caching via `cached_tokens` (needs a ≥1,024-token stable prefix).
   5. `04_anthropic_cache_experiment.py` — same multi-turn chat with and without `cache_control`; `--break` adds a timestamp at the top to show the cache breaking.

## Setup

```bash
cd ai-bootcamp/all-study-material/10-agent-engineering/agent-engineering-code
uv venv
uv pip install -r requirements.txt
cp .env.example .env        # then fill in your keys (never commit .env)
```

## Run

```bash
# Offline concept checks
uv run python concepts/c2_agent_cost.py

# Lab: start the gateway (terminal 1)
set -a; source .env; set +a
uv run litellm --config lab/config.yaml          # http://localhost:4000

# Lab: checkpoint, then send traffic (terminal 2)
curl http://localhost:4000/v1/models -H "Authorization: Bearer sk-mesh-lab-1234"
uv run python lab/02_workload.py
```

Give Langfuse 30–60 seconds, then inspect traces, raw events, metrics and logs (filter by tag `lab1`). `01_record_event.py`, `03_…` and `04_…` call the providers directly and only need the provider keys.

## Notes

1. Model names and prices follow the lesson's pricing boards; check live pricing pages before budgeting.
2. The caching scripts use synthetic repeated text as the stable prefix; the lesson's recorded run used a real ~10K-token prefix (system prompt + 12 tools + policy document).
3. Keep keys in environment variables only; `.gitignore` excludes `.env`.
