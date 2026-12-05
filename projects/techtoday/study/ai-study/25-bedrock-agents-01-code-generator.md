<!--
Source: 25-bedrock-agents-01-code-generator.html
Title: 25.1 Serverless AI Code Generator (Section 4) | AI Study | TechToday
Description: End-to-end serverless AI code generator using API Gateway HTTP API, AWS Lambda, Amazon Bedrock Converse (Claude Haiku 4.5), US Cross-Region Inference Profiles, S3 output storage, and Lambda Layers.
-->

# 25.1 Serverless AI Code Generator on Bedrock — Conceptual Revision Guide

A concept-first revision guide for **Section 4** of `09-bedrock-agents` (`section4_code_generation_guide.html`, `s04_code_generation/`). Builds a zero-idle-cost serverless backend that accepts a JSON coding prompt over HTTPS (`POST /code-generation`), invokes **Claude Haiku 4.5** via Amazon Bedrock's unified **`Converse` API**, strips reasoning blocks and markdown fences defensively, and stores runnable `.py` artifacts in **Amazon S3**.

## Table of Contents

1. [Big-Picture Serverless Architecture](#1-big-picture-serverless-architecture)
2. [Model Access & Cross-Region Inference Profiles](#2-model-access-cross-region-inference-profiles)
3. [The Converse API & Defensive Output Sanitization](#3-the-converse-api-defensive-output-sanitization)
4. [Lambda Configuration, Timeouts & IAM Permissions](#4-lambda-configuration-timeouts-iam-permissions)
5. [Testing Before Wiring API Gateway & Stage Mechanics](#5-testing-before-wiring-api-gateway-stage-mechanics)
6. [Custom Lambda Layers, Troubleshooting & Cleanup](#6-custom-lambda-layers-troubleshooting-cleanup)
7. [Quick Self-Check Questions](#7-quick-self-check-questions)

---

<a id="1-big-picture-serverless-architecture"></a>

## 1. Big-Picture Serverless Architecture

**Reference files:** `bedrock-agents-notes/section4_code_generation_guide.html`, `bedrock-agents-code/s04_code_generation/s4_code_generation.py`, `s04_code_generation/test_event.json`

<!-- diagram:m25a-d1 -->
**Figure 1: Five-Service Serverless Code Generation Pipeline — SECTION 4 ARCHITECTURE**

*An HTTPS JSON request traverses API Gateway into a warm Python Lambda container, calls Claude Haiku 4.5 through a US Cross-Region Inference Profile, sanitizes the code, and writes a timestamped .py file to S3.*

```mermaid
flowchart LR
    S0["1. Client Caller: CloudShell curl · Postman HTTP POST"]
    S1["2. API Gateway: HTTP API v2 · POST /code-gen"]
    S2["3. AWS Lambda: Python runtime · Timeout: 60s"]
    S3["4. Amazon Bedrock: converse() API · Claude Haiku 4.5"]
    S4["5. S3 + CloudWatch: PutObject .py · code-output/"]
    S0 -->|"POST JSON"| S1
    S1 -->|"event[body]"| S2
    S2 -->|"converse()"| S3
    S3 -->|"Clean .py"| S4
```
<!-- /diagram:m25a-d1 -->

### Single Responsibility of Each AWS Service

1. **Amazon API Gateway (HTTP API):** Publishes a public HTTPS URL (`POST /code-generation`) on a `dev` stage with auto-deploy enabled, translating raw HTTP requests into structured Lambda `event` dictionaries.
2. **AWS Lambda:** Stateless Python glue function that parses `event["body"]`, constructs the prompt, calls Bedrock, cleans the returned code, and writes to S3 — costing **$0** when no requests arrive.
3. **Amazon Bedrock (`Converse` API):** Runs **Claude Haiku 4.5** (`us.anthropic.claude-haiku-4-5-20251001-v1:0`) without managing GPUs or model endpoints.
4. **Amazon S3:** Durable object store saving generated scripts under `code-output/HHMMSS.py` (UTC timestamp).
5. **Amazon CloudWatch Logs:** Captures every `print()` statement, request ID, duration metric, and Python exception traceback automatically under `/aws/lambda/<function-name>`.

---

<a id="2-model-access-cross-region-inference-profiles"></a>

## 2. Model Access & Cross-Region Inference Profiles

### Concept

In the December 2026 AWS console (`us-west-2`, Oregon), Bedrock model access no longer uses the legacy manual checkbox page for standard serverless models — instead, testing a prompt once in the **Bedrock Chat/Text Playground** verifies account entitlement and quota immediately. However, calling newer Claude 4.5/4.6 models from `boto3` requires an **Inference Profile ID** rather than a bare foundation-model ID.

### Key Mental Models

1. **Why `us.anthropic.claude-haiku-4-5-20251001-v1:0` starts with `us.`:**
   1. Calling the bare model ID (`anthropic.claude-haiku-4-5-20251001-v1:0`) raises `ValidationException: Invocation of model ID ... with on-demand throughput isn't supported`.
   2. Prefixing with **`us.`** selects AWS's **US Cross-Region Inference Profile**, allowing Bedrock to route each call seamlessly across `us-east-1`, `us-east-2`, and `us-west-2` wherever burst capacity is available while keeping data inside US regions.
2. **Why Claude Haiku 4.5 for Section 4:** Fast latency (typically 2–6 seconds for a 50-line function), strong code synthesis accuracy, and low token cost compared to frontier reasoning models.
3. **Pinning region explicitly (`REGION = "us-west-2"`):** Keeps S3 buckets, Lambda functions, API Gateway routes, and CloudWatch log groups co-located in Oregon so cross-region S3 transfer fees and console confusion never arise.

---

<a id="3-the-converse-api-defensive-output-sanitization"></a>

## 3. The Converse API & Defensive Output Sanitization

### Concept

Early Bedrock tutorials used `invoke_model()` with vendor-specific JSON schemas (`anthropic_version`, `prompt` vs `messages`, `max_tokens_to_sample`). Modern text/chat applications standardize on **`bedrock.converse()`**, which speaks one uniform request and response contract across Anthropic Claude, Amazon Nova, Meta Llama, and Mistral.

<!-- diagram:m25a-d2 -->
**Figure 2: Converse API Response Unpacking & Fence Stripping — DEFENSIVE PARSING**

*Even strict prompts can return multi-block responses (thinking + text) or markdown code fences; defensive Python post-processing guarantees syntactically valid .py files in S3.*

```mermaid
flowchart LR
    S0["1. Converse Call: modelId = us.* · messages=[user]"]
    S1["2. Content Blocks: output.message · .content list"]
    S2["3. Fence Stripper: Starts with ```? · split('\n', 1)[-1]"]
    S3["4. S3 PutObject: Valid .py source · Key: code-output/"]
    S0 -->|"dict"| S1
    S1 -->|"raw str"| S2
    S2 -->|"clean .py"| S3
```
<!-- /diagram:m25a-d2 -->

### Key Mental Models

1. **`inferenceConfig={"maxTokens": 4096}`:** Sets an explicit ceiling on generated output length so long implementations are never truncated at a low default limit.
2. **Filtering content blocks (`if "text" in block`):** `response["output"]["message"]["content"]` is a `list[dict]`. Reasoning-capable models can emit `{ "reasoningContent": ... }` blocks before `{ "text": ... }`; indexing `content[0]["text"]` blindly risks a `KeyError`.
3. **Stripping Markdown fences (`if code.startswith("\`\`\`")`):** Even when the prompt explicitly states *"No markdown fences"*, LLMs occasionally wrap code in `` ```python ... ``` ``. Splitting off the first fence line and trailing `` ``` `` ensures the file saved to S3 runs directly with `python file.py`.

### Code Reference

**Code Generation Lambda** (`bedrock-agents-code/s04_code_generation/s4_code_generation.py`)

```python
import base64
import json
from datetime import datetime

import boto3
import botocore.config

REGION = "us-west-2"                                       # Oregon
MODEL_ID = "us.anthropic.claude-haiku-4-5-20251001-v1:0"     # US Cross-Region Inference Profile
S3_BUCKET = "your-bucket-name-here"

# Module-level clients: created once on cold start and reused across warm invocations
bedrock = boto3.client(
    "bedrock-runtime",
    region_name=REGION,
    config=botocore.config.Config(read_timeout=300, retries={"max_attempts": 3}),
)
s3 = boto3.client("s3")


def generate_code_using_bedrock(message: str, language: str) -> str:
    """Ask Claude on Bedrock to write code. Returns clean code, or "" if generation failed."""
    prompt = (
        f"Write {language} code for the following instructions: {message}.\n"
        "Reply with only the code. Comments inside the code are fine. No markdown fences."
    )
    try:
        response = bedrock.converse(
            modelId=MODEL_ID,
            messages=[{"role": "user", "content": [{"text": prompt}]}],
            inferenceConfig={"maxTokens": 4096},
        )
        # Keep only text blocks (skipping any reasoning/thinking blocks)
        blocks = response["output"]["message"]["content"]
        code = "".join(block["text"] for block in blocks if "text" in block).strip()
        if code.startswith("```"):
            code = code.split("\n", 1)[-1].rsplit("```", 1)[0]
        # -> "def binary_search(arr, target):\n    lo, hi = 0, len(arr) - 1\n    ..."
        return code.strip()
    except Exception as e:
        print(f"Error generating the code: {e}")
        return ""


def save_code_to_s3_bucket(code: str, s3_bucket: str, s3_key: str) -> bool:
    try:
        s3.put_object(Bucket=s3_bucket, Key=s3_key, Body=code)
        return True
    except Exception as e:
        print(f"Error when saving the code to S3: {e}")
        return False


def lambda_handler(event, context):
    raw_body = event["body"]
    if event.get("isBase64Encoded"):
        raw_body = base64.b64decode(raw_body).decode("utf-8")
    request = json.loads(raw_body)

    message = request["message"]   # e.g. "implement binary search"
    language = request["key"]      # e.g. "python"

    generated_code = generate_code_using_bedrock(message, language)
    if not generated_code:
        return {"statusCode": 500, "body": json.dumps("Code generation failed - check CloudWatch logs")}

    current_time = datetime.now().strftime("%H%M%S")  # UTC clock inside AWS Lambda
    s3_key = f"code-output/{current_time}.py"
    if not save_code_to_s3_bucket(generated_code, S3_BUCKET, s3_key):
        return {"statusCode": 500, "body": json.dumps("Saving to S3 failed - check CloudWatch logs")}

    return {
        "statusCode": 200,
        "body": json.dumps(f"Code generation complete: s3://{S3_BUCKET}/{s3_key}"),
    }
```

**Usage & Sample Output:**

```text
# 1) Lambda Console Test Event (s04_code_generation/test_event.json):
{
  "body": "{\"key\": \"python\", \"message\": \"implement binary search\"}"
}

# 2) Public HTTPS call via CloudShell / curl:
$ curl -s -X POST "https://<api-id>.execute-api.us-west-2.amazonaws.com/dev/code-generation" \
  -H "Content-Type: application/json" \
  -d '{"key": "python", "message": "implement binary search"}'
"Code generation complete: s3://bedrock-code-gen-demo/code-output/143210.py"
```

---

<a id="4-lambda-configuration-timeouts-iam-permissions"></a>

## 4. Lambda Configuration, Timeouts & IAM Permissions

### Critical Operational Settings

1. **Warm container connection reuse:** Initializing `bedrock` and `s3` at the top of the module (outside `lambda_handler`) caches TLS handshakes across warm Lambda invocations, shaving 100–300 ms off repeat requests.
2. **Socket read timeout (`read_timeout=300`):** `botocore`'s default socket read timeout is 60 seconds; raising `read_timeout=300` with `retries={"max_attempts": 3}` prevents premature client disconnects during long code generations or transient `ThrottlingException` backoffs.
3. **Lambda execution timeout (`3 s` → `1 min`):** Every new AWS Lambda function defaults to a **3-second timeout**. Because LLM generation takes 3–10 seconds, forgetting to raise **Configuration → General configuration → Timeout** to **1 minute** causes `Task timed out after 3.00 seconds` even when your Python code is 100% bug-free.
4. **IAM Execution Role permissions:** Lambda authenticates via its attached IAM execution role, which needs:
   1. **CloudWatch Logs:** `logs:CreateLogGroup`, `logs:CreateLogStream`, `logs:PutLogEvents` (created automatically by Lambda's default role).
   2. **Amazon Bedrock:** `bedrock:InvokeModel` (for cross-region inference profiles, grant on both the `inference-profile/*` ARN and underlying `foundation-model/*` ARNs across US regions, or `AmazonBedrockFullAccess` in a sandbox lab).
   3. **Amazon S3:** `s3:PutObject` scoped to `arn:aws:s3:::<your-bucket>/code-output/*` (or `AmazonS3FullAccess` during quick lab prototyping).

---

<a id="5-testing-before-wiring-api-gateway-stage-mechanics"></a>

## 5. Testing Before Wiring API Gateway & Stage Mechanics

### Layered Verification Strategy

1. **Test inside the Lambda console first (`test_event.json`):** Notice `event["body"]` in `test_event.json` is a **JSON-encoded string inside JSON** (`"{\"key\": \"python\", ...}"`), matching the exact envelope API Gateway HTTP API v2 sends. Isolating Lambda first proves IAM permissions, Bedrock model access, timeout, and S3 bucket names work before debugging HTTP routing.
2. **API Gateway HTTP API vs. REST API:** HTTP APIs are cheaper, lower-latency, and simpler to configure (`POST /code-generation` integrated with the Lambda function). Creating a `dev` stage with **Auto-deploy** enabled publishes route edits immediately at `https://<api-id>.execute-api.us-west-2.amazonaws.com/dev/code-generation`.
3. **Base64 guard (`if event.get("isBase64Encoded")`):** Depending on client headers or gateway settings, API Gateway may base64-encode `event["body"]`; checking `isBase64Encoded` makes `lambda_handler` resilient to both plain-text and base64-encoded payloads.

---

<a id="6-custom-lambda-layers-troubleshooting-cleanup"></a>

## 6. Custom Lambda Layers, Troubleshooting & Cleanup

### Custom `boto3` Lambda Layers (Appendix A)

1. **When you need a Lambda Layer:** Current Python 3.12/3.13 Lambda runtimes already ship a modern `boto3` supporting `converse()`. However, when a brand-new Bedrock API launches before AWS updates the managed Lambda runtime image — or when you need pure-Python third-party libraries (`requests`, `pyyaml`) without building Docker images — package a **Lambda Layer**.
2. **Exact directory layout rule:** Lambda mounts layers at `/opt` and adds `/opt/python` to `sys.path`. Therefore, packages **must** sit inside a top-level `python/` folder inside the zip (`mkdir python && pip install boto3 -t python && zip -r boto3_layer.zip python`). Zipping package folders at the root without `python/` causes `ModuleNotFoundError`.
3. **Architecture & C-extension caveat:** If a library contains compiled C/Rust extensions (`pydantic-core`, `numpy`), build the layer using `--platform manylinux2014_x86_64` (or `aarch64`) matching your Lambda function's CPU architecture.

### Common CloudWatch Failure Signatures

1. **`Task timed out after 3.00 seconds`:** Lambda timeout was left at the 3-second default — raise to 1 minute.
2. **`AccessDeniedException` on `Converse`:** Lambda's IAM execution role lacks Bedrock permissions, or SCP/region restrictions apply.
3. **`ValidationException` (`on-demand throughput isn't supported`):** Used bare `anthropic.claude-...` instead of the `us.anthropic.claude-...` inference profile ID.
4. **`NoSuchBucket` on `PutObject`:** `S3_BUCKET` placeholder was not replaced, or you forgot to click **Deploy** in the Lambda code editor after editing.

### Code Reference

**Building a Custom Python Lambda Layer** (`Appendix A — CloudShell / Linux Layer Packaging`)

```bash
# Build inside AWS CloudShell (Amazon Linux, matches x86_64 Lambda architecture)
mkdir -p layer-build/python
pip install --upgrade boto3 botocore -t layer-build/python

# Zip from INSIDE layer-build so top-level directory inside zip is python/
cd layer-build
zip -r9 ../boto3_layer.zip python

# Publish directly to AWS Lambda and attach to your Python runtime
aws lambda publish-layer-version \
  --layer-name custom-boto3-bedrock \
  --zip-file fileb://../boto3_layer.zip \
  --compatible-runtimes python3.12 python3.13 \
  --region us-west-2
```

**Usage & Sample Output:**

```text
{
  "LayerVersionArn": "arn:aws:lambda:us-west-2:123456789012:layer:custom-boto3-bedrock:1",
  "Version": 1,
  "CompatibleRuntimes": ["python3.12", "python3.13"]
}
```

---

<a id="7-quick-self-check-questions"></a>

## 7. Quick Self-Check Questions

1. **Why does `s4_code_generation.py` call `us.anthropic.claude-haiku-4-5-20251001-v1:0` instead of `anthropic.claude-haiku-4-5-20251001-v1:0`?**
   - **A.** The `us.` prefix switches Bedrock into a free developer sandbox without IAM checks.
   - **B.** Newer Bedrock models require a Cross-Region Inference Profile (`us.`) for on-demand throughput, enabling AWS to dynamically route requests across US regions (`us-east-1`, `us-east-2`, `us-west-2`) with available capacity.
   - **C.** The `us.` prefix instructs Bedrock to automatically write generated `.py` files into S3.
   - **D.** Bare model IDs only work with `converse()`, whereas `us.` IDs only work with `invoke_model()`.
   - **Answer:** **B** — Calling bare foundation model IDs on newer Claude 4.5/4.6 models throws a `ValidationException` for on-demand calls; the `us.` inference profile provides resilient multi-region US routing.
2. **Why does `generate_code_using_bedrock()` iterate over `response["output"]["message"]["content"]` checking `if "text" in block` instead of reading `content[0]["text"]` directly?**
   - **A.** Reasoning-capable Bedrock models can include non-text blocks (such as thinking/reasoning blocks) alongside text blocks in the `content` list, so filtering `"text" in block` avoids `KeyError` crashes and extracts only final text.
   - **B.** Because `converse()` returns base64-encoded binary chunks that must be joined byte-by-byte.
   - **C.** Because S3 bucket metadata is appended as the last element of `content`.
   - **D.** Because `content` is a Python generator that yields one character per iteration.
   - **Answer:** **A** — `converse()` structures `output.message.content` as a polymorphic list of content blocks; explicitly filtering `"text" in block` makes the handler forward-compatible with extended thinking/reasoning blocks.
3. **What happens if you deploy `s4_code_generation.py` to a brand-new AWS Lambda function without changing its default General Configuration?**
   - **A.** Lambda automatically scales its timeout to 15 minutes whenever `boto3` imports `bedrock-runtime`.
   - **B.** The function refuses to save in the console until a VPC NAT Gateway is attached.
   - **C.** Requests fail with `Task timed out after 3.00 seconds` because Lambda's default timeout is 3 seconds, whereas LLM code generation routinely takes 3–10+ seconds.
   - **D.** API Gateway rejects the route unless a custom domain name is registered in Route 53.
   - **Answer:** **C** — Lambda's 3-second default timeout is the #1 operational pitfall when calling LLMs; raising the timeout to 1 minute gives Bedrock ample headroom.
4. **Why are `bedrock = boto3.client(...)` and `s3 = boto3.client("s3")` initialized at module level outside `lambda_handler(event, context)`?**
   - **A.** AWS IAM forbids calling `boto3.client()` inside a function body.
   - **B.** Module-level clients bypass API Gateway's 30-second integration timeout.
   - **C.** Initializing inside `lambda_handler` disables CloudWatch Logs.
   - **D.** Module-level objects persist across warm Lambda invocations in the same execution environment, reusing underlying TCP/TLS connections and reducing tail latency.
   - **Answer:** **D** — Lambda freezes and thaws global module state across warm invocations, avoiding repeated SDK initialization and TLS handshakes on every request.
5. **Why does `test_event.json` encode `body` as a string (`"{\"key\": \"python\", ...}"`) rather than a nested JSON object?**
   - **A.** Because Python's `json.loads()` cannot parse dictionaries that have more than two keys.
   - **B.** Because API Gateway HTTP API passes the raw HTTP request payload inside `event["body"]` as a serialized string (optionally base64-encoded when `isBase64Encoded` is `True`).
   - **C.** Because Amazon S3 requires double-encoded JSON strings for `.py` object keys.
   - **D.** Because `bedrock.converse()` expects `messages` as a raw JSON string.
   - **Answer:** **B** — Matching API Gateway's exact `event["body"]` string contract lets you validate `lambda_handler` inside the Lambda console before creating the HTTP API.
6. **Even though the prompt instructs Claude *"Reply with only the code... No markdown fences"*, why does the handler still check `if code.startswith("\`\`\`")`?**
   - **A.** Prompt instructions reduce fence frequency but are probabilistic, not a hard parser guarantee; defensively stripping leading/trailing fences in Python ensures saved `.py` files are always syntactically valid.
   - **B.** Because `bedrock.converse()` automatically wraps every model response in Markdown fences.
   - **C.** Because `s3.put_object()` rejects UTF-8 strings containing backticks.
   - **D.** Because CloudWatch Logs strips newlines unless fences are removed first.
   - **Answer:** **A** — Never rely solely on prompt wording for strict syntactic invariants when a 2-line deterministic Python sanitizer guarantees valid `.py` artifacts.
7. **When packaging a custom Python Lambda Layer zip (`boto3_layer.zip`), what top-level folder structure is required inside the archive?**
   - **A.** Packages must sit directly at the root of the zip (`boto3/`, `botocore/`) with a `requirements.txt` file.
   - **B.** Packages must sit inside `opt/aws/lambda/site-packages/`.
   - **C.** Packages must sit inside a top-level `python/` directory (mounted by Lambda at `/opt/python`, which is on `sys.path`), and any C extensions must match Linux and the function's CPU architecture.
   - **D.** Packages must be wrapped inside an executable `.whl` archive renamed to `.zip`.
   - **Answer:** **C** — Lambda unzips layers into `/opt` and searches `/opt/python` for Python imports; omitting the `python/` wrapper directory causes `ModuleNotFoundError` at runtime.
8. **What advantage does `bedrock.converse()` offer over `bedrock.invoke_model()` when building chat or text-generation pipelines?**
   - **A.** `converse()` generates PNG images natively without base64 encoding.
   - **B.** `converse()` provides one standardized `messages`, `system`, `inferenceConfig`, and tool-calling schema across model providers (Claude, Nova, Llama, Mistral), so switching `MODEL_ID` requires zero payload rewrites.
   - **C.** `converse()` runs locally inside Lambda without making network calls to Bedrock.
   - **D.** `converse()` bypasses token billing on generated output tokens.
   - **Answer:** **B** — Standardizing on `converse()` decouples your application code from provider-specific JSON wire formats.
