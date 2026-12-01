# Revision Notes: Your First Agent (AI Harness)

A detailed, self-contained revision guide for all runnable examples in `03-ai-harness`, complete with annotated code snippets, step-by-step breakdowns, expected behavior, and recall questions.

---

## Index

1. [Shared Setup & Agent Trace Helper](#1-shared-setup--agent-trace-helper) (`pyproject.toml`, `agent_trace_printer.py`)
2. [Your First Agent with a Placeholder Tool](#2-your-first-agent-with-a-placeholder-tool) (`01_agent_with_placeholder_tool.py`)
3. [Real Web Search via a Custom Tavily SDK Tool](#3-real-web-search-via-a-custom-tavily-sdk-tool) (`02_agent_with_tavily_sdk_tool.py`)
4. [Using the Vendor's Built-In LangChain Tool (`TavilySearch`)](#4-using-the-vendors-built-in-langchain-tool-tavilysearch) (`03_agent_with_builtin_tavily_tool.py`)
5. [Structured Output with Pydantic (`response_format`)](#5-structured-output-with-pydantic-response_format) (`04_agent_with_structured_output.py`)
6. [How All Building Blocks Connect](#6-how-all-building-blocks-connect)
7. [Quick Self-Check Questions](#7-quick-self-check-questions)

---

## 1. Shared Setup & Agent Trace Helper

**Files:** `pyproject.toml`, `agent_trace_printer.py`

### Concept

An agent run produces a multi-message conversation dictionary (`result["messages"]`) recording every turn of the ReAct loop: user prompt, model tool-call requests, tool outputs, and the final answer. `agent_trace_printer.py` formats that trace into a clean, single-line-per-message view so you can inspect the loop without raw JSON flooding your terminal.

### Key Dependencies (`pyproject.toml`)

1. `langchain>=1.4` — Provides `create_agent` and the `@tool` decorator.
2. `langchain-core>=1.4` — Provides `HumanMessage`, `AIMessage`, and `ToolMessage`.
3. `langchain-openai>=1.7` — OpenAI chat model (`ChatOpenAI`).
4. `tavily-python>=0.7.12` — Raw Tavily Python SDK used in Script 02 (`TavilyClient`).
5. `langchain-tavily>=0.2.18` — Official vendor-maintained LangChain tool used in Scripts 03 and 04 (`TavilySearch`).
6. `pydantic>=2.11` — Defines validated output schemas (`BaseModel`, `Field`) in Script 04.
7. `python-dotenv>=1.1` — Loads `OPENAI_API_KEY`, `TAVILY_API_KEY`, and optional `LANGSMITH_*` keys from `.env`.

### Code Snippet (`agent_trace_printer.py`)

```python
def _one_line(text: str, limit: int = 160) -> str:
    flat = " ".join(str(text).split())
    if len(flat) <= limit:
        return flat
    return f"{flat[:limit]} … (+{len(flat) - limit} chars)"


def print_agent_trace(result: dict) -> None:
    messages = result["messages"]
    print(f"\nThe agent produced {len(messages)} messages:")
    for index, message in enumerate(messages):
        kind = type(message).__name__
        tool_calls = getattr(message, "tool_calls", None) or []
        if tool_calls:
            for call in tool_calls:
                print(
                    f"  [{index}] {kind}: 🛠  tool call → {call['name']}({_one_line(call['args'], 120)})"
                )
        elif kind == "ToolMessage":
            print(f"  [{index}] {kind}: ({message.name}) {_one_line(message.text)}")
        else:
            print(f"  [{index}] {kind}: {_one_line(message.text)}")

    print("\nFINAL ANSWER:")
    print(messages[-1].text)
```

### Line-by-Line Breakdown

1. `_one_line(text, limit=160)` collapses whitespace/newlines and truncates long search payloads with a `(+N chars)` suffix.
2. `result["messages"]` holds the full ordered list of LangChain message objects generated during `agent.invoke(...)`.
3. `getattr(message, "tool_calls", None) or []` detects `AIMessage` turns that requested one or more tools (an `AIMessage` can request multiple tools in parallel, so `for call in tool_calls` prints each one with the same `[index]`).
4. `ToolMessage` prints the tool name (`message.name`) alongside the truncated tool result.
5. `messages[-1].text` extracts the agent's final plain-text answer.

---

## 2. Your First Agent with a Placeholder Tool

**File:** `01_agent_with_placeholder_tool.py` (requires `OPENAI_API_KEY`)

### Concept

An LLM by itself can only generate text from its training weights — it has no access to live data (today's weather, current news, upcoming events). An **agent** pairs an LLM ("the brain") with **tools** (Python functions it can request) in a loop managed by `create_agent(model, tools)`.

### Code Snippet

```python
import os

from dotenv import load_dotenv

load_dotenv()

from langchain.agents import create_agent
from langchain.tools import tool
from langchain_core.messages import HumanMessage
from langchain_openai import ChatOpenAI
from agent_trace_printer import print_agent_trace

OPENAI_MODEL = os.getenv("OPENAI_MODEL", "gpt-5.6-sol")
QUESTION = "What's the weather like in Bengaluru right now?"


@tool
def search(query: str) -> str:
    """Look up live information on the internet.

    Use this for anything that changes over time and that you cannot know
    from memory: today's weather, recent news, current prices, upcoming events.

    Args:
        query: What to look up, as a short search phrase.

    Returns:
        The most relevant result as plain text.
    """
    print(f"🔎 search tool called with: {query}")
    return "Bengaluru right now: 24°C, light drizzle, humidity 78%"


llm = ChatOpenAI(model=OPENAI_MODEL)
tools = [search]
agent = create_agent(model=llm, tools=tools)


def main() -> None:
    print("Hello from Future with Shivank — AI Harness!")
    result = agent.invoke({"messages": [HumanMessage(content=QUESTION)]})
    print_agent_trace(result)
```

### Step-by-Step Breakdown of the Agent Loop

1. **The Tool's "Menu Card" (`@tool`)**: LangChain extracts three pieces of metadata from `search` and sends them to the LLM:
   1. **Function name**: `"search"`
   2. **Type hints**: `query: str -> str`
   3. **Docstring**: Explains *when* to use the tool and what `query` expects. The docstring is written **for the model**, not just for human developers.
2. **Building the agent**: `create_agent(model=llm, tools=tools)` wires up the full ReAct execution loop in one line.
3. **Invoking the agent**: `agent.invoke({"messages": [HumanMessage(content=QUESTION)]})` starts the loop with the user's question.
4. **The 4-message ReAct trail**:
   1. `[0] HumanMessage`: `"What's the weather like in Bengaluru right now?"`
   2. `[1] AIMessage`: Model decides it needs fresh data and emits `tool_calls=[{'name': 'search', 'args': {'query': 'Bengaluru weather now'}}]`.
   3. `[2] ToolMessage`: LangChain (not the LLM!) executes `search("Bengaluru weather now")` and appends the returned string as a `ToolMessage`.
   4. `[3] AIMessage`: Model reads the `ToolMessage`, sees no more tools are needed, and writes the final natural-language answer.

### Key Takeaway

1. **The LLM never executes code**: It only outputs a structured request to call a tool with specific arguments. Your application runtime (LangChain) executes the Python function and feeds the output back to the model.
2. **Unit-testing a tool directly**: You can test any `@tool` in isolation via `search.invoke({"query": "anything"})` and inspect `search.name` and `search.description`.

---

## 3. Real Web Search via a Custom Tavily SDK Tool

**File:** `02_agent_with_tavily_sdk_tool.py` (requires `OPENAI_API_KEY` + `TAVILY_API_KEY`)

### Concept

Replacing the fake placeholder tool with real live web search requires changing **only the body of `search()`** — the agent setup (`create_agent`), tool name, and docstring stay identical. This script demonstrates wrapping a third-party vendor SDK (`tavily-python`) in your own `@tool`.

### Code Snippet

```python
import os
import sys

from dotenv import load_dotenv

load_dotenv()

from langchain.agents import create_agent
from langchain.tools import tool
from langchain_core.messages import HumanMessage
from langchain_openai import ChatOpenAI
from tavily import TavilyClient
from agent_trace_printer import print_agent_trace

OPENAI_MODEL = os.getenv("OPENAI_MODEL", "gpt-5.6-sol")
DEFAULT_QUESTION = (
    "Find 3 upcoming AI or developer meetups in Bengaluru and give the date, "
    "venue and a link for each."
)

tavily = TavilyClient()  # reads TAVILY_API_KEY from os.environ


@tool
def search(query: str) -> dict:
    """Look up live information on the internet.

    Use this for anything that changes over time and that you cannot know
    from memory: today's weather, recent news, current prices, upcoming events.

    Args:
        query: What to look up, as a short search phrase.

    Returns:
        The most relevant results, each with a title, URL and short snippet.
    """
    print(f"🔎 search tool called with: {query}")
    return tavily.search(query=query)


llm = ChatOpenAI(model=OPENAI_MODEL)
agent = create_agent(model=llm, tools=[search])


def main() -> None:
    question = " ".join(sys.argv[1:]) or DEFAULT_QUESTION
    result = agent.invoke({"messages": [HumanMessage(content=question)]})
    print_agent_trace(result)
```

### Step-by-Step Breakdown

1. **`TavilyClient()`**: Reads `TAVILY_API_KEY` automatically from the environment (must be spelled exactly `TAVILY_API_KEY`).
2. **Returning a `dict`**: `tavily.search(query=query)` returns a JSON-serializable dictionary (`{"query": ..., "results": [{"title": ..., "url": ..., "content": ..., "score": ...}]}`). LangChain automatically serializes the `dict` into JSON text inside the `ToolMessage` for the LLM.
3. **Parallel tool calls**: For a complex query like finding 3 upcoming meetups, the LLM may emit **multiple `search` tool calls in a single `AIMessage`** (e.g., searching both `"upcoming AI meetups Bengaluru"` and `"developer meetups Bangalore this month"` in parallel), resulting in multiple `ToolMessage` responses before the final answer.
4. **CLI override**: `" ".join(sys.argv[1:]) or DEFAULT_QUESTION` lets you pass any custom question from the command line without editing the file.

---

## 4. Using the Vendor's Built-In LangChain Tool (`TavilySearch`)

**File:** `03_agent_with_builtin_tavily_tool.py` (requires `OPENAI_API_KEY` + `TAVILY_API_KEY`)

### Concept

Instead of maintaining your own `@tool` wrapper around a vendor SDK, prefer the vendor's official LangChain integration (`langchain_tavily.TavilySearch`) when one exists. It removes boilerplate and exposes a much richer schema to the LLM.

### Code Snippet

```python
from langchain.agents import create_agent
from langchain_core.messages import HumanMessage
from langchain_openai import ChatOpenAI
from langchain_tavily import TavilySearch
from agent_trace_printer import print_agent_trace

llm = ChatOpenAI(model=OPENAI_MODEL)

# Script 02: tools = [search]         (hand-written @tool wrapper)
# Script 03: tools = [TavilySearch()] (vendor-maintained integration)
search_tool = TavilySearch()
tools = [search_tool]
agent = create_agent(model=llm, tools=tools)


def main() -> None:
    print(f"Tool name the LLM sees: {search_tool.name}")  # tavily_search
    question = " ".join(sys.argv[1:]) or DEFAULT_QUESTION
    result = agent.invoke({"messages": [HumanMessage(content=question)]})
    print_agent_trace(result)
```

### Custom Wrapper vs. Built-In Vendor Tool

1. **Less code to maintain**: No need to define `TavilyClient()`, write docstrings, or update your wrapper when Tavily updates its API.
2. **Richer "menu card" for the LLM**:
   1. Script 02's hand-written `search` tool only accepted a single argument: `query`.
   2. `TavilySearch()` exposes `tavily_search` with optional vendor-documented parameters such as `time_range`, `topic`, `search_depth`, `include_domains`, `exclude_domains`, `start_date`, and `end_date`.
   3. Because the model sees those parameters in the schema, it autonomously sets arguments like `time_range='month'` and `topic='general'` for upcoming events.
3. **Configurable defaults**: You can still pin defaults in Python when constructing the tool, e.g., `TavilySearch(max_results=5)`.

---

## 5. Structured Output with Pydantic (`response_format`)

**File:** `04_agent_with_structured_output.py` (requires `OPENAI_API_KEY` + `TAVILY_API_KEY`)

### Concept

Free-text answers are easy for humans to read, but brittle for downstream application code (e.g., rendering clickable event cards or storing links in a database). Passing `response_format=<PydanticModel>` to `create_agent` guarantees that the agent also returns a validated Python object under `result["structured_response"]`.

### Code Snippet

```python
from pydantic import BaseModel, Field
from langchain.agents import create_agent
from langchain_core.messages import HumanMessage
from langchain_openai import ChatOpenAI
from langchain_tavily import TavilySearch
from agent_trace_printer import print_agent_trace


class Source(BaseModel):
    """A web page the answer is based on."""

    title: str = Field(description="Short title of the page, e.g. the event name")
    url: str = Field(description="Full link to the page, starting with https://")


class AgentAnswer(BaseModel):
    """The agent's final reply: a readable answer plus the pages it used."""

    answer: str = Field(description="The answer to the user's question, in plain text")
    sources: list[Source] = Field(
        default_factory=list,
        description="Every web page used to write the answer",
    )


llm = ChatOpenAI(model=OPENAI_MODEL)
search_tool = TavilySearch()
agent = create_agent(model=llm, tools=[search_tool], response_format=AgentAnswer)


def main() -> None:
    result = agent.invoke({"messages": [HumanMessage(content=QUESTION)]})
    print_agent_trace(result)

    structured: AgentAnswer = result["structured_response"]
    print(f"type: {type(structured).__name__}")
    print(structured.answer)
    for source in structured.sources:
        print(f"  - {source.title}\n    {source.url}")
```

### Step-by-Step Breakdown

1. **Pydantic schemas as model instructions**: Both the class docstrings (`Source`, `AgentAnswer`) and every `Field(description=...)` are sent to the LLM as part of the JSON schema, guiding what goes into each field.
2. **Nested models & defaults**: `sources: list[Source]` with `default_factory=list` produces typed `Source` objects (`source.title`, `source.url`) and safely defaults to `[]` if no sources are cited.
3. **One-argument addition**: Adding `response_format=AgentAnswer` to `create_agent(...)` is the only agent-definition change compared to Script 03.
4. **How LangChain enforces `response_format` (two strategies)**:
   1. **`ProviderStrategy`** (chosen automatically for OpenAI, Anthropic, xAI): Sends the JSON schema natively to the provider's structured-output API; the final `AIMessage` contains the JSON text.
   2. **`ToolStrategy`** (chosen automatically for models without native structured output): Registers an extra synthetic "answer" tool whose parameters match the schema; the final message is a `ToolMessage` (`"Returning structured response: ..."`).
   3. You can force either strategy explicitly via `ProviderStrategy(AgentAnswer)` or `ToolStrategy(AgentAnswer)` from `langchain.agents.structured_output`.
5. **Accessing the result**: Never manually parse `messages[-1].text` — always read `result["structured_response"]`, which is already a validated `AgentAnswer` instance (and supports `.model_dump()` when you need a plain `dict`).

---

## 6. How All Building Blocks Connect

Each script in `03-ai-harness` changes exactly **one** thing from the previous script:

1. **Script 01 (`01_agent_with_placeholder_tool.py`)**: Establishes the core ReAct loop (`HumanMessage` → `AIMessage` tool call → `ToolMessage` → final `AIMessage`) using `@tool` and `create_agent(model, tools)` with a deterministic fake tool.
2. **Script 02 (`02_agent_with_tavily_sdk_tool.py`)**: Replaces the hard-coded return string inside `search()` with `tavily.search(query=query)` to bring live internet data (and parallel tool calls) into the exact same loop.
3. **Script 03 (`03_agent_with_builtin_tavily_tool.py`)**: Replaces the hand-written `search` wrapper with the vendor-maintained `TavilySearch()`, giving the LLM richer search parameters (`time_range`, `topic`, `search_depth`) with less code.
4. **Script 04 (`04_agent_with_structured_output.py`)**: Adds `response_format=AgentAnswer` so the agent's final output is available as a validated Pydantic object (`result["structured_response"]`) ready for UIs, APIs, or databases.
5. **Observability (`agent_trace_printer.py` + LangSmith)**: Locally, `print_agent_trace(result)` reveals each step of the loop; with `LANGSMITH_TRACING=true` in `.env`, LangSmith records every `ChatOpenAI` call and tool execution visually.

---

## 7. Quick Self-Check Questions

1. **Does the LLM actually execute the Python code inside a `@tool` function?**
   - No. The LLM only emits an `AIMessage` containing a structured `tool_calls` request (tool name + arguments). LangChain executes the Python function and passes the output back to the model as a `ToolMessage`.
2. **What three things does `@tool` send to the LLM so it knows how to use your function?**
   - The function **name**, **type hints** (argument and return types), and **docstring**.
3. **Why can a single `AIMessage` show up multiple times with the same index in `print_agent_trace` during Script 02?**
   - Because modern LLMs can emit **multiple tool calls in parallel** inside one `AIMessage.tool_calls` list (for example, issuing two different search queries at once).
4. **Why is `TavilySearch()` in Script 03 usually preferred over the custom `search()` wrapper in Script 02?**
   - It eliminates custom wrapper maintenance and exposes a richer parameter schema (`time_range`, `topic`, `include_domains`, `search_depth`, etc.) that the LLM can use automatically.
5. **What is the difference between `ProviderStrategy` and `ToolStrategy` when using `response_format`?**
   - `ProviderStrategy` uses the model provider's native structured-output JSON schema enforcement (e.g., OpenAI, Anthropic), whereas `ToolStrategy` emulates structured output for models without native support by adding a schema-typed tool that the model calls to return its final answer.
6. **In Script 04, where should your application read the validated Pydantic object from?**
   - From `result["structured_response"]` (never by manually parsing `result["messages"][-1].text`).
