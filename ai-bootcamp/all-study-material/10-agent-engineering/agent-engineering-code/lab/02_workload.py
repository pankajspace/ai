"""Call both gateway aliases with the plain OpenAI SDK; traces flow to Langfuse via the gateway callback."""
from openai import OpenAI

client = OpenAI(base_url="http://localhost:4000/v1", api_key="sk-mesh-lab-1234")

PROMPTS = [
    "In 2 lines: why does prefix caching lower LLM cost?",
    "In 2 lines: what is the difference between prefill and decode?",
    "List 3 reasons an agent's context grows across steps.",
    "In under 50 words: what is speculative decoding?",
    "In 2 lines: why is output pricier than input?",
]

for alias in ["mesh-mini", "mesh-nano"]:
    for i, prompt in enumerate(PROMPTS):
        r = client.chat.completions.create(
            model=alias,
            messages=[{"role": "user", "content": prompt}],
            extra_body={"metadata": {"session_id": "lab1-cost-experiment", "tags": ["lab1", alias]}},
        )
        print(f"{alias} q{i}: {r.usage.prompt_tokens} in / {r.usage.completion_tokens} out")
