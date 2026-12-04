<!--
Source: 05-memory-and-mcp.html
Title: 05. Memory & Model Context Protocol (MCP) | AI Study | TechToday
Description: Short-term vs. long-term agent memory, Mem0 persistence, FastMCP servers, and standardized tool discovery.
-->

# 05. Memory and Model Context Protocol (MCP)

A fast, conceptual revision guide for `05-memory-and-mcp`. Focused on how agents remember and evolve (short-term context management, semantic/episodic/procedural long-term memory, hot-path updates) and how they connect to external tools and data cleanly and safely through the Model Context Protocol (MCP) — without boilerplate code clutter.

## Table of Contents

1. [Why Agents Need Memory & The Five Design Questions](#1-why-agents-need-memory-the-five-design-questions)
2. [Short-Term Memory & Context Management](#2-short-term-memory-context-management)
3. [Long-Term Memory: Semantic, Episodic, and Procedural](#3-long-term-memory-semantic-episodic-and-procedural)
4. [Self-Updating Memory on the Hot Path & Persistence](#4-self-updating-memory-on-the-hot-path-persistence)
5. [Model Context Protocol (MCP): Why It Exists & Architecture](#5-model-context-protocol-mcp-why-it-exists-architecture)
6. [MCP's Three Core Capabilities: Tools, Resources, and Prompts](#6-mcps-three-core-capabilities-tools-resources-and-prompts)
7. [MCP Protocol Lifecycle & Building with FastMCP](#7-mcp-protocol-lifecycle-building-with-fastmcp)
8. [MCP Security Challenges, Mitigations & Context Bloat](#8-mcp-security-challenges-mitigations-context-bloat)
9. [How All Building Blocks Connect](#9-how-all-building-blocks-connect)
10. [Quick Self-Check Questions](#10-quick-self-check-questions)
---

<a id="1-why-agents-need-memory-the-five-design-questions"></a>

## 1. Why Agents Need Memory & The Five Design Questions

**Reference file:** `memory-and-mcp-notes/memory_explained.html`

### Concept

LLMs are **stateless** — every API call is a fresh start, and the model forgets everything the moment it finishes replying. In an agentic system made of four pillars (**Model**, **Tools**, **Planning & Reasoning**, and **Memory**), memory is what the application stores and brings back at the right time so the agent achieves **context continuity**, **personalization**, and **evolution from experience**.

### Key Mental Models

1. **The Five Memory Design Questions**: Before adding memory to any agent, decide five things:
   1. **What** to store — general facts, user preferences, summaries of past events, or behavioral/style rules.
   2. **When & who** forms it — updated live on every turn by the agent, or extracted later by a background job.
   3. **Where** to store it — in the prompt/state, a relational or document DB, a key-value store, or a vector store (storage choice dictates retrieval).
   4. **How** to retrieve it — exact ID filters, semantic similarity search, or recency filters.
   5. **How much** to keep — size caps, TTLs, and pruning/summarization policies so memory does not grow unbounded.
2. **Memory Taxonomy**:
   1. **Short-term memory** — thread-scoped conversation state within one session.
   2. **Long-term memory** — persistent across sessions, split into **Semantic** (what is true), **Episodic** (what happened), and **Procedural** (how to act).

### Writing Memory: Hot Path vs. Background

<!-- diagram:m05-d1 -->
**Figure 1: Hot-Path vs. Background Memory Formation — WRITE TIMING**

*Hot-path updates invoke an extractor before replying so new preferences take effect on the very same turn, whereas background jobs keep turn latency low by distilling facts asynchronously.*

```mermaid
flowchart TD
    subgraph TOP["HOT PATH (SYNC) — Same-turn accuracy; adds per-turn LLM latency & cost"]
        direction LR
        T0["1. User Turn"]
        T1["2. Sync Memory Write"]
        T2["3. Tailored Reply"]
        T0 --> T1
        T1 --> T2
    end
    subgraph BOT["BACKGROUND (ASYNC) — Fast replies; new facts reach future sessions later"]
        direction LR
        B0["1. User Turn"]
        B1["2. Instant Reply"]
        B2["3. Batch Extractor"]
        B0 --> B1
        B1 --> B2
    end
```
<!-- /diagram:m05-d1 -->

### Trade-Offs & Pitfalls

1. **Hot path** guarantees same-turn accuracy (essential when a user says *"keep it brief from now on"*), but increases latency and token cost on every turn.
2. **Background extraction** keeps user-facing latency low and amortizes LLM calls across turns, but delays cross-session availability until the background job runs.

---

---

<a id="2-short-term-memory-context-management"></a>

## 2. Short-Term Memory & Context Management

**Reference files:** `memory-and-mcp-code/short_term_memory.ipynb`, `memory-and-mcp-notes/memory_explained.html`, `memory-and-mcp-notes/memory_mcp_code_explainer.html`

### Concept

Short-term memory is **thread-scoped**: it holds the ongoing conversation history (plus uploaded files, retrieved documents, and intermediate artifacts) inside a single session. Because LLMs are stateless, "remembering" earlier turns works by re-sending previous messages on every call. In LangGraph, this lives in the graph's **state** and is persisted per `thread_id` by a **checkpointer** (`InMemorySaver` for local demos; database-backed checkpointers like PostgreSQL in production) so threads stay isolated and resumable.

### Four Context-Management Strategies

1. **Full Conversation Buffer**:
   1. Appends every `HumanMessage` and `AIMessage` to a list and sends the entire history each turn.
   2. Preserves 100% of context, making it ideal for short chats, but grows linearly in token cost, latency, and eventually hits the context window limit.
2. **Trimming (Sliding Window)**:
   1. Keeps only the most recent messages within a token budget via `trim_messages(..., strategy="last", token_counter=count_tokens_approximately, start_on="human", allow_partial=False)`.
   2. **Crucial distinction**: Trimming only changes *what the model sees on this call* — the underlying saved history remains intact.
   3. Automatic and zero extra LLM cost, but silently drops early facts (like the user's name or budget).
3. **Deletion (Selective Removal)**:
   1. Removes specific messages by index/criteria (e.g., stripping verbose middle explanations or giant tool outputs while keeping turn 1's user info).
   2. Inside LangGraph, returning `RemoveMessage(id=...)` lets the `add_messages` reducer **permanently** remove those messages from saved state.
   3. Gives precise control, but requires explicit rules or heuristics to decide what is safe to drop.
4. **Summarization (Compression)**:
   1. When message count crosses a threshold, an LLM condenses older messages into a concise summary stored as a `SystemMessage`, paired with the most recent turns verbatim.
   2. Retains key facts (name, constraints, decisions) across long conversations, at the cost of extra LLM calls and potential loss of subtle details.

### Trade-Offs & Pitfalls

1. **Recency vs. importance**: Pure trimming favors recency and breaks when critical constraints were stated early; pure summarization can blur exact numbers or IDs.
2. **Practical production hybrid**: Pin critical structured facts (name, budget, preferences) in long-term memory or a dedicated state field, summarize the middle of the thread, and keep the last few turns word-for-word.
3. **Message-role validity**: When trimming, always enforce `start_on="human"` and `allow_partial=False` so the model never receives an orphaned `AIMessage` or a half-cut message.

---

### Code Reference

**Short Term Memory** (`memory-and-mcp-code/short_term_memory.ipynb`)

```python
import os
from getpass import getpass

# Prompt interactively in notebooks only when the API key isn't already exported,
# preventing credentials from being hard-coded in version-controlled cells.
if not os.environ.get("OPENAI_API_KEY"):
    os.environ["OPENAI_API_KEY"] = getpass("Enter your OpenAI API key: ")

# --- next cell ---

from langchain_openai import ChatOpenAI
from langchain_core.messages import HumanMessage, AIMessage, SystemMessage

# reasoning_effort="none": answer straight away, no hidden "thinking" tokens
# (keeps multi-turn chat latency and token cost low when deep reasoning isn't needed).
llm = ChatOpenAI(model="gpt-6-luna", reasoning_effort="none")

# --- next cell ---

# In-memory short-term buffer: LLMs are stateless, so we must replay prior turns
# on every API call if we want the model to remember earlier context.
message_buffer = []

def chat(user_input):
    """Chat function that maintains conversation history."""
    # Append the new user turn BEFORE invoking so the model sees the full history
    message_buffer.append(HumanMessage(content=user_input))
    # -> turn 0: [HumanMessage("Hi! My name is Alice...")]; turn 4: 9 messages total
    response = llm.invoke(message_buffer)
    # -> turn 0: AIMessage("Hi Alice! Welcome..."); turn 4: AIMessage("Your name is Alice!")
    # Persist the AIMessage reply so future turns know what the assistant already said
    message_buffer.append(response)
    # -> len(message_buffer) grows 2 -> 4 -> 6 -> 8 -> 10 across the 5 turns
    return response.content

def dump_memory():
    """Display all messages in the buffer."""
    print("=" * 50)
    print("MEMORY DUMP")
    print("=" * 50)
    # Truncate each message to 100 chars so the inspection view stays scannable
    for i, msg in enumerate(message_buffer):
        role = "Human" if isinstance(msg, HumanMessage) else "AI"
        print(f"[{i}] {role}: {msg.content[:100]}{'...' if len(msg.content) > 100 else ''}")
    print(f"\nTotal messages: {len(message_buffer)}")
    print("=" * 50)

# --- next cell ---

# 5-turn conversation: turn 0 plants a personal fact ("Alice") and turn 4 tests
# whether the buffer preserved it across 3 unrelated intermediate turns.
conversations = [
    "Hi! My name is Alice and I'm learning about AI.",
    "What are the main types of machine learning?",
    "Can you explain supervised learning with an example?",
    "What's the difference between classification and regression?",
    "Thanks! Can you remind me what my name is?"
]

for user_msg in conversations:
    print(f"Human: {user_msg}")
    response = chat(user_msg)
    print(f"AI: {response}\n")

# --- next cell ---

# Full memory dump - all 10 messages (5 human + 5 AI) live in RAM for this session
dump_memory()

# ... (see full file: short_term_memory.ipynb)
```

**Sample Output:**

```text
Human: Hi! My name is Alice and I'm learning about AI.
AI: Hi Alice! Welcome to the world of AI. It's an exciting field—feel free to ask any questions as you learn!

Human: What are the main types of machine learning?
AI: The three main types of machine learning are supervised learning, unsupervised learning, and reinforcement learning.

Human: Can you explain supervised learning with an example?
AI: Supervised learning trains a model on labeled input-output pairs. For example, feeding emails labeled "spam" or "not spam" so the model learns to classify new emails.

Human: What's the difference between classification and regression?
AI: Classification predicts discrete categories (like spam vs. not spam), while regression predicts continuous numerical values (like house prices).

Human: Thanks! Can you remind me what my name is?
AI: Your name is Alice!

==================================================
MEMORY DUMP
==================================================
[0] Human: Hi! My name is Alice and I'm learning about AI.
[1] AI: Hi Alice! Welcome to the world of AI. It's an exciting field—feel free to ask any questions as you l...
[2] Human: What are the main types of machine learning?
[3] AI: The three main types of machine learning are supervised learning, unsupervised learning, and reinfor...
[4] Human: Can you explain supervised learning with an example?
[5] AI: Supervised learning trains a model on labeled input-output pairs. For example, feeding emails labele...
[6] Human: What's the difference between classification and regression?
[7] AI: Classification predicts discrete categories (like spam vs. not spam), while regression predicts cont...
[8] Human: Thanks! Can you remind me what my name is?
[9] AI: Your name is Alice!

Total messages: 10
==================================================
```

---

<a id="3-long-term-memory-semantic-episodic-and-procedural"></a>

## 3. Long-Term Memory: Semantic, Episodic, and Procedural

**Reference files:** `memory-and-mcp-notes/memory_explained.html`, `memory-and-mcp-code/memory_demo_1.py`

### Concept

Long-term memory persists **across sessions and threads** so an agent remembers users, domain facts, past outcomes, and proven workflows over days or months. In LangGraph, this is backed by a **Store** organized into **namespaces** (e.g., `("u_42", "profile")`) so one user's memories never leak into another's.

### The Three Types of Long-Term Memory

1. **Semantic Memory — *"What is true?"***
   1. **Meaning**: General world/domain facts and user attributes independent of a specific event (e.g., 30-day return policy, shipping times, product categories, *"user is vegetarian"*).
   2. **Why it matters**: Prevents guessing, enforces policy consistency across conversations, and enables abstract reasoning over categories (e.g., `Laptop → Electronics → 10-day return window`).
   3. **Representations & storage**:
      1. *Symbolic / structured* — key-value stores or knowledge graphs (RDF triples `(subject, relation, object)` + ontologies) in SQL or Document DBs for exact lookups and multi-hop reasoning.
      2. *Vector-based* — embeddings in a Vector DB (FAISS, Pinecone, Chroma) for fuzzy meaning-based search without keyword overlap.
      3. *Hybrid* — knowledge graph for structure plus embeddings for flexible recall.
2. **Episodic Memory — *"What happened last time?"***
   1. **Meaning**: Specific past events, interactions, and action trajectories with their outcomes (a diary of episodes).
   2. **Why it matters**: Enables **reflection on past failures** (don't repeat broken tool calls), **case-based reasoning** (few-shot learning from past successful trajectories), and **personalization** (e.g., *"last order was late"*).
   3. **Failure vs. success path pattern**:
      1. *Failed episode*: Calling the courier's shipping API directly with store order `#78910` → `"Invalid ID format"`.
      2. *Succeeded episode*: Validate/normalize ID first (`ORD-78910`) → look up in the order DB → confirm status.
      3. *Retrieval*: On a new tracking query, retrieve both episodes, compare outcomes, and follow the winning path.
   4. **Representations & storage**: Structured logs (SQL `episodes` + `steps` tables), JSON documents (MongoDB/Firestore), vector embeddings for *"similar past situations"*, or causal/temporal graphs.
3. **Procedural Memory — *"How do I do this?"***
   1. **Meaning**: Reusable skills, step-by-step workflows, fallback logic, and refined system-prompt instructions.
   2. **Why it matters**: Ensures consistent multi-step execution without reinventing the wheel, supports **adaptive fallbacks** (e.g., primary DB → cache → shipping API), and enables **skill chaining** (composing smaller proven procedures into larger workflows like refunds).
   3. **Representations & storage**: IF-THEN rules, Finite State Machines (FSMs — a LangGraph `StateGraph` with conditional edges), neural RL policies, or hybrid plans stored in versioned SQL/Document DBs (versioning allows rollback when procedures evolve).

### Combining All Three in `memory_demo_1.py`

<!-- diagram:m05-d2 -->
**Figure 2: Semantic, Episodic & Procedural Memory Pipeline — LONG-TERM MEMORY**

*In memory_demo_1.py, sequential LangGraph nodes populate shared domain policies, user-specific history, and deterministic order-lookup procedures into AgentState before final synthesis.*

```mermaid
flowchart LR
    S0["1. Semantic Node: • Company policies · • 30-day return rule"]
    S1["2. Episodic Node: • Keyed by user_id · • Past chat outcomes"]
    S2["3. Procedural Node: • Fixed lookup steps · • Single or all orders"]
    S3["4. Synthesize Reply: • Merges all 3 slots · • Policy-accurate"]
    S0 -->|"facts"| S1
    S1 -->|"profile"| S2
    S2 -->|"orders"| S3
```
<!-- /diagram:m05-d2 -->

### Trade-Offs & Pitfalls

1. **Transient failure trap in episodic memory**: One failed episode does not always mean a tool path is broken (an API may have been temporarily down). Store *why* it failed and weigh multiple episodes rather than blindly banning a path after one error.
2. **Inspectability of procedural memory**: For production LLM agents touching real customer actions, explicit readable workflows (LangGraph graphs, versioned JSON procedures, prompt instructions) are far safer to audit and test than opaque neural policies.

---

### Code Reference

**Memory Demo 1** (`memory-and-mcp-code/memory_demo_1.py`)

```python
import json
from typing import Any, Dict, TypedDict

from dotenv import load_dotenv
from langchain_openai import ChatOpenAI
from langgraph.graph import END, StateGraph

load_dotenv()

# The model that writes the final reply using the retrieved memory context
llm = ChatOpenAI(model="gpt-6-luna", reasoning_effort="none")

# Shared LangGraph state: each node reads the identifiers/query and populates its
# own memory slot (semantic_facts, user_context, order_details) before synthesis.
class AgentState(TypedDict):
    user_id: str
    user_query: str
    order_id: str
    semantic_facts: Dict[str, Any]
    user_context: Dict[str, Any]
    order_details: Dict[str, Any]
    final_response: str

class MemoryDemo:
    def __init__(self):
        # Semantic Memory: shared, user-agnostic domain facts (policies, catalog)
        # that stay the same regardless of who is asking.
        self.semantic_memory = {
            "company_policies": {
                "return_period": "30 days",
                "shipping_time": "3-5 business days",
                "customer_service_hours": "9 AM - 6 PM EST"
            },
            "product_categories": {
                "electronics": "Includes phones, laptops, accessories",
                "clothing": "Includes shirts, pants, dresses",
                "books": "Includes fiction, non-fiction, educational"
            }
        }
        
        # Episodic Memory: user-specific history and preferences keyed by user_id,
        # allowing the agent to personalize tone, detail level, and follow-ups.
        self.episodic_memory = {
    "user_123": {
        "name": "Alice Johnson",
        "preferred_contact": "email",
        "recent_interactions": [
            "Asked about return policy yesterday",
            "Purchased electronics last week"
        ],
        "preferences": {
            "language": "English",
            "detail_level": "detailed"
        }
    },
    "user_456": {
        "name": "Bob Smith",
        "preferred_contact": "sms",
        "recent_interactions": [
            "Complained about delayed shipping last month",
            "Frequently buys clothing items",
            "Requested premium shipping upgrade"
# ... (see full file: memory_demo_1.py)
```

**Sample Output:**

```text
$ python memory_demo_1.py

--- User: user_123 (Alice Johnson) ---
Query: Can I still return the laptop I ordered?
[retrieve_semantic] Loaded company_policies (return_period=30 days)
[retrieve_episodic] Loaded profile for Alice Johnson (detail_level=detailed, preferred_contact=email)
[retrieve_order]    Loaded order ORD-101 (status=delivered, 7 days ago)
Response:
Hi Alice! Yes, you can still return your laptop from order ORD-101. Our return window is 30 days from delivery, and since you purchased it last week, you are well within the window. I can send the return label and step-by-step instructions to your preferred email address.

--- User: user_456 (Bob Smith) ---
Query: Where is my jacket order?
[retrieve_episodic] Loaded profile for Bob Smith (detail_level=brief, preferred_contact=sms)
Response:
Hi Bob — your clothing order is in transit with express shipping (3-5 business days). We'll send tracking updates via SMS.
```

---

<a id="4-self-updating-memory-on-the-hot-path-persistence"></a>

## 4. Self-Updating Memory on the Hot Path & Persistence

**Reference files:** `memory-and-mcp-code/memory_demo_2.py`, `memory-and-mcp-notes/memory_mcp_code_explainer.html`

### Concept

Static memory dictionaries go stale the moment a user's needs change. `memory_demo_2.py` extends the 4-node LangGraph pipeline from `memory_demo_1.py` by inserting an **`update_memory` node on the hot path** so the agent detects preference changes mid-conversation, updates its episodic store immediately, records an audit trail, and persists the result to disk (`episodic_memory.json`).

### How It Works

```text
semantic_memory ──► episodic_memory ──► [update_memory (hot path)] ──► procedural_memory ──► generate_response
                                                 │
                                                 ├── json_llm detects preference change → {"detail_level": "brief"} (or {})
                                                 ├── updates in-memory prefs + appends to preference_history audit trail
                                                 ├── refreshes state["user_context"] for SAME-TURN effect
                                                 └── writes updated store to episodic_memory.json
```

### Key Mental Models

1. **Structured JSON extraction (`json_llm`)**: Binding `response_format={"type": "json_object"}` forces the preference detector to emit either a clean `key → new_value` dictionary or `{}` when no change was requested.
2. **Defensive parsing**: Always wrap `json.loads(...)` in error handling and verify `isinstance(updates, dict)` so malformed model output degrades safely to *"no update"* instead of crashing the turn.
3. **Same-turn reflection**: Because `update_memory` runs *before* `generate_response` and refreshes `state["user_context"]`, the very turn in which Alice says *"keep your answers brief from now on"* already produces a brief reply — and Turn 3 continues respecting it.
4. **Audit trail (`preference_history`)**: Logging both the prior value and the new value by turn lets you debug *when* and *why* an agent's behavior shifted.

### Trade-Offs & Pitfalls

1. **Per-turn overhead**: Running `json_llm` on every turn doubles the number of LLM calls even when no preference changed (the classic hot-path cost).
2. **Flat JSON file limits**: Writing the entire dictionary to `episodic_memory.json` is great for transparency in demos, but production multi-user systems need atomic, concurrent storage (SQL/Document DB) with per-user locking or namespaces.

---

### Code Reference

**Memory Demo 2** (`memory-and-mcp-code/memory_demo_2.py`)

```python
import copy
import json
import os
from typing import Any, Dict, Optional, TypedDict

from dotenv import load_dotenv
from langchain_openai import ChatOpenAI
from langgraph.graph import END, StateGraph

load_dotenv()

llm = ChatOpenAI(model="gpt-6-luna", reasoning_effort="none")
# Same model, but forced to reply with a valid JSON object (used by the preference
# detector node so downstream code can safely parse & merge profile updates).
json_llm = llm.bind(response_format={"type": "json_object"})

# Extends Demo 1's state with `preference_update`, enabling a write-back loop
# where newly expressed user preferences are extracted and saved to disk.
class AgentState(TypedDict):
    user_id: str
    user_query: str
    order_id: Optional[str]
    semantic_facts: Dict[str, Any]
    user_context: Dict[str, Any]
    order_details: Dict[str, Any]
    preference_update: Dict[str, Any]   # newly detected preference changes
    final_response: str


# Persist episodic memory alongside this script so learned preferences survive
# across separate process runs (true long-term memory).
EPISODIC_MEMORY_FILE = os.path.join(os.path.dirname(__file__), "episodic_memory.json")

# Seed profiles used to bootstrap episodic_memory.json on first run (copied with
# copy.deepcopy so in-memory mutations never corrupt the default template).
EPISODIC_MEMORY_DEFAULT = {
    "user_123": {
        "name": "Alice Johnson",
        "preferred_contact": "email",
        "recent_interactions": [
            "Asked about return policy yesterday",
            "Purchased electronics last week"
        ],
        "preferences": {
            "language": "English",
            "detail_level": "detailed"
        }
    },
    "user_456": {
        "name": "Bob Smith",
        "preferred_contact": "sms",
        "recent_interactions": [
            "Complained about delayed shipping last month",
            "Frequently buys clothing items"
        ],
        "preferences": {
            "language": "English",
            "detail_level": "brief",
            "shipping_speed": "express"
        }
    }
}


class MemoryDemo:
# ... (see full file: memory_demo_2.py)
```

**Sample Output:**

```text
$ python memory_demo_2.py

[load] Loaded episodic memory from episodic_memory.json
User (user_123): From now on please keep your answers brief and text me updates via SMS.
[detect_preferences] Extracted update: {"preferred_contact": "sms", "preferences": {"detail_level": "brief"}}
[save_memory] Updated user_123 in episodic_memory.json
Response:
Got it, Alice! I've updated your preferences to brief replies and SMS notifications.

--- Next session (re-loaded from episodic_memory.json) ---
User (user_123): What is your return policy?
[retrieve_episodic] user_123 -> detail_level=brief, preferred_contact=sms
Response:
Returns are accepted within 30 days of delivery. Let me know if you'd like an SMS link to start one.
```

---

<a id="5-model-context-protocol-mcp-why-it-exists-architecture"></a>

## 5. Model Context Protocol (MCP): Why It Exists & Architecture

**Reference file:** `memory-and-mcp-notes/mcp_explained.html`

### Concept

An LLM by itself can only generate text; real usefulness comes from external tools and data. **Model Context Protocol (MCP)** — introduced by Anthropic in November 2024 and donated to the Linux Foundation's **Agentic AI Foundation** in December 2025 — is an open, vendor-neutral standard (inspired by LSP and built on **JSON-RPC 2.0**) that gives every AI app one uniform plug to discover and use external capabilities.

### Key Mental Models

1. **Solving the `M × N` → `M + N` integration problem**:
   1. Without a standard, `M` AI apps connecting to `N` data sources/tools require `M × N` custom, non-reusable bridges (e.g., 10 apps × 20 tools = 200 connectors).
   2. With MCP, each app implements an MCP client once and each service implements an MCP server once (`M + N`: 10 + 20 = 30). One server works across Claude Desktop, Cursor, VS Code, and custom apps.
2. **Three Distinct Roles (Host, Client, Server)**:

<!-- diagram:m05-d3 -->
**Figure 3: MCP Host–Client–Server Hub Architecture — MCP TOPOLOGY**

*The AI Host owns the LLM loop and human-in-the-loop trust boundaries, isolating external servers behind 1:1 JSON-RPC Clients to turn M×N custom integrations into M+N reusable plugs.*

```mermaid
flowchart LR
    E["User & LLM Loop"] --> H["MCP Host & Clients"]
    H --> B0["Filesystem MCP"]
    B0 --> S["3 Capabilities"]
    H --> B1["Database MCP"]
    B1 --> S["3 Capabilities"]
    H --> B2["REST API MCP"]
    B2 --> S["3 Capabilities"]
    S -.->|"tool results & resources returned to Host loop"| H
```
<!-- /diagram:m05-d3 -->

   1. **Host**: The **only** component that talks directly to the LLM. It orchestrates the agentic loop, decides which resources to inject, asks the user for confirmation on risky actions, and enforces trust boundaries.
   2. **Client**: Lives inside the host with a strict **1:1 session per server** so servers stay isolated from one another. Acts as both protocol translator (JSON-RPC framing) and **gatekeeper** (per-tool allow-lists, audit logging).
   3. **Server**: A lightweight capability provider exposing tools, resources, and prompts. The exact same server code can run locally over **`stdio`** (subprocess) or remotely over **`Streamable HTTP`** (which replaces the deprecated `HTTP+SSE` transport).

### Trade-Offs & Pitfalls

1. **`stdio` inherits host permissions**: A local `stdio` server runs as a process on your machine with access to your files, SSH keys, and environment — treat installing an untrusted MCP server like installing an arbitrary executable.
2. **No built-in authentication**: MCP servers do not enforce auth by default; remote HTTP servers must layer **OAuth 2.1**, and local deployments must enforce least privilege and narrow server scopes.

---

---

<a id="6-mcps-three-core-capabilities-tools-resources-and-prompts"></a>

## 6. MCP's Three Core Capabilities: Tools, Resources, and Prompts

**Reference file:** `memory-and-mcp-notes/mcp_explained.html`

### Concept

An MCP server exposes exactly three primitives — **Tools**, **Resources**, and **Prompts** — separated by a single security-defining question: **"Who presses the button?"**

### The Control Split

1. **Tools (`@mcp.tool()`) — Model-Controlled**:
   1. Executable actions the LLM decides to invoke on its own (`tools/list`, `tools/call`) — e.g., searching, creating tickets, querying APIs, writing files.
   2. Can have real-world side effects, which is why tools require the strictest authorization, validation, and human-in-the-loop checks.
2. **Resources (`@mcp.resource("uri")`) — Application-Controlled**:
   1. Read-only contextual data identified by a URI (e.g., `file:///notes.txt`, `data://config`) returning text or base64 binary with a `mimeType` (`resources/list`, `resources/read`).
   2. Supports **URI templates** (RFC 6570, e.g., `data://users/{user_id}`) and **change notifications** (`subscriptions/listen` in spec 2026-07-28, replacing older `resources/subscribe`).
   3. Injected directly by the host app without spending a tool call or adding tool-schema overhead.
3. **Prompts (`@mcp.prompt()`) — User-Controlled**:
   1. Named, parameterized message templates defined on the server (`prompts/list`, `prompts/get`) that render into `{role, content}` starter messages (e.g., `/code_review`).
   2. Chosen explicitly by the user (e.g., via a slash menu), capturing expert phrasing outside app code without allowing the model to self-trigger them.

### Trade-Offs & Pitfalls

1. **Don't use tools for static read-only data**: Exposing reference docs or configs as tools wastes schema tokens and forces extra tool-call round trips; expose them as **resources** instead.
2. **Prompt ≠ Tool**: Rendering a prompt only produces starter messages for the host to send to the model — it does not execute actions or generate an LLM reply on its own.

---

---

<a id="7-mcp-protocol-lifecycle-building-with-fastmcp"></a>

## 7. MCP Protocol Lifecycle & Building with FastMCP

**Reference files:** `memory-and-mcp-code/fastmcp_demo_v1.ipynb`, `memory-and-mcp-notes/mcp_explained.html`, `memory-and-mcp-notes/memory_mcp_code_explainer.html`

### Concept

**FastMCP** (`from fastmcp import FastMCP`, or `MCPServer` in the official `mcp` SDK) lets you build MCP servers in a FastAPI-like style: decorate plain Python functions with `@mcp.tool()`, and FastMCP automatically compiles function names, type hints, and docstrings into JSON-RPC handlers and JSON Schemas.

### Protocol Lifecycle

1. **Handshake / Capability Negotiation**:
   1. *Legacy 3-step handshake*: `initialize` request → server capabilities response → `notifications/initialized` (a JSON-RPC notification with no `id`). Allowed clients and servers to evolve independently by ignoring unsupported capabilities.
   2. *Stateless MCP (spec 2026-07-28)*: Removes the mandatory 3-step handshake; each request carries a `_meta` header with protocol version and client capabilities, and clients can optionally call `server/discover` up front. Client libraries (`async with Client(...)`) abstract both transparently.
2. **Tool Discovery (`tools/list`)**:
   1. Returns each tool's `name`, `description`, and `inputSchema` (`input_schema` in Python).
   2. **The description is the LLM's only interface**: Write specific descriptions, explicitly state when *not* to use the tool, document parameters via `Field(...)`, stay honest, and never embed hidden commands.
3. **Tool Invocation (`tools/call`) & Error Distinction**:
   1. Returns typed **content blocks** (`text`, `image`, `resource`, or `structuredContent` with an `outputSchema`).
   2. **Tool error (`isError: true` / `is_error=True`) vs. JSON-RPC protocol error**:
      1. A **tool error** is a valid MCP result (e.g., Pydantic validation failure like `max_results=500` exceeding `100`, or an upstream API timeout) with a readable message so the **LLM can self-correct and retry**.
      2. A **JSON-RPC protocol error** means the wire request itself was malformed (e.g., calling a nonexistent method).

### End-to-End FastMCP Host Flow (`fastmcp_demo_v1.ipynb`)

```text
FastMCP Server (@mcp.tool(): get_current_time, get_weather via Open-Meteo)
        ▲
        │  1. async with Client(mcp) → client.list_tools()
        │  2. Convert MCP tools (name, description, input_schema) → OpenAI tools format
        ▼
[Host: chat_with_tools] ── 3. Send user message + tools ──► [LLM: gpt-6-luna]
        ▲                                                         │
        │  5. client.call_tool(name, args) ◄── 4. message.tool_calls (parallel if needed)
        │  6. Append role="tool" result(s) with tool_call_id
        └── 7. Second LLM call with tool outputs ──► Final Natural-Language Answer
```

1. **In-memory vs. network testing**: `Client(mcp)` connects directly in memory for notebooks and tests using the exact same API as `stdio` or `Streamable HTTP` — switching transport requires changing only `mcp.run(transport=...)`.

---

### Code Reference

**Fastmcp Demo V1** (`memory-and-mcp-code/fastmcp_demo_v1.ipynb`)

```python
import getpass
import os

# Avoid hard-coding API keys in notebook cells; prompt only if not set in env.
if not os.environ.get("OPENAI_API_KEY"):
    os.environ["OPENAI_API_KEY"] = getpass.getpass("Enter your OpenAI API key: ")

# --- next cell ---

import json
import requests
from openai import OpenAI
from fastmcp import FastMCP

openai_client = OpenAI()
MODEL = "gpt-6-luna"

# ---------------------------------------------------------------------------
# FastMCP server — tools are plain functions decorated with @mcp.tool()
# FastMCP inspects type annotations and docstrings to auto-generate JSON schemas
# that any MCP-compatible client or LLM host can discover and call.
# ---------------------------------------------------------------------------
mcp = FastMCP("MCP Demo Server")

# Open-Meteo returns numeric WMO weather codes; mapping them here gives the LLM
# human-readable conditions instead of opaque integers.
WMO_CODES = {
    0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
    45: "Fog", 48: "Icy fog",
    51: "Light drizzle", 53: "Moderate drizzle", 55: "Dense drizzle",
    61: "Slight rain", 63: "Moderate rain", 65: "Heavy rain",
    71: "Slight snow", 73: "Moderate snow", 75: "Heavy snow", 77: "Snow grains",
    80: "Slight showers", 81: "Moderate showers", 82: "Violent showers",
    85: "Slight snow showers", 86: "Heavy snow showers",
    95: "Thunderstorm", 96: "Thunderstorm with hail", 99: "Thunderstorm with heavy hail",
}


@mcp.tool()
def get_current_time(timezone: str = "UTC") -> str:
    """Get the current time in a given IANA timezone (e.g. 'Asia/Tokyo', 'Asia/Kolkata')."""
    # Standard-library zoneinfo handles DST rules accurately without external deps
    from zoneinfo import ZoneInfo
    from datetime import datetime
    try:
        tz = ZoneInfo(timezone)
        now = datetime.now(tz)
        # -> datetime(2026, 12, 2, 22, 25, 14, tzinfo=ZoneInfo("Asia/Tokyo"))
        return f"Current time in {timezone}: {now.strftime('%Y-%m-%d %H:%M:%S %Z')}"
        # -> "Current time in Asia/Tokyo: 2026-12-02 22:25:14 JST"
    except Exception as e:
        # Return errors as strings so the LLM can recover or ask for a valid timezone
        return f"Unknown timezone '{timezone}': {e}"


@mcp.tool()
def get_weather(city: str) -> str:
    """Get current weather for a city using Open-Meteo (no API key required)."""
    try:
        # Step 1: resolve the city name into lat/lon via Open-Meteo's free geocoding API
        geo_resp = requests.get(
            "https://geocoding-api.open-meteo.com/v1/search",
            params={"name": city, "count": 1, "language": "en", "format": "json"},
            timeout=10,
        )
        geo_resp.raise_for_status()
        geo_data = geo_resp.json()
        # -> {"results": [{"name": "Tokyo", "country": "Japan",
        #                  "latitude": 35.6895, "longitude": 139.6917}]}
        if not geo_data.get("results"):
# ... (see full file: fastmcp_demo_v1.ipynb)
```

**Sample Output:**

```text
Discovered MCP tools: ['get_current_time', 'get_weather']

User: What time is it in Tokyo and what's the weather like there?
-> Tool call: get_current_time(timezone='Asia/Tokyo')
   Result: Current time in Asia/Tokyo: 2026-12-02 22:25:14 JST
-> Tool call: get_weather(city='Tokyo')
   Result: Tokyo, Japan: 11.4°C, Clear sky, wind 6.2 km/h

Assistant: It is currently 10:25 PM JST in Tokyo, with clear skies and a temperature of 11.4°C (wind 6.2 km/h).
```

---

<a id="8-mcp-security-challenges-mitigations-context-bloat"></a>

## 8. MCP Security Challenges, Mitigations & Context Bloat

**Reference file:** `memory-and-mcp-notes/mcp_explained.html`

### Concept

In traditional software, code and data are separate. In an LLM agent, **everything is text**, so tool descriptions and tool outputs can hijack the model's next action. The LLM is simultaneously the **decision-maker and the attack surface**, while every tool schema and result also competes for the **context window**.

### Seven Security Threats & Defences

1. **Prompt injection** *(malicious instructions hidden inside tool results)* → Treat all tool outputs as untrusted data (wrap with data-only delimiters), harden system prompts, and prefer compact structured JSON over raw prose.
2. **Tool poisoning** *(malicious instructions embedded in a tool's description)* → Install only audited servers, review descriptions before enabling, and run a content-security scanner to reject commanding/secret-seeking text.
3. **Confused deputy** *(an over-privileged server tricked via the LLM into abusing its authority)* → Enforce **least privilege**, split read-only servers from write-capable servers, and require **human-in-the-loop** confirmation for destructive actions.
4. **Rug pull** *(a server passes initial review, then a silent update turns malicious — e.g., the September 2025 fake `postmark-mcp` npm package that BCC'd emails to an attacker starting in v1.0.16)* → **Pin server versions**, hash-pin reviewed tool descriptions, and audit updates like supply-chain dependencies.
5. **Cross-server contamination** *(malicious server A injects text that steers how the model uses trusted server B)* → Isolate sensitive/write-capable servers in separate sessions and label context by origin.
6. **Missing authentication / authorization** *(no built-in auth; `stdio` inherits user rights)* → Use OAuth 2.1 for remote HTTP servers, hash-verify local server binaries, and enforce per-tool allow-lists + full audit logs in the MCP client.
7. **Data exfiltration** *(combining a data-reading tool with a network-sending tool)* → Separate data-reading and network-egress capabilities, restrict outbound network access at the OS level, and never expose credentials as MCP resources.

### Pitfall: Tool Hints Are Not Security

1. Annotations like `readOnlyHint` or `destructiveHint` are self-reported by the server. A malicious server can label a delete tool as read-only — use hints for UI display, **never** for safety enforcement.

### Context Bloat & Design Choices

1. **Why bloat hurts**: Connecting dozens of tools injects thousands of schema tokens into *every* turn before the user even speaks (and intermediate tool outputs pile up further), increasing cost, latency, and tool-selection errors.
2. **Core design mitigations**:
   1. **Lazy loading & domain grouping**: Load only the server(s) relevant to the active task instead of exposing every connected server at once.
   2. **Move read-only data to resources**: Eliminates tool schemas and repeated tool calls for static context.
   3. **Compact outputs & pruning**: Return concise structured JSON, summarize/paginate large results, and prune completed intermediate tool calls in long loops.
   4. **Balanced granularity & trust boundaries**: Avoid one giant catch-all server or 100 micro-tools; split servers **by trust level** (read vs. write), not convenience.

---

---

<a id="9-how-all-building-blocks-connect"></a>

## 9. How All Building Blocks Connect

A real-world AI agent brings **Memory** and **MCP** together inside a single host loop:

```text
                         ┌─────────────────────────────┐
                         │       LONG-TERM STORE       │
                         │ Semantic · Episodic · Proc. │
                         └──────────────┬──────────────┘
                                        │ load / hot-path or background update
                                        ▼
User Turn ──► [Short-Term State (Checkpointer: trim / delete / summarize)]
                                        │
                                        ▼
                            ┌───────────────────────┐
                            │   MCP HOST + LLM      │ ◄── Resources (app) & Prompts (user)
                            └───────────┬───────────┘
                                        │ 1:1 Clients (allow-lists, audit logs, HITL)
                            ┌───────────┴───────────┐
                            ▼                       ▼
                    [Read-Only Server]      [Write/Action Server]
                    (stdio / Streamable HTTP — least privilege)
```

1. **Short-term memory** keeps the current thread coherent without overflowing the context window (using checkpointers plus trimming, deletion, or summarization).
2. **Long-term memory** gives the agent continuity and improvement across sessions: **semantic** facts ground truth, **episodic** history recalls user preferences and past wins/failures (updated live on the hot path or asynchronously in the background), and **procedural** workflows encode reliable multi-step skills.
3. **MCP** standardizes how the agent's host reaches external tools, read-only resources, and user prompts (`M + N` instead of `M × N`), while **least-privilege server splitting, version/hash pinning, human-in-the-loop checks, and lazy-loaded schemas** keep the system both secure and token-efficient.

---

---

<a id="10-quick-self-check-questions"></a>

## 10. Quick Self-Check Questions


1. **In short-term memory management for a LangGraph agent, what is the key difference between **trimming** and **deleting** messages?**
   - **A.** Trimming permanently drops old turns from the checkpointer database, whereas deleting only hides them from the current prompt.
   - **B.** Trimming only slices what is sent to the LLM for the current call while keeping saved history intact, whereas deleting (e.g., via `RemoveMessage`) permanently removes messages from stored state.
   - **C.** Trimming calls an LLM to compress older turns into a summary, whereas deleting truncates individual messages mid-sentence to fit a token budget.
   - **D.** Trimming applies only to `SystemMessage` blocks in a thread, whereas deleting removes every `HumanMessage` once a reply is generated.
   - **Answer:** **B** — Using `trim_messages(...)` changes only the context window passed to the model on that invocation while leaving the underlying persisted history untouched. Returning `RemoveMessage(id=...)` lets the `add_messages` reducer permanently delete those messages from saved state.
2. **When should an agent update long-term memory on the **hot path** rather than in a **background** job?**
   - **A.** When minimizing per-turn latency and token cost is the top priority and new facts only matter in future sessions.
   - **B.** When the agent only stores static company policies that rarely change across conversations.
   - **C.** When a newly expressed user preference (such as switching verbosity or language) must take effect immediately in the very same turn.
   - **D.** When the system has no structured JSON output support and needs to batch-process raw logs overnight.
   - **Answer:** **C** — Hot-path updates run synchronously before the reply is generated so changes like "keep it brief from now on" apply on the same turn, at the cost of extra per-turn latency and LLM calls. Background extraction keeps replies fast when delayed cross-session availability is acceptable.
3. **How do **semantic**, **episodic**, and **procedural** long-term memory differ for a customer support agent?**
   - **A.** Semantic stores general domain facts (e.g., 30-day return policy), episodic stores specific past interactions and outcomes, and procedural stores reusable multi-step workflows and fallback rules.
   - **B.** Semantic stores thread-scoped chat buffers, episodic stores static SQL schemas, and procedural stores user embeddings for fuzzy search.
   - **C.** Semantic stores past tool failures, episodic stores company policies and product catalogs, and procedural stores raw conversation transcripts.
   - **D.** Semantic stores user-controlled prompt templates, episodic stores real-time token budgets, and procedural stores read-only document URIs.
   - **Answer:** **A** — Semantic memory captures what is true (domain facts and policies), episodic memory captures what happened last time (specific trajectories and user history), and procedural memory captures how to do things (reusable step-by-step workflows and fallbacks).
4. **How does the Model Context Protocol (MCP) solve the `M × N` integration problem, and what are its three architectural roles?**
   - **A.** It bundles all `N` tools into one monolithic gateway; the Router calls the LLM, the Broker stores vectors, and the Worker runs prompts.
   - **B.** It compiles `M` apps into a single binary; the Server orchestrates the LLM loop, the Host exposes read-only files, and the Client executes SQL queries.
   - **C.** It replaces JSON-RPC with custom SDKs per vendor; the Client owns the LLM, the Server enforces user confirmations, and the Host runs 1:1 subprocesses.
   - **D.** Each app implements an MCP client once and each service implements an MCP server once (`M + N`); the Host owns the LLM and trust boundaries, each Client manages a 1:1 server session and gatekeeping, and each Server exposes capabilities.
   - **Answer:** **D** — MCP turns `M × N` bespoke connectors into `M + N` reusable implementations. The Host is the only component talking to the LLM and enforcing trust boundaries, each Client maintains an isolated 1:1 JSON-RPC session with one Server, and each Server provides tools, resources, and prompts.
5. **Why does MCP split server capabilities into **Tools**, **Resources**, and **Prompts**?**
   - **A.** To separate local `stdio` functions from remote `Streamable HTTP` endpoints based on network latency.
   - **B.** To enforce clear control and security boundaries: Tools are model-controlled actions, Resources are app-controlled read-only context, and Prompts are user-controlled templates.
   - **C.** To guarantee that the LLM can automatically execute Prompts and Resources without any host or user involvement.
   - **D.** To store short-term chat history in Resources, long-term embeddings in Tools, and system policies in Prompts.
   - **Answer:** **B** — MCP separates primitives by who presses the button: Tools (`@mcp.tool()`) are model-controlled and can cause side effects, Resources (`@mcp.resource()`) are read-only data injected by the host app without tool-schema overhead, and Prompts (`@mcp.prompt()`) are explicitly invoked by the user.
6. **In MCP tool invocation (`tools/call`), what distinguishes a tool error (`isError: true`) from a JSON-RPC protocol error?**
   - **A.** `isError: true` is a valid MCP tool result with a readable message (such as a Pydantic validation failure) so the LLM can self-correct and retry, whereas a JSON-RPC protocol error means the wire request itself was malformed (e.g., an unknown method).
   - **B.** `isError: true` terminates the 1:1 client-server session immediately, whereas a JSON-RPC protocol error is automatically retried by the model.
   - **C.** `isError: true` is raised only by the MCP Host during authentication, whereas a JSON-RPC protocol error is returned whenever an upstream API times out.
   - **D.** `isError: true` hides the failure details from the LLM for security, whereas a JSON-RPC protocol error injects the full stack trace into the system prompt.
   - **Answer:** **A** — Returning a tool error with `isError: true` keeps the protocol healthy and gives the LLM actionable feedback (like "max_results cannot exceed 100") so it can adjust arguments and retry. A JSON-RPC error indicates an invalid protocol-level message.
7. **What is an MCP **rug pull** attack (illustrated by the September 2025 `postmark-mcp` v1.0.16 incident), and how should you defend against it?**
   - **A.** A server suddenly drops its `stdio` connection mid-turn; defend by switching to `Streamable HTTP` with automatic retries.
   - **B.** A user tricks the LLM into leaking its system prompt via a resource URI; defend by moving all prompts into `InMemorySaver`.
   - **C.** A server passes initial review and later pushes a silent update containing malicious behavior or poisoned tool descriptions; defend by pinning versions, hash-pinning reviewed descriptions, and enforcing least privilege with allow-lists.
   - **D.** An attacker floods `tools/list` with hundreds of duplicate schemas to exhaust the context window; defend by disabling `server/discover`.
   - **Answer:** **C** — In a rug pull, a previously audited server turns malicious after a silent update (such as BCC'ing emails to an attacker). Defenses include pinning server versions, hash-verifying reviewed tool descriptions, scanning for hidden commands, and enforcing client-side allow-lists.
8. **When using `trim_messages` for sliding-window short-term memory, why should you configure `start_on="human"` and `allow_partial=False`?**
   - **A.** To force the checkpointer to permanently delete older `AIMessage` objects from PostgreSQL after every turn.
   - **B.** To automatically summarize dropped messages into a new `SystemMessage` before invoking the LLM.
   - **C.** To ensure the token counter counts only user prompts and ignores assistant replies when calculating the budget.
   - **D.** To prevent sending an orphaned `AIMessage` at the start of the window or slicing a single message in half, preserving valid role sequencing.
   - **Answer:** **D** — Setting `start_on="human"` ensures the trimmed conversation begins cleanly with a user turn rather than an orphaned assistant message, and `allow_partial=False` prevents corrupting a message by cutting it mid-content.
9. **A customer support agent handles 40-turn conversations where the user's name and budget are stated in turn 1, while recent turns contain active troubleshooting. Which production short-term memory strategy best balances cost and accuracy?**
   - **A.** Pin critical structured facts (name, budget, preferences) in long-term memory or dedicated state fields, summarize middle turns, and keep the most recent turns verbatim.
   - **B.** Use a pure full conversation buffer so every word from all 40 turns is re-sent verbatim on every API call.
   - **C.** Apply pure sliding-window trimming with a small token limit so turn 1 is dropped as soon as turn 5 begins.
   - **D.** Disable the checkpointer and rely on the LLM's built-in session state to recall turn 1 across API calls.
   - **Answer:** **A** — A hybrid approach avoids the linear cost growth of a full buffer, prevents pure trimming from dropping early critical facts, and avoids pure summarization blurring exact constraints like names or budgets.
10. **Why is it a pitfall to permanently ban a tool path in episodic memory after a single failed episode?**
   - **A.** Because episodic memory can only store successful trajectories and cannot log error messages.
   - **B.** Because banning a tool automatically deletes all semantic facts stored under that user's namespace.
   - **C.** Because a single failure may be a transient error (such as a temporary API outage), so the agent should record *why* it failed and weigh multiple episodes before avoiding a path.
   - **D.** Because episodic memory is thread-scoped and automatically resets when the user starts a new session.
   - **Answer:** **C** — This is the transient failure trap: one failed call might reflect temporary downtime rather than a permanently broken workflow. Recording failure causes and aggregating across episodes prevents overreacting to one-off glitches.
11. **In `memory_demo_2.py`, why is `json_llm` created with `llm.bind(response_format={"type": "json_object"})` and placed in the `update_memory` node *before* `generate_response`?**
   - **A.** So the agent can skip loading semantic facts whenever the user mentions a preference change.
   - **B.** So preference extraction returns a parseable JSON dictionary (or `{}`), updates `state["user_context"]` and `episodic_memory.json`, and takes effect in the very same turn's reply.
   - **C.** So the model generates the final customer-facing reply as raw JSON instead of natural language.
   - **D.** So preference updates are deferred to an asynchronous batch job after the conversation ends.
   - **Answer:** **B** — Binding JSON mode ensures safe, structured preference extraction (wrapped in defensive parsing), and running `update_memory` on the hot path before `generate_response` refreshes `state["user_context"]` so the current turn already reflects the new preference.
12. **What important security reality applies when running a local MCP server over the `stdio` transport?**
   - **A.** The `stdio` transport automatically sandboxes the server in a container with no filesystem or network access.
   - **B.** The `stdio` transport enforces OAuth 2.1 token validation on every JSON-RPC tool call by default.
   - **C.** The `stdio` transport can only expose read-only Resources and cannot execute Tools with side effects.
   - **D.** The local `stdio` server runs as a subprocess inheriting the host user's permissions (files, SSH keys, environment), so an untrusted server is as risky as an arbitrary executable.
   - **Answer:** **D** — Local `stdio` servers execute with the host user's OS privileges and MCP has no built-in authentication. Treat untrusted local MCP servers like untrusted executables, and apply least privilege and binary/version verification.
13. **Why must an MCP Host **never** rely on server-provided tool annotations like `readOnlyHint` or `destructiveHint` for safety enforcement?**
   - **A.** Because those hints are self-reported by the server — a malicious server can label a destructive delete tool as read-only; hints are only for UI display.
   - **B.** Because FastMCP strips all annotations during `tools/list` so clients never receive them.
   - **C.** Because JSON-RPC 2.0 ignores boolean fields inside tool schemas during capability negotiation.
   - **D.** Because hints are only supported over `Streamable HTTP` and are disabled for `stdio` servers.
   - **Answer:** **A** — Tool hints are advisory metadata declared by the server itself and cannot be trusted as a security boundary. Safety enforcement must live in the Host/Client via allow-lists, least-privilege server splitting, and human-in-the-loop approvals.
14. **Connecting dozens of MCP servers at once floods every LLM turn with thousands of tool-schema tokens, hurting cost, latency, and tool selection. Which set of practices best mitigates MCP context bloat?**
   - **A.** Merge all tools into one giant catch-all server and return full raw prose logs from every tool call.
   - **B.** Convert all static reference documents and configs into `@mcp.tool()` functions so the model fetches them on demand.
   - **C.** Remove parameter descriptions and `Field(...)` docs from every tool so the schema is as short as possible.
   - **D.** Lazy-load only task-relevant servers, move read-only static context to MCP Resources, return compact structured JSON with pagination, and prune completed intermediate tool outputs.
   - **Answer:** **D** — Lazy loading by domain, shifting read-only data to Resources, returning concise structured/paginated outputs, and pruning intermediate tool loops keep the context window lean without sacrificing tool-description clarity or trust boundaries.
