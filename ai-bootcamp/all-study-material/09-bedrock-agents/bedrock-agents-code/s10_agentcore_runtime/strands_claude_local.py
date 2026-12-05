"""
strands_claude_local.py - Section 10, step 1: a tiny agent that runs ON YOUR LAPTOP.

Before we put anything in the cloud, we check that the agent itself works.
This is the first version of the file. It has NO
AgentCore code yet: it just reads a question from the command line, lets the
agent answer, and exits.

Run it (the notebook does this for you):
    python strands_claude_local.py '{"prompt": "what is the weather like? do i need a jacket today?"}'

What happens:
    your question --> Agent --> Claude Sonnet 4.6 on Amazon Bedrock
                         |--> weather()     (our fake weather tool)
                         |--> calculator()  (a small maths tool we write ourselves)
"""

import argparse   # reads the text you type after the file name on the command line
import json       # turns the text '{"prompt": "..."}' into a Python dictionary
import os

# On your laptop, boto3 (and so Strands) must know WHICH saved AWS login to use.
# "bedrock-course" is the profile name you chose in `aws configure sso`.
# setdefault = only set it if you did not already set it in the terminal.
os.environ.setdefault("AWS_PROFILE", "bedrock-course")
os.environ.setdefault("AWS_REGION", "us-west-2")

from strands import Agent, tool              # Agent = the brain loop, tool = decorator for our functions
from strands.models import BedrockModel      # tells Strands to use a model hosted on Amazon Bedrock


@tool
def weather():
    """Get the current weather."""
    # A FAKE tool: it always returns the same sentence. The point is to see the
    # agent decide to call a tool, not to build a real weather service.
    return "very hot and UV levels are around 11"


# strands-agents-tools used to offer a ready-made "calculator", but it was
# removed in version 0.9.0, so we write our own. It is also a good example
# of a tool WITH parameters: the type hints and the Args section tell the model what to send.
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


# Which model answers: Claude Sonnet 4.6, named here so you always know.
# "us." = a cross-region inference profile: Bedrock may run the
# request in any US region with free capacity (us-east-1, us-east-2, us-west-2).
model_id = "us.anthropic.claude-sonnet-4-6"

model = BedrockModel(model_id=model_id)

agent = Agent(
    model=model,
    tools=[calculator, weather],     # the agent may call these when it thinks they help
    system_prompt="You are a helpful assistant. You can help with math calculations, and tell the weather",
)


def strands_agent_bedrock(payload):
    """Take {"prompt": "..."} and return the agent's answer as plain text."""
    user_input = payload.get("prompt")
    response = agent(user_input)                     # runs the full think -> tool -> answer loop
    return response.message["content"][0]["text"]   # the final answer text


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("payload", type=str)         # the '{"prompt": ...}' text
    args = parser.parse_args()
    # Strands already prints the answer while it streams, so we don't print again.
    response = strands_agent_bedrock(json.loads(args.payload))
