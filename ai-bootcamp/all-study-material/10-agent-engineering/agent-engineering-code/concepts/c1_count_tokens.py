"""Count tokens and price a request. Runs offline (needs only tiktoken)."""
import tiktoken

enc = tiktoken.get_encoding("o200k_base")  # tokenizer used by GPT-4o and newer OpenAI models
text = "How do I calculate the area of a circle?"
ids = enc.encode(text)
print(len(ids), "tokens")
print([enc.decode([i]) for i in ids])  # each piece, spaces included
print(f"chars / 4 estimate: {len(text) / 4:.1f}")

# $ per 1M tokens (input, output) - check the live pricing page before budgeting
PRICES = {
    "claude-opus-4.8": (5.00, 25.00),
    "claude-sonnet-4.6": (3.00, 15.00),
    "claude-haiku-4.5": (1.00, 5.00),
    "gpt-5.4-mini": (0.75, 4.50),
    "gpt-5.4-nano": (0.20, 1.25),
}
CHATS, IN_TOK, OUT_TOK = 1_000, 2_000, 300
print(f"\nCost of {CHATS:,} chats ({IN_TOK} in / {OUT_TOK} out each):")
for model, (p_in, p_out) in PRICES.items():
    total = (CHATS * IN_TOK * p_in + CHATS * OUT_TOK * p_out) / 1e6
    print(f"  {model:18} ${total:7.3f}")
