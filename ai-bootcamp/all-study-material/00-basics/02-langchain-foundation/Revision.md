# Revision Notes: LangChain Foundations

A detailed, self-contained revision guide for all runnable examples in `02-langchain-foundation`, complete with annotated code snippets, step-by-step breakdowns, expected behavior, and recall questions.

---

## Index

1. [Shared Setup, Environment, and Sample Data](#1-shared-setup-environment-and-sample-data) (`pyproject.toml`, `sample.env.example`, `sample_data.py`)
2. [Hello World & Safe Environment Setup](#2-hello-world--safe-environment-setup) (`01_hello_world_env_setup.py`)
3. [Your First LangChain Chain (OpenAI)](#3-your-first-langchain-chain-openai) (`02_summary_chain_openai.py`)
4. [Swapping to a Local Open-Weights Model (Ollama)](#4-swapping-to-a-local-open-weights-model-ollama) (`03_summary_chain_ollama.py`)
5. [Inspecting the `AIMessage` Response Object](#5-inspecting-the-aimessage-response-object) (`04_inspect_the_response_object.py`)
6. [Zero-Code Observability with LangSmith Tracing](#6-zero-code-observability-with-langsmith-tracing) (`.env` configuration)
7. [How All Building Blocks Connect](#7-how-all-building-blocks-connect)
8. [Quick Self-Check Questions](#8-quick-self-check-questions)

---

## 1. Shared Setup, Environment, and Sample Data

**Files:** `pyproject.toml`, `sample.env.example`, `sample_data.py`

### Concept

Every script in this module uses `uv` for reproducible dependencies, a `.env` file for secret keys and provider overrides, and a shared `PERSON_INFORMATION` biography string so you can compare cloud and local models on the exact same input.

### Key Dependencies (`pyproject.toml`)

1. `langchain>=1.4` — High-level LangChain framework.
2. `langchain-core>=1.4` — Core abstractions including `PromptTemplate`, `RunnableSequence` (`|`), and `AIMessage`.
3. `langchain-openai>=1.7` — OpenAI (and OpenAI-compatible, e.g., Groq) chat model integration (`ChatOpenAI`).
4. `langchain-ollama>=1.0` — Local Ollama chat model integration (`ChatOllama`).
5. `python-dotenv>=1.1` — Loads key-value pairs from `.env` into `os.environ`.
6. Optional dev formatters (`black>=25.1`, `isort>=6.0`) — Run via `uv run black .` and `uv run isort .` (also listed in `requirements.txt`).

### Environment Configuration (`sample.env.example`)

```dotenv
# Option A — OpenAI (default)
OPENAI_API_KEY=sk-paste-your-openai-key-here
# OPENAI_MODEL=gpt-5.6-sol

# Option B — Groq (OpenAI-compatible free tier, no code changes needed)
# OPENAI_API_KEY=gsk_paste-your-groq-key-here
# OPENAI_BASE_URL=https://api.groq.com/openai/v1
# OPENAI_MODEL=llama-3.3-70b-versatile

# Local model override (Ollama)
# OLLAMA_MODEL=gemma3:270m

# Optional LangSmith tracing
# LANGSMITH_TRACING=true
# LANGSMITH_API_KEY=lsv2_paste-your-langsmith-key-here
# LANGSMITH_PROJECT=section-01-langchain-foundations
```

### Shared Input (`sample_data.py`)

```python
PERSON_INFORMATION = """
Avul Pakir Jainulabdeen Abdul Kalam (15 October 1931 – 27 July 2015) was an
Indian aerospace scientist and statesman who served as the 11th President of
India from 2002 to 2007...
"""
```

### Key Takeaways

1. **Provider portability via `.env`**: Switching from OpenAI to Groq requires zero Python changes because Groq exposes an OpenAI-compatible endpoint (`OPENAI_BASE_URL`).
2. **Single source of truth for test input**: Keeping `PERSON_INFORMATION` in `sample_data.py` ensures fair apples-to-apples comparisons across scripts `02`, `03`, and `04`, and lets you swap in any biography without touching chain code.
3. **Formatting rules for `.env`**: Never commit `.env` to git, and write `KEY=value` with no spaces around `=` and no quotes.

---

## 2. Hello World & Safe Environment Setup

**File:** `01_hello_world_env_setup.py` (runs with or without an API key)

### Concept

Before invoking any LLM, verify two fundamentals: your `uv` virtual environment works and your `.env` secrets load into `os.environ` safely — without ever printing a raw API key to the terminal.

### Code Snippet

```python
import os

from dotenv import load_dotenv

load_dotenv()


def describe_secret(name: str) -> str:
    value = os.environ.get(name)
    if not value:
        return f"{name} is missing ❌  → copy .env.example to .env and add your key"
    return f"{name} loaded ✅  (starts with {value[:8]!r}, {len(value)} characters)"


def main() -> None:
    print("Hello from Future with Shivank — AI Harness!")
    print(describe_secret("OPENAI_API_KEY"))

    tracing = os.environ.get("LANGSMITH_TRACING", "(not set)")
    hint = (
        "→ tracing is optional, see Script 02"
        if tracing != "true"
        else "→ runs will appear in LangSmith"
    )
    print(f"LANGSMITH_TRACING = {tracing} {hint}")
```

### Line-by-Line Breakdown

1. `load_dotenv()` reads `.env` from the current directory (or parent directories) and loads each `KEY=value` pair into `os.environ`. Existing shell environment variables take precedence over `.env`.
2. `os.environ.get(name)` safely looks up the variable and returns `None` instead of crashing if it is missing.
3. `value[:8]!r` and `len(value)` confirm the key type (e.g., `'sk-proj-'` or `'gsk_'`) and length while keeping the secret masked from logs and screenshots.
4. Checking `LANGSMITH_TRACING` verifies whether automatic tracing is enabled.

### Expected Output

```text
Hello from Future with Shivank — AI Harness!
OPENAI_API_KEY loaded ✅  (starts with 'sk-proj-', 164 characters)
LANGSMITH_TRACING = (not set) → tracing is optional, see Script 02
```

---

## 3. Your First LangChain Chain (OpenAI)

**File:** `02_summary_chain_openai.py` (requires `OPENAI_API_KEY`)

### Concept

Every LangChain application builds on three core primitives connected with **LCEL** (LangChain Expression Language):

1. **`PromptTemplate`** — A reusable text template with `{placeholder}` variables filled at runtime.
2. **Chat Model (`ChatOpenAI`)** — A standardized Python wrapper around an LLM provider.
3. **Chain (`prompt | llm`)** — The pipe operator composes components into a `RunnableSequence` where the output of the left step becomes the input of the right step.

### Code Snippet

```python
import os

from dotenv import load_dotenv

load_dotenv()

from langchain_core.prompts import PromptTemplate
from langchain_openai import ChatOpenAI
from sample_data import PERSON_INFORMATION

OPENAI_MODEL = os.getenv("OPENAI_MODEL", "gpt-5.6-sol")

PROFILE_TEMPLATE = """Here is a short biography:
{information}

Using only this text, give me:
1. A one-line headline about this person
2. A three-bullet summary a 12-year-old would understand
3. One question you would ask them in an interview
"""


def build_profile_chain(model_name: str):
    profile_prompt_template = PromptTemplate(
        input_variables=["information"], template=PROFILE_TEMPLATE
    )
    llm = ChatOpenAI(temperature=0, model=model_name)
    return profile_prompt_template | llm


def main() -> None:
    print("Hello from Future with Shivank — AI Harness!")
    print(f"Model: {OPENAI_MODEL}\n")

    chain = build_profile_chain(OPENAI_MODEL)
    response = chain.invoke(input={"information": PERSON_INFORMATION})
    print(response.text)
```

### Step-by-Step Breakdown

1. **`load_dotenv()` before LangChain imports**: Ensures environment variables (including `OPENAI_API_KEY` and `LANGSMITH_*`) are present before clients initialize.
2. **Output contract in `PROFILE_TEMPLATE`**: The numbered 3-part request (`1. headline`, `2. three-bullet summary`, `3. interview question`) plus `"Using only this text"` constrains both grounding and structure across runs.
3. **`PromptTemplate(input_variables=["information"], template=PROFILE_TEMPLATE)`**: Declares the expected `{information}` placeholder and produces a `StringPromptValue` when invoked.
4. **`ChatOpenAI(temperature=0, model=model_name)`**: Configures deterministic sampling (`temperature=0`). Note that GPT-5.x reasoning models ignore custom temperature and LangChain drops it automatically, so this remains safe across model families.
5. **`profile_prompt_template | llm`**: Creates a `RunnableSequence`.
6. **`chain.invoke(input={"information": PERSON_INFORMATION})`**: Executes the pipeline once, returning an `AIMessage`.
7. **`response.text` instead of `response.content`**: Newer OpenAI models reply via the Responses API where `.content` can be a `list` of content blocks. `.text` always returns a plain Python `str` across all providers.

### Data Flow

```text
{"information": "<bio text>"}
        │
        ▼
  PromptTemplate         fills {information} → StringPromptValue
        │
        ▼
  ChatOpenAI             sends prompt to OpenAI API
        │
        ▼
  AIMessage              response.text → plain string answer
```

---

## 4. Swapping to a Local Open-Weights Model (Ollama)

**File:** `03_summary_chain_ollama.py` (runs locally — requires Ollama + `ollama pull gemma3:270m`)

### Concept

Because LangChain gives every chat model the exact same `Runnable` interface, switching from a paid cloud API (`ChatOpenAI`) to a free local open-weights model (`ChatOllama`) requires changing **one line**. The prompt template, pipe operator (`|`), `.invoke()`, and `response.text` stay identical.

### Code Snippet

```python
import os

from dotenv import load_dotenv

load_dotenv()

from langchain_core.prompts import PromptTemplate
from langchain_ollama import ChatOllama
from sample_data import PERSON_INFORMATION

OLLAMA_MODEL = os.getenv("OLLAMA_MODEL", "gemma3:270m")


def build_profile_chain(model_name: str):
    profile_prompt_template = PromptTemplate(
        input_variables=["information"], template=PROFILE_TEMPLATE
    )

    # Script 02: llm = ChatOpenAI(temperature=0, model="gpt-5.6-sol")
    llm = ChatOllama(temperature=0, model=model_name)  # talks to localhost:11434

    return profile_prompt_template | llm


def main() -> None:
    chain = build_profile_chain(OLLAMA_MODEL)
    response = chain.invoke(input={"information": PERSON_INFORMATION})
    print("Ollama URL:", chain.last._client._client.base_url)
    print(response.text)
```

### Step-by-Step Breakdown

1. **One-line swap**: `ChatOpenAI(...)` is replaced by `ChatOllama(temperature=0, model=model_name)`, which connects to Ollama's local HTTP server at `http://localhost:11434`.
2. **Model size vs. instruction-following trade-off**:
   1. `gemma3:270m` (~300 MB, 270M parameters) runs fast, free, and privately offline, but often misses strict formatting instructions (e.g., returning 4 bullets instead of 3 or omitting the interview question).
   2. Larger local models (e.g., `OLLAMA_MODEL=gemma4`, ~10 GB) improve instruction following at the cost of memory and speed.
3. **Inspecting the chain's last step**: `chain.last` accesses the final `Runnable` in the `RunnableSequence` (`ChatOllama`), letting the script print its underlying `base_url`.
4. **Common troubleshooting**:
   1. `ConnectionError` — Ollama is not running (start the app or run `ollama serve`).
   2. `model 'gemma3:270m' not found` — Run `ollama pull gemma3:270m`.

---

## 5. Inspecting the `AIMessage` Response Object

**File:** `04_inspect_the_response_object.py` (supports OpenAI by default or Ollama with `--local`)

### Concept

`chain.invoke()` does not return a raw string — it returns an **`AIMessage`** object containing the text, token counts, provider metadata, and (in agent workflows) `tool_calls`. Understanding this object is essential before building agents.

### Code Snippet

```python
import sys

from langchain_core.prompts import PromptTemplate
from sample_data import PERSON_INFORMATION


def make_llm(use_local: bool):
    if use_local:
        from langchain_ollama import ChatOllama

        return ChatOllama(temperature=0, model=OLLAMA_MODEL), OLLAMA_MODEL

    from langchain_openai import ChatOpenAI

    return ChatOpenAI(temperature=0, model=OPENAI_MODEL), OPENAI_MODEL


def inspect_ai_message(response) -> None:
    preview = response.text[:80].replace("\n", "\\n")
    print(f"type(response)        : {type(response).__name__}")
    print(f"response.type         : {response.type}")
    print(f"response.text[:80]    : {preview}...")
    print(f"response.tool_calls   : {response.tool_calls}")
    print(f"usage_metadata        : {response.usage_metadata}")
    print(f"response_metadata keys: {list(response.response_metadata.keys())}")
    print(
        f"model_name            : {response.response_metadata.get('model_name') or response.response_metadata.get('model')}"
    )
    print(f"response.id           : {response.id}")
    kind = type(response.content).__name__
    note = (
        "  (Responses-API content blocks) — that's why we use .text"
        if kind == "list"
        else ""
    )
    print(f"content is a          : {kind}{note}")


def main() -> None:
    use_local = "--local" in sys.argv
    llm, model_name = make_llm(use_local)
    chain = PromptTemplate.from_template(PROFILE_TEMPLATE) | llm
    response = chain.invoke({"information": PERSON_INFORMATION})
    inspect_ai_message(response)
```

### Anatomy of `AIMessage`

1. **`response.type`**: Always `"ai"` (distinguishes assistant turns from `"human"`, `"system"`, and `"tool"` messages).
2. **`response.text`**: The normalized plain-string answer — always prefer this over `.content`.
3. **`response.content`**: The raw payload — a `list` of content blocks on newer OpenAI Responses-API models, or a `str` on Ollama / older models.
4. **`response.tool_calls`**: Empty list `[]` for plain text replies; populated with structured tool-invocation requests when building agents.
5. **`response.usage_metadata`**: Provider-independent dictionary with `input_tokens`, `output_tokens`, and `total_tokens` — used to track cost and context usage.
6. **`response.response_metadata`**: Provider-specific metadata (e.g., OpenAI includes `model_name`, `status`, `model_provider`; Ollama includes `model`, `done_reason`, `total_duration`).
7. **`response.id`**: Unique identifier for the model response.

### Notable Shorthand Used Here

1. `PromptTemplate.from_template(PROFILE_TEMPLATE)` automatically infers `input_variables=["information"]` from the `{information}` placeholders in the string, making it shorter than passing `input_variables` explicitly.
2. Lazy imports inside `make_llm(use_local)` keep the script modular so only the chosen provider's class is imported at runtime.

---

## 6. Zero-Code Observability with LangSmith Tracing

**Configuration:** `.env` (applies automatically to scripts `02`, `03`, and `04`)

### Concept

When debugging prompts, latency, or token spend, you should not have to sprinkle `print()` statements across chains. LangChain natively emits execution traces to **LangSmith** whenever three environment variables are set — with zero Python code changes.

### Setup (`.env`)

```dotenv
LANGSMITH_TRACING=true
LANGSMITH_API_KEY=lsv2_...
LANGSMITH_PROJECT=section-01-langchain-foundations
```

### What Appears in LangSmith

1. Each `chain.invoke(...)` call creates a top-level **`RunnableSequence`** trace.
2. Child step 1 — **`PromptTemplate`**: Shows the exact rendered prompt after `{information}` substitution.
3. Child step 2 — **`ChatOpenAI` / `ChatOllama`**: Shows model latency, input/output token counts, estimated cost, and raw response metadata.
4. Works identically for OpenAI, Groq, and local Ollama runs so you can compare cloud vs. local performance side by side.

---

## 7. How All Building Blocks Connect

1. **Safe Configuration (`01`, `sample.env.example`)**: `load_dotenv()` loads secrets and model overrides from `.env` into `os.environ` without hardcoding credentials.
2. **Composable Chains (`02`)**: `PromptTemplate | ChatOpenAI` builds a `RunnableSequence` that cleanly separates prompt structure from input data (`sample_data.py`).
3. **Provider Abstraction (`03`)**: Because every chat model implements the same `Runnable` interface, swapping `ChatOpenAI` for `ChatOllama` (or routing OpenAI to Groq via `OPENAI_BASE_URL`) leaves the rest of the pipeline untouched.
4. **Structured Inspection & Agent Readiness (`04`)**: Every invocation returns an `AIMessage` carrying `.text`, `.usage_metadata`, `.response_metadata`, and `.tool_calls` — the exact bridge to tool-calling agents in the next module.
5. **Observability (LangSmith)**: Flipping `LANGSMITH_TRACING=true` in `.env` automatically records every prompt and model call for inspection.

---

## 8. Quick Self-Check Questions

1. **Why should scripts call `load_dotenv()` before initializing LangChain models, and what happens if a variable is already exported in the terminal?**
   - `load_dotenv()` populates `os.environ` from `.env` so SDKs can automatically read `OPENAI_API_KEY` and `LANGSMITH_*`. By default, variables already exported in the terminal win over `.env`.
2. **What does the pipe operator (`prompt | llm`) actually create in LangChain?**
   - It creates a **`RunnableSequence`** (LCEL chain) where calling `.invoke({...})` passes the output of `PromptTemplate` directly as the input to the chat model.
3. **Why do these scripts print `response.text` instead of `response.content`?**
   - Newer OpenAI models using the Responses API can return `.content` as a `list` of content blocks rather than a string. `.text` consistently returns a plain `str` across both cloud and local providers.
4. **How many lines of code change when switching `02_summary_chain_openai.py` to run locally on Ollama?**
   - One line in the chain builder: swapping `ChatOpenAI(...)` for `ChatOllama(...)` (plus its import). The template, pipe chain, `.invoke()`, and `response.text` stay identical.
5. **What is the difference between `response.usage_metadata` and `response.response_metadata` on an `AIMessage`?**
   - `usage_metadata` is LangChain's standardized, provider-independent token count (`input_tokens`, `output_tokens`, `total_tokens`), whereas `response_metadata` contains raw provider-specific fields (like OpenAI's `status` vs. Ollama's `done_reason` and `total_duration`).
6. **How do you enable LangSmith tracing for all scripts in this folder without editing any Python code?**
   - Set `LANGSMITH_TRACING=true`, `LANGSMITH_API_KEY=...`, and `LANGSMITH_PROJECT=...` in `.env` and re-run the scripts.
