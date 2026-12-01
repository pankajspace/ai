# Revision Notes: Evaluating Your Agent (Agent Evals)

A fast, conceptual revision guide for `07-agent-evals`. Focused on how to prove with evidence that an agent works — the three gulfs, reference-based vs. reference-free metrics, component-wise evaluation (prompt, RAG, tools, routing), synthetic test data, grounded-theory error analysis, human annotation, and calibrating LLM judges with Cohen's kappa.

---

## Index

1. [Why Evaluating Agents Is Hard: The Three Gulfs](#1-why-evaluating-agents-is-hard-the-three-gulfs) (`agent-evals-notes/evals_explained.html`)
2. [Metric Categories & Component-Wise Evaluation](#2-metric-categories--component-wise-evaluation) (`agent-evals-notes/evals_explained.html`)
3. [Prompt Evaluation & Strict LLM-as-Judge](#3-prompt-evaluation--strict-llm-as-judge) (`agent-evals-code/prompt_evals_inventory.py`, `agent-evals-notes/component_evals_code_explainer.html`)
4. [RAG Evaluation: Separating Retrieval from Generation](#4-rag-evaluation-separating-retrieval-from-generation) (`agent-evals-code/rag_evals_inventory.py`, `agent-evals-notes/component_evals_code_explainer.html`)
5. [Tool-Use Evaluation: Invocation, Efficiency, Attribution & Cost](#5-tool-use-evaluation-invocation-efficiency-attribution--cost) (`agent-evals-code/tool_evals_inventory.py`, `agent-evals-notes/component_evals_code_explainer.html`)
6. [Routing & Planning Evaluation with LangGraph](#6-routing--planning-evaluation-with-langgraph) (`agent-evals-code/langgraph_router.py`, `agent-evals-notes/component_evals_code_explainer.html`)
7. [Synthetic Test Data, Error Analysis & Custom Annotators](#7-synthetic-test-data-error-analysis--custom-annotators) (`agent-evals-code/annotator.html`, `agent-evals-notes/evals_explained.html`)
8. [Human Subjectivity & Judge Alignment (Cohen's Kappa)](#8-human-subjectivity--judge-alignment-cohens-kappa) (`agent-evals-code/judge_agreement.py`, `agent-evals-notes/evals_explained.html`)
9. [How All Building Blocks Connect](#9-how-all-building-blocks-connect)
10. [Quick Self-Check Questions](#10-quick-self-check-questions)

---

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

## 4. RAG Evaluation: Separating Retrieval from Generation

**Reference files:** `agent-evals-code/rag_evals_inventory.py`, `agent-evals-notes/component_evals_code_explainer.html`

### Concept

A RAG system has two distinct failure points: **finding the right passages** (retrieval) and **answering faithfully from them** (generation). Evaluating both separately tells you whether to fix your embeddings/top-`k` retrieval or fix your generation prompt.

### How It Works

```text
Query ──► Embed (text-embedding-3-small) ──► Cosine Similarity Top-k
                                                    │
                    ┌───────────────────────────────┴───────────────────────────────┐
                    ▼                                                               ▼
        Retrieval Metric (no LLM)                                        Generation (gpt-6-luna)
        • Recall@k vs relevant_docs                                      • Context Relevance (judge)
                                                                         • Answer Groundedness (judge)
                                                                         • Answer Correctness (judge)
```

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

## 6. Routing & Planning Evaluation with LangGraph

**Reference files:** `agent-evals-code/langgraph_router.py`, `agent-evals-notes/component_evals_code_explainer.html`

### Concept

In multi-specialist architectures, a **router** decides which downstream specialist handles a query. Because a misrouted question fails before the right specialist ever sees it, routing should be evaluated as its own standalone classification component.

### How It Works

```text
User Query ──► [router node: with_structured_output(Route)]
                      │
                      ├── "reorder"  ──► [reorder specialist]  ──► END
                      ├── "forecast" ──► [forecast specialist] ──► END
                      └── "supplier" ──► [supplier specialist] ──► END
```

1. **Constrained structured output**: A Pydantic `Route` schema with `Literal["reorder", "forecast", "supplier"]` bound via `llm.with_structured_output(Route)` forces the router to emit exactly one valid category label.
2. **Conditional graph edges**: LangGraph's `StateGraph` wires `add_conditional_edges("router", route_edge, ...)` to dispatch each query to the matching specialist node, where each specialist uses the same base model with a tailored system prompt.
3. **Isolated evaluation**: Because `state["category"]` is recorded cleanly in the graph state, you can measure **routing accuracy** directly against expected labels before ever grading the specialist's prose.

---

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

## 9. How All Building Blocks Connect

Every file in `07-agent-evals` fits into one continuous, evidence-driven improvement loop around the warehouse inventory advisor:

```text
1. Build Test Data ──► Dimensions → Tuples → Natural Queries + Golden Reference Answers
                                            │
2. Run Component Evals                      ▼
   ├── langgraph_router.py         (Routing accuracy across reorder / forecast / supplier)
   ├── prompt_evals_inventory.py   (Prompt V1 vs V2 → prompt_eval_results.csv)
   ├── rag_evals_inventory.py      (k=1/2/3 + prompts → Recall@k + 3 judge metrics → rag_eval_results.csv)
   └── tool_evals_inventory.py     (Precision, recall, efficiency, attribution, latency, cost)
                                            │
3. Human Review & Error Analysis            ▼
   └── annotator.html              (Blind 👍/👎 + qualitative notes → ..._feedback.csv)
                                   (Open → Axial → Selective coding to find top root cause)
                                            │
4. Validate & Calibrate Judge               ▼
   └── judge_agreement.py          (Cohen's kappa + disagreement audit → refine judge rubric)
                                            │
5. Iterate ─────────────────────────────────┘ (Fix top failure mode, rerun full eval suite)
```

---

## 10. Quick Self-Check Questions

1. **Your prompt says "Answer the question," and the agent gives technically accurate replies that miss hidden edge cases. Which of the Three Gulfs is this?**
   - The **Gulf of Specification** — your expectations (handling hidden assumptions and real-world caveats) were not explicitly written into the prompt.
2. **When should you use reference-based metrics vs. reference-free metrics?**
   - Use **reference-based** metrics offline during development when you have a golden answer key (for regression testing). Use **reference-free** metrics in live production (and for open-ended tasks) where ground truth isn't available and you must check output properties like groundedness or policy compliance directly.
3. **In RAG evaluation, why can an answer score `1` on Answer Correctness yet `0` on Answer Groundedness?**
   - Because the LLM can answer correctly using its own pretraining knowledge even when the retrieved context lacked those facts. Groundedness strictly checks that *every* claim is supported by the retrieved passages.
4. **What does Tool Attribution Rate measure in `tool_evals_inventory.py`, and why does it matter?**
   - It checks whether the key numeric result returned by a tool actually appears in the agent's final response — catching agents that invoke the right calculator but ignore or overwrite its output.
5. **Why should synthetic query generation separate tuple creation from natural-language phrasing?**
   - Asking an LLM directly for many test queries produces repetitive variations of the easiest scenarios. Generating structured `(dimension_1, dimension_2, ...)` tuples first guarantees systematic coverage across edge cases before the LLM phrases each tuple into natural language.
6. **Why does `annotator.html` hide the LLM judge's scores while a human is reviewing answers?**
   - To prevent anchoring bias. If reviewers see "Judge: PASS" first, they subconsciously defer to it, destroying the independent ground truth needed to audit the judge.
7. **Two reviewers agree 85% of the time, and both mark 90% of answers as "pass." Is this strong agreement?**
   - No. Expected chance agreement is $0.90 \times 0.90 + 0.10 \times 0.10 = 0.82$, giving Cohen's kappa $\kappa = \frac{0.85 - 0.82}{1 - 0.82} \approx 0.17$ — only **slight** agreement beyond random chance.
