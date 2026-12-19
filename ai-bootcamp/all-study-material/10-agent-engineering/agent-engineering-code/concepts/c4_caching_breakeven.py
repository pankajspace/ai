"""When does Anthropic prompt caching (5-minute TTL) pay off? Multiples of the base input price."""
WRITE, READ = 1.25, 0.10

print(f"{'requests':>8} {'no cache':>9} {'cached':>8} {'saving':>7}")
for n in (1, 2, 5, 10, 50):
    plain = n * 1.0
    cached = WRITE + (n - 1) * READ  # first call writes, the rest read within the TTL
    print(f"{n:>8} {plain:>8.2f}x {cached:>7.2f}x {1 - cached / plain:>7.0%}")

# Measured experiment: 8 turns, ~10K-token prefix, Sonnet 4.6 ($3 / 1M input)
turn2 = (3 * 3.00 + 68 * 3.75 + 9_842 * 0.30) / 1e6
turn2_plain = 9_913 * 3.00 / 1e6
print(f"\nTurn 2 with caching: ${turn2:.6f} vs ${turn2_plain:.6f} without ({turn2_plain / turn2:.0f}x cheaper)")
