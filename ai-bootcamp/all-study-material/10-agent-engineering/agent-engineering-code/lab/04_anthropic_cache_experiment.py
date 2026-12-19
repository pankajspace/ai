"""Anthropic automatic prompt caching: run the same multi-turn chat with and without caching.

Usage: python 04_anthropic_cache_experiment.py            (A vs B)
       python 04_anthropic_cache_experiment.py --break    (also run C: timestamp at the top breaks the cache)
"""
import sys
import time

from anthropic import Anthropic
from dotenv import load_dotenv

load_dotenv()
client = Anthropic()

MODEL = "claude-sonnet-4-6"
P_IN, P_WRITE, P_READ = 3.00, 3.75, 0.30  # $ per 1M tokens
POLICY = "Control 4.2: access reviews must be completed quarterly and evidenced. " * 700  # ~8,000 tokens
QUESTIONS = [
    "Summarise the access review requirement.",
    "Who must sign off on the evidence?",
    "What happens if a review is late?",
    "List the evidence we need to keep.",
]


def run(caching: bool, break_cache: bool = False) -> float:
    prefix = "You are a compliance reviewer. Answer from the policy only.\n\n" + POLICY
    if break_cache:
        prefix = f"Current time: {time.time()}\n" + prefix  # dynamic text first = no prefix match
    messages, total = [], 0.0
    for turn, q in enumerate(QUESTIONS, 1):
        messages.append({"role": "user", "content": q})
        kwargs = {"model": MODEL, "max_tokens": 300, "system": prefix, "messages": messages}
        if caching:
            kwargs["cache_control"] = {"type": "ephemeral"}
        r = client.messages.create(**kwargs)
        u = r.usage
        write = u.cache_creation_input_tokens or 0
        read = u.cache_read_input_tokens or 0
        # input_tokens only counts tokens after the last cache point
        cost = (u.input_tokens * P_IN + write * P_WRITE + read * P_READ) / 1e6
        total += cost
        print(f"  turn {turn}: fresh={u.input_tokens} write={write} read={read} cost=${cost:.5f}")
        messages.append({"role": "assistant", "content": r.content[0].text})
    return total


print("Run A: no caching")
a = run(False)
print("Run B: caching on")
b = run(True)
print(f"\nInput cost A=${a:.4f}  B=${b:.4f}  saving={1 - b / a:.0%}")
if "--break" in sys.argv:
    print("Run C: caching on, timestamp at top of prompt")
    print(f"Input cost C=${run(True, break_cache=True):.4f}")
