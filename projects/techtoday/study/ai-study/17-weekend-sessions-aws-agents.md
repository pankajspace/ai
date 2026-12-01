<!--
Source: 17-weekend-sessions-aws-agents.html
Title: 17. Agentic AI on AWS (Weekend Sessions) | AI Study | TechToday
Description: Strands Agents, Amazon Bedrock, Mem0 memory, multi-agent patterns, MCP & A2A, AgentCore deployment, and evals.
-->

# 17. Agentic AI on AWS (Weekend Sessions)

A fast, conceptual revision guide for `01-weekend-sessions` covering the full lifecycle of production AI agents on AWS — from a first Strands/LangGraph agent and tool design to memory, multi-agent architectures, MCP/A2A protocols, cloud deployment, and evaluation, observability, and governance.

## Table of Contents

1. [Your First AI Agent: From Plain LLMs to the Agentic Loop](#1-your-first-ai-agent-from-plain-llms-to-the-agentic-loop)
2. [Giving Agents Tools: Custom, Prebuilt, AWS, and Advanced Patterns](#2-giving-agents-tools-custom-prebuilt-aws-and-advanced-patterns)
3. [Agents That Remember: Memory, Context Management, and AgentCore Memory](#3-agents-that-remember-memory-context-management-and-agentcore-memory)
4. [Multi-Agent Patterns: Designing Teams of Specialist Agents](#4-multi-agent-patterns-designing-teams-of-specialist-agents)
5. [How Agents Talk: MCP and A2A Protocols](#5-how-agents-talk-mcp-and-a2a-protocols)
6. [Shipping Agents to Production: Lambda, ECS Fargate, and AgentCore](#6-shipping-agents-to-production-lambda-ecs-fargate-and-agentcore)
7. [Evals, Observability, and Governance: Making Agents Trustworthy](#7-evals-observability-and-governance-making-agents-trustworthy)
8. [How All Building Blocks Connect](#8-how-all-building-blocks-connect)
9. [Quick Self-Check Questions](#9-quick-self-check-questions)
---

<a id="1-your-first-ai-agent-from-plain-llms-to-the-agentic-loop"></a>

## 1. Your First AI Agent: From Plain LLMs to the Agentic Loop

**Reference files:** `weekend-sessions-notes/01-Your First AI Agent.html`, `section-01-your-first-agent/01_hello_agent.ipynb`, `hello_agent.py`, `hello_langgraph_agent.py` *(plus `*_groq` twins)*

### Concept

A standalone LLM is like a brilliant student locked inside an exam hall: its knowledge is frozen at training time, it cannot see your private company data, it guesses when uncertain, and it can only output text — never take action. Retraining or fine-tuning is slow, expensive, and goes stale immediately. Two lighter patterns break the model out without retraining:

1. **RAG (Retrieval Augmented Generation)** — "Slipping the right pages under the door." Before answering, retrieve relevant facts from external documents and inject them into the prompt so the model *knows more*.
2. **AI Agents** — "Giving the student a phone, laptop, and permission to act." Pair an LLM with tools and a reasoning loop so it can **plan, act, observe results, and iterate** until the goal is achieved.

### How It Works

```text
User Prompt
     │
     ▼
[Agentic Loop: Strands / LangGraph]
     │
     ▼
  [LLM Brain] ── needs external data or action? ──► Select Tool + Args
     ▲                                                     │
     │                                                     ▼
     └───────────── Tool Result (Observation) ◄──── Runtime Executes Tool
     │
     └── goal satisfied ──► Final Natural-Language Response
```

### Key Mental Models

1. **The 7-step RAG pipeline**: Ingest documents → Chunk into manageable pieces → Embed into vectors (meaning as distance) → Store in a vector database → Retrieve top matches → Filter/rerank (optional) → Generate grounded answer.
2. **Six-stage evolution of agentic systems**:
   1. **Stage 1 — Plain LLM**: Single prompt in, text out.
   2. **Stage 2 — LLM + RAG (and Agentic RAG)**: Traditional RAG always retrieves once; Agentic RAG lets the model decide *whether*, *what*, and *how many times* to retrieve.
   3. **Stage 3 — Augmented LLM**: Model enhanced with retrieval, tools, and memory.
   4. **Stage 4 — Agentic Workflow**: Model follows developer-defined control paths (deterministic orchestration).
   5. **Stage 5 — Autonomous Agent**: Model dynamically decides its own next tool calls in a loop until done.
   6. **Stage 6 — Multi-Agent Collaboration**: Specialized agents coordinate to tackle complex tasks.
3. **The AWS agentic stack (3 tiers)**:
   1. **Agentic applications**: Ready-to-use SaaS/AWS apps.
   2. **Managed solutions**: Amazon Bedrock, Bedrock Knowledge Bases, and Amazon Bedrock AgentCore (serverless model access + agent infrastructure).
   3. **Do-it-yourself (DIY)**: Amazon SageMaker AI when you need custom model training, specialized hosting, or full infrastructure control.
4. **Choosing a framework (Strands vs. LangChain vs. LangGraph)**:
   1. **Strands Agents SDK** (`Agent(model, tools, system_prompt)`): Agent-first, minimal boilerplate, AWS-native, built-in agent loop and session/memory hooks.
   2. **LangChain**: Rich library of modular building blocks (loaders, parsers, prompts, integrations) for RAG pipelines and chains.
   3. **LangGraph** (`create_agent`): Explicit stateful graph orchestration with built-in checkpointers, ideal for complex branching, loops, and human-in-the-loop flows.
5. **Model routing & portability**: Bedrock uses cross-Region inference profiles (e.g., `global.anthropic.claude-sonnet-4-6`, `global.anthropic.claude-haiku-4-5-20251001-v1:0`) for automatic routing. Because Strands supports `OpenAIModel`, swapping Bedrock for Groq (`*_groq` twins) or local Ollama changes only the model configuration — the agent and tool code stay identical.

---

### Code Reference

**01 Hello Agent** (`weekend-sessions-code/section-01-your-first-agent/01_hello_agent.ipynb`)

```python
import os

MODEL_ID = os.getenv("BEDROCK_MODEL_ID", "global.anthropic.claude-sonnet-4-6")
REGION = os.getenv("AWS_REGION", os.getenv("AWS_DEFAULT_REGION", "us-east-1"))
os.environ.setdefault("AWS_REGION", REGION)

print(f"Model : {MODEL_ID}")
print(f"Region: {REGION}")

# --- next cell ---

from strands import Agent
from strands.models.bedrock import BedrockModel

model = BedrockModel(model_id=MODEL_ID, region_name=REGION)

# An agent = a model + (optional) tools + (optional) system prompt
agent = Agent(model=model)

response = agent("Explain Amazon Bedrock AgentCore in three sentences.")

# --- next cell ---

print("Stop reason:", response.stop_reason)
print("Tokens used:", response.metrics.accumulated_usage)

# --- next cell ---

from datetime import datetime
from zoneinfo import ZoneInfo

from strands import tool


@tool
def current_time(timezone: str = "Asia/Kolkata") -> str:
    """Get the current date and time in a given IANA timezone.

    Args:
        timezone: IANA timezone name, for example "Asia/Kolkata" or "America/New_York".
    """
    return datetime.now(ZoneInfo(timezone)).strftime("%A, %d %B %Y %I:%M %p %Z")


agent = Agent(model=model, tools=[current_time])
agent("What time is it right now in Bangalore and in New York?")

# --- next cell ---

from strands_tools import calculator

agent = Agent(model=model, tools=[calculator, current_time])
agent("What is 18% GST on a laptop that costs Rs 84,999? Give me the final price too.")

# --- next cell ---

agent = Agent(
    model=model,
# ... (see full file: 01_hello_agent.ipynb)
```

**Hello Agent** (`weekend-sessions-code/section-01-your-first-agent/hello_agent.py`)

```python
"""Section 1: Hello World agent with the Strands Agents SDK on Amazon Bedrock.

Run:
    python hello_agent.py
"""

import os

from strands import Agent
from strands.models.bedrock import BedrockModel

# One place to choose the model. Override without editing code:
#   export BEDROCK_MODEL_ID=global.anthropic.claude-haiku-4-5-20251001-v1:0
MODEL_ID = os.getenv("BEDROCK_MODEL_ID", "global.anthropic.claude-sonnet-4-6")
REGION = os.getenv("AWS_REGION", os.getenv("AWS_DEFAULT_REGION", "us-east-1"))

model = BedrockModel(model_id=MODEL_ID, region_name=REGION)
agent = Agent(model=model)

response = agent("Hello! Tell me a fun fact about AI agents.")
print()
print("-" * 60)
print(response)
```

---

<a id="2-giving-agents-tools-custom-prebuilt-aws-and-advanced-patterns"></a>

## 2. Giving Agents Tools: Custom, Prebuilt, AWS, and Advanced Patterns

**Reference files:** `weekend-sessions-notes/02-Giving Agents Tools.html`, `section-02-agent-tools/01_building_tools.ipynb`, `02_prebuilt_and_aws_tools.ipynb`, `03_advanced_tool_patterns.ipynb`

### Concept

Tools turn a model from a passive talker into an active operator. In the **Brain – Coordinator – Hands** model, the LLM is the *brain* (understands intent and chooses actions), the agent framework is the *coordinator* (runs the loop and executes functions), and tools are the *hands* (fetch live data, run exact math, mutate state, or call cloud APIs).

### Key Mental Models

1. **The three ingredients of `@tool`**: Decorating a Python function exposes a schema to the LLM built from three essential parts:
   1. **Function name** — Identifies the capability (e.g., `calculate_tip`).
   2. **Type hints & defaults** — Tells the model exact parameter types and optional arguments (e.g., `timezone: str = "Asia/Kolkata"`).
   3. **Docstring** — Tells the model *when* to invoke the tool and what each argument means. Removing any of these three degrades tool selection or argument extraction.
2. **Why agents beat regex chatbots**: A regex chatbot breaks on phrasing variations ("how many laptops left?" vs. "check stock for SKU-101"). A tool-using agent interprets natural-language intent, extracts structured arguments, calls the tool, and formats a helpful reply.
3. **Prebuilt & AWS-native tools (`strands-agents-tools`)**:
   1. **Community prebuilt tools**: `calculator`, `http_request`, `file_write`, `current_time` let you compose multi-tool workflows without reinventing basics.
   2. **`use_aws`**: Gives an agent controlled access to AWS services via boto3 — demonstrated across **S3** (data analysis), **DynamoDB** (customer lookups), and **Lambda** (workflow orchestration) directly from plain-English requests.
4. **Advanced tool patterns when plain functions aren't enough**:
   1. **Class-based tools (the DB connection problem)**: Plain stateless functions open and close a fresh database connection on every tool call. Wrapping tools inside a class lets you initialize a shared connection pool once in `__init__` and reuse it safely across calls.
   2. **Async tools (concurrent I/O)**: Synchronous tools run one after another (total time = sum of calls). Defining `async def` tools allows the framework to execute independent I/O calls (such as querying three warehouses) concurrently so total latency equals only the slowest call.
5. **Strands Agent Builder**: An interactive meta-agent that can scaffold, test, and iterate on custom tools and agents directly from natural-language descriptions.

### Trade-Offs & Pitfalls

1. **Model-specific tool quirks**: Not all LLMs emit parallel tool calls reliably (for example, some smaller models request one tool per turn instead of batching async calls, or invent default parameters like `profile_name="default"` for `use_aws` unless constrained).
2. **Always unit-test tools in isolation**: Verify a `@tool` function directly in Python before handing it to an agent so you separate tool bugs from LLM reasoning bugs.

---

### Code Reference

**01 Building Tools** (`weekend-sessions-code/section-02-agent-tools/01_building_tools.ipynb`)

```python
import os
from strands.models.bedrock import BedrockModel

MODEL_ID = os.getenv("BEDROCK_MODEL_ID", "global.anthropic.claude-sonnet-4-6")
REGION = os.getenv("AWS_REGION", os.getenv("AWS_DEFAULT_REGION", "us-east-1"))
os.environ.setdefault("AWS_REGION", REGION)

model = BedrockModel(model_id=MODEL_ID, region_name=REGION)
print(f"Using {MODEL_ID} in {REGION}")

# --- next cell ---

import requests


def check_server_status_plain(server_url):
    """Check if a server is responding."""
    try:
        response = requests.get(server_url, timeout=5)
        return f"Server is up. Status code: {response.status_code}"
    except requests.exceptions.RequestException:
        return "Server is down or unreachable"


print(check_server_status_plain("https://httpbin.org/get"))

# --- next cell ---

from strands import Agent, tool


@tool  # Decorator
def check_server_status(server_url: str) -> str:  # Type hints
    """Check if a server is responding by making an HTTP request.

    Args:
        server_url: The URL of the server to check

    Returns:
        A message indicating whether the server is up or down
    """
    try:
        response = requests.get(server_url, timeout=5)
        return f"Server is up. Status code: {response.status_code}"
    except requests.exceptions.RequestException:
        return "Server is down or unreachable"

# --- next cell ---

agent = Agent(model=model, tools=[check_server_status])
response = agent("Is the staging server running? Check https://httpbin.org/get")

# --- next cell ---

@tool
def calculate_tip(bill_amount: float, tip_percentage: float, num_people: int = 1) -> dict:
    """Calculate tip and split the bill among people.

# ... (see full file: 01_building_tools.ipynb)
```

**02 Prebuilt And Aws Tools** (`weekend-sessions-code/section-02-agent-tools/02_prebuilt_and_aws_tools.ipynb`)

```python
import os
from strands.models.bedrock import BedrockModel

MODEL_ID = os.getenv("BEDROCK_MODEL_ID", "global.anthropic.claude-sonnet-4-6")
REGION = os.getenv("AWS_REGION", os.getenv("AWS_DEFAULT_REGION", "us-east-1"))
os.environ.setdefault("AWS_REGION", REGION)

model = BedrockModel(model_id=MODEL_ID, region_name=REGION)
print(f"Using {MODEL_ID} in {REGION}")

# --- next cell ---

from strands import Agent
from strands_tools import calculator

agent = Agent(model=model, tools=[calculator], system_prompt="You are a helpful math assistant.")

agent("What's 42 raised to the power of 9?")
agent("Solve the equation x^2 + 5x + 6 = 0")
agent("What's the derivative of sin(x) * cos(x)?")

# --- next cell ---

from strands_tools import file_write, http_request

os.environ["BYPASS_TOOL_CONSENT"] = "true"

agent = Agent(
    model=model,
    tools=[http_request, calculator, file_write],
    system_prompt="You help with data analysis tasks.",
)

agent("""
Fetch the 7-day forecast from
https://api.open-meteo.com/v1/forecast?latitude=12.97&longitude=77.59&daily=temperature_2m_max,temperature_2m_min&timezone=Asia/Kolkata
extract the daily maximum temperatures for Bangalore,
calculate the average maximum temperature over the period,
and save a short summary to weather_summary.txt
""")

# --- next cell ---

if os.path.exists("weather_summary.txt"):
    print(open("weather_summary.txt").read())
else:
    print("No weather_summary.txt yet — scroll up to see which tools the agent called.")

# --- next cell ---

import csv
import io
import json
import time
import zipfile

import boto3

# ... (see full file: 02_prebuilt_and_aws_tools.ipynb)
```

---

<a id="3-agents-that-remember-memory-context-management-and-agentcore-memory"></a>

## 3. Agents That Remember: Memory, Context Management, and AgentCore Memory

**Reference files:** `weekend-sessions-notes/03-Agents That Remember.html`, `section-03-agent-memory/01_personalized_memory_mem0.ipynb`, `02-langgraph-agentcore-memory/math_agent_with_checkpointing.ipynb`

### Concept

Without memory, every prompt starts from zero — the agent forgets what you said two turns ago, ignores user preferences, and repeats mistakes. Memory gives an agent **contextual intelligence**, **personalization**, and **knowledge retention**, turning isolated Q&A turns into continuous, evolving relationships.

### How It Works

```text
User Query
   │
   ▼
[Perceive Query] ──► Read Short-Term Memory (recent session turns)
                 ──► Query Long-Term Memory (Mem0 / AgentCore / RAG)
                            │
                            ▼
                     [Reason + Act] (LLM + Tools)
                            │
                            ▼
                  [Save & Learn] ──► Append STM event + Extract LTM facts
```

### Key Mental Models

1. **Short-term vs. long-term memory**:
   1. **Short-term (working) memory**: Recent conversation turns and intermediate tool states scoped to a single session. Fast, but bounded by the context window.
   2. **Long-term memory**: Persists across sessions and restarts, divided into three types:
      1. **Episodic**: Specific past events and interactions ("last Tuesday the user asked for a refund").
      2. **Semantic**: Distilled facts and user preferences ("Mona is vegetarian and prefers aisle seats").
      3. **Procedural**: Learned workflows, rules, and how-to instructions that guide future behavior.
2. **Why memory is hard**: Production memory must solve six challenges simultaneously — storage scalability, refreshing stale/contradictory facts, integration across stores, strict privacy/isolation, retrieval accuracy, and observability into *what* was recalled.
3. **Personalized memory with Mem0 & hard isolation**:
   1. `Mem0MemoryTool(user_id=...)` extracts structured facts from conversation using an LLM, embeds them into a vector store (e.g., local FAISS + Titan v2 or local fastembed), and retrieves relevant memories on future turns.
   2. **Security boundary in code, not prompts**: Binding `user_id` inside the Python tool constructor guarantees User A can never read User B's memories — even under prompt injection. Cross-user access belongs only in a separate, explicitly privileged admin "super-agent."
4. **Context management & memory optimization strategies**:
   1. **Sequential (keep all)**: Simple, but hits token limits and degrades accuracy (**context rot**).
   2. **Sliding window**: Keeps only the last *N* turns; predictable cost, but forgets early instructions.
   3. **Compaction / Summarization**: Periodically condenses older turns into a concise summary.
   4. **Structured note-taking**: Agent writes explicit scratchpad/key-value notes outside the chat log.
   5. **Retrieval-based (RAG) & Strategic forgetting**: Fetch only relevant past memories on demand and decay or overwrite outdated facts.
   6. **Sub-agent isolation**: Offload noisy sub-tasks to sub-agents so only clean results enter the main context.
5. **Amazon Bedrock AgentCore Memory**:
   1. **Core hierarchy**: **Actors** (whose memory) → **Sessions** (conversations) → **Events** (raw turns saved to short-term memory).
   2. **Async LTM pipeline**: Raw STM events trigger an **Extraction** module → **Consolidation** (merging/updating existing facts) → **Embedding & Indexing** into scoped **Namespaces** using built-in, overridden, or self-managed memory strategies.
   3. **LangGraph checkpointer integration**: `AgentCoreMemorySaver(memory_id, ...)` plugs directly into LangGraph as a managed cloud checkpointer. Graph state is automatically saved/loaded at every step, surviving kernel/process restarts while keeping different `thread_id` / session IDs completely isolated.

---

### Code Reference

**01 Personalized Memory Mem0** (`weekend-sessions-code/section-03-agent-memory/01_personalized_memory_mem0.ipynb`)

```python
import os
import re
import shutil
import warnings

warnings.filterwarnings("ignore")

MODEL_ID = os.getenv("BEDROCK_MODEL_ID", "global.anthropic.claude-sonnet-4-6")
REGION = os.getenv("AWS_REGION", os.getenv("AWS_DEFAULT_REGION", "us-east-1"))
os.environ["AWS_REGION"] = REGION

# Mem0 calls Bedrock twice: an embedding model to index memories, and a small LLM
# that extracts facts from what the user says. Point both at active models.
os.environ.setdefault("MEM0_LLM_MODEL", "global.anthropic.claude-haiku-4-5-20251001-v1:0")
os.environ.setdefault("MEM0_EMBEDDER_MODEL", "amazon.titan-embed-text-v2:0")

# Skip the interactive "are you sure?" prompt when the agent stores memories
os.environ["BYPASS_TOOL_CONSENT"] = "true"

# Turn off Mem0's anonymous usage telemetry
os.environ["MEM0_TELEMETRY"] = "False"

# Keep Mem0's history database inside this course folder
os.environ["MEM0_DIR"] = os.path.abspath(".mem0_course")

# Start from a clean slate: the memory tool's local FAISS index and this course's Mem0 data
shutil.rmtree("/tmp/mem0_384_faiss", ignore_errors=True)
shutil.rmtree(os.environ["MEM0_DIR"], ignore_errors=True)
# Recreate the folder right away. Mem0 only creates it when it is first imported,
# so without this line, re-running this cell in the same kernel would leave Mem0
# with nowhere to put history.db ("unable to open database file").
os.makedirs(os.environ["MEM0_DIR"], exist_ok=True)
print("Ready")

# --- next cell ---

from ddgs import DDGS
from strands import Agent, tool
from strands.models.bedrock import BedrockModel
from strands.tools.executors import SequentialToolExecutor
from strands.tools.tools import PythonAgentTool
from strands_tools.mem0_memory import TOOL_SPEC as MEM0_TOOL_SPEC
from strands_tools.mem0_memory import Mem0MemoryTool, Mem0ServiceClient

model = BedrockModel(model_id=MODEL_ID, region_name=REGION)

# --- next cell ---

import importlib

import mem0.llms.aws_bedrock as mem0_bedrock

# Reload Mem0's Bedrock module first, so we always patch Mem0's ORIGINAL code.
# This makes the cell safe to re-run, and it also repairs a kernel where an
# older version of this patch was applied twice ("maximum recursion depth exceeded").
mem0_bedrock = importlib.reload(mem0_bedrock)
BedrockLLM = mem0_bedrock.AWSBedrockLLM
original_init_client = BedrockLLM._initialize_aws_client
# ... (see full file: 01_personalized_memory_mem0.ipynb)
```

**Math Agent With Checkpointing** (`weekend-sessions-code/section-03-agent-memory/02-langgraph-agentcore-memory/math_agent_with_checkpointing.ipynb`)

```python
import os

from bedrock_agentcore.memory import MemoryClient
from langchain.agents import create_agent
from langchain.chat_models import init_chat_model
from langchain.tools import tool
from langgraph_checkpoint_aws import AgentCoreMemorySaver

MODEL_ID = os.getenv("BEDROCK_MODEL_ID", "global.anthropic.claude-haiku-4-5-20251001-v1:0")
REGION = os.getenv("AWS_REGION", os.getenv("AWS_DEFAULT_REGION", "us-east-1"))
print(f"Model: {MODEL_ID} | Region: {REGION}")

# --- next cell ---

client = MemoryClient(region_name=REGION)
memory = client.create_or_get_memory(
    name="MathLanggraphAgent",
    description="Short-term memory for the LangGraph math agent",
)
memory_id = memory["id"]
print("Memory ID:", memory_id, "| status:", memory.get("status"))

# --- next cell ---

checkpointer = AgentCoreMemorySaver(memory_id, region_name=REGION)
llm = init_chat_model(MODEL_ID, model_provider="bedrock_converse", region_name=REGION)

# --- next cell ---

@tool
def add(a: int, b: int) -> int:
    """Add two integers and return the result."""
    return a + b


@tool
def multiply(a: int, b: int) -> int:
    """Multiply two integers and return the result."""
    return a * b


tools = [add, multiply]

# --- next cell ---

graph = create_agent(
    model=llm,
    tools=tools,
    system_prompt="You are a helpful assistant. Use the tools for every calculation.",
    checkpointer=checkpointer,
)
graph

# --- next cell ---

config = {
    "configurable": {
        "thread_id": "session-1",  # REQUIRED: maps to AgentCore session_id
# ... (see full file: math_agent_with_checkpointing.ipynb)
```

---

<a id="4-multi-agent-patterns-designing-teams-of-specialist-agents"></a>

## 4. Multi-Agent Patterns: Designing Teams of Specialist Agents

**Reference files:** `weekend-sessions-notes/04-Agents That Work Together.html`, `section-04-multi-agent-patterns/01_supervisor_worker.ipynb`, `02_agent_as_tool.ipynb`, `03_graph_pattern.ipynb`, `04_swarm_pattern.ipynb`

### Concept

Stuffing every role, prompt rule, and tool into a single monolithic agent leads to **context overload (context rot)**, diluted instructions ("jack of all trades, master of none"), sequential bottlenecks, and painful debugging. Multi-agent patterns split work across focused specialists with clear boundaries for who talks to whom, who controls execution order, and how outputs combine.

### Key Mental Models

1. **Three communication modes**:
   1. **Sequential**: Agents run one after another (`A → B → C`). Total latency = sum of all steps.
   2. **Parallel**: Independent agents run concurrently. Total latency = slowest agent. Parallelism can also be used for **voting/consensus**, *provided* agents use diverse models, prompts, or data — five identical agents tend to make the exact same mistakes together.
   3. **Collaborative**: Agents critique and negotiate back and forth until constraints are met (e.g., code review loops).
2. **The four core orchestration patterns**:
   1. **Supervisor–Worker** (`01_supervisor_worker.ipynb`): One central supervisor delegates subtasks to specialist workers (e.g., News, Financial, and Sentiment agents for market research) and synthesizes one final report. Workers stay independent and never talk directly to each other.
      - *Trade-offs*: Easy to debug and extend, but the supervisor is a latency bottleneck and a single point of failure.
   2. **Agent as Tool** (`02_agent_as_tool.ipynb`): Wrap specialist agents (e.g., `math_tutor`, `writing_coach`, `science_helper`) as callable tools for an orchestrator (`teacher`). Each specialist's `name` and `description` become the tool schema the orchestrator reads.
      - *Why it shines*: Adding a new `history_tutor` requires zero changes to routing `if`-statements or other tutors — just register the new agent in the orchestrator's tool list.
   3. **Graph** (`03_graph_pattern.ipynb`): Developer explicitly defines **nodes** (agents/steps) and **conditional edges** (guard functions inspecting `state.results`, e.g., via regex) in code. Demonstrated with e-commerce order processing (high-value → manual review; suspicious → fraud check; low-risk → fast-track; all converging on inventory → shipping or refund).
      - *Why it shines*: Deterministic, auditable, and provable for compliance (e.g., guaranteeing high-value orders *always* pass manual review). DAGs prevent infinite loops.
   4. **Swarm** (`04_swarm_pattern.ipynb`): Decentralized, peer-to-peer handoffs with no central supervisor (e.g., four game-level-design specialists). Each agent sees the original task, shared history, and available peers, and either hands off control or finishes the run by completing its turn without handing off.
      - *Guardrails*: Prevent infinite "ping-pong" handoffs using `repetitive_handoff_detection_window` and `repetitive_handoff_min_unique_agents`.

### Trade-Offs & Pitfalls

1. **When multi-agent is NOT the answer**: Do not default to a multi-agent team if a single well-prompted agent with 3–5 tools can solve the task cleanly. Reach for multi-agent only when the context window overflows, you need true parallelism, strict compliance routing is required, or distinct domains genuinely conflict in one prompt.

---

### Code Reference

**01 Supervisor Worker** (`weekend-sessions-code/section-04-multi-agent-patterns/01_supervisor_worker.ipynb`)

```python
import os
from strands.models.bedrock import BedrockModel

MODEL_ID = os.getenv("BEDROCK_MODEL_ID", "global.anthropic.claude-sonnet-4-6")
REGION = os.getenv("AWS_REGION", os.getenv("AWS_DEFAULT_REGION", "us-east-1"))
os.environ.setdefault("AWS_REGION", REGION)

model = BedrockModel(model_id=MODEL_ID, region_name=REGION)
print(f"Using {MODEL_ID} in {REGION}")

# --- next cell ---

from dotenv import load_dotenv

load_dotenv()  # reads TAVILY_API_KEY (and ALPHA_VANTAGE_API_KEY) from a .env file, if present
# os.environ["TAVILY_API_KEY"] = "tvly-..."
# os.environ["ALPHA_VANTAGE_API_KEY"] = "..."

if not os.getenv("TAVILY_API_KEY"):
    print("⚠️  TAVILY_API_KEY not set — the news and sentiment agents cannot search the web.")
else:
    print("✓ TAVILY_API_KEY is configured")

if not os.getenv("ALPHA_VANTAGE_API_KEY"):
    print("ℹ️  ALPHA_VANTAGE_API_KEY not set — financial data comes from yfinance (free, no key).")
else:
    print("✓ ALPHA_VANTAGE_API_KEY is configured")

# --- next cell ---

import yfinance as yf
from strands import Agent, tool
from strands_tools.tavily import tavily_search

# --- next cell ---

def _num(value, money=False, pct=False):
    """Format numbers safely — Yahoo sometimes leaves fields empty."""
    if not isinstance(value, (int, float)):
        return "N/A"
    if pct:
        return f"{value * 100:.2f}%"
    return f"${value:,.2f}" if money else f"{value:,.2f}"


@tool
def get_stock_price(symbol: str) -> str:
    """Get the current stock price and key metrics using Yahoo Finance.

    Args:
        symbol: Stock ticker symbol (e.g., 'AAPL', 'TSLA', 'MSFT')
    """
    try:
        info = yf.Ticker(symbol).info
        return (
            f"Stock: {symbol}\n"
            f"Current Price: {_num(info.get('currentPrice') or info.get('regularMarketPrice'), money=True)}\n"
            f"Market Cap: {_num(info.get('marketCap'), money=True)}\n"
# ... (see full file: 01_supervisor_worker.ipynb)
```

**02 Agent As Tool** (`weekend-sessions-code/section-04-multi-agent-patterns/02_agent_as_tool.ipynb`)

```python
import os
from strands.models.bedrock import BedrockModel

MODEL_ID = os.getenv("BEDROCK_MODEL_ID", "global.anthropic.claude-sonnet-4-6")
REGION = os.getenv("AWS_REGION", os.getenv("AWS_DEFAULT_REGION", "us-east-1"))
os.environ.setdefault("AWS_REGION", REGION)

model = BedrockModel(model_id=MODEL_ID, region_name=REGION)
print(f"Using {MODEL_ID} in {REGION}")

# --- next cell ---

from strands import Agent

# --- next cell ---

math_tutor = Agent(
    name="math_tutor",
    description="Solves mathematical equations and explains math concepts step by step",
    model=model,
    system_prompt="You are a math tutor. Solve math problems and explain your solutions clearly, step by step.",
    callback_handler=None,
)

writing_coach = Agent(
    name="writing_coach",
    description="Helps with writing, grammar, and essay structure",
    model=model,
    system_prompt="You are a writing coach. Help with writing, grammar, and essay structure. Provide constructive feedback.",
    callback_handler=None,
)

science_helper = Agent(
    name="science_helper",
    description="Explains scientific concepts and principles in simple terms",
    model=model,
    system_prompt="You are a science tutor. Explain scientific concepts clearly using simple language and real-world examples.",
    callback_handler=None,
)

# --- next cell ---

teacher = Agent(
    model=model,
    system_prompt="""You are a teacher who helps students by delegating to specialist tutors.
Never solve problems yourself. Always delegate to the appropriate specialist:
- math_tutor: for math problems and equations
- writing_coach: for writing, grammar, and essays
- science_helper: for science questions

After receiving the specialist's response, present it to the student in a friendly way.""",
    tools=[math_tutor, writing_coach, science_helper],
)

# --- next cell ---

# Math → math_tutor
response = teacher("Can you help me solve this quadratic equation: x^2 + 5x + 6 = 0?")
# ... (see full file: 02_agent_as_tool.ipynb)
```

---

<a id="5-how-agents-talk-mcp-and-a2a-protocols"></a>

## 5. How Agents Talk: MCP and A2A Protocols

**Reference files:** `weekend-sessions-notes/05-How Agents Talk.html`, `section-05-mcp-and-a2a/mcp-basics/`, `mcp-with-strands-agent/`, `a2a-travel-agents/`

### Concept

Without open standards, connecting *N* agent applications to *M* tools or partner agents requires *N × M* custom integrations. Two complementary open protocols solve this at two different layers — **"A2A outside, MCP inside"**:

1. **MCP (Model Context Protocol)** — Standardized "USB port" connecting an LLM/agent to external **tools, data resources, and prompt templates**.
2. **A2A (Agent-to-Agent Protocol)** — Standardized "email/contract" allowing **independent agents** (each with its own LLM, tools, and private internals) to discover and collaborate with one another across process or organizational boundaries.

### How It Works

```text
[Client / Orchestrator Agent]
        │
        │  A2A (HTTP / JSON-RPC / SSE, discovered via /.well-known/agent-card.json)
        ▼
[Remote Specialist Agent (A2AServer)]
        │
        │  MCP (stdio or Streamable HTTP: list_tools, call_tool)
        ▼
[MCP Server (FastMCP / Prebuilt)] ──► Databases, APIs, Docs
```

### Key Mental Models

1. **MCP architecture & roles**:
   1. **Host**: The user-facing application (IDE, chat app, or Strands agent process) that owns the LLM and security boundaries.
   2. **MCP Client**: The protocol connector living inside the host (1-to-1 per server connection).
   3. **MCP Server**: Exposes capabilities over **stdio** (local subprocess) or **Streamable HTTP** (remote service) through a strict 3-phase lifecycle: **Initialisation → Operation → Shutdown**.
2. **MCP primitives**:
   1. **Server features**: **Tools** (model-controlled actions), **Resources & Resource Templates** (read-only data/context addressed by URI), and **Prompt Templates** (reusable user-invoked workflows).
   2. **Client features**: **Roots** (declares which directories/URIs the server is allowed to touch), **Sampling** (server asks the host's LLM for a completion), and **Elicitation** (server requests structured input from the user).
   3. **`FastMCP` vs. `FastAPI`**: FastAPI serves human/app REST endpoints; FastMCP exposes self-describing MCP primitives that any MCP client (`MCPClient` in Strands) can dynamically discover via `list_tools_sync()` — whether it is your local `server.py` or a prebuilt server like the **AWS Documentation MCP Server**.
3. **A2A architecture & data model**:
   1. **Discovery**: Every A2A server publishes an **Agent Card** at `/.well-known/agent-card.json` advertising its skills, URL, authentication, and supported modes (e.g., streaming).
   2. **Core objects**: **Messages** (turns exchanged), **Tasks** (tracked units of work queried via `GetTask`), and **Artifacts** (final structured/text deliverables).
   3. **Four communication styles**: Synchronous request/response, Asynchronous polling, **Streaming (SSE)** for real-time progress, and Push notifications (webhooks) for long-running jobs.
4. **MCP vs. A2A — why not just wrap every remote agent as an MCP tool?**
   1. **Who has the LLM**: In MCP, only the client side has the LLM; in A2A, *both* sides are autonomous agents with their own LLMs, memory, and private tools.
   2. **Interaction style**: MCP is for structured function calls (`tool_name` + JSON args); A2A supports natural-language delegation, multi-turn negotiation, and stateful long-running tasks while keeping each agent's internals opaque.

---

### Code Reference

**Server** (`weekend-sessions-code/section-05-mcp-and-a2a/mcp-basics/server.py`)

```python
import json

# FastMCP: high-level helper for building MCP servers. It handles JSON-RPC
# parsing, registration of tools/resources/prompts, and the transport.
from mcp.server.fastmcp import Context, FastMCP

# The name identifies this server to clients when they connect.
mcp = FastMCP("WeatherServer", log_level="WARNING")


# --- Tool: get_weather ---------------------------------------------------
# Tools are functions an LLM can call. @mcp.tool() registers the function so
# it appears in list_tools() and can be invoked with call_tool(). The
# docstring becomes the description the LLM sees.

@mcp.tool()
def get_weather(city: str) -> str:
    """Get the current weather for a given city."""
    # Fake data for demo purposes — a real server would call a weather API
    fake_weather = {
        "london": "15°C, cloudy",
        "paris": "18°C, sunny",
        "tokyo": "22°C, humid",
        "new york": "12°C, windy",
        "bangalore": "26°C, pleasant with light showers",
    }
    result = fake_weather.get(city.lower())
    if result:
        return f"Weather in {city}: {result}"
    return f"Sorry, no weather data available for '{city}'."


# --- Tool that uses a client capability: roots ---------------------------
# Roots are folders/URIs the *client* says the server may work within.
# A server can ask the client for its roots at any time.

@mcp.tool()
async def list_client_roots(ctx: Context) -> str:
    """List the workspace roots the connected client has shared with this server."""
    result = await ctx.session.list_roots()
    if not result.roots:
        return "The client did not share any roots."
    return "\n".join(f"{root.name}: {root.uri}" for root in result.roots)


# --- Resource: greeting ---------------------------------------------------
# Resources are data an LLM application can read (like GET endpoints).
# "greeting://{name}" is a URI template: read_resource("greeting://Developer")
# fills in {name}. Use resources for data, tools for actions.

@mcp.resource("greeting://{name}")
def get_greeting(name: str) -> str:
    """Return a personalized greeting."""
    return f"Hello, {name}! Welcome to the WeatherServer."


# --- Resource: course directory (structured JSON) -------------------------
# A fixed URI with a MIME type tells the client how to interpret the content.
# ... (see full file: server.py)
```

---

<a id="6-shipping-agents-to-production-lambda-ecs-fargate-and-agentcore"></a>

## 6. Shipping Agents to Production: Lambda, ECS Fargate, and AgentCore

**Reference files:** `weekend-sessions-notes/06-Shipping Agents to Production.html`, `section-06-production-deployment/lambda/`, `ecs-fargate/`, `agentcore-runtime/`, `agentcore-gateway/`, `multi-agent-on-agentcore/`, `setup_cognito.sh`

### Concept

Running an agent in a local Jupyter notebook proves logic, not production readiness. Production introduces strict **reliability**, **real security** (auth, least-privilege IAM, secret isolation), **multi-user concurrency**, **cost control**, and **distributed debugging**. AWS provides three primary compute targets plus managed gateway and identity layers purpose-built for agents.

### Key Mental Models

1. **Choosing a compute target**:
   1. **AWS Lambda** (`lambda/`): Serverless, event-driven behind API Gateway, packaged as a container image via SAM (avoiding zip size limits). Best for short, bursty, stateless tasks (e.g., single-shot contract analysis).
      - *Design constraints*: Stateless (create a fresh agent per request or externalize state), cold starts (keep heavy client init outside the handler), and the **15-minute execution ceiling**.
   2. **Amazon ECS on Fargate** (`ecs-fargate/`): Always-on containerized web server behind an Application Load Balancer (`/health`, `/`, `POST /schedule`, demonstrated with a hospital scheduling agent). Best when you need custom web UIs, WebSockets, VPC networking, or steady traffic.
      - *Design constraint*: Because multiple container replicas sit behind an ALB, conversation state cannot live only in process memory — store it externally (e.g., DynamoDB, Redis, or AgentCore Memory).
   3. **Amazon Bedrock AgentCore Runtime** (`agentcore-runtime/`): Purpose-built serverless runtime for AI agents. Wraps any framework (Strands, LangGraph, CrewAI) with `BedrockAgentCoreApp` and exposes `invoke_agent_runtime` keyed by `runtimeSessionId`.
      - *Key advantages*: Isolated microVM per session, **pay only for active compute** (idle wait time is free while session state stays warm), and support for **long-running sessions up to 8 hours**.
2. **AgentCore Gateway & Semantic Tool Search** (`agentcore-gateway/`):
   1. **Targets**: Turns existing REST APIs (via an OpenAPI spec in S3) or Lambda functions into standardized MCP tools without writing custom wrapper servers.
   2. **Semantic search**: Dumping 200 tool schemas into an LLM's context wastes tokens and ruins tool-selection accuracy. AgentCore Gateway lets the agent *search* for only the top-K relevant tools per query.
   3. **Dual authentication**: Enforces **inbound auth** (Cognito OAuth/JWT or AWS IAM — never `NONE` in production) and manages **outbound auth** via **AgentCore Identity**, injecting API keys or OAuth tokens at call time so credentials never touch agent code or prompts.
3. **Production Multi-Agent Topology on AgentCore** (`multi-agent-on-agentcore/`):
   1. Deploys three independent services to AgentCore Runtime behind Cognito OAuth: **Finance Orchestrator** → calls **Stock A2A Agent** (over A2A) → calls **Stock MCP Server** (over MCP). Each tier scales, deploys, and authenticates independently.
4. **Enterprise integration patterns**:
   1. **Databases**: Use connection pooling (never open one DB connection per user/tool call).
   2. **External APIs**: Implement timeouts, retries with backoff, and circuit breakers so flaky downstream APIs don't hang agent sessions.
   3. **Sync vs. Async**: Use synchronous responses for fast interactive chats; use event-driven queues/webhooks for multi-minute background workflows.

---

### Code Reference

**Agent** (`weekend-sessions-code/section-06-production-deployment/agentcore-runtime/agent.py`)

```python
"""Document analysis agent for Amazon Bedrock AgentCore Runtime.

Compared with a plain Strands agent, only four things are added:
  1. import BedrockAgentCoreApp
  2. app = BedrockAgentCoreApp()
  3. @app.entrypoint on the handler
  4. app.run() in __main__

Local test:
    python agent.py
    curl -X POST http://localhost:8080/invocations -H "Content-Type: application/json" \
         -d '{"prompt": "What are the key clauses in a standard NDA?"}'
"""

import os

from bedrock_agentcore import BedrockAgentCoreApp
from strands import Agent, tool
from strands.models.bedrock import BedrockModel

app = BedrockAgentCoreApp()

MODEL_ID = os.getenv("BEDROCK_MODEL_ID", "global.anthropic.claude-sonnet-4-6")


@tool
def extract_clauses(text: str) -> dict:
    """Extract key clauses from contract text."""
    # In production this would use NLP or a specialised model.
    # For this example we return a structured placeholder.
    return {"clauses": ["termination", "liability", "indemnification"]}


model = BedrockModel(model_id=MODEL_ID)
agent = Agent(
    model=model,
    tools=[extract_clauses],
    system_prompt="You are a document analysis assistant. Extract and summarize key contract clauses.",
)


@app.entrypoint
def handle(payload):
    response = agent(payload.get("prompt"))
    return response.message["content"][0]["text"]


if __name__ == "__main__":
    app.run()
```

**App** (`weekend-sessions-code/section-06-production-deployment/lambda/src/app.py`)

```python
import json
import os

from strands import Agent
from strands.models.bedrock import BedrockModel

MODEL_ID = os.environ.get("MODEL_ID") or os.environ.get("BEDROCK_MODEL_ID") or "global.anthropic.claude-sonnet-4-6"

SYSTEM_PROMPT = """You are a document analysis assistant.
When given a contract or document, you:
1. Extract key terms and parties involved
2. Flag any risky or unusual clauses
3. Provide a clear summary

Be concise and specific. Cite the exact language from the document when flagging risks."""

# Initialize the model outside the handler so it is reused across warm invocations.
# The first request pays the setup cost; later requests on the same container reuse it.
model = BedrockModel(model_id=MODEL_ID)


def lambda_handler(event, context):
    """Handle API Gateway POST requests."""
    # Parse the request body
    if isinstance(event.get("body"), str):
        body = json.loads(event["body"])
    else:
        body = event.get("body") or event

    document_text = body.get("document_text", "")

    if not document_text:
        return {
            "statusCode": 400,
            "headers": {"Content-Type": "application/json"},
            "body": json.dumps({"error": "Missing 'document_text' in request body"}),
        }

    # A fresh Agent per request: a warm container serves many different callers,
    # so conversation history must never carry over from one request to the next.
    agent = Agent(model=model, system_prompt=SYSTEM_PROMPT, callback_handler=None)
    result = agent(f"Analyze this contract:\n\n{document_text}")

    return {
        "statusCode": 200,
        "headers": {"Content-Type": "application/json"},
        "body": json.dumps({"analysis": str(result)}),
    }
```

---

<a id="7-evals-observability-and-governance-making-agents-trustworthy"></a>

## 7. Evals, Observability, and Governance: Making Agents Trustworthy

**Reference files:** `weekend-sessions-notes/07-Evals, Observability and Governance.html`, `section-07-evals-observability-governance/agent-evaluation/`, `agent-observability/`, `ai-governance/`, `governance_checklist.md`

### Concept

**Deployed is not the same as trusted.** Unlike deterministic software, agents make probabilistic decisions across multi-step tool loops. Production trust requires three reinforcing pillars: **Evaluations** (measuring quality systematically), **Observability** (seeing every step, latency, and token cost), and **Governance** (enforcing hard safety, business, and human accountability boundaries).

### Key Mental Models

1. **Pillar 1 — Agent Evaluations** (`agent-evaluation/`):
   1. **The four checks**: **Tool selection** (picked the right tool?), **Parameter check** (extracted valid args?), **Context accuracy** (grounded in retrieved/tool data?), and **Response quality** (helpful, in-scope, accurate?).
   2. **Telemetry hierarchy**: Evaluation runs on recorded telemetry at three levels:
      1. **Session**: Entire multi-turn conversation (e.g., built-in `GoalSuccessRate`).
      2. **Trace**: One end-to-end request/run (e.g., built-in `Correctness`, `Helpfulness`, and custom LLM-as-judge rubrics like `travel_quality_metric.json`, which scores out-of-scope Python answers as `0.0`).
      3. **Span**: One atomic operation — a single LLM call or tool execution.
   3. **On-demand vs. Online evaluation**: Run **on-demand** evals against fixed test suites before shipping (CI/CD); run **online** evals continuously on sampled live traffic to catch drift. Every production incident should become a permanent regression test case.
2. **Pillar 2 — Observability with OpenTelemetry** (`agent-observability/`):
   1. **Why stdout logs fail**: Flat logs cannot explain *why* a "slow loan agent" took 20 seconds. Nested **waterfall traces** immediately expose which span (LLM reasoning vs. slow API tool vs. retry loop) caused the latency or error.
   2. **Four telemetry layers**: Infrastructure metrics → Request-level telemetry → Agent execution traces (spans, prompts, tool args, tokens) → Behavioral analytics (cost, failure patterns).
   3. **Instrument once, export anywhere**: Strands emits standard OpenTelemetry/OpenInference spans (`invoke_agent`, `execute_event_loop_cycle`, `chat`, `execute_tool`). Without changing agent code, you can route spans to **Console**, **Jaeger** (local waterfall UI), **Langfuse** (open-source, self-hostable in your AWS VPC for data ownership & cost tracking), **LangSmith** (prompt iteration, datasets, annotation queues), **CloudWatch GenAI Observability** (via ADOT + Transaction Search), or an **OTel Collector** fanning out to multiple backends simultaneously (e.g., Datadog + Langfuse).
   4. **Four anti-patterns to avoid**: Treating `stdout` prints as observability; monitoring only the happy path; ignoring token costs until the bill arrives; bolting on observability *after* launch.
3. **Pillar 3 — AI Governance in Three Layers** (`ai-governance/`):
   1. **Layer 1 — Bedrock Guardrails (controls what the agent *says*)**: Filters harmful content, blocks denied topics, and redacts PII on model inputs/outputs. *Crucial limitation*: Guardrails are probabilistic text filters — they **cannot** reliably enforce deterministic business rules on tool execution (e.g., stopping a \$50,000 refund call).
   2. **Layer 2 — AgentCore Policy + Cedar (controls what the agent *does*)**: Deterministic authorization rules evaluated **outside the LLM** at AgentCore Gateway on every tool call, making them immune to prompt injection.
      - **Core semantics**: **Default deny** (nothing runs without a matching `permit`) and **Forbid wins** (any matching `forbid` overrides every `permit`).
      - **Rollout pattern**: Always deploy new policies in `LOG_ONLY` mode first to verify behavior, then switch to `ENFORCE`.
      - **Context- & identity-aware rules**: Inspect the tool `action`, gateway `resource`, tool arguments (`context.input`), and verified caller identity (`AgentCore::OAuthUser` JWT claims or `AgentCore::IamEntity`) — enabling rules like allowing \$500 refunds while forbidding >\$1,000, restricting patient records to same-department physicians, and enforcing multi-tenant org boundaries.
   3. **Layer 3 — Human & Organizational Governance** (`governance_checklist.md`):
      - **Agent Card**: Versioned documentation kept next to the code (owner, purpose, out-of-scope limits, models, tools, guardrails, Cedar policies, eval thresholds) updated in the same PR as any change.
      - **Audit Trails**: Retained CloudWatch traces plus immutable long-term archives in **S3 with Object Lock (WORM)** to answer *"show me everything the agent did for customer X on date Y."*
      - **Incident Response (5 steps)**: **Contain** (disable Runtime endpoint / set Lambda concurrency to 0 / scale ECS to 0) → **Investigate** (filter traces + recent changes) → **Fix** → **Communicate** (respect regulatory windows like GDPR 72h / HIPAA 60d) → **Learn** (blameless postmortem + new eval test case).

---

### Code Reference

**Agent App** (`weekend-sessions-code/section-07-evals-observability-governance/agent-evaluation/agent_app.py`)

```python
import os

from strands import Agent, tool
from strands.models import BedrockModel
from bedrock_agentcore.runtime import BedrockAgentCoreApp

app = BedrockAgentCoreApp()


@tool
def get_flight_info(origin: str, destination: str) -> str:
    """Get flight information between two cities."""
    flights = {
        ("new york", "london"): "Flight AA100 departs JFK at 22:00, arrives LHR at 10:00+1. Duration: 7h. Price: $650.",
        ("london", "new york"): "Flight BA178 departs LHR at 11:00, arrives JFK at 14:00. Duration: 8h. Price: $720.",
        ("new york", "paris"): "Flight AF007 departs JFK at 19:30, arrives CDG at 09:15+1. Duration: 7h45m. Price: $580.",
        ("paris", "new york"): "Flight AF008 departs CDG at 10:45, arrives JFK at 12:30. Duration: 8h45m. Price: $610.",
        ("london", "paris"): "Flight BA304 departs LHR at 08:00, arrives CDG at 10:15. Duration: 1h15m. Price: $120.",
    }
    key = (origin.lower(), destination.lower())
    return flights.get(key, f"No direct flights found from {origin} to {destination}. Please check connecting options.")


@tool
def get_hotel_recommendations(city: str, budget: str = "medium") -> str:
    """Get hotel recommendations for a city within a budget range (low/medium/high)."""
    hotels = {
        "london": {
            "low": "Premier Inn London City (£80/night) - Clean, central, great transport links.",
            "medium": "The Hoxton Shoreditch (£150/night) - Trendy area, rooftop bar, free mini-bar.",
            "high": "The Savoy (£500/night) - Iconic luxury on the Thames, butler service.",
        },
        "paris": {
            "low": "Generator Paris (€60/night) - Modern hostel with private rooms near Canal Saint-Martin.",
            "medium": "Hotel des Grands Boulevards (€180/night) - Boutique hotel, rooftop terrace, great location.",
            "high": "Le Bristol Paris (€800/night) - Palace hotel, Michelin-starred restaurant, garden pool.",
        },
        "new york": {
            "low": "Pod 51 Hotel ($120/night) - Compact rooms, great Midtown location.",
            "medium": "The Arlo NoMad ($220/night) - Rooftop bar, stylish rooms, central location.",
            "high": "The Plaza Hotel ($700/night) - Iconic landmark, Central Park views, luxury suites.",
        },
    }
    city_hotels = hotels.get(city.lower())
    if not city_hotels:
        return f"No hotel recommendations available for {city}."
    return city_hotels.get(budget.lower(), city_hotels["medium"])


@tool
def get_weather_forecast(city: str) -> str:
    """Get a simple weather forecast for a city."""
    forecasts = {
        "london": "Partly cloudy, 15°C (59°F). Light rain expected in the afternoon. Bring an umbrella.",
        "paris": "Sunny with light clouds, 22°C (72°F). Perfect weather for sightseeing.",
        "new york": "Clear skies, 18°C (64°F). Great day to explore Central Park.",
    }
    return forecasts.get(city.lower(), f"Weather data not available for {city}.")
# ... (see full file: agent_app.py)
```

**Agentcore Agent** (`weekend-sessions-code/section-07-evals-observability-governance/agent-observability/agentcore_agent.py`)

```python
"""Customer account agent used by the CloudWatch / ADOT tracing notebook.

The notebook runs it with `opentelemetry-instrument python agentcore_agent.py`
so the AWS Distro for OpenTelemetry can capture traces at the process level.
"""

import os

from strands import Agent, tool
from strands.models import BedrockModel

MODEL_ID = os.getenv("BEDROCK_MODEL_ID", "global.anthropic.claude-sonnet-4-6")


@tool
def lookup_account(account_id: str) -> str:
    """Look up account details by account ID."""
    # Simulated account data
    accounts = {
        "ACC-001": {"name": "Acme Corp", "tier": "Enterprise", "balance": 142500.00},
        "ACC-002": {"name": "Startup Inc", "tier": "Growth", "balance": 28750.00},
    }
    account = accounts.get(account_id)
    if account:
        return f"Account {account_id}: {account['name']}, Tier: {account['tier']}, Balance: ${account['balance']:,.2f}"
    return f"Account {account_id} not found."


@tool
def calculate_discount(amount: float, tier: str) -> str:
    """Calculate discount based on customer tier."""
    rates = {"Enterprise": 0.15, "Growth": 0.10, "Starter": 0.05}
    rate = rates.get(tier, 0.0)
    discount = amount * rate
    return f"{tier} tier discount: {rate * 100:.0f}% off ${amount:,.2f} = ${discount:,.2f} savings"


model = BedrockModel(model_id=MODEL_ID)

agent = Agent(
    model=model,
    system_prompt="You are a customer account assistant. Use the available tools to help with account inquiries.",
    tools=[lookup_account, calculate_discount],
)

response = agent("Look up account ACC-001 and calculate what discount they would get on a $50,000 purchase.")
print(response)
```

---

<a id="8-how-all-building-blocks-connect"></a>

## 8. How All Building Blocks Connect

The seven weekend sessions form a single progressive architecture from prototype to governed enterprise system:

1. **Core Brain & Loop (Section 1)**: Start with an LLM on Amazon Bedrock (or Groq) inside a Strands or LangGraph ReAct loop.
2. **Capabilities (Section 2)**: Give the agent `@tool` functions, prebuilt/`use_aws` tools, class-based connection pools, and `async` concurrent I/O.
3. **Continuity (Section 3)**: Add short-term checkpointing (`AgentCoreMemorySaver`) and user-isolated long-term memory (Mem0 / AgentCore Memory) while actively managing context rot.
4. **Scale of Reasoning (Section 4)**: Split overloaded agents into specialist teams using Supervisor–Worker, Agent-as-Tool, deterministic Graphs, or decentralized Swarms.
5. **Interoperability (Section 5)**: Decouple agents from tools via **MCP** ("inside") and connect independent agents across boundaries via **A2A** ("outside").
6. **Production Hosting (Section 6)**: Deploy onto **Lambda**, **ECS Fargate**, or **AgentCore Runtime**, fronting enterprise APIs with **AgentCore Gateway** (semantic search + OAuth/IAM + AgentCore Identity).
7. **Production Trust (Section 7)**: Wrap the deployed system in **OpenTelemetry** tracing, **AgentCore Evaluations** (built-in + custom judges), **Bedrock Guardrails** (speech), **AgentCore Policy / Cedar** (actions), and human governance (Agent Cards, WORM audits, incident response).

---

---

<a id="9-quick-self-check-questions"></a>

## 9. Quick Self-Check Questions

1. **What is the core difference between RAG and an AI Agent?**
   - RAG retrieves external facts and injects them into the prompt so the model *knows more* (passive knowledge retrieval). An agent pairs the model with tools and a reasoning loop so it can plan, call tools, observe results, and *take action* in external systems.
2. **Why should a database-backed tool be implemented as a class-based tool rather than a plain standalone `@tool` function?**
   - A plain function opens and tears down a new database connection on every tool invocation, which fails under concurrency. A class-based tool initializes a reusable connection pool once and shares it across calls.
3. **In a multi-user Mem0 setup, why should `user_id` be bound in Python code rather than passed as a tool parameter chosen by the LLM?**
   - Binding `user_id` in code enforces a hard tenant-isolation boundary that cannot be bypassed by prompt injection; letting the LLM choose `user_id` risks leaking another user's private memories.
4. **When should you choose a Graph pattern over a Swarm pattern in a multi-agent system?**
   - Choose a **Graph** when you need deterministic, auditable, compliance-critical routing (e.g., guaranteeing every high-value order goes through manual review). Choose a **Swarm** for open-ended, creative collaboration where specialists dynamically hand off work without a rigid workflow.
5. **How do MCP and A2A differ, and how do they work together?**
   - **MCP** connects an LLM/agent to tools, resources, and prompts (LLM is on the client side; structured tool calls). **A2A** connects autonomous agents to other autonomous agents via Agent Cards, messages, tasks, and artifacts (both sides have LLMs and private internals). In production, they compose as **A2A outside, MCP inside**.
6. **Why is Amazon Bedrock AgentCore Runtime often a better fit for interactive agents than AWS Lambda?**
   - Lambda is stateless, suffers from cold starts, and has a hard 15-minute execution ceiling. AgentCore Runtime provides isolated per-session microVMs that stay warm for up to 8 hours while charging only for active compute time.
7. **Why do you need AgentCore Policy (Cedar) if you already attached Bedrock Guardrails to your agent?**
   - Bedrock Guardrails filter what the model *says* (content safety, denied topics, PII), but cannot reliably enforce deterministic business rules on tool calls. AgentCore Policy evaluates Cedar rules *outside* the model at the Gateway (**default deny**, **forbid wins**), deterministically blocking unauthorized actions like refunds over \$1,000 even under prompt injection.
8. **What is the difference between a Session, a Trace, and a Span in agent observability and evaluation?**
   - A **Session** is the entire multi-turn conversation (evaluated for `GoalSuccessRate`), a **Trace** is one end-to-end request/run (evaluated for `Correctness` and `Helpfulness`), and a **Span** is one atomic operation inside a trace (a single model call or tool execution).
