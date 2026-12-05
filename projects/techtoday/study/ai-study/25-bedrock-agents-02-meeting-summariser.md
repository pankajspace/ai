<!--
Source: 25-bedrock-agents-02-meeting-summariser.html
Title: 25.2 Multipart Meeting Notes Summariser (Section 5) | AI Study | TechToday
Description: Serverless meeting transcript summariser handling binary multipart/form-data uploads in AWS Lambda via Python's built-in email MIME parser, Claude Haiku 4.5 Converse, S3 UTF-8 output, and automated teardown.
-->

# 25.2 Multipart Meeting Notes Summariser — Conceptual Revision Guide

A concept-first revision guide for **Section 5** of `09-bedrock-agents` (`section5_meeting_summary_guide.html`, `s05_meeting_summary/`). Extends the serverless Bedrock architecture to accept real file uploads (`curl -F "document=@Tesla_meeting.txt"` or Postman `form-data`), parse **base64-encoded `multipart/form-data`** in AWS Lambda using **zero external packages** (`email.message_from_bytes`), generate structured executive summaries with **Claude Haiku 4.5**, and clean up all AWS resources idempotently via `s5_cleanup.sh`.

## Table of Contents

1. [Big-Picture Architecture: Real File Uploads to S3 Summaries](#1-big-picture-architecture-real-file-uploads-to-s3-summaries)
2. [Anatomy of a Multipart Upload Inside AWS Lambda](#2-anatomy-of-a-multipart-upload-inside-aws-lambda)
3. [Prompt Design & Complete Summariser Implementation](#3-prompt-design-complete-summariser-implementation)
4. [Idempotent Resource Cleanup & IAM Role Teardown (s5_cleanup.sh)](#4-idempotent-resource-cleanup-iam-role-teardown-s5-cleanup-sh)
5. [Payload Limits, Troubleshooting & Production Upgrades](#5-payload-limits-troubleshooting-production-upgrades)
6. [Quick Self-Check Questions](#6-quick-self-check-questions)

---

<a id="1-big-picture-architecture-real-file-uploads-to-s3-summaries"></a>

## 1. Big-Picture Architecture: Real File Uploads to S3 Summaries

**Reference files:** `bedrock-agents-notes/section5_meeting_summary_guide.html`, `bedrock-agents-code/s05_meeting_summary/s5_meeting_summarization.py`, `Tesla_meeting.txt`, `test_event.json`, `s5_cleanup.sh`

<!-- diagram:m25b-d1 -->
**Figure 1: Multipart File Upload & Executive Summary Pipeline — SECTION 5 ARCHITECTURE**

*Users upload raw .txt transcripts as multipart/form-data without JSON-escaping newlines or quotes; Lambda reconstructs the MIME envelope in memory, extracts text, summarises with Claude Haiku 4.5, and writes UTF-8 notes to S3.*

```mermaid
flowchart LR
    S0["1. File Upload: curl -F document=@ · Tesla_meeting.txt"]
    S1["2. API Gateway: POST /meeting- · summary"]
    S2["3. MIME Extractor: b64decode(body) · Prepend Content-"]
    S3["4. Bedrock Converse: Claude Haiku 4.5 · 3-section prompt:"]
    S4["5. S3 UTF-8 Store: summary-output/ · HHMMSS.txt"]
    S0 -->|"form-data"| S1
    S1 -->|"base64"| S2
    S2 -->|"plain str"| S3
    S3 -->|"summary"| S4
```
<!-- /diagram:m25b-d1 -->

### Why File Uploads Beat JSON Strings for Transcripts

1. **Real transcripts contain quotes, tabs, and hundreds of newlines:** Pasting a 20-page meeting transcript into `{"notes": "..."}` breaks JSON syntax unless every `"` and newline is escaped beforehand.
2. **Native browser & CLI ergonomics:** `multipart/form-data` (`curl -F`, HTML `<input type="file">`, Postman `form-data`) streams the raw `.txt` file directly over HTTP with a unique MIME boundary separator.

---

<a id="2-anatomy-of-a-multipart-upload-inside-aws-lambda"></a>

## 2. Anatomy of a Multipart Upload Inside AWS Lambda

### Concept

When `curl -F "document=@Tesla_meeting.txt;type=text/plain"` hits an API Gateway HTTP API, API Gateway splits the HTTP headers and body into separate keys of the Lambda `event` dict and base64-encodes the body.

<!-- diagram:m25b-d2 -->
**Figure 2: Reconstructing the MIME Stream for email.message_from_bytes() — ZERO-DEPENDENCY PARSING**

*Because API Gateway separates headers from body, prepending 'Content-Type: <header>\r\n\r\n' reunites the boundary token with the decoded bytes so Python's built-in email parser walks every part.*

```mermaid
flowchart LR
    S0["1. event[headers]: Lowercase keys! · 'content-type':"]
    S1["2. event[body]: isBase64Encoded: · True"]
    S2["3. Reunited MIME: b'Content-Type: ' · + ct + b'\r\n\r\n'"]
    S3["4. msg.walk(): Filter parts with · text/plain type"]
    S0 -->|"header"| S1
    S1 -->|"bytes"| S2
    S2 -->|"parse"| S3
```
<!-- /diagram:m25b-d2 -->

### Four Subtle Details That Make It Work

1. **Header normalization (`k.lower()`):** API Gateway HTTP APIs (payload format 2.0) lowercase all incoming header names (`content-type`), whereas direct Lambda console test events often use Title-Case (`Content-Type`). Normalizing `{k.lower(): v ...}` handles both.
2. **Conditional base64 decoding:** Binary/multipart requests arrive with `event["isBase64Encoded"] == True`, while plain console tests have `isBase64Encoded: False` (or omitted). Checking the flag supports both seamlessly.
3. **Why `email.message_from_bytes()` works on HTTP `multipart/form-data`:** Both email attachments and HTTP form uploads follow the **MIME standard (RFC 2046 / RFC 7578)**. Prepending `Content-Type: <header>\r\n\r\n` gives Python's standard library everything it needs — eliminating external dependencies (`python-multipart`, `werkzeug`) and Lambda Layers!
4. **Dual-mode fallback (`elif msg.get_content_type() == "text/plain"`):** Supporting raw `text/plain` bodies alongside `multipart/form-data` lets you test with a 3-line `test_event.json` in the Lambda console or `curl --data-binary @file.txt`.

---

<a id="3-prompt-design-complete-summariser-implementation"></a>

## 3. Prompt Design & Complete Summariser Implementation

### Turning Noisy Transcripts into Executive Action Briefs

1. **Explicit three-heading output contract:** Instead of a vague *"Summarize this"* prompt (which yields dense paragraphs), prompting for short bullets under **Key updates**, **Decisions**, and **Action items (with owner)** forces Claude Haiku 4.5 to separate status noise from committed decisions and named owners.
2. **UTF-8 S3 metadata (`ContentType="text/plain; charset=utf-8"`):** Setting `charset=utf-8` on `s3.put_object()` ensures browsers render bullets, em-dashes (`—`), and accented names cleanly when opening the S3 object URL instead of displaying mojibake.
3. **Input validation (`HTTP 400` vs `HTTP 500`):** Missing or non-text uploads return **400 Bad Request** (caller error), whereas Bedrock or S3 failures return **500 Internal Server Error** (server/infrastructure error).

### Code Reference

**Multipart Meeting Summariser Lambda** (`bedrock-agents-code/s05_meeting_summary/s5_meeting_summarization.py`)

```python
import base64
import json
from datetime import datetime
from email import message_from_bytes

import boto3
import botocore.config

REGION = "us-west-2"
MODEL_ID = "us.anthropic.claude-haiku-4-5-20251001-v1:0"
S3_BUCKET = "your-bucket-name-here"

bedrock = boto3.client(
    "bedrock-runtime",
    region_name=REGION,
    config=botocore.config.Config(read_timeout=300, retries={"max_attempts": 3}),
)
s3 = boto3.client("s3")


def extract_text_from_multipart(data: bytes, content_type: str) -> str | None:
    """Extract plain text from multipart/form-data or raw text/plain using stdlib email."""
    # Re-attach Content-Type header (carries boundary=...) in front of raw body bytes
    msg = message_from_bytes(b"Content-Type: " + content_type.encode() + b"\r\n\r\n" + data)

    text_content = ""
    if msg.is_multipart():
        for part in msg.walk():
            if part.get_content_type() == "text/plain":
                text_content += part.get_payload(decode=True).decode("utf-8", errors="replace") + "\n"
    elif msg.get_content_type() == "text/plain":
        text_content = msg.get_payload(decode=True).decode("utf-8", errors="replace")

    return text_content.strip() or None


def generate_summary_from_bedrock(content: str) -> str:
    prompt = (
        "Summarize the following meeting notes.\n"
        "Use short bullet points under three headings: Key updates, Decisions, Action items (with owner).\n\n"
        f"Meeting notes:\n{content}"
    )
    try:
        response = bedrock.converse(
            modelId=MODEL_ID,
            messages=[{"role": "user", "content": [{"text": prompt}]}],
            inferenceConfig={"maxTokens": 4096},
        )
        blocks = response["output"]["message"]["content"]
        return "".join(block["text"] for block in blocks if "text" in block).strip()
    except Exception as e:
        print(f"Error generating the summary: {e}")
        return ""


def lambda_handler(event, context):
    headers = {k.lower(): v for k, v in (event.get("headers") or {}).items()}
    content_type = headers.get("content-type", "text/plain")

    body = event.get("body") or ""
    data = base64.b64decode(body) if event.get("isBase64Encoded") else body.encode("utf-8")

    text_content = extract_text_from_multipart(data, content_type)
    if not text_content:
        return {"statusCode": 400, "body": json.dumps("Failed to extract content - send a .txt file")}

    summary = generate_summary_from_bedrock(text_content)
    if not summary:
        return {"statusCode": 500, "body": json.dumps("Summary generation failed - check CloudWatch logs")}

    s3_key = f"summary-output/{datetime.now().strftime('%H%M%S')}.txt"
    s3.put_object(Bucket=S3_BUCKET, Key=s3_key, Body=summary, ContentType="text/plain; charset=utf-8")
    return {"statusCode": 200, "body": json.dumps(f"Summary generation finished: s3://{S3_BUCKET}/{s3_key}")}
```

**Usage & Sample Output:**

```text
# 1) Lambda Console Test Event (s05_meeting_summary/test_event.json):
{
  "headers": {"content-type": "text/plain"},
  "isBase64Encoded": false,
  "body": "Sprint review: Auth shipped. Decision: delay billing v2 to Monday. Action: Priya to update API docs."
}

# 2) Multipart upload from CloudShell / terminal:
$ curl -s -X POST "https://<api-id>.execute-api.us-west-2.amazonaws.com/dev/meeting-summary" \
  -F "document=@Tesla_meeting.txt;type=text/plain"
"Summary generation finished: s3://bedrock-meeting-demo/summary-output/151044.txt"
```

---

<a id="4-idempotent-resource-cleanup-iam-role-teardown-s5-cleanup-sh"></a>

## 4. Idempotent Resource Cleanup & IAM Role Teardown (s5_cleanup.sh)

### Why Deleting IAM Roles via CLI Requires Policy Detachment First

1. **Pre-flight audit + explicit confirmation:** `s5_cleanup.sh` first lists every live resource (`bedrock-meeting-api`, `bedrock-meeting-summary` Lambda, S3 bucket, `/aws/lambda/...` log group, and `bedrock-meeting-summary-role-*` IAM role) and prompts `Type yes to continue` before touching anything.
2. **Emptying S3 buckets (`aws s3 rb ... --force`):** Standard `s3api delete-bucket` fails on non-empty buckets; `s3 rb --force` deletes all summary objects first and then removes the bucket.
3. **Three-step IAM role deletion rule:** AWS IAM refuses `delete-role` if any policy is still attached. The cleanup script systematically:
   1. Detaches every **attached managed policy** (`detach-role-policy`), deleting custom customer-managed policies (`arn:aws:iam::<acct>:policy/...`) while leaving AWS-managed policies (`arn:aws:iam::aws:policy/...`) intact.
   2. Deletes every **inline role policy** (`delete-role-policy`).
   3. Deletes the **IAM role** (`delete-role`) and re-runs `check()` to verify a clean slate.

### Code Reference

**Idempotent Section 5 Cleanup Script** (`bedrock-agents-code/s05_meeting_summary/s5_cleanup.sh`)

```bash
#!/usr/bin/env bash
export AWS_PAGER=""
R=us-west-2
BUCKET=your-bucket-name-here
FN=bedrock-meeting-summary
API_IDS=$(aws apigatewayv2 get-apis --region "$R" --query "Items[?Name=='bedrock-meeting-api'].ApiId" --output text 2>/dev/null)
ROLES=$(aws iam list-roles --query "Roles[?starts_with(RoleName,'bedrock-meeting-summary-role-')].RoleName" --output text 2>/dev/null)

# 1. Delete public HTTP API, Lambda compute, non-empty S3 bucket, and CloudWatch log group
for a in $API_IDS; do aws apigatewayv2 delete-api --api-id "$a" --region "$R"; done
aws lambda delete-function --function-name "$FN" --region "$R" >/dev/null 2>&1
aws s3 rb "s3://$BUCKET" --force >/dev/null 2>&1
aws logs delete-log-group --log-group-name "/aws/lambda/$FN" --region "$R" 2>/dev/null

# 2. Detach managed policies, delete custom policies & inline policies, then delete IAM role
for r in $ROLES; do
  for p in $(aws iam list-attached-role-policies --role-name "$r" --query 'AttachedPolicies[].PolicyArn' --output text); do
    aws iam detach-role-policy --role-name "$r" --policy-arn "$p"
    case $p in arn:aws:iam::aws:policy/*) ;; *) aws iam delete-policy --policy-arn "$p" ;; esac
  done
  for p in $(aws iam list-role-policies --role-name "$r" --query 'PolicyNames[]' --output text); do
    aws iam delete-role-policy --role-name "$r" --policy-name "$p"
  done
  aws iam delete-role --role-name "$r"
done
```

**Usage & Sample Output:**

```text
$ bash s5_cleanup.sh
This will PERMANENTLY delete:
  API        a1b2c3d4e5 (bedrock-meeting-api)
  Lambda     bedrock-meeting-summary
  S3 bucket  bedrock-meeting-demo (and every file in it)
  Log group  /aws/lambda/bedrock-meeting-summary
  IAM role   bedrock-meeting-summary-role-9x8y7z (+ the log policy Lambda made for it)
Type yes to continue: yes

Checking again...
All gone ✓
```

---

<a id="5-payload-limits-troubleshooting-production-upgrades"></a>

## 5. Payload Limits, Troubleshooting & Production Upgrades

### Scaling Beyond Synchronous Uploads

1. **API Gateway HTTP API 10 MB payload limit & Lambda 6 MB sync payload limit:** Synchronous uploads through API Gateway → Lambda work great for `.txt` meeting notes (typically 5–200 KB). For large audio recordings or 50 MB PDFs, issue an **S3 Presigned PUT URL** so clients upload directly to S3, then trigger summarization asynchronously via **S3 Event Notifications** (`s3:ObjectCreated:*` → Lambda).
2. ** Postman `Content-Type` header gotcha:** In Postman, when selecting **Body → form-data** and choosing `File`, **do not manually type a `Content-Type` header** in the Headers tab — let Postman auto-generate `multipart/form-data; boundary=...`, otherwise `email.message_from_bytes()` will lack the boundary token and return HTTP `400`!
3. **`curl -F` syntax tip:** Always include `;type=text/plain` (`curl -F "document=@Tesla_meeting.txt;type=text/plain"`) if a file has an unusual extension (like `.md` or `.log`) so its MIME part carries `Content-Type: text/plain`.

---

<a id="6-quick-self-check-questions"></a>

## 6. Quick Self-Check Questions

1. **Why does `extract_text_from_multipart()` prepend `b"Content-Type: " + content_type.encode() + b"\r\n\r\n"` in front of `data` before calling `email.message_from_bytes()`?**
   - **A.** Because `bedrock.converse()` requires RFC 822 email headers inside the user prompt.
   - **B.** Because `base64.b64decode()` strips the first line of every uploaded `.txt` file.
   - **C.** Because API Gateway places HTTP headers in `event["headers"]` and only the body in `event["body"]`; reuniting the `Content-Type` header (which carries the `boundary=...` token) with the body creates a valid MIME message that Python's standard library parses with zero external packages.
   - **D.** Because S3 rejects files that do not start with `Content-Type:`.
   - **Answer:** **C** — The multipart boundary string lives in the `content-type` header, not the body; prepending it lets `email.message_from_bytes()` split and decode every MIME part natively.
2. **How does API Gateway HTTP API (payload v2.0) deliver a `multipart/form-data` upload inside the Lambda `event` dictionary?**
   - **A.** Header names are lowercased (`event["headers"]["content-type"]`), `event["body"]` is base64-encoded, and `event["isBase64Encoded"]` is set to `True`.
   - **B.** Uploaded files are written automatically to `/tmp/uploads/` before `lambda_handler` starts.
   - **C.** Each form field is parsed into `event["multipart"]["fields"]` as UTF-8 strings.
   - **D.** Header names are uppercased (`CONTENT_TYPE`) and `event["body"]` is a raw `bytes` object.
   - **Answer:** **A** — Normalizing header keys with `k.lower()` and checking `event.get("isBase64Encoded")` handles API Gateway HTTP API v2 binary/multipart delivery reliably.
3. **What causes HTTP `400 Failed to extract content` if a developer manually sets `Content-Type: multipart/form-data` in Postman's Headers tab while uploading a file?**
   - **A.** API Gateway blocks Postman's `User-Agent` header by default.
   - **B.** Manually overriding `Content-Type` omits the auto-generated `; boundary=----WebKitFormBoundary...` parameter, so `msg.is_multipart()` cannot locate part boundaries and extracts zero `text/plain` parts.
   - **C.** Postman encrypts `.txt` files with AES-256 unless `Accept: image/png` is set.
   - **D.** Lambda requires the form field name to be strictly `file_01`.
   - **Answer:** **B** — Without the exact `boundary=...` parameter matching the body delimiters, no MIME parser can split `multipart/form-data` parts.
4. **Why does `extract_text_from_multipart()` also include `elif msg.get_content_type() == "text/plain":`?**
   - **A.** To convert PNG images into ASCII art.
   - **B.** To compress summaries before uploading to S3.
   - **C.** Because Claude Haiku 4.5 returns its output as `message/rfc822`.
   - **D.** So the exact same Lambda function works with simple raw-text console tests (`test_event.json` with `isBase64Encoded: false`) and `curl --data-binary` requests in addition to `multipart/form-data` file uploads.
   - **Answer:** **D** — Supporting plain `text/plain` alongside `multipart/form-data` makes unit testing and console smoke-testing effortless.
5. **Why does `s5_meeting_summarization.py` pass `ContentType="text/plain; charset=utf-8"` to `s3.put_object()`?**
   - **A.** So browsers opening the S3 object display UTF-8 characters (bullets, accents, em-dashes) inline cleanly instead of misinterpreting the encoding or forcing a binary download.
   - **B.** Because S3 charges 50% less storage for `text/plain` objects than `binary/octet-stream`.
   - **C.** Because IAM `s3:PutObject` fails whenever `ContentType` is omitted.
   - **D.** Because `charset=utf-8` automatically translates summaries into English.
   - **Answer:** **A** — Explicit `ContentType` + `charset=utf-8` metadata ensures proper browser rendering of LLM-generated punctuation and international names.
6. **In `s5_cleanup.sh`, why must attached managed policies and inline policies be removed before calling `aws iam delete-role`?**
   - **A.** Because `delete-role` otherwise deletes every S3 bucket in the AWS account.
   - **B.** Because AWS IAM charges $10 per attached policy if `delete-role` is called directly.
   - **C.** AWS IAM enforces a safety invariant refusing to delete any role that still has attached managed policies or inline policies; they must be detached/deleted first, and `arn:aws:iam::aws:policy/*` AWS-managed policies must only be detached (never deleted).
   - **D.** Because CloudWatch log groups lock IAM roles for 7 days unless policies are detached.
   - **Answer:** **C** — IAM roles cannot be deleted while policies remain attached, and customer cleanup scripts must never attempt `delete-policy` on shared AWS-managed policies (`arn:aws:iam::aws:policy/*`).
7. **What architecture change is recommended when meeting uploads grow from 50 KB `.txt` transcripts to 50 MB multi-hour recordings or large PDFs?**
   - **A.** Base64-encode the 50 MB file twice and increase API Gateway's timeout to 2 hours.
   - **B.** Have Lambda issue an **S3 Presigned PUT URL** so the client uploads directly to S3 (bypassing API Gateway's 10 MB / Lambda's 6 MB synchronous payload limits), and trigger summarization asynchronously via S3 Event Notifications.
   - **C.** Store the 50 MB file inside a DynamoDB item attribute.
   - **D.** Pass the file inside URL query-string parameters.
   - **Answer:** **B** — Direct-to-S3 presigned uploads + event-driven processing is the canonical serverless pattern for payloads exceeding API Gateway/Lambda synchronous limits.
8. **Why does the summarization prompt explicitly ask for three headings (*Key updates*, *Decisions*, *Action items with owner*)?**
   - **A.** Explicit structural instructions constrain free-form LLM prose into a predictable, scannable executive format that separates status chatter from concrete decisions and accountable owners.
   - **B.** Because `bedrock.converse()` raises a schema error if fewer than three headings are requested.
   - **C.** Because S3 prefixes are parsed from the Markdown headings inside the summary.
   - **D.** Because Claude Haiku 4.5 only reads the first three sentences of `Tesla_meeting.txt`.
   - **Answer:** **A** — Specifying exact output sections and owner attribution turns a noisy multi-speaker transcript into immediately actionable engineering notes.
