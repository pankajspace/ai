<!--
Source: 07-agent-evals.html
Title: 07. Evaluating Your Agent (Agent Evals) | AI Study | TechToday
Description: Prompt, RAG, tool, and router component evals, human annotation, and LLM-as-a-judge agreement metrics.
-->

# 07. Evaluating Your Agent (Agent Evals)

A fast, conceptual revision guide for `07-agent-evals`. Focused on how to prove with evidence that an agent works — the three gulfs, reference-based vs. reference-free metrics, component-wise evaluation (prompt, RAG, tools, routing), synthetic test data, grounded-theory error analysis, human annotation, and calibrating LLM judges with Cohen's kappa.

## Table of Contents

1. [Why Evaluating Agents Is Hard: The Three Gulfs](#1-why-evaluating-agents-is-hard-the-three-gulfs)
2. [Metric Categories & Component-Wise Evaluation](#2-metric-categories-component-wise-evaluation)
3. [Prompt Evaluation & Strict LLM-as-Judge](#3-prompt-evaluation-strict-llm-as-judge)
4. [RAG Evaluation: Separating Retrieval from Generation](#4-rag-evaluation-separating-retrieval-from-generation)
5. [Tool-Use Evaluation: Invocation, Efficiency, Attribution & Cost](#5-tool-use-evaluation-invocation-efficiency-attribution-cost)
6. [Routing & Planning Evaluation with LangGraph](#6-routing-planning-evaluation-with-langgraph)
7. [Synthetic Test Data, Error Analysis & Custom Annotators](#7-synthetic-test-data-error-analysis-custom-annotators)
8. [Human Subjectivity & Judge Alignment (Cohen's Kappa)](#8-human-subjectivity-judge-alignment-cohens-kappa)
9. [How All Building Blocks Connect](#9-how-all-building-blocks-connect)
10. [Quick Self-Check Questions](#10-quick-self-check-questions)
---

<a id="1-why-evaluating-agents-is-hard-the-three-gulfs"></a>

## 1. Why Evaluating Agents Is Hard: The Three Gulfs

**Reference file:** `agent-evals-notes/evals_explained.html` *(Slides 1–4)*

### Concept

Building an agent is only the first half of the job; proving with repeatable evidence that it works across realistic inputs and edge cases is the hard half. Unlike deterministic software (`assert add(2, 2) == 4`), an agent can sound confident while being factually wrong, or produce two differently worded answers to the same question.

### Key Mental Models

1. **The Three Gulfs (where agent failures come from)**:
   1. **Gulf of Comprehension** *(developer ↔ data)*: Not truly understanding your real user inputs, edge cases, or how the pipeline behaves across scenarios.
   2. **Gulf of Specification** *(developer → LLM)*: Writing loose, vague prompts ("Answer the question") that leave out domain rules, edge cases, and output expectations.
   3. **Gulf of Generalization** *(data → LLM)*: Models behaving unpredictably on unseen or out-of-distribution production inputs, exposing biases or brittle reasoning.
2. **Why traditional software and ML tests fall short**:
   1. **Non-deterministic**: The same input can yield different valid phrasings across runs.
   2. **Subjective quality**: Whether an answer is "good" depends on user intent, domain context, and audience (more like grading an essay than a math equation).
   3. **Multifaceted**: A single response must simultaneously satisfy accuracy, clarity, relevance, grounding, and safety.
3. **Why generic public benchmarks are not enough**:
   1. High scores on public leaderboards do not prove an agent knows your domain rules (e.g., accounting for in-transit purchase orders before triggering a warehouse reorder).
   2. Effective agent evals must be **context-specific**, **evolving** as users mature, and **component-wise** (evaluating prompts, retrieval, tools, and routing independently).

---

---

<a id="2-metric-categories-component-wise-evaluation"></a>

## 2. Metric Categories & Component-Wise Evaluation

**Reference file:** `agent-evals-notes/evals_explained.html` *(Slides 5–6, 18–21)*

### Concept

No single number can summarize an agent's health. Evaluation pairs **two families of metrics** (reference-based vs. reference-free) with **component-level measurement** so you can pinpoint *which* layer failed instead of guessing from end-to-end symptoms.

### Key Mental Models

1. **Reference-based metrics** *(compare output against a golden answer key)*:
   1. **Simple checks**: Exact string matching or keyword verification when acceptable variation is small.
   2. **Complex checks**: **Execution-based** (run generated SQL/code and compare results against expected outputs) and **hybrid** (execute first, then let an LLM judge or human verify behavior against reference intent).
   3. **Best used**: Offline during development and regression testing before release.
2. **Reference-free metrics** *(judge output properties or rules with no answer key)*:
   1. Checks directly whether the output obeys domain properties (e.g., no hallucinated claims outside retrieved context, no definitive financial/medical advice, clear call to action, no deprecated APIs).
   2. **Best used**: In live production where creating ground-truth answers in real time is impractical, and for open-ended or creative tasks.
3. **Practical combination across the lifecycle**:
   1. **Offline (before release)**: Run reference-based evals against the full golden dataset on every prompt, model, or retrieval change.
   2. **Online (in production)**: Run fast reference-free rule checks on every response plus an LLM judge on a sample.
   3. **Weekly loop**: Send flagged answers to human review in the annotator, then promote hard edge cases into the golden dataset.
4. **Component-wise evaluation taxonomy**:
   1. **System (Operational)**: End-to-end latency, token cost, cost per successful task.
   2. **Prompting (Performance)**: Instruction adherence, accuracy, clarity, completeness, bias.
   3. **RAG (Retrieval & Generation)**: `Precision@k`, `Recall@k`, context relevance, groundedness / hallucination rate, retrieval latency, cache hit rate.
   4. **Planning / Routing (Task Execution)**: Routing accuracy, task completion rate, steps to completion, sub-goal success rate.
   5. **Tool Use (Tool Invocation)**: Tool precision, tool recall, tool match accuracy, tool error rate, tool latency, attribution.

### Trade-Offs & Pitfalls

1. **Keyword and rule checks are blunt**: A banned-word filter misses paraphrased violations (e.g., "you can't go wrong with this fund") and can false-positive on safe phrasing. Use rules as a cheap first filter, then layer an LLM judge where nuance matters.

---

---

<a id="3-prompt-evaluation-strict-llm-as-judge"></a>

## 3. Prompt Evaluation & Strict LLM-as-Judge

**Reference files:** `agent-evals-code/prompt_evals_inventory.py`, `agent-evals-notes/component_evals_code_explainer.html`

### Concept

Prompt evaluation tests whether a prompt change actually closes the **Gulf of Specification**. Rather than eyeballing one or two replies, you run both prompt versions across a golden set of tricky domain questions and score every answer with a strict binary LLM judge.

### How It Works

1. **Golden dataset**: 9 tricky warehouse inventory questions (each with a hidden edge case such as in-transit stock, single-week demand spikes, critical Class C items, perishable FEFO cycles, or zero-variability safety stock) paired with expected key points.
2. **A/B prompt comparison**:
   1. **Version 1**: Minimal one-line prompt (`"You are an inventory management advisor. Answer the question."`).
   2. **Version 2**: Explicit specification instructing the advisor to state the core formula/principle, contrast ideal vs. real-world cases, correct hidden misconceptions, and use concrete numbers from the question.
3. **Strict binary LLM-as-judge (`gpt-6-luna`)**:
   1. Uses JSON mode (`response_format={"type": "json_object"}`) to return strict `0` (Fail) or `1` (Pass) scores on three criteria: **Accuracy** (no errors or misleading claims), **Clarity** (actionable without follow-up questions), and **Completeness** (addresses the specific hidden edge case).
   2. Also outputs a one-line `Reason` per verdict and saves all rows to `prompt_eval_results.csv` for human review.

### Trade-Offs & Pitfalls

1. **Binary `0/1` beats 1–5 scales**: Ambiguous middle scores ("is this a 3 or a 4?") create noisy, inconsistent evaluations. Strict binary criteria force clear pass/fail boundaries.
2. **Always record the judge's `Reason`**: Aggregate pass rates tell you *that* Version 1 failed; the one-line reasons tell you *why* so you can run error analysis.
3. **Do not trust an unvalidated judge**: An LLM judge can be systematically stricter or looser than domain experts — always validate it against human labels (see Section 8).

---

### Code Reference

**Prompt Evals Inventory** (`agent-evals-code/prompt_evals_inventory.py`)

```python
import csv
import json
import os

from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()                                        # reads OPENAI_API_KEY from .env
client = OpenAI()
MODEL = "gpt-6-luna"
METRICS = ["Accuracy", "Clarity", "Completeness"]
# Resolve CSV path next to the script so results land consistently regardless of CWD
RESULTS_CSV = os.path.join(os.path.dirname(os.path.abspath(__file__)), "prompt_eval_results.csv")


def evaluate_response(question, expected_answer, actual_response):
    """LLM-as-judge: strict binary scores (0 = Fail, 1 = Pass) plus a one-line reason."""
    # Binary 0/1 scoring avoids vague "3/5" middle-ground grades and forces the judge
    # to make an actionable pass/fail call on each independent criterion.
    eval_prompt = f"""Evaluate this inventory reorder advisor response with STRICT binary scoring (0=Fail, 1=Pass).

    Question: {question}
    Expected Key Points: {expected_answer}
    Actual Response: {actual_response}

    Be STRICT. Only give 1 if the criterion is fully met:
    - Accuracy: Is the reorder recommendation correct with NO errors or misleading statements? (0 or 1)
    - Clarity: Would a warehouse manager act on this WITHOUT further questions? (0 or 1)
    - Completeness: Does it address the SPECIFIC edge case or nuance in the question? (0 or 1)

    Respond ONLY with JSON in this exact shape:
    {{"Accuracy": 0 or 1, "Clarity": 0 or 1, "Completeness": 0 or 1, "Reason": "one short sentence"}}"""

    response = client.chat.completions.create(
        model=MODEL,
        reasoning_effort="none",
        response_format={"type": "json_object"},     # JSON mode: the reply is always valid JSON
        messages=[{"role": "user", "content": eval_prompt}],
    )
    verdict = json.loads(response.choices[0].message.content)
    # -> {"Accuracy": 1, "Clarity": 0, "Completeness": 0,
    #     "Reason": "Does not account for the incoming PO arriving tomorrow."}
    # Normalize int/string/bool values defensively in case the model returns "1" or true
    scores = {m: 1 if verdict.get(m) in (1, "1", True) else 0 for m in METRICS}
    # -> {"Accuracy": 1, "Clarity": 0, "Completeness": 0}
    scores["Reason"] = str(verdict.get("Reason", ""))
    return scores


def inventory_advisor(system_prompt, question):
    """The agent under test: answers an inventory question using the given system prompt."""
    # Parameterizing system_prompt lets us benchmark v1 vs v2 prompts on the exact same dataset
    response = client.chat.completions.create(
        model=MODEL,
        reasoning_effort="none",
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": question},
        ],
    )
    return response.choices[0].message.content


# Golden edge-case dataset (e.g., on-hand stock + incoming PO already covers ROP)
dataset = [
    {
        "q": "Our safety stock formula says reorder at 200 units. We have 210 units on hand and a PO arriving tomorrow. Should we reorder now?",
# ... (see full file: prompt_evals_inventory.py)
```

**Sample Output:**

```text
$ python prompt_evals_inventory.py

=== Prompt v1 (basic) ===
Q1: Accuracy=1 Clarity=0 Completeness=0 | Does not account for the incoming PO arriving tomorrow.
Q2: Accuracy=0 Clarity=1 Completeness=0 | Recommends ordering without checking lead-time spike.
Summary v1 -> Accuracy: 60%  Clarity: 70%  Completeness: 40%

=== Prompt v2 (structured rubric + edge-case checklist) ===
Q1: Accuracy=1 Clarity=1 Completeness=1 | Clearly says do not reorder since 210 on hand + tomorrow's PO exceeds ROP.
Q2: Accuracy=1 Clarity=1 Completeness=1 | Adjusts order quantity for seasonal lead-time increase.
Summary v2 -> Accuracy: 90%  Clarity: 90%  Completeness: 80%

Saved detailed rows to prompt_eval_results.csv
```

---

<a id="4-rag-evaluation-separating-retrieval-from-generation"></a>

## 4. RAG Evaluation: Separating Retrieval from Generation

**Reference files:** `agent-evals-code/rag_evals_inventory.py`, `agent-evals-notes/component_evals_code_explainer.html`

### Concept

A RAG system has two distinct failure points: **finding the right passages** (retrieval) and **answering faithfully from them** (generation). Evaluating both separately tells you whether to fix your embeddings/top-`k` retrieval or fix your generation prompt.

### How It Works

<!-- diagram:m07-d1 -->
**Figure 1: Separating Retrieval from Generation in RAG Evals — RAG TRIAD**

*Scoring deterministic Recall@k on the retriever independently from the LLM judge's RAG triad pinpoints whether failures stem from missing policy chunks (k too small) or unfaithful generation.*

```mermaid
flowchart TD
    subgraph TOP["RETRIEVAL EVALUATION — Deterministic check vs. golden relevant_docs (no LLM)"]
        direction LR
        T0["1. Query Embedding"]
        T1["2. Top-k Retriever"]
        T2["3. Retrieval Score"]
        T0 --> T1
        T1 --> T2
    end
    subgraph BOT["GENERATION EVALUATION — Strict binary (0/1) LLM-as-judge across the RAG Triad"]
        direction LR
        B0["1. Context Generator"]
        B1["2. Strict RAG Judge"]
        B2["3. Root-Cause Fix"]
        B0 --> B1
        B1 --> B2
    end
    T1 -.->|"retrieved top-k policy chunks"| B0
```
<!-- /diagram:m07-d1 -->

1. **Knowledge base & golden set**: 12 inventory policy passages where several concepts span multiple documents (e.g., ROP basics in Doc 0 + safety stock in Doc 1; EOQ formula in Doc 2 + sensitivity in Doc 3), paired with 10 questions carrying both `relevant_docs` and a `reference` answer.
2. **Three configurations compared**:
   1. **Config A**: `k=1`, minimal prompt.
   2. **Config B**: `k=2`, structured prompt.
   3. **Config C**: `k=3`, grounded prompt (`"Answer using ONLY the provided context... If the context is incomplete, say what's missing."`).
3. **Four complementary metrics** (exported to `rag_eval_results.csv`):
   1. **`Recall@k`** *(deterministic, reference-based)*: Fraction of required `relevant_docs` actually retrieved. (Alongside **`Precision@k`**: fraction of the `k` retrieved passages that were actually useful.)
   2. **Context Relevance** *(judge)*: Did the retrieved context contain all facts needed to answer?
   3. **Answer Groundedness** *(judge, reference-free)*: Is *every* claim in the answer explicitly supported by the retrieved context (zero hallucination or outside knowledge)?
   4. **Answer Correctness** *(judge, reference-based)*: Does the generated answer match the reference answer's key facts?

### Trade-Offs & Pitfalls

1. **The `k` trade-off**: Too small (`k=1`) starves multi-passage questions of critical caveats (low `Recall@k` and Context Relevance). Too large increases noise, hurts `Precision@k`, and adds prompt tokens.
2. **Correct ≠ Grounded**: An LLM can score `1` on Answer Correctness by leaking pretraining knowledge even when `Recall@k` failed — which is why **Answer Groundedness** must be scored strictly against the retrieved context alone.

---

### Code Reference

**Rag Evals Inventory** (`agent-evals-code/rag_evals_inventory.py`)

```python
import csv
import json
import os

import numpy as np
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()                                        # reads OPENAI_API_KEY from .env
client = OpenAI()
MODEL = "gpt-6-luna"
EMBED_MODEL = "text-embedding-3-small"
NUM_QUESTIONS = 5                                    # set to 10 for the full run
# The classic RAG triad: isolates retriever failures (Context Relevance), hallucination
# (Answer Groundedness), and end-to-end factual accuracy (Answer Correctness).
METRICS = ["Context Relevance", "Answer Groundedness", "Answer Correctness"]
RESULTS_CSV = os.path.join(os.path.dirname(os.path.abspath(__file__)), "rag_eval_results.csv")


def evaluate_rag_response(question, retrieved_context, generated_answer, reference_answer):
    """LLM-as-judge: 3 binary scores (0/1) plus a one-line reason."""
    # Separating the 3 checks pinpoints WHERE a RAG pipeline broke:
    # low Context Relevance -> fix chunking/retrieval; low Groundedness -> tighten prompt.
    eval_prompt = f"""You are evaluating a RAG system for inventory management. Be STRICT with scoring.

    Question: {question}
    Retrieved Context: {retrieved_context}
    Generated Answer: {generated_answer}
    Reference Answer: {reference_answer}

    Evaluate these 3 metrics:

    1. Context Relevance (0 or 1):
    Does the retrieved context contain ALL information needed to fully answer the question?
    Score 0 if the context is missing key facts mentioned in the reference answer.

    2. Answer Groundedness (0 or 1):
    Is EVERY claim in the generated answer explicitly supported by the retrieved context?
    Score 0 if the answer includes ANY information not found in the context.
    Score 0 if the answer adds details or numbers beyond what the context provides.

    3. Answer Correctness (0 or 1):
    Does the generated answer match the reference answer's key facts?
    Score 0 if any key information is wrong or missing.

    Respond ONLY with JSON in this exact shape:
    {{"Context Relevance": 0 or 1, "Answer Groundedness": 0 or 1, "Answer Correctness": 0 or 1, "Reason": "one short sentence"}}"""

    response = client.chat.completions.create(
        model=MODEL,
        reasoning_effort="none",
        response_format={"type": "json_object"},     # JSON mode: the reply is always valid JSON
        messages=[{"role": "user", "content": eval_prompt}],
    )
    verdict = json.loads(response.choices[0].message.content)
    # -> {"Context Relevance": 0, "Answer Groundedness": 1, "Answer Correctness": 0,
    #     "Reason": "Top-1 chunk missed safety stock exception policy."}
    scores = {m: 1 if verdict.get(m) in (1, "1", True) else 0 for m in METRICS}
    # -> {"Context Relevance": 0, "Answer Groundedness": 1, "Answer Correctness": 0}
    scores["Reason"] = str(verdict.get("Reason", ""))
    return scores


# Mini knowledge base embedded once and queried across different top-k / chunking configs
documents = [
    # Doc 0: Reorder point basics
# ... (see full file: rag_evals_inventory.py)
```

**Sample Output:**

```text
$ python rag_evals_inventory.py

Config: top_k=1
  Q1: Rel=1  Grd=1  Cor=1 | Retrieved exact ROP formula and answered strictly from context.
  Q2: Rel=0  Grd=1  Cor=0 | Top-1 chunk missed safety stock exception policy.
  Averages -> Context Relevance: 60%  Answer Groundedness: 100%  Answer Correctness: 60%

Config: top_k=3
  Q1: Rel=1  Grd=1  Cor=1 | All required facts retrieved and faithfully summarized.
  Q2: Rel=1  Grd=1  Cor=1 | Retrieved both ROP and safety-stock exception chunks.
  Averages -> Context Relevance: 100%  Answer Groundedness: 100%  Answer Correctness: 100%

Saved results to rag_eval_results.csv
```

---

<a id="5-tool-use-evaluation-invocation-efficiency-attribution-cost"></a>

## 5. Tool-Use Evaluation: Invocation, Efficiency, Attribution & Cost

**Reference files:** `agent-evals-code/tool_evals_inventory.py`, `agent-evals-notes/component_evals_code_explainer.html`

### Concept

When an agent has callable tools (`create_agent`), getting the final prose right is not enough: you must verify that it **picked the right tools**, **avoided unnecessary calls**, **executed without errors**, **actually used the tool's output**, and **met latency and cost targets**.

### How It Works

1. **Test suite design (6 tools × 12 scenarios)**:
   1. Six `@tool` calculators/utilities (`reorder_point_calculator`, `eoq_calculator`, `safety_stock_calculator`, `days_of_supply_calculator`, `abc_classifier`, `inventory_date_info`).
   2. Four scenario categories: **`single_tool`** (6 cases), **`multi_tool`** (2 cases requiring two tools), **`ambiguous`** (2 cases where the tool is not named explicitly), and **`no_tool`** (2 conceptual questions the model should answer directly without calling tools).
2. **Trace-based instrumentation**: After `agent.invoke(...)`, the evaluator inspects `AIMessage.tool_calls`, `AIMessage.usage_metadata` (real input/output tokens), and `ToolMessage` results/errors directly from the message history.

### Key Mental Models

1. **Tool Invocation Accuracy**:
   1. **Tool Precision**: Correct tool calls ÷ total tool calls made (catches wrong or unnecessary calls).
   2. **Tool Recall**: Expected tools actually called ÷ total expected tools (catches missed tools).
2. **Call Efficiency**:
   1. Tracks average calls per task and classifies each task against `optimal_tool_count` as **optimal**, **over-calling** (excess calls), or **under-calling** (too few calls).
3. **Execution & Attribution**:
   1. **Tool Success Rate**: Share of tool invocations that completed without runtime/status errors.
   2. **Attribution Rate**: Checks whether the primary number returned by a tool actually appears in the agent's final answer — catching agents that call a calculator and then ignore or hallucinate over its result.
4. **Operational Economics**:
   1. **Average Latency** (end-to-end wall time per task) and **Cost per Successful Task** (LLM input/output token cost + per-call tool cost ÷ successful tasks), classified into Low / Moderate / High tiers.

### Trade-Offs & Pitfalls

1. **Always include `no_tool` and `ambiguous` scenarios**: Testing only explicit single-tool prompts hides over-eager tool calling and poor tool-description matching.

---

### Code Reference

**Tool Evals Inventory** (`agent-evals-code/tool_evals_inventory.py`)

```python
import math
import re
import time
from dataclasses import dataclass, field
from datetime import date
from typing import Any, Dict, List, Optional

import pandas as pd
from dotenv import load_dotenv
from langchain.agents import create_agent
from langchain.tools import tool
from langchain_core.messages import AIMessage, ToolMessage
from langchain_openai import ChatOpenAI

load_dotenv()                                        # reads OPENAI_API_KEY from .env

# gpt-6-luna list prices, USD per 1M tokens (openai.com/api/pricing, Nov 2026). Update if they change.
# Tracked per agent trajectory so evals measure cost alongside tool-selection accuracy.
INPUT_PRICE_PER_1M = 0.10
OUTPUT_PRICE_PER_1M = 0.50
TOOL_COST_PER_CALL = 0.0                             # these tools run locally, so they're free; set a price for paid APIs


# ---------------------------------------------------------------------------
# 1. Tools — deterministic Python calculators offload arithmetic from the LLM.
#    Each @tool docstring becomes the schema description the agent reads to
#    decide WHICH tool to call and WHAT arguments to pass.
# ---------------------------------------------------------------------------
@tool
def reorder_point_calculator(avg_daily_demand: float, lead_time_days: float, safety_stock: float = 0) -> str:
    """Calculate reorder point: ROP = (avg_daily_demand * lead_time_days) + safety_stock."""
    rop = avg_daily_demand * lead_time_days + safety_stock
    # -> 12 * 5 + 20 = 80.0 (Case 1)
    return f"Reorder Point = {rop:.1f} units (demand {avg_daily_demand}/day × {lead_time_days} days lead time + {safety_stock} safety stock)"


@tool
def eoq_calculator(annual_demand: float, ordering_cost: float, holding_cost_per_unit: float) -> str:
    """Calculate Economic Order Quantity: EOQ = sqrt(2 * D * S / H)."""
    # Guard against division by zero and return a clear message the agent can handle
    if holding_cost_per_unit <= 0:
        return "Error: holding cost must be > 0"
    eoq = math.sqrt(2 * annual_demand * ordering_cost / holding_cost_per_unit)
    # -> sqrt(2 * 10000 * 50 / 2) = 707.106... -> "707.1" (Case 2)
    return f"EOQ = {eoq:.1f} units (D={annual_demand}, S=${ordering_cost}, H=${holding_cost_per_unit})"


@tool
def safety_stock_calculator(z_score: float, demand_std_dev: float, lead_time_days: float) -> str:
    """Calculate safety stock: SS = Z * σ_demand * sqrt(lead_time)."""
    ss = z_score * demand_std_dev * math.sqrt(lead_time_days)
    return f"Safety Stock = {ss:.1f} units (Z={z_score}, σ={demand_std_dev}, LT={lead_time_days} days)"


@tool
def days_of_supply_calculator(on_hand_units: float, avg_daily_demand: float) -> str:
    """Calculate days of supply remaining: DoS = on_hand / avg_daily_demand."""
    if avg_daily_demand <= 0:
        return "Error: daily demand must be > 0"
    dos = on_hand_units / avg_daily_demand
    return f"Days of Supply = {dos:.1f} days ({on_hand_units} units ÷ {avg_daily_demand} units/day)"


@tool
# ... (see full file: tool_evals_inventory.py)
```

**Sample Output:**

```text
$ python tool_evals_inventory.py

Case 1: "Demand is 12/day, lead time 5 days, safety stock 20. What's the ROP?"
  Expected tool : reorder_point_calculator
  Called tools  : ['reorder_point_calculator']  [MATCH]
  Answer match  : PASS (80.0 found) | Latency: 1.12s | Cost: $0.000084

Case 2: "Annual demand 10,000, ordering cost $50, holding cost $2/unit. Find EOQ."
  Expected tool : eoq_calculator
  Called tools  : ['eoq_calculator']  [MATCH]
  Answer match  : PASS (707.1 found) | Latency: 1.05s | Cost: $0.000079

Overall: Tool Selection = 100% (5/5) | Final Answer Accuracy = 100% (5/5) | Avg Latency = 1.18s
```

---

<a id="6-routing-planning-evaluation-with-langgraph"></a>

## 6. Routing & Planning Evaluation with LangGraph

**Reference files:** `agent-evals-code/langgraph_router.py`, `agent-evals-notes/component_evals_code_explainer.html`

### Concept

In multi-specialist architectures, a **router** decides which downstream specialist handles a query. Because a misrouted question fails before the right specialist ever sees it, routing should be evaluated as its own standalone classification component.

### How It Works

<!-- diagram:m07-d2 -->
**Figure 2: Constrained LangGraph Router & Specialist Evaluation — ROUTING EVAL**

*Constrained Pydantic Literal output records the exact route decision in graph state so routing classification accuracy is measured separately from specialist prompt quality.*

```mermaid
flowchart LR
    E["Domain Test Query"] --> H["Structured Router"]
    H --> B0["Reorder Specialist"]
    B0 --> S["Isolated Grading"]
    H --> B1["Forecast Specialist"]
    B1 --> S["Isolated Grading"]
    H --> B2["Supplier Specialist"]
    B2 --> S["Isolated Grading"]
```
<!-- /diagram:m07-d2 -->

1. **Constrained structured output**: A Pydantic `Route` schema with `Literal["reorder", "forecast", "supplier"]` bound via `llm.with_structured_output(Route)` forces the router to emit exactly one valid category label.
2. **Conditional graph edges**: LangGraph's `StateGraph` wires `add_conditional_edges("router", route_edge, ...)` to dispatch each query to the matching specialist node, where each specialist uses the same base model with a tailored system prompt.
3. **Isolated evaluation**: Because `state["category"]` is recorded cleanly in the graph state, you can measure **routing accuracy** directly against expected labels before ever grading the specialist's prose.

---

### Code Reference

**Langgraph Router** (`agent-evals-code/langgraph_router.py`)

```python
from typing import Literal, TypedDict

from dotenv import load_dotenv
from langchain_core.messages import HumanMessage, SystemMessage
from langchain_openai import ChatOpenAI
from langgraph.graph import END, StateGraph
from pydantic import BaseModel

load_dotenv()                                        # reads OPENAI_API_KEY from .env

llm = ChatOpenAI(model="gpt-6-luna", reasoning_effort="none")


def ask(system, user):
    """One model call with a system prompt; returns the reply as plain text."""
    return llm.invoke([SystemMessage(content=system), HumanMessage(content=user)]).text


# ---------- 1. The router: the model must pick exactly one of three labels ----------
# Constraining `category` with Literal guarantees LangGraph's conditional edge
# never receives an unexpected or hallucinated route string.
class Route(BaseModel):
    category: Literal["reorder", "forecast", "supplier"]


router_llm = llm.with_structured_output(Route)       # the reply is parsed into a Route object


class State(TypedDict):
    query: str
    category: str
    response: str


def router(state):
    # Explicit label definitions reduce misrouting on borderline inventory queries
    decision = router_llm.invoke([
        SystemMessage(content="Route the inventory query to one of: reorder, forecast, or supplier.\n"
                              "- reorder: reorder point, EOQ, safety stock, when to order\n"
                              "- forecast: demand prediction, adjusting forecasts\n"
                              "- supplier: comparing suppliers, lead times, vendor costs"),
        HumanMessage(content=state["query"]),
    ])
    # -> Route(category="reorder") for "When should we place our next order..."
    return {"category": decision.category}
    # -> {"category": "reorder"} (stored in State["category"] for conditional edge)


# ---------- 2. Three specialists: same model, different system prompts ----------
# Isolating each domain prompt lets us evaluate routing accuracy independently
# from specialist answer quality.
def reorder_node(state):
    answer = ask("You are an inventory reorder specialist. Answer concisely using inventory "
                 "principles like ROP, EOQ, and safety stock.", state["query"])
    return {"response": answer}


def forecast_node(state):
    answer = ask("You are a demand forecasting specialist. Answer concisely using concepts like "
                 "rolling averages, seasonality, and trend.", state["query"])
    return {"response": answer}


def supplier_node(state):
    answer = ask("You are a supplier management specialist. Answer concisely using concepts like "
# ... (see full file: langgraph_router.py)
```

**Sample Output:**

```text
$ python langgraph_router.py

Query: "When should we place our next order if lead time is 7 days?"
Route: reorder
Answer: Calculate your reorder point as (average daily demand × 7 days) + safety stock, and place the order as soon as inventory position reaches that threshold.

Query: "Sales spike every December—how should we project Q4 demand?"
Route: forecast
Answer: Apply a seasonal index to your rolling baseline average so December's historical lift is reflected in the Q4 forecast.

Query: "Vendor A is 10% cheaper than Vendor B but has twice the lead time."
Route: supplier
Answer: Compare total landed cost—including the extra safety stock required for Vendor A's longer lead time—before deciding.
```

---

<a id="7-synthetic-test-data-error-analysis-custom-annotators"></a>

## 7. Synthetic Test Data, Error Analysis & Custom Annotators

**Reference files:** `agent-evals-code/annotator.html`, `agent-evals-notes/evals_explained.html` *(Slides 7–9, 22–24)*

### Concept

Before launch you rarely have real user logs, and after running evals you need a disciplined way to turn messy failure traces into targeted fixes. Three practices close this loop: **structured synthetic query generation**, **grounded-theory error analysis**, and **custom human annotation UIs**.

### Key Mental Models

1. **Structured Synthetic Test Queries (two-step generation)**:
   1. **Pitfall**: Asking an LLM directly to "generate 50 test questions" produces repetitive, generic variants of the easiest case.
   2. **Step 1 — Define dimensions & tuples**: Identify the axes of user variation (e.g., for a portfolio manager: *Asset Type* × *Goal* × *Action*; for support: *Issue Type* × *Mood* × *Order Context*), target known failure modes, write ~20 manual tuples, then scale tuple combinations in code.
   3. **Step 2 — Convert tuples to natural queries**: Ask the LLM in small batches *only* to phrase each tuple as a realistic user question (keeping unusual and risky tuples to test edge-case handling), and pair each query with expected behavior.
   4. Replace synthetic queries with anonymized real user logs once in production, while keeping the dimensions to spot coverage gaps.
2. **Error Analysis & Grounded Theory**:
   1. **Why traditional quantitative reasoning falls short**: Hypothesis-first testing assumes you already know what categories to measure. With agent outputs, you often do not know the failure modes until you read the failures.
   2. **Grounded Theory (bottom-up coding)**:
      1. **Open coding**: Read failed outputs and attach short descriptive labels to each mistake (e.g., *"ignores in-transit stock"*, *"accepts user's wrong formula"*).
      2. **Axial coding**: Group related open codes into failure categories (e.g., *"Misses the hidden edge case"*, *"Not actionable"*).
      3. **Selective coding**: Synthesize the core root cause (e.g., *"The advisor trusts the user's framing of the question"*).
   3. **Evidence-driven iteration**: Count failure frequencies, fix the most common root cause first (rather than the last bug you noticed), and rerun the full eval set to verify improvement without regressions.
3. **Custom Data Annotator (`annotator.html`)**:
   1. Reviewing hundreds of long responses inside spreadsheet cells causes fatigue and sloppy labels.
   2. A lightweight single-file review screen (`annotator.html`) loads `prompt_eval_results.csv` or `rag_eval_results.csv`, displays one item at a time with keyboard shortcuts (`P` = pass, `F` = fail, `←`/`→` navigate, `Ctrl+Enter` submit), hides the reference answer behind a toggle, captures qualitative feedback notes, and exports `..._feedback.csv`.
   3. **Critical design rule**: Deliberately **hide the LLM judge's scores** during human review so reviewers are not anchored by the judge and provide an independent second opinion.

---

---

<a id="8-human-subjectivity-judge-alignment-cohens-kappa"></a>

## 8. Human Subjectivity & Judge Alignment (Cohen's Kappa)

**Reference files:** `agent-evals-code/judge_agreement.py`, `agent-evals-notes/evals_explained.html` *(Slides 10–16)*

### Concept

Quality is subjective — two reviewers (or a human and an LLM judge) can look at the same response and disagree. Reliable evaluation requires turning taste into a written rubric and measuring **chance-corrected agreement** with **Cohen's kappa** before trusting a judge to scale.

### Key Mental Models

1. **Two ways to handle reviewer subjectivity**:
   1. **Collaborative evaluation**: Assemble domain experts → write an initial rubric → label a shared sample independently → measure Inter-Annotator Agreement (IAA) → hold an alignment session on disagreements → refine the rubric and re-label → finalize the rubric and golden dataset. Best when multiple teams share ownership.
   2. **Benevolent dictator**: One trusted domain expert defines the rubric and makes final label calls. Faster and more consistent for small teams with a clear domain lead.
2. **Why raw agreement % misleads**:
   1. If two raters both mark "pass" 90% of the time, they will agree on $0.9 \times 0.9 + 0.1 \times 0.1 = 82\%$ of items purely by chance — even if they label randomly.
3. **Cohen's Kappa ($\kappa$)**:
   1. Formula: $\kappa = \frac{p_o - p_e}{1 - p_e}$, where $p_o$ is observed raw agreement and $p_e$ is expected agreement by chance based on each rater's label frequencies.
   2. Example from the lecture: Rater 1 passes 60%, Rater 2 passes 65% → chance agreement $p_e = (0.60 \times 0.65) + (0.40 \times 0.35) = 0.53$. With 80% raw agreement, the gap above chance is 27 percentage points, and $\kappa = \frac{0.80 - 0.53}{1 - 0.53} = 0.57$ (moderate agreement).
   3. **Landis & Koch interpretation** *(used in `judge_agreement.py`)*: `≤ 0.00` poor, `≤ 0.20` slight, `≤ 0.40` fair, `≤ 0.60` moderate, `≤ 0.80` substantial, `> 0.80` almost perfect.
4. **Calibrating an LLM Judge (`judge_agreement.py`)**:
   1. Reads the human-annotated `..._feedback.csv` from `annotator.html`.
   2. Treats the LLM judge as "pass" only when **every** score column (`accuracy`, `clarity`, `completeness` or `context_relevance`, `answer_groundedness`, `answer_correctness`) equals `1`.
   3. Prints the 2×2 confusion matrix, raw agreement, chance agreement, Cohen's kappa, and **every disagreement** (side-by-side judge reason vs. human feedback note).
   4. Each disagreement becomes a concrete rule to add to the judge prompt, after which you rerun and re-check kappa.

---

### Code Reference

**Judge Agreement** (`agent-evals-code/judge_agreement.py`)

```python
import csv
import sys

# Supports both prompt-eval CSVs and RAG-eval CSVs by detecting whichever metric columns exist
SCORE_COLUMNS = ["accuracy", "clarity", "completeness",                                  # prompt evals
                 "context_relevance", "answer_groundedness", "answer_correctness"]       # RAG evals


def cohens_kappa(a, b):
    """Agreement between two raters, after removing the agreement expected by chance."""
    # Raw % agreement can look misleadingly high on imbalanced datasets (e.g. 90% passes);
    # Cohen's kappa adjusts for random agreement so we know if the judge truly aligns with humans.
    n = len(a)
    observed = sum(x == y for x, y in zip(a, b)) / n
    # -> 17 / 20 = 0.85 (85% raw agreement: 11 both-pass + 6 both-fail)
    labels = set(a) | set(b)
    # -> {"pass", "fail"}
    chance = sum((a.count(l) / n) * (b.count(l) / n) for l in labels)
    # -> P(both pass) + P(both fail) ≈ 0.54 (judge 13/20, human 12/20)
    kappa = (observed - chance) / (1 - chance) if chance < 1 else 1.0
    # -> (0.85 - 0.54) / (1 - 0.54) ≈ 0.67 -> "substantial"
    return observed, chance, kappa


def describe(k):
    """Common reading of kappa values (Landis & Koch)."""
    for limit, word in [(0, "poor"), (0.20, "slight"), (0.40, "fair"), (0.60, "moderate"), (0.80, "substantial")]:
        if k <= limit:
            return word
    return "almost perfect"


if __name__ == "__main__":
    path = sys.argv[1] if len(sys.argv) > 1 else "prompt_eval_results_feedback.csv"
    # Ignore unlabelled rows so partial human review batches can still be measured
    with open(path, encoding="utf-8") as f:
        rows = [r for r in csv.DictReader(f) if r.get("human_label") in ("pass", "fail")]
    if not rows:
        sys.exit("No rows with a human_label of pass/fail. Annotate the file in annotator.html first.")

    scores = [c for c in SCORE_COLUMNS if c in rows[0]]
    # -> ["accuracy", "clarity", "completeness"]
    # Strict all-or-nothing rollup: the judge passes an answer only if EVERY metric scored 1
    judge = ["pass" if all(r[c] == "1" for c in scores) else "fail" for r in rows]
    # -> 13 "pass", 7 "fail" across 20 rows
    human = [r["human_label"] for r in rows]
    # -> 12 "pass", 8 "fail" across 20 rows

    print(f"File: {path}  ({len(rows)} reviewed answers)")
    print(f"Judge passes an answer when all of these are 1: {', '.join(scores)}\n")

    # Print a 2x2 confusion matrix (judge vs. human) to spot strictness vs. leniency bias
    print("                 Human: pass   Human: fail")
    for j in ("pass", "fail"):
        cells = [sum(1 for x, y in zip(judge, human) if x == j and y == h) for h in ("pass", "fail")]
        # -> [11, 2] when j == "pass"; [1, 6] when j == "fail"
        print(f"  Judge: {j:<5}   {cells[0]:>10}   {cells[1]:>11}")

    observed, chance, kappa = cohens_kappa(judge, human)
    print(f"\nRaw agreement        : {observed:.0%}")
    print(f"Agreement by chance  : {chance:.0%}   (judge passes {judge.count('pass')}/{len(rows)}, "
          f"human passes {human.count('pass')}/{len(rows)})")
    print(f"Cohen's kappa        : {kappa:.2f}  → {describe(kappa)} agreement")

    # Surface every disagreement with both rationales so you can refine the judge rubric
    disagreements = [(r, j, h) for r, j, h in zip(rows, judge, human) if j != h]
    # -> 3 mismatched (row, judge, human) tuples: 2 judge-pass/human-fail + 1 judge-fail/human-pass
    if disagreements:
        print(f"\nDisagreements to discuss ({len(disagreements)}):")
        for r, j, h in disagreements:
            tag = r.get("prompt_version") or r.get("config") or ""
            print(f"  • [{tag}] {r['question'][:70]}...")
            print(f"      judge: {j:<4} ({r.get('judge_reason', '')})")
            print(f"      human: {h:<4} ({r.get('human_feedback') or 'no note'})")
```

**Sample Output:**

```text
$ python judge_agreement.py prompt_eval_results_feedback.csv
File: prompt_eval_results_feedback.csv  (20 reviewed answers)
Judge passes an answer when all of these are 1: accuracy, clarity, completeness

                 Human: pass   Human: fail
  Judge: pass            11             2
  Judge: fail             1             6

Raw agreement        : 85%
Agreement by chance  : 54%   (judge passes 13/20, human passes 12/20)
Cohen's kappa        : 0.67  → substantial agreement

Disagreements to discuss (3):
  • [v1] Our safety stock formula says reorder at 200 units. We have 210 units...
      judge: pass (Addresses ROP and incoming PO clearly.)
      human: fail (Missed explaining why PO transit risk matters)
  • [v2] Supplier B doubled lead time from 4 to 8 days; should we double EOQ?...
      judge: fail (Response was slightly wordy.)
      human: pass (Correctly explained EOQ does not depend on lead time)
```

---

<a id="9-how-all-building-blocks-connect"></a>

## 9. How All Building Blocks Connect

Every file in `07-agent-evals` fits into one continuous, evidence-driven improvement loop around the warehouse inventory advisor:

<!-- diagram:m07-d3 -->
**Figure 3: Evidence-Driven Agent Eval & Judge Calibration Loop — EVAL LIFECYCLE**

*Structured synthetic tuples drive component evals, blind human annotation surfaces top failure modes via grounded theory, and Cohen's kappa aligns the LLM judge before each iteration.*

```mermaid
flowchart LR
    S0["1. Tuple Dataset: • Dimension × tuple · • Edge-case queries"]
    S1["2. Component Evals: • Router + Prompt A/B · • RAG Recall + Triad"]
    S2["3. Blind Review: • Hides judge grades · • Human Pass / Fail"]
    S3["4. Judge Alignment: • 2x2 confusion grid · • Cohen's kappa >=0.6"]
    S4["5. Targeted Fix: • Fix #1 root cause · • Tighten judge rules"]
    S0 --> S1
    S1 --> S2
    S2 --> S3
    S3 --> S4
    S4 -.->|"rerun eval suite to confirm lift & 0 regressions"| S1
```
<!-- /diagram:m07-d3 -->

---

---

<a id="10-quick-self-check-questions"></a>

## 10. Quick Self-Check Questions


1. **Your system prompt simply says "Answer the question," and your inventory agent produces fluent replies that consistently miss hidden domain edge cases like in-transit stock. Which of the **Three Gulfs** is this?**
   - **A.** Gulf of Comprehension
   - **B.** Gulf of Specification
   - **C.** Gulf of Generalization
   - **D.** Gulf of Attribution
   - **Answer:** **B** — The Gulf of Specification (developer to LLM) happens when loose, underspecified prompts fail to state domain rules, edge-case checks, and output expectations explicitly.
2. **When should you use **reference-based** evaluation metrics versus **reference-free** evaluation metrics?**
   - **A.** Use reference-based metrics only in live production traffic, and reserve reference-free metrics strictly for offline SQL execution tests.
   - **B.** Use reference-based metrics for open-ended creative writing, and use reference-free metrics whenever an exact golden answer key is available.
   - **C.** Use reference-based metrics only for latency and token cost, and use reference-free metrics only for `Recall@k`.
   - **D.** Use reference-based metrics offline during development and regression testing against a golden answer key, and use reference-free metrics in live production or open-ended tasks to check output properties (like groundedness or policy compliance) without an answer key.
   - **Answer:** **D** — Reference-based checks compare outputs against golden answers offline before release, while reference-free checks verify required properties directly in production where ground truth does not exist in real time.
3. **In RAG evaluation (`rag_evals_inventory.py`), why can a generated answer score `1` on **Answer Correctness** yet `0` on **Answer Groundedness**?**
   - **A.** Because the LLM answered accurately using its own pretraining knowledge even though the retrieved context did not contain those facts, violating strict groundedness.
   - **B.** Because `Recall@k` was `1.0`, which automatically sets Answer Groundedness to `0` when `k > 1`.
   - **C.** Because Answer Correctness ignores the reference answer, whereas Answer Groundedness compares only against the reference answer.
   - **D.** Because the judge only checks Answer Groundedness when the retrieved context is empty.
   - **Answer:** **A** — Correct does not equal grounded. An LLM can leak pretraining knowledge to match the reference answer even when retrieval missed the needed passage; Answer Groundedness strictly requires every claim to be supported by the retrieved context alone.
4. **What does **Tool Attribution Rate** measure in `tool_evals_inventory.py`, and why is it important?**
   - **A.** It measures the fraction of tool calls that completed without throwing a Python exception.
   - **B.** It measures how many tools the agent called compared to `optimal_tool_count`.
   - **C.** It checks whether the primary numeric value returned by a tool actually appears in the agent's final response, catching agents that call a calculator and then ignore or hallucinate over its result.
   - **D.** It calculates the percentage of total cost spent on external tool APIs versus LLM input tokens.
   - **Answer:** **C** — Even if an agent picks the right tool and executes it cleanly, it can still ignore or overwrite the returned number in its final prose. Attribution Rate verifies that the tool's actual output made it into the answer.
5. **Why should structured synthetic test-query generation separate **tuple creation** from **natural-language phrasing**?**
   - **A.** Because LLMs cannot output JSON tuples and natural-language sentences using the same API key.
   - **B.** Because asking an LLM directly for many test questions yields repetitive variants of the easiest case, whereas generating `(dimension_1, dimension_2, ...)` tuples first guarantees systematic coverage of edge cases before phrasing each tuple into a realistic query.
   - **C.** Because tuple creation eliminates the need to define expected behaviors or replace synthetic data with real logs later.
   - **D.** Because natural-language phrasing is only used for `no_tool` scenarios while tuples are used for RAG.
   - **Answer:** **B** — Two-step generation avoids bland, repetitive synthetic prompts by systematically crossing domain dimensions into tuples first (including unusual and risky combinations) and asking the LLM only to phrase each tuple naturally.
6. **Why does the custom review tool `annotator.html` deliberately **hide the LLM judge's scores** while a human reviewer is labeling answers?**
   - **A.** Because `prompt_eval_results.csv` does not include the judge's scores or reasons.
   - **B.** Because hiding scores reduces browser memory usage when loading large CSV files.
   - **C.** Because reviewers are only allowed to grade formatting while the judge grades factual accuracy.
   - **D.** To prevent anchoring bias — seeing "Judge: PASS" causes humans to subconsciously defer to the judge, corrupting the independent ground truth needed to calibrate it.
   - **Answer:** **D** — Blind human annotation avoids anchoring bias so that human labels remain a truly independent benchmark for auditing and calibrating the LLM judge.
7. **Two reviewers agree on 85% of items, and both mark 90% of answers as "pass." Using Cohen's kappa, is this strong agreement?**
   - **A.** No — expected chance agreement is `0.90 × 0.90 + 0.10 × 0.10 = 0.82`, yielding `κ = (0.85 - 0.82) / (1 - 0.82) ≈ 0.17`, which is only **slight** agreement beyond random chance.
   - **B.** Yes — any raw agreement above 80% automatically corresponds to "almost perfect" agreement under Landis & Koch.
   - **C.** Yes — because both raters have identical pass rates, expected chance agreement is `0.0`, so `κ = 0.85`.
   - **D.** No — because Cohen's kappa cannot be computed when raw agreement is higher than 50%.
   - **Answer:** **A** — On imbalanced datasets where both raters mostly mark "pass," random chance alone produces 82% agreement. Subtracting chance agreement reveals `κ ≈ 0.17` (slight agreement), showing why raw percentage agreement can mislead.
8. **An agent performs reliably on clean internal test examples, but behaves unpredictably when real production users submit noisy, out-of-distribution inputs. Which of the **Three Gulfs** does this illustrate?**
   - **A.** Gulf of Comprehension
   - **B.** Gulf of Specification
   - **C.** Gulf of Generalization
   - **D.** Gulf of Calibration
   - **Answer:** **C** — The Gulf of Generalization (data to LLM) reflects a model's brittle or unpredictable behavior on unseen, out-of-distribution production inputs. Comprehension is developer-to-data, and Specification is developer-to-LLM.
9. **In `prompt_evals_inventory.py`, why does `evaluate_response` use strict **binary `0/1` scores** plus a one-line `Reason` instead of a 1–5 rating scale?**
   - **A.** Binary `0/1` criteria eliminate ambiguous middle-ground grades (like "3 vs. 4") for consistent pass/fail boundaries, while the one-line `Reason` explains *why* a case failed so you can run error analysis.
   - **B.** JSON mode (`response_format={"type": "json_object"}`) does not support integers larger than `1`.
   - **C.** Binary scoring removes the need to ever validate the LLM judge against human domain experts.
   - **D.** A 1–5 scale cannot evaluate Accuracy, Clarity, and Completeness in the same JSON object.
   - **Answer:** **A** — Strict `0/1` verdicts force crisp, repeatable decisions without noisy middle scores, and capturing a short `Reason` turns aggregate pass rates into actionable diagnostic evidence for error analysis.
10. **In `rag_evals_inventory.py`, why did Config A (`k=1`) underperform Config C (`k=3`) on multi-passage inventory policy questions, and what is the trade-off of increasing `k` too much?**
   - **A.** Config A retrieved too many irrelevant chunks, whereas increasing `k` too much causes `Recall@k` to drop to zero.
   - **B.** Config A disabled vector embeddings, whereas increasing `k` too much disables Answer Groundedness checks.
   - **C.** Config A used a stricter grounded prompt that refused to answer, whereas increasing `k` too much reduces latency.
   - **D.** Config A starved multi-passage questions of critical caveats (low `Recall@k` and Context Relevance), whereas setting `k` too large injects irrelevant noise, lowers `Precision@k`, and increases prompt token cost.
   - **Answer:** **D** — When policy facts span multiple documents, `k=1` misses essential caveats. Raising `k` improves recall, but pushing `k` too high adds distracting passages, reduces `Precision@k`, and inflates token usage.
11. **Why must a tool-use evaluation suite (`tool_evals_inventory.py`) include `no_tool` and `ambiguous` scenarios alongside explicit `single_tool` prompts?**
   - **A.** Because `create_agent` throws a runtime error if every test case invokes a tool.
   - **B.** Because testing only explicit single-tool prompts hides over-eager tool calling on conceptual questions and masks weak tool-description matching when the tool isn't named directly.
   - **C.** Because `no_tool` scenarios are the only way to compute Tool Attribution Rate.
   - **D.** Because `ambiguous` scenarios automatically lower `INPUT_PRICE_PER_1M` during evaluation.
   - **Answer:** **B** — Including `no_tool` tests verifies the agent does not waste calls on conceptual questions (protecting Tool Precision and efficiency), and `ambiguous` tests verify that tool docstrings are clear enough for the model to choose correctly without explicit hints.
12. **In `langgraph_router.py`, why is the router bound with `llm.with_structured_output(Route)` using `Literal["reorder", "forecast", "supplier"]` and saved to `state["category"]`?**
   - **A.** To let the router invoke all three specialist prompts in parallel and average their answers.
   - **B.** To avoid writing system prompts for the three downstream specialist nodes.
   - **C.** To guarantee the router emits only a valid route label for conditional edges and to allow measuring routing classification accuracy independently from specialist answer quality.
   - **D.** To enable the router to dynamically invent new specialist categories when it sees unseen queries.
   - **Answer:** **C** — Constrained `Literal` structured output prevents hallucinated route strings from breaking LangGraph conditional edges, and storing `state["category"]` lets you evaluate routing accuracy in isolation before grading specialist prose.
13. **In **grounded-theory** error analysis, what is the correct bottom-up sequence for turning failed agent outputs into prioritized fixes?**
   - **A.** Selective coding (pick a hypothesis) → Open coding (delete outliers) → Axial coding (compute latency).
   - **B.** Axial coding (write prompts) → Selective coding (run A/B tests) → Open coding (deploy to production).
   - **C.** Open coding (assign 1–5 scores) → Selective coding (hide judge scores) → Axial coding (compute Cohen's kappa).
   - **D.** Open coding (attach descriptive labels to individual failures) → Axial coding (group related labels into failure categories) → Selective coding (synthesize the core root cause and fix the most frequent issue first).
   - **Answer:** **D** — Grounded theory discovers failure modes bottom-up from real traces: open coding labels specific mistakes, axial coding clusters them into categories, and selective coding identifies the core root cause so you fix the highest-frequency issue first.
14. **In `judge_agreement.py`, how does the script collapse multiple judge columns (e.g., `accuracy`, `clarity`, `completeness`) into an overall judge verdict, and how are disagreements with `human_label` used?**
   - **A.** It marks the judge as `"pass"` if at least one metric equals `1`, and discards rows where the judge and human disagree.
   - **B.** It averages the numeric scores and passes anything above `0.5`, using disagreements to retrain the embedding model.
   - **C.** It uses a strict all-or-nothing rollup (`"pass"` only when **every** metric column equals `1`), prints the 2×2 confusion matrix and Cohen's kappa, and surfaces each disagreement side-by-side so you can add concrete rules to the judge prompt.
   - **D.** It overwrites `human_label` with the judge's verdict whenever raw agreement exceeds 70%.
   - **Answer:** **C** — `judge_agreement.py` passes an answer only if `all(r[c] == "1" for c in scores)`. Printing every disagreement with both `judge_reason` and `human_feedback` turns alignment gaps into explicit rubric updates before re-checking kappa.
