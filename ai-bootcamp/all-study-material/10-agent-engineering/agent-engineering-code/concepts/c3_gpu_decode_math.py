"""Why decode (output) is memory-bound, and how big the KV cache gets. Pure arithmetic."""
params = 70e9
weight_bytes = params * 2  # 16-bit = 2 bytes per parameter -> 140 GB
flops_per_tok = params * 2  # ~2 math operations per parameter per token
gpu_flops = 989e12  # H100 BF16
gpu_bandwidth = 3.35e12  # H100 HBM, bytes/s

math_time = flops_per_tok / gpu_flops
memory_time = weight_bytes / gpu_bandwidth
print(f"Time to do the math for 1 token : {math_time * 1000:7.2f} ms")
print(f"Time to read all weights once    : {memory_time * 1000:7.2f} ms")
print(f"=> one user alone gets about {1 / memory_time:.0f} tokens/second")
for batch in (8, 64):
    print(f"   batch of {batch:>2} users sharing each weight read -> ~{batch / memory_time:,.0f} tokens/second in total")

# KV cache: a Llama-3-70B-style model in 16-bit
layers, kv_heads, head_dim, bytes_per_num = 80, 8, 128, 2
per_token = 2 * layers * kv_heads * head_dim * bytes_per_num  # 2 = one K and one V
print()
for ctx in (1_000, 32_000, 128_000):
    print(f"{ctx:>7,} tokens of context -> {per_token * ctx / 1e9:6.1f} GB of KV cache")
print(f"(that is {per_token / 1024:.0f} KB for every single token)")
