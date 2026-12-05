"""
strands_claude.py - Section 10, step 2: the SAME agent, ready for AgentCore Runtime.

Compared with strands_claude_local.py only three things changed (marked NEW):
  1. we import BedrockAgentCoreApp
  2. we create app = BedrockAgentCoreApp()
  3. @app.entrypoint marks the function AgentCore must call, and app.run() starts the server

BedrockAgentCoreApp is a small web server. AgentCore starts it inside a micro
virtual machine (microVM) and talks to it on port 8080 through two URLs:
    GET  /ping         -> "I am alive"   (health check)
    POST /invocations  -> runs the function marked @app.entrypoint with your JSON

This file runs INSIDE AWS, so there is no AWS_PROFILE line here: in AWS the
agent gets its permissions from its IAM execution role, not from your login.
"""

from strands import Agent, tool
from strands.models import BedrockModel
from bedrock_agentcore.runtime import BedrockAgentCoreApp   # NEW (1)

app = BedrockAgentCoreApp()                                  # NEW (2)


@tool
def weather():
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
    if operator == "+":
        return a + b
    if operator == "-":
        return a - b
    if operator == "*":
        return a * b
    if operator == "/":
        return a / b
    raise ValueError(f"Unknown operator: {operator}")


model_id = "us.anthropic.claude-sonnet-4-6"
model = BedrockModel(model_id=model_id)

agent = Agent(
    model=model,
    tools=[calculator, weather],
    system_prompt="You are a helpful assistant. You can help with math calculations, and tell the weather",
)


@app.entrypoint                                              # NEW (3)
def strands_agent_bedrock(payload):
    """AgentCore calls this with the JSON you send, for example {"prompt": "what is 2+2"}."""
    user_input = payload.get("prompt")
    response = agent(user_input)
    # Whatever we return is sent back to the caller as the response.
    return response.message["content"][0]["text"]


if __name__ == "__main__":
    app.run()   # starts the web server on port 8080 (AgentCore does this for us)
