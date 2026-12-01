# Revision Notes: RAG Inventory Planning Agent

A fast, conceptual revision guide for `15-rag-inventory-agent`. Traces how a production-style Inventory Planning Agent is built incrementally across 8 progressive steps — from SQLite relational storage, local embeddings, and ChromaDB retrieval to LCEL chains, RAG, tool-calling agent loops, deterministic pipelines, and a Gradio chat app.

---

## Index

1. [Inventory Planning Domain & Core Formulas](#1-inventory-planning-domain--core-formulas) (`1_GIVE_FIRST_Exercise_Questions.html`, `2_SHARE_AFTER_Solution_Explainer.html`)
2. [Structured Data Storage with SQLite](#2-structured-data-storage-with-sqlite) (`01_sqlite_basics.py`)
3. [Semantic Search from Scratch with Embeddings](#3-semantic-search-from-scratch-with-embeddings) (`02_embeddings_basics.py`)
4. [Vector Databases & Metadata Filtering with ChromaDB](#4-vector-databases--metadata-filtering-with-chromadb) (`03_chromadb_retrieval.py`)
5. [Composable LLM Chains & Why LLMs Shouldn't Do Math](#5-composable-llm-chains--why-llms-shouldnt-do-math) (`04_llm_chain.py`)
6. [Retrieval-Augmented Generation (RAG) Chains](#6-retrieval-augmented-generation-rag-chains) (`05_rag_chain.py`)
7. [Tool Calling & the Manual Agent Loop](#7-tool-calling--the-manual-agent-loop) (`06_tool_calling_agent.py`)
8. [Multi-Chain Pipelines vs. Dynamic Agents](#8-multi-chain-pipelines-vs-dynamic-agents) (`07_multi_chain_pipeline.py`)
9. [End-to-End Inventory Planning Agent & Gradio UI](#9-end-to-end-inventory-planning-agent--gradio-ui) (`08_full_agent_app.py`)
10. [How All Building Blocks Connect](#how-all-building-blocks-connect)
11. [Quick Self-Check Questions](#quick-self-check-questions)

---

## 1. Inventory Planning Domain & Core Formulas

**Reference files:** `1_GIVE_FIRST_Exercise_Questions.html`, `2_SHARE_AFTER_Solution_Explainer.html`

### Concept

Think of a quick-commerce dark store (the warehouse behind a 10-minute delivery app). Running out of fast-selling items loses sales immediately, while overstocking ties up cash, shelf space, and risks expiry or obsolescence. Every step in this module exists to answer one core business question reliably: **"Should I reorder this SKU right now, and how many units?"**

### Key Mental Models

1. **One sentence to remember**: Order enough to cover the days you wait for delivery, plus a buffer for unpredictable demand spikes, minus what you already have on the shelf.
2. **Core domain terms**:
   1. **SKU (Stock Keeping Unit)**: Unique identifier for one product (e.g., `SKU-005`, Laptop 15-inch).
   2. **Current stock**: Units physically on the shelf right now.
   3. **Lead time**: Days between placing a supplier order and receiving the delivery.
   4. **Average daily demand & demand std dev**: Mean units sold per day and how wildly daily sales fluctuate around that mean.
   5. **Service level & Z-score**: Target probability of *not* stocking out during lead time, mapped to a standard normal Z-score (`90% -> 1.28`, `95% -> 1.65`, `97% -> 1.88`, `98% -> 2.05`, `99% -> 2.33`).
3. **The three exact formulas**:
   1. **Safety Stock** (buffer for demand spikes): `Z × demand_std_dev × √lead_time_days`.
   2. **Desired Stock / Reorder Point (ROP)**: `(avg_daily_demand × lead_time_days) + safety_stock`.
   3. **Reorder Quantity**: `max(0, ceil(desired_stock - current_stock))` — rounded *up* with `math.ceil` because you cannot order fractional units and rounding down leaves you short of your service level.
4. **Why domain rules matter alongside formulas**: Raising service level from 95% to 99% increases safety stock by roughly 40% (`Z` jumps from `1.65` to `2.33`). Categories also have distinct operational rules — Pharma demands 99%+ service levels, strict FIFO, and expiry tracking; Electronics carry high obsolescence risk and 14–30 day lead times; FMCG has short 3–7 day lead times and steady demand.

---

## 2. Structured Data Storage with SQLite

**Reference files:** `1_GIVE_FIRST_Starter_Code/01_sqlite_basics.py`, `2_SHARE_AFTER_Solution_Code/01_sqlite_basics.py` *(runs offline)*

### Concept

Operational facts — exact stock counts, supplier names, lead times, and demand statistics — belong in a **relational SQL database**, not in an LLM prompt or a vector store. SQLite ships built into Python and lets you model normalized tables linked by keys (`FOREIGN KEY (sku_id)`) and retrieve exact records with `JOIN` queries.

### Key Mental Models

1. **Normalized tables + `JOIN`**: Keeping `products` and `suppliers` (and later `inventory`, `lead_time`, and `demand` in Steps 07–08) in separate tables avoids duplicating supplier metadata while `JOIN ... ON s.sku_id = p.sku_id` reassembles a complete SKU view on demand.
2. **In-memory prototyping (`:memory:`)**: Creating a RAM-only SQLite database lets exercises run cleanly and reproducibly with zero file cleanup, while using the exact same SQL as a disk-backed database.
3. **Ergonomic & safe query patterns**:
   1. `conn.row_factory = sqlite3.Row` allows accessing columns by name (`row["sku_name"]`) and converting results directly into Python dictionaries (`dict(row)`).
   2. Parameterized queries (`?` placeholders) prevent SQL injection and handle quoting safely.
   3. Case-insensitive matching (`WHERE UPPER(p.sku_id) = UPPER(?)`) ensures user inputs like `"sku-002"` resolve cleanly, while missing SKUs return `None` instead of crashing.

### Trade-Offs & Pitfalls

1. **SQL vs. Vector Search**: SQL gives 100% deterministic, exact lookups on structured numeric fields; vector search is for unstructured text and fuzzy meaning. Mixing them up (e.g., putting live stock counts into embeddings) leads to stale, imprecise answers.
2. **Common SQL errors**: Mismatched column names or table aliases (`p.` vs. `s.`) raise `sqlite3.OperationalError: no such column`.

---

## 3. Semantic Search from Scratch with Embeddings

**Reference files:** `1_GIVE_FIRST_Starter_Code/02_embeddings_basics.py`, `2_SHARE_AFTER_Solution_Code/02_embeddings_basics.py` *(runs offline)*

### Concept

Keyword search fails when a user asks about *"consumer goods"* and your note says *"FMCG"*. **Embeddings** convert text into dense numeric vectors where semantically similar sentences land close together in vector space. Before introducing any vector database, this step shows that semantic retrieval is fundamentally just **an embedding model + a dot product + sorting**.

### How It Works

```text
6 Inventory Passages ──► MiniLM Encoder (normalized) ──► Matrix (6 × 384)
                                                               │
User Query ────────────► MiniLM Encoder (normalized) ──► Vector (384,)
                                                               │
                                              Dot Product (passage_vectors @ qv)
                                                               │
                                                               ▼
                                                 Top-k Highest Scores
```

### Key Mental Models

1. **Local, zero-cost embeddings**: `SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2")` maps every passage and query to a 384-dimensional vector completely offline on CPU.
2. **Unit normalization turns cosine similarity into a dot product**: Passing `normalize_embeddings=True` scales every vector to length 1. Once normalized, cosine similarity equals the dot product (`passage_vectors @ qv`), allowing NumPy to score all passages in a single matrix-vector multiplication and rank them with `np.argsort(scores)[::-1][:k]`.

### Trade-Offs & Pitfalls

1. **Why NumPy alone doesn't scale**: Brute-force matrix multiplication over 6 passages is instant, but real knowledge bases need persistence, incremental inserts, approximate nearest-neighbor indexing (HNSW), and metadata filtering — which motivates moving to ChromaDB in Step 03.

---

## 4. Vector Databases & Metadata Filtering with ChromaDB

**Reference files:** `1_GIVE_FIRST_Starter_Code/03_chromadb_retrieval.py`, `2_SHARE_AFTER_Solution_Code/03_chromadb_retrieval.py` *(runs offline)*

### Concept

**ChromaDB** replaces the raw NumPy array with a purpose-built vector database that stores four aligned fields per entry: `ids`, `embeddings`, `documents` (original text), and `metadatas` (structured tags). It also wraps the same local MiniLM model via LangChain's `HuggingFaceEmbeddings` interface.

### Key Mental Models

1. **Collection space configuration**: Creating a collection with `metadata={"hnsw:space": "cosine"}` configures ChromaDB's HNSW index to rank results by cosine distance.
2. **Hybrid precision via metadata filtering (`where`)**: Tagging each note with a `topic` (`formula`, `category`, or `best_practice`) lets you narrow semantic search to a specific slice of the knowledge base (e.g., `where={"topic": "formula"}`). This prevents category guidelines from crowding out formula definitions when you only want formulas.
3. **Document vs. query embedding methods**: LangChain's `HuggingFaceEmbeddings` exposes `embed_documents(...)` for batch-indexing passages and `embed_query(...)` for embedding a single search query at retrieval time.

### Trade-Offs & Pitfalls

1. **Duplicate collection error**: Calling `client.create_collection("inventory_kb")` twice in the same Python session (such as re-running a notebook cell) raises an already-exists error; use `client.get_or_create_collection(...)` when re-running interactively.
2. **Optional filter handling**: Only pass `where` to `collection.query(...)` when a filter dictionary is actually provided — passing `where=None` can cause unexpected behavior in ChromaDB.

---

## 5. Composable LLM Chains & Why LLMs Shouldn't Do Math

**Reference files:** `1_GIVE_FIRST_Starter_Code/04_llm_chain.py`, `2_SHARE_AFTER_Solution_Code/04_llm_chain.py` *(requires `OPENAI_API_KEY`)*

### Concept

Step 04 introduces LangChain Expression Language (LCEL) by wiring a reusable prompt template, a chat model (`ChatOpenAI`), and an output parser into a single runnable pipeline: `prompt | llm | StrOutputParser()`. Deliberately asking the LLM to compute safety stock and desired stock itself — then checking its output against exact Python math — exposes a critical limitation of LLMs.

### How It Works

```text
SKU Parameters (dict) ──► ChatPromptTemplate ──► ChatOpenAI ──► StrOutputParser ──► Plain Text
                                                                                         │
                                                          Compare against Python math ◄──┘
```

### Key Mental Models

1. **Prompt templates separate instructions from data**: `ChatPromptTemplate.from_messages(...)` defines a stable `system` role (persona, formulas, output format) and a `human` message with `{variable}` slots filled dynamically on each `.invoke(params)` call.
2. **The pipe (`|`) operator**: Chaining `prompt | llm | StrOutputParser()` passes the formatted messages into the LLM and extracts the raw string from the returned `AIMessage`, making the whole chain callable with a single `.invoke(...)`.
3. **LLMs predict tokens, they do not calculate**: Even when given the exact formulas and Z-table in the system prompt, an LLM approximates arithmetic (especially square roots like `√21`). It may be close, slightly off in decimals, or outright wrong. Multiplied across hundreds of SKUs, small rounding or arithmetic errors translate directly into stockouts or excess capital locked in inventory.

### Trade-Offs & Pitfalls

1. **Missing template variables**: Every `{name}` placeholder in `ChatPromptTemplate` must exist as a key in the dictionary passed to `.invoke(...)`, otherwise LangChain raises a `KeyError`.
2. **Design takeaway**: Use LLMs for reasoning, explanation, and communication — never for exact business arithmetic. That sets up tool calling in Step 06.

---

## 6. Retrieval-Augmented Generation (RAG) Chains

**Reference files:** `1_GIVE_FIRST_Starter_Code/05_rag_chain.py`, `2_SHARE_AFTER_Solution_Code/05_rag_chain.py` *(requires `OPENAI_API_KEY`)*

### Concept

A general-purpose LLM does not know your organization's internal policies, category rules, or standard Z-score conventions. **RAG (Retrieve → Augment → Generate)** bridges this gap by querying ChromaDB for the top relevant knowledge notes at runtime and injecting them into the system prompt's `{rag_context}` slot before the LLM generates its answer.

### How It Works

```text
SKU / User Query
       │
       ├──► [1. RETRIEVE] ChromaDB top-k search ──► Bullet-list context string
       │                                                     │
       └──► [2. AUGMENT]  Inject {rag_context} + SKU fields into ChatPromptTemplate
                                                             │
                                                             ▼
                                         [3. GENERATE] llm | StrOutputParser()
```

### Key Mental Models

1. **A/B verification (`bare_chain` vs. `rag_chain`)**: Running the exact same Pharma SKU (`Paracetamol 500mg`, 99% service level) through a prompt *without* context and a prompt *with* retrieved notes makes the value of RAG immediately visible: only the RAG-augmented response cites company-specific rules such as strict FIFO, expiry management, and the 40% safety-stock jump from 95% to 99%.
2. **Why retrieve top 3 instead of stuffing the entire KB**:
   1. **Cost and latency**: Fewer input tokens mean faster, cheaper calls.
   2. **Signal-to-noise ratio**: Irrelevant notes distract the model and degrade answer quality.
   3. **Scalability habit**: While 6–13 notes could fit in a prompt, real enterprise knowledge bases hold thousands of documents where selective retrieval is mandatory.

### Trade-Offs & Pitfalls

1. **Context merging**: When invoking `rag_chain`, you must merge both the SKU dictionary and `"rag_context"` into one input dict (`{**sku, "rag_context": context}`).
2. **Retrieval quality caps generation quality**: If the query string fails to surface the right policy note, the LLM falls back to generic training knowledge.

---

## 7. Tool Calling & the Manual Agent Loop

**Reference files:** `1_GIVE_FIRST_Starter_Code/06_tool_calling_agent.py`, `2_SHARE_AFTER_Solution_Code/06_tool_calling_agent.py` *(requires `OPENAI_API_KEY`)*

### Concept

To fix the arithmetic unreliability exposed in Step 04, Step 06 separates **decision-making** from **execution**: exact math (`calculate_safety_stock`, `calculate_reorder_point`) and data lookups (`lookup_sku_stock`) live in `@tool`-decorated Python functions, while the LLM decides *which* tools to call, in *what* order, and *when* it has enough information to answer.

### How It Works

```text
HumanMessage (question)
        │
        ▼
  [LLM with bind_tools] ── response.tool_calls present? ──► Look up TOOL_MAP[name]
        ▲                                                          │
        │                                                          ▼
        │                                               Execute Python @tool
        │                                                          │
        └──────── Append ToolMessage (json + tool_call_id) ────────┘
        │
        └── no tool_calls ──► Return response.text (final answer)
```

### Key Mental Models

1. **Binding tools (`llm.bind_tools(tools)`)**: Sends each tool's function name, typed parameter schema, and docstring to the LLM so it knows what capabilities exist and when to invoke them.
2. **Why a loop is required**: Multi-step questions like *"Does SKU-005 need to be reordered?"* cannot be solved in one shot. The model must first call `lookup_sku_stock`, read the returned parameters, then call `calculate_safety_stock`, then pass that result into `calculate_reorder_point`, and finally synthesize an answer.
3. **`ToolMessage` correlation**: Every tool execution result is serialized (`json.dumps(result)`) and appended to `messages` with `tool_call_id=tc["id"]` so the LLM knows exactly which request produced which output.
4. **`MAX_STEPS` safety net**: Bounding the `for _ in range(MAX_STEPS)` loop (`MAX_STEPS = 8` here) prevents infinite loops and runaway API costs if a tool keeps failing and the LLM retries endlessly.

### Trade-Offs & Pitfalls

1. **LLM skipping tools**: If the model tries to do mental math instead of calling a tool, sharpen the tool docstrings and reinforce an explicit system rule (*"never do the maths yourself"*).
2. **Missing tool error handling**: Returning structured error dicts (e.g., `{"error": "SKU-999 not found"}`) lets the LLM recover gracefully and explain the problem to the user rather than crashing the loop.

---

## 8. Multi-Chain Pipelines vs. Dynamic Agents

**Reference files:** `1_GIVE_FIRST_Starter_Code/07_multi_chain_pipeline.py`, `2_SHARE_AFTER_Solution_Code/07_multi_chain_pipeline.py` *(requires `OPENAI_API_KEY`)*

### Concept

Not every AI workflow should be an autonomous agent. Step 07 builds a **deterministic multi-chain pipeline** where *your Python code* controls the exact sequence of steps: query a 3-table SQLite database (`inventory`, `lead_time`, `demand`), call `safety_stock_tool` directly in Python, pass the verified numbers to Chain 1 (`compute_chain`) for explanation, and feed Chain 1's text output as `{computation}` into Chain 2 (`reorder_chain`) for a final reorder recommendation.

### How It Works

```text
sku_id ──► fetch_sku() [SQLite 3-table JOIN]
                │
                ▼
     safety_stock_tool.invoke() [Exact Python math — called by code, not LLM]
                │
                ▼
     Chain 1: compute_chain [Explains numbers; instructed NOT to redo math]
                │
                ▼  ({computation})
     Chain 2: reorder_chain [Recommends reorder qty & urgency]
```

### Key Mental Models

1. **Chaining LLM outputs**: Splitting one large task into focused chains (`compute_chain` -> `reorder_chain`) keeps each prompt short, single-purpose, and easier to evaluate or swap independently.
2. **Pipeline (Step 07) vs. Agent (Steps 06 & 08)**:
   1. **Who decides the steps?** Pipeline: you, in code. Agent: the LLM, at runtime.
   2. **Predictability**: Pipeline executes the exact same steps every time (easy to test). Agent may choose different tool paths per run.
   3. **Flexibility for open questions**: Pipeline only handles the exact flow you coded. Agent handles unanticipated questions (*"list SKUs"*, *"compare two SKUs"*, *"which SKUs are most at risk?"*).
   4. **Cost & latency**: Pipeline has a fixed number of LLM calls. Agent cost varies with question complexity.
   5. **When to use each**: Use a **pipeline** for repeatable batch workflows (e.g., nightly reorder reports); use an **agent** for open-ended interactive chat assistants. Many production systems use a pipeline for the core flow and an agent at the edges.

---

## 9. End-to-End Inventory Planning Agent & Gradio UI

**Reference files:** `1_GIVE_FIRST_Starter_Code/08_full_agent_app.py`, `2_SHARE_AFTER_Solution_Code/08_full_agent_app.py` *(requires `OPENAI_API_KEY`)*

### Concept

Step 08 unifies every previous building block into a browser-based **Inventory Planning Agent** powered by Gradio (`gr.ChatInterface`). For each user question, the app retrieves relevant policy notes from ChromaDB (RAG), injects them into the agent's system prompt, runs the multi-step tool-calling loop against a 10-SKU SQLite database and an exact metrics calculator, and returns a plain-English recommendation in a web chat window.

### How It Works

```text
User Question (Gradio Chat UI)
        │
        ├──► ChromaDB (13 KB notes) ──► Top-3 RAG context injected into SystemMessage
        │
        ▼
  Agent Loop (up to MAX_STEPS = 15)
        │
        ├──► db_lookup(sku_id)          ──► SQLite 3-table JOIN (10 SKUs)
        ├──► list_available_skus()      ──► SQLite inventory overview
        └──► compute_stock_metrics(...) ──► Exact Z-score, safety stock, desired stock,
                                            ceil(reorder_qty), reorder_needed
        │
        ▼
  Plain-English Recommendation (quantity, urgency, domain-aware justification)
```

### Key Mental Models

1. **Consolidated metrics tool (`compute_stock_metrics`)**: Instead of forcing the agent to make separate calls for safety stock and reorder point, one tool returns `z_score`, `safety_stock`, `desired_stock`, `reorder_quantity` (rounded up via `math.ceil`), and `reorder_needed` in a single atomic call — reducing loop turns and latency.
2. **Higher step budget (`MAX_STEPS = 15`)**: Open-ended queries like *"Which SKUs are most at risk of stockout?"* require listing all 10 SKUs and inspecting multiple items, so the step cap is raised from 8 to 15.
3. **Production-minded web app details**:
   1. `check_same_thread=False` on `sqlite3.connect(":memory:", ...)` is required because Gradio handles incoming chat requests on worker threads different from the main thread that created the DB.
   2. `chat_handler` wraps `run_agent(message)` in a `try/except` block so runtime errors display a helpful recovery message instead of crashing the UI.
   3. **Stateless per turn**: `chat_handler(message, history)` ignores `history`, meaning every question is answered independently (adding multi-turn conversation memory is a natural next extension).
4. **Human judgment still matters**: Even with exact math, edge cases like `SKU-009` (current stock `120` vs. desired stock `119.14` — less than 1 unit of margin) show why tools provide exact numbers while human managers still weigh upcoming festival seasons, supplier reliability, minimum order quantities, and in-transit shipments.

---

## How All Building Blocks Connect

Every file in `15-rag-inventory-agent` adds exactly one architectural layer to the final assistant:

```text
[01 SQLite]          Exact operational state (inventory, lead_time, demand)
       +
[02 Embeddings]      Meaning as unit-normalized 384-dim vectors (MiniLM)
       +
[03 ChromaDB]        Indexed vector store + metadata topic filters
       +
[04 LLM Chain]       Composable prompt | llm | parser (and proof LLMs can't do math)
       +
[05 RAG Chain]       Retrieve top-3 policy notes -> Augment system prompt -> Generate
       +
[06 Tool Agent Loop] LLM chooses tools; Python executes exact math; MAX_STEPS guards loop
       +
[07 Multi-Chain]     Deterministic pipeline alternative when the workflow is fixed
       │
       ▼
[08 Full Agent App]  DB + RAG + 3 Tools + 15-Step Loop + Gradio Web Chat UI
```

1. **Steps 01–03 run completely offline** and establish the two distinct memory systems an AI app needs: **SQL** for exact structured numbers and **ChromaDB** for unstructured domain knowledge.
2. **Steps 04–05 introduce the LLM** and show how to ground it in company policies via RAG — while exposing why arithmetic cannot be trusted to token prediction.
3. **Steps 06–07 contrast the two core orchestration patterns**: dynamic **tool-calling agents** (flexible, LLM-driven) versus fixed **multi-chain pipelines** (predictable, code-driven).
4. **Step 08 brings it all together** into an interactive Gradio application where SQL holds the facts, Python tools compute the math, RAG supplies the business judgment rules, and the LLM acts as the planner and communicator.

---

## Quick Self-Check Questions

1. **Why shouldn't you rely on an LLM to calculate safety stock and desired stock directly, even when you put the exact formulas in the system prompt?**
   - LLMs predict likely tokens rather than executing arithmetic. They frequently drift on decimals or square roots (`√lead_time`), and small errors across hundreds of SKUs cause costly stockouts or overstocking. Exact math belongs in deterministic Python tools.

2. **Why do Steps 02 and 03 set `normalize_embeddings=True` when encoding text with `all-MiniLM-L6-v2`?**
   - Normalizing scales every embedding vector to unit length (length 1). For unit vectors, cosine similarity is mathematically identical to the dot product (`passage_vectors @ qv`), making similarity scoring fast and simple.

3. **What is the advantage of tagging documents with metadata (`{"topic": "formula"}`, `{"topic": "category"}`, etc.) in ChromaDB?**
   - Metadata allows pre-filtering with `where={...}` before ranking by vector similarity, so you can restrict retrieval to only formulas or only category rules when needed.

4. **In Step 05, why retrieve only the top 3 notes instead of injecting all 13 knowledge-base notes into the system prompt?**
   - Sending fewer notes lowers token cost and latency, prevents irrelevant notes from distracting the LLM, and builds the retrieval habit required when a real knowledge base has thousands of documents.

5. **Why is `MAX_STEPS` essential in the manual agent loop (Steps 06 and 08)?**
   - If a tool repeatedly errors out or the LLM gets stuck re-requesting tools, an unbounded `while` loop would run forever, burning time and API spend. `MAX_STEPS` caps execution as a simple circuit breaker.

6. **When should you choose a multi-chain pipeline (Step 07) over a tool-calling agent (Steps 06 & 08)?**
   - Choose a **pipeline** when the workflow is fixed, repeatable, and needs predictable cost and testability (e.g., a nightly reorder report). Choose an **agent** when users ask open-ended, unpredictable questions (e.g., an interactive chat assistant).

7. **Why does Step 08 pass `check_same_thread=False` to `sqlite3.connect(":memory:", ...)` and use `math.ceil` for reorder quantity?**
   - Gradio handles chat requests in worker threads different from the main thread that created the SQLite connection, so SQLite would otherwise raise a thread-safety error. `math.ceil` rounds fractional reorder quantities *up* to whole units so you never order fewer units than required to meet the target service level.
