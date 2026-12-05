<!--
Source: 25-bedrock-agents-05-multi-agent-and-memory.html
Title: 25.5 Multi-Agent Travel Team & STM/LTM Memory (Sections 11–12) | AI Study | TechToday
Description: Production 3-agent Strands travel assistant using Agents as Tools, S3 CSV datasets, direct_code_deploy via uv, public API Gateway + Lambda SigV4 bridge, Strands HookProvider lifecycle events, and AgentCore STM/LTM memory strategies.
-->

# 25.5 Multi-Agent Travel Team & STM/LTM Memory — Conceptual Revision Guide

A concept-first revision guide for **Sections 11 & 12** of `09-bedrock-agents` (`sections9-12_agents_teaching_guide.html` Parts C–E, `concepts/`, `s11_travel_assistant/`, `s12_memory/`). Scales to a **3-agent production Travel Team** (`Agents as Tools`) reading S3 CSV datasets, ships via Docker-free **`direct_code_deploy`**, fronts AgentCore safely behind **API Gateway + AWS Lambda**, and adds durable cross-session personalization with **AgentCore Short-Term & Long-Term Memory** hooks.

## Table of Contents

1. [End-to-End Multi-Agent & Public Front-Door Architecture (Section 11)](#1-end-to-end-multi-agent-public-front-door-architecture-section-11)
2. [Grounded CSV Filtering & the Agents-as-Tools Pattern](#2-grounded-csv-filtering-the-agents-as-tools-pattern)
3. [Direct Code Deploy, S3 Execution-Role Fix & Public API Bridge](#3-direct-code-deploy-s3-execution-role-fix-public-api-bridge)
4. [Why Agents Forget & Strands Lifecycle Hooks (Section 12)](#4-why-agents-forget-strands-lifecycle-hooks-section-12)
5. [Short-Term vs. Long-Term AgentCore Memory & Combined Hooks](#5-short-term-vs-long-term-agentcore-memory-combined-hooks)
6. [Memory Pricing & Full Reverse-Dependency Teardown (Part E)](#6-memory-pricing-full-reverse-dependency-teardown-part-e)
7. [Quick Self-Check Questions](#7-quick-self-check-questions)

---

<a id="1-end-to-end-multi-agent-public-front-door-architecture-section-11"></a>

## 1. End-to-End Multi-Agent & Public Front-Door Architecture (Section 11)

**Reference files:** `bedrock-agents-code/concepts/c1_find_rows_demo.py`, `s11_travel_assistant/travel_assistant.py`, `deploy_agentcore.py`, `lambda_function.py`, `test_api.ipynb`, `data/{restaurant,hotel,airbnb}.csv`

<!-- diagram:m25e-d1 -->
**Figure 1: Credential-Free Public API -> 3-Agent Travel Supervisor -> S3 CSVs — SECTION 11 ARCHITECTURE**

*Web/mobile apps call a public HTTP API without AWS credentials; a thin Lambda signs invoke_agent_runtime() into a travel_supervisor that delegates across specialist restaurant and accommodation sub-agents.*

```mermaid
flowchart LR
    S0["1. Client App: Browser / Mobile · / test_api.ipynb"]
    S1["2. API GW + Lambda: POST /invoke-agent · 30s HTTP ceiling!"]
    S2["3. Supervisor: travel_supervisor · Agents as Tools:"]
    S3["4. 2 Specialists: restaurant_agent · accommodation_"]
    S4["5. S3 CSV Data: restaurant.csv · hotel.csv"]
    S0 -->|"HTTPS"| S1
    S1 -->|"SigV4"| S2
    S2 -->|"Agent Tool"| S3
    S3 -->|"get_object"| S4
```
<!-- /diagram:m25e-d1 -->

---

<a id="2-grounded-csv-filtering-the-agents-as-tools-pattern"></a>

## 2. Grounded CSV Filtering & the Agents-as-Tools Pattern

### Key Mental Models

1. **Deterministic CSV filtering (`find_rows` in `c1_find_rows_demo.py`):** Downloads CSV bytes from S3, parses rows via `csv.DictReader(StringIO(csv_text))`, and keeps rows where `all(not value or row[col].strip().lower() == value.strip().lower() ...)` holds. Empty optional parameters (`fine_dining=""`, `pool=""`) act as wildcards, while non-empty parameters match case-insensitively.
2. **Why `Agents as Tools` (`tools=[restaurant_agent, accommodation_agent]`) scales cleanly:**
   1. Dumping dozens of tools into a single agent bloats its prompt and causes tool-selection mistakes.
   2. Each specialist `Agent` has a sharp **`name`** (becomes the tool name `travel_supervisor` calls), **`description`** (tells the supervisor *when* to delegate), strict grounding `system_prompt`, and only its own `@tool` functions.
   3. For compound prompts (*"Fancy restaurants in Austin and a pet-friendly Airbnb there?"*), `travel_supervisor` calls **both** specialists and merges their grounded JSON results into one concise answer.

### Code Reference

**Multi-Agent Travel Team (Agents as Tools)** (`bedrock-agents-code/s11_travel_assistant/travel_assistant.py`)

```python
import csv, json, os
from io import StringIO
import boto3
from bedrock_agentcore.runtime import BedrockAgentCoreApp
from strands import Agent, tool
from strands.models import BedrockModel

app = BedrockAgentCoreApp()
S3_BUCKET = os.environ["S3_BUCKET"]  # Passed cleanly via launch(env_vars={"S3_BUCKET": ...})
s3_client = boto3.client("s3")
model = BedrockModel(model_id="us.anthropic.claude-sonnet-4-6")


def find_rows(s3_key: str, filters: dict[str, str]) -> str:
    csv_text = s3_client.get_object(Bucket=S3_BUCKET, Key=s3_key)["Body"].read().decode("utf-8")
    rows = list(csv.DictReader(StringIO(csv_text)))
    matches = [
        row for row in rows
        if all(not val or row[col].strip().lower() == val.strip().lower() for col, val in filters.items())
    ]
    return json.dumps(matches, indent=2)


@tool
def search_restaurants(city: str, fine_dining: str = "") -> str:
    """Find restaurants by city name (e.g. 'Austin') and optional fine_dining ('Yes'/'No')."""
    return find_rows("restaurant.csv", {"City": city, "Fine Dining": fine_dining})


@tool
def search_hotels(location: str) -> str:
    """Find hotels by city name (e.g. 'Phoenix')."""
    return find_rows("hotel.csv", {"Location": location})


@tool
def search_airbnbs(location: str, pets: str = "", pool: str = "", sauna: str = "") -> str:
    """Find Airbnbs by city name and optional 'Yes'/'No' preferences (pets, pool, sauna)."""
    return find_rows("airbnb.csv", {"Location": location, "Pets": pets, "Pool": pool, "Sauna": sauna})


restaurant_agent = Agent(
    name="restaurant_agent",
    description="Finds restaurants by city and fine-dining preference.",
    model=model,
    system_prompt="Use search_restaurants. Only recommend restaurants returned by the tool.",
    tools=[search_restaurants],
)

accommodation_agent = Agent(
    name="accommodation_agent",
    description="Finds hotels and Airbnbs by location and accommodation preferences.",
    model=model,
    system_prompt="Use search_hotels and search_airbnbs. Only recommend accommodations returned by tools.",
    tools=[search_hotels, search_airbnbs],
)

supervisor_agent = Agent(
    name="travel_supervisor",
    model=model,
    system_prompt="Coordinate restaurant_agent and accommodation_agent. Never invent listings.",
    tools=[restaurant_agent, accommodation_agent],
)


@app.entrypoint
def invoke(payload: dict) -> dict:
    user_request = payload.get("prompt", "")
    if not isinstance(user_request, str) or not user_request.strip():
        return {"response": "Please provide a non-empty prompt."}
    return {"response": str(supervisor_agent(user_request.strip()))}
```

**Usage & Sample Output:**

```text
# Compound query routed across both specialists:
Prompt: "Fancy restaurants in Austin and a pet-friendly Airbnb there?"
-> travel_supervisor calls restaurant_agent(city="Austin", fine_dining="Yes")
-> travel_supervisor calls accommodation_agent(location="Austin", pets="Yes")
-> Synthesizes grounded dining + Airbnb recommendations from S3 CSV rows.
```

---

<a id="3-direct-code-deploy-s3-execution-role-fix-public-api-bridge"></a>

## 3. Direct Code Deploy, S3 Execution-Role Fix & Public API Bridge

### Key Operational Mental Models

1. **`direct_code_deploy` vs. `container`:** Setting `deployment_type="direct_code_deploy"` and `runtime_type="PYTHON_3_12"` in `configure()` tells the toolkit to bundle Python dependencies locally with `uv` into a zip uploaded directly to S3 — **skipping Dockerfile generation, CodeBuild, and ECR** for much faster iteration.
2. **Injecting config via `env_vars`:** `launch(auto_update_on_conflict=True, env_vars={"S3_BUCKET": S3_BUCKET})` populates `os.environ["S3_BUCKET"]` inside the microVM without hardcoding bucket names in source code.
3. **The intentional S3 IAM failure & fix:** Because `auto_create_execution_role=True` only grants Bedrock + Logs, the first console test fails when `find_rows()` calls `s3_client.get_object()`. Attaching S3 read permission (`AmazonS3ReadOnlyAccess` / `AmazonS3FullAccess` or a bucket-scoped policy) to `AmazonBedrockAgentCoreSDKRuntime-...` — and starting a **fresh `sessionId`** so the microVM picks up fresh credentials and clean chat context — resolves it immediately.
4. **Why `API Gateway + Lambda` sits in front + the 30-second timeout ceiling:** Client browsers/phones must never hold AWS SigV4 credentials. `lambda_function.py` validates `prompt` (returning HTTP `400` if missing, e.g., when a caller sends `{"question": ...}` instead of `{"prompt": ...}`), generates/forwards the 36-char `sessionId`, and signs `invoke_agent_runtime()` using a least-privilege IAM policy scoped to that single runtime ARN. Remember: even with Lambda's timeout set to **2 minutes**, **API Gateway HTTP APIs enforce a hard 30-second synchronous timeout**!

### Code Reference

**Direct Code Deploy & Public SigV4 Bridge Lambda** (`bedrock-agents-code/s11_travel_assistant/deploy_agentcore.py · lambda_function.py`)

```python
# --- 1. deploy_agentcore.py (runs on laptop: zip upload via uv, no Docker/CodeBuild/ECR) ---
from bedrock_agentcore_starter_toolkit import Runtime

agentcore_runtime = Runtime()
agentcore_runtime.configure(
    entrypoint="travel_assistant.py",
    auto_create_execution_role=True,
    auto_create_s3=True,
    requirements_file="requirements.txt",
    region="us-west-2",
    agent_name="travel_assistant_course",
    deployment_type="direct_code_deploy",
    runtime_type="PYTHON_3_12",
)
launch_result = agentcore_runtime.launch(
    auto_update_on_conflict=True,
    env_vars={"S3_BUCKET": S3_BUCKET},
)


# --- 2. lambda_function.py (public HTTP API -> IAM-signed AgentCore Runtime invocation) ---
import json, uuid, boto3

AGENT_RUNTIME_ARN = "arn:aws:bedrock-agentcore:us-west-2:123456789012:runtime/travel_assistant_course-x9y8z7w6v5"
client = boto3.client("bedrock-agentcore", region_name="us-west-2")


def lambda_handler(event, context):
    body = json.loads(event.get("body") or "{}")
    prompt = body.get("prompt")
    if not prompt:
        return {"statusCode": 400, "body": json.dumps({"error": "prompt is required"})}

    session_id = body.get("sessionId") or str(uuid.uuid4())  # 36 chars >= 33-char minimum
    response = client.invoke_agent_runtime(
        agentRuntimeArn=AGENT_RUNTIME_ARN,
        runtimeSessionId=session_id,
        payload=json.dumps({"prompt": prompt}),
        qualifier="DEFAULT",
    )
    result = json.loads(response["response"].read())
    return {
        "statusCode": 200,
        "headers": {"Content-Type": "application/json"},
        "body": json.dumps({"response": result["response"], "sessionId": session_id}),
    }
```

**Usage & Sample Output:**

```text
# test_api.ipynb multi-turn & error-handling verification:
Session: 8c2e91f0-4c1b-4e8a-9b12-71a0e3d4c5b6
Turn 1 ("find restaurants in Los Angeles") -> Lists LA restaurants from restaurant.csv
Turn 2 ("what about hotels in Phoenix")    -> Reuses SESSION_ID; lists Phoenix hotels
Bad payload ({"question": "hotels"})       -> 400 {"error": "prompt is required"}
```

---

<a id="4-why-agents-forget-strands-lifecycle-hooks-section-12"></a>

## 4. Why Agents Forget & Strands Lifecycle Hooks (Section 12)

**Reference files:** `bedrock-agents-code/concepts/c2_agent_forgets.py`, `concepts/c3_hooks_demo.py`, `s12_memory/stm_example.ipynb`, `s12_memory/stm_ltm_example.ipynb`

### Concept

`c2_agent_forgets.py` proves that a plain Strands `Agent` stores conversation turns only in a Python list (`agent.messages`) in process RAM — creating a second `Agent()` instance (or letting a Runtime microVM hit `idleRuntimeSessionTimeout`) wipes history completely. **Strands Hooks** (`c3_hooks_demo.py`) let you attach clean lifecycle callbacks without cluttering every `agent(prompt)` call.

### Four Strands Lifecycle Events (`HookProvider`)

1. **`AgentInitializedEvent`:** Fires once when `Agent(...)` is constructed — ideal for hydrating `event.agent.system_prompt` with stored STM turns and LTM memories.
2. **`MessageAddedEvent`:** Fires every time a user message, `toolUse`, `toolResult`, or assistant text reply is appended to `agent.messages` — filter `if msg["content"][0].get("text"):` to persist conversational text turns cleanly.
3. **`BeforeToolCallEvent` & `AfterToolCallEvent`:** Fire immediately before and after every `@tool` execution (`event.tool_use["name"]`, `event.result`) for auditing, guardrails, or latency logging.
4. **Passing identity cleanly via `agent.state`:** Store `state={"actor_id": ACTOR_ID, "session_id": session_id}` on the `Agent` so hooks read tenant/session context without global variables.

### Code Reference

**Observing Exact Strands Lifecycle Hook Order** (`bedrock-agents-code/concepts/c3_hooks_demo.py`)

```python
from strands import Agent, tool
from strands.hooks import (
    AfterToolCallEvent, AgentInitializedEvent, BeforeToolCallEvent,
    HookProvider, HookRegistry, MessageAddedEvent,
)


@tool
def add(a: int, b: int) -> int:
    """Add two whole numbers."""
    return a + b


class PrintEveryEvent(HookProvider):
    def on_init(self, event: AgentInitializedEvent):
        print("[hook] AgentInitializedEvent  -> Agent created")

    def on_message(self, event: MessageAddedEvent):
        m = event.message
        part = m["content"][0]
        what = part.get("text") or ("toolUse " + part["toolUse"]["name"] if "toolUse" in part else "toolResult")
        print(f"[hook] MessageAddedEvent      -> role={m['role']}: {str(what)[:55]}")

    def before_tool(self, event: BeforeToolCallEvent):
        print(f"[hook] BeforeToolCallEvent    -> {event.tool_use['name']}({event.tool_use['input']})")

    def after_tool(self, event: AfterToolCallEvent):
        print(f"[hook] AfterToolCallEvent     -> {event.result['content'][0]}")

    def register_hooks(self, registry: HookRegistry):
        registry.add_callback(AgentInitializedEvent, self.on_init)
        registry.add_callback(MessageAddedEvent, self.on_message)
        registry.add_callback(BeforeToolCallEvent, self.before_tool)
        registry.add_callback(AfterToolCallEvent, self.after_tool)


agent = Agent(model="us.anthropic.claude-sonnet-4-6", tools=[add], hooks=[PrintEveryEvent()], callback_handler=None)
agent("What is 17 + 25? Use the add tool.")
```

**Usage & Sample Output:**

```text
[hook] AgentInitializedEvent  -> Agent created
[hook] MessageAddedEvent      -> role=user: What is 17 + 25? Use the add tool.
[hook] MessageAddedEvent      -> role=assistant: toolUse add
[hook] BeforeToolCallEvent    -> add({'a': 17, 'b': 25})
[hook] AfterToolCallEvent     -> {'text': '42'}
[hook] MessageAddedEvent      -> role=user: toolResult
[hook] MessageAddedEvent      -> role=assistant: 17 + 25 is 42.
```

---

<a id="5-short-term-vs-long-term-agentcore-memory-combined-hooks"></a>

## 5. Short-Term vs. Long-Term AgentCore Memory & Combined Hooks

<!-- diagram:m25e-d2 -->
**Figure 2: AgentCore STM Raw Events + Async LTM Strategy Extraction — SECTION 12 MEMORY ARCHITECTURE**

*MessageAddedEvent writes raw turns synchronously to STM (for same-session restarts) while background LTM strategies extract semantic facts, preferences, and summaries (~30–60s) retrieved by meaning in future sessions.*

```mermaid
flowchart LR
    S0["1. Write Event: MessageAddedEvent · create_event()"]
    S1["2. STM Replay: strategies = [] · Verbatim turns"]
    S2["3. Async LTM: ~30–60s background · SEMANTIC (/facts)"]
    S3["4. Semantic Recall: AgentInitialized · retrieve_memories"]
    S0 -->|"sync"| S1
    S1 -->|"async LLM"| S2
    S2 -->|"vector top-k"| S3
```
<!-- /diagram:m25e-d2 -->

### STM vs. LTM Comparison

1. **Data hierarchy (`actor_id → session_id → event`):** `actor_id` isolates one user from another (`student_user_01`); `session_id` identifies one conversation thread (`session_001` vs. `session_003`); `event` stores `(text, role)` pairs expiring after `event_expiry_days=7`.
2. **Short-Term Memory (`strategies=[]` in `stm_example.ipynb`):** Synchronous verbatim storage. A brand-new `Agent` instance attached to the **same** `session_001` calls `get_last_k_turns(k=5)` and remembers *"My name is Alex"* and *"2015 AI trends"*, whereas `session_003` starts empty.
3. **Long-Term Memory (`stm_ltm_example.ipynb`):** Attaches three asynchronous background extraction strategies:
   1. **`StrategyType.SEMANTIC` (`fact_extractor`):** Distills durable user facts into `demo/{actorId}/facts`.
   2. **`StrategyType.USER_PREFERENCE` (`preference_tracker`):** Captures likes, dislikes, and style preferences into `demo/{actorId}/preferences`.
   3. **`StrategyType.SUMMARY` (`session_summarizer`):** Writes per-thread recaps into `demo/{actorId}/{sessionId}`.
4. **Why semantic `retrieve_memories(query, top_k=5)` matters:** Instead of stuffing years of raw chat logs into every prompt, LTM embeds extracted records so a brand-new `session_003` retrieves only the top-`k` relevant facts and preferences.

### Code Reference

**Combined STM + LTM HookProvider** (`bedrock-agents-code/s12_memory/stm_ltm_example.ipynb`)

```python
from strands import Agent
from strands.hooks import AgentInitializedEvent, HookProvider, HookRegistry, MessageAddedEvent
from bedrock_agentcore.memory import MemoryClient
from bedrock_agentcore.memory.constants import StrategyType

client = MemoryClient(region_name="us-west-2")
strategies = [
    {StrategyType.SEMANTIC.value: {"name": "fact_extractor", "namespaces": ["demo/{actorId}/facts"]}},
    {StrategyType.USER_PREFERENCE.value: {"name": "preference_tracker", "namespaces": ["demo/{actorId}/preferences"]}},
    {StrategyType.SUMMARY.value: {"name": "session_summarizer", "namespaces": ["demo/{actorId}/{sessionId}"]}},
]
memory = client.create_memory_and_wait(name="STM_LTM_DemoMemory", strategies=strategies, event_expiry_days=7)
memory_id = memory["id"]


class CombinedMemoryHookProvider(HookProvider):
    def __init__(self, memory_client: MemoryClient, memory_id: str):
        self.memory_client = memory_client
        self.memory_id = memory_id

    def on_agent_initialized(self, event: AgentInitializedEvent) -> None:
        actor_id = event.agent.state.get("actor_id")
        session_id = event.agent.state.get("session_id")
        if not actor_id or not session_id:
            return

        # 1) STM: exact recent turns from THIS session
        turns = self.memory_client.get_last_k_turns(
            memory_id=self.memory_id, actor_id=actor_id, session_id=session_id, k=5
        )
        if turns:
            stm = "\n".join(f"{m['role']}: {m['content']['text']}" for t in turns for m in t)
            event.agent.system_prompt += f"\n\nRecent conversation in this session:\n{stm}"

        # 2) LTM: semantic preferences + facts across ALL past sessions of this actor
        ltm_items = []
        for ns, q, tag in [
            (f"demo/{actor_id}/preferences", "user preferences", "PREFERENCE"),
            (f"demo/{actor_id}/facts", "user information", "FACT"),
        ]:
            for mem in self.memory_client.retrieve_memories(memory_id=self.memory_id, namespace=ns, query=q, top_k=5):
                ltm_items.append(f"[{tag}] {mem['content']['text']}")
        if ltm_items:
            event.agent.system_prompt += "\n\nWhat you know from past sessions:\n" + "\n".join(ltm_items)

    def on_message_added(self, event: MessageAddedEvent) -> None:
        msg = event.agent.messages[-1]
        if msg["content"][0].get("text"):
            self.memory_client.create_event(
                memory_id=self.memory_id,
                actor_id=event.agent.state["actor_id"],
                session_id=event.agent.state["session_id"],
                messages=[(msg["content"][0]["text"], msg["role"])],
            )

    def register_hooks(self, registry: HookRegistry) -> None:
        registry.add_callback(MessageAddedEvent, self.on_message_added)
        registry.add_callback(AgentInitializedEvent, self.on_agent_initialized)
```

**Usage & Sample Output:**

```text
=== Brand-New Session (session_003) after ~45s LTM extraction ===
INFO:memory-demo:Loaded 0 short-term memory turns
INFO:memory-demo:Loaded 4 long-term memory items
User: Hi! Do you remember anything about me?
Agent: Yes! You're software engineer Alex from Seattle who enjoys vegetarian Italian food and hiking trips.
```

---

<a id="6-memory-pricing-full-reverse-dependency-teardown-part-e"></a>

## 6. Memory Pricing & Full Reverse-Dependency Teardown (Part E)

### AgentCore Memory Billing Model

1. **Pay per operation, zero idle hourly server fee:** Billed per STM event written (`create_event`), per LTM memory record extracted and stored per month, and per `retrieve_memories` query. Persisting only final text messages (skipping intermediate `toolUse`/`toolResult` events) and bounding `top_k=5` keeps costs minimal.

### Five-Step Reverse-Dependency Teardown Checklist

1. **1. Delete API Gateway HTTP APIs first** (`agent-core-api`) so public internet traffic stops immediately.
2. **2. Delete front-door Lambda functions** (`agent-core-course`), their `/aws/lambda/...` CloudWatch log groups, and their IAM execution roles.
3. **3. Detach manually added IAM policies, then destroy AgentCore Runtimes:** Because you manually attached `AmazonS3FullAccess` (or a custom S3 read policy) to `AmazonBedrockAgentCoreSDKRuntime-...` in Section 11, **detach that policy first** — otherwise `agentcore_runtime.destroy()` cannot delete the IAM role!
4. **4. Delete AgentCore Memories & S3 buckets:** Call `client.delete_memory_and_wait(memory_id)` for STM/LTM stores and `aws s3 rb s3://<bucket> --force` for CSV and toolkit buckets.
5. **5. Verify zero leftovers:** Re-run `00_check_account.ipynb` and confirm all six lists (`runtimes`, `memories`, `S3`, `Lambda`, `HTTP APIs`, `ECR`, `IAM`) are empty.

---

<a id="7-quick-self-check-questions"></a>

## 7. Quick Self-Check Questions

1. **In `travel_assistant.py`, why are `restaurant_agent` and `accommodation_agent` passed inside `tools=[restaurant_agent, accommodation_agent]` on `supervisor_agent`?**
   - **A.** So all three agents share a single merged system prompt and CSV file.
   - **B.** Using the **Agents as Tools** pattern, each specialist exposes only its `name` and `description` as a tool schema to `travel_supervisor`, keeping domain instructions and CSV `@tool` schemas cleanly isolated while allowing single- or multi-domain routing.
   - **C.** Because Strands forbids passing more than two `@tool` functions to a single `Agent`.
   - **D.** So each specialist runs in a separate AWS region.
   - **Answer:** **B** — Hierarchical `Agents as Tools` keeps prompts modular and prevents tool-schema confusion as domain tools grow.
2. **How does `direct_code_deploy` (Section 11) differ from `container` deployment (Section 10) on AgentCore Runtime?**
   - **A.** `direct_code_deploy` uses `uv` to package Python code and `requirements.txt` into a zip uploaded directly to S3 for a managed runtime (`PYTHON_3_12`), skipping Dockerfile generation, AWS CodeBuild, and Amazon ECR.
   - **B.** `direct_code_deploy` runs inside API Gateway without session microVMs.
   - **C.** `direct_code_deploy` embeds AWS credentials into browser JavaScript.
   - **D.** `direct_code_deploy` only supports synchronous single-turn prompts with no `runtimeSessionId`.
   - **Answer:** **A** — When you don't need custom OS packages or custom Dockerfiles, `direct_code_deploy` ships pure-Python/wheel updates faster and with fewer AWS resources.
3. **Why did `travel_assistant` fail to read `restaurant.csv` on its first console test right after `deploy_agentcore.py` finished, and what two steps fixed it?**
   - **A.** S3 CSV files must be base64-encoded first, and CodeBuild had to be restarted.
   - **B.** `S3_BUCKET` must be hardcoded in `requirements.txt`, and API Gateway needed CORS enabled.
   - **C.** The toolkit's auto-created execution role (`AmazonBedrockAgentCoreSDKRuntime-...`) grants Bedrock + Logs but **not S3**; attaching S3 read access to that execution role and starting a **fresh `sessionId`** (for fresh role credentials and clean chat history) fixed it.
   - **D.** Your laptop SSO profile lacked `InvokeAgentRuntime` permission.
   - **Answer:** **C** — Invocation succeeded (inbound caller IAM was fine), proving the failure was strictly on the outbound Runtime execution role.
4. **Why do web and mobile clients call `API Gateway → Lambda → AgentCore Runtime` instead of calling AgentCore Runtime directly?**
   - **A.** AgentCore Runtime only accepts `multipart/form-data` requests.
   - **B.** Lambda automatically caches all CSV files in browser `localStorage`.
   - **C.** API Gateway eliminates the 33-character minimum on `runtimeSessionId`.
   - **D.** `invoke_agent_runtime()` requires AWS SigV4 credentials (`bedrock-agentcore:InvokeAgentRuntime`), which must never live in client-side code; API Gateway exposes a public HTTPS endpoint while Lambda signs the call server-side with its IAM role.
   - **Answer:** **D** — Fronting AgentCore Runtime with API Gateway + Lambda keeps AWS credentials strictly on the server side.
5. **Even after raising `lambda_function.py`'s timeout to **2 minutes**, what hard synchronous timeout still governs `POST /invoke-agent`?**
   - **A.** S3's 5-second CSV read timeout.
   - **B.** **API Gateway HTTP API's hard 30-second integration timeout** — synchronous multi-agent runs exceeding 30 seconds will time out at API Gateway unless redesigned with streaming, WebSockets, or async polling.
   - **C.** UUIDv4 session IDs expire after 15 seconds.
   - **D.** Claude Sonnet 4.6 refuses requests taking longer than 3 seconds.
   - **Answer:** **B** — Never confuse Lambda's configurable timeout (up to 15 min) with API Gateway HTTP API's fixed 30-second ceiling.
6. **In `c3_hooks_demo.py`, in what order do Strands hook events fire when a user prompt triggers a single `@tool` call?**
   - **A.** `AgentInitializedEvent` (at `Agent()` creation) → `MessageAddedEvent` (user) → `MessageAddedEvent` (assistant `toolUse`) → `BeforeToolCallEvent` → `AfterToolCallEvent` → `MessageAddedEvent` (`toolResult`) → `MessageAddedEvent` (assistant final text).
   - **B.** `BeforeToolCallEvent` → `AgentInitializedEvent` → `AfterToolCallEvent`.
   - **C.** `MessageAddedEvent` fires only once at process exit.
   - **D.** `AgentInitializedEvent` fires again before every `@tool` call.
   - **Answer:** **A** — Understanding that `MessageAddedEvent` fires for `toolUse` and `toolResult` messages too explains why `on_message_added` checks `if msg["content"][0].get("text"):` before saving to memory!
7. **What is the difference between Short-Term Memory (`strategies=[]`) and Long-Term Memory (`SEMANTIC`, `USER_PREFERENCE`, `SUMMARY`) in AgentCore Memory?**
   - **A.** STM stores PNG images in S3, while LTM stores Python code in ECR.
   - **B.** STM works across all sessions forever, while LTM expires after 60 seconds.
   - **C.** STM synchronously stores verbatim `(text, role)` events scoped to **one `(actor_id, session_id)`** (`get_last_k_turns`), whereas LTM runs asynchronous background LLM extraction (~30–60s) into actor-scoped namespaces (`demo/{actorId}/...`) queried semantically across **all future sessions** via `retrieve_memories()`.
   - **D.** STM requires `HookProvider`, while LTM automatically edits Python source files.
   - **Answer:** **C** — STM solves mid-conversation restarts (`session_001` reloaded); LTM solves cross-session user memory (`session_003` days later).
8. **Why must you wait ~30–60 seconds after seeding conversations in `stm_ltm_example.ipynb` before testing Long-Term Memory in `session_003`?**
   - **A.** Because `create_event()` buffers messages on local disk for 60 seconds before uploading.
   - **B.** Because STM event writes are instantaneous, whereas LTM strategies (`fact_extractor`, `preference_tracker`, `session_summarizer`) run **asynchronously in the background** to extract and embed durable records without adding latency to live chat turns.
   - **C.** Because IAM roles rotate keys every 60 seconds.
   - **D.** Because `get_last_k_turns()` locks the memory store for 1 minute.
   - **Answer:** **B** — Asynchronous background LTM extraction keeps user-facing turn latency fast while building rich semantic memories behind the scenes.
9. **Why does `agentcore_runtime.destroy()` fail to delete the Section 11 IAM execution role if you run it immediately without preparation?**
   - **A.** Because `direct_code_deploy` runtimes can only be deleted by AWS Support.
   - **B.** Because `test_api.ipynb` holds an open TCP socket to ECR.
   - **C.** Because S3 CSV files lock IAM roles automatically.
   - **D.** Because you manually attached `AmazonS3FullAccess` (outside the starter toolkit) to the execution role; AWS IAM refuses to delete a role while extra attached policies remain, so you must detach manually added policies first.
   - **Answer:** **D** — Always detach manually added IAM policies before `destroy()`, and tear down resources in reverse dependency order (`API Gateway → Lambda → Runtime → Memory & S3 → 00_check_account.ipynb`).
10. **How does `CombinedMemoryHookProvider` avoid global variables when supporting multiple users and sessions?**
   - **A.** It reads `event.agent.state.get("actor_id")` and `event.agent.state.get("session_id")` passed via `Agent(..., state={"actor_id": ..., "session_id": ...})`.
   - **B.** It parses the user's name from `os.environ["AWS_PROFILE"]`.
   - **C.** It hardcodes `session_001` inside `MemoryClient`.
   - **D.** It stores `actor_id` inside the S3 bucket name.
   - **Answer:** **A** — `agent.state` carries per-request `actor_id` and `session_id` cleanly into every lifecycle hook callback.
