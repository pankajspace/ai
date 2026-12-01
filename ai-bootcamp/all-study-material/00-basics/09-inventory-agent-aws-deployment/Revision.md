# Revision Notes: Inventory Planning Agent — AWS Deployment

A fast, conceptual revision guide for `09-inventory-agent-aws-deployment`. Covers how a multi-container AI agent (Gradio + FastAPI + LangChain + SQLite) is architected, containerized, deployed declaratively to AWS ECS Fargate via CloudFormation, and automated end-to-end with keyless GitHub Actions CI/CD (OIDC).

---

## Index

1. [System Architecture & App Separation](#1-system-architecture--app-separation) (`frontend/app.py`, `backend/api.py`, `backend/db_client.py`, `db/schema.sql`, `01-understand-the-system.html`)
2. [Tool-Calling Agent, Reorder Math & Guardrails](#2-tool-calling-agent-reorder-math--guardrails) (`backend/agent.py`, `backend/tools/inventory_lookup.py`, `backend/tools/reorder_calculator.py`)
3. [Containerization & Persistent Storage Pitfalls](#3-containerization--persistent-storage-pitfalls) (`backend/Dockerfile`, `frontend/Dockerfile`, `backend/init_db.py`, `docker-compose.yaml`)
4. [AWS Infrastructure as Code (CloudFormation Stack)](#4-aws-infrastructure-as-code-cloudformation-stack) (`infra/inventory-stack.yaml`, `01-understand-the-system.html`)
5. [Security (Defence in Depth), Design Trade-Offs & Cost Control](#5-security-defence-in-depth-design-trade-offs--cost-control) (`infra/inventory-stack.yaml`, `backend/api.py`, `01-understand-the-system.html`)
6. [Manual Deployment Lifecycle & Troubleshooting](#6-manual-deployment-lifecycle--troubleshooting) (`02-deploy-by-hand.html`, `README.md`)
7. [CI/CD Automation & Keyless AWS Auth via GitHub OIDC](#7-cicd-automation--keyless-aws-auth-via-github-oidc) (`infra/github-oidc.yaml`, `.github/workflows/deploy.yml`, `.github/workflows/destroy.yml`, `03-automate-with-github-actions.html`)
8. [How All Building Blocks Connect](#8-how-all-building-blocks-connect)
9. [Quick Self-Check Questions](#9-quick-self-check-questions)

---

## 1. System Architecture & App Separation

**Reference files:** `frontend/app.py`, `backend/api.py`, `backend/db_client.py`, `db/schema.sql`, `01-understand-the-system.html`

### Concept

The Inventory Planning Agent is split into **two independent services** — a public **Gradio UI** (`frontend` on port `7860`) and a private **FastAPI + LangChain API** (`backend` on port `8000`) backed by a **SQLite database** (`inventory` and `sessions` tables). Splitting the UI from the agent backend mirrors real production systems: the API stays hidden from the public internet, can serve multiple clients (UI, CLI, ERP webhooks), and scales or restarts independently of the frontend.

### End-to-End Request Flow

```text
Browser ──HTTP :80──► Public ALB ──:7860──► Frontend Task (Gradio)
                                                │
                                                │ Private DNS (VPC-only)
                                                │ http://backend.inventory-<ver>.local:8000
                                                │ Header: X-API-Key
                                                ▼
                                            Backend Task (FastAPI + LangChain) ──HTTPS──► OpenAI API
                                                │
                                                │ NFS :2049 (encrypted)
                                                ▼
                                            EFS Volume (/app/data/inventory.db)
```

### Key Mental Models

1. **The backend's four endpoints (`backend/api.py`)**:
   1. `GET /health` *(no API key)* — Returns `{"status": "ok"}` for container and platform liveness checks.
   2. `POST /chat` *(requires `X-API-Key`)* — Prepends optional `[SKU: ...]` context, invokes the LangChain agent with conversation history, logs the turn to `sessions`, and returns the reply. On LLM/tool failure it returns **HTTP 502** with the exception details instead of an opaque 500.
   3. `GET /inventory/{sku_id}` *(requires `X-API-Key`)* — Direct database read used by the UI's "Lookup SKU" panel.
   4. `POST /inventory` *(requires `X-API-Key`)* — Idempotent upsert (`INSERT ... ON CONFLICT(sku_id) DO UPDATE`) for adding or modifying SKUs.
2. **Stateless backend, client-held conversation memory**: The backend keeps no in-memory chat state between requests. Gradio holds the conversation `history` in the browser session and sends it on every `POST /chat` call; the backend converts it into `HumanMessage`/`AIMessage` objects for the agent. This lets backend tasks restart or scale out without dropping active conversations.
3. **Configuration via environment variables**: Neither container hardcodes secrets or addresses. `BACKEND_URL`, `API_KEY`, `OPENAI_API_KEY`, `OPENAI_MODEL`, `DB_PATH`, and `PORT` are injected at runtime — locally via `.env` / `docker-compose.yaml` and on AWS via ECS task definitions + SSM Parameter Store.

---

## 2. Tool-Calling Agent, Reorder Math & Guardrails

**Reference files:** `backend/agent.py`, `backend/tools/inventory_lookup.py`, `backend/tools/reorder_calculator.py`

### Concept

Instead of letting an LLM guess stock numbers or do mental arithmetic, the agent delegates facts and math to **two deterministic `@tool` functions** inside a LangChain tool-calling loop (`create_tool_calling_agent` + `AgentExecutor`). The LLM handles natural-language understanding, tool orchestration, and plain-English explanation; Python handles database queries and arithmetic.

### How One Question Flows Through the Agent

1. User asks: *"Should I reorder SKU001?"*
2. **Round 1**: The LLM sees the tool schemas (function names, type hints, docstrings) and emits a tool call for `lookup_inventory(sku_id="SKU001")`.
3. LangChain runs the Python function against SQLite and returns the SKU's live metrics (`current_inventory`, `avg_demand`, `lead_time`, `safety_stock`).
4. **Round 2**: The LLM passes those exact numbers to `calculate_reorder(...)`.
5. Python computes the deterministic formula:
   1. **Reorder point** = `avg_demand * lead_time + safety_stock`.
   2. If `current_inventory <= reorder_point`: reorder is needed, with recommended quantity `max(0, int(reorder_point + avg_demand * lead_time - current_inventory))`.
   3. Otherwise: no reorder needed, and it reports estimated `days_until_reorder = (current_inventory - reorder_point) / avg_demand`.
6. **Final turn**: The LLM synthesizes the tool output into a concise, actionable recommendation. If the user provides numbers directly (no SKU), the agent skips `lookup_inventory` and calls `calculate_reorder` directly; if numbers are missing, the system prompt instructs it to ask.

### Four Production Guardrails in `agent.py`

1. **`temperature=0`**: Produces consistent, deterministic business recommendations rather than creative phrasing.
2. **`max_iterations=6`**: Hard cap on reasoning rounds to prevent infinite tool-calling loops and runaway token bills.
3. **`timeout=45` and `max_retries=2`**: Absorbs transient OpenAI hiccups without hanging requests indefinitely.
4. **Model configurable via `OPENAI_MODEL`**: Defaults to `gpt-4o-mini` (cheapest reliable tool-calling model) and can be upgraded (e.g., to `gpt-4.1-mini`) via environment variable without touching code.

### Safety Choice: Read-Only Tools

Both tools only **read** data or compute numbers. Keeping an agent's toolset read-only dramatically reduces the blast radius of prompt injection; any future write tool (such as `place_order`) would require human confirmation, authorization checks, and spend caps.

---

## 3. Containerization & Persistent Storage Pitfalls

**Reference files:** `backend/Dockerfile`, `frontend/Dockerfile`, `backend/init_db.py`, `backend/db_client.py`, `docker-compose.yaml`, `README.md`

### Concept

Docker packages the app and its exact Python dependencies (`python:3.11-slim`) into immutable images so local runs (`docker compose up --build`) behave identically to cloud tasks on AWS Fargate. Several subtle production bugs were deliberately solved in this module's Docker setup.

### Key Mental Models & Pitfalls Avoided

1. **Never mount a persistent volume over bundled code (`schema.sql` trap)**:
   1. `db/schema.sql` is baked into the backend image at `/app/db/schema.sql`.
   2. The persistent volume (Docker `db_data` locally, AWS EFS in the cloud) is mounted at a **separate path** (`/app/data`), with `DB_PATH=/app/data/inventory.db`.
   3. Mounting the volume at `/app/db` would hide `schema.sql` inside the container and crash `init_db()` on a real cloud mount.
2. **Idempotent startup (`init_db.py` + `INSERT OR IGNORE`)**:
   1. On startup, the backend runs `init_db.py` before launching `uvicorn` (2 workers) and also initializes on FastAPI startup.
   2. Schema creation uses `CREATE TABLE IF NOT EXISTS`, and sample SKU seeding (`SKU001`, `SKU002`, `SKU003`) uses `INSERT OR IGNORE` so user edits to inventory records survive container restarts.
3. **Python health check instead of `curl`**: `python:3.11-slim` does not ship with `curl`. Both Docker and ECS health checks run a one-line Python `urllib.request.urlopen` call against `http://127.0.0.1:8000/health` so no extra OS packages are needed.
4. **Cross-architecture builds (`--platform linux/amd64`)**: Apple Silicon Macs build ARM64 images by default, but the ECS Fargate task definitions target `X86_64`. Pushing an ARM image to an x86 Fargate task fails with `exec format error`; explicitly building with `--platform linux/amd64` prevents this on any developer machine.
5. **Local vs. Cloud service discovery**: In `docker-compose.yaml`, `frontend` reaches the backend via Docker's built-in DNS (`http://backend:8000`) and waits on `depends_on: backend (condition: service_healthy)`. On AWS, the exact same `BACKEND_URL` env var is switched to Cloud Map private DNS (`http://backend.inventory-<ver>.local:8000`).

---

## 4. AWS Infrastructure as Code (CloudFormation Stack)

**Reference files:** `infra/inventory-stack.yaml`, `01-understand-the-system.html`

### Concept

Rather than clicking through the AWS Console or running dozens of imperative CLI commands (one per resource), the entire AWS environment (~35 resources) is declared in a single **CloudFormation template** (`infra/inventory-stack.yaml`). You describe the desired end state; CloudFormation resolves dependencies, builds resources in order, tracks them as one **versioned stack** (`inventory-stack-v1`, `v2`, ...), and tears them all down cleanly with a single delete command.

### The AWS Building Blocks (Mapped to Their Roles)

1. **Networking (VPC, 2 Public Subnets, Internet Gateway, Route Table)**:
   1. Isolated VPC (`10.0.0.0/16`) split into two public subnets (`10.0.1.0/24`, `10.0.2.0/24`) across two Availability Zones (required by ALB).
   2. Both subnets route `0.0.0.0/0` to the Internet Gateway so tasks can pull images from ECR and call the OpenAI API without paying for a NAT Gateway.
2. **Chained Security Groups (Zero-Trust Hop-by-Hop Firewall)**:
   1. `AlbSecurityGroup` accepts HTTP `:80` from `0.0.0.0/0`.
   2. `FrontendSecurityGroup` accepts `:7860` **only** from `AlbSecurityGroup`.
   3. `BackendSecurityGroup` accepts `:8000` **only** from `FrontendSecurityGroup`.
   4. `EfsSecurityGroup` accepts NFS `:2049` **only** from `BackendSecurityGroup`.
3. **ECR (Elastic Container Registry)**: Stores versioned Docker images (`inventory-backend`, `inventory-frontend`) shared across stack versions.
4. **ECS + Fargate (Serverless Containers)**:
   1. **Cluster** (`inventory-<ver>`) runs two **Services** (`inventory-backend`, `inventory-frontend`) on Fargate (no EC2 servers to patch or manage).
   2. **Task Definitions** specify image URI, CPU/memory (backend `1 vCPU / 2 GiB`, frontend `0.5 vCPU / 1 GiB`), env vars, SSM secrets, EFS volume mount, and log driver.
   3. **Rolling updates + Circuit Breaker**: `MaximumPercent: 200`, `MinimumHealthyPercent: 100` starts new healthy tasks before stopping old ones; `DeploymentCircuitBreaker` (`Enable: true`, `Rollback: true`) automatically reverts broken deployments.
5. **Application Load Balancer (ALB)**: Public entry point on port `80` forwarding to `FrontendTargetGroup` (`:7860`, target type `ip`). Uses a **120-second idle timeout** (to accommodate multi-step LLM responses) and **sticky cookies (`lb_cookie`)** so multi-replica Gradio sessions stay pinned to one task.
6. **AWS Cloud Map (Private DNS)**: Registers the backend task's private IP under `backend.inventory-<ver>.local` inside the VPC so the frontend discovers it without exposing the backend publicly.
7. **EFS + Access Point (Persistent Disk)**: Encrypted network filesystem with mount targets in both subnets. An **Access Point** pins the root directory (`/inventorydb`) and POSIX UID/GID (`1000:1000`) so containers can always read/write SQLite regardless of container user, with transit encryption enabled.
8. **SSM Parameter Store (`SecureString`)**: Stores `OPENAI_API_KEY` (`/inventory/openai-api-key`) and `API_KEY` (`/inventory/api-key`) encrypted with KMS; ECS injects them as container environment variables at task launch.
9. **Two Distinct IAM Roles**:
   1. **`TaskExecutionRole`** *(for ECS itself)* — Pulls images from ECR, pushes logs to CloudWatch, and fetches/decrypts the two SSM secrets (`ssm:GetParameter` + `kms:Decrypt` scoped via `kms:ViaService`).
   2. **`TaskRole`** *(for the running app)* — Grants `ssmmessages:*` (for ECS Exec debugging inside running containers) and EFS `ClientMount`/`ClientWrite`.
10. **CloudWatch Logs**: Captures stdout/stderr from both services (`/ecs/inventory-<ver>/backend` and `/frontend`) with 7-day retention.

---

## 5. Security (Defence in Depth), Design Trade-Offs & Cost Control

**Reference files:** `infra/inventory-stack.yaml`, `backend/api.py`, `01-understand-the-system.html`

### Defence in Depth (Layered Security)

1. **Perimeter**: Only the ALB is publicly reachable (port `80`); neither container accepts direct internet traffic despite having public IPs for outbound calls.
2. **Network segmentation**: Security groups enforce strict hop-by-hop ingress (`ALB → Frontend → Backend → EFS`).
3. **Application authentication**: Even though the backend has no public URL, it still requires `X-API-Key` on `/chat` and `/inventory` (defence in depth if a misconfiguration ever exposes it).
4. **Secret management & encryption**: Secrets live in KMS-encrypted SSM Parameter Store (never in git or images); EFS encrypts data both at rest and in transit.
5. **Known classroom gap**: The Gradio UI itself has **no user login** and runs over plain **HTTP**. Anyone with the ALB URL can consume OpenAI credits. In production, add **HTTPS via AWS Certificate Manager** (redirecting HTTP → HTTPS) and authentication (e.g., **Amazon Cognito** or SSO on the ALB).

### Key Architectural Trade-Offs (Interview-Ready)

1. **Public subnets with public IPs vs. Private subnets + NAT Gateway**:
   1. *Choice*: Tasks sit in public subnets with `AssignPublicIp: ENABLED`, while Security Groups block all unwanted inbound traffic.
   2. *Why*: Saves ~\$32/month per NAT Gateway in a learning environment.
   3. *Production upgrade*: Move tasks to private subnets behind a NAT Gateway (or VPC Endpoints for ECR/SSM/Logs).
2. **SQLite on EFS vs. Managed RDS/Aurora**:
   1. *Choice*: Single SQLite file on EFS (`timeout=30`).
   2. *Why*: Zero database server cost/setup and identical local-to-cloud schema; fine for single-task demos.
   3. *Production upgrade*: Multiple concurrent backend tasks writing to SQLite over NFS risk lock contention; switch to **Amazon RDS (PostgreSQL)** for multi-replica production workloads.
3. **One CloudFormation stack per version (`v1`, `v2`)**:
   1. *Why*: Gives complete blast-radius isolation (like an Azure Resource Group). You can spin up `v2` side-by-side with `v1`, verify it, and delete `v1` cleanly without leftover resources.
4. **Azure Container Apps vs. AWS ECS Fargate (Key Conceptual Shifts)**:
   1. Azure Container Apps hides VPCs, ingress, and DNS inside a managed environment and can **scale to zero** automatically on idle.
   2. On AWS ECS Fargate, you explicitly declare VPC, ALB, Cloud Map, EFS, and IAM in CloudFormation, and **ECS does not auto-wake from 0 tasks** when HTTP traffic arrives.

### Cost Control: The "Rented Car" Mental Model

1. **Keep running**: Paying for Fargate vCPU/RAM + ALB + public IPv4s + EFS/Logs + OpenAI tokens.
2. **Pause (`--desired-count 0`)**: Stops Fargate compute charges ("engine off"), but you still pay ~\$1/day ("parking spot") for the ALB, its public IPs, and DNS. Must be manually resumed (`--desired-count 1`).
3. **Delete the stack (`delete-stack`)**: Returns the car — removes compute, ALB, EFS, VPC, and DNS, dropping ongoing AWS cost to nearly \$0.
4. **Preventive guardrails**: Always configure an **AWS Budget alert** (e.g., \$10/month at 80%) and an **OpenAI monthly spend limit**.

---

## 6. Manual Deployment Lifecycle & Troubleshooting

**Reference files:** `02-deploy-by-hand.html`, `README.md`

### The 5 Phases of the 11-Step Manual Deploy

1. **Prepare (Steps 1–2)**: Verify AWS identity (`sts get-caller-identity`), create one-time AWS service-linked roles (for ECS/ELB if absent), and create shared ECR repositories (`inventory-backend`, `inventory-frontend`).
2. **Pack (Steps 3–4)**: Authenticate Docker to ECR, build both images for `linux/amd64`, push them tagged with `$VERSION`, and write `OPENAI_API_KEY` + `API_KEY` into SSM Parameter Store as `SecureString`.
3. **Build (Step 5)**: Run one `aws cloudformation deploy` command (~7 minutes) to provision the entire versioned stack (`--capabilities CAPABILITY_IAM --disable-rollback`).
4. **Verify (Steps 6–9)**: Check ECS running task counts, inspect internal Cloud Map DNS, optionally exec into a running container via **ECS Exec** (Session Manager) to curl the private backend, open the ALB `FrontendURL`, run the chat test, and prove persistence by stopping the backend task and confirming edited SKUs survive on EFS.
5. **Operate & Clean Up (Steps 10–11)**: Pause services (`--desired-count 0`), perform targeted rolling updates when code changes, or run `delete-stack` to remove every versioned resource.

### The Four-Question Troubleshooting Method

Whenever a deployment fails or the UI returns 503/errors, inspect in this exact order:

1. **Did CloudFormation reject a resource?** → Check failed stack events (`describe-stack-events`).
2. **Did ECS fail to schedule or register tasks?** → Check ECS service events (`describe-services`).
3. **Why did a container exit?** → Inspect stopped task reasons (`list-tasks --desired-status STOPPED` + `describe-tasks`) — catches image pull errors, SSM permission errors, or `exec format error`.
4. **What did the app print before crashing?** → Tail CloudWatch Logs (`/ecs/inventory-<ver>/backend` or `/frontend`).

---

## 7. CI/CD Automation & Keyless AWS Auth via GitHub OIDC

**Reference files:** `infra/github-oidc.yaml`, `.github/workflows/deploy.yml`, `.github/workflows/destroy.yml`, `03-automate-with-github-actions.html`

### Concept

Manual deployments don't scale to frequent code changes and risk human error. `.github/workflows/deploy.yml` automates the entire build → push → SSM sync → CloudFormation deploy → smoke-test pipeline on every push to `main`, using **GitHub OIDC** so **zero long-lived AWS access keys** are ever stored in GitHub.

### How Keyless OIDC Authentication Works

```text
GitHub Actions Runner (permissions: id-token: write)
        │
        │ 1. Requests signed JWT (claims: repo, branch, aud=sts.amazonaws.com)
        ▼
GitHub OIDC Provider (token.actions.githubusercontent.com)
        │
        │ 2. Runner sends JWT to AWS STS (AssumeRoleWithWebIdentity)
        ▼
AWS IAM DeployRole (infra/github-oidc.yaml)
        │  Trust policy verifies:
        │   - aud == sts.amazonaws.com
        │   - sub matches repo:<owner>/<name>:* (this repo ONLY)
        ▼
3. Returns temporary 1-hour AWS credentials to the runner
```

### Key Mental Models in `deploy.yml`

1. **Path-filtered triggers + concurrency locking**:
   1. Triggers on pushes to `main` only when app/infra files change (`backend/**`, `frontend/**`, `db/**`, `infra/inventory-stack.yaml`, `deploy.yml`), plus manual `workflow_dispatch`.
   2. `concurrency: group: deploy-<version>` with `cancel-in-progress: false` queues overlapping pushes so two runs never mutate the same CloudFormation stack simultaneously.
2. **Fail-fast configuration check**: Validates `AWS_ROLE_ARN` (variable) and `OPENAI_API_KEY` / `API_KEY` (secrets) in step 1 instead of failing 10 minutes into a build.
3. **Immutable commit-SHA image tags ("medicine batch numbers")**:
   1. Images are tagged with both the 7-char commit SHA (`${GITHUB_SHA::7}`) and `$VERSION`, and CloudFormation deploys the **commit-SHA tag**.
   2. Every deployment is traceable to an exact commit, forces ECS to roll out new task definitions cleanly, and makes rollbacks trivial (`git revert` + push, or re-run an earlier green workflow).
4. **Smart rollback behavior (First Creation vs. Updates)**:
   1. **No stack yet**: Uses `--disable-rollback` so failed resources stay intact for the `if: failure()` diagnostics step.
   2. **Previous first creation failed** (`CREATE_FAILED` / `ROLLBACK_COMPLETE`): Automatically deletes the broken stack and starts clean.
   3. **Healthy stack exists**: Updates with **normal rollback enabled** + ECS circuit breaker, so a bad commit never takes down the live app.
5. **Automated smoke test & failure diagnostics**: Polls the ALB `FrontendURL` for HTTP `200` (up to 5 minutes), publishes a run summary, and on any failure automatically runs the **four-question troubleshooting method** in collapsible log groups.

### Safe Teardown (`destroy.yml`) & Deletion Order

1. **Manual-only with safety catch**: `destroy.yml` runs only via `workflow_dispatch` and aborts unless the operator types `DELETE` in the confirmation box.
2. **Retry loop + verification report**: Retries `delete-stack` up to 3 times (60s apart) to handle AWS releasing ENIs/Cloud Map registrations, optionally deletes shared ECR repos and SSM secrets (`delete_shared`), and prints a verification audit of remaining resources.
3. **Order matters when tearing everything down**: Always run `destroy.yml` **first**, and delete the `github-oidc-inventory-agent` role stack from your laptop **last** — deleting the IAM role first cuts off the workflow's ability to authenticate to AWS.

---

## 8. How All Building Blocks Connect

This module progresses through three cohesive layers from code to cloud automation:

1. **Application Layer (`backend/`, `frontend/`, `db/`)**: Separates a Gradio chat UI from a stateless FastAPI backend running a deterministic two-tool LangChain agent (`lookup_inventory` + `calculate_reorder`) backed by SQLite, protected by `X-API-Key` and agent guardrails (`temperature=0`, `max_iterations=6`).
2. **Packaging & Infrastructure Layer (`Dockerfile`s, `docker-compose.yaml`, `infra/inventory-stack.yaml`)**: Packages both services as `linux/amd64` containers with `/app/data` separated from `/app/db/schema.sql`, then maps the exact same architecture onto AWS via one versioned CloudFormation stack (VPC, chained Security Groups, ALB, Cloud Map, ECS Fargate, EFS, SSM, IAM, CloudWatch).
3. **Automation & Operations Layer (`infra/github-oidc.yaml`, `.github/workflows/deploy.yml`, `destroy.yml`)**: Replaces manual CLI steps with keyless OIDC CI/CD, commit-SHA image tagging, safe rolling updates with circuit-breaker rollback, automated smoke testing/diagnostics, and guarded teardown.

---

## 9. Quick Self-Check Questions

1. **Why is the persistent volume mounted at `/app/data` instead of `/app/db`?**
   - Because `db/schema.sql` is baked into the Docker image at `/app/db/schema.sql`. Mounting an empty EFS volume onto `/app/db` would hide `schema.sql` and crash `init_db()` on startup.
2. **Why does the backend have two different IAM roles (`TaskExecutionRole` vs. `TaskRole`)?**
   - `TaskExecutionRole` is used by the **ECS platform** before/around the container (pulling ECR images, writing CloudWatch logs, reading/decrypting SSM secrets). `TaskRole` is assumed by the **application inside the container** (EFS mount/write and ECS Exec `ssmmessages`).
3. **If the backend is private (no public ALB), why does it still enforce `X-API-Key`?**
   - **Defence in depth**: relying solely on network boundaries means a single misconfigured security group or load balancer rule would expose the API and OpenAI bill. Checking `X-API-Key` adds an independent application-layer lock.
4. **Why do Fargate tasks in this stack sit in public subnets with public IPs instead of private subnets?**
   - So tasks can make outbound calls (ECR image pulls, OpenAI API) through the Internet Gateway without paying ~\$32/month for a NAT Gateway, while Security Groups still block all unauthorized inbound traffic.
5. **What is the difference between pausing ECS services (`--desired-count 0`) and deleting the CloudFormation stack?**
   - Pausing stops Fargate compute charges, but you still pay ~\$1/day for the ALB, public IPs, and DNS (and ECS will not auto-wake on traffic). Deleting the stack removes all versioned resources and drops ongoing cost to nearly \$0.
6. **Why does `deploy.yml` tag and deploy images with the 7-character commit SHA instead of reusing `:v1`?**
   - Commit-SHA tags make every deployment immutable and traceable to an exact git commit, force ECS to register a new task definition revision on every push, and allow exact rollbacks without overwriting previous images.
7. **Why must you run `destroy.yml` before deleting the `github-oidc-inventory-agent` CloudFormation stack?**
   - Because `destroy.yml` assumes the IAM role created by `github-oidc-inventory-agent` via OIDC. Deleting that role stack first locks GitHub Actions out of AWS before it can delete the application stack.
