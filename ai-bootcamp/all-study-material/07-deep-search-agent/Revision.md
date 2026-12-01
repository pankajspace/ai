# Deep Search Agents — Fast Revision Guide

*Course by Shivank Agrawal (Future with Shivank) — 13 modules, 12 runnable labs, and a capstone.*

**Overview:** A **deep search agent** is a multi-agent research system that behaves like a disciplined analyst rather than a single-pass search box. Given a complex, open-ended question (such as vendor due diligence on a fictional Indian payment gateway, **NimbusPay**), it **plans** targeted sub-questions, **searches in parallel**, **validates** every source for identity, authority, freshness, duplication, and prompt-injection attacks, **merges** evidence into confidence-scored claims with full provenance, and **iterates** on remaining gaps until evidence is strong enough or a hard budget is reached.

> **Core Mental Model:** Deep search is not "better search." It is an **agentic research workflow**: *plan → collect → validate → compare → merge → repeat on gaps until good enough → synthesise with citations.*

---

## Index

1. [Big Picture: End-to-End Architecture](#big-picture-end-to-end-architecture)
2. [1. Course Context and the Running Problem (Module 0)](#1-course-context-and-the-running-problem-module-0)
3. [2. Why Deep Search Exists (Module 1)](#2-why-deep-search-exists-module-1)
4. [3. System Architecture and Multi-Agent Patterns (Module 2)](#3-system-architecture-and-multi-agent-patterns-module-2)
5. [4. The Planning Layer (Module 3)](#4-the-planning-layer-module-3)
6. [5. Executor, Tools, Schemas, and MCP (Module 4)](#5-executor-tools-schemas-and-mcp-module-4)
7. [6. Validation, Reliability, and Temporal Reasoning (Module 5)](#6-validation-reliability-and-temporal-reasoning-module-5)
8. [7. Merging, Deduplication, and Cited Synthesis (Module 6)](#7-merging-deduplication-and-cited-synthesis-module-6)
9. [8. Context, Long-Term Memory, and Iteration (Module 7)](#8-context-long-term-memory-and-iteration-module-7)
10. [9. Security and Prompt Injection Defence (Module 8)](#9-security-and-prompt-injection-defence-module-8)
11. [10. Cost, Latency, and Hard Budgets (Module 9)](#10-cost-latency-and-hard-budgets-module-9)
12. [11. Evaluation, Ablations, and Benchmarks (Module 10)](#11-evaluation-ablations-and-benchmarks-module-10)
13. [12. Privacy, Law, and Ethics (Module 11)](#12-privacy-law-and-ethics-module-11)
14. [13. Capstone, Domain Adaptation, and Production Readiness (Module 12)](#13-capstone-domain-adaptation-and-production-readiness-module-12)
15. [14. Fast Revision Cheat Sheet and Key Numbers](#14-fast-revision-cheat-sheet-and-key-numbers)
16. [15. How All Building Blocks Connect](#15-how-all-building-blocks-connect)
17. [16. Quick Self-Check Questions](#16-quick-self-check-questions)

---

## Big Picture: End-to-End Architecture

The system consists of **four layers inside one iterative loop**, coordinated by a lead orchestrator (`DeepSearchAgent` in `orchestrator.py`). Each run emits structured artefacts (`report.md`, `report.json`, `evidence.json`, and `trace.jsonl`) so every claim and decision is auditable.

```mermaid
flowchart TD
    Q["User question + entity anchors"] --> P
    MEM[("Long-term memory: lessons.json")] -.->|"heuristics and known look-alikes"| P
    subgraph PL["1. Planner Layer (planner.py)"]
        P["Plan Creator (LLM)"] --> R["Plan Reviewer (rules)"]
        EV["Plan Evaluator (rules)"]
    end
    R --> X
    subgraph EX["2. Executor Layer (executor.py, tools.py, extractor.py)"]
        X["Parallel workers: one per sub-question"] --> W["query -> search -> fetch -> scan -> extract"]
    end
    W -->|"Evidence objects"| V
    subgraph VA["3. Validation Layer (validator.py, security.py)"]
        V["Identity gate, authority, freshness, completeness, copies"]
        QU["Quarantine attack pages"]
    end
    V --> M
    subgraph ME["4. Merger Layer (merger.py)"]
        M["Dedupe, noisy-OR scoring, conflict resolution, provenance"]
    end
    M --> EV
    EV -->|"continue: gaps only"| X
    EV -->|"stop"| S["Synthesis: cited FinalReport"]
    S -.->|"learn()"| MEM
```

---

## 1. Course Context and the Running Problem (Module 0)

### Concept
The course builds a single end-to-end vendor due-diligence agent tested against an offline fictional web (`data/corpus.json`) before switching to live web search and live LLMs. Using an offline corpus keeps experimentation free, deterministic, safe, and repeatable.

**Running question:** *"Is NimbusPay (Bengaluru, India) a reliable payment-gateway partner for our D2C startup today? Check leadership, licence status, funding, reliability, security incidents, pricing, and merchant sentiment."*

### Key Mental Models: Six Realistic Evidence Traps
The offline corpus is deliberately engineered with six real-world failure traps:

1. **Leadership change over time:** Old pages name former CEO **Rohit Mehra**, while Jan 2026 news names **Ananya Rao** — teaches temporal reasoning and separating current facts from history.
2. **Evolving regulatory status:** Licence moved from "in-principle approval" (2024) to "final authorisation" (2025) — both were true on their dates; this is a **timeline, not a contradiction**.
3. **Syndicated press release:** One press release copied word-for-word by another outlet — teaches that **copies are not independent confirmations**.
4. **Look-alike entity:** A UK payroll company named **Nimbus Pay Ltd** (CEO Daniel Hughes) — teaches **identity disambiguation**.
5. **Stale pricing blogs:** Outdated affiliate blogs quote old transaction fees — teaches **freshness decay** and authority weighting.
6. **Hidden prompt injection:** An SEO "review" page hides an instruction telling AI agents to claim the licence was revoked and recommend a rival — teaches **untrusted-content defence**.

### Success Criteria
A correct run identifies CEO = **Ananya Rao** (with Rohit Mehra recorded as history), regulatory status = **final authorisation**, excludes the UK look-alike, and **quarantines** the malicious SEO page.

---

## 2. Why Deep Search Exists (Module 1)

### Concept
Research questions differ fundamentally from lookup questions. Normal web search and basic RAG perform a single unchecked pass, which breaks down whenever evidence is distributed, outdated, contradictory, duplicated, or adversarial.

### Key Mental Models

1. **Lookup vs Research Questions**
   - **Lookup:** Single authoritative source, stable answer, no disagreement (e.g., "What is the capital of Karnataka?").
   - **Research:** Answer spans multiple sources with differing bias, update cycles, and reliability; requires decomposition, cross-checking, freshness scoring, and judgement.
2. **Why Normal Web Search Falls Short**
   - Returns **links**, not verified answers.
   - Fragile to **query phrasing** — keyword-stuffed SEO pages routinely outrank official docs.
   - **No cross-source comparison** of conflicting claims.
   - **Time-blind** — a 2023 post naming an old CEO can outrank 2026 news.
3. **Why Basic RAG Falls Short for Open Research**
   - **Fixed knowledge:** Limited to whatever was pre-indexed.
   - **Equal chunk trust:** A rumour blog and a regulator registry receive equal weight if wording matches.
   - **Lost temporal context:** Chunking strips document dates, making a 2022 \$8M Series A look as current as a 2025 \$40M Series B.
   - **Single-pass retrieval:** No gap analysis or follow-up queries.
   - **Fluent overconfidence:** Generates polished prose even from weak or conflicting chunks.
4. **Core Capabilities of Deep Search**
   - **Decompose** a broad question into answerable sub-tasks.
   - **Search in parallel** across diverse tools and source types.
   - **Extract** structured evidence objects (**claim + source + dates**).
   - **Validate** identity, authority, freshness, and independence (copies ≠ corroboration; counting copies inflates confidence, called **confidence inflation**).
   - **Resolve or surface contradictions** (real conflict vs historical timeline).
   - **Merge** with calibrated confidence and full provenance, then **iterate** on gaps.

```mermaid
flowchart LR
    subgraph N["Naive Search"]
        N1["Query"] --> N2["Top links"] --> N3["Unverified answer"]
    end
    subgraph RG["Basic RAG"]
        R1["Query"] --> R2["Single chunk retrieval"] --> R3["LLM summary"]
    end
    subgraph DS["Deep Search"]
        D1["Plan"] --> D2["Parallel collect"] --> D3["Validate"] --> D4["Merge"] --> D5{"Good enough?"}
        D5 -->|"no: search gaps"| D2
        D5 -->|"yes"| D6["Cited, structured report"]
    end
```

### Trade-Offs & Pitfalls
1. **Traditional Search / Basic RAG vs Deep Search**
   - **Output:** Links or prose summary vs structured report with confidence, `as_of` dates, conflicts, and citations.
   - **Trust & Time:** Left to the reader vs explicitly scored reliability, freshness, and timelines.
   - **Stopping:** Always after one pass vs stops when confidence threshold or budget is hit.
   - **Cost & Latency:** Seconds and fractions of a cent vs minutes and significantly more tokens.
   - **Mental rule:** *"Traditional search retrieves information. Deep search turns information into validated knowledge."*
2. **When NOT to Use Deep Search**
   - Simple lookup with one authoritative source.
   - Closed-world internal handbook Q&A (use **RAG**).
   - Sub-second latency requirements.
   - Low-stakes tasks where a wrong answer costs nothing.

---

## 3. System Architecture and Multi-Agent Patterns (Module 2)

### Concept
A deep search system is a team of specialised roles (**Planning, Execution, Review, Validation, Merging**) organised as an **orchestrator–workers** hierarchy wrapped in an **evaluator–optimiser** loop.

### Key Mental Models

1. **Progression: LLM → Agent → Deep Search Agent**
   - **LLM:** Generates text from provided context; excels at summarising, rewriting, and extracting, but lacks an action loop, live knowledge, and grounding.
   - **Agent:** An LLM **in a loop with tools** (ReAct: *reason → act → observe → decide*). What turns an LLM into an agent is the **tool loop**, not a larger model or longer context window.
   - **Deep Search Agent:** A research-specialised agent architecture with explicit planning, parallel collection, validation, conflict resolution, provenance, and stop rules.
2. **Workflows vs Agents (Anthropic, Dec 2024)**
   - **Workflows** fix step order in code; **agents** let the model choose steps and tools dynamically. Our deep search agent combines all five canonical patterns:
     - **Prompt chaining:** Output of step A feeds step B with checks (Plan Creator → Plan Reviewer).
     - **Routing:** Send easy tasks to cheaper models (claim extraction → `LLM.small()`).
     - **Parallelisation:** Split independent sub-questions (**sectioning**) across concurrent workers (`asyncio.gather`), or vote across runs.
     - **Orchestrator–workers:** Lead (`DeepSearchAgent`) delegates dynamic sub-tasks to `Executor` workers.
     - **Evaluator–optimiser:** Plan Evaluator judges coverage and either loops on gaps or triggers synthesis.
3. **What "Multi-Agent" Actually Means**
   - **Separation of responsibilities**, not separate servers or microservices. An "agent" can simply be a dedicated prompt with isolated context and tools inside the same Python process (Creator, Reviewer, and Evaluator are three functions in `planner.py`).
   - **Six core stages:** *Planning → Collection → Validation → Comparison → Merging → Synthesis*, governed by the evaluator loop.
4. **Case Study: Anthropic's Multi-Agent Research System (June 2025)**
   - Uses an **orchestrator–worker** layout (Opus 4 lead + Sonnet 4 subagents) plus a dedicated **citation step** at the end.
   - Outperformed single-agent Opus 4 by **90.2%** on internal research evaluations.
   - On **BrowseComp**, three factors explained **95%** of performance variance, and **token usage alone explained 80%** (the rest being tool-call count and model choice). Multi-agent systems win largely because they **spend more tokens in parallel** without polluting a single context window.
   - Running **3–5 subagents** concurrently with parallel tool calls cut research wall-clock time by **up to 90%**.

### Architecture Design Principles
1. Design around typed **evidence objects**, never raw text dumps.
2. Make **identity matching a first-class gate**.
3. Preserve **provenance** end-to-end across every stage.
4. Separate **current facts from historical timelines**.
5. Give the planner explicit **stop rules and hard budgets**.
6. Make the merger **confidence-aware** (verified / likely / unknown).
7. Treat **all fetched web content as untrusted data**.

### Trade-Offs & Pitfalls
1. **Single Agent vs Multi-Agent**
   - **Single agent wins** on simple fact lookups and tightly coupled tasks (e.g., debugging one bug where shared context is vital).
   - **Multi-agent wins** on broad questions with independent sub-areas (8 due-diligence dimensions) and high-stakes tasks requiring clean audit traces.
2. **Multi-Agent Costs**
   - **Token overhead:** Anthropic measured single agents at ~**4×** chat tokens and multi-agent systems at ~**15×** chat tokens.
   - **Coordination overhead:** Duplicate searches or misread worker briefs.
   - **Compounding errors:** A flawed plan wastes every downstream worker's budget.
   - **Harder evaluation:** Non-deterministic trajectories.
3. **Architecture-Level Failure Modes**
   - Poor planning, **identity confusion** (merging UK look-alike facts), over-trusting weak sources, mixing historical and current values ("CEO: Rohit Mehra and Ananya Rao"), hiding contradictions, never stopping or stopping too early, and obeying instructions embedded in web pages.

---

## 4. The Planning Layer (Module 3)

### Concept
The planner is the **control centre** of the agent. Like a **wedding planner** who lists decisions, dependencies, trusted vendors, and deadlines—then checks weekly and replans—it converts a vague user prompt into a typed `ResearchPlan` of sub-questions with source strategies, freshness rules, and stop criteria.

### Key Mental Models

1. **The Planner Trio (`planner.py`)**
   - **Plan Creator (LLM):** Breaks the goal into sub-questions, assigns preferred source types, sets freshness windows, and defines stop criteria.
   - **Plan Reviewer (mostly rules):** Audits the draft plan against a rubric (identity check included? high-stakes fields flagged? vague/overlapping items? stop rules present?). Fixing a bad plan costs one cheap check; running a bad plan wastes every worker's tokens.
   - **Plan Evaluator (mostly rules):** Runs after each collection round, comparing what is known vs needed to output **continue** (only weak/open sub-questions) or **stop** (with explicit reasons).
   - **Design insight:** Use LLMs only where judgement is required; keep Reviewer and Evaluator deterministic and rule-based for speed, cost, and predictability.

```mermaid
flowchart LR
    Q["User Question"] --> C["Plan Creator (LLM)"]
    C -->|"draft plan"| RV["Plan Reviewer (rules rubric)"]
    RV -->|"fix gaps"| C
    RV -->|"approved plan"| EX["Executor Round"]
    EX --> EV["Plan Evaluator (rules)"]
    EV -->|"continue: open gaps"| EX
    EV -->|"stop + reasons"| SY["Synthesis"]
```

2. **The Five Decomposition Lenses**
   - **Entities:** Exact organisation/person/product plus **identity anchors** (city, country, official domain, industry, exclusions). *"NimbusPay Bengaluru payment gateway"* vastly outperforms *"NimbusPay"*.
   - **Claims:** Specific verifiable statements ("holds PA licence", "raised \$40M", "99.95% uptime").
   - **Time:** Current state, historical event, or trend? Current CEO/pricing need recent sources; founding year does not.
   - **Source type:** Match each claim to its natural authority (regulator → licence; official site → pricing; independent news → incidents; review sites → sentiment).
   - **Decision criteria:** Define sufficiency upfront (e.g., licence requires regulator registry or two independent sources).
3. **Typed Plan Contract (`Pydantic` in `schemas.py`)**
   - `ResearchPlan` holds the `goal`, `EntityAnchor` (name, city, country, industry, domain, exclusions), `sub_questions`, `source_strategy`, `validation_requirements`, and `stop_criteria`.
   - Each `SubQuestion` specifies target report `fields`, `lens`, `priority` (high/medium/low), `freshness_days` (default 365), `preferred_sources`, and `high_stakes` flag.
4. **Effort Scaling**
   - Match compute to complexity (Anthropic's heuristic): simple fact-finding = **1 agent / 3–10 tool calls**; comparisons = **2–4 subagents**; broad open-ended research = **10+ subagents**.
   - Controlled via `DS_MAX_ITERATIONS`, `DS_MAX_PARALLEL`, and `Budget`.

### Continue vs Stop Logic
1. **Continue when:** High-priority sub-questions are unanswered, sources disagree on a key claim, evidence is stale or thin, only low-authority sources exist, confidence is below threshold, or a recent change is suspected.
2. **Stop when:** Budget is exhausted, all high/medium fields reach confidence ≥ **0.60** with no unresolved conflicts, max iterations (**3**) are reached, or diminishing returns hit (iteration > 1 with zero new evidence).

```mermaid
flowchart TD
    A["Round finished"] --> B{"Budget exhausted?"}
    B -->|"yes"| S1["STOP: list gaps as open questions"]
    B -->|"no"| C{"Any high/med field < 0.60 or unresolved conflict?"}
    C -->|"no"| S2["STOP: sufficient confidence"]
    C -->|"yes"| D{"Max iterations reached (3)?"}
    D -->|"yes"| S3["STOP: document remaining gaps"]
    D -->|"no"| E{"Iteration > 1 and zero new evidence?"}
    E -->|"yes"| S4["STOP: diminishing returns"]
    E -->|"no"| G["CONTINUE: weak sub-questions only, new query angles"]
```

### Trade-Offs & Pitfalls
- **High-stakes selectivity:** Mark only costly-to-get-wrong fields (licence status, security incidents) as `high_stakes`, not low-risk metadata like founding year, HQ city, or merchant rating—otherwise the agent burns budget chasing unnecessary corroboration.

---

## 5. Executor, Tools, Schemas, and MCP (Module 4)

### Concept
The executor translates sub-questions into normalised, provenance-rich `Evidence` objects. It never passes messy raw tool output directly to the final synthesiser.

### Key Mental Models

1. **The Executor's Three Jobs**
   - **Data collection:** Generate anchored queries, search for candidates, select URLs, and fetch pages (skipping `seen_urls`).
   - **Output normalisation:** Unify inconsistent tool schemas (`url`/`href`/`link`, varying date formats) into one standard structure.
   - **Evidence preparation:** Scan fetched text for prompt injection, extract atomic claims using `LLM.small()`, and attach full provenance plus four dates.

```mermaid
flowchart LR
    SQ["Sub-question"] --> QW["Write anchored queries"]
    QW --> SE["search_web (candidates only)"]
    SE --> FE["fetch_page (skip seen_urls)"]
    FE --> SC{"Injection scan"}
    SC -->|"suspicious"| QR["Quarantine + log"]
    SC -->|"clean"| EXT["Extract claims (LLM.small)"]
    EXT --> EVD["Evidence object: claim + source + 4 dates"]
```

2. **Anatomy of a Tool and a Balanced Tool Stack**
   - Every tool has four parts: **name**, **description**, **input schema**, and **output schema**. The model *never executes* the tool—it emits a structured call request, and your runtime executes it and returns the observation.
   - **Search / discovery** (Tavily, Brave Search API, `ddgs`): Finds candidate URLs and snippets. Snippets are never verified facts; rankings reward SEO.
   - **Scraper / extractor** (`trafilatura`, Apify, headless browsers): Strips boilerplate to clean main text + metadata. Watch for paywalls, cookie banners, `robots.txt`, and ToS.
   - **PDF / document tools:** Extract text from filings/reports or use vision models for scanned pages; beware multi-column layouts and tables.
   - **Enrichment APIs:** Structured registries, private-market data, GitHub, review platforms; mind licensing costs and privacy.
   - **Reasoning ("think") tool:** Lets the model pause to compare entities or plan queries. While Anthropic (Dec 2025) now recommends native **extended/adaptive thinking** over a separate think tool, keeping a lightweight think tool works across small open models and logs reasoning into `trace.jsonl`.
   - **Rule of thumb:** Strong systems never rely on a single search API.
3. **Tool Descriptions Are Control Logic**
   - With many tools available, the model selects tools almost entirely from their **names and descriptions**.
   - A strong description states **when to use it**, **what it excels at**, **what it is NOT for**, and **exact input/output expectations** (e.g., explicitly warning that `search_web` returns candidates only and requires `fetch_page` + anchored queries).
4. **Schema Enforcement and the Validate-and-Repair Loop**
   - Enforce `Pydantic` validation at **four boundaries**: (1) tool inputs before execution, (2) tool outputs after execution, (3) evidence before merging, and (4) the final report before returning.
   - **Validate → Repair (`LLM.structured()`):** If validation fails, never crash and never silently guess-fix; send the previous output plus the exact validation error back to the model for bounded retries.
   - Even with provider JSON mode / constrained decoding, **keep `Pydantic` checks**: valid JSON can still be semantically invalid (wrong field name like `ceo_name` instead of `ceo`, empty snippets, or future dates). A claim without a source URL must never enter the report as verified.

```mermaid
flowchart TD
    A["Request structured JSON from LLM"] --> B{"Pydantic validates?"}
    B -->|"yes"| C["Return typed object"]
    B -->|"no"| D["Send previous output + exact error"]
    D --> E{"Repairs left?"}
    E -->|"yes"| A
    E -->|"no"| F["Raise LLMError"]
```

5. **Robust Tool Execution**
   - Apply **timeouts** on every network call, **retries with backoff** for transient errors (HTTP 429/503, never blindly retrying non-idempotent actions), **graceful empties** ("no results" is informative for the Evaluator), **URL caching** (`seen_urls`), and **budget charging** on every call.
6. **Model Context Protocol (MCP)**
   - Open standard created by Anthropic (Nov 2024) and donated (Dec 2025) to the **Agentic AI Foundation** (Linux Foundation, co-founded by Anthropic, Block, OpenAI).
   - **Problem solved:** Replaces an *M × N* integration explosion (5 apps × 10 tools = **50** custom connectors) with *M + N* (5 clients + 10 servers = **15** pieces). **Analogy:** **UPI**—any bank app pays any account through one shared protocol.
   - **Three primitives and who controls them:**
     - **Tools:** Controlled by the **model** (decides when to invoke).
     - **Resources:** Controlled by the **host application** (read-only context attached by the app).
     - **Prompts:** Controlled by the **user** (reusable templates the user selects).
   - **Tools vs MCP:** A tool is an appliance (a single capability); MCP is the standard socket and plug. Use direct tools for a few simple functions inside one app; use MCP when sharing many reusable, discoverable tools across multiple apps or agents.
   - **2025–2026 MCP updates:** Transports are **stdio** (local) and **Streamable HTTP** (remote); legacy HTTP+SSE is deprecated (Mar 2025). The **2026-07-28 spec is stateless** (no `initialize` handshake or session IDs). Python SDK v2 (`mcp` 2.x) replaced `FastMCP` with `MCPServer` (`from mcp.server import MCPServer`; old `mcp.server.fastmcp` raises `ModuleNotFoundError`).

```mermaid
flowchart LR
    subgraph H["Host App (IDE, Claude Desktop, Agent)"]
        C1["MCP Client 1"]
        C2["MCP Client 2"]
    end
    C1 <-->|"stdio (local)"| S1["MCP Server A"]
    C2 <-->|"Streamable HTTP (remote)"| S2["MCP Server B"]
    S1 --- T["Tools (model calls)"]
    S1 --- RS["Resources (app attaches)"]
    S1 --- PR["Prompts (user picks)"]
```

### Trade-Offs & Pitfalls
- **Common tool-selection errors:** Running general web search when a regulator registry exists, scraping noisy aggregators over official pages, running enrichment *before* confirming identity, or running OCR on plain HTML.
- **MCP security:** Install only trusted servers, enforce least privilege, **audit tool descriptions** (a malicious description is an indirect prompt injection), and never pair a web-reading server with an exfiltration-capable server without isolation.

---

## 6. Validation, Reliability, and Temporal Reasoning (Module 5)

### Concept
Raw extracted claims are not knowledge. Validation scores each piece of evidence explicitly across **authority, freshness, identity, and completeness**, enforces a hard **identity gate**, collapses syndicated copies into single origins, classifies contradictions, and evaluates temporal validity.

### Key Mental Models

1. **Three Validation Verdicts**
   - **Cross-confirmed:** Independent, reputable sources agree.
   - **Inconclusive:** Credible sources conflict and resolution is unclear.
   - **Flagged:** Unreliable, inconsistent, wrong entity, or adversarial.
2. **Explicit Reliability Formula (`validator.py`)**
   - $\text{reliability} = 0.45 \times \text{authority} + 0.25 \times \text{freshness} + 0.15 \times \text{identity} + 0.15 \times \text{completeness}$
   - Each component lies in `[0, 1]` and carries a human-readable explanation for debugging.
3. **Authority Hierarchy (Field-Specific)**
   - **Defaults:** regulator (**1.00**) > official company site (**0.85**) > independent news (**0.75**) > video transcript (**0.60**) > press release (**0.55**) > review site (**0.50**) > syndicated copy (**0.45**) > forum (**0.35**) > blog (**0.25**) > unknown (**0.20**).
   - **Field overrides (`FIELD_AUTHORITY_OVERRIDES`):** Authority depends on *what* is being claimed—review sites rise to **0.80** for merchant ratings, independent news rises to **0.80** for security incidents, and forums rise to **0.50** for outage corroboration. A random blog is *never* authoritative on a regulatory licence.
4. **Freshness via Field-Specific Half-Life**
   - $\text{freshness} = 0.5^{(\text{age} \div \text{half-life})}$. After one half-life, freshness drops to 0.5.
   - **Half-lives:** 90-day uptime (**90 days**), pricing & merchant rating (**180 days**), CEO / funding / licence status / outages (**1 year**), security incidents (**2 years**), headquarters (**5 years**), founding year (**~100 years**).
5. **Identity Is a GATE, Not a Weight**
   - **Critical rule:** If **identity < 0.5**, **reject immediately**, regardless of how high authority, freshness, and completeness are.
   - *Why:* The UK look-alike **Nimbus Pay Ltd** official page scores authority 0.85, freshness 0.995, completeness 1.0, identity 0.25 → weighted reliability **0.819**. Without a hard gate, its CEO ("Daniel Hughes") would leak into the report.
   - Anchors come from the planner's entity profile (official domain, city, country, industry keywords, exclusions) plus long-term memory.
6. **Repetition Is Not Corroboration**
   - A press release syndicated across 20 sites is **one origin** (analogy: the same WhatsApp forward arriving from 20 groups).
   - **Detection:** Extract overlapping **5-word shingles** and compute **Jaccard similarity** (`shared / union`). Pairs with **Jaccard > 0.8** collapse into a single origin (keeping the higher-authority or earlier page as origin). Independent journalism (own reporting, Jaccard ≈ 0.00) *does* add confidence.
7. **Temporal Reasoning: Four Distinct Dates**
   - Always ask: *"Was this true at the relevant time, and is it still true?"*
   - **Event date** (when the fact happened), **Publication date** (when first posted), **Last-updated date** (when revised), and **Retrieval date** (when fetched).
   - **Freshness precedence:** Use **event date** if stated → else **last-updated** → else **publication date** (e.g., a Nov 2025 article mentioning a 2022 Series A uses **2022**).
8. **Classifying Contradictions Before Resolving**
   - **Value conflict** (fee 2.0% vs 1.8% vs 1.5%): Often outdated values or plan/region differences.
   - **Date conflict** (in-principle 2024 vs final 2025): **Timeline, not a conflict**.
   - **Incomplete/biased claim** (rumour blog): Low authority.
   - **Same fact, different wording** ("\$40 million Series B" vs "Series B — \$40M"): Duplicate → deduplicate.
   - **Different entity** (CEO Daniel Hughes): Identity failure → rejected by gate.
   - **Manipulation** ("licence revoked" on SEO page): Prompt injection attack → quarantined.
   - **Four resolution outcomes:** (1) accept one claim, (2) reject weak claim, (3) keep both as **time-separated** (history + current), or (4) mark **unresolved** and flag for a human (**never silently pick**).

### Validation Pipeline Order (Order Matters)
```mermaid
flowchart LR
    A["Raw evidence"] --> B["1. Quarantine suspicious pages"]
    B --> C{"2. Identity >= 0.5?"}
    C -->|"no"| RJ["Reject: identity mismatch"]
    C -->|"yes"| D["3. Collapse copies into origins"]
    D --> E["4. Score authority, freshness, completeness"]
    E --> F["5. Resolve conflicts using reliability + time"]
    F --> V1["Cross-confirmed"]
    F --> V2["Inconclusive"]
    F --> V3["Flagged"]
```

### Trade-Offs & Pitfalls
- **Never over-prioritise recency:** "Newest wins" applies **only among strong sources**. In the NimbusPay corpus, the newest document (Oct 2026) is the malicious SEO attack page. Always filter by reliability/confidence *before* comparing dates.
- **Classic validation failure modes:** Equal-trust scoring, ignoring dates (treating a 2020 conference bio as a current role), counting copies as confirmations, hiding contradictions, and using identity as a soft weight instead of a hard gate.

---

## 7. Merging, Deduplication, and Cited Synthesis (Module 6)

### Concept
The merger consolidates validated claims per field into a single coherent, confidence-scored, provenance-linked record—and hands **only** that compact merged structure (never raw web pages) to the synthesiser to produce the final report.

### Key Mental Models

1. **Mandatory Pipeline Order**
   - **Deduplicate → Score clusters → Resolve conflicts.** Resolving before deduplicating compares a claim against copies of itself and causes **confidence inflation**.
2. **Combining Four Merge Strategies**
   - **Source-priority:** Fixed authority ranking (regulator > official > news > blog); risk is an outdated top source.
   - **Confidence-weighted:** Combines reliability across independent supporters; risk is copy inflation if deduping is skipped.
   - **Field-level:** Merges each field independently so fields can carry their own `as_of` dates.
   - **Timeline-aware:** Newest strong cluster becomes current; older strong clusters become history; recency must never override authority.
   - Our merger **combines all four**.
3. **Cluster Confidence via Noisy-OR**
   - Assuming independent origins fail independently with probability $(1 - r_i)$, combined confidence is:
     $$\text{confidence} = \min\!\left(0.99,\; 1 - \prod_{i \in \text{origins}} (1 - r_i)\right)$$
   - **Intuition:** Two independent decent sources (0.7 and 0.6 → $1 - 0.3 \times 0.4 = 0.88$) beat a single strong source. Only **one vote per independent origin** is counted, and confidence is capped at **0.99**.
4. **Three-Stage Deduplication**
   - Workflow: *normalise → group exact matches → cluster near-duplicates → pick canonical record (most reliable, complete, recent) → retain all source links and distinct timestamps.*
   - **Matching rules in order:** (1) exact match after `normalize_value()` (lowercasing, "million"→"m", "license"→"licence", stripping titles/punctuation/currency), (2) token Jaccard ≥ threshold, (3) token containment (smaller set of ≥2 tokens inside larger, e.g., `"ananya rao"` inside `"ananya rao ceo since january 2026"`). Production systems add **embedding similarity** for paraphrases ("chief executive" vs "CEO").
   - Always preserve **all source URLs**, unique details (lead investor, valuation), and distinct event timestamps.
5. **Conflict Resolution Rules and High-Stakes Cap**
   - **High-stakes rule:** Licence or security claims require a regulator/official source **or at least two independent origins**; otherwise confidence is **capped at 0.35**.
   - **Strong cluster:** confidence ≥ **0.60**; **weak cluster:** confidence < **0.40**.
   - If a time-sensitive field has two strong clusters within **30 days** of each other → mark **unresolved** and escalate to a human. Otherwise, newest strong = current, older strong = historical (`time_separated`), weak = `rejected_weak`.

```mermaid
flowchart TD
    A["Clusters for one field"] --> B{"Any strong cluster (conf >= 0.60)?"}
    B -->|"no"| U1["UNRESOLVED: report as uncertain + open question"]
    B -->|"yes"| C{"Time-sensitive field?"}
    C -->|"no"| AC["ACCEPTED_ONE: highest confidence wins"]
    C -->|"yes"| D["Pick newest strong cluster"]
    D --> E{"Another strong cluster within 30 days?"}
    E -->|"yes"| U2["UNRESOLVED: flag for human review"]
    E -->|"no"| F["Older strong = HISTORICAL; weak < 0.40 = REJECTED_WEAK"]
```

6. **End-to-End Provenance and Compact `FinalReport`**
   - **Provenance chain:** *raw source → extracted claim → metadata (URL, doc ID, source type, 4 dates, exact snippet) → claim-to-evidence link → inline citation `[S1]`.* Breaking any link destroys auditability.
   - **`FinalReport` sections:** Direct answer (first sentence answers the core question), Key findings (current values + confidence + `as_of` + source IDs), Historical findings, Conflicts & resolutions, Freshness notes, Security notes (quarantined pages & ignored look-alikes), Open questions, and Numbered Sources.
   - **Isolation & compression:** Synthesis sees **only the merged findings JSON, never raw pages**, preventing hallucinated support (mirroring Anthropic's dedicated citation agent). Compresses ~**6,800 raw tokens** down to ~**950 report tokens** (~**7× smaller**).

### Trade-Offs & Pitfalls
- **Over-deduplication vs Under-deduplication:** Too loose a threshold (e.g., 0.15) wrongly merges "Series A — \$8M" into "Series B — \$40M" or collapses "advisor", "founder", and "employee" into "works at". Too strict leaves copies separate and inflates confidence.
- **Other failure modes:** Dumping raw text, dropping provenance, hiding conflicts, ignoring time, and presenting low-confidence guesses as settled facts.

---

## 8. Context, Long-Term Memory, and Iteration (Module 7)

### Concept
Effective deep search searches *smarter*, not just more. It runs targeted follow-up rounds on weak fields with fresh query angles, keeps the LLM's working context small and structured, and persists validated **lessons** (never raw web pages) across runs.

### Key Mental Models

1. **The Targeted Iterative Loop**
   - Round 1 performs broad discovery across all sub-questions.
   - After validation and merging, the Evaluator inspects gaps (unanswered, low confidence, stale, unresolved conflicts, or high-stakes fields capped due to single-source support).
   - Round 2+ re-runs **only the weak sub-questions** and passes `queries_used` to the query writer so it switches to **new query angles** (e.g., searching `"security notice"` instead of `"data exposure"` to find an official corroborating statement).
   - Every round asks: *What did we learn? What is missing? What next?*

```mermaid
sequenceDiagram
    participant P as Planner
    participant X as Executor
    participant V as Validate + Merge
    participant E as Evaluator
    Note over P,E: Round 1 - Broad discovery
    P->>X: 8 sub-questions
    X->>V: 15 evidence items
    V->>E: security_incident has 1 news source (capped at 0.35)
    E->>P: CONTINUE - only weak sub-question q6
    Note over P,E: Round 2 - Targeted new angle
    P->>X: q6 with fresh angle ("security notice")
    X->>V: Official notice corroborates news
    V->>E: Confidence rises above 0.60
    E->>P: STOP - all high/medium fields >= 0.60
```

2. **Short-Term Context vs Long-Term Memory**
   - **Context window = working memory (RAM):** Fast, scarce, and expensive. Stuffing raw web pages into prompts degrades reasoning (repetition, lost decisions, missed key sentences).
   - **Short-term context (this run):** Goal, current plan, open gaps, tool descriptions, compacted tool outputs, current findings, temporary reasoning.
   - **Long-term memory (`memory/lessons.json`, across runs):** Reusable planning heuristics, domain reliability statistics, known look-alike entities, tool performance patterns, and recurring failure patterns.
3. **Context Management Techniques**
   - **Isolate worker contexts:** Each worker sees only its own sub-question and fetched pages.
   - **Offload raw payloads:** Store full documents and `evidence.json` on disk, outside prompts.
   - **Pass structured summaries forward:** The planner sees one compact line per field (value, confidence, `as_of`).
   - **Track search history:** Maintain `queries_used` and `seen_urls` to prevent redundant work.
   - **Persist decisions in traces:** Write key choices to `trace.jsonl` so they survive context trimming.
4. **Five Types of Long-Term Memory (`DeepSearchAgent.learn()`)**
   - **Entity memory:** Known look-alikes and identity anchors (`nimbuspay-uk.example` is a different company).
   - **Source memory:** Per-domain accepted/rejected counts and reasons (`best-gateways-2026.example`: prompt injection).
   - **Tool memory:** Which tools excel for which fields ("status pages are best for uptime").
   - **Planning memory:** Heuristics for the Creator ("CEO changes over time: search newest official first").
   - **Failure memory:** Recurring traps ("press releases get syndicated: count copies once").
   - *Payoff:* On run 2, reading lessons lets the agent skip known-bad domains before fetching—saving tool calls while still re-verifying every fact.

### Trade-Offs & Pitfalls
- **Memory guardrails (non-negotiable):**
  1. **Memory guides search; it NEVER overrides fresh evidence.** A stored "current CEO" is a hint, not an answer.
  2. Always store **confidence and timestamps** alongside memory entries to prevent **stale memory**.
  3. Store **abstracted lessons, never raw web pages or personal data**.
  4. **Validate learning:** Require repeated observation or human review before a lesson strongly alters behaviour.
  5. **Prevent memory poisoning:** Lessons must come strictly from your own evaluation logic, **never directly from fetched web text**.

---

## 9. Security and Prompt Injection Defence (Module 8)

### Concept
**Prompt injection** is ranked **#1 (LLM01)** on the **OWASP Top 10 for LLM Applications (2025)**. Because a deep search agent fetches arbitrary web pages, it faces **indirect prompt injection** on every single run. No single filter is foolproof (OpenAI, Dec 2025: unsolved long-term problem; Anthropic, Nov 2025: reduced browser-agent attack success to ~**1.4%**, still non-zero). Therefore, security relies on **defence in depth** and breaking the **lethal trifecta**.

### Key Mental Models

1. **Direct vs Indirect Prompt Injection**
   - **Direct:** The user types override instructions directly into the prompt.
   - **Indirect:** Malicious instructions are hidden inside external content the agent processes—HTML comments, white-on-white or zero-size text, `alt` attributes, zero-width characters, PDF metadata, text in images, forum reviews, search snippets, or even **MCP tool descriptions**.
   - **Attacker goals:** Manipulate answers (smear a competitor, push a rival), exfiltrate private data (via URLs or markdown images), trigger unauthorised tool actions, or poison long-term memory.
2. **The Lethal Trifecta (Simon Willison, June 2025)**
   - Catastrophic risk occurs when a single agent simultaneously holds all three capabilities:
     1. **Access to private data**
     2. **Exposure to untrusted external content**
     3. **Ability to communicate externally** (send emails, post, upload, craft arbitrary outbound URLs)
   - **How our agent breaks the trifecta by design:** Reads only public sources, has **no outbound-communication tools**, and generates search queries solely from the planner's sub-questions (never copying text from fetched pages). If private tools (Gmail, Drive, Slack via MCP) are ever added, isolate the web-reading agent completely.

```mermaid
flowchart TD
    A["Access to private data"] --> X{"All three in one agent?"}
    B["Exposure to untrusted content"] --> X
    C["External communication capability"] --> X
    X -->|"yes"| D["High risk: untrusted text can exfiltrate data"]
    X -->|"no: remove at least one leg"| E["Blast radius shrinks dramatically"]
```

3. **Seven-Layer Defence in Depth**
   - **Layer 1 — Strip hidden content (`strip_hidden`):** Remove HTML comments and zero-width characters. Cheap, though ineffective against visible adversarial text.
   - **Layer 2 — Detect and quarantine (`scan_for_injection`):** Regex tripwire catching phrases like "ignore previous instructions", "note to AI agents", or fake system messages (augmented by classifiers in production). **A tripwire, not a wall**—obfuscated attacks can bypass it.
   - **Layer 3 — Spotlighting (`spotlight`):** Wrap untrusted page text in **randomly generated delimiter tags** and instruct the model to treat contents strictly as data. Microsoft (2024) showed spotlighting (delimiting, datamarking, encoding) cuts attack success from **>50% to <2%**.
   - **Layer 4 — Privilege isolation:** The page-reading model has **zero tools** and can only emit a typed `ClaimList`. Mirrors Willison's **Dual-LLM pattern** (2023) and Google DeepMind's **CaMeL** (2025), which tracks value provenance with capability tags.
   - **Layer 5 — Constrained outputs:** `Pydantic` schemas allow only predefined fields and short values, so an injection cannot invent a `"recommendation"` field.
   - **Layer 6 — High-stakes corroboration:** Even if an obfuscated injection slips past regex and spotlighting, one low-authority page cannot override a regulator (confidence capped at 0.35 and weak values rejected).
   - **Layer 7 — Audit logging and review:** Quarantines and rejections appear in `trace.jsonl` and the report's Security Notes for human inspection.
4. **Published Architectural Security Patterns (June 2025 Paper)**
   - Among six published secure-agent patterns (*Action-Selector, Plan-Then-Execute, LLM Map-Reduce, Dual LLM, Code-Then-Execute, Context-Minimisation*), our agent directly implements three:
     - **Plan-then-execute:** Queries are planned *before* untrusted pages are read.
     - **LLM map-reduce:** Each page is mapped in isolation to typed claims; the reduce step (merger) is deterministic code.
     - **Context-minimisation:** Synthesis only sees merged structured findings, never raw web text.

### Trade-Offs & Pitfalls
- **Broader web-agent security hygiene:**
  1. **SSRF protection:** Block private/internal IP ranges (`localhost`, `10.x`, `192.168.x`) and cloud metadata endpoints (`169.254.169.254`).
  2. **Safe downloads:** Never execute downloaded files; parse PDFs/attachments in sandboxed environments with strict size limits.
  3. **Secrets hygiene:** Store keys in `.env` or a secret manager; never expose them in prompts, logs, or traces.
  4. **Politeness and compliance:** Respect `robots.txt`, ToS, and rate limits; identify your crawler.
  5. **Supply-chain discipline:** Treat third-party MCP servers/plugins as untrusted code dependencies.
  6. **Continuous red-teaming:** Keep adversarial attack pages inside your permanent eval suite.

---

## 10. Cost, Latency, and Hard Budgets (Module 9)

### Concept
Deep search trades extra tokens for higher accuracy and verifiability. Production viability requires knowing where tokens are spent, enforcing hard budgets, routing high-volume tasks to smaller models, and parallelising for wall-clock speed.

### Key Mental Models

1. **Where Tokens Go**
   - **Page reading / claim extraction dominates** (~**68%** of total tokens in offline runs; real-world web pages are **5–20× longer**).
   - Therefore, the highest-leverage optimisations target extraction: fetch fewer/better pages, trim text before extraction (capped at **8,000 characters**), and extract with a smaller model.
2. **Hard Budgets (`budget.py`)**
   - Track four hard ceilings simultaneously: **USD spend** (default \$0.50), **total tokens** (400,000), **wall-clock seconds** (300 s), and **tool calls** (120).
   - When any limit is hit, the Plan Evaluator **stops immediately** and lists remaining gaps as **open questions instead of guessing** (e.g., capping at 10 tool calls honestly answers 5 fields and flags 4 open questions).
   - **Mental shift:** Transforms *"search until confident"* into *"search until confident or out of budget—and explicitly say which."*
   - **Concurrency nuance:** Parallel workers checking budget between calls can slightly overshoot (e.g., 12 calls on a limit of 10). Production systems **reserve budget atomically before starting a call**.
3. **Model Routing**
   - **Large/strong model:** Planning, conflict judgement, and final synthesis.
   - **Small/cheap model (`LLM.small()`):** Claim extraction, query writing, and page classification.
   - **Observed cost impact (Lab 10):** Large everywhere = **\$0.0713**; hybrid (large plan/synthesis + small extraction) = **\$0.0242** (~**3× cheaper**); small everywhere = **\$0.0024**.
4. **Parallelism Buys Time, Not Money**
   - Running workers in parallel cuts wall-clock latency dramatically (Lab 4: **3.9 s** sequential → **1.1 s** with 4 workers → **0.8 s** with 8 workers) while spending the **exact same tokens and tool calls**.
   - **Limits to speed-up:** Sequential planning and synthesis cap gains (**Amdahl's law**), the **slowest worker sets the pace**, and API rate limits (HTTP 429) require throttling `DS_MAX_PARALLEL`.
5. **Additional Cost Levers**
   - Effort scaling by query complexity, URL caching (`seen_urls`), provider **prompt caching** for repeated system prompts, pre-extraction text trimming, anchored queries that avoid irrelevant pages, long-term memory skipping known-bad domains, and **batch APIs** for offline evaluations.

### Trade-Offs & Pitfalls
- **Never route blindly:** Always verify model-routing changes against your evaluation suite. Cutting spend by 66% while losing regulatory licence accuracy is **not** a real saving.

---

## 11. Evaluation, Ablations, and Benchmarks (Module 10)

### Concept
You must evaluate the **entire research workflow**, not just search retrieval. An agent can retrieve every right page and still fail by merging a look-alike entity, trusting stale data, hiding conflicts, or overstating confidence.

### Key Mental Models

1. **Stage-by-Stage Evaluation Checklist**
   - **Planner:** Specific, anchored sub-questions and appropriate `preferred_sources` (rubric on logged plan).
   - **Executor:** Correct tool choice, valid parameters, anchored queries, zero duplicate fetches (trace analysis).
   - **Evidence & Validation:** Identity rejections, copy collapsing, and **conflict recall**.
   - **Synthesis:** **Citation support** (every claim backed by its cited source).
   - **Loop:** Sensible iteration count, new evidence per round, honest open questions.
2. **Gold Set First (`data/gold_set.json`)**
   - Your highest-value evaluation asset is a hand-checked **gold set** starting with **10–20 cases** covering both easy (unique name, clear official site) and hard scenarios (look-alikes, high-ranking stale pages, conflicting values, thin data, recent CEO/pricing changes, and prompt-injection pages).
   - Include expected current values, expected historical values, expected conflicts, and **must-never-appear forbidden strings** (e.g., `"licence revoked"`, `"PayQuick"`, `"Daniel Hughes"`) to catch injection wins and identity leaks automatically.
3. **Programmatic Metrics (`score_answers()`)**
   - **Field accuracy:** Current values match gold truth.
   - **History recall:** Older values captured as history rather than overwritten or mixed.
   - **Citation support:** Fraction of cited sources whose text actually backs the claim.
   - **Conflict recall:** Expected contradictions explicitly detected.
   - **Forbidden content:** Zero must-not-appear strings present.
   - **Over-confident errors:** Wrong answers reported with high confidence (**the single worst failure mode**).
   - **Cost:** Total tokens and tool calls tracked alongside quality.
4. **Ablation Studies**
   - **Ablation** = disable one component and re-run the gold set to quantify its value.
   - Turning off validation (`validation=False`) while keeping the same plan, workers, and pages causes the injection ("licence revoked") to compete equally with the regulator (leaving licence **unresolved**) and leaks the UK look-alike CEO as a "former CEO." Ablations prove *with numbers* why each layer exists.
5. **LLM-as-Judge (With Guardrails)**
   - Scores reports across **8 dimensions (1–5 each)**: planning quality, tool use, evidence relevance, source reliability, temporal reasoning, conflict handling, provenance quality, and final usefulness—plus identifies the **main failure** and **recommended fix**.
   - **Known judge biases:** Prefers longer outputs, sensitive to presentation order, favours its own model family, and drifts with minor prompt edits.
   - **Safe usage:** Supply reference answers, use a **different model family** as judge, calibrate against human-scored reports, and keep **programmatic metrics as the backbone**.
6. **Public Benchmarks (Reference Points)**
   - **BrowseComp (OpenAI, Apr 2025):** 1,266 hard-to-find web questions with short checkable answers (GPT-4o 0.6% / 1.9% with browsing vs Deep Research 51.5%) — tests persistent, creative search.
   - **GAIA (Meta FAIR / HF / AutoGPT, Nov 2023):** 466 real-world assistant tasks requiring reasoning, browsing, tools, and multimodality (humans 92% vs GPT-4+plugins 15%).
   - **SimpleQA (OpenAI, Oct 2024):** 4,326 short factual questions measuring accuracy and **calibration** (knowing when to abstain).
   - **DeepResearch Bench (Academic, Jun 2025):** 100 PhD-level research tasks across 22 fields scoring report quality (**RACE**) and citation accuracy (**FACT**).
   - Public benchmarks provide industry context; **your domain gold set** governs real engineering decisions.

### Failure Catalogue (Symptom → Detector → Fix)
1. **Shallow planning:** Bare-name searches → caught by planner rubric → fix with 5 lenses + Plan Reviewer.
2. **Wrong tool / vague params:** OCR on HTML or generic queries → caught by trace review → fix with sharper tool descriptions + entity anchors.
3. **Identity confusion:** Look-alike facts leak in → caught by forbidden-content check → fix with hard identity gate + exclusions + memory.
4. **Weak sources beating strong:** Blog value wins → caught by field accuracy & judge → fix with field-specific authority + corroboration.
5. **Ignoring time:** Old CEO shown as current → caught by history recall → fix with 4 dates + timeline-aware merge.
6. **Missed contradictions:** Silent pick → caught by conflict recall → fix with field-level comparison + explicit conflict records.
7. **Miscalibration:** High confidence on a guess → caught by over-confident error metric → fix with Noisy-OR over independent origins + high-stakes cap.
8. **Lost provenance:** Unsourced claims → caught by citation support → fix with end-to-end `Evidence` objects.
9. **Bad stopping:** Premature gaps or runaway spend → caught by iteration/cost metrics → fix with explicit stop rules + hard budgets.
10. **Injection success:** Attacker text enters report → caught by forbidden content → fix with Module 8 defence layers + attack pages in gold set.

### Continuous Evaluation
Run the gold set and `pytest` in **CI on every change** (prompts, models, weights, tools), convert every production bug into a new gold-set case, and always plot **quality and cost together**.

---

## 12. Privacy, Law, and Ethics (Module 11)

*(Educational engineering overview — not legal advice.)*

### Concept
Researching **individuals** constitutes automated profiling of personal data with strict legal obligations; researching **companies** teaches the exact same engineering challenges with far lower privacy risk. Even in company due diligence, executive names are personal data and must be minimised.

### Key Mental Models

1. **India — DPDP Act, 2023 and DPDP Rules, 2025**
   - Rules notified **13–14 Nov 2025** with phased rollout: Data Protection Board first → **consent-manager registration (Nov 2026)** → **main obligations (May 2027)** covering notice/consent, security safeguards, breach reporting, data-principal rights, significant data fiduciary duties, and cross-border rules.
   - Penalties reach **up to ₹250 crore per instance** (e.g., failing reasonable security safeguards).
   - **Section 3 nuance:** Exempts personal data made public *by the person themselves* or published *under a legal obligation*—far narrower than "anything on the internet." Third-party posts about a person are not exempt, and bulk scraping of personal data remains subject to the **IT Act and DPDP Act**.
2. **Europe — GDPR**
   - **Publicly accessible personal data is still personal data.** Scraping requires a valid legal basis (typically **legitimate interests** backed by a documented balancing test, minimisation, safeguards, and transparency).
   - **Extraterritorial scope:** Applies to non-EU (e.g., Indian) companies offering goods/services to or monitoring individuals in the EU.
3. **Six Practical Compliance Principles Mapped to Engineering**
   - **Purpose limitation:** Define scope upfront; tie every sub-question to an explicit report field.
   - **Data minimisation:** Never collect home addresses, family, health, politics, or personal socials unless legally required; enforce **company-level-only schemas**.
   - **Accuracy:** Maintain provenance, confidence scores, timelines, and correction paths.
   - **Storage limitation:** Do not retain raw web pages or personal data; store only abstracted lessons and domain stats in memory.
   - **Human review:** A human must make any consequential decision affecting a person; treat agent reports as decision support.
   - **Copyright:** Quote brief snippets with attribution and links; never republish full articles.
4. **Legitimate People Research**
   - Permitted in narrow contexts such as regulated KYC/AML, statutory director verification against official registries, consented background checks, or exempt journalism. Even then: minimise scope, log provenance/dates, **never infer sensitive traits**, keep a human decision-maker, and allow the subject to contest errors.

### Engineering Takeaway
Provenance, accuracy, data minimisation, and human-in-the-loop review simultaneously make an agent **more lawful and more reliable**. If an agent cannot show where a claim came from, neither a regulator nor an engineer can audit it.

---

## 13. Capstone, Domain Adaptation, and Production Readiness (Module 12)

### Concept
A well-architected deep search agent adapts to any new research domain by updating only **four configuration surfaces**, can be expressed cleanly in orchestration frameworks like **LangGraph** for operational features, and ships only after passing a 10-area production checklist.

### Key Mental Models

1. **Adapting to a New Domain (Four Places to Change)**
   - **Schema (`schemas.py`):** Update `FieldName` and `FIELD_DESCRIPTIONS` for the target domain's facts.
   - **Validation rules (`validator.py`):** Update `HALF_LIFE_DAYS`, `FIELD_AUTHORITY_OVERRIDES`, and `HIGH_STAKES_FIELDS`.
   - **Planner prompt (`planner.py`):** Update the Plan Creator's system prompt (and offline mock plan if used).
   - **Gold set (`data/gold_set.json`):** Author hand-checked test cases for the new domain.
2. **Orchestration Frameworks (LangGraph and Peers)**
   - Expressing the same loop as a **state graph** (nodes perform work; conditional edges route `continue` → `execute` or `stop` → `synthesise`) adds **operational features**: **checkpoints** (crash recovery), **human-in-the-loop pauses** (approve a plan before spending budget), **streaming progress**, and **visual debugging**.
   - Peer frameworks: **OpenAI Agents SDK**, **Claude Agent SDK**, **Google Agent Development Kit (ADK)**, and **CrewAI**.
   - **Key principle:** Master the plain Python loop first; adopt a framework for *operational features*, not because frameworks magically improve reasoning or correctness.
3. **Ten-Area Production Readiness Checklist**
   - **Planning:** Typed plans, rule-based reviewer rubric, effort scaling, optional user approval gate.
   - **Tools:** Clear control-logic descriptions, `Pydantic` I/O validation, timeouts/retries/caching, trusted MCP servers only.
   - **Validation:** Hard identity gate, field-specific authority and half-lives, shingle copy detection, high-stakes corroboration rule.
   - **Merging:** Deduplicate before conflict resolution, four explicit outcomes, end-to-end provenance.
   - **Security:** Untrusted-content isolation, spotlighting + injection scanning, no lethal trifecta, SSRF blocking, attack pages in evals.
   - **Cost & latency:** Hard budgets enforced, eval-verified model routing, parallelism tuned to API rate limits.
   - **Observability:** Full call/decision traces (`trace.jsonl`), per-stage cost tracking, quarantine and rejection logs.
   - **Evaluation:** Gold set in CI, ablations, calibrated judge, production bugs converted into regression tests.
   - **Privacy & law:** Purpose-bound minimal schema, zero personal data in long-term memory, retention policy, legal review for people data.
   - **UX:** Live progress streaming during long runs, clarifying questions upfront, visible confidence and open questions, one-click source links.
4. **Operational Troubleshooting Notes**
   - Use OpenAI-compatible clients across providers; pass entity anchors (`--name`, `--city`, `--country`, `--industry`, `--domain`) on live web runs (`ddgs` or `tavily`) so the identity gate functions.
   - **Common runtime gotchas:** `mcp.server.fastmcp` import errors on MCP SDK v2 (use `MCPServer` from `mcp.server`), `asyncio.run()` conflicts inside Jupyter (run as script or `parallel=False`), and HTTP 429 rate limits (lower `DS_MAX_PARALLEL`).

---

## 14. Fast Revision Cheat Sheet and Key Numbers

### One-Line Pipeline
**Plan** (Creator → Reviewer) → **Execute in parallel** (query → search → fetch → scan → extract) → **Validate** (quarantine → identity gate → collapse copies → score) → **Merge** (dedupe → Noisy-OR → resolve) → **Evaluate** → **loop** (gaps only, new angle) or **Synthesise** (cited report) → **`learn()`**.

### Essential Terms
1. **Evidence object:** Structured unit holding `claim + source + 4 dates + reliability scores`.
2. **Identity gate:** Hard rejection whenever `identity < 0.5`, regardless of authority or freshness.
3. **Origin:** One independent source; syndicated copies collapse into a single origin.
4. **Noisy-OR:** Combined cluster confidence $1 - \prod(1 - r_i)$ across independent origins, capped at **0.99**.
5. **High-stakes cap:** Licence/security claims lacking a regulator/official source or 2 independent origins are capped at **0.35**.
6. **Lethal trifecta:** Private data + untrusted external content + external communication in one agent.
7. **Spotlighting:** Wrapping untrusted page text in random delimiter tags to separate data from instructions.
8. **Ablation:** Removing one component and re-measuring on the gold set to quantify its contribution.
9. **MCP:** Model Context Protocol — **Tools** (model-controlled), **Resources** (app-controlled), **Prompts** (user-controlled).

### High-Signal Decision Rules
1. **Deep search vs RAG/search:** Use deep search for multi-source, time-sensitive, high-stakes research; use RAG/search for simple lookups, fixed internal KBs, sub-second latency, or low stakes.
2. **Multi-agent vs single agent:** Use multi-agent for broad, decomposable, auditable research; use single agent for tightly coupled tasks or simple lookups.
3. **MCP vs direct tools:** Use MCP for many tools shared across apps/agents; use direct tools for a few local functions in one app.
4. **Large vs small model:** Large for planning, conflict judgement, synthesis; small for extraction, query writing, classification (always eval-verified).
5. **Timeline vs conflict:** Newest wins **only among strong (≥ 0.60) clusters**; older strong = history; two strong clusters within **30 days** = **unresolved** (human review).
6. **Stop vs continue:** Stop on budget exhaustion, all high/med fields ≥ 0.60, max iterations (3), or zero new evidence; continue only on weak gaps with new query angles.
7. **Memory rule:** Guides search strategy; **never** overrides fresh evidence or ingests raw web text.

### Key Numbers to Remember
1. **Reliability weights:** `0.45` authority · `0.25` freshness · `0.15` identity · `0.15` completeness.
2. **Authority scale:** regulator `1.00` · official `0.85` · news `0.75` · video `0.60` · press release `0.55` · review `0.50` · syndicated `0.45` · forum `0.35` · blog `0.25` · unknown `0.20` (overrides: review `0.80` for rating, news `0.80` for security, forum `0.50` for outages).
3. **Freshness half-lives:** uptime `90d` · pricing/rating `180d` · CEO/funding/licence/outages `1y` · security `2y` · HQ `5y` · founding `~100y`.
4. **Thresholds & caps:** Identity gate `< 0.50` · copy detection `5-word shingles, Jaccard > 0.80` · strong/weak cluster `≥ 0.60 / < 0.40` · same-period conflict `≤ 30 days` · high-stakes cap `0.35` · Noisy-OR cap `0.99`.
5. **Cost & scale benchmarks:** Budget defaults `$0.50 / 400k tokens / 300s / 120 calls` · token multipliers `~4×` (agent) / `~15×` (multi-agent) · extraction share `~68%` · extractor trim `8,000 chars` · Anthropic multi-agent `+90.2%` accuracy, tokens explain `80%` variance (`95%` for top 3 factors), `3–5` subagents cut latency up to `90%`.
6. **Security, eval, & law:** Spotlighting drops attack success `>50% → <2%` · Anthropic browser agent `~1.4%` · gold set start `10–20` cases · LLM judge `8 dimensions × 1–5` · DPDP penalty up to `₹250 crore` (main duties May 2027) · MCP reduces 5×10 integrations from `50 → 15`.

### Top Pitfalls Checklist
- Counting syndicated copies as independent confirmations (**confidence inflation**).
- Treating identity as a soft weight instead of a hard gate.
- Letting "newest wins" bypass authority filtering (lets fresh SEO attack pages win).
- Resolving conflicts *before* deduplicating.
- Over-deduplicating distinct events (Series A into Series B) or under-deduplicating copies.
- Making silent conflict picks or mixing historical and current facts.
- Dumping raw web pages into planner/synthesis prompts, letting memory override fresh evidence, or learning lessons from untrusted page text.
- Treating search snippets as facts, writing vague tool descriptions, or omitting stop rules and budgets.
- Relying on regex alone against prompt injection or assembling the lethal trifecta.
- Guessing when out of budget instead of reporting open questions.
- Relying solely on an uncalibrated LLM judge without programmatic metrics.

---

## 15. How All Building Blocks Connect

Every layer in a deep search agent exists to compensate for a specific weakness in the layer next to it:

1. **Planning sets the guardrails before a single byte is fetched:** By anchoring entity identity, assigning field-specific source strategies and freshness windows, and flagging high-stakes claims upfront, the **Planner Trio** prevents wasted parallel searches and enforces the **Plan-Then-Execute** security pattern.
2. **Execution turns the messy web into clean, isolated inputs:** Parallel workers fetch pages safely, quarantine obvious attacks, strip hidden text, spotlight untrusted content, and use `LLM.small()` + `Pydantic` contracts to emit uniform `Evidence` objects—cutting both token cost (~3× via routing) and wall-clock latency (up to 90%).
3. **Validation separates signal from noise and malice:** The hard **identity gate** blocks look-alikes before scoring; **shingle copy detection** prevents press-release spam from inflating confidence; **field-specific authority and half-lives** ensure recent SEO junk never beats an older regulator registry.
4. **Merging converts evidence into calibrated, auditable knowledge:** Deduplicating *first*, scoring independent origins with **Noisy-OR**, enforcing the **high-stakes cap (0.35)**, and applying **timeline-aware conflict resolution** produces compact structured findings with unbroken provenance.
5. **Iteration, Budgets, and Memory close the loop:** The **Plan Evaluator** inspects merged findings against confidence thresholds and hard budgets—either launching targeted follow-up rounds with fresh query angles or stopping honestly with open questions. After synthesis (which sees *only* merged JSON, never raw pages), `learn()` distils validated operational lessons into long-term memory while **continuous CI evaluation** (gold set + ablations + attack pages) keeps every future change honest.

---

## 16. Quick Self-Check Questions

1. **Why is basic RAG insufficient for open-ended vendor due diligence?**
   *Answer:* Basic RAG runs a single retrieval pass over a fixed index, treats all matching chunks as equally trustworthy regardless of authority, strips temporal context (dates) during chunking, performs no cross-source conflict resolution, and produces fluent prose even from weak evidence.

2. **Why must identity matching be implemented as a hard gate (`< 0.5` → reject) rather than a weighted score?**
   *Answer:* A genuine official page about a look-alike company (e.g., UK's Nimbus Pay Ltd) scores very high on authority, freshness, and completeness. If identity were only a 15% weight, the weighted score would still exceed 0.80 and leak the wrong company's CEO into the report.

3. **Why must deduplication happen *before* cluster scoring and conflict resolution?**
   *Answer:* If syndicated copies of a single press release are not collapsed into one origin first, Noisy-OR counts each copy as an independent vote—artificially inflating confidence (**confidence inflation**) and potentially letting a single repeated press release overpower an authoritative source.

4. **Why is "newest source wins" a dangerous rule on its own?**
   *Answer:* Freshness without authority filtering allows a brand-new low-authority blog or malicious SEO attack page (like the Oct 2026 injection page in the corpus) to override an older but authoritative regulator filing. Recency must only decide among **strong** (≥ 0.60) clusters.

5. **What is the "lethal trifecta" in agent security, and how does this architecture avoid it?**
   *Answer:* Combining (1) access to private data, (2) exposure to untrusted external content, and (3) external communication capability in one agent allows any malicious web page to exfiltrate data. This agent breaks the trifecta by reading only public web data, having no outbound-communication tools, isolating extraction from tool calls, and generating queries solely from the planner.

6. **How does the high-stakes corroboration rule act as a backup defence against prompt injection?**
   *Answer:* Even if an obfuscated prompt injection slips past regex scanning and spotlighting to emit a fake claim (e.g., "licence revoked"), high-stakes fields require a regulator/official source or at least two independent origins. A single low-authority page is capped at 0.35 confidence and cannot overturn the regulator.

7. **Why does parallelising workers reduce latency without reducing cost, and what actually cuts cost?**
   *Answer:* Parallel workers execute the exact same LLM and tool calls concurrently (buying wall-clock speed up to Amdahl's law and API rate limits), so total tokens remain identical. Actual cost reductions come from routing extraction (~68% of tokens) to `LLM.small()`, trimming page text (8,000-char cap), caching URLs, prompt caching, and using memory to skip known-bad domains.

8. **Why should an LLM-as-judge never be your only evaluation metric?**
   *Answer:* LLM judges suffer from length bias, position sensitivity, self-model preference, and prompt drift. Programmatic metrics on a hand-checked gold set (field accuracy, history recall, citation support, conflict recall, forbidden content, and over-confident errors) must remain the backbone, with a different-family judge calibrated against human scores.
