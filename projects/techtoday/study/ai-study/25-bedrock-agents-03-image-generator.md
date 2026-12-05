<!--
Source: 25-bedrock-agents-03-image-generator.html
Title: 25.3 Style-Transfer Image Generator (Section 6) | AI Study | TechToday
Description: Serverless AI image synthesis on Amazon Bedrock using InvokeModel, Stability AI Stable Image Style Guide, S3 reference image base64 encoding, finish_reasons safety filtering, and PNG output storage.
-->

# 25.3 Style-Transfer Image Generator on Bedrock — Conceptual Revision Guide

A concept-first revision guide for **Section 6** of `09-bedrock-agents` (`section6_image_generation_guide.html`, `s06_image_generation/`). Completes Stage 1 by moving beyond text chat (`Converse`) to **multimodal binary image synthesis** via `bedrock.invoke_model()` and Stability AI's **Stable Image Style Guide** (`us.stability.stable-image-style-guide-v1:0`), painting new prompts in the visual style of a reference S3 image while handling model retirement (`Legacy` status), content-safety filters, and PNG MIME metadata.

## Table of Contents

1. [Big-Picture Architecture: Style-Guided Image Synthesis](#1-big-picture-architecture-style-guided-image-synthesis)
2. [Converse vs. InvokeModel & Bedrock Legacy Model Retirement](#2-converse-vs-invokemodel-bedrock-legacy-model-retirement)
3. [Binary-to-Base64-to-Binary Data Flow & Safety Filtering](#3-binary-to-base64-to-binary-data-flow-safety-filtering)
4. [Presigned Preview URLs & Comparing All 3 Stage-1 Pipelines](#4-presigned-preview-urls-comparing-all-3-stage-1-pipelines)
5. [Quick Self-Check Questions](#5-quick-self-check-questions)

---

<a id="1-big-picture-architecture-style-guided-image-synthesis"></a>

## 1. Big-Picture Architecture: Style-Guided Image Synthesis

**Reference files:** `bedrock-agents-notes/section6_image_generation_guide.html`, `bedrock-agents-code/s06_image_generation/s6_image_generation.py`, `test_event.json`, `s6_cleanup.sh`

<!-- diagram:m25c-d1 -->
**Figure 1: S3 Reference Style + Prompt to Generated PNG Pipeline — SECTION 6 ARCHITECTURE**

*Lambda reads a reference style image from S3, base64-encodes it alongside the user's text prompt into Stability AI's InvokeModel JSON contract, checks safety filters, and writes the decoded PNG back to S3.*

```mermaid
flowchart LR
    S0["1. Prompt Request: POST /image-gen · JSON payload:"]
    S1["2. S3 Style Input: s3.get_object() · style-reference/"]
    S2["3. InvokeModel API: us.stability.stable · -image-style-guide"]
    S3["4. Safety Check: Inspect finish_ · reasons[0]"]
    S4["5. S3 PNG Output: b64decode(images) · output-images/"]
    S0 -->|"prompt"| S1
    S1 -->|"b64 img"| S2
    S2 -->|"JSON"| S3
    S3 -->|"PNG bytes"| S4
```
<!-- /diagram:m25c-d1 -->

---

<a id="2-converse-vs-invokemodel-bedrock-legacy-model-retirement"></a>

## 2. Converse vs. InvokeModel & Bedrock Legacy Model Retirement

### When to Use `converse()` vs. `invoke_model()`

1. **`bedrock.converse()` (Sections 4 & 5):** Built for **text/multimodal chat and tool-calling** models where the output is an assistant message (`messages` list in, `output.message.content` blocks out).
2. **`bedrock.invoke_model()` (Section 6):** Required for **non-conversational foundation models** — image generators (Stability AI, Amazon Nova Canvas), embedding models (Titan Embeddings, Cohere Embed), and provider-specific raw endpoints. You serialize `body=json.dumps(payload)` according to that model's exact schema and read raw bytes from `response["body"].read()`.

### Why Stable Image Style Guide Replaced Stable Diffusion 3.5 Large

1. **Bedrock `Legacy` lifecycle status:** Older Stability models such as **Stable Diffusion 3.5 Large** were marked **Legacy** on Amazon Bedrock. Any AWS account that has not invoked a Legacy model within the trailing **30 days** receives `AccessDeniedException: ... marked by provider as Legacy`.
2. **Active model + richer capability:** **Stable Image Style Guide** (`us.stability.stable-image-style-guide-v1:0`) is an active Stability model on Bedrock in `us-west-2` and adds **visual style transfer** — keeping brand illustrations, oil-painting brushwork, or watercolor aesthetics consistent across generated images by referencing `style-reference/style.jpg` in S3.

---

<a id="3-binary-to-base64-to-binary-data-flow-safety-filtering"></a>

## 3. Binary-to-Base64-to-Binary Data Flow & Safety Filtering

<!-- diagram:m25c-d2 -->
**Figure 2: Bytes ⇄ Base64 Wire Encoding & Safety Gate — BINARY DATA LIFECYCLE**

*JSON cannot carry raw binary bytes directly; base64 bridges S3 binary image bytes into UTF-8 JSON strings for Bedrock and back into raw PNG bytes for S3.*

```mermaid
flowchart LR
    S0["1. S3 get_object: Body.read() -> · bytes (raw JPEG)"]
    S1["2. Encode Request: b64encode(bytes) · .decode('utf-8')"]
    S2["3. Parse Response: json.loads( · body.read())"]
    S3["4. Decode & Save: b64decode( · images[0])"]
    S0 -->|"b64encode"| S1
    S1 -->|"invoke_model"| S2
    S2 -->|"b64decode"| S3
```
<!-- /diagram:m25c-d2 -->

### Three Defensive Checks Every Image Pipeline Needs

1. **Missing S3 style image guard:** Wrap `s3.get_object(Bucket=S3_BUCKET, Key=STYLE_IMAGE_KEY)` in `try/except` and return a clear message (`"Style image missing - upload it to S3 first"`) rather than an opaque stack trace.
2. **Safety filter check (`finish_reasons`):** Stability AI's content moderation inspects both the prompt and generated output. When a prompt is blocked, `response_body["finish_reasons"][0]` contains the block reason (e.g., `CONTENT_FILTERED`) instead of `None`. Checking `if finish_reason:` and returning **HTTP 400** prevents crashing on missing/empty image data.
3. **`ContentType="image/png"` + IAM `s3:GetObject` AND `s3:PutObject`:** Unlike Sections 4–5 (which only *wrote* to S3), Section 6's Lambda **reads** `style-reference/style.jpg` (`s3:GetObject`) and **writes** `output-images/HHMMSS.png` (`s3:PutObject` with `ContentType="image/png"` so browsers display the PNG directly).

### Code Reference

**Style-Transfer Image Generator Lambda** (`bedrock-agents-code/s06_image_generation/s6_image_generation.py`)

```python
import base64
import json
from datetime import datetime

import boto3
import botocore.config

REGION = "us-west-2"
MODEL_ID = "us.stability.stable-image-style-guide-v1:0"    # Active US inference profile
S3_BUCKET = "your-bucket-name-here"
STYLE_IMAGE_KEY = "style-reference/style.jpg"              # Uploaded once to S3

bedrock = boto3.client(
    "bedrock-runtime",
    region_name=REGION,
    config=botocore.config.Config(read_timeout=300, retries={"max_attempts": 3}),
)
s3 = boto3.client("s3")


def lambda_handler(event, context):
    raw_body = event["body"]
    if event.get("isBase64Encoded"):
        raw_body = base64.b64decode(raw_body).decode("utf-8")
    request = json.loads(raw_body)
    message = request["message"]  # e.g. "a cat running a marathon"

    # 1. Read raw bytes of the reference style picture from S3
    try:
        style_bytes = s3.get_object(Bucket=S3_BUCKET, Key=STYLE_IMAGE_KEY)["Body"].read()
    except Exception as e:
        print(f"Could not read s3://{S3_BUCKET}/{STYLE_IMAGE_KEY}: {e}")
        return {"statusCode": 500, "body": json.dumps("Style image missing - upload it to S3 first")}

    # 2. Build Stability Style Guide JSON payload (binary bytes -> base64 UTF-8 string)
    payload = {
        "prompt": message,
        "image": base64.b64encode(style_bytes).decode("utf-8"),
        "aspect_ratio": "1:1",
        "output_format": "png",
    }

    response = bedrock.invoke_model(
        modelId=MODEL_ID,
        body=json.dumps(payload),
        contentType="application/json",
        accept="application/json",
    )
    response_body = json.loads(response["body"].read())

    # 3. Check content-safety filter before decoding images[0]
    finish_reason = (response_body.get("finish_reasons") or [None])[0]
    if finish_reason:
        return {"statusCode": 400, "body": json.dumps(f"Image not generated: {finish_reason}")}

    # 4. Base64 string -> raw PNG bytes -> S3 with image/png MIME type
    image_bytes = base64.b64decode(response_body["images"][0])
    s3_key = f"output-images/{datetime.now().strftime('%H%M%S')}.png"
    s3.put_object(Bucket=S3_BUCKET, Key=s3_key, Body=image_bytes, ContentType="image/png")

    return {"statusCode": 200, "body": json.dumps(f"Image saved to s3://{S3_BUCKET}/{s3_key}")}
```

**Usage & Sample Output:**

```text
# 1) Upload style reference image once:
$ aws s3 cp style.jpg s3://bedrock-image-demo/style-reference/style.jpg

# 2) Invoke POST /image-generation:
$ curl -s -X POST "https://<api-id>.execute-api.us-west-2.amazonaws.com/dev/image-generation" \
  -H "Content-Type: application/json" \
  -d '{"message": "a cat running a marathon"}'
"Image saved to s3://bedrock-image-demo/output-images/152409.png"
```

---

<a id="4-presigned-preview-urls-comparing-all-3-stage-1-pipelines"></a>

## 4. Presigned Preview URLs & Comparing All 3 Stage-1 Pipelines

### Production Enhancement: Returning a Presigned GET URL

S3 buckets are private by default (**Block Public Access = ON**). Instead of making a bucket public so web users can view generated PNGs, generate a short-lived **Presigned GET URL** (`s3.generate_presigned_url("get_object", Params={"Bucket": S3_BUCKET, "Key": s3_key}, ExpiresIn=3600)`) and return it in the JSON response.

### Stage 1 Side-by-Side Synthesis (Sections 4, 5 & 6)

1. **Section 4 (AI Code Generator):** JSON input (`{key, message}`) → `bedrock.converse()` (Claude Haiku 4.5) → strip reasoning blocks & `` ``` `` fences → S3 `code-output/HHMMSS.py` (`s3:PutObject`).
2. **Section 5 (Meeting Summariser):** Binary `multipart/form-data` upload → base64 decode + `email.message_from_bytes()` MIME walk → `bedrock.converse()` (Claude Haiku 4.5) → S3 `summary-output/HHMMSS.txt` (`text/plain; charset=utf-8`).
3. **Section 6 (Style Image Generator):** JSON input + S3 `style-reference/style.jpg` (`s3:GetObject` → base64) → `bedrock.invoke_model()` (Stability Style Guide) → `finish_reasons` check → base64 decode → S3 `output-images/HHMMSS.png` (`image/png`).
4. **Why Stage 2 (Sections 9–12) is needed next:** In all three Stage-1 apps, **your Python code hardcodes the exact steps** (`1 request → 1 Bedrock call → 1 S3 write`). When a user asks an open-ended, multi-step question (*"Find fine dining in Austin and a pet-friendly Airbnb with a pool, remembering I'm vegetarian"*), hardcoded pipelines give way to **autonomous Strands Agents on Amazon Bedrock AgentCore**.

### Code Reference

**Generating a 1-Hour Presigned Image Preview URL** (`Appendix B — Private S3 Browser Preview Pattern`)

```python
# Keep Block Public Access ON; grant temporary 1-hour read access to just this PNG
preview_url = s3.generate_presigned_url(
    ClientMethod="get_object",
    Params={"Bucket": S3_BUCKET, "Key": s3_key},
    ExpiresIn=3600,  # valid for 60 minutes
)
# -> "https://bedrock-image-demo.s3.us-west-2.amazonaws.com/output-images/152409.png?X-Amz-Algorithm=..."
return {
    "statusCode": 200,
    "headers": {"Content-Type": "application/json"},
    "body": json.dumps({"s3_uri": f"s3://{S3_BUCKET}/{s3_key}", "preview_url": preview_url}),
}
```

**Usage & Sample Output:**

```text
{
  "s3_uri": "s3://bedrock-image-demo/output-images/152409.png",
  "preview_url": "https://bedrock-image-demo.s3.us-west-2.amazonaws.com/output-images/152409.png?X-Amz-Expires=3600&..."
}
```

---

<a id="5-quick-self-check-questions"></a>

## 5. Quick Self-Check Questions

1. **Why does Section 6 call `bedrock.invoke_model()` instead of `bedrock.converse()`?**
   - **A.** Because `converse()` is deprecated for all AWS accounts created after 2025.
   - **B.** `converse()` is designed for conversational text/multimodal chat and tool-calling models, whereas image-synthesis models like Stability AI Stable Image Style Guide are non-chat foundation models taking model-specific JSON payloads and returning base64-encoded PNGs via `invoke_model()`.
   - **C.** Because `invoke_model()` automatically uploads generated PNGs into S3 without `boto3`.
   - **D.** Because `converse()` does not support Cross-Region Inference Profiles (`us.*`).
   - **Answer:** **B** — Use `converse()` for chat/reasoning models and `invoke_model()` for non-conversational image and embedding models.
2. **Why did Section 6 adopt `us.stability.stable-image-style-guide-v1:0` instead of Stable Diffusion 3.5 Large?**
   - **A.** Stable Diffusion 3.5 Large moved to `Legacy` status on Bedrock (blocking accounts that had not called it in the last 30 days), whereas Stable Image Style Guide is an active model that also demonstrates reference-image style transfer.
   - **B.** Stable Diffusion 3.5 Large can only output SVG vector files.
   - **C.** Stable Image Style Guide runs locally inside Lambda CPU memory without calling Bedrock.
   - **D.** Stable Diffusion 3.5 Large requires provisioning dedicated SageMaker GPU instances.
   - **Answer:** **A** — Monitoring Bedrock model lifecycle states (`Active` vs `Legacy` / `EOL`) prevents sudden `AccessDeniedException` failures in new accounts.
3. **Why must `style_bytes` be transformed with `base64.b64encode(style_bytes).decode("utf-8")` when constructing `payload`?**
   - **A.** To resize the style reference picture to 512×512 pixels.
   - **B.** To strip EXIF GPS coordinates from the JPEG header.
   - **C.** `json.dumps(payload)` cannot serialize raw Python `bytes` objects; `b64encode()` converts binary image bytes into ASCII-safe base64 bytes, and `.decode("utf-8")` turns them into a JSON-serializable Python `str`.
   - **D.** Because S3 `get_object()` returns base64 text that must be double-encoded.
   - **Answer:** **C** — `b64encode(...).decode('utf-8')` is the standard Python idiom for embedding binary payloads inside JSON.
4. **What happens if Stability AI's safety filter blocks a prompt and your code skips checking `response_body.get("finish_reasons")`?**
   - **A.** Bedrock automatically retries the prompt with Claude Haiku 4.5.
   - **B.** S3 saves a blank 1×1 transparent PNG and returns HTTP `200`.
   - **C.** API Gateway retries the Lambda invocation 10 times.
   - **D.** Indexing or decoding `response_body["images"][0]` fails (producing an unhandled `500` crash instead of a clean HTTP `400` client response explaining why generation was blocked).
   - **Answer:** **D** — Inspecting `finish_reasons` turns content-moderation blocks into clean, diagnosable `400` responses.
5. **Which S3 IAM permission is required by Section 6's Lambda execution role that Sections 4 and 5 did NOT need?**
   - **A.** `s3:DeleteBucket` so old style images are purged on every call.
   - **B.** `s3:GetObject` on `style-reference/style.jpg` in addition to `s3:PutObject` on `output-images/*`, because Lambda reads the reference style image from S3 before calling Bedrock.
   - **C.** `s3:PutBucketAcl` to make the entire bucket public.
   - **D.** `s3:ListAllMyBuckets` to scan every region.
   - **Answer:** **B** — Sections 4–5 were write-only to S3 (`PutObject`), whereas Section 6 reads `style-reference/style.jpg` (`GetObject`) and writes `output-images/*.png` (`PutObject`).
6. **What happens in a browser if you upload `image_bytes` to S3 without `ContentType="image/png"`?**
   - **A.** S3 defaults the object's MIME type to `binary/octet-stream`, causing browsers to force a raw file download instead of displaying the PNG image inline.
   - **B.** S3 corrupts the PNG header bytes during storage.
   - **C.** Bedrock refuses to generate future images into that bucket.
   - **D.** CloudWatch Logs prints the entire PNG binary stream.
   - **Answer:** **A** — Setting `ContentType="image/png"` ensures S3 serves the proper `Content-Type` HTTP response header when viewing the image.
7. **How should a production web app let an end user view a generated PNG stored in a private S3 bucket without disabling Block Public Access?**
   - **A.** Embed AWS root access keys in the frontend React app so the browser calls `s3.getObject()`.
   - **B.** Base64-encode a 20 MB PNG directly into an HTTP response header.
   - **C.** Call `s3.generate_presigned_url("get_object", Params={"Bucket": ..., "Key": ...}, ExpiresIn=3600)` inside Lambda and return the time-limited HTTPS URL in the JSON response.
   - **D.** Copy the PNG into CloudWatch Logs and share the log stream ARN.
   - **Answer:** **C** — Presigned GET URLs keep the S3 bucket completely private while granting temporary, scoped read access to the single generated object.
8. **What architectural boundary separates Stage 1 (Sections 4–6) from Stage 2 (Sections 9–12)?**
   - **A.** Stage 1 runs in `us-west-2` whereas Stage 2 only runs on local laptops.
   - **B.** Stage 1 hardcodes a fixed single-shot pipeline in Python (`1 request → 1 model call → 1 S3 write`), whereas Stage 2 delegates control flow to an autonomous LLM agent loop (`Model + Prompt + @tool + Loop`) hosted on session-isolated AgentCore microVMs with multi-agent routing and persistent memory.
   - **C.** Stage 1 uses Python whereas Stage 2 requires C++.
   - **D.** Stage 1 uses IAM roles whereas Stage 2 disables all AWS authentication.
   - **Answer:** **B** — Fixed serverless pipelines excel at deterministic single-step transformations; autonomous agents excel when tool selection, multi-step reasoning, and cross-turn memory depend dynamically on user goals.
