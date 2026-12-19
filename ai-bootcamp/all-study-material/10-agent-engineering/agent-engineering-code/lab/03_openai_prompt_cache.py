"""Stretch: confirm OpenAI prompt caching. The stable prefix goes FIRST and must be >= 1,024 tokens.

Run twice within a few minutes; the second call should show cached > 0.
Put the date or a user name at the top of SYSTEM to watch the cache break.
"""
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()
client = OpenAI()

POLICY = "Refunds are accepted within 30 days of delivery for unworn shoes. " * 200  # ~2,500 tokens
SYSTEM = "You are a polite support agent for an online shoe store. Answer only from this policy.\n\n" + POLICY

for question in ["Can I return shoes after 20 days?", "Do you refund delivery charges?"]:
    r = client.chat.completions.create(
        model="gpt-5.4-mini",
        messages=[
            {"role": "system", "content": SYSTEM},  # stable part first
            {"role": "user", "content": question},  # changing part last
        ],
        prompt_cache_key="shoe-store-support",
    )
    u = r.usage
    cached = u.prompt_tokens_details.cached_tokens if u.prompt_tokens_details else 0
    print(f"{question:36} prompt={u.prompt_tokens}  cached={cached}")
