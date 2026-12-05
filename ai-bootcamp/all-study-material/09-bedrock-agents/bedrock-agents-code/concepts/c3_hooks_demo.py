"""
c3_hooks_demo.py - Concept check before Section 12's memory hooks. Uses Amazon Bedrock (a few cents).

A HOOK is your function that Strands calls automatically when something happens
inside the agent ("an event"). You don't call it; the agent does.
This demo prints a line for every event so you can see the order they fire in.

Run:  python concepts/c3_hooks_demo.py
"""

import os

os.environ.setdefault("AWS_PROFILE", "bedrock-course")
os.environ.setdefault("AWS_REGION", "us-west-2")

from strands import Agent, tool
from strands.hooks import (
    AfterToolCallEvent,
    AgentInitializedEvent,
    BeforeToolCallEvent,
    HookProvider,
    HookRegistry,
    MessageAddedEvent,
)


@tool
def add(a: int, b: int) -> int:
    """Add two whole numbers."""
    return a + b


class PrintEveryEvent(HookProvider):
    """A hook provider = one class that groups related hook functions."""

    def on_init(self, event: AgentInitializedEvent):
        print("[hook] AgentInitializedEvent  -> the Agent object was just created")

    def on_message(self, event: MessageAddedEvent):
        m = event.message
        part = m["content"][0]
        what = part.get("text") or ("toolUse " + part["toolUse"]["name"] if "toolUse" in part else "toolResult")
        print(f"[hook] MessageAddedEvent      -> role={m['role']}: {str(what)[:60]}")

    def before_tool(self, event: BeforeToolCallEvent):
        print(f"[hook] BeforeToolCallEvent    -> about to run {event.tool_use['name']}({event.tool_use['input']})")

    def after_tool(self, event: AfterToolCallEvent):
        print(f"[hook] AfterToolCallEvent     -> result {event.result['content'][0]}")

    def register_hooks(self, registry: HookRegistry):
        # "When THIS event happens, call THIS function."
        registry.add_callback(AgentInitializedEvent, self.on_init)
        registry.add_callback(MessageAddedEvent, self.on_message)
        registry.add_callback(BeforeToolCallEvent, self.before_tool)
        registry.add_callback(AfterToolCallEvent, self.after_tool)


agent = Agent(
    model="us.anthropic.claude-sonnet-4-6",
    tools=[add],
    hooks=[PrintEveryEvent()],
    callback_handler=None,   # no streaming, so only our hook lines are printed
)
print("\n--- asking: What is 17 + 25? ---")
result = agent("What is 17 + 25? Use the add tool.")
print("\nFinal answer:", result)
