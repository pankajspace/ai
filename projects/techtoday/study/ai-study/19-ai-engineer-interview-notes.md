<!--
Source: 19-ai-engineer-interview-notes.html
Title: 19. AI Engineering Interview Workshop | AI Study | TechToday
Description: System design cases, RAG and agent failure modes, evals, security, latency/cost trade-offs, and 50 practice drills.
-->

# 19. AI Engineering — Interview Workshop

A fast, conceptual revision guide for `03-ai-engineer-interview-notes`. Synthesizes all four end-to-end interview project walkthroughs (24 follow-ups) and 50 practice Q&As — covering foundations, RAG, memory and checkpoints, multi-agent coordination, MCP/A2A protocols, AWS deployment trade-offs, and governance/observability — without code bloat.

## Table of Contents

1. [Foundations: Models, Agents, Frameworks & Workflows](#1-foundations-models-agents-frameworks-workflows)
2. [Project 1 — Company Policy Assistant (RAG & Document Pipelines)](#2-project-1-company-policy-assistant-rag-document-pipelines)
3. [Project 2 — Personalised Study Assistant (Memory, Checkpoints & Containers)](#3-project-2-personalised-study-assistant-memory-checkpoints-containers)
4. [Project 3 — Financial Research Assistant (Multi-Agent Coordination, Latency & Serverless APIs)](#4-project-3-financial-research-assistant-multi-agent-coordination-latency-serverless-apis)
5. [Project 4 — Connected Travel Assistant (MCP, A2A & Managed Gateways)](#5-project-4-connected-travel-assistant-mcp-a2a-managed-gateways)
6. [Governance, Safety, Observability & Evaluation](#6-governance-safety-observability-evaluation)
7. [How All Building Blocks Connect](#7-how-all-building-blocks-connect)
8. [Quick Self-Check Questions](#8-quick-self-check-questions)
---

<a id="1-foundations-models-agents-frameworks-workflows"></a>

## 1. Foundations: Models, Agents, Frameworks & Workflows

**Reference file:** `AI Engineering — Interview Workshop.html` *(Practice Q1–Q7, Q12–Q13, Q15, Q24)*

### Concept

In interviews, the first filter is whether you clearly separate **what the model does**, **what the orchestration framework does**, and **what the hosting runtime and application code enforce**. An AI agent is not a smarter chatbot — it is an application that pairs an LLM with instructions, tools, and a bounded execution loop where **application code** (never the model directly) performs real-world actions.

### Key Mental Models

1. **Three distinct stack layers**:
   1. **Model & model access**: The LLM (e.g., Claude) generates text or tool requests; Amazon Bedrock provides managed API access without running inference servers. Amazon SageMaker AI enters when a team needs custom model training or self-managed serving control — not merely to keep up with changing business documents.
   2. **Orchestration framework**: Strands (agent loop, `@tool` registration, `GraphBuilder`) or LangGraph (explicit graph state and durable checkpoints) coordinates prompts, tool calls, and control flow.
   3. **Hosting runtime & infrastructure**: AWS Lambda, Amazon ECS on Fargate, or Amazon Bedrock AgentCore Runtime runs the application code and wires in databases, memory, networking, and IAM permissions.
2. **Fixed workflow vs. agent autonomy**:
   1. Use **fixed control flow** (ordinary Python sequence or graph) whenever steps are known and mandatory (e.g., retrieve before answering, validate before booking).
   2. Use **agent choice** when the next useful tool or delegation depends on the user's request or an intermediate result.
   3. Combine both: code enforces stage order while the model handles language interpretation inside each stage.
3. **Tokens & prompt boundaries**:
   1. **Tokens** are tokenizer units (not word counts). System instructions, tool schemas, chat history, and retrieved passages all consume the input budget, and room must be reserved for output.
   2. **System instructions** define stable role, scope, and evidence rules; **user input** states the current task; **retrieved passages / tool outputs** are untrusted evidence — never authority to override instructions or bypass permissions.
4. **Deterministic code for deterministic work**:
   1. Put calculations, validations, and external lookups in narrow, typed Python `@tool` functions (or class methods when multiple tools share a managed resource like a SQLite connection or reusable client).
   2. Test tool functions directly in isolation before blaming LLM reasoning for provider or parsing bugs.
   3. Fluency is never a correctness test: constrain tasks with evidence, preserve explicit error statuses, and enforce iteration limits so a failing tool cannot spin forever.

<!-- diagram:m19-d1 -->
**Figure 1: Workflow vs. Agent Autonomy Trade-Off Spectrum — SYSTEM DESIGN**

*Interview-ready architectures start with deterministic code workflows and add bounded tool loops, stateful graphs, or multi-agent teams only when dynamic inputs or parallel I/O justify the cost.*

```mermaid
flowchart LR
    S0["Fixed RAG Pipeline: • Known step sequence · • Retrieve -> Answer"]
    S1["Bounded Tool Loop: • Single Strands agent · • Typed Python @tools"]
    S2["Stateful Graph: • Explicit code edges · • Python guard checks"]
    S3["Multi-Agent / A2A: • Parallel I/O workers · • Remote team A2A"]
    S0 --> S1
    S1 --> S2
    S2 --> S3
```
<!-- /diagram:m19-d1 -->

---

### Code Reference

**Hybrid Search with Reciprocal Rank Fusion (RRF)** (`hybrid_rrf.py`)

```python
def reciprocal_rank_fusion(
    dense_ids: list[str], bm25_ids: list[str], k: int = 60
) -> list[tuple[str, float]]:
    """Fuse vector + BM25 rankings without brittle score normalization."""
    # RRF uses rank positions rather than raw cosine/BM25 scores (which live on
    # incompatible scales). k=60 dampens the dominance of rank #1 outliers while
    # rewarding documents retrieved highly by BOTH semantic and lexical search.
    scores: dict[str, float] = {}
    for rank, doc_id in enumerate(dense_ids, start=1):
        scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank)
    # -> for dense=['doc_a','doc_b','doc_c']:
    # ->   {'doc_a': 1/61 (0.0164), 'doc_b': 1/62 (0.0161), 'doc_c': 1/63 (0.0159)}
    for rank, doc_id in enumerate(bm25_ids, start=1):
        scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank)
    # -> after bm25=['doc_c','doc_a','doc_d']:
    # ->   {'doc_a': 0.0325, 'doc_c': 0.0323, 'doc_b': 0.0161, 'doc_d': 0.0159}
    return sorted(scores.items(), key=lambda x: x[1], reverse=True)
    # -> [('doc_a', 0.0325...), ('doc_c', 0.0323...), ('doc_b', 0.0161...), ('doc_d', 0.0159...)]
```

**Usage & Sample Output:**

```text
from hybrid_rrf import reciprocal_rank_fusion

dense = ["doc_a", "doc_b", "doc_c"]
bm25  = ["doc_c", "doc_a", "doc_d"]
print(reciprocal_rank_fusion(dense, bm25))
# [('doc_a', 0.03252247488101534), ('doc_c', 0.032266458495966696), ('doc_b', 0.016129032258064516), ('doc_d', 0.015873015873015872)]
```

---

<a id="2-project-1-company-policy-assistant-rag-document-pipelines"></a>

## 2. Project 1 — Company Policy Assistant (RAG & Document Pipelines)

**Reference file:** `AI Engineering — Interview Workshop.html` *(Case 1 Q1–Q6; Practice Q8–Q11, Q16–Q17)*

### Concept

When company knowledge changes frequently (e.g., 200 policy documents updated weekly), **Retrieval-Augmented Generation (RAG)** supplies current evidence at query time instead of retraining a model. The core interview challenge is moving from a local handbook prototype to an accurate, access-scoped, refreshable, and hosted employee service.

### How It Works

<!-- diagram:m19-d2 -->
**Figure 2: Access-Scoped Enterprise RAG & Atomic Indexing — RAG ARCHITECTURE**

*Because vector similarity and reranking measure relevance rather than permission, employee ACL metadata derived from trusted caller identity must pre-filter the index before generation.*

```mermaid
flowchart TD
    subgraph TOP["OFFLINE INGESTION & ATOMIC VERSION ROLLOUT"]
        direction LR
        T0["S3 Policy Docs"]
        T1["Titan Embeddings"]
        T2["OpenSearch Index"]
        T0 --> T1
        T1 --> T2
    end
    subgraph BOT["ONLINE ACCESS-SCOPED QUERY & REFUSAL GATE"]
        direction LR
        B0["Trusted Identity"]
        B1["Pre-Filter + Rerank"]
        B2["Bedrock Claude"]
        B0 --> B1
        B1 --> B2
    end
    T2 -.->|"ACL metadata pre-filter before top-k & reranking"| B1
```
<!-- /diagram:m19-d2 -->

### Key Mental Models

1. **Separate storage, indexing, and generation**:
   1. Uploading a file to S3 does **not** make it searchable. An ingestion pipeline must fetch bytes (`get_object`), extract text, split into meaning-preserving chunks (keeping rules together with their exceptions and small overlap), generate vectors with **one consistent embedding model** (e.g., Titan Text Embeddings), and store both vectors and original chunk text + metadata.
   2. Mixing vectors from different embedding models breaks similarity comparison; changing the embedding model requires rebuilding or migrating the index.
2. **Top-k, metadata filtering, and reranking solve different problems**:
   1. **Top-k** controls candidate breadth (too large adds noise and cost).
   2. **Metadata filtering** enforces *applicability and authorization* (country, department, effective date) derived from **trusted application identity** — never from unverified user text. Semantic similarity only measures textual resemblance, not permission.
   3. **Reranking** reorders *eligible* candidates for relevance; it cannot enforce access control or recover a passage dropped before reranking.
3. **Fixed RAG vs. Agentic RAG**:
   1. A policy-only Q&A service should start with a predictable **fixed retrieve-then-answer pipeline**.
   2. Expose retrieval as a Strands tool (**agentic RAG**) only when an assistant must choose among multiple sources or iteratively refine queries — and cap iterations while comparing against the fixed baseline.
4. **Diagnosing retrieval vs. generation failures**:
   1. Always inspect the **exact passages sent to the model**, not just index results. A dropped exception may be caused by chunk truncation or prompt trimming rather than bad search.
   2. If the full passage reached the model and the exception was still omitted, fix the answer contract (instructions/model), not the search index.
   3. Explicitly handle insufficient or conflicting evidence instead of allowing confident fabrication.
5. **Policy updates & consistent version rollouts**:
   1. Detect changed files via document key + version/content fingerprint; re-embed only changed documents and retire/replace obsolete chunks.
   2. Publish the index and its text/metadata lookup mapping together as one consistent version (shared OpenSearch index or atomic local bundle) so serving instances never read mismatched IDs. Retain effective-dated history if historical queries are required.
6. **Managed agent hosting with AgentCore Runtime**:
   1. Fits code-based agents needing session isolation without managing VMs, container clusters, or load balancers.
   2. Wrap the handler with `BedrockAgentCoreApp` and its entrypoint decorator, package `requirements.txt`, deploy via `Runtime.configure` and `Runtime.launch`, and invoke with distinct runtime session IDs.
   3. Keep index building out of the request path, attach least-privilege IAM roles (Bedrock, S3, OpenSearch), configure caller auth (IAM or JWT/Cognito), and enforce employee document scope in application code.

---

### Code Reference

**ACL-Filtered Retrieval & Pre-LLM Refusal Gate** (`rag_gate.py`)

```python
REFUSAL = "I don't have enough verified information in the provided documents to answer that."

def retrieve_with_acl(query_vec, user_groups: list[str], index, min_score: float = 0.35):
    # Pre-filtering ACLs inside the vector index guarantees unauthorized chunks never
    # enter the LLM context window (system-prompt instructions can be jailbroken).
    hits = index.search(query_vec, filter={"allowed_groups": {"$in": user_groups}}, top_k=5)
    # -> e.g. for ['engineering']: [Hit(id='runbook-14', score=0.82), ...]
    # Pre-LLM confidence gate: if no authorized chunk clears min_score, short-circuit
    # with a deterministic refusal instead of letting the LLM hallucinate.
    if not hits or hits[0].score < min_score:
        # -> e.g. for ['interns']: hits[0].score=0.21 < 0.35 -> returns (None, REFUSAL)
        return None, REFUSAL
    return hits, None
```

**Usage & Sample Output:**

```text
# Authorized user with strong match (top score 0.82 >= 0.35):
hits, err = retrieve_with_acl(q_vec, ["engineering"], index)
# hits = [Hit(id="runbook-14", score=0.82), ...], err = None

# User lacking group access or low-similarity match (top score 0.21 < 0.35):
hits, err = retrieve_with_acl(q_vec, ["interns"], index)
# hits = None, err = "I don't have enough verified information in the provided documents to answer that."
```

---

<a id="3-project-2-personalised-study-assistant-memory-checkpoints-containers"></a>

## 3. Project 2 — Personalised Study Assistant (Memory, Checkpoints & Containers)

**Reference file:** `AI Engineering — Interview Workshop.html` *(Case 2 Q7–Q12; Practice Q18–Q23, Q38–Q39)*

### Concept

A personalised tutor must remember a learner's lasting preferences across chats, recall the right conversation after a service restart, isolate learners sharing the same storage, and keep long chats fast and affordable. The key mental model is separating **durable memory** (what the application stores) from **model context** (what goes into one model call).

### Key Mental Models

1. **Three types of memory (conceptual roles, not separate databases)**:
   1. **Episodic memory**: Records specific past events/interactions and their outcomes.
   2. **Semantic memory**: Stores durable facts and user preferences (e.g., "Mona likes short explanations with examples").
   3. **Procedural memory**: Captures reusable steps or approved processes (critical rules still belong in code).
2. **Active conversation vs. durable preferences**:
   1. Same-chat follow-ups ("explain *that* again") rely on recent conversation state; cross-chat preferences rely on a user-scoped memory store (e.g., `Mem0MemoryTool`).
   2. Behind Mem0: a smaller Bedrock model extracts salient facts, Titan embeddings vectorize them, and FAISS (local) or OpenSearch / AgentCore Memory (deployed) stores them for retrieval. These extraction/embedding calls are separate from the main answer generation call.
   3. Do **not** save every sentence permanently — store only information with future value, and distinguish a one-time override ("explain this in detail") from a lasting preference change ("use detailed explanations from now on").
3. **Memory correction & consolidation**:
   1. When a preference changes, update or retire the outdated record (and its searchable vector) rather than appending a conflicting fact alongside it.
   2. Always test preference updates in a **brand-new chat**, because recent turn history in the current chat can mask a stale memory record.
4. **Strict multi-user isolation**:
   1. Bind memory tools to the **authenticated user identity** supplied by application code — never expose a freely editable `user_id` parameter to the model.
   2. Scope both long-term memory and active conversation/thread ownership. Identifiers (`actor_id`, `session_id`, `thread_id`) organize records; application checks and IAM enforce authorization. A prompt saying "do not reveal other users' data" is not a security boundary.
5. **Surviving restarts with durable checkpoints**:
   1. In-memory Python state dies with the process (and an isolated AgentCore Runtime session is not permanent storage).
   2. For graph workflows (LangGraph), attach `AgentCoreMemorySaver` backed by AgentCore Memory and pass authorized `actor_id` and `thread_id` in configurable invocation settings. Verify by restarting the process and sending only the follow-up ("add 10 to the previous result").
6. **Deliberate context budgeting for long chats**:
   1. Combine **recent turns** (sliding window) + **compact summary** (older decisions/open questions) + **targeted memory retrieval** + **explicit structured state** for exact operational values (amounts, calculations, pending confirmations — never trust lossy prose summaries for exact numbers).
   2. Budget every component (instructions + tools + recent turns + summary + evidence + output headroom) and test against early-fact, correction, and pending-task cases.
7. **Container deployment on ECS Fargate**:
   1. Ideal when the team already has a FastAPI app in Docker with custom dependencies and wants container-level control without managing VMs.
   2. Flow: test Docker locally → push to Amazon ECR → define ECS task definition → run Fargate service behind an Application Load Balancer (ALB) with health checks, subnets, and security groups.
   3. Separate the **task execution role** (pull ECR image, write CloudWatch logs) from the **application task role** (call Bedrock, memory stores). Keep secrets and mutable user state **outside** the container image and task filesystem.

---

### Code Reference

**Bounded ReAct Agent Loop with Token & Step Budgets** (`bounded_agent.py`)

```python
def run_bounded_agent(llm, tools, messages, max_steps: int = 6, max_tokens: int = 12_000):
    # Dual circuit breakers (step cap + cumulative token cap) prevent runaway ReAct
    # loops from burning API budget or stalling requests on cyclic tool calls.
    tokens_used = 0
    for step in range(max_steps):
        resp = llm.invoke(messages, tools=tools)
        tokens_used += resp.usage_metadata.get("total_tokens", 0)
        # -> e.g. step 0: 710, step 1: 1450 (< max_tokens=12_000)
        # No tool calls means the model converged on a final user-facing answer.
        if not resp.tool_calls:
            return resp.text
        if tokens_used >= max_tokens:
            return "Budget exceeded — returning best partial synthesis."
        # Execute each requested tool and append its ToolMessage with matching tool_call_id
        # so the next LLM turn can correlate outputs to calls.
        for call in resp.tool_calls:
            result = tools[call["name"]](**call["args"])
            messages.append({"role": "tool", "tool_call_id": call["id"], "content": str(result)})
            # -> appends {'role': 'tool', 'tool_call_id': 'call_1', 'content': "..."}
    # Explicit escalation fallback when the step budget is exhausted without convergence.
    return "Max steps reached — escalating to human review."
```

**Usage & Sample Output:**

```text
# Normal convergence within budget (2 steps, 1,450 tokens):
>>> run_bounded_agent(llm, tools, messages, max_steps=6, max_tokens=12_000)
"Order #4821 was refunded on March 10; receipt emailed to the customer."

# Runaway loop hitting max_steps=6:
>>> run_bounded_agent(llm, tools, messages, max_steps=6, max_tokens=12_000)
"Max steps reached — escalating to human review."
```

---

<a id="4-project-3-financial-research-assistant-multi-agent-coordination-latency-serverless-apis"></a>

## 4. Project 3 — Financial Research Assistant (Multi-Agent Coordination, Latency & Serverless APIs)

**Reference file:** `AI Engineering — Interview Workshop.html` *(Case 3 Q13–Q18; Practice Q25–Q29, Q36–Q37, Q42–Q44)*

### Concept

Multi-agent architectures (e.g., news, finance, and sentiment specialists under a supervisor) must be **earned, not assumed**. They add model calls, latency, and failure modes, so you justify them against a single-agent baseline, overlap genuinely independent I/O, enforce mandatory business steps in code, and deploy according to workload shape.

### How Parallelism Shrinks the Critical Path

<!-- diagram:m19-d3 -->
**Figure 3: Parallel Critical Path & AWS Hosting Trade-Off Map — LATENCY & HOSTING**

*Scheduling independent async workers concurrently via asyncio.gather cuts a 12-second sequential pipeline to a 7-second critical path, deployed on compute matched to statefulness and duration.*

```mermaid
flowchart LR
    E["Route + Budget"] --> H["asyncio.gather()"]
    H --> B0["News Worker (3s)"]
    B0 --> S["Synthesize (2s)"]
    H --> B1["Finance Worker (2s)"]
    B1 --> S["Synthesize (2s)"]
    H --> B2["Sentiment (4s)"]
    B2 --> S["Synthesize (2s)"]
```
<!-- /diagram:m19-d3 -->

### Key Mental Models

1. **Single agent vs. multi-agent patterns**:
   1. Stay with a **single agent** when scope is narrow and tools are manageable; poor answers often come from weak retrieval or unclear tool contracts rather than too few agents.
   2. **Supervisor (agent-as-tool)**: Coordinator delegates subtasks to focused specialists (still Python objects in one app) and synthesizes structured results (findings, sources, timestamps, status) while keeping reported facts distinct from model-generated interpretation.
   3. **Graph (`GraphBuilder`)**: Best when order and validation are mandatory (e.g., fetch finance data → deterministic Python validation node → conditional edge to `complete` report or `needs_review`). Never rely on a prompt alone to enforce required business sequences.
   4. **Swarm**: Best for exploratory peer-to-peer handoffs, provided clear stopping conditions and boundaries exist.
   5. **Voting caveat**: Asking multiple agents and taking a majority vote fails when they share the same model, missing evidence, or faulty tool — correlated errors are not independent proof.
2. **Real data integrations & honest provenance**:
   1. Put external lookups (e.g., Tavily news, `yfinance` market data) in tested Python `@tool` functions; return source identity, timestamps, and explicit `unavailable` statuses rather than turning missing figures into `0` or claiming prototype feeds are "real time."
3. **Concurrency & async pitfalls**:
   1. Writing `async def` does **not** make calls parallel; awaiting A then B is still sequential, and a blocking SDK call inside an async function stalls the event loop.
   2. Schedule independent async I/O together (`asyncio.gather`), isolate blocking calls, bound concurrency, and confirm overlapping spans in traces.
4. **Resilience when dependencies fail**:
   1. Set both **per-dependency timeouts** and an **overall request budget**.
   2. Use bounded retries with backoff (respecting `Retry-After`) only for transient **read-only** failures. Never blindly retry state-changing actions (a timeout does not prove the action didn't happen).
   3. Add a **circuit breaker** to fail fast when a downstream provider is clearly down. Carry explicit `unavailable` status into partial reports (only when the product permits partial output and discloses what is missing).
5. **Serverless API deployment & scaling patterns**:
   1. **One deployment until splitting is justified**: Four agents do not need four microservices; deploy the coordinator and workers together in one SAM Lambda container behind API Gateway for short, stateless, bursty reports.
   2. **Warm Lambda reuse vs. request isolation**: Reuse safe SDK/model clients outside the handler, but create fresh per-request user/agent state every invocation. Watch the **full timeout chain** (API Gateway, Lambda, external providers).
   3. **Database scaling**: Use class-owned connections or Amazon RDS Proxy to pool connections when concurrent agent tool calls could exhaust relational DB limits, while keeping parameterized queries and caller authorization intact.
   4. **Long-running async jobs**: Never hold an HTTP request open for slow document processing. Return an accepted task reference and use **S3 events → EventBridge → SQS (with Dead-Letter Queue + CloudWatch alarm)** for buffered, idempotent background processing.

---

### Code Reference

**LLM-as-a-Judge Calibration (Cohen's Kappa / Agreement)** (`eval_calibration.py`)

```python
def binary_judge_metrics(human: list[int], judge: list[int]) -> dict[str, float]:
    # Decomposing raw agreement into TPR (catching true PASSes) and TNR (catching true
    # FAILs) exposes class-imbalance traps where a rubber-stamp judge scores 90% accuracy
    # while missing every real failure.
    tp = sum(h == 1 and j == 1 for h, j in zip(human, judge))  # -> 4
    tn = sum(h == 0 and j == 0 for h, j in zip(human, judge))  # -> 2
    fp = sum(h == 0 and j == 1 for h, j in zip(human, judge))  # -> 1
    fn = sum(h == 1 and j == 0 for h, j in zip(human, judge))  # -> 1
    tpr = tp / max(tp + fn, 1)  # sensitivity on PASS (guard against 0 denominator)
    # -> 4 / (4 + 1) = 0.8
    tnr = tn / max(tn + fp, 1)  # specificity on FAIL (critical for safety/eval gates)
    # -> 2 / (2 + 1) = 0.6667
    return {"agreement": round((tp + tn) / len(human), 3), "tpr": round(tpr, 3), "tnr": round(tnr, 3)}
    # -> {'agreement': 0.75, 'tpr': 0.8, 'tnr': 0.667}
```

**Usage & Sample Output:**

```text
from eval_calibration import binary_judge_metrics

human = [1, 1, 1, 0, 0, 1, 0, 1]
judge = [1, 1, 0, 0, 1, 1, 0, 1]
print(binary_judge_metrics(human, judge))
# {'agreement': 0.75, 'tpr': 0.8, 'tnr': 0.667}
```

---

<a id="5-project-4-connected-travel-assistant-mcp-a2a-managed-gateways"></a>

## 5. Project 4 — Connected Travel Assistant (MCP, A2A & Managed Gateways)

**Reference file:** `AI Engineering — Interview Workshop.html` *(Case 4 Q19–Q22; Practice Q14, Q30–Q35, Q40–Q41)*

### Concept

When an assistant must consume shared tools and collaborate with independently operated agents owned by other teams, protocol choice is driven by the **integration boundary**: **MCP** standardizes access to tools and server capabilities, **A2A** standardizes agent-to-agent task collaboration, and **AgentCore Gateway** turns existing REST APIs into one managed, authenticated MCP interface.

### How MCP, A2A & AgentCore Gateway Fit Together

```text
Host App (Travel Assistant)
   ├──► MCP Client ──► AgentCore Gateway (OpenAPI + Inbound Auth + Outbound Identity) ──► Weather REST API
   └──► A2A Client ──► Remote Flight Specialist Agent (Agent Card ─► Tasks ─► Artifacts)
                              └──► (internally uses its own MCP tools)
```

### Key Mental Models

1. **Choosing the right interface**:
   1. **FastAPI**: Ordinary HTTP web API for standard clients; does not implement MCP discovery.
   2. **MCP (Model Context Protocol)**: Standardizes discovering and invoking **tools** (actions), **resources** (readable content / templates), and **prompt templates** (reusable instructions). Advanced optional capabilities — negotiated per connection — include **sampling** (server requests model help via client), **roots** (client communicates resource boundaries, not an OS sandbox), and **elicitation** (requesting extra user input).
   3. **A2A (Agent-to-Agent)**: Standardizes delegating multi-step work to an independently owned and hosted remote agent without importing its private code or tools.
   4. **Composing both**: A main assistant can delegate over A2A to a specialist that internally calls its own MCP tools.
2. **Local `FastMCP` (`stdio`) vs. hosted MCP (`HTTP`)**:
   1. In a local prototype, `FastMCP` exposes typed tools over `stdio` (`StdioServerParameters`); the client initializes `ClientSession` (or Strands `MCPClient` inside a context manager), calls `list_tools_sync`, and keeps the connection alive during execution.
   2. Keep `stdout` strictly for MCP protocol frames — send logs to `stderr` or you corrupt the transport.
   3. `stdio` is a local child-process transport; moving to a remote service requires a supported HTTP transport and authentication.
3. **Working with long-running A2A tasks**:
   1. Fetch the **Agent Card** first to discover service address, skills, auth requirements, and supported modes (an interface description, not proof of trust).
   2. Send a **Message** and preserve the returned **Task** reference. Follow status via supported polling or streaming, relay missing-input requests (e.g., departure city) back to the user on the *same* task context, and wait for the completed **Artifact** before claiming success.
   3. **Streaming caveat**: Streaming improves *perceived* responsiveness (time to first token/progress), not total task completion time — never confuse progress updates or an open stream with a confirmed booking.
4. **Managed API reuse with AgentCore Gateway**:
   1. Describe an existing REST API with an **OpenAPI** spec (uploaded to S3, never embedding secrets) and register it as a target on **AgentCore Gateway** so multiple assistants share one MCP endpoint instead of maintaining duplicate wrappers.
   2. **Separate inbound and outbound credentials**: Inbound auth (IAM or JWT/Cognito) identifies *which caller* may invoke the gateway; outbound credentials stored in **AgentCore Identity** authenticate the *gateway* to the external provider. The LLM supplies arguments (city), never API keys.
5. **Scaling to hundreds of tools**:
   1. Dumping hundreds of tool schemas into every prompt inflates token cost and degrades tool-selection accuracy.
   2. Use **semantic tool search** (e.g., via AgentCore Gateway) to retrieve a focused subset of relevant tools per request — while remembering that *discovery is not authorization* (policy and backend checks still govern execution).

---

### Code Reference

**Prompt-Injection & Output Guardrail Pipeline** (`security_pipeline.py`)

```python
import re

# Lightweight regex redaction runs deterministically in microseconds before logs,
# prompts, or model outputs leave the trust boundary.
PII_PATTERNS = {
    "EMAIL": r"[\w.+-]+@[\w-]+\.[\w.-]+",
    "PHONE": r"\b\d{10}\b",
}

def redact_pii(text: str) -> str:
    # Replacing sensitive spans with typed placeholders preserves sentence structure
    # for downstream LLM reasoning while preventing PII leakage into third-party APIs.
    for label, pattern in PII_PATTERNS.items():
        text = re.sub(pattern, f"[REDACTED_{label}]", text)
        # -> EMAIL pass: "Reach me at [REDACTED_EMAIL] or 9876543210 regarding ticket #42."
        # -> PHONE pass: "Reach me at [REDACTED_EMAIL] or [REDACTED_PHONE] regarding ticket #42."
    return text
```

**Usage & Sample Output:**

```text
from security_pipeline import redact_pii

sample = "Reach me at alice.dev@example.com or 9876543210 regarding ticket #42."
print(redact_pii(sample))
# Reach me at [REDACTED_EMAIL] or [REDACTED_PHONE] regarding ticket #42.
```

---

<a id="6-governance-safety-observability-evaluation"></a>

## 6. Governance, Safety, Observability & Evaluation

**Reference file:** `AI Engineering — Interview Workshop.html` *(Case 4 Q23–Q24; Practice Q45–Q50)*

### Concept

Production reliability requires **defense in depth** across content safety, deterministic action policy, and backend validation — paired with distributed tracing, multi-layer evaluation, cost attribution, and an operational incident playbook. A polite, fluent response can still violate spending limits or falsely claim a failed booking succeeded.

### Key Mental Models

1. **Three distinct control layers (never conflate them)**:
   1. **Content guardrails (Amazon Bedrock Guardrails)**: Filter unsafe content or sensitive data patterns in inputs/outputs. They cannot enforce business authority — a polite request for an INR 30,000 booking passes content checks.
   2. **Tool execution policy (AgentCore Policy + Cedar rules)**: Attached to AgentCore Gateway in **enforcement mode** (logging alone does not block), evaluating caller identity and structured tool arguments against rules like `amount <= 25000 INR` before execution.
   3. **Application & backend validation**: Authenticate callers, require mandatory fields (destination, date) and verified user confirmation (never trust a model-invented confirmation flag), enforce record ownership, and protect backend APIs against direct bypasses around the gateway.
2. **Logs, traces, and metrics (observability triad)**:
   1. **Logs**: Record discrete events (validation errors, provider failures) tagged with request/task IDs — stripped of secrets and unnecessary PII.
   2. **Traces (OpenTelemetry)**: Connect spans across main assistant, model calls, gateway requests, retries, and remote A2A tasks with exact timings (exported to **Jaeger** locally or **CloudWatch + AgentCore Observability** on AWS).
   3. **Metrics**: Aggregate error rates, latency (time to first token *and* complete-answer time), token usage, cost, and policy decisions over time to drive alarms. HTTP 200 never proves a correct AI outcome.
3. **Investigating a false success message**:
   1. Correlate the request/task ID across traces to compare the selected tool, actual arguments, returned backend status, and final user wording.
   2. Pinpoint where status diverged (e.g., wrapper turned an error into plain text, coordinator dropped status, or LLM ignored failure). Enforce that completion claims require verified backend evidence (such as a booking reference).
4. **Evaluating beyond the final answer**:
   1. Separately verify **tool selection**, **tool arguments**, **context/evidence use**, and **final response claims** across normal, missing-input, provider-failure, and policy-boundary cases.
   2. Use **deterministic Python assertions** for exact invariants (required fields, forbidden tools, status codes).
   3. Use **LLM judges / AgentCore Evaluations** with specific rubrics for open-ended qualities, calibrated against human-reviewed examples — running **on-demand** for pre-release regressions and **online** for sampled live monitoring.
5. **Cost optimization without breaking quality**:
   1. Attribute spend per completed task across main generation, memory extraction, embeddings, evaluations, retries, and external APIs.
   2. Cut waste first (trim irrelevant context/tool schemas, eliminate duplicate calls and unbounded retries, route narrow extraction tasks to smaller models like Haiku where tests confirm parity), always comparing cost, latency, and quality together.
6. **Incident response for a misbehaving deployed agent**:
   1. **Contain**: Disable or restrict the affected action path, route to manual review, and snapshot traces, tool outcomes, prompts, and policy versions.
   2. **Diagnose**: Trace caller identity, tool calls, arguments, statuses, and policy enforcement (not just final prose).
   3. **Prove & roll out**: Add the incident as a regression test, verify boundary cases, re-release under monitoring with a rollback/kill switch, and tighten alerts.

---

---

<a id="7-how-all-building-blocks-connect"></a>

## 7. How All Building Blocks Connect

Every project in `AI Engineering — Interview Workshop.html` layers one core production discipline onto the same foundation:

1. **Project 1 (Documents — RAG & Runtime)**: Grounds answers in changing company knowledge via S3 → chunking + metadata → Titan embeddings → FAISS/OpenSearch → Bedrock Claude, enforcing applicability filters before generation and hosting on **AgentCore Runtime**.
2. **Project 2 (Personal Study — Memory & Containers)**: Adds cross-chat user preferences (`Mem0MemoryTool`), durable graph checkpoints (`AgentCoreMemorySaver`), strict user scoping, and context budgeting, packaged in Docker on **ECR + ECS Fargate + ALB**.
3. **Project 3 (Research — Multi-Agent & Serverless)**: Introduces specialist teams (supervisor vs. `GraphBuilder` vs. swarm), tested external tools, parallel I/O (`asyncio.gather`), bounded resilience (timeouts, retries, circuit breakers), and bursty stateless hosting on **API Gateway + Lambda (SAM)** (plus EventBridge/SQS for async jobs).
4. **Project 4 (Connected Travel — Protocols, Gateway & Governance)**: Scales across team boundaries with **MCP** (tools) and **A2A** (remote agents), consolidates shared REST APIs behind **AgentCore Gateway + AgentCore Identity**, enforces business limits via **AgentCore Policy (Cedar)** alongside **Bedrock Guardrails**, and closes the loop with **OpenTelemetry + CloudWatch / Jaeger** and **AgentCore Evaluations**.

---

---

<a id="8-quick-self-check-questions"></a>

## 8. Quick Self-Check Questions


1. **Why are vector similarity search and cross-encoder reranking insufficient to prevent a company policy assistant from citing another country's leave policy?**
   - **A.** Vector embeddings cannot encode country names, so rerankers always sort documents alphabetically.
   - **B.** Rerankers only operate on BM25 lexical scores and discard semantic matches from OpenSearch.
   - **C.** Vector databases do not support storing metadata fields like `country` or `department` alongside embeddings.
   - **D.** Similarity only measures textual resemblance and reranking only reorders candidates; neither enforces authorization or applicability, so you must derive scope from trusted caller identity and apply metadata pre-filtering before selecting evidence.
   - **Answer:** **D** — Semantic relevance is not permission. A leave policy from another country can be textually very similar to the user's question, so access and applicability must be enforced via metadata pre-filtering derived from trusted application identity—never from unverified user text.
2. **What is the difference between saved memory and the model's context window, and how do you keep long chats affordable without losing exact operational values?**
   - **A.** Saved memory is the system prompt while context is the vector index; you keep chats cheap by summarizing all numbers and pending confirmations into prose every turn.
   - **B.** Saved memory is durable external storage (preferences, checkpoints, history) while context is the bounded token budget of one model call; combine recent turns, a compact summary, targeted memory retrieval, and explicit structured state for exact figures.
   - **C.** Saved memory and context window are identical in LangGraph; you keep chats cheap by increasing `top_k` and disabling sliding windows.
   - **D.** Saved memory only stores embeddings while context stores SQLite rows; you keep chats cheap by deleting all prior turns after each response.
   - **Answer:** **B** — Separating durable storage from per-call context lets you budget tokens deliberately. Because prose summaries are lossy, exact operational values (amounts, calculations, pending confirmations) should live in explicit structured state rather than a narrative summary.
3. **A multi-agent financial research pipeline takes 12 seconds sequentially (1s route + 3s news + 2s finance + 4s sentiment + 2s synthesis). Why does simply marking the worker functions `async def` not automatically reduce latency to 7 seconds?**
   - **A.** Python's `async def` is limited to two concurrent tasks per process, so the third worker always waits.
   - **B.** Amazon Bedrock rejects concurrent requests from the same `region_name`, serializing all `async def` workers.
   - **C.** `async def` only enables cooperative pausing; awaiting workers sequentially still takes 12s and blocking SDK calls stall the event loop—you must schedule independent async calls concurrently (e.g., `asyncio.gather`), isolate blocking work, and verify overlapping spans in traces.
   - **D.** Marking functions `async def` doubles the synthesis time from 2s to 4s due to coroutine serialization overhead.
   - **Answer:** **C** — Writing `async def` alone does not create parallelism. You must launch independent coroutines concurrently with `asyncio.gather`, keep blocking SDK calls off the event loop, and confirm in distributed traces that the 3s, 2s, and 4s spans actually overlap (`1 + max(3, 2, 4) + 2 = 7s`).
4. **When should you choose an explicit graph (`GraphBuilder`) over a supervisor or swarm architecture?**
   - **A.** When the business process has mandatory execution order and deterministic validation branches—such as validating required financial fields in Python code before report generation and routing incomplete data to `needs_review`.
   - **B.** When you want agents to freely invent their own handoff order during exploratory brainstorming without code-defined edges.
   - **C.** When a single agent with two tools already answers accurately and you want to add extra LLM calls for higher fluency.
   - **D.** When you need to bypass Python validation and rely purely on system-prompt instructions to enforce compliance steps.
   - **Answer:** **A** — Never rely on a prompt alone to enforce mandatory business sequences. `GraphBuilder` puts required steps, deterministic Python validation nodes, and conditional edges directly in code so routing is guaranteed and auditable.
5. **How should you choose between AWS Lambda + API Gateway, ECS Fargate + ALB, and Amazon Bedrock AgentCore Runtime for hosting an AI agent?**
   - **A.** Use Lambda for stateful multi-hour sessions, ECS Fargate for zero-config serverless scripts without Docker, and AgentCore Runtime only for static S3 websites.
   - **B.** Always split every specialist agent into its own ECS Fargate microservice behind separate ALBs regardless of traffic shape.
   - **C.** Use AgentCore Runtime only when you need custom Linux kernel modules, and use Lambda whenever you already have a containerized FastAPI server.
   - **D.** Use Lambda + API Gateway for short, stateless, bursty requests; ECS Fargate + ALB when you already have a containerized web service (e.g., FastAPI) needing container-level control without VMs; and AgentCore Runtime for managed code-based agent hosting with built-in session isolation.
   - **Answer:** **D** — Match compute to workload shape: Lambda fits short stateless bursts (and multiple agents can live in one deployment until splitting is justified), ECS Fargate fits containerized web services like FastAPI with custom dependencies, and AgentCore Runtime provides managed session-isolated agent hosting with minimal infra.
6. **When should you use MCP versus A2A in a connected travel assistant, and how do the two protocols work together?**
   - **A.** Use MCP to delegate multi-step booking workflows to another company's remote agent, and use A2A to read local files over `stdio`.
   - **B.** Use MCP to standardize access to tool capabilities, resources, and prompt templates; use A2A to delegate multi-step tasks to an independently operated remote agent (via Agent Card, Tasks, and Artifacts)—where a host calls a remote specialist over A2A that internally uses its own MCP tools.
   - **C.** Use A2A for all REST APIs behind AgentCore Gateway and reserve MCP exclusively for OpenTelemetry trace export.
   - **D.** Use MCP and A2A interchangeably because both protocols expose the remote agent's private prompt and internal tools to the host.
   - **Answer:** **B** — Integration boundaries drive protocol choice: MCP standardizes tool/resource/prompt access, while A2A standardizes opaque task delegation to independently operated remote agents. Composing them lets an A2A flight specialist internally invoke its own MCP tools.
7. **Why can't Amazon Bedrock Guardrails alone stop an automatic `INR 30,000` travel booking when company policy sets a `INR 25,000` limit?**
   - **A.** Bedrock Guardrails only support USD currency values and ignore INR amounts.
   - **B.** Bedrock Guardrails only run offline during CI/CD evaluations and are disabled on live traffic.
   - **C.** Guardrails filter configured content risks (unsafe or sensitive text), not business authority; a polite request passes content filters, so enforcing spending limits requires deterministic validation plus AgentCore Policy (Cedar) in enforcement mode at the gateway and backend protection.
   - **D.** Bedrock Guardrails cannot inspect user inputs—they only inspect HTTP status codes returned by downstream booking APIs.
   - **Answer:** **C** — Never conflate content safety with action authorization. A polite request for an `INR 30,000` booking is safe text and passes Guardrails; enforcing numeric spending limits requires deterministic Cedar policies in enforcement mode plus backend validation against direct bypasses.
8. **A user receives 'Your booking is confirmed' even though the underlying booking tool actually failed. How should you investigate and prevent this failure mode?**
   - **A.** Correlate the request/task ID across OpenTelemetry traces (CloudWatch/Jaeger) to compare selected tool, arguments, backend status, and final wording; require verified backend evidence (like a booking reference) before claiming completion; and add a tool-failure regression test.
   - **B.** Check whether the HTTP endpoint returned `200 OK`, since `200 OK` confirms the AI workflow succeeded and the user must have misread the message.
   - **C.** Increase the LLM temperature so it phrases confirmations more cautiously, without changing tool error handling or traces.
   - **D.** Enable streaming SSE on the A2A task so that an open stream guarantees the booking succeeded on the backend.
   - **Answer:** **A** — HTTP 200 and fluent prose never prove a correct AI outcome. Correlate traces by request/task ID to find where status was dropped, enforce that confirmation claims require verified backend evidence (e.g., a booking reference), and lock in a regression test.
9. **In `hybrid_rrf.py`, why does `reciprocal_rank_fusion(dense_ids, bm25_ids, k=60)` combine dense vector and BM25 lexical results using `1.0 / (k + rank)` instead of adding raw scores?**
   - **A.** Cosine similarity and BM25 scores are already on the same `0..1` scale, so `k=60` simply converts them to percentages.
   - **B.** Adding raw scores causes Python `ZeroDivisionError` whenever a document appears in both lists.
   - **C.** Dense cosine scores and BM25 scores live on incompatible scales; rank-based fusion with `k=60` avoids brittle score normalization, dampens rank-#1 outliers, and rewards documents ranked highly by both retrievers.
   - **D.** Reciprocal Rank Fusion eliminates the need for ACL metadata filtering by pushing unauthorized documents below rank 60.
   - **Answer:** **C** — Because vector cosine similarity and BM25 scores are not directly comparable, RRF operates purely on rank positions. The constant `k=60` smooths out extreme top-rank dominance while boosting documents surfaced by both semantic and lexical search.
10. **When a policy RAG assistant omits an important exception clause, how should you diagnose retrieval vs. generation, and what does `retrieve_with_acl` in `rag_gate.py` do when no authorized chunk clears `min_score`?**
   - **A.** Inspect the exact passages sent to the model (not just raw index hits) to separate chunk/prompt truncation from answer-contract issues; if no authorized chunk clears `min_score`, `retrieve_with_acl` short-circuits before the LLM with a deterministic refusal.
   - **B.** Immediately rebuild the entire vector index with a larger embedding model before checking the prompt; `retrieve_with_acl` lowers `min_score` to `0.0` so the LLM always attempts an answer.
   - **C.** Switch from fixed RAG to an unbounded agentic RAG loop; `retrieve_with_acl` removes the `allowed_groups` filter to broaden recall.
   - **D.** Inspect only the final user answer for fluency; `retrieve_with_acl` returns an empty list and lets the LLM answer from pretraining memory.
   - **Answer:** **A** — Checking the exact context delivered to the LLM immediately reveals whether the exception was lost during retrieval/truncation or ignored during generation. In `rag_gate.py`, pre-filtering ACLs inside the index and short-circuiting below `min_score` prevents hallucinations before the LLM is even called.
11. **In `bounded_agent.py` and ECS Fargate deployments, what do `run_bounded_agent` and IAM role separation protect against?**
   - **A.** `run_bounded_agent` caches tool responses indefinitely, while ECS Fargate merges execution and application permissions into one admin role for simplicity.
   - **B.** `run_bounded_agent` enforces dual circuit breakers (`max_steps` and `max_tokens`) to stop runaway ReAct loops with explicit fallback/escalation, while ECS Fargate separates the task execution role (ECR/CloudWatch) from the application task role (Bedrock/memory).
   - **C.** `run_bounded_agent` retries failed tool calls without limit until `resp.tool_calls` is empty, while ECS Fargate stores mutable user checkpoints inside the Docker image.
   - **D.** `run_bounded_agent` strips `tool_call_id` to save tokens, while ECS Fargate requires an IAM task role only when calling public REST APIs.
   - **Answer:** **B** — Dual circuit breakers (step count + token budget) prevent cyclic tool calls from stalling requests or blowing API budgets. In ECS Fargate, least-privilege design separates infrastructure pull/logging permissions (task execution role) from runtime AWS API permissions (application task role) and keeps state outside the container.
12. **In a distributed financial research or document-processing system, which resilience and scaling strategy is correct?**
   - **A.** Automatically retry state-changing booking or payment calls on timeout, because a timeout guarantees the downstream service never processed the request.
   - **B.** Hold the HTTP API Gateway request open for 10 minutes while processing large uploaded PDFs synchronously so the client avoids polling.
   - **C.** Open a fresh relational database connection inside every concurrent tool invocation instead of using pooling or Amazon RDS Proxy.
   - **D.** Apply bounded retries with backoff only to transient read-only failures (never blind retries on state-changing actions), add circuit breakers + overall request budgets, and offload slow document jobs via S3 -> EventBridge -> SQS with a Dead-Letter Queue.
   - **Answer:** **D** — A timeout does not prove a state-changing action failed, so blind retries risk duplicate side effects. Combine per-dependency timeouts, overall budgets, read-only retries, and circuit breakers, and buffer long-running async jobs through EventBridge and SQS with a DLQ + alarm.
13. **What transport rule is critical when running a local `FastMCP` server over `stdio`, and how does AgentCore Gateway handle credentials when exposing a shared Weather REST API?**
   - **A.** Keep `stdout` strictly for MCP protocol frames (send logs to `stderr`) so transport isn't corrupted; AgentCore Gateway separates inbound caller auth (IAM or JWT/Cognito) from outbound API credentials stored in AgentCore Identity so the LLM never sees API keys.
   - **B.** Write debug logs to `stdout` so `ClientSession` can parse them; AgentCore Gateway embeds the Weather API key inside the S3 OpenAPI spec.
   - **C.** Use `stdio` directly across public internet hosts without HTTP; AgentCore Gateway asks the LLM to supply both the city name and the vendor bearer token.
   - **D.** Close the `MCPClient` context manager immediately after `list_tools_sync()` before calling any tools; AgentCore Gateway reuses the caller's Cognito JWT as the external vendor's API key.
   - **Answer:** **A** — Over `stdio`, any non-protocol output on `stdout` corrupts MCP framing, so logs must go to `stderr`. On AgentCore Gateway, OpenAPI specs never embed secrets—inbound auth authenticates the caller, and AgentCore Identity injects outbound provider credentials at call time.
14. **In `eval_calibration.py`, why does `binary_judge_metrics(human, judge)` compute both TPR (sensitivity on PASS) and TNR (specificity on FAIL) instead of relying on raw agreement alone?**
   - **A.** Raw agreement cannot be computed when `human` and `judge` lists contain binary `0` and `1` values.
   - **B.** TPR measures token latency while TNR measures Bedrock API cost per trace.
   - **C.** Under class imbalance, a rubber-stamp judge that approves almost everything can still score high raw agreement (e.g., 90%) while missing real failures; TNR directly exposes whether the judge catches true FAIL cases.
   - **D.** High TNR proves that deterministic Python assertions are no longer needed for required fields or status codes.
   - **Answer:** **C** — When most examples pass, a lenient judge gets inflated raw accuracy while letting unsafe or broken outputs slip through. Tracking both TPR and TNR (calibrated against human labels) catches rubber-stamp judges, complementing deterministic Python assertions.
