<!--
Source: 04-agentic-bug-fixing.html
Title: 04. Agentic Bug Fixing | AI Study | TechToday
Description: Autonomous code debugging loops, safe tool sandboxing, test-driven verification, and bounded retries.
-->

# 04. Agentic Bug Fixing

A fast, conceptual revision guide for `04-agentic-bug-fixing`. Focused on how a self-healing coding agent works in LangGraph — the execute–fix–retest loop, shared Pydantic state, defensive handling of LLM-generated code, diff visualization, silent bugs, sandboxing, and inference-cost trade-offs — without boilerplate code clutter.

## Table of Contents

1. [The Self-Healing Agent Loop & LangGraph Architecture](#1-the-self-healing-agent-loop-langgraph-architecture)
2. [Shared State & Iterative Repair Mechanics](#2-shared-state-iterative-repair-mechanics)
3. [Prompting & Defensive Code Loading](#3-prompting-defensive-code-loading)
4. [Interactive Diff Viewer & Failure Modes (Silent Bugs vs. Crashes)](#4-interactive-diff-viewer-failure-modes-silent-bugs-vs-crashes)
5. [Production Readiness: Safety, Sandboxing & Inference Optimization](#5-production-readiness-safety-sandboxing-inference-optimization)
6. [How All Building Blocks Connect](#6-how-all-building-blocks-connect)
7. [Quick Self-Check Questions](#7-quick-self-check-questions)
---

<a id="1-the-self-healing-agent-loop-langgraph-architecture"></a>

## 1. The Self-Healing Agent Loop & LangGraph Architecture

**Reference files:** `agentic-bug-fixing-code/agentic_bug_fixing_openai.py`, `agentic-bug-fixing-notes/agentic_bug_fixing_code_explainer.html`

### Concept

An **agentic bug fixer** runs a Python function with given inputs, catches any runtime crash, asks an LLM to rewrite the function so it handles the error, dynamically loads the rewritten version, and re-runs it — repeating until it succeeds or hits a retry cap. This **"test → fix → re-test → stop after N tries"** loop is the core pattern behind modern coding agents.

### How the Graph Works

<!-- diagram:m04-d1 -->
**Figure 1: Self-Healing LangGraph Execution & Repair Loop — SELF-HEALING GRAPH**

*LangGraph orchestrates autonomous debugging as a bounded cycle: code_execution_node runs the target function and error_router exits immediately on success or MAX_FIX_ATTEMPTS=3, while crashes route through code_fix_node and always loop back for re-verification.*

```mermaid
flowchart LR
    S0["START & State: • Live fn + source str · • Input args [10, 0]"]
    S1["Execute & Route: • Run fn(*arguments) · • Pass or >=3 -> END"]
    S2["LLM Code Fix: • Latest code + args · • ExcType: msg context"]
    S3["Reload & Count: • Clean & exec() load · • Update State.function"]
    S0 -->|"enter"| S1
    S1 -->|"crash < 3"| S2
    S2 -->|"patch"| S3
    S3 -.->|"Fixed edge: re-test in exec_node -> END if ok"| S1
```
<!-- /diagram:m04-d1 -->

### Key Mental Models

1. **The four anatomy parts of any agent**:
   1. **Brain**: The LLM (`ChatOpenAI(model="gpt-5-mini")`) inside `code_fix_node` that diagnoses the crash and writes replacement code.
   2. **Hands (tools)**: Executing the target function and dynamically loading code with `exec()`.
   3. **Memory**: The shared `State` object passed between nodes.
   4. **Loop + brakes**: LangGraph edges (`add_edge`, `add_conditional_edges`), `error_router`, and `MAX_FIX_ATTEMPTS = 3`.
2. **The car service centre analogy**:
   1. **Nodes** are workstations (`code_execution_node` test-drives the car; `code_fix_node` repairs it).
   2. **State** is the shared job card each workstation reads from and writes updates to.
   3. **Conditional edge (`error_router`)** is the supervisor who inspects the job card and routes either to `END` or back to repairs — without mutating the state itself.
   4. **Fixed edge** (`code_fix_node` → `code_execution_node`) guarantees every proposed fix is verified before finishing.
3. **Observing a single trace**: Using `agent.graph.stream(state, stream_mode="updates")`, a one-shot fix takes **3 node runs and 1 LLM call**: `code_execution_node` (crashes) → `code_fix_node` (`attempts=1`, loads new function) → `code_execution_node` (succeeds, saves `result`) → `END`.

---

### Code Reference

**Agentic Bug Fixing Openai** (`agentic-bug-fixing-code/agentic_bug_fixing_openai.py`)

```python
# ---------------------------------------------------------------------------
# STEP 0: Imports and settings
# ---------------------------------------------------------------------------
import ast          # reads Python code as a tree, so we can find the "def" name
import difflib      # makes a git-style "before vs after" diff
import html         # escapes text so it is safe to show inside HTML
import inspect      # gets the source code (text) of a Python function
import json         # parses the arguments the user types in the UI, e.g. [10, 0]
import re           # regex, used to strip ```python fences from GPT's reply
import sys          # reads the --ui command-line flag
import textwrap     # removes extra indentation from code
from typing import Any, Callable

from dotenv import load_dotenv                         # loads OPENAI_API_KEY from the .env file
from langchain_core.prompts import ChatPromptTemplate  # a prompt with {blanks} to fill
from langchain_openai import ChatOpenAI                # <-- the OpenAI chat model (was ChatGroq)
from langgraph.graph import StateGraph, END            # builds the agent's flowchart
from pydantic import BaseModel                         # defines the shape of our "State"

load_dotenv()

MODEL_NAME = "gpt-5-mini"   # the OpenAI model that writes the fixes
MAX_FIX_ATTEMPTS = 3        # safety brake: bounds retries so a bad fix cannot loop forever


# ---------------------------------------------------------------------------
# STEP 1: The State  =  the "job card" every node reads from and writes into
# ---------------------------------------------------------------------------
# Using a Pydantic BaseModel (instead of a plain dict) gives LangGraph typed,
# validated fields with safe defaults across the execute -> fix -> re-test loop.
class State(BaseModel):
    function: Callable              # the actual Python function object we will run
    function_string: str            # the ORIGINAL source code, as text
    arguments: list                 # inputs to call the function with, e.g. [10, 0]
    error: bool = False             # did the last run crash?
    error_description: str = ""     # the crash message, e.g. "ZeroDivisionError: division by zero"
    new_function_string: str = ""   # the fixed code written by GPT ("" = no fix needed)
    attempts: int = 0               # how many times we have asked GPT to fix it (checked against MAX_FIX_ATTEMPTS)
    result: Any = None              # what the function returned on its last good run
# -> Example State after Attempt 0 crash:
#    State(function=<fn divide>, arguments=[10, 0], error=True,
#          error_description='ZeroDivisionError: division by zero',
#          new_function_string='', attempts=0, result=None)


# ---------------------------------------------------------------------------
# STEP 2: The prompt we send to GPT
# ---------------------------------------------------------------------------
# Words inside {curly braces} are placeholders populated from `State` at run time.
# Explicit formatting rules ("exact same function name", "no ``` fences") keep
# the LLM output directly parseable by `ast.parse()` and `exec()`.
FIX_PROMPT = ChatPromptTemplate.from_template(
    "You are fixing a Python function that crashed.\n\n"
    "Function:\n{function_string}\n\n"
    "It was called with these arguments: {arguments}\n"
    "It raised this error: {error_description}\n\n"
    "Rewrite the function so it handles this error gracefully by returning an "
    "error message (a string) instead of crashing.\n"
    "Rules:\n"
    "- Use the exact same function name and parameters.\n"
    "- Return only the function definition: no explanation, no markdown, no ``` fences."
)
# -> ChatPromptTemplate(input_variables=['arguments', 'error_description',
#      'function_string']); when invoked on Attempt 1, renders a HumanMessage with
#      divide(a, b), args [10, 0], and 'ZeroDivisionError: division by zero'.


# ---------------------------------------------------------------------------
# STEP 3: Small helper functions
# ... (see full file: agentic_bug_fixing_openai.py)
```

**Sample Output:**

```text
$ python agentic_bug_fixing_openai.py
[Attempt 0] Running divide(10, 0)...
  ✗ Crashed: ZeroDivisionError: division by zero
[Attempt 1] Asking gpt-5-mini to patch `divide`...
  ✓ Re-running patched `divide(10, 0)` -> 'Error: Cannot divide by zero.'

--- original
+++ fixed
@@ -1,2 +1,4 @@
 def divide(a, b):
+    if b == 0:
+        return "Error: Cannot divide by zero."
     return a / b

Final result: Error: Cannot divide by zero. (fixed in 1 attempt)
```

---

<a id="2-shared-state-iterative-repair-mechanics"></a>

## 2. Shared State & Iterative Repair Mechanics

**Reference files:** `agentic-bug-fixing-code/agentic_bug_fixing_openai.py`, `agentic-bug-fixing-notes/agentic_bug_fixing_code_explainer.html`

### Concept

In LangGraph, `StateGraph(State)` passes a single structured state object around the graph. Each node returns **only the fields it changed**, and LangGraph merges those partial updates into the state. Defining `State` as a Pydantic `BaseModel` enforces field names, types, and defaults so typos fail loudly instead of silently.

### Key Mental Models

1. **Why `State` holds both `function` and `function_string`**:
   1. `function` is the live, callable Python object that `code_execution_node` runs.
   2. `function_string` is the original source text (extracted via `inspect.getsource()` + `textwrap.dedent()`) that GPT reads and the UI diffs against.
2. **Iterative improvement across retries**:
   1. `code_fix_node` sends `state.new_function_string or state.function_string` to GPT.
   2. On attempt 2+, GPT sees its **latest attempt** instead of starting over from the original broken code.
3. **Rich error context improves fix quality**:
   1. Recording `f"{type(e).__name__}: {e}"` instead of `str(e)` gives GPT the exception class (e.g., `KeyError: 'INVALID'` rather than just `'INVALID'`).
   2. Passing serialized `arguments` (`json.dumps(...)`) shows GPT the exact input that triggered the failure.
4. **Separation of concerns between fixing and running**:
   1. `code_fix_node` only generates and loads the new function — it never executes it.
   2. Re-running happens exclusively in `code_execution_node`, so a broken fix is caught cleanly by the graph loop instead of crashing the agent process.
5. **Store `result` in `State` to prevent duplicate runs**:
   1. Saving `result` on a successful execution lets `run()` and `execute()` return the answer directly without invoking the function a second time — critical if the function has side effects (e.g., charging a card or sending an email).

### Trade-Offs & Pitfalls

1. **Unbounded loops burn money**: Without `MAX_FIX_ATTEMPTS`, a stubborn bug loops until LangGraph's recursion limit, making paid LLM calls on every lap.
2. **Silent state corruption**: Using an untyped dictionary instead of Pydantic `BaseModel` makes misspelled keys (e.g., `erorr`) invisible bugs.

---

---

<a id="3-prompting-defensive-code-loading"></a>

## 3. Prompting & Defensive Code Loading

**Reference files:** `agentic-bug-fixing-code/agentic_bug_fixing_openai.py`, `agentic-bug-fixing-notes/agentic_bug_fixing_code_explainer.html`

### Concept

`FIX_PROMPT` is a `ChatPromptTemplate` piped into the model via LangChain's LCEL syntax (`FIX_PROMPT | self.llm`). Because LLMs are probabilistic text generators, **prompt instructions are requests, not guarantees** — the host program must defensively sanitize, parse, and load whatever text the model returns.

### How Text Becomes a Callable Function

<!-- diagram:m04-d2 -->
**Figure 2: Defensive LLM Code Sanitization & Dynamic Loading — DEFENSIVE LOADER**

*Prompt rules are requests rather than guarantees: the host pipeline strips markdown fences, normalizes indentation, validates syntax via AST, and compiles the replacement inside an isolated namespace — recovering gracefully if generated code fails to load.*

```mermaid
flowchart LR
    S0["Raw LLM Reply: • Probabilistic text · • May add ``` fences"]
    S1["clean_llm_code(): • Regex strips fences · • textwrap.dedent()"]
    S2["AST & exec() Load: • ast.parse checks def · • exec(code, namespace)"]
    S3["Live Callable: • namespace[orig_name] · • Same signature kept"]
    S0 -->|"sanitize"| S1
    S1 -->|"compile"| S2
    S2 -->|"lookup"| S3
    S2 -.->|"SyntaxError / bad def? Keep prior fn & retry"| S0
```
<!-- /diagram:m04-d2 -->

### Key Mental Models

1. **Prompts are part of your code contract**:
   1. Instructing GPT to keep the **exact same function name and parameters** is essential because `load_function_from_code()` looks up the new function by its original name (`state.function.__name__`).
2. **Defensive output cleaning (`clean_llm_code`)**:
   1. Even when told "no markdown, no ```` ``` ```` fences", LLMs frequently wrap code in fenced blocks or indent it.
   2. Regex extraction strips fences and `textwrap.dedent()` removes shared leading indentation (which would otherwise cause `IndentationError` inside `exec()`).
3. **AST parsing (`first_function_name`) beats naive inspection**:
   1. `ast.parse(code)` reads Python syntax as a tree **without executing it**, reliably finding the first top-level `def` / `async def` even when pasted code contains imports or helper classes.
4. **Recovering from unloadable LLM output**:
   1. If `exec()` fails (e.g., syntax error or renamed function), `code_fix_node` catches the exception, increments `attempts`, and keeps the previous function so the loop can retry cleanly up to `MAX_FIX_ATTEMPTS`.

---

---

<a id="4-interactive-diff-viewer-failure-modes-silent-bugs-vs-crashes"></a>

## 4. Interactive Diff Viewer & Failure Modes (Silent Bugs vs. Crashes)

**Reference files:** `agentic-bug-fixing-code/agentic_bug_fixing_openai.py`, `agentic-bug-fixing-notes/agentic_bug_fixing_code_explainer.html`

### Concept

The script supports both a quick terminal demo and a Gradio browser app (`--ui` flag) where users paste code and JSON arguments, run the agent, and inspect a GitHub-style red/green unified diff (`difflib.unified_diff` + `html.escape`) alongside original code, fixed code, and execution result. The 7 built-in examples illustrate both what exception-driven agents excel at and where they fundamentally fail.

### Key Mental Models

1. **What the 7 built-in examples test**:
   1. **Crashing bugs (6 examples)**: `ZeroDivisionError` (direct division, unused `margin` on 100% discount, unused `avg_discount` on zero quantity), `KeyError` (invalid coupon), `IndexError` (out-of-range product ID), and `TypeError` (formatting `None` price). All raise exceptions, so the agent detects and patches them.
   2. **Silent bug (1 example — `get_inventory_count`)**: Looking up a missing SKU with `dict.get(sku)` returns `None` without raising an exception. The agent reports **"No errors detected"**.
2. **Silent bugs require test assertions, not just crash detection**:
   1. An agent that only watches for exceptions cannot catch wrong return values or logic bugs.
   2. Detecting silent bugs requires **expected outputs / test suites** (e.g., checking `result != expected` or running multiple test cases). This is why production coding agents run automated test suites rather than just executing code.
3. **"Fixed" is not always "correct"**:
   1. Because `FIX_PROMPT` tells GPT to return an error string instead of crashing, a numeric function like `divide_two_numbers` now returns a `str` on failure.
   2. Downstream callers expecting a `float` may now break elsewhere. In real engineering, you must decide whether to raise a typed domain exception, return a sentinel/`None`, or log and alert — **your prompt encodes your architectural contract**.

---

---

<a id="5-production-readiness-safety-sandboxing-inference-optimization"></a>

## 5. Production Readiness: Safety, Sandboxing & Inference Optimization

**Reference files:** `agentic-bug-fixing-code/agentic_bug_fixing_openai.py`, `agentic-bug-fixing-notes/agentic_bug_fixing_code_explainer.html`, `agentic-bug-fixing-code/.env.example`

### Concept

Running LLM-written code with `exec()` on a developer's machine works for a classroom demo, but shipping a real self-healing agent requires **execution sandboxing**, **provider portability**, and **cost/latency engineering**.

### Safety & Sandboxing Pitfalls

1. **`exec()` runs with full host permissions**: Untrusted or hallucinated AI-generated code can delete files, exfiltrate `.env` secrets, make outbound network calls, or hang forever (`while True:`).
2. **Never expose the Gradio UI publicly**: Anyone with access to the UI can execute arbitrary Python on the host machine.
3. **Production requirement**: Execute AI-generated code inside an isolated sandbox (Docker container, E2B, locked-down VM, or timeout-bounded subprocess) with **no secrets, no network access, and strict CPU/time limits**.

### Provider Portability & Inference Optimization

1. **Provider swap in two lines**: Only `ChatOpenAI` is OpenAI-specific; switching from Groq (`ChatGroq`) to OpenAI or a self-hosted **vLLM** server (by setting `OPENAI_BASE_URL` in `.env`) leaves the graph, state, and UI untouched.
2. **Cost per request & hidden retry costs**: Every fix attempt is 1 LLM call (up to `MAX_FIX_ATTEMPTS = 3` calls per function). Tracking `reply.usage_metadata` exposes true token spend; retry caps protect your budget.
3. **Model choice trade-off**: Patching small Python functions rarely needs a frontier flagship model — smaller models (`gpt-5-mini`) optimize the quality/speed/cost triangle.
4. **Agent latency vs. model latency**: User-visible latency is the sum of execution + LLM call + code load + re-execution, multiplied across retries.
5. **Caching & streaming**:
   1. **Response caching**: Hashing `(code + error)` (`sha256`) avoids repeat LLM calls for identical crashes.
   2. **Streaming & TTFT**: Streaming via `self.fix_chain.stream(...)` improves perceived responsiveness (Time To First Token) in the UI instead of blocking until the full rewrite completes.

---

<!-- diagram:m04-d3 -->
**Figure 3: Classroom Demo vs. Production-Hardened Self-Healing Agent — PRODUCTION SAFETY**

*Moving a self-healing coding agent to production requires replacing host-level exec() and crash-only checks with isolated sandboxes, test-suite assertions that catch silent logic bugs, and SHA-256 caching to bound latency and token spend.*

```mermaid
flowchart TD
    subgraph TOP["CLASSROOM DEMO ARCHITECTURE (HOST PROCESS — TRUSTED LOCAL USE ONLY)"]
        direction LR
        T0["Crash-Only Check"]
        T1["Unrestricted exec()"]
        T2["Uncached Retries"]
        T0 --> T1
        T1 --> T2
    end
    subgraph BOT["PRODUCTION ARCHITECTURE (SANDBOXED, TEST-DRIVEN & COST-BOUNDED)"]
        direction LR
        B0["SHA-256 Fix Cache"]
        B1["Isolated Sandbox"]
        B2["Test Suite Gate"]
        B0 --> B1
        B1 --> B2
    end
    T1 -.->|"Harden execution boundary + add test assertions"| B1
```
<!-- /diagram:m04-d3 -->

---

<a id="6-how-all-building-blocks-connect"></a>

## 6. How All Building Blocks Connect

Every piece of `04-agentic-bug-fixing` fits into one cohesive self-healing architecture:

1. **Configuration & Model (`ChatOpenAI` + `.env`)**: Supplies a swappable LLM brain with secrets kept outside source code.
2. **Typed Memory (`State(BaseModel)`)**: Tracks the live callable, original and latest source strings, inputs, exception type/message, attempt counter, and final result.
3. **Cyclic Graph (`StateGraph`)**: Connects `code_execution_node` → `error_router` → `code_fix_node` → `code_execution_node` with `MAX_FIX_ATTEMPTS = 3` as the safety brake.
4. **Defensive Code Pipeline (`FIX_PROMPT | self.llm` → `clean_llm_code` → `ast.parse` → `exec`)**: Bridges probabilistic LLM text back into executable Python without crashing the agent loop on malformed output.
5. **Observability & UX (Terminal trace + Gradio diff viewer)**: Surfaces exactly what changed (`difflib.unified_diff`) and highlights the boundary between crash-fixing and test-driven verification.
6. **Production Guardrails (Sandboxing + Inference Optimization)**: Identifies what must be hardened — isolated execution, test suites, caching, streaming, and token/retry budgets — before deploying beyond a demo.

---

---

<a id="7-quick-self-check-questions"></a>

## 7. Quick Self-Check Questions


1. **Why does the LangGraph `State` model store both `function` (a `Callable`) and `function_string` (a `str`)?**
   - **A.** Because LangGraph cannot serialize `str` fields unless paired with a live Python object.
   - **B.** Because Python needs the live callable object to execute the function, while GPT needs the source text to rewrite it and the UI needs the original source to compute the diff.
   - **C.** Because `function` stores the patched version while `function_string` stores the JSON arguments.
   - **D.** Because `exec()` requires passing both the original callable and its source string as arguments.
   - **Answer:** **B** — `code_execution_node` invokes the live callable `state.function(*state.arguments)`, whereas `code_fix_node` sends source text to the LLM and the Gradio/CLI diff viewer compares the original `function_string` against `new_function_string`.
2. **Why should `code_fix_node` only generate and dynamically load the replacement function rather than executing it immediately?**
   - **A.** Because LangGraph forbids calling Python functions inside nodes that also call an LLM.
   - **B.** Because `exec()` can only compile a function once per node invocation.
   - **C.** Because `code_fix_node` does not have access to `state.arguments`.
   - **D.** So that if the patched function still crashes, `code_execution_node` catches the error, updates `State`, and lets `error_router` handle retries cleanly inside the graph loop.
   - **Answer:** **D** — Separating fixing from execution keeps all runtime exception handling, state updates, and retry routing centralized in `code_execution_node` and `error_router`, preventing a broken patch from crashing `code_fix_node`.
3. **On retry attempt 2, which version of the code should `code_fix_node` send to GPT?**
   - **A.** The **latest failed fix** (`state.new_function_string or state.function_string`), so the model iterates on its previous attempt instead of repeating the same mistake from scratch.
   - **B.** Always the **original** `state.function_string`, so the model is not biased by its earlier attempt.
   - **C.** A unified diff string from `difflib.unified_diff` with no full function body.
   - **D.** Only the exception traceback without any source code to minimize prompt tokens.
   - **Answer:** **A** — Sending `state.new_function_string or state.function_string` ensures that on attempt 2 and beyond, the LLM sees its most recent rewrite along with the new error and can iteratively refine it.
4. **Why does `code_execution_node` store `f"{type(e).__name__}: {e}"` in `error_description` instead of just `str(e)`?**
   - **A.** Because `str(e)` raises a `TypeError` when serialized inside a Pydantic `BaseModel`.
   - **B.** Because LangGraph's `error_router` parses the prefix before the colon to decide whether to stop.
   - **C.** Because some exceptions have minimal messages (e.g., `str(KeyError('INVALID'))` is just `'INVALID'`), so including the exception class name gives GPT far clearer diagnostic context.
   - **D.** Because `ChatPromptTemplate` requires every placeholder value to contain a colon.
   - **Answer:** **C** — Exceptions like `KeyError('INVALID')` stringify to just `'INVALID'`. Prefixing with `type(e).__name__` produces `KeyError: 'INVALID'`, giving the LLM critical context about what failed.
5. **Why does the agent report `"No errors detected"` on the `get_inventory_count` example when given a missing SKU?**
   - **A.** Because `MAX_FIX_ATTEMPTS` is reached before `code_execution_node` finishes running.
   - **B.** Because `dict.get(sku)` returns `None` without raising an exception, and a crash-driven agent cannot detect silent logic bugs without test assertions or expected outputs.
   - **C.** Because `KeyError` is intentionally ignored by `error_router` to avoid modifying dictionary lookups.
   - **D.** Because `ast.parse()` skips functions that return `None`.
   - **Answer:** **B** — An exception-driven loop only triggers repairs when code crashes. Silent bugs (like returning `None` for a missing SKU) require automated test suites or assertions comparing actual outputs against expected values.
6. **Why is a function being "fixed" by this demo agent not always the same as being "correct" in production software?**
   - **A.** Because `textwrap.dedent()` removes Python docstrings from the rewritten function.
   - **B.** Because `gpt-5-mini` always renames the function parameters when adding error handling.
   - **C.** Because LangGraph discards `state.new_function_string` as soon as the graph reaches `END`.
   - **D.** Because `FIX_PROMPT` instructs GPT to return an error string on failure, changing the return type (e.g., `str` instead of `float`) and potentially breaking downstream callers.
   - **Answer:** **D** — Your prompt encodes an architectural contract: instructing the LLM to return a string on failure prevents the immediate crash, but downstream callers expecting a numeric `float` may break unless you specify typed exceptions or sentinels.
7. **Why is running LLM-generated code with `exec()` directly on the host machine unsafe in production, and how must it be hardened?**
   - **A.** `exec()` runs AI-written code with the host process's full permissions (files, `.env` secrets, network, infinite loops); production systems must run generated code in an isolated sandbox (container, VM, or timeout-bounded subprocess) with no secrets, no network, and strict resource limits.
   - **B.** `exec()` cannot define functions with type hints; production systems should replace it with `eval()` inside a `try/except` block.
   - **C.** `exec()` leaks memory whenever a function raises `ZeroDivisionError`; production systems should call `gc.collect()` after each retry.
   - **D.** `exec()` only executes code synchronously; production systems should wrap it in `async def` to isolate the filesystem.
   - **Answer:** **A** — Host-level `exec()` grants untrusted AI-generated code full access to files, `.env` credentials, outbound network calls, and unbounded CPU time. Production coding agents require isolated sandboxes with no secrets, no network access, and strict timeouts.
8. **In a successful one-shot repair traced with `agent.graph.stream(state, stream_mode="updates")`, how many node runs and LLM calls occur, and why is there a fixed edge from `code_fix_node` back to `code_execution_node`?**
   - **A.** 2 node runs and 1 LLM call; the fixed edge ensures `State.attempts` is reset to zero.
   - **B.** 4 node runs and 2 LLM calls; the fixed edge asks GPT to review its own diff before executing.
   - **C.** 3 node runs and 1 LLM call; the fixed edge guarantees every proposed fix is re-executed and verified before the graph can reach `END`.
   - **D.** 3 node runs and 3 LLM calls; the fixed edge runs up to `MAX_FIX_ATTEMPTS` even after a fix succeeds.
   - **Answer:** **C** — A one-shot fix runs `code_execution_node` (crash) → `code_fix_node` (1 LLM call, `attempts=1`) → `code_execution_node` (passes) → `END`, totaling 3 node runs and 1 LLM call. The fixed edge guarantees no patch exits unverified.
9. **Why does `code_execution_node` save the function's return value into `State.result` upon a successful run?**
   - **A.** So `run()` and `execute()` can return the answer directly without invoking the function a second time, preventing duplicate side effects like charging a card or sending an email.
   - **B.** Because `difflib.unified_diff` requires `State.result` to render the red/green HTML diff.
   - **C.** Because LangGraph deletes `State.function` from memory as soon as `error` becomes `False`.
   - **D.** Because `State.result` is passed into `FIX_PROMPT` on the next call to confirm the fix worked.
   - **Answer:** **A** — Caching the successful return value in `State.result` lets callers retrieve the output immediately without re-executing the target function, which is vital when functions trigger real-world side effects.
10. **What two failure modes are prevented by defining `State` as a Pydantic `BaseModel` and setting `MAX_FIX_ATTEMPTS = 3`?**
   - **A.** SQL injection in the Gradio UI and network timeouts during `load_dotenv()`.
   - **B.** Markdown fence formatting in GPT's reply and `IndentationError` inside `exec()`.
   - **C.** Silent bugs in `dict.get()` lookups and return-type mismatches in downstream callers.
   - **D.** Silent state corruption from misspelled dictionary keys (e.g., `erorr`) and unbounded retry loops that burn paid LLM calls.
   - **Answer:** **D** — Pydantic `BaseModel` validates field names and types so typos fail loudly instead of silently corrupting state, while `MAX_FIX_ATTEMPTS = 3` acts as a safety brake that bounds retry cost on stubborn bugs.
11. **Even though `FIX_PROMPT` explicitly tells GPT "no explanation, no markdown, no ```` ``` ```` fences", why does the host pipeline still run `clean_llm_code()` and `ast.parse()` before `exec()`?**
   - **A.** Because `ChatOpenAI` automatically wraps all Python responses in markdown fences by default.
   - **B.** Because prompt instructions are probabilistic requests, not guarantees; stripping fences, normalizing indentation with `textwrap.dedent()`, and parsing the AST prevent `IndentationError` or `SyntaxError` crashes during dynamic loading.
   - **C.** Because `ast.parse()` automatically fixes any remaining runtime bugs before `exec()` runs.
   - **D.** Because `clean_llm_code()` converts synchronous functions into `async def` for LangGraph.
   - **Answer:** **B** — LLMs frequently emit fenced code blocks or extra leading indentation despite prompt rules. Defensive cleaning (`clean_llm_code`) and static AST validation ensure malformed output is caught and retried gracefully instead of crashing the agent.
12. **Which pair of inference optimization techniques from Module 04 eliminates repeat LLM calls for identical crashes and improves perceived UI responsiveness during a rewrite?**
   - **A.** Switching `State` to a plain `dict` and raising `MAX_FIX_ATTEMPTS` to 10.
   - **B.** Disabling `usage_metadata` tracking and running `ast.parse()` inside `code_execution_node`.
   - **C.** Response caching keyed by a `sha256` hash of `(code + error)` and streaming tokens via `self.fix_chain.stream(...)` to reduce Time To First Token (TTFT).
   - **D.** Passing `temperature=1.0` to `ChatOpenAI` and replacing `difflib.unified_diff` with `html.escape`.
   - **Answer:** **C** — Hashing `(code + error)` with `sha256` avoids paying for duplicate LLM calls on identical crashes, while streaming with `self.fix_chain.stream(...)` lowers Time To First Token (TTFT) so users see progress immediately in the UI.
