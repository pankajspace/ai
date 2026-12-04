<!--
Source: 11-rag-setup.html
Title: 11. RAG & Tool Calling Setup | AI Study | TechToday
Description: Environment setup, API keys, local embeddings/vector stores, and verifying your RAG workbench.
-->

# 11. RAG & Tool Calling Environment Setup

A fast, conceptual revision guide for `11-rag-setup`. Focused on *why* the RAG and tool-calling environment is structured the way it is — virtual environment isolation, secret management, the four-layer dependency stack, local vs. cloud model roles, and fail-fast pre-flight verification — without boilerplate setup commands.

## Table of Contents

1. [Environment Isolation & Secret Management](#1-environment-isolation-secret-management)
2. [The RAG & Tool Calling Tech Stack](#2-the-rag-tool-calling-tech-stack)
3. [Local Models vs. Cloud APIs in the RAG Pipeline](#3-local-models-vs-cloud-apis-in-the-rag-pipeline)
4. [Three-Stage Pre-Flight Verification & Troubleshooting](#4-three-stage-pre-flight-verification-troubleshooting)
5. [How All Building Blocks Connect](#5-how-all-building-blocks-connect)
6. [Quick Self-Check Questions](#6-quick-self-check-questions)
---

<a id="1-environment-isolation-secret-management"></a>

## 1. Environment Isolation & Secret Management

**Reference files:** `Setup_Guide_for_Learners.html`, `.env.example`, `env_template.txt`

### Concept

AI engineering projects depend on fast-moving, heavy libraries (such as PyTorch, LangChain, and ChromaDB) alongside paid cloud API keys. Rather than installing packages globally or pasting credentials into source code, this module establishes two foundational boundaries: a **project-scoped virtual environment (`.venv`)** and a **shared, untracked `.env` file** at the root workspace (`00-basics`).

### Key Mental Models

1. **Virtual environment as a private dependency box**: Creating `.venv` inside the main `00-basics` folder isolates the exact package versions needed by the RAG modules (`12-rag-...` through `15-rag-...`) so they never collide with other Python projects on the machine.
2. **Upward `.env` discovery via `load_dotenv()`**: Placing a single `.env` file in the parent `00-basics` folder allows any script inside `11-rag-setup` or downstream RAG folders to load `OPENAI_API_KEY` automatically, because `python-dotenv` searches the current directory and walks upward through parent folders.
3. **Templates vs. live secrets**: `.env.example` and `env_template.txt` are safe-to-share blueprints documenting required variables (`OPENAI_API_KEY`), while the real `.env` file stays local and is never pasted into code, screenshots, chat, or version control.
4. **Interpreter alignment across runtimes**: Activating `.venv` in a terminal only affects that terminal session. Interactive notebooks (`.ipynb`) maintain their own Python kernel selection and must explicitly point to the same `.venv` interpreter.

### Trade-Offs & Pitfalls

1. **Forgotten activation on new terminals**: Opening a fresh shell resets `PATH` to the system Python; running scripts without reactivating `.venv` triggers false import errors.
2. **Notebook vs. CLI mismatch**: A common trap is passing `check_setup.py` in the terminal but hitting `ModuleNotFoundError` in VS Code Jupyter notebooks because the notebook kernel is still bound to a global Python instead of `.venv`.
3. **File naming mistakes**: Saving the secret file as `.env.txt` (common on Windows when extensions are hidden) or placing it outside the directory hierarchy prevents `load_dotenv()` from finding `OPENAI_API_KEY`.

---

### Code Reference

**Check Setup** (`check_setup.py`)

```python
import importlib
import os
import sys


def ok(msg):
    print(f"  [OK]   {msg}")


def fail(msg):
    print(f"  [FAIL] {msg}")


# Fail fast on unsupported Python versions because LangChain, ChromaDB, and typing syntax
# (e.g. `dict | None` union types) require Python 3.10+.
print(f"Python {sys.version.split()[0]}")
if sys.version_info < (3, 10):
    fail("Python 3.10 or newer is needed (3.11 - 3.13 recommended)")
    sys.exit(1)

# 1) Libraries --------------------------------------------------------------
# Dynamically import every package used across Modules 11-15 so missing installs
# are caught upfront rather than mid-workshop.
print("\n1) Libraries")
missing = []
for name in ["openai", "langchain_core", "langchain_openai", "langchain_text_splitters", "langchain_experimental",
             "langchain_chroma", "langchain_huggingface", "chromadb", "sentence_transformers", "gensim",
             "rank_bm25", "gradio", "sklearn", "pandas", "dotenv"]:
    try:
        importlib.import_module(name)
        ok(name)
    except Exception as e:
        fail(f"{name}: {e}")
        missing.append(name)
if missing:
    print("\nInstall the missing libraries with:  pip install -r 11-rag-setup/requirements.txt")
    sys.exit(1)

# 2) Free local models -----------------------------------------------------
# Pre-warm HuggingFace and Gensim caches before class so downloads (~160 MB total)
# do not stall live demos or fail on restricted Wi-Fi.
print("\n2) Free local models (the first time this takes a few minutes)")
from sentence_transformers import CrossEncoder, SentenceTransformer  # noqa: E402

# Bi-encoder (384-dim) for fast dense retrieval across candidate documents
SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2")
ok("all-MiniLM-L6-v2 (sentence embeddings)")
# Cross-encoder for high-precision pairwise reranking of top-K candidates
CrossEncoder("cross-encoder/ms-marco-MiniLM-L6-v2")
ok("ms-marco-MiniLM-L6-v2 (reranker)")

import gensim.downloader as api  # noqa: E402

# Static 50-dim GloVe word vectors used to demonstrate vector arithmetic analogies
api.load("glove-wiki-gigaword-50")
# -> KeyedVectors(vector_size=50, count=400000) cached in ~/gensim-data/
ok("glove-wiki-gigaword-50 (word vectors)")

# 3) OpenAI ------------------------------------------------------------------
# Walk up parent directories to locate a shared .env file and verify API credentials
# before making a lightweight connectivity check to OpenAI.
print("\n3) OpenAI API key")
from dotenv import load_dotenv  # noqa: E402

load_dotenv()  # looks for a .env file in this folder and in the folders above it
# -> True if a .env file was found and loaded into os.environ, else False
if not os.getenv("OPENAI_API_KEY"):
    fail("OPENAI_API_KEY not found. Create the .env file in the main folder (see the setup guide).")
    sys.exit(1)

from openai import OpenAI  # noqa: E402
# ... (see full file: check_setup.py)
```

**Sample Output:**

```text
$ python 11-rag-setup/check_setup.py
Python 3.12.4

1) Libraries
  [OK]   openai
  [OK]   langchain_core
  [OK]   langchain_openai
  [OK]   langchain_text_splitters
  [OK]   langchain_experimental
  [OK]   langchain_chroma
  [OK]   langchain_huggingface
  [OK]   chromadb
  [OK]   sentence_transformers
  [OK]   gensim
  [OK]   rank_bm25
  [OK]   gradio
  [OK]   sklearn
  [OK]   pandas
  [OK]   dotenv

2) Free local models (the first time this takes a few minutes)
  [OK]   all-MiniLM-L6-v2 (sentence embeddings)
  [OK]   ms-marco-MiniLM-L6-v2 (reranker)
  [OK]   glove-wiki-gigaword-50 (word vectors)

3) OpenAI API key
  [OK]   OPENAI_API_KEY loaded and API reachable

All checks passed! You are ready for the RAG & Agent modules.
```

---

<a id="2-the-rag-tool-calling-tech-stack"></a>

## 2. The RAG & Tool Calling Tech Stack

**Reference file:** `requirements.txt`

### Concept

`requirements.txt` is not an arbitrary list of packages — it is a blueprint of a complete modern RAG and tool-calling architecture. Each dependency group corresponds to a distinct stage in turning raw documents into grounded, interactive LLM answers.

### How the Four Stack Layers Map to RAG Capabilities

1. **Cloud LLM & Orchestration Layer** (`openai`, `langchain-core`, `langchain-openai`):
   1. Connects to hosted chat and embedding models via the OpenAI SDK.
   2. Provides LangChain's core abstractions for prompts, messages, runnables, and tool calling.
2. **Chunking, Vector Storage & Local Neural Models** (`langchain-text-splitters`, `langchain-experimental`, `langchain-chroma`, `langchain-huggingface`, `chromadb`, `sentence-transformers`):
   1. Splits long documents into retrievable chunks (including structural and semantic splitting).
   2. Stores and queries dense vector embeddings locally in `chromadb`.
   3. Runs local neural encoders and rerankers via `sentence-transformers` (which pulls in PyTorch under the hood — the main reason installation takes 5–15 minutes).
3. **Word Vectors, Lexical Search & Math Foundations** (`gensim`, `rank_bm25`, `numpy`, `pandas`, `scikit-learn`):
   1. `gensim` loads classic static word vectors to build intuition for vector similarity.
   2. `rank_bm25` provides sparse keyword/BM25 retrieval, enabling **hybrid search** (combining exact lexical matches with dense semantic vectors).
   3. `numpy`, `pandas`, and `scikit-learn` handle vector math, similarity metrics, and tabular inspection.
4. **Interfaces, Notebooks & Configuration** (`gradio`, `jupyter`, `python-dotenv`):
   1. `jupyter` supports step-by-step interactive experimentation in `.ipynb` files.
   2. `gradio` turns Python RAG pipelines into local browser web apps (`http://127.0.0.1:7860`).
   3. `python-dotenv` injects `.env` secrets cleanly into `os.environ`.

### Key Mental Models

1. **Why both dense and sparse tools are installed**: Pure vector search excels at semantic meaning but can miss exact IDs, acronyms, or rare terms; `rank_bm25` + `chromadb` together prepare the environment for hybrid retrieval.
2. **Python version window**: The stack enforces Python `>= 3.10` (with `3.11–3.13` recommended) to balance modern typing/SDK requirements against pre-built binary wheel availability for native extensions like PyTorch and `gensim`.

---

---

<a id="3-local-models-vs-cloud-apis-in-the-rag-pipeline"></a>

## 3. Local Models vs. Cloud APIs in the RAG Pipeline

**Reference file:** `check_setup.py`

### Concept

Production and learning RAG systems rarely use one model for everything. `check_setup.py` deliberately exercises **three free local models** alongside **two cloud OpenAI endpoints**, reflecting the division of labor between fast local retrieval/reranking and high-capability cloud generation.

### How Each Model Fits the Pipeline

<!-- diagram:m11-d1 -->
**Figure 1: Local Free Encoders vs. Cloud OpenAI Endpoints in RAG — HYBRID MODEL ROLES**

*The RAG workbench pairs cached, zero-cost local CPU models for vector intuition, dense retrieval, and cross-encoder reranking with OpenAI cloud endpoints for 1536-d embeddings and grounded tool-calling synthesis.*

```mermaid
flowchart LR
    E["Docs & Queries"] --> H["RAG Model Router"]
    H --> B0["GloVe-50 Vectors"]
    B0 --> S["Grounded RAG App"]
    H --> B1["Bi-Encoder Embeds"]
    B1 --> S["Grounded RAG App"]
    H --> B2["MS-MARCO Reranker"]
    B2 --> S["Grounded RAG App"]
    H --> B3["OpenAI Chat & Tools"]
    B3 --> S["Grounded RAG App"]
```
<!-- /diagram:m11-d1 -->

### Key Mental Models

1. **Bi-encoder vs. Cross-encoder**:
   1. `sentence-transformers/all-MiniLM-L6-v2` is a **bi-encoder** — it encodes queries and chunks independently into vectors so thousands of documents can be indexed once and searched quickly.
   2. `cross-encoder/ms-marco-MiniLM-L6-v2` is a **cross-encoder reranker** — it reads the query and a candidate chunk *together* for much higher relevance accuracy, making it ideal as a second-stage filter over the top retrieved candidates.
2. **Pre-warming model caches**: Calling `SentenceTransformer(...)`, `CrossEncoder(...)`, and `gensim.downloader.load(...)` during setup downloads model weights once to local disk cache so live sessions never stall waiting on multi-hundred-megabyte downloads.
3. **Low-latency smoke testing**: `check_setup.py` validates the chat model (`gpt-6-luna`) with `reasoning_effort="none"` and a tiny prompt, plus a single `"hello"` call to `text-embedding-3-small` (verifying a 1536-number vector), confirming both key validity and billing readiness at negligible cost.

### Trade-Offs & Pitfalls

1. **Local models**: Zero per-call API cost and offline capability once cached, but require initial download bandwidth and local CPU/RAM.
2. **Cloud models**: No local weight downloads and stronger reasoning/embedding capacity, but require network access, valid credentials, and funded API quota.

---

---

<a id="4-three-stage-pre-flight-verification-troubleshooting"></a>

## 4. Three-Stage Pre-Flight Verification & Troubleshooting

**Reference files:** `check_setup.py`, `Setup_Guide_for_Learners.html`

### Concept

Debugging an environment error in the middle of a RAG experiment wastes time because it is hard to tell whether a failure comes from your pipeline logic or a broken setup. `check_setup.py` acts as a **fail-fast diagnostic gate** that validates dependencies from cheapest/local to external/paid, exiting immediately at the first failing layer.

### How the Verification Flow Works

<!-- diagram:m11-d2 -->
**Figure 2: Fail-Fast Pre-Flight Diagnostics Pipeline (check_setup.py) — DIAGNOSTIC GATE**

*check_setup.py validates layers from free local runtime checks to external paid API calls, exiting immediately on the first broken requirement so workshop errors are caught before coding begins.*

```mermaid
flowchart LR
    S0["0. Python >= 3.10: • Checks sys.version · • Union type syntax"]
    S1["1. 15 Core Imports: • langchain_*, openai · • chromadb, rank_bm25"]
    S2["2. Local Cache Warm: • all-MiniLM-L6-v2 · • ms-marco CrossEncoder"]
    S3["3. OpenAI Smoke Test: • Upward .env load · • gpt-6-luna ping"]
    S0 -->|"Pass"| S1
    S1 -->|"Pass"| S2
    S2 -->|"Cached"| S3
```
<!-- /diagram:m11-d2 -->

### Common Failure Modes & Diagnostic Signals

1. **Shell & OS environment issues**:
   1. `'python' is not recognized` — Python was installed without adding it to `PATH` (or requires `py` / `python3`).
   2. PowerShell script execution disabled — Windows blocks `.venv` activation scripts until the user execution policy allows local scripts (or Command Prompt is used instead).
2. **API key & billing failures**:
   1. `OPENAI_API_KEY not found` — Missing, misnamed (`.env.txt`), or misplaced `.env` file.
   2. `401 Incorrect API key` or `insufficient_quota` — Invalid key string or an OpenAI account with zero credit/billing enabled.
3. **Network & firewall blocks**:
   1. Corporate or campus Wi-Fi networks often block model weight downloads from Hugging Face or Gensim mirrors. Downloading once over an unrestricted network (such as a mobile hotspot) caches the weights locally so subsequent runs work anywhere.
4. **Running the three exercise formats**:
   1. **Notebooks (`.ipynb`)**: Must select the `.venv` kernel before running cells.
   2. **Scripts (`.py`)**: Run from inside their specific module folder so relative data paths resolve correctly.
   3. **Gradio apps (`.py`)**: Served locally on `http://127.0.0.1:7860`; stop the running server (`Ctrl+C`) before launching the next app to avoid port conflicts.

---

---

<a id="5-how-all-building-blocks-connect"></a>

## 5. How All Building Blocks Connect

Every file in `11-rag-setup` plays a specific role in preparing the shared foundation for the subsequent RAG modules (`12-rag-...` through `15-rag-...`):

1. **`Setup_Guide_for_Learners.html`**: Defines the workspace layout (`00-basics` as the root containing `.venv`, `.env`, `11-rag-setup`, and modules `12–15`), execution habits for notebooks/scripts/Gradio apps, and troubleshooting fixes.
2. **`requirements.txt`**: Installs the full four-layer stack — cloud LLM/embeddings, chunking & ChromaDB vector storage, local neural & lexical retrieval tools, and notebook/Gradio UIs.
3. **`.env.example` & `env_template.txt`**: Provide the secret-management contract so `OPENAI_API_KEY` lives once in the root `.env` file instead of being duplicated or exposed in code.
4. **`check_setup.py`**: Acts as the automated gatekeeper — verifying Python version, all 15 libraries, local model weight caches (bi-encoder, cross-encoder, word vectors), and live OpenAI chat + embedding connectivity before any hands-on coding begins.

---

---

<a id="6-quick-self-check-questions"></a>

## 6. Quick Self-Check Questions


1. **Why should the `.env` file be placed in the parent `00-basics` folder rather than duplicated inside every RAG module subfolder?**
   - **A.** OpenAI's Python SDK rejects API keys if more than one `.env` file exists anywhere on the local filesystem.
   - **B.** `python-dotenv`'s `load_dotenv()` searches the current working directory and walks upward through parent folders, so one `.env` in `00-basics` serves `11-rag-setup` and modules `12–15` without duplicating secrets.
   - **C.** Virtual environments (`.venv`) only grant read permissions to hidden dotfiles located at the same directory level as `.venv`.
   - **D.** Gradio web apps automatically upload any `.env` file found inside a module subfolder to the browser client.
   - **Answer:** **B** — `load_dotenv()` walks up the directory tree from the current working directory until it finds a `.env` file. Keeping a single untracked `.env` in `00-basics` avoids duplicating credentials across `11-rag-setup` through `15-rag-...`.
2. **Why can `check_setup.py` pass completely in the terminal while a Jupyter notebook (`.ipynb`) in VS Code still raises `ModuleNotFoundError`?**
   - **A.** Jupyter notebooks cannot import packages installed via `pip install -r requirements.txt` unless they are also installed globally.
   - **B.** `check_setup.py` runs in a sandboxed subprocess that mocks missing libraries like `chromadb` and `rank_bm25`.
   - **C.** Jupyter notebooks ignore `OPENAI_API_KEY` in `.env`, which causes LangChain imports to fail before cell execution.
   - **D.** Activating `.venv` in a terminal only affects that shell session; notebooks maintain their own Python kernel selection and must explicitly point to the `.venv` interpreter.
   - **Answer:** **D** — Terminal virtual environment activation modifies `PATH` only for that terminal. Interactive notebooks run against whichever Python kernel is selected in the notebook UI, so they must explicitly select the `.venv` kernel.
3. **Why does `11-rag-setup/requirements.txt` install both `chromadb` (with `sentence-transformers`) and `rank_bm25`?**
   - **A.** `chromadb` and embedding models power **dense semantic search**, while `rank_bm25` powers **sparse keyword search**, preparing the workbench for hybrid retrieval.
   - **B.** `rank_bm25` is a required backend storage engine that `chromadb` uses to persist SQLite collections on disk.
   - **C.** `sentence-transformers` only works on English words, whereas `rank_bm25` is required to tokenize numbers and punctuation for OpenAI chat calls.
   - **D.** `chromadb` is used exclusively inside Jupyter notebooks, while `rank_bm25` is used exclusively inside Gradio web apps.
   - **Answer:** **A** — Dense vector search (`chromadb` + `sentence-transformers`) captures semantic meaning but can miss exact IDs, acronyms, or rare terms. Pairing it with `rank_bm25` enables **hybrid retrieval** combining semantic and lexical matching.
4. **What is the conceptual difference between the two MiniLM models downloaded by `check_setup.py` (`all-MiniLM-L6-v2` vs. `ms-marco-MiniLM-L6-v2`)?**
   - **A.** `all-MiniLM-L6-v2` generates chat completions locally on CPU, whereas `ms-marco-MiniLM-L6-v2` replaces `text-embedding-3-small` for 1536-dimensional embeddings.
   - **B.** `all-MiniLM-L6-v2` is a static 50-dimensional word vector table, whereas `ms-marco-MiniLM-L6-v2` is a BM25 lexical tokenizer.
   - **C.** `all-MiniLM-L6-v2` is a **bi-encoder** that embeds queries and chunks independently for fast retrieval, whereas `ms-marco-MiniLM-L6-v2` is a **cross-encoder reranker** that scores `(query, candidate)` pairs jointly for higher precision.
   - **D.** `all-MiniLM-L6-v2` runs in the OpenAI cloud, whereas `ms-marco-MiniLM-L6-v2` runs locally inside `chromadb`.
   - **Answer:** **C** — The bi-encoder (`all-MiniLM-L6-v2`) produces standalone 384-dim vectors so thousands of documents can be indexed once and searched rapidly. The cross-encoder (`ms-marco-MiniLM-L6-v2`) reads the query and a candidate together as a second-stage precision reranker.
5. **Why does `check_setup.py` validate the environment in a specific order (Python version -> 15 library imports -> local model cache warm-up -> OpenAI API smoke tests)?**
   - **A.** Python's `importlib` cannot load `openai` until HuggingFace and Gensim caches exist on disk.
   - **B.** It acts as a **fail-fast diagnostic gate** ordered from cheapest/local checks to external/paid API calls, catching broken local setup before spending API quota and pre-warming large model caches.
   - **C.** OpenAI's API requires a cryptographic hash of the locally cached MiniLM weights in the request header.
   - **D.** Running the OpenAI check first would overwrite `os.environ` and prevent `sentence-transformers` from locating PyTorch.
   - **Answer:** **B** — Exiting immediately at the first failing layer saves debugging time and avoids unnecessary paid API calls when local Python versions, packages, or `.env` files are misconfigured, while pre-downloading ~160 MB of local weights ahead of class.
6. **In Stage 3 of `check_setup.py`, what does a successful `text-embedding-3-small` check verify, and why does the `gpt-6-luna` chat smoke test pass `reasoning_effort="none"`?**
   - **A.** `text-embedding-3-small` verifies a 384-dimensional local vector, and `reasoning_effort="none"` disables API key validation during offline runs.
   - **B.** `text-embedding-3-small` verifies BM25 lexical indexing, and `reasoning_effort="none"` forces the model to return a raw JSON schema.
   - **C.** `text-embedding-3-small` verifies a 50-dimensional GloVe analogy, and `reasoning_effort="none"` downloads the model weights into `~/.cache`.
   - **D.** `text-embedding-3-small` verifies a `1536`-dimensional embedding vector on a tiny `"hello"` input, and `reasoning_effort="none"` keeps the chat connectivity check fast and minimal-cost.
   - **Answer:** **D** — Sending a single `"hello"` to `text-embedding-3-small` confirms a 1536-number vector is returned, and passing `reasoning_effort="none"` with a tiny prompt confirms key validity and billing readiness on `gpt-6-luna` at negligible latency and cost.
7. **Why does the workspace include `.env.example` and `env_template.txt` alongside the untracked `.env` file, and what common Windows pitfall breaks `load_dotenv()`?**
   - **A.** Templates safely document required variable names (`OPENAI_API_KEY`) for sharing and version control without exposing live keys; on Windows, hidden file extensions often cause users to save `.env` as `.env.txt`, preventing `load_dotenv()` from finding it.
   - **B.** `load_dotenv()` merges `.env.example` with `.env` at runtime to validate key formatting; on Windows, `.env` fails unless saved with `.txt` extension.
   - **C.** Templates store encrypted fallback API keys for offline workshops; on Windows, `python-dotenv` only reads files located inside `C:\Windows\System32`.
   - **D.** Templates configure the `.venv` Python path for Jupyter kernels; on Windows, PowerShell deletes `.env` files automatically when execution policy is restricted.
   - **Answer:** **A** — `.env.example` and `env_template.txt` serve as safe blueprints showing which variables to set while keeping real secrets out of git, code, and screenshots. Saving the live file as `.env.txt` prevents `load_dotenv()` from discovering `OPENAI_API_KEY`.
8. **Why does `check_setup.py` immediately exit with status `1` if `sys.version_info < (3, 10)` (recommending `3.11–3.13`)?**
   - **A.** Gradio web apps cannot bind to `127.0.0.1:7860` on Python versions older than 3.10.
   - **B.** `python-dotenv` only supports upward parent-directory `.env` scanning starting in Python 3.10.
   - **C.** Modern LangChain, ChromaDB, and typing syntax (such as `dict | None` union types) require Python 3.10+, while `3.11–3.13` balances modern SDK support with pre-built binary wheel availability for native extensions like PyTorch and `gensim`.
   - **D.** OpenAI's `text-embedding-3-small` endpoint rejects TLS connections initiated by Python 3.9 and earlier.
   - **Answer:** **C** — The stack enforces `>= 3.10` because modern libraries and union type syntax (`dict | None`) require it, and recommends `3.11–3.13` so heavy native packages (PyTorch, `gensim`) install cleanly from pre-built wheels.
9. **In `requirements.txt`, which package layer is primarily responsible for the 5–15 minute initial installation time, and what role does `gensim` play in the curriculum?**
   - **A.** `sentence-transformers` pulls in PyTorch under the hood (driving most of the install time), while `gensim` loads classic static word vectors (`glove-wiki-gigaword-50`) to build intuition for vector similarity.
   - **B.** `python-dotenv` compiles C extensions for secret encryption, while `gensim` hosts the local Gradio web server.
   - **C.** `rank_bm25` downloads Wikipedia corpora during `pip install`, while `gensim` runs cross-encoder reranking over ChromaDB results.
   - **D.** `langchain-core` compiles Rust bindings for OpenAI streaming, while `gensim` splits long documents into semantic chunks.
   - **Answer:** **A** — Layer 2 (`sentence-transformers`) installs PyTorch as a dependency, which accounts for the bulk of download/install time. Layer 3 includes `gensim` specifically to load static 50-dim GloVe word vectors for foundational vector-math exercises.
10. **A learner's `check_setup.py` passes library imports but hangs or fails during Stage 2 (downloading Hugging Face / Gensim weights) on corporate Wi-Fi. What is the recommended fix?**
   - **A.** Switch `OPENAI_API_KEY` to a paid tier so OpenAI proxies the Hugging Face model downloads.
   - **B.** Delete `sentence-transformers` from `requirements.txt` because local models are optional for Modules 12–15.
   - **C.** Change `sys.version_info` in `check_setup.py` to bypass Stage 2 and download weights inside Jupyter instead.
   - **D.** Run `check_setup.py` once over an unrestricted network (such as a mobile hotspot) to populate the local disk cache, after which all subsequent runs work offline anywhere.
   - **Answer:** **D** — Corporate and campus firewalls frequently block Hugging Face or Gensim model mirrors. Because `check_setup.py` caches the ~160 MB weights locally on disk (`~/gensim-data/` and Hugging Face cache), downloading once on an unrestricted network makes future runs work offline.
11. **When running `check_setup.py`, how do the diagnostic errors `OPENAI_API_KEY not found` and `401 Incorrect API key` / `insufficient_quota` differ in root cause?**
   - **A.** `OPENAI_API_KEY not found` means OpenAI's servers are down, whereas `401` means `.venv` was not activated.
   - **B.** `OPENAI_API_KEY not found` indicates a missing, misnamed (`.env.txt`), or misplaced `.env` file, whereas `401` / `insufficient_quota` means `.env` was loaded but the key string is invalid or the OpenAI account lacks funded billing/quota.
   - **C.** `OPENAI_API_KEY not found` occurs only in Jupyter notebooks, whereas `insufficient_quota` occurs only when downloading local MiniLM models.
   - **D.** Both errors indicate that `python-dotenv` was not installed in `.venv`.
   - **Answer:** **B** — `check_setup.py` checks `os.getenv("OPENAI_API_KEY")` before making any network request. Missing/misnamed `.env` files fail locally with `not found`, whereas `401` or `insufficient_quota` come back from OpenAI's API after the key is successfully loaded.
12. **Which operational habit prevents subtle runtime bugs across the three exercise formats (`.ipynb` notebooks, `.py` scripts, and Gradio apps)?**
   - **A.** Run all `.py` scripts from the system root directory and keep every Gradio app running simultaneously on port `7860`.
   - **B.** Copy `.env` into every subfolder and switch the notebook kernel back to system Python before running Gradio.
   - **C.** Select the `.venv` kernel for notebooks, run `.py` scripts from inside their specific module folder so relative data paths resolve, and stop (`Ctrl+C`) any running Gradio app on `127.0.0.1:7860` before launching the next one.
   - **D.** Deactivate `.venv` before starting Gradio apps so they can share the global port `7860` socket.
   - **Answer:** **C** — Each format has one key habit: notebooks need the `.venv` kernel selected, scripts expect to run inside their module folder for relative paths, and Gradio apps share `http://127.0.0.1:7860` so the prior server must be stopped with `Ctrl+C`.
