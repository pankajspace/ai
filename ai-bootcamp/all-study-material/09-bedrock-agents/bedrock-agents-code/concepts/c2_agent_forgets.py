"""
c2_agent_forgets.py - Concept check before Section 12. Uses Amazon Bedrock (a few cents).

Question: where does an agent keep the conversation?
Answer:   in a plain Python list, agent.messages, inside the running program.
So a NEW Agent object (or a restarted program, or a new AgentCore microVM) starts empty.
That is the problem AgentCore Memory solves in Section 12.

Run:  python concepts/c2_agent_forgets.py
"""

import os

os.environ.setdefault("AWS_PROFILE", "bedrock-course")
os.environ.setdefault("AWS_REGION", "us-west-2")

from strands import Agent

MODEL = "us.anthropic.claude-sonnet-4-6"

# callback_handler=None -> don't stream the answer to the screen; we print it ourselves.
agent = Agent(model=MODEL, system_prompt="Answer in one short sentence.", callback_handler=None)

print("Agent 1 >", agent("Hi, my name is Priya and I live in Pune."))
print("Agent 1 >", agent("What is my name?"))

print("\nWhat agent 1 keeps in agent.messages:")
for m in agent.messages:
    print(f"  {m['role']:<9} {m['content'][0]['text'][:70]}")

# A brand-new agent object: its agent.messages list is empty.
agent2 = Agent(model=MODEL, system_prompt="Answer in one short sentence.", callback_handler=None)
print("\nAgent 2 >", agent2("What is my name?"))
print("Agent 2 has", len(agent2.messages), "messages: only this one question and its answer.")
