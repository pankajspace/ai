# Bedrock & AgentCore — Hands-on Labs

**by Shivank Agrawal · Future with Shivank (December 2026 edition)**

Build serverless generative AI endpoints on **Amazon Bedrock** (Sections 4–6) and deploy single-agent, multi-agent, and memory-enabled AI agents on **Amazon Bedrock AgentCore** using the **Strands Agents SDK** (Sections 9–12).

---

## Sections & Folder Map

1. **Account Check (`00_check_account.ipynb`):** Read-only notebook listing AgentCore runtimes, memories, S3 buckets, Lambda functions, HTTP APIs, ECR repositories, and IAM roles in `us-west-2`. Run once before starting and once after cleanup.
2. **Concept Checks (`concepts/`):** Three small scripts that isolate core ideas before deploying to the cloud:
   1. `c1_find_rows_demo.py` — Demonstrates the `find_rows()` CSV dictionary filter used by the Section 11 travel tools (runs offline, zero AWS calls).
   2. `c2_agent_forgets.py` — Shows why `agent.messages` lives only in process RAM and resets across agent instances or microVMs.
   3. `c3_hooks_demo.py` — Prints every Strands lifecycle event (`AgentInitializedEvent`, `MessageAddedEvent`, `BeforeToolCallEvent`, `AfterToolCallEvent`) via a custom `HookProvider`.
3. **Section 4 — AI Code Generator (`s04_code_generation/`):** Serverless Lambda (`s4_code_generation.py` + `test_event.json`) behind `POST /code-generation` calling **Claude Haiku 4.5** via Bedrock `converse()` and saving `.py` files to S3 (`code-output/HHMMSS.py`).
4. **Section 5 — AI Meeting Summariser (`s05_meeting_summary/`):** Serverless Lambda (`s5_meeting_summarization.py`, `Tesla_meeting.txt`, `test_event.json`, `s5_cleanup.sh`) parsing `multipart/form-data` uploads with Python's stdlib `email.message_from_bytes`, summarizing via Claude Haiku 4.5, and saving `.txt` summaries to S3 (`summary-output/HHMMSS.txt`).
5. **Section 6 — AI Image Generator (`s06_image_generation/`):** Serverless Lambda (`s6_image_generation.py`, `test_event.json`, `s6_cleanup.sh`) reading a reference style image from S3, invoking Stability AI **Stable Image Style Guide** (`us.stability.stable-image-style-guide-v1:0`) via `invoke_model()`, and saving base64-decoded PNGs to S3 (`output-images/HHMMSS.png`).
6. **Section 10 — Single Agent on AgentCore Runtime (`s10_agentcore_runtime/`):** Evolves a local Strands agent (`strands_claude_local.py` with `calculator` + `weather` tools) into an AgentCore web server (`strands_claude.py` using `BedrockAgentCoreApp`), builds an ARM64 container via AWS CodeBuild + ECR, and explores per-session microVMs, lifecycle timeouts, and traces in `s10_agentcore_runtime.ipynb`.
7. **Section 11 — Multi-Agent Travel Assistant (`s11_travel_assistant/`):** Implements the **Agents as Tools** pattern (`travel_supervisor` delegating to `restaurant_agent` and `accommodation_agent` backed by `data/{restaurant,hotel,airbnb}.csv` in S3), deploys via `direct_code_deploy` (`deploy_agentcore.py`), fronts the runtime with AWS Lambda (`lambda_function.py`) + API Gateway (`POST /invoke-agent`), and tests over HTTPS (`test_api.ipynb`).
8. **Section 12 — Persistent Agent Memory (`s12_memory/`):** Connects Strands `HookProvider` callbacks to **AgentCore Memory**:
   1. `stm_example.ipynb` — Short-term memory (`strategies=[]`, `create_event`, `get_last_k_turns`) + keyless DuckDuckGo search (`ddgs`).
   2. `stm_ltm_example.ipynb` — Long-term memory with background extraction strategies (`SEMANTIC`, `USER_PREFERENCE`, `SUMMARY`), semantic recall (`retrieve_memories`), and cross-session continuity.

---

## 1. Prerequisites

1. **AWS Account:** A sandbox/learning AWS account (AgentCore features require a Paid-plan account; total cost across all labs is well under \$1 when cleaned up promptly).
2. **AWS Region:** **`us-west-2` (Oregon)** — every script and notebook defaults to `us-west-2`.
3. **Python:** Python **3.12 or 3.13** (3.11+ supported) and **AWS CLI v2**.
4. **Models Used:**
   1. `us.anthropic.claude-haiku-4-5-20251001-v1:0` — Sections 4 & 5 (fast serverless generation/summarization).
   2. `us.stability.stable-image-style-guide-v1:0` — Section 6 (active Stability AI image model replacing legacy SD3.5).
   3. `us.anthropic.claude-sonnet-4-6` — Sections 10–12 (Strands agent reasoning & multi-agent tool routing).

---

## 2. Environment Setup (`uv` or `venv`)

Run commands from inside `bedrock-agents-code/`:

```bash
cd ai-bootcamp/all-study-material/09-bedrock-agents/bedrock-agents-code

# Option A: Using uv (recommended — matches ../../SETUP.md)
uv venv
uv pip install -r requirements.txt

# Option B: Standard Python venv
python3 -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

> **Note on `requirements.txt` files:** The root `requirements.txt` installs everything **your laptop** needs in VS Code. The smaller `requirements.txt` files inside `s10_agentcore_runtime/` and `s11_travel_assistant/` list only what **AgentCore installs inside AWS** when packaging each cloud agent.

---

## 3. Configure AWS Login

Every local script and notebook uses `os.environ.setdefault("AWS_PROFILE", "bedrock-course")` and `os.environ.setdefault("AWS_REGION", "us-west-2")`.

```bash
# Option A: AWS IAM Identity Center (SSO)
aws configure sso                   # name the profile: bedrock-course, region: us-west-2
aws sso login --profile bedrock-course

# Option B: IAM Access Keys (sandbox account)
aws configure --profile bedrock-course   # enter key, secret, region = us-west-2

# Verify credentials
aws sts get-caller-identity --profile bedrock-course
```

Optionally copy `.env.example` to `.env` if you customize `AWS_PROFILE` or `AWS_REGION`. In VS Code, open `00_check_account.ipynb`, select the `.venv` kernel, and run the cell to snapshot your account before starting.

---

## 4. Running the Labs

1. **Sections 4–6 (Serverless Bedrock Apps):** Follow the step-by-step console & CloudShell instructions in `../bedrock-agents-notes/section{4,5,6}_*_guide.html`, using the ready-made Lambda handlers, `test_event.json` payloads, `Tesla_meeting.txt`, and cleanup scripts in `s04_code_generation/`, `s05_meeting_summary/`, and `s06_image_generation/`.
2. **Concept Checks (local CLI):**
   ```bash
   uv run python concepts/c1_find_rows_demo.py    # free, offline
   uv run python concepts/c2_agent_forgets.py     # calls Bedrock (~$0.01)
   uv run python concepts/c3_hooks_demo.py        # calls Bedrock (~$0.01)
   ```
3. **Section 10 (AgentCore Runtime):** Open `s10_agentcore_runtime/s10_agentcore_runtime.ipynb` in VS Code (`.venv` kernel) and run Steps 0–8 top to bottom (local test → `configure()` → `launch()` → `invoke()` → `boto3` sessions → lifecycle → `destroy()`).
4. **Section 11 (Multi-Agent Travel Team):**
   1. Create an S3 bucket in `us-west-2` and upload `s11_travel_assistant/data/{airbnb,hotel,restaurant}.csv`.
   2. Set `S3_BUCKET` in `s11_travel_assistant/deploy_agentcore.py` and run `uv run python s11_travel_assistant/deploy_agentcore.py`.
   3. Grant S3 read access to the generated AgentCore execution role, deploy `s11_travel_assistant/lambda_function.py` behind API Gateway (`POST /invoke-agent`), and test from `s11_travel_assistant/test_api.ipynb`.
5. **Section 12 (AgentCore Memory):** Run `s12_memory/stm_example.ipynb` (short-term memory) followed by `s12_memory/stm_ltm_example.ipynb` (long-term facts, preferences, and summaries).

---

## 5. Cleanup Checklist

Delete cloud resources in reverse dependency order (callers before targets) and confirm with `00_check_account.ipynb`:

1. **Sections 5 & 6:** Run `bash s05_meeting_summary/s5_cleanup.sh` and `bash s06_image_generation/s6_cleanup.sh` (after setting your bucket name), and delete Section 4's API, Lambda, S3 bucket, and log group.
2. **Section 10:** Run Step 8 (`agentcore_runtime.destroy()`) in `s10_agentcore_runtime/s10_agentcore_runtime.ipynb`.
3. **Section 11:** Delete the `agent-core-api` HTTP API, `agent-core-course` Lambda + IAM role, your travel CSV S3 bucket, and run `Runtime().destroy()` inside `s11_travel_assistant/` (detaching `AmazonS3FullAccess` from the runtime execution role first if attached manually).
4. **Section 12:** Run the final `delete_memory_and_wait()` cell in both `stm_example.ipynb` and `stm_ltm_example.ipynb`.
5. **Final Audit:** Re-run `00_check_account.ipynb` to verify your account matches its pre-lab state.
