"""
Bedrock Image Generator - Lambda function
Section 6 of the AWS Bedrock hands-on series by Shivank Agrawal, Dec 2026.

Flow:  Postman / curl sends a prompt  ->  API Gateway (POST /image-generation)  ->  this Lambda
       ->  Amazon Bedrock (Stability AI "Stable Image Style Guide") draws the image  ->  PNG saved to S3

Why Style Guide and not Stable Diffusion 3.5?
SD3.5 Large is now "Legacy" on Bedrock: accounts that have not used it in the last 30 days get
"Access denied ... marked by provider as Legacy". Style Guide is an active Stability model. It needs
one extra input: a reference picture whose style it copies (kept in your S3 bucket).

Author: Shivank Agrawal
"""
import base64
import json
from datetime import datetime

import boto3
import botocore.config

# ---------- settings you change ----------
REGION = "us-west-2"                                        # Oregon
MODEL_ID = "us.stability.stable-image-style-guide-v1:0"     # Stability AI Stable Image Style Guide
S3_BUCKET = "your-bucket-name-here"                         # <-- put YOUR bucket name here (Step 3)
STYLE_IMAGE_KEY = "style-reference/style.jpg"               # the picture whose style you want to copy
# ------------------------------------------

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
    message = request["message"]  # the picture you want, e.g. "a cat running a marathon"
    print(f"Prompt: {message}")

    # 1. Load the style reference picture from S3 (it must be uploaded once - see the guide)
    try:
        style_bytes = s3.get_object(Bucket=S3_BUCKET, Key=STYLE_IMAGE_KEY)["Body"].read()
    except Exception as e:
        print(f"Could not read the style image s3://{S3_BUCKET}/{STYLE_IMAGE_KEY}: {e}")
        return {"statusCode": 500, "body": json.dumps("Style image missing - upload it to S3 first")}

    # 2. Ask Bedrock for a new image: your prompt, painted in the style of the reference picture
    payload = {
        "prompt": message,
        "image": base64.b64encode(style_bytes).decode("utf-8"),
        "aspect_ratio": "1:1",     # square image
        "output_format": "png",
    }

    try:
        response = bedrock.invoke_model(
            modelId=MODEL_ID,
            body=json.dumps(payload),
            contentType="application/json",
            accept="application/json",
        )
        response_body = json.loads(response["body"].read())
    except Exception as e:
        print(f"Error generating the image: {e}")
        return {"statusCode": 500, "body": json.dumps("Image generation failed - check CloudWatch logs")}

    # If Stability's safety filter blocked the prompt, finish_reasons says why
    finish_reason = (response_body.get("finish_reasons") or [None])[0]
    if finish_reason:
        print(f"Image blocked: {finish_reason}")
        return {"statusCode": 400, "body": json.dumps(f"Image not generated: {finish_reason}")}

    image_bytes = base64.b64decode(response_body["images"][0])  # the PNG, decoded from base64

    # 3. Save the PNG to S3
    current_time = datetime.now().strftime("%H%M%S")  # Lambda clock is UTC (IST = UTC + 5:30)
    s3_key = f"output-images/{current_time}.png"

    try:
        s3.put_object(Bucket=S3_BUCKET, Key=s3_key, Body=image_bytes, ContentType="image/png")
        print(f"Image saved to s3://{S3_BUCKET}/{s3_key}")
    except Exception as e:
        print(f"Error when saving the image to S3: {e}")
        return {"statusCode": 500, "body": json.dumps("Saving to S3 failed - check CloudWatch logs")}

    return {
        "statusCode": 200,
        "body": json.dumps(f"Image saved to s3://{S3_BUCKET}/{s3_key}"),
    }
