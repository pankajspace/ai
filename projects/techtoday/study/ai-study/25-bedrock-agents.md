<!--
Source: 25-bedrock-agents.html
Title: TechToday - 25. Amazon Bedrock & AgentCore | AI Study
Description: 5 focused revision guides covering serverless Amazon Bedrock backends (code, multipart meeting notes, style-transfer images), Strands Agents on AgentCore Runtime microVMs, multi-agent travel teams, and STM/LTM memory hooks.
Stylesheets: ../../style.css
-->

Navigation: [TechToday](../../index.html) · [← AI Study](ai-study-courses.html)

# 25. Amazon Bedrock & AgentCore

5 focused revision guides covering `09-bedrock-agents` — from stateless serverless Bedrock pipelines (`API Gateway + Lambda + S3`) to session-isolated **AgentCore Runtime** microVMs, **Strands** multi-agent teams, and persistent **Short-Term / Long-Term Memory** hooks.

## Stage 1: Serverless Bedrock Applications (Sections 4–6)

1. **[01. Serverless AI Code Generator (Section 4)](25-bedrock-agents-01-code-generator.md)** — `API Gateway → Lambda → Bedrock Converse (Claude Haiku 4.5) → S3`, `us.` Cross-Region Inference Profiles, defensive block/fence parsing, warm `boto3` clients, 1-minute timeouts, and custom Lambda Layers.
2. **[02. Multipart Meeting Notes Summariser (Section 5)](25-bedrock-agents-02-meeting-summariser.md)** — Binary `multipart/form-data` uploads in Lambda, zero-dependency MIME extraction via `email.message_from_bytes()`, structured executive summary prompts (`Tesla_meeting.txt`), and idempotent `s5_cleanup.sh` teardown.
3. **[03. Style-Transfer Image Generator (Section 6)](25-bedrock-agents-03-image-generator.md)** — `Converse` vs. `InvokeModel`, Stability AI Legacy retirement vs. Stable Image Style Guide, S3 style-reference base64 encoding, `finish_reasons` safety checks, `image/png` S3 uploads, and a Stage 1 comparison.

## Stage 2: Strands Agents, AgentCore Runtime & Persistent Memory (Sections 9–12)

1. **[04. AgentCore Fundamentals & Single-Agent Runtime (Sections 9–10)](25-bedrock-agents-04-agentcore-runtime.md)** — Strands `Model + Prompt + @tool + Loop`, why Classic Agents closed in favor of AgentCore, `00_check_account.ipynb`, 3-line `BedrockAgentCoreApp` cloud wrapper, CodeBuild ARM64 deploy, dual IAM boundaries, session microVMs, immutable versions, and vCPU/RAM pricing.
2. **[05. Multi-Agent Travel Team & STM/LTM Memory (Sections 11–12)](25-bedrock-agents-05-multi-agent-and-memory.md)** — `Agents as Tools` (`travel_supervisor` + S3 CSV specialists), `direct_code_deploy` with `uv` + `env_vars`, public `API Gateway + Lambda` SigV4 bridge (30s ceiling), Strands `HookProvider` lifecycle events, AgentCore STM/LTM strategies (`SEMANTIC`, `USER_PREFERENCE`, `SUMMARY`), and reverse-dependency cleanup.

---

© 2026 TechToday.
