# Agent Engineering — AI Cost Optimization

Hands-on course material by **Shivank Agrawal** (Future with Shivank). Lesson 1 answers one question: *why is our AI bill so high, and what can we do about it?* It covers how AI is billed, what happens inside the model, telemetry, LLM gateways, and prompt caching.

## How to Use This Folder

1. **Interactive HTML Notes (`agent-engineering-notes/`):** open [`lesson_1_foundations_ai_cost_optimization.html`](./agent-engineering-notes/lesson_1_foundations_ai_cost_optimization.html) in a browser (works offline; includes the gateway and caching simulators).
2. **Runnable Code (`agent-engineering-code/`):** start with [`agent-engineering-code/README.md`](./agent-engineering-code/README.md) for setup, the offline concept scripts, and the LiteLLM + Langfuse lab.
3. **Conceptual Revision Guide (`Revision.md`):** read [`Revision.md`](./Revision.md) for mental models, formulas, key numbers and self-check questions.

## Directory Layout

```text
10-agent-engineering/
├── README.md                          # Module overview and study order
├── Revision.md                        # Conceptual revision guide (Lesson 1)
├── agent-engineering-notes/           # Offline interactive HTML notes
│   └── lesson_1_foundations_ai_cost_optimization.html
└── agent-engineering-code/            # Concept scripts and gateway lab
    ├── README.md                      # Setup, run commands
    ├── .env.example                   # Provider + Langfuse key template
    ├── .gitignore
    ├── requirements.txt
    ├── concepts/                      # Offline: tokens, agent cost, GPU decode, caching break-even
    └── lab/                           # LiteLLM gateway, event recording, caching experiments
```
