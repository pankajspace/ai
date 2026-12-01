# Revision Notes: Your First Agent (AI Harness)

A fast, conceptual revision guide for `03-ai-harness`. Focused on how agents work — the ReAct loop, tool schemas, live search, custom vs. vendor tools, parallel tool calls, and validated structured outputs — without boilerplate code clutter.

---

## Index

1. [Agent Execution Traces & Message History](#1-agent-execution-traces--message-history) (`pyproject.toml`, `agent_trace_printer.py`)
2. [The ReAct Agent Loop & Tool "Menu Cards"](#2-the-react-agent-loop--tool-menu-cards) (`01_agent_with_placeholder_tool.py`)
3. [Live Web Search & Parallel Tool Calling](#3-live-web-search--parallel-tool-calling) (`02_agent_with_tavily_sdk_tool.py`)
4. [Custom Wrapper vs. Built-In Vendor Tools](#4-custom-wrapper-vs-built-in-vendor-tools) (`03_agent_with_builtin_tavily_tool.py`)
5. [Structured Output with Pydantic (`response_format`)](#5-structured-output-with-pydantic-response_format) (`04_agent_with_structured_output.py`)
6. [How All Building Blocks Connect](#6-how-all-building-blocks-connect)
7. [Quick Self-Check Questions](#7-quick-self-check-questions)

---

## 1. Agent Execution Traces & Message History

**Reference files:** `pyproject.toml`, `agent_trace_printer.py`

### Concept

A simple chain runs once: one prompt in, one `AIMessage` out. An **agent**, by contrast, runs in a loop and produces a **multi-message conversation trajectory** stored in `result["messages"]`. Reading that message trail is the core skill for debugging and understanding why an agent behaved the way it did.

### Key Mental Models

1. **Every step in the loop is a typed message**:
   1. `HumanMessage` — The user's original question.
   2. `AIMessage` *(with `tool_calls`)* — The model's decision to call one or more tools with specific arguments.
   3. `ToolMessage` — The output returned by executing a tool, tagged with the tool's name.
   4. Final `AIMessage` *(no `tool_calls`)* — The model's synthesized answer once it decides it has enough information.
2. **Why trace readability matters**: Real search tools return large JSON payloads that easily flood a terminal. Summarizing each message to a single truncated line (`agent_trace_printer.py`) — and enabling **LangSmith** (`LANGSMITH_TRACING=true`) for visual timelines — lets you immediately inspect the model's reasoning path, tool arguments, and loop count.

---

## 2. The ReAct Agent Loop & Tool "Menu Cards"

**Reference file:** `01_agent_with_placeholder_tool.py` *(requires `OPENAI_API_KEY`)*

### Concept

A standalone LLM is frozen at its training cutoff — it cannot check today's weather, live news, or internal databases. An **agent** pairs an **LLM (the decision-maker)** with **tools (callable capabilities)** inside an automated **ReAct (Reason + Act) loop** wired up by `create_agent(model, tools)`.

### How the Agent Loop Works

```text
HumanMessage (question)
        │
        ▼
      [LLM] ── needs live info? ──► AIMessage (tool_calls: search("..."))
        ▲                                          │
        │                                          ▼
        │                               LangChain executes search()
        │                                          │
        └────────── ToolMessage (result) ──────────┘
        │
        └── enough info ──► Final AIMessage (natural-language answer)
```

### Key Mental Models

1. **The LLM never executes code**: This is the most important boundary in agent design. The LLM only *requests* a tool call by emitting structured JSON (`name` + `args`) inside `AIMessage.tool_calls`. Your application runtime (LangChain) executes the Python function and feeds the output back as a `ToolMessage`.
2. **The `@tool` "Menu Card" is written for the model, not just humans**: LangChain inspects three things on a decorated Python function and sends them to the LLM:
   1. **Function name** — Identifies the capability (e.g., `search`).
   2. **Type hints** — Defines the expected input/output schema (`query: str -> str`).
   3. **Docstring** — Tells the model *when* to reach for this tool and what each argument means. If an agent answers from stale memory instead of calling a tool, a vague docstring is often the culprit.
3. **Why start with a placeholder tool**: Hardcoding a fake weather response lets you verify the entire 4-message ReAct loop deterministically without external API keys, network flakiness, or rate limits. You can also unit-test any `@tool` directly in isolation before wiring it into an agent.

---

## 3. Live Web Search & Parallel Tool Calling

**Reference file:** `02_agent_with_tavily_sdk_tool.py` *(requires `OPENAI_API_KEY` + `TAVILY_API_KEY`)*

### Concept

Because the agent only interacts with tools through their schema and return value, upgrading from a fake placeholder to real live web search (`tavily-python`) changes **only the body of the tool function** — `create_agent(model, tools)`, the tool name, and the docstring remain identical.

### Key Mental Models

1. **Decoupled agent architecture**: Your agent loop does not care whether a tool returns a hardcoded string, calls a REST API, queries SQL, or searches the web.
2. **Automatic serialization of structured tool returns**: Returning a JSON-serializable `dict` (e.g., Tavily's list of search results with `title`, `url`, `content`, and `score`) is automatically serialized into text inside the `ToolMessage` so the LLM can read and synthesize it.
3. **Parallel tool calls**: For broader questions (like finding 3 upcoming developer meetups), modern LLMs often emit **multiple tool calls inside a single `AIMessage`** (e.g., issuing two complementary search queries at once). LangChain executes all of them and appends a `ToolMessage` for each before the LLM writes its final answer.

---

## 4. Custom Wrapper vs. Built-In Vendor Tools

**Reference file:** `03_agent_with_builtin_tavily_tool.py` *(requires `OPENAI_API_KEY` + `TAVILY_API_KEY`)*

### Concept

When integrating a third-party service (like Tavily), you have two options: wrap the raw vendor SDK yourself with `@tool`, or use the vendor's official LangChain tool (`langchain_tavily.TavilySearch`). In most cases, the vendor's built-in tool is strictly better.

### Trade-Offs: Hand-Written Wrapper vs. Vendor Tool

1. **Maintenance & boilerplate**:
   1. A hand-written wrapper requires you to initialize the SDK client, write docstrings, and keep up with vendor API changes.
   2. A built-in vendor tool (`TavilySearch()`) eliminates that boilerplate and is maintained directly by the vendor.
2. **Schema richness ("bigger menu card" for the LLM)**:
   1. A simple custom `search(query: str)` tool only lets the model pass a single search string.
   2. `TavilySearch()` exposes rich optional parameters (`time_range`, `topic`, `search_depth`, `include_domains`, `exclude_domains`, `start_date`, `end_date`) in its schema. Because the LLM sees those options, it can autonomously set `time_range='month'` for upcoming events without extra prompting.
3. **Still controllable in Python**: You can lock down defaults when instantiating the vendor tool (e.g., capping `max_results=5`).
4. **When to still write a custom `@tool`**: Use custom wrappers for internal/proprietary APIs, custom business rules, or when you deliberately want to **restrict** which parameters the LLM is allowed to choose.

---

## 5. Structured Output with Pydantic (`response_format`)

**Reference file:** `04_agent_with_structured_output.py` *(requires `OPENAI_API_KEY` + `TAVILY_API_KEY`)*

### Concept

Free-text answers are great for humans, but fragile for downstream software (rendering UI cards, storing citations in a database, or returning JSON from a backend API). Passing a Pydantic model via `response_format=AgentAnswer` to `create_agent(...)` guarantees that the agent returns a **validated, typed Python object** in `result["structured_response"]` alongside its normal message trace.

### Key Mental Models

1. **Schema descriptions are prompt instructions**: Class docstrings (`Source`, `AgentAnswer`) and every `Field(description=...)` are compiled into a JSON schema sent to the LLM, telling it exactly what belongs in each field (e.g., a plain-text `answer` plus a list of `sources`, each with a `title` and `https://` `url`).
2. **Nested models & safe defaults**: Composing models (`sources: list[Source]` with a default empty list) gives downstream code strongly typed attributes (`source.title`, `source.url`) instead of untyped dictionaries or fragile regex parsing.
3. **Two under-the-hood enforcement strategies**: LangChain automatically picks the best strategy for your model (or lets you override it explicitly):
   1. **`ProviderStrategy`** *(OpenAI, Anthropic, xAI)*: Uses the provider's native structured-output JSON schema enforcement; the final `AIMessage` contains the schema-compliant JSON.
   2. **`ToolStrategy`** *(models without native structured output)*: Injects a synthetic final-answer tool whose parameters match your Pydantic schema; the model returns its structured answer by calling that tool.
4. **Read from `result["structured_response"]`, never parse raw text**: Always consume the validated Pydantic instance directly from `result["structured_response"]` (and use `.model_dump()` if you need a plain `dict`).

---

## 6. How All Building Blocks Connect

Each script in `03-ai-harness` introduces **exactly one new concept** on top of the previous one:

1. **Script 01 (`01_agent_with_placeholder_tool.py`)**: Establishes the core ReAct loop (`HumanMessage` → `AIMessage` tool call → `ToolMessage` → final `AIMessage`) with `@tool` and `create_agent(model, tools)`.
2. **Script 02 (`02_agent_with_tavily_sdk_tool.py`)**: Swaps the fake tool body for live web search via `tavily-python`, introducing real-world data and parallel tool calls without changing the agent loop.
3. **Script 03 (`03_agent_with_builtin_tavily_tool.py`)**: Replaces the hand-written wrapper with the vendor's `TavilySearch()` tool, giving the LLM a richer parameter schema with less code to maintain.
4. **Script 04 (`04_agent_with_structured_output.py`)**: Adds `response_format=AgentAnswer` so the agent produces a validated Pydantic object (`result["structured_response"]`) ready for real applications.
5. **Observability (`agent_trace_printer.py` + LangSmith)**: Gives both concise terminal traces and full visual LangSmith timelines of every model decision and tool execution.

---

## 7. Quick Self-Check Questions

1. **Does the LLM actually run the Python code inside a `@tool` function?**
   - No. The LLM only outputs an `AIMessage` containing a structured `tool_calls` request (name + arguments). LangChain executes the Python function and passes the output back as a `ToolMessage`.
2. **What three pieces of information does `@tool` send to the LLM so it knows when and how to call a function?**
   - The function **name**, **type hints**, and **docstring**.
3. **Why might a single `AIMessage` trigger multiple tool calls at the same step?**
   - Modern LLMs support **parallel tool calling**, emitting multiple entries in `AIMessage.tool_calls` to gather information concurrently in one turn.
4. **Why is an official vendor tool like `TavilySearch()` usually better than a custom `search(query: str)` wrapper?**
   - It removes wrapper maintenance and exposes a much richer parameter schema (`time_range`, `topic`, `search_depth`, domain filters) that the LLM can leverage autonomously.
5. **What is the difference between `ProviderStrategy` and `ToolStrategy` for `response_format`?**
   - `ProviderStrategy` uses native provider-side JSON schema enforcement, while `ToolStrategy` emulates structured output on models without native support by registering a schema-typed tool for the final answer.
6. **Where should application code read the validated Pydantic object from when `response_format` is enabled?**
   - From `result["structured_response"]` — never by manually parsing `result["messages"][-1].text`.
