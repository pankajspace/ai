<!--
Source: ai-study-courses.html
Title: TechToday - AI Study
Description: AI Bootcamp hands-on modules & projects plus 26 conceptual revision guides with reference code snippets, architecture diagrams, and self-check Q&As.
-->

# AI Study

AI Bootcamp hands-on modules & projects plus conceptual revision notes, curated reference code snippets, architecture diagrams, and self-check Q&As distilled from all 26 study modules.

## AI Bootcamp

1. [01. Your First AI Agent](../ai-bootcamp/01-your-first-ai-agent.html) — From plain LLMs to RAG, agents, the AWS agentic stack, MCP and A2A, the Strands agent loop, and a hands-on Hello World agent on Amazon Bedrock.
2. [02. Giving Agents Tools](../ai-bootcamp/02-giving-agents-tools.html) — Turn Python functions into agent tools with `@tool`, combine multiple tools, use the prebuilt Strands toolbox and `use_aws`, and build custom, class-based, and async tools.
3. [03. Agents That Remember](../ai-bootcamp/03-agents-that-remember.html) — Short-term and long-term agent memory, memory on AWS, a personalised Strands agent with Mem0, context management, and Amazon Bedrock AgentCore Memory with a LangGraph checkpointer.
4. [04. Agents That Work Together](../ai-bootcamp/04-agents-that-work-together.html) — Multi-agent patterns with Strands Agents on Amazon Bedrock: supervisor-worker, agent-as-tool, sequential, parallel and collaborative communication, and swarm and graph orchestration.
5. [05. How Agents Talk](../ai-bootcamp/05-how-agents-talk.html) — Model Context Protocol (MCP) for connecting agents to tools, resources, and prompts, and the Agent-to-Agent (A2A) protocol for connecting agents to each other with FastMCP and Bedrock labs.
6. [06. Shipping Agents to Production](../ai-bootcamp/06-shipping-agents-to-production.html) — Taking Strands agents from laptop to production on AWS Lambda, Amazon ECS on Fargate, and Amazon Bedrock AgentCore (Runtime, Gateway, Identity), plus enterprise integration patterns.
7. [07. Evals, Observability and Governance](../ai-bootcamp/07-evals-observability-and-governance.html) — Evaluate agents with AgentCore Evaluations and LLM-as-a-judge, trace with OpenTelemetry into Jaeger and Langfuse, and govern with Bedrock Guardrails and Cedar.
8. [08. LLM System Building Blocks](../ai-bootcamp/llm-system-building-blocks.html) — LLM System Design chapter 1: tokens, embeddings, prompts and context windows, temperature, RAG and GraphRAG, context engineering, agents, modalities, measuring performance, and what to do when things go wrong.
9. [09. Agentic Bug Fixing](../ai-bootcamp/agentic-bug-fixing-code-explainer.html) — A LangGraph agent with an OpenAI model that diagnoses and repairs crashing Python functions: the state, the prompt, the agent graph and the Gradio app, walked through line by line with seven worked examples.
10. [10. Memory & MCP](../ai-bootcamp/memory-and-mcp.html) — Make agents remember and evolve with short- and long-term memory, then connect them to tools through one standard plug, the Model Context Protocol, explained slide by slide and in code.
11. [11. Observability & Guardrails](../ai-bootcamp/observability-and-guardrails.html) — See inside your AI agent with LLM observability and LangSmith tracing, then build safe systems with responsible AI and NeMo Guardrails, plus an inventory agent grown from v0 to v7.
12. [12. Agent Evals](../ai-bootcamp/agent-evals.html) — Tell, with evidence, whether your agent is doing its job: evaluation concepts slide by slide, then component evals in code that score a router, prompt, search and tools and check the LLM judge against a human.
13. [13. AI Evals in Practice](../ai-bootcamp/ai-evals-in-practice.html) — A five-chapter evals playbook: the framework and team, qualitative and quantitative methods, metrics, AI judges and test sets, experiments and monitoring after launch, governance, and an adaptive learning app case study.
14. [14. Inventory Agent on AWS](../ai-bootcamp/inventory-agent-aws.html) — Ship an inventory-planning agent (Gradio, FastAPI, LangChain, OpenAI) from a laptop to a secured deployment on AWS ECS Fargate: understand every AWS service, deploy by hand, then automate with GitHub Actions.
15. [15. AI Agents in Finance](../ai-bootcamp/ai-agents-in-finance.html) — A finance-first, code-first course: agent frameworks, a fundamental analysis system, deep search research agents, reasoning patterns, teams of agents, agentic RAG on filings, and evaluating agents in production.
16. [16. RAG Lab Setup Guide](../ai-bootcamp/rag-lab-setup-guide.html) — Get your laptop ready for the hands-on RAG modules in 20–30 minutes: Python, a virtual environment, the libraries, an API key, and a one-click check script that confirms everything works.
17. [17. Embeddings, Similarity Search & Reranking](../ai-bootcamp/rag-lab-1-embeddings-similarity-reranking.html) — Hands-on RAG module 1: turn text into embeddings, find the nearest passages with similarity search, and rerank the results. Try every TODO first, then compare with the step-by-step solution.
18. [18. Chunking Strategies & HyDE](../ai-bootcamp/rag-lab-2-chunking-strategies.html) — Hands-on RAG module 2: find a good chunk size, compare fixed-length, semantic and Markdown structure-based chunking, and search with a fake answer using HyDE, plus when to use which strategy.
19. [19. Tool Calling Basics](../ai-bootcamp/rag-lab-3-tool-calling-basics.html) — Hands-on RAG module 3: tool calling from scratch, the same flow with LangChain, and letting the model choose between four tools, with the full message flow behind every call.
20. [20. Build an Inventory Planning Agent](../ai-bootcamp/rag-lab-4-inventory-agent.html) — Hands-on RAG module 4: build an inventory planning agent in eight steps, from SQLite, embeddings and ChromaDB retrieval to RAG chains, an agent tool loop and the full app, with the inventory maths in real numbers.
21. [21. AI Engineering — Interview Workshop](../ai-bootcamp/08-ai-engineering-interview-workshop.html) — Four real-world AI engineering project walkthroughs with 24 follow-up questions and 50 practice questions covering architecture trade-offs, RAG, agents, memory, and senior interview prep.
22. [22. Codex for Backend Engineering](../ai-bootcamp/codex-for-backend-engineering.html) — 26 hands-on guides that build an auction-house backend with the Codex coding agent: plan mode, PostgreSQL row locking, Playwright concurrency tests, Socket.io and Redis, RabbitMQ, Stripe checkout, code reviews, and Jaeger tracing.
23. [23. Production RAG from Scratch](../ai-bootcamp/09-production-rag.html) — From a 60-line demo to a production-ready RAG system: document ingestion, PDF text extraction and OCR, chunking strategies, embeddings, hybrid retrieval, reranking, and grounded evaluation.
24. [24. Agentic RAG Guide](../ai-bootcamp/10-agentic-rag-guide.html) — Build an AI team that answers questions from your PDF, routes to the internet when answers are missing, checks hallucination graders, and corrects its own work with line-by-line walkthroughs.
25. [25. Deep Search Agents](../ai-bootcamp/11-deep-search-agents.html) — Design and build multi-agent deep research systems: query planning, parallel web exploration, source credibility checking, cross-referencing conflicting facts, and synthesising cited reports.
26. [26. RAG & Deep Search Revision Notes](../ai-bootcamp/12-rag-and-deep-search-revision-notes.html) — Quick revision of Production RAG, Agentic RAG, Deep Search Agents and the AI Vendor Risk Assessor capstone: end-to-end architectures, mental maps, step-by-step guides for similar problems, project maps, decision rules, important numbers, cheat sheets and 5–10 minute super quick revisions.
27. [Project 01: AI Agents in Finance](../ai-bootcamp/project-01-ai-agents-in-finance.html) — Finance domain concepts and hands-on agent labs: earnings-call JSON summariser, live price agent, financial ratio retriever, rebalancing assistant with memory, and Buy/Hold/Sell pipeline.
28. [Project 02: NPS Analyst in a Box](../ai-bootcamp/project-02-nps-analyst-in-a-box.html) — A five-agent Net Promoter Score (NPS) analyst for banking: promoters, passives and detractors, revenue at risk, root-cause theme clustering, and leadership action briefs.
29. [Project 03: AI Vendor Risk Assessor](../ai-bootcamp/project-03-ai-vendor-risk-assessor.html) — End-to-end capstone system: automated vendor risk assessment combining a production RAG policy library, multi-agent router with graders, real-time web deep research, and human-in-the-loop review.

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
