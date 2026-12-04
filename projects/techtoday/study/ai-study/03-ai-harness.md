<!--
Source: 03-ai-harness.html
Title: 03. Your First Agent (AI Harness) | AI Study | TechToday
Description: The ReAct loop, placeholder and Tavily web search tools, built-in tools, and Pydantic structured outputs.
-->

# 03. Your First Agent (AI Harness)

A fast, conceptual revision guide for `03-ai-harness`. Focused on how agents work — the ReAct loop, tool schemas, live search, custom vs. vendor tools, parallel tool calls, and validated structured outputs — without boilerplate code clutter.

## Table of Contents

1. [Agent Execution Traces & Message History](#1-agent-execution-traces-message-history)
2. [The ReAct Agent Loop & Tool "Menu Cards"](#2-the-react-agent-loop-tool-menu-cards)
3. [Live Web Search & Parallel Tool Calling](#3-live-web-search-parallel-tool-calling)
4. [Custom Wrapper vs. Built-In Vendor Tools](#4-custom-wrapper-vs-built-in-vendor-tools)
5. [Structured Output with Pydantic (`response_format`)](#5-structured-output-with-pydantic-responseformat)
6. [How All Building Blocks Connect](#6-how-all-building-blocks-connect)
7. [Quick Self-Check Questions](#7-quick-self-check-questions)
---

<a id="1-agent-execution-traces-message-history"></a>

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

### Code Reference

**Agent Trace Printer** (`agent_trace_printer.py`)

```python
# -----------------------------------------------------------------------------
# _one_line()
# -----------------------------------------------------------------------------
# Squashes any text to a single line and cuts it to `limit` characters, so long
# search results don't flood the terminal.
#
#   _one_line("a\nb\nc", 10)   → "a b c"
#   _one_line("x" * 500, 10)   → "xxxxxxxxxx … (+490 chars)"
def _one_line(text: str, limit: int = 160) -> str:
    # str(text).split() collapses newlines, tabs, and repeated spaces in one pass;
    # casting to str() first also lets us pass dicts (like tool args) safely.
    flat = " ".join(str(text).split())
    # -> "{'query': 'Bengaluru weather now'}" (newlines/extra spaces collapsed)
    if len(flat) <= limit:
        return flat
    # Show how many characters were omitted so the reader knows output was truncated.
    return f"{flat[:limit]} … (+{len(flat) - limit} chars)"


# -----------------------------------------------------------------------------
# print_agent_trace()
# -----------------------------------------------------------------------------
#   Input : result (dict) — the value returned by agent.invoke(...)
#           It always has a "messages" key; with response_format=... it also
#           has a "structured_response" key (see Script 04).
#   Output: None (prints to the terminal)
def print_agent_trace(result: dict) -> None:
    # LangChain agents return the entire conversation history (Human -> AI tool call
    # -> Tool result -> final AI answer) so every step of the loop is inspectable.
    messages = result["messages"]
    # -> [HumanMessage("What's the weather..."), AIMessage(tool_calls=[...]),
    #     ToolMessage(name='search', ...), AIMessage("It's about 24°C...")]
    print(f"\nThe agent produced {len(messages)} messages:")
    for index, message in enumerate(messages):
        kind = type(message).__name__
        # -> 'HumanMessage' | 'AIMessage' | 'ToolMessage'
        # AIMessages that request tools carry their calls in `.tool_calls` and
        # usually have empty text. `getattr(..., None)` safely handles Human/Tool
        # messages that don't define that attribute.
        tool_calls = getattr(message, "tool_calls", None) or []
        # -> [{'name': 'search', 'args': {'query': 'Bengaluru weather now'}, ...}]
        #    on msg [1]; [] on HumanMessage, ToolMessage, and final AIMessage
        if tool_calls:
            # One AIMessage can request multiple tools in parallel, so iterate over all.
            for call in tool_calls:
                print(
                    f"  [{index}] {kind}: 🛠  tool call → {call['name']}({_one_line(call['args'], 120)})"
                )
        elif kind == "ToolMessage":
            # ToolMessages pair the tool's name with the raw payload returned to the LLM.
            print(f"  [{index}] {kind}: ({message.name}) {_one_line(message.text)}")
        else:
            print(f"  [{index}] {kind}: {_one_line(message.text)}")

    # Once the LLM stops requesting tools, the final entry in `messages` is its answer.
    print("\nFINAL ANSWER:")
    print(messages[-1].text)


# ↑ Example:
#   result = agent.invoke({"messages": [HumanMessage(content="What's the weather like in Bengaluru right now?")]})
#   print_agent_trace(result)
#   → prints the 4-line trail shown in the module docstring, then the final answer.
```

**Usage & Sample Output:**

```text
>>> from agent_trace_printer import print_agent_trace
>>> print_agent_trace(result)

The agent produced 4 messages:
  [0] HumanMessage: What's the weather like in Bengaluru right now?
  [1] AIMessage: 🛠  tool call → search({'query': 'Bengaluru weather now'})
  [2] ToolMessage: (search) Bengaluru right now: 24°C, light drizzle, humidity 78%
  [3] AIMessage: It's about 24°C in Bengaluru right now, with light drizzle and 78% humidity — keep an umbrella handy!

FINAL ANSWER:
It's about 24°C in Bengaluru right now, with light drizzle and 78% humidity — keep an umbrella handy!
```

---

<a id="2-the-react-agent-loop-tool-menu-cards"></a>

## 2. The ReAct Agent Loop & Tool "Menu Cards"

**Reference file:** `01_agent_with_placeholder_tool.py` *(requires `OPENAI_API_KEY`)*

### Concept

A standalone LLM is frozen at its training cutoff — it cannot check today's weather, live news, or internal databases. An **agent** pairs an **LLM (the decision-maker)** with **tools (callable capabilities)** inside an automated **ReAct (Reason + Act) loop** wired up by `create_agent(model, tools)`.

### How the Agent Loop Works

<!-- diagram:m03-d1 -->
**Figure 1: The ReAct Agent Loop & Execution Boundary — REACT LOOP**

*The LLM never executes Python code itself: it inspects @tool schemas and emits a structured tool_calls request inside an AIMessage, while LangChain runs the function on the host and loops the resulting ToolMessage back until the model answers in plain text.*

```mermaid
flowchart LR
    S0["1. HumanMessage: • User live question · • + @tool menu schemas"]
    S1["2. AIMessage (Call): • LLM selects tool · • Emits name + args"]
    S2["3. ToolMessage: • Host runs search() · • Serializes payload"]
    S3["4. Final AIMessage: • tool_calls is [] · • Synthesizes facts"]
    S0 -->|"reason"| S1
    S1 -->|"act"| S2
    S2 -->|"observe"| S3
    S2 -.->|"Needs more info? Emit next tool_calls round"| S1
```
<!-- /diagram:m03-d1 -->

### Key Mental Models

1. **The LLM never executes code**: This is the most important boundary in agent design. The LLM only *requests* a tool call by emitting structured JSON (`name` + `args`) inside `AIMessage.tool_calls`. Your application runtime (LangChain) executes the Python function and feeds the output back as a `ToolMessage`.
2. **The `@tool` "Menu Card" is written for the model, not just humans**: LangChain inspects three things on a decorated Python function and sends them to the LLM:
   1. **Function name** — Identifies the capability (e.g., `search`).
   2. **Type hints** — Defines the expected input/output schema (`query: str -> str`).
   3. **Docstring** — Tells the model *when* to reach for this tool and what each argument means. If an agent answers from stale memory instead of calling a tool, a vague docstring is often the culprit.
3. **Why start with a placeholder tool**: Hardcoding a fake weather response lets you verify the entire 4-message ReAct loop deterministically without external API keys, network flakiness, or rate limits. You can also unit-test any `@tool` directly in isolation before wiring it into an agent.

---

### Code Reference

**01 Agent With Placeholder Tool** (`01_agent_with_placeholder_tool.py`)

```python
"""
===============================================================================
 Future with Shivank — AI Harness
 Section 2 · Script 01 · Your first agent: an LLM + one (fake) tool
===============================================================================

WHAT THIS FILE TEACHES
----------------------
An LLM on its own can only produce text. It doesn't know today's weather, this
week's news or the current price of anything. An AGENT fixes that:

    agent = LLM (the "brain" that decides)  +  TOOLS (functions it may call)

LangChain's `create_agent(model, tools)` builds the whole loop for you:
  1. send the question + the list of tools to the LLM
  2. if the LLM answers "please call tool X with args Y" → run X(Y)
  3. send the tool result back to the LLM, repeat until it answers in plain text

To focus purely on the MECHANICS, our `search` tool is a placeholder: whatever
you ask, it returns the same fixed weather report for Bengaluru. In Script 02
we swap in a real web search — and nothing else changes.

PREREQUISITES (.env)
--------------------
    OPENAI_API_KEY=sk-...
    OPENAI_MODEL=gpt-5.6-sol            # optional (default)
    LANGSMITH_TRACING=true              # optional — see the trace in LangSmith
    LANGSMITH_API_KEY=lsv2_...
    LANGSMITH_PROJECT=section-02-first-agent

HOW TO RUN
----------
    uv run python 01_agent_with_placeholder_tool.py

EXPECTED OUTPUT (the query and final wording may vary slightly)
---------------------------------------------------------------
    Hello from Future with Shivank — AI Harness!
    🔎 search tool called with: Bengaluru weather now      ← printed INSIDE our tool

    The agent produced 4 messages:
      [0] HumanMessage : What's the weather like in Bengaluru right now?
      [1] AIMessage    : 🛠  tool call → search({'query': 'Bengaluru weather now'})
      [2] ToolMessage  : (search) Bengaluru right now: 24°C, light drizzle, humidity 78%
      [3] AIMessage    : It's about 24°C in Bengaluru right now, with light drizzle and 78% humidity — keep an umbrella handy!

    FINAL ANSWER:
    It's about 24°C in Bengaluru right now, with light drizzle and 78% humidity — keep an umbrella handy!

WHAT TO NOTICE
--------------
• The LLM wrote the query "Bengaluru weather now" itself — it read our
  docstring and decided the tool was worth calling.
• The LLM never runs code. Message [1] is only a REQUEST; LangChain executed
  the function and stored the result in message [2].
• In LangSmith (optional) you'll see two "ChatOpenAI" calls with the tool
  call in between — the agent loop made visible.
===============================================================================
"""
# ... (see full file: 01_agent_with_placeholder_tool.py)
# Key pattern in the body:
# - `@tool` converts a Python function + its docstring + type hints into a JSON
#   tool schema the LLM can read and invoke.
# - `create_agent(model, tools=[search])` wires the ReAct think -> act -> observe loop.
```

**Sample Output:**

```text
$ uv run python 01_agent_with_placeholder_tool.py
Hello from Future with Shivank — AI Harness!
🔎 search tool called with: Bengaluru weather now

The agent produced 4 messages:
  [0] HumanMessage: What's the weather like in Bengaluru right now?
  [1] AIMessage: 🛠  tool call → search({'query': 'Bengaluru weather now'})
  [2] ToolMessage: (search) Bengaluru right now: 24°C, light drizzle, humidity 78%
  [3] AIMessage: It's about 24°C in Bengaluru right now, with light drizzle and 78% humidity — keep an umbrella handy!

FINAL ANSWER:
It's about 24°C in Bengaluru right now, with light drizzle and 78% humidity — keep an umbrella handy!
```

---

<a id="3-live-web-search-parallel-tool-calling"></a>

## 3. Live Web Search & Parallel Tool Calling

**Reference file:** `02_agent_with_tavily_sdk_tool.py` *(requires `OPENAI_API_KEY` + `TAVILY_API_KEY`)*

### Concept

Because the agent only interacts with tools through their schema and return value, upgrading from a fake placeholder to real live web search (`tavily-python`) changes **only the body of the tool function** — `create_agent(model, tools)`, the tool name, and the docstring remain identical.

### Key Mental Models

1. **Decoupled agent architecture**: Your agent loop does not care whether a tool returns a hardcoded string, calls a REST API, queries SQL, or searches the web.
2. **Automatic serialization of structured tool returns**: Returning a JSON-serializable `dict` (e.g., Tavily's list of search results with `title`, `url`, `content`, and `score`) is automatically serialized into text inside the `ToolMessage` so the LLM can read and synthesize it.
3. **Parallel tool calls**: For broader questions (like finding 3 upcoming developer meetups), modern LLMs often emit **multiple tool calls inside a single `AIMessage`** (e.g., issuing two complementary search queries at once). LangChain executes all of them and appends a `ToolMessage` for each before the LLM writes its final answer.

<!-- diagram:m03-d2 -->
**Figure 2: Parallel Tool Calling & Multi-Query Synthesis — PARALLEL TOOLS**

*For broad research questions, modern LLMs emit multiple tool_calls inside a single AIMessage; LangChain executes every search concurrently, appends one ToolMessage per call, and lets the model synthesize a deduplicated answer in the next turn.*

```mermaid
flowchart LR
    E["Broad Query"] --> H["Parallel Fan-Out"]
    H --> B0["Query 1: AI Builders"]
    B0 --> S["Synthesized Reply"]
    H --> B1["Query 2: Dev Events"]
    B1 --> S["Synthesized Reply"]
    H --> B2["Vendor Filter Args"]
    B2 --> S["Synthesized Reply"]
```
<!-- /diagram:m03-d2 -->

---

### Code Reference

**02 Agent With Tavily Sdk Tool** (`02_agent_with_tavily_sdk_tool.py`)

```python
"""
===============================================================================
 Future with Shivank — AI Harness
 Section 2 · Script 02 · Give the agent REAL web search (your own Tavily tool)
===============================================================================

WHAT THIS FILE TEACHES
----------------------
Same agent as Script 01. The ONLY change is the inside of the `search` tool:
instead of a hard-coded string it now calls Tavily, a search API built for
LLMs (free tier: 1,000 credits/month at https://app.tavily.com).

    Script 01:  return "Bengaluru right now: 24°C, light drizzle, ..."
    Script 02:  return tavily.search(query=query)      ← real internet results

This is "writing your own tool around a vendor SDK". In Script 03 we replace
our hand-written tool with the vendor's ready-made LangChain tool and compare.

PREREQUISITES (.env)
--------------------
    OPENAI_API_KEY=sk-...
    TAVILY_API_KEY=tvly-...      ← must be EXACTLY this name; the SDK looks it up

HOW TO RUN
----------
    # default question (meetups — the agent may search several times)
    uv run python 02_agent_with_tavily_sdk_tool.py

    # any question you like, e.g. the weather question from Script 01
    uv run python 02_agent_with_tavily_sdk_tool.py "What's the weather like in Bengaluru right now?"

EXPECTED OUTPUT (sample — live web results change every day)
------------------------------------------------------------
    Hello from Future with Shivank — AI Harness!
    Question: Find 3 upcoming AI or developer meetups in Bengaluru and give the date, venue and a link for each.
    🔎 search tool called with: upcoming AI meetups Bengaluru
    🔎 search tool called with: developer meetups Bangalore this month
    ...                                   ← the LLM may call the tool several
                                            times IN PARALLEL with different queries

    The agent produced 6 messages:
      [0] HumanMessage : Find 3 upcoming AI or developer meetups in Bengaluru ...
      [1] AIMessage    : 🛠  tool call → search({'query': 'upcoming AI meetups Bengaluru'})
      [1] AIMessage    : 🛠  tool call → search({'query': 'developer meetups Bangalore this month'})
      [2] ToolMessage  : (search) {"query": "upcoming AI meetups Bengaluru", "results": [{"url": "https://www.meetup.com/...
      [3] ToolMessage  : (search) {"query": "developer meetups Bangalore this month", "results": [...
      ...
    FINAL ANSWER:
    Here are 3 upcoming meetups in Bengaluru:
    1) <meetup name> — <date> — <venue> — https://www.meetup.com/...
    2) ...

    For the weather question you get a live report instead, e.g.
    "It's 23°C and partly cloudy in Bengaluru right now (source: ...)".
===============================================================================
"""

# Reads OPENAI_MODEL and verifies TAVILY_API_KEY after load_dotenv() runs.
import os
# ... (see full file: 02_agent_with_tavily_sdk_tool.py)
# Key pattern in the body:
# - Replacing only the body of `@tool def search(query: str)` swaps fake data for
#   live Tavily web search while keeping the agent loop and trace printer identical.
```

**Sample Output:**

```text
$ uv run python 02_agent_with_tavily_sdk_tool.py
Hello from Future with Shivank — AI Harness!
Question: Find 3 upcoming AI or developer meetups in Bengaluru and give the date, venue and a link for each.
🔎 search tool called with: upcoming AI meetups Bengaluru
🔎 search tool called with: developer meetups Bangalore this month

The agent produced 6 messages:
  [0] HumanMessage: Find 3 upcoming AI or developer meetups in Bengaluru and give the date, venue and a link for each.
  [1] AIMessage: 🛠  tool call → search({'query': 'upcoming AI meetups Bengaluru'})
  [1] AIMessage: 🛠  tool call → search({'query': 'developer meetups Bangalore this month'})
  [2] ToolMessage: (search) {"query": "upcoming AI meetups Bengaluru", "results": [{"url": "https://www.meetup.com/bengaluru-ai-builders/", ... … (+1840 chars)
  [3] ToolMessage: (search) {"query": "developer meetups Bangalore this month", "results": [{"url": "https://lu.ma/bengaluru-dev", ... … (+1620 chars)
  [4] AIMessage: Here are 3 upcoming meetups in Bengaluru: 1) Bengaluru AI Builders Night — Sat 14 Jun — Indiranagar, Bengaluru — https://www.meetup.com/bengaluru-ai-builders/ … (+210 chars)

FINAL ANSWER:
Here are 3 upcoming meetups in Bengaluru:
1) Bengaluru AI Builders Night — Sat 14 Jun — Indiranagar, Bengaluru — https://www.meetup.com/bengaluru-ai-builders/
2) Bangalore Python & LLM Hackday — Sun 22 Jun — HSR Layout, Bengaluru — https://lu.ma/bengaluru-dev
3) Cloud Native Bengaluru — Sat 28 Jun — Koramangala, Bengaluru — https://www.meetup.com/cncf-bengaluru/
```

---

<a id="4-custom-wrapper-vs-built-in-vendor-tools"></a>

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

### Code Reference

**03 Agent With Builtin Tavily Tool** (`03_agent_with_builtin_tavily_tool.py`)

```python
"""
===============================================================================
 Future with Shivank — AI Harness
 Section 2 · Script 03 · Use the vendor's ready-made LangChain tool (TavilySearch)
===============================================================================

WHAT THIS FILE TEACHES
----------------------
In Script 02 we wrapped the Tavily SDK in our own @tool. Tavily also publishes
an official LangChain integration, `langchain_tavily.TavilySearch`. Using it:

  • deletes our custom function — less code for us to maintain;
  • gives the LLM a much richer "menu card": besides `query`, the model may set
    optional arguments such as `include_domains`, `search_depth`, `time_range`
    or `topic`, all documented by the vendor;
  • keeps the tool up to date when the vendor's API changes.

    Script 02:  tools = [search]            ← our hand-written tool
    Script 03:  tools = [TavilySearch()]    ← vendor-maintained tool

Rule of thumb: if a well-maintained integration exists, prefer it over writing
your own wrapper.

PREREQUISITES (.env)
--------------------
    OPENAI_API_KEY=sk-...
    TAVILY_API_KEY=tvly-...

HOW TO RUN
----------
    uv run python 03_agent_with_builtin_tavily_tool.py
    uv run python 03_agent_with_builtin_tavily_tool.py "Which team won the most recent IPL final?"

EXPECTED OUTPUT (sample — live results change)
----------------------------------------------
    Hello from Future with Shivank — AI Harness!
    Tool name the LLM sees: tavily_search
    Question: Find 3 upcoming AI or developer meetups in Bengaluru and give the date, venue and a link for each.

    The agent produced 4 messages:
      [0] HumanMessage : Find 3 upcoming AI or developer meetups in Bengaluru ...
      [1] AIMessage    : 🛠  tool call → tavily_search({'query': 'upcoming AI developer meetups Bengaluru',
                                                         'time_range': 'month', 'topic': 'general'})
      [2] ToolMessage  : (tavily_search) {"query": "upcoming AI developer meetups Bengaluru", "follow_up_questions": null, "answer": null, "images": [], "results": [{"title": "... Bengaluru | Meetup", ...
      [3] AIMessage    : Here are 3 upcoming meetups in Bengaluru: ...

    FINAL ANSWER:
    Here are 3 upcoming meetups in Bengaluru:
    1) <meetup name> — <date> — <venue> — https://www.meetup.com/...
    2) ...

WHAT TO NOTICE
--------------
The tool is now called `tavily_search`, and the LLM chose EXTRA arguments
(time_range='month', topic='general') on its own, because the vendor's tool
description tells it those options exist. Our own tool in Script 02 only
offered `query`.
===============================================================================
# ... (see full file: 03_agent_with_builtin_tavily_tool.py)
# Key pattern in the body:
# - Vendor-supplied tools expose richer Pydantic argument schemas (`time_range`,
#   `topic`, `include_domains`) so the LLM can narrow searches without custom glue code.
```

**Sample Output:**

```text
$ uv run python 03_agent_with_builtin_tavily_tool.py
Hello from Future with Shivank — AI Harness!
Tool name the LLM sees: tavily_search
Question: Find 3 upcoming AI or developer meetups in Bengaluru and give the date, venue and a link for each.

The agent produced 4 messages:
  [0] HumanMessage: Find 3 upcoming AI or developer meetups in Bengaluru and give the date, venue and a link for each.
  [1] AIMessage: 🛠  tool call → tavily_search({'query': 'upcoming AI developer meetups Bengaluru', 'time_range': 'month', 'topic': 'general'})
  [2] ToolMessage: (tavily_search) {"query": "upcoming AI developer meetups Bengaluru", "follow_up_questions": null, "results": [{"title": "AI Meetups in Bengaluru | Meetup", ... … (+1950 chars)
  [3] AIMessage: Here are 3 upcoming meetups in Bengaluru: 1) Bengaluru AI Builders Night — Sat 14 Jun — Indiranagar — https://www.meetup.com/bengaluru-ai-builders/ … (+198 chars)

FINAL ANSWER:
Here are 3 upcoming meetups in Bengaluru:
1) Bengaluru AI Builders Night — Sat 14 Jun — Indiranagar, Bengaluru — https://www.meetup.com/bengaluru-ai-builders/
2) Bangalore Python & LLM Hackday — Sun 22 Jun — HSR Layout, Bengaluru — https://lu.ma/bengaluru-dev
3) Cloud Native Bengaluru — Sat 28 Jun — Koramangala, Bengaluru — https://www.meetup.com/cncf-bengaluru/
```

---

<a id="5-structured-output-with-pydantic-responseformat"></a>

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

<!-- diagram:m03-d3 -->
**Figure 3: Validated Structured Output — Provider vs. Tool Strategy — PYDANTIC SCHEMA**

*Passing response_format=AgentAnswer guarantees a validated Pydantic instance in result['structured_response']: LangChain uses native provider schema decoding when supported and seamlessly falls back to a synthetic final-answer tool on other models.*

```mermaid
flowchart TD
    subgraph TOP["STRATEGY A: PROVIDER STRATEGY (OPENAI, ANTHROPIC, XAI — NATIVE SCHEMA)"]
        direction LR
        T0["Pydantic Contract"]
        T1["Native API Schema"]
        T2["Validated Instance"]
        T0 --> T1
        T1 --> T2
    end
    subgraph BOT["STRATEGY B: TOOL STRATEGY (AUTOMATIC FALLBACK FOR OTHER MODELS)"]
        direction LR
        B0["Synthetic Schema Tool"]
        B1["Final Tool Call"]
        B2["structured_response"]
        B0 --> B1
        B1 --> B2
    end
    T2 -.->|"Uniform result['structured_response'] object"| B2
```
<!-- /diagram:m03-d3 -->

---

### Code Reference

**04 Agent With Structured Output** (`04_agent_with_structured_output.py`)

```python
"""
===============================================================================
 Future with Shivank — AI Harness
 Section 2 · Script 04 · Structured output: make the agent return a Python object
===============================================================================

WHAT THIS FILE TEACHES
----------------------
Free-text answers are great for humans but painful for programs ("which part
of this paragraph is the link?"). With `response_format=<Pydantic model>` the
agent must ALSO return its answer as data that matches a schema we define:

    class AgentAnswer(BaseModel):
        answer: str
        sources: list[Source]        # Source = {title: str, url: str}

    result["structured_response"]
      →  AgentAnswer(answer="...", sources=[Source(title="...", url="https://...")])

Now your code can do `for s in result["structured_response"].sources: ...`
— e.g. show each meetup link as a button in an app — with no parsing at all.

HOW LANGCHAIN ENFORCES THE SCHEMA (two strategies, chosen automatically)
------------------------------------------------------------------------
• ProviderStrategy — the model provider supports native structured output
  (OpenAI, Anthropic, xAI ...). LangChain passes the schema to the API and the
  provider guarantees the JSON matches it. Used here with OpenAI.
• ToolStrategy — for models without native support. LangChain gives the LLM
  one extra "tool" whose arguments ARE the schema and asks it to call that
  tool to finish. Same result, different mechanism.
You can force one: response_format=ToolStrategy(AgentAnswer) or
ProviderStrategy(AgentAnswer) (import from langchain.agents.structured_output).

PREREQUISITES (.env)
--------------------
    OPENAI_API_KEY=sk-...
    TAVILY_API_KEY=tvly-...

HOW TO RUN
----------
    uv run python 04_agent_with_structured_output.py

EXPECTED OUTPUT (sample — live results change)
----------------------------------------------
    Hello from Future with Shivank — AI Harness!
    ... (message trail as in Script 03) ...

    ============================================================
    STRUCTURED RESPONSE
    ============================================================
    type: AgentAnswer
    answer:
      Here are 3 upcoming meetups in Bengaluru:
      1) <meetup name> — <date> — <venue>
      2) ...
    sources (3):
      - <meetup 1 title>
        https://www.meetup.com/...
# ... (see full file: 04_agent_with_structured_output.py)
# Key pattern in the body:
# - Passing `response_format=AgentAnswer` to `create_agent(...)` guarantees a
#   validated Pydantic instance under `result["structured_response"]`, eliminating
#   fragile regex or JSON string parsing in downstream application code.
```

**Sample Output:**

```text
$ uv run python 04_agent_with_structured_output.py
Hello from Future with Shivank — AI Harness!
... (message trail as in Script 03) ...

============================================================
STRUCTURED RESPONSE
============================================================
type: AgentAnswer
answer:
  Here are 3 upcoming meetups in Bengaluru:
  1) Bengaluru AI Builders Night — Sat 14 Jun — Indiranagar
  2) Bangalore Python & LLM Hackday — Sun 22 Jun — HSR Layout
  3) Cloud Native Bengaluru — Sat 28 Jun — Koramangala
sources (3):
  - Bengaluru AI Builders Night | Meetup
    https://www.meetup.com/bengaluru-ai-builders/
  - Bangalore Python & LLM Hackday | Luma
    https://lu.ma/bengaluru-dev
  - Cloud Native Bengaluru | Meetup
    https://www.meetup.com/cncf-bengaluru/
```

---

<a id="6-how-all-building-blocks-connect"></a>

## 6. How All Building Blocks Connect

Each script in `03-ai-harness` introduces **exactly one new concept** on top of the previous one:

1. **Script 01 (`01_agent_with_placeholder_tool.py`)**: Establishes the core ReAct loop (`HumanMessage` → `AIMessage` tool call → `ToolMessage` → final `AIMessage`) with `@tool` and `create_agent(model, tools)`.
2. **Script 02 (`02_agent_with_tavily_sdk_tool.py`)**: Swaps the fake tool body for live web search via `tavily-python`, introducing real-world data and parallel tool calls without changing the agent loop.
3. **Script 03 (`03_agent_with_builtin_tavily_tool.py`)**: Replaces the hand-written wrapper with the vendor's `TavilySearch()` tool, giving the LLM a richer parameter schema with less code to maintain.
4. **Script 04 (`04_agent_with_structured_output.py`)**: Adds `response_format=AgentAnswer` so the agent produces a validated Pydantic object (`result["structured_response"]`) ready for real applications.
5. **Observability (`agent_trace_printer.py` + LangSmith)**: Gives both concise terminal traces and full visual LangSmith timelines of every model decision and tool execution.

---

---

<a id="7-quick-self-check-questions"></a>

## 7. Quick Self-Check Questions


1. **Does the LLM itself execute the Python code inside a `@tool`-decorated function?**
   - **A.** Yes; the LLM runs the Python bytecode inside its remote inference container and returns the result.
   - **B.** Yes, but only when `ProviderStrategy` is enabled on OpenAI or Anthropic models.
   - **C.** No; the LLM only emits a structured `tool_calls` request (name and arguments) inside an `AIMessage`, while LangChain runs the Python function on the host and feeds back a `ToolMessage`.
   - **D.** No; `@tool` compiles the Python function into a prompt string that the LLM simulates mentally.
   - **Answer:** **C** — The execution boundary is fundamental in agent design: the LLM never runs code. It outputs an `AIMessage` with `tool_calls`, and the LangChain runtime executes the Python function and appends the output as a `ToolMessage`.
2. **What three pieces of information does LangChain's `@tool` decorator extract from a Python function to build the "menu card" sent to the LLM?**
   - **A.** The function **name**, **type hints**, and **docstring**.
   - **B.** The function **body**, **line numbers**, and **module filename**.
   - **C.** The function **return value**, **execution latency**, and **exception types**.
   - **D.** The function **author**, **unit tests**, and **environment variables**.
   - **Answer:** **A** — `@tool` inspects the function name (identifies the capability), type hints (defines the input/output JSON schema), and docstring (explains when to use the tool and what each argument means).
3. **Why might a single `AIMessage` in an agent trace contain multiple tool calls at the exact same step?**
   - **A.** Because the previous tool call failed and LangChain automatically retried it with modified arguments.
   - **B.** Because `create_agent()` always duplicates each tool call to cross-check factual accuracy.
   - **C.** Because `agent_trace_printer.py` merges separate agent runs into one `AIMessage`.
   - **D.** Because modern LLMs support **parallel tool calling**, emitting multiple entries in `AIMessage.tool_calls` to gather information concurrently in one turn.
   - **Answer:** **D** — For broad research queries (such as finding upcoming meetups), modern LLMs often emit multiple complementary tool calls in a single `AIMessage`. LangChain executes all of them and appends a `ToolMessage` for each before the next LLM turn.
4. **Why is an official vendor tool like `langchain_tavily.TavilySearch()` usually preferable to a hand-written `search(query: str)` wrapper?**
   - **A.** It bypasses the need for a `TAVILY_API_KEY` in `.env` by routing through LangChain's servers.
   - **B.** It removes wrapper maintenance and exposes a much richer parameter schema (`time_range`, `topic`, `search_depth`, domain filters) that the LLM can leverage autonomously.
   - **C.** It executes directly inside the LLM so no `ToolMessage` round-trip is required.
   - **D.** It forces the agent to run strictly one search call per query, preventing parallel tool calls.
   - **Answer:** **B** — Vendor-maintained tools eliminate SDK boilerplate and expose rich optional schema parameters (such as `time_range='month'` or `include_domains`), allowing the LLM to narrow searches intelligently without extra prompting.
5. **How do `ProviderStrategy` and `ToolStrategy` differ when enforcing `response_format` on an agent?**
   - **A.** `ProviderStrategy` validates outputs locally with regex, whereas `ToolStrategy` sends outputs to LangSmith for validation.
   - **B.** `ProviderStrategy` only works with local Ollama models, whereas `ToolStrategy` is required for OpenAI and Anthropic.
   - **C.** `ProviderStrategy` uses the model provider's native JSON-schema structured output enforcement, whereas `ToolStrategy` injects a synthetic schema-typed tool that the model calls to deliver its final answer.
   - **D.** `ProviderStrategy` returns a plain dictionary, whereas `ToolStrategy` returns a Pydantic `BaseModel`.
   - **Answer:** **C** — LangChain automatically selects `ProviderStrategy` for providers with native structured-output support (OpenAI, Anthropic, xAI) and falls back to `ToolStrategy` (a synthetic final-answer tool whose arguments match the Pydantic schema) for other models.
6. **When `response_format=AgentAnswer` is passed to `create_agent(...)`, where should downstream application code read the validated Pydantic object?**
   - **A.** From `result["structured_response"]`, never by manually parsing `result["messages"][-1].text`.
   - **B.** From `result["messages"][0].content` using `json.loads()`.
   - **C.** From `result["tool_calls"][0]["args"]` inside the final `ToolMessage`.
   - **D.** From `result["response_metadata"]["pydantic"]` on the root trace.
   - **Answer:** **A** — When `response_format` is enabled, LangChain populates `result["structured_response"]` with the validated Pydantic instance directly, eliminating fragile regex or JSON string parsing of raw message text.
7. **What is the standard 4-message trajectory stored in `result["messages"]` for an agent run that makes one tool call and then answers?**
   - **A.** `SystemMessage` → `HumanMessage` → `ToolMessage` → `AIMessage`
   - **B.** `HumanMessage` → `AIMessage` (with `tool_calls`) → `ToolMessage` → final `AIMessage` (no `tool_calls`)
   - **C.** `HumanMessage` → `ToolMessage` → `AIMessage` (with `tool_calls`) → `HumanMessage`
   - **D.** `AIMessage` → `HumanMessage` → `AIMessage` (with `tool_calls`) → `ToolMessage`
   - **Answer:** **B** — A single-round ReAct loop begins with `HumanMessage`, followed by an `AIMessage` requesting a tool call, a `ToolMessage` containing the tool's output, and a final `AIMessage` with empty `tool_calls` synthesizing the answer.
8. **In `agent_trace_printer.py`, why does `print_agent_trace()` pass tool payloads through `_one_line(text, limit=160)`?**
   - **A.** To reduce the number of tokens sent back to the LLM on the next ReAct iteration.
   - **B.** To strip HTML tags before saving the trace into a SQL database.
   - **C.** To convert `ToolMessage` objects into `AIMessage` objects for LangSmith.
   - **D.** To collapse whitespace and truncate large JSON search results so the reasoning trail stays readable without flooding the terminal.
   - **Answer:** **D** — Live search APIs return large JSON payloads that quickly overwhelm terminal output. `_one_line()` squashes whitespace and truncates long strings with a `(+N chars)` indicator so you can inspect the agent's steps at a glance.
9. **Your agent answers a live-weather question using outdated training knowledge instead of invoking your `@tool` search function. What is the most likely root cause?**
   - **A.** You forgot to pass `temperature=1.0` to `ChatOpenAI`.
   - **B.** The tool function did not include a `print()` statement inside its body.
   - **C.** The tool's docstring is vague or missing, so the LLM does not realize when it should call the tool.
   - **D.** The tool returned a `str` instead of a `dict`.
   - **Answer:** **C** — Because the `@tool` docstring is sent directly to the LLM as part of its tool schema, an unclear or incomplete docstring often causes the model to skip the tool and answer from stale memory.
10. **Why does Script 01 (`01_agent_with_placeholder_tool.py`) start with a hardcoded fake weather tool before integrating Tavily in Script 02?**
   - **A.** It lets you deterministically verify the 4-message ReAct loop and unit-test the tool without external API keys, network flakiness, or rate limits.
   - **B.** LangChain requires registering a dummy tool before `TavilySearch` can be imported.
   - **C.** Placeholder tools skip the `ToolMessage` step to reduce OpenAI token costs by 50%.
   - **D.** Hardcoded tools run directly inside the LLM, whereas live tools run on the host.
   - **Answer:** **A** — Starting with a deterministic placeholder isolates the mechanics of the ReAct loop from external network dependencies, API keys, and rate limits, and demonstrates that swapping the tool body later leaves the agent loop untouched.
11. **In Script 02, the custom `search` tool returns Tavily's Python `dict` containing `title`, `url`, `content`, and `score`. How does the LLM consume this dictionary?**
   - **A.** You must manually format the dictionary into Markdown bullet points or LangChain raises a `TypeError`.
   - **B.** LangChain automatically serializes the JSON-serializable `dict` into text inside the `ToolMessage` so the LLM can read and synthesize it.
   - **C.** LangChain stores the `dict` in `result["structured_response"]` and hides it from the LLM.
   - **D.** The LLM only receives the `url` strings and fetches the web pages itself.
   - **Answer:** **B** — LangChain automatically serializes JSON-serializable return values (such as dicts and lists) into text inside the `ToolMessage`, enabling the LLM to read structured search metadata directly.
12. **In which scenario should you still write a custom `@tool` wrapper instead of adopting an official vendor tool?**
   - **A.** Whenever you want the agent to support parallel tool calling.
   - **B.** Whenever you want the LLM to automatically discover extra optional parameters like `time_range`.
   - **C.** Whenever you plan to enable LangSmith tracing on the agent.
   - **D.** When integrating internal/proprietary APIs, enforcing custom business rules, or deliberately restricting which parameters the LLM is allowed to choose.
   - **Answer:** **D** — Official vendor tools are ideal for public third-party services, but custom `@tool` wrappers remain essential for proprietary internal APIs, custom business logic, or tightly constraining the parameter surface exposed to the LLM.
13. **When defining `Source` and `AgentAnswer` as Pydantic models for `response_format`, why do class docstrings and `Field(description=...)` annotations matter?**
   - **A.** They are strictly for human developers and are stripped before calling the LLM API.
   - **B.** They determine whether LangChain picks `ProviderStrategy` or `ToolStrategy`.
   - **C.** They are compiled into the JSON schema sent to the LLM, acting as prompt instructions that guide what belongs in each field.
   - **D.** They automatically execute URL reachability checks on every `source.url`.
   - **Answer:** **C** — Pydantic docstrings and `Field(description=...)` strings are embedded in the JSON schema sent to the model, functioning as explicit field-level prompt instructions (e.g., ensuring `url` holds an `https://` link).
14. **Once you retrieve the validated Pydantic instance via `ans = result["structured_response"]`, how do you convert it into a plain Python dictionary if a downstream API requires one?**
   - **A.** Call `ans.model_dump()`.
   - **B.** Call `json.loads(ans.text)`.
   - **C.** Access `ans.response_metadata`.
   - **D.** Pass `ans` into `print_agent_trace()`.
   - **Answer:** **A** — Because `result["structured_response"]` is a validated Pydantic `BaseModel` instance, you can access typed attributes directly (`ans.sources`) or call `ans.model_dump()` when a plain `dict` is needed.
