<!--
Source: 25-bedrock-agents-04-agentcore-runtime.html
Title: 25.4 AgentCore Fundamentals & Single-Agent Runtime (Sections 9–10) | AI Study | TechToday
Description: Strands Agents fundamentals, why Bedrock Agents Classic closed in favor of Amazon Bedrock AgentCore, 3-line BedrockAgentCoreApp cloud deployment via CodeBuild ARM64, dual IAM boundaries, session microVMs, immutable versions, and pricing.
-->

# 25.4 AgentCore Fundamentals & Single-Agent Runtime — Conceptual Revision Guide

A concept-first revision guide for **Sections 9 & 10** of `09-bedrock-agents` (`sections9-12_agents_teaching_guide.html` Parts 0–B, `00_check_account.ipynb`, `s10_agentcore_runtime/`). Bridges the transition from fixed serverless pipelines to **autonomous Strands Agents** (`Model + System Prompt + @tool + Loop`), maps the **6-service Amazon Bedrock AgentCore** platform, and deploys a local Strands agent onto **AgentCore Runtime** hardware-isolated session **microVMs**.

## Table of Contents

1. [Agent Fundamentals & Why AgentCore Replaced Classic Agents (Section 9)](#1-agent-fundamentals-why-agentcore-replaced-classic-agents-section-9)
2. [Laptop Setup, AWS SSO Auth & Read-Only Account Audit (Part 0)](#2-laptop-setup-aws-sso-auth-read-only-account-audit-part-0)
3. [3-Line Cloud Adaptation & Container Deployment to AgentCore Runtime](#3-3-line-cloud-adaptation-container-deployment-to-agentcore-runtime)
4. [Session MicroVMs, Lifecycle Versions, Pricing & Teardown](#4-session-microvms-lifecycle-versions-pricing-teardown)
5. [Quick Self-Check Questions](#5-quick-self-check-questions)

---

<a id="1-agent-fundamentals-why-agentcore-replaced-classic-agents-section-9"></a>

## 1. Agent Fundamentals & Why AgentCore Replaced Classic Agents (Section 9)

**Reference files:** `bedrock-agents-notes/sections9-12_agents_teaching_guide.html` (Part 0 & Part A), `bedrock-agents-code/00_check_account.ipynb`

<!-- diagram:m25d-d1 -->
**Figure 1: The Strands Agent Reasoning Loop vs. Fixed Pipelines — AGENTIC CONTROL LOOP**

*Instead of hardcoding a fixed sequence of Python steps, Strands exposes typed @tool schemas to Claude Sonnet 4.6 and loops automatically between model reasoning and local/cloud tool execution until the goal is satisfied.*

```mermaid
flowchart LR
    S0["1. User Goal: Natural-language · multi-step query"]
    S1["2. BedrockModel: Claude Sonnet 4.6 · Reads system_prompt"]
    S2["3. toolUse Dispatch: Emits toolUse JSON · Strands runs Python"]
    S3["4. Final Synthesis: Loops until zero · more tools needed"]
    S0 -->|"prompt"| S1
    S1 -->|"toolUse"| S2
    S2 -->|"toolResult + loop"| S3
```
<!-- /diagram:m25d-d1 -->

### Four Building Blocks of Every Strands Agent

1. **Model (`BedrockModel(model_id="us.anthropic.claude-sonnet-4-6")`):** Always pin the model ID explicitly (using the `us.` Cross-Region Inference Profile) so agent behavior never shifts silently if SDK defaults change.
2. **System Prompt:** Defines persona, scope boundaries, and grounding rules (*"Never invent a listing that a tool did not return"*).
3. **Tools (`@tool` decorator):** How does the LLM know a Python function exists? Strands inspects **only three things**:
   1. **Function name** (`calculator`).
   2. **Type hints** (`a: float, operator: str, b: float -> float`).
   3. **Docstring + `Args:` descriptions** — the model **never** sees the Python `if/else` body! Clear docstrings directly govern tool-calling accuracy.
4. **Agent Loop:** `agent(prompt)` automatically alternates `LLM → tool execution → LLM` until the model emits a plain-text answer.

### Why Bedrock Agents (Classic) Closed & Tour of Amazon Bedrock AgentCore

1. **30 July 2026 Classic cutoff:** AWS closed console-based *Bedrock Agents (Classic)* to new customers on 30 July 2026 in favor of **Amazon Bedrock AgentCore**. Classic agents locked teams into console-defined action groups and OpenAPI wiring; **AgentCore is framework-agnostic cloud infrastructure** that runs Strands, LangGraph, CrewAI, or custom Python unchanged.
2. **Six services inside Amazon Bedrock AgentCore:**
   1. **AgentCore Runtime:** Serverless, per-session hardware-isolated **microVM** hosting (`GET /ping`, `POST /invocations` on port `8080`).
   2. **AgentCore Memory:** Managed Short-Term event logs + asynchronous Long-Term fact, preference, and summary extraction.
   3. **AgentCore Gateway:** Exposes REST APIs and Lambda functions as **MCP tools** with built-in auth and semantic tool discovery.
   4. **AgentCore Identity:** Handles inbound caller auth (IAM / OAuth) and outbound third-party API secrets safely outside prompts.
   5. **AgentCore Observability:** Automatic **OpenTelemetry** traces, spans, latency breakdowns, and token dashboards in CloudWatch.
   6. **AgentCore Harness:** Zero-code console managed agent loop for instant experiments (whereas Runtime hosts custom versioned Python).
3. **Five Multi-Agent Collaboration Patterns:**
   1. **Agents as Tools (Hierarchical):** Supervisor calls domain specialists wrapped as tools (built in Guide 05).
   2. **Swarm:** Peer-to-peer handoffs between specialists without a central supervisor.
   3. **Graph:** Deterministic code-enforced edges and conditional branches for strict compliance workflows.
   4. **Sequential Pipeline:** Fixed assembly line (`Agent A → Agent B → Agent C`).
   5. **Parallel Fan-Out / Synthesizer:** Concurrent specialist execution merged by an aggregator.

---

<a id="2-laptop-setup-aws-sso-auth-read-only-account-audit-part-0"></a>

## 2. Laptop Setup, AWS SSO Auth & Read-Only Account Audit (Part 0)

### Key Mental Models

1. **Local `.venv` + `uv` workflow:** Keep laptop packages (`strands-agents`, `bedrock-agentcore`, `bedrock-agentcore-starter-toolkit`, `boto3`, `ddgs`) isolated in `.venv` so notebook kernels and deployment packagers resolve identical versions.
2. **AWS SSO Profile vs. IAM Access Keys:** Configure a named profile (`bedrock-course` in `us-west-2`) and call `os.environ.setdefault("AWS_PROFILE", "bedrock-course")` **before** importing/initializing `boto3` on your laptop. When an SSO session expires (`Token has expired`), run `aws sso login --profile bedrock-course`.
3. **Jupyter shell brace trap (`!python ... '{"prompt": ...}'`):** Never pass JSON strings inside `!` Jupyter shell lines — IPython treats `{...}` as Python string-formatting variables and mangles the JSON! Always invoke local CLI scripts via `subprocess.run([sys.executable, "strands_claude_local.py", payload])`.
4. **Why `calculator` is custom-written:** `strands-agents-tools` removed `calculator` in v0.9.0; writing a 15-line `@tool def calculator(...)` avoids fragile extra dependencies while demonstrating typed parameter schemas.

### Code Reference

**Read-Only AWS Resource Audit & Local Strands Agent** (`bedrock-agents-code/00_check_account.ipynb · s10_agentcore_runtime/strands_claude_local.py`)

```python
# --- 1. Read-only account audit (00_check_account.ipynb: run before & after labs) ---
import os, boto3

os.environ.setdefault("AWS_PROFILE", "bedrock-course")
os.environ.setdefault("AWS_REGION", "us-west-2")
REGION = "us-west-2"

ac = boto3.client("bedrock-agentcore-control", region_name=REGION)
print("AgentCore runtimes :", [r["agentRuntimeName"] for r in ac.list_agent_runtimes()["agentRuntimes"]])
print("AgentCore memories :", [m["id"] for m in ac.list_memories()["memories"]])


# --- 2. Local verification first (strands_claude_local.py: runs on laptop, zero AgentCore code) ---
from strands import Agent, tool
from strands.models import BedrockModel


@tool
def weather() -> str:
    """Get the current weather."""
    return "very hot and UV levels are around 11"


@tool
def calculator(a: float, operator: str, b: float) -> float:
    """Do exact maths on two numbers.

    Args:
        a: The first number.
        operator: One of "+", "-", "*" or "/".
        b: The second number.
    """
    ops = {"+": a + b, "-": a - b, "*": a * b, "/": a / b}
    if operator not in ops:
        raise ValueError(f"Unknown operator: {operator}")
    return ops[operator]


agent = Agent(
    model=BedrockModel(model_id="us.anthropic.claude-sonnet-4-6"),
    tools=[calculator, weather],
    system_prompt="You are a helpful assistant. You can help with math calculations, and tell the weather",
)
```

**Usage & Sample Output:**

```text
# Account check before starting:
AgentCore runtimes : []
AgentCore memories : []

# Local test from notebook via subprocess.run([sys.executable, "strands_claude_local.py", payload]):
Tool #1: weather
The weather right now is very hot with UV levels around 11 — skip the jacket and wear sunscreen!
```

---

<a id="3-3-line-cloud-adaptation-container-deployment-to-agentcore-runtime"></a>

## 3. 3-Line Cloud Adaptation & Container Deployment to AgentCore Runtime

**Reference files:** `bedrock-agents-code/s10_agentcore_runtime/strands_claude.py`, `s10_agentcore_runtime.ipynb`, `requirements.txt`

<!-- diagram:m25d-d2 -->
**Figure 2: CodeBuild ARM64 Deployment, Dual IAM Boundaries & Session MicroVMs — SECTION 10 RUNTIME TOPOLOGY**

*configure() writes local YAML/Dockerfile metadata; launch() builds an ARM64 container in AWS CodeBuild, pushes to ECR, and serves each 33+ char runtimeSessionId inside its own hardware-isolated microVM.*

```mermaid
flowchart LR
    S0["1. configure(): Zero AWS changes · Writes local YAML"]
    S1["2. launch(): Zips source -> S3 · CodeBuild ARM64"]
    S2["3. Runtime Control: Endpoint: DEFAULT · Inbound IAM vs"]
    S3["4. Session A VM: sessionId #1 (>=33) · Port 8080 /ping &"]
    S4["5. Session B VM: sessionId #2 (>=33) · Hardware-isolated"]
    S0 -->|"YAML"| S1
    S1 -->|"ECR Image"| S2
    S2 -->|"Session #1"| S3
    S3 -->|"Isolated"| S4
```
<!-- /diagram:m25d-d2 -->

### Key Mental Models

1. **Only 3 lines change from `strands_claude_local.py` to `strands_claude.py`:**
   1. `from bedrock_agentcore.runtime import BedrockAgentCoreApp`
   2. `app = BedrockAgentCoreApp()`
   3. `@app.entrypoint` on the handler function + `app.run()` under `if __name__ == "__main__":` (exposing `GET /ping` health checks and `POST /invocations` on port `8080`). Notice `AWS_PROFILE` is **deleted** because inside AWS the microVM authenticates via its **IAM execution role**.
2. **Two Separate IAM Permission Questions ("Who May Do What?"):**
   1. **Inbound Caller Permission:** Who may call `bedrock-agentcore:InvokeAgentRuntime`? (Your laptop SSO profile during notebook testing; a front-door Lambda role in Guide 05).
   2. **Outbound Execution Role Permission:** What AWS services may the code *inside* the microVM call (`AmazonBedrockAgentCoreSDKRuntime-...`)? By default, `auto_create_execution_role=True` grants Bedrock model invocation + CloudWatch Logs + ECR pull — **nothing else**.
3. **Toolkit `invoke()` vs. `boto3` `invoke_agent_runtime()`:** The starter toolkit's `agentcore_runtime.invoke()` streams chunks back as a `list[str]` (`"".join(resp["response"])`), whereas production apps use `boto3.client("bedrock-agentcore").invoke_agent_runtime()`, reading raw bytes from `resp["response"].read()`.

### Code Reference

**Cloud-Ready AgentCore Entrypoint** (`bedrock-agents-code/s10_agentcore_runtime/strands_claude.py`)

```python
from strands import Agent, tool
from strands.models import BedrockModel
from bedrock_agentcore.runtime import BedrockAgentCoreApp   # NEW (1): HTTP server wrapper

app = BedrockAgentCoreApp()                                  # NEW (2): GET /ping + POST /invocations :8080


@tool
def weather() -> str:
    """Get the current weather."""
    return "very hot and UV levels are around 11"


@tool
def calculator(a: float, operator: str, b: float) -> float:
    """Do exact maths on two numbers (operator: +, -, *, /)."""
    ops = {"+": a + b, "-": a - b, "*": a * b, "/": a / b}
    if operator not in ops:
        raise ValueError(f"Unknown operator: {operator}")
    return ops[operator]


# No AWS_PROFILE here: inside AgentCore microVMs, credentials come from the IAM execution role
agent = Agent(
    model=BedrockModel(model_id="us.anthropic.claude-sonnet-4-6"),
    tools=[calculator, weather],
    system_prompt="You are a helpful assistant. You can help with math calculations, and tell the weather",
)


@app.entrypoint                                              # NEW (3): invoked per POST /invocations
def strands_agent_bedrock(payload: dict) -> str:
    user_input = payload.get("prompt")
    response = agent(user_input)
    return response.message["content"][0]["text"]


if __name__ == "__main__":
    app.run()
```

**Usage & Sample Output:**

```text
# Deployed via bedrock_agentcore_starter_toolkit.Runtime:
# configure() -> writes .bedrock_agentcore.yaml + Dockerfile locally
# launch()    -> CodeBuild builds ARM64 image -> ECR -> AgentCore Runtime READY
```

---

<a id="4-session-microvms-lifecycle-versions-pricing-teardown"></a>

## 4. Session MicroVMs, Lifecycle Versions, Pricing & Teardown

### Session Isolation & Lifecycle Mechanics

1. **`runtimeSessionId` (minimum 33 characters, e.g. 35-char string or 36-char UUID):** Maps 1:1 to a dedicated microVM keeping `agent.messages` in RAM.
2. **Same `sessionId` (`SESSION_A`):** Hits the same warm microVM — remembers *"what calculation did you just do?"* (`66 * 6 = 396`).
3. **Different `sessionId` (`SESSION_B`):** Boots a separate blank microVM — zero cross-user memory leakage.
4. **`stop_runtime_session()` or idle timeout:** Terminates the microVM immediately and wipes RAM state permanently.
5. **Immutable Versioning (`bedrock-agentcore-control`):** Calling `control.update_agent_runtime(...)` (for example, tightening `idleRuntimeSessionTimeout` from `900` s to `180` s while keeping `maxLifetime: 28800` / 8 hours) mints **immutable Version 2** and shifts the `DEFAULT` endpoint once `READY`.

### Consumption Pricing (`us-west-2`) & Clean Destruction

1. **vCPU ($0.1276 / vCPU-hour):** Charged **only during active CPU execution** — while waiting on Bedrock LLM generation I/O or sitting idle between user turns, vCPU cost is **$0**!
2. **Memory ($0.0127 / GB-hour):** Charged **continuously while the microVM stays warm** until `idleRuntimeSessionTimeout` or `stop_runtime_session()`. Lowering idle timeout in dev directly cuts idle RAM charges.
3. **Safe preview + teardown:** Run `agentcore_runtime.destroy(dry_run=True)` to inspect `resources_removed`, then `agentcore_runtime.destroy(delete_ecr_repo=True)` to remove the runtime, endpoint, ECR repo, CodeBuild project, S3 build artifacts, and execution role.

### Code Reference

**Session Isolation, Lifecycle Versioning & Teardown** (`bedrock-agents-code/s10_agentcore_runtime/s10_agentcore_runtime.ipynb`)

```python
import json, boto3

client = boto3.client("bedrock-agentcore", region_name="us-west-2")
SESSION_A = "learner-math-session-00000000000001"  # >= 33 chars -> dedicated microVM A
SESSION_B = "learner-math-session-00000000000002"  # >= 33 chars -> dedicated microVM B


def ask(prompt: str, session_id: str) -> str:
    resp = client.invoke_agent_runtime(
        agentRuntimeArn=AGENT_ARN,
        runtimeSessionId=session_id,
        payload=json.dumps({"prompt": prompt}),
        qualifier="DEFAULT",
    )
    return json.loads(resp["response"].read())


ask("what is 66*6", SESSION_A)                        # -> "66 * 6 = 396."
ask("what calculation did you just do?", SESSION_A)   # -> remembers 66 * 6 = 396!
ask("what calculation did you just do?", SESSION_B)   # -> blank microVM: "We haven't done any yet."

# Terminate microVM A immediately (wipes RAM & stops warm-memory billing)
client.stop_runtime_session(agentRuntimeArn=AGENT_ARN, runtimeSessionId=SESSION_A, qualifier="DEFAULT")

# Update idle timeout (creates immutable Version 2; DEFAULT endpoint auto-shifts)
control = boto3.client("bedrock-agentcore-control", region_name="us-west-2")
current = control.get_agent_runtime(agentRuntimeId=AGENT_ID)
control.update_agent_runtime(
    agentRuntimeId=AGENT_ID,
    agentRuntimeArtifact=current["agentRuntimeArtifact"],
    roleArn=current["roleArn"],
    networkConfiguration=current["networkConfiguration"],
    lifecycleConfiguration={"idleRuntimeSessionTimeout": 180, "maxLifetime": 28800},
)

# Preview & delete all Section 10 cloud resources
agentcore_runtime.destroy(dry_run=True)
agentcore_runtime.destroy(delete_ecr_repo=True)
```

**Usage & Sample Output:**

```text
A: You just asked me to calculate 66 * 6, which equals 396.
B: We haven't done any calculations yet in this conversation!
Stopped learner-math-session-00000000000001
New version: 2 | status: UPDATING -> READY
Lifecycle: {'idleRuntimeSessionTimeout': 180, 'maxLifetime': 28800}
```

---

<a id="5-quick-self-check-questions"></a>

## 5. Quick Self-Check Questions

1. **What exact information about a Python `@tool` function does Strands send to the Bedrock foundation model?**
   - **A.** The compiled Python bytecode and every imported module inside `.venv`.
   - **B.** Only three elements: the function's **name**, parameter/return **type hints**, and **docstring** (including `Args:` descriptions) — the model never sees the function body.
   - **C.** Only the function name; parameter types are guessed randomly at runtime.
   - **D.** The IAM execution role ARN and S3 bucket policy.
   - **Answer:** **B** — Because the LLM never reads the Python implementation body, clear function names, accurate type annotations, and explicit `Args:` docstrings are essential for reliable tool selection.
2. **Why does this course build on **Amazon Bedrock AgentCore** rather than console-based *Bedrock Agents (Classic)*?**
   - **A.** Since 30 July 2026, *Bedrock Agents (Classic)* has been closed to new AWS customers; AgentCore is AWS's modern, framework-agnostic agent platform supporting Strands, LangGraph, CrewAI, and custom Python inside isolated microVMs.
   - **B.** Classic Agents only supported image generation and could not call Python functions.
   - **C.** AgentCore requires zero IAM roles and runs exclusively inside browser tabs.
   - **D.** Classic Agents could only run in `ap-south-1`.
   - **Answer:** **A** — AgentCore decouples managed cloud hosting, memory, identity, gateway, and observability from any single proprietary prompt/console lock-in.
3. **Why should a Jupyter notebook invoke `strands_claude_local.py '{"prompt": "..."}'` via `subprocess.run([sys.executable, ...])` instead of `!python ...`?**
   - **A.** `!python` deletes `.bedrock_agentcore.yaml` after execution.
   - **B.** `subprocess.run` bypasses AWS SSO authentication.
   - **C.** IPython's `!` shell magic interpolates `{...}` braces as Python format variables, corrupting JSON command-line arguments and using whichever `python` binary happens to be first on `PATH` instead of `sys.executable`.
   - **D.** `!python` cannot print stdout inside VS Code notebooks.
   - **Answer:** **C** — `subprocess.run([sys.executable, ...])` guarantees both the exact `.venv` interpreter and untouched JSON arguments.
4. **What are the only three code additions needed to turn `strands_claude_local.py` into `strands_claude.py` for AgentCore Runtime, and why is `AWS_PROFILE` removed?**
   - **A.** Add Flask, gunicorn, and nginx, and pass `AWS_PROFILE` inside the prompt.
   - **B.** Add `lambda_handler`, `s3.put_object`, and `base64.b64encode`.
   - **C.** Add `@tool` to `main()`, hardcode AWS access keys, and open port `443`.
   - **D.** Import `BedrockAgentCoreApp`, instantiate `app = BedrockAgentCoreApp()`, and decorate the handler with `@app.entrypoint` + `app.run()` (serving `/ping` and `/invocations` on port `8080`); `AWS_PROFILE` is removed because inside AWS the microVM gets credentials automatically from its IAM execution role.
   - **Answer:** **D** — `BedrockAgentCoreApp` wraps your existing Strands `Agent` in the exact HTTP contract AgentCore Runtime expects on port `8080`.
5. **How does `agentcore_runtime.launch()` build an ARM64 container image in Section 10 even if Docker Desktop is NOT installed on your laptop?**
   - **A.** `configure()` writes local config files (zero AWS resources), and `launch()` uploads the project archive to S3 and triggers **AWS CodeBuild** in the cloud to build the ARM64 container image and push it to **Amazon ECR**.
   - **B.** AgentCore compiles Python source files into WebAssembly inside API Gateway.
   - **C.** `launch()` SSHes into an EC2 Spot instance in `us-east-1` manually.
   - **D.** ECR builds Dockerfiles automatically without CodeBuild whenever `boto3` connects.
   - **Answer:** **A** — Offloading the ARM64 image build to AWS CodeBuild eliminates local Docker Desktop setup and cross-architecture (`x86_64` vs `arm64`) build headaches.
6. **What is the difference between the **inbound caller IAM permission** and the **outbound execution role IAM permission** on AgentCore Runtime?**
   - **A.** Inbound controls S3 reads, while outbound controls API Gateway routes.
   - **B.** Inbound (`bedrock-agentcore:InvokeAgentRuntime` on the caller) governs *who may invoke the agent*, whereas the outbound execution role (`AmazonBedrockAgentCoreSDKRuntime-...`) governs *which AWS services the agent code inside the microVM may call* (by default Bedrock + Logs + ECR only).
   - **C.** Both refer to the exact same IAM policy attached to your SSO user.
   - **D.** Outbound permissions are only checked when `dry_run=True`.
   - **Answer:** **B** — Separating *who can call the agent* from *what the agent itself can touch in AWS* enforces clean least-privilege security.
7. **How does `runtimeSessionId` govern state isolation in AgentCore Runtime?**
   - **A.** All session IDs share one global Python process and `agent.messages` list.
   - **B.** Session IDs must be 8 characters or shorter and persist to S3 automatically.
   - **C.** Each unique `runtimeSessionId` (at least 33 characters) maps to its own hardware-isolated microVM holding `agent.messages` in RAM; reusing the ID hits the warm microVM, a new ID boots a blank microVM, and `stop_runtime_session()` or idle timeout destroys the microVM and its RAM.
   - **D.** Changing `runtimeSessionId` creates a new immutable Runtime Version.
   - **Answer:** **C** — Per-session microVM isolation prevents cross-tenant memory leaks while keeping multi-turn state fast in RAM while active.
8. **What happens when you call `control.update_agent_runtime(...)` to lower `idleRuntimeSessionTimeout` from 900 s to 180 s?**
   - **A.** AgentCore creates a new **immutable Runtime Version** (e.g., `Version 2`) and automatically points the `DEFAULT` endpoint to it once `READY`.
   - **B.** AgentCore mutates `Version 1` in place and deletes the ECR repository.
   - **C.** Every existing S3 bucket in the account is re-encrypted.
   - **D.** The runtime switches from `container` mode to Classic console mode.
   - **Answer:** **A** — Immutable runtime versions make configuration and code rollouts auditable and safe.
9. **How does AgentCore Runtime charge for vCPU vs. memory while a warm session microVM waits 2 minutes between user messages?**
   - **A.** vCPU and memory are both billed at 100% during the 2-minute idle wait.
   - **B.** Neither vCPU nor memory is billed until `stop_runtime_session()` is called.
   - **C.** vCPU is billed continuously while memory is free.
   - **D.** vCPU ($0.1276/vCPU-hr) is **$0** while idle or waiting on Bedrock network I/O, whereas memory ($0.0127/GB-hr) is billed continuously for the warm microVM's lifetime until `idleRuntimeSessionTimeout` or `stop_runtime_session()`.
   - **Answer:** **D** — Zero idle-CPU billing makes I/O-heavy LLM agents cost-effective, while tuning `idleRuntimeSessionTimeout` controls warm RAM spend.
