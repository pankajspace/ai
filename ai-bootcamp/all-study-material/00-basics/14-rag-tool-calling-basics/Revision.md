# Revision Notes: Tool Calling Basics

A fast, conceptual revision guide for `14-rag-tool-calling-basics` (Module 3). Focused on how LLM tool calling works under the hood — the 4-step message-passing protocol, raw OpenAI SDK wiring vs. LangChain abstractions, multi-tool routing, single-round limits, and tool safety — without boilerplate code clutter.

---

## Index

1. [Why Tool Calling Exists & The 4-Step Execution Flow](#1-why-tool-calling-exists--the-4-step-execution-flow) (`1_GIVE_FIRST_Exercise_Questions.html`, `2_SHARE_AFTER_Solution_Explainer.html`)
2. [Tool Calling from Scratch with the OpenAI SDK](#2-tool-calling-from-scratch-with-the-openai-sdk) (`1_tool_calling_from_scratch.py`)
3. [Tool Calling with LangChain](#3-tool-calling-with-langchain) (`2_tool_calling_with_langchain.py`)
4. [Multi-Tool Routing & Parameter Extraction (Warehouse Assistant)](#4-multi-tool-routing--parameter-extraction-warehouse-assistant) (`3_inventory_tools_demo.py`)
5. [Single-Round Limits, Multi-Step Loops & Tool Safety](#5-single-round-limits-multi-step-loops--tool-safety) (`1_GIVE_FIRST_Exercise_Questions.html`, `2_SHARE_AFTER_Solution_Explainer.html`)
6. [How All Building Blocks Connect](#6-how-all-building-blocks-connect)
7. [Quick Self-Check Questions](#7-quick-self-check-questions)

---

## 1. Why Tool Calling Exists & The 4-Step Execution Flow

**Reference files:** `1_GIVE_FIRST_Exercise_Questions.html`, `2_SHARE_AFTER_Solution_Explainer.html`

### Concept

LLMs excel at language, reasoning, and synthesis, but they **cannot execute code, query private databases, or perform exact arithmetic reliably** (for instance, spotting an off-by-one trap in a 11-digit square). **Tool calling** solves this by letting the LLM ask *your* Python application to run a specific function with structured arguments, then fold the returned result into its final answer.

### How It Works

```text
1. User question + JSON tool "menu" ──► [LLM]
                                          │
          ┌─── no tool needed ────────────┴──── needs a tool ───┐
          ▼                                                     ▼
   Direct text answer                             2. Assistant message with
   (e.g., "Capital of France")                       tool_calls (name + args + id)
                                                                │
                                                                ▼
                                                  3. Your Python code runs the
                                                     function & appends a "tool"
                                                     message (matching tool_call_id)
                                                                │
                                                                ▼
                                                  4. Send full message history
                                                     back to [LLM] ──► Final answer
```

### Key Mental Models

1. **The LLM never executes your function**: Think of the LLM as a **restaurant waiter** and your Python code as the **kitchen**. The waiter cannot cook — he reads the menu (tool definitions), writes an order slip with a table number (`tool_call_id`), hands it to the kitchen (your runtime), and serves the finished dish (final natural-language answer).
2. **Everything lives in one growing `messages` list**: Tool calling is not a separate API endpoint; it is a conversation state machine. The list grows from `[user]` → `[user, assistant(tool_calls)]` → `[user, assistant(tool_calls), tool(result)]` → final assistant reply.
3. **`tool_call_id` links results to requests**: Because an LLM can request multiple tools in a single turn, every tool result must echo back the exact `tool_call_id` from the request it answers. The API rejects orphaned or mismatched tool messages.

---

## 2. Tool Calling from Scratch with the OpenAI SDK

**Reference files:** `1_GIVE_FIRST_Starter_Code/1_tool_calling_from_scratch.py`, `2_SHARE_AFTER_Solution_Code/1_tool_calling_from_scratch.py`, `.env.example` *(requires `OPENAI_API_KEY`)*

### Concept

Implementing tool calling with the plain OpenAI SDK strips away framework magic and exposes the exact wire contract between your app and the model. Using a single `square_root(number)` function, you manually wire the schema, dispatch, and second LLM call.

### How It Works

1. **Real Python function + dispatch map**: Define `square_root(number: float)` and map its string name in `tool_map = {"square_root": square_root}` so incoming tool names can be resolved safely.
2. **Hand-written JSON Schema "menu"**: Describe the tool in OpenAI's `tools` list (`type: "function"`, `name`, `description`, and JSON Schema `parameters` with `properties` and `required`). The LLM **never sees your Python code** — only this JSON description.
3. **Manual parse, execute, and re-invoke**:
   1. Append the assistant's response (`message`) to `messages`.
   2. If `message.tool_calls` is empty, return `message.content` directly (e.g., *"What is the capital of France?"*).
   3. Otherwise, loop over each `tool_call`, parse `tool_call.function.arguments` with `json.loads(...)`, execute `tool_map[fn_name](**fn_args)`, and append `{"role": "tool", "tool_call_id": tool_call.id, "content": str(result)}`.
   4. Call `client.chat.completions.create(...)` a second time with the full `messages` list to get the final answer.

### Trade-Offs & Pitfalls

1. **Arguments arrive as a raw JSON string**: `tool_call.function.arguments` is a serialized string (not a Python `dict`), so forgetting `json.loads(...)` breaks unpacking.
2. **Exact parameter name matching**: If the JSON Schema declares a parameter name that doesn't match the Python function signature (e.g., `number`), `**fn_args` fails with a `TypeError`.
3. **Strict message ordering**: Forgetting `messages.append(message)` before appending the `role: "tool"` result — or sending a wrong `tool_call_id` — causes an API error complaining that the tool message has no preceding `tool_calls`.
4. **Empty tool list error**: Passing `tools=[]` triggers a `BadRequestError`.
5. **Model-specific `reasoning_effort="none"`**: For `gpt-6-luna` in the Chat Completions API, OpenAI requires `reasoning_effort="none"` to enable tool calling (and it keeps responses fast and low-cost).

---

## 3. Tool Calling with LangChain

**Reference files:** `1_GIVE_FIRST_Starter_Code/2_tool_calling_with_langchain.py`, `2_SHARE_AFTER_Solution_Code/2_tool_calling_with_langchain.py`

### Concept

LangChain keeps the **exact same 4-step protocol** as the from-scratch script, but removes the repetitive JSON schema authoring, manual argument parsing, and provider-specific boilerplate.

### Key Mental Models

1. **From Scratch (3.1) vs. LangChain (3.2) — what the framework automates**:
   1. **Describing the tool**: Hand-written JSON Schema dict → `@tool` decorator, which auto-generates the schema from three Python elements: the **function name**, the **docstring** (description), and the **type hints** (parameter schema).
   2. **Attaching tools**: Passing `tools=tools` on every API call → `llm.bind_tools(tools)` once to create a tool-aware runnable.
   3. **Reading arguments**: Manual `json.loads(tool_call.function.arguments)` → `tc["args"]`, already parsed into a Python dict.
   4. **Executing & returning results**: `tool_map[fn_name](**fn_args)` + raw `{"role": "tool", ...}` dict → `tool_map[tc["name"]].invoke(tc["args"])` + typed `ToolMessage(content=str(result), tool_call_id=tc["id"])`.
   5. **Switching LLM providers**: Rewriting SDK calls → changing a single line (the chat model class).
2. **Offloading exact math catches subtle traps**: On *"Is 15241383937 the square of 123456?"*, the LLM delegates to `square_root`, gets `123456.00000405003`, and correctly spots that the number is off by one (`123456² = 15241383936`) instead of hallucinating "yes".

### Trade-Offs & Pitfalls

1. **Use `response.text`, not `response.content`**: When tools are bound to `gpt-6-luna`, LangChain routes through OpenAI's newer **Responses API**, where `response.content` is a list of structured content blocks (`[{'type': 'text', ...}]`). Reading `response.text` always gives clean plain text.
2. **Docstrings are now runtime prompts**: Because `@tool` turns the docstring into the tool's description, omitting or writing a sloppy docstring directly degrades the model's tool-selection accuracy.

---

## 4. Multi-Tool Routing & Parameter Extraction (Warehouse Assistant)

**Reference files:** `1_GIVE_FIRST_Starter_Code/3_inventory_tools_demo.py`, `2_SHARE_AFTER_Solution_Code/3_inventory_tools_demo.py`

### Concept

Real applications rarely expose just one tool. In the warehouse assistant demo, the LLM is bound to **four distinct domain tools** over an in-memory `INVENTORY` and `DAILY_DEMAND` dataset, and must both **choose the right tool** and **extract typed parameters** from plain-English questions:

1. `get_stock_level(sku)` — Checks current stock, reorder point, and `OK`/`LOW` status for a specific SKU.
2. `list_low_stock_items()` — Takes no arguments; scans all SKUs at or below their reorder point.
3. `days_until_stockout(sku)` — Estimates runway in days (`stock / daily_demand`).
4. `calculate_reorder_quantity(sku, lead_time_days=7)` — Computes a rule-of-thumb order size (`lead_time_demand + safety_buffer - stock`) and estimated cost.

### Key Mental Models

1. **Docstrings act as routing rules**: Phrases like *"List all SKUs that are at or below their reorder point and need restocking"* align directly with user intent (*"Which items need to be reordered right now?"*), enabling reliable single-step routing without brittle `if/else` keyword matching.
2. **Semantic parameter extraction**: From *"What quantity of SKU-003 should I order if my supplier takes 10 days to deliver?"*, the LLM maps `"SKU-003"` → `sku` and `"my supplier takes 10 days"` → `lead_time_days=10` by reading parameter names, types (`int`), and descriptions.
3. **Graceful error strings beat uncaught exceptions**: When asked about a nonexistent item (like `SKU-999`), returning `"SKU SKU-999 not found."` lets the LLM explain the problem politely instead of crashing the program.
4. **Parallel tool calls work naturally in one round**: Broad prompts (like *"Show me everything about SKU-005"*) can cause the LLM to emit multiple entries in `response.tool_calls` at once; the `for tc in response.tool_calls:` loop executes all of them and appends a `ToolMessage` for each before the final synthesis.

### Trade-Offs & Pitfalls

1. **Overlapping tool descriptions break routing**: If two tools share a vague description like *"Get info about a SKU"*, the LLM cannot distinguish them and will pick randomly or call both unnecessarily.
2. **Registration drift (`KeyError`)**: Defining a `@tool` function without adding it to both `tools` and `tool_map` prevents the LLM from seeing it or crashes dispatch at runtime.
3. **Simplified business logic**: The demo's reorder formula (`2 × lead_time_demand - stock`) is an intentional rule of thumb for learning tool calling; production systems (and later modules) replace it with proper statistical safety-stock formulas.

---

## 5. Single-Round Limits, Multi-Step Loops & Tool Safety

**Reference files:** `1_GIVE_FIRST_Exercise_Questions.html`, `2_SHARE_AFTER_Solution_Explainer.html`

### Concept

Exercises 3.1–3.3 intentionally use a **single-round** pattern (at most two LLM calls: one to request tools, one to write the final answer). Understanding where this breaks — and which tools are safe to expose — bridges basic tool calling to full AI agents.

### Key Mental Models

1. **Single-round vs. multi-step agent loop**:
   1. **Works in 1 round (parallel)**: Calling multiple independent tools at once (e.g., stock level + days until stockout for `SKU-005`), because none of them depend on another tool's output.
   2. **Breaks in 1 round (sequential / chained)**: Questions where Tool B needs Tool A's output (e.g., *"Find which items are low in stock, then calculate the reorder quantity for each"*). Because the script forces a final text answer after the first tool round, the second step never runs.
   3. **The fix**: Replace the two-call structure with a **`while` loop** that keeps invoking the LLM and executing tools until `response.tool_calls` is empty (the foundation of an agent loop).
2. **Risk tiers for exposing tools**:
   1. **Read-only tools** *(stock lookup, calculations)*: Low risk — mistakes only affect the answer, not external state.
   2. **State-changing / side-effect tools** *(placing purchase orders, transferring money, deleting records, sending emails)*: High risk — an LLM can misunderstand an instruction or be manipulated by untrusted text (prompt injection).

### Trade-Offs & Pitfalls

1. **Never expose destructive or financial tools unchecked**: Side-effecting tools require strict **input validation** in code and a **human-in-the-loop approval step** before execution.
2. **Unbounded loops need guardrails**: Once you upgrade from 1 round to a `while` loop, you also need a max-iteration cap so a confused model cannot loop forever.

---

## 6. How All Building Blocks Connect

This module builds tool calling in three deliberate layers, followed by the bridge to agents:

1. **Layer 1 — Raw Protocol (`1_tool_calling_from_scratch.py`)**: Proves that tool calling is just a 4-step message-passing contract (JSON Schema menu → `tool_calls` request → local Python execution + `role: "tool"` with `tool_call_id` → final LLM answer).
2. **Layer 2 — Framework Ergonomics (`2_tool_calling_with_langchain.py`)**: Replaces manual JSON schemas, `json.loads`, and provider lock-in with `@tool`, `llm.bind_tools(tools)`, `tool.invoke(...)`, `ToolMessage`, and `response.text`.
3. **Layer 3 — Real-World Routing (`3_inventory_tools_demo.py`)**: Scales the same 4-step pattern to four warehouse tools, showing how clear docstrings and typed parameters drive tool selection and argument extraction from natural language.
4. **Next Step — Agent Loops & Safety**: Recognizing that sequential multi-tool questions break a 2-call script motivates the `while`-loop agent pattern, while distinguishing read-only vs. write tools establishes the baseline for safe tool design.

---

## 7. Quick Self-Check Questions

1. **Does the LLM ever execute your Python tool function directly?**
   - No. The LLM only returns a structured request (`name`, `arguments`, `id`) in `tool_calls`. Your Python code executes the function and sends the result back in a tool message.
2. **Why must every tool result include a matching `tool_call_id`?**
   - An LLM can request multiple tools in a single turn. `tool_call_id` pairs each result with the exact request it answers (like a table number on an order slip), and the API rejects mismatched or missing IDs.
3. **What three parts of a Python function does LangChain's `@tool` decorator inspect to build the JSON tool schema?**
   - The **function name**, the **docstring** (tool description), and the **type hints** (argument names and types).
4. **Why do Scripts 3.2 and 3.3 read `response.text` instead of `response.content`?**
   - With tools bound on `gpt-6-luna`, LangChain uses OpenAI's Responses API, where `response.content` is a list of content blocks rather than a plain string. `response.text` always extracts the clean plain-text answer.
5. **What happens if two tools have nearly identical or vague docstrings?**
   - Because the LLM relies on docstrings to choose tools, overlapping descriptions cause it to pick arbitrarily between them or call both unnecessarily.
6. **What kind of question breaks the 2-call structure used in Scripts 3.1–3.3, and how do you fix it?**
   - A sequential multi-step question where the second tool depends on the first tool's output (e.g., finding low-stock SKUs and then calculating reorder quantities for each). The fix is a loop that keeps calling the LLM until it stops requesting tools.
7. **How should you treat read-only tools differently from state-changing tools (like placing orders or deleting records)?**
   - Read-only tools are low risk, whereas state-changing tools must validate inputs strictly and require a human approval step because LLMs can misunderstand intent or be tricked by untrusted text.
