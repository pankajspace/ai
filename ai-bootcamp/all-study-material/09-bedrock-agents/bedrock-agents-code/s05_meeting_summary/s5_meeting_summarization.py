"""
Bedrock Meeting Notes Summariser - Lambda function
Section 5 of the AWS Bedrock hands-on series by Shivank Agrawal, Dec 2026.

Flow:  Postman / curl uploads a .txt file  ->  API Gateway (POST /meeting-summary)  ->  this Lambda
       ->  Amazon Bedrock (Claude Haiku 4.5) writes a summary  ->  summary saved to S3 as .txt

Author: Shivank Agrawal
"""
import base64
import json
from datetime import datetime
from email import message_from_bytes

import boto3
import botocore.config

# ---------- settings you change ----------
REGION = "us-west-2"                                    # Oregon
MODEL_ID = "us.anthropic.claude-haiku-4-5-20251001-v1:0"  # Claude Haiku 4.5 (US inference profile)
S3_BUCKET = "your-bucket-name-here"                     # <-- put YOUR bucket name here (Step 3)
# ------------------------------------------

bedrock = boto3.client(
    "bedrock-runtime",
    region_name=REGION,
    config=botocore.config.Config(read_timeout=300, retries={"max_attempts": 3}),
)
s3 = boto3.client("s3")


def extract_text_from_multipart(data: bytes, content_type: str):
    """Pull the plain text out of the uploaded file. Returns the text, or None."""
    # The body on its own has no headers. We put the Content-Type header back in front of it,
    # because that header holds the "boundary" that separates the parts of a form-data upload.
    msg = message_from_bytes(b"Content-Type: " + content_type.encode() + b"\r\n\r\n" + data)

    text_content = ""
    if msg.is_multipart():
        # form-data upload (Postman "form-data" or curl -F): keep every text/plain part
        for part in msg.walk():
            if part.get_content_type() == "text/plain":
                text_content += part.get_payload(decode=True).decode("utf-8", errors="replace") + "\n"
    elif msg.get_content_type() == "text/plain":
        # raw text upload (Postman "binary" / curl --data-binary)
        text_content = msg.get_payload(decode=True).decode("utf-8", errors="replace")

    return text_content.strip() or None


def generate_summary_from_bedrock(content: str) -> str:
    """Ask Claude on Bedrock to summarise the notes. Returns the summary, or "" if it failed."""
    prompt = (
        "Summarize the following meeting notes.\n"
        "Use short bullet points under three headings: Key updates, Decisions, Action items (with owner).\n\n"
        f"Meeting notes:\n{content}"
    )

    try:
        # Converse = one request shape that works for every Bedrock chat model
        response = bedrock.converse(
            modelId=MODEL_ID,
            messages=[{"role": "user", "content": [{"text": prompt}]}],
            inferenceConfig={"maxTokens": 4096},
        )
        blocks = response["output"]["message"]["content"]
        summary = "".join(block["text"] for block in blocks if "text" in block)
        return summary.strip()
    except Exception as e:
        print(f"Error generating the summary: {e}")
        return ""


def save_summary_to_s3_bucket(summary: str, s3_bucket: str, s3_key: str) -> bool:
    """Upload the summary as a .txt file to S3. Returns True if it worked."""
    try:
        s3.put_object(Bucket=s3_bucket, Key=s3_key, Body=summary, ContentType="text/plain; charset=utf-8")
        print(f"Summary saved to s3://{s3_bucket}/{s3_key}")
        return True
    except Exception as e:
        print(f"Error when saving the summary to S3: {e}")
        return False


def lambda_handler(event, context):
    # API Gateway sends header names in lowercase
    headers = {k.lower(): v for k, v in (event.get("headers") or {}).items()}
    content_type = headers.get("content-type", "text/plain")

    # File uploads arrive base64-encoded; plain text may not be
    body = event.get("body") or ""
    data = base64.b64decode(body) if event.get("isBase64Encoded") else body.encode("utf-8")

    text_content = extract_text_from_multipart(data, content_type)
    if not text_content:
        return {"statusCode": 400, "body": json.dumps("Failed to extract content - send a .txt file")}
    print(f"Received {len(text_content)} characters of meeting notes")

    summary = generate_summary_from_bedrock(text_content)
    if not summary:
        return {"statusCode": 500, "body": json.dumps("Summary generation failed - check CloudWatch logs")}

    current_time = datetime.now().strftime("%H%M%S")  # Lambda clock is UTC (IST = UTC + 5:30)
    s3_key = f"summary-output/{current_time}.txt"

    if not save_summary_to_s3_bucket(summary, S3_BUCKET, s3_key):
        return {"statusCode": 500, "body": json.dumps("Saving to S3 failed - check CloudWatch logs")}

    return {
        "statusCode": 200,
        "body": json.dumps(f"Summary generation finished: s3://{S3_BUCKET}/{s3_key}"),
    }
