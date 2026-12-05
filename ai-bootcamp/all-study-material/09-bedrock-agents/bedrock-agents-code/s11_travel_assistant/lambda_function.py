"""
lambda_function.py - Section 11: the public "front door" to the travel assistant.

    your app --HTTPS POST /invoke-agent--> API Gateway --> this Lambda --> AgentCore Runtime

Why a Lambda in the middle? Calling AgentCore needs AWS credentials, and those
must never live inside a website or phone app. The Lambda has an IAM role, so
it can make the signed call for us; API Gateway gives it a normal public URL.

Where this file goes: AWS console > Lambda > your function > Code tab.
Paste it into lambda_function.py there, replacing everything, then click Deploy.

The request body the API expects (JSON):
    {"prompt": "Find restaurants in Los Angeles",     <- required
     "sessionId": "...36-character id..."}            <- optional; send the same one to continue a chat
"""

import json
import uuid

import boto3

# PASTE your agent's ARN between the quotes. Where to find it:
#   - the last line printed by deploy_agentcore.py ("Agent ARN: ..."), or
#   - console: Amazon Bedrock AgentCore > Agents > travel_assistant_course > Configuration > Runtime ARN (copy icon)
# It looks like: arn:aws:bedrock-agentcore:us-west-2:<12-digit account>:runtime/travel_assistant_course-<10 characters>
AGENT_RUNTIME_ARN = "PASTE-YOUR-AGENT-ARN-HERE"

# Created once when the Lambda starts and reused by later requests (faster).
# The region must be the region of the agent.
client = boto3.client("bedrock-agentcore", region_name="us-west-2")


def lambda_handler(event, context):
    """Lambda calls this function (the name is fixed) once per request.

    event   = the HTTP request, as API Gateway describes it
    context = run-time info about this Lambda call (we don't need it)
    """
    # API Gateway puts the request body in event["body"] as TEXT, so we parse it.
    body = json.loads(event.get("body") or "{}")

    prompt = body.get("prompt")
    if not prompt:
        return {"statusCode": 400, "body": json.dumps({"error": "prompt is required"})}

    # One session ID = one conversation (and one microVM). Reuse the caller's ID so
    # follow-up questions keep their context; otherwise start a new conversation.
    # A UUID has 36 characters (AgentCore needs at least 33). A session lives up to 8 hours.
    session_id = body.get("sessionId") or str(uuid.uuid4())

    response = client.invoke_agent_runtime(
        agentRuntimeArn=AGENT_RUNTIME_ARN,
        runtimeSessionId=session_id,
        payload=json.dumps({"prompt": prompt}),   # becomes `payload` in travel_assistant.invoke()
        qualifier="DEFAULT",                      # endpoint name; DEFAULT = latest version
    )

    # The agent's {"response": "..."} arrives as bytes; read and parse it.
    result = json.loads(response["response"].read())

    return {
        "statusCode": 200,
        "headers": {"Content-Type": "application/json"},
        "body": json.dumps({"response": result["response"], "sessionId": session_id}),
    }
