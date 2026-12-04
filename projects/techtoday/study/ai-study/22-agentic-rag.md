<!--
Source: 22-agentic-rag.html
Title: 22. Agentic RAG (CrewAI) | AI Study | TechToday
Description: Moving from plain RAG to multi-agent retrieval with CrewAI agents, tasks, custom tools, and local DeepSeek runs.
-->

# 22. Agentic RAG — Revision Guide

**Overview:** This guide distills how to build a multi-agent **Retrieval-Augmented Generation (RAG)** system using **CrewAI** and **DeepSeek** (via OpenRouter in the cloud or Ollama locally). Starting from plain RAG, it builds up to an agentic team that routes questions between a private PDF and the live web, checks its own answers for relevance and hallucinations, and falls back to web search whenever a check fails.

## Table of Contents

1. [Big Picture: End-to-End Architecture](#1-big-picture-end-to-end-architecture)
2. [Why RAG Exists](#2-why-rag-exists)
3. [Traditional RAG: Two-Phase Pipeline](#3-traditional-rag-two-phase-pipeline)
4. [Where Plain RAG Struggles vs. Agentic RAG](#4-where-plain-rag-struggles-vs-agentic-rag)
5. [The Agentic RAG Team: Agents, Tools & Dual-LLM Design](#5-the-agentic-rag-team-agents-tools-dual-llm-design)
6. [Tracing a Question End to End](#6-tracing-a-question-end-to-end)
7. [Real-World Use Cases & When to Choose Agentic RAG](#7-real-world-use-cases-when-to-choose-agentic-rag)
8. [CrewAI Core Primitives & Prompt Engineering](#8-crewai-core-primitives-prompt-engineering)
9. [System Modules & Architecture Decisions](#9-system-modules-architecture-decisions)
10. [Toolbox, Local Execution & Production Deployment](#10-toolbox-local-execution-production-deployment)
11. [Troubleshooting, Pitfalls & Quick Reference](#11-troubleshooting-pitfalls-quick-reference)
12. [How All Building Blocks Connect](#12-how-all-building-blocks-connect)
13. [Quick Self-Check Questions](#13-quick-self-check-questions)
---

<a id="1-big-picture-end-to-end-architecture"></a>

## 1. Big Picture: End-to-End Architecture

Think of the system as a **metro network**. A user's question enters at the **Router** junction and takes either the **library line** (the private PDF) or the **web line** (the live internet). Two inspectors (the graders) audit the retrieved answer before it reaches the user. If either check fails, a **fallback line** triggers a fresh web search.

```mermaid
flowchart TD
    Q["User question"] --> R{"Router agent - PDF or web?"}
    R -->|"vectorstore"| RET1["Retriever agent - calls rag_tool"]
    R -->|"websearch"| RET2["Retriever agent - calls web_search_tool"]
    RET1 --> RAG["RAG tool - ChromaDB top-4 chunks + fast Groq LLM"]
    RET2 --> WEB["Web search tool - Tavily top-3 results"]
    RAG -->|"NOT_FOUND_IN_DOCUMENT"| WEB
    RAG --> AG{"Answer Grader - relevant? yes/no"}
    WEB --> AG
    AG --> HG{"Hallucination Grader - grounded? yes/no"}
    HG --> GEN["Answer Generator"]
    GEN -->|"both yes: polish answer"| FINAL["Final answer"]
    GEN -->|"any no: fresh web search"| WEB2["web_search_tool"]
    WEB2 --> FINAL
```

- **System footprint:** 5 specialist agents, 5 sequential tasks, 2 tools (`rag_tool` and `web_search_tool`), and 2 LLMs (a reasoning orchestrator + a fast RAG summarizer) running inside one CrewAI **Crew**.

<!-- diagram:m22-d1 -->
**Figure 1: Query Routing, Dual-Tool Retrieval & Grader Hub — METRO NETWORK HUB**

*The Router dispatches questions semantically between the local ChromaDB PDF index and live Tavily web search, while Answer and Hallucination Graders audit relevance and faithfulness before synthesis or web fallback.*

```mermaid
flowchart LR
    E["Query + PDF_TOPIC"] --> H["Router & Retriever"]
    H --> B0["rag_tool (Library)"]
    B0 --> S["Answer Generator"]
    H --> B1["web_search_tool"]
    B1 --> S["Answer Generator"]
    H --> B2["Dual Grader Audit"]
    B2 --> S["Answer Generator"]
    S -.->|"NOT_FOUND or Grader 'no' → Fresh Web Fallback"| H
```
<!-- /diagram:m22-d1 -->

---

### Code Reference

**Main** (`agentic-rag-code/main.py`)

```python
import os
import sys
import time
import urllib.request
from datetime import datetime

from crewai import Crew, Process

import config
from agents import (
    create_answer_generator_agent,
    create_answer_grader_agent,
    create_hallucination_grader_agent,
    create_retriever_agent,
    create_router_agent,
)
from llms import clean_text
from tasks import (
    create_answer_task,
    create_grader_task,
    create_hallucination_task,
    create_retriever_task,
    create_router_task,
)
from tools import create_rag_tool, web_search_tool

DEFAULT_QUESTION = "What is the self-attention mechanism in Transformers?"


def download_pdf(url: str, save_path: str) -> None:
    """Download the PDF only if we don't already have it."""
    # Idempotent cache check: avoids re-downloading and re-indexing the PDF on every run
    if os.path.exists(save_path):
        print(f"PDF already present: {save_path}")
        return
    os.makedirs(os.path.dirname(save_path) or ".", exist_ok=True)
    print(f"Downloading PDF from {url} ...")
    # arXiv and several academic hosts reject default Python urllib User-Agents with 403
    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(request, timeout=60) as response, open(save_path, "wb") as f:
        f.write(response.read())
    print(f"Saved to {save_path}")


def build_crew() -> Crew:
    # ---- 1. TOOLS ---------------------------------------------------------
    # Build (or load from disk) the local vector index before wiring agents so the
    # Retriever agent can invoke it as a CrewAI tool during execution.
    rag_tool = create_rag_tool(config.PDF_PATH)  # builds the vector DB (indexing)

    # ---- 2. AGENTS --------------------------------------------------------
    # Five single-responsibility agents separate routing, retrieval, relevance grading,
    # hallucination checking, and final synthesis so each step can be audited independently.
    router = create_router_agent()
    retriever = create_retriever_agent()
    grader = create_answer_grader_agent()
    hallucination_grader = create_hallucination_grader_agent()
    answer_generator = create_answer_generator_agent()

    # ---- 3. TASKS (each one can read the output of the ones before it) ----
    # Explicit `context` dependencies form a deterministic pipeline:
    # Router decides PDF vs. web -> Retriever fetches evidence using the chosen tool ->
    # Grader checks chunk relevance -> Hallucination Grader verifies faithfulness against
    # both the retrieved context and the grader's verdict before final answer synthesis.
    router_task = create_router_task(router)
    # -> Task output: "vectorstore" | "websearch"  (here -> "vectorstore")
    retriever_task = create_retriever_task(retriever, router_task, rag_tool, web_search_tool)
    # -> Task output: "SOURCE: document\n..." + 4 retrieved PDF chunks
    grader_task = create_grader_task(grader, retriever_task)
    # -> Task output: "yes" | "no"  (here -> "yes", chunks define self-attention)
    hallucination_task = create_hallucination_task(hallucination_grader, retriever_task, grader_task)
    # -> Task output: "yes" | "no"  (here -> "yes", claims grounded in chunks)
# ... (see full file: main.py)
```

**Sample Output:**

```text
$ python main.py "What is the self-attention mechanism in Transformers?"
PDF already present: data/attention_is_all_you_need.pdf
[Router Agent]       Decision: vectorstore (question matches Transformer paper scope)
[Retriever Agent]    Called rag_tool -> retrieved 4 relevant chunks from PDF
[Answer Grader]      Verdict: YES (chunks directly define scaled dot-product self-attention)
[Hallucination Check] Verdict: YES (every claim is grounded in retrieved chunks)

======================================================================
QUESTION : What is the self-attention mechanism in Transformers?
ANSWER   : Self-attention relates different positions of a single sequence
           to compute a representation of the sequence. For each token,
           the model projects its embedding into Query (Q), Key (K), and
           Value (V) vectors, computes scaled dot products QK^T / sqrt(d_k),
           applies softmax to obtain attention weights, and produces a
           weighted sum of the Values.
ROUTE    : vectorstore
TIME     : 8.4 seconds  (5 agent steps)
======================================================================
```

---

<a id="2-why-rag-exists"></a>

## 2. Why RAG Exists

### Concept
An LLM trained on public text knows broad domains (finance, Python, Transformers) but has **never seen your private documents** (internal reports, HR policies, contracts, class notes). When asked about private material, it either refuses or **hallucinates**—confidently inventing plausible-sounding falsehoods.

**RAG (Retrieval-Augmented Generation)** solves this without retraining or fine-tuning. Read the acronym backwards:
1. **Generation:** The LLM writes an answer.
2. **Augmented:** First, we inject relevant external context into its prompt.
3. **Retrieval:** That context is fetched dynamically from our own document store.

### Key Mental Models
- **Open-book exam:** The LLM already knows how to reason and write, but performs far better when handed the textbook opened to the exact right page.
- **Why not paste the entire PDF into the prompt?** Long documents (hundreds of pages) are slow, expensive, noisy, and often exceed the model's context window. RAG sends only the few most relevant excerpts.

---

---

<a id="3-traditional-rag-two-phase-pipeline"></a>

## 3. Traditional RAG: Two-Phase Pipeline

### Concept
Plain RAG splits into two phases: **index the library once**, then **retrieve and generate** for every incoming question.

```mermaid
flowchart LR
    subgraph P1["Phase 1: Indexing (done once)"]
        L["1. Load PDF"] --> S["2. Split into chunks"] --> E["3. Embed text to vectors"] --> ST["4. Store in vector DB (ChromaDB)"]
    end
    subgraph P2["Phase 2: Retrieval + Generation (every question)"]
        Q["Question"] --> QE["Embed question (same model)"] --> TK["Top-k similar chunks (k = 4)"] --> LLM["LLM: question + chunks"] --> ANS["Answer"]
    end
    ST -.->|"search"| TK
```

### Phase 1: Indexing (Done Once)
1. **Load:** Ingest documents (PDFs, Word files, web pages, text). This project uses *Attention Is All You Need* (the original Transformer paper).
2. **Split into chunks:** Break text into small pieces (roughly **1,000–2,000 characters**) with **overlap** between neighboring chunks so sentences cut across boundaries are not lost.
3. **Embed (text to numbers):** Pass each chunk through an embedding model (`BAAI/bge-small-en-v1.5`, producing **384 numbers per chunk**). Texts with similar meaning map to nearby vectors even when phrased differently (e.g., "How do I cancel my order?" and "Steps to stop a purchase"). This enables **semantic search**—searching by meaning rather than exact keywords.
4. **Store in a vector database:** Save each vector alongside its original text in **ChromaDB**, which persists locally to disk so indexing only runs once.

### Phase 2: Retrieval + Generation (Per Question)
1. **Embed the question** using the **exact same embedding model**.
2. **Similarity search:** Query ChromaDB for the **top-k** closest chunks (`TOP_K=4`).
3. **Prompt & generate:** Pass the question and retrieved chunks to the LLM to synthesize an answer.

### Trade-Offs & Pitfalls
- **Chunk size trade-off:** Smaller chunks yield sharper retrieval precision but carry less surrounding context; larger chunks carry more context but introduce more noise.
- **Unbreakable embedding rule:** Always embed documents and queries with the **same embedding model**. Different models produce incompatible vector spaces, making similarity distances meaningless.
- **Why a vector DB instead of SQL?** Text is broken into tokens and represented as high-dimensional vectors (384 numbers per chunk here). SQL excels at exact lookups ("find customer 42") but is poorly suited for finding the 4 nearest neighbors in 384-dimensional space; vector databases are purpose-built and indexed for similarity search.
- **Bridge to Agentic RAG:** In the agentic architecture, this entire traditional RAG pipeline is wrapped inside a single callable tool (`rag_tool`).

---

### Code Reference

**Step1 Plain Rag** (`agentic-rag-code/step1_plain_rag.py`)

```python
import sys
import time

import config
from llms import clean_text, get_rag_llm
from main import download_pdf
from tools import RAG_PROMPT, create_pdf_search_tool


def plain_rag(question: str) -> str:
    # 1. INDEXING (only slow the first time; the vectors are saved on disk)
    # Reuses the persisted Chroma/embedding store so repeated queries skip chunking & embedding.
    library = create_pdf_search_tool(config.PDF_PATH)

    # 2. RETRIEVAL: get the top-k most similar chunks
    # Plain RAG always searches the local PDF blindly—there is no Router to detect out-of-scope
    # questions and no Grader to discard irrelevant chunks before generation.
    chunks = library.run(query=question)
    # -> "3.2.2 Multi-Head Attention\nInstead of performing a single attention..." (top-4)
    print("\n----- CHUNKS FOUND (first 600 characters) -----")
    print(chunks[:600], "...")

    # 3. GENERATION: one LLM call with question + chunks
    # Uses the fast RAG helper LLM (e.g. Groq) and strips any <think>...</think> reasoning tags
    # via clean_text() so downstream checks like "NOT_FOUND_IN_DOCUMENT" match reliably.
    llm = get_rag_llm()
    answer = clean_text(llm.call(RAG_PROMPT.format(context=chunks, question=question)))
    # -> "Multi-head attention linearly projects queries, keys, and values h times..."
    return answer


if __name__ == "__main__":
    # Fail fast before downloading or indexing if Groq mode is selected without credentials
    if config.RAG_LLM_MODE == "groq" and not config.GROQ_API_KEY:
        sys.exit("GROQ_API_KEY is empty. Add it to .env, or set RAG_LLM_MODE=same.")

    question = " ".join(sys.argv[1:]).strip() or "What is multi-head attention?"
    download_pdf(config.PDF_URL, config.PDF_PATH)

    start = time.time()
    answer = plain_rag(question)
    print("\n" + "=" * 70)
    print("QUESTION :", question)
    print("ANSWER   :", answer)
    print(f"TIME     : {time.time() - start:.1f} seconds  (1 LLM call)")
    print("=" * 70)
    # Sentinel string instructed by RAG_PROMPT when retrieved chunks do not contain the answer;
    # demonstrates the exact limitation that Agentic RAG (main.py) solves via web-search fallback.
    if "NOT_FOUND_IN_DOCUMENT" in answer:
        print("Plain RAG had nowhere else to look. Agentic RAG (main.py) would\n"
              "route this question to the web instead.")
```

**Sample Output:**

```text
$ python step1_plain_rag.py "What is multi-head attention?"
PDF already present: data/attention_is_all_you_need.pdf

----- CHUNKS FOUND (first 600 characters) -----
3.2.2 Multi-Head Attention
Instead of performing a single attention function with d_model-dimensional keys,
values and queries, we found it beneficial to linearly project the queries, keys
and values h times with different, learned linear projections to d_k, d_k and d_v
dimensions, respectively. On each of these projected versions of queries, keys and
values we then perform the attention function in parallel, yielding d_v-dimensional
output values. These are concatenated and once again projected, resulting in the
final values... ...

======================================================================
QUESTION : What is multi-head attention?
ANSWER   : Multi-head attention linearly projects queries, keys, and values
           h times in parallel (h = 8 in the paper), runs scaled dot-product
           attention on each projection so the model can attend to different
           representation subspaces simultaneously, then concatenates and
           projects the outputs back to d_model dimensions.
TIME     : 1.3 seconds  (1 LLM call)
======================================================================
```

---

<a id="4-where-plain-rag-struggles-vs-agentic-rag"></a>

## 4. Where Plain RAG Struggles vs. Agentic RAG

### Concept
Plain RAG executes the **same fixed pipeline on every query**, even when that path makes no sense. In the baseline script (`step1_plain_rag.py`), a single LLM call answers PDF questions well ("What is multi-head attention?") but hits a dead end (`NOT_FOUND_IN_DOCUMENT`) on live questions ("What is the weather in Delhi today?") because it has nowhere else to look.

### Four Failure Modes of Plain RAG
1. **Retrieval misses:** The top-k chunks are only loosely related, causing the LLM to answer from the wrong material.
2. **Blind document lookup:** Every query—even live weather or news—still searches the static PDF and produces a poor or empty answer.
3. **Residual hallucination:** RAG drastically reduces fabrication, yet the LLM can still sneak in facts unsupported by the retrieved chunks.
4. **Zero verification:** The generated answer goes straight to the user with no quality gate.

### Key Mental Models
- **Fixed bus route vs. metro network:** Plain RAG is a bus locked to one route. Agentic RAG is a metro system where a station controller (**Router**) picks the right line and inspectors (**Graders**) verify the train before it reaches the final station.

```mermaid
flowchart LR
    subgraph PLAIN["Plain RAG: fixed bus route"]
        A1["Question"] --> A2["Search PDF"] --> A3["LLM"] --> A4["Answer, unchecked"]
    end
    subgraph AGENTIC["Agentic RAG: metro with controller"]
        B1["Question"] --> B2{"Router"}
        B2 --> B3["PDF"]
        B2 --> B4["Web"]
        B3 --> B5["Graders check"]
        B4 --> B5
        B5 --> B6["Checked answer"]
    end
```

---

<!-- diagram:m22-d2 -->
**Figure 2: Plain Fixed-Route RAG vs. Self-Correcting Agentic RAG — ARCHITECTURE CONTRAST**

*Plain RAG forces every query down one blind PDF lookup without verification, whereas Agentic RAG dynamically routes across private and live sources and enforces two independent quality gates.*

```mermaid
flowchart TD
    subgraph TOP["PLAIN RAG (FIXED BUS ROUTE)  •  1 LLM Call, ~1.3s, Zero Routing or Verification"]
        direction LR
        T0["Any User Query"]
        T1["Blind PDF Lookup"]
        T2["Single LLM Pass"]
        T3["Unchecked Output"]
        T0 --> T1
        T1 --> T2
        T2 --> T3
    end
    subgraph BOT["AGENTIC RAG (METRO NETWORK)  •  5 CrewAI Agents, Dual LLMs & Self-Correction"]
        direction LR
        B0["Semantic Router"]
        B1["Dual-Tool Retrieve"]
        B2["Relevance + Ground"]
        B3["Verified Synthesis"]
        B0 --> B1
        B1 --> B2
        B2 --> B3
    end
    T1 -.->|"Wrapped as Callable @tool('rag_tool')"| B1
```
<!-- /diagram:m22-d2 -->

---

<a id="5-the-agentic-rag-team-agents-tools-dual-llm-design"></a>

## 5. The Agentic RAG Team: Agents, Tools & Dual-LLM Design

### Concept
An **agent** is an LLM given a specific **role**, a **goal**, and permission to use **tools**. Instead of one monolithic prompt, the work is divided across **five narrow specialists**, **two tools**, and **two LLMs**.

### The Five Specialist Agents
1. **Router** *(Hospital reception desk)*: Decides whether the answer lives in the PDF or on the internet. Outputs `vectorstore` or `websearch`.
2. **Retriever** *(Librarian)*: Calls the tool chosen by the Router and brings back the retrieved answer along with raw supporting evidence.
3. **Answer Grader** *(Teacher: "Did you answer what was asked?")*: Filters out irrelevant retrievals by checking whether the answer addresses the question. Outputs `yes` or `no`.
4. **Hallucination Grader** *(Auditor: "Show me the receipt")*: Checks whether every important claim is supported by the retrieved source text. Outputs `yes` (grounded/safe) or `no`.
5. **Answer Generator** *(News anchor)*: If both checks pass, polishes the answer into a concise final response. If either fails, runs a fresh web search and answers from those results.

### The Two Tools
1. **`rag_tool`:** Wraps the entire traditional RAG pipeline (ChromaDB retrieval + fast LLM synthesis) into one function.
2. **`web_search_tool`:** Queries the live web via Tavily and returns the top 3 clean text results.
- **Extensibility:** Because tools are plain functions, you can easily plug in a SQL database, a graph database for customer relationships, a calculator, or internal company APIs later.

### The Dual-LLM Architecture
1. **Main LLM (DeepSeek via OpenRouter):** Powers all five agents and orchestrates routing, tool use, grading, and final synthesis. Reasoning strength matters most here.
2. **RAG LLM (Fast model on Groq):** Lives exclusively inside `rag_tool` to turn retrieved chunks into a concise draft answer. Because summarization sits mid-flow, ultra-low latency keeps the overall run snappy.

```mermaid
flowchart TD
    MAIN["Main LLM: DeepSeek via OpenRouter"] --> AG1["Router"]
    MAIN --> AG2["Retriever"]
    MAIN --> AG3["Answer Grader"]
    MAIN --> AG4["Hallucination Grader"]
    MAIN --> AG5["Answer Generator"]
    AG2 --> T1["rag_tool"]
    AG2 --> T2["web_search_tool"]
    AG5 --> T2
    FAST["RAG LLM: fast Groq model"] --> T1
```

### Trade-Offs & Pitfalls
- **Core trade-off:** Moving from a hard-coded pipeline to runtime LLM routing and double verification trades **latency and cost** for **smarter routing and significantly fewer wrong answers**.

---

### Code Reference

**Step0 Simulate Flow** (`agentic-rag-code/step0_simulate_flow.py`)

```python
import math
import re
from collections import Counter

# ---------------------------------------------------------------------------
# Our tiny "private PDF" (in real life this is a long document)
# ---------------------------------------------------------------------------
# Five short paragraphs simulate a multi-page technical document so you can trace
# chunking, vector similarity, routing, and grading without any API keys or downloads.
DOCUMENT = """
The Transformer is a neural network architecture based entirely on attention.
It removes recurrence and convolutions completely, so it trains much faster.

Self-attention lets each word in a sentence look at every other word and decide
how much attention to pay to it. This is how the model understands context.

Attention uses three vectors for every word: a query, a key and a value.
The score between two words is the dot product of the query and the key,
scaled and passed through a softmax.

Multi-head attention runs several attention operations in parallel so the model
can focus on different kinds of relationships at the same time.

Transformers have no recurrence, so positional encodings are added to the
input embeddings to tell the model the order of the words.
"""

# Fake "internet" for the web search tool — simulates an external fallback source
# used when the Router decides a query is outside the private PDF's scope.
FAKE_WEB = {
    "weather": "Web result: Today in Bengaluru it is 24 degrees C with light rain.",
    "cricket": "Web result: India won yesterday's match by 6 wickets.",
    "multi-head": "Web result: Multi-head attention splits attention into several "
                  "'heads' that each learn a different relationship, then joins them.",
}

# Filtering high-frequency function words prevents bag-of-words cosine similarity
# from scoring unrelated paragraphs highly just because both contain "the" or "is".
STOP_WORDS = set("the a an is of to and in it its for on what how does do are with by "
                 "that this be at as from can each every".split())


def words(text: str) -> list[str]:
    """Lower-case, drop common words, and cut a plural 's' (transformers -> transformer)."""
    out = []
    for w in re.findall(r"[a-z]+", text.lower()):
        if w in STOP_WORDS:
            continue
        # Lightweight stemming: strip trailing 's' (avoiding words like 'loss' or 'pass')
        # so singular queries match plural document terms in our zero-dependency retriever.
        if len(w) > 3 and w.endswith("s") and not w.endswith("ss"):
            w = w[:-1]
        out.append(w)
    return out
    # -> e.g. words("How does self-attention work?") -> ["self", "attention", "work"]


# ---------------------------------------------------------------------------
# INDEXING: split -> embed -> store   (done once)
# ---------------------------------------------------------------------------
def split_into_chunks(text: str) -> list[str]:
    """Simplest chunking strategy: one paragraph = one chunk."""
    # Splitting on blank lines preserves semantic boundaries; normalizing internal
    # whitespace makes each chunk clean for display and token counting.
    paragraphs = text.strip().split("\n\n")
    # -> 5 raw paragraph strings from DOCUMENT
    return [" ".join(p.split()) for p in paragraphs if p.strip()]
    # -> ["The Transformer is a neural network architecture...",
    #     "Self-attention lets each word in a sentence...", ... (5 chunks total)]


# ... (see full file: step0_simulate_flow.py)
```

**Sample Output:**

```text
$ python step0_simulate_flow.py
Indexed 5 chunks from DOCUMENT.

--- Question 1: "How does self-attention work?" ---
[Router]        -> vectorstore (domain keywords matched)
[Retriever]     -> top chunk (score=0.58): "Self-attention lets each word in a sentence..."
[Grader]        -> RELEVANT (term overlap >= threshold)
[Hallucination] -> GROUNDED (answer uses only retrieved chunk)
[Final Answer]  -> Self-attention lets each word in a sentence look at every other word...

--- Question 2: "What is the weather in Bengaluru today?" ---
[Router]        -> web_search (out of PDF scope)
[Retriever]     -> Web result: Today in Bengaluru it is 24 degrees C with light rain.
[Grader]        -> RELEVANT
[Final Answer]  -> Today in Bengaluru it is 24 degrees C with light rain.
```

---

<a id="6-tracing-a-question-end-to-end"></a>

## 6. Tracing a Question End to End

### Concept
Execution works like a **relay race**: each agent runs one lap and hands its structured output (the baton) to the next agent.

### Path A — Library Line ("What is self-attention?")

```mermaid
sequenceDiagram
    participant U as User
    participant R as Router
    participant RT as Retriever
    participant T as rag_tool
    participant AG as Answer Grader
    participant HG as Hallucination Grader
    participant G as Answer Generator
    U->>R: question + PDF_TOPIC note
    R->>RT: vectorstore
    RT->>T: rag_tool with the question
    T-->>RT: answer + 4 chunks
    RT->>AG: SOURCE document, answer + chunks
    AG->>HG: yes, relevant
    HG->>G: yes, grounded
    G->>U: clean short final answer
```

1. **Router** compares the question against the one-line `PDF_TOPIC` description and outputs `vectorstore`.
2. **Retriever** calls `rag_tool` with the full question and returns `SOURCE: document`, the draft answer, and the 4 source chunks.
3. **Answer Grader** outputs `yes` (on topic).
4. **Hallucination Grader** inspects the draft answer against the 4 chunks and outputs `yes` (every claim traces to a chunk).
5. **Answer Generator** polishes the draft into a clean final answer with **no mention of routing or grading**.

### Path B — Web Line ("Who won yesterday's cricket match?")
1. **Router** outputs `websearch` (a static research paper cannot know yesterday's score).
2. **Retriever** calls `web_search_tool` and returns `SOURCE: web` plus the top 3 web results (titles, links, snippets).
3. Both graders pass, and **Answer Generator** writes a concise answer from the web results.

### Path C — Failure / Fallback Line (Hallucination Caught)
1. **Router** selects `vectorstore`, and **Retriever** fetches good chunks, but the draft RAG answer invents a date not present in the chunks.
2. **Answer Grader** outputs `yes` (it is on topic), but **Hallucination Grader** outputs `no` (the date lacks evidence).
3. **Answer Generator** sees a `no`, rejects the untrusted draft, runs a **fresh web search**, and builds the final answer from the web results.

### Cost & Performance Comparison (Per Question)
1. **LLM calls:** Plain RAG makes **1** call; Agentic RAG makes **~7–8** calls (5 agents, tool calls, and the inner RAG LLM).
2. **Latency:** Plain RAG takes a few seconds; Agentic RAG takes **~15–30 seconds** on fast cloud providers, or **several minutes** on slow free tiers (up to ~10 minutes worst case) or local Ollama.
3. **Monetary cost:** Plain RAG is practically zero; Agentic RAG on DeepSeek V4 Flash is **well under ₹1 per question**.
4. **Live knowledge:** Plain RAG has none; Agentic RAG supports live queries via web search.
5. **Self-checks:** Plain RAG has none; Agentic RAG runs **two independent checks** (relevance + grounding).

---

---

<a id="7-real-world-use-cases-when-to-choose-agentic-rag"></a>

## 7. Real-World Use Cases & When to Choose Agentic RAG

### Concept
Across industries, the architecture repeats the same split: **private documents** on the library line, **live/external data** on the web or API line, and **graders** wherever mistakes carry real risk.

### Production Patterns
1. **Bank customer support:**
   - *Library line:* Loan, FD, and credit-card policies plus fee schedules.
   - *Live line:* Current repo rate news or active offers (web or bank API).
   - *Why checks matter:* A fabricated foreclosure penalty triggers customer complaints and regulatory fines (e.g., "FD closed after 8 months: penalty?").
2. **Hospital help desk:**
   - *Library line:* Visiting rules, admission checklists, insurance/cashless policies.
   - *Live line:* Real-time doctor availability via an appointment system tool.
   - *Why checks matter:* A hallucinated fasting instruction can directly harm a patient (e.g., "Documents for cashless admission?").

### Decision Guide: Plain RAG vs. Agentic RAG

```mermaid
flowchart TD
    S["New Q&A project"] --> A{"Need live data, API or web?"}
    A -->|"Yes"| AG["Agentic RAG"]
    A -->|"No"| B{"Mistakes costly? money, health, legal"}
    B -->|"Yes"| AG
    B -->|"No"| C{"Need reply in 1-2 s at near-zero cost?"}
    C -->|"Yes"| PR["Plain RAG"]
    C -->|"No, extra seconds OK"| AG
```

- **Start simple:** Build plain RAG first, measure its actual failure modes on real queries, and add routing or grading only for the failures you observe.

---

---

<a id="8-crewai-core-primitives-prompt-engineering"></a>

## 8. CrewAI Core Primitives & Prompt Engineering

### Concept
Four primitives make any CrewAI codebase readable:
1. **Agent** *(Employee)* — **Who** does the work. Configured with `role` (job title), `goal` (success criteria), `backstory` (persona and reasoning style), `llm` (brain), `allow_delegation=False` (no handing off work), `max_iter=5` (loop safety brake), and `verbose=True` (observable thought trace).
2. **Task** *(To-do list item)* — **What** gets done. Configured with `description` (instructions with `{question}` placeholder), `expected_output` (exact output shape), `agent` (assignee), `context` (earlier tasks whose outputs it can read), and `tools`.
3. **Tool** *(Equipment like a phone or library card)* — **With what** the agent acts (a Python function plus a clear docstring).
4. **Crew** *(The team + work order)* — **How** everything runs together.

```mermaid
flowchart LR
    CREW["Crew - agents + tasks + process"] --> TASK["Task - description, expected_output, agent, context, tools"]
    TASK -->|"assigned to"| AGENT["Agent - role, goal, backstory, llm"]
    TASK -->|"may use"| TOOL["Tool - Python function + docstring"]
    AGENT -->|"calls"| TOOL
    TOOL --> EXT["PDF, web, API"]
```

### Prompt Engineering Is the Real Work
Agent backstories and task descriptions **are prompts**, refined through testing. Real-world fixes from this project:
1. **Keyword-matching Router:** Router matched surface words instead of intent → *Fix:* Instruct it to route based on the **semantic meaning** of the question, not keyword matching.
2. **Chatty Graders:** Graders wrote long explanations that confused downstream agents → *Fix:* Enforce **exactly one word: `yes` or `no`**, with no explanation or punctuation.
3. **Process-leaking Generator:** Final answer narrated how it routed and graded → *Fix:* Instruct it to output **only the answer**, never how it was found.

- **Debugging rule of thumb:** When an agent misbehaves, **read its terminal trace and tighten its `backstory`, `description`, or `expected_output` before rewriting code**.

### Core Terms
1. **Inference:** Running a trained model to generate an output.
2. **Token:** A small chunk of text (often part of a word) used to measure pricing and context limits.
3. **Tool calling (function calling):** An LLM's ability to emit a structured request to run a specific function with specific arguments.

---

---

<a id="9-system-modules-architecture-decisions"></a>

## 9. System Modules & Architecture Decisions

The project separates concerns across six clean modules (`config.py`, `llms.py`, `tools.py`, `agents.py`, `tasks.py`, `main.py`).

### A. Configuration & Brains (`config.py` and `llms.py`)
1. **Three-way brain switch (`LLM_MODE`):**
   - `openrouter` *(default)*: Runs **DeepSeek V4 Flash** in the cloud. Pay-as-you-go (a small credit lasts long), good speed; best for learning the real DeepSeek setup.
   - `groq`: Runs a fast open model on Groq (not DeepSeek). Free tier, very fast; best for zero-cost practice.
   - `ollama`: Runs **DeepSeek-R1 8B** locally on your laptop. Free and private, slower on CPU-only laptops (needs **~8 GB free RAM**).
2. **RAG brain switch (`RAG_LLM_MODE`):** Set to `groq` for fast cloud summarization, or `same` to reuse the main LLM without needing a Groq key.
3. **Tool-calling requirement:** The main model **must support function calling** so the Retriever and Answer Generator can invoke tools.
4. **Settings beat hard-coding:** Model providers frequently retire endpoints (for example, **Groq stopped serving DeepSeek models in October 2025**, and OpenRouter had no free DeepSeek tier at the time of writing). Keeping every model ID in `.env` allows instant swaps without touching code.
5. **Routing hint (`PDF_TOPIC`):** A one-line summary of the PDF. **The Router never opens the PDF**—it makes an educated guess from `PDF_TOPIC` + the question. Always update `PDF_TOPIC` when swapping PDFs.
6. **Safety limits:** `TOP_K=4` (PDF chunks), `WEB_RESULTS=3` (Tavily results), and `MAX_RPM=10` (team-wide rate governor to respect strict free-tier limits).
7. **Universal connector & caching (`llms.py`):**
   - CrewAI's `LLM(...)` uses the prefix before the first slash (`openrouter/...`, `ollama/...`, `openai/...`) to select the provider.
   - Low temperatures (`temperature=0.1` for main, `temperature=0.0` for Groq) keep routing and grading deterministic.
   - `@lru_cache(maxsize=1)` instantiates the brain once and shares it across all five agents.
   - `clean_text()` strips `<think>...</think>` reasoning blocks emitted by models like DeepSeek-R1 so downstream agents only see the clean answer.

### B. Hands of the Agents (`tools.py`)
1. **Isolated vector shelves (`create_pdf_search_tool`):** Uses CrewAI's `PDFSearchTool` for loading, chunking, local `sentence-transformer` embedding (~130 MB one-time Hugging Face download), and ChromaDB persistence. Each `collection_name` is built from `<pdf stem>_<embedding model>` (sanitized and truncated to 60 characters) so switching PDFs or embedding models never mixes incompatible vectors.
2. **RAG tool flow (`create_rag_tool`):**

```mermaid
flowchart TD
    C["rag_tool(question)"] --> A["Step A: pdf_search.run(query)"]
    A --> B{"Chunks empty or 'No relevant content found'?"}
    B -->|"yes"| NF1["return NOT_FOUND_IN_DOCUMENT"]
    B -->|"no"| G["Step B: fast RAG LLM + RAG_PROMPT, then clean_text"]
    G --> D{"Answer says NOT_FOUND_IN_DOCUMENT?"}
    D -->|"yes"| NF2["return NOT_FOUND_IN_DOCUMENT"]
    D -->|"no"| OK["return ANSWER FROM DOCUMENT + CHUNKS USED"]
```

   - Decorated with `@tool("rag_tool")`. **The docstring is an instruction to the LLM, not decoration**—it tells the agent when and how to call the tool.
   - `RAG_PROMPT` enforces strict grounding: use ONLY the context, answer in 3–6 clear sentences, or reply exactly `NOT_FOUND_IN_DOCUMENT`.
   - Returns **both the answer and the raw chunks**—the chunks act as receipts for the Hallucination Grader.
3. **Graceful web search (`web_search_tool`):** Calls Tavily (`max_results=3`) inside a `try/except` block. On failure (offline, bad key, quota hit), it returns `WEB_SEARCH_FAILED: <error>` instead of crashing the crew.
4. **Real-world tool-calling bug:** When an agent called `web_search_tool` with no arguments ("missing 1 required positional argument"), the fix was purely instructional: state in the docstring that input must be the user's full question, and repeat in the task description to pass `{question}`.

### C. Specialists & Task Wiring (`agents.py` and `tasks.py`)
- **Tools live on tasks, not agents**, so the same agent definition can be reused with different toolsets.
- **`max_iter=5`** caps think-and-act loops per agent to prevent runaway credit burn.
- **`context=[...]`** lets a task read earlier tasks' outputs without re-running them or inheriting their tools.

```mermaid
flowchart LR
    T1["router_task"] --> T2["retriever_task"]
    T2 --> T3["grader_task"]
    T3 --> T4["hallucination_task"]
    T4 --> T5["answer_task"]
    T2 -.->|"answer + evidence"| T4
    T2 -.->|"answer + evidence"| T5
    T3 -.->|"relevance grade"| T5
```
*Solid arrows show execution order; dashed arrows show additional task outputs passed via `context`.*

1. **Task 1 (`route` — Router):** Context: none. Tools: none. Output: exactly one word (`vectorstore` for doc topics even with different wording; `websearch` for live/real-time or out-of-scope topics).
2. **Task 2 (`retrieve` — Retriever):** Context: `[router_task]`. Tools: `[rag_tool, web_search_tool]`. Output: `SOURCE: document` or `SOURCE: web`, the answer, and supporting text copied verbatim. If `rag_tool` returns `NOT_FOUND_IN_DOCUMENT`, it automatically retries on the web with the full question.
3. **Task 3 (`grade` — Answer Grader):** Context: `[retriever_task]`. Tools: none. Output: one word (`yes` if relevant, else `no`).
4. **Task 4 (`hallucination` — Hallucination Grader):** Context: `[retriever_task, grader_task]`. Tools: none. Output: one word (`yes` = **grounded/safe**, `no` = unsupported claims/invented numbers or names).
5. **Task 5 (`answer` — Answer Generator):** Context: `[retriever_task, grader_task, hallucination_task]`. Tools: `[web_search_tool]`. Output: clean 3–6 sentence answer. If both grades are `yes`, polish the retrieved answer; if either is `no`, run a fresh web search and answer from it.

- **Critical distinctions:**
  - **Relevance ≠ Grounding:** An answer can be on-topic yet fabricated, or factually grounded yet off-topic—hence two separate graders.
  - **Hallucination `yes` means SAFE:** `yes` means "grounded, no hallucination"—not "yes, there is a hallucination."

### D. Orchestration & Execution (`main.py`)
- `main.py` holds no intelligence; it assembles the crew and starts execution.
- **Fail-fast validation:** `config.check_keys()` runs before any expensive indexing or API calls.
- **Sequential execution:** `Process.sequential` runs the 5 tasks in order (simple and debuggable), governed by `max_rpm=config.MAX_RPM`.
- **Journey telemetry:** After `crew.kickoff(inputs={"question": ...})`, every task's output remains accessible, allowing a single summary line (`route=... relevant=... grounded=... time=...s`).
- **Modes of running:** Keyless dry-run simulation (`step0_simulate_flow.py` demonstrating a caught hallucination), single-question CLI runs, and persistent `--chat` mode (indexes the PDF once, then answers interactively until `exit`/`quit`).

<!-- diagram:m22-d3 -->
**Figure 3: CrewAI Sequential Task Context & Dual-LLM Execution Pipeline — CREWAI TASK WIRING**

*Five sequential CrewAI tasks pass explicit context=[...] outputs forward while isolating tools on Retriever and Answer Generator, pairing a tool-capable DeepSeek brain with a low-latency Groq RAG summarizer.*

```mermaid
flowchart LR
    S0["1. router_task: • Input: {question} · • Uses PDF_TOPIC hint"]
    S1["2. retriever_task: • Ctx: [router_task] · • Groq fast LLM in RAG"]
    S2["3. grader_task: • Ctx: [retriever] · • Answers question?"]
    S3["4. hallucination: • Ctx: [ret, grader] · • Verified vs chunks?"]
    S4["5. answer_task: • Ctx: [ret,grad,hal] · • Both yes -> polish"]
    S0 -->|"route"| S1
    S1 -->|"ans + chunks"| S2
    S2 -->|"yes / no"| S3
    S3 -->|"yes / no"| S4
```
<!-- /diagram:m22-d3 -->

---

### Code Reference

**Config** (`agentic-rag-code/config.py`)

```python
import os

from dotenv import load_dotenv

# Read the .env file and put every line into "environment variables".
# Loading once at import time ensures every module sees the same configuration
# without needing to pass keys or model names through function signatures.
load_dotenv()

# ---------------------------------------------------------------------------
# 1) API KEYS  (see the study guide for where to get each one)
# ---------------------------------------------------------------------------
OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY", "")  # DeepSeek in the cloud
GROQ_API_KEY = os.getenv("GROQ_API_KEY", "")              # very fast cloud models
TAVILY_API_KEY = os.getenv("TAVILY_API_KEY", "")          # web search

# ---------------------------------------------------------------------------
# 2) WHICH "BRAIN" DO THE 5 AGENTS USE?
#    "openrouter" -> DeepSeek in the cloud (default). Pay-as-you-go, but a
#                    question costs a tiny fraction of a rupee.
#    "groq"       -> a fast open model on Groq's free tier (not DeepSeek).
#                    Good for practising without any payment.
#    "ollama"     -> DeepSeek running on your own laptop. Free and private,
#                    but slow, and needs about 8 GB of free RAM.
# ---------------------------------------------------------------------------
# Normalizing with .strip().lower() prevents subtle .env bugs like trailing spaces or "GROQ".
LLM_MODE = os.getenv("LLM_MODE", "openrouter").strip().lower()

# DeepSeek model on OpenRouter. It must support "tools" (function calling),
# because our Retriever agent calls tools. Check openrouter.ai/models.
OPENROUTER_MODEL = os.getenv("OPENROUTER_MODEL", "deepseek/deepseek-v4-flash")

# DeepSeek on your laptop via Ollama  (run:  ollama pull deepseek-r1:8b)
OLLAMA_MODEL = os.getenv("OLLAMA_MODEL", "deepseek-r1:8b")
OLLAMA_BASE_URL = os.getenv("OLLAMA_BASE_URL", "http://localhost:11434")

# ---------------------------------------------------------------------------
# 3) THE SECOND, FAST LLM - used only inside the RAG tool to turn the
#    retrieved PDF chunks into a short answer.
#    "groq"  -> very fast cloud inference (needs GROQ_API_KEY)
#    "same"  -> reuse the main brain above (no Groq key needed)
# ---------------------------------------------------------------------------
# Splitting the "reasoning brain" from the "fast RAG summarizer" cuts latency and
# token cost while keeping tool-calling reliability high for the 5 agents.
RAG_LLM_MODE = os.getenv("RAG_LLM_MODE", "groq").strip().lower()

# One Groq model name, used for the RAG LLM (and for the brain if LLM_MODE=groq)
GROQ_MODEL = os.getenv("GROQ_MODEL", "llama-3.3-70b-versatile")
GROQ_BASE_URL = "https://api.groq.com/openai/v1"

# ---------------------------------------------------------------------------
# 4) EMBEDDINGS - the model that turns text into numbers (vectors).
#    Runs locally on your laptop. Downloaded once from Hugging Face.
# ---------------------------------------------------------------------------
# BAAI/bge-small-en-v1.5 (384 dims, ~130 MB) gives strong retrieval quality on CPU
# with zero per-token embedding API cost.
EMBEDDING_MODEL = os.getenv("EMBEDDING_MODEL", "BAAI/bge-small-en-v1.5")

# ---------------------------------------------------------------------------
# 5) OUR KNOWLEDGE BASE (the private document)
# ---------------------------------------------------------------------------
PDF_PATH = os.getenv("PDF_PATH", "data/attention_is_all_you_need.pdf")
PDF_URL = os.getenv("PDF_URL", "https://arxiv.org/pdf/1706.03762")

# One line that tells the Router agent WHAT is inside the PDF.
# ... (see full file: config.py)
```

**Usage & Sample Output:**

```text
$ python -c "import config; print(config.LLM_MODE, '|', config.RAG_LLM_MODE, '|', config.EMBEDDING_MODEL)"
openrouter | groq | BAAI/bge-small-en-v1.5
```

**Llms** (`agentic-rag-code/llms.py`)

```python
import re
from functools import lru_cache

from crewai import LLM

import config


@lru_cache(maxsize=1)  # build it once, then reuse the same object across all 5 agents
def get_main_llm() -> LLM:
    """The brain shared by every agent."""
    if config.LLM_MODE == "ollama":
        # DeepSeek running on YOUR laptop. Before running:
        #   1) install Ollama from ollama.com
        #   2) in a terminal:   ollama pull deepseek-r1:8b
        return LLM(
            model=f"ollama/{config.OLLAMA_MODEL}",
            base_url=config.OLLAMA_BASE_URL,
            temperature=0.1,  # low temperature keeps routing and grading decisions deterministic
        )

    if config.LLM_MODE == "groq":
        # Free-tier practice mode: a fast open model on Groq (not DeepSeek).
        return _groq_llm()

    # Default: DeepSeek in the cloud through OpenRouter.
    # The "openrouter/" prefix tells CrewAI's LiteLLM backend which provider to call.
    return LLM(
        model=f"openrouter/{config.OPENROUTER_MODEL}",
        # -> "openrouter/deepseek/deepseek-v4-flash"
        api_key=config.OPENROUTER_API_KEY,
        temperature=0.1,  # low temperature = calm, consistent answers
    )


def get_rag_llm() -> LLM:
    """The fast helper LLM used only inside the RAG tool."""
    if config.RAG_LLM_MODE == "groq":
        return _groq_llm()
    # "same" -> reuse the main brain so users only need one API key
    return get_main_llm()


@lru_cache(maxsize=1)
def _groq_llm() -> LLM:
    # Groq exposes an OpenAI-compatible REST API, so the "openai/" prefix plus
    # custom base_url avoids needing a separate provider SDK.
    # temperature=0.0 enforces strict faithfulness to the retrieved PDF chunks.
    return LLM(
        model=f"openai/{config.GROQ_MODEL}",
        # -> "openai/llama-3.3-70b-versatile"
        base_url=config.GROQ_BASE_URL,
        api_key=config.GROQ_API_KEY,
        temperature=0.0,
    )


def clean_text(text) -> str:
    """Reasoning models like DeepSeek-R1 sometimes print their private
    'thinking' inside <think> ... </think>. We only want the final answer."""
    # Coerce CrewOutput or other wrapper objects to plain str before regex stripping
    text = str(text)
    # -> "<think>check chunk 2</think>Self-attention weighs every token against all others."
# ... (see full file: llms.py)
```

**Usage & Sample Output:**

```text
>>> from llms import get_main_llm, get_rag_llm, clean_text
>>> get_main_llm().model
'openrouter/deepseek/deepseek-v4-flash'
>>> get_rag_llm().model
'openai/llama-3.3-70b-versatile'
>>> clean_text("<think>check chunk 2</think>Self-attention weighs every token against all others.")
'Self-attention weighs every token against all others.'
```

---

<a id="10-toolbox-local-execution-production-deployment"></a>

## 10. Toolbox, Local Execution & Production Deployment

### The Core Toolbox
1. **CrewAI:** Python orchestration framework for multi-agent crews, tasks, and tools.
2. **DeepSeek:** Open LLM family strong at reasoning and agentic tool use at low cost (**DeepSeek V4 Flash** in cloud, **DeepSeek-R1** locally).
3. **OpenRouter:** Unified API gateway providing one key for hundreds of models across providers.
4. **Groq:** Cloud inference on custom **LPU chips** for ultra-fast generation (used inside `rag_tool`).
5. **Ollama:** Free local runtime to download and serve LLMs offline.
6. **Tavily:** AI-native search API returning clean, structured text rather than raw HTML.
7. **ChromaDB:** Lightweight local vector database with disk persistence.

### Running DeepSeek Locally (Ollama)
- Uses `deepseek-r1:8b` (**~5 GB** download, **~8 GB free RAM**), served locally on port `11434`. Only Tavily web search requires internet access.
- **Trade-off:** Full privacy and zero API cost for the brain, but noticeably slower and less accurate on consumer laptops. Local 8B is great for learning; production self-hosting requires a **GPU**.
- **Model size pitfall:** Avoid tiny models like **1.5B**—they download quickly but frequently fail structured tool calling, causing the Retriever to stall. Use **8B or larger**.

### Production & Enterprise Deployment
1. **Router evolution:** Because the default Router relies on `PDF_TOPIC` (an educated guess backed by Retriever fallback and graders), a stronger production design gives the Router a quick **"peek" tool** to probe vector similarity scores first.
2. **Scaling architecture:** Start on a cloud VM (e.g., AWS EC2, adding a GPU only if self-hosting the LLM). For multi-user traffic, run multiple replicas behind a **load balancer** and put long-running agent jobs behind a **message queue** (since answers take seconds to minutes).
3. **API vs. Self-hosting:** Cloud APIs are fastest to ship; self-hosting wins on strict data privacy and high-volume unit economics, at the cost of infrastructure maintenance.
4. **Company documents:** Point to a folder or build **one vector library per department**, validate manually against **20–30 real user questions** before launch, and use Ollama or a company-approved provider for confidential data.

---

---

<a id="11-troubleshooting-pitfalls-quick-reference"></a>

## 11. Troubleshooting, Pitfalls & Quick Reference

### Common Failure Modes & Fixes
1. **"Please fix your .env file first":** A required API key is empty or the file is still named `.env.example`. Rename to `.env` in the project directory with no quotes or spaces around `=`. Never commit `.env` (add it to `.gitignore`).
2. **HTTP 404 (model not found):** Provider retired or renamed the model ID. Update `OPENROUTER_MODEL` or `GROQ_MODEL` in `.env` with a current ID.
3. **HTTP 429 (rate limit):** Free-tier quota exceeded. Wait, lower `MAX_RPM`, or switch to a paid model.
4. **`WEB_SEARCH_FAILED`:** No internet, invalid Tavily key, or quota reached. Fix the key/network; the rest of the crew stays alive.
5. **Embedding dimension mismatch:** Existing ChromaDB collection was built with a different embedding model. Because the shelf name embeds the model name, changing `EMBEDDING_MODEL` creates a fresh shelf automatically; if manually renamed, use a new collection/PDF name.

### High-Signal Pitfalls to Avoid
1. Embedding queries and documents with different models → meaningless similarity scores.
2. Swapping the PDF without updating `PDF_TOPIC` → misrouted questions.
3. Misreading Hallucination Grader's `yes` as "hallucinated" → it means **grounded/safe**.
4. Vague tool docstrings → agents omit required arguments.
5. Allowing verbose grader outputs → confuses downstream agents (always force one word).
6. Running tiny local models (1.5B) → broken tool calling (use ≥ 8B).
7. Expecting plain RAG to answer live questions → it can only return `NOT_FOUND_IN_DOCUMENT`.

### Key Numbers & Defaults
1. **Retrieval & limits:** `TOP_K=4`, `WEB_RESULTS=3`, `MAX_RPM=10`, `max_iter=5`.
2. **Embeddings:** `BAAI/bge-small-en-v1.5`, **384 dimensions**, ~130 MB local download.
3. **Temperatures:** `0.1` (main LLM), `0.0` (Groq RAG LLM).
4. **Cost & latency:** Plain RAG = 1 call; Agentic RAG = ~7–8 calls (~15–30 s fast cloud, minutes on free/local).
5. **Local Ollama:** `deepseek-r1:8b`, ~5 GB disk, ~8 GB RAM, port `11434`.
6. **Pre-launch eval:** Manually test **20–30 real user questions**.
7. **Default `.env` profile:** `LLM_MODE=openrouter` (`deepseek/deepseek-v4-flash`), `RAG_LLM_MODE=groq` (`llama-3.3-70b-versatile`), `EMBEDDING_MODEL=BAAI/bge-small-en-v1.5`, `PDF_PATH=data/attention_is_all_you_need.pdf`.

---

---

<a id="12-how-all-building-blocks-connect"></a>

## 12. How All Building Blocks Connect

Every layer in this system exists to cover a specific weakness of the layer beneath it:
1. **Embeddings + ChromaDB** turn static private PDFs into fast semantic lookup shelves, solving the LLM's lack of private knowledge without fine-tuning.
2. **Wrapping plain RAG as `rag_tool`** paired with **`web_search_tool`** gives agents interchangeable hands—and a fast **Groq** model inside `rag_tool` prevents mid-pipeline summarization from becoming a bottleneck.
3. **The Router + `PDF_TOPIC`** replaces plain RAG's blind lookup with semantic routing, while the **Retriever's `NOT_FOUND_IN_DOCUMENT` fallback** catches cases where the Router guessed wrong.
4. **Dual Graders (Answer Grader + Hallucination Grader)** enforce two orthogonal quality gates—relevance and factual grounding—using the raw chunks returned by the Retriever as auditable receipts.
5. **The Answer Generator** closes the loop: polishing verified answers silently when both gates pass, or triggering an automatic fresh web search when either gate fails.
6. **CrewAI's sequential wiring (`context`, `expected_output`, `max_iter`, `MAX_RPM`)** keeps five autonomous prompts predictable, rate-limited, and debuggable via prompt tuning rather than brittle glue code.

---

---

<a id="13-quick-self-check-questions"></a>

## 13. Quick Self-Check Questions


1. **Why must you always embed user questions and PDF chunks with the exact same embedding model?**
   - **A.** Different embedding models map text into incompatible vector spaces (and often different dimensions), making similarity distances meaningless or causing a dimension mismatch error.
   - **B.** ChromaDB deletes its local disk directory automatically if two different model names are imported in the same Python process.
   - **C.** CrewAI's `PDFSearchTool` requires the embedding model to have the same parameter count as the main reasoning LLM.
   - **D.** Using a different query embedding model disables Tavily web search fallback inside `retriever_task`.
   - **Answer:** **A** — Each embedding model learns its own coordinate space and dimensionality (e.g., 384 dimensions for `BAAI/bge-small-en-v1.5`). Comparing vectors produced by two different models yields meaningless distances or fails with a dimension mismatch.
2. **Why does the Agentic RAG team use two separate graders—an Answer Grader and a Hallucination Grader—instead of a single combined grader?**
   - **A.** CrewAI restricts each agent to reading at most one sentence of context, so two agents are required to inspect four chunks.
   - **B.** Relevance and grounding are independent properties: an answer can be on-topic while inventing facts not in the chunks (`yes` / `no`), or strictly faithful to the chunks while failing to answer the user's question (`no` / `yes`).
   - **C.** The Answer Grader runs on Groq while the Hallucination Grader runs locally on Ollama to save API credits.
   - **D.** The Answer Grader checks only web results while the Hallucination Grader checks only PDF results.
   - **Answer:** **B** — Relevance ('Did you answer what was asked?') and grounding ('Is every claim backed by the retrieved receipts?') are orthogonal. Separating them into two focused specialists prevents a plausible-sounding fabrication or an accurate-but-off-topic excerpt from slipping through.
3. **In `hallucination_task`, what does an output of `yes` from the Hallucination Grader mean?**
   - **A.** Yes, a hallucination was detected and the Answer Generator must immediately discard the draft.
   - **B.** Yes, the user's question is out of scope for the PDF and should be re-routed to the Router agent.
   - **C.** Yes, the draft answer is grounded and safe (supported by the retrieved evidence), with no hallucination detected.
   - **D.** Yes, the Retriever must fetch four additional chunks from ChromaDB before synthesis.
   - **Answer:** **C** — A common pitfall is misreading `yes` as 'yes, there is a hallucination.' In this architecture, `yes` means **grounded/safe**, whereas `no` means unsupported claims were found and triggers the Answer Generator's fresh web-search fallback.
4. **How does the Router agent decide between `vectorstore` and `websearch` without opening the PDF, and what protects the system if it guesses wrong?**
   - **A.** It runs a full SQL `LIKE` query against the PDF filename, and if it guesses wrong, ChromaDB automatically queries Google.
   - **B.** It inspects the first 10 pages of the PDF at startup, and if it guesses wrong, `Process.sequential` restarts the crew from Task 1.
   - **C.** It routes purely by checking whether the question contains exact keywords from the PDF title, with no fallback if it misses.
   - **D.** It compares the semantic meaning of the question against the one-line `PDF_TOPIC` hint; if it wrongly picks `vectorstore`, the Retriever falls back to `web_search_tool` on `NOT_FOUND_IN_DOCUMENT`, and the dual graders plus Answer Generator provide a second fallback net.
   - **Answer:** **D** — The Router never reads the PDF—it relies on `PDF_TOPIC` (which must be updated whenever you swap PDFs). If it misroutes an out-of-scope question to `vectorstore`, `rag_tool` returns `NOT_FOUND_IN_DOCUMENT`, prompting the Retriever to call `web_search_tool`, backed up by the graders and Answer Generator.
5. **Why does this CrewAI architecture use two different LLMs (`get_main_llm()` and `get_rag_llm()`) instead of one?**
   - **A.** The five orchestrating agents need strong reasoning and reliable tool calling (e.g., DeepSeek via OpenRouter), whereas the inner `rag_tool` only summarizes retrieved chunks mid-flow, where an ultra-fast Groq model keeps total latency down.
   - **B.** CrewAI forbids two tasks in the same `Crew` from sharing the same LLM instance.
   - **C.** OpenRouter models cannot read text extracted from PDFs, so Groq must be used for all document-related tasks.
   - **D.** Groq models are required to compute the 384-dimensional ChromaDB embeddings while OpenRouter generates the final prose.
   - **Answer:** **A** — Different roles have different priorities. Pairing a strong reasoning/tool-calling main LLM with an ultra-low-latency Groq summarizer (`temperature=0.0`) inside `rag_tool` keeps multi-step runs snappy without sacrificing orchestration quality.
6. **Why does `rag_tool` return both the synthesized draft answer AND the 4 raw retrieved chunks?**
   - **A.** So the Router agent can update `PDF_TOPIC` automatically on the next turn.
   - **B.** The raw chunks act as verifiable 'receipts' passed via task `context` to the Hallucination Grader so it can audit whether every claim in the draft answer is supported by source text.
   - **C.** Because `PDFSearchTool` cannot return fewer than 4 chunks without throwing a Pydantic validation error.
   - **D.** So the Answer Generator can print all 4 raw chunks verbatim at the bottom of the user's final response.
   - **Answer:** **B** — Without the raw chunks, the Hallucination Grader would have nothing to verify the draft answer against. Passing both the draft answer and raw chunks via `context=[retriever_task, grader_task]` gives the auditor concrete receipts.
7. **During testing, the Retriever calls `web_search_tool` with missing arguments, or a grader outputs a full paragraph instead of `yes`/`no` and confuses the next agent. What should you fix first?**
   - **A.** Switch ChromaDB to a managed cloud vector database and double `TOP_K` from 4 to 8.
   - **B.** Increase `temperature` from `0.1` to `0.9` so the agents explore more creative tool calls.
   - **C.** Read the terminal trace and tighten the prompts first—specifically the tool's docstring, the agent's `backstory`, and the task's `description` and `expected_output`—before rewriting Python code.
   - **D.** Set `allow_delegation=True` on all five agents so they can ask each other for the missing arguments.
   - **Answer:** **C** — In CrewAI, tool docstrings, agent backstories, and task descriptions/expected outputs *are* the control prompts. Real-world bugs like missing tool arguments or chatty graders are fixed by tightening those instructions (e.g., 'pass `{question}`' and 'output exactly one word: `yes` or `no`').
8. **When should you stick with Plain RAG instead of building Agentic RAG?**
   - **A.** When users frequently ask about live news, weather, or external APIs alongside internal PDFs.
   - **B.** When hallucinated policies carry severe financial, medical, or legal risk and must be audited before delivery.
   - **C.** When you need to route queries dynamically across a private document store, a SQL database, and web search.
   - **D.** When all answers live strictly inside static documents, you need 1–2 second responses at near-zero cost, and occasional mistakes are low-stakes.
   - **Answer:** **D** — Agentic RAG trades ~7–8 LLM calls and ~15–30 seconds of latency for dynamic routing and double verification. Start with Plain RAG when the corpus is static, sub-2-second low-cost replies are required, and stakes are low.
9. **Trace Path C (Failure / Fallback Line): the Router outputs `vectorstore`, the Retriever returns a draft answer with 4 PDF chunks, the Answer Grader outputs `yes`, and the Hallucination Grader outputs `no`. What happens next?**
   - **A.** The Answer Generator sees a `no`, rejects the untrusted draft, runs a fresh `web_search_tool` query, and writes the final answer from the web results.
   - **B.** The crew immediately aborts and prints `NOT_FOUND_IN_DOCUMENT` to the user without calling the Answer Generator.
   - **C.** The Answer Generator polishes the PDF draft anyway because the Answer Grader already confirmed it was relevant.
   - **D.** CrewAI automatically lowers `TOP_K` to 1 and re-runs `router_task`.
   - **Answer:** **A** — `answer_task` receives `context=[retriever_task, grader_task, hallucination_task]` and has `tools=[web_search_tool]`. Only when **both** graders output `yes` does it polish the retrieved draft; if either outputs `no`, it triggers a fresh web search.
10. **In `agents.py` and `tasks.py`, why are tools attached to `Task` definitions rather than `Agent` definitions, and what purpose does `max_iter=5` serve?**
   - **A.** Attaching tools to tasks lets the Router run without an LLM, and `max_iter=5` sets the number of PDF chunks fetched per query.
   - **B.** Attaching tools to tasks lets the same agent definition be reused with different toolsets across tasks, while `max_iter=5` acts as a loop safety brake to prevent runaway think-and-act credit burn.
   - **C.** CrewAI only supports `Process.sequential` when tools live on tasks, and `max_iter=5` caps the maximum number of characters in `expected_output`.
   - **D.** Attaching tools to tasks bypasses `MAX_RPM` rate limits, and `max_iter=5` forces every agent to retry its tool call five times.
   - **Answer:** **B** — Placing tools on tasks keeps agent definitions clean and reusable. Setting `max_iter=5` caps an agent's reasoning/tool loop so a confused model cannot spin indefinitely and burn API credits.
11. **What is the role of `clean_text()` in `llms.py`, and why are low temperatures (`0.1` for main LLM, `0.0` for Groq RAG LLM) configured?**
   - **A.** `clean_text()` translates non-English PDFs into English, and low temperatures increase output length.
   - **B.** `clean_text()` removes Markdown tables from chunks, and low temperatures disable tool calling.
   - **C.** `clean_text()` strips `<think>...</think>` reasoning blocks emitted by models like DeepSeek-R1 so downstream agents and sentinel checks (`NOT_FOUND_IN_DOCUMENT`) only see the clean answer, while low temperatures keep routing, grading, and faithfulness deterministic.
   - **D.** `clean_text()` encrypts API keys loaded from `.env`, and low temperatures reduce ChromaDB disk usage.
   - **Answer:** **C** — Reasoning models like DeepSeek-R1 emit private chain-of-thought inside `<think>...</think>` tags, which can break exact string checks or confuse downstream agents. `clean_text()` strips those blocks, and low temperatures (`0.1` / `0.0`) keep routing, grading, and grounded summarization consistent.
12. **How does `tools.py` prevent vector-space collisions when you switch PDFs or embedding models, and how does `web_search_tool` handle Tavily API outages?**
   - **A.** It wipes the entire disk folder on every run and lets Tavily exceptions crash the Python process immediately so the user restarts.
   - **B.** It stores all PDFs in one shared `default` ChromaDB collection and retries Tavily infinitely in a `while True` loop.
   - **C.** It hashes the user's question as the ChromaDB collection name and falls back to `urllib` scraping when Tavily fails.
   - **D.** It names each ChromaDB collection `<pdf stem>_<embedding model>` (sanitized and truncated to 60 chars) to isolate incompatible vector shelves, and wraps Tavily calls in `try/except` to return `WEB_SEARCH_FAILED: <error>` instead of crashing the crew.
   - **Answer:** **D** — Encoding both the PDF stem and embedding model name into `collection_name` guarantees that changing PDFs or `EMBEDDING_MODEL` creates a fresh isolated shelf automatically. Catching Tavily exceptions and returning `WEB_SEARCH_FAILED: ...` keeps the crew alive gracefully.
13. **When running Agentic RAG locally via Ollama (`LLM_MODE=ollama`), why does the guide warn against using tiny 1.5B models instead of `deepseek-r1:8b` or larger?**
   - **A.** Tiny 1.5B models frequently fail structured tool calling, causing the Retriever and Answer Generator to stall or omit tool arguments.
   - **B.** Ollama only listens on port `11434` for models that are 8B parameters or larger.
   - **C.** 1.5B models cannot accept prompts shorter than 1,000 tokens without hallucinating `WEB_SEARCH_FAILED`.
   - **D.** CrewAI's `@lru_cache(maxsize=1)` decorator only caches models that consume at least 8 GB of RAM.
   - **Answer:** **A** — While 1.5B models download quickly, they struggle with reliable structured function calling, causing tool-using agents like the Retriever to stall. Using an 8B+ model (`deepseek-r1:8b`, ~8 GB RAM) is the practical floor for local agentic runs.
14. **When scaling this CrewAI Agentic RAG architecture for multi-user enterprise production, which two upgrades does the guide recommend?**
   - **A.** Remove both graders to cut latency to 1 second, and hard-code the OpenRouter model ID directly into `agents.py`.
   - **B.** Give the Router a quick 'peek' tool to probe vector similarity scores instead of relying solely on `PDF_TOPIC`, and place long-running multi-agent jobs behind a message queue with multiple replicas behind a load balancer.
   - **C.** Merge all five agents into one monolithic prompt and store `.env` credentials inside ChromaDB metadata.
   - **D.** Replace `web_search_tool` with `step0_simulate_flow.py` and run `Process.sequential` inside a single synchronous HTTP request thread.
   - **Answer:** **B** — A 'peek' tool lets the Router inspect actual top-k similarity scores rather than guessing purely from `PDF_TOPIC`, and because multi-agent runs take seconds to minutes, production deployments decouple them behind a message queue with horizontally scaled workers behind a load balancer.
