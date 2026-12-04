<!--
Source: 15-rag-inventory-agent.html
Title: 15. RAG Inventory Planning Agent | AI Study | TechToday
Description: Combining SQL inventory databases with policy RAG and tool calling in an end-to-end LangGraph agent.
-->

# 15. RAG Inventory Planning Agent

A fast, conceptual revision guide for `15-rag-inventory-agent`. Traces how a production-style Inventory Planning Agent is built incrementally across 8 progressive steps — from SQLite relational storage, local embeddings, and ChromaDB retrieval to LCEL chains, RAG, tool-calling agent loops, deterministic pipelines, and a Gradio chat app.

## Table of Contents

1. [Inventory Planning Domain & Core Formulas](#1-inventory-planning-domain-core-formulas)
2. [Structured Data Storage with SQLite](#2-structured-data-storage-with-sqlite)
3. [Semantic Search from Scratch with Embeddings](#3-semantic-search-from-scratch-with-embeddings)
4. [Vector Databases & Metadata Filtering with ChromaDB](#4-vector-databases-metadata-filtering-with-chromadb)
5. [Composable LLM Chains & Why LLMs Shouldn't Do Math](#5-composable-llm-chains-why-llms-shouldnt-do-math)
6. [Retrieval-Augmented Generation (RAG) Chains](#6-retrieval-augmented-generation-rag-chains)
7. [Tool Calling & the Manual Agent Loop](#7-tool-calling-the-manual-agent-loop)
8. [Multi-Chain Pipelines vs. Dynamic Agents](#8-multi-chain-pipelines-vs-dynamic-agents)
9. [End-to-End Inventory Planning Agent & Gradio UI](#9-end-to-end-inventory-planning-agent-gradio-ui)
10. [How All Building Blocks Connect](#10-how-all-building-blocks-connect)
11. [Quick Self-Check Questions](#11-quick-self-check-questions)
---

<a id="1-inventory-planning-domain-core-formulas"></a>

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

---

<a id="2-structured-data-storage-with-sqlite"></a>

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

### Code Reference

**01 Sqlite Basics** (`1_GIVE_FIRST_Starter_Code/01_sqlite_basics.py`)

```python
import sqlite3

# ":memory:" = a temporary database that lives in RAM and disappears when the script ends
# Great for reproducible exercises and unit tests without leaving .db files on disk.
conn = sqlite3.connect(":memory:")
conn.row_factory = sqlite3.Row  # lets us read columns by name: row["sku_name"] instead of positional index
cur = conn.cursor()             # the "pen" we use to run SQL

# 1) Create two normalized tables linked by sku_id (a FOREIGN KEY).
#    Separating product inventory from supplier lead times mirrors real ERP schemas.
cur.executescript("""
CREATE TABLE products (
    sku_id   TEXT PRIMARY KEY,
    sku_name TEXT NOT NULL,
    stock    INTEGER NOT NULL
);

CREATE TABLE suppliers (
    sku_id         TEXT PRIMARY KEY,
    supplier_name  TEXT NOT NULL,
    lead_time_days INTEGER NOT NULL,   -- days between placing an order and receiving it
    FOREIGN KEY (sku_id) REFERENCES products(sku_id)
);
""")

# 2) Insert rows. executemany runs the same INSERT once per tuple.
#    Using "?" placeholders (parameterized queries) prevents SQL injection and handles quoting safely.
cur.executemany("INSERT INTO products VALUES (?, ?, ?)", [
    ("SKU-001", "Wireless Headphones", 150),
    ("SKU-002", "Paracetamol 500mg",   800),
    ("SKU-003", "Instant Noodles",     300),
])
cur.executemany("INSERT INTO suppliers VALUES (?, ?, ?)", [
    ("SKU-001", "TechImports Ltd", 21),
    ("SKU-002", "MedSupply Co",     7),
    ("SKU-003", "FoodDist Pvt",     4),
])
conn.commit()

# 3) Read both tables together with a JOIN
# ----- TODO 1: Write a JOIN query that returns sku_id, sku_name, stock, lead_time_days, supplier_name for every product -----
# Hint: SELECT p.sku_id, p.sku_name, p.stock, s.lead_time_days, s.supplier_name
# Hint: FROM products p JOIN suppliers s ON s.sku_id = p.sku_id ORDER BY p.sku_id
# Hint: cur.execute(sql).fetchall() returns all rows
rows = []  # replace with your code

print(f"{'SKU':<10} {'Name':<22} {'Stock':>6} {'Lead (days)':>12}  Supplier")
print("-" * 70)
for r in rows:
    print(f"{r['sku_id']:<10} {r['sku_name']:<22} {r['stock']:>6} {r['lead_time_days']:>12}  {r['supplier_name']}")


# 4) A reusable lookup function: one SKU in, one dict out (or None).
#    Returning plain Python dicts makes the data directly JSON-serializable for LLM tool responses.
def fetch_product(sku_id: str) -> dict | None:
    # ----- TODO 2: Fetch ONE product (joined with its supplier) by sku_id; return it as a dict, or None if not found -----
    # Hint: Same JOIN as above + WHERE UPPER(p.sku_id) = UPPER(?)   (so "sku-002" also works)
    # Hint: cur.execute(sql, (sku_id,)).fetchone() returns one row or None
    # Hint: dict(row) turns a Row into a normal dict
    return None  # replace with your code


# ... (see full file: 01_sqlite_basics.py)
```

**Sample Output:**

```text
$ python 1_GIVE_FIRST_Starter_Code/01_sqlite_basics.py
# Before completing TODOs 1-2:
SKU        Name                    Stock  Lead (days)  Supplier
----------------------------------------------------------------------
(no rows — fill in TODO 1)

fetch_product('sku-002') -> None
fetch_product('SKU-999') -> None
```

**01 Sqlite Basics** (`2_SHARE_AFTER_Solution_Code/01_sqlite_basics.py`)

```python
import sqlite3

# ":memory:" = a temporary database that lives in RAM and disappears when the script ends.
conn = sqlite3.connect(":memory:")
conn.row_factory = sqlite3.Row  # lets us read columns by name: row["sku_name"] and convert via dict(row)
cur = conn.cursor()             # the "pen" we use to run SQL

# 1) Create two normalized tables linked by sku_id (a FOREIGN KEY).
cur.executescript("""
CREATE TABLE products (
    sku_id   TEXT PRIMARY KEY,
    sku_name TEXT NOT NULL,
    stock    INTEGER NOT NULL
);

CREATE TABLE suppliers (
    sku_id         TEXT PRIMARY KEY,
    supplier_name  TEXT NOT NULL,
    lead_time_days INTEGER NOT NULL,   -- days between placing an order and receiving it
    FOREIGN KEY (sku_id) REFERENCES products(sku_id)
);
""")

# 2) Insert rows. executemany runs the same INSERT once per tuple. "?" = safe parameterized placeholder.
cur.executemany("INSERT INTO products VALUES (?, ?, ?)", [
    ("SKU-001", "Wireless Headphones", 150),
    ("SKU-002", "Paracetamol 500mg",   800),
    ("SKU-003", "Instant Noodles",     300),
])
cur.executemany("INSERT INTO suppliers VALUES (?, ?, ?)", [
    ("SKU-001", "TechImports Ltd", 21),
    ("SKU-002", "MedSupply Co",     7),
    ("SKU-003", "FoodDist Pvt",     4),
])
conn.commit()

# 3) Read both tables together with an INNER JOIN on sku_id.
# ----- TODO 1 (solved): Write a JOIN query that returns sku_id, sku_name, stock, lead_time_days, supplier_name for every product -----
rows = cur.execute("""
    SELECT p.sku_id, p.sku_name, p.stock,
           s.lead_time_days, s.supplier_name
    FROM   products p
    JOIN   suppliers s ON s.sku_id = p.sku_id
    ORDER  BY p.sku_id
""").fetchall()
# -> [
#      {'sku_id': 'SKU-001', 'sku_name': 'Wireless Headphones', 'stock': 150,
#       'lead_time_days': 21, 'supplier_name': 'TechImports Ltd'},
#      {'sku_id': 'SKU-002', 'sku_name': 'Paracetamol 500mg', 'stock': 800,
#       'lead_time_days': 7, 'supplier_name': 'MedSupply Co'},
#      {'sku_id': 'SKU-003', 'sku_name': 'Instant Noodles', 'stock': 300,
#       'lead_time_days': 4, 'supplier_name': 'FoodDist Pvt'},
#    ]  (sqlite3.Row objects accessible by column name)

print(f"{'SKU':<10} {'Name':<22} {'Stock':>6} {'Lead (days)':>12}  Supplier")
print("-" * 70)
for r in rows:
    print(f"{r['sku_id']:<10} {r['sku_name']:<22} {r['stock']:>6} {r['lead_time_days']:>12}  {r['supplier_name']}")


# 4) A reusable lookup function: one SKU in, one dict out (or None).
#    Case-insensitive matching via UPPER() ensures agent calls like "sku-002" still match.
def fetch_product(sku_id: str) -> dict | None:
    # ----- TODO 2 (solved): Fetch ONE product (joined with its supplier) by sku_id; return it as a dict, or None if not found -----
    row = cur.execute(
        "SELECT p.*, s.lead_time_days, s.supplier_name "
        "FROM products p JOIN suppliers s ON s.sku_id = p.sku_id "
# ... (see full file: 01_sqlite_basics.py)
```

**Sample Output:**

```text
$ python 2_SHARE_AFTER_Solution_Code/01_sqlite_basics.py
SKU        Name                    Stock  Lead (days)  Supplier
----------------------------------------------------------------------
SKU-001    Wireless Headphones       150           21  TechImports Ltd
SKU-002    Paracetamol 500mg         800            7  MedSupply Co
SKU-003    Instant Noodles           300            4  FoodDist Pvt

fetch_product('sku-002') -> {'sku_id': 'SKU-002', 'sku_name': 'Paracetamol 500mg', 'stock': 800, 'lead_time_days': 7, 'supplier_name': 'MedSupply Co'}
fetch_product('SKU-999') -> None
```

---

<a id="3-semantic-search-from-scratch-with-embeddings"></a>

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

### Code Reference

**02 Embeddings Basics** (`1_GIVE_FIRST_Starter_Code/02_embeddings_basics.py`)

```python
"""
Step 02 — Embeddings basics: find the most relevant passage for a question
Created by Shivank Agarwal

Goal: turn short inventory notes into vectors and find the best ones for a question.
No database and no LLM yet: just an embedding model + numpy.

Run it:
    python 02_embeddings_basics.py
"""

import numpy as np
from sentence_transformers import SentenceTransformer

# Our tiny "knowledge base": six domain-specific facts about inventory planning
PASSAGES = [
    "Safety Stock = Z-score * demand_std_dev * sqrt(lead_time_days)",
    "Reorder Point = (avg_daily_demand * lead_time_days) + safety_stock",
    "Electronics: lead times 14-30 days, high obsolescence risk.",
    "Pharma: strict FIFO, 99%+ service level, expiry management.",
    "FMCG: short lead times 3-7 days, high steady demand.",
    "ABC Analysis: A-items need tight control, C-items tolerate bulk orders.",
]

# Free local bi-encoder: maps any text into a 384-dimensional semantic vector
model = SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2")

print("Embedding passages...")
# normalize_embeddings=True scales every vector to unit L2 norm (|v| = 1),
# so cosine similarity simplifies to a fast matrix-vector dot product (passage_vectors @ qv).
passage_vectors = model.encode(PASSAGES, normalize_embeddings=True)
print(f"Passage matrix shape: {passage_vectors.shape}  (6 passages x 384 numbers)\n")


def top_k(query: str, k: int = 3) -> list[tuple[float, str]]:
    """Return the k passages most similar to the query as (score, passage), best first."""
    # ----- TODO 1: Embed the query, score it against every passage, and return the top k -----
    # Hint: qv = model.encode(query, normalize_embeddings=True)
    # Hint: scores = passage_vectors @ qv    (the @ operator = dot product for every row at once)
    # Hint: np.argsort(scores)[::-1][:k] = indexes of the k highest scores
    return []  # replace with your code


queries = [
    "How do I calculate safety stock?",
    "What should I know about electronics inventory?",
    "Tell me about demand patterns for consumer goods.",
]

for query in queries:
    print(f"Query: {query!r}")
    for score, passage in top_k(query):
        print(f"  {score:.3f}  {passage}")
    print()
```

**Sample Output:**

```text
$ python 1_GIVE_FIRST_Starter_Code/02_embeddings_basics.py
Embedding passages...
Passage matrix shape: (6, 384)  (6 passages x 384 numbers)

Query: 'How do I calculate safety stock?'

Query: 'What should I know about electronics inventory?'

Query: 'Tell me about demand patterns for consumer goods.'

# (top_k returns [] until TODO 1 is implemented)
```

**02 Embeddings Basics** (`2_SHARE_AFTER_Solution_Code/02_embeddings_basics.py`)

```python
"""
Step 02 — Embeddings basics: find the most relevant passage for a question
Created by Shivank Agarwal

Goal: turn short inventory notes into vectors and find the best ones for a question.
No database and no LLM yet: just an embedding model + numpy.

Run it:
    python 02_embeddings_basics.py
"""

import numpy as np
from sentence_transformers import SentenceTransformer

# Our tiny "knowledge base": six domain-specific facts about inventory planning
PASSAGES = [
    "Safety Stock = Z-score * demand_std_dev * sqrt(lead_time_days)",
    "Reorder Point = (avg_daily_demand * lead_time_days) + safety_stock",
    "Electronics: lead times 14-30 days, high obsolescence risk.",
    "Pharma: strict FIFO, 99%+ service level, expiry management.",
    "FMCG: short lead times 3-7 days, high steady demand.",
    "ABC Analysis: A-items need tight control, C-items tolerate bulk orders.",
]

# Free local bi-encoder: every text -> 384 numbers
model = SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2")

print("Embedding passages...")
# normalize_embeddings=True scales every vector to unit length (L2 norm = 1),
# so cosine similarity equals the dot product without needing to divide by norms.
passage_vectors = model.encode(PASSAGES, normalize_embeddings=True)
# -> ndarray shape (6, 384), float32, each row unit-normalized (L2 norm = 1.0)
print(f"Passage matrix shape: {passage_vectors.shape}  (6 passages x 384 numbers)\n")


def top_k(query: str, k: int = 3) -> list[tuple[float, str]]:
    """Return the k passages most similar to the query as (score, passage), best first."""
    # ----- TODO 1 (solved): Embed the query, score it against every passage, and return the top k -----
    qv = model.encode(query, normalize_embeddings=True)
    # Vectorized matrix-vector multiplication scores all passages in one BLAS call
    scores = passage_vectors @ qv              # one score per passage
    # -> array([0.718, 0.542, 0.141, 0.128, 0.109, 0.264])  (for 'How do I calculate safety stock?')
    # np.argsort sorts ascending; [::-1] reverses to descending and [:k] takes the top-k indices
    ranked = np.argsort(scores)[::-1][:k]      # biggest first
    # -> array([0, 1, 5])  (top-3 passage indices in descending score order)
    return [(float(scores[i]), PASSAGES[i]) for i in ranked]
    # -> [(0.718, 'Safety Stock = Z-score * demand_std_dev * sqrt(lead_time_days)'),
    #     (0.542, 'Reorder Point = (avg_daily_demand * lead_time_days) + safety_stock'),
    #     (0.264, 'ABC Analysis: A-items need tight control, C-items tolerate bulk orders.')]


queries = [
    "How do I calculate safety stock?",
    "What should I know about electronics inventory?",
    "Tell me about demand patterns for consumer goods.",
]

for query in queries:
    print(f"Query: {query!r}")
    for score, passage in top_k(query):
        print(f"  {score:.3f}  {passage}")
    print()
```

**Sample Output:**

```text
$ python 2_SHARE_AFTER_Solution_Code/02_embeddings_basics.py
Embedding passages...
Passage matrix shape: (6, 384)  (6 passages x 384 numbers)

Query: 'How do I calculate safety stock?'
  0.718  Safety Stock = Z-score * demand_std_dev * sqrt(lead_time_days)
  0.542  Reorder Point = (avg_daily_demand * lead_time_days) + safety_stock
  0.264  ABC Analysis: A-items need tight control, C-items tolerate bulk orders.

Query: 'What should I know about electronics inventory?'
  0.631  Electronics: lead times 14-30 days, high obsolescence risk.
  0.419  ABC Analysis: A-items need tight control, C-items tolerate bulk orders.
  0.352  Reorder Point = (avg_daily_demand * lead_time_days) + safety_stock

Query: 'Tell me about demand patterns for consumer goods.'
  0.487  FMCG: short lead times 3-7 days, high steady demand.
  0.341  Safety Stock = Z-score * demand_std_dev * sqrt(lead_time_days)
  0.312  Reorder Point = (avg_daily_demand * lead_time_days) + safety_stock
```

---

<a id="4-vector-databases-metadata-filtering-with-chromadb"></a>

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

### Code Reference

**03 Chromadb Retrieval** (`1_GIVE_FIRST_Starter_Code/03_chromadb_retrieval.py`)

```python
import chromadb
from langchain_huggingface import HuggingFaceEmbeddings

# Same local model as Step 02, wrapped by LangChain for a standard embed_documents/embed_query API.
# Keeping normalize_embeddings=True ensures unit-length vectors aligned with cosine distance.
embed = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2",
    model_kwargs={"device": "cpu"},
    encode_kwargs={"normalize_embeddings": True},
)

client = chromadb.Client()  # in-memory ChromaDB (nothing saved to disk)
# Configure the HNSW approximate nearest-neighbor index to use cosine space (default is L2).
collection = client.create_collection("inventory_kb", metadata={"hnsw:space": "cosine"})

# Each document carries structured metadata ("topic") so retrieval can combine
# semantic vector search with exact metadata filtering (hybrid pre-filtering).
docs = [
    {"id": "ss-formula",  "text": "Safety Stock = Z * demand_std_dev * sqrt(lead_time). Z=1.65 for 95%, Z=2.33 for 99%.",   "meta": {"topic": "formula"}},
    {"id": "rop-formula", "text": "Reorder Point (ROP) = (avg_daily_demand * lead_time) + safety_stock.",                   "meta": {"topic": "formula"}},
    {"id": "electronics", "text": "Electronics: lead times 14-30 days, service level 95-99%, high obsolescence risk.",      "meta": {"topic": "category"}},
    {"id": "pharma",      "text": "Pharma: lead times 7-21 days, service level 99%+, strict FIFO and expiry management.",   "meta": {"topic": "category"}},
    {"id": "fmcg",        "text": "FMCG: lead times 3-7 days, high steady demand, service level 95-98%.",                   "meta": {"topic": "category"}},
    {"id": "raw-mat",     "text": "Raw materials: lead times 10-45 days, service level 90-95%.",                            "meta": {"topic": "category"}},
    {"id": "abc",         "text": "ABC Analysis: A-items need tight control and high service levels.",                      "meta": {"topic": "best_practice"}},
    {"id": "variability", "text": "High demand variability requires more safety stock to maintain service level.",          "meta": {"topic": "best_practice"}},
]

print("Embedding and storing documents...")
# ----- TODO 1: Embed every text and add ids, vectors, texts and metadata to the collection -----
# Hint: vectors = embed.embed_documents([d["text"] for d in docs])
# Hint: collection.add(ids=[...], embeddings=vectors, documents=[...], metadatas=[...])
pass  # replace with your code
print(f"Collection has {collection.count()} documents\n")


def retrieve(query: str, n: int = 3, where: dict | None = None) -> list[str]:
    """Return the n most similar texts. `where` is an optional metadata filter, e.g. {"topic": "formula"}."""
    # ----- TODO 2: Embed the query and search the collection (apply the filter only if one is given) -----
    # Hint: qv = embed.embed_query(query)
    # Hint: collection.query(query_embeddings=[qv], n_results=n, where=where)
    # Hint: Only add the where filter when one is given (it is None by default)
    # Hint: The texts are in results["documents"][0]
    return []  # replace with your code


print("=== Query: 'pharma reorder safety stock' ===")
for chunk in retrieve("pharma reorder safety stock"):
    print(" •", chunk)

print("\n=== Query: 'how to calculate stock' (formulas only) ===")
for chunk in retrieve("how to calculate stock", where={"topic": "formula"}):
    print(" •", chunk)

print("\n=== Query: 'electronics inventory management' (categories only) ===")
for chunk in retrieve("electronics inventory management", where={"topic": "category"}):
    print(" •", chunk)
```

**Sample Output:**

```text
$ python 1_GIVE_FIRST_Starter_Code/03_chromadb_retrieval.py
Embedding and storing documents...
Collection has 0 documents

=== Query: 'pharma reorder safety stock' ===

=== Query: 'how to calculate stock' (formulas only) ===

=== Query: 'electronics inventory management' (categories only) ===

# (Complete TODO 1 and TODO 2 to index the 8 documents and run filtered vector queries)
```

**03 Chromadb Retrieval** (`2_SHARE_AFTER_Solution_Code/03_chromadb_retrieval.py`)

```python
import chromadb
from langchain_huggingface import HuggingFaceEmbeddings

# Same local model as Step 02, wrapped by LangChain for a consistent embedding interface.
embed = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2",
    model_kwargs={"device": "cpu"},
    encode_kwargs={"normalize_embeddings": True},
)

client = chromadb.Client()  # in-memory ChromaDB (nothing saved to disk)
# Set HNSW distance metric to cosine so vector ranking matches cosine similarity.
collection = client.create_collection("inventory_kb", metadata={"hnsw:space": "cosine"})

docs = [
    {"id": "ss-formula",  "text": "Safety Stock = Z * demand_std_dev * sqrt(lead_time). Z=1.65 for 95%, Z=2.33 for 99%.", "meta": {"topic": "formula"}},
    {"id": "rop-formula", "text": "Reorder Point (ROP) = (avg_daily_demand * lead_time) + safety_stock.",                 "meta": {"topic": "formula"}},
    {"id": "electronics", "text": "Electronics: lead times 14-30 days, service level 95-99%, high obsolescence risk.",     "meta": {"topic": "category"}},
    {"id": "pharma",      "text": "Pharma: lead times 7-21 days, service level 99%+, strict FIFO and expiry management.", "meta": {"topic": "category"}},
    {"id": "fmcg",        "text": "FMCG: lead times 3-7 days, high steady demand, service level 95-98%.",                 "meta": {"topic": "category"}},
    {"id": "raw-mat",     "text": "Raw materials: lead times 10-45 days, service level 90-95%.",                           "meta": {"topic": "category"}},
    {"id": "abc",         "text": "ABC Analysis: A-items need tight control and high service levels.",                      "meta": {"topic": "best_practice"}},
    {"id": "variability", "text": "High demand variability requires more safety stock to maintain service level.",          "meta": {"topic": "best_practice"}},
]

print("Embedding and storing documents...")
# ----- TODO 1 (solved): Embed every text and add ids, vectors, texts and metadata to the collection -----
# Pre-computing embeddings explicitly lets us control the exact model and normalization settings.
vectors = embed.embed_documents([d["text"] for d in docs])
# -> list of 8 float lists, each length 384 (unit-normalized)
collection.add(
    ids=[d["id"] for d in docs],
    embeddings=vectors,
    documents=[d["text"] for d in docs],
    metadatas=[d["meta"] for d in docs],
)
print(f"Collection has {collection.count()} documents\n")


def retrieve(query: str, n: int = 3, where: dict | None = None) -> list[str]:
    """Return the n most similar texts. `where` is an optional metadata filter, e.g. {"topic": "formula"}."""
    # ----- TODO 2 (solved): Embed the query and search the collection (apply the filter only if one is given) -----
    qv = embed.embed_query(query)
    kwargs = {"query_embeddings": [qv], "n_results": n}
    # Only pass `where` when non-empty; Chroma raises an error if an empty dict is passed.
    if where:
        kwargs["where"] = where
    results = collection.query(**kwargs)
    # -> {'ids': [['ss-formula', 'rop-formula']],
    #     'documents': [['Safety Stock = Z * ...', 'Reorder Point (ROP) = ...']],
    #     'distances': [[0.28, 0.35]], ...}  (for where={'topic': 'formula'})
    # Chroma accepts batched queries, so results["documents"] is a list-of-lists; [0] unpacks our single query.
    return results["documents"][0]


print("=== Query: 'pharma reorder safety stock' ===")
for chunk in retrieve("pharma reorder safety stock"):
    print(" •", chunk)

print("\n=== Query: 'how to calculate stock' (formulas only) ===")
for chunk in retrieve("how to calculate stock", where={"topic": "formula"}):
    print(" •", chunk)

print("\n=== Query: 'electronics inventory management' (categories only) ===")
for chunk in retrieve("electronics inventory management", where={"topic": "category"}):
    print(" •", chunk)
```

**Sample Output:**

```text
$ python 2_SHARE_AFTER_Solution_Code/03_chromadb_retrieval.py
Embedding and storing documents...
Collection has 8 documents

=== Query: 'pharma reorder safety stock' ===
 • Pharma: lead times 7-21 days, service level 99%+, strict FIFO and expiry management.
 • Reorder Point (ROP) = (avg_daily_demand * lead_time) + safety_stock.
 • Safety Stock = Z * demand_std_dev * sqrt(lead_time). Z=1.65 for 95%, Z=2.33 for 99%.

=== Query: 'how to calculate stock' (formulas only) ===
 • Safety Stock = Z * demand_std_dev * sqrt(lead_time). Z=1.65 for 95%, Z=2.33 for 99%.
 • Reorder Point (ROP) = (avg_daily_demand * lead_time) + safety_stock.

=== Query: 'electronics inventory management' (categories only) ===
 • Electronics: lead times 14-30 days, service level 95-99%, high obsolescence risk.
 • Pharma: lead times 7-21 days, service level 99%+, strict FIFO and expiry management.
 • FMCG: lead times 3-7 days, high steady demand, service level 95-98%.
```

---

<a id="5-composable-llm-chains-why-llms-shouldnt-do-math"></a>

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

### Code Reference

**04 Llm Chain** (`1_GIVE_FIRST_Starter_Code/04_llm_chain.py`)

```python
import math

from dotenv import load_dotenv
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_openai import ChatOpenAI

load_dotenv()

llm = ChatOpenAI(model="gpt-6-luna", reasoning_effort="none")

# A prompt template = a message with blanks ({...}) that we fill in on every call.
# Separating the static system instructions (formulas + output format) from the dynamic
# human SKU payload keeps prompts reusable and easy to audit.
prompt = ChatPromptTemplate.from_messages([
    ("system", """You are an inventory planning expert.

Given these parameters, compute the desired stock level step by step.

Formulas:
  Safety Stock  = Z * demand_std_dev * sqrt(lead_time_days)
  Desired Stock = (avg_daily_demand * lead_time_days) + Safety Stock

Z-scores: 90% -> 1.28 | 95% -> 1.65 | 97% -> 1.88 | 98% -> 2.05 | 99% -> 2.33

End your response with exactly:
DESIRED_STOCK: <number>"""),
    ("human",
     "SKU: {sku_id} ({sku_name})\n"
     "Lead Time      : {lead_time_days} days\n"
     "Daily Demand   : {avg_daily_demand} units/day\n"
     "Demand Std Dev : {demand_std_dev} units/day\n"
     "Service Level  : {service_level}%"),
])

# ----- TODO 1: Build the chain: prompt -> llm -> StrOutputParser -----
# LCEL (LangChain Expression Language) composes Runnables with `|`, streaming the output
# of each stage directly into the next.
# Hint: LangChain joins steps with the pipe operator |
# Hint: StrOutputParser() turns the LLM's message object into a plain string
chain = None  # replace with your code

Z_TABLE = {90: 1.28, 95: 1.65, 97: 1.88, 98: 2.05, 99: 2.33}

test_cases = [
    {"sku_id": "SKU-001", "sku_name": "Wireless Headphones", "lead_time_days": 21, "avg_daily_demand": 8,  "demand_std_dev": 2.0,  "service_level": 98},
    {"sku_id": "SKU-003", "sku_name": "Instant Noodles",     "lead_time_days": 4,  "avg_daily_demand": 80, "demand_std_dev": 10.0, "service_level": 95},
]

for params in test_cases:
    print(f"\n{'=' * 60}\nSKU: {params['sku_id']} — {params['sku_name']}\n{'=' * 60}")

    # ----- TODO 2: Run the chain with this SKU's parameters and print the result -----
    # Hint: chain.invoke(params) fills every {variable} in the prompt from the dict
    result = "TODO"  # replace with your code
    print(result)

    # Ground-truth Python check: highlights why we later move arithmetic from the LLM into a tool
    z = Z_TABLE[params["service_level"]]
    safety = z * params["demand_std_dev"] * math.sqrt(params["lead_time_days"])
    desired = params["avg_daily_demand"] * params["lead_time_days"] + safety
    print(f"\n[Python check] safety stock = {safety:.2f}, desired stock = {desired:.2f}")
```

**Sample Output:**

```text
$ python 1_GIVE_FIRST_Starter_Code/04_llm_chain.py

============================================================
SKU: SKU-001 — Wireless Headphones
============================================================
TODO

[Python check] safety stock = 18.79, desired stock = 186.79

============================================================
SKU: SKU-003 — Instant Noodles
============================================================
TODO

[Python check] safety stock = 33.00, desired stock = 353.00
```

**04 Llm Chain** (`2_SHARE_AFTER_Solution_Code/04_llm_chain.py`)

```python
import math

from dotenv import load_dotenv
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_openai import ChatOpenAI

load_dotenv()

llm = ChatOpenAI(model="gpt-6-luna", reasoning_effort="none")

# A prompt template = a message with blanks ({...}) that we fill in on every call.
# Requiring a fixed trailing marker (`DESIRED_STOCK: <number>`) makes downstream parsing predictable.
prompt = ChatPromptTemplate.from_messages([
    ("system", """You are an inventory planning expert.

Given these parameters, compute the desired stock level step by step.

Formulas:
  Safety Stock  = Z * demand_std_dev * sqrt(lead_time_days)
  Desired Stock = (avg_daily_demand * lead_time_days) + Safety Stock

Z-scores: 90% -> 1.28 | 95% -> 1.65 | 97% -> 1.88 | 98% -> 2.05 | 99% -> 2.33

End your response with exactly:
DESIRED_STOCK: <number>"""),
    ("human",
     "SKU: {sku_id} ({sku_name})\n"
     "Lead Time      : {lead_time_days} days\n"
     "Daily Demand   : {avg_daily_demand} units/day\n"
     "Demand Std Dev : {demand_std_dev} units/day\n"
     "Service Level  : {service_level}%"),
])

# ----- TODO 1 (solved): Build the chain: prompt -> llm -> StrOutputParser -----
# LCEL pipe: dict -> formatted messages -> AIMessage -> plain str.
chain = prompt | llm | StrOutputParser()

Z_TABLE = {90: 1.28, 95: 1.65, 97: 1.88, 98: 2.05, 99: 2.33}

test_cases = [
    {"sku_id": "SKU-001", "sku_name": "Wireless Headphones", "lead_time_days": 21, "avg_daily_demand": 8,  "demand_std_dev": 2.0,  "service_level": 98},
    {"sku_id": "SKU-003", "sku_name": "Instant Noodles",     "lead_time_days": 4,  "avg_daily_demand": 80, "demand_std_dev": 10.0, "service_level": 95},
]

for params in test_cases:
    print(f"\n{'=' * 60}\nSKU: {params['sku_id']} — {params['sku_name']}\n{'=' * 60}")

    # ----- TODO 2 (solved): Run the chain with this SKU's parameters and print the result -----
    result = chain.invoke(params)
    # -> "1. Service level 98% -> Z = 2.05\n...\nDESIRED_STOCK: 186.79"  (for SKU-001)
    print(result)

    # Compare the LLM's step-by-step arithmetic against exact Python math (especially for non-integer sqrt)
    z = Z_TABLE[params["service_level"]]
    safety = z * params["demand_std_dev"] * math.sqrt(params["lead_time_days"])
    # -> 18.788...  (SKU-001: 2.05 * 2.0 * sqrt(21))
    desired = params["avg_daily_demand"] * params["lead_time_days"] + safety
    # -> 186.788...  (SKU-001: 8 * 21 + 18.79)
    print(f"\n[Python check] safety stock = {safety:.2f}, desired stock = {desired:.2f}")
```

**Sample Output:**

```text
$ python 2_SHARE_AFTER_Solution_Code/04_llm_chain.py

============================================================
SKU: SKU-001 — Wireless Headphones
============================================================
1. Service level 98% -> Z = 2.05
2. Safety Stock = 2.05 * 2.0 * sqrt(21) = 4.10 * 4.5826 = 18.79
3. Lead Time Demand = 8 * 21 = 168
4. Desired Stock = 168 + 18.79 = 186.79

DESIRED_STOCK: 186.79

[Python check] safety stock = 18.79, desired stock = 186.79

============================================================
SKU: SKU-003 — Instant Noodles
============================================================
1. Service level 95% -> Z = 1.65
2. Safety Stock = 1.65 * 10.0 * sqrt(4) = 16.5 * 2 = 33.00
3. Lead Time Demand = 80 * 4 = 320
4. Desired Stock = 320 + 33.00 = 353.00

DESIRED_STOCK: 353.00

[Python check] safety stock = 33.00, desired stock = 353.00
```

---

<a id="6-retrieval-augmented-generation-rag-chains"></a>

## 6. Retrieval-Augmented Generation (RAG) Chains

**Reference files:** `1_GIVE_FIRST_Starter_Code/05_rag_chain.py`, `2_SHARE_AFTER_Solution_Code/05_rag_chain.py` *(requires `OPENAI_API_KEY`)*

### Concept

A general-purpose LLM does not know your organization's internal policies, category rules, or standard Z-score conventions. **RAG (Retrieve → Augment → Generate)** bridges this gap by querying ChromaDB for the top relevant knowledge notes at runtime and injecting them into the system prompt's `{rag_context}` slot before the LLM generates its answer.

### How It Works

<!-- diagram:m15-d1 -->
**Figure 1: Policy-Grounded Inventory RAG Chain — RAG GROUNDING**

*Injecting only the top-3 semantically matched ChromaDB policy notes into {rag_context} upgrades generic inventory advice into organization-specific guidance—citing Pharma FIFO rules, expiry tracking, and the 40% safety-stock jump at 99% service level.*

```mermaid
flowchart LR
    S0["1. SKU + Query: • Paracetamol 500mg · • Pharma · 99% SL"]
    S1["2. Chroma Retrieve: • MiniLM 384-d cosine · • Top-3 KB passages"]
    S2["3. Prompt Augment: • Inject {rag_context} · • Merge {**sku} fields"]
    S3["4. LCEL Generate: • prompt | llm | parser · • Grounded <150w brief"]
    S0 --> S1
    S1 --> S2
    S2 --> S3
```
<!-- /diagram:m15-d1 -->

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

### Code Reference

**05 Rag Chain** (`1_GIVE_FIRST_Starter_Code/05_rag_chain.py`)

```python
import chromadb
from dotenv import load_dotenv
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_openai import ChatOpenAI

load_dotenv()

# ----------------------------------------------------------------------------
# 1) Build the knowledge base (same idea as Step 03)
#    Indexes domain policies and formulas into Chroma so they can be retrieved on demand.
# ----------------------------------------------------------------------------
embed = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2",
    model_kwargs={"device": "cpu"},
    encode_kwargs={"normalize_embeddings": True},
)

client = chromadb.Client()
col = client.create_collection("inv_kb", metadata={"hnsw:space": "cosine"})

KB = [
    ("ss",   "Safety Stock = Z * demand_std_dev * sqrt(lead_time). Z=1.65 for 95%, Z=2.33 for 99%."),
    ("rop",  "Reorder Point (ROP) = (avg_daily_demand * lead_time) + Safety Stock."),
    ("elec", "Electronics: lead times 14-30 days, high obsolescence risk."),
    ("ph",   "Pharma: 99%+ service level, strict FIFO, expiry dates matter."),
    ("slv",  "Raising service level from 95% to 99% increases safety stock by about 40% (Z goes from 1.65 to 2.33)."),
    ("var",  "High demand variability requires more safety stock for the same service level."),
]
vecs = embed.embed_documents([text for _, text in KB])
col.add(ids=[doc_id for doc_id, _ in KB], embeddings=vecs, documents=[text for _, text in KB])


def retrieve_context(query: str, n: int = 3) -> str:
    """RETRIEVE: return the n most relevant KB passages as one bullet-list string."""
    # ----- TODO 1: Search the collection and return the passages as a bullet list ("- passage" per line) -----
    # Formatting retrieved chunks as concise bullets keeps the augmented system prompt clean and readable.
    # Hint: qv = embed.embed_query(query); res = col.query(query_embeddings=[qv], n_results=n)
    # Hint: The passages are in res["documents"][0]
    # Hint: "\n".join(f"- {c}" for c in passages)
    return ""  # replace with your code


# ----------------------------------------------------------------------------
# 2) Two prompts: one WITHOUT extra knowledge, one WITH a {rag_context} slot
#    Running both side-by-side on the same SKU demonstrates how RAG grounds advice
#    in company-specific rules (e.g. strict FIFO, obsolescence risk, exact Z-scores).
# ----------------------------------------------------------------------------
human_msg = (
    "SKU: {sku_name} | Category: {category}\n"
    "Current Stock: {current_stock} | Lead Time: {lead_time_days} days\n"
    "Daily Demand: {avg_daily_demand} (std dev {demand_std_dev}) | Service Level: {service_level}%"
)

bare_prompt = ChatPromptTemplate.from_messages([
    ("system", "You are an inventory planning expert. Advise on reorder strategy in under 150 words."),
    ("human", human_msg),
])

rag_prompt = ChatPromptTemplate.from_messages([
    ("system",
# ... (see full file: 05_rag_chain.py)
```

**Sample Output:**

```text
$ python 1_GIVE_FIRST_Starter_Code/05_rag_chain.py
# Before completing TODO 1 (retrieve_context returns ""):
--- Retrieved context ---
(empty — fill in TODO 1 to inject ChromaDB passages)

--- Bare LLM vs. RAG LLM ---
Both prompts produce generic advice because {rag_context} is empty until TODO 1 is solved.
```

**05 Rag Chain** (`2_SHARE_AFTER_Solution_Code/05_rag_chain.py`)

```python
import chromadb
from dotenv import load_dotenv
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_openai import ChatOpenAI

load_dotenv()

# ----------------------------------------------------------------------------
# 1) Build the knowledge base (same idea as Step 03)
#    Stores company-specific inventory rules and formulas in an in-memory cosine index.
# ----------------------------------------------------------------------------
embed = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2",
    model_kwargs={"device": "cpu"},
    encode_kwargs={"normalize_embeddings": True},
)

client = chromadb.Client()
col = client.create_collection("inv_kb", metadata={"hnsw:space": "cosine"})

KB = [
    ("ss",   "Safety Stock = Z * demand_std_dev * sqrt(lead_time). Z=1.65 for 95%, Z=2.33 for 99%."),
    ("rop",  "Reorder Point (ROP) = (avg_daily_demand * lead_time) + Safety Stock."),
    ("elec", "Electronics: lead times 14-30 days, high obsolescence risk."),
    ("ph",   "Pharma: 99%+ service level, strict FIFO, expiry dates matter."),
    ("slv",  "Raising service level from 95% to 99% increases safety stock by about 40% (Z goes from 1.65 to 2.33)."),
    ("var",  "High demand variability requires more safety stock for the same service level."),
]
vecs = embed.embed_documents([text for _, text in KB])
col.add(ids=[doc_id for doc_id, _ in KB], embeddings=vecs, documents=[text for _, text in KB])


def retrieve_context(query: str, n: int = 3) -> str:
    """RETRIEVE: return the n most relevant KB passages as one bullet-list string."""
    # ----- TODO 1 (solved): Search the collection and return the passages as a bullet list ("- passage" per line) -----
    # Embeds the query in the same normalized space, fetches top-n chunks, and formats them for prompt injection.
    qv = embed.embed_query(query)
    res = col.query(query_embeddings=[qv], n_results=n)
    # -> {'ids': [['ph', 'rop', 'ss']],
    #     'documents': [['Pharma: 99%+ service level, strict FIFO, expiry dates matter.',
    #                    'Reorder Point (ROP) = (avg_daily_demand * lead_time) + Safety Stock.',
    #                    'Safety Stock = Z * demand_std_dev * sqrt(lead_time). ...']]}
    return "\n".join(f"- {c}" for c in res["documents"][0])
    # -> "- Pharma: 99%+ service level, strict FIFO, expiry dates matter.\n"
    #    "- Reorder Point (ROP) = (avg_daily_demand * lead_time) + Safety Stock.\n"
    #    "- Safety Stock = Z * demand_std_dev * sqrt(lead_time). ..."


# ----------------------------------------------------------------------------
# 2) Two prompts: one WITHOUT extra knowledge, one WITH a {rag_context} slot
#    Comparing bare_prompt vs. rag_prompt isolates the value of grounded retrieval.
# ----------------------------------------------------------------------------
human_msg = (
    "SKU: {sku_name} | Category: {category}\n"
    "Current Stock: {current_stock} | Lead Time: {lead_time_days} days\n"
    "Daily Demand: {avg_daily_demand} (std dev {demand_std_dev}) | Service Level: {service_level}%"
)

bare_prompt = ChatPromptTemplate.from_messages([
    ("system", "You are an inventory planning expert. Advise on reorder strategy in under 150 words."),
    ("human", human_msg),
])

rag_prompt = ChatPromptTemplate.from_messages([
    ("system",
     "You are an inventory planning expert. Advise on reorder strategy in under 150 words.\n\n"
# ... (see full file: 05_rag_chain.py)
```

**Sample Output:**

```text
$ python 2_SHARE_AFTER_Solution_Code/05_rag_chain.py

=== Retrieved Context ===
- Pharma: 99%+ service level, strict FIFO, expiry dates matter.
- Reorder Point (ROP) = (avg_daily_demand * lead_time) + Safety Stock.
- Safety Stock = Z * demand_std_dev * sqrt(lead_time). Z=1.65 for 95%, Z=2.33 for 99%.

=== BARE LLM (no RAG) ===
With 800 units on hand and 40/day demand over a 7-day lead time, you have plenty of buffer above expected lead-time demand (280 units). Monitor stock weekly and reorder before dropping near 310 units.

=== RAG LLM (grounded in KB) ===
Paracetamol 500mg (Pharma) requires a 99%+ service level (Z=2.33). Safety Stock = 2.33 * 5 * sqrt(7) ≈ 30.8 units, giving ROP = 280 + 30.8 ≈ 311 units. Current stock (800) is well above ROP, so do not reorder yet—enforce strict FIFO rotation and track batch expiry dates.
```

---

<a id="7-tool-calling-the-manual-agent-loop"></a>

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

### Code Reference

**06 Tool Calling Agent** (`1_GIVE_FIRST_Starter_Code/06_tool_calling_agent.py`)

```python
import json
import math

from dotenv import load_dotenv
from langchain_core.messages import HumanMessage, ToolMessage
from langchain_core.tools import tool
from langchain_openai import ChatOpenAI

load_dotenv()

# Z-score lookup table for standard normal service levels (used by the exact-math tool)
Z_TABLE = {90: 1.28, 91: 1.34, 92: 1.41, 93: 1.48, 94: 1.55, 95: 1.65, 96: 1.75, 97: 1.88, 98: 2.05, 99: 2.33}


# ── Tools ─────────────────────────────────────────────────────────────────────
# Splitting lookup, safety stock, and ROP into three composable tools lets the agent
# chain them dynamically across multiple turns (lookup -> safety stock -> ROP -> answer).
@tool
def calculate_safety_stock(demand_std_dev: float, lead_time_days: float, service_level_pct: float) -> float:
    """
    Calculate safety stock (extra buffer units).
    safety_stock = Z * demand_std_dev * sqrt(lead_time_days)
    Z-scores: 90%->1.28, 95%->1.65, 97%->1.88, 98%->2.05, 99%->2.33
    """
    z = Z_TABLE.get(round(service_level_pct), 1.65)
    return round(z * demand_std_dev * math.sqrt(lead_time_days), 2)


@tool
def calculate_reorder_point(avg_daily_demand: float, lead_time_days: float, safety_stock: float) -> float:
    """
    Calculate the reorder point (ROP): reorder when stock falls to this level.
    ROP = (avg_daily_demand * lead_time_days) + safety_stock
    """
    return round(avg_daily_demand * lead_time_days + safety_stock, 2)


@tool
def lookup_sku_stock(sku_id: str) -> dict:
    """
    Look up current stock and demand parameters for a SKU from the inventory database.
    Returns: sku_id, sku_name, current_stock, avg_daily_demand, demand_std_dev, lead_time_days, service_level
    """
    db = {  # a small pretend database
        "SKU-001": {"sku_name": "Wireless Headphones", "current_stock": 150, "avg_daily_demand": 8,  "demand_std_dev": 2.0, "lead_time_days": 21, "service_level": 98},
        "SKU-002": {"sku_name": "Paracetamol 500mg",   "current_stock": 800, "avg_daily_demand": 40, "demand_std_dev": 5.0, "lead_time_days": 7,  "service_level": 99},
        "SKU-005": {"sku_name": "Laptop 15-inch",      "current_stock": 50,  "avg_daily_demand": 3,  "demand_std_dev": 1.0, "lead_time_days": 30, "service_level": 99},
    }
    record = db.get(sku_id.upper())
    if not record:
        return {"error": f"{sku_id} not found"}
    return {"sku_id": sku_id.upper(), **record}


# ── LLM with tools bound ──────────────────────────────────────────────────────
tools = [calculate_safety_stock, calculate_reorder_point, lookup_sku_stock]
llm = ChatOpenAI(model="gpt-6-luna", reasoning_effort="none").bind_tools(tools)
TOOL_MAP = {t.name: t for t in tools}

# Guard rail: every ReAct / tool-calling loop needs a step cap to prevent runaway API spend.
MAX_STEPS = 8  # safety net: never loop forever
# ... (see full file: 06_tool_calling_agent.py)
```

**Sample Output:**

```text
$ python 1_GIVE_FIRST_Starter_Code/06_tool_calling_agent.py
# Expected multi-step agent trace once the starter's while-loop TODO is implemented:

Question: Should we reorder SKU-001?
  Step 1 -> lookup_sku_stock({'sku_id': 'SKU-001'}) -> {'sku_id': 'SKU-001', 'sku_name': 'Wireless Headphones', 'current_stock': 150, ...}
  Step 2 -> calculate_safety_stock({'demand_std_dev': 2.0, 'lead_time_days': 21, 'service_level_pct': 98}) -> 18.79
  Step 3 -> calculate_reorder_point({'avg_daily_demand': 8, 'lead_time_days': 21, 'safety_stock': 18.79}) -> 186.79
Answer: Yes — SKU-001 (Wireless Headphones) has 150 units on hand, which is below its reorder point of 186.79 units (shortfall: 36.79 units).
```

**06 Tool Calling Agent** (`2_SHARE_AFTER_Solution_Code/06_tool_calling_agent.py`)

```python
import json
import math

from dotenv import load_dotenv
from langchain_core.messages import HumanMessage, ToolMessage
from langchain_core.tools import tool
from langchain_openai import ChatOpenAI

load_dotenv()

# Z-score for each service level (standard normal table)
Z_TABLE = {90: 1.28, 91: 1.34, 92: 1.41, 93: 1.48, 94: 1.55, 95: 1.65, 96: 1.75, 97: 1.88, 98: 2.05, 99: 2.33}


# ── Tools ─────────────────────────────────────────────────────────────────────
# Each tool encapsulates one deterministic responsibility so the LLM orchestrates the
# workflow (lookup -> safety stock -> reorder point) without doing mental arithmetic.
@tool
def calculate_safety_stock(demand_std_dev: float, lead_time_days: float, service_level_pct: float) -> float:
    """
    Calculate safety stock (extra buffer units).
    safety_stock = Z * demand_std_dev * sqrt(lead_time_days)
    Z-scores: 90%->1.28, 95%->1.65, 97%->1.88, 98%->2.05, 99%->2.33
    """
    z = Z_TABLE.get(round(service_level_pct), 1.65)
    return round(z * demand_std_dev * math.sqrt(lead_time_days), 2)
    # -> 18.79  (for SKU-001: Z=2.05, std=2.0, lead_time=21)


@tool
def calculate_reorder_point(avg_daily_demand: float, lead_time_days: float, safety_stock: float) -> float:
    """
    Calculate the reorder point (ROP): reorder when stock falls to this level.
    ROP = (avg_daily_demand * lead_time_days) + safety_stock
    """
    return round(avg_daily_demand * lead_time_days + safety_stock, 2)
    # -> 186.79  (for SKU-001: 8 * 21 + 18.79)


@tool
def lookup_sku_stock(sku_id: str) -> dict:
    """
    Look up current stock and demand parameters for a SKU from the inventory database.
    Returns: sku_id, sku_name, current_stock, avg_daily_demand, demand_std_dev, lead_time_days, service_level
    """
    db = {  # a small pretend database
        "SKU-001": {"sku_name": "Wireless Headphones", "current_stock": 150, "avg_daily_demand": 8,  "demand_std_dev": 2.0, "lead_time_days": 21, "service_level": 98},
        "SKU-002": {"sku_name": "Paracetamol 500mg",   "current_stock": 800, "avg_daily_demand": 40, "demand_std_dev": 5.0, "lead_time_days": 7,  "service_level": 99},
        "SKU-005": {"sku_name": "Laptop 15-inch",      "current_stock": 50,  "avg_daily_demand": 3,  "demand_std_dev": 1.0, "lead_time_days": 30, "service_level": 99},
    }
    record = db.get(sku_id.upper())
    if not record:
        return {"error": f"{sku_id} not found"}
    return {"sku_id": sku_id.upper(), **record}
    # -> {'sku_id': 'SKU-001', 'sku_name': 'Wireless Headphones', 'current_stock': 150,
    #     'avg_daily_demand': 8, 'demand_std_dev': 2.0, 'lead_time_days': 21,
    #     'service_level': 98}


# ── LLM with tools bound ──────────────────────────────────────────────────────
tools = [calculate_safety_stock, calculate_reorder_point, lookup_sku_stock]
llm = ChatOpenAI(model="gpt-6-luna", reasoning_effort="none").bind_tools(tools)
TOOL_MAP = {t.name: t for t in tools}

# Hard upper bound on reasoning/tool iterations to guard against infinite loops.
MAX_STEPS = 8  # safety net: never loop forever
# ... (see full file: 06_tool_calling_agent.py)
```

**Sample Output:**

```text
$ python 2_SHARE_AFTER_Solution_Code/06_tool_calling_agent.py

Question: Should we reorder SKU-001?
  [step 1] lookup_sku_stock({'sku_id': 'SKU-001'}) -> {'sku_id': 'SKU-001', 'sku_name': 'Wireless Headphones', 'current_stock': 150, 'avg_daily_demand': 8, 'demand_std_dev': 2.0, 'lead_time_days': 21, 'service_level': 98}
  [step 2] calculate_safety_stock({'demand_std_dev': 2.0, 'lead_time_days': 21, 'service_level_pct': 98}) -> 18.79
  [step 3] calculate_reorder_point({'avg_daily_demand': 8, 'lead_time_days': 21, 'safety_stock': 18.79}) -> 186.79
Answer: Yes, reorder SKU-001 (Wireless Headphones). Current stock (150) is below the reorder point (186.79; safety stock = 18.79), leaving a shortfall of 36.79 units.

Question: Should we reorder SKU-002?
  [step 1] lookup_sku_stock({'sku_id': 'SKU-002'}) -> {'sku_id': 'SKU-002', 'sku_name': 'Paracetamol 500mg', 'current_stock': 800, 'avg_daily_demand': 40, 'demand_std_dev': 5.0, 'lead_time_days': 7, 'service_level': 99}
  [step 2] calculate_safety_stock({'demand_std_dev': 5.0, 'lead_time_days': 7, 'service_level_pct': 99}) -> 30.82
  [step 3] calculate_reorder_point({'avg_daily_demand': 40, 'lead_time_days': 7, 'safety_stock': 30.82}) -> 310.82
Answer: No reorder needed for SKU-002 (Paracetamol 500mg). Current stock (800) exceeds the reorder point (310.82) by 489.18 units.
```

---

<a id="8-multi-chain-pipelines-vs-dynamic-agents"></a>

## 8. Multi-Chain Pipelines vs. Dynamic Agents

**Reference files:** `1_GIVE_FIRST_Starter_Code/07_multi_chain_pipeline.py`, `2_SHARE_AFTER_Solution_Code/07_multi_chain_pipeline.py` *(requires `OPENAI_API_KEY`)*

### Concept

Not every AI workflow should be an autonomous agent. Step 07 builds a **deterministic multi-chain pipeline** where *your Python code* controls the exact sequence of steps: query a 3-table SQLite database (`inventory`, `lead_time`, `demand`), call `safety_stock_tool` directly in Python, pass the verified numbers to Chain 1 (`compute_chain`) for explanation, and feed Chain 1's text output as `{computation}` into Chain 2 (`reorder_chain`) for a final reorder recommendation.

### How It Works

<!-- diagram:m15-d2 -->
**Figure 2: Deterministic Multi-Chain Pipeline vs. Dynamic Agent — ORCHESTRATION PATTERNS**

*Use a code-driven multi-chain pipeline for repeatable batch workflows (like nightly reorder audits) where fixed cost and testability matter, and a dynamic tool-calling agent for interactive chat where user questions vary unpredictably.*

```mermaid
flowchart TD
    subgraph TOP["PATTERN A · FIXED MULTI-CHAIN PIPELINE (07_MULTI_CHAIN_PIPELINE.PY)"]
        direction LR
        T0["1. SQL 3-Way JOIN"]
        T1["2. Direct Math Tool"]
        T2["3. compute_chain"]
        T3["4. reorder_chain"]
        T0 --> T1
        T1 --> T2
        T2 --> T3
    end
    subgraph BOT["PATTERN B · DYNAMIC TOOL-CALLING AGENT (06 & 08 · RUNTIME LOOP)"]
        direction LR
        B0["1. Open User Ask"]
        B1["2. Bound LLM Loop"]
        B2["3. Tool Dispatch"]
        B3["4. Adaptive Reply"]
        B0 --> B1
        B1 --> B2
        B2 --> B3
    end
    T1 -.->|"Shared SQLite truth + exact Python Z-score math"| B2
```
<!-- /diagram:m15-d2 -->

### Key Mental Models

1. **Chaining LLM outputs**: Splitting one large task into focused chains (`compute_chain` -> `reorder_chain`) keeps each prompt short, single-purpose, and easier to evaluate or swap independently.
2. **Pipeline (Step 07) vs. Agent (Steps 06 & 08)**:
   1. **Who decides the steps?** Pipeline: you, in code. Agent: the LLM, at runtime.
   2. **Predictability**: Pipeline executes the exact same steps every time (easy to test). Agent may choose different tool paths per run.
   3. **Flexibility for open questions**: Pipeline only handles the exact flow you coded. Agent handles unanticipated questions (*"list SKUs"*, *"compare two SKUs"*, *"which SKUs are most at risk?"*).
   4. **Cost & latency**: Pipeline has a fixed number of LLM calls. Agent cost varies with question complexity.
   5. **When to use each**: Use a **pipeline** for repeatable batch workflows (e.g., nightly reorder reports); use an **agent** for open-ended interactive chat assistants. Many production systems use a pipeline for the core flow and an agent at the edges.

---

### Code Reference

**07 Multi Chain Pipeline** (`1_GIVE_FIRST_Starter_Code/07_multi_chain_pipeline.py`)

```python
import math
import sqlite3

from dotenv import load_dotenv
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.tools import tool
from langchain_openai import ChatOpenAI

load_dotenv()

# ── 1) Database: 3 normalized tables (inventory, lead_time, demand) ──────────
# Separating stock, supplier lead times, and demand statistics models a realistic
# multi-table ERP database queried via SQL JOINs.
conn = sqlite3.connect(":memory:")
conn.row_factory = sqlite3.Row
cur = conn.cursor()
cur.executescript("""
CREATE TABLE inventory (sku_id TEXT PRIMARY KEY, sku_name TEXT, category TEXT, current_stock REAL, service_level REAL);
CREATE TABLE lead_time (sku_id TEXT PRIMARY KEY, lead_time_days REAL, supplier_name TEXT);
CREATE TABLE demand    (sku_id TEXT PRIMARY KEY, avg_daily_demand REAL, demand_std_dev REAL);
""")
cur.executemany("INSERT INTO inventory VALUES (?,?,?,?,?)", [
    ("SKU-001", "Wireless Headphones", "Electronics", 150, 98),
    ("SKU-002", "Paracetamol 500mg",   "Pharma",      800, 99),
    ("SKU-005", "Laptop 15-inch",      "Electronics",  50, 99),
])
cur.executemany("INSERT INTO lead_time VALUES (?,?,?)", [
    ("SKU-001", 21, "TechImports Ltd"),
    ("SKU-002",  7, "MedSupply Co"),
    ("SKU-005", 30, "GlobalTech"),
])
cur.executemany("INSERT INTO demand VALUES (?,?,?)", [
    ("SKU-001", 8, 2.0), ("SKU-002", 40, 5.0), ("SKU-005", 3, 1.0),
])
conn.commit()


def fetch_sku(sku_id: str) -> dict | None:
    # 3-way JOIN consolidates all parameters needed by the downstream calculation and LLM chains.
    row = cur.execute("""
        SELECT i.*, l.lead_time_days, l.supplier_name, d.avg_daily_demand, d.demand_std_dev
        FROM inventory i
        JOIN lead_time l ON l.sku_id = i.sku_id
        JOIN demand    d ON d.sku_id = i.sku_id
        WHERE UPPER(i.sku_id) = UPPER(?)
    """, (sku_id,)).fetchone()
    return dict(row) if row else None


# ── 2) Tool: exact maths ──────────────────────────────────────────────────────
# Returning a structured dict (z_score, safety_stock, desired_stock) gives subsequent
# pipeline stages deterministic numbers to compare against current_stock.
Z_TABLE = {90: 1.28, 91: 1.34, 92: 1.41, 93: 1.48, 94: 1.55, 95: 1.65, 96: 1.75, 97: 1.88, 98: 2.05, 99: 2.33}


@tool
def safety_stock_tool(avg_daily_demand: float, demand_std_dev: float, lead_time_days: float, service_level_pct: float) -> dict:
    """Compute safety stock and desired stock level with exact arithmetic."""
    z = Z_TABLE.get(round(service_level_pct), 1.65)
    ss = round(z * demand_std_dev * math.sqrt(lead_time_days), 2)
    desired = round(avg_daily_demand * lead_time_days + ss, 2)
    return {"z_score": z, "safety_stock": ss, "desired_stock": desired}
# ... (see full file: 07_multi_chain_pipeline.py)
```

**Sample Output:**

```text
$ python 1_GIVE_FIRST_Starter_Code/07_multi_chain_pipeline.py
# Expected pipeline output once the starter's multi-chain orchestration TODOs are wired:

SKU-001 (Wireless Headphones) | stock=150.0 | desired=186.79 (SS=18.79) -> REORDER (shortfall 36.79)
SKU-002 (Paracetamol 500mg)   | stock=800.0 | desired=310.82 (SS=30.82) -> OK (surplus 489.18)
SKU-005 (Laptop 15-inch)      | stock=50.0  | desired=102.76 (SS=12.76) -> REORDER (shortfall 52.76)
```

**07 Multi Chain Pipeline** (`2_SHARE_AFTER_Solution_Code/07_multi_chain_pipeline.py`)

```python
import math
import sqlite3

from dotenv import load_dotenv
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.tools import tool
from langchain_openai import ChatOpenAI

load_dotenv()

# ── 1) Database: 3 normalized tables ──────────────────────────────────────────
# Mirrors a multi-table ERP store; deterministic SQL lookups feed exact numbers into the pipeline.
conn = sqlite3.connect(":memory:")
conn.row_factory = sqlite3.Row
cur = conn.cursor()
cur.executescript("""
CREATE TABLE inventory (sku_id TEXT PRIMARY KEY, sku_name TEXT, category TEXT, current_stock REAL, service_level REAL);
CREATE TABLE lead_time (sku_id TEXT PRIMARY KEY, lead_time_days REAL, supplier_name TEXT);
CREATE TABLE demand    (sku_id TEXT PRIMARY KEY, avg_daily_demand REAL, demand_std_dev REAL);
""")
cur.executemany("INSERT INTO inventory VALUES (?,?,?,?,?)", [
    ("SKU-001", "Wireless Headphones", "Electronics", 150, 98),
    ("SKU-002", "Paracetamol 500mg",   "Pharma",      800, 99),
    ("SKU-005", "Laptop 15-inch",      "Electronics",  50, 99),
])
cur.executemany("INSERT INTO lead_time VALUES (?,?,?)", [
    ("SKU-001", 21, "TechImports Ltd"),
    ("SKU-002",  7, "MedSupply Co"),
    ("SKU-005", 30, "GlobalTech"),
])
cur.executemany("INSERT INTO demand VALUES (?,?,?)", [
    ("SKU-001", 8, 2.0), ("SKU-002", 40, 5.0), ("SKU-005", 3, 1.0),
])
conn.commit()


def fetch_sku(sku_id: str) -> dict | None:
    # Parameterized 3-way JOIN returns one unified SKU record (or None if unknown).
    row = cur.execute("""
        SELECT i.*, l.lead_time_days, l.supplier_name, d.avg_daily_demand, d.demand_std_dev
        FROM inventory i
        JOIN lead_time l ON l.sku_id = i.sku_id
        JOIN demand    d ON d.sku_id = i.sku_id
        WHERE UPPER(i.sku_id) = UPPER(?)
    """, (sku_id,)).fetchone()
    return dict(row) if row else None
    # -> {'sku_id': 'SKU-001', 'sku_name': 'Wireless Headphones', 'category': 'Electronics',
    #     'current_stock': 150.0, 'service_level': 98.0, 'lead_time_days': 21.0,
    #     'supplier_name': 'TechImports Ltd', 'avg_daily_demand': 8.0, 'demand_std_dev': 2.0}


# ── 2) Tool: exact maths ──────────────────────────────────────────────────────
# Decoupling arithmetic from the LLM chain guarantees reproducible safety-stock & ROP values
# before the final LLM chain synthesizes the executive recommendation.
Z_TABLE = {90: 1.28, 91: 1.34, 92: 1.41, 93: 1.48, 94: 1.55, 95: 1.65, 96: 1.75, 97: 1.88, 98: 2.05, 99: 2.33}


@tool
def safety_stock_tool(avg_daily_demand: float, demand_std_dev: float, lead_time_days: float, service_level_pct: float) -> dict:
    """Compute safety stock and desired stock level with exact arithmetic."""
    z = Z_TABLE.get(round(service_level_pct), 1.65)
    ss = round(z * demand_std_dev * math.sqrt(lead_time_days), 2)
    desired = round(avg_daily_demand * lead_time_days + ss, 2)
    return {"z_score": z, "safety_stock": ss, "desired_stock": desired}
    # -> {'z_score': 2.05, 'safety_stock': 18.79, 'desired_stock': 186.79}  (for SKU-001)
# ... (see full file: 07_multi_chain_pipeline.py)
```

**Sample Output:**

```text
$ python 2_SHARE_AFTER_Solution_Code/07_multi_chain_pipeline.py

============================================================
Pipeline Run: SKU-001 (Wireless Headphones)
============================================================
[Stage 1: SQL]   stock=150, lead_time=21d (TechImports Ltd), demand=8/day (std=2.0), SL=98%
[Stage 2: Math]  {'z_score': 2.05, 'safety_stock': 18.79, 'desired_stock': 186.79}
[Stage 3: LLM]   ACTION: REORDER 37+ units from TechImports Ltd immediately. Current stock (150)
                 is 36.79 units below the desired level (186.79) for a 21-day Electronics lead time.

============================================================
Pipeline Run: SKU-005 (Laptop 15-inch)
============================================================
[Stage 1: SQL]   stock=50, lead_time=30d (GlobalTech), demand=3/day (std=1.0), SL=99%
[Stage 2: Math]  {'z_score': 2.33, 'safety_stock': 12.76, 'desired_stock': 102.76}
[Stage 3: LLM]   ACTION: REORDER 53+ units from GlobalTech. Stock (50) is less than half of the
                 102.76 target, creating high stockout risk over the 30-day lead time.
```

---

<a id="9-end-to-end-inventory-planning-agent-gradio-ui"></a>

## 9. End-to-End Inventory Planning Agent & Gradio UI

**Reference files:** `1_GIVE_FIRST_Starter_Code/08_full_agent_app.py`, `2_SHARE_AFTER_Solution_Code/08_full_agent_app.py` *(requires `OPENAI_API_KEY`)*

### Concept

Step 08 unifies every previous building block into a browser-based **Inventory Planning Agent** powered by Gradio (`gr.ChatInterface`). For each user question, the app retrieves relevant policy notes from ChromaDB (RAG), injects them into the agent's system prompt, runs the multi-step tool-calling loop against a 10-SKU SQLite database and an exact metrics calculator, and returns a plain-English recommendation in a web chat window.

### How It Works

<!-- diagram:m15-d3 -->
**Figure 3: Hybrid SQLite + ChromaDB Inventory Planning Agent — CAPSTONE ARCHITECTURE**

*The Step 08 Gradio capstone unifies structured SQLite operational tables, unstructured ChromaDB policy RAG, and atomic Python safety-stock/ceil(reorder_qty) calculators inside a 15-step guarded ReAct loop.*

```mermaid
flowchart LR
    E["Gradio Chat UI"] --> H["ReAct Agent Loop"]
    H --> B0["ChromaDB Policy KB"]
    B0 --> S["Planner Verdict"]
    H --> B1["db_lookup(sku_id)"]
    B1 --> S["Planner Verdict"]
    H --> B2["list_available_skus"]
    B2 --> S["Planner Verdict"]
    H --> B3["compute_stock_metrics"]
    B3 --> S["Planner Verdict"]
    S -.->|"JSON ToolMessage (tool_call_id) → next turn"| H
```
<!-- /diagram:m15-d3 -->

### Key Mental Models

1. **Consolidated metrics tool (`compute_stock_metrics`)**: Instead of forcing the agent to make separate calls for safety stock and reorder point, one tool returns `z_score`, `safety_stock`, `desired_stock`, `reorder_quantity` (rounded up via `math.ceil`), and `reorder_needed` in a single atomic call — reducing loop turns and latency.
2. **Higher step budget (`MAX_STEPS = 15`)**: Open-ended queries like *"Which SKUs are most at risk of stockout?"* require listing all 10 SKUs and inspecting multiple items, so the step cap is raised from 8 to 15.
3. **Production-minded web app details**:
   1. `check_same_thread=False` on `sqlite3.connect(":memory:", ...)` is required because Gradio handles incoming chat requests on worker threads different from the main thread that created the DB.
   2. `chat_handler` wraps `run_agent(message)` in a `try/except` block so runtime errors display a helpful recovery message instead of crashing the UI.
   3. **Stateless per turn**: `chat_handler(message, history)` ignores `history`, meaning every question is answered independently (adding multi-turn conversation memory is a natural next extension).
4. **Human judgment still matters**: Even with exact math, edge cases like `SKU-009` (current stock `120` vs. desired stock `119.14` — less than 1 unit of margin) show why tools provide exact numbers while human managers still weigh upcoming festival seasons, supplier reliability, minimum order quantities, and in-transit shipments.

---

### Code Reference

**08 Full Agent App** (`1_GIVE_FIRST_Starter_Code/08_full_agent_app.py`)

```python
import json
import math
import sqlite3

import chromadb
import gradio as gr
from dotenv import load_dotenv
from langchain_core.messages import HumanMessage, SystemMessage, ToolMessage
from langchain_core.tools import tool
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_openai import ChatOpenAI

load_dotenv()

# =============================================================================
# 1. Database (3 tables, 10 SKUs)
#    Capstone architecture combines SQLite (structured live data), ChromaDB
#    (unstructured policy RAG), exact-math tools, and a Gradio chat UI.
# =============================================================================
# check_same_thread=False is required because Gradio handles each UI request on a
# worker thread different from the main thread that initialized the SQLite connection.
conn = sqlite3.connect(":memory:", check_same_thread=False)
conn.row_factory = sqlite3.Row
cur = conn.cursor()

cur.executescript("""
CREATE TABLE inventory (
    sku_id TEXT PRIMARY KEY, sku_name TEXT NOT NULL, category TEXT,
    current_stock REAL NOT NULL, service_level REAL NOT NULL
);
CREATE TABLE lead_time (
    sku_id TEXT PRIMARY KEY, lead_time_days REAL NOT NULL, supplier_name TEXT,
    FOREIGN KEY (sku_id) REFERENCES inventory(sku_id)
);
CREATE TABLE demand (
    sku_id TEXT PRIMARY KEY, avg_daily_demand REAL NOT NULL, demand_std_dev REAL NOT NULL,
    FOREIGN KEY (sku_id) REFERENCES inventory(sku_id)
);
""")

# Seed 10 SKUs across 4 categories (Electronics, Pharma, FMCG, Raw Materials)
# so the agent must combine SQL numbers with category-specific RAG policies.
cur.executemany("INSERT INTO inventory VALUES (?,?,?,?,?)", [
    ("SKU-001", "Wireless Headphones",     "Electronics",   150, 98),
    ("SKU-002", "Paracetamol 500mg",       "Pharma",        800, 99),
    ("SKU-003", "Instant Noodles 12-pack", "FMCG",          300, 95),
    ("SKU-004", "Steel Rod 10mm",          "Raw Materials", 300, 92),
    ("SKU-005", "Laptop 15-inch",          "Electronics",    50, 99),
    ("SKU-006", "Vitamin C Tablets",       "Pharma",        600, 97),
    ("SKU-007", "Shampoo 400ml",           "FMCG",          900, 95),
    ("SKU-008", "Copper Wire 2.5mm",       "Raw Materials", 150, 90),
    ("SKU-009", "Bluetooth Speaker",       "Electronics",   120, 96),
    ("SKU-010", "Flour 5kg",               "FMCG",         2000, 95),
])
cur.executemany("INSERT INTO lead_time VALUES (?,?,?)", [
    ("SKU-001", 21, "TechImports Ltd"), ("SKU-002", 7, "MedSupply Co"),
    ("SKU-003", 4, "FoodDist Pvt"),     ("SKU-004", 14, "SteelWorks Inc"),
    ("SKU-005", 30, "GlobalTech"),      ("SKU-006", 10, "PharmaPlus"),
    ("SKU-007", 5, "FMCG Direct"),      ("SKU-008", 21, "CopperMine Co"),
    ("SKU-009", 18, "AudioWorld"),      ("SKU-010", 3, "LocalMills"),
])
cur.executemany("INSERT INTO demand VALUES (?,?,?)", [
    ("SKU-001", 8, 2.0),  ("SKU-002", 40, 5.0), ("SKU-003", 80, 10.0),
# ... (see full file: 08_full_agent_app.py)
```

**Sample Output:**

```text
$ python 1_GIVE_FIRST_Starter_Code/08_full_agent_app.py
* Running on local URL:  http://127.0.0.1:7860

# Once the starter's RAG tool, SQL tool, math tool, and agent loop TODOs are completed,
# the Gradio UI accepts natural-language queries like "Audit SKU-005 and recommend a reorder"
# and displays both the tool-call trace and the grounded final recommendation.
```

**08 Full Agent App** (`2_SHARE_AFTER_Solution_Code/08_full_agent_app.py`)

```python
import json
import math
import sqlite3

import chromadb
import gradio as gr
from dotenv import load_dotenv
from langchain_core.messages import HumanMessage, SystemMessage, ToolMessage
from langchain_core.tools import tool
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_openai import ChatOpenAI

load_dotenv()

# =============================================================================
# 1. Database (3 tables, 10 SKUs)
#    Full capstone: unifies SQLite inventory data, ChromaDB policy RAG, exact
#    safety-stock/ROP tools, and a multi-step LangChain agent behind Gradio.
# =============================================================================
# check_same_thread=False allows Gradio's worker threads to query the shared in-memory DB.
conn = sqlite3.connect(":memory:", check_same_thread=False)
conn.row_factory = sqlite3.Row
cur = conn.cursor()

cur.executescript("""
CREATE TABLE inventory (
    sku_id TEXT PRIMARY KEY, sku_name TEXT NOT NULL, category TEXT,
    current_stock REAL NOT NULL, service_level REAL NOT NULL
);
CREATE TABLE lead_time (
    sku_id TEXT PRIMARY KEY, lead_time_days REAL NOT NULL, supplier_name TEXT,
    FOREIGN KEY (sku_id) REFERENCES inventory(sku_id)
);
CREATE TABLE demand (
    sku_id TEXT PRIMARY KEY, avg_daily_demand REAL NOT NULL, demand_std_dev REAL NOT NULL,
    FOREIGN KEY (sku_id) REFERENCES inventory(sku_id)
);
""")

# Seed 10 realistic SKUs spanning Electronics, Pharma, FMCG, and Raw Materials
# so queries exercise SQL joins, Z-score math, and category-aware RAG policies together.
cur.executemany("INSERT INTO inventory VALUES (?,?,?,?,?)", [
    ("SKU-001", "Wireless Headphones",     "Electronics",   150, 98),
    ("SKU-002", "Paracetamol 500mg",       "Pharma",        800, 99),
    ("SKU-003", "Instant Noodles 12-pack", "FMCG",          300, 95),
    ("SKU-004", "Steel Rod 10mm",          "Raw Materials", 300, 92),
    ("SKU-005", "Laptop 15-inch",          "Electronics",    50, 99),
    ("SKU-006", "Vitamin C Tablets",       "Pharma",        600, 97),
    ("SKU-007", "Shampoo 400ml",           "FMCG",          900, 95),
    ("SKU-008", "Copper Wire 2.5mm",       "Raw Materials", 150, 90),
    ("SKU-009", "Bluetooth Speaker",       "Electronics",   120, 96),
    ("SKU-010", "Flour 5kg",               "FMCG",         2000, 95),
])
cur.executemany("INSERT INTO lead_time VALUES (?,?,?)", [
    ("SKU-001", 21, "TechImports Ltd"), ("SKU-002", 7, "MedSupply Co"),
    ("SKU-003", 4, "FoodDist Pvt"),     ("SKU-004", 14, "SteelWorks Inc"),
    ("SKU-005", 30, "GlobalTech"),      ("SKU-006", 10, "PharmaPlus"),
    ("SKU-007", 5, "FMCG Direct"),      ("SKU-008", 21, "CopperMine Co"),
    ("SKU-009", 18, "AudioWorld"),      ("SKU-010", 3, "LocalMills"),
])
cur.executemany("INSERT INTO demand VALUES (?,?,?)", [
    ("SKU-001", 8, 2.0),  ("SKU-002", 40, 5.0), ("SKU-003", 80, 10.0),
# ... (see full file: 08_full_agent_app.py)
```

**Sample Output:**

```text
$ python 2_SHARE_AFTER_Solution_Code/08_full_agent_app.py
* Running on local URL:  http://127.0.0.1:7860

--- Gradio Chat Interaction ---
User: Check SKU-005 and advise on reordering.

[Tool Trace]
1. fetch_sku_data({'sku_id': 'SKU-005'}) -> Laptop 15-inch | Electronics | stock=50 | lead_time=30d (GlobalTech) | demand=3/day (std=1.0) | SL=99%
2. calculate_stock_levels({'avg_daily_demand': 3, 'demand_std_dev': 1.0, 'lead_time_days': 30, 'service_level_pct': 99}) -> safety_stock=12.76, desired_stock=102.76
3. search_inventory_kb({'query': 'Electronics lead time obsolescence policy'}) -> "Electronics: lead times 14-30 days, service level 95-99%, high obsolescence risk."

Assistant: SKU-005 (Laptop 15-inch) is critically below target: current stock is 50 units vs. a desired level of 102.76 units (12.76 safety stock + 90 lead-time demand). Place a reorder of ~53 units with GlobalTech now, avoiding excess over-ordering due to Electronics obsolescence risk.
```

---

<a id="10-how-all-building-blocks-connect"></a>

## 10. How All Building Blocks Connect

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

---

<a id="11-quick-self-check-questions"></a>

## 11. Quick Self-Check Questions


1. **Why should you not rely on an LLM to calculate safety stock and desired stock directly, even when you provide the exact formulas and Z-table in the system prompt?**
   - **A.** Because `ChatPromptTemplate` strips mathematical symbols like `*` and `sqrt` when formatting system messages.
   - **B.** Because LLMs predict likely tokens rather than executing exact arithmetic; they can drift on decimals or square roots (`sqrt(lead_time)`), and small errors across hundreds of SKUs cause costly stockouts or overstocking.
   - **C.** Because `StrOutputParser()` rounds all floating-point numbers in the LLM response down to the nearest integer.
   - **D.** Because OpenAI blocks numeric outputs whenever `reasoning_effort="none"` is enabled.
   - **Answer:** **B** — Step 04 demonstrates that LLMs approximate math via token prediction rather than running a calculator. Offloading exact formulas to deterministic Python tools keeps business math 100% reproducible while letting the LLM handle reasoning and communication.
2. **Why do Steps 02 and 03 set `normalize_embeddings=True` when encoding passages and queries with `sentence-transformers/all-MiniLM-L6-v2`?**
   - **A.** It compresses the embedding vector from 1,536 dimensions down to 384 dimensions so it fits on CPU.
   - **B.** It removes stop words and punctuation from inventory notes before tokenization.
   - **C.** It enforces alphabetical sorting in `np.argsort(scores)` so passage IDs match SQLite primary keys.
   - **D.** It scales every embedding vector to unit length (L2 norm = 1), making cosine similarity mathematically identical to a fast dot product (`passage_vectors @ qv`).
   - **Answer:** **D** — Cosine similarity divides the dot product by the product of vector norms. When every vector is unit-normalized (`||v|| = 1`), the denominator is `1`, so a single vectorized matrix-vector dot product (`passage_vectors @ qv`) computes exact cosine similarity.
3. **What is the main advantage of tagging each document in ChromaDB with metadata such as `{"topic": "formula"}` or `{"topic": "category"}`?**
   - **A.** It enables pre-filtering with `where={...}` before ranking by vector similarity, so you can restrict retrieval strictly to formulas or category guidelines without irrelevant notes crowding results.
   - **B.** It allows ChromaDB to execute SQL `JOIN` queries directly against SQLite's `inventory` and `demand` tables.
   - **C.** It eliminates the need to embed queries with `embed.embed_query(query)` at retrieval time.
   - **D.** It automatically increases the Z-score from `1.65` to `2.33` whenever a Pharma SKU is queried.
   - **Answer:** **A** — Metadata tags combine exact symbolic constraints with semantic search. Passing `where={"topic": "formula"}` scopes retrieval to the formula slice of the knowledge base so category policies do not displace formula definitions.
4. **In Step 05 (`05_rag_chain.py`), why does the chain retrieve only the top 3 relevant notes from ChromaDB instead of stuffing the entire knowledge base into the system prompt?**
   - **A.** Because `ChatPromptTemplate` throws a `ValueError` if `{rag_context}` contains more than three bullet points.
   - **B.** Because ChromaDB's `collection.query()` hard-caps `n_results` at `3` for in-memory collections.
   - **C.** Sending fewer, targeted notes lowers token cost and latency, improves signal-to-noise ratio so irrelevant rules do not distract the LLM, and establishes the selective retrieval pattern required for large enterprise knowledge bases.
   - **D.** Because injecting more than three notes disables `StrOutputParser()` in LCEL pipelines.
   - **Answer:** **C** — Even when a toy knowledge base is small enough to fit in a prompt, selective top-`k` retrieval reduces cost and latency, avoids diluting LLM attention with irrelevant notes, and scales cleanly to thousands of real enterprise documents.
5. **Why is the `MAX_STEPS` constant essential in the manual agent loops of Steps 06 and 08?**
   - **A.** It limits the maximum number of rows returned by SQLite `JOIN` queries to prevent memory overflow.
   - **B.** It acts as a circuit breaker capping tool-calling iterations so a confused model or repeatedly failing tool cannot trap the loop infinitely and burn runaway API costs.
   - **C.** It sets the maximum number of SKUs allowed in the `inventory` table at startup.
   - **D.** It specifies how many ChromaDB passages are injected into the `SystemMessage` on each turn.
   - **Answer:** **B** — If a tool errors repeatedly or the LLM keeps requesting tools without converging on an answer, an unbounded `while` loop would spin indefinitely. Bounding iterations with `MAX_STEPS` (`8` in Step 06, `15` in Step 08) protects latency and spend.
6. **When should you choose a deterministic multi-chain pipeline (Step 07) over a dynamic tool-calling agent (Steps 06 and 08)?**
   - **A.** When users ask unpredictable, open-ended chat questions like "Compare two SKUs and tell me which is riskier."
   - **B.** When you want the LLM to decide at runtime whether to skip SQL lookups or invent new calculation steps.
   - **C.** When you want to avoid writing any Python code for database queries or arithmetic.
   - **D.** When the workflow is fixed and repeatable—such as a nightly reorder report—and you need predictable step ordering, fixed LLM call cost, and straightforward testability.
   - **Answer:** **D** — In a multi-chain pipeline, your Python code dictates the exact sequence (SQL -> exact math tool -> Chain 1 -> Chain 2), yielding predictable cost and easy testing. Reserve dynamic agents for interactive chat where user intents vary unpredictably.
7. **In Step 08 (`08_full_agent_app.py`), why does the app pass `check_same_thread=False` to `sqlite3.connect(":memory:", ...)` and use `math.ceil` for reorder quantity?**
   - **A.** Gradio serves chat requests on worker threads different from the main thread that created the DB (requiring `check_same_thread=False`), and `math.ceil` rounds fractional reorder quantities up to whole units so you never under-order below your target service level.
   - **B.** `check_same_thread=False` persists the in-memory database to disk on shutdown, and `math.ceil` prevents negative safety stock values when `demand_std_dev` is zero.
   - **C.** `check_same_thread=False` allows ChromaDB and SQLite to share the same file lock, and `math.ceil` converts floating-point Z-scores into integers.
   - **D.** `check_same_thread=False` enables multi-turn conversation memory in Gradio `history`, and `math.ceil` caps orders at the supplier's minimum order quantity.
   - **Answer:** **A** — SQLite connections default to single-thread affinity, which fails under Gradio's worker threads unless `check_same_thread=False` is set. Rounding reorder quantity *up* with `math.ceil` guarantees whole-unit orders that still satisfy the target service level.
8. **Using the module's exact safety stock formula (`Z * demand_std_dev * sqrt(lead_time_days)`), roughly how much does safety stock increase when you raise a SKU's service level from 95% (`Z = 1.65`) to 99% (`Z = 2.33`)?**
   - **A.** About 4%, matching the 4-percentage-point difference between 95% and 99%.
   - **B.** About 15%, because the square root of lead time dampens changes in `Z`.
   - **C.** About 40%, because `Z` jumps from `1.65` to `2.33` and safety stock scales linearly with `Z`.
   - **D.** About 100%, because Pharma SKUs automatically double the calculated safety stock.
   - **Answer:** **C** — Safety stock is directly proportional to `Z`. Moving from 95% (`Z = 1.65`) to 99% (`Z = 2.33`) multiplies safety stock by `2.33 / 1.65 ≈ 1.41`—an increase of roughly 40% to cover the extreme tail of demand spikes.
9. **In `01_sqlite_basics.py`, why does the script set `conn.row_factory = sqlite3.Row` and filter lookups with `WHERE UPPER(p.sku_id) = UPPER(?)`?**
   - **A.** To automatically encrypt SKU identifiers in RAM and convert SQLite tables into ChromaDB collections.
   - **B.** `sqlite3.Row` enables accessing columns by name (`row["sku_name"]`) and converting rows via `dict(row)`, while `UPPER(?)` provides case-insensitive matching with safe parameterized placeholders that prevent SQL injection.
   - **C.** `sqlite3.Row` forces SQLite to return `None` whenever a table has a `FOREIGN KEY`, and `UPPER(?)` speeds up full-table scans by disabling indexes.
   - **D.** `sqlite3.Row` merges `products` and `suppliers` automatically without needing a SQL `JOIN` clause.
   - **Answer:** **B** — Named column access (`row["sku_name"]`) and `dict(row)` make SQL results clean and JSON-serializable for LLM tools. Using `?` placeholders prevents SQL injection, and `UPPER()` ensures inputs like `"sku-002"` match `"SKU-002"`.
10. **Why does the Inventory Planning Agent keep stock counts, lead times, and demand statistics in SQLite while storing category policies and formulas in ChromaDB?**
   - **A.** Because SQLite cannot store text strings longer than 255 characters, whereas ChromaDB cannot store integers.
   - **B.** Because LangChain requires at least two different database engines before `bind_tools` will activate.
   - **C.** Because ChromaDB runs faster than SQLite for exact primary-key lookups on SKU IDs.
   - **D.** Because SQLite provides 100% deterministic, exact lookups on structured operational numbers, whereas ChromaDB provides semantic similarity retrieval over unstructured domain rules.
   - **Answer:** **D** — Mixing the two roles—such as embedding live stock counts into a vector store—produces stale, imprecise answers. Structured operational state belongs in SQL; unstructured guidelines and policies belong in a vector store for RAG.
11. **In `03_chromadb_retrieval.py`, what does `metadata={"hnsw:space": "cosine"}` configure, and why does `retrieve()` only include `where` in `collection.query(**kwargs)` when a filter is provided?**
   - **A.** `hnsw:space: cosine` configures ChromaDB's HNSW index to rank by cosine distance instead of default L2, and omitting `where` when `None`/empty avoids unexpected ChromaDB filter errors.
   - **B.** `hnsw:space: cosine` switches the embedding model from MiniLM to OpenAI, and omitting `where` disables vector search so all documents return in insertion order.
   - **C.** `hnsw:space: cosine` enables persistent disk storage, and passing `where=None` deletes matching metadata tags from the collection.
   - **D.** `hnsw:space: cosine` forces exact brute-force NumPy dot products instead of HNSW indexing, and `where` is only valid on SQLite cursors.
   - **Answer:** **A** — ChromaDB defaults to L2 distance unless `hnsw:space` is set to `cosine`. Because Chroma can error on an empty or `None` `where` argument, `retrieve()` conditionally adds `kwargs["where"] = where` only when a filter dict is supplied.
12. **In `04_llm_chain.py`, what is the role of `StrOutputParser()` in `chain = prompt | llm | StrOutputParser()`, and what happens if a `{variable}` placeholder is missing from the dict passed to `chain.invoke(params)`?**
   - **A.** `StrOutputParser()` parses `DESIRED_STOCK: <number>` into a Python `float`, and missing placeholders default to `0`.
   - **B.** `StrOutputParser()` formats the `{variable}` slots inside `ChatPromptTemplate`, and missing placeholders are silently omitted from the prompt.
   - **C.** `StrOutputParser()` extracts the plain text string from the LLM's returned `AIMessage`, and omitting any required `{variable}` key raises a `KeyError`.
   - **D.** `StrOutputParser()` validates the LLM's math against `Z_TABLE`, and missing placeholders trigger an automatic SQLite lookup.
   - **Answer:** **C** — In LCEL, `prompt | llm | StrOutputParser()` pipes the formatted messages into `ChatOpenAI` and converts the resulting `AIMessage` into a plain Python `str`. Every `{name}` placeholder in the template must exist in the input dict or LangChain raises a `KeyError`.
13. **In Step 08 (`08_full_agent_app.py`), why are safety stock, desired stock, and reorder quantity consolidated into one `compute_stock_metrics` tool instead of separate tools?**
   - **A.** Because Gradio `ChatInterface` only allows an agent to bind a single `@tool` function at a time.
   - **B.** Because returning `z_score`, `safety_stock`, `desired_stock`, `reorder_quantity`, and `reorder_needed` in one atomic call reduces agent loop turns and API latency.
   - **C.** Because `calculate_reorder_point` cannot accept a `float` argument in OpenAI's JSON Schema.
   - **D.** Because consolidating tools removes the need to query SQLite before computing metrics.
   - **Answer:** **B** — In Step 06, the agent had to chain separate turns for `calculate_safety_stock` and `calculate_reorder_point`. Consolidating those tightly coupled calculations into `compute_stock_metrics` saves round-trips and makes multi-SKU audits faster within `MAX_STEPS = 15`.
14. **In Step 08, `SKU-009` (Bluetooth Speaker) has current stock `120` against a desired stock of `119.14`—less than 1 unit of margin. What practical lesson does this edge case highlight?**
   - **A.** That `math.ceil` should be replaced with `math.floor` so borderline SKUs always trigger an automatic reorder.
   - **B.** That `MAX_STEPS` should be reduced to `3` so the agent stops before noticing small margins.
   - **C.** That ChromaDB should replace SQLite for tracking borderline inventory counts.
   - **D.** That while tools provide exact deterministic math, human planners still bring essential judgment around upcoming demand spikes, supplier reliability, minimum order quantities, and in-transit shipments.
   - **Answer:** **D** — Exact math says `120 > 119.14` (`reorder_needed = False`), yet a margin under 1 unit is razor-thin in real operations. AI agents augment decision-making with accurate numbers and policy context, while human managers weigh real-world operational nuances.
