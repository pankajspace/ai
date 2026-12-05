"""
Bedrock Code Generation - Lambda function
Section 4 of the AWS Bedrock hands-on series by Shivank Agrawal, Dec 2026.

Flow:  CloudShell curl / Postman  ->  API Gateway (POST /code-generation)  ->  this Lambda
       ->  Amazon Bedrock (Claude Haiku 4.5)  ->  generated code saved to S3

Author: Shivank Agrawal
"""
import base64
import json
from datetime import datetime

import boto3
import botocore.config

# ---------- settings you change ----------
REGION = "us-west-2"                                    # Oregon
MODEL_ID = "us.anthropic.claude-haiku-4-5-20251001-v1:0"  # Claude Haiku 4.5 (US inference profile)
S3_BUCKET = "your-bucket-name-here"                     # <-- put YOUR bucket name here
# ------------------------------------------

bedrock = boto3.client(
    "bedrock-runtime",
    region_name=REGION,
    config=botocore.config.Config(read_timeout=300, retries={"max_attempts": 3}),
)
s3 = boto3.client("s3")


def generate_code_using_bedrock(message: str, language: str) -> str:
    """Ask Claude on Bedrock to write code. Returns the code, or "" if something failed."""
    prompt = (
        f"Write {language} code for the following instructions: {message}.\n"
        "Reply with only the code. Comments inside the code are fine. No markdown fences."
    )

    try:
        # Converse = one request shape that works for every Bedrock chat model
        response = bedrock.converse(
            modelId=MODEL_ID,
            messages=[{"role": "user", "content": [{"text": prompt}]}],
            inferenceConfig={"maxTokens": 4096},  # upper limit on the reply length
        )
        # The reply is a list of blocks. Keep only the text blocks (skip any "thinking" blocks).
        blocks = response["output"]["message"]["content"]
        code = "".join(block["text"] for block in blocks if "text" in block).strip()
        if code.startswith("```"):  # the model sometimes wraps code in ``` fences - cut them off
            code = code.split("\n", 1)[-1].rsplit("```", 1)[0]
        return code.strip()
    except Exception as e:
        print(f"Error generating the code: {e}")
        return ""


def save_code_to_s3_bucket(code: str, s3_bucket: str, s3_key: str) -> bool:
    """Upload the code as a file to S3. Returns True if it worked."""
    try:
        s3.put_object(Bucket=s3_bucket, Key=s3_key, Body=code)
        print(f"Code saved to s3://{s3_bucket}/{s3_key}")
        return True
    except Exception as e:
        print(f"Error when saving the code to S3: {e}")
        return False


def lambda_handler(event, context):
    # API Gateway puts the JSON you sent from Postman/curl inside event["body"] as a string
    raw_body = event["body"]
    if event.get("isBase64Encoded"):
        raw_body = base64.b64decode(raw_body).decode("utf-8")
    request = json.loads(raw_body)

    message = request["message"]  # e.g. "implement binary search"
    language = request["key"]     # e.g. "python"  (the language goes in the field "key")
    print(message, language)

    generated_code = generate_code_using_bedrock(message, language)
    if not generated_code:
        return {"statusCode": 500, "body": json.dumps("Code generation failed - check CloudWatch logs")}

    current_time = datetime.now().strftime("%H%M%S")  # Lambda clock is UTC (IST = UTC + 5:30)
    s3_key = f"code-output/{current_time}.py"

    if not save_code_to_s3_bucket(generated_code, S3_BUCKET, s3_key):
        return {"statusCode": 500, "body": json.dumps("Saving to S3 failed - check CloudWatch logs")}

    return {
        "statusCode": 200,
        "body": json.dumps(f"Code generation complete: s3://{S3_BUCKET}/{s3_key}"),
    }
