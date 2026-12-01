# Revision Notes: LangChain Foundations

A fast, conceptual revision guide for `02-langchain-foundation`. Focused on the core LangChain mental models — prompt templates, provider-agnostic chat models, LCEL chains, cloud vs. local trade-offs, `AIMessage` anatomy, and zero-code observability — without boilerplate code clutter.

---

## Index

1. [Reproducible Setup, Secrets & Provider Portability](#1-reproducible-setup-secrets--provider-portability) (`pyproject.toml`, `sample.env.example`, `sample_data.py`)
2. [Safe Environment Verification](#2-safe-environment-verification) (`01_hello_world_env_setup.py`)
3. [Core LangChain Primitives & LCEL Chains](#3-core-langchain-primitives--lcel-chains) (`02_summary_chain_openai.py`)
4. [Cloud vs. Local Models: Swapping to Ollama](#4-cloud-vs-local-models-swapping-to-ollama) (`03_summary_chain_ollama.py`)
5. [Anatomy of the `AIMessage` Response Object](#5-anatomy-of-the-aimessage-response-object) (`04_inspect_the_response_object.py`)
6. [Zero-Code Observability with LangSmith Tracing](#6-zero-code-observability-with-langsmith-tracing) (`.env` configuration)
7. [How All Building Blocks Connect](#7-how-all-building-blocks-connect)
8. [Quick Self-Check Questions](#8-quick-self-check-questions)

---

## 1. Reproducible Setup, Secrets & Provider Portability

**Reference files:** `pyproject.toml`, `sample.env.example`, `sample_data.py`

### Concept

Building reliable AI workflows starts before writing any prompt: you need **locked dependencies**, **config-driven secrets and model selection**, and a **fixed test input** so you can evaluate model changes objectively.

### Key Mental Models

1. **Modular LangChain architecture**: LangChain splits its ecosystem into focused packages rather than one monolith:
   1. `langchain-core` — The universal abstractions (`PromptTemplate`, `RunnableSequence`, `AIMessage`).
   2. Provider packages (`langchain-openai`, `langchain-ollama`) — Thin adapters that plug specific LLM backends into those same core interfaces.
   3. `langchain` — High-level orchestration (chains and agents).
2. **Provider portability via OpenAI-compatible APIs**: Many cloud providers (like Groq) implement OpenAI's HTTP schema. Changing `OPENAI_BASE_URL`, `OPENAI_API_KEY`, and `OPENAI_MODEL` in `.env` switches providers with **zero Python code changes**.
3. **Controlled experiments with shared input**: Keeping a single biography (`PERSON_INFORMATION` in `sample_data.py`) across all scripts lets you compare cloud vs. local models on the exact same input — isolating model quality from prompt or data differences.
4. **`.env` discipline**: Never commit `.env` to Git; write `KEY=value` with no spaces around `=` and no extra quotes.

---

## 2. Safe Environment Verification

**Reference file:** `01_hello_world_env_setup.py` *(runs with or without an API key)*

### Concept

Before making paid network calls, a healthy AI project verifies two basics: the virtual environment is active and required secrets are loaded into `os.environ` — **without ever printing raw API keys** to terminals, logs, or screenshots.

### Key Mental Models

1. **Load environment early**: Calling `load_dotenv()` at startup populates `os.environ` from `.env` before any SDK initializes.
2. **Precedence rule**: Variables already exported in your terminal shell take precedence over `.env` by default — useful for temporary overrides in CI/CD or testing.
3. **Safe secret verification**: Rather than printing a key, inspect only its prefix (e.g., `'sk-proj-'` vs. `'gsk_'`) and character length. That confirms both presence and key type while preventing accidental credential leaks.

---

## 3. Core LangChain Primitives & LCEL Chains

**Reference file:** `02_summary_chain_openai.py` *(requires `OPENAI_API_KEY`)*

### Concept

Instead of gluing raw strings and provider-specific HTTP calls together, LangChain models every component as a **`Runnable`** — a standard unit with a uniform interface (`.invoke()`, `.batch()`, `.stream()`). Almost every LangChain application starts by composing three primitives using **LCEL (LangChain Expression Language)**:

1. **`PromptTemplate`**: Separates reusable prompt structure (instructions + `{placeholder}` slots) from dynamic runtime data.
2. **Chat Model (`ChatOpenAI`)**: A standardized wrapper around an LLM provider that accepts formatted prompts and returns structured messages.
3. **Chain (`prompt | llm`)**: The pipe operator (`|`) composes components into a **`RunnableSequence`**, automatically feeding the output of the left step into the input of the right step.

### Data Flow

```text
{"information": "<bio text>"}
        │
        ▼
  PromptTemplate         fills {information} → formatted prompt
        │
        ▼
  ChatOpenAI             sends prompt to model (temperature=0)
        │
        ▼
  AIMessage              .text → plain string answer
```

### Key Mental Models

1. **Prompt as an output contract**: Specifying explicit structure (e.g., *"1. headline, 2. three-bullet summary, 3. one interview question"*) and grounding (*"Using only this text"*) keeps the **shape** of the output consistent even though exact LLM wording varies across runs.
2. **Always read `response.text` instead of `response.content`**: Newer OpenAI models use the Responses API, where `.content` can be a `list` of structured content blocks rather than a string. `.text` normalizes the reply into a plain Python `str` across all providers.
3. **Temperature compatibility**: Setting `temperature=0` requests deterministic sampling; for reasoning models that do not accept custom temperatures, LangChain automatically drops the parameter so your code stays portable.

---

## 4. Cloud vs. Local Models: Swapping to Ollama

**Reference file:** `03_summary_chain_ollama.py` *(runs locally — requires Ollama + `gemma3:270m`)*

### Concept

Because every LangChain chat model implements the exact same `Runnable` contract, swapping a paid cloud API (`ChatOpenAI`) for a free, private local model (`ChatOllama`, talking to Ollama's local server at `localhost:11434`) is a **one-line change**. The `PromptTemplate`, pipe operator (`|`), `.invoke()`, and `response.text` remain completely untouched.

### Cloud vs. Local Trade-Offs

1. **Why run locally (Ollama)**:
   1. **Zero per-token cost** and **complete data privacy** (prompts never leave your machine).
   2. **Works offline** — great for prototyping, air-gapped environments, and learning.
2. **The model-size vs. instruction-following trade-off**:
   1. Tiny models like `gemma3:270m` (~300 MB, 270M parameters) are fast and run on almost any laptop, but frequently struggle with strict formatting contracts (e.g., returning 4 bullets instead of 3 or skipping a requested section).
   2. Larger local models (e.g., `gemma4`, ~10 GB) follow instructions far better, but require significantly more RAM/VRAM and run slower.
   3. Cloud frontier models give the strongest reasoning and instruction adherence, at the cost of API fees, latency over the internet, and sending data to a third party.
3. **Common local failure modes**:
   1. `ConnectionError` → Ollama's background server isn't running (`ollama serve`).
   2. Model not found → The weights haven't been downloaded locally yet (`ollama pull <model>`).

---

## 5. Anatomy of the `AIMessage` Response Object

**Reference file:** `04_inspect_the_response_object.py` *(supports OpenAI or `--local` for Ollama)*

### Concept

Calling `chain.invoke()` does **not** return a bare string — it returns an **`AIMessage`** object. Production AI systems need far more than raw text: they need to track token spend, debug provider behavior, distinguish conversation roles, and detect when the model wants to call a tool.

### What Lives Inside `AIMessage`

1. **`type`**: Always `"ai"` — distinguishes assistant messages from `"human"`, `"system"`, and `"tool"` messages in multi-turn conversations.
2. **`text` vs. `content`**:
   1. `.text` is the normalized plain-string reply (use this in application logic).
   2. `.content` is the raw provider payload (either a `str` or a `list` of content blocks on newer Responses-API models).
3. **`tool_calls`**: An empty list `[]` for normal text replies; populated with structured tool-invocation requests when building agents. This single field is the bridge from chains to agents.
4. **`usage_metadata` (Standardized)**: Provider-independent token counts (`input_tokens`, `output_tokens`, `total_tokens`) used for cost estimation, rate-limit tracking, and context budgeting.
5. **`response_metadata` (Provider-Specific)**: Raw backend details — e.g., OpenAI includes `model_name`, `status`, and `model_provider`, while Ollama includes `model`, `done_reason`, and `total_duration`.
6. **`id`**: Unique identifier for the individual model response, useful for logging and tracing.

---

## 6. Zero-Code Observability with LangSmith Tracing

**Configuration:** `.env` *(automatically instruments scripts `02`, `03`, and `04`)*

### Concept

Debugging LLM apps with `print()` statements quickly becomes unmanageable once prompts grow or chains gain multiple steps. **Observability** lets you inspect the exact prompt sent, the latency of every step, and the token cost — and LangChain enables this natively with **LangSmith** via three environment variables (`LANGSMITH_TRACING=true`, `LANGSMITH_API_KEY`, `LANGSMITH_PROJECT`) and **zero Python code changes**.

### What a Trace Shows

1. **Top-level `RunnableSequence` trace**: Groups the entire `chain.invoke()` execution as one timeline.
2. **Child Step 1 — `PromptTemplate`**: Displays the exact rendered prompt after `{information}` substitution, so you can verify what the model actually saw.
3. **Child Step 2 — `ChatOpenAI` / `ChatOllama`**: Records latency, input/output token counts, estimated cost, and raw response metadata.
4. **Provider-agnostic comparison**: Works identically for OpenAI, Groq, and local Ollama runs, allowing side-by-side quality and latency benchmarking.

---

## 7. How All Building Blocks Connect

1. **Safe Configuration (`01`, `sample.env.example`)**: `load_dotenv()` injects secrets and model overrides from `.env` into `os.environ` without hardcoding credentials.
2. **Composable Pipelines (`02`)**: `PromptTemplate | ChatModel` creates a `RunnableSequence` that cleanly separates prompt structure from runtime input (`sample_data.py`).
3. **Provider Abstraction (`03`)**: Because every chat model shares the `Runnable` interface, swapping `ChatOpenAI` for `ChatOllama` (or rerouting to Groq via `OPENAI_BASE_URL`) leaves the rest of the pipeline unchanged.
4. **Structured Responses & Agent Readiness (`04`)**: Every call returns an `AIMessage` carrying `.text`, standardized `usage_metadata`, provider `response_metadata`, and `tool_calls` — preparing you directly for tool-calling agents.
5. **Observability (LangSmith)**: Flipping `LANGSMITH_TRACING=true` in `.env` turns on full prompt, latency, and token visibility without touching code.

---

## 8. Quick Self-Check Questions

1. **Why should `load_dotenv()` run before initializing LangChain models, and what wins if a variable is already exported in your shell?**
   - It populates `os.environ` so SDKs automatically discover `OPENAI_API_KEY` and `LANGSMITH_*`. Already-exported shell variables win over `.env` by default.
2. **What does the pipe operator (`prompt | llm`) create in LangChain?**
   - A **`RunnableSequence`** (LCEL chain) where calling `.invoke({...})` feeds the rendered prompt directly into the chat model.
3. **Why should you read `response.text` instead of `response.content`?**
   - Newer OpenAI models using the Responses API can return `.content` as a `list` of content blocks; `.text` always returns a plain string across all providers.
4. **Why does switching from OpenAI to local Ollama only take one line of code, and what trade-off do you make with a tiny local model like `gemma3:270m`?**
   - Both `ChatOpenAI` and `ChatOllama` implement LangChain's `Runnable` interface. Tiny local models are free, private, and offline, but have weaker instruction-following and formatting reliability than larger local or cloud models.
5. **What is the difference between `response.usage_metadata` and `response.response_metadata` on an `AIMessage`?**
   - `usage_metadata` gives standardized, provider-independent token counts (`input_tokens`, `output_tokens`, `total_tokens`), whereas `response_metadata` contains raw provider-specific fields (like OpenAI's `status` vs. Ollama's `total_duration`).
6. **How do you enable LangSmith tracing across all scripts without changing Python code?**
   - Set `LANGSMITH_TRACING=true`, `LANGSMITH_API_KEY`, and `LANGSMITH_PROJECT` in `.env`.
