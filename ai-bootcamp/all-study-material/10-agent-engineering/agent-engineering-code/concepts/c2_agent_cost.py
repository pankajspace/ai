"""Why one 'simple' agent question costs ~125x its visible tokens, and how history grows."""
PRICE_IN, PRICE_OUT = 3.00, 15.00  # $ per 1M tokens (a $3 / $15 model)


def cost(input_tokens: int, output_tokens: int) -> float:
    return input_tokens * PRICE_IN / 1e6 + output_tokens * PRICE_OUT / 1e6


bare = cost(17, 31)  # just the question and the visible answer
agent = cost(11_895, 1_931)  # system + tools + memory + RAG + history + hidden reasoning
print(f"Bare question : ${bare:.6f}")
print(f"Real agent    : ${agent:.4f}   ({agent / bare:.0f}x more)")
print(f"100,000 such questions a day for 30 days: ${agent * 100_000 * 30:,.0f} per month")

# Re-sending a growing history: total input tokens grow quadratically with turns
PER_TURN, TURNS = 500, 10
sent = sum(PER_TURN * t for t in range(1, TURNS + 1))
new = PER_TURN * TURNS
print(f"\n{TURNS} turns of {PER_TURN} tokens: paid for {sent:,} tokens, only {new:,} are new ({sent / new:.1f}x)")
