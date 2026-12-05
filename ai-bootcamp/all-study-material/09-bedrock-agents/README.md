# Amazon Bedrock & AgentCore — Serverless Apps and AI Agents

Hands-on course material by **Shivank Agrawal** (Future with Shivank, December 2026 edition). Covers serverless generative AI backends on **Amazon Bedrock** (Sections 4–6) and cloud-hosted single/multi-agent systems with persistent memory on **Amazon Bedrock AgentCore** and **Strands Agents** (Sections 9–12).

## How to Use This Folder

1. **Interactive HTML Teaching Guides (`bedrock-agents-notes/`):** Open any guide directly in a modern browser (works offline; step completion checkboxes save in browser storage):
   1. [`section4_code_generation_guide.html`](./bedrock-agents-notes/section4_code_generation_guide.html) — Serverless AI Code Generator (`API Gateway → Lambda → Bedrock Claude Haiku 4.5 → S3`).
   2. [`section5_meeting_summary_guide.html`](./bedrock-agents-notes/section5_meeting_summary_guide.html) — Serverless AI Meeting Summariser (`multipart/form-data` upload → Lambda → Claude Haiku 4.5 → S3).
   3. [`section6_image_generation_guide.html`](./bedrock-agents-notes/section6_image_generation_guide.html) — Serverless AI Image Generator (`API Gateway → Lambda → Stability AI Stable Image Style Guide → S3 PNG`).
   4. [`sections9-12_agents_teaching_guide.html`](./bedrock-agents-notes/sections9-12_agents_teaching_guide.html) — End-to-end 36-step VS Code guide for **AgentCore Runtime**, **Multi-Agent Travel Assistant**, and **AgentCore Memory** (STM + LTM).
2. **Runnable Code & Notebooks (`bedrock-agents-code/`):** Start with [`bedrock-agents-code/README.md`](./bedrock-agents-code/README.md) for `uv` / `.venv` setup, AWS login (`bedrock-course` profile in `us-west-2`), and per-section instructions.
3. **Conceptual Revision Guide (`Revision.md`):** Read [`Revision.md`](./Revision.md) for architecture diagrams, mental models, AWS permission boundaries, pricing/lifecycle mechanics, and self-check questions.

## Directory Layout

```text
09-bedrock-agents/
├── README.md                              # Module overview and study order
├── Revision.md                            # Conceptual revision guide (Sections 4–6 & 9–12)
├── bedrock-agents-notes/                  # Offline interactive HTML teaching guides
│   ├── section4_code_generation_guide.html
│   ├── section5_meeting_summary_guide.html
│   ├── section6_image_generation_guide.html
│   └── sections9-12_agents_teaching_guide.html
└── bedrock-agents-code/                   # Hands-on scripts, Lambda handlers, and notebooks
    ├── README.md                          # Local setup, AWS auth, run commands & cleanup
    ├── .env.example                       # AWS profile & region configuration template
    ├── .gitignore                         # Ignores .venv, .env, .bedrock_agentcore*, zips
    ├── requirements.txt                   # Laptop dependencies for Sections 10–12
    ├── 00_check_account.ipynb             # Read-only AWS resource audit (before & after labs)
    ├── concepts/                          # Bite-sized concept scripts (CSV filter, forgetting, hooks)
    ├── s04_code_generation/               # Section 4: AI code generator Lambda + test event
    ├── s05_meeting_summary/               # Section 5: Meeting summariser Lambda + Tesla_meeting.txt
    ├── s06_image_generation/              # Section 6: Stability Style Guide Lambda + cleanup
    ├── s10_agentcore_runtime/             # Section 10: Single Strands agent on AgentCore Runtime
    ├── s11_travel_assistant/              # Section 11: 3-agent Travel Team + S3 + Lambda + HTTP API
    └── s12_memory/                        # Section 12: AgentCore Memory (STM & LTM notebooks)
```
