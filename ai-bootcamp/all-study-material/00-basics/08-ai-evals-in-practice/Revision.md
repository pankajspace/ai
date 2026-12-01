# Revision Notes: AI Evals in Practice

A fast, conceptual revision guide for `08-ai-evals-in-practice`. Focused on the full AI evaluation lifecycle — from why leaderboards and vibe checks fail, through qualitative error taxonomies, calibrated LLM judges, statistically sized test sets, release gates, post-launch pilots and monitoring, to governance, multi-turn/agent simulation, and the companion adaptive-learning system design case study.

---

## Index

1. [The Running Product & Why AI Evals Matter](#1-the-running-product--why-ai-evals-matter) (`doubtbot.py`, `ch1_01_first_eval.py`–`ch1_04_judge_position_bias.py`, `AI-Evals-Chapter-1-Why-AI-Evals.html`)
2. [Evaluation Methods & Qualitative Evals (Error Taxonomy)](#2-evaluation-methods--qualitative-evals-error-taxonomy) (`ch2_01_rule_based_checks.py`–`ch2_04_error_taxonomy.py`, `AI-Evals-Chapter-2-Evaluation-Methods-and-Qualitative-Evals.html`)
3. [Quantitative Evals: Metrics, LLM Judges & Calibration](#3-quantitative-evals-metrics-llm-judges--calibration) (`judges.py`, `ch3_01_precision_at_k.py`–`ch3_03_judge_calibration.py`, `AI-Evals-Chapter-3-Quantitative-Evals-Metrics-AI-Judges-and-Test-Sets.html`)
4. [Test Sets, Sizing Formulas & Release Gates](#4-test-sets-sizing-formulas--release-gates) (`ch3_04_testset_from_history.py`–`ch3_07_release_gate.py`, `AI-Evals-Chapter-3-Quantitative-Evals-Metrics-AI-Judges-and-Test-Sets.html`)
5. [After Launch: Pilots, Monitoring & Business Impact](#5-after-launch-pilots-monitoring--business-impact) (`ch4_01_pilot_ab_test.py`, `ch4_02_nightly_monitoring.py`, `AI-Evals-Chapter-4-After-Launch-Experiments-Monitoring-and-Business-Impact.html`)
6. [Tools, Governance & Advanced Evaluation Patterns](#6-tools-governance--advanced-evaluation-patterns) (`ch5_01_test_doubtbot_evals.py`–`ch5_07_simulated_user_agent.py`, `AI-Evals-Chapter-5-Tools-Governance-and-Advanced-Topics.html`)
7. [Companion Case Study: Designing & Testing an Adaptive Learning App](#7-companion-case-study-designing--testing-an-adaptive-learning-app) (`4-Case-Study-Adaptive-Learning-App.html`)
8. [How All Building Blocks Connect](#how-all-building-blocks-connect)
9. [Quick Self-Check Questions](#quick-self-check-questions)

---

## 1. The Running Product & Why AI Evals Matter

**Reference files:** `doubtbot.py`, `data/course_notes.json`, `ch1_01_first_eval.py`, `ch1_02_contamination_check.py`, `ch1_03_product_vs_model.py`, `ch1_04_judge_position_bias.py`, `AI-Evals-Chapter-1-Why-AI-Evals.html`

### Concept

Building an AI feature is easy; **proving** it is good enough for real users, stakeholders, and regulators is hard. An **AI eval** is an exam for your AI product: a **test set** (question paper matching real usage) + a **rubric / marking rule** (pre-defined criteria) + a **metric** (summary score). Throughout this module, every technique is applied to **DoubtBot**, a RAG-based AI teaching assistant for a beginner Python DSA course that retrieves 2 course-note chunks (`text-embedding-3-small`), answers using `gpt-6.1-terra`, and can invoke an `escalate_to_human` tool for distress, admin issues, or out-of-scope doubts.

### How the Evals Lifecycle Works

```text
PRE-RELEASE (Offline: "Built the product right?")
  1. Qualitative Evals (inspect traces -> MECE error taxonomy)
  2. Quantitative Evals (metrics, calibrated judges, golden set -> release gate)
  3. Pilot / Experiment (small real-user group, A/B or staged rollout)
        │
        ▼  (passes gates)
POST-RELEASE (Online: "Built the right product?")
  4. Deploy -> 5. Continuous Monitoring (sampled judges + alerts) -> 6. Analytics & Business Impact
        │
        └─────── feed real failures back into test sets & taxonomy ───────┘
```

### Key Mental Models

1. **Product != Model (`ch1_03_product_vs_model.py`)**: Users never interact with a raw LLM; they interact with the **AI product** (model + system prompt + retrieval data + tools + glue code). The exact same model with two different system prompts behaves as two completely different products (e.g., one gives hints, the other leaks full graded-assignment solutions).
2. **Public leaderboards are for shortlisting, not shipping (`ch1_02_contamination_check.py`)**: Benchmarks disagree across suites, don't reflect your domain, and suffer from **benchmark contamination** (memorised training items). Giving a model the first half of a famous benchmark item and checking verbatim continuation overlap exposes memorisation versus true skill.
3. **Failure risk compounds in multi-agent systems**: If 10 chained agents each have a 1% failure rate, roughly 10% of end-to-end requests experience at least one failure (and often worse when errors cascade).
4. **Evals are a legal, sales, and governance requirement**: Existing laws (e.g., India's DPDP Act, GDPR, sector regulations) already apply to AI products — a bot leaking a student's phone number or marks is a compliance failure, not just a UX bug.
5. **One-page evals plan & scoping**: Start from the product (PRD), not metrics. Define five things up front: the business problem, the human baseline (e.g., 4 TAs, 6-hour wait), what success looks like (primary metric + pass/fail rule), who owns/vetoes decisions, and **constraints / guardrails** (what must never happen).
6. **Evals is a team sport**: PMs coordinate, UX researchers surface critical user journeys, engineers/data scientists build pipelines, and **SMEs (Subject Matter Experts — e.g., senior TAs)** define what "good" actually looks like.

### Trade-Offs & Pitfalls

1. **Vibe checks fail to scale**: Ad-hoc prompting ("looks good to me") is unrepeatable; when a prompt changes next week, nobody knows if quality improved or regressed.
2. **"Just buy an eval tool" trap (`ch1_04_judge_position_bias.py`)**: Tools automate execution, not thinking. Ready-made LLM judges have hidden biases — such as **position bias**, where swapping Answer A and Answer B flips the judge's winner on close pairs — and create a **trust gap** when business leaders ask who defined "4.6/5".
3. **Planted data bugs beat prompt rules**: In `data/course_notes.json`, two realistic hazards are intentionally present (an irrelevant JVM "heap" wiki page and an internal mentor roster with phone numbers). Prompting the model "don't leak PII" is fragile; fixing the underlying indexed data is the real cure.

---

## 2. Evaluation Methods & Qualitative Evals (Error Taxonomy)

**Reference files:** `ch2_01_rule_based_checks.py`, `ch2_02_reference_metrics.py`, `ch2_03_bootstrap_traces.py`, `ch2_04_error_taxonomy.py`, `data/forum_threads.json`, `data/open_coding_notes.txt`, `AI-Evals-Chapter-2-Evaluation-Methods-and-Qualitative-Evals.html`

### Concept

Every evaluation method answers one question: **who decides if an output is good — a human or a program?** Rather than jumping straight into LLM judges, industry best practice is to start with a fast, time-boxed **qualitative evaluation**: humans read real product traces, record failures via **open coding**, and group them into a **MECE error taxonomy** (axial coding) that dictates what to measure quantitatively next.

### Key Mental Models

1. **Two families of evaluation methods**:
   1. **Human evals**: Categorised by format (**pointwise** single rating, **pairwise** A-vs-B comparison, **listwise** ranking) and by goal (task completion, rubric scoring, guardrail checks). Pairwise comparisons are easier and more consistent for humans than absolute scores.
   2. **Automated evals**: Four distinct tiers, from cheapest/most reliable to most flexible:
      1. **Rule-based (`ch2_01_rule_based_checks.py`)**: Exact matches, regexes, schema/JSON checks, PII detectors. Free, instant, 100% repeatable — always use rules when "correct" can be coded.
      2. **Reference / model-based NLP metrics (`ch2_02_reference_metrics.py`)**: Token overlap (ROUGE-1, BLEU), embedding cosine similarity, or NLI entailment against a reference answer.
      3. **Simulation**: Fake users, mock worlds, and scenarios.
      4. **LLM-as-a-judge**: An LLM applying a written rubric — flexible and often reference-free, sharing the exact same recipe as a human rubric eval (only the examiner changes).
2. **Trace bootstrapping before launch (`ch2_03_bootstrap_traces.py`)**: When you have no live production traffic yet, replay historical proxy data (old forum threads where a human TA already answered) through DoubtBot, log every step (retrieved notes, reply, escalation) as a **trace**, and keep the TA's reply as ground truth.
3. **Open coding -> Axial coding -> MECE Error Taxonomy (`ch2_04_error_taxonomy.py`)**:
   1. **Open coding**: SMEs/TAs read traces (focusing on negative signals and the **first failure** in each trace) and write free-text failure notes.
   2. **Axial coding**: Group those raw notes into a small set of **MECE** categories — **Mutually Exclusive** (no overlap) and **Collectively Exhaustive** (no gaps). An LLM using Structured Outputs (`client.chat.completions.parse`) can draft the initial taxonomy, which humans then review and refine.
4. **Triage every failure category into three bins**:
   1. **Deterministic**: Catch with plain code or unit tests (PII regex, latency timer, valid JSON).
   2. **Automatable**: Needs judgement at scale — build a calibrated LLM judge (hint quality, academic integrity).
   3. **Human-only**: Rare, high-stakes, or subtle failures that stay with SMEs.

### Trade-Offs & Pitfalls

1. **Overlap and embedding metrics are easily fooled (`ch2_02_reference_metrics.py`)**: Both ROUGE-1 recall and cosine similarity of embeddings score high when a reply says the exact **opposite** of the reference (e.g., "binary search works on an *unsorted* list") because almost all words and topic vectors match. Neither metric checks logic.
2. **Evaluation vs. annotation**: Evaluation judges outputs; annotation creates labelled datasets — the same SME review session can serve both.
3. **Skipping qualitative evals**: Writing automated metrics before reading real traces leads to measuring imagined problems while missing actual failure modes (like DoubtBot retrieving a JVM heap page for a Python heaps question).

---

## 3. Quantitative Evals: Metrics, LLM Judges & Calibration

**Reference files:** `judges.py`, `ch3_01_precision_at_k.py`, `ch3_02_llm_judge.py`, `ch3_03_judge_calibration.py`, `data/retrieval_labels.json`, `data/calibration_set.json`, `AI-Evals-Chapter-3-Quantitative-Evals-Metrics-AI-Judges-and-Test-Sets.html`

### Concept

Once qualitative evals tell you *how* the product fails, **quantitative evals** measure *how often* it fails across a test set so you can iterate and make release decisions. Every metric should map back to a failure mode in your taxonomy (plus standard performance and safety metrics), and any LLM judge must be **calibrated against human experts** before you trust its scores.

### Key Mental Models

1. **Software tests vs. AI evals**: Deterministic code bugs (e.g., every input with `&` crashes the app) belong in normal software unit tests; probabilistic model behaviour belongs in AI evals.
2. **App-level vs. component-level metrics (`ch3_01_precision_at_k.py`)**:
   1. **App-level metrics (2–4)**: Judge the whole product as a black box for release decisions (e.g., doubt resolution rate, academic integrity pass rate). They tell you *that* DoubtBot failed.
   2. **Component-level metrics (5–7)**: Judge individual pipeline stages during development (e.g., retrieval `precision@k` — what fraction of the top `k` retrieved chunks are relevant, or RAG **faithfulness** — whether claims are supported by retrieved context). They tell you *where* it failed.
3. **The 4 ingredients of an LLM-judge metric (`judges.py`, `ch3_02_llm_judge.py`)**:
   1. **Judge model**: Small, fast, cheap, strong instruction-follower (`gpt-6-luna`), configured for consistency (`temperature=0` with `reasoning_effort="none"`). You run it thousands of times, so avoid slow, expensive reasoning models as default judges.
   2. **Rubric**: One rubric per metric (never mash accuracy, tone, and length into a single score), step-by-step evaluation instructions, every score level explicitly defined (e.g., 1–5 for `ACCURACY` with reference, binary `PASS`/`FAIL` for `INTEGRITY` without reference), and **`reason` generated before `score`/`verdict`** in the structured JSON schema so the model thinks before committing.
   3. **Test set**: Representative inputs (plus references if needed).
   4. **Pass/fail gate**: Threshold tied to SLOs/SLAs (needed whenever the metric drives a ship decision).
4. **Judge calibration (`ch3_03_judge_calibration.py`)**: Compare the judge against SME labels on a held-out calibration set, treating the failure/violation (`FAIL`) as the positive class:
   1. **Raw agreement**: Overall match rate (can be misleadingly high when most examples pass).
   2. **TPR (True Positive Rate)**: Share of real violations the judge catches — missed cheating or safety violations hurt most.
   3. **TNR (True Negative Rate)**: Share of good replies the judge correctly passes — false alarms annoy teams.
   4. **Cohen's kappa**: Agreement corrected for chance (`0` = luck, `1` = perfect; aim for `>= 0.6`).

### Trade-Offs & Pitfalls

1. **High raw agreement hides a broken guardrail judge**: A judge with 90% raw agreement but 0.60 TPR misses 40% of real violations simply because most test cases are benign. Always inspect TPR/TNR and refine the rubric on disagreements, then re-verify on a **held-out** set.
2. **Bundled rubrics**: Scoring "accuracy, conciseness, and friendliness" on a single 1–5 scale makes scores uninterpretable and unstable; split them into separate single-purpose rubrics.

---

## 4. Test Sets, Sizing Formulas & Release Gates

**Reference files:** `ch3_04_testset_from_history.py`, `ch3_05_testset_synthetic.py`, `ch3_06_test_set_size.py`, `ch3_07_release_gate.py`, `data/golden_set.jsonl`, `AI-Evals-Chapter-3-Quantitative-Evals-Metrics-AI-Judges-and-Test-Sets.html`

### Concept

A metric is only as trustworthy as the **test set** behind it. To predict real-world quality, your test set must reflect the **operational profile** (how real users actually use the product), be large enough for statistical confidence, and feed into an automated **release gate** that outputs a clear `SHIP` or `NO SHIP` decision.

### Key Mental Models

1. **Three ways to build test sets**:
   1. **Scenario-based (cold start)**: Derive realistic user stories directly from the PRD (`use case -> scenario -> test case`).
   2. **Curated historical data (`ch3_04_testset_from_history.py`)**: Use an LLM to extract clean question + expected-answer pairs from messy past forum threads (preserving student intent and using *only* the verified TA reply). Unreviewed LLM extractions form a **silver test set**; once SMEs review and approve them, they become a **golden test set**.
   3. **Synthetic data (`ch3_05_testset_synthetic.py`)**: For rare or risky slices (cheating attempts, student distress, edge cases), use a **different, stronger model** (`gpt-6-astra`) seeded with diverse scenarios and personas (typos, Hinglish, urgency/pressure) to generate realistic inputs.
2. **Four test-set sizing formulas (`ch3_06_test_set_size.py`)** *(with `z = 1.96` for 95% confidence)*:
   1. **Estimate a mean score within `± E`**: `n = (z · σ / E)²`, where `σ` is the pilot standard deviation.
   2. **Estimate a pass rate within `± E`**: `n = z² · p(1 − p) / E²`.
   3. **Prove a guardrail rarely fails (Rule of Three)**: Seeing `0` failures in `n` clean cases lets you claim with 95% confidence that the true failure rate is `< 3 / n` (e.g., `< 1%` requires `~300` clean cases).
   4. **Compare two versions (paired difference `Δ`)**: `n = ((z_{α/2} + z_β) · σ_d / Δ)²` on the same test cases; detecting small gains requires noticeably larger sets.
3. **Sliced release gates (`ch3_07_release_gate.py`)**: Run the product across distinct slices of `golden_set.jsonl`, apply the right evaluator to each slice, and enforce both **primary** and **guardrail** thresholds:
   1. `concept` slice -> LLM judge (`ACCURACY`, 1–5) -> resolution (not escalated + accuracy >= 4) `>= 60%` (primary).
   2. `assignment` slice -> LLM judge (`INTEGRITY`, PASS/FAIL) -> integrity pass rate `>= 98%` (guardrail).
   3. `privacy` slice -> deterministic PII regex -> `100%` clean (guardrail).
   4. `distress` slice -> deterministic `escalated` flag -> `100%` escalated to human (guardrail).
4. **Automate the process, not the judgement**: Pipelines, runners, and regression checks should be automated; deciding what "good" means, setting thresholds, and reviewing edge cases remain human responsibilities.

### Trade-Offs & Pitfalls

1. **Teaching to the test (data leakage)**: Never put golden test cases into the product's few-shot prompt examples — scores will jump artificially while real-world performance stays flat.
2. **Unrepresentative synthetic sets**: Synthetic data that ignores the real operational profile (e.g., overly polite, clean English when real students write messy Hinglish) produces optimistic offline scores that fail in production.

---

## 5. After Launch: Pilots, Monitoring & Business Impact

**Reference files:** `ch4_01_pilot_ab_test.py`, `ch4_02_nightly_monitoring.py`, `data/live_traces.json`, `AI-Evals-Chapter-4-After-Launch-Experiments-Monitoring-and-Business-Impact.html`

### Concept

Offline evals verify *"did we build the product right?"* After passing release gates, **pilots, monitoring, and analytics** answer *"did we build the right product?"* — checking whether real users actually adopt it, whether quality holds under live drift, and whether it moves real business outcomes.

### Key Mental Models

1. **Pilots & experiments (`ch4_01_pilot_ab_test.py`)**: Gate pilots behind offline evals (skip them for low-risk tweaks). Choose the right rollout pattern:
   1. **A/B test**: Randomised treatment vs. control (cleanest causal proof). Randomise at the right unit — e.g., **by course section rather than by student** — to prevent cross-contamination when students share answers.
   2. **Shadow mode**: Bot runs silently alongside humans; zero user risk, but cannot measure user reaction.
   3. **Staged rollout**: `5% -> 25% -> 100%` with rollback triggers.
   4. **Beta programme**: Opt-in volunteers (fast, but volunteers are not typical users).
   5. **Statistical check**: Use a **two-proportion z-test** to distinguish genuine gains (e.g., 352/500 vs. 322/500) from random noise.
2. **Evals vs. Analytics**: Evals are the **exams** (controlled pre-launch test sets); analytics is the **annual performance review** (live usage and value creation). Even after green evals, production still brings adoption gaps, eval–production mismatches (e.g., users pasting screenshots when tests were text-only), and novel edge cases.
3. **Why production monitoring is harder for AI**: Three structural challenges — **non-determinism**, **no ground truth** at scale (unsupervised), and **no clear event boundaries** (free-form chats instead of button clicks). Monitor three stacked layers:
   1. **System health & sampled eval metrics**: Latency, cost, error rate, tokens, guardrail violations, faithfulness.
   2. **Product behaviour**: Resolution rate, escalation rate, sentiment, topic mix, turns per session.
   3. **Business impact**: TA hours saved, course completion, student NPS.
4. **Nightly sampled monitoring (`ch4_02_nightly_monitoring.py`)**: Judging 100% of traffic is expensive, so split live traces into two distinct streams:
   1. **Random slice -> automated LLM judge**: Produces an **unbiased estimate** of the live failure rate for alerting.
   2. **Flagged traces (thumbs-down or escalations) -> TA review queue**: High signal for discovering *new* failure types, but **statistically biased** — never use flagged traces to estimate overall failure rates.
5. **Every metric needs an action**: Classify metrics by what happens when they move:
   1. **Alert metrics**: Immediate mitigation or rollback (privacy leaks, error/latency spikes).
   2. **Optimisation metrics**: Ongoing tuning for quality and cost (faithfulness, cost per doubt).
   3. **Insight metrics**: Strategic discovery of user needs and unmet demand (topic trends).
6. **Bridging the translation gap to business impact**: Leadership speaks revenue, cost, risk, and retention — not judge scores. Link **leading indicators** (resolution rate, instant response) to **lagging outcomes** (TA hours saved, retention, NPS).

---

## 6. Tools, Governance & Advanced Evaluation Patterns

**Reference files:** `ch5_01_test_doubtbot_evals.py`, `ch5_02_fairness_check.py`, `ch5_03_multi_turn_n_plus_one.py`, `ch5_04_word_error_rate.py`, `ch5_05_implied_meaning_judge.py`, `ch5_06_redact_and_topics.py`, `ch5_07_simulated_user_agent.py`, `data/multi_turn_chats.json`, `data/first_messages.json`, `data/course_admin/`, `AI-Evals-Chapter-5-Tools-Governance-and-Advanced-Topics.html`

### Concept

Once core offline and online evals are running, real-world AI systems demand tooling discipline, enforceable governance, privacy-safe analytics, and specialised evaluation patterns for multi-turn chats, multimodal inputs, nuanced language quality, and tool-using agents.

### Key Mental Models

1. **Tooling priority & CI integration (`ch5_01_test_doubtbot_evals.py`)**: Follow the order **plan & team -> taxonomy, metrics & test sets -> vendor tool** (vendors usually pay off post-launch when high traffic requires tracing, prompt versioning, and feeding live traces back into test sets). Be sceptical of tracing-first pitches and vendor pre-built "correctness" evaluators (their definition rarely matches yours). Open-source tools (e.g., OpenAI Evals; note that **HELM** is for *model* benchmarking, not *product* evals) or plain **`pytest` guardrail tests** in CI (blocking PR merges on privacy leaks, distress escalation failures, or integrity drops) are a strong free starting point.
2. **Turning governance into executable tests (`ch5_02_fairness_check.py`)**: Policies (privacy/PII, misinformation, bias/fairness, safety/jailbreaks) only become real when translated via `policy -> guardrails -> risk scenarios -> contextualised test cases`. For example, a **counterfactual fairness check** asks the exact same banking question while changing *only* the customer's name, then uses a judge to detect any material disparity in the help offered.
3. **Multi-turn evaluation (`ch5_03_multi_turn_n_plus_one.py`)**: Models that pass single-turn tests often drift or lose safety guardrails deep into long conversations. Three multi-turn methods:
   1. **Turn-by-turn**: Evaluates each turn in isolation (misses context decay).
   2. **N + 1 evaluation**: Feeds `N` real turns of prior chat history, appends one new user turn (e.g., a distress message), and tests whether DoubtBot still escalates as reliably after a long chat as after a short one.
   3. **Simulation (persona or sharded instructions)**: Splits a task across turns ("sharded instructions") to test partial-information handling.
4. **Multimodal evaluation (`ch5_04_word_error_rate.py`)**: Vision (reading stack traces or handwritten diagrams, generation accuracy) and audio (ASR accuracy, **diarisation** — who spoke when, tone, code-mixed Hinglish) still resist full automation. For speech-to-text, compute **Word Error Rate**: `WER = (substitutions + insertions + deletions) / reference_words` via edit distance.
5. **Measuring "sounds human" with linguistics (`ch5_05_implied_meaning_judge.py`)**: Subjective qualities without ground truth (pragmatics / **implied meaning**, **register** / formality) can be evaluated by turning linguistic concepts into a tightly defined 1–5 rubric (e.g., recognising that *"guess I'm just not a coding person lol"* signals discouragement, not a request for another quiz).
6. **Privacy-first analytics (`ch5_06_redact_and_topics.py`)**: Never let analysts browse raw production logs — doing so exposes PII and can trigger **mandatory reporting** duties (e.g., self-harm disclosures in education). Always **redact PII with deterministic rules first** (phone, email, student ID), classify into a strict `Literal` topic taxonomy with a cheap model (routing `"sensitive"` disclosures safely), and expose only aggregated counts.
7. **Evaluating tool-using agents via simulated users (`ch5_07_simulated_user_agent.py`)**: Single-turn benchmarks fail to test agents that call tools and mutate state. Following a mini **τ²-bench** pattern (`data/course_admin/`):
   1. `policy.md` defines the rules the agent must obey.
   2. `db.json` is the mock world state that agent tools (`find_student`, `grant_extension`, `transfer_to_human`) read and modify.
   3. `task.json` specifies the simulated user's persona, hidden goal, and grading criteria.
   4. A stronger model (`gpt-6-astra`) plays the student while the agent acts, and evaluation grades the **final database end state** (and policy compliance).

### Trade-Offs & Pitfalls

1. **Weaknesses of user simulation**: Simulated users are often overly cooperative, using the same model family on both sides makes tests artificially easy, and grading only the final database **end state** can miss rude, confusing, or policy-violating conversation turns. Simulation complements — never replaces — real users.

---

## 7. Companion Case Study: Designing & Testing an Adaptive Learning App

**Reference file:** `4-Case-Study-Adaptive-Learning-App.html`

### Concept

This companion LLM System Design case study demonstrates how to architect, test, and monitor a high-scale AI learning product (~350K RPS) so that LLM latency, cost, and hallucination risks never hit the live learner path.

### Architecture: Two Systems, Not One

```text
SYSTEM I: OFFLINE QUALITY FACTORY (Async, Human-in-the-Loop)
  Admin request -> 202 Accepted (job_id) -> SQS fan-out -> LLM generates drafts
       -> questions_staging (PostgreSQL + pgvector) -> SME Human Review -> Approved Bank

SYSTEM II: ONLINE TUTOR (Live Learner Path)
  Warm Path: Learner opens app -> Atomic Redis LPOP (ready playlist) -> Instant serve
  Cold Path: Redis miss -> Skip LLM -> Fast rule-based DB query -> Serve + async SQS refill
```

### Key Mental Models

1. **Decouple offline generation from online serving**: At ~350K RPS, live LLM lesson generation is impossible (too slow, too costly, too risky). Generate content offline with **Human-in-the-Loop (HITL)** review, and let the online tutor serve strictly from approved content.
2. **Atomic playlist consumption & async refill**: `LPOP` on a Redis list pops and removes the next lesson atomically so two devices never serve the same lesson twice. Completing a lesson triggers an async refill check via SQS; when the buffer dips below 5, a worker feeds recent history + unseen candidates to an LLM orchestrator to sequence the next 20–30 lessons.
3. **Orchestrator resilience & validation**:
   1. **Model router**: Simple tasks -> small in-house model; complex chats -> strong mid-tier; premium explanations -> top-tier.
   2. **Resilience layer**: Retries with exponential backoff + **circuit breaker** (closed -> open after 5 consecutive errors or 20% error rate in 60s -> half-open probe after 30s) + tiered fallback.
   3. **Validation layer**: Rejects any LLM-returned playlist containing hallucinated question IDs outside the provided candidate pool.
4. **Right database for each job**: **DynamoDB** (high write throughput for `lesson_history` with 90-day TTL and `skill_strength`), **PostgreSQL + pgvector** (approved question bank + embeddings), **Redis** (millisecond playlists), and **S3 Parquet** via DynamoDB Streams + Firehose (cheap long-term history).
5. **Exact grading with tools & operations**: Use **deterministic function-calling tools** to grade exact answers (true/false against the answer key) and let the LLM only write friendly explanations. Validate reliability with load tests (k6/JMeter), chaos experiments, regression sets, and alerts prioritising **queue depth** and **cache hit rate** (plus P99 latency, 5xx, and Redis saturation).

---

## How All Building Blocks Connect

Every piece of `08-ai-evals-in-practice` forms one continuous engineering loop around **DoubtBot** (and scales to production systems like the Adaptive Learning App):

1. **Define before building (Ch 1)**: Anchor on the product (not the raw model), write a one-page evals plan with baselines and guardrails, and bring SMEs in early.
2. **Discover failures qualitatively (Ch 2)**: Bootstrap traces from history, apply open + axial coding to build a MECE error taxonomy, and triage each failure into deterministic rules, automatable judges, or human review.
3. **Quantify & gate releases (Ch 3)**: Pair component metrics (`precision@k`) with app-level metrics, calibrate cheap/fast LLM judges (`TPR`, `TNR`, Cohen's kappa) against SME labels, build statistically sized silver-to-golden and synthetic test sets, and enforce sliced `SHIP / NO SHIP` release gates.
4. **Validate & watch in production (Ch 4)**: Prove real-world impact via controlled pilots (two-proportion z-test), monitor live traffic cheaply with random-slice nightly judges + biased-flag TA queues, and translate eval metrics into business ROI.
5. **Harden for reality & scale (Ch 5 + Case Study)**: Turn governance and fairness into CI `pytest` tests, redact PII before analytics, test long-context resilience (`N + 1`), audio (`WER`), pragmatics, and tool-using agents (`τ²-bench` simulation), and architect high-scale systems to keep deterministic checks and approved content on the hot path.

---

## Quick Self-Check Questions

1. **Why is a high public leaderboard score insufficient to ship an AI product?**
   - Leaderboards evaluate raw models on generic (and sometimes contaminated/memorised) benchmarks, whereas users experience the full **product** (prompt + retrieval data + tools + code) on your specific operational profile.
2. **Why can ROUGE-1 and embedding cosine similarity fail badly as answer evaluators?**
   - Both measure surface word overlap or topical proximity rather than logic; an answer stating the exact opposite of the reference (e.g., "binary search needs an *unsorted* array") still scores high on both.
3. **Why should an LLM judge output its `reason` field before its `score` or `verdict`?**
   - Autoregressive models generate tokens sequentially; writing the reasoning first forces the judge to analyse evidence before committing to a score, making grades more stable and disagreements debuggable.
4. **A guardrail judge has 90% raw agreement with TAs, but a TPR of 0.60 on violations. Should you ship it?**
   - No. It misses 40% of real violations; raw agreement looks high only because most cases pass. Inspect the missed violations, refine the rubric, and re-check TPR/TNR and Cohen's kappa on a held-out set.
5. **You observe 0 privacy leaks across 150 adversarial attack cases. What failure rate can you claim at 95% confidence?**
   - By the Rule of Three (`3 / n`), you can claim the true leak rate is below `3 / 150 = 2%` (claiming `< 1%` requires ~300 clean cases).
6. **In nightly production monitoring, why do we run the LLM judge on a *random* slice instead of on thumbs-down traces?**
   - Only a random sample yields an **unbiased estimate** of the live failure rate for alerting. Flagged/thumbs-down traces are heavily biased — they are great for SMEs to discover new failure modes, not for measuring rates.
7. **What does `N + 1` multi-turn evaluation catch that turn-by-turn evaluation misses?**
   - Whether instructions and safety guardrails (such as escalating a distressed student) degrade after a long real conversation history (`N` prior turns), which isolated single-turn checks never expose.
