"""Record the 'minimum viable event' for one OpenAI call (entity, attribution, metered, performance, outcome)."""
import json
import time
import uuid

from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()
client = OpenAI()  # reads OPENAI_API_KEY from the environment

PRICES = {"gpt-5.4-mini": {"in": 0.75, "cached_in": 0.075, "out": 4.50}}  # $ per 1M tokens

start = time.time()
resp = client.chat.completions.create(
    model="gpt-5.4-mini",
    messages=[{"role": "user", "content": "Suggest one name for a filter-coffee cafe in Bengaluru."}],
)
latency = time.time() - start

u = resp.usage
cached = u.prompt_tokens_details.cached_tokens if u.prompt_tokens_details else 0
reasoning = u.completion_tokens_details.reasoning_tokens if u.completion_tokens_details else 0
p = PRICES["gpt-5.4-mini"]
# cached_tokens is part of prompt_tokens; reasoning tokens are already inside completion_tokens
cost = ((u.prompt_tokens - cached) * p["in"] + cached * p["cached_in"] + u.completion_tokens * p["out"]) / 1e6

event = {
    "timestamp": time.strftime("%Y-%m-%dT%H:%M:%S"),
    "request_id": str(uuid.uuid4()),
    "provider": "openai",
    "model": "gpt-5.4-mini",
    "feature": "cafe-name-ideas",
    "team": "marketing",
    "user_id": "u_101",
    "input_tokens": u.prompt_tokens,
    "cached_tokens": cached,
    "output_tokens": u.completion_tokens,
    "reasoning_tokens": reasoning,
    "cost_usd": round(cost, 6),
    "latency_s": round(latency, 2),
    "finish_reason": resp.choices[0].finish_reason,
}
print(resp.choices[0].message.content)
print(json.dumps(event, indent=2))
