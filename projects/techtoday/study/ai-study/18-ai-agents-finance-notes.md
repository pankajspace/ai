<!--
Source: 18-ai-agents-finance-notes.html
Title: 18. AI Agents in Finance & NPS Analyst | AI Study | TechToday
Description: Deterministic financial tools, analyst workflows, compliance guardrails, and the NPS Analyst in a Box architecture.
-->

# 18. AI Agents in Finance & NPS Analyst in a Box

A fast, conceptual revision guide for `02-ai-agents-finance-notes`. Focused on building trustworthy, auditable AI agents in financial services — covering model selection, financial ratio literacy, working and episodic memory, reasoning and verification loops, sequential JSON pipelines, and a multi-agent NPS analytics capstone with deterministic fact-checking.

## Table of Contents

1. [Finance Domain Foundations & Model Selection](#1-finance-domain-foundations-model-selection)
2. [Structured Outputs, Knowledge Cutoffs & Live Financial Tools](#2-structured-outputs-knowledge-cutoffs-live-financial-tools)
3. [Working Memory, Episodic Memory & Context Upkeep](#3-working-memory-episodic-memory-context-upkeep)
4. [Reasoning Patterns, Evaluator–Optimizer Loops & Guardrails](#4-reasoning-patterns-evaluatoroptimizer-loops-guardrails)
5. [Sequential Multi-Agent Pipelines & JSON Contracts](#5-sequential-multi-agent-pipelines-json-contracts)
6. [Capstone Architecture: NPS Analyst in a Box](#6-capstone-architecture-nps-analyst-in-a-box)
7. [How All Building Blocks Connect](#7-how-all-building-blocks-connect)
8. [Quick Self-Check Questions](#8-quick-self-check-questions)
---

<a id="1-finance-domain-foundations-model-selection"></a>

## 1. Finance Domain Foundations & Model Selection

**Reference file:** `Project - AI Agents in Finance.html` *(Sections 1.1–1.3, 1.5–1.6)*

### Concept

General-purpose agent patterns only become bank-ready when paired with financial domain literacy and strict data-governance discipline. In finance, choosing a model or adaptation strategy is driven by **data sensitivity first** and **reasoning depth second**, not by picking the largest frontier model for every job.

### Key Mental Models

1. **Core finance vocabulary you must recognize**:
   1. **Earnings & performance**: **Revenue** (top line), **Net income** (bottom line after costs, interest, and tax), **EPS** (`net income ÷ shares`), **Net profit margin** (`net income ÷ revenue`), **Guidance** (management's forward forecast), **YoY** (year-over-year comparison), and **Fiscal quarter** (company-specific accounting calendar).
   2. **Market data**: **Ticker** (e.g., `AAPL`, `NVDA`), **OHLCV** (Open, High, Low, Close, Volume), **Sentiment** (positive, negative, neutral), and **Portfolio Manager (PM)** (the decision-maker who needs concise, evidence-backed briefs).
2. **Two-axis model selection ("Cashier vs. Auditor")**:
   1. **Axis 1 — Data sensitivity**: Closed APIs (GPT, Claude, Gemini) offer peak capability, but prompts leave the bank. Self-hosted open-weights models (Llama, Mistral, Gemma, GPT-OSS) keep confidential client data in-house at the cost of GPU and ops overhead.
   2. **Axis 2 — Reasoning depth**: Fast non-reasoning models ("cashiers") handle high-volume, simple tasks like intraday summaries or sentiment tagging; reasoning models ("auditors") spend extra hidden steps for multi-quarter analysis or complex trade-offs.
3. **Classifiers vs. generative finance models**:
   1. **Specialized classifiers** (`FinBERT`, `SEC-BERT`) take a sentence or filing and output a label plus confidence score at high speed and tiny cost — they cannot write summaries, but often beat giant chat models on high-volume tagging (e.g., 50,000 public headlines per hour).
   2. **Generative / instruction-tuned finance models** (`FinGPT`, `InvestLM`, `FinLlama`, `FinMA`, `BloombergGPT`) and embedded platform assistants (Claude for Financial Services, FactSet Mercury, LSEG Workspace AI, CoCounsel, AlphaSense) handle Q&A, synthesis, and filings analysis.
   3. **Finance benchmarks ("exam papers")**: `Financial PhraseBank` (headline sentiment), `FinQA` (numerical reasoning over statements), `ECTSum` (earnings-call summaries), and `FiQA` (aspect-based Q&A and sentiment).
4. **Prompting vs. fine-tuning vs. tools/RAG**:
   1. Use **zero-shot** for simple tasks, **few-shot** (e.g., 3 labeled headlines) for house style, and **Chain-of-Thought (CoT)** when arithmetic or multi-step logic is required (e.g., comparing profit margins across two years).
   2. **Fine-tuning is rarely the first move in finance** because markets move weekly (retaining goes stale fast), client records cannot be uploaded to external sandboxes, decisions depend on live market signals, and bank data is messy.
   3. **Decision rule**:
      1. Stable house style or narrow high-volume classification → fine-tuning or a small specialized classifier.
      2. Fresh facts (prices, news, ratios) → **live data tools**.
      3. Private bank documents → **RAG**.
      4. Multi-step analysis, checks, and decisions → **agents with tools and memory**.

### Trade-Offs & Pitfalls

1. **The 100-example few-shot wall**: Putting 3 examples in a prompt is cheap and effective; putting 100 examples bloats every request's token cost, slows latency, and crowds the context window — switch to retrieval or fine-tuning instead.
2. **Profit up ≠ healthier business**: If revenue grows faster than net income, the net profit margin shrinks. Always check ratios, not just raw dollar increases.

---

### Code Reference

**Deterministic Financial Tool vs. LLM Math** (`finance_tools.py`)

```python
from pydantic import BaseModel, Field

# Strict Pydantic schema guarantees downstream dashboards and risk checks receive
# typed floats rather than unparsed prose from an LLM.
class PortfolioMetrics(BaseModel):
    total_value: float
    cagr_pct: float
    sharpe_ratio: float

def compute_cagr(start_val: float, end_val: float, years: float) -> float:
    """Never let an LLM do arithmetic — delegate to a verified Python tool."""
    # Guard against division-by-zero or negative bases before exponentiation,
    # surfacing a clear validation error instead of a NaN or complex number.
    if start_val <= 0 or years <= 0:
        raise ValueError("start_val and years must be positive")
    # Compound Annual Growth Rate: ((V_end / V_start) ** (1 / n) - 1) * 100
    return round(((end_val / start_val) ** (1 / years) - 1) * 100, 2)
    # -> for (100_000, 161_051, 5): ((1.61051) ** 0.2 - 1) * 100 -> 10.0
```

**Usage & Sample Output:**

```text
from finance_tools import PortfolioMetrics, compute_cagr

cagr = compute_cagr(start_val=100_000, end_val=161_051, years=5)
metrics = PortfolioMetrics(total_value=161_051.0, cagr_pct=cagr, sharpe_ratio=1.42)
print(metrics.model_dump())
# {'total_value': 161051.0, 'cagr_pct': 10.0, 'sharpe_ratio': 1.42}
```

---

<a id="2-structured-outputs-knowledge-cutoffs-live-financial-tools"></a>

## 2. Structured Outputs, Knowledge Cutoffs & Live Financial Tools

**Reference file:** `Project - AI Agents in Finance.html` *(Labs 1A, 1B, 1C, 2A & Section 2.1)*

### Concept

A standalone LLM is both **frozen in time** (knowledge cutoff) and **unpredictable in formatting**. In finance, stale data is wrong data, and loosely formatted text breaks downstream dashboards. Reliable finance agents pair **strict output contracts** with **live deterministic data tools** — while remembering that the LLM's *interpretation* of real numbers still needs human-grade scrutiny.

### Key Mental Models

1. **"Valid JSON" is not "usable JSON" (Lab 1A)**:
   1. Asking three models (GPT-4.1-mini, Gemini 2.5 Flash, Llama 3.1 8B) for JSON with `revenue` and `eps` produces valid JSON from all three — yet one returns `98700000000` (a number) while others return `"$98.7B (+6% YoY)"` (a string), crashing dashboard code like `summary["revenue"] > 90e9`.
   2. **Fix**: Specify exact key names, data types, and units in the contract (e.g., `revenue_usd: number`, `revenue_growth_yoy_pct: number`), or enforce a strict schema via structured outputs (`output_type` / JSON Schema).
2. **Stale is wrong — live tools & freshness checks (Labs 1B & 1C)**:
   1. Asking a plain LLM for "the latest NVIDIA news or price" yields either training-cutoff history (e.g., June 2024) or a polite refusal.
   2. Wrapping a Python data fetcher (`yfinance`) with `@function_tool` exposes a **"menu card"** (function name, docstring, type hints) to the LLM. The LLM autonomously translates `"Nvidia"` into ticker `"NVDA"`, calls the tool, and reads the live result.
   3. **Freshness lie detector**: Asking for both the price *and* the date lets you verify instantly whether the answer came from the live tool or stale training memory.
3. **The three financial ratio families (Section 2.1 & Lab 2A)**:
   1. **Profitability** (*how efficiently it earns*): Gross margin, Operating margin, Net profit margin, ROA (`net income ÷ total assets`), ROE (`net income ÷ shareholders' equity`).
   2. **Valuation** (*is the price tag fair?*): P/E, P/B, P/CF / P/FCF, EV/EBITDA, EV/Sales.
   3. **Liquidity** (*can it pay bills due this year?*): Current ratio, Quick ratio, Cash ratio, Working capital.
4. **Defensive tool design (Lab 2A)**:
   1. When pulling dozens of ratios from a financial API (`Finance Toolkit` / FMP), filter with safe intersection (`ratios.index.intersection(desired_names)`) so a missing or renamed metric never crashes the tool with a `KeyError`.
   2. Anchor the current year in the prompt (e.g., *"knowing that we are in 2026"*) so the agent selects the true most recent fiscal year instead of its training cutoff year.

### Trade-Offs & Pitfalls

1. **Tools make numbers trustworthy; interpretation is still the LLM's**:
   1. **The denominator trap**: Apple's ~171% ROE and ~55× P/B look extreme, not because of an API bug, but because heavy share buybacks shrank shareholders' equity (the denominator).
   2. **Shallow textbook readings**: An LLM seeing Apple's current ratio of `0.89` (< 1.0) will often warn of "potential liquidity issues," missing that Apple generates massive operating cash flow and holds large long-term investments. Always prompt for peer and historical comparisons.
2. **Model size still affects analytical depth**: Small 8B open models can extract surface facts into JSON, whereas larger models synthesize drivers, margins, and strategic context more deeply.

---

### Code Reference

**Structured Financial Filing Extraction** (`filing_extractor.py`)

```python
from openai import OpenAI
from pydantic import BaseModel

# Requiring source_citations alongside numeric fields makes every extracted figure
# auditable against the original SEC 10-K/10-Q paragraph.
class EarningsSummary(BaseModel):
    ticker: str
    revenue_usd_m: float
    yoy_growth_pct: float
    key_risks: list[str]
    source_citations: list[str]

client = OpenAI()
# beta.chat.completions.parse() uses constrained Structured Outputs so the response
# is guaranteed to match EarningsSummary; temperature=0 maximizes extraction repeatability.
resp = client.beta.chat.completions.parse(
    model="gpt-4o-mini",
    temperature=0,
    messages=[
        {"role": "system", "content": "Extract metrics strictly from the provided 10-K excerpt."},
        {"role": "user", "content": filing_excerpt},
    ],
    response_format=EarningsSummary,
)
# .parsed returns a validated EarningsSummary instance directly (no manual json.loads).
summary: EarningsSummary = resp.choices[0].message.parsed
# -> EarningsSummary(ticker='ACME', revenue_usd_m=4250.0, yoy_growth_pct=12.4,
# ->   key_risks=['FX headwinds in EMEA markets', ...],
# ->   source_citations=["Item 7, MD&A p. 42: 'FY2025 revenue rose 12.4% YoY...'"])
```

**Usage & Sample Output:**

```text
# Given a 10-K excerpt for ACME Corp reporting $4,250M revenue (+12.4% YoY):
print(summary.model_dump_json(indent=2))
{
  "ticker": "ACME",
  "revenue_usd_m": 4250.0,
  "yoy_growth_pct": 12.4,
  "key_risks": [
    "FX headwinds in EMEA markets",
    "Customer concentration among top 3 enterprise clients"
  ],
  "source_citations": [
    "Item 7, MD&A p. 42: 'FY2025 revenue rose 12.4% YoY to $4,250 million.'"
  ]
}
```

---

<a id="3-working-memory-episodic-memory-context-upkeep"></a>

## 3. Working Memory, Episodic Memory & Context Upkeep

**Reference file:** `Project - AI Agents in Finance.html` *(Labs 2B, 2C & Section 2.8)*

### Concept

Portfolio advisory is never a one-shot query: an agent must remember what the client said two minutes ago (**working memory**), recall what happened in similar market regimes months ago (**episodic memory**), respect house rules (**semantic memory**), and follow standard operating checklists (**procedural memory**) — all without bloating the context window or violating client suitability rules.

### How Working & Episodic Memory Flow (Labs 2B & 2C)

<!-- diagram:m18-d1 -->
**Figure 1: Working Session & Episodic Memory Lifecycle — FINANCE MEMORY**

*SQLiteSession preserves multi-turn portfolio state within Day 1, while end-of-day JSON reflections feed ChromaDB so future sessions recall past market regimes as guidance rather than rigid rules.*

```mermaid
flowchart TD
    subgraph TOP["DAY 1 — WORKING MEMORY TO EPISODIC JOURNAL"]
        direction LR
        T0["SQLiteSession"]
        T1["End-of-Day Reflect"]
        T2["ChromaDB Archive"]
        T0 --> T1
        T1 --> T2
    end
    subgraph BOT["DAY 2 — REGIME-AWARE PORTFOLIO REBALANCING"]
        direction LR
        B0["New Market Query"]
        B1["Rebalancing Agent"]
        B2["Auditable Advice"]
        B0 --> B1
        B1 --> B2
    end
    T2 -.->|"Top episode injected as guidance, not a rule"| B1
```
<!-- /diagram:m18-d1 -->

### Key Mental Models

1. **Four memory types in a bank**:
   1. **Working memory**: Today's desk notepad (`SQLiteSession`) holding the current allocation, constraints, and multi-turn chat. Without passing the same session on Turn 2, the agent loses the 70/20/10 starting point and cannot size trades — in finance, forgetting turn 1 causes a wrong trade.
   2. **Episodic memory**: An end-of-day journal capturing past sessions, especially `portfolio_allocation_trajectory` (how allocations moved under each market regime), filed in a persistent vector store (`ChromaDB`) sorted by meaning rather than date.
   3. **Semantic memory**: Static rulebooks and facts (e.g., max 35% per sector, min 30% in defensive sectors like Healthcare and Utilities, allowed order types).
   4. **Procedural memory**: Bank SOP checklists (fetch ratios → check sentiment → check sector exposure → compare to targets → write risk notes), kept under strict controls so agents do not learn bad habits.
2. **Guidance, not strict rules**: Past episodes may come from a different market regime (e.g., high-volatility declining market vs. low-volatility bullish market). Injecting retrieved memories as *guidance* lets the agent carry forward client risk preferences without blindly repeating outdated trades.
3. **Context & memory upkeep (Section 2.8)**:
   1. **Selective context**: Feed only current allocation, recent volatility, relevant past episodes, and active tool schemas — never ten years of raw trade logs.
   2. **Threshold flushing & overflow handling**: Frameworks like `LlamaIndex` flush short-term chat past a token threshold into three long-term blocks (static facts, extracted facts, vector history), while `CrewAI` either summarizes or halts on overflow.
   3. **Hierarchical summaries & forgetting curves**: Compress detailed chats → daily summaries → overall profile, and let unused one-off trivia fade while frequently recalled preferences strengthen on each recall.

### Trade-Offs & Pitfalls

1. **Compliance rule on client profiles**: Never let memory frameworks infer hidden personality traits or moods. Financial suitability rules require client preferences to be **explicit, sourced, and correctable** (e.g., *"max 35% per sector, set by client on 12 Oct"*).
2. **Two common implementation traps**:
   1. **Curly-brace escaping**: When using `.format(conversation=...)` on a prompt template containing a JSON schema example, double the literal braces (`{{` / `}}`) so Python does not mistake JSON keys for format slots.
   2. **Chroma query shape & IDs**: `collection.query(...)` returns nested lists (`['documents'][query_index][rank_index]`), so `[0][0]` means *first query, best match*. Always generate unique IDs per session (or use `upsert`) so new memories are not silently skipped.

---

### Code Reference

**Multi-Agent Financial Research Router** (`finance_router.py`)

```python
def route_query(intent: str, query: str, tools: dict) -> dict:
    """Route live prices to market APIs, filings to RAG, math to Python."""
    # Explicit intent-based dispatch keeps each data modality on its strongest engine:
    # live quotes never come from stale RAG chunks, and math never comes from LLM guessing.
    if intent == "market_price":
        return tools["market_api"](query)
    if intent == "sec_filing":
        return tools["filing_rag"](query, top_k=5)
    if intent == "portfolio_calc":
        return tools["python_calc"](query)
    # Fail closed on unsupported intents (e.g., tax advice or unverified speculation)
    # to satisfy financial compliance boundaries.
    return {"refusal": "Query outside supported financial scope."}
```

**Usage & Sample Output:**

```text
tools = {
    "market_api": lambda q: {"ticker": q, "price": 228.45, "source": "live_quote"},
    "filing_rag": lambda q, top_k=5: {"matches": top_k, "top_hit": "10-K Item 1A Risk Factors"},
    "python_calc": lambda q: {"result": 10.0, "unit": "cagr_pct"},
}

print(route_query("market_price", "AAPL", tools))
# {'ticker': 'AAPL', 'price': 228.45, 'source': 'live_quote'}

print(route_query("crypto_tip", "Which coin will 10x?", tools))
# {'refusal': 'Query outside supported financial scope.'}
```

---

<a id="4-reasoning-patterns-evaluatoroptimizer-loops-guardrails"></a>

## 4. Reasoning Patterns, Evaluator–Optimizer Loops & Guardrails

**Reference file:** `Project - AI Agents in Finance.html` *(Section 2.5 & Lab 2E)*

### Concept

High-stakes financial workflows cannot rely on a single unverified LLM pass. Production systems combine **structured planning**, **deterministic computation**, **visible reasoning traces**, **multi-path voting** for ambiguous calls, **evaluator–optimizer verification loops**, and **multi-layer guardrails**.

### How the Evaluator–Optimizer News Loop Works (Lab 2E)

<!-- diagram:m18-d2 -->
**Figure 2: Evaluator–Optimizer Loop & 4-Layer Risk Guardrails — RISK GUARDRAILS**

*A typed Evaluator–Optimizer loop with a hard retry ceiling verifies freshness and links, surrounded by input, tool, task, and output guardrails that block restricted tickers and ungrounded claims.*

```mermaid
flowchart LR
    S0["Input Scope Gate: • Reject out-of-scope · • Dynamic date window"]
    S1["Searcher + Python: • Live Web/Market API · • Python exact math"]
    S2["Typed Evaluator: • Fresh-eyes outline · • Literal pass/fail"]
    S3["Compliance Gate: • Blocks guarantees · • Requires citations"]
    S0 --> S1
    S1 --> S2
    S2 --> S3
    S2 -.->|"unsuccessful + feedback (<= max_iteration)"| S1
```
<!-- /diagram:m18-d2 -->

### Key Mental Models

1. **Five planning patterns on a trading desk**:
   1. **Plan-then-execute**: Write the full plan upfront, then execute in order (e.g., trend detection via 20-day moving average).
   2. **Plan-and-execute**: Act, inspect results, and dynamically insert new steps (e.g., spotting a debt jump triggers a cash-flow quality check).
   3. **Hierarchical**: Break a high-level goal ("cut portfolio volatility") into sub-plans (rebalance equities, shorten bond duration, hedge currency) and concrete trades.
   4. **Planning + ReAct**: Each plan step runs its own Think → Act → Observe loop.
   5. **Planning + reflection**: Critique the plan *before* fetching data (e.g., catching a missing cash-flow check early).
2. **Workflow engineering (LLM vs. code)**: Not every step in a plan should use an LLM. Let the LLM plan and explain, and let plain Python compute arithmetic (like rolling moving averages) — cheaper, faster, and guaranteed exact.
3. **Auditable ReAct & graceful tool errors (Lab 2D, LlamaIndex)**:
   1. Streaming `Thought → Action → Observation` steps creates an inspectable audit trail for compliance ("why did the system say that?").
   2. Returning a structured error dict (e.g., `{"error": "No data found..."}`) instead of raising an exception lets a ReAct agent read the error and retry with a corrected ticker.
4. **Self-consistency for ambiguous calls**: For high-stakes judgments (e.g., an earnings beat with falling margins and a CEO departure), run the same CoT prompt multiple times (e.g., 5 paths) with `temperature=1.0` and take the majority vote so one brittle reasoning path cannot dominate.
5. **Typed evaluator forms & retry caps (Lab 2E)**:
   1. Enforcing an `output_type` dataclass with `Literal["successful", "unsuccessful"]` turns the judge into a strict tick-box form so Python control flow never parses ambiguous prose.
   2. Always enforce a `max_iteration` cap — an unbounded loop between two LLMs can burn tokens indefinitely. Note the off-by-one nuance: checking `nbr_iterations > max_iteration` with `max_iteration = 4` allows **5 total runs** (1 initial try + 4 retries).
6. **Four guardrail layers in finance**:
   1. **Input guardrails**: Reject out-of-scope requests before wasting tokens (e.g., asking a fundamentals agent for a 5-year price chart).
   2. **Output guardrails**: Block leaks of another client's name or account details before the user sees the reply.
   3. **Tool guardrails**: Validate tickers and block restricted-list stocks before calling an external API.
   4. **Task guardrails**: Verify intermediate JSON batons contain valid numbers/fields before passing them to the next agent.

### Trade-Offs & Pitfalls

1. **Self-consistency cost**: 5 reasoning paths cost 5× the tokens — reserve it for decisions that matter, not routine headline tagging.
2. **Stale date-window baking**: Interpolating `today_date` and `two_days_ago` into agent instructions via f-strings at initialization time goes stale if a notebook or server stays running overnight; compute dates dynamically per run in production.

---

### Code Reference

**Compliance & Advice Guardrail Check** (`compliance_guard.py`)

```python
# Hard-coded blocklist catches high-liability advisory language before an answer
# ever reaches the end user (defense-in-depth alongside system-prompt rules).
FORBIDDEN_PHRASES = ("guaranteed return", "buy now", "risk-free profit")

def check_compliance(draft_answer: str, citations: list[str]) -> tuple[bool, str]:
    # Case-insensitive scan prevents trivial casing bypasses ("BUY NOW").
    lower = draft_answer.lower()
    if any(p in lower for p in FORBIDDEN_PHRASES):
        return False, "Blocked: contains prohibited investment guarantee language."
    # Grounding gate: every financial claim must trace back to at least one verified filing.
    if not citations:
        return False, "Blocked: financial claim requires at least one filing citation."
    return True, draft_answer
```

**Usage & Sample Output:**

```text
from compliance_guard import check_compliance

print(check_compliance("This fund offers a guaranteed return of 15%.", ["10-K p.12"]))
# (False, 'Blocked: contains prohibited investment guarantee language.')

print(check_compliance("Revenue grew 12.4% YoY in FY2025.", []))
# (False, 'Blocked: financial claim requires at least one filing citation.')

print(check_compliance("Revenue grew 12.4% YoY in FY2025.", ["10-K Item 7 p.42"]))
# (True, 'Revenue grew 12.4% YoY in FY2025.')
```

---

<a id="5-sequential-multi-agent-pipelines-json-contracts"></a>

## 5. Sequential Multi-Agent Pipelines & JSON Contracts

**Reference file:** `Project - AI Agents in Finance.html` *(Lab 2F)*

### Concept

When producing an investment memo (`BUY / HOLD / SELL`), cramming data fetching, ratio interpretation, and final decision-making into one monolithic prompt makes it hard to audit where an error crept in. Splitting the workflow into a **sequential relay race** of single-purpose agents connected by **strict JSON contracts** isolates facts from opinions and makes every step inspectable.

### How the Relay Pipeline Works (Lab 2F)

```text
Ticker ("AAPL")
    │
    ▼
[1. Fundamental Retrieval Agent]  ── tools: get_company_fundamentals (profitability + valuation)
    │  JSON baton: { ticker, fundamentals }   (STRICTLY factual — NO interpretation)
    ▼
[2. Fundamental Analysis Agent]   ── no tools (interprets baton only)
    │  JSON baton: { ticker, fundamentals, analysis: { Profitability, valuation, risks } }
    ▼
[3. Decision Agent]               ── no tools (decides from analysis baton only)
    │
    ▼
Final JSON: { ticker, stance: "BUY|HOLD|SELL", summary: { reasons[3], watchlist[3] } }
```

### Key Mental Models

1. **Strict separation of concerns**:
   1. **Agent 1 (Retrieval)** fetches only the needed ratio families (profitability + valuation, omitting liquidity to keep context focused) and is forbidden from interpreting.
   2. **Agent 2 (Analysis)** rates profitability (`strong|neutral|weak`) and valuation (`cheap|fair|expensive`), cites short evidence, lists 2–3 risks, and **carries raw `fundamentals` forward** so downstream agents can still verify the numbers.
   3. **Agent 3 (Decision)** synthesizes a `BUY`, `HOLD`, or `SELL` stance (e.g., strong business + expensive valuation → `HOLD`), backed by 3 grounded reasons and a **3-item watchlist**.
2. **Why the watchlist matters most to a PM**: Listing concrete tripwires that would flip the stance (e.g., *"net profit margin drops below 25%"* or *"P/E compresses"*) turns a static opinion into an actionable monitoring rule.
3. **Fixed vocabularies simplify hand-offs**: Constraining ratings and stances to fixed enums (`BUY|HOLD|SELL`) keeps each downstream agent's logic clean and testable.

### Trade-Offs & Pitfalls

1. **Knowledge leakage ("spotting the leak")**: Even with strict instructions, an analysis agent may sneak ungrounded claims from general training knowledge into `risks` (e.g., *"market competition impacting future growth"* when no ratio mentions competition). In regulated memos, explicitly require every risk to cite an input metric — or ground it with retrieved industry reports.
2. **Prompt-only JSON is fragile**: Describing JSON in instructions can break if a model wraps output in markdown code fences. In production, enforce the contract with `output_type` (Pydantic/dataclass) or validate the baton with a task guardrail before the next agent runs.

---

### Code Reference

**NPS Analyst in a Box — Feedback Rubric Scoring** (`nps_analyst.py`)

```python
from pydantic import BaseModel, Field

# Structured rubric schema forces the LLM to classify each customer verbatim into
# consistent dimensions (sentiment, theme, root cause, fix) for reliable aggregation.
class FeedbackTag(BaseModel):
    sentiment: str = Field(description="promoter | passive | detractor")
    theme: str = Field(description="e.g. onboarding, fees, support, mobile_ux")
    root_cause: str
    actionable_fix: str

def compute_nps(scores: list[int]) -> float:
    # Standard Net Promoter Score formula: %Promoters (9–10) minus %Detractors (0–6);
    # Passives (7–8) remain in the denominator but contribute 0 to the numerator.
    promoters = sum(1 for s in scores if s >= 9)
    # -> for [10, 9, 8, 5, 9, 3, 10, 7]: 4  (scores: 10, 9, 9, 10)
    detractors = sum(1 for s in scores if s <= 6)
    # -> 2  (scores: 5, 3; passives 8 and 7 stay in len(scores)=8)
    return round(((promoters - detractors) / len(scores)) * 100, 1)
    # -> round(((4 - 2) / 8) * 100, 1) = 25.0
```

**Usage & Sample Output:**

```text
from nps_analyst import FeedbackTag, compute_nps

print("NPS:", compute_nps([10, 9, 8, 5, 9, 3, 10, 7]))
# NPS: 25.0

tag = FeedbackTag(
    sentiment="detractor",
    theme="onboarding",
    root_cause="KYC document upload timed out twice on mobile",
    actionable_fix="Add resumable uploads and client-side image compression",
)
print(tag.model_dump())
# {'sentiment': 'detractor', 'theme': 'onboarding', 'root_cause': 'KYC document upload timed out twice on mobile', 'actionable_fix': 'Add resumable uploads and client-side image compression'}
```

---

<a id="6-capstone-architecture-nps-analyst-in-a-box"></a>

## 6. Capstone Architecture: NPS Analyst in a Box

**Reference file:** `Project - NPS Analyst in a Box.html`

### Concept

The capstone applies the multi-agent finance blueprint to a bank's internal customer experience problem: turning 600 quarterly Net Promoter Score (NPS) survey responses (with 536 free-text comments) into a CEO-ready one-page brief that explains **how bad the drop is**, **why it happened**, **how much revenue is at risk**, and **what to fix first vs. who to call back this week** — with every number computed and verified by plain Python.

### How the 3-Phase Team & Code Auditor Work

<!-- diagram:m18-d3 -->
**Figure 3: NPS Analyst in a Box & Deterministic Code Auditor — CAPSTONE**

*Parallel specialist agents connect survey comments to financial churn exposure, while fact_check.py deterministically recomputes every metric, sign, and ₹ lakh figure before CEO delivery.*

```mermaid
flowchart LR
    E["Orchestrator"] --> H["Python Tool Hands"]
    H --> B0["ScoreAnalystAgent"]
    B0 --> S["Writer + Auditor"]
    H --> B1["VoiceOfCustomer"]
    B1 --> S["Writer + Auditor"]
    H --> B2["ChurnRisk & Plan"]
    B2 --> S["Writer + Auditor"]
```
<!-- /diagram:m18-d3 -->

### Key Mental Models

1. **Just-enough NPS math & statistical honesty**:
   1. **Three buckets (0–10 scale)**: **Promoters** (9–10), **Passives** (7–8), **Detractors** (0–6 — note how harsh the scale is: a 6 is a detractor).
   2. **Formula**: `NPS = % promoters − % detractors` (passives stay in the denominator). NPS ranges from `−100` to `+100` and is **a score, never a percentage** (write `+18.5`, not `18.5%`).
   3. **Small groups wobble**: Attach a 95% margin of error to every segment NPS. Flag any segment with `< 30` responses as `low_sample` and forbid agents from crowning it "best" or "worst."
2. **Connecting CX to finance ("NPS is a money number")**:
   1. **Expected loss formula**: `revenue at risk = Σ (customer's annual revenue × assumed annual churn probability)`, using explicit house assumptions in `config.py` (e.g., Promoter `3%`, Passive `10%`, Detractor `25%`).
   2. **Loud ≠ expensive**: The complaint with the highest headcount (e.g., Savings/Card app OTP failures) may represent far less annual revenue than a handful of unhappy Wealth customers (e.g., unexplained advisory fees). Therefore, the brief must rank fixes **two ways** — by **NPS points recovered** and by **₹ lakh saved** — and prioritize immediate high-value callbacks separately from product fixes.
   3. **Unit hygiene**: Report monetary values in **₹ lakh** (`1 lakh = ₹1,00,000`) from Python tools so the LLM never miscounts zeros.
3. **Hands, Brains, Manager, and Auditor**:
   1. **Hands (Tools)**: Plain pandas/Python functions (`survey_tools.py`, `theme_tools.py`, `whatif_tools.py`) that are unit-testable without an LLM and never crash on bad input.
   2. **Brains (5 Specialists)**: Decide where to drill down, interpret customer comments, connect themes to money, and explain trade-offs.
   3. **Manager (`OrchestratorAgent`)**: Delegates to specialists via `.as_tool()` across three phases (parallel analysis → dependent planning → synthesis) without doing the analysis itself.
   4. **Auditor (`fact_check.py`)**: Deterministic Python code that re-computes headline numbers and verifies the final brief quotes them accurately with correct signs and units — turning a probabilistic demo into something safe to hand to a CEO.
4. **The three hidden stories & skeptical data analysis**:
   1. What caused the NPS drop from `+32` (July) to `−6.5` (September).
   2. Where the revenue at risk actually concentrates (loudest complaint vs. most expensive segment).
   3. **Data-quality traps**: Detecting score–comment mismatches (e.g., a customer who enters `0` but writes *"Excellent service, love it!"* — likely reversing the scale). A disciplined analyst **flags the anomaly and reports the alternative NPS**, without silently altering the official headline score.

### Trade-Offs & Pitfalls

1. **Hidden assumptions break trust**: Churn probabilities (`3% / 10% / 25%`) are illustrative assumptions, not observed facts. Echoing them in every tool payload and printing them under `DATA CAVEATS` makes them transparent and challengeable.
2. **Why agents instead of a 20-line pandas script?**: Pandas computes the score instantly, but agents add value in reading hundreds of unstructured comments, choosing follow-up slices dynamically, linking themes to revenue impact, and synthesizing an executive brief — while keeping all arithmetic strictly inside Python.
3. **Deterministic verification vs. LLM-only checks**: Keyword-based theme rules are fast and reproducible, while stretch upgrades like LLM theme tagging (`Literal[...]` + CSV cache), label-aware fact-checking, or retry guardrails (sending failed briefs back to the writer at most twice) push reliability even further.

---

---

<a id="7-how-all-building-blocks-connect"></a>

## 7. How All Building Blocks Connect

This module progresses from single-call finance basics to a full, auditable multi-agent system:

1. **Governance & Domain Grounding (Section 1)**: Start by picking the right model for data sensitivity and reasoning depth, and use live tools rather than stale training weights or premature fine-tuning.
2. **Trustworthy Data & Contracts (Labs 1A–1C, 2A)**: Enforce typed schemas (`output_type` / explicit units) and wrap financial APIs in defensive `@function_tool` functions — while applying ratio literacy to catch shallow LLM interpretations.
3. **Continuity & Learning (Labs 2B–2C, Section 2.8)**: Add `SQLiteSession` for within-chat working memory and persistent `ChromaDB` journals for cross-session episodic memory, keeping client profiles explicit and compliance-friendly.
4. **Reliability & Auditability (Section 2.5, Labs 2D–2F)**: Combine workflow engineering (code for math, LLM for reasoning), streamed ReAct traces, self-consistency voting, bounded Evaluator–Optimizer loops, four guardrail layers, and sequential JSON-baton pipelines.
5. **Production Blueprint (NPS Analyst in a Box)**: Synthesizes every pattern into a 3-phase orchestrated team (`parallel analysis → dependent planning → synthesis`) governed by the golden rule of financial AI: **code computes, agents reason, and deterministic code audits the final output**.

---

---

<a id="8-quick-self-check-questions"></a>

## 8. Quick Self-Check Questions


1. **When selecting an LLM for a financial institution, why must you evaluate data sensitivity before reasoning depth?**
   - **A.** Reasoning models are always open-weights and self-hosted, whereas non-reasoning models are only available via closed APIs.
   - **B.** Evaluating reasoning depth first violates SEC benchmark rules on `Financial PhraseBank` and `FinQA`.
   - **C.** If confidential client or transaction data cannot legally leave the bank's infrastructure, hosted closed APIs are immediately ruled out regardless of capability—forcing self-hosted open-weights models first, then sizing for reasoning depth.
   - **D.** Data sensitivity determines whether you can use Chain-of-Thought prompting, which is prohibited on closed cloud APIs.
   - **Answer:** **C** — In banking, data governance is a hard gate. If prompts cannot leave the bank's perimeter, closed cloud APIs (GPT, Claude, Gemini) are off the table regardless of benchmark scores; you start with self-hosted open-weights models and then choose fast 'cashier' vs. deeper 'auditor' reasoning tiers.
2. **In Lab 1A, why is receiving 'valid JSON' from an LLM insufficient for a production financial dashboard?**
   - **A.** Different models can emit valid JSON with formatted strings like `"$98.7B (+6% YoY)"` instead of typed numbers in a fixed unit (`98700000000`), crashing numeric comparisons like `summary["revenue"] > 90e9` unless a strict schema (`output_type` / JSON Schema) is enforced.
   - **B.** JSON parsers in Python cannot deserialize floating-point numbers larger than one billion without Pydantic.
   - **C.** Valid JSON strips out all fiscal quarter timestamps unless the prompt uses at least 100 few-shot examples.
   - **D.** Closed APIs refuse to return JSON when `temperature=0` is set.
   - **Answer:** **A** — Valid JSON syntax does not guarantee consistent keys, types, or units. One model may return a raw integer while another returns a human-formatted string, breaking downstream code. Enforce explicit field names, numeric types, and units via structured outputs (`output_type` / Pydantic).
3. **Apple's ROE is roughly `171%` and its current ratio is roughly `0.89`. What critical lesson do these two ratios teach builders of financial AI agents?**
   - **A.** Live market APIs like `yfinance` and Financial Modeling Prep frequently invert numerators and denominators and should be replaced by LLM training memory.
   - **B.** Any company with a current ratio below `1.0` should automatically receive a `SELL` rating from the Decision Agent.
   - **C.** Ratios above `100%` indicate a `KeyError` in pandas and must be clamped to `100%` inside the Python tool.
   - **D.** Tools guarantee accurate numbers, not accurate interpretations: heavy share buybacks shrank Apple's equity denominator (inflating ROE), and massive operating cash flow makes a sub-1.0 current ratio deliberate rather than distressed.
   - **Answer:** **D** — Live tools prevent hallucinated numbers, but an LLM can still give shallow textbook interpretations. Understanding ratio denominators, business models, and prompting for peer and historical comparisons is essential to avoid false liquidity warnings.
4. **What breaks in a multi-turn portfolio rebalancing chat if you forget to pass the same `SQLiteSession` object on Turn 2?**
   - **A.** ChromaDB automatically deletes all historical episodic memories for that client.
   - **B.** Each agent run is stateless, so without the session re-sending Turn 1, the agent loses the client's starting allocation (e.g., 70/20/10) and cannot accurately size the required buy/sell trades.
   - **C.** The OpenAI SDK raises an unhandled `KeyError` on the Pydantic `PortfolioMetrics` schema.
   - **D.** The compliance guardrail blocks the response because `SQLiteSession` is required to store filing citations.
   - **Answer:** **B** — Working memory (`SQLiteSession`) acts as today's desk notepad. Because LLM calls are stateless, omitting the session on Turn 2 drops the starting portfolio weights and constraints established on Turn 1, leading to wrong trade sizing.
5. **Why are episodic memories retrieved from `ChromaDB` injected into a portfolio rebalancing prompt as 'guidance, not strict rules'?**
   - **A.** Vector databases cannot store exact numerical portfolio weights without rounding errors.
   - **B.** Financial regulations prohibit using any prior session history when advising an existing client.
   - **C.** Market regimes change (e.g., high-volatility declining yesterday vs. low-volatility bullish today), so the agent should carry forward client preferences and lessons learned without blindly repeating outdated trades.
   - **D.** Treating retrieved episodes as strict rules disables the `compute_cagr` Python tool.
   - **Answer:** **C** — Past allocation trajectories happened under specific market conditions. Injecting retrieved episodes as guidance preserves client risk preferences and domain lessons while allowing the agent to adapt to the current market regime.
6. **In the Evaluator–Optimizer news verification loop (Lab 2E), why must the evaluator use a strict `output_type` (such as `Literal["successful", "unsuccessful"]`) together with a `max_iteration` cap?**
   - **A.** A typed output gives Python a deterministic pass/fail branch without parsing ambiguous prose, and a hard retry cap stops two LLMs from looping and burning tokens indefinitely.
   - **B.** Using `Literal` forces the evaluator to call `yfinance` directly, and `max_iteration` sets the HTTP timeout in seconds.
   - **C.** Typed outputs allow the evaluator to bypass input guardrails, while `max_iteration` guarantees zero hallucinated links on the first attempt.
   - **D.** Python cannot run a `while` loop around an LLM call unless the response is serialized as a `Literal` enum.
   - **Answer:** **A** — A strict typed dataclass turns the judge into a reliable tick-box form for Python control flow, while `max_iteration` prevents runaway token burn when two LLMs repeatedly critique and revise.
7. **In the NPS Analyst in a Box capstone, why does the executive brief rank fixes in two separate ways (NPS points recovered vs. `₹ lakh` saved) and run `fact_check.py` after the LLM writer?**
   - **A.** Ranking two ways is required to satisfy ChromaDB indexing rules, and `fact_check.py` translates the brief from JSON into HTML.
   - **B.** Because the loudest complaint by headcount is always the most expensive one, and `fact_check.py` uses a second LLM to rewrite the tone for the CEO.
   - **C.** Ranking two ways hides low-sample segments from the CEO, and `fact_check.py` adjusts anomalous survey scores automatically before publishing.
   - **D.** Because the loudest complaint by headcount is often not the most expensive by revenue (`loud != expensive`), and running a deterministic Python auditor after the writer guarantees every headline number, sign, and unit matches the underlying data.
   - **Answer:** **D** — A high-volume complaint (e.g., Savings/Card app OTP failures) can represent far less annual revenue at risk than a few unhappy Wealth clients. Ranking both ways highlights both volume and money impact, and deterministic `fact_check.py` verifies every number, sign, and `₹ lakh` unit before CEO delivery.
8. **A bank needs to tag 50,000 public financial news headlines per hour with sentiment labels and also wants an assistant to answer questions about live stock prices and private loan policies. Which combination best follows the module's adaptation decision rule?**
   - **A.** Fine-tune a single frontier reasoning model nightly on all 50,000 headlines, live prices, and private loan PDFs.
   - **B.** Use a fast specialized classifier (`FinBERT`) for high-volume headline tagging, live data tools for fresh prices, and RAG for private bank policies.
   - **C.** Include 100 labeled few-shot examples in every prompt to a reasoning model so it handles all three workloads identically.
   - **D.** Use zero-shot prompting on a general chat model without tools, relying on its training cutoff for prices and policies.
   - **Answer:** **B** — Specialized classifiers like `FinBERT` beat giant chat models on speed and cost for narrow high-volume tagging; live tools supply fresh prices; RAG handles private bank documents; and fine-tuning is rarely the first move because markets change weekly. Also, 100 few-shot examples hit the token/context wall.
9. **In `finance_tools.py` and `filing_extractor.py`, how do deterministic tools and structured extraction work together to make financial outputs auditable?**
   - **A.** Python functions like `compute_cagr` handle exact arithmetic with input validation (avoiding LLM math errors), while `client.beta.chat.completions.parse(..., response_format=EarningsSummary, temperature=0)` enforces typed fields plus `source_citations`.
   - **B.** The LLM computes CAGR inline inside a markdown table while `compute_cagr` parses the prose using regular expressions.
   - **C.** Setting `temperature=1.0` in `filing_extractor.py` ensures the model invents missing `source_citations` whenever a 10-K excerpt is incomplete.
   - **D.** `EarningsSummary` omits numeric types and stores all metrics as free-text strings so dashboards can display currency symbols directly.
   - **Answer:** **A** — Never let an LLM do financial arithmetic—delegate calculations like CAGR to verified Python tools with bounds checks (`start_val <= 0 or years <= 0`). For 10-K extraction, constrained Structured Outputs at `temperature=0` with mandatory `source_citations` make every figure typed and traceable.
10. **What compliance rule governs client preference profiles in financial memory systems, and what Python/ChromaDB pitfall must you handle when querying `collection.query(...)`?**
   - **A.** Memory frameworks should automatically infer hidden client risk moods from tone, and `collection.query(...)` returns a flat dictionary keyed by date.
   - **B.** Client preferences must be stored inside the system prompt only, and `collection.query(...)` automatically deduplicates identical IDs by overwriting them.
   - **C.** Client preferences should be overwritten silently every night without timestamps, and `collection.query(...)` returns a single string requiring no indexing.
   - **D.** Suitability rules require client preferences to be explicit, sourced, and correctable (never inferred personality traits); `collection.query(...)` returns nested lists (`['documents'][0][0]` for first query, best match) and requires unique IDs or `upsert` so new memories aren't skipped.
   - **Answer:** **D** — Financial suitability compliance forbids inferring hidden personality traits or moods—preferences must be explicit, sourced, and correctable. In ChromaDB, results are nested by `[query_index][rank_index]`, and reusing IDs with `add` silently skips new entries unless you generate unique IDs or use `upsert`.
11. **For an ambiguous, high-stakes call (e.g., an earnings beat paired with shrinking margins and a CEO departure), how does self-consistency help, and what off-by-one detail applies to `nbr_iterations > max_iteration` with `max_iteration = 4`?**
   - **A.** Self-consistency runs once at `temperature=0` to guarantee determinism, and `max_iteration = 4` allows 3 total runs.
   - **B.** Self-consistency averages five different stock tickers, and `max_iteration = 4` allows exactly 4 total runs including the initial attempt.
   - **C.** Self-consistency runs the same CoT prompt multiple times (e.g., 5 paths at `temperature=1.0`) and takes the majority vote so one brittle path doesn't dominate; `nbr_iterations > max_iteration` with `max_iteration = 4` allows 5 total runs (1 initial + 4 retries).
   - **D.** Self-consistency eliminates token overhead by caching one reasoning chain, and `max_iteration = 4` disables the evaluator after the first retry.
   - **Answer:** **C** — Self-consistency trades 5x token cost for higher reliability on ambiguous high-stakes calls by sampling diverse reasoning paths (`temperature=1.0`) and taking the majority vote. Checking `nbr_iterations > 4` after incrementing allows 1 initial run plus 4 retries (5 total).
12. **How do the four guardrail layers in financial agents divide responsibility, and what does `check_compliance` in `compliance_guard.py` enforce?**
   - **A.** Input guardrails validate JSON batons between agents, while `check_compliance` verifies stock ticker symbols before calling `yfinance`.
   - **B.** Input guardrails reject out-of-scope requests, Tool guardrails block restricted-list tickers, Task guardrails validate intermediate JSON batons, and Output guardrails prevent leaks; `check_compliance` blocks prohibited guarantee phrases (case-insensitively) and requires non-empty filing citations.
   - **C.** Output guardrails are the only layer needed in finance because `check_compliance` automatically blocks restricted tickers and fixes malformed JSON batons.
   - **D.** Task guardrails redact client names from final replies, while `check_compliance` permits guarantee language as long as one citation is present.
   - **Answer:** **B** — Defense-in-depth separates Input (scope), Tool (ticker/restricted-list), Task (intermediate JSON baton integrity), and Output (leak/policy) guardrails. `check_compliance` provides a deterministic output check that rejects prohibited phrases like `"guaranteed return"` (lowercased) and refuses uncited claims.
13. **In the 3-agent sequential investment memo pipeline (Lab 2F: Retrieval -> Analysis -> Decision), why does Agent 2 carry raw `fundamentals` forward, why is the 3-item `watchlist` valuable to a PM, and what is 'knowledge leakage'?**
   - **A.** Carrying raw `fundamentals` forward lets downstream steps verify numbers; the `watchlist` turns a static `BUY|HOLD|SELL` stance into concrete flip-tripwires; and knowledge leakage occurs when the Analysis agent sneaks ungrounded claims from training memory into `risks` without citing an input metric.
   - **B.** Carrying raw `fundamentals` forward lets Agent 3 re-call `yfinance`; the `watchlist` lists restricted tickers; and knowledge leakage means exposing API keys in stdout logs.
   - **C.** Carrying raw `fundamentals` forward reduces prompt length; the `watchlist` replaces `reasons`; and knowledge leakage happens when Agent 1 fetches liquidity ratios.
   - **D.** Carrying raw `fundamentals` forward encrypts the JSON baton; the `watchlist` tracks LLM token usage; and knowledge leakage refers to wrapping JSON in markdown code fences.
   - **Answer:** **A** — Separating Retrieval (facts only), Analysis (interpretation + carrying raw facts), and Decision (`BUY|HOLD|SELL` + reasons + concrete monitoring tripwires in `watchlist`) makes memos auditable. Even with strict instructions, LLMs can leak ungrounded training knowledge into `risks` unless required to cite input metrics.
14. **In `nps_analyst.py` and the NPS Analyst capstone, how is NPS calculated, how are segments with fewer than 30 responses handled, and what should an analyst do upon finding a customer who scored `0` but wrote 'Excellent service, love it!'?**
   - **A.** NPS is `% Promoters (8-10) - % Detractors (0-5)` excluding Passives from the denominator; segments `< 30` are merged into the largest segment; and the `0` score is silently changed to `10`.
   - **B.** NPS is `% Promoters (9-10) - % Detractors (0-6)` with Passives (7-8) kept in the denominator (a score from `-100` to `+100`, not a percentage); segments `< 30` are flagged `low_sample` and barred from 'best/worst' rankings; and the mismatch is flagged with an alternative NPS without silently altering the headline score.
   - **C.** NPS is the arithmetic mean of all 0-10 scores multiplied by 10; segments `< 30` are ranked normally with no margin of error; and mismatched comments are deleted from the CSV.
   - **D.** NPS counts scores `7-10` as Promoters; segments `< 30` are treated as high-confidence Wealth segments; and the score is replaced with the median score `5`.
   - **Answer:** **B** — Standard NPS puts 9-10 in Promoters, 7-8 in Passives (still in the denominator), and 0-6 in Detractors, yielding a score from `-100` to `+100`. Small segments (`< 30`) wobble statistically and are flagged `low_sample`, and score-comment anomalies are reported transparently alongside an alternative NPS without tampering with the official figure.
