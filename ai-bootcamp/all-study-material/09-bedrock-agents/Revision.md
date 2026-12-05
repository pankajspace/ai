# Revision Notes: Amazon Bedrock & AgentCore (Serverless Apps to Memory-Enabled Agents)

A concept-first revision guide for `09-bedrock-agents` (by Shivank Agrawal, December 2026 edition). Covers two progressive stages of building on AWS: first, **serverless single-shot generative AI backends** using API Gateway, AWS Lambda, Amazon Bedrock (`Converse` and `InvokeModel`), and Amazon S3 (Sections 4–6); second, **autonomous single-agent, multi-agent, and memory-enabled systems** hosted on **Amazon Bedrock AgentCore** with the **Strands Agents SDK** (Sections 9–12).

---

## Index

1. [Big-Picture Architecture](#big-picture-architecture)
2. [1. Serverless AI Code Generator on Bedrock (Section 4)](#1-serverless-ai-code-generator-on-bedrock-section-4) (`section4_code_generation_guide.html`, `s04_code_generation/`)
3. [2. Serverless AI Meeting Notes Summariser (Section 5)](#2-serverless-ai-meeting-notes-summariser-section-5) (`section5_meeting_summary_guide.html`, `s05_meeting_summary/`)
4. [3. Serverless AI Image Generator with Style Transfer (Section 6)](#3-serverless-ai-image-generator-with-style-transfer-section-6) (`section6_image_generation_guide.html`, `s06_image_generation/`)
5. [4. Agent Fundamentals & the Shift to Bedrock AgentCore (Section 9)](#4-agent-fundamentals--the-shift-to-bedrock-agentcore-section-9) (`sections9-12_agents_teaching_guide.html`, `00_check_account.ipynb`, `concepts/`)
6. [5. Deploying a Single Agent on AgentCore Runtime (Section 10)](#5-deploying-a-single-agent-on-agentcore-runtime-section-10) (`s10_agentcore_runtime/`)
7. [6. Multi-Agent Travel Team & Public API Front Door (Section 11)](#6-multi-agent-travel-team--public-api-front-door-section-11) (`s11_travel_assistant/`)
8. [7. Short-Term & Long-Term Agent Memory with Hooks (Section 12)](#7-short-term--long-term-agent-memory-with-hooks-section-12) (`s12_memory/`)
9. [8. Cost Model, Operational Gotchas & Cleanup Order](#8-cost-model-operational-gotchas--cleanup-order)
10. [How All Building Blocks Connect](#how-all-building-blocks-connect)
11. [Quick Self-Check Questions](#quick-self-check-questions)

---

## Big-Picture Architecture

### Stage 1: Serverless Bedrock Applications (Sections 4–6)

```mermaid
flowchart LR
    C["Client (curl / Postman)"] --> APIGW["API Gateway HTTP API<br/>POST /code-generation<br/>POST /meeting-summary<br/>POST /image-generation"]
    APIGW --> L["AWS Lambda (Python)<br/>Parse JSON or multipart upload"]
    L -->|"Converse API (text)<br/>Claude Haiku 4.5"| BR1["Amazon Bedrock"]
    L -->|"InvokeModel API (base64)<br/>Stable Image Style Guide"| BR2["Amazon Bedrock"]
    S3R[("Amazon S3<br/>style-reference/style.jpg")] -.->|"Section 6 style input"| L
    L -->|"Save .py / .txt / .png"| S3O[("Amazon S3<br/>Output Bucket")]
    L -.-> CW["CloudWatch Logs"]
```

### Stage 2: Multi-Agent Runtime & Persistent Memory on AgentCore (Sections 9–12)

```mermaid
flowchart LR
    APP["Any Client App<br/>(Web / Mobile / test_api.ipynb)"] -->|"HTTPS POST /invoke-agent<br/>{prompt, sessionId}"| GW["API Gateway HTTP API<br/>(agent-core-api)"]
    GW --> LF["AWS Lambda<br/>(agent-core-course)<br/>Signs call via IAM role"]
    LF -->|"invoke_agent_runtime()<br/>runtimeSessionId >= 33 chars"| RT["AgentCore Runtime<br/>(1 isolated microVM per session)"]
    subgraph RT["AgentCore Runtime (Strands Agents)"]
        SUP["travel_supervisor"] -->|"Agent as Tool"| RA["restaurant_agent<br/>search_restaurants()"]
        SUP -->|"Agent as Tool"| AA["accommodation_agent<br/>search_hotels() · search_airbnbs()"]
    end
    RA & AA -->|"boto3 get_object()"| S3D[("Amazon S3<br/>restaurant.csv · hotel.csv · airbnb.csv")]
    SUP & RA & AA <-->|"us.anthropic.claude-sonnet-4-6"| BED["Amazon Bedrock"]
    MEM["AgentCore Memory (Section 12)<br/>STM Events + LTM Strategies"] <-->|"Strands HookProvider<br/>load on init · save on message"| SUP
    RT -.->|"OpenTelemetry spans"| CWO["CloudWatch GenAI Observability"]
```

---

## 1. Serverless AI Code Generator on Bedrock (Section 4)

**Reference files:** `bedrock-agents-notes/section4_code_generation_guide.html`, `bedrock-agents-code/s04_code_generation/s4_code_generation.py`, `test_event.json`

### Concept

A single-shot serverless pipeline turns an HTTPS request (`{"key": "python", "message": "implement binary search"}`) into a runnable `.py` file stored in Amazon S3 — with zero servers running when idle. Each of the five AWS services owns a single responsibility: **API Gateway** exposes the public HTTPS route (`POST /code-generation`), **Lambda** runs glue logic, **Bedrock** generates code with Claude Haiku 4.5, **S3** stores artifacts (`code-output/HHMMSS.py`), and **CloudWatch** records execution logs.

### Key Mental Models

1. **`Converse` API over provider-specific payloads:** `bedrock.converse(modelId=..., messages=[...], inferenceConfig={"maxTokens": 4096})` provides one unified request/response schema across all Bedrock chat models. Switching from Claude Haiku 4.5 to Llama or Amazon Nova requires changing only `MODEL_ID`, not the payload structure.
2. **Cross-Region Inference Profiles (`us.` prefix):** Newer Bedrock models (such as `us.anthropic.claude-haiku-4-5-20251001-v1:0`) cannot be called via bare foundation-model IDs for on-demand throughput; using the `us.` inference profile lets Bedrock route requests dynamically across US regions (`us-east-1`, `us-east-2`, `us-west-2`) with available capacity.
3. **Defensive output parsing:**
   1. **Content blocks:** `response["output"]["message"]["content"]` is a list of blocks that may include reasoning/thinking blocks alongside text blocks; filter explicitly with `"text" in block`.
   2. **Fence stripping:** Even when instructed *"No markdown fences"*, LLMs occasionally wrap code in ```` ```python ... ``` ````; stripping leading/trailing fences in Python keeps saved `.py` files syntactically valid.
4. **Client & Lambda configuration essentials:**
   1. Initialize `boto3.client("bedrock-runtime", config=Config(read_timeout=300, retries={"max_attempts": 3}))` **outside** `lambda_handler` so warm Lambda containers reuse TCP connections.
   2. Raise the Lambda timeout from the **3-second default** to **1 minute** — LLM generation routinely takes 3–10 seconds, causing silent 3-second task timeouts otherwise.
   3. Grant the Lambda execution role permissions for **Bedrock** (`InvokeModel`), **S3** (`PutObject`), and **CloudWatch Logs**.
5. **Custom Lambda Layers (Appendix A):** Modern Lambda Python runtimes already bundle a recent `boto3`, but whenever you need a newer SDK or third-party pure-Python package without containerizing, package it inside a `python/` directory (`pip install boto3 -t python && zip -r boto3_layer.zip python`) and attach it as a Lambda Layer. Note that packages with compiled C extensions (such as `numpy` or `pydantic-core`) must be built for Linux matching Lambda's CPU architecture (`x86_64` or `arm64`).

---

## 2. Serverless AI Meeting Notes Summariser (Section 5)

**Reference files:** `bedrock-agents-notes/section5_meeting_summary_guide.html`, `bedrock-agents-code/s05_meeting_summary/s5_meeting_summarization.py`, `Tesla_meeting.txt`, `s5_cleanup.sh`

### Concept

Real-world users upload files (`curl -F "document=@Tesla_meeting.txt"`) rather than hand-escaping multi-page transcripts into JSON strings. Section 5 extends the serverless Bedrock pattern to ingest **binary `multipart/form-data` uploads** without any external third-party parsing libraries, summarize transcripts into structured sections, and write UTF-8 `.txt` summaries to S3 (`summary-output/HHMMSS.txt`).

### Key Mental Models

1. **How `multipart/form-data` arrives inside Lambda:**
   1. API Gateway HTTP APIs base64-encode binary/multipart payloads and set `event["isBase64Encoded"] = True`.
   2. Header keys arrive in lowercase (`content-type`), carrying the multipart boundary string (e.g., `multipart/form-data; boundary=----X7a9`).
   3. Re-attaching `b"Content-Type: " + content_type.encode() + b"\r\n\r\n" + data` lets Python's built-in `email.message_from_bytes()` walk every MIME part (`msg.walk()`) and extract `text/plain` payloads cleanly — zero extra pip dependencies required in Lambda.
   4. Supporting raw `text/plain` bodies alongside `multipart/form-data` makes testing inside the Lambda console (`test_event.json`) effortless before wiring API Gateway.
2. **Structured summarization prompts:** Asking for explicit output sections (*Key updates*, *Decisions*, and *Action items with owner*) turns free-form dialogue (like the multi-topic `Tesla_meeting.txt` transcript) into predictable, scannable executive notes.

---

## 3. Serverless AI Image Generator with Style Transfer (Section 6)

**Reference files:** `bedrock-agents-notes/section6_image_generation_guide.html`, `bedrock-agents-code/s06_image_generation/s6_image_generation.py`, `s6_cleanup.sh`

### Concept

Non-chat modalities such as image generation do not use `converse()`; instead, they use `bedrock.invoke_model()` with model-specific JSON payloads and **base64-encoded binary images**. Given a text prompt (`"a cat running a marathon"`) and a reference style image in S3 (`style-reference/style.jpg`), Stability AI's **Stable Image Style Guide** renders a new PNG in that visual style and saves it to `output-images/HHMMSS.png`.

### Key Mental Models

1. **`Converse` vs. `InvokeModel`:**
   1. Use **`converse()`** for text/multimodal chat conversations (standard `messages` + `inferenceConfig` + tool schemas across models).
   2. Use **`invoke_model()`** for non-conversational foundation models — image generators, embedding models, and raw model-specific features — passing `body=json.dumps(payload)` and reading raw bytes from `response["body"].read()`.
2. **Model lifecycle & retirement (`Legacy` status):** Older Stability models like Stable Diffusion 3.5 Large transitioned to **Legacy** status on Bedrock (blocking accounts that had not called them in the prior 30 days). Using active models like `us.stability.stable-image-style-guide-v1:0` avoids legacy access errors while adding style-transfer control via a reference S3 image.
3. **End-to-end binary handling & safety checks:**
   1. **Input:** Read raw JPEG/PNG bytes from S3 (`get_object`) → `base64.b64encode(style_bytes).decode("utf-8")` into JSON.
   2. **Safety filter check:** Inspect `response_body.get("finish_reasons")` before indexing `images[0]`; if Stability's content filter blocks a prompt, return HTTP `400` with the reason rather than crashing with `KeyError`.
   3. **Output:** `base64.b64decode(response_body["images"][0])` back into raw bytes → `s3.put_object(..., ContentType="image/png")` so browsers open the S3 object directly as an image instead of downloading raw bytes.

---

## 4. Agent Fundamentals & the Shift to Bedrock AgentCore (Section 9)

**Reference files:** `bedrock-agents-notes/sections9-12_agents_teaching_guide.html` (Part 0 & Part A), `bedrock-agents-code/00_check_account.ipynb`, `concepts/c1_find_rows_demo.py`

### Concept

Sections 4–6 follow a **fixed developer-coded pipeline**: one prompt in, one generation out. An **AI agent** flips control to a reasoning loop (**Model + System Prompt + Tools + Loop**) where the LLM dynamically decides *which* tools to call, inspects their outputs, and repeats until it can answer the user's goal.

### Key Mental Models

1. **The four building blocks of a Strands agent:**
   1. **Model (`BedrockModel`):** The reasoning brain (explicitly pinned to `us.anthropic.claude-sonnet-4-6` so behavior never shifts silently when library defaults change).
   2. **System prompt:** Role, scope boundaries, and grounding rules (*"Never invent a listing that a tool did not return"*).
   3. **Tools (`@tool`):** Python functions exposed to the model solely via three things — **function name**, **type hints**, and **docstring** (`Args:` + description). The model never sees the function body; it emits a `toolUse` request, Strands executes the Python function, and returns a `toolResult`.
   4. **Agent loop:** Automatically alternates `LLM → tool execution → LLM` until the model produces a final text reply without requesting more tools.
2. **Why Bedrock Agents (Classic) was replaced by AgentCore:** Since **30 July 2026**, the console-driven *Bedrock Agents (Classic)* workflow has been closed to new AWS customers in favor of **Amazon Bedrock AgentCore**. Unlike Classic agents (which locked you into proprietary console action groups), **AgentCore is framework-agnostic infrastructure** that hosts code written in Strands, LangGraph, CrewAI, or custom Python.
3. **Tour of Amazon Bedrock AgentCore services:**
   1. **AgentCore Runtime:** Serverless microVM hosting per session (`GET /ping`, `POST /invocations` on port `8080`).
   2. **AgentCore Memory:** Managed short-term event storage and asynchronous long-term fact/preference/summary extraction.
   3. **AgentCore Gateway:** Turns REST APIs and Lambda functions into MCP tools with semantic tool search and auth.
   4. **AgentCore Identity:** Manages inbound caller auth (IAM / OAuth) and outbound API credentials safely outside prompts.
   5. **AgentCore Observability:** Built-in OpenTelemetry trace, span, latency, and token-usage dashboards in CloudWatch.
   6. **AgentCore Harness:** Console quick-start where AWS runs a managed agent loop with zero code — handy for rapid prototyping, whereas custom Python on Runtime is used when you need custom tools, S3/DB data, and versioned code.
4. **Five multi-agent collaboration patterns:**
   1. **Agents as Tools (Hierarchical):** A supervisor calls specialist agents wrapped as tools (used in Section 11).
   2. **Swarm (Peer-to-Peer Handoffs):** Specialists hand control directly to peers without a central boss.
   3. **Graph (Deterministic Workflow):** Explicit nodes and code-enforced edges for compliance-critical branching.
   4. **Sequential Pipeline:** Output of Agent A feeds Agent B in a fixed assembly line.
   5. **Parallel Fan-Out / Synthesizer:** Independent specialists run concurrently and merge results.

---

## 5. Deploying a Single Agent on AgentCore Runtime (Section 10)

**Reference files:** `bedrock-agents-code/s10_agentcore_runtime/strands_claude_local.py`, `strands_claude.py`, `s10_agentcore_runtime.ipynb`, `requirements.txt`

### Concept

Always verify agent logic locally first (`strands_claude_local.py`), then wrap the exact same `Agent` in a 3-line `BedrockAgentCoreApp` web server (`strands_claude.py`) and deploy it to **AgentCore Runtime**, where every conversation session receives its own hardware-isolated **microVM**.

```mermaid
flowchart LR
    DEV["Laptop (VS Code)<br/>configure() + launch()"] -->|"uploads source.zip"| CB["AWS CodeBuild<br/>Builds ARM64 image (no local Docker)"]
    CB -->|"pushes image"| ECR["Amazon ECR"]
    ECR --> RT["AgentCore Runtime<br/>Endpoint: DEFAULT -> Version N"]
    CALLER["Caller (Toolkit or boto3)<br/>invoke_agent_runtime()"] -->|"runtimeSessionId"| VM1["Session A microVM<br/>port 8080 (/ping, /invocations)"]
    CALLER -->|"different runtimeSessionId"| VM2["Session B microVM<br/>isolated RAM & state"]
```

### Key Mental Models

1. **Local-to-Cloud diff is only 3 lines:**
   1. `from bedrock_agentcore.runtime import BedrockAgentCoreApp`
   2. `app = BedrockAgentCoreApp()`
   3. Decorate the handler with `@app.entrypoint` and end with `app.run()` (which serves `GET /ping` and `POST /invocations` on port `8080`). Notice `AWS_PROFILE` is **removed** in `strands_claude.py` because inside AWS the microVM authenticates automatically via its **IAM execution role**.
2. **Two separate IAM permission boundaries ("Who may do what?"):**
   1. **Caller permission (inbound):** Who is allowed to call `bedrock-agentcore:InvokeAgentRuntime` (your laptop SSO profile during dev; the front-door Lambda role in production).
   2. **Execution role permission (outbound):** What the agent itself is allowed to touch *inside* AWS (`AmazonBedrockAgentCoreSDKRuntime-...`). By default, the starter toolkit grants Bedrock model invocation + CloudWatch Logs + ECR pull — **nothing else** (which is why S3 access fails until explicitly granted in Section 11!).
3. **Container deployment (`configure()` → `launch()`):**
   1. `configure()` creates **zero AWS resources** — it writes `.bedrock_agentcore.yaml`, `Dockerfile`, and `.dockerignore` locally.
   2. `launch()` zips the folder to S3, triggers **AWS CodeBuild** to build an ARM64 Docker image in the cloud (no Docker Desktop needed on your laptop), pushes to **ECR**, and starts the AgentCore Runtime + `DEFAULT` endpoint.
4. **Session = Isolated MicroVM:**
   1. Every `runtimeSessionId` (must be **at least 33 characters**, e.g., a 36-char UUID) maps to its own isolated microVM holding `agent.messages` in RAM.
   2. **Same session ID** → hits the same warm microVM → remembers earlier turns.
   3. **New session ID** → spins up a brand-new microVM (cold start) → blank memory.
   4. **`stop_runtime_session()` or idle timeout** → destroys the microVM and wipes RAM state permanently.
5. **Lifecycle timeouts & immutable versions:**
   1. `idleRuntimeSessionTimeout` (default 900 s / 15 min, configurable down to 60 s) shuts down idle microVMs sooner to save memory charges; `maxLifetime` caps total session duration (up to **8 hours** / 28,800 s).
   2. Updating runtime configuration (`update_agent_runtime`) creates a new **immutable Version** (`Version 1 → Version 2`), and the `DEFAULT` endpoint automatically shifts traffic to the latest ready version.

---

## 6. Multi-Agent Travel Team & Public API Front Door (Section 11)

**Reference files:** `bedrock-agents-code/s11_travel_assistant/travel_assistant.py`, `deploy_agentcore.py`, `lambda_function.py`, `test_api.ipynb`, `data/{restaurant,hotel,airbnb}.csv`

### Concept

Section 11 scales from one demo agent to a **3-agent production topology**: a `travel_supervisor` coordinating two domain specialists (`restaurant_agent` and `accommodation_agent`) backed by live S3 CSV datasets, deployed with **Direct Code Deploy**, and exposed safely to unauthenticated web/mobile clients via **API Gateway + AWS Lambda**.

### Key Mental Models

1. **Agents as Tools (`tools=[restaurant_agent, accommodation_agent]`):**
   1. Each specialist `Agent` defines a crisp `name` (becomes the tool name the supervisor sees), `description` (tells the supervisor *when* to route to it), focused `system_prompt`, and only its own domain `@tool` functions (`search_restaurants`, `search_hotels`, `search_airbnbs`).
   2. When a user asks a compound question (*"Fancy restaurants in Austin and a pet-friendly Airbnb there?"*), `travel_supervisor` invokes **both** specialist agents and synthesizes one grounded reply without ever mixing all tools into a single bloated prompt.
2. **Container Deploy vs. Direct Code Deploy:**
   1. **Section 10 (`container`, default):** Builds an ARM64 Docker image via CodeBuild + ECR (~3–6 min). Best when you need OS-level packages, custom system binaries, or custom Dockerfiles.
   2. **Section 11 (`direct_code_deploy`):** Uses `uv` locally to package Python dependencies into `deployment.zip` and uploads straight to S3 with `runtime_type="PYTHON_3_12"` — **no Docker, no CodeBuild, no ECR**, faster updates.
   3. **Passing config cleanly:** `env_vars={"S3_BUCKET": S3_BUCKET}` in `launch()` injects environment variables into the runtime microVM so bucket names are never hardcoded inside `travel_assistant.py`.
3. **Why put API Gateway + Lambda in front of AgentCore Runtime?**
   1. Browser and mobile apps **must never hold AWS credentials**.
   2. API Gateway provides a standard public `POST /invoke-agent` HTTPS URL; the thin Lambda (`lambda_function.py`) validates `prompt`, generates or forwards the 36-char `sessionId` (`uuid.uuid4()`), signs `invoke_agent_runtime()` using its IAM role (`bedrock-agentcore:InvokeAgentRuntime` scoped strictly to that runtime ARN), and returns `{"response": ..., "sessionId": ...}`.
4. **Critical production timeout mismatch (API Gateway vs. Lambda):**
   1. Even if you raise the Lambda timeout to **2 minutes**, **API Gateway HTTP APIs enforce a hard 30-second integration timeout**. Multi-agent queries taking 10–25 seconds succeed synchronously, while workflows exceeding 30 seconds require response streaming, WebSockets, or async job polling.

---

## 7. Short-Term & Long-Term Agent Memory with Hooks (Section 12)

**Reference files:** `bedrock-agents-code/concepts/c2_agent_forgets.py`, `concepts/c3_hooks_demo.py`, `bedrock-agents-code/s12_memory/stm_example.ipynb`, `stm_ltm_example.ipynb`

### Concept

AgentCore Runtime keeps conversation state in RAM only while a single session's microVM stays alive. **Amazon Bedrock AgentCore Memory** decouples memory from compute: **Short-Term Memory (STM)** persists raw turn-by-turn events so restarted agents resume seamlessly, while **Long-Term Memory (LTM)** runs background LLM extraction strategies to distill durable user facts, preferences, and session summaries across *all* future sessions.

```mermaid
flowchart TD
    MSG["User / Assistant Message"] -->|"Hook: MessageAddedEvent"| CE["MemoryClient.create_event()<br/>(actor_id, session_id, messages)"]
    CE --> STM[("Short-Term Memory (Events)<br/>Saved instantly · expires in 7 days")]
    STM -->|"Strategies = [] (STM only)"| GLK["get_last_k_turns(k=5)<br/>Replays recent chat in SAME session"]
    STM -->|"Async background LLM extraction"| STRAT["LTM Strategies"]
    STRAT --> SEM["SEMANTIC (fact_extractor)<br/>Namespace: demo/{actorId}/facts"]
    STRAT --> PREF["USER_PREFERENCE (preference_tracker)<br/>Namespace: demo/{actorId}/preferences"]
    STRAT --> SUMM["SUMMARY (session_summarizer)<br/>Namespace: demo/{actorId}/{sessionId}"]
    SEM & PREF & SUMM -->|"retrieve_memories(query, top_k)"| INIT["Hook: AgentInitializedEvent<br/>Injects LTM + STM into system_prompt"]
```

### Key Mental Models

1. **Why Strands `HookProvider` beats manual wrapper code:**
   1. Instead of cluttering business logic around every `agent(prompt)` call, a `HookProvider` registers event callbacks (`register_hooks`) directly on the agent lifecycle:
      - `AgentInitializedEvent` → fires once when `Agent(...)` is instantiated → loads recent STM turns (`get_last_k_turns`) and relevant LTM records (`retrieve_memories`) into `event.agent.system_prompt`.
      - `MessageAddedEvent` → fires automatically whenever a user or assistant message is appended → persists text messages via `memory_client.create_event(...)`.
      - `BeforeToolCallEvent` / `AfterToolCallEvent` → inspect, log, or guard tool invocations (`c3_hooks_demo.py`).
   2. Identity travels cleanly inside `agent.state = {"actor_id": ..., "session_id": ...}` rather than global variables.
2. **Actor → Session → Event data hierarchy:**
   1. **`actor_id`:** *Who* is talking (e.g., `student_user_01`) — isolates users from one another.
   2. **`session_id`:** *Which* conversation thread (e.g., `session_001` vs. `session_002`).
   3. **`event`:** Raw `(text, role)` message pairs stored immediately in STM and auto-expired after `event_expiry_days` (e.g., 7 days, up to 365).
3. **Short-Term Memory vs. Long-Term Memory:**
   1. **STM (`strategies=[]`):** Synchronous, exact verbatim replay scoped to **one `(actor_id, session_id)`**. Solves microVM restarts or app reloads mid-conversation, but a new session (`session_003`) starts blank.
   2. **LTM (`strategies=[SEMANTIC, USER_PREFERENCE, SUMMARY]`):** Asynchronous background extraction (~30–60 seconds after `create_event`) writing compact JSON/text records into **templated namespaces** (`demo/{actorId}/facts`, `demo/{actorId}/preferences`, `demo/{actorId}/{sessionId}`).
   3. **Semantic retrieval (`retrieve_memories`):** Rather than stuffing hundreds of historical facts into every prompt, LTM embeds extracted records so the agent searches by meaning (`query="food preferences"`, `top_k=3`) and injects only relevant memories into `session_003`.

---

## 8. Cost Model, Operational Gotchas & Cleanup Order

### Consumption Pricing Mental Model (`us-west-2`)

1. **AgentCore Runtime (billed per second per active microVM):**
   1. **vCPU (\$0.1276 / vCPU-hour):** Charged **only during active processing** — while waiting on Bedrock network I/O or sitting idle between user messages, vCPU cost is **\$0**.
   2. **Memory (\$0.0127 / GB-hour):** Charged **for the entire lifetime of the warm microVM** until `idleRuntimeSessionTimeout` expires or `stop_runtime_session()` is called. Lowering idle timeout (e.g., from 900 s to 60–120 s in dev) directly reduces idle memory spend.
2. **AgentCore Memory:** Billed per event written (`create_event`), per LTM record extracted/stored by background strategies, and per semantic search (`retrieve_memories`). Saving once per turn instead of per token and bounding `top_k` keeps memory bills tiny.

### Top Operational Gotchas & Fixes

1. **SSO token expired (`Token has expired`):** Run `aws sso login --profile bedrock-course` in the terminal and re-run the cell.
2. **Notebook `!python ... '{"prompt": "..."}'` syntax breakage:** Jupyter/IPython interpolates `{...}` braces as Python format variables in `!` shell lines; always invoke local scripts from notebooks via `subprocess.run([sys.executable, ...])`.
3. **Toolkit streaming return shape:** `agentcore_runtime.invoke()` returns streamed chunks as a `list[str]` in `response["response"]` — join them with `"".join(...)`, whereas `boto3`'s `invoke_agent_runtime()` returns a `StreamingBody` read via `.read()`.
4. **`strands-agents-tools` `calculator` removal:** Removed in v0.9.0; writing a 15-line typed `@tool def calculator(...)` avoids extra dependency breakage and demonstrates schema generation clearly.
5. **IAM propagation & warm session caching:** After attaching `AmazonS3FullAccess` (or a least-privilege bucket policy) to an AgentCore execution role, wait a few seconds and start a **fresh `sessionId`** in the console Test pane so the microVM picks up fresh role credentials and clean conversation context.
6. **`destroy()` fails to delete an IAM execution role:** If you manually attached extra policies (like `AmazonS3FullAccess`) outside the starter toolkit, detach those policies first before running `destroy()`, otherwise IAM refuses to delete a role that still has attached policies.

### Safe Teardown Order (Reverse Dependency)

1. **Public entrypoints first:** Delete API Gateway HTTP APIs (`agent-core-api`, Section 4–6 APIs) so nothing can invoke downstream resources publicly.
2. **Front-door compute:** Delete Lambda functions (`agent-core-course`, Section 4–6 Lambdas), their CloudWatch log groups, and their IAM roles.
3. **AgentCore Runtimes:** Detach any manually added IAM policies, then run `agentcore_runtime.destroy()` (removes the runtime, `DEFAULT` endpoint, ECR repo/CodeBuild project or S3 deployment zips, and toolkit roles).
4. **AgentCore Memories & S3 Buckets:** Call `client.delete_memory_and_wait(memory_id)` for STM/LTM resources and `aws s3 rb s3://<bucket> --force` for data/output buckets.
5. **Verify:** Re-run `00_check_account.ipynb` to confirm zero leftover resources remain.

---

## How All Building Blocks Connect

1. **Foundation — Serverless Bedrock Invocations (Sections 4–6):** You start with stateless HTTP-to-Lambda functions calling Bedrock directly (`converse()` for text/code generation and multipart meeting summaries, `invoke_model()` for base64 image style transfer) and persisting outputs in S3. Here, **your Python code hardcodes every step**.
2. **Reasoning Loop — Strands Agents (Section 9):** Next, you replace hardcoded `if/else` steps with an **Agent loop** (`Model + System Prompt + @tool + Loop`) so Claude Sonnet 4.6 dynamically chooses tools based on function names, type hints, and docstrings.
3. **Managed Agent Compute — AgentCore Runtime (Section 10):** Wrapping that Strands agent in `BedrockAgentCoreApp` (`@app.entrypoint`) moves execution from your laptop into hardware-isolated cloud **microVMs** keyed by `runtimeSessionId`, complete with zero-idle-CPU billing, immutable versioning, and automatic OpenTelemetry traces.
4. **Scale & Public Access — Multi-Agent + API Front Door (Section 11):** Complex domains split cleanly via **Agents as Tools** (`travel_supervisor` → `restaurant_agent` + `accommodation_agent` reading S3 CSVs), deployed frictionlessly with `direct_code_deploy` and exposed safely to credential-free web/mobile apps behind **API Gateway + Lambda** (reusing the exact serverless front-door pattern learned in Sections 4–6!).
5. **Cross-Session Continuity — AgentCore Memory + Hooks (Section 12):** Finally, attaching a Strands `HookProvider` (`AgentInitializedEvent` + `MessageAddedEvent`) backed by **AgentCore Memory** ensures conversations survive microVM shutdowns via **STM** (`get_last_k_turns`) while distilling lasting user facts, preferences, and summaries across sessions via **LTM** (`retrieve_memories`).

---

## Quick Self-Check Questions

1. **When should you call Bedrock's `converse()` API vs. `invoke_model()`?**
   Use `converse()` for chat and text/multimodal reasoning models (like Claude Haiku 4.5 or Sonnet 4.6) because it provides a unified message, system-prompt, and tool-calling interface across model providers. Use `invoke_model()` for non-chat models such as image generators (Stability AI Style Guide) or embedding models that require model-specific JSON payloads and base64 binary outputs.

2. **How does Section 5's Lambda parse a `multipart/form-data` file upload without installing external packages like `python-multipart`?**
   API Gateway passes the base64-encoded body and lowercase `content-type` header (containing the MIME boundary). The Lambda base64-decodes the body, prepends `Content-Type: <header>\r\n\r\n`, and parses it with Python's standard-library `email.message_from_bytes()`, walking the MIME parts to extract `text/plain` content.

3. **What are the two distinct IAM permission boundaries when calling an agent on AgentCore Runtime, and how did Section 11 expose the difference?**
   First, the **caller** (your laptop SSO profile or the front-door Lambda's role) needs `bedrock-agentcore:InvokeAgentRuntime` to invoke the endpoint. Second, the **AgentCore execution role** (`AmazonBedrockAgentCoreSDKRuntime-...`) governs what the agent code inside the microVM can access in AWS. In Section 11, invoking the agent succeeded (caller permission OK), while `s3_client.get_object()` failed inside `find_rows()` until S3 read access was attached to the runtime's execution role.

4. **What is the difference between `container` deployment (Section 10) and `direct_code_deploy` (Section 11) in AgentCore Runtime?**
   `container` zips your folder and uses AWS CodeBuild to build an ARM64 Docker image stored in ECR (~3–6 minutes, ideal when custom Dockerfiles or system packages are needed). `direct_code_deploy` packages your Python files and `requirements.txt` via `uv` into a zip uploaded directly to S3 for a managed Python runtime (e.g., `PYTHON_3_12`) — requiring no Docker, CodeBuild, or ECR.

5. **How does `runtimeSessionId` control state and isolation in AgentCore Runtime, and why do you still need AgentCore Memory?**
   Each unique `runtimeSessionId` (minimum 33 characters) routes to its own isolated microVM keeping `agent.messages` in RAM. Sending the same ID continues the chat; sending a new ID starts a blank microVM. However, once a session stops or hits `idleRuntimeSessionTimeout`, that microVM and its RAM are destroyed — **AgentCore Memory** persists raw turns (STM) across restarts and extracts cross-session user facts/preferences (LTM).

6. **Why do web and mobile apps call `API Gateway → Lambda → AgentCore Runtime` instead of calling AgentCore Runtime directly?**
   Calling `invoke_agent_runtime` requires AWS SigV4 credentials, which must never be embedded in client-side browser or mobile code. API Gateway provides a public HTTPS endpoint while the server-side Lambda authenticates securely via its IAM execution role.

7. **How does AgentCore Runtime bill for CPU vs. memory while a session sits idle waiting for a user's next message?**
   vCPU is billed **only when code is actively executing** (\$0 during idle waits or while awaiting Bedrock responses), whereas **memory is billed for the entire duration the warm microVM stays alive** until `idleRuntimeSessionTimeout` or explicit session termination.

8. **In AgentCore Memory, how do Short-Term Memory (`strategies=[]`) and Long-Term Memory (`SEMANTIC`, `USER_PREFERENCE`, `SUMMARY`) complement each other inside a Strands `HookProvider`?**
   On `MessageAddedEvent`, `create_event()` immediately stores raw conversation turns in STM. Within the same session, `get_last_k_turns()` replays exact recent context after a restart. In the background, LTM strategies asynchronously extract durable facts, preferences, and summaries into actor-scoped namespaces (`demo/{actorId}/...`), allowing `AgentInitializedEvent` in a brand-new session to run semantic search (`retrieve_memories()`) and personalize responses without replaying old transcripts.
