<!--
Source: ai-study-courses.html
Title: TechToday - AI Study
Description: Conceptual revision notes, reference code snippets, architecture diagrams, and self-check Q&As across all 26 AI study modules.
-->

# AI Study

Conceptual revision notes, curated reference code snippets, architecture diagrams, and self-check Q&As distilled from all 26 study modules.


## Foundations & Core AI Modules

1. [01. LLM System Building Blocks](01-llm-system-building-blocks.md) — Stateless LLM calls, rules vs. ML, embeddings, prompt roles, ASTs, temperature, minimal RAG, and fine-tuning.
2. [02. LangChain Foundations](02-langchain-foundation.md) — Reproducible setup, LCEL chains, cloud vs. local Ollama models, AIMessage anatomy, and LangSmith tracing.
3. [03. Your First Agent (AI Harness)](03-ai-harness.md) — The ReAct loop, placeholder and Tavily web search tools, built-in tools, and Pydantic structured outputs.
4. [04. Agentic Bug Fixing](04-agentic-bug-fixing.md) — Autonomous code debugging loops, safe tool sandboxing, test-driven verification, and bounded retries.
5. [05. Memory & Model Context Protocol (MCP)](05-memory-and-mcp.md) — Short-term vs. long-term agent memory, Mem0 persistence, FastMCP servers, and standardized tool discovery.
6. [06. Observability & Guardrails](06-observability-and-guardrails.md) — LangSmith tracing, spans and latency budgets, NeMo Guardrails rails, and hardened inventory agent patterns.
7. [07. Evaluating Your Agent (Agent Evals)](07-agent-evals.md) — Prompt, RAG, tool, and router component evals, human annotation, and LLM-as-a-judge agreement metrics.
8. [08. AI Evals in Practice](08-ai-evals-in-practice.md) — Error taxonomies, reference metrics, precision@k, calibrated LLM judges, A/B experiments, and monitoring.
9. [09. Inventory Agent — AWS Deployment](09-inventory-agent-aws-deployment.md) — Containerizing an AI agent, FastAPI serving, AWS App Runner / ECS deployment, secrets, and health checks.
10. [10. AI Agents in Finance](10-ai-agents-in-finance.md) — Financial reasoning agents, deterministic calculators, SEC/filing retrieval, multi-agent research, and guardrails.
11. [11. RAG & Tool Calling Setup](11-rag-setup.md) — Environment setup, API keys, local embeddings/vector stores, and verifying your RAG workbench.
12. [12. RAG: Embeddings, Similarity & Reranking](12-rag-embeddings-similarity-reranking.md) — Dense embeddings, cosine vs. dot-product similarity, bi-encoder retrieval, and cross-encoder reranking.
13. [13. RAG Chunking Strategies & HyDE](13-rag-chunking-strategies.md) — Fixed-size, recursive, semantic, and document-aware chunking plus Hypothetical Document Embeddings (HyDE).
14. [14. Tool Calling Basics](14-rag-tool-calling-basics.md) — JSON function schemas, parallel tool calls, error recovery, and wiring live APIs into LLM workflows.
15. [15. RAG Inventory Planning Agent](15-rag-inventory-agent.md) — Combining SQL inventory databases with policy RAG and tool calling in an end-to-end LangGraph agent.
16. [16. Trip Buddy — End-to-End Capstone](16-trip-buddy.md) — Multi-tool travel assistant combining structured planning, memory pipelines, RAG, and A2A agent delegation.

## Agentic AI on AWS, Finance, Interviews & Codex

1. [17. Agentic AI on AWS (Weekend Sessions)](17-weekend-sessions-aws-agents.md) — Strands Agents, Amazon Bedrock, Mem0 memory, multi-agent patterns, MCP & A2A, AgentCore deployment, and evals.
2. [18. AI Agents in Finance & NPS Analyst](18-ai-agents-finance-notes.md) — Deterministic financial tools, analyst workflows, compliance guardrails, and the NPS Analyst in a Box architecture.
3. [19. AI Engineering Interview Workshop](19-ai-engineer-interview-notes.md) — System design cases, RAG and agent failure modes, evals, security, latency/cost trade-offs, and 50 practice drills.
4. [20. Fullstack Backend Engineering with Codex](20-codex-fullstack-engineering.md) — Plan mode, concurrency defects, Socket.io + Redis real-time updates, RabbitMQ, Stripe Checkout, and Jaeger OTel.

## Production RAG, Agentic RAG, Deep Search & Capstone

1. [21. Production RAG from Scratch](21-production-rag.md) — Async ingestion, OCR, chunking, hybrid BM25+vector RRF search, reranking, ACLs, PII redaction, and blue/green upgrades.
2. [22. Agentic RAG (CrewAI)](22-agentic-rag.md) — Moving from plain RAG to multi-agent retrieval with CrewAI agents, tasks, custom tools, and local DeepSeek runs.
3. [23. Deep Search Agents](23-deep-search-agent.md) — Planner-executor-validator loops, parallel web/MCP search, evidence merging, memory, token budgets, and evals.
4. [24. Capstone: AI Vendor Risk Assessor](24-vendor-risk-assessor.md) — LangGraph risk workflow combining policy RAG, vendor research, requirement matching, guardrails, and graded reports.

## AI Design

1. [25. Amazon Bedrock & AgentCore](25-bedrock-agents.md) — 5 inner revision guides: Serverless Code Generator, Multipart Meeting Summariser, Style-Transfer Image Generator, AgentCore Runtime MicroVMs, and Multi-Agent Travel Team + STM/LTM Memory.
2. [26. AI Cost Optimization & LLM Gateways](26-agent-engineering.md) — Token billing, why agents cost 125× more, prefill/decode and KV cache, telemetry, LLM gateways, prompt caching, and cost vs quality.
