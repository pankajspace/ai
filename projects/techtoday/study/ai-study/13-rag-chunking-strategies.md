<!--
Source: 13-rag-chunking-strategies.html
Title: 13. RAG Chunking Strategies & HyDE | AI Study | TechToday
Description: Fixed-size, recursive, semantic, and document-aware chunking plus Hypothetical Document Embeddings (HyDE).
-->

# 13. RAG Chunking Strategies & HyDE

A fast, conceptual revision guide for `13-rag-chunking-strategies`. Focused on how chunk size, fixed-length splitting, semantic chunking, structure-based Markdown splitting, and HyDE (Hypothetical Document Embeddings) shape retrieval quality in RAG pipelines — without boilerplate code clutter.

## Table of Contents

1. [Why Chunking Matters & Finding the Right Chunk Size](#1-why-chunking-matters-finding-the-right-chunk-size)
2. [Fixed-Length Chunking & Its Structural Blind Spot](#2-fixed-length-chunking-its-structural-blind-spot)
3. [Semantic Chunking (Splitting on Meaning Shifts)](#3-semantic-chunking-splitting-on-meaning-shifts)
4. [Structure-Based Chunking (Markdown Headers & Metadata)](#4-structure-based-chunking-markdown-headers-metadata)
5. [HyDE — Hypothetical Document Embeddings](#5-hyde-hypothetical-document-embeddings)
6. [Strategy Selection & Practical Pitfalls](#6-strategy-selection-practical-pitfalls)
7. [How All Building Blocks Connect](#7-how-all-building-blocks-connect)
8. [Quick Self-Check Questions](#8-quick-self-check-questions)
---

<a id="1-why-chunking-matters-finding-the-right-chunk-size"></a>

## 1. Why Chunking Matters & Finding the Right Chunk Size

**Reference files:** `1_GIVE_FIRST_Starter_Code/chunking_strategies.ipynb`, `2_SHARE_AFTER_Solution_Code/chunking_strategies.ipynb`, `2_SHARE_AFTER_Solution_Explainer.html` *(Part 2.1 — requires `OPENAI_API_KEY`)*

### Concept

A RAG system does not feed an entire book or manual into the LLM; it retrieves only the top-`k` pieces that match a user's question. Those pieces — **chunks** — are the atomic "units of knowledge" your retriever can find. How you slice a document directly determines whether the right fact is retrieved cleanly, shattered across fragments, or drowned inside noisy surrounding text.

### How It Works

<!-- diagram:m13-d1 -->
**Figure 1: Chunk Granularity & Overlap Benchmark — GRANULARITY TRADE-OFF**

*Splitting the same source document across isolated Chroma collections exposes the core RAG trade-off: tiny chunks shatter ideas mid-sentence, huge chunks dilute embeddings across topics, and medium chunks with 10%–20% overlap preserve complete boundary sentences.*

```mermaid
flowchart LR
    E["Source Document"] --> H["Recursive Splitter"]
    H --> B0["50 Chars · 15 Chunks"]
    B0 --> S["Side-by-Side Eval"]
    H --> B1["150 Chars · 5 Chunks"]
    B1 --> S["Side-by-Side Eval"]
    H --> B2["400 Chars · 2 Chunks"]
    B2 --> S["Side-by-Side Eval"]
```
<!-- /diagram:m13-d1 -->

1. **`RecursiveCharacterTextSplitter` as the default baseline**: Rather than cutting blindly, it tries natural boundaries in priority order — paragraph breaks first, then line breaks, then spaces, and only splits inside a word as a last resort.
2. **Controlled comparison on the heart article**: Splitting the same short text into `chunk_size` values of `50`, `150`, and `400` characters (with `10%` `chunk_overlap`) produces `16`, `6`, and `2` chunks respectively, each stored in its own `Chroma` collection (`heart_chunks_{size}`) so experiments do not cross-contaminate.

### Key Mental Models

1. **The sticky-note analogy**: Think of chunks as exam study notes.
   1. **Too small (`50` chars)** — Notes torn mid-sentence. A single idea is fragmented across multiple chunks, so no individual chunk scores cleanly against the query.
   2. **Just right (`150` chars for this short article)** — One sticky note per complete idea. Retrieval returns whole, self-contained sentences that directly answer the question.
   3. **Too large (`400` chars)** — Half the article on one card. Multiple topics blur the chunk's embedding vector, bury the actual answer, and waste LLM context tokens.
2. **Why overlap (`10%`–`20%`) exists**: If a key sentence falls right across a chunk boundary, zero overlap leaves only two incomplete halves. Repeating a small tail of each chunk at the start of the next ensures boundary sentences remain intact in at least one chunk.
3. **Production starting point**: There is no universal best chunk size; for real-world documents, start around `500`–`1,000` characters with `10%`–`20%` overlap, then evaluate with real user questions.

### Trade-Offs & Pitfalls

1. **Idempotent indexing with explicit `ids`**: Passing deterministic `ids` (e.g., `f"{size}-{i}"`) to `Chroma.from_documents(...)` updates existing records on re-runs instead of inserting duplicates that make the same chunk appear multiple times in top-`k` results.
2. **Guarding `k` against small collections**: Requesting `k=3` from a collection with only `2` chunks triggers a warning; capping with `k=min(k, len(chunks))` keeps retrieval clean.

---

### Code Reference

**Chunking Strategies** (`1_GIVE_FIRST_Starter_Code/chunking_strategies.ipynb`)

```python
# Run this once if the libraries are not installed yet (remove the # first):
# %pip install -q -r ../../00_Setup/requirements.txt

# --- next cell ---

import os
import getpass
from dotenv import load_dotenv

# Load API credentials from .env first; fall back to a hidden interactive prompt in notebooks.
load_dotenv()  # reads OPENAI_API_KEY from a .env file if you have one
if not os.getenv("OPENAI_API_KEY"):
    os.environ["OPENAI_API_KEY"] = getpass.getpass("Enter your OpenAI API key: ")
print("API key loaded:", bool(os.getenv("OPENAI_API_KEY")))

# --- next cell ---

from langchain_core.documents import Document
from langchain_text_splitters import RecursiveCharacterTextSplitter

document_text = """
The human heart is a muscular organ that pumps blood through the circulatory system.
This blood delivers oxygen and nutrients to the body and removes metabolic waste. The heart
has four chambers: the right atrium, the right ventricle, the left atrium, and the left ventricle.
The average adult heart beats about 60 to 100 times per minute. The circulatory system consists of the heart,
blood vessels, and blood. It is a vital part of the human body, responsible for transporting essential substances.
A healthy lifestyle, including regular exercise and a balanced diet, is crucial for cardiovascular health.
"""

# Wrap raw text in a LangChain Document so provenance metadata (source, page, etc.)
# is automatically inherited by every child chunk created by the splitter.
documents = [Document(page_content=document_text, metadata={"source": "heart_article"})]

# Compare three chunk granularities to observe the precision vs. context trade-off:
# tiny chunks (50) risk fragmenting sentences; large chunks (400) dilute embedding focus.
chunk_sizes = [50, 150, 400]   # small, medium, large (in characters)
chunked_documents = {}         # size -> list of chunks

for size in chunk_sizes:
    # ----- TODO 1: Split the document with RecursiveCharacterTextSplitter (10% overlap) and store the chunks -----
    # RecursiveCharacterTextSplitter tries natural boundaries in order (\n\n -> \n -> space -> char)
    # and 10% overlap preserves context for facts that straddle a split boundary.
    # Hint: RecursiveCharacterTextSplitter(chunk_size=size, chunk_overlap=int(size * 0.1))
    # Hint: splitter.split_documents(documents) returns a list of smaller Documents
    chunks = []  # replace with your code
    chunked_documents[size] = chunks
    print(f"chunk_size={size:<4} -> {len(chunks)} chunks")

print("\nThe medium (150) chunks look like this:")
for i, chunk in enumerate(chunked_documents.get(150, []), start=1):
    print(f"  [{i}] {chunk.page_content!r}")

# --- next cell ---

from langchain_chroma import Chroma
from langchain_openai import OpenAIEmbeddings

# OpenAI text-embedding-3-small outputs 1,536-dim vectors; isolating each chunk size in its own
# Chroma collection lets us benchmark retrieval quality across granularities cleanly.
embeddings = OpenAIEmbeddings(model="text-embedding-3-small")

vector_dbs = {}  # size -> Chroma vector store

for size, chunks in chunked_documents.items():
    # ----- TODO 2: Store the chunks of this size in their own Chroma collection -----
# ... (see full file: chunking_strategies.ipynb)
```

**Sample Output:**

```text
API key loaded: True

# Before completing TODO 1 (chunks = []):
chunk_size=50   -> 0 chunks
chunk_size=150  -> 0 chunks
chunk_size=400  -> 0 chunks

The medium (150) chunks look like this:
(none yet — fill in TODO 1 to populate chunks)
```

**Chunking Strategies** (`2_SHARE_AFTER_Solution_Code/chunking_strategies.ipynb`)

```python
# Run this once if the libraries are not installed yet (remove the # first):
# %pip install -q -r ../../00_Setup/requirements.txt

# --- next cell ---

import os
import getpass
from dotenv import load_dotenv

# Load API credentials from .env first; fall back to an interactive hidden prompt in notebooks.
load_dotenv()  # reads OPENAI_API_KEY from a .env file if you have one
if not os.getenv("OPENAI_API_KEY"):
    os.environ["OPENAI_API_KEY"] = getpass.getpass("Enter your OpenAI API key: ")
print("API key loaded:", bool(os.getenv("OPENAI_API_KEY")))

# --- next cell ---

from langchain_core.documents import Document
from langchain_text_splitters import RecursiveCharacterTextSplitter

document_text = """
The human heart is a muscular organ that pumps blood through the circulatory system.
This blood delivers oxygen and nutrients to the body and removes metabolic waste. The heart
has four chambers: the right atrium, the right ventricle, the left atrium, and the left ventricle.
The average adult heart beats about 60 to 100 times per minute. The circulatory system consists of the heart,
blood vessels, and blood. It is a vital part of the human body, responsible for transporting essential substances.
A healthy lifestyle, including regular exercise and a balanced diet, is crucial for cardiovascular health.
"""

# Wrap the text in a LangChain Document so metadata ("source": "heart_article") is copied onto every chunk.
documents = [Document(page_content=document_text, metadata={"source": "heart_article"})]

# Test small (50), medium (150), and large (400) character budgets to compare retrieval precision vs. context.
chunk_sizes = [50, 150, 400]   # small, medium, large (in characters)
chunked_documents = {}         # size -> list of chunks

for size in chunk_sizes:
    # ----- TODO 1 (solved): Split the document with RecursiveCharacterTextSplitter (10% overlap) and store the chunks -----
    # Recursive splitting prefers paragraph/line/word boundaries before cutting mid-word;
    # 10% overlap repeats boundary tokens so key facts are not severed across adjacent chunks.
    text_splitter = RecursiveCharacterTextSplitter(chunk_size=size, chunk_overlap=int(size * 0.1))
    # -> chunk_overlap: 5 (size=50), 15 (size=150), 40 (size=400)
    chunks = text_splitter.split_documents(documents)
    # -> size=50:  15 Documents (fragmented mid-sentence)
    # -> size=150:  5 Documents (each inherits metadata={'source': 'heart_article'})
    # -> size=400:  2 Documents (half the article per chunk)
    chunked_documents[size] = chunks
    print(f"chunk_size={size:<4} -> {len(chunks)} chunks")

print("\nThe medium (150) chunks look like this:")
for i, chunk in enumerate(chunked_documents.get(150, []), start=1):
    print(f"  [{i}] {chunk.page_content!r}")

# --- next cell ---

from langchain_chroma import Chroma
from langchain_openai import OpenAIEmbeddings

# OpenAI text-embedding-3-small maps each chunk into a 1,536-dim vector for semantic retrieval.
embeddings = OpenAIEmbeddings(model="text-embedding-3-small")

vector_dbs = {}  # size -> Chroma vector store

for size, chunks in chunked_documents.items():
    # ----- TODO 2 (solved): Store the chunks of this size in their own Chroma collection -----
    # Separate collections per chunk_size prevent cross-granularity contamination during side-by-side queries.
    db = Chroma.from_documents(
# ... (see full file: chunking_strategies.ipynb)
```

**Sample Output:**

```text
API key loaded: True
chunk_size=50   -> 15 chunks
chunk_size=150  -> 5 chunks
chunk_size=400  -> 2 chunks

The medium (150) chunks look like this:
  [1] 'The human heart is a muscular organ that pumps blood through the circulatory system.'
  [2] 'This blood delivers oxygen and nutrients to the body and removes metabolic waste. The heart'
  [3] 'has four chambers: the right atrium, the right ventricle, the left atrium, and the left ventricle.'
  [4] 'The average adult heart beats about 60 to 100 times per minute. The circulatory system consists of the heart,'
  [5] 'blood vessels, and blood. It is a vital part of the human body, responsible for transporting essential substances.\nA healthy lifestyle, including regular exercise and a balanced diet, is crucial for cardiovascular health.'
```

---

<a id="2-fixed-length-chunking-its-structural-blind-spot"></a>

## 2. Fixed-Length Chunking & Its Structural Blind Spot

**Reference files:** `1_GIVE_FIRST_Starter_Code/chunking_strategies.ipynb`, `2_SHARE_AFTER_Solution_Code/chunking_strategies.ipynb`, `2_SHARE_AFTER_Solution_Explainer.html` *(Part 2.2)*

### Concept

Fixed-length chunking (`CharacterTextSplitter`) is the simplest splitting strategy: pack characters up to a hard budget (`chunk_size`). Comparing pure character slicing against line-break slicing exposes both why boundary awareness matters and why character counting alone still breaks document structure.

### Key Mental Models

1. **Pure fixed-length (`separator=""`)**: Cuts strictly every `N` characters (`chunk_size=100`, `chunk_overlap=0`), slicing right through the middle of words (e.g., `enable|s`, `M|achine`) and destroying token/meaning integrity.
2. **Line-aware fixed-length (`separator="\n"`)**: Treats `chunk_size=200` as a ceiling and packs whole lines until the next line would exceed the limit, with `chunk_overlap=20`. Words stay intact, producing cleaner chunks.
3. **Pre-chunking text hygiene (`textwrap.dedent`)**: Indented multiline strings carry leading spaces on every line. Character-based splitters count those spaces toward `chunk_size`, wasting budget and polluting stored chunks, so normalizing whitespace before splitting is an essential habit.

### Trade-Offs & Pitfalls

1. **Headings get orphaned from their content**: Even with `separator="\n"`, a character budget does not understand document hierarchy. In the Machine Learning example, Chunk 3 ends with `### Unsupervised Learning`, while the explanation of unsupervised learning lands in Chunk 4.
2. **When it works vs. when it fails**: Fast, zero-cost, and predictable for flat plain text, but blind to both topic shifts and section boundaries — the exact gap solved by semantic and structure-based chunking.

---

---

<a id="3-semantic-chunking-splitting-on-meaning-shifts"></a>

## 3. Semantic Chunking (Splitting on Meaning Shifts)

**Reference files:** `1_GIVE_FIRST_Starter_Code/chunking_strategies.ipynb`, `2_SHARE_AFTER_Solution_Code/chunking_strategies.ipynb`, `2_SHARE_AFTER_Solution_Explainer.html` *(Part 2.3 — requires `OPENAI_API_KEY`)*

### Concept

Instead of counting characters or relying on formatting, **semantic chunking** (`SemanticChunker`) uses embeddings to detect where the *meaning* of the text shifts, placing chunk boundaries at natural topic jumps.

### How It Works

```text
Raw text ──► Split into sentences ──► Embed each sentence (text-embedding-3-small)
                                                    │
                                                    ▼
        Start new chunk at jumps ◄── Measure distance between adjacent sentences
         (default: > 95th percentile gap)
```

1. Break the document into individual sentences.
2. Embed every sentence into a vector using `OpenAIEmbeddings(model="text-embedding-3-small")`.
3. Compute the semantic distance between each pair of adjacent sentences.
4. Insert a chunk boundary wherever the distance spikes above a statistical threshold (by default, larger than 95% of all gaps in the document; configurable via parameters such as `breakpoint_threshold_type="standard_deviation"`).

### Trade-Offs & Pitfalls

1. **Variable-length, topic-coherent chunks**: Chunks naturally expand or shrink to match one coherent topic rather than an arbitrary character limit.
2. **One-time indexing cost & latency**: Requires embedding every sentence during ingestion, making indexing slower and more expensive than character splitters. Because indexing happens once while queries happen repeatedly, this cost is often worth paying for unstructured, topic-drifting text like meeting transcripts or long articles.
3. **Non-deterministic cut points**: Exact boundaries depend on embedding geometry and threshold statistics, so minor variations across runs or models are normal.
4. **Library lifecycle note**: `SemanticChunker` currently lives in `langchain-experimental` (which emits a `DeprecationWarning`), but the four-step algorithm itself is simple enough to implement directly if needed.

---

---

<a id="4-structure-based-chunking-markdown-headers-metadata"></a>

## 4. Structure-Based Chunking (Markdown Headers & Metadata)

**Reference files:** `1_GIVE_FIRST_Starter_Code/chunking_strategies.ipynb`, `2_SHARE_AFTER_Solution_Code/chunking_strategies.ipynb`, `2_SHARE_AFTER_Solution_Explainer.html` *(Part 2.4)*

### Concept

Many real-world documents — policies, manuals, wikis, technical docs, Markdown, and HTML — already encode their own logical boundaries through headings (`#`, `##`, `###`). **Structure-based chunking** (`MarkdownHeaderTextSplitter`) splits directly along those headings and attaches the full heading path to each chunk as structured **metadata**.

### How It Works

1. Define a mapping of heading markers to metadata keys via `headers_to_split_on` (`#` → `Header 1`, `##` → `Header 2`, `###` → `Header 3`).
2. `MarkdownHeaderTextSplitter.split_text(...)` outputs `Document` objects where each chunk contains one clean section and `.metadata` records its exact "address" in the document (e.g., `Header 1: Machine Learning Fundamentals` → `Header 2: Types of Machine Learning` → `Header 3: Unsupervised Learning`).

### Key Mental Models

1. **Metadata turns chunks into addressable knowledge**: Carrying the section hierarchy in `.metadata` unlocks three high-value RAG capabilities:
   1. **Prepending context before embedding**: Injecting the heading path into the chunk text helps embeddings understand what a chunk is about (e.g., linking *clustering* explicitly to *Unsupervised Learning*).
   2. **Metadata filtering**: Restricting retrieval to a specific chapter or policy section before or during similarity search.
   3. **Clean source citations**: Showing users exactly where an answer came from (e.g., `Leave Policy → Maternity Leave`).
2. **Two-stage hybrid chunking for real documents**: For long structured documents (like a 300-page HR policy PDF with headings), split by structure first so headings stay attached as metadata, then pass any oversized section through `RecursiveCharacterTextSplitter` to enforce a maximum chunk size.

### Trade-Offs & Pitfalls

1. **Requires real structural markers**: If you pass plain text without `#` headings (such as a naively extracted PDF converted to raw text), `MarkdownHeaderTextSplitter` returns only `1` giant chunk.
2. **Unbounded section sizes**: A single Markdown section can span thousands of words, which is why combining structure-based splitting with a secondary recursive splitter is standard practice.

---

---

<a id="5-hyde-hypothetical-document-embeddings"></a>

## 5. HyDE — Hypothetical Document Embeddings

**Reference files:** `1_GIVE_FIRST_Starter_Code/chunking_strategies.ipynb`, `2_SHARE_AFTER_Solution_Code/chunking_strategies.ipynb`, `2_SHARE_AFTER_Solution_Explainer.html` *(Part 2.5 — requires `OPENAI_API_KEY`)*

### Concept

**HyDE (Hypothetical Document Embeddings)** is a **retrieval-time technique, not a chunking strategy**. It solves the **vocabulary and style mismatch** between short, vague user queries and real indexed documents: instead of searching with the user's raw question, an LLM first imagines a *hypothetical answer* written in the style of the target documents, and the retriever searches using that imagined text.

### How It Works

<!-- diagram:m13-d2 -->
**Figure 2: HyDE Query-to-Document Bridge — RETRIEVAL ENHANCEMENT**

*HyDE bridges the phrasing gap between short, colloquial shopper queries and domain-specific catalog text by prompting a fast LLM to draft plausible target passages before searching, while still grounding the final answer strictly in real retrieved items.*

```mermaid
flowchart LR
    S0["1. Vague Query: • 'I want running shoes' · • Colloquial phrasing"]
    S1["2. HyDE Draft LLM: • ChatOpenAI call · • reasoning='none'"]
    S2["3. Enriched Search: • Query + HyDE draft · • BM25Okapi or Vector"]
    S3["4. Grounded Hits: • Real catalog items · • Fake draft discarded"]
    S0 --> S1
    S1 --> S2
    S2 --> S3
```
<!-- /diagram:m13-d2 -->

1. **The mismatch without HyDE**: A shopper searches `"I want running shoes"`, while the catalog lists `"Nike Air Zoom Pegasus trainers"`, `"Asics Gel-Kayano stability trainers"`, and `"New Balance Fresh Foam trail trainers"`. Classic keyword search (`BM25Okapi`) finds only `1` item (`Adidas Ultraboost sneakers for men , Marathon Shoes`, score `1.59`) purely because it happens to contain the word `Shoes`.
2. **The bridge with HyDE**: Prompting `ChatOpenAI(model="gpt-6-luna", reasoning_effort="none")` to invent 4 realistic shoe-store titles produces domain-native terms (`Pegasus`, `Ultraboost`, `Fresh Foam`, `Gel-Kayano`, `trainers`). Searching BM25 with `shopper_query + " " + hyde_answer` lifts top scores from `~1.6` to `~9–10` and retrieves all three real running products.
3. **BM25 vs. Vector Search**: The notebook uses `BM25Okapi` so word overlap is immediately visible, while the original HyDE pattern embeds the hypothetical document and runs `db.similarity_search(hyde_answer)` — converting harder *question-to-answer* vector matching into *answer-to-answer* matching.

### Key Mental Models

1. **Hallucinations in the fake document are harmless**: The hypothetical answer is **never shown to the user**. Even if the LLM invents a shoe model that does not exist in your store, its vocabulary and semantic "shape" still steer the retriever toward the right *real* documents, and the final grounded answer comes strictly from those retrieved documents.
2. **Fast, non-thinking generation**: Setting `reasoning_effort="none"` keeps the extra LLM call fast and direct because HyDE only needs plausible domain phrasing, not deep multi-step reasoning.

### Trade-Offs & Pitfalls

1. **Extra latency and cost per query**: Unlike chunking (a one-time indexing step), HyDE adds an LLM call on *every* user search, increasing response time and API spend.
2. **Best reserved for hard queries**: Most valuable for short, vague, or differently-worded user queries; unnecessary when users already search with exact domain terminology.

---

---

<a id="6-strategy-selection-practical-pitfalls"></a>

## 6. Strategy Selection & Practical Pitfalls

**Reference files:** `2_SHARE_AFTER_Solution_Explainer.html`, `.env.example`

### Concept

No single chunking or retrieval technique wins everywhere. Choosing well means matching the splitter to your document's structure and adding retrieval-time enhancements like HyDE only where query-document mismatch hurts recall.

### Choosing the Right Strategy

1. **Recursive / Fixed-Length (`RecursiveCharacterTextSplitter`, `CharacterTextSplitter`)**:
   1. **Best for**: Plain text, quick prototypes, general-purpose baselines, and as a second-pass cap on oversized sections.
   2. **Watch out for**: Can split headings away from their body text if used alone on structured docs.
2. **Semantic (`SemanticChunker`)**:
   1. **Best for**: Long, unstructured text that drifts across topics (meeting transcripts, essays, long-form articles) where retrieval quality outweighs one-time indexing cost.
   2. **Watch out for**: One embedding call per sentence increases indexing time and cost.
3. **Structure-Based (`MarkdownHeaderTextSplitter`)**:
   1. **Best for**: Documents with explicit hierarchy — policies, manuals, Markdown, HTML — where section metadata aids citations and filtering.
   2. **Watch out for**: Single sections can still be huge (follow up with a recursive splitter), and plain-text extractions without `#` markers will not split at all.
4. **HyDE (Retrieval-time enhancement)**:
   1. **Best for**: Short, vague, or colloquial queries whose phrasing differs from the indexed corpus.
   2. **Watch out for**: Adds one extra LLM call (latency + cost) on every query.

### Common Operational Pitfalls

1. **Duplicate search results**: Re-running `Chroma.from_documents(...)` without explicit `ids` appends duplicate copies of every chunk.
2. **Retriever `k` exceeding chunk count**: Passing `k=3` to a 2-chunk store triggers a warning; use `min(k, len(chunks))`.
3. **Single-chunk output from Markdown splitter**: Usually means the input lacks `#` heading syntax (e.g., raw PDF text extraction).
4. **API & model configuration**: Missing/invalid `OPENAI_API_KEY` in `.env` causes `AuthenticationError` (401), and account-restricted model names (like `gpt-6-luna`) raise `NotFoundError` requiring a fallback model.

---

---

<a id="7-how-all-building-blocks-connect"></a>

## 7. How All Building Blocks Connect

Chunking and HyDE operate on opposite sides of the RAG pipeline, and strong systems pair them cleanly:

<!-- diagram:m13-d3 -->
**Figure 3: Indexing Strategy Hierarchy vs. Query-Time Retrieval — END-TO-END RAG PIPELINE**

*Chunking shapes what units of knowledge exist in the index (paid once at ingestion), whereas HyDE and metadata filters shape how user questions locate those chunks at runtime (paid per query).*

```mermaid
flowchart TD
    subgraph TOP["LANE 1 · INDEXING TIME (RUNS ONCE PER DOCUMENT)"]
        direction LR
        T0["1. Clean & Dedent"]
        T1["2. Strategy Router"]
        T2["3. Vector Store"]
        T0 --> T1
        T1 --> T2
    end
    subgraph BOT["LANE 2 · QUERY TIME (RUNS ON EVERY USER QUESTION)"]
        direction LR
        B0["1. User Question"]
        B1["2. HyDE + Search"]
        B2["3. Grounded Answer"]
        B0 --> B1
        B1 --> B2
    end
    T2 -.->|"Addressable chunks + section metadata"| B1
```
<!-- /diagram:m13-d3 -->

1. **Chunking shapes what can be found** by defining clean, well-sized, metadata-rich units of knowledge at ingestion time.
2. **HyDE shapes how you search for it** by bridging the phrasing gap between a user's question and those stored chunks at query time.

---

---

<a id="8-quick-self-check-questions"></a>

## 8. Quick Self-Check Questions


1. **Why do RAG pipelines typically add 10%–20% overlap between adjacent chunks, and what breaks when overlap is set to zero?**
   - **A.** Overlap increases embedding dimensionality so vector stores can index shorter queries; with zero overlap, ChromaDB refuses to create cosine collections.
   - **B.** Overlap repeats boundary text at the start of the next chunk so sentences straddling a split stay intact in at least one chunk; with zero overlap, those sentences break into incomplete halves that match queries poorly.
   - **C.** Overlap deduplicates repeated headings across pages during ingestion; with zero overlap, the vector store inserts identical chunks multiple times in top-k results.
   - **D.** Overlap forces every chunk to contain an equal number of tokens for the LLM; with zero overlap, variable-length chunks fail similarity search.
   - **Answer:** **B** — When a key fact or sentence falls directly across a chunk boundary, zero overlap splits it into two incomplete fragments, neither of which scores strongly against a user query. Adding 10%–20% overlap repeats a small tail of each chunk at the start of the next so boundary sentences remain whole in at least one chunk.
2. **In the controlled benchmark on the short heart article, why did `chunk_size=150` outperform both `50` and `400` characters?**
   - **A.** `50` characters fragmented single facts mid-sentence across multiple pieces, while `400` characters packed half the article into one blurry embedding with wasted tokens; `150` kept roughly one complete idea per chunk.
   - **B.** `50` characters exceeded OpenAI's minimum token threshold for `text-embedding-3-small`, while `400` characters exceeded ChromaDB's maximum document size limit.
   - **C.** `150` characters is the universal optimal chunk size for all production RAG systems regardless of document length or domain.
   - **D.** `150` characters automatically aligned with Markdown heading markers, whereas `50` and `400` ignored paragraph breaks.
   - **Answer:** **A** — Like study sticky notes, `50`-character chunks tear sentences apart so no single chunk scores cleanly, while `400`-character chunks mix multiple topics into a diluted vector and waste LLM context tokens. `150` characters matched roughly one complete idea for that short article (for longer production documents, `500`–`1,000` characters is a typical starting point).
3. **What structural flaw remains in `CharacterTextSplitter(separator="\n")` even though it avoids cutting words in half?**
   - **A.** It strips out all punctuation and numeric characters when packing lines up to `chunk_size`.
   - **B.** It requires calling an embedding model on every line, making indexing significantly slower than `SemanticChunker`.
   - **C.** It only tracks character budgets and line breaks without understanding document hierarchy, so a heading like `### Unsupervised Learning` can end up orphaned at the bottom of one chunk while its explanation lands in the next.
   - **D.** It merges the entire document into a single chunk whenever paragraph breaks (`\n\n`) are present.
   - **Answer:** **C** — Line-aware fixed-length splitting keeps words intact by packing whole lines up to `chunk_size`, but it is still blind to section hierarchy. A section heading can be left at the end of Chunk 3 while the body text explaining that heading falls into Chunk 4.
4. **You are building a RAG system over a 300-page HR policy PDF that has clear section headings. Which chunking strategy is best suited for this document?**
   - **A.** Pure fixed-length splitting with `CharacterTextSplitter(separator="", chunk_size=100, chunk_overlap=0)` to guarantee uniform vector sizes.
   - **B.** Using `MarkdownHeaderTextSplitter` alone without any secondary size cap, because every policy section is guaranteed to fit within a single embedding window.
   - **C.** Replacing chunking entirely with HyDE so the retriever can search the full 300-page document in one pass.
   - **D.** Two-stage hybrid chunking: split by structure/headings first so every chunk retains its section heading path in metadata, then apply `RecursiveCharacterTextSplitter` to any section that exceeds your maximum chunk size.
   - **Answer:** **D** — Splitting by headings first keeps sections intact and attaches the heading hierarchy as metadata for filtering and citations. Because individual policy sections can still span thousands of words, passing oversized sections through `RecursiveCharacterTextSplitter` enforces a clean upper bound.
5. **When is the extra indexing cost and latency of `SemanticChunker` most justified?**
   - **A.** When documents already have strict Markdown or HTML heading hierarchies that cleanly define every section boundary.
   - **B.** When documents lack headings or structural markers and drift across topics—such as meeting transcripts or long-form articles—and retrieval quality matters more than a one-time ingestion cost.
   - **C.** When you need 100% deterministic, byte-identical cut points across different embedding models and software versions.
   - **D.** When user queries are short and vague and you want to rewrite the query at runtime without changing how documents are indexed.
   - **Answer:** **B** — `SemanticChunker` embeds every sentence during ingestion to split on meaning shifts, which adds one-time indexing cost and latency. That trade-off pays off on unstructured, topic-drifting text like transcripts or essays where structural splitters have no headings to follow.
6. **How does metadata produced by `MarkdownHeaderTextSplitter` improve RAG quality for a targeted query like "What is clustering?"**
   - **A.** Each chunk carries its full heading path (such as `Header 3: Unsupervised Learning`) in `.metadata`, which can be prepended before embedding for stronger semantic matching, used for section filtering, or shown as a clear source citation.
   - **B.** It automatically translates vague user queries into hypothetical product descriptions before searching ChromaDB.
   - **C.** It compresses the chunk text by removing parent section titles so the embedding focuses only on individual words.
   - **D.** It enforces a hard 150-character cap on every section so no chunk ever spans multiple paragraphs.
   - **Answer:** **A** — `MarkdownHeaderTextSplitter` records each chunk's structural address in `.metadata` (`Header 1`, `Header 2`, `Header 3`). Prepending that hierarchy links concepts like *clustering* explicitly to *Unsupervised Learning*, enables metadata filtering, and produces precise citations.
7. **In HyDE (Hypothetical Document Embeddings), the LLM-generated hypothetical document can contain made-up facts or nonexistent product names. Why does that not corrupt the final RAG answer?**
   - **A.** ChromaDB automatically fact-checks the hypothetical document against an external SQL database before embedding it.
   - **B.** Setting `reasoning_effort="none"` mathematically guarantees that the LLM cannot hallucinate product names.
   - **C.** The hypothetical document is discarded after retrieval and never shown to the user; it only acts as a domain-styled search query to surface real indexed documents, which strictly ground the final answer.
   - **D.** HyDE runs during document ingestion rather than query time, so human reviewers edit out hallucinations before indexing.
   - **Answer:** **C** — The fake passage is used strictly to bridge the vocabulary and style gap between a colloquial user query and the real corpus (turning question-to-answer search into answer-to-answer search). The final answer is generated solely from the real retrieved documents.
8. **In what priority order does `RecursiveCharacterTextSplitter` attempt to split text before falling back to cutting mid-word?**
   - **A.** Individual characters first, then spaces, then single line breaks, and finally paragraph breaks.
   - **B.** Markdown headings first, then sentence embeddings, then fixed 100-character blocks.
   - **C.** Spaces first, then paragraph breaks, then single line breaks, and finally punctuation marks.
   - **D.** Paragraph breaks (`\n\n`) first, then single line breaks (`\n`), then spaces, and only inside a word as a last resort.
   - **Answer:** **D** — `RecursiveCharacterTextSplitter` preserves natural text boundaries by trying larger structural separators in order (`\n\n` -> `\n` -> space -> character), making it the standard general-purpose baseline splitter.
9. **What happens if you re-run `Chroma.from_documents(...)` on the same collection without passing explicit `ids`, and how do you make indexing idempotent?**
   - **A.** Chroma appends duplicate copies of every chunk so the same text can appear multiple times in top-`k` results; passing deterministic `ids` (like `f"{size}-{i}"`) updates existing records instead.
   - **B.** Chroma automatically overwrites the entire collection by hashing `page_content`; explicit `ids` are only required when using `BM25Okapi`.
   - **C.** Chroma raises an `AuthenticationError` on the second run unless `k=min(k, len(chunks))` is configured.
   - **D.** Chroma merges old and new chunks into larger vectors, doubling the embedding dimensionality on each re-run.
   - **Answer:** **A** — Without deterministic `ids`, Chroma generates new random IDs on every call to `Chroma.from_documents(...)`, inserting duplicate chunks that crowd out unique results in top-`k` retrieval. Explicit `ids` make re-runs idempotent.
10. **Why is normalizing whitespace with `textwrap.dedent` recommended before passing indented multiline strings into character-based splitters?**
   - **A.** Because `RecursiveCharacterTextSplitter` raises a `SyntaxError` whenever lines begin with leading spaces.
   - **B.** Because `OpenAIEmbeddings` ignores any line that starts with four or more spaces.
   - **C.** Because character-based splitters count leading indentation spaces toward `chunk_size`, wasting character budget and polluting stored chunks with stray whitespace.
   - **D.** Because `textwrap.dedent` automatically inserts `#` Markdown headers so `MarkdownHeaderTextSplitter` can split plain text.
   - **Answer:** **C** — Indented multiline Python strings carry leading spaces on every line. Character splitters count those spaces against `chunk_size`, shrinking useful text per chunk and storing noisy whitespace unless cleaned first with `textwrap.dedent`.
11. **How does `SemanticChunker` decide where to place a chunk boundary inside an unstructured document?**
   - **A.** It counts tokens per paragraph and splits whenever a paragraph exceeds 500 characters.
   - **B.** It asks a chat LLM to rewrite each paragraph into a standalone summary and stores each summary as one chunk.
   - **C.** It scans for `#`, `##`, and `###` markers and groups sentences that share the same heading prefix.
   - **D.** It splits the text into sentences, embeds each sentence, measures semantic distance between adjacent sentences, and starts a new chunk wherever the distance spikes above a statistical threshold (default > 95th percentile).
   - **Answer:** **D** — `SemanticChunker` executes a four-step pipeline: split into sentences, embed every sentence, compute adjacent semantic distances, and place boundaries where distance spikes above a statistical threshold (such as the 95th percentile or `standard_deviation`).
12. **What is the primary operational trade-off of enabling HyDE in a RAG pipeline, and when should you use it?**
   - **A.** It slows down one-time document ingestion by requiring per-sentence embeddings, so it should only be used on small static corpora.
   - **B.** It adds an extra LLM call (latency and API cost) on every user query, so it is best reserved for short, vague, or colloquial queries whose phrasing differs from the indexed documents.
   - **C.** It replaces vector similarity with exact keyword matching, so it only works when users already know exact catalog product names.
   - **D.** It disables metadata filtering in ChromaDB, so it should not be used alongside `MarkdownHeaderTextSplitter`.
   - **Answer:** **B** — Unlike chunking (paid once at indexing time), HyDE runs at query time and incurs an extra LLM call per search. Using `reasoning_effort="none"` keeps it fast, and it delivers the biggest gain when user queries are short or differently worded from the target corpus.
