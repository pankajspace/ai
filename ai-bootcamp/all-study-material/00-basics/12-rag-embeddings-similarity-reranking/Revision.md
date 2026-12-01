# Revision Notes: RAG Foundations — Embeddings, Similarity Search & Reranking

A fast, conceptual revision guide for `12-rag-embeddings-similarity-reranking`. Focused on the **"R" (Retrieval) in RAG** — how text becomes meaning-preserving vectors, why cosine similarity measures direction rather than length, how Top-K semantic search beats keyword matching, and why production systems pair fast bi-encoders with precise cross-encoder rerankers.

---

## Index

1. [Word Embeddings & Semantic Vector Space](#1-word-embeddings--semantic-vector-space) (`1_word_embeddings.ipynb`, `1_GIVE_FIRST_Exercise_Questions.html`, `2_SHARE_AFTER_Solution_Explainer.html`)
2. [Cosine Similarity: Measuring Meaning by Direction](#2-cosine-similarity-measuring-meaning-by-direction) (`1_word_embeddings.ipynb`, `2_similarity_search_app.py`)
3. [Sentence Embeddings & Top-K Similarity Search](#3-sentence-embeddings--top-k-similarity-search) (`2_similarity_search_app.py`, `2_SHARE_AFTER_Solution_Explainer.html`)
4. [Two-Stage Retrieval: Bi-Encoder vs. Cross-Encoder Reranking](#4-two-stage-retrieval-bi-encoder-vs-cross-encoder-reranking) (`3_reranking_app.py`, `2_SHARE_AFTER_Solution_Explainer.html`)
5. [Relevance vs. Truth & Retrieval Bottlenecks](#5-relevance-vs-truth--retrieval-bottlenecks) (`3_reranking_app.py`, `1_GIVE_FIRST_Exercise_Questions.html`, `2_SHARE_AFTER_Solution_Explainer.html`)
6. [How All Building Blocks Connect](#how-all-building-blocks-connect)
7. [Quick Self-Check Questions](#quick-self-check-questions)

---

## 1. Word Embeddings & Semantic Vector Space

**Reference files:** `1_GIVE_FIRST_Starter_Code/1_word_embeddings.ipynb`, `2_SHARE_AFTER_Solution_Code/1_word_embeddings.ipynb`, `2_SHARE_AFTER_Solution_Explainer.html` *(runs locally, no API key needed)*

### Concept

Computers cannot read words or grasp meaning directly — they only operate on numbers. An **embedding** maps a piece of text to a dense list of floating-point numbers (a **vector**) learned from large text corpora so that words used in similar contexts land near each other in vector space. In Exercise 1.1, `glove-wiki-gigaword-50` (loaded via `gensim`) maps 400,000 lower-case English words to 50-dimensional vectors (`shape = (50,)`).

### Key Mental Models

1. **The "giant map of meanings" analogy**: Imagine every word or sentence as a pin on a multi-dimensional map. Related concepts (*king*, *prince*, *queen*, *emperor*) cluster tightly together, while unrelated ones (*king* vs. *banana*) sit far apart.
2. **Meaning lives in the pattern, not individual numbers**: No single coordinate out of the 50 numbers means "royalty" or "gender". Meaning is distributed across the entire vector pattern.
3. **Semantic relationships are directions ("word maths")**: Because contexts encode relationships geometrically, vector arithmetic captures analogies:
   1. **Gender shift**: `king − man + woman ≈ queen` (start at *king*, subtract the *man* direction, add the *woman* direction).
   2. **Capital-of shift**: `paris − france + india ≈ delhi` (the model learned a "capital of" direction purely from reading Wikipedia and news text).

### Trade-Offs & Pitfalls

1. **The raw vector search gotcha**: If you manually compute `model["king"] - model["man"] + model["woman"]` and run a plain nearest-neighbour lookup (`similar_by_vector`), the #1 result is usually **`king` itself** because the vector only moved slightly from where it started. `most_similar(positive=[...], negative=[...])` solves this by automatically excluding the input words.
2. **Fixed, lower-case vocabulary**: Static word models like GloVe only know words seen during training (all lower-case). Looking up an unknown or capitalized word raises a `KeyError`, and a single word gets one static vector regardless of context.

---

## 2. Cosine Similarity: Measuring Meaning by Direction

**Reference files:** `2_SHARE_AFTER_Solution_Code/1_word_embeddings.ipynb`, `2_SHARE_AFTER_Solution_Code/2_similarity_search_app.py`, `2_SHARE_AFTER_Solution_Explainer.html`

### Concept

Once text is converted into vectors, we need a mathematical way to measure how close two meanings are. Almost every RAG and semantic search system uses **cosine similarity**, defined as `cosine(a, b) = (a · b) / (|a| × |b|)` — computed with `np.dot` and `np.linalg.norm` (or batch-computed via `sklearn.metrics.pairwise.cosine_similarity`).

### Key Mental Models

1. **Direction carries meaning; length does not**:
   1. The dot product (`a · b`) is large when two vectors rise and fall together.
   2. Dividing by both vector magnitudes (`|a| × |b|`) normalizes away length, leaving only the **angle** between the vectors.
   3. Why not just subtract the numbers (Euclidean distance)? A short sentence and a long sentence about the exact same topic can have very different vector magnitudes while still pointing in the same direction.
2. **Interpreting the score range (`-1` to `1`)**:
   1. **Near `1`**: Very similar meaning (e.g., `king` vs. `queen` ≈ `0.784`, `cricket` vs. `football` ≈ `0.696`).
   2. **Near `0`**: Unrelated topics (e.g., `king` vs. `banana` ≈ `0.221`).
   3. **Negative**: Pointing in opposite directions.

---

## 3. Sentence Embeddings & Top-K Similarity Search

**Reference files:** `1_GIVE_FIRST_Starter_Code/2_similarity_search_app.py`, `2_SHARE_AFTER_Solution_Code/2_similarity_search_app.py`, `2_SHARE_AFTER_Solution_Explainer.html`

### Concept

Real search and RAG systems rarely search single words — they search sentences, paragraphs, or document chunks. Exercise 1.2 upgrades from 50-number GloVe word vectors to a local **sentence-embedding model** (`sentence-transformers/all-MiniLM-L6-v2`), which converts any sentence into a 384-dimensional vector, and wraps **Top-K semantic retrieval** inside a Gradio web app.

### How It Works

```text
Documents (one per line) ──► SentenceTransformer (384-d) ──► Document Vectors
                                                                    │
                                                                    ▼
User Query ────────────────► SentenceTransformer (384-d) ──► Cosine Similarity
                                                                    │
                                                                    ▼
                                                        Sort Best-First ──► Top-K Docs
```

### Key Mental Models

1. **Semantic search beats keyword search**: For the query `"fruit and nutrition"`, *"Bananas are a great source of potassium."* ranks at the top even though it shares **zero words** with the query. Similarly, `"share prices falling"` retrieves both the stock market and Sensex/RBI sentences.
2. **This is the "R" in RAG**: Everything a basic RAG retriever does at its core is embed documents, embed the user's question, score every document against the question with cosine similarity, sort descending, and return the top `K`.
3. **Interactive verification with Gradio**: `gr.Blocks()` wires Python functions directly to UI inputs (document box, query box, `K` slider) and output tables (`gr.Dataframe`), letting you test how queries and `K` affect retrieval order without writing HTML or JavaScript.

### Trade-Offs & Pitfalls

1. **Exact scores vary slightly across environments**: Hardware and library versions can shift decimal places slightly — always judge retrieval quality by **ranking order**, not exact floating-point scores.
2. **Superficial topical overlap can fool embedding search**: Because the query and each document are compressed into separate vectors independently, short documents that merely echo the query's words can outscore longer, actually informative answers. This motivates Stage 2 (reranking).

---

## 4. Two-Stage Retrieval: Bi-Encoder vs. Cross-Encoder Reranking

**Reference files:** `1_GIVE_FIRST_Starter_Code/3_reranking_app.py`, `2_SHARE_AFTER_Solution_Code/3_reranking_app.py`, `2_SHARE_AFTER_Solution_Explainer.html`

### Concept

Production RAG and search systems rarely rely on a single model. Instead, they use a **two-stage pipeline** ("Retrieve, then Rerank") that combines a fast, coarse **bi-encoder** (`sentence-transformers/all-MiniLM-L6-v2`) with a slow, high-precision **cross-encoder** (`cross-encoder/ms-marco-MiniLM-L6-v2`, trained on MS MARCO web search query–passage pairs).

### How It Works

```text
All Documents (potentially millions)
        │
        ▼
[Stage 1: Bi-Encoder Retrieval]  ── fast, rough (pre-computed vectors + cosine)
        │
        ▼  Top-K candidates (e.g., 20–50)
[Stage 2: Cross-Encoder Rerank]  ── slow, precise (reads query + doc together)
        │
        ▼
Final Ranked Results (best 3–5 sent to LLM)
```

### Key Mental Models

1. **The hiring analogy**:
   1. **Stage 1 (Bi-encoder)** is the **resume filter** — scans 5,000 resumes in seconds and keeps the top 20.
   2. **Stage 2 (Cross-encoder)** is the **interview** — slow and thorough, only worth running on those 20 finalists.
2. **Bi-encoder vs. Cross-encoder architecture**:
   1. **Bi-encoder**: Encodes the query and each document **separately** into fixed vectors, then compares them with cosine similarity. Document vectors can be pre-computed once and indexed in a vector database, making search over millions of documents take milliseconds — but the model never sees the query and document words interact.
   2. **Cross-encoder**: Feeds `(query, document)` together as **one joint input** and directly outputs a relevance score (`cross_encoder.predict(pairs)`). Every word of the query attends to every word of the document, producing far sharper relevance judgments — but nothing can be pre-computed, requiring a full model forward pass per candidate at query time.
3. **Why reranking fixes the COVID-19 example**:
   1. **Before reranking (bi-encoder)**: Empty echoes like *"COVID-19 has many symptoms."* and *"COVID-19 symptoms are bad."* score near the top because their vectors closely match the phrase `"COVID-19 Symptoms"`.
   2. **After reranking (cross-encoder)**: Passages that actually *list* symptoms (fever, chills, cough, sore throat, loss of smell/taste) jump to the top, while unrelated passages (like Dementia) stay near the bottom.

### Trade-Offs & Pitfalls

1. **Cross-encoder scores are unnormalized logits, not probabilities**: Unlike cosine similarity, `ms-marco-MiniLM-L6-v2` outputs raw relevance scores that are **not bounded between 0 and 1** and can even be **negative**. Only the relative ordering matters (higher = more relevant).
2. **Never run a cross-encoder over the full corpus**: Running a full transformer pass over 1,000,000 `(query, doc)` pairs for every user question is prohibitively slow. Always narrow the pool with a bi-encoder first.

---

## 5. Relevance vs. Truth & Retrieval Bottlenecks

**Reference files:** `1_GIVE_FIRST_Exercise_Questions.html`, `2_SHARE_AFTER_Solution_Explainer.html`, `2_SHARE_AFTER_Solution_Code/3_reranking_app.py`

### Concept

Even with a strong two-stage retrieve-and-rerank pipeline, two fundamental system-design limits govern RAG accuracy: **a reranker cannot verify facts**, and **a reranker cannot rescue documents that Stage 1 missed**.

### Key Mental Models

1. **Rerankers judge relevance, not truth**:
   1. In Exercise 1.3, one sample document falsely claims: *"COVID-19 has the following symptom: Experiencing memory loss, poor judgment, and confusion."*
   2. The cross-encoder does **not** push this sentence to the bottom — because it matches the right topic and has the exact shape of a direct answer to `"COVID-19 Symptoms"`.
   3. **Takeaway for RAG**: Reranking optimizes *relevance to the query*, never factual accuracy. Data quality and trusted knowledge-base curation are non-negotiable because an LLM fed a high-scoring false chunk will confidently repeat it.
2. **Stage 1 (`K`) is the recall ceiling for Stage 2**:
   1. In `3_reranking_app.py`, clicking **Rerank** only re-orders the exact rows returned in the Top-K table.
   2. If you set `K = 2` and the true best document ranked #5 in bi-encoder retrieval, the cross-encoder **never sees it** and can never surface it.
   3. **Production rule of thumb**: Retrieve generously in Stage 1 (e.g., `K = 20–50` for high recall), then rerank down to the best `3–5` chunks for high precision before passing context to the LLM.

---

## How All Building Blocks Connect

Each exercise in `12-rag-embeddings-similarity-reranking` builds one layer of the modern RAG retrieval stack:

1. **Exercise 1.1 (`1_word_embeddings.ipynb`)**: Establishes the core intuition — text becomes dense vectors (`glove-wiki-gigaword-50`), meaning is geometry (analogies via vector arithmetic), and closeness is measured by direction (`cosine_similarity`).
2. **Exercise 1.2 (`2_similarity_search_app.py`)**: Scales from single words to whole sentences (`all-MiniLM-L6-v2`, 384 dimensions) and implements Top-K semantic retrieval — finding relevant documents even with zero shared keywords.
3. **Exercise 1.3 (`3_reranking_app.py`)**: Solves bi-encoder blindness to superficial word repetition by adding a Stage 2 cross-encoder (`ms-marco-MiniLM-L6-v2`) that reads `(query, document)` pairs jointly, while demonstrating both the `K` recall bottleneck and the difference between relevance and factual truth.

```text
Word Vectors + Cosine (1.1) ──► Sentence Bi-Encoder Top-K (1.2) ──► Retrieve + Cross-Encoder Rerank (1.3)
      [Math Foundation]               [Fast Recall / Stage 1]            [High Precision / Stage 2]
```

---

## Quick Self-Check Questions

1. **Why does raw vector search on `model["king"] - model["man"] + model["woman"]` return `king` as the #1 match?**
   - Subtracting *man* and adding *woman* shifts the vector only slightly, so it remains closest to the starting point (`king`). `most_similar(positive=..., negative=...)` fixes this by excluding the input words from candidate results.
2. **Why do RAG systems use cosine similarity instead of subtracting vector coordinates (Euclidean distance)?**
   - Cosine similarity normalizes by vector length and measures only the **angle (direction)** between vectors. A short phrase and a long paragraph about the same topic point in the same direction even if their lengths differ.
3. **How can semantic search retrieve *"Bananas are a great source of potassium."* for the query `"fruit and nutrition"` with zero overlapping words?**
   - A sentence-embedding model (`all-MiniLM-L6-v2`) maps both texts into nearby regions of 384-dimensional meaning space, giving them a high cosine similarity despite having no shared keywords.
4. **Why not skip the bi-encoder and run a cross-encoder on all 1,000,000 documents directly?**
   - A cross-encoder must run a full model forward pass on every `(query, document)` pair at query time because nothing can be pre-computed. A bi-encoder pre-computes document vectors once so Stage 1 search takes milliseconds, leaving only `K` candidates for the cross-encoder.
5. **What does it mean if a cross-encoder outputs a negative score like `-2.4`?**
   - Cross-encoder outputs (such as from `ms-marco-MiniLM-L6-v2`) are raw relevance scores, not probabilities bounded between `0` and `1`. Negative scores are normal; only the relative ranking order (higher = more relevant) matters.
6. **In Exercise 1.3, why didn't the cross-encoder sink the false sentence *"COVID-19 has the following symptom: Experiencing memory loss..."* to the bottom?**
   - Because a reranker judges **relevance** (topic + answer shape), not **factual truth**. Preventing misinformation in RAG requires curating trusted source documents in the knowledge base.
7. **If you set `K = 2` in Stage 1, can Stage 2 reranking still find the best document in your corpus?**
   - Only if Stage 1 already placed that document inside the top 2. A reranker can only re-order the candidates it receives, which is why real systems retrieve a wider pool (e.g., `K = 20–50`) and rerank down to the top `3–5`.
