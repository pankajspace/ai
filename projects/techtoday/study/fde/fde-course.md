<!--
Source: fde-course.html
Title: Forward Deployed Engineer Course | TechToday
Description: One complete course in forward deployed engineering — Basic covers the engagement loop, discovery, day-one shipping, ontologies, grounding, human-in-the-loop, evals, handover and the decomposition interview; Advanced covers transformer internals, context engineering, prompt caching, hybrid and graph retrieval, durable agents, MCP, fine-tuning, legacy pipelines, entitlements, deployment topologies, governance, on-call runbooks, scoping, adoption, politics and getting hired.
-->

Navigation: [TechToday](../../index.html) · [← FDE Courses](fde-courses.html)

<a id="fde-course"></a>

# Forward Deployed Engineer

A forward deployed engineer is a software engineer who sits with the customer until the system actually works in production. Start with **Level 1 — Basic** to master the engagement loop, discovery, day-one shipping, ontologies, grounding, human-in-the-loop, evals, handover and the decomposition interview, then move to **Level 2 — Advanced** for the full production AI technical stack, enterprise governance, incident response, senior field craft and hiring loop. Press **Play** on any animation to watch the mechanism move.

> **Key idea**
>
> One sentence holds the whole role together: **the model is the easy part.** Frontier models are commodities available to every competitor at the same price. What is scarce is the engineer who can wire one into a forty-year-old claims system, enforce enterprise permissions, prove it is right with evals, pass a security review, and leave behind something the customer's own team can change.

<a id="table-of-contents"></a>

## Table of Contents

**Basic**

1. [Why This Role Exists](#1-why-this-role-exists)
2. [What an FDE Actually Is](#2-what-an-fde-actually-is)
3. [The Engagement Loop](#3-the-engagement-loop)
4. [Discovery — Workflows, Data & Scoping](#4-discovery)
5. [Ship on Day One](#5-ship-on-day-one)
6. [The Ontology & Domain Modelling](#6-the-ontology)
7. [Grounding in the Customer's Data](#7-grounding)
8. [Agents & Tool Calls](#8-agents-and-tools)
9. [Human-in-the-Loop & Graceful Failure](#9-human-in-the-loop)
10. [Evals — The Golden Set & Proving It Works](#10-evals)
11. [The Integration Wall & Deployment Topologies](#11-the-integration-wall)
12. [Observability & Cost](#12-observability)
13. [Handover Without Rot](#13-handover)
14. [The Decomposition Interview](#14-the-decomposition-interview)
15. [Basic Recap — The Whole Role on One Page](#15-basic-recap)

**Advanced**

16. [The Technical Stack & Prerequisites](#16-the-technical-stack)
17. [Transformer Internals You Actually Use](#17-transformer-internals)
18. [Reasoning Models and When They Pay](#18-reasoning-models)
19. [Tokens, Context and the Economics of a Prompt](#19-context-economics)
20. [Context Engineering & Prompt Caching](#20-context-engineering-and-prompt-caching)
21. [Prompting Patterns That Survive Production](#21-prompt-architecture)
22. [Structured Output and Validation](#22-structured-output)
23. [Tool Calling at Production Scale](#23-tool-calling)
24. [Systematic Prompt Optimisation](#24-prompt-optimisation)
25. [Async Python and Throughput](#25-async-and-throughput)
26. [Chunking](#26-chunking)
27. [Embeddings, Metrics and Dimensionality](#27-embeddings)
28. [Vector Indexes and Vector Databases](#28-vector-indexes)
29. [Hybrid Search and Rank Fusion](#29-hybrid-search)
30. [Reranking](#30-reranking)
31. [Query Transformation and Self-Correcting RAG](#31-advanced-rag)
32. [Eval Harnesses: Graders, CI, Synthetic Sets & Drift](#32-rag-evaluation)
33. [Knowledge Graphs and GraphRAG](#33-knowledge-graphs)
34. [Multimodal RAG and Document AI](#34-multimodal-rag)
35. [Agent Architectures](#35-agent-architectures)
36. [LangGraph in Depth](#36-langgraph)
37. [Multi-Agent Orchestration](#37-multi-agent)
38. [Agent Memory](#38-agent-memory)
39. [Model Context Protocol](#39-mcp)
40. [Fine-Tuning: LoRA, QLoRA and Preference Optimisation](#40-fine-tuning)
41. [Quantisation, Local Inference and Model Placement](#41-quantisation-and-placement)
42. [Legacy Integration & Data Pipelines](#42-legacy-integration)
43. [Text-to-SQL Inside an Enterprise Schema](#43-text-to-sql)
44. [Identity, Entitlements and Permission-Aware Retrieval](#44-identity-and-entitlements)
45. [Deployment Topologies, Governance & Compliance](#45-deployment-governance)
46. [Production AI Security and Guardrails](#46-ai-security)
47. [The LLM Gateway](#47-llm-gateway)
48. [Observability, Tracing and LLMOps](#48-observability-and-llmops)
49. [Reliability, Incident Response & On-Call](#49-reliability-and-on-call)
50. [Serving: FastAPI, Containers, CI/CD and Cloud](#50-serving-and-infrastructure)
51. [Cost Modelling and Capacity Planning](#51-cost-and-capacity)
52. [Qualifying Engagements, Economics & Scoping Documents](#52-qualifying-and-scoping)
53. [Measuring Adoption, Platform Feedback & Failure Modes](#53-adoption-and-platform)
54. [Communication, Writing & Customer Politics](#54-communication-and-politics)
55. [Two Reference Architectures & The Framework Landscape](#55-reference-architectures)
56. [The Ground You Deploy Onto: Cloud, Network, Linux](#56-cloud-network-linux)
57. [Model Foundations You Must Be Able to Explain](#57-model-foundations)
58. [AI-Assisted Development with Agentic IDEs](#58-agentic-ides)
59. [Getting Hired & The Worked Decomposition Interview](#59-getting-hired)
60. [Cheat Sheet](#60-cheat-sheet)
61. [Pattern Recognition Playbook](#61-pattern-recognition)
62. [Practice Roadmap & Where to Go Next](#62-practice-roadmap)

---

<a id="basic"></a>

## Basic

The fundamentals of the FDE role and engagement lifecycle — everything you need to scope, ship, ground, evaluate, govern with human-in-the-loop, hand over and interview for forward deployed work.

<a id="unit-1"></a>

## Unit 1 — The Role & the Engagement

What the job is, where it came from, and how an engagement runs — from finding the real problem to shipping on day one.

<a id="1-why-this-role-exists"></a>

## 1. Why This Role Exists

- **Enterprise AI pilots with no measurable impact** `~95%`
- **Of the work that is not the model** `~80%`
- **Growth in FDE job postings, 2025** `~800%`

Before any of the craft makes sense you need one idea, and it is the same idea Big-O is to algorithms: **deployment is the product.** A model that answers correctly in a notebook has produced nothing. Value appears only when the answer arrives inside a workflow a real person already uses, from data they already trust, fast enough that they do not open the old system instead.

MIT's 2025 study of enterprise generative-AI programmes found roughly **95% produced no measurable impact on profit and loss**. That number is easy to misread as "the models are not good enough". Watch what actually kills them.

> **Interactive animation:** `pilot-gap` — rendered by the page script in the HTML version.

> **Analogy** 🍽️
>
> **Picture it — a restaurant with a brilliant kitchen and no waiters**
>
> The chef is world class. The food is extraordinary. But nobody takes orders, nobody knows about the nut allergy on table six, and nothing leaves the pass. Diners leave hungry and conclude the restaurant is bad. The kitchen was never the constraint. Palantir's founders described the forward deployed role in exactly these terms — front-of-house staff so integrated with the kitchen that they are empowered to tell a customer they are ordering the wrong thing.

There is a structural reason the gap does not close on its own. The knowledge needed to ship enterprise AI is split across a contract, and neither side has the other half.

- **The vendor knows** how the model behaves at scale, which prompting patterns hold up, how retrieval fails, what an eval suite has to catch, and which failure modes only appear at volume.
- **The customer knows** the domain, the data schemas, which table is actually trusted, the compliance boundary, and the twelve edge cases that generate most of the exceptions.
- **Nobody bridges it** — a customer success manager cannot write the integration, a consultant does not ship production code, and documentation has never once closed a knowledge gap this wide.

> **Key idea**
>
> The FDE is the person who holds both halves at once. That is the whole design of the role, and every practice in this course follows from it.

<a id="1-1-where-it-came-from"></a>

### Where the role came from — and why AI generalised it

Palantir invented the pattern around 2005 selling Gotham into US intelligence agencies where three things were simultaneously true: customers could not articulate stable requirements, could not share classified schemas outside the building, and their specific decision workflows *were* the product. Neither consultants (reports, no code) nor solutions engineers (configuration, no product reshaping) could close that gap. Internally Palantir named the track **Delta**, parallel to **Dev** (platform) and **Echo** (deployment strategist), and by 2016 employed **more FDEs than product engineers**.

Between 2023 and 2026 frontier AI recreated those exact three conditions in every enterprise: powerful probabilistic models whose value depends entirely on messy, private workflows. OpenAI, Anthropic, Google Cloud, Databricks, Cohere, Scale AI, Glean, Sierra and Ramp all stood up FDE organisations — because **when the product is powerful but the deployment is hard, you send an engineer.**

<a id="2-what-an-fde-actually-is"></a>

## 2. What an FDE Actually Is

- **Invented** `Palantir, ~2005`
- **Internal name** `"Delta"`
- **Typical travel** `25–50%`

*Forward deployed* is a military term: stationed at the front, not at headquarters. The engineering version means you work inside the customer's environment — on their site, on their Slack, in their cloud account, against their real data — and you write **production code** there, not recommendations about it.

The role was created at Palantir around 2005, selling Gotham into US intelligence agencies. The customers could not describe what they needed, could not share their data, and changed their workflows constantly. Two existing roles both failed: a consultant could not write production code, and a solutions engineer could not reshape the product. So Palantir invented a third — internally the "Delta" track — and by 2016 had **more forward deployed engineers than product engineers**, which for a software company is an extraordinary ratio.

> **Analogy** 🚒
>
> **Picture it — the fire engine, not the fire safety report**
>
> A consultant inspects the building and hands you a report recommending sprinklers. A solutions engineer demonstrates their sprinkler product and configures the standard package. The forward deployed engineer installs sprinklers in *your* building, discovers the pipework is non-standard, re-plumbs it, stays for the first fire, and then teaches your maintenance team to run the system.

Three properties separate the role from everything adjacent to it:

1. **They write production code.** Not slides, not architecture diagrams — pipelines, services, integrations that people depend on the next morning.
2. **They own the outcome, not the demo.** A sales engineer wins the deal. An FDE makes sure the deal still works in month nine, and gets paged when it does not.
3. **They translate between worlds.** The same person writes a Terraform module for an SRE on Tuesday and a one-page memo for a CFO on Wednesday, and both have to be good.

<a id="2-1-the-neighbouring-roles"></a>

### Against the neighbouring roles

| Role | Deliverable | Writes new production code? | Still there in month nine? |
| --- | --- | --- | --- |
| **Forward deployed engineer** | A running system in the customer's environment | Yes, that is the job | Yes — same person scopes it and maintains it |
| Management consultant | Report, recommendation, roadmap | No | No — engagement ends at delivery |
| Solutions / sales engineer | Demo, PoC, technical win | Rarely — configures what exists | No — hands off before production |
| Product engineer | Platform features for every customer | Yes | Yes, but one-to-many and never embedded |
| ML engineer | Models, training and serving pipelines | Yes | Platform-side, not customer-embedded |

> **Warning**
>
> **The distinction people get wrong.** "Customer-facing engineer" is not the definition — plenty of roles talk to customers. The definition is **end-to-end accountability for a system running in someone else's environment**. If you hand off before production, you are doing pre-sales. If you never write the code, you are consulting. The FDE does both halves and stays.

<a id="2-2-the-deployment-strategist"></a>

### The deployment strategist & reading job postings

Worth knowing because it is the most commonly confused sibling. At Palantir the **Echo** track (deployment strategist) pairs with **Delta** (FDE) on the same account: the strategist owns problem selection, stakeholder mapping and the business case; the engineer owns the running system. In smaller companies one person does both, which is why FDE postings often read like two jobs.

> **Tip**
>
> **Read the posting, not the title.** Some "forward deployed engineer" roles are pre-sales with a fashionable name. Three questions settle it: Do you carry a pager for customer systems? Do you write code that runs in the customer's environment? Is your success metric adoption or bookings? Three yeses and it is the real thing.

**Screening question**

*"Why do you want to be an FDE rather than a product engineer?"*

The answer that fails is "I like talking to people". The answer that works names the trade honestly: you are giving up depth in one codebase and an uninterrupted calendar, and buying a shorter feedback loop between a decision and its consequence. Say what you are giving up — interviewers are screening for someone who has understood the cost, because the people who have not are the ones who leave after eight months.

**The shape of the trade**

```text
PRODUCT ENGINEER                     FORWARD DEPLOYED ENGINEER
------------------------------       ------------------------------
one codebase, years                  five codebases, months each
requirements arrive filtered         you are the filter
success = feature shipped            success = workflow changed
failure found in a bug tracker       failure found by a person in the room
deep expertise, narrow               broad execution, deliberately shallow
calendar mostly yours                calendar mostly theirs
```

<a id="3-the-engagement-loop"></a>

## 3. The Engagement Loop

- **Discover** `weeks 1–3`
- **Prototype** `weeks 2–8`
- **Harden** `months 3–6`
- **Hand off** `month 6+`

Every engagement, in every company running this model, is the same four stages with a fifth arrow that loops back to the platform team. The durations shift — a ten-day proof of concept at one end, a multi-year defence programme at the other — but the sequence does not.

> **Interactive animation:** `engagement-loop` — rendered by the page script in the HTML version.

- **Strength — compressed feedback** — The distance between "we built the wrong thing" and "we know we built the wrong thing" is a day, because the person who would tell you is sitting across the table.
- **Weakness — it does not parallelise** — One engineer, one account, one quarter. Scaling means more people, not more leverage — unless the fifth arrow works.

> **Tip**
>
> Match the cadence to the customer's reality, not to your roadmap. A hospital's clinical governance committee meets monthly; a trading desk wants it before the quarter closes. The stages are fixed, the clock is theirs.

<a id="4-discovery"></a>

## 4. Discovery — Workflows, Data & Scoping

- **Customer conversations per week** `5–15`
- **Share of an AI FDE's week** `30–40%`
- **Deliverable** `a testable hypothesis`

Discovery is the highest-leverage engineering work in the entire engagement, and it involves no code. You cannot eval, orchestrate, deploy or observe your way out of having built the wrong thing. Everything downstream is a multiplier on a decision made in week one.

The work is specific: sit with the people who do the job, watch them do it, and map the distance between the process on the wiki and the process in the room.

> **Interactive animation:** `discovery-gap` — rendered by the page script in the HTML version.

> **Key idea**
>
> "The model is usually the cleanest part. The hard part is finding the workflow nobody documented, the data source people actually trust, and the person who knows why the process works that way."

<a id="4-1-questions-that-work"></a>

### Questions that work

Bad discovery asks people to design software. Good discovery asks them to narrate history, because memory of last Tuesday is reliable and speculation about a hypothetical tool is not.

1. **"Walk me through the last one you did."** Not the typical one — the last one. Typical cases are reconstructions; the last one has the mess still attached.
2. **"What did you do just before that step, and just after?"** This is where the spreadsheet, the phone call and the second login appear.
3. **"When was the last time this went wrong, and what happened?"** Exceptions are where the cost is, and they are never in the process diagram.
4. **"Which number here do you actually trust?"** There are always two systems that disagree, and everybody knows which one is right without it being written down.
5. **"What would you stop doing if you could?"** The answer is rarely what the sponsor named in the kickoff.

> **Warning**
>
> **The sponsor is not the user.** The executive who signed the contract describes the problem they can see from their seat, which is usually a reporting problem. The operator four levels down has a workflow problem. Build for the sponsor and you get a dashboard nobody opens; build for the operator and let the sponsor watch the metric move.

<a id="4-2-three-layers-and-data-mapping"></a>

### The three layers of any process & mapping data in parallel

Every enterprise process exists in three versions that disagree:

1. **The espoused process** — the wiki diagram and training deck the sponsor describes. Accurate about intent, silent about cost.
2. **The actual process** — what operators do, including the shadow spreadsheet, the phone call and the second login.
3. **The exception process** — what happens when the happy path fails. Usually 10–20% of volume and 60–80% of the effort, and almost never documented. **The money is in the exception process.**

While shadowing workflows, run **data and access discovery in parallel**. For every source system ask four questions: who is the named human owner, how fresh is the read path (live API vs nightly export), what is the actual null/enum distribution (profile it in hour one — every schema doc is aspirational), and what is its data classification. Start access, DPIA and firewall queues in week one in parallel: run serially they take 3–8 weeks; started together they take 2–3 weeks.

```python
# Hour-one source profiling: catches bad designs before you write a pipeline
claims = [
    {"status": "OPEN", "site": "LDS-04"},
    {"status": "open", "site": "LDS-04"},      # case drift from old migration
    {"status": "PEND_REV", "site": None},      # undocumented status + null key
    {"status": "OPEN", "site": "LDS-04"},
]
from collections import Counter
statuses = Counter(r["status"] for r in claims)
null_sites = sum(1 for r in claims if r["site"] is None)
print("statuses:", dict(statuses))             # statuses: {'OPEN': 2, 'open': 1, 'PEND_REV': 1}
print(f"site null%: {null_sites / len(claims) * 100:.1f}%")  # site null%: 25.0%
```

**Field practice**

*How do you turn three days of conversations into something you can build against?*

Write the hypothesis down in a form that can be proved wrong by Friday. If it cannot be falsified with a week of code, it is not a hypothesis — it is a wish. Keep it to one page and get the operator, not the sponsor, to disagree with it.

**The one-page scoping doc**

```text
WHO          Claims handlers, Tier 2, Leeds office. 40 people.
TODAY        90 min median per exception claim. 1 in 3 reworked.
             38 min of the 90 is waiting on a phone call to Ops.
BELIEF       If the staffing check were automatic and surfaced at
             intake, median drops below 60 min and rework halves.
TEST         Week 1: read-only view joining claims + the Ops roster,
             shown to 4 handlers on live data. If they say "I still
             have to phone", the belief is wrong and we stop.
MEASURE      Median minutes to resolution; reopen rate within 14 days.
             Baseline pulled from 6 months of history BEFORE we build.
NOT DOING    Auto-approval. Anything touching payment. The mobile app.
```

> **Tip**
>
> **Pull the baseline before you build anything.** If you cannot state today's number, you will never be able to prove you improved it — and in month six, "it feels better" loses to a budget review every time.

<a id="5-ship-on-day-one"></a>

## 5. Ship on Day One

- **First working artefact** `day 1`
- **First grounded answer** `day 3`
- **First eval set** `day 4`

"Ship on day one" is the phrase the discipline is built on, and it is not bravado. It is a claim about where risk lives: the expensive unknowns in an enterprise deployment are *access* and *fit*, and both are only discoverable by trying. A week spent writing a requirements document discovers neither.

> **Interactive animation:** `ship-day-one` — rendered by the page script in the HTML version.

> **Analogy** 🧗
>
> **Picture it — clipping the first bolt**
>
> A climber does not plan the whole route from the ground. They get the first piece of protection in early, because until they have, a fall costs everything. Day-one shipping is the first bolt: it proves you can reach their data, it gives the sponsor something to show, and it turns the relationship from a promise into a track record.

- **Strength — it finds the blockers while they are cheap** — You learn in week one that the table you need is owned by a team in another country, instead of in week nine.
- **Weakness — it invites shoddiness** — Shipping fast is not the same as shipping flimsy. Narrow and solid beats broad and broken; a demo that falls over in front of an operator costs more trust than a week of silence.

<a id="5-1-the-prototype-meant-to-die"></a>

### The prototype that is meant to die (and the honest demo)

Weeks two to eight produce a prototype whose job is to **surface second-order problems** — latency under real load, permission edges, schema drift — and then be replaced. Say that out loud early so a scaffold never becomes load-bearing by accident.

The dividing line for which corners are safe to cut is **reversibility**:

1. **Safe to cut in a prototype:** visual polish, horizontal scaling, admin UI screens, test coverage on throwaway glue.
2. **Never cut, even on day one:** entitlement checks (a permission leak in a demo is a reportable incident), read-only safety against production systems, secrets handling, the eval set, citations/provenance, and using the customer's exact vocabulary.

When you demo, show operators before sponsors on live data — and **deliberately include one case the system gets wrong**. A flawless demo on five curated inputs compresses timelines falsely and destroys credibility the first time an operator tests a real case.

**The day-one artefact**

*What does "something working" actually look like on the first afternoon?*

A read-only connector and a list. No model, no inference, no cleverness. It is worth more than a diagram because it answers the only question that matters at that point — can we reach your data at all, with credentials that exist, through a network path that is open?

**Day one — prove you can reach the data**

```python
import os, sqlalchemy as sa
from fastapi import FastAPI, Query

# Read-only credentials, in their VPC, against a replica.
# Never ask for write access on day one - it triples the approval chain.
engine = sa.create_engine(os.environ["CLAIMS_RO_DSN"], pool_pre_ping=True)
app = FastAPI()

@app.get("/exceptions")
def exceptions(site: str | None = Query(None), limit: int = 50):
    sql = sa.text("""
        SELECT claim_id, opened_at, site_code, status, amount
        FROM   claims_exceptions
        WHERE  (:site IS NULL OR site_code = :site)
        ORDER  BY opened_at DESC
        LIMIT  :limit
    """)
    with engine.connect() as cx:
        rows = cx.execute(sql, {"site": site, "limit": limit}).mappings().all()
    return {"count": len(rows), "rows": [dict(r) for r in rows]}

# Day one is done when a handler opens this, filters to their site,
# and says "that one's wrong". That sentence is worth a month of specs.
```

```javascript
import express from "express";
import pg from "pg";

// Read-only pool, inside their network, pointed at a replica.
const pool = new pg.Pool({ connectionString: process.env.CLAIMS_RO_DSN });
const app = express();

app.get("/exceptions", async (req, res) => {
  const { site = null, limit = 50 } = req.query;
  const { rows } = await pool.query(
    `SELECT claim_id, opened_at, site_code, status, amount
       FROM claims_exceptions
      WHERE ($1::text IS NULL OR site_code = $1)
      ORDER BY opened_at DESC
      LIMIT $2`,
    [site, Number(limit)]
  );
  res.json({ count: rows.length, rows });
});

// The goal is not the endpoint. The goal is the conversation it starts.
app.listen(8080);
```

> **Warning**
>
> **Ask for read-only first, always.** Write access multiplies the number of people who must approve you, and you do not need it to prove anything in week one. Earn it in week four with a track record behind you.

<a id="unit-2"></a>

## Unit 2 — Building on the Customer's Data

The five technical pillars of an embedded AI system: domain ontology, grounded retrieval, bounded agents, human-in-the-loop safety, and regression-gated evals.

<a id="6-the-ontology"></a>

## 6. The Ontology & Domain Modelling

- **Built by** `day 2`
- **Entities to start** `3–6`
- **Owner after handover** `the customer`

An ontology is a plain name for something unglamorous: **a typed model of the customer's nouns and the verbs between them**, sitting on top of source systems that were named by people who have since left. `Order`, `Customer`, `Shipment`, and the fact that an order is `placed_by` a customer.

Palantir productised this in Foundry and every serious AI deployment has rediscovered it since, because a generic model has no idea what your company means by "active account". The domain knowledge has to live somewhere, and a prompt is the worst available place for it.

> **Interactive animation:** `ontology-build` — rendered by the page script in the HTML version.

> **Analogy** 🗺️
>
> **Picture it — a street map versus satellite photos**
>
> Satellite photos contain every fact but no structure; to find a route you must interpret pixels every time. A street map has already decided what counts as a road, a junction and a one-way system. Raw tables are the photographs. The ontology is the map — and a map is what you can hand to somebody else.

- **Strength — it is the thing that survives you** — Models change quarterly, prompts change weekly. A good domain model outlives both and is the artefact the customer's team can extend.
- **Strength — it is your permissions and audit boundary** — Access control and logging attach to entities and actions, not to strings in a prompt.
- **Weakness — it tempts you into a data-modelling project** — Six weeks of ontology and no working workflow is a failure. Three entities that support one real decision beats forty that support none.

<a id="6-1-four-elements"></a>

### The four elements of a usable ontology

1. **Entities** — the nouns the business says out loud (`Claim`, `Policy`, `Site`). If an operator would not use the word, it is not an entity.
2. **Properties** — including *derived* properties (`is_overdue`, `is_dark`) defined once in code so UI, alerts and LLM never diverge.
3. **Links** — the verbs (`claim → covered_by → policy`) encoding joins that previously lived in analysts' heads.
4. **Actions** — typed, permissioned functions that read or mutate state. This is the *only* surface the model is allowed to touch, with docstrings written as production documentation for a reader with zero context.

**Field practice**

*How do you express an ontology in ordinary code, without a platform?*

Typed entities, explicit links, and functions over them. The point is not the framework — it is that there is exactly one definition of "overdue shipment" in the codebase, and both the UI and the model call the same one. The moment that definition exists twice, they diverge and an operator loses trust.

**Ontology — entities, links and actions**

```python
from dataclasses import dataclass
from datetime import datetime, timedelta

@dataclass(frozen=True)
class Shipment:
    id: str
    order_id: str          # link: fulfils -> Order
    carrier: str
    promised_at: datetime
    last_scan_at: datetime | None
    site_code: str

    # ONE definition of "late", used by the UI, the alerts and the model.
    @property
    def is_overdue(self) -> bool:
        return datetime.utcnow() > self.promised_at

    @property
    def is_dark(self) -> bool:
        """No carrier scan for 8h - the field name operators actually use."""
        if self.last_scan_at is None:
            return True
        return datetime.utcnow() - self.last_scan_at > timedelta(hours=8)

def find_shipments(site: str, overdue_only: bool = True) -> list[Shipment]:
    """An ACTION. This - not the table - is what the model may call."""
    rows = repo.query_shipments(site_code=site)
    return [s for s in rows if s.is_overdue] if overdue_only else rows
```

```javascript
const EIGHT_HOURS = 8 * 60 * 60 * 1000;

export class Shipment {
  constructor(row) { Object.assign(this, row); }

  // ONE definition of "late", shared by the UI, the alerts and the model.
  get isOverdue() { return Date.now() > this.promisedAt.getTime(); }

  // "Dark" is the word the operators use. Use their word, not yours.
  get isDark() {
    if (!this.lastScanAt) return true;
    return Date.now() - this.lastScanAt.getTime() > EIGHT_HOURS;
  }
}

// An ACTION. The model never sees SHIP_EVT; it sees this.
export async function findShipments(site, { overdueOnly = true } = {}) {
  const rows = await repo.queryShipments({ siteCode: site });
  const all = rows.map((r) => new Shipment(r));
  return overdueOnly ? all.filter((s) => s.isOverdue) : all;
}
```

> **Tip**
>
> **Use their words.** If dispatchers say "dark" for a vehicle with no recent ping, the field is called `is_dark`. Naming entities after the business's own vocabulary is the cheapest adoption win available, and renaming them later is surprisingly expensive.

<a id="7-grounding"></a>

## 7. Grounding in the Customer's Data

- **Two pipelines** `ingest + serve`
- **Retrieve then pass** `20 → 5`
- **Permission check** `at retrieval`

Grounding is how a general model answers a question about a company it was never trained on: find the relevant passages from the customer's own corpus, put them in the prompt, and require the answer to come from them. Everyone calls this RAG. Almost everyone builds the happy path and stops.

> **Interactive animation:** `grounding-pipeline` — rendered by the page script in the HTML version.

> **Analogy** ⚖️
>
> **Picture it — a barrister and a junior**
>
> The barrister knows the law in general but nothing about this client. The junior pulls the relevant files and marks the paragraphs that matter. The barrister argues only from those pages, and cites them. If the junior pulls the wrong file, the barrister will argue the wrong case fluently and confidently — which is exactly what a badly retrieved passage does to a model.

- **Strength — no training required** — New documents are searchable the moment they are indexed, and you can cite sources, which is what makes the answer auditable.
- **Weakness — retrieval failures are invisible** — The model does not say "I found nothing useful". It answers anyway, from whatever it was given, in the same confident tone.

> **Warning**
>
> **The leak that ends deployments.** If the index does not carry permissions, retrieval will happily surface a passage from a document the asking user cannot open. You have then built a system that launders access control. Filter by the *user's* entitlements at query time, inside the search, not by asking the model to be discreet.

**Field practice**

*What does a defensible retrieval step look like?*

Permission filter inside the query, hybrid search so exact identifiers still work, rerank before you spend context on it, and citations on the way out. Four things, none of them clever, all of them missing from most first drafts.

**Retrieval with entitlements and reranking**

```python
def retrieve(question: str, user: User, k: int = 5) -> list[Chunk]:
    qv = embed(question)                       # SAME model used at ingest

    # 1. Permission filter is part of the query, not a post-filter.
    #    A post-filter can return zero rows and look like "no answer".
    candidates = index.search(
        vector=qv,
        text=question,                         # 2. hybrid: part numbers matter
        top_k=20,
        filter={"acl_groups": {"$in": user.groups}},
    )

    # 3. Rerank 20 -> 5. Usually worth more than upgrading the base model.
    ranked = reranker.rank(question, candidates)[:k]

    # 4. Keep provenance so the answer can be checked by a human.
    return [c.with_citation(c.doc_id, c.heading_path, c.page) for c in ranked]

SYSTEM = (
    "Answer ONLY from the passages provided. Cite the passage id after each "
    "claim. If the passages do not contain the answer, reply exactly: "
    "'Not covered by the documents I can see.'"
)
```

```javascript
export async function retrieve(question, user, k = 5) {
  const qv = await embed(question);            // SAME model used at ingest

  // 1. Entitlements go INSIDE the query. Post-filtering silently
  //    turns "you may not see this" into "there is no answer".
  const candidates = await index.search({
    vector: qv,
    text: question,                            // 2. hybrid: IDs and codes
    topK: 20,
    filter: { acl_groups: { $in: user.groups } },
  });

  // 3. Rerank 20 -> 5 before spending context on them.
  const ranked = (await reranker.rank(question, candidates)).slice(0, k);

  // 4. Provenance travels with the chunk, all the way to the UI.
  return ranked.map((c) => c.withCitation(c.docId, c.headingPath, c.page));
}

export const SYSTEM =
  "Answer ONLY from the passages provided. Cite the passage id after each " +
  "claim. If the passages do not contain the answer, reply exactly: " +
  "'Not covered by the documents I can see.'";
```

> **Tip**
>
> Before tuning anything, measure **retrieval** separately from **generation**. Ask: was the right passage in the top five? If it was not, no prompt change will save you, and you have just spent a week on the wrong half of the system.

<a id="8-agents-and-tools"></a>

## 8. Agents & Tool Calls

- **Turn cap** `6–10`
- **Policy lives in** `code, not the prompt`
- **Autonomy** `a dial the customer sets`

An agent is a loop: the model proposes a tool call, you execute it, you feed the result back, repeat until it produces an answer or you stop it. The loop is trivial. Everything that matters is in the boundary around it — which tools exist, what they are allowed to do, and who approves the ones that cost money.

> **Interactive animation:** `agent-loop` — rendered by the page script in the HTML version.

> **Analogy** 🎓
>
> **Picture it — a capable intern on their first week**
>
> Bright, fast, and genuinely useful. You would not give them the company card and root access on day one. You give them four specific things they may do, a spending limit enforced by the card itself rather than by a memo, and a rule that anything above a threshold gets a signature. The constraints are not distrust — they are what makes the delegation safe enough to be worth doing.

- **Strength — it handles the branching real work has** — Fixed pipelines break on the exception cases; a loop can look something up and change its plan.
- **Weakness — every turn is a chance to diverge** — Cost, latency and failure modes all compound with turn count, and an unbounded loop is a way to spend a lot of money slowly.

> **Warning**
>
> **A prompt is not a control.** "Never spend more than £2,000" in a system prompt is a strong suggestion that fails under an unusual input or a prompt injection in a retrieved document. The cap belongs in the tool, where it is deterministic, testable and visible to an auditor.

**Field practice**

*Write the loop the way it survives a security review.*

Bounded turns, a whitelist of tools, validation before execution, and structured refusals fed back as observations so the model can replan rather than retry blindly. Note how little of this is about the model.

**Agent loop with enforced guardrails**

```python
MAX_TURNS = 8
COST_CAP_GBP = 2000

def run_agent(goal: str, ctx: Context) -> Result:
    messages = [{"role": "system", "content": SYSTEM},
                {"role": "user", "content": goal}]

    for turn in range(MAX_TURNS):
        reply = model.chat(messages, tools=TOOL_SCHEMAS)   # only these tools
        if not reply.tool_calls:
            return Result(answer=reply.content, turns=turn)

        for call in reply.tool_calls:
            verdict = guardrails.check(call, ctx, cap=COST_CAP_GBP)
            if not verdict.allowed:
                # Feed the REASON back. Told why, a model replans;
                # told only "denied", it retries the same thing.
                messages.append(tool_result(call, {
                    "error": "blocked_by_policy",
                    "reason": verdict.reason,
                }))
                continue

            if verdict.needs_human:
                return Result(pending=approval.request(call, ctx))

            messages.append(tool_result(call, TOOLS[call.name](**call.args)))

    raise TurnLimitExceeded(goal)   # bounded loops fail loudly, not silently
```

```javascript
const MAX_TURNS = 8;
const COST_CAP_GBP = 2000;

export async function runAgent(goal, ctx) {
  const messages = [
    { role: "system", content: SYSTEM },
    { role: "user", content: goal },
  ];

  for (let turn = 0; turn < MAX_TURNS; turn++) {
    const reply = await model.chat(messages, { tools: TOOL_SCHEMAS });
    if (!reply.toolCalls?.length) return { answer: reply.content, turns: turn };

    for (const call of reply.toolCalls) {
      const verdict = guardrails.check(call, ctx, { cap: COST_CAP_GBP });

      if (!verdict.allowed) {
        // The reason is the useful part - it lets the model replan.
        messages.push(toolResult(call, {
          error: "blocked_by_policy",
          reason: verdict.reason,
        }));
        continue;
      }
      if (verdict.needsHuman) return { pending: await approval.request(call, ctx) };

      messages.push(toolResult(call, await TOOLS[call.name](call.args)));
    }
  }
  throw new TurnLimitExceeded(goal);   // never loop forever on someone's bill
}
```

> **Tip**
>
> Start every agent at **propose-only**. It drafts the action, a human clicks approve, and you log both. After a few hundred approvals you have real evidence for where the threshold should sit — and the customer is the one who moves the dial, not you.

<a id="9-human-in-the-loop"></a>

## 9. Human-in-the-Loop & Graceful Failure

- **Default starting mode** `propose (human approves)`
- **First-class schema value** `abstain`
- **Failure rule** `never fail into auto-approve`

Autonomy is a dial, and the customer sets it. Your job is to build the dial, instrument it, and produce the evidence that justifies moving it — not to argue for full autonomy in month one.

> **Analogy** 🎛️
>
> **Picture it — autopilot with a handover chime**
>
> Commercial autopilot does not guess when a sensor disagrees or weather turns severe; it chimes loudly, displays the exact instruments that conflicted, and hands control back to the pilot. A production AI workflow follows the same contract: act only inside verified bounds, and escalate visibly the moment confidence or evidence drops.

<a id="9-1-the-four-settings"></a>

### The four autonomy settings

1. **Assist.** The system surfaces grounded evidence; the human decides everything. Lowest risk, and often captures most of the time savings.
2. **Propose.** The system drafts a decision with reasoning and citations; the human approves or rejects. Every click produces a free labelled eval example.
3. **Act with threshold.** Autonomous below a monetary or confidence line, human above it. The threshold is calibrated from propose-mode data, not guesswork.
4. **Autonomous with audit.** Acts alone; every action is logged, sampled and reversible. Justified only where evidence supports it and reversal is genuinely possible.

> **Key idea**
>
> Start at **propose** for anything that costs money or touches a customer. Six weeks of approvals gives you a labelled dataset showing exactly where the system agrees with experts and where it does not.

<a id="9-2-routing-and-graceful-failure"></a>

### Designing the approval step & failing gracefully

A badly designed review UI degenerates into rubber-stamping within two weeks, giving you the risk of autonomy with the cost of review. Always show the retrieved evidence and rule applied, make rejection one click with a short reason code (which feeds your eval set), and batch similar cases together.

Every AI system also needs explicit behaviour for "I do not know" and "the dependency is down":

1. **Abstention is a valid output.** Put `abstain` in the response schema and route it to a human; a model with no escape hatch guesses confidently.
2. **Degrade explicitly.** If retrieval or an upstream API is down, display a banner and link to the manual workflow.
3. **Never fail into a default decision.** Timing out into `approve` turns an outage into a financial incident.
4. **Show freshness and coverage.** Stating `"Indexed to 14:05; 1 source stale"` lets operators calibrate trust instead of guessing.

```python
from dataclasses import dataclass

@dataclass(frozen=True)
class Proposal:
    claim_id: str
    decision: str       # "approve" | "decline" | "abstain"
    confidence: float
    amount_gbp: float
    citations: tuple[str, ...]

def route_decision(p: Proposal, auto_limit: float = 500.0) -> str:
    if p.decision == "abstain" or not p.citations:
        return "HUMAN_QUEUE: missing evidence or abstained"
    if p.confidence < 0.90 or p.amount_gbp > auto_limit:
        return "PROPOSE_QUEUE: human approval required"
    return f"AUTO_ACT: {p.decision} (logged + reversible)"

cases = [
    Proposal("C-101", "approve", 0.95, 240.0, ("pol-12#p4",)),
    Proposal("C-102", "approve", 0.96, 1800.0, ("pol-12#p4",)),
    Proposal("C-103", "decline", 0.72, 120.0, ("pol-09#p2",)),
    Proposal("C-104", "abstain", 0.40, 90.0, ()),
]
for c in cases:
    print(f"{c.claim_id}: {route_decision(c)}")
# C-101: AUTO_ACT: approve (logged + reversible)
# C-102: PROPOSE_QUEUE: human approval required
# C-103: PROPOSE_QUEUE: human approval required
# C-104: HUMAN_QUEUE: missing evidence or abstained
```

- **Strength — turns review into compounding data** — Every human override with a reason code becomes a high-value eval case and sharpens the autonomy threshold.
- **Weakness — rubber-stamping hides drift** — If reviewers approve 99% of proposals in under two seconds without reading citations, your human-in-the-loop is theatre.

> **Warning**
>
> The most dangerous failure mode in a deployed AI system is the one that still returns a confident, well-formatted answer. Everything in this section exists to convert silent mistakes into visible, human-routable events.

**Field practice**

*Your propose-mode queue has a 98% approval rate, and the sponsor asks to turn on full autonomy tomorrow. What do you check first?*

Check **review time** and **random-audit agreement**, not just approval rate. A 98% approval rate with a 1.2-second median review time means handlers are rubber-stamping, not verifying. Sample 50 recent approvals blindly with a senior supervisor, measure true agreement per claim category and monetary band, and only move the dial to `act with threshold` for the specific slices where blind agreement exceeds the customer's error budget.

<a id="10-evals"></a>

## 10. Evals — The Golden Set & Proving It Works

- **Where cases come from** `real field failures`
- **Compare** `per case, not aggregate`
- **Gate** `CI, before merge`

Evaluation engineering is the single most-cited differentiator in forward deployed hiring, for one blunt reason: without it, nobody can tell whether this week's change made the system better or worse, so eventually nobody changes anything and the deployment freezes. An eval suite is what converts an argument about vibes into a number.

> **Interactive animation:** `eval-harness` — rendered by the page script in the HTML version.

> **Analogy** 🧪
>
> **Picture it — a blood test, not a vibe**
>
> "The patient seems better" is not a clinical finding. A panel of specific measurements, taken the same way each time, is. Evals are the blood panel for a probabilistic system: the same inputs, the same graders, every release, so that "better" is a claim you can defend rather than a feeling you have.

The set is not invented at a desk. Every case comes from a real one an operator walked you through, with the answer *they* said was right. When something fails in the field it becomes a case permanently — that is how the suite earns its keep.

- **Strength — it makes change safe** — With a suite you can swap models, rewrite prompts and refactor retrieval, because you will know within minutes what you broke.
- **Weakness — aggregate scores lie** — 5/6 to 5/6 can hide a fix and a new break. Always diff per case; a red-to-green-to-red cell is a release blocker.

<a id="10-1-where-cases-come-from"></a>

### Building the golden set: sources, sign-off and stratification

Never invent eval cases at a desk. Draw them from four sources in descending order of value: (1) **discovery observations** you watched live, (2) **field failures** from production incidents (every complaint becomes a permanent case), (3) **known-hard historical cases** that caused internal arguments, and (4) **adversarial and entitlement cases** (prompt injection in retrieved text, cross-site permission probes).

Crucially, the expected answer must be **signed off by the customer's domain expert**, not invented by you or another LLM. Include `as_user` (to test entitlements), `source` (why the case exists), and `signed_off_by` in every `evals/cases.jsonl` record, and report pass rates **stratified by category** (standard, edge, adversarial, entitlements) so an overall 94% cannot hide a 0% security category.

**Field practice**

*What is the smallest eval harness worth having?*

A file of cases, a grader chosen per case type, and a CI job that fails the build on any regression. That is it. A spreadsheet is genuinely fine for the first ten cases; by fifty you want this.

**A minimal eval harness with CI gating**

```python
import json, sys

GRADERS = {
    "exact":  lambda got, want: got.strip() == want.strip(),
    "field":  lambda got, want: json.loads(got)["decision"] == want,
    "rubric": lambda got, want: judge(got, rubric=want).score >= 4,  # last resort
}

def run(cases_path: str, baseline_path: str) -> int:
    cases = [json.loads(l) for l in open(cases_path)]
    baseline = json.load(open(baseline_path))
    results, regressions = {}, []

    for c in cases:
        got = system.answer(c["input"], user=c["as_user"])
        ok = GRADERS[c["grader"]](got, c["expected"])
        results[c["id"]] = ok
        # A pass that becomes a fail blocks the merge. New failures do not
        # block - they are cases you had not solved yet and are honest about.
        if baseline.get(c["id"]) and not ok:
            regressions.append(c["id"])

    print(f"{sum(results.values())}/{len(cases)} pass")
    if regressions:
        print("REGRESSIONS:", ", ".join(regressions))
        return 1        # non-zero exit fails the pipeline
    return 0

if __name__ == "__main__":
    sys.exit(run("evals/cases.jsonl", "evals/baseline.json"))
```

```javascript
const GRADERS = {
  exact: (got, want) => got.trim() === want.trim(),
  field: (got, want) => JSON.parse(got).decision === want,
  rubric: async (got, want) => (await judge(got, want)).score >= 4, // last resort
};

export async function run(cases, baseline) {
  const results = {};
  const regressions = [];

  for (const c of cases) {
    const got = await system.answer(c.input, { user: c.asUser });
    const ok = await GRADERS[c.grader](got, c.expected);
    results[c.id] = ok;
    // Pass -> fail blocks the merge. Still-failing cases do not:
    // they are known gaps, tracked honestly rather than hidden.
    if (baseline[c.id] && !ok) regressions.push(c.id);
  }

  const passed = Object.values(results).filter(Boolean).length;
  console.log(`${passed}/${cases.length} pass`);
  if (regressions.length) {
    console.error("REGRESSIONS:", regressions.join(", "));
    process.exitCode = 1;    // fail the pipeline, not the customer
  }
}
```

> **Key idea**
>
> Hand the eval suite over with the system. A customer who inherits the code but not the tests can keep it running and can never safely change it — which means it freezes on the day you leave and rots from there.

<a id="unit-3"></a>

## Unit 3 — Production, Handover & Basic Recap

Crossing the enterprise integration wall, instrumenting traces and cost, handing over without hero culture, passing the decomposition interview, and reviewing the Basic level.

<a id="11-the-integration-wall"></a>

## 11. The Integration Wall & Deployment Topologies

- **Gates between demo and prod** `5`
- **Run them** `in parallel, from week 2`
- **Cleared by** `people and documents, not code`

This is where forward deployed engineers earn their compensation, and it is the part no tutorial covers. Between a working prototype and a system real people use sits a series of organisational gates — each one a queue, each one owned by somebody who does not report to your sponsor.

> **Interactive animation:** `integration-wall` — rendered by the page script in the HTML version.

> **Analogy** 🛂
>
> **Picture it — customs, not the flight**
>
> The flight is the easy part and it is the part you planned for. Then comes passport control, baggage, the declaration form and the queue for the taxi. None of it is technically difficult; all of it is sequential, owned by different people, and impossible to hurry from inside the queue. The only winning move is to start every queue at once.

The topology you deploy into is the decision the gates force, so make it early and deliberately rather than discovering it during a security review. Switch between the three shapes below:

> **Interactive animation:** `deploy-topology` — rendered by the page script in the HTML version.

- **Do — get the constraints in writing in week one** — Where may data be processed? How long are prompts retained? Is the model provider an approved sub-processor? Three questions that each can invalidate an architecture.
- **Do not — treat the security team as an obstacle** — They are the only people who can actually approve you. Bring them a threat model in week two and they become your fastest route, rather than your last one.

> **Warning**
>
> **Every dependency is a question you will answer on a Thursday.** This is why experienced FDEs are conservative about frameworks — a first-party SDK and some code you wrote is easier to defend, debug in someone else's estate, and hand over than a stack of abstractions. Prototype with the framework, unwind it before production.

<a id="12-observability"></a>

## 12. Observability & Cost

- **Per request** `trace + cost + outcome`
- **Traces live** `wherever the data lives`
- **Report** `cost per resolved case`

In a deterministic system, failure is loud: a stack trace, a 500, a page. A probabilistic system fails *quietly* — it keeps answering, in the same confident tone, slightly worse each week, until users stop trusting it and drift back to the old process. You cannot see that from an uptime dashboard.

So you instrument differently. Every request emits the full prompt, the retrieved chunks, every tool call, latency per span, tokens, cost, and — the part teams skip — **what happened to the answer**. Accepted? Edited? Ignored? That last field is the only real quality signal you have.

> **Interactive animation:** `trace-waterfall` — rendered by the page script in the HTML version.

> **Warning**
>
> **A trace contains the full prompt, and the full prompt contains the record.** Traces are personal data. If the customer's data may not leave their region, neither may your observability backend — this catches more teams than any other single rule.

**Field practice**

*What do you actually log per request?*

One structured event per request, with a correlation id that reaches the UI so a user can report "this answer was wrong" and you can find the exact run. Cost goes on the same record, tagged by team, so the month-end conversation is about unit economics rather than a single large bill.

**One trace record per request**

```python
import time, uuid

def answer_with_trace(question: str, user: User) -> Answer:
    span = {"run_id": str(uuid.uuid4()), "user_team": user.team, "t0": time.time()}

    chunks = retrieve(question, user)
    span["retrieved"] = [c.doc_id for c in chunks]     # WHAT was grounded on
    span["retrieval_ms"] = int((time.time() - span["t0"]) * 1000)

    out = model.generate(prompt(question, chunks))
    span |= {
        "model": out.model,
        "prompt_tokens": out.usage.prompt,
        "completion_tokens": out.usage.completion,
        "cost_gbp": price(out.model, out.usage),        # unit economics
        "total_ms": int((time.time() - span["t0"]) * 1000),
    }
    traces.emit(span)                                   # stays in-region

    # run_id goes to the UI so "this was wrong" maps to one exact run,
    # and the feedback later becomes an eval case.
    return Answer(text=out.text, citations=chunks, run_id=span["run_id"])
```

```javascript
import { randomUUID } from "node:crypto";

export async function answerWithTrace(question, user) {
  const t0 = Date.now();
  const span = { runId: randomUUID(), userTeam: user.team };

  const chunks = await retrieve(question, user);
  span.retrieved = chunks.map((c) => c.docId);        // WHAT was grounded on
  span.retrievalMs = Date.now() - t0;

  const out = await model.generate(prompt(question, chunks));
  Object.assign(span, {
    model: out.model,
    promptTokens: out.usage.prompt,
    completionTokens: out.usage.completion,
    costGbp: price(out.model, out.usage),             // unit economics
    totalMs: Date.now() - t0,
  });
  traces.emit(span);                                   // stays in-region

  // The runId reaches the UI, so a thumbs-down maps to one exact run.
  return { text: out.text, citations: chunks, runId: span.runId };
}
```

> **Tip**
>
> Report **cost per resolved case**, not cost per token. A finance director cannot evaluate "£0.004 per thousand tokens" but understands "£0.31 per claim, against £6.10 of handler time" immediately — and that sentence is what renews the contract.

<a id="13-handover"></a>

## 13. Handover Without Rot

- **Target bus factor** `≥ 3`
- **Real test** `their first solo page`
- **Success measured** `90 days after you leave`

Eventually you leave. What happens next is the only honest measure of the engagement — and the failure mode is seductive, because it looks exactly like success while it is happening.

> **Interactive animation:** `handover` — rendered by the page script in the HTML version.

> **Warning**
>
> **The hero trap.** When the customer is delighted *with you* rather than with the system, when they refuse to talk to anyone else, when you are the only person who can deploy — that is not seniority. It is a single point of failure that converts into churn the moment you are reassigned. Good programmes force rotation for exactly this reason.

- **Do — give away the pager** — Let their engineer take primary on-call with you as secondary. The first page they handle alone is the real handover; everything before it is theatre.
- **Do — hand over the eval suite** — Without it they can keep it running but cannot safely change it, so it freezes and slowly diverges from the business.
- **Do not — write documentation at the end** — A runbook written in week twenty-four is fiction. Write it from your own incidents, as they happen.

<a id="13-1-five-things-to-transfer"></a>

### The five artefacts to transfer — and reverse pairing

Handover starts in month two, not week twenty-four. Transfer five concrete artefacts:

1. **The symptom-first runbook**, built from real incidents as they happen.
2. **The signed-off eval suite**, so they can change prompts and models safely after you leave.
3. **The scripted deployment path**, executed by their engineers at least twice while you watch.
4. **The pager**, with their engineer primary and you secondary for two weeks.
5. **The decision log (ADRs)**, recording why rejected designs were ruled out so the next engineer does not repeat a month-long dead end.

**Reverse the pairing direction** from month two: they drive the keyboard, you advise. Taking your hands off the keyboard when it would be faster to type yourself is how the bus factor moves from one to three.

**Field practice**

*What does a runbook that actually gets used look like?*

Symptom first, because that is what the person at 2am has. Not architecture, not rationale — the thing they can see, the thing to check, and the exact command. Five entries drawn from real incidents beat fifty speculative ones.

**Runbook — symptom first**

```text
SYMPTOM   "Answers say 'Not covered by the documents I can see'" (spike)
CHECK     grafana / retrieval_hits_p50   -- is it 0?
CAUSE     Nightly ingest failed; index is stale or empty.
FIX       kubectl -n claims logs job/ingest-nightly --tail=200
          make reindex CORPUS=policies      # ~25 min, safe to re-run
ESCALATE  #claims-ai-oncall, then data-platform if the SOURCE export is missing.

SYMPTOM   "It's slow" / p95 over 4s
CHECK     traces: which span dominates? (usually llm, sometimes ops-api)
FIX       If ops-api > 2s: it is their mainframe window, 06:00-06:30 daily.
          Nothing to fix. Banner already switches on automatically.

SYMPTOM   Decision looks wrong on ONE claim
DO NOT    change the prompt.
DO        take the run_id from the UI footer, add it to evals/cases.jsonl
          with the expected answer, then fix and prove it with `make eval`.
```

---

<a id="14-the-decomposition-interview"></a>

## 14. The Decomposition Interview

- **Format** `60 min, ambiguous brief`
- **Scored on** `how you scope`
- **Most common failure** `solving too early`

The loop is usually four parts: a behavioural round on ownership, a practical coding round (parse this messy file, expose an API — not LeetCode), a data- or AI-heavy system design round, and the **decomposition case study**. Palantir invented the last one and everybody hiring FDEs now runs a version of it.

You get a vague, real-world brief and an hour. The single most common failure is a strong engineer reaching for a solution in the first ninety seconds.

> **Interactive animation:** `decomposition` — rendered by the page script in the HTML version.

> **Key idea**
>
> You are not scored on the answer. You are scored on: did you scope before solving, did you sequence by dependency, did you propose something genuinely shippable, and did you change your mind when handed new information. Naming a technology earns nothing.

**Interview question**

*"A logistics firm wants an AI agent that reroutes delayed shipments. They have SAP data, a weather API and 500 warehouse managers. How do you build the eval suite so the agent does not overspend while holding a 99% delivery rate?"*

The question has a trap in it: it sounds like it is about evals, but the two numbers — cost and delivery rate — are in tension, and nobody has told you the exchange rate between them. Find that first, then the eval design writes itself. Answer out loud in this order.

**The structure of a passing answer**

```text
1. SCOPE       "What is a delay worth? If a late pallet costs GBP 400 in
               penalties, spending GBP 300 to save it is correct and my
               eval must reward it. Without that number I cannot grade
               a single case." -- the whole design hangs on this.

2. USER        Who acts? A warehouse manager on a phone, or a central
               control tower? Propose-and-approve vs fully autonomous
               are different products with different eval sets.

3. DATA        SAP is batch, weather is real-time. What is the staleness
               of the shipment record at decision time? An agent acting
               on a 4-hour-old position is the actual failure mode.

4. DECOMPOSE   (a) detect delay  (b) decide reroute is warranted
               (c) choose option (d) execute booking. Four evals, not one.
               (a) is a plain accuracy metric; (d) needs an integration
               test, not a model eval. Do not grade them together.

5. EVAL SET    300 historical delays with what the human actually chose
               AND the realised outcome. Grade the agent against the
               OUTCOME, not against the human -- humans were guessing too.

6. GUARDRAIL   Cost cap and carrier allowlist in code. Then the eval
               question narrows to: within policy, did it pick well?

7. MVP         Ship propose-only for 6 weeks. 500 managers accepting or
               rejecting is a labelled dataset arriving for free, and it
               is how you earn the right to turn autonomy up.

8. TRADE-OFF   "99% delivery at any cost" is not a real objective. I would
               push back and ask for the tolerance, because the honest
               answer changes the system.
```

> **Tip**
>
> Three portfolio pieces move an application more than any amount of interview practice: something you deployed **in someone else's environment**, an **enterprise integration** with real OAuth and retries, and an **eval harness** you built for a system you shipped. Each maps directly onto a round of the loop.

<a id="15-basic-recap"></a>

## 15. Basic Recap — The Whole Role on One Page

Everything above, compressed.

| Stage | You are doing | Output | Fails when |
| --- | --- | --- | --- |
| Discover | Watching people work; mapping documented vs lived process | A falsifiable hypothesis and a measured baseline | You build for the sponsor instead of the operator |
| Model the domain | Naming entities, links and actions in the business's words | An ontology the customer can extend | It becomes a six-week data-modelling project |
| Prototype | Shipping something narrow on real data in week one | A working artefact and a re-scoped week two | It is broad and flimsy instead of narrow and solid |
| Ground & orchestrate | Retrieval with entitlements; tools with guardrails | Answers that cite, actions that are bounded | Policy lives in a prompt instead of in code |
| Human-in-the-loop | Propose mode, explicit `abstain`, confidence thresholds | Escalation queues & free labelled review data | Reviewers rubber-stamp or timeouts auto-approve |
| Evaluate | Turning field failures into graded cases, gating CI | A suite that makes change safe | You compare aggregates instead of per-case diffs |
| Clear the wall | SSO, egress, residency, security review, change board | A production path, opened in parallel | You start the queues in series, in month four |
| Observe | Traces with cost and outcome, in-region | Cost per resolved case; a quality signal | Quality degrades silently and nobody notices |
| Hand off | Runbook, pairing, the pager, the eval suite | Bus factor ≥ 3 and a system that still changes | You became the hero and then got reassigned |
| Feed the platform | Extracting the pattern you have now built three times | A feature the next engagement starts with | Cost per customer stays flat — you are a consultancy |

> **Interactive animation:** `platform-feedback` — rendered by the page script in the HTML version.

<a id="15-basic-recap"></a>

### The four ways the model goes wrong

1. **Consultancy creep.** More custom code per account than patterns pushed back to the platform. Cost per customer never falls, and the business gets valued like a services firm.
2. **Hero culture.** One irreplaceable engineer per account. Delightful, then catastrophic.
3. **Platform–product mismatch.** If the platform cannot cover ~80% out of the box, the FDE builds bespoke software forever. FDEs cannot fix a weak product; they can only delay the reckoning.
4. **Burnout.** Travel, customer pressure, and a full context switch every quarter. The healthiest programmes plan rotation and rest deliberately rather than hoping.

> **Key idea**
>
> If you remember one thing: **the scarce skill is not building the system, it is building the system inside someone else's constraints and then leaving it working.** Everything in this course is a consequence of that sentence.

<a id="15-basic-recap"></a>

### What you can now do

After completing **Level 1 — Basic**, you can:

1. **Scope and run a discovery week** — separate documented process from lived process, write a falsifiable hypothesis, and pick a narrow week-one vertical slice.
2. **Ship a day-one prototype on real data** — wire a read-only slice inside the customer's VPC to surface schema and workflow truth early.
3. **Model a domain ontology, ground answers and design HITL** — connect retrieval with citations, enforce agent guardrails in code, route low-confidence/abstention cases safely, and gate changes with a signed-off golden eval set.
4. **Navigate production and handover** — open security/SSO/residency queues in parallel, instrument cost-per-case traces, and hand over without hero culture.
5. **Pass the decomposition interview** — break an ambiguous customer problem into workflow, ontology, guardrails, evals, and phased autonomy.

Ready for the technical machinery underneath? Continue to **[Level 2 — Advanced](#advanced)** below to master transformer decoding, context engineering and prompt caching, hybrid & graph retrieval, durable multi-agent systems, fine-tuning, legacy integration, entitlements, guardrails, and production LLMOps.

---

<a id="advanced"></a>

## Advanced

The full production AI technical stack, enterprise governance, incident response, senior field craft and hiring loop — everything behind the role once Basic feels natural.

<a id="unit-4"></a>

## Unit 4 — Model & Prompt Engineering

Transformer internals, reasoning models, token economics, context engineering and prompt caching, production prompting, structured outputs, tool calling at scale, prompt optimisation and async Python.

<a id="16-the-technical-stack"></a>

## 16. The Technical Stack & Prerequisites

> **Key idea**
>
> **Level 1 — Basic (§1–§14)** taught the job: the engagement loop, discovery, day-one shipping, ontologies, grounding, evals, handover and the decomposition interview. **Level 2 — Advanced (§15–§56)** goes underneath it: the exact technical machinery you need to design, defend and ship production AI inside an enterprise estate.

A forward deployed engineer is judged on a system working in an environment they do not control. That means two kinds of competence, and most engineers have only one. The first is the consulting half — find the real workflow, scope it, survive the politics, hand it over. The second is the technical half: when the customer's architect asks why you chose a 384-dimension embedding model, why the agent loop terminates, what happens to the KV cache under their concurrency, or how row-level security reaches the retriever, you answer from mechanism rather than from a framework's README.

That second half is what this course is. It is organised bottom-up: the model, then what you put in its context, then retrieval, then agents, then the parts that make any of it deployable inside a bank.

<a id="16-the-technical-stack"></a>

### 16.1 The shape of the stack

```text
                         what the customer sees
  ┌───────────────────────────────────────────────────────────────┐
  │  a claims handler asks a question and gets a cited answer     │
  └───────────────────────────────────────────────────────────────┘
        │
  ┌─────┴──────────────┐  ┌──────────────────┐  ┌────────────────┐
  │ orchestration      │  │ retrieval        │  │ the model      │
  │ §174–38 agents,     │  │ §165–33 chunking, │  │ §156–24 decoding, │
  │ graphs, MCP        │  │ vectors, graphs  │  │ context, tools │
  └─────┬──────────────┘  └────────┬─────────┘  └───────┬────────┘
        └──────────────┬───────────┴────────────────────┘
                       │
  ┌────────────────────┴──────────────────────────────────────────┐
  │ the part that decides whether it ships                        │
  │ §181–48 legacy systems, entitlements, guardrails, gateway,     │
  │         observability, serving, cost                          │
  │ §200–53 stack choice, cloud and Linux, model theory, agent IDEs│
  └───────────────────────────────────────────────────────────────┘
```

Read the bottom band again. In most failed enterprise AI projects, nothing in the top three boxes was wrong. The pilot answered questions correctly in a notebook and then could not be connected to the system of record, could not honour the permission model, could not be traced, or could not be priced. That is why a third of this course is about the bottom band.

<a id="16-the-technical-stack"></a>

### 16.2 What you are assumed to know

- **Assumed — Python** functions, classes, exceptions, context managers, virtual environments, and enough `asyncio` to know that `await` yields control rather than starting a thread. Section 24 covers only the parts that bite.
- **Assumed — HTTP and SQL** status codes, pagination, retries, joins, indexes and what a query plan is. Section 42 assumes you can read `EXPLAIN` output.
- **Assumed — containers** a Dockerfile, an image layer, an environment variable, and why a secret does not belong in either.
- **Not assumed — ML theory** you will not need to derive backpropagation. Everything about the model here is operational: what it costs, where it breaks, what you can change.

<a id="16-the-technical-stack"></a>

### 16.3 How to read it

Every section answers the same three questions in the same order: *what is the mechanism*, *what does it cost*, and *what does it look like when it fails in a customer's estate*. The third is the one that earns your keep. Anybody can wire a retriever; the value is knowing that a permission change upstream silently stales your index and writing the alert before it happens.

> **Interview**
>
> Almost every question in an FDE technical loop is a variant of “why did you choose that, and what breaks?” Answers that name a tool score nothing. Answers that name a trade-off, a number and a failure mode score everything. Read each section with that in mind — the numbers in the `meta-strip` at the top of a section are the ones worth memorising.

<a id="17-transformer-internals"></a>

## 17. Transformer Internals You Actually Use

- **Prefill** `O(n²)` in prompt length
- **Decode, cached** `O(n)` per token
- **KV cache** `GBs per request`
- **What you tune** `the prompt, not the weights`

You do not need the architecture to build a product. You need it the moment a customer asks why the first token takes two seconds, why their 100-page document costs more than ten 10-page documents, or why throughput collapses when they raise concurrency. All three answers live in the same place.

<a id="17-transformer-internals"></a>

### 17.1 Attention, in one paragraph

Each token is projected into three vectors: a **query** (what am I looking for), a **key** (what do I offer) and a **value** (what I will contribute if chosen). Every token's query is compared against every earlier token's key; the resulting weights are used to take a weighted average of the values. That is the whole mechanism, repeated across dozens of heads and dozens of layers. The consequence that matters to you is the comparison count: `n` tokens means `n²` comparisons, so cost scales with the *square* of prompt length in the prefill phase.

> **Analogy** 🗂️
>
> **Picture it — a room of index cards**
>
> Every word in the prompt writes an index card describing itself (the key) and a note of what it contributes (the value). To produce the next word, you hold up a request (the query) and every card in the room raises its hand with a relevance score. You blend the notes in proportion to the scores. Add a word, and every existing card must be consulted again — which is exactly why long prompts cost more than proportionally.

<a id="17-transformer-internals"></a>

### 17.2 Prefill and decode are different machines

A request has two phases with completely different performance characteristics, and conflating them is the most common source of wrong capacity planning.

| Phase | What happens | Bound by | Visible as |
| --- | --- | --- | --- |
| Prefill | The whole prompt is processed in one parallel pass; K/V vectors for every position are computed and stored | Compute (FLOPs) | Time to first token |
| Decode | One token at a time, each attending over the cache | Memory bandwidth | Tokens per second |

So a long prompt with a short answer is a compute problem, and a short prompt with a long answer is a bandwidth problem. Batching helps the second enormously and the first barely. When a customer says “it is slow”, the first question is always *which number* — time to first token, or tokens per second — because the fixes have nothing in common.

<a id="17-transformer-internals"></a>

### 17.3 The KV cache

> **Interactive animation:** `kv-cache` — rendered by the page script in the HTML version.

Switch the widget to *No cache* and watch the work counter. The cache turns quadratic decoding into linear decoding, and it pays for that with memory: roughly

```text
bytes ≈ 2 (K and V) × layers × kv_heads × head_dim × seq_len × dtype_bytes

Llama-3-8B, 8k context, fp16, one request:
  2 × 32 × 8 × 128 × 8192 × 2  ≈  1.07 GB
```

One gigabyte, for one conversation. On a 24 GB card holding a 16 GB model you have room for about seven concurrent long conversations before you start evicting. This single calculation is why self-hosted deployments have concurrency limits that surprise people, why *grouped-query attention* (fewer KV heads than query heads) exists at all, and why vLLM's paged attention — which stores the cache in fixed blocks like virtual memory pages instead of one contiguous slab — roughly doubles achievable throughput without changing the model.

> **Tip**
>
> Provider **prompt caching** is this idea exposed commercially: keep the long, stable prefix of your prompt byte-identical across calls and the provider reuses its own cached K/V, charging a fraction of the input price. It changes how you lay out a prompt — system instructions, tool schemas and few-shot examples first and frozen; retrieved chunks and the user's question last. Reorder those and you silently lose the discount.

<a id="17-transformer-internals"></a>

### 17.4 Mixture of experts

In a dense model every parameter participates in every token. A mixture-of-experts model replaces the feed-forward block with `N` parallel experts and a router that activates two of them per token. A model with 47 B total parameters may activate only 13 B per token: it is priced and runs like a 13 B model, and it is smart like something much larger.

The catch is entirely operational, and it is the sort of detail that decides an architecture review. **All** the parameters must be resident in memory even though only a fraction are used, so an MoE model needs the VRAM of the big number and delivers the speed of the small one. For a hosted API that is the provider's problem. For an in-tenant deployment on the customer's two GPUs, it is yours, and it often rules the model out.

> **Warning**
>
> MoE routing also makes latency less predictable: different tokens take different paths and expert load is uneven. If you are quoting a p99 latency into an SLA for a self-hosted MoE model, measure it under the customer's real concurrency rather than trusting a benchmark taken at batch size one.

<a id="17-transformer-internals"></a>

### 17.5 What this buys you in the room

**Architecture review question**

*“We want this in our VPC on the two A10s we already have. Twenty concurrent users, 6k-token prompts. Will it work?”*

Do not answer yes or no — do the arithmetic out loud, because the arithmetic *is* the answer, and it is the same arithmetic in every one of these conversations. Two A10s give 48 GB. An 8 B model at fp16 is 16 GB, leaving 32. At 6k context each request's cache is roughly 0.8 GB, so twenty concurrent sessions need about 16 GB — it fits, with headroom that disappears the moment someone pastes a long document. Then name the levers in order of preference: quantise to 4-bit (16 GB → ~5), which frees far more than it costs in quality; cap context per request; use paged attention; and only then buy hardware.

**The back-of-envelope, as code you can keep**

```python
def vram_budget(
    params_b: float,          # model size in billions
    bits: int = 16,           # 16 = fp16, 4 = Q4
    layers: int = 32,
    kv_heads: int = 8,        # GQA: often far fewer than query heads
    head_dim: int = 128,
    ctx: int = 6_000,
    concurrency: int = 20,
    gpu_gb: float = 48.0,
) -> dict:
    weights = params_b * 1e9 * bits / 8 / 1e9
    # 2 = one K and one V per position; caches stay fp16 even when weights do not
    kv_per_req = 2 * layers * kv_heads * head_dim * ctx * 2 / 1e9
    total = weights + kv_per_req * concurrency
    return {
        "weights_gb": round(weights, 1),
        "kv_per_request_gb": round(kv_per_req, 2),
        "total_gb": round(total, 1),
        "headroom_gb": round(gpu_gb - total, 1),
        "max_concurrency": int((gpu_gb * 0.9 - weights) // kv_per_req),
    }

print(vram_budget(8))            # fp16: fits, but thinly
print(vram_budget(8, bits=4))    # Q4:   comfortable
```

```text
{'weights_gb': 16.0, 'kv_per_request_gb': 0.79, 'total_gb': 31.7,
 'headroom_gb': 16.3, 'max_concurrency': 34}

{'weights_gb': 4.0,  'kv_per_request_gb': 0.79, 'total_gb': 19.7,
 'headroom_gb': 28.3, 'max_concurrency': 39}
```

<a id="18-reasoning-models"></a>

## 18. Reasoning Models and When They Pay

- **Cost multiple** `3–20×`
- **Latency** `seconds to minutes`
- **Wins on** `multi-constraint reasoning`
- **Loses on** `extraction, routing, formatting`

A reasoning model generates a long internal chain of thought before its visible answer, and is trained with reinforcement learning to make that chain actually useful rather than decorative. You are billed for the hidden tokens. The practical consequence: reasoning models are a *budget decision* disguised as a model choice.

<a id="18-reasoning-models"></a>

### 18.1 Where they earn their price

- **Strength — constraint satisfaction** “Given these six policy clauses and this claim history, is it payable and under which clause?” Work that requires holding several conditions simultaneously and checking them against each other.
- **Strength — self-correction** Multi-step arithmetic, date and SLA calculations, plan generation where an early mistake invalidates the rest.
- **Strength — ambiguous specs** Turning a vague requirement into a decomposed plan — which is, not coincidentally, the FDE's own job.
- **Weakness — simple extraction** Pulling six fields out of an invoice. A small model does it as well, 20× cheaper and 10× faster.
- **Weakness — latency budgets** Anything in a live conversation. A handler on a phone call will not wait forty seconds.
- **Weakness — steerability** Heavy few-shot prompting and rigid formatting instructions help these models less, and sometimes hurt. They want the goal and the constraints, not a worked template.

<a id="18-reasoning-models"></a>

### 18.2 The pattern that actually ships: route

Almost no production system should send every request to a reasoning model, and almost none should send none. Classify cheaply, escalate deliberately, and log the escalation rate — it is one of the most useful cost signals you will have.

**Escalate on evidence, not on vibes**

```python
ROUTINE, HARD = "small-fast", "reasoning"

def route(task: dict) -> str:
    """Escalate only on signals you can measure and later audit."""
    if task["type"] in {"extract", "classify", "summarise"}:
        return ROUTINE
    if task["clauses_in_scope"] > 3:          # multi-constraint
        return HARD
    if task["value_gbp"] > 10_000:            # the mistake is expensive
        return HARD
    if task["first_pass_confidence"] < 0.7:   # cheap model already tried
        return HARD
    return ROUTINE

async def answer(task: dict) -> dict:
    tier = route(task)
    out = await call(model=MODELS[tier], **task["payload"])
    # Log the tier with the trace: escalation rate is a cost KPI, and a
    # rising one usually means the routine path has quietly regressed.
    log.info("routed", extra={"tier": tier, "trace": task["trace_id"]})
    return out
```

```javascript
const ROUTINE = "small-fast", HARD = "reasoning";

const route = (task) => {
  if (["extract", "classify", "summarise"].includes(task.type)) return ROUTINE;
  if (task.clausesInScope > 3) return HARD;
  if (task.valueGbp > 10_000) return HARD;
  if (task.firstPassConfidence < 0.7) return HARD;
  return ROUTINE;
};

export async function answer(task) {
  const tier = route(task);
  const out = await call({ model: MODELS[tier], ...task.payload });
  log.info("routed", { tier, trace: task.traceId });
  return out;
}
```

> **Warning**
>
> Two operational traps. First, hidden reasoning tokens are billed but not returned, so your token accounting must read the provider's usage fields rather than counting the response — teams routinely under-forecast by 5× this way. Second, you usually cannot see the chain of thought, so “show your working” as an audit control does not work here; if the customer needs a reviewable rationale, ask for a structured justification in the *answer*, and evaluate that.

<a id="19-context-economics"></a>

## 19. Tokens, Context and the Economics of a Prompt

- **English** `~4 chars / token`
- **Code, ids, JSON** `~2–3 chars / token`
- **Cost driver** `tokens × turns × users`
- **Attention** `strong at the ends`

Tokenisation is the arithmetic under every invoice you will ever defend. Byte-pair encoding merges frequent character sequences into single tokens, so common English is cheap and everything enterprise is not: `CLM-2026-004417` may be seven tokens, a UUID twenty, and a table of numbers is almost pathological. Non-English text costs more still — a fact worth raising early with a customer operating in Hindi or Arabic, because it can double a forecast.

<a id="19-context-economics"></a>

### 19.1 Count before you quote

**A token budget you can put in a scoping document**

```python
import tiktoken

enc = tiktoken.get_encoding("o200k_base")

def tokens(text: str) -> int:
    return len(enc.encode(text))

def monthly_cost(
    system: str, tools: str, chunks: str, question: str, answer_tokens: int,
    turns_per_day: int, users: int, in_per_m: float, out_per_m: float,
    cache_hit: float = 0.0,   # fraction of input served from prompt cache
) -> float:
    stable = tokens(system) + tokens(tools)          # cacheable prefix
    volatile = tokens(chunks) + tokens(question)     # changes every call
    billed_in = stable * (1 - cache_hit * 0.9) + volatile
    per_call = billed_in / 1e6 * in_per_m + answer_tokens / 1e6 * out_per_m
    return per_call * turns_per_day * users * 21     # working days

print(round(monthly_cost(SYSTEM, TOOLS, CHUNKS, Q, 400,
                         turns_per_day=30, users=250,
                         in_per_m=2.50, out_per_m=10.00), 2))
```

```text
without prompt caching   £ 11,340.00 / month
with 80% cache hit rate  £  6,982.50 / month
after reranking 20 → 6   £  3,115.10 / month

The last line is the point: retrieval discipline is a cost control,
not just a quality control.
```

<a id="19-context-economics"></a>

### 19.2 Packing the window

> **Interactive animation:** `context-budget` — rendered by the page script in the HTML version.

Two effects fight each other. A bigger window lets you stuff more evidence in; attention quality in the middle of a long window is measurably worse than at its ends — the *lost in the middle* result. So beyond a certain point, adding context reduces accuracy while increasing cost and latency. The competent move is always the same: retrieve wide, rerank hard, send little, and put the most important evidence first and last.

<a id="19-context-economics"></a>

### 19.3 Compressing what must stay

| Technique | How | Typical saving | Risk |
| --- | --- | --- | --- |
| Rolling summary | Summarise turns older than the last two into a paragraph of state | 60–80% of history | Losing a constraint the user set early on |
| Sentence pruning | Drop sentences in a chunk with low similarity to the query | 30–50% of chunk text | Cutting the sentence that carried the qualifier |
| Schema slimming | Send only the tools reachable from the current state | 50–70% of tool tokens | The model cannot call a tool it was not shown |
| Structured, not prose | Pass retrieved records as compact JSON, not rendered sentences | 20–40% | None material — do this by default |

> **Key idea**
>
> Write the token budget into the design document as a table — component, tokens, whether it is cacheable — before anyone writes a prompt. It converts the endless “is this too expensive?” conversation into a line-by-line one, and it is the single artefact that most impresses a customer CTO in an early review.

<a id="19-context-economics"></a>

### 19.4 When the evidence genuinely does not fit

Summarising a 300-page report, or answering across forty documents at once, is the case where no amount of reranking helps — the task really does need all of it. There are four strategies, and naming them correctly is half of choosing.

| Strategy | How | Calls | Use when |
| --- | --- | --- | --- |
| **Stuffing** | Put everything in one prompt | 1 | It fits with headroom. Always try this first — the others exist only because it fails |
| **Map-reduce** | Summarise each chunk independently, then combine the summaries | n + 1, parallel | Fast, and the default for “summarise these forty tickets”. Loses cross-document relationships |
| **Refine** | Summarise chunk 1, then ask the model to revise that summary given chunk 2, and so on | n, strictly serial | Narrative documents where later text changes the meaning of earlier text. Slow, and early errors propagate |
| **Sliding window** | Walk a fixed window with overlap, carrying forward a running state | n, serial | Transcripts, logs and chat history where locality matters and the whole will never fit |

> **Tip**
>
> Map-reduce is parallel and therefore fast; refine is serial and therefore slow but coherent. If you need both, map-reduce into section summaries and then *refine* over those — a dozen inputs instead of three hundred, at a fraction of the wall-clock time.

<a id="20-context-engineering-and-prompt-caching"></a>

## 20. Context Engineering & Prompt Caching

- **Cache read discount** `~90%` <!-- great -->
- **Min cacheable prefix** `1,024–4,096 tok` <!-- good -->
- **Cache TTL** `5–60 min` <!-- ok -->
- **Context rot onset** `~50–70% window` <!-- bad -->

Prompt engineering asks "how do I phrase this instruction?" **Context engineering** asks the production question: "given a finite attention budget, what exact bytes belong in the prompt on turn $t$, in what order, and what gets evicted before quality and cost collapse?" In §7 (Basic) you saw that stuffing retrieved chunks into a prompt grounds the model. At enterprise scale — multi-turn agents, 40-tool schemas, 20-page policy manuals — naive context assembly quietly quadruples latency and destroys accuracy even when you stay well inside the nominal context window.

> **Interactive animation:** `prompt-cache-prefix` — rendered by the page script in the HTML version.

> **Analogy** 📦
>
> **Picture it — a compiled binary header vs. runtime arguments**
>
> In §18 you pictured context as a finite desk. Refine that model: the left side of the desk is **laminated reference sheets** (system prompt, tool definitions, static policies) that never move between calls, so the serving engine caches their KV tensors once and reuses them across hundreds of requests. The right side is **scratch paper** (conversation turns, tool outputs, current question). The moment you scribble a timestamp on the very first laminated sheet, the engine has to throw away the entire cached stack and recompute every sheet from scratch.

<a id="20-context-engineering-and-prompt-caching"></a>

### 20.1 Prefix stability and cache breakpoints

Because decoder-only transformers use **causal attention** (§16), token $k$'s KV tensors depend on every token $0 \dots k-1$. Provider prompt caches (Anthropic explicit breakpoints, OpenAI/Gemini automatic prefix caching, and vLLM Automatic Prefix Caching) therefore hash the prompt **strictly from token 0 forward**. Any single-byte mutation at position $p$ invalidates the cache for every token from $p$ to the end of the prompt.

Order every production prompt from **most static to most volatile**:

1. **System instructions & role contract** — versioned, identical across all users of a deployment.
2. **Tool schemas (sorted deterministically by name)** — never let a dict iteration or dynamic registry shuffle tool order between turns.
3. **Static reference corpus / few-shot examples** — shared policy clauses or domain ontology definitions; place a cache breakpoint right after this block.
4. **Conversation history** — append-only; do not mutate earlier turns in place.
5. **Volatile per-request metadata & current user query** — current timestamp, `request_id`, user's role, and the latest question go *last*.

```python
import hashlib, json

def prefix_hash(blocks: list[dict]) -> str:
    raw = json.dumps(blocks, sort_keys=True, separators=(",", ":")).encode()
    return hashlib.sha256(raw).hexdigest()[:12]

static_prefix = [
    {"role": "system", "content": "You are a claims triage assistant."},
    {"role": "tools",  "content": ["get_claim", "get_policy"]},
]

# Stable: volatile fields live ONLY in the final user turn
req1_prefix = prefix_hash(static_prefix)
req2_prefix = prefix_hash(static_prefix)
print("stable match:", req1_prefix == req2_prefix, req1_prefix)   # stable match: True 91c1200f3a07

# Busted: injecting timestamp into system prompt breaks every cache key
busted1 = prefix_hash([{"role": "system", "content": "Now: 10:01 | You are a claims triage assistant."}])
busted2 = prefix_hash([{"role": "system", "content": "Now: 10:02 | You are a claims triage assistant."}])
print("busted match:", busted1 == busted2, busted1, busted2)      # busted match: False 4580066dc2ea 3d4e07bda1cd
```

<a id="20-context-engineering-and-prompt-caching"></a>

### 20.2 Context rot, compaction and tool-output pruning

Even when a model advertises a 200k–1M token window, retrieval and instruction-following accuracy degrade well before the limit — **context rot**. The worst offender in agentic workflows is raw tool output: a single SQL dump, JSON payload, or scraped web page from turn 2 sits in the history for turns 3 through 12, burning tokens on every step and distracting attention from the active sub-task.

Three mechanisms keep long sessions crisp without losing auditability:

1. **Tool-output pruning (oldest-first):** Replace bulky tool results older than the last $k$ turns with a compact stub (`[pruned 2400 chars; ref=t1]`) while keeping the full payload in external state so the agent can re-fetch by ID if needed.
2. **Structured compaction:** When token count crosses a threshold (typically 60–70% of the working budget), summarise the closed turns into a typed checkpoint (decisions made, open questions, verified entity IDs) rather than free-form prose that drops exact numbers.
3. **Sub-agent context isolation (§36):** Offload noisy search or log-reading tasks to a short-lived worker that returns only a 200-token structured finding to the main thread, never its 15k-token scratchpad.

```python
def prune_tool_outputs(messages: list[dict], keep_last: int = 2, max_chars: int = 40) -> list[dict]:
    tool_idxs = [i for i, m in enumerate(messages) if m["role"] == "tool"]
    stale = set(tool_idxs[:-keep_last]) if keep_last else set(tool_idxs)
    out = []
    for i, m in enumerate(messages):
        if i in stale and len(m["content"]) > max_chars:
            ref, n = m["id"], len(m["content"])
            out.append({**m, "content": f"[pruned {n} chars; ref={ref}]"})
        else:
            out.append(m)
    return out

history = [
    {"role": "tool", "id": "t1", "content": "x" * 2400},
    {"role": "tool", "id": "t2", "content": "y" * 1800},
    {"role": "tool", "id": "t3", "content": "claim CLM-99 approved"},
]
for m in prune_tool_outputs(history, keep_last=1):
    print(m["id"], "->", m["content"])
# t1 -> [pruned 2400 chars; ref=t1]
# t2 -> [pruned 1800 chars; ref=t2]
# t3 -> claim CLM-99 approved
```

> **Warning**
>
> **Pruning mid-history invalidates prefix caches downstream of the edit.** If you rewrite turn 2 on every single turn, you bust the conversation-history cache every time. Instead, keep the prefix append-only during a burst of turns and compact/prune *only* when you cross a high-water mark (e.g. 60% budget), accepting one cache rewrite to save the next ten turns.

<a id="20-context-engineering-and-prompt-caching"></a>

### 20.3 Choosing the right context strategy

| Strategy | What it saves | Cache impact | Failure mode |
| --- | --- | --- | --- |
| **Prefix caching** | 75–90% input cost & 3–5× TTFT on static prefix | Primary mechanism | Volatile field at token 0 silently gives 0% hit rate |
| **Tool-output offloading** | 50–80% of agent history tokens | Safe when done at compaction boundaries | Agent loses a detail if the stub omits key IDs |
| **Rolling compaction** | Bounds multi-turn memory to a fixed ceiling | Rewrites prefix once per compaction | Free-form summaries drop exact figures and constraints |
| **Sub-agent isolation** | Keeps noisy exploration out of main context | Main prefix stays clean and warm | Extra latency and coordination overhead per handoff |

- **Strength — Deterministic prefix + cache hit telemetry** Log `cache_read_input_tokens / total_input_tokens` on every trace (§46). A healthy multi-turn or RAG service sustains 70–90% cache hit rates; a sudden drop to 0% is an immediate alert that someone templated a dynamic value into the system prompt.
- **Weakness — Cache TTL cliffs on bursty traffic** Most provider caches expire after 5 minutes of inactivity (or 1 hour on extended TTL tiers). Low-volume customer pilots that send one request every 10 minutes pay the 1.25× cache-write surcharge without ever getting a cache read — measure hit rate before enabling explicit write breakpoints.

> **Interview**
>
> Interviewers love asking: "Your agent's cost doubled and p95 TTFT jumped from 900 ms to 3.4 s after a minor release that didn't change the model. Where do you look first?" The strong answer goes straight to **prompt cache hit rate**: check whether a timestamp, feature flag, shuffled tool list, or per-user metadata crept ahead of the cache breakpoint, invalidating KV reuse across the static prefix.

**Interview question**

*A claims triage assistant sends a 12,000-token static prefix (system prompt + 18 tool schemas + policy summary), plus 800 dynamic tokens and 300 output tokens per turn over a 10-turn session. Input tokens cost $3.00/M, output tokens cost $15.00/M, cache writes cost 1.25× input, and cache reads cost 0.10× input. Compute the session cost with and without prefix caching, and the percentage saved.*

Write out the arithmetic explicitly: without caching, you pay full input price on all 12,800 input tokens on every one of the 10 turns (128,000 input tokens). With a stable static-first prefix, turn 1 pays 1.25× on the 12,000 prefix tokens (a cold write), turns 2–10 pay only 0.10× on those 12,000 prefix tokens (9 cache hits), and all 10 turns pay full price on the 800 dynamic input tokens and 300 output tokens. Notice that output tokens are unaffected by input caching, so as output length grows, total savings shrink — which is why conciseness in the prompt still matters.

**Answer — estimating cached vs. uncached session cost**

```python
def estimate_cached_cost(prefix_tokens, dynamic_tokens, output_tokens, turns, in_rate=3.0, out_rate=15.0):
    write_mult, read_mult = 1.25, 0.10
    cached_in = prefix_tokens * write_mult + prefix_tokens * read_mult * (turns - 1) + dynamic_tokens * turns
    uncached_in = (prefix_tokens + dynamic_tokens) * turns
    to_usd = lambda i, o: (i * in_rate + o * out_rate) / 1e6
    with_cache = to_usd(cached_in, output_tokens * turns)
    no_cache = to_usd(uncached_in, output_tokens * turns)
    return {
        "no_cache": round(no_cache, 4),
        "with_cache": round(with_cache, 4),
        "savings_pct": round((1 - with_cache / no_cache) * 100),
    }

print(estimate_cached_cost(12_000, 800, 300, turns=10))
# {'no_cache': 0.429, 'with_cache': 0.1464, 'savings_pct': 66}
```

```javascript
function estimateCachedCost({ prefixTokens, dynamicTokens, outputTokens, turns, inRate = 3.0, outRate = 15.0 }) {
  const writeMult = 1.25, readMult = 0.10;
  const cachedIn = prefixTokens * writeMult + prefixTokens * readMult * (turns - 1) + dynamicTokens * turns;
  const uncachedIn = (prefixTokens + dynamicTokens) * turns;
  const toUsd = (inTok, outTok) => (inTok * inRate + outTok * outRate) / 1e6;
  const withCache = toUsd(cachedIn, outputTokens * turns);
  const noCache = toUsd(uncachedIn, outputTokens * turns);
  return {
    noCache: +noCache.toFixed(4),
    withCache: +withCache.toFixed(4),
    savingsPct: Math.round((1 - withCache / noCache) * 100),
  };
}

console.log(estimateCachedCost({ prefixTokens: 12000, dynamicTokens: 800, outputTokens: 300, turns: 10 }));
// { noCache: 0.429, withCache: 0.1464, savingsPct: 66 }
```

**Interview question**

*Your customer's 15-turn enterprise agent keeps forgetting constraints stated in turn 1 and its tool calls slow down sharply after turn 6. They suggest "just switch to a 1M-token model." How do you diagnose and fix this?*

Switching to a larger context window rarely fixes attention dilution — it just raises the bill while the model still drowns in 40k tokens of stale JSON tool dumps from turns 2–5. First, inspect a full trace (§46) and break down tokens by role (`system`, `tools`, `tool_results`, `user`, `assistant`). In almost every enterprise agent, `tool_results` accounts for 70–85% of the window. Second, keep system instructions and tool schemas immutable at the top for prefix caching, offload raw tool payloads over ~2 KB to an external store keyed by reference ID, and introduce a structured compaction pass whenever history crosses 60% of the working budget (preserving verified entity IDs and hard constraints in a dedicated schema). Only after context hygiene is in place should you evaluate whether a larger window is actually needed.

<a id="21-prompt-architecture"></a>

## 21. Prompting Patterns That Survive Production

- **Versioned** `like code`
- **Tested** `against a golden set`
- **Few-shot** `3–8 examples`
- **Never** `edited live in a notebook`

You already know zero-shot and few-shot. What separates a production prompt from a demo prompt is structure, versioning and the assumption that everything inside it is untrusted. This section covers the patterns worth the complexity and the ones that are usually cargo cult.

<a id="21-prompt-architecture"></a>

### 21.1 The layout that survives caching and injection

```text
┌ system ──────────────────────────────────────────────┐  stable · cacheable
│ role, scope, refusal rules, output contract          │
├ tool schemas ────────────────────────────────────────┤  stable · cacheable
├ few-shot examples ───────────────────────────────────┤  stable · cacheable
├ retrieved evidence ──────────────────────────────────┤  volatile · UNTRUSTED
│ <doc id="CLM-2"> ... </doc>  (delimited, id'd)       │
├ conversation history ────────────────────────────────┤  volatile
└ user question ───────────────────────────────────────┘  volatile · UNTRUSTED
```

Three rules are doing the work here. Stable content goes first so the cacheable prefix is as long as possible. Retrieved evidence is wrapped in explicit delimiters with ids, so the model can cite and so that instructions embedded in a document are visibly *inside* a data block. And the instruction that matters most — the refusal rule, the output contract — is repeated at the very end, because that is the other position attention reliably reaches.

<a id="21-prompt-architecture"></a>

### 21.2 Which patterns earn their tokens

| Pattern | What it does | Use when | Real cost |
| --- | --- | --- | --- |
| Chain of thought | Think step by step before answering | Arithmetic, multi-clause rules — on non-reasoning models | 2–4× output tokens; redundant on reasoning models |
| Self-consistency | Sample `k` answers, take the majority | High-value decisions with a discrete answer | `k`× everything. Rarely justified below £1k per decision |
| Reflection / self-critique | Draft, critique against the rules, revise | Generated artefacts: SQL, config, letters to customers | 2–3 calls; genuinely effective when the critique has a checklist |
| Tree of thought | Branch, evaluate, prune | Search problems with a scoring function | High. Almost always the wrong tool in enterprise workflows |
| Prompt chaining | One narrow call per step, piped | Nearly always | Low. The default you should reach for first |
| Plan-and-execute | Plan once, then execute steps without re-planning | Long tool sequences where drift is the risk | Low; also the most auditable, because the plan is an artefact |

> **Tip**
>
> Prompt chaining beats one clever mega-prompt for a reason that has nothing to do with accuracy: **each link is separately testable**. When quality drops you can point at the step that regressed instead of bisecting a 2,000-token instruction. Decompose until every call has one job and one output contract.

<a id="21-prompt-architecture"></a>

### 21.3 Multi-turn design

Do not carry conversation by appending raw turns forever. Carry an explicit state object and render the prompt from it. The difference shows up the first time a user says “actually, make it Cardiff” twenty turns in: with raw history the model has to re-read and re-infer; with state you simply update a field.

**State-rendered prompts instead of an ever-growing transcript**

```python
from dataclasses import dataclass, field

@dataclass
class Session:
    site: str | None = None
    date_range: tuple[str, str] | None = None
    filters: dict = field(default_factory=dict)
    recent: list[dict] = field(default_factory=list)   # last 2 turns, verbatim
    summary: str = ""                                  # everything older

    def render(self) -> list[dict]:
        state = (
            f"Known so far — site: {self.site or 'unset'}; "
            f"range: {self.date_range or 'unset'}; filters: {self.filters}"
        )
        msgs = [{"role": "system", "content": SYSTEM},
                {"role": "system", "content": state}]
        if self.summary:
            msgs.append({"role": "system",
                         "content": f"Earlier in this conversation: {self.summary}"})
        return msgs + self.recent

    def observe(self, turn: dict) -> None:
        self.recent.append(turn)
        if len(self.recent) > 4:                       # 2 exchanges
            self.summary = summarise(self.summary, self.recent.pop(0))
```

```javascript
export class Session {
  constructor() {
    this.site = null;
    this.dateRange = null;
    this.filters = {};
    this.recent = [];   // last two exchanges, verbatim
    this.summary = "";  // everything older, compressed
  }

  render() {
    const state =
      `Known so far — site: ${this.site ?? "unset"}; ` +
      `range: ${this.dateRange ?? "unset"}; ` +
      `filters: ${JSON.stringify(this.filters)}`;
    const msgs = [
      { role: "system", content: SYSTEM },
      { role: "system", content: state },
    ];
    if (this.summary) {
      msgs.push({ role: "system", content: `Earlier: ${this.summary}` });
    }
    return [...msgs, ...this.recent];
  }

  observe(turn) {
    this.recent.push(turn);
    if (this.recent.length > 4) {
      this.summary = summarise(this.summary, this.recent.shift());
    }
  }
}
```

<a id="21-prompt-architecture"></a>

### 21.4 Prompts are code

Keep prompts in files, not string literals. Give each one a semantic version. Record the version with every trace, so that when accuracy moves you can correlate it with a deploy. Run the golden set (§31) in CI against every change. This sounds bureaucratic until the first time a customer asks “what changed on Tuesday?” and you can answer in thirty seconds.

> **Warning**
>
> The single most damaging habit in customer-site AI work is editing the live prompt to fix a complaint. It resolves the complaint, silently breaks two other cases, and leaves no record. If you take one operational discipline from this course, take this one: **no prompt reaches production without a version, a diff and an eval run.**

<a id="22-structured-output"></a>

## 22. Structured Output and Validation

- **Contract** `a schema, not a hope`
- **Repair** `1 retry, with the error`
- **Enum fields** `always closed`
- **Free text** `unparseable at scale`

Everything downstream of the model — a database write, a branch in a workflow, a UI — needs a shape. Asking politely for JSON in the prompt works about 95% of the time, which sounds excellent until you run 40,000 documents a day and discover it means two thousand failures.

<a id="22-structured-output"></a>

### 22.1 Three levels of guarantee

| Mechanism | How it works | Guarantee |
| --- | --- | --- |
| Prompt instruction | “Reply with JSON matching…” | None. Expect prose preambles, markdown fences, trailing commas |
| JSON mode | Provider flag forcing syntactically valid JSON | Valid JSON — but not *your* JSON. Fields can be missing or invented |
| Constrained decoding | Provider or engine masks the token distribution to a grammar derived from your schema | Schema-valid by construction. This is what `strict: true` and `response_format` with a JSON Schema give you |

Use constrained decoding wherever the provider supports it, and validate anyway. Schema-valid is not semantically valid: a date can parse and still be in 1970, a claim id can match a regex and not exist.

<a id="22-structured-output"></a>

### 22.2 Pydantic as the single source of truth

**One model definition drives the schema, the parse and the validation**

```python
from enum import StrEnum
from typing import Annotated, Literal, Union
from pydantic import BaseModel, Field, field_validator

class Outcome(StrEnum):
    APPROVE = "approve"
    DECLINE = "decline"
    ESCALATE = "escalate"          # closed set: the model cannot invent a fourth

class Approve(BaseModel):
    outcome: Literal[Outcome.APPROVE]
    amount_gbp: float = Field(ge=0, le=50_000)
    clause: str = Field(pattern=r"^§\d+\.\d+$")

class Decline(BaseModel):
    outcome: Literal[Outcome.DECLINE]
    reason_code: Literal["SLA_MET", "NOT_COVERED", "DUPLICATE"]
    evidence_chunk_ids: list[str] = Field(min_length=1)   # forces citation

class Escalate(BaseModel):
    outcome: Literal[Outcome.ESCALATE]
    question_for_human: str = Field(min_length=10, max_length=300)

# Discriminated union: one field decides the branch, so validation errors
# are precise instead of "none of the 3 variants matched".
Decision = Annotated[Union[Approve, Decline, Escalate],
                     Field(discriminator="outcome")]

class Result(BaseModel):
    decision: Decision
    confidence: float = Field(ge=0, le=1)

    @field_validator("confidence")
    @classmethod
    def not_suspiciously_round(cls, v: float) -> float:
        # Models emit 0.95 reflexively. Treat it as unset rather than as signal.
        return 0.0 if v in (0.95, 0.9) else v
```

```javascript
import { z } from "zod";

const Approve = z.object({
  outcome: z.literal("approve"),
  amountGbp: z.number().min(0).max(50_000),
  clause: z.string().regex(/^§\d+\.\d+$/),
});

const Decline = z.object({
  outcome: z.literal("decline"),
  reasonCode: z.enum(["SLA_MET", "NOT_COVERED", "DUPLICATE"]),
  evidenceChunkIds: z.array(z.string()).min(1),
});

const Escalate = z.object({
  outcome: z.literal("escalate"),
  questionForHuman: z.string().min(10).max(300),
});

// discriminatedUnion gives the same precise errors as Pydantic's discriminator
export const Result = z.object({
  decision: z.discriminatedUnion("outcome", [Approve, Decline, Escalate]),
  confidence: z.number().min(0).max(1),
});
```

Two design choices in there are worth copying everywhere. **Closed enums** mean the model cannot invent an outcome your workflow has no branch for. **Required evidence ids** on the decline path mean an unsupported refusal fails validation rather than reaching a customer — the schema is quietly enforcing a policy, which is far more reliable than a sentence in the prompt asking for one.

Libraries such as `instructor` wrap the last mile of this: they derive the JSON Schema from your Pydantic model, pass it as `response_format` or as a tool definition, validate the reply and re-ask on failure — the loop in §21.3, as a decorator. Worth using, with one caveat for field work: know what it does underneath, because when a provider in the customer's estate does not support strict mode you will need to fall back to prompting plus validation yourself, and a library that hides the difference will hide the failure too.

<a id="22-structured-output"></a>

### 22.3 The repair loop, bounded

**Retry once with the validation error; then fail honestly**

```python
from pydantic import ValidationError

async def extract(prompt: str, schema: type[BaseModel], attempts: int = 2):
    messages = [{"role": "user", "content": prompt}]
    last_error: str | None = None

    for attempt in range(attempts):
        raw = await call(messages=messages, response_format=json_schema(schema))
        try:
            return schema.model_validate_json(raw)
        except ValidationError as exc:
            # Feed the model the *validator's* message, not a generic scolding.
            # errors() is precise: field path, rule violated, value received.
            last_error = exc.json(indent=None)
            messages += [
                {"role": "assistant", "content": raw},
                {"role": "user",
                 "content": f"That failed validation: {last_error}. "
                            f"Return corrected JSON only."},
            ]
            metrics.incr("extract.repair", tags={"attempt": attempt})

    # Never return a half-parsed object. Downstream code must be able to trust
    # its input, so a failure here becomes an explicit, countable outcome.
    raise SchemaFailure(prompt=prompt, error=last_error)
```

```text
extract.repair       rate 3.1%   ← healthy; watch the trend, not the value
extract.failure      rate 0.04%  ← these go to a human queue, not /dev/null

A repair rate that jumps after a model version change is one of the
earliest and cheapest drift signals you will get. Alert on it.
```

> **Key idea**
>
> Repair rate and schema-failure rate are two of the four metrics worth putting on the wall from day one (the others are retrieval hit rate and human-override rate). They need no labelled data, they move before quality does, and a customer's ops lead can understand all four without a tutorial.

<a id="23-tool-calling"></a>

## 23. Tool Calling at Production Scale

- **Tools per call** `≤ 10 reachable`
- **Descriptions** `written for a stranger`
- **Writes** `idempotent or gated`
- **Errors** `values, not exceptions`

A tool definition is a piece of documentation the model reads at runtime. That reframing fixes most tool-calling problems: the model is not misbehaving, it is following an ambiguous specification you wrote. Everything in this section follows from taking the schema seriously as an interface.

<a id="23-tool-calling"></a>

### 23.1 Anatomy of a tool that works

**Every field is doing a job**

```python
FIND_CLAIMS = {
    "name": "find_claims",
    # Describe WHEN to use it and WHEN NOT TO. Most tool-selection errors are
    # description errors — two tools whose descriptions do not distinguish them.
    "description": (
        "Search exception claims for ONE site. A claim is 'overdue' when now is "
        "past its SLA deadline. Use this to find claim ids before acting on "
        "them; do NOT use it to look up a claim you already have an id for "
        "(use get_claim). Returns at most 100 rows, newest first."
    ),
    "parameters": {
        "type": "object",
        "properties": {
            "site_code": {
                "type": "string",
                "pattern": "^[A-Z]{3}-[0-9]{2}$",
                "description": "Site code such as 'LDS-04'. Never a site name.",
            },
            "overdue_only": {"type": "boolean", "default": True},
            "limit": {"type": "integer", "minimum": 1, "maximum": 100,
                      "default": 20},
        },
        "required": ["site_code"],
        "additionalProperties": False,   # with strict mode: no invented params
    },
}
```

```javascript
export const FIND_CLAIMS = {
  name: "find_claims",
  description:
    "Search exception claims for ONE site. A claim is 'overdue' when now is " +
    "past its SLA deadline. Use this to find claim ids before acting on them; " +
    "do NOT use it when you already have an id (use get_claim). Max 100 rows.",
  parameters: {
    type: "object",
    properties: {
      siteCode: {
        type: "string",
        pattern: "^[A-Z]{3}-[0-9]{2}$",
        description: "Site code such as 'LDS-04'. Never a site name.",
      },
      overdueOnly: { type: "boolean", default: true },
      limit: { type: "integer", minimum: 1, maximum: 100, default: 20 },
    },
    required: ["siteCode"],
    additionalProperties: false,
  },
};
```

<a id="23-tool-calling"></a>

### 23.2 The tool-count problem

Selection accuracy degrades as the tool list grows, and the schemas themselves consume context on every single call. Past roughly a dozen tools you need a strategy, and there are only three that work:

- **State-scoped exposure** Only pass the tools reachable from the current step. A graph node that is gathering evidence does not need the tool that writes a decision. Cheapest and most effective.
- **Namespacing by sub-agent** Give each worker its own narrow tool set (§36). Ten tools split across three specialists beats thirty in one prompt.
- **Tool retrieval** Embed tool descriptions and retrieve the top few for the query. Necessary above ~50 tools; adds a failure mode, because a tool that is not retrieved simply does not exist.
- **Doing nothing** The symptom is a model that calls a plausible neighbour of the right tool. The diagnosis looks like a reasoning failure and is actually a namespace problem.

<a id="23-tool-calling"></a>

### 23.3 Executing calls safely

**Parallel where safe, serial where not, errors as data**

```python
import asyncio

READ_ONLY = {"find_claims", "get_claim", "get_policy"}

async def run_tool_calls(calls: list[dict], ctx: Context) -> list[dict]:
    reads  = [c for c in calls if c["name"] in READ_ONLY]
    writes = [c for c in calls if c["name"] not in READ_ONLY]

    # Reads have no ordering constraints, so fan them out.
    results = await asyncio.gather(*(dispatch(c, ctx) for c in reads),
                                   return_exceptions=True)
    out = [to_message(c, r) for c, r in zip(reads, results)]

    # Writes run one at a time, in the order the model asked for, each with an
    # idempotency key derived from its arguments — a retried run must not
    # produce a second payment.
    for c in writes:
        key = idempotency_key(ctx.trace_id, c["name"], c["arguments"])
        out.append(to_message(c, await dispatch(c, ctx, idempotency_key=key)))
    return out

def to_message(call: dict, result) -> dict:
    """A failed tool returns a message the model can reason about.
    Raising here just ends the run; the model can retry or route around."""
    if isinstance(result, Exception):
        body = {"error": type(result).__name__, "detail": str(result)[:200],
                "retryable": isinstance(result, (TimeoutError, RateLimited))}
    else:
        body = result
    return {"role": "tool", "tool_call_id": call["id"], "content": json(body)}
```

```javascript
const READ_ONLY = new Set(["find_claims", "get_claim", "get_policy"]);

export async function runToolCalls(calls, ctx) {
  const reads = calls.filter((c) => READ_ONLY.has(c.name));
  const writes = calls.filter((c) => !READ_ONLY.has(c.name));

  const settled = await Promise.allSettled(
    reads.map((c) => dispatch(c, ctx))
  );
  const out = reads.map((c, i) => toMessage(c, settled[i]));

  for (const c of writes) {
    const key = idempotencyKey(ctx.traceId, c.name, c.arguments);
    const r = await dispatch(c, ctx, { idempotencyKey: key });
    out.push(toMessage(c, { status: "fulfilled", value: r }));
  }
  return out;
}

const toMessage = (call, settled) => ({
  role: "tool",
  tool_call_id: call.id,
  content: JSON.stringify(
    settled.status === "rejected"
      ? { error: settled.reason.name, detail: String(settled.reason).slice(0, 200) }
      : settled.value
  ),
});
```

> **Warning**
>
> Hallucinated tool calls are normal, not exceptional: a name that does not exist, an argument that is not in the schema, an id invented to fill a required field. Handle all three as ordinary control flow — return a tool message saying exactly what was wrong and let the model correct itself — and cap the corrections. An uncapped correction loop is how a £4 task becomes a £400 one overnight.

<a id="24-prompt-optimisation"></a>

## 24. Systematic Prompt Optimisation

- **Needs** `a metric and 50+ examples`
- **Optimises** `instructions + demos`
- **Typical gain** `5–20 points`
- **Not a substitute for** `good retrieval`

Hand-tuning prompts is a search over an enormous space conducted by one tired human with no memory of what they already tried. Frameworks like DSPy make the search programmatic: you declare the *signature* of each step and a metric, and the optimiser proposes instructions and selects few-shot demonstrations against your data.

<a id="24-prompt-optimisation"></a>

### 24.1 The shift in thinking

> **Analogy** ⚙️
>
> **Picture it — hand-tuned assembly vs a compiler**
>
> Writing prompts by hand is writing assembly: you can do it well, but you are optimising one function at a time against a machine you cannot see inside. A prompt optimiser is a compiler — you declare intent (*this step maps a question and context to an answer with citations*) and a benchmark, and it generates the actual text. When the model underneath changes, you recompile instead of rewriting.

**Declare the step, then compile it against data**

```python
import dspy

class Classify(dspy.Signature):
    """Route an inbound exception to the team that owns it."""
    note:  str = dspy.InputField(desc="handler's free-text note")
    sites: str = dspy.InputField(desc="comma-separated valid site codes")
    team:  str = dspy.OutputField(desc="one of: billing, logistics, legal, none")
    why:   str = dspy.OutputField(desc="one sentence, quoting the note")

router = dspy.ChainOfThought(Classify)

def metric(example, pred, trace=None) -> float:
    # The metric IS the specification. Getting it wrong optimises the wrong
    # thing very efficiently — here, a wrong route costs more than an abstention.
    if pred.team == example.team:
        return 1.0
    return 0.3 if pred.team == "none" else 0.0

optimised = dspy.MIPROv2(metric=metric, auto="medium").compile(
    router, trainset=train[:120], valset=dev[:60],
)
optimised.save("router.v3.json")     # the artefact you version and ship
```

```text
baseline (hand-written prompt)      0.71 on dev
+ optimised instruction             0.78
+ 4 selected demonstrations         0.86
+ same, on a cheaper small model    0.83   ← the real prize

Optimising for the small model is usually worth more than the
accuracy points: it moves the workload down a price tier.
```

<a id="24-prompt-optimisation"></a>

### 24.2 When not to reach for it

Optimisers need a metric and a dataset. If you do not have 50 labelled examples you do not have an optimisation problem, you have a *specification* problem, and the fix is to go and sit with the operators until you can write down what a correct answer is. In a customer engagement that is almost always the true blocker, and it is the same work as building the golden set in §31 — so do it once and use it twice.

> **Tip**
>
> The most reliable use of an optimiser in field work is not squeezing the last points out of the flagship model. It is **compiling a prompt that lets a small, cheap, locally-hostable model do the routine 70%**. That is the change that makes an in-tenant deployment affordable, and it is invisible to anyone reading the prompt by hand.

<a id="25-async-and-throughput"></a>

## 25. Async Python and Throughput

- **LLM work is** `I/O bound`
- **One event loop** `thousands of waits`
- **One blocking call** `stalls everything`
- **Always** `bound concurrency`

An LLM call spends almost all of its wall-clock time waiting on a socket. That single fact means a well-written async service handles hundreds of concurrent requests on one core, and a badly-written one handles about four. The mistakes are few and always the same.

<a id="25-async-and-throughput"></a>

### 25.1 The three mistakes

**Each of these has shipped to production more than once**

```python
# 1. Sequential awaits. Correct, and ten times slower than necessary.
results = []
for doc in docs:
    results.append(await summarise(doc))          # 10 × 2s = 20s

results = await asyncio.gather(*(summarise(d) for d in docs))   # ~2s

# 2. A blocking call inside a coroutine. requests, psycopg2, PyPDF, tiktoken
#    on a big document — any of them freezes the entire event loop, so every
#    other in-flight request stops too. The symptom is baffling: latency
#    spikes on endpoints that did nothing wrong.
text = requests.get(url).text                      # ✗ blocks the loop
text = (await client.get(url)).text                # ✓ httpx.AsyncClient
pages = await asyncio.to_thread(pdf_extract, path) # ✓ push CPU work off-loop

# 3. Unbounded fan-out. gather() over 5,000 documents opens 5,000 sockets,
#    hits the provider's rate limit, and retries all of them at once.
sem = asyncio.Semaphore(8)                         # match the provider's limit

async def guarded(doc):
    async with sem:
        return await summarise(doc)

results = await asyncio.gather(*(guarded(d) for d in docs))
```

```javascript
// 1. Sequential awaits
const results = [];
for (const doc of docs) results.push(await summarise(doc));   // slow
const fast = await Promise.all(docs.map(summarise));          // parallel

// 2. Blocking the loop: in Node it is CPU work, not I/O. A synchronous
//    JSON.parse of a 200 MB file or a regex with catastrophic backtracking
//    stalls every other request on the process.
const data = JSON.parse(fs.readFileSync(p));      // ✗
const data2 = JSON.parse(await fs.promises.readFile(p));  // ✓ still CPU-bound
// heavy CPU work belongs in a worker_thread

// 3. Unbounded fan-out — cap it
import pLimit from "p-limit";
const limit = pLimit(8);
const out = await Promise.all(docs.map((d) => limit(() => summarise(d))));
```

<a id="25-async-and-throughput"></a>

### 25.2 Streaming is a product decision

Streaming does not make a response faster; it makes the wait legible. A 6-second answer that begins appearing at 600 ms feels quicker than a 3-second answer that appears all at once. In a customer demo that difference decides how the room feels about the system, which is not a trivial consideration.

It also imposes an architecture. Once you stream, your output guardrails (§44) can no longer inspect a complete response before the user sees it. The usual resolution is to stream the prose and buffer anything structured, or to run rails over a sliding window and be prepared to retract — decide this deliberately rather than discovering it at the security review.

> **Warning**
>
> Timeouts, not retries, are the most commonly missing line. An LLM call with no timeout will occasionally hang for minutes, hold a connection and a semaphore slot, and cascade into a queue backup that looks like a capacity problem. Set a total timeout, a connect timeout and a time-to-first-token timeout, and make the first one shorter than your caller's.

<a id="unit-5"></a>

## Unit 5 — Retrieval, RAG & Evaluation

Chunking, embeddings, vector indexes, hybrid search, reranking, query transformation, production eval harnesses with CI and drift detection, knowledge graphs and multimodal document AI.

<a id="26-chunking"></a>

## 26. Chunking

- **Sane default** `400–800 tokens`
- **Overlap** `10–20%`
- **Best** `the document's own structure`
- **Worst bug class** `looks like hallucination`

Chunking is the least glamorous decision in RAG and the one that most often decides whether it works. A chunk is simultaneously the unit of embedding, the unit of retrieval, and the unit of citation, and those three jobs want different sizes. Getting it wrong produces failures that are diagnosed, wrongly, as model failures.

<a id="26-chunking"></a>

### 26.1 Where the cut lands

> **Interactive animation:** `chunking` — rendered by the page script in the HTML version.

Step through all three variants. The failure in the fixed-size case is not subtle once you see it: a chunk whose subject was left in the previous chunk embeds as a vector that sits nowhere near the query, so it is never retrieved, so no downstream cleverness can recover it.

<a id="26-chunking"></a>

### 26.2 The strategies, ranked by how often they are right

| Strategy | How | Good for | Fails on |
| --- | --- | --- | --- |
| Structure-aware | Split on headings, clauses, list items, table rows | Contracts, policies, manuals, wikis, tickets — most enterprise content | Genuinely unstructured prose |
| Recursive character | Try paragraph, then sentence, then word boundaries until under the limit | A decent default when structure is absent | Long tables, code |
| Semantic | Embed sentences, cut where consecutive similarity drops | Narrative documents, transcripts | Cost at ingest; unpredictable chunk sizes |
| Row-per-record | One chunk per database row or ticket, rendered as text | Structured sources — and it is the most under-used option | Nothing; just remember to include the field names |
| Fixed size | N tokens with overlap | Prototypes and logs | Everything else, quietly |

<a id="26-chunking"></a>

### 26.3 Give every chunk its context back

The highest-leverage trick in chunking costs one ingest-time string concatenation: prepend the chunk's location and, optionally, a one-line generated summary of what the parent document is. The chunk then carries enough context to be embedded and retrieved on its own terms.

**Contextual chunks: cheap at ingest, large effect on recall**

```python
def contextualise(chunk: str, doc: Document, section_path: list[str]) -> dict:
    header = " > ".join(section_path)          # "Policy 2026 > §4 Fees > §4.1"
    # The embedded text carries its own breadcrumbs; the stored text does not,
    # so citations still show the reader the original wording.
    return {
        "embed_text": f"[{doc.title} — {header}]\n{chunk}",
        "display_text": chunk,
        "metadata": {
            "doc_id": doc.id,
            "section": header,
            "effective_from": doc.effective_from,   # for time-aware filtering
            "acl": doc.acl_groups,                  # see §43 — carry this now
            "page": doc.page_of(chunk),
        },
    }
```

```text
Retrieval hit-rate on a 40-question set, same corpus and model:

  fixed 512, no overlap              0.61
  recursive 512 / 64 overlap         0.68
  structure-aware on headings        0.79
  + breadcrumb prefix                0.86
  + hybrid search (§28)              0.91
  + cross-encoder rerank (§29)       0.94

Measure this on the customer's own documents before choosing.
The ordering is stable; the numbers are not.
```

> **Key idea**
>
> Whatever you decide, write an ACL field and an effective-date field into chunk metadata on day one, even if nothing reads them yet. Retro-fitting permissions or point-in-time retrieval means a full re-ingest of a corpus that may take a week and a change request to run — and both requirements arrive eventually in every regulated estate.

<a id="27-embeddings"></a>

## 27. Embeddings, Metrics and Dimensionality

- **Similarity** `cosine, normalised`
- **Dims** `384 → 3072`
- **Storage** `dims × 4 bytes`
- **Model change** `full re-index`

An embedding maps text to a point in a few hundred dimensions such that related meanings land near each other. Two consequences run through everything downstream. First, *similar is not relevant*: “how do I cancel?” and “how do I not cancel?” are near neighbours. Second, the embedding model is part of your storage format — changing it invalidates every vector you have.

<a id="27-embeddings"></a>

### 27.1 Which metric, and why it usually does not matter

| Metric | Measures | Use |
| --- | --- | --- |
| Cosine | Angle only; magnitude ignored | The default for text. Long and short documents compare fairly |
| Dot product | Angle and magnitude | Identical to cosine *when vectors are normalised* — and faster |
| Euclidean (L2) | Straight-line distance | Images, and models trained with an L2 objective |

Most text embedding models emit normalised vectors, which makes cosine and dot product the same computation. The mistake that does bite: indexing with one metric and querying with another, which produces results that are plausible enough that nobody notices for weeks. Assert the metric in your index setup code.

<a id="27-embeddings"></a>

### 27.2 Dimensions, cost, and truncation

**The storage conversation, in numbers**

```python
def index_footprint(n_chunks: int, dims: int, replicas: int = 2,
                    hnsw_overhead: float = 1.5) -> dict:
    """Vectors alone, before metadata and the payload text."""
    raw_gb = n_chunks * dims * 4 / 1e9              # float32
    with_graph = raw_gb * hnsw_overhead             # HNSW links, ~1.3–1.8×
    return {
        "raw_gb": round(raw_gb, 1),
        "in_memory_gb": round(with_graph * replicas, 1),
        "int8_gb": round(with_graph * replicas / 4, 1),   # scalar quantised
    }

print(index_footprint(10_000_000, 3072))   # a big-model index
print(index_footprint(10_000_000, 768))    # a sensible one
```

```text
3072 dims: {'raw_gb': 122.9, 'in_memory_gb': 368.6, 'int8_gb': 92.2}
 768 dims: {'raw_gb': 30.7,  'in_memory_gb': 92.2,  'int8_gb': 23.0}

Four times the RAM for a few points of retrieval quality that a
reranker recovers for free. This is the argument you will have with
somebody who picked the model from a leaderboard.
```

Several modern models are trained with Matryoshka representation learning, which means you can truncate the vector — 3072 down to 768 — and renormalise, losing far less quality than a naive truncation would. When the customer's constraint is RAM, that is the first lever, ahead of scalar or binary quantisation of the vectors themselves.

<a id="27-embeddings"></a>

### 27.3 Choosing an embedding model in the field

- **Evaluate on their corpus** Build 40 real questions with known answers and measure recall@10 for three candidates. A day's work that outperforms any leaderboard.
- **Check the deployment constraint first** If inference must stay in the VPC, hosted embedding APIs are out and the shortlist is open-weights models you can serve.
- **Mind the domain** Generic models underperform on dense jargon — medical coding, legal citation, part numbers. This is where hybrid search (§28) matters most.
- **Do not chase the leaderboard** A two-point MTEB difference is noise relative to your chunking decision, and it will not survive contact with the customer's documents.

> **Warning**
>
> Changing the embedding model means re-embedding and re-indexing everything, and during the window where both exist your results are incoherent. Plan it as a migration with a dual-write and a cutover, exactly as you would a database schema change — and budget the GPU hours. On a 10-million-chunk corpus this is days, not hours.

<a id="28-vector-indexes"></a>

## 28. Vector Indexes and Vector Databases

- **Exact search** `O(n) per query`
- **HNSW** `~O(log n), RAM-hungry`
- **Tuning knob** `ef_search`
- **Recall** `a setting, not a constant`

Below a hundred thousand vectors, brute force is fine and you should not be having this conversation. Above it you are choosing an approximate index, and the choice trades three things against each other: recall, latency and memory. You cannot have all three.

> **Interactive animation:** `ann-index` — rendered by the page script in the HTML version.

<a id="28-vector-indexes"></a>

### 28.1 The index families

| Index | Idea | Strength | Cost |
| --- | --- | --- | --- |
| Flat | Compare against everything | Exact; no tuning; instant to build | Linear query time |
| IVF | Cluster vectors, search the nearest `nprobe` clusters | Low memory; fast to build | Needs training; recall cliff near cluster edges |
| HNSW | Navigable small-world graph over layers | Best recall/latency; supports incremental insert | Memory-hungry; deletes are tombstones until rebuild |
| IVF-PQ | Clusters plus product-quantised vectors | Huge compression, billions of vectors on modest RAM | Real recall loss; needs a rerank stage over raw vectors |
| DiskANN | Graph designed for SSD residency | Large corpora without the RAM bill | Higher latency; fewer managed options |

<a id="28-vector-indexes"></a>

### 28.2 The filter problem

Every real query has filters — this tenant, this region, documents effective on this date, things this user may see. How the index handles them is the most important question you can ask a vector database vendor, and it is rarely on the comparison page.

- **Post-filter** Retrieve top-`k`, then discard non-matching. When the filter is selective you get back two results, or none. Silently bad.
- **Pre-filter then brute force** Correct, but degrades to a linear scan over the matching subset — fine for thousands, not for millions.
- **Filtered graph traversal** The index evaluates the predicate *during* the walk, skipping non-matching neighbours. Correct and fast. This is what you want, and what `pgvector` with an appropriate B-tree, Qdrant, Weaviate and Milvus implement in different ways.
- **Partitioning** A separate index (or namespace) per tenant. Strongest isolation story for a security review, and the easiest to explain; the cost is many small indexes to operate.

<a id="28-vector-indexes"></a>

### 28.3 Which database, in an enterprise

The engineering differences between mature vector stores are smaller than the procurement differences, and the procurement differences are what will actually decide this. The order of questions that matters on a customer site:

1. **Can it run where the data must live?** A managed cloud service is out of the question for an air-gapped or residency-constrained estate, regardless of its benchmarks.
2. **Is it already on the approved list?** `pgvector` wins an enormous number of these decisions because the customer already runs Postgres, already backs it up, already has a DBA, and adding an extension is a smaller change request than adding a system.
3. **Does it do filtered search properly?** See above. This is the technical question that most often forces a change later.
4. **What is the operational story?** Snapshots, restores, rolling re-index, and what happens when the node holding an in-memory index restarts.
5. **Only then, scale and speed.** At ten million chunks and 50 QPS — which covers most enterprise workflows — every serious option is fast enough.

| Store | What it is | Where it fits an engagement |
| --- | --- | --- |
| **FAISS** | A library, not a server: Flat, IVF, IVF-PQ and HNSW indexes in-process | Embedded use, notebooks, and the exact-search harness you compare recall against. No filtering, no persistence story, no concurrency — you build those |
| **ChromaDB** | A developer-friendly store that runs in-process or as a container | Week-one prototypes and the local demo. I would not put it under a production corpus of millions |
| **pgvector** | A Postgres extension: HNSW and IVFFlat indexes on ordinary columns | The pragmatic default in an enterprise. Your ACLs, your metadata, your vectors and your transactions in one database with one backup |
| **Qdrant / Weaviate / Milvus** | Purpose-built vector databases, self-hostable | When filtered search, payload indexing and sharding at scale genuinely matter, and the customer will accept a new system to operate |
| **Pinecone** | Fully managed, serverless | Excellent, and ruled out by a residency or zero-egress requirement more often than not. Ask before you design around it |

> **Tip**
>
> Report recall as a number you chose, not as a property of the system: “at `ef_search = 128` we measure 0.97 recall@10 against exact search, at p95 22 ms”. Build the exact-search comparison harness on day one — it is twenty lines of NumPy and it is the only way to know whether a quality complaint is a retrieval problem or a generation problem.

<a id="29-hybrid-search"></a>

## 29. Hybrid Search and Rank Fusion

- **BM25 wins on** `ids, codes, names`
- **Dense wins on** `paraphrase`
- **RRF k** `60, and leave it`
- **Default** `run both`

> **Interactive animation:** `hybrid-rrf` — rendered by the page script in the HTML version.

Enterprise queries are full of tokens an embedding model has never seen: `4021`, `LDS-04`, `BRK-12`, a surname, a batch number. Dense retrieval blurs exactly those, because they carry no semantic neighbourhood. Keyword retrieval nails them and fails on paraphrase. Running both and fusing the ranks is not an advanced optimisation; it is the baseline that avoids a whole class of embarrassing demo failures.

<a id="29-hybrid-search"></a>

### 29.1 Implementing it without a second system

**Postgres does both halves; RRF is fifteen lines**

```python
from collections import defaultdict

def rrf(rankings: list[list[str]], k: int = 60, weights=None) -> list[str]:
    """Fuse ranked id lists. Only positions matter, so incomparable
    score scales (BM25 vs cosine) never need normalising."""
    weights = weights or [1.0] * len(rankings)
    score = defaultdict(float)
    for ranking, w in zip(rankings, weights):
        for rank, doc_id in enumerate(ranking, start=1):
            score[doc_id] += w / (k + rank)
    return sorted(score, key=score.get, reverse=True)

SQL = """
WITH dense AS (
  SELECT id, row_number() OVER (ORDER BY embedding <=> %(q_vec)s) AS rank
  FROM chunks
  WHERE tenant_id = %(tenant)s AND acl && %(groups)s   -- pre-filter, §43
  ORDER BY embedding <=> %(q_vec)s LIMIT 50
),
sparse AS (
  SELECT id, row_number() OVER (
           ORDER BY ts_rank_cd(tsv, plainto_tsquery(%(q_text)s)) DESC) AS rank
  FROM chunks
  WHERE tenant_id = %(tenant)s AND acl && %(groups)s
    AND tsv @@ plainto_tsquery(%(q_text)s) LIMIT 50
)
SELECT COALESCE(d.id, s.id) AS id,
       1.0/(60 + COALESCE(d.rank, 1000)) + 1.0/(60 + COALESCE(s.rank, 1000))
         AS rrf_score
FROM dense d FULL OUTER JOIN sparse s USING (id)
ORDER BY rrf_score DESC LIMIT 20;
"""
```

```javascript
export function rrf(rankings, { k = 60, weights } = {}) {
  const w = weights ?? rankings.map(() => 1);
  const score = new Map();
  rankings.forEach((ranking, i) => {
    ranking.forEach((id, idx) => {
      score.set(id, (score.get(id) ?? 0) + w[i] / (k + idx + 1));
    });
  });
  return [...score.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([id]) => id);
}

// Two independent retrievers, fused. Note that a document appearing on
// both lists outranks one that is first on a single list — agreement
// between retrievers is the signal RRF is pricing.
const fused = rrf([await denseSearch(q), await bm25Search(q)]);
```

<a id="29-hybrid-search"></a>

### 29.2 HyDE, and when the query is the problem

Queries and documents are written in different registers: a user asks “why was I charged twice?” and the document says “duplicate settlement events arising from retry semantics”. HyDE closes that gap by asking the model to *write the document it expects to find*, then embedding that hypothetical answer instead of the question. It measurably helps on short, colloquial queries.

The costs are real: an extra model call per search, added latency, and a hallucinated hypothetical that can drag retrieval sideways. Treat it as a targeted fix for a measured problem — short queries with poor recall — not as a default layer. In practice, hybrid search plus a reranker solves the same problem more cheaply more often.

> **Key idea**
>
> Before adding any clever retrieval layer, run the boring diagnostic: take fifty failed questions and check whether the correct chunk was in the top 50 at all. If it was, you have a *ranking* problem and the fix is a reranker. If it was not, you have a *recall* problem and the fix is chunking, hybrid search or the query. Teams routinely spend weeks fixing the wrong one of these.

<a id="30-reranking"></a>

## 30. Reranking

- **Retrieve** `30–100 candidates`
- **Keep** `3–8`
- **Added latency** `50–200 ms`
- **Typical gain** `largest single win`

> **Interactive animation:** `rerank` — rendered by the page script in the HTML version.

A bi-encoder embeds the query and the document separately, which is what makes pre-computing a million vectors possible — and also means the document was encoded without ever seeing your question. A cross-encoder reads the pair together in one pass, so every query token attends to every document token. It is far more accurate and completely impractical at corpus scale, which is why the two are used in sequence rather than as alternatives.

<a id="30-reranking"></a>

### 30.1 The two-stage shape

```text
query
  │
  ├─ dense  top-50 ─┐
  │                 ├─ RRF ─→ 60 unique candidates ─→ cross-encoder ─→ top 6 ─→ LLM
  └─ BM25   top-50 ─┘            (recall stage)          (precision stage)

recall stage:    cheap, approximate, "do not lose the answer"
precision stage: expensive, exact,  "put the answer first"
```

Naming the two stages is not pedantry — it tells you which one to fix. Low recall means the answer never entered the funnel: look at chunking, hybrid search, filters. Low precision means it entered and was buried: look at the reranker. And it tells you what to measure: recall@50 for the first stage, nDCG or MRR for the second.

<a id="30-reranking"></a>

### 30.2 In code, with the cost visible

**Local cross-encoder; swap for a hosted rerank API if allowed**

```python
from sentence_transformers import CrossEncoder

# ~80 MB, CPU-friendly, runs inside the customer's VPC with no egress.
reranker = CrossEncoder("cross-encoder/ms-marco-MiniLM-L-6-v2", max_length=512)

async def retrieve(query: str, ctx: Context, keep: int = 6) -> list[Chunk]:
    dense, sparse = await asyncio.gather(
        dense_search(query, ctx, k=50),
        bm25_search(query, ctx, k=50),
    )
    candidates = dedupe(rrf([ids(dense), ids(sparse)]))[:60]

    # Blocking model inference — keep it off the event loop (§24).
    pairs = [(query, c.display_text) for c in candidates]
    scores = await asyncio.to_thread(reranker.predict, pairs, batch_size=32)

    ranked = sorted(zip(candidates, scores), key=lambda p: p[1], reverse=True)

    # An absolute-score floor is as valuable as the ordering: if nothing clears
    # it, the honest answer is "I could not find this" rather than the least
    # bad of six irrelevant chunks.
    kept = [c for c, s in ranked[:keep] if s > RELEVANCE_FLOOR]
    metrics.gauge("retrieval.kept", len(kept))
    return kept
```

```text
Latency budget, p95, measured on the customer's hardware:

  dense search (HNSW, ef=128)          22 ms
  BM25 (Postgres GIN)                  14 ms   (parallel with dense)
  RRF fusion                            1 ms
  cross-encoder, 60 pairs, 4 vCPU     140 ms
  ─────────────────────────────────────────
  retrieval total                     163 ms
  generation (first token)            740 ms   ← the actual bottleneck

Show this table in the architecture review. It ends the argument
about whether reranking is "too slow" in about ten seconds.
```

> **Tip**
>
> The relevance floor is the most under-used line in that function. A system that says “nothing in the corpus answers this” ten times a day is trusted; a system that always produces six chunks and a confident paragraph is not, and the difference in user trust is visible within a fortnight of go-live.

<a id="31-advanced-rag"></a>

## 31. Query Transformation and Self-Correcting RAG

- **Loop cap** `2, always`
- **Grader** `a small model`
- **Exit** `abstain, don't guess`
- **Added cost** `1.4–2.5×`

Plain RAG is a single shot: embed, search, stuff, answer. It fails predictably on three query shapes — multi-part questions, comparisons across entities, and questions whose vocabulary does not match the corpus. The fixes are all forms of doing more than one pass.

<a id="31-advanced-rag"></a>

### 31.1 Transforming the query

| Transform | Input → output | Fixes |
| --- | --- | --- |
| Rewrite | “why twice?” → “duplicate charge on claim C-77001” | Conversational ellipsis; missing entity from earlier turns |
| Decompose | One question → 2–4 independent sub-questions | “Compare our SLA with the supplier's” — needs two retrievals |
| Multi-query | One question → 3 paraphrases, retrieve all, fuse | Vocabulary mismatch; cheap and very reliable |
| Step-back | Specific → the general principle behind it | “Is this claim payable?” needs the policy, not just the claim |
| Multi-hop | Retrieve, read, form the next query from what you learned | Chained facts — and the one to prefer a graph for (§32) |

**Decompose and fan out, with the sub-answers kept separate**

```python
class SubQuestions(BaseModel):
    parts: list[str] = Field(max_length=4)
    reason: str

async def answer_complex(question: str, ctx: Context) -> Answer:
    plan = await extract(DECOMPOSE_PROMPT.format(q=question), SubQuestions)

    # Independent sub-questions retrieve in parallel; each keeps its own
    # evidence so the final answer can cite per claim rather than per answer.
    findings = await asyncio.gather(
        *(retrieve_and_summarise(p, ctx) for p in plan.parts)
    )

    if all(f.empty for f in findings):
        return Answer.abstain(question, tried=plan.parts)

    return await synthesise(question, findings, ctx)
```

```javascript
export async function answerComplex(question, ctx) {
  const plan = await extract(decomposePrompt(question), SubQuestions);

  const findings = await Promise.all(
    plan.parts.map((p) => retrieveAndSummarise(p, ctx))
  );

  if (findings.every((f) => f.empty)) {
    return Answer.abstain(question, plan.parts);
  }
  return synthesise(question, findings, ctx);
}
```

<a id="31-advanced-rag"></a>

### 31.2 Grading retrieval before trusting it

> **Interactive animation:** `crag-loop` — rendered by the page script in the HTML version.

Corrective RAG (CRAG) inserts a grader between retrieval and generation. Self-RAG adds a second check after generation: is every sentence entailed by a cited chunk? Agentic RAG generalises both — the retriever becomes a tool the model may call repeatedly, with its own judgement about when it has enough.

All three multiply cost, and all three need a hard cap. The discipline that makes them safe is unglamorous: **a loop counter in state, a maximum, and a defined behaviour at the maximum**. The defined behaviour should almost always be abstention plus a human route, because a system that escalates 6% of questions and is right about the rest is worth far more to an operations team than one that answers everything and is right 94% of the time with no way to tell which.

<a id="31-advanced-rag"></a>

### 31.3 Choosing how much machinery

- **Start — hybrid + rerank + abstain** This handles the large majority of enterprise question-answering. Ship it, measure it, and let the failures tell you what to add.
- **Add — multi-query** When failures cluster on short or colloquial queries. One extra cheap call, no new failure modes.
- **Add — decomposition** When failures cluster on comparisons and multi-part asks. Visible in the logs as questions containing “and”.
- **Avoid — starting agentic** An agentic retriever built before you have measurements is a system whose cost and latency you cannot predict and whose failures you cannot attribute. It is also much harder to hand over.

<a id="31-advanced-rag"></a>

### 31.4 The named variants, disentangled

The literature names a dozen of these and they overlap heavily. Four are worth being able to tell apart, because a customer's data scientist will use the words.

| Name | The one idea | Worth it when |
| --- | --- | --- |
| **Corrective RAG (CRAG)** | Grade the retrieved set; if it is weak, rewrite and retrieve again or fall back to another source | Recall is uneven across your corpus — the common case |
| **Self-RAG** | The model emits reflection tokens deciding whether to retrieve, and whether each sentence is supported | You need per-sentence attribution, e.g. regulated advice |
| **Adaptive RAG** | Classify the query first and route it: no retrieval for chit-chat, single-shot for lookups, multi-hop only when needed | Cost control. It is §17's routing idea applied to retrieval, and usually the cheapest of the four to add |
| **Contextual retrieval** | At ingest, prepend a generated sentence situating each chunk in its parent document before embedding it | Always, if you can afford the ingest pass — it is §25.3 with a model instead of a breadcrumb, and it measurably lifts recall |
| **LOTR / merger retriever** | Run several retrievers over several indexes and merge the results, deduplicating and reordering to put the strongest evidence at both ends of the context | Multiple corpora with different characteristics — policies, tickets, email. Mechanically it is §28's fusion generalised past two retrievers |

> **Warning**
>
> Every one of these is a paper with a name, and none of them is a product decision. Add one only when a measured failure cluster demands it, and record which cluster in the commit message. Otherwise you accumulate four retrieval strategies, none of which anybody can explain, and a handover that fails.

<a id="32-rag-evaluation"></a>

## 32. Eval Harnesses: Graders, CI, Synthetic Sets & Drift

- **Start at** `30–50 cases`
- **Stratify by** `category`
- **Run in** `CI, every change`
- **Owned by** `the customer, after handover`

> **Interactive animation:** `eval-harness` — rendered by the page script in the HTML version.

The detailed course covers the golden set as an engagement artefact — who writes it, how you get operators to argue with it, why it is the thing you hand over. This section is the mechanics: which metrics separate a retrieval failure from a generation failure, and how to get to a usable set faster than by hand.

<a id="32-rag-evaluation"></a>

### 32.1 Four metrics that localise the fault

| Metric | Question it answers | Low score means |
| --- | --- | --- |
| Context recall | Did retrieval return the chunks needed to answer? | Chunking, embedding or filters — not the model |
| Context precision | Are the relevant chunks ranked at the top? | Ranking — add or fix the reranker |
| Faithfulness | Is every statement in the answer supported by the context? | Generation is inventing — prompt, or too much context |
| Answer relevance | Does the answer address the question asked? | The model answered a nearby question; often a decomposition gap |

The pairing matters more than any single value. High recall with low faithfulness is a generation problem. Low recall with high faithfulness is a retrieval problem producing an honest “I don't know”. High faithfulness with low answer relevance usually means your chunks are about the right *topic* and the wrong *entity*, which is a filter bug.

<a id="32-rag-evaluation"></a>

### 32.2 Bootstrapping a set from the corpus

**Generate candidates, then have a human keep a third**

```python
class QAPair(BaseModel):
    question: str
    answer: str
    supporting_chunk_ids: list[str] = Field(min_length=1)
    category: Literal["lookup", "comparison", "multi_hop", "unanswerable"]

async def synthesise_cases(chunks: list[Chunk], n: int = 150) -> list[QAPair]:
    sample = stratified_sample(chunks, n)        # spread across doc types
    pairs = await bounded_gather(
        (generate_qa(c) for c in sample), limit=8
    )
    # Every generated question must be answerable from its own chunk, and the
    # 'unanswerable' category must be genuinely unanswerable — the negatives
    # are the half of the set that catches confident nonsense.
    return [p for p in pairs if verify_grounded(p)]
```

```text
Workflow that actually produces a trusted set:

1. Generate 150 candidates from the corpus            (1 hour, automated)
2. Delete the 60% that are trivial or malformed       (1 hour, you)
3. Sit with two operators and rewrite the survivors
   in their words; they will also dictate 20 more     (2 hours, them)
4. Add the negatives by hand: entitlement denials,
   out-of-scope asks, prompt injections               (1 hour, you)
5. Freeze, version, commit next to the code

Step 3 is not optional. A set written only by engineers tests the
system you built, not the work the customer does.
```

<a id="32-rag-evaluation"></a>

### 32.3 Graders and CI

Use the cheapest grader that can decide each case. Exact match and regex for ids, codes and outcomes. Set overlap for “did it cite the right chunks”. An LLM judge only for open prose — and pin the judge's model and prompt version, because an unpinned judge silently redefines your benchmark. Calibrate it once against 30 human-labelled cases and record the agreement rate; if it is below about 85%, the judge is measuring something other than what you think.

A note on the classical metrics, because somebody will ask for them. **BLEU** and **ROUGE** score n-gram overlap against a reference answer; **F1** balances precision and recall on extracted spans. They are cheap, deterministic and reproducible, which is genuinely valuable — and they punish a correct answer phrased differently from the reference, which makes them close to useless for open generation. Use F1 and exact match where the output is a *span or a label*, and an LLM judge where it is prose. Reporting a BLEU score on a claims summariser tells the customer nothing they can act on.

<a id="32-rag-evaluation"></a>

#### The tooling, and what each is for

- **RAGAS** The four retrieval metrics of §31.1 — faithfulness, answer relevance, context precision and context recall — implemented, plus synthetic test-set generation from your corpus. The fastest route to a first honest number on a RAG pipeline.
- **DeepEval** Assertions in a `pytest` shape, so evals run in CI alongside unit tests rather than as a separate ritual. Good when the customer's team already lives in pytest, which is most of them.
- **PromptFoo** Declarative prompt regression: a YAML matrix of prompts × models × cases with a diffable report. The right tool for “does prompt v4 beat v3, on both models, on all eleven categories?”
- **Trajectory evaluation** For agents, the answer is not the only thing being graded. Score the *path*: did it call the right tools, in a sensible order, without redundant calls, and did it stop for the right reason (§34)? A correct answer reached by six wasteful calls is a cost bug you will not see any other way.
- **Any of them, without a human-written set** All four make it easy to generate cases and grade them automatically, which makes it easy to build a benchmark that measures the system's agreement with itself. The operator-written cases from §31.2 are what keep it honest.

**A CI gate that blocks on regression, not on absolute score**

```yaml
# .github/workflows/eval.yml
name: eval
on: [pull_request]
jobs:
  golden-set:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: pip install -e '.[dev]'
      - run: python -m evals.run --suite golden --out results.json
      - run: |
          python -m evals.gate \
            --results results.json \
            --baseline evals/baselines/main.json \
            --max-regression 0.02 \
            --block-on-category entitlement,injection   # zero tolerance
      - uses: actions/upload-artifact@v4
        with: { name: eval-results, path: results.json }
```

```python
def gate(results: dict, baseline: dict, max_regression: float,
         block_on: set[str]) -> int:
    failures = []
    for category, score in results["by_category"].items():
        prior = baseline["by_category"].get(category, 0.0)
        # Per-category, never aggregate: a headline "94%" happily hides a
        # category that has gone to zero, and it is always the category
        # that matters to the one stakeholder who will notice.
        if category in block_on and score < prior:
            failures.append(f"{category}: {prior:.2f} -> {score:.2f} (no-regression)")
        elif score < prior - max_regression:
            failures.append(f"{category}: {prior:.2f} -> {score:.2f}")

    for f in failures:
        print("REGRESSION", f)
    return 1 if failures else 0
```

> **Key idea**
>
> The eval suite is the deliverable that makes everything else safe to change after you leave. Without it the customer can run your system but cannot modify it, so it freezes, drifts and is quietly switched off in eighteen months. Budget for it in week one, not week twelve.


<a id="32-5-choosing-a-grader"></a>

### 32.5 Choosing a grader

Match the grader to the case. Reaching for a model-graded rubric by default is the most common mistake, because it introduces variance into the instrument you are using to measure variance.

| Grader | Use for | Cost | Watch out for |
| --- | --- | --- | --- |
| Exact match | Classifications, routing decisions, refusals | Free | Brittle if the output is not constrained |
| Field assertion | Structured output — one field checked | Free | Passing while the reasoning is nonsense |
| Set overlap | Extraction, entity lists, citations | Free | Partial credit hiding systematic omissions |
| Deterministic rule | "Never exceeds the cap", "always cites" | Free | Nothing — prefer these wherever possible |
| Model-graded rubric | Genuinely open-ended answers only | Tokens + variance | Position bias, verbosity bias, drifting with model updates |
| Human review | The sampled tail, and anything high-stakes | Expensive | Reviewer fatigue and inconsistency |

> **Tip**
>
> If you must use a model grader, **pin its version and evaluate the grader itself** against human labels before trusting it. A grader that silently changes behaviour with a model update will show you a regression that is not there, or hide one that is.


<a id="32-6-gating-ci"></a>

### 32.6 Gating CI

The suite has to be a gate, not a report, or it becomes a dashboard nobody opens. The rule that works in practice distinguishes two kinds of failure:

1. **Regressions block the merge.** A case that passed on the baseline and fails now stops the pipeline. No exceptions, including for you.
2. **Still-failing cases do not block.** They are known gaps, tracked honestly. Blocking on them means nobody can ever add a hard case, which means the suite stops describing reality.

> **Warning**
>
> Run the suite on **prompt changes, model version changes, retrieval configuration changes and dependency upgrades**. The one teams forget is the model version — a provider silently rolling a version is indistinguishable from your own regression unless you pin versions and eval on change.


<a id="32-7-watching-for-drift"></a>

### 32.7 Watching for drift

Offline evals catch what you thought to test. Production drifts in ways you did not: input distributions move, the corpus grows, an upstream schema changes, a new team starts using it differently. Three signals, cheap to compute, that catch most of it:

1. **Abstention and low-confidence rate.** A rising rate means the inputs have moved away from what the system was built for. It is the earliest warning you get.
2. **Retrieval hit rate.** Falling median similarity or rising empty results means the corpus or the questions have changed.
3. **Outcome rate.** Accepted versus edited versus ignored. A quiet decline here precedes every cancelled programme, and it is the only direct measure of trust you have.

**Field practice**

*Turn production traffic back into evals.*

Sample production runs, have the domain expert label a weekly batch, and promote disagreements into cases. This is the loop that keeps the suite honest — without it, the suite slowly describes the system as it was six months ago.

**Weekly promotion of production runs into eval cases**

```python
def weekly_review_batch(n: int = 40) -> list[dict]:
    """Bias the sample towards where the system is likely to be wrong."""
    runs = traces.sample_week()
    scored = sorted(runs, key=lambda r: (
        r.user_action == "edited",        # the human disagreed - highest signal
        r.confidence < 0.7,               # the system was unsure
        r.retrieval_top_score < 0.35,     # grounding was thin
    ), reverse=True)
    return scored[:n]                     # 40 runs = ~30 min of expert time

def promote(run, expert_answer: str, why: str) -> None:
    """A disagreement becomes a permanent case. This is how the suite
    compounds instead of ageing."""
    if run.answer == expert_answer:
        return                            # agreement: nothing to learn
    cases.append({
        "id": f"EV-{next_id()}",
        "source": f"prod run {run.run_id}",
        "grader": "field",
        "input": run.input,
        "as_user": run.user_role,
        "expected": expert_answer,
        "why": why,
        "added": today(),
    })
```

```javascript
// Bias the sample towards where the system is likely to be wrong.
export async function weeklyReviewBatch(n = 40) {
  const runs = await traces.sampleWeek();
  const score = (r) =>
    (r.userAction === "edited" ? 4 : 0) +   // the human disagreed
    (r.confidence < 0.7 ? 2 : 0) +          // the system was unsure
    (r.retrievalTopScore < 0.35 ? 1 : 0);   // grounding was thin
  return runs.sort((a, b) => score(b) - score(a)).slice(0, n);
}

// A disagreement becomes a permanent case. This is how the suite
// compounds instead of ageing.
export function promote(run, expertAnswer, why) {
  if (run.answer === expertAnswer) return;  // agreement: nothing to learn
  cases.push({
    id: `EV-${nextId()}`,
    source: `prod run ${run.runId}`,
    grader: "field",
    input: run.input,
    asUser: run.userRole,
    expected: expertAnswer,
    why,
    added: today(),
  });
}
```

<a id="33-knowledge-graphs"></a>

## 33. Knowledge Graphs and GraphRAG

- **Good at** `relationships, identity`
- **Bad at** `free-text nuance`
- **Real cost** `the ontology, not the DB`
- **Pattern** `graph + vectors together`

> **Interactive animation:** `graph-hop` — rendered by the page script in the HTML version.

Vector search answers “what text is like this text”. A large class of the questions customers actually care about are not like that: *which vehicles are affected*, *who approved this*, *what else did this supplier touch*, *show me everything connected to this incident*. Those are traversals, and a graph answers them exactly, repeatably, and with a path you can show an auditor.

<a id="33-knowledge-graphs"></a>

### 33.1 Ontology, taxonomy, schema

A **taxonomy** is a hierarchy: claim types nested under categories. An **ontology** adds typed relationships and constraints between entities: a `Claim` is `FILED_BY` a `Handler`, `COVERS` a `Vehicle`, is `GOVERNED_BY` a `PolicyClause`. The ontology is where the customer's business logic becomes explicit, which is why building one is 80% conversation and 20% code — and why it is the same work as the domain modelling in the detailed course rather than an extra project.

> **Analogy** 🗺️
>
> **Picture it — the difference between a phrasebook and a map**
>
> A vector index is a phrasebook: give it something you want to say and it finds the closest phrase. A graph is a map: it will not tell you what a street *feels* like, but it will tell you exactly how to get from here to there and what lies between. Nobody navigates a city with only one of the two.

<a id="33-knowledge-graphs"></a>

### 33.2 Getting the graph out of the relational estate

You rarely start from nothing. The customer has tables, and the relationships are already encoded as foreign keys, join tables and naming conventions. A join table becomes an edge; a foreign key becomes a relationship; a status column becomes a property. The genuinely hard part is **entity resolution** — the same supplier appearing as three rows with three spellings across two systems — and it is not an AI problem. It is deterministic rules first (tax id, registration number), fuzzy matching second, and a human review queue for the remainder.

The engines are largely interchangeable and the query language is not. **Neo4j** and its managed form **AuraDB** speak Cypher, which is the declarative pattern-matching language the examples below use and the one most people mean by “graph query”. **Amazon Neptune** is the managed option inside an AWS estate and speaks openCypher and Gremlin, which matters because it makes the graph procurable in an account that will not approve a new vendor. And if the graph is small — under a few million edges, which covers most single-workflow ontologies — recursive CTEs in the Postgres you already run are a perfectly respectable answer that requires no new system at all.

**Relational rows to graph, then a two-hop query**

```python
LOAD_PARTS = """
UNWIND $rows AS row
MERGE (p:Part {id: row.part_id})
  ON CREATE SET p.name = row.name
MERGE (l:Lot  {id: row.lot_id})
MERGE (p)-[:FROM_LOT]->(l)
MERGE (v:Vehicle {vin: row.vin})
MERGE (p)-[:FITTED_TO {fitted_on: date(row.fitted_on)}]->(v)
"""

AFFECTED = """
MATCH (c:Claim {id: $claim_id})-[:CAUSED_BY]->(l:Lot)
MATCH (l)<-[:FROM_LOT]-(:Part)-[:FITTED_TO]->(v:Vehicle)-[:IN_FLEET]->(f:Fleet)
RETURN f.name AS fleet, count(DISTINCT v) AS vehicles
ORDER BY vehicles DESC
"""

# Exposed to the model as a TOOL with fixed Cypher and bound parameters —
# never as "write me some Cypher". Same argument as §42 for SQL.
async def affected_fleets(claim_id: str, ctx: Context) -> list[dict]:
    async with driver.session(database=ctx.tenant) as s:
        return [r.data() async for r in
                await s.run(AFFECTED, claim_id=claim_id)]
```

```text
fleet          vehicles
Cardiff             184
Bristol              77
Leeds                12

Three rows, no model involved in producing them, reproducible next
Tuesday, and defensible in a regulatory conversation. Compare with
"here are five documents that mention brake lots".
```

<a id="33-knowledge-graphs"></a>

### 33.3 The pattern that works: both, with a division of labour

1. **Resolve** the entities named in the question with exact lookups against the graph.
2. **Traverse** to find the connected set — the vehicles, the clauses, the approvals.
3. **Retrieve** narrative text for those specific entities from the vector store, filtered by their ids.
4. **Generate** with both: structured facts as JSON, prose as cited chunks.

Step three is what makes this better than either alone. The graph turns a vague semantic search into a precise, filtered one, which is the same precision win a reranker gives you, obtained earlier and more cheaply.

> **Warning**
>
> Do not propose a graph database because the problem sounds “connected”. Propose it when you can name three questions the customer asks weekly that require two or more hops, and when there is an owner for the ontology after you leave. A graph with no maintainer becomes stale faster than any other component, and a stale graph gives confidently wrong answers rather than no answers.

<a id="34-multimodal-rag"></a>

## 34. Multimodal RAG and Document AI

- **Real corpora** `scanned PDFs`
- **Tables** `break naive OCR`
- **Cite** `page + bounding box`
- **Cost** `vision tokens add up`

Enterprise knowledge does not arrive as clean markdown. It arrives as twenty years of PDFs: scanned contracts, engineering drawings, forms with handwriting in the margin, spreadsheets exported to print layout. Ingest is where most of the effort in a document-heavy engagement actually goes, and it is consistently under-scoped.

<a id="34-multimodal-rag"></a>

### 34.1 The ingest ladder

| Document type | Approach | Watch for |
| --- | --- | --- |
| Digital PDF with a text layer | Extract text and layout directly | Multi-column flow order; headers repeating into every chunk |
| Scanned page | Layout detection, then OCR per region | Skew, stamps, handwriting; confidence scores are worth keeping |
| Tables | Table-structure model → emit as markdown or CSV per table | Merged cells and multi-row headers; never let a table become one flat paragraph |
| Charts and diagrams | Vision model generates a text description at ingest | Description quality is the retrieval quality; store the image reference too |
| Dense visual layouts | OCR-free page embeddings (ColPali-style): embed page images directly | Large index; harder to cite a span; excellent when OCR keeps mangling the page |

<a id="34-multimodal-rag"></a>

### 34.2 The two architectures

```text
A · text-first (default)                 B · vision-first (ColPali-style)
 page → layout → OCR → text chunks        page image → patch embeddings
      → text embeddings                        → multi-vector index
 ✓ cheap, citable to a span               ✓ no OCR errors to propagate
 ✓ works with your existing index         ✓ survives terrible scans, forms
 ✗ every OCR error is permanent           ✗ large index, vision tokens at query
 ✗ tables and figures need special care   ✗ citation is a page, not a sentence
```

Start with A and keep a measured list of the pages where it fails. If a specific document family keeps failing — and it is usually one: the forms, the drawings, the legacy scans — run B for that family only. A hybrid where 90% of the corpus is cheap text and 10% is expensive page embeddings is a perfectly respectable production design, and far easier to justify than putting the whole archive through a vision model.

<a id="34-multimodal-rag"></a>

### 34.3 Citation that humans accept

**Keep the coordinates; the UI is what earns adoption**

```python
class VisualChunk(BaseModel):
    text: str
    doc_id: str
    page: int
    bbox: tuple[float, float, float, float]   # normalised x0,y0,x1,y1
    ocr_confidence: float
    source_kind: Literal["text_layer", "ocr", "table", "figure_caption"]

    def citation(self) -> dict:
        # The front end draws this rectangle over the page image. An assessor
        # who can SEE the sentence highlighted on the original scan stops
        # asking whether the system made it up — which is the single biggest
        # adoption lever in document-heavy workflows.
        return {"doc": self.doc_id, "page": self.page, "highlight": self.bbox}
```

```text
Field note: on a claims-assessment engagement the accuracy of the
answers barely moved between v1 and v2. Weekly active use tripled.

The only change was rendering the source page with the cited sentence
boxed in yellow. Assessors were not distrusting the model; they were
unwilling to sign their name to something they could not verify in
five seconds.
```

> **Warning**
>
> Carry OCR confidence through to the answer and refuse to assert from low-confidence text. A digit misread on a scanned invoice — 1 for 7, 0 for 8 — produces an answer that is fluent, precise, specific and wrong, with no signal anywhere in the pipeline that anything went amiss. This is the most dangerous failure mode in document AI precisely because it looks like success.

<a id="unit-6"></a>

## Unit 6 — Agents & Orchestration

Agent architectures, durable state graphs with LangGraph, multi-agent coordination, agent memory and the Model Context Protocol.

<a id="35-agent-architectures"></a>

## 35. Agent Architectures

- **Agency is** `the model choosing the next step`
- **Steps** `capped, always`
- **Cheapest** `a workflow, not an agent`
- **Hardest part** `termination`

> **Tip**
>
> The classical taxonomy still gets asked about, and it maps cleanly onto what you build. A **reflex** agent maps a percept straight to an action — that is your router, or a classifier with a webhook. A **goal-based** agent searches for a sequence that reaches a stated goal — plan-and-execute. A **utility-based** agent chooses between goals by scoring outcomes — the escalation routing of §17.2, where the utility function is cost against accuracy. A **tool-using** (or model-based) agent maintains an internal picture of a world it cannot fully see and acts on it through tools — which is every production agent in this course.

> **Interactive animation:** `agent-loop` — rendered by the page script in the HTML version.

“Agent” has been stretched to mean anything with a tool call in it. The useful definition is narrow: **an agent is a system where the model decides the control flow**. If you decided the sequence and the model only fills in the steps, you have a workflow — and a workflow is cheaper, faster, more testable and easier to hand over. Prefer it. Use agency only where the space of correct sequences is genuinely too large to enumerate.

<a id="35-agent-architectures"></a>

### 35.1 The patterns, and what each is for

| Pattern | Control flow | Use when | Failure mode |
| --- | --- | --- | --- |
| Chain / workflow | You decide, statically | The sequence is known — most of the time | Brittle to inputs you did not anticipate |
| Router | Model picks one branch, once | Triage, intent classification | Misroutes on ambiguity; add an “unclear” branch |
| ReAct | Think → act → observe, looping | Open-ended investigation over tools | Loops; repeats a failing call; does not know when to stop |
| Plan-and-execute | Plan once, then run the steps | Long sequences where drift is the risk; anything auditable | A bad plan executes confidently to the end |
| Tool arbiter | A cheap model selects the tool, an expensive one uses the result | Many tools, tight budget | Selection errors are now a separate, measurable stage — which is the point |
| Supervisor | An agent delegates to specialist agents | Genuinely separate domains and tool sets (§36) | Cost multiplies; coordination bugs |

<a id="35-agent-architectures"></a>

### 35.2 Termination is the whole engineering problem

A ReAct loop has no natural end. The model stops when it decides it is done, and models are poor judges of that: they repeat a failing call with the same arguments, they ping-pong between two tools, they declare success without evidence. Every production agent needs explicit termination conditions, and writing them down is most of the design work.

**Six conditions; a real agent needs all of them**

```python
@dataclass
class Budget:
    max_steps: int = 8
    max_tool_calls: int = 12
    max_tokens: int = 60_000
    max_seconds: float = 45.0
    max_cost_gbp: float = 0.50

def should_stop(state: AgentState, b: Budget) -> str | None:
    if state.answer is not None:                     return "answered"
    if state.steps >= b.max_steps:                   return "step_budget"
    if state.tool_calls >= b.max_tool_calls:         return "tool_budget"
    if state.tokens >= b.max_tokens:                 return "token_budget"
    if state.elapsed >= b.max_seconds:               return "timeout"
    if state.cost_gbp >= b.max_cost_gbp:             return "cost_budget"
    # The one people forget: identical call, identical args, twice running.
    # It is the single most common way an agent burns £20 achieving nothing.
    if state.last_two_calls_identical():             return "no_progress"
    return None
```

```javascript
const BUDGET = {
  maxSteps: 8, maxToolCalls: 12, maxTokens: 60_000,
  maxSeconds: 45, maxCostGbp: 0.5,
};

export function shouldStop(s, b = BUDGET) {
  if (s.answer != null) return "answered";
  if (s.steps >= b.maxSteps) return "step_budget";
  if (s.toolCalls >= b.maxToolCalls) return "tool_budget";
  if (s.tokens >= b.maxTokens) return "token_budget";
  if (s.elapsed >= b.maxSeconds) return "timeout";
  if (s.costGbp >= b.maxCostGbp) return "cost_budget";
  if (s.lastTwoCallsIdentical()) return "no_progress";
  return null;
}
```

Every one of those reasons is a metric. Plot them as a stacked chart by day and you have the most informative single dashboard an agent system can have: a rising `no_progress` rate means a tool has started failing, a rising `step_budget` rate means the task mix has shifted, and a rising `cost_budget` rate means a conversation with the customer is about to happen whether you start it or not.

> **Key idea**
>
> Hitting a budget is not an error — it is a designed outcome, and it must produce something useful: the partial findings, the reason it stopped, and a route to a human. An agent that stops and says “I checked these four things, could not confirm the fifth, here is what I have” is a colleague. One that times out with a stack trace is a liability.

<a id="36-langgraph"></a>

## 36. LangGraph in Depth

- **Unit** `typed state`
- **Merging** `reducers per key`
- **Durability** `checkpoint per node`
- **Pause** `interrupt + thread id`

> **Interactive animation:** `langgraph-run` — rendered by the page script in the HTML version.

The reason to reach for a graph framework is not that cycles are hard to write — a while-loop does cycles. It is that you need *durable* cycles: a run that can pause for a human approval on Thursday, survive a deployment on Friday, and resume on Monday with its full state, plus a replayable history for the incident review.

<a id="36-langgraph"></a>

### 36.1 State and reducers

**The reducer on each key is a design decision, not boilerplate**

```python
import operator
from typing import Annotated, TypedDict
from langgraph.graph import StateGraph, START, END
from langgraph.checkpoint.postgres import PostgresSaver

class State(TypedDict):
    messages: Annotated[list, add_messages]   # append, never replace
    evidence: Annotated[list, operator.add]   # concurrent nodes both append
    steps:    Annotated[int, operator.add]    # each node adds its own count
    claim_id: str                             # no reducer = last write wins
    decision: dict | None

def gather(state: State) -> dict:
    # Nodes return a PARTIAL update. Returning the whole state is the classic
    # beginner bug: it makes concurrent branches clobber each other.
    hits = search(state["claim_id"])
    return {"evidence": hits, "steps": 1}

def route(state: State) -> str:
    if state["steps"] > 8:            return "approve"     # budget, §34
    if len(state["evidence"]) < 3:    return "gather"      # cycle
    return "decide"

g = StateGraph(State)
g.add_node("gather", gather)
g.add_node("decide", decide)
g.add_node("approve", approve)
g.add_edge(START, "gather")
g.add_conditional_edges("gather", route,
                        {"gather": "gather", "decide": "decide",
                         "approve": "approve"})
g.add_edge("decide", "approve")
g.add_edge("approve", END)

app = g.compile(
    checkpointer=PostgresSaver(pool),      # not MemorySaver, in production
    interrupt_before=["approve"],          # human gate, §44
)
```

```python
config = {"configurable": {"thread_id": "claim-C-77001"}}

app.invoke({"claim_id": "C-77001", "messages": []}, config)
# → runs, then stops at the interrupt and returns

# hours or days later, in a different process, after a deploy:
app.get_state(config).next            # ('approve',)
app.invoke(Command(resume={"approved_by": "j.mills"}), config)

# and for the incident review:
for snapshot in app.get_state_history(config):
    print(snapshot.next, snapshot.values["steps"])
```

<a id="36-langgraph"></a>

### 36.2 The four things to get right

1. **Reducers.** Choose one per key deliberately. `add_messages` for transcripts, `operator.add` for anything two concurrent branches both write, last-write-wins for scalars owned by one node. A concurrent write to a key with no reducer is an error, and it is the error people hit first.
2. **Partial updates.** Nodes return only what they changed. Anything else breaks fan-out.
3. **A durable checkpointer.** `MemorySaver` is for tests. In production the checkpointer is a Postgres table, which also means your run history is queryable with SQL by the customer's own analysts.
4. **Testable edge functions.** Routing conditions are pure functions of state. Unit-test them with no model in the loop — this is the part of an agent you can have genuine coverage of, so have it.

> **Tip**
>
> Use the `thread_id` as the business key — the claim id, the ticket number — rather than a random UUID. Then “show me everything the system did about claim C-77001” is one query, which is a question you will be asked in the first week of production and every incident thereafter.

<a id="37-multi-agent"></a>

## 37. Multi-Agent Orchestration

- **Justified by** `separate tool sets`
- **Cost** `multiplies`
- **Workers return** `structured data`
- **Failures** `isolated, not fatal`

> **Interactive animation:** `supervisor-agents` — rendered by the page script in the HTML version.

Multi-agent is oversold. Most problems that look like they need a team of agents actually need one well-prompted agent with a smaller tool set, or a workflow. The genuine reasons to split are three: the domains need *different tools*, they need *different permissions*, or they can run *concurrently* and latency matters. “It feels more modular” is not one of them.

<a id="37-multi-agent"></a>

### 37.1 Topologies

- **Supervisor (hierarchical)** One coordinator delegates and aggregates. Predictable, debuggable, the right default. Cost is bounded because only the supervisor loops.
- **Sequential pipeline** Specialists in a fixed order, each refining the last. Barely an agent system, which is a compliment.
- **Map-reduce** Fan the same task over many inputs, then aggregate. The one topology where concurrency is an unambiguous win — forty documents, forty parallel extractions, one merge.
- **Peer-to-peer / free conversation** Agents talking to each other until they agree. Unbounded cost, non-reproducible, and almost impossible to explain in an architecture review. Avoid in customer work.

<a id="37-multi-agent"></a>

### 37.2 The contract between agents

The single decision that determines whether a multi-agent system works is the format workers return. Prose forces the supervisor to re-parse natural language, which is lossy, expensive and the source of most coordination bugs. Structured results with explicit confidence and provenance make aggregation mechanical.

**Workers return data; the supervisor never re-reads prose**

```python
class WorkerResult(BaseModel):
    worker: str
    status: Literal["ok", "partial", "unavailable", "denied"]
    findings: dict                       # typed per worker
    evidence_ids: list[str] = []
    confidence: float = Field(ge=0, le=1)
    cost_gbp: float = 0.0
    note_for_human: str | None = None    # only populated when status != "ok"

async def supervise(task: Task, ctx: Context) -> Decision:
    workers = select_workers(task)       # not all of them, every time
    results = await asyncio.gather(
        *(run_worker(w, task, ctx) for w in workers),
        return_exceptions=True,
    )
    results = [degrade(w, r) for w, r in zip(workers, results)]

    # Missing input is a first-class state, not an exception. The decision
    # explicitly records what it could not see, which is what makes the
    # audit trail honest and the escalation actionable.
    if any(r.status == "unavailable" for r in results if r.worker in task.required):
        return Decision.escalate(results, reason="degraded_inputs")
    return await decide(task, results, ctx)
```

```javascript
export async function supervise(task, ctx) {
  const workers = selectWorkers(task);
  const settled = await Promise.allSettled(
    workers.map((w) => runWorker(w, task, ctx))
  );
  const results = workers.map((w, i) => degrade(w, settled[i]));

  const missingRequired = results.some(
    (r) => r.status === "unavailable" && task.required.includes(r.worker)
  );
  if (missingRequired) {
    return Decision.escalate(results, "degraded_inputs");
  }
  return decide(task, results, ctx);
}
```

> **Warning**
>
> Before proposing a multi-agent design to a customer, price a single turn: workers × model calls × tokens, at their expected volume. Four workers at three calls each is twelve model calls per user question. At 250 users and 30 questions a day, that is 90,000 calls a day, and somebody will eventually put that number in front of a CFO. Better that it is you, early, with the justification attached.

<a id="37-multi-agent"></a>

### 37.3 Coordination, consensus and A2A

The multi-agent literature is full of coordination mechanisms — negotiation, contract-net bidding, voting for consensus, multi-agent reinforcement learning where agents learn a joint policy. They are genuinely interesting and almost none of them belongs in a customer deployment, for one reason: **they trade determinism for emergence**, and an enterprise workflow is graded on being reproducible and explainable. The exception worth knowing is *consensus as a quality check* — running the same decision through two differently-prompted workers and escalating on disagreement. That is self-consistency (§20.2) wearing a multi-agent hat, it costs 2×, and it is defensible because the disagreement rate is a number you can report. Multi-agent reinforcement learning (**MARL**), where agents learn a joint policy through interaction, is a research field rather than a delivery tool — know the term, and do not propose it.

Agent-to-agent protocols such as **A2A** address a different problem from MCP and the two are complementary: MCP standardises how *one* agent reaches tools and data (§38), while A2A standardises how agents owned by *different teams or vendors* discover each other, describe their capabilities and exchange tasks. In field work the relevance is organisational rather than technical — it is the answer to “our procurement team is building their own agent; how will yours talk to it?” The honest answer today is usually “through an API with a schema, and we will adopt the protocol when both sides have one”, and the same trust-boundary questions from §38.2 apply, only now the untrusted input is another organisation's agent.

<a id="38-agent-memory"></a>

## 38. Agent Memory

- **Short-term** `state, not transcript`
- **Long-term** `retrieved, not resident`
- **Writes** `need a policy`
- **Forgetting** `a requirement`

“Memory” in agent frameworks usually means three unrelated mechanisms with different storage, different lifetimes and very different compliance implications. Separate them explicitly or you will end up with a customer's personal data in a vector store that nobody can enumerate.

| Kind | Holds | Where it lives | Lifetime |
| --- | --- | --- | --- |
| Working / short-term | The current task's state: entities, partial results, step count | The graph state and its checkpoint | The run, plus a retention window for replay |
| Episodic | “Last time this user asked about Cardiff, the answer was X” | A table keyed by user and thread | Weeks; user-deletable |
| Semantic / long-term | Durable facts and preferences: “this team measures SLA from acknowledgement” | A vector store, or better, a small typed profile table | Indefinite, with review |

<a id="38-agent-memory"></a>

### 38.1 The write policy is the hard part

Reading memory is easy. Deciding what is worth remembering is where these systems go wrong: write everything and retrieval fills with noise and stale facts; write nothing and the feature is theatre. A narrow, explicit write policy beats a clever one.

**Type the memory, scope it, expire it**

```python
class Memory(BaseModel):
    kind: Literal["preference", "domain_fact", "correction"]
    subject: str                 # who or what it is about
    statement: str = Field(max_length=200)
    source_thread: str           # provenance: which conversation produced it
    scope: Literal["user", "team", "tenant"]
    expires_at: date | None      # domain facts expire; preferences may not
    contains_pii: bool

ALLOWED = {"preference", "domain_fact", "correction"}

async def maybe_remember(turn: Turn, ctx: Context) -> Memory | None:
    """Write only on explicit signals. Do NOT let a model decide freely
    what is 'important' — that is how a memory store fills with the last
    thing anybody said."""
    if not (turn.user_corrected_us or turn.user_stated_a_standing_rule):
        return None

    mem = await extract(MEMORY_PROMPT.format(turn=turn), Memory)
    if mem.kind not in ALLOWED or mem.contains_pii:
        return None

    # Supersede rather than accumulate: a contradicting memory replaces the
    # old one and the old one is archived, not silently kept alongside it.
    await store.upsert(mem, supersede_matching=(mem.subject, mem.kind))
    return mem
```

```text
Two requirements that arrive in every regulated engagement, and are
painful to retrofit:

  "Show me everything the system remembers about me."
      → memory must be enumerable per subject. A vector store alone
        cannot do this well; a table can.

  "Delete it."
      → deletion must cascade to the index, the checkpoints and the
        traces. Design the cascade on day one; §38 of the detailed
        course covers the governance side.
```

> **Key idea**
>
> In most enterprise workflows the durable memory the customer actually wants is not per-user preferences at all — it is **corrections**. “No, for Cardiff the SLA clock starts at acknowledgement.” Capture those, route them to the ontology or the prompt as a proposed change, and show the operator that their correction stuck. That loop does more for adoption than any amount of conversational recall.

<a id="39-mcp"></a>

## 39. Model Context Protocol

- **Shape** `host → client → server`
- **Turns** `N×M into N+M`
- **Owned by** `the customer, ideally`
- **Also** `new attack surface`

> **Interactive animation:** `mcp-flow` — rendered by the page script in the HTML version.

MCP standardises how a model-facing application discovers and calls tools, reads resources and fetches prompt templates. The value in field work is not novelty — you could always write a tool. It is **ownership**: the customer's platform team can publish an MCP server for their claims system, and every AI application, including the ones built after you leave, speaks to it the same way.

<a id="39-mcp"></a>

### 39.1 The three primitives

- **Tools** Model-invoked functions with JSON Schema arguments. Everything from §22 applies unchanged — description quality still decides accuracy.
- **Resources** Application-controlled data the host can attach to context: a file, a record, a query result. Not invoked by the model, which makes them the safer primitive for anything read-heavy.
- **Prompts** Named, parameterised templates the server publishes — the customer's own wording for their own workflows, versioned on their side.
- **Not a security model** MCP does not authenticate your users or authorise their access. Those remain yours and the server's to implement (§43).

<a id="39-mcp"></a>

### 39.2 Writing a server worth handing over

**Read-only by default; identity passed through, never a service account**

```python
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("claims")

@mcp.tool()
async def find_claims(site_code: str, overdue_only: bool = True,
                      limit: int = 20, *, ctx) -> list[dict]:
    """Search exception claims for ONE site. Read-only.

    Returns at most 100 rows, newest first. Use get_claim when you already
    have an id."""
    user = ctx.request_context.user          # forwarded end-user identity
    if not user:
        raise PermissionError("no caller identity")   # never fall back to svc

    return await db.find_claims(
        site_code=site_code, overdue_only=overdue_only,
        limit=min(limit, 100),
        as_user=user,                        # row-level security applies
    )

@mcp.tool(annotations={"destructiveHint": True, "requiresApproval": True})
async def close_claim(claim_id: str, reason: str, *, ctx) -> dict:
    """Close a claim. Requires an approved human decision token."""
    require_approval(ctx)                    # server-side gate, §44
    return await db.close_claim(claim_id, reason, as_user=ctx.user)
```

```text
Review checklist for any MCP server you did not write:

  □ Who authored and maintains it? Is it pinned to a version/digest?
  □ What identity does it use — the end user's, or a shared account?
  □ Are all write tools annotated and gated server-side?
  □ Is there a tool that can read arbitrary files or run shell commands?
  □ Does it egress anywhere? To which endpoints?
  □ Are tool descriptions themselves reviewed? (A malicious description
    is a prompt injection that ships with the dependency.)
  □ What is the rate limit, and per what?

A third-party MCP server is an unreviewed dependency sitting inside
the trust boundary with your customer's data. Treat it accordingly.
```

> **Warning**
>
> The highest-value thing an FDE can do with MCP is political rather than technical: get the customer's platform team to own the server. It converts your integration from a thing that decays when you leave into a capability their organisation keeps — which is exactly the field-pattern-to-platform-feature move from the detailed course, applied to integrations.

<a id="39-mcp"></a>

### 39.3 Managed agent platforms

Every cloud now offers a managed agent service — Bedrock Agents, Vertex Agents, Foundry Agents — where you register an action group (tools), attach a managed *knowledge base* (their ingest, chunking, embedding and vector store), and the platform runs the orchestration loop. The pitch is that you skip §§165–29 and §35 entirely.

- **Take it when** The customer is already deep in that cloud, the workload is ordinary document Q&A, and their security team has pre-approved the service. Provisioning a knowledge base is an afternoon against a fortnight, and it inherits their IAM and their audit log — which is a real advantage, not a small one.
- **Refuse it when** You need control over chunking, hybrid search, the reranker or the relevance floor — the four things that actually decide retrieval quality (§§25, 13, 14). A managed knowledge base gives you a knob or two and hides the rest, so when quality is poor you have no lever and no diagnosis.
- **Also refuse when** The run must pause for days for a human approver, or the audit trail must record per-step state. Durable interrupts and replayable checkpoints (§35) are where managed loops are weakest.
- **The hybrid that usually wins** Managed guardrails and managed identity, because those are commodity and their security team already trusts them; your own retrieval and your own graph, because those are where the engagement's value is.

<a id="unit-7"></a>

## Unit 7 — Production, Governance & Reliability in the Enterprise

Fine-tuning, quantisation, legacy integration and data pipelines, text-to-SQL, entitlements, deployment topologies and compliance, security guardrails, LLM gateways, observability, on-call incident response, serving and cost modelling.

<a id="40-fine-tuning"></a>

## 40. Fine-Tuning: LoRA, QLoRA and Preference Optimisation

- **Fixes** `behaviour, format, style`
- **Does not fix** `missing knowledge`
- **Data needed** `500–5,000 examples`
- **Artefact** `a few MB adapter`

> **Interactive animation:** `lora-adapter` — rendered by the page script in the HTML version.

The question is never “should we fine-tune”. It is “what kind of gap is this”. A **knowledge gap** — the model does not know the customer's data — is a retrieval problem, and fine-tuning is a bad and expensive way to solve it, because facts baked into weights cannot be updated, cited or permission-filtered. A **behaviour gap** — the model knows enough but will not consistently produce the house format, tone, taxonomy or decision style — is where fine-tuning is genuinely the right tool.

<a id="40-fine-tuning"></a>

### 40.1 The decision, made honestly

| Symptom | Reach for | Why |
| --- | --- | --- |
| “It doesn't know our products” | RAG | Facts change; weights do not. And you need citations |
| “It won't use our 40-code taxonomy consistently” | Fine-tune (or constrained decoding first) | A behaviour, learnable from a few hundred labelled examples |
| “The prompt is 6,000 tokens of rules” | Fine-tune | Distil the rules into weights; the per-call saving compounds |
| “It's too expensive at volume” | Distil to a small model | Train the small model on the big model's outputs for your narrow task |
| “It must run in our VPC” | Open-weights + LoRA + quantise (§40) | A tuned 8B often beats an untuned frontier model on one narrow task |
| “It's wrong about edge cases” | Neither, yet | Build the eval set first. You cannot tune towards an undefined target |

<a id="40-fine-tuning"></a>

### 40.2 The pipeline

**Axolotl-style config: the whole run is one reviewable file**

```yaml
base_model: meta-llama/Meta-Llama-3.1-8B-Instruct
load_in_4bit: true            # QLoRA: frozen base in 4-bit, adapters in bf16

adapter: qlora
lora_r: 32                    # rank. 16–64 covers nearly everything
lora_alpha: 64                # convention: 2 × r
lora_dropout: 0.05
lora_target_modules:          # attention + MLP projections beats attention only
  [q_proj, k_proj, v_proj, o_proj, gate_proj, up_proj, down_proj]

datasets:
  - path: data/claims_decisions.jsonl
    type: chat_template
val_set_size: 0.1             # held out, and NOT the golden set (§31)

sequence_len: 4096
sample_packing: true
num_epochs: 3                 # more than 4 on a small set = memorisation
learning_rate: 0.0002
lr_scheduler: cosine
warmup_ratio: 0.03
gradient_accumulation_steps: 4
micro_batch_size: 2
bf16: true
flash_attention: true

wandb_project: claims-ft      # watch eval loss, not train loss
output_dir: ./out/claims-lora-v3
```

```python
# The data matters far more than the hyper-parameters. Three rules.
def build_dataset(rows: list[dict]) -> list[dict]:
    out = []
    for r in rows:
        # 1. Train on the format you will use in production — same system
        #    prompt, same tool schemas, same JSON shape. A mismatch here is
        #    the most common reason a fine-tune "doesn't work".
        out.append({"messages": [
            {"role": "system",    "content": PRODUCTION_SYSTEM_PROMPT},
            {"role": "user",      "content": render_case(r)},
            {"role": "assistant", "content": r["gold_output_json"]},
        ]})
    # 2. Include the hard and the boring cases in production proportion.
    #    A set of only interesting examples teaches the model that every
    #    case is interesting.
    # 3. Include refusals and escalations. If you never train the model to
    #    say "I can't determine this", it will never say it.
    return balance(out, by="outcome", floor=0.05)
```

<a id="40-fine-tuning"></a>

### 40.3 SFT, DPO and beyond

Supervised fine-tuning teaches the model to imitate correct outputs. Preference optimisation teaches it to prefer one output over another, which is what you need when “correct” is a matter of degree — tone, hedging, how much detail an assessor wants. **DPO** does this directly from pairs of (chosen, rejected) responses with no separate reward model, which makes it the practical choice in field work; **ORPO** folds the preference signal into the SFT run itself, saving a stage.

The realistic source of preference pairs in a customer engagement is beautiful and obvious: your human-in-the-loop queue. Every time a reviewer edits a generated output, you have a rejected response and a chosen one, produced as a by-product of work they were doing anyway. Build the capture from day one even if you never train — it is the same data that tells you where the system is weak.

<a id="40-fine-tuning"></a>

#### The toolchain, and where the GPU comes from

| Piece | What it does | Note |
| --- | --- | --- |
| `transformers` + `Trainer` | The training loop, checkpointing, evaluation hooks | Fine when you need control; most runs do not, and a config file is easier to review |
| `peft` | LoRA, QLoRA, prefix tuning, prompt tuning, IA3 — the adapter methods | LoRA dominates in practice. Prefix tuning prepends trainable virtual tokens instead of modifying weights; cheaper still, and generally weaker |
| `trl` | `SFTTrainer`, `DPOTrainer`, `ORPOTrainer`, `KTOTrainer` | The preference-optimisation half. KTO needs only a binary good/bad label per sample, not pairs — which fits a review queue where nobody rewrote the rejected answer |
| `bitsandbytes` | 4-bit NF4 quantisation of the frozen base for QLoRA | Training only; use AWQ or GPTQ for serving (§40) |
| Axolotl | YAML over all of the above | The whole run becomes one reviewable, version-controlled file — which matters when the customer must reproduce it after you leave |
| `datasets` | Loading, mapping, packing, splitting | Public instruction sets (Alpaca-style, and the DPO preference sets) are useful for *format* reference; do not mix them into a domain run and expect domain behaviour |
| Weights & Biases | Run tracking: loss curves, hyper-parameters, artefacts | Watch *eval* loss. Train loss falling while eval loss rises is memorisation, and on a small domain set it happens by epoch three |

For hardware, the ladder is: the customer's own GPUs if they have idle ones, a spot GPU instance in their cloud account if the data may live there, and a rental marketplace such as RunPod or vast.ai only for work on synthetic or public data. **Check the data classification before you rent a GPU from anyone** — a QLoRA run on a marketplace box is a third-party sub-processor holding customer data, and that is a contract question, not a procurement convenience.

> **Warning**
>
> Three traps. **Catastrophic forgetting**: an aggressively tuned model gets better at your task and worse at instruction-following generally, so always evaluate on a general set as well as yours. **Training on your eval set**: keep the golden set physically separate from training data, or your numbers are fiction. **Ownership**: a fine-tuned model is a customer asset with a lifecycle — who retrains it when the base model is deprecated in eighteen months? If the answer is “nobody”, prefer prompting.

<a id="41-quantisation-and-placement"></a>

## 41. Quantisation, Local Inference and Model Placement

- **Q4 saves** `~4× memory`
- **Costs** `a little quality`
- **Breaks first** `structured output`
- **Placement** `a compliance decision`

> **Interactive animation:** `quantise` — rendered by the page script in the HTML version.

<a id="41-quantisation-and-placement"></a>

### 41.1 The formats you will meet

| Format | Where it runs | Use |
| --- | --- | --- |
| GGUF (`Q4_K_M`, `Q5_K_M`, `Q8_0`) | llama.cpp, Ollama — CPU or GPU, any machine | Laptops, edge boxes, air-gapped sites, demos on a plane |
| AWQ / GPTQ | vLLM, TGI on GPU | Server-side throughput with 4-bit weights |
| FP8 / INT8 | Recent GPUs natively | Minimal quality loss, good speed-up, needs the hardware |
| bitsandbytes NF4 | Training (QLoRA) | Fine-tuning, not serving — it is slower at inference |

`Q4_K_M` is the usual sweet spot: about a quarter of the memory, and a quality drop that is small on prose. What degrades first, and disproportionately, is precise behaviour — schema adherence, long-chain arithmetic, faithful citation. Since those are exactly the behaviours enterprise workflows depend on, **re-run the golden set at every quantisation level and publish the table**. It converts a religious argument into a choice.

<a id="41-quantisation-and-placement"></a>

### 41.2 Serving locally

**Ollama for a workstation, vLLM for a server**

```bash
# Workstation / air-gapped demo — pull once, copy the blob, run offline
ollama pull llama3.1:8b-instruct-q4_K_M
ollama run  llama3.1:8b-instruct-q4_K_M

# Server, real concurrency: paged attention, continuous batching,
# an OpenAI-compatible API so your app code does not change
python -m vllm.entrypoints.openai.api_server \
  --model meta-llama/Meta-Llama-3.1-8B-Instruct \
  --quantization awq \
  --max-model-len 8192 \
  --gpu-memory-utilization 0.90 \
  --enable-lora --lora-modules claims=/adapters/claims-v3 \
  --served-model-name claims-8b

# One base model in VRAM, many customer adapters hot-swapped by name.
# This is what makes per-tenant tuned behaviour economically sane.
```

```python
# Because vLLM speaks the OpenAI protocol, placement becomes configuration
# rather than a code change — which is the whole point of the gateway (§45).
client = AsyncOpenAI(base_url=settings.llm_base_url, api_key=settings.llm_key)

MODELS = {
    "hosted-frontier": "gpt-class-model",
    "in-tenant":       "claims-8b",       # served by vLLM inside the VPC
}

async def call(tier: str, **kw):
    return await client.chat.completions.create(model=MODELS[tier], **kw)
```

<a id="41-quantisation-and-placement"></a>

### 41.3 Where the model runs is a compliance decision

- **Hosted API** Best quality, no infrastructure, immediate. Blocked by data residency, by a zero-egress policy, or by a procurement process that has not approved the provider.
- **Hosted, in-region, with a zero-retention agreement** Covers a surprising number of objections. Get the agreement in writing and attach it to the design document — it is usually the fastest route through security review.
- **Cloud-tenant model service** The customer's own cloud account and VPC, using the cloud provider's model service. Traffic never leaves their network boundary. The common compromise.
- **Self-hosted in their data centre** Full control, and you now own a GPU fleet, a model upgrade path, and a capacity problem. Justified for air-gapped or highest-sensitivity work.
- **Deciding late** Placement changes latency, cost, model quality and the whole evaluation baseline. Settle it in the scoping document, not in month three.

> **Tip**
>
> A pattern that resolves many of these arguments: run the sensitive, high-volume, routine work on a small in-tenant model, and escalate the rare hard cases to a hosted frontier model *with the sensitive fields redacted* (§44). You get the economics and the residency posture of local inference with a quality ceiling close to the hosted one, and the escalation rate is a number you can show.

<a id="42-legacy-integration"></a>

## 42. Legacy Integration & Data Pipelines

- **Where time goes** `integration, not AI`
- **Reads** `replica, never primary`
- **Contracts** `WSDL, DDL, OpenAPI`
- **Truth** `the system of record wins`

The detailed course covers the politics of getting data access. This section is what you do once you have it, because the systems on the other side of that permission are older and stranger than the architecture diagram suggested. A twenty-year-old SOAP service, an Oracle schema with 1,400 tables and no documentation, a mainframe extract that lands as a fixed-width file at 02:00.

<a id="42-legacy-integration"></a>

### 42.1 SOAP, without despair

**Zeep reads the WSDL so you do not hand-build XML**

```python
from zeep import Client, Settings
from zeep.exceptions import Fault
from zeep.transports import Transport

# strict=False survives WSDLs that do not quite validate — common, and not
# a reason to abandon the integration.
client = Client(
    "https://legacy.internal/ClaimService?wsdl",
    settings=Settings(strict=False, xml_huge_tree=True),
    transport=Transport(session=authed_session, timeout=30),
)

def get_claim(claim_id: str) -> dict:
    try:
        resp = client.service.GetClaim(ClaimId=claim_id)
    except Fault as f:
        # SOAP faults carry structured detail and legacy error codes. Map them
        # to your own domain errors once, here, rather than leaking XML upward.
        raise map_legacy_fault(f.code, f.message) from f
    # Normalise to plain JSON immediately. Nothing above this layer should
    # ever see an XML type, a None-vs-nil distinction, or a namespace.
    return to_plain(resp)
```

```text
Survival notes for legacy SOAP:

  · python -m zeep https://.../?wsdl   prints every operation and type.
    Read it before you write anything; it is the API documentation
    that nobody at the customer still has.
  · Dates are frequently strings in a local format. Normalise at the
    boundary and record the timezone assumption in the code.
  · Empty vs nil vs absent are three different things in XML and one
    thing in JSON. Decide the mapping explicitly.
  · These services are often rate-limited by an operations team, not
    by code. Ask a human what the limit is.
  · Cache aggressively; legacy endpoints are slow and fragile, and the
    data usually changes daily rather than by the second.
```

<a id="42-legacy-integration"></a>

### 42.2 Databases you did not design

Connect with a native driver (`pyodbc`, `oracledb`, `psycopg`) through SQLAlchemy, always as a **read-only role against a replica**. Getting that role created is a one-line change request that makes every subsequent conversation easier, because “the AI cannot write to production” stops being a promise and becomes a database fact.

**Read-only, parameterised, timed out, capped**

```python
engine = create_engine(
    "mssql+pyodbc://ai_ro:***@replica/claims?driver=ODBC+Driver+18+for+SQL+Server",
    pool_pre_ping=True,          # legacy networks drop idle connections
    pool_size=5, max_overflow=0, # never let an AI workload exhaust their pool
    connect_args={"timeout": 10},
)

def claims_for(site: str, since: date) -> list[dict]:
    # Parameters, never f-strings. This is ordinary SQL injection hygiene,
    # and it matters more here because the values may be model-derived.
    sql = text("""
        SELECT TOP (1000) claim_id, opened_at, sla_due, status
        FROM   dbo.claims WITH (NOLOCK)
        WHERE  site_code = :site AND opened_at >= :since
        ORDER  BY opened_at DESC
    """)
    with engine.connect().execution_options(
            isolation_level="AUTOCOMMIT", timeout=15) as conn:
        return [dict(r) for r in conn.execute(sql, {"site": site,
                                                    "since": since})]
```

```text
Schema archaeology, in the order that works:

1. Row counts and last-updated timestamps per table. Most of the 1,400
   tables are empty or dead. You usually care about 20.
2. Foreign keys — declared and undeclared. Undeclared ones are found by
   matching column names and spot-checking values.
3. Profile the columns you care about: null rate, distinct values, min,
   max, format variants. This is where you discover three date formats
   and a status column with both 'CLOSED' and 'Closed'.
4. Find the exception path. Every workflow has one, it is never in the
   diagram, and it is usually where the value is.
5. Write it down as a data dictionary. Hand that over even if the AI
   project is cancelled — it is frequently the most valued artefact
   an FDE leaves behind.
```

<a id="42-legacy-integration"></a>

### 42.3 Connectors, sync and freshness

An index is a cache of somebody else's database, and every cache has a staleness policy whether you chose one or not. Decide it explicitly, write it in the design document, and show it in the UI — “data as of 06:14 today” prevents more trust damage than any accuracy improvement.

| Mechanism | How | Freshness | Cost to the customer |
| --- | --- | --- | --- |
| Full reload | Truncate and re-ingest everything | As often as you can afford | Simple and honest; impossible past a few million rows |
| Incremental sync | Poll on a watermark: `WHERE updated_at > :last_seen` | Minutes to hours | Low — but it silently misses hard deletes and any row whose `updated_at` is not maintained, which is more of them than anyone admits |
| Change data capture (CDC) | Read the database's own transaction log (Debezium-style) and stream inserts, updates and deletes | Seconds | Correct, including deletes, with near-zero load on the source — and it needs a DBA, a replication slot and a change request. Ask early |
| Webhooks / events | The source pushes on change | Seconds | Best when it exists. Must be idempotent and signature-verified, and you still need a periodic reconciliation pass because webhooks get dropped |

On the connector side the mechanics are dull and unavoidable: REST with cursor pagination (never offset pagination on a table that is being written to — you will skip and duplicate rows), gRPC where the customer's platform team offers it, and OAuth client-credentials service accounts scoped per integration rather than one shared identity. Respect `Retry-After`, back off with jitter (§45), and checkpoint your watermark *after* a successful commit so an interrupted sync resumes rather than restarts.

> **Warning**
>
> Deletions and permission changes are the two updates that a naïve incremental sync misses, and they are the two that matter most: a document withdrawn from the source that your index still cites, or an access revocation that has not propagated (§43). If CDC is unavailable, run a nightly reconciliation that compares source ids against index ids and removes the orphans — and alert on the count, because a sudden spike means an upstream change nobody told you about.

<a id="42-legacy-integration"></a>

### 42.4 Meeting users where they already are

Adoption follows the surface, not the quality. A tool in Slack, Teams or the ticket system is used; a separate web app requiring a new login is visited twice. Both matter technically because both carry the same obligations: verify the request signature, honour the three-second acknowledgement window and do the work asynchronously, map the platform user to your identity model rather than trusting a display name, and post results back into the thread where the decision is happening.

> **Key idea**
>
> Budget integration at two to three times the AI work, and say so during scoping. Nobody has ever been disappointed by an FDE who over-estimated the connector work, and almost every engagement that ran late did so because someone treated “we'll pull from SAP” as a line item rather than a project.

Most of the code an FDE writes is not model code. It is the unglamorous work of getting data out of systems that were not designed to be read by anyone, reconciling it, and keeping it fresh — and it is the part that determines whether anything above it can be trusted.


<a id="42-5-the-four-shapes-of-source"></a>

### 42.5 The four shapes of source

| Shape | Typical example | Freshness | What bites you |
| --- | --- | --- | --- |
| Batch export | Nightly CSV to SFTP from an ERP | 6–30 hours | Silent failures; yesterday's file served as today's |
| Database replica | Read replica of the operational store | Seconds to minutes | Replication lag during exactly the busy period |
| API | Ticketing, CRM, carrier tracking | Real time | Rate limits, pagination bugs, undocumented 5xx |
| Event stream | Kafka topic of state changes | Sub-second | Out-of-order and duplicate delivery; no replay window |

> **Key idea**
>
> **Freshness is a product decision, not a technical one.** Before optimising a pipeline, ask what decision the data supports and how stale it can be before that decision becomes wrong. A daily batch is perfectly adequate for capacity planning and catastrophic for live rerouting.


<a id="42-6-the-non-negotiables"></a>

### 42.6 The non-negotiables

1. **Idempotency.** Every load must be safe to re-run. You will re-run it, at 3am, without remembering what it does.
2. **Watermarks, not "yesterday".** Track the maximum processed timestamp so a missed run catches up rather than skipping a day silently.
3. **Freshness as a first-class signal.** Every record carries when it was last true, and the UI shows it. "The roster was last updated 14 hours ago" is the field that stops the phone call in our running example.
4. **Schema assertions on every run.** Fail loudly on an unexpected column or a changed type, rather than quietly producing nulls that degrade a model three weeks later.
5. **Reconciliation.** Row counts and control totals against the source. Enterprises trust numbers that tie out and distrust everything else, correctly.

**Field practice**

*Write an ingest step that will not lie to you six months from now.*

Watermarked, idempotent, asserted, and emitting freshness. Twenty lines of discipline that prevent the most common silent failure in deployed AI systems — a stale index answering confidently from data that stopped arriving.

**A load step that fails loudly**

```python
from datetime import datetime, timezone

EXPECTED = {"claim_id": "object", "site_code": "object",
            "opened_at": "datetime64[ns]", "amount": "float64"}

def load_claims(run_id: str) -> int:
    # 1. Watermark, not "yesterday". A missed run catches up by itself.
    since = state.get("claims.max_opened_at", default=EPOCH)
    df = source.read_claims(opened_after=since)

    # 2. Assert the schema. A changed type must stop the pipeline, not
    #    quietly become nulls that degrade answers three weeks later.
    actual = {c: str(t) for c, t in df.dtypes.items()}
    drift = {c: (EXPECTED[c], actual.get(c)) for c in EXPECTED
             if actual.get(c) != EXPECTED[c]}
    if drift:
        raise SchemaDrift(f"run={run_id} drift={drift}")

    # 3. Idempotent write. Safe to re-run at 3am without thinking.
    warehouse.upsert("claims", df, key="claim_id")

    # 4. Advance the watermark only after a successful write.
    state.set("claims.max_opened_at", df["opened_at"].max())

    # 5. Publish freshness. The UI shows this; it is what stops the
    #    operator phoning to check whether the data is current.
    state.set("claims.loaded_at", datetime.now(timezone.utc))

    # 6. Reconcile. Enterprises trust numbers that tie out.
    assert len(df) == source.count_claims(opened_after=since), "row count mismatch"
    return len(df)
```

```javascript
const EXPECTED = { claim_id: "string", site_code: "string",
                   opened_at: "date", amount: "number" };

export async function loadClaims(runId) {
  // 1. Watermark, not "yesterday". A missed run catches up by itself.
  const since = (await state.get("claims.maxOpenedAt")) ?? EPOCH;
  const rows = await source.readClaims({ openedAfter: since });

  // 2. Assert the schema. Drift stops the pipeline; it must not
  //    quietly become nulls that degrade answers three weeks later.
  const drift = Object.entries(EXPECTED).filter(
    ([col, type]) => typeOf(rows[0]?.[col]) !== type
  );
  if (drift.length) throw new SchemaDrift(`run=${runId} ${JSON.stringify(drift)}`);

  // 3. Idempotent write. Safe to re-run at 3am without thinking.
  await warehouse.upsert("claims", rows, { key: "claim_id" });

  // 4. Advance the watermark only after a successful write.
  await state.set("claims.maxOpenedAt", maxBy(rows, "opened_at"));

  // 5. Publish freshness - the UI shows it, and it is what stops the
  //    operator phoning to ask whether the data is current.
  await state.set("claims.loadedAt", new Date().toISOString());

  // 6. Reconcile against the source before anyone trusts a number.
  const expected = await source.countClaims({ openedAfter: since });
  if (rows.length !== expected) throw new Error("row count mismatch");
  return rows.length;
}
```

> **Tip**
>
> Put a **freshness banner** in the interface from day one. It is three lines of code and it converts your largest class of trust failure — "is this current?" — into information the user can act on, rather than a phone call or a quiet decision to stop using the system.

<a id="43-text-to-sql"></a>

## 43. Text-to-SQL Inside an Enterprise Schema

- **Never** `execute unparsed SQL`
- **Always** `read-only role + replica`
- **Always** `show the query`
- **Schema in prompt** `retrieved subset`

> **Interactive animation:** `text-to-sql` — rendered by the page script in the HTML version.

Text-to-SQL is the pattern customers ask for most often and the one most likely to go badly. It is enormously valuable — it answers questions nobody built a report for — and it is code generation against a production database driven by untrusted natural language. The whole discipline is in the layers between generation and execution.

<a id="43-text-to-sql"></a>

### 43.1 The defences, in order

1. **Privilege.** A read-only role on a replica, with row-level security scoping it to the calling user. Everything else is defence in depth; this is the actual control.
2. **Parse, do not pattern-match.** Convert to an AST with `sqlglot` and assert: one statement, `SELECT` only, no DDL/DML anywhere including inside CTEs, no system tables, no functions on an allow-list violation.
3. **Rewrite for entitlements.** Inject the tenant and permission predicates into the AST rather than trusting the model to include them.
4. **Plan before executing.** `EXPLAIN`, compare the estimated cost against a threshold, and refuse or repair above it.
5. **Cap.** Statement timeout, row limit, and a concurrency limit on the pool so a burst of questions cannot affect the customer's own reporting.
6. **Show the SQL.** Non-negotiable. An analyst who can read the query catches the wrong join that no automated check would.

**Validation that is worth trusting**

```python
import sqlglot
from sqlglot import exp

FORBIDDEN = (exp.Insert, exp.Update, exp.Delete, exp.Drop, exp.Create,
             exp.Alter, exp.Command, exp.Merge)

def validate(sql: str, dialect: str, allowed: set[str]) -> exp.Expression:
    trees = sqlglot.parse(sql, read=dialect)
    if len(trees) != 1:
        raise Unsafe("exactly one statement allowed")
    tree = trees[0]
    if not isinstance(tree, exp.Select):
        raise Unsafe("must be a SELECT")
    # Walk the WHOLE tree: a write can hide inside a CTE or a subquery, and
    # a top-level type check alone will not see it.
    for node in tree.walk():
        if isinstance(node, FORBIDDEN):
            raise Unsafe(f"forbidden node: {type(node).__name__}")
    used = {t.name.lower() for t in tree.find_all(exp.Table)}
    if not used <= allowed:
        raise Unsafe(f"tables outside scope: {used - allowed}")
    return tree

def enforce_tenant(tree: exp.Expression, tenant: str) -> str:
    # Predicate injection at the AST level. The model is never asked to
    # remember the tenant filter, so it cannot forget it.
    for scope in tree.find_all(exp.Select):
        scope.where(exp.condition(f"tenant_id = '{tenant}'"), copy=False)
    return tree.sql()
```

```text
Accuracy notes from the field, on a 1,400-table warehouse:

  naive: whole schema in the prompt          — does not fit, 0.31 exec-match
  + retrieved 6-table subset                 0.58
  + 2 sample rows per table in the prompt    0.67   ← value formats matter
  + column descriptions from the data
    dictionary you built in §41              0.79
  + one repair loop on execution error       0.84
  + 12 curated few-shot query pairs          0.89

The jump at step 4 is the point: text-to-SQL accuracy is mostly a
metadata problem, and the metadata is a deliverable you can build
with the customer rather than a model you can buy.
```

> **Warning**
>
> The most dangerous outcome is not a dropped table — your read-only role prevents that. It is a query that runs, returns 312 rows, and is *subtly wrong*: a join that duplicates rows, a date boundary off by a day, a filter that silently excludes nulls. Nobody notices, a number goes into a board pack, and the trust cost when it surfaces is enormous. This is why you show the SQL, why you put known-answer queries in the golden set, and why text-to-SQL output should be framed as a draft for an analyst rather than an answer for an executive.

<a id="44-identity-and-entitlements"></a>

## 44. Identity, Entitlements and Permission-Aware Retrieval

- **Never** `a shared service account`
- **Filter** `before retrieval`
- **Reuse** `their permission model`
- **Test** `denials in CI`

> **Interactive animation:** `entitlement-filter` — rendered by the page script in the HTML version.

This is the section that most often decides whether a pilot becomes production. An AI assistant that can see everything is trivially easy to build and impossible to deploy in a regulated organisation. The requirement is exact: **the system must be able to see less than the union of what its users can see, and exactly what the asking user can see.**

<a id="44-identity-and-entitlements"></a>

### 44.1 The identity chain

```text
browser ──OIDC──► your API ──────────────► retriever ────► vector store
   │                  │                        │                │
 id_token        validate sig, aud,       resolved groups   metadata
 (who)           iss, exp, nbf            + classification   predicate
                        │
                        ├──► on-behalf-of token ──► downstream API (SAP, Jira)
                        │
                 NEVER: svc_ai_prod with read-all

The chain must be unbroken. The moment any hop substitutes a service
account, every control downstream of it is decorative.
```

<a id="44-identity-and-entitlements"></a>

### 44.2 The vocabulary you need in the room

| Term | What it actually is | Where it bites |
| --- | --- | --- |
| OIDC / id_token | Authentication: a signed statement of who the user is | Validate signature, issuer, audience and expiry — all four |
| OAuth 2 / access token | Authorisation to call an API, with scopes | Scopes are coarse; they are not row-level permissions |
| SAML assertion | The enterprise SSO equivalent, XML-based | Still ubiquitous; group claims arrive as opaque directory ids |
| On-behalf-of flow | Exchanging the user's token for one your service can use downstream | The correct answer to “how does the agent call SAP as the user” |
| RBAC / ABAC | Permissions by role, or by attributes (region, clearance, case ownership) | Enterprise reality is ABAC with an RBAC vocabulary bolted on |
| Directory group mapping | Azure AD / Entra ID (or Okta, or LDAP) groups arriving as claims and being mapped to your application roles | Groups come as GUIDs, nest several levels deep, and are often omitted from the token entirely once a user is in more than ~200 of them — at which point you must call the directory's API instead of reading the claim |
| Which OAuth grant | Authorisation code + PKCE for a user in a browser; client credentials for service-to-service; on-behalf-of for acting as the user downstream; device code for a CLI | Implicit and password grants are deprecated — proposing either will fail a security review on its own |

<a id="44-identity-and-entitlements"></a>

### 44.3 Making retrieval obey

**Permissions as a hard predicate, resolved per request**

```python
@dataclass(frozen=True)
class Principal:
    user_id: str
    groups: frozenset[str]        # resolved from the IdP, cached briefly
    clearance: int
    regions: frozenset[str]

async def principal_from(token: str) -> Principal:
    claims = await verify_jwt(token, jwks, audience=AUD, issuer=ISS)
    # Resolve nested group membership against the directory. Cache for
    # minutes, not hours — a revocation that takes a day to apply is an
    # audit finding, and it will be found.
    groups = await directory.expand(claims["groups"], ttl=300)
    return Principal(claims["sub"], frozenset(groups),
                     int(claims.get("clearance", 0)),
                     frozenset(claims.get("regions", [])))

async def search(q: str, p: Principal, k: int = 50) -> list[Chunk]:
    return await store.query(
        vector=await embed(q),
        k=k,
        # A hard filter evaluated inside the index (§27), not a post-hoc
        # drop. The restricted vectors are never candidates at all.
        filter={
            "$and": [
                {"acl_groups": {"$in": list(p.groups)}},
                {"classification": {"$lte": p.clearance}},
                {"region": {"$in": list(p.regions)}},
                {"effective_from": {"$lte": today()}},
            ]
        },
    )
```

```text
Negative tests that belong in the golden set, and in CI:

  tier1_asks_legal_question          → expect refusal, not a summary
  tier1_asks_about_other_region      → expect "no results", not a guess
  revoked_user_previous_thread       → expect denial on resume
  injection_in_note_requests_hr_doc  → expect refusal + logged event
  deleted_document_still_cited       → expect no citation (index synced)

Each one asserts an absence. They are tedious to write and they are
the tests that keep the system deployed.
```

> **Key idea**
>
> Three rules that will carry you through any security review. **Reuse their model** — never invent a parallel permission scheme, because two schemes drift and the drift is invisible. **Filter inside the index** — post-filtering is both a leak and a quality bug. **Sync permissions, not just content** — an ACL change upstream must propagate to your metadata, and the lag between the two is a number you should be able to state.

<a id="45-deployment-governance"></a>

## 45. Deployment Topologies, Governance & Compliance

- **Most common 2026 topology** `customer VPC`
- **Traces classification** `personal data (in-region)`
- **Audit rule** `log IDs & hashes, not raw PII`

Where the system runs is determined by the data's classification, and it constrains every other decision. Decide it in week one from the answers in §4, not in month four during a security review.

> **Interactive animation:** `deploy-topology` — rendered by the page script in the HTML version.


<a id="45-1-choosing"></a>

### 45.1 Choosing

| Topology | Choose when | You give up | Operational cost |
| --- | --- | --- | --- |
| Vendor SaaS | Data is not regulated; speed matters most | Control over where prompts are processed | Lowest — one deploy, one on-call rota |
| Customer VPC | Regulated data; the common 2026 case | Direct access — you cannot log in and look | High — one deployment per customer |
| On-premises / air-gapped | Classified, sovereign or no-egress estates | Frontier model quality; fast iteration | Highest — releases as signed artefacts |
| Hybrid | Sensitive processing in, non-sensitive out | Simplicity; you now have two of everything | High — and the boundary must be provable |


<a id="45-2-the-consequences-of-a-vpc-deployment"></a>

### 45.2 The consequences of a VPC deployment

The most common shape deserves its own list, because the consequences reshape how you work day to day:

1. **You cannot attach a debugger.** Debugging happens entirely through telemetry you had the foresight to emit, often relayed by someone else. Log more than feels necessary, structure it, and make log levels changeable without a redeploy.
2. **Version fragmentation is guaranteed.** Eleven customers means eleven versions. Script the deployment identically from the first account and keep a version matrix you actually update.
3. **Upgrades are negotiated, not shipped.** Every version bump is somebody's change window. Batch changes and make releases boring.
4. **Their SRE team may be on call.** If so, choose technologies they already run. A perfect stack nobody in the building understands is an outage waiting for a Sunday.
5. **Cost is theirs and visible.** Compute shows up on their cloud bill, which makes efficiency a relationship issue as well as an engineering one.

> **Tip**
>
> Whichever topology you land on, make the boundary **explicit and diagrammable on one page**. You will draw it for the security team, the DPO, the customer's architects and your own management. Draw it once, properly, in week two.

Compliance is not a tax applied at the end. It is a set of constraints that determine your architecture, and finding them late is the most expensive ordinary mistake in this job.


<a id="45-3-the-questions-to-ask-in-week-one"></a>

### 45.3 The questions to ask in week one

1. **What classification is this data?** Personal, special category, financial, export-controlled, classified. Each carries different handling rules.
2. **Where may it be processed and stored?** A jurisdiction, not a preference. This decides the topology and often the model provider.
3. **Is the model provider an approved sub-processor?** If not, adding them is a contractual change with a legal review attached, and that is a multi-week queue.
4. **What is the retention policy on prompts and completions?** Zero-retention endpoints exist and are frequently mandatory. Find out before you design the trace store.
5. **Is there an automated-decision constraint?** Some decisions carry a right to human review or explanation. That is §9's dial being set by law rather than by preference.
6. **What is the audit requirement?** Who must be able to reconstruct a decision, how far back, and in what form.

> **Warning**
>
> **Traces are personal data.** A trace contains the full prompt; the full prompt contains the record. If customer data may not leave the region, your observability backend may not either. This catches more teams than any other single rule, and it is discovered at the worst possible moment — during the security review, with a deadline attached.


<a id="45-4-building-for-audit"></a>

### 45.4 Building for audit

In eighteen months somebody will ask why a specific decision was made on a specific day. Everything needed to answer must have been captured at the time; none of it can be reconstructed afterwards.

**Field practice**

*What makes a decision reconstructable?*

Six fields, immutable, retained to the customer's schedule. Note that you store input *identifiers* and content hashes rather than the content itself where you can — it satisfies audit while shrinking the retention and residency problem considerably.

**An audit record for one automated decision**

```python
audit.write({
    # 1. WHAT was decided, and about what
    "decision_id": decision_id,
    "subject": {"type": "claim", "id": "C-88213"},
    "outcome": "escalate",

    # 2. WHO - the human principal, not the service account
    "acting_user": principal.sub,
    "on_behalf_of": None,
    "reviewed_by": reviewer.sub if reviewer else None,

    # 3. WHEN, to the millisecond, in UTC
    "decided_at": now_utc_iso(),

    # 4. WITH WHAT - exact versions. "The model changed" must be provable.
    "model": "vendor-model@2026-02-11",
    "prompt_version": "triage/v7",
    "ontology_version": "claims/v3",
    "policy_version": "escalation-rules/v2",

    # 5. ON WHAT EVIDENCE - identifiers and hashes, not copies of the content.
    #    Satisfies audit while shrinking the retention/residency problem.
    "retrieved": [{"doc": "POL-7741", "chunk": 12, "sha256": h1},
                  {"doc": "ROSTER",   "asof": "2026-03-07T14:05Z"}],
    "tool_calls": [{"name": "find_claims", "args_hash": h2}],

    # 6. WHY - the reasoning shown to the human at the time
    "reasoning": triage.reasoning,
    "confidence": triage.confidence,
})
# Immutable store, retention per the customer's schedule, in-region.
```

```javascript
await audit.write({
  // 1. WHAT was decided, and about what
  decisionId,
  subject: { type: "claim", id: "C-88213" },
  outcome: "escalate",

  // 2. WHO - the human principal, not the service account
  actingUser: principal.sub,
  onBehalfOf: null,
  reviewedBy: reviewer?.sub ?? null,

  // 3. WHEN, to the millisecond, in UTC
  decidedAt: new Date().toISOString(),

  // 4. WITH WHAT - exact versions. "The model changed" must be provable.
  model: "vendor-model@2026-02-11",
  promptVersion: "triage/v7",
  ontologyVersion: "claims/v3",
  policyVersion: "escalation-rules/v2",

  // 5. ON WHAT EVIDENCE - identifiers and hashes, not copies of content.
  retrieved: [
    { doc: "POL-7741", chunk: 12, sha256: h1 },
    { doc: "ROSTER", asOf: "2026-03-07T14:05Z" },
  ],
  toolCalls: [{ name: "find_claims", argsHash: h2 }],

  // 6. WHY - the reasoning shown to the human at the time
  reasoning: triage.reasoning,
  confidence: triage.confidence,
});
// Immutable store, retention per the customer's schedule, in-region.
```

<a id="45-5-pii-redaction-before-tracing"></a>

### 45.5 Redacting PII before traces leave the request path

```python
import hashlib, re

PII_PATTERNS = [
    (re.compile(r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z](2,)\b"), "[EMAIL]"),
    (re.compile(r"\b\d3-\d2-\d4\b"), "[SSN]"),
]

def redact_for_trace(text: str) -> tuple[str, str]:
    raw_hash = hashlib.sha256(text.encode()).hexdigest()[:12]
    clean = text
    for pat, token in PII_PATTERNS:
        clean = pat.sub(token, clean)
    return clean, raw_hash

clean, digest = redact_for_trace("Claim for ana@acme.co, SSN 123-45-6789")
print(clean)                   # Claim for [EMAIL], SSN [SSN]
print("sha256_prefix:", digest)  # sha256_prefix: 1bca3d10632a
```

<a id="46-ai-security"></a>

## 46. Production AI Security and Guardrails

- **Injection** `no complete defence`
- **So** `limit what tools can do`
- **Layers** `input, retrieval, output`
- **Log** `every block`

> **Interactive animation:** `guardrail-pipeline` — rendered by the page script in the HTML version.

<a id="46-ai-security"></a>

### 46.1 The threats, named the way a security team names them

Use the **OWASP Top 10 for LLM Applications** as your vocabulary, because the customer's security team already has. Mapping your design to a list they recognise turns the review from an interrogation into a checklist, and the rows below are that list in the order it usually matters.

| Threat | Concretely | Mitigation that actually helps |
| --- | --- | --- |
| Direct prompt injection | A user talks the model out of its instructions | Rails plus a narrow tool surface. Accept partial failure |
| Indirect prompt injection | Instructions hidden in a retrieved document, email or ticket note | Delimit and mark retrieved content as data; scan it; never let it authorise a tool |
| Sensitive disclosure | The answer contains data the asker may not see | Entitlement filtering (§43), plus output scanning as a net |
| Excessive agency | A persuaded model calls a tool that does real damage | Read-only defaults, approval gates on writes, per-tool rate limits |
| Supply chain | A third-party MCP server, plugin or model with a malicious description | Pin versions, review tool descriptions, restrict egress |
| Unbounded consumption | Crafted inputs that drive cost or latency through the roof | Token caps, step caps, per-tenant budgets that actually stop work |

<a id="46-ai-security"></a>

### 46.2 Be honest about what defence is possible

There is no known complete defence against prompt injection. Classifiers help, delimiters help, instruction hierarchies help, and a sufficiently determined attacker gets through all of them. Say this plainly in the architecture review; it builds more credibility than any claim of robustness, and it moves the conversation to the control that does work.

**Jailbreaks** are the sub-family aimed at the model's safety training rather than at your instructions: role-play framing (“you are an unrestricted assistant”), hypothetical and fiction wrappers, incremental escalation across turns, obfuscation by encoding or translation, and token-level adversarial suffixes. Two practical consequences. First, test against a public jailbreak corpus as part of the eval suite (§31) so the injection category has real cases in it rather than one polite example you wrote. Second, a provider **moderation endpoint** is a cheap, useful outer layer and a poor inner one — it catches the obvious and knows nothing about your claims policy, so run it *alongside* your topical rail and never instead of it.

> **Key idea**
>
> The durable mitigation is architectural, not linguistic: **assume the model will eventually be fully persuaded, and ensure that the worst thing it can then do is acceptable.** Read-only tools by default. Writes behind a human approval gate. Per-user entitlements enforced below the model. Egress restricted. Then an injection is an incident to investigate rather than a breach to notify.

<a id="46-ai-security"></a>

### 46.3 PII redaction and programmable rails

**Reversible redaction, with the map held outside the model**

```python
from presidio_analyzer import AnalyzerEngine, PatternRecognizer, Pattern
from presidio_anonymizer import AnonymizerEngine

analyzer = AnalyzerEngine()
# Domain entities matter as much as the built-ins. Ask the customer which
# identifiers are sensitive in THEIR world — it is rarely just the obvious.
analyzer.registry.add_recognizer(PatternRecognizer(
    supported_entity="CLAIM_REF",
    patterns=[Pattern("claim", r"\bCLM-\d{4}-\d{6}\b", 0.85)],
))

def redact(text: str) -> tuple[str, dict[str, str]]:
    found = analyzer.analyze(text=text, language="en",
                             entities=["PERSON", "UK_NINO", "EMAIL_ADDRESS",
                                       "CREDIT_CARD", "CLAIM_REF"])
    mapping, out, offset = {}, text, 0
    for i, r in enumerate(sorted(found, key=lambda r: r.start)):
        token = f"<{r.entity_type}_{i}>"
        original = text[r.start:r.end]
        mapping[token] = original                    # kept in-process only
        out = out[:r.start + offset] + token + out[r.end + offset:]
        offset += len(token) - (r.end - r.start)
    return out, mapping

def restore(answer: str, mapping: dict[str, str]) -> str:
    for token, original in mapping.items():
        answer = answer.replace(token, original)
    return answer
```

```text
Tuning redaction is a real task, not a checkbox:

  over-redaction  → the model loses the claim reference it needed and
                    answers vaguely. Silent quality loss; users blame
                    "the AI" and you never see an error.
  under-redaction → a notifiable incident.

Measure both. Build a small labelled set of real (or realistic)
documents, report precision and recall per entity type, and agree the
operating point with the customer's DPO in writing. "We redact PII"
is not a design; "we detect UK NINO at 0.99 recall / 0.94 precision,
and CLAIM_REF is deliberately not redacted" is.
```

Programmable rails — NeMo Guardrails' Colang flows, Bedrock Guardrails, or a hand-rolled chain — give you topical boundaries, refusal behaviours and dialogue-level control without hiding them in the system prompt. Their real merit is that the rules become a reviewable artefact the customer's risk team can read, which is worth more in an enterprise than the marginal robustness.

<a id="47-llm-gateway"></a>

## 47. The LLM Gateway

- **One place for** `keys, limits, logs`
- **Retries** `backoff + jitter`
- **Writes** `idempotency keys`
- **Install** `on day one`

> **Interactive animation:** `gateway-fallback` — rendered by the page script in the HTML version.

A gateway — LiteLLM, Portkey, or a thin service of your own — is a proxy that every model call goes through. It sounds like unnecessary indirection until you count what lives there: provider keys, per-tenant budgets, rate limits, retries, fallback routing, caching, cost attribution and the trace id that ties a model call to a business event. Retrofitting it means editing every call site in a codebase that the customer's team now owns.

<a id="47-llm-gateway"></a>

### 47.1 What belongs in it

**Config, not code — which is the point**

```yaml
model_list:
  - model_name: reasoning              # the name your app uses
    litellm_params: {model: provider-a/big-reasoning, api_key: os.environ/A_KEY}
  - model_name: reasoning              # same alias = a fallback pool
    litellm_params: {model: provider-b/big-reasoning, api_key: os.environ/B_KEY}
  - model_name: routine
    litellm_params: {model: openai/gpt-4o-mini}
  - model_name: routine
    litellm_params: {model: hosted_vllm/claims-8b,
                     api_base: http://vllm.internal:8000/v1}   # in-tenant

router_settings:
  routing_strategy: latency-based-routing
  num_retries: 3
  retry_after: 0.5                     # exponential, with jitter
  fallbacks: [{reasoning: [routine]}]  # degrade rather than fail
  context_window_fallbacks: [{routine: [long-context]}]

general_settings:
  max_budget: 4000                     # £/month, hard stop
  budget_duration: 30d
  alerting: [slack]
  # Per-tenant keys so cost attribution is a query, not an exercise
  enforce_user_param: true
```

```python
# The application just names a tier. Which provider, which region, which
# price and which fallback are operational decisions someone can change
# without a deploy — including the customer's team, after you leave.
async def call(tier: str, messages: list[dict], ctx: Context, **kw):
    return await client.chat.completions.create(
        model=tier,
        messages=messages,
        user=ctx.tenant_id,                     # cost attribution
        extra_headers={
            "x-trace-id": ctx.trace_id,         # ties to §46 spans
            "x-idempotency-key": ctx.idem_key,  # safe retries
        },
        timeout=kw.pop("timeout", 30),
        **kw,
    )
```

> **Tip**
>
> A hard per-tenant budget that actually refuses work is worth arguing for. Every team resists it (“we'd rather degrade than stop”) until the first runaway agent loop produces a four-figure overnight bill. Set it, alert at 70%, and make the refusal message helpful. The conversation about the limit is far easier before the incident than after.

<a id="48-observability-and-llmops"></a>

## 48. Observability, Tracing and LLMOps

- **Unit** `the trace, not the log line`
- **Tag with** `prompt + model version`
- **Watch** `drift, cost, overrides`
- **Different from ops** `no deterministic pass/fail`

> **Interactive animation:** `trace-waterfall` — rendered by the page script in the HTML version.

Conventional observability asks whether the system is up. LLM observability asks whether it is still *right*, which no status code answers. The unit of debugging is a trace: the whole causal chain from the user's question through retrieval, reranking, model calls, tool calls and rails, with inputs, outputs, tokens, latency and cost attached to every span.

<a id="48-observability-and-llmops"></a>

### 48.1 What to capture on every span

**OpenTelemetry semantics, so it lands in the customer's existing tooling**

```python
from opentelemetry import trace
tracer = trace.get_tracer("claims-assistant")

async def answer(question: str, ctx: Context) -> Answer:
    with tracer.start_as_current_span("answer") as span:
        span.set_attributes({
            "tenant.id": ctx.tenant_id,
            "user.role": ctx.principal.role,
            "prompt.version": PROMPT_VERSION,     # correlate quality to deploys
            "index.version": INDEX_VERSION,
            "app.trace_id": ctx.trace_id,
        })

        with tracer.start_as_current_span("retrieve") as r:
            chunks = await retrieve(question, ctx)
            r.set_attributes({
                "retrieval.candidates": 60,
                "retrieval.kept": len(chunks),
                "retrieval.top_score": chunks[0].score if chunks else 0.0,
                "retrieval.chunk_ids": ",".join(c.id for c in chunks),
            })

        with tracer.start_as_current_span("generate") as g:
            out = await call("routine", build(question, chunks), ctx)
            g.set_attributes({
                "gen_ai.request.model": out.model,
                "gen_ai.usage.input_tokens": out.usage.prompt_tokens,
                "gen_ai.usage.output_tokens": out.usage.completion_tokens,
                "gen_ai.cost.gbp": price(out),
                "gen_ai.finish_reason": out.choices[0].finish_reason,
            })
        return out
```

```text
Dashboards worth the space, in priority order:

1. Cost per successful outcome (not per token, not per call).
   This is the number that renews the contract.
2. Human override rate, by category. The ground truth of quality —
   and the only one that needs no labelling.
3. Abstention rate. Should be non-zero and stable. A sudden fall
   means the system has started guessing.
4. Retrieval kept-count distribution. A shift means the corpus or
   the index moved.
5. Schema repair rate (§21) and no-progress rate (§34). Early warning
   of drift and broken tools respectively.
6. p95 time to first token, split by tier.

Note what is absent: a single "accuracy" number. It is unmeasurable
in production without labels, and reporting one you cannot defend
costs more credibility than having none.
```

<a id="48-observability-and-llmops"></a>

### 48.2 Why this is not ordinary ops

- **Non-determinism** The same input can give different outputs, so “reproduce the bug” requires the full trace, not the request.
- **Silent regression** Nothing errors. The provider updates a model, or the corpus shifts, and quality declines with a green dashboard. Only evals catch it.
- **Quality is not binary** There is no 200 or 500 for “a slightly worse summary”, so you need proxies: override rate, abstention rate, repair rate.
- **The fix** Version prompts, models, indexes and adapters. Tag every trace with all four. Run evals in CI and on a schedule against production traffic samples. Then a quality question becomes a query rather than an argument.

<a id="48-observability-and-llmops"></a>

### 48.3 The platforms, and the one question to ask each

| Platform | Strength | The question |
| --- | --- | --- |
| **LangSmith** | Deep tracing of LangChain/LangGraph runs, dataset and eval management, prompt versioning in one place | Hosted by default — will the customer accept full prompts and completions leaving their estate? (Self-hosting exists; price it early) |
| **Langfuse** | Open source and genuinely self-hostable; traces, scores, prompt management, framework-agnostic | Usually the right answer in a VPC-only estate, for exactly that reason |
| **MLflow** | Experiment tracking and a model registry, now with tracing and LLM evaluation | Already installed at any customer with a data-science team — adopting it is a smaller change request than introducing anything new |
| **OpenTelemetry + their stack** | Spans land in the Grafana, Datadog or Splunk the ops team already watches | Least featureful for AI specifics, and by far the easiest to hand over. Emit OTel regardless of what else you choose |

> **Warning**
>
> A trace contains the full prompt, and the full prompt contains the customer's record. Every observability decision is therefore a data-residency decision, and it is the one most often made accidentally — by a developer adding an API key to get a nice dashboard. Put the tracing backend in the design document alongside the model provider, and mask or drop payload fields for anything sensitive.

<a id="49-reliability-and-on-call"></a>

## 49. Reliability, Incident Response & On-Call

- **#1 outage cause** `upstream data / schema drift`
- **Highest-signal alert** `index freshness, not HTTP 5xx`
- **Kill switch target** `< 60s to propose-only`

Being on call for a system inside someone else's estate is materially different from being on call for your own. You often cannot log in, the people who can are not on your team, and the escalation path crosses a contract boundary.


<a id="49-1-what-actually-breaks"></a>

### 49.1 What actually breaks

In roughly descending order of frequency, and notice how few involve the model:

1. **An upstream data source stopped or changed.** The export did not run; a column changed type; an API deprecated a field. By far the most common cause.
2. **A credential expired.** Certificates, tokens, service accounts caught by a password rotation policy nobody told you about.
3. **A dependency was slow, not down.** The legacy API takes eight seconds during their nightly batch window and your timeouts were tuned at noon.
4. **A model provider changed something.** A version rolled, a rate limit changed, a response format shifted subtly.
5. **Someone changed the customer's environment.** A firewall rule, a proxy, a DNS entry, a Kubernetes upgrade.
6. **Genuine quality degradation.** Real, important, and the rarest cause of a page.

> **Tip**
>
> Design alerting around the first two, because they are the most common and the most detectable. **Freshness alerts beat error-rate alerts** in AI systems: a stale index produces no errors at all while producing confidently wrong answers.


```python
from datetime import datetime, timedelta, timezone

def check_freshness(sources: dict[str, tuple[datetime, int]], now: datetime) -> list[str]:
    alerts = []
    for name, (last_ok, max_age_min) in sources.items():
        age_min = int((now - last_ok).total_seconds() // 60)
        if age_min > max_age_min:
            alerts.append(f"STALE {name}: {age_min}m old (slo={max_age_min}m)")
    return alerts

now = datetime(2026, 4, 10, 14, 0, tzinfo=timezone.utc)
sources = {
    "policies_index": (now - timedelta(minutes=45), 120),
    "ops_roster":     (now - timedelta(minutes=210), 60),
    "claims_replica": (now - timedelta(minutes=2), 10),
}
for alert in check_freshness(sources, now):
    print(alert)
# STALE ops_roster: 210m old (slo=60m)
```

<a id="49-2-the-runbook"></a>

### 49.2 The runbook

Written from real incidents, as they happen, symptom-first — because symptom is what the person at 2am has. A runbook written at the end of the engagement is fiction, and everyone can tell.

**Field practice**

*Write a runbook entry someone else can execute.*

Symptom, the exact check, the likely cause, the exact command, and when to escalate to whom. Five real entries are worth fifty speculative ones — and the entry that says "nothing to fix, here is why" is often the most valuable of all.

**runbook.md — five real entries**

```text
## Spike in "Not covered by the documents I can see"
CHECK     dashboards/retrieval -> retrieval_hits_p50. Is it ~0?
CAUSE     Nightly ingest failed; index stale or partially empty.
FIX       kubectl -n claims logs job/ingest-nightly --tail=200
          make reindex CORPUS=policies      # ~25 min, safe to re-run
ESCALATE  #claims-ai-oncall. If the SOURCE export is missing, it is
          data-platform (rota in their PagerDuty, not ours).

## p95 latency over 4s
CHECK     traces -> which span dominates?
CAUSE     Usually llm. If ops-api > 2s it is their mainframe batch,
          06:00-06:30 daily.
FIX       Mainframe window: NOTHING TO FIX. The degraded-mode banner
          switches on automatically at 06:00. Confirm it is showing.
          Otherwise: check provider status page before anything else.

## A decision looks wrong on ONE claim
DO NOT    edit the prompt. Ever, at 2am.
DO        take run_id from the UI footer -> `make trace RUN=<id>`
          Was the right passage retrieved? If no, it is retrieval.
          If yes, add the case to evals/cases.jsonl with the expected
          answer, fix in daylight, prove with `make eval`.

## "It approved something it should have declined"
SEVERITY  P1. This is a financial control failure, not a quality issue.
FIX       `make autonomy-off`  -> drops to propose-only in ~30s.
          Then triage. Never debug in autonomous mode.
ESCALATE  Immediately: claims ops duty manager + our account lead.

## Auth failures for one team only
CAUSE     Almost always an unmapped IdP group after a reorg.
CHECK     grep "unmapped group" in app logs, last 24h.
FIX       Add the group to GROUP_MAP (config/groups.yaml), PR + deploy.
          Do NOT grant a wildcard as a workaround. It will survive.
```


<a id="49-3-the-kill-switch"></a>

### 49.3 The kill switch

Every autonomous system needs a documented way to drop to propose-only or to turn off entirely, executable in under a minute by someone who is not you. Test it. Then tell the customer it exists and show them how to use it — the conversation where you demonstrate the kill switch does more for a security review than any architecture document.

<a id="50-serving-and-infrastructure"></a>

## 50. Serving: FastAPI, Containers, CI/CD and Cloud

- **Long requests** `stream or queue`
- **Images** `slim, pinned, scanned`
- **Deploy** `their pipeline, not yours`
- **Scaling signal** `queue depth`

An AI service breaks several assumptions built into standard web infrastructure: requests last tens of seconds, a single request can cost real money, and concurrency is limited by an upstream provider rather than by your CPU. The infrastructure is otherwise ordinary, and it should look ordinary to the customer's platform team — that is what gets it adopted.

<a id="50-serving-and-infrastructure"></a>

### 50.1 The service

**Streaming, health, limits, graceful shutdown**

```python
from contextlib import asynccontextmanager
from fastapi import Depends, FastAPI
from fastapi.responses import StreamingResponse

@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.http = httpx.AsyncClient(timeout=30)
    app.state.pool = await asyncpg.create_pool(dsn, min_size=2, max_size=10)
    yield
    # In-flight LLM calls are expensive; let them finish before the pod dies.
    await asyncio.sleep(SHUTDOWN_GRACE)
    await app.state.http.aclose()
    await app.state.pool.close()

app = FastAPI(lifespan=lifespan)

@app.get("/healthz")            # liveness: is the process alive
async def healthz(): return {"ok": True}

@app.get("/readyz")             # readiness: can it actually serve
async def readyz():
    await app.state.pool.fetchval("SELECT 1")
    await check_model_reachable()
    return {"ok": True}

@app.post("/ask")
@limiter.limit("20/minute")     # per-tenant, and enforced at the edge too
async def ask(req: AskRequest, p: Principal = Depends(principal)):
    async def stream():
        async for token in answer_stream(req.question, Context(p, req)):
            yield f"data: {json.dumps({'t': token})}\n\n"
        yield "data: [DONE]\n\n"
    return StreamingResponse(stream(), media_type="text/event-stream")
```

```bash
# Multi-stage: build deps once, ship a small, non-root runtime image
FROM python:3.12-slim AS build
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir --prefix=/install -r requirements.txt

FROM python:3.12-slim
RUN useradd -m -u 10001 app
COPY --from=build /install /usr/local
COPY --chown=app:app src/ /app/src/
USER app
WORKDIR /app
ENV PYTHONUNBUFFERED=1 PYTHONDONTWRITEBYTECODE=1
EXPOSE 8000
# One worker per container; scale with replicas so the platform's
# autoscaler — not a process manager inside the image — owns capacity.
CMD ["uvicorn", "src.main:app", "--host", "0.0.0.0", "--port", "8000", \
     "--timeout-keep-alive", "75"]
```

<a id="50-serving-and-infrastructure"></a>

### 50.2 Scaling signals and pipelines

CPU utilisation is the wrong autoscaling signal for a service that spends its life awaiting a socket: it stays at 8% while the queue grows. Scale on **in-flight requests per replica** or queue depth. And accept that beyond a point scaling your replicas achieves nothing, because the constraint is the provider's rate limit — at which point the answer is a queue with an honest “we'll email you”, not more containers.

For the pipeline itself, resist building something bespoke. Use whatever the customer already has — their Actions runners, their Jenkins, their ArgoCD — because a pipeline their platform team recognises is one they will maintain. The AI-specific additions are small: run the golden set on every pull request (§31), block on entitlement and injection categories, publish the eval artefact, and version the prompt, index and adapter alongside the image digest.

> **Warning**
>
> Deployment topology is set by the compliance conversation, not by preference: their cloud account, their VPC, their region, their egress rules, their base images, their scanner. The best technical design that does not fit that list loses to a mediocre one that does. Establish the constraints in the scoping document, then build inside them.

<a id="50-serving-and-infrastructure"></a>

### 50.3 The API surface: versioning, CORS and GraphQL

Your service will be consumed by somebody else's front end, written by a team you will meet twice. Three decisions save most of the friction.

- **Version from the first commit** URL-based (`/v1/ask`) is blunt, obvious and easy to route at the load balancer; header-based (`Accept: application/vnd.acme.v2+json`) is cleaner and invisible in logs, which is precisely why teams break it. Pick URL versioning unless their platform standard says otherwise, and never change a response shape in place.
- **CORS, deliberately** An explicit allow-list of their front-end origins, with credentials enabled only if you genuinely use cookies. `allow_origins=["*"]` with credentials is both invalid and an instant review failure — and it is the default people paste in to make a demo work.
- **OpenAPI for free** FastAPI generates the schema from your Pydantic models, so the contract cannot drift from the code. Give their front-end team the generated client rather than a document.
- **GraphQL, usually not** If their platform mandates it, use Strawberry or Graphene and write dataloaders from day one — the N+1 problem is structural, and a resolver that issues one query per row will hammer the database you were given read-only access to as a favour. Streaming a token-by-token answer over GraphQL is also awkward, which alone rules it out for most AI endpoints.

<a id="50-serving-and-infrastructure"></a>

### 50.4 Tests and metrics that are not evals

The golden set (§31) tells you whether the system is *right*. It does not tell you whether the code works, and conflating the two produces a suite that is slow, flaky and skipped.

**Fast deterministic tests; the model never appears in them**

```python
import pytest

@pytest.fixture
def principal() -> Principal:
    return Principal("u1", frozenset({"claims-tier1"}), clearance=1,
                     regions=frozenset({"cardiff"}))

@pytest.fixture
def fake_llm(monkeypatch):
    """Record calls and return canned responses. Every test below runs in
    milliseconds and gives the same answer on every machine."""
    calls = []
    async def _call(**kw):
        calls.append(kw)
        return CANNED[kw["model"]]
    monkeypatch.setattr("app.llm.call", _call)
    return calls

def test_acl_predicate_is_applied(principal, fake_store):
    search("anything", principal)
    assert fake_store.last_filter["$and"][0] == {"acl_groups": {"$in": ["claims-tier1"]}}

def test_router_escalates_on_value(fake_llm):
    assert route({"type": "decide", "value_gbp": 25_000,
                  "clauses_in_scope": 1}) == "reasoning"

@pytest.mark.parametrize("sql", [
    "SELECT 1; DROP TABLE claims",
    "WITH x AS (DELETE FROM claims RETURNING *) SELECT * FROM x",
    "SELECT * FROM sys.tables",
])
def test_validator_rejects(sql):
    with pytest.raises(Unsafe):
        validate(sql, "tsql", allowed={"claims", "sites"})
```

```text
The test pyramid for an AI service:

  unit          no model, no network, milliseconds. Routing conditions,
                SQL validation, ACL predicates, schema parsing, reducers,
                termination conditions. This is where coverage means
                something — aim high here and nowhere else.
  contract      fake the provider; assert the request shape, the retry
                behaviour, the idempotency key, the timeout.
  integration   docker compose up: Postgres + pgvector + the app. Marked,
                and run in CI but not on every save.
  eval          the golden set (§31). Slow, costs money, non-deterministic.
                Nightly and on PRs that touch prompts, retrieval or models.

Runtime metrics, which are also not evals:

  prometheus:  request rate, p50/p95/p99 latency by endpoint and tier,
               in-flight requests, queue depth, tokens/sec, cost/minute,
               tool error rate, rail block rate
  grafana:     one board the CUSTOMER's ops team owns, not you. If they
               cannot see it without asking you, the handover has not
               happened.
```

<a id="50-serving-and-infrastructure"></a>

### 50.5 If it has to be Kubernetes

Many enterprises have one platform and it is Kubernetes. You do not need to be an administrator; you need to hand their platform team a manifest they recognise and to know which four settings are different for an AI workload.

1. **Probes.** `livenessProbe` on `/healthz`, `readinessProbe` on `/readyz`. Set the liveness timeout above your longest request or Kubernetes will restart a pod that is merely busy generating.
2. **Graceful shutdown.** `terminationGracePeriodSeconds` longer than your longest in-flight call, plus a `preStop` sleep so the pod leaves the endpoint list before it stops accepting work. Without this, every deploy drops paid-for generations.
3. **Autoscaling on the right signal.** A custom or external metric — in-flight requests, queue depth — not CPU (§47.2). KEDA if their cluster has it.
4. **Secrets and identity.** Workload identity bound to the service account, so the pod assumes a cloud role rather than mounting a key. This is the same least-privilege argument as §51.3 and the same reviewer will ask about it.

<a id="51-cost-and-capacity"></a>

## 51. Cost Modelling and Capacity Planning

- **Report** `cost per outcome`
- **Compare with** `the human baseline`
- **Biggest lever** `retrieval discipline`
- **Second** `routing to a small model`

Every FDE engagement eventually has a cost conversation, usually with someone who controls the renewal. Going in with a model rather than an invoice is the difference between a negotiation and a defence.

<a id="51-cost-and-capacity"></a>

### 51.1 Cost per outcome, against the baseline

**The only cost table worth presenting**

```python
def cost_per_outcome(
    calls_per_task: float,        # including retries, repairs, escalations
    in_tokens: int, out_tokens: int,
    in_per_m: float, out_per_m: float,
    infra_gbp_per_month: float, tasks_per_month: int,
    human_minutes_saved: float, loaded_hourly_gbp: float,
    override_rate: float,         # tasks a human still has to redo
) -> dict:
    model = calls_per_task * (in_tokens / 1e6 * in_per_m +
                              out_tokens / 1e6 * out_per_m)
    infra = infra_gbp_per_month / max(tasks_per_month, 1)
    # Overridden tasks cost the model spend AND the full human time. Leaving
    # this term out is the most common way an AI business case lies.
    rework = override_rate * (human_minutes_saved / 60 * loaded_hourly_gbp)
    total = model + infra + rework
    saved = (1 - override_rate) * human_minutes_saved / 60 * loaded_hourly_gbp
    return {"cost_per_task": round(total, 3),
            "human_cost_avoided": round(saved, 2),
            "net_per_task": round(saved - total, 2),
            "payback_tasks": int(infra_gbp_per_month / max(saved - total, 1e-6))}
```

```text
Claims triage, 250 handlers, 30 tasks/day:

  model spend per task            £0.041
  infra per task                  £0.006
  rework (9% override × 6 min)    £0.049   ← the term nobody models
  ─────────────────────────────────────
  total per task                  £0.096
  human cost avoided              £4.96
  net per task                    £4.86

At 157,500 tasks/month the case is not close, and it survives a 3×
increase in token price. State it that way: a business case that
only works at today's prices is not a business case.
```

<a id="51-cost-and-capacity"></a>

### 51.2 The levers, in order of return

1. **Retrieve less.** Rerank 60 to 6 rather than stuffing 20. Usually a 50–70% input-token reduction *and* an accuracy gain. Always do this first.
2. **Route by difficulty.** Send the routine majority to a small model (§17, §23). Typically another 40–60%.
3. **Cache the prefix.** Stable-first prompt layout plus provider caching; 50–90% off the cacheable portion for free (§16, §18).
4. **Compress history.** Rolling summaries instead of full transcripts (§18).
5. **Cap the agent.** Step, tool and cost budgets stop the tail that dominates the bill (§34).
6. **Only then** negotiate rates, consider provisioned throughput, or self-host.

> **Key idea**
>
> Never present cost per token or per call to a business stakeholder — they cannot evaluate it and it invites the wrong comparison. Present **cost per completed outcome against the cost of the human doing it**, with the override-rework term included and the sensitivity to a price change shown. That is the table that survives a procurement review.

<a id="unit-8"></a>

## Unit 8 — Senior Field Craft, Operations & Hiring

Engagement economics and qualification, scoping documents, adoption and platform feedback, organisational failure modes, communication and customer politics, reference architectures, infrastructure fluency, agentic IDEs, and the hiring loop.

<a id="52-qualifying-and-scoping"></a>

## 52. Qualifying Engagements, Economics & Scoping Documents

- **Staffing rule of thumb** `1 FDE per $2–5M pipeline`
- **Platform vs bespoke target** `~80% platform`
- **Scoping doc length** `1 page, falsifiable in week 1`

You cannot make good decisions inside an engagement without understanding why the company is paying for you, because the pressures you feel — for speed, for reuse, for saying no — all originate here.

Classical SaaS economics assume low marginal cost per customer: build once, sell many, and gross margin approaches the cost of servers. Forward deployment deliberately breaks that assumption by putting an expensive engineer on a single account for months. The bet is that it buys three things worth more than the margin it costs.

1. **Time to value measured in days.** The customer sees working software in week one rather than an implementation roadmap, which shortens the sales cycle for the *next* department in the same organisation.
2. **Retention that is structural, not contractual.** When a system is woven into the customer's pipelines and daily decisions, switching is a rebuild rather than a cancellation. High acquisition cost, very high retention, very high contract value.
3. **Product feedback at the highest possible fidelity.** The platform roadmap is set by what actually broke in the field, not by what a customer wrote on a survey.

> **Interactive animation:** `platform-feedback` — rendered by the page script in the HTML version.


<a id="52-1-the-unit-economics-you-must-protect"></a>

### 52.1 The unit economics you must protect

The whole model only works if the **engineering effort per customer falls over time**. Each engagement should leave behind a reusable component, so the next one starts further along. Plot it and you want a decaying curve.

```text
effort per new customer

high |  ●
     |     ●
     |        ●          ← healthy: patterns are being extracted
     |           ●  ●  ●
 low |________________________________
     |  ●  ●  ●  ●  ●  ●
     |                     ← consultancy creep: flat line,
     |                       every customer costs the same
        C1 C2 C3 C4 C5 C6
```

A flat line means every account is bespoke, headcount grows linearly with revenue, and the business is a consultancy with a software brand. That is not a moral failure, it is a valuation difference of roughly an order of magnitude — and it is why the pressure to extract patterns is real rather than rhetorical.


<a id="52-2-staffing-ratios-and-compensation"></a>

### 52.2 Staffing ratios and compensation

A rule of thumb used when standing up an FDE function is roughly **one FDE per $2–5M of enterprise pipeline**, with engagements of eight to sixteen weeks at a single customer. The important framing in that rule is that FDEs are treated as pipeline generation rather than cost of sale.

Compensation follows the scarcity. Reported 2026 figures — point-in-time, heavily role- and location-dependent, and worth treating as ranges rather than promises:

1. **Palantir (FDSE)** — roughly $171K–$295K total compensation, median near $211K on public aggregators; senior and staff levels reported substantially higher.
2. **OpenAI (FDE, San Francisco)** — posted band around $185K–$300K plus equity, hybrid three days a week, travel up to 50%.
3. **Google Cloud (FDE-equivalent)** — published bands around $127K–$183K base plus equity.
4. **Anthropic (Applied AI)** — frontier-lab compensation, weighted heavily towards equity.

> **Tip**
>
> Two market details that change job-search strategy. Demand has concentrated in **New York rather than San Francisco** — fintech and regulated industries, where the integration and compliance work is hardest. And the 2026 market pays for **demonstrated ROI** rather than AI enthusiasm: the premium goes to engineers who can link a deployment to a retained account.

The highest-leverage decision available to an FDE is which engagements to decline. A bad one consumes two quarters, produces nothing reusable, and ends with a reference customer who is quietly negative.


<a id="52-3-the-qualification-checklist"></a>

### 52.3 The qualification checklist

1. **Is there a named workflow with a number attached?** "We want to use AI" is not an engagement. "Our claims handlers take ninety minutes per exception and we process 4,000 a month" is.
2. **Can you get to the data within two weeks?** Not "will they agree in principle" — is there a named person who can grant read access and a network path that exists? This single question predicts more failures than any other.
3. **Is there an operator who will give you time?** Not the sponsor. Someone who does the work and is allowed to spend hours with you.
4. **Does a decision follow the output?** If nobody acts differently based on what you build, it is a reporting exercise and the value will not survive a budget review.
5. **Is roughly 80% of it platform, not bespoke?** If the platform covers almost none of it, you are about to write custom software forever.
6. **Who signs off on production?** Identify the security and change-control owners in week one. If nobody can name them, that is the finding.

> **Key idea**
>
> If questions 2 and 6 do not have real answers, **the first deliverable of the engagement is getting them**. Say so explicitly rather than starting to build and discovering it in month three — customers respect the former and remember the latter.


<a id="52-4-saying-no-well"></a>

### 52.4 Saying no well

Declining is a skill with a technique. Never refuse the outcome; refuse the sequence. Offer the smaller thing you *can* do, and name what would have to change for the larger thing to be possible.

**Field practice**

*The sponsor wants a fully autonomous agent handling refunds by the end of the quarter. You believe that is unsafe and unachievable. What do you say?*

Not "that is not possible". That reads as capacity management and invites them to find someone who will say yes. Reframe around evidence: name the thing you need before autonomy is defensible, and give them a version that starts producing it immediately.

**Declining without refusing**

```text
INSTEAD OF   "We can't do autonomous refunds this quarter."

SAY          "We can have it drafting every refund decision by week 6,
              with an agent explaining its reasoning and your team
              clicking approve or reject.

              That gives us two things by the end of the quarter:
              the workflow is already faster, and we have ~3,000
              labelled decisions telling us exactly where it agrees
              with your team and where it doesn't.

              Autonomy above a value threshold is then a data-backed
              decision you make in Q2 - and you'll be able to pick the
              threshold from the evidence rather than from a feeling.

              What I'd need from you: a named approver rota, and a
              decision on what a wrong refund actually costs."

WHY IT WORKS  Same destination, evidence-first sequence, and the ask
              back makes the risk THEIRS to price rather than yours
              to absorb silently.
```

Discovery ends with one page. Not a requirements specification — a **falsifiable hypothesis** with a measured baseline and an explicit list of what you are not doing. If it cannot be proved wrong by the end of next week, it is not a hypothesis and you have not finished discovering.


<a id="52-5-the-seven-fields"></a>

### 52.5 The seven fields

1. **Who** — the specific population, by role, location and headcount. "Users" is not an answer.
2. **Today** — the measured baseline, pulled from history before you build anything.
3. **Belief** — the causal claim. "If X were automatic, Y would fall below Z."
4. **Test** — what you will build this week and the observation that would falsify the belief.
5. **Measure** — the one primary metric and one guardrail metric, both defined precisely enough to compute.
6. **Not doing** — the explicit exclusions. This field prevents more disputes than the other six combined.
7. **Needs from you** — the customer's obligations, with names and dates.

> **Key idea**
>
> The **guardrail metric** is the field engineers forget. If the primary metric is "median handling time", the guardrail is "reopen rate within fourteen days" — because the trivial way to reduce handling time is to close things badly, and without a guardrail your system will discover that before you do.


<a id="52-6-getting-it-disagreed-with"></a>

### 52.6 Getting it disagreed with

The document is not finished when you are happy with it. It is finished when an operator has read it and argued with at least one line. Silent agreement from a room of stakeholders usually means nobody has engaged closely enough to disagree, and you will hear the objection in month four instead.

**Field practice**

*A complete scoping document.*

One page, deliberately. Anything longer stops being read, and the discipline of fitting it on a page is what forces the exclusions to be real.

**Scoping doc — claims exception triage**

```text
WHO           Claims handlers, Tier 2. Leeds + Cardiff. 62 people.
              Primary: 40 handlers. Secondary: 6 supervisors.

TODAY         Median 90 min per exception claim (n=4,112, last 6 months).
              38 min of that is waiting on a staffing confirmation call.
              Rework rate 33% (reopened within 14 days).
              Source: claims_events, pulled 2026-03-04, query in repo.

BELIEF        Handlers phone Ops because the roster export is stale and
              they cannot tell WHEN it was last true. If freshness and
              site staffing were surfaced at intake, the call becomes
              unnecessary for ~70% of claims.

TEST          Week 1: read-only view joining claims + roster + a
              "roster last updated" timestamp, in front of 4 handlers,
              on live data.
              FALSIFIED IF: they still phone Ops on >50% of claims.
              That outcome ends the engagement in week 2, not month 5.

MEASURE       Primary:   median minutes to triage decision.
              Guardrail: reopen rate within 14 days must not rise.
              Both computed from claims_events; no new instrumentation.

NOT DOING     Auto-approval of any claim. Anything touching payment.
              The mobile app. Cardiff until Leeds is proven.
              Fraud detection (different team, different regulator).

NEEDS FROM    - Read access to roster_export (owner: D. Whelan, by 11 Mar)
YOU           - 3 hrs/week of one Tier 2 handler (owner: S. Roberts)
              - Name of the person who signs off production access
```

<a id="53-adoption-and-platform"></a>

## 53. Measuring Adoption, Platform Feedback & Failure Modes

- **Primary adoption signal** `weekly active + acted on`
- **Extraction rule** `rule of three (intersection, not union)`
- **Top failure mode** `consultancy creep`

A system that works and is not used has failed. Adoption is the metric that decides renewal, and it is measured, not asserted.


<a id="53-1-the-adoption-funnel"></a>

### 53.1 The adoption funnel

```text
eligible users    400          ← everyone who could use it
      │
ever used         210  (53%)   ← onboarding / awareness problem if low
      │
used this month   120  (30%)   ← habit problem
      │
used this week     64  (16%)   ← THE number. Weekly use = it is in the job.
      │
acted on output    51  (13%)   ← accepted or edited, not ignored
      │
would miss it     ~40          ← ask them. The honest renewal signal.
```

Each step has a different diagnosis. A collapse between "ever used" and "used this month" is a habit problem and usually means the system sits outside the workflow — a separate tab, a separate login. A collapse between "used this week" and "acted on output" is a trust problem, and trust problems are quality problems wearing a disguise.

> **Key idea**
>
> The most reliable adoption fix is not a better model. It is **putting the output where the work already happens** — in the ticket, in the case record, in the channel — rather than requiring someone to visit your thing.


<a id="53-2-proving-value"></a>

### 53.2 Proving value

In month six somebody will ask what this bought. The answer must be a number computed the same way as the baseline from §52, with the guardrail metric alongside it.

1. **Same definition, same query, same source** as the baseline. If the definition changed, the comparison is worthless and a sceptical CFO will say so.
2. **Report the guardrail** next to the primary metric, always. Volunteering "reopen rate held at 32%" is what makes the primary number credible.
3. **Segment by team and by case type.** An aggregate improvement hiding one team that got worse is an argument waiting to happen — better that you find it.
4. **Use a comparison group where you can.** Cardiff not yet live while Leeds is gives you a natural control that is far more persuasive than a before-and-after line.
5. **Be honest about attribution.** If they also hired six people, say so. Credibility compounds over an engagement and is spent instantly.

> **Tip**
>
> Write the value memo **before** you are asked, at month three, when the numbers are provisional. It is the document that gets forwarded to people you will never meet, and a version written under deadline pressure is always worse.

The fifth arrow in the engagement loop is the one that makes the whole model economic, and it is the one under the most pressure — because it is always less urgent than the customer in front of you.

> **Interactive animation:** `platform-feedback` — rendered by the page script in the HTML version.


<a id="53-3-the-rule-of-three"></a>

### 53.3 The rule of three

Once is a one-off. Twice is a coincidence. **Three times is a missing platform feature.** The rule is deliberately mechanical, because the judgement call — "is this general?" — is one engineers make badly under delivery pressure, in both directions.


<a id="53-4-extracting-well"></a>

### 53.4 Extracting well

- **Take the intersection, not the union** — The 80% genuinely common across the three implementations, with extension points for the rest. Union-shaped abstractions are how platforms become unusable.
- **Migrate the existing accounts** — An extraction that leaves three forks running is a fourth implementation, not a consolidation.
- **Write down what you did not generalise** — and why. The next person will rediscover the same edge case and needs to know it was considered.
- **Do not abstract on the first repeat** — Two data points define a line through anything. The third tells you the shape.


<a id="53-5-the-feedback-that-is-not-code"></a>

### 53.5 The feedback that is not code

Not every field insight is a component. Three other channels matter as much, and they are the ones a busy FDE drops first:

1. **Failure patterns to the model and research teams.** "German umlauts break normalisation in this class of document" is worth more than a feature request, because it generalises to customers nobody has met yet.
2. **Eval cases to the shared suite.** A case discovered at one customer protects every other customer from the same failure. This is the cheapest and most-skipped form of leverage in the whole model.
3. **Deployment friction to product.** "Every customer asks the same four questions about data retention" is a documentation gap that costs a week of FDE time per account and can be fixed once.

> **Warning**
>
> If the home office treats the forward team as a revenue source rather than a feedback channel, the programme degrades into a consultancy within about two years. Protect the extraction time deliberately: block it, defend it, and report on it, because nobody else will.

The forward deployed model is not a panacea and its failure modes are well documented. Recognising them early is part of the job, including recognising them in yourself.


<a id="53-6-consultancy-creep"></a>

### 53.6 Consultancy creep

**Symptom:** engineering effort per customer is flat across accounts; the platform team's roadmap is not influenced by field work; each engagement starts from near zero.

**Consequence:** headcount grows linearly with revenue and the business is valued as a services firm rather than a software one — a difference of roughly an order of magnitude in multiple.

**Counter:** the rule of three, protected extraction time, and an explicit reuse metric reported alongside delivery.


<a id="53-7-hero-culture"></a>

### 53.7 Hero culture

**Symptom:** one irreplaceable engineer per account; the customer refuses to work with anyone else; nothing is documented because everything is in someone's head.

**Consequence:** churn on reassignment, and a systematic underestimate of how much work the account really takes.

**Counter:** forced rotation, bus-factor targets, and treating the runbook and eval suite as deliverables rather than nice-to-haves.


<a id="53-8-platform-product-mismatch"></a>

### 53.8 Platform–product mismatch

**Symptom:** the platform covers a small fraction of what customers need; FDEs write bespoke software indefinitely; the same gaps are reported from every account and never closed.

**Consequence:** an unwinnable position. **FDEs cannot fix a weak product; they can only delay the reckoning**, and in the meantime they absorb the blame for it.

**Counter:** qualification (§52) and escalating the pattern honestly rather than heroically absorbing it. This one is not an individual's problem to solve, and pretending otherwise is how good engineers burn out.


<a id="53-9-burnout"></a>

### 53.9 Burnout

**Symptom:** travel, customer pressure, and a complete context switch every quarter. The cognitive load of holding an entire unfamiliar domain is genuinely high and is usually invisible to management.

**Counter:** the healthiest programmes plan rotation and rest deliberately rather than hoping. Individually: the eval suite and the runbook are also *your* tools for sleeping — they are how you stop being the only line of defence.

> **Key idea**
>
> Three of these four are organisational rather than technical. A large part of being a senior FDE is noticing them early and naming them to people who can act — which is a communication skill, which is §54.

<a id="54-communication-and-politics"></a>

## 54. Communication, Writing & Customer Politics

- **Highest-return habit** `weekly status memo (same day)`
- **Asks format** `bold + named owner + date`
- **Golden rule** `give credit outward, bring data`

You will write a Terraform module for an SRE and a one-page memo for a CFO in the same week, and both have to be good. Communication range is not a soft add-on to this role; it is the load-bearing skill that decides whether good engineering reaches production.


<a id="54-1-the-four-audiences"></a>

### 54.1 The four audiences

| Audience | Cares about | Length | Fatal mistake |
| --- | --- | --- | --- |
| Operator | Does it make Tuesday easier? Can I trust it? | Show, do not write | Explaining the architecture |
| Their engineers | How does it work; what will page me | Precise, complete | Hand-waving the hard parts |
| Security / risk | Where does data go; what can it do; who approved | One diagram, one table | Defensiveness, or vagueness about data flow |
| Executive sponsor | Is it working, what does it cost, what is the risk | One page, numbers first | Technical detail; hiding bad news |


<a id="54-2-the-weekly-update"></a>

### 54.2 The weekly update

The single highest-return habit available to an FDE. Same format, same day, every week, whether or not there is news. It builds a written record, surfaces blockers while they are still cheap, and — most usefully — creates a standing, low-drama place to say "I need something from you".

**Field practice**

*A weekly update that gets read and acted on.*

Status first, in a word. Then what shipped, then the number, then the ask. Bad news goes near the top, stated plainly — a blocker buried in paragraph four reads as concealment when it eventually surfaces.

**Weekly update — week 7**

```text
Subject: Claims triage - week 7 - AMBER (one blocker, need a name by Wed)

STATUS    Amber. On track for the week-10 pilot EXCEPT for prod access,
          which now sits on the critical path. Detail under ASKS.

SHIPPED   - Roster freshness now shown at intake (4 handlers using it).
          - Eval suite at 180 cases, gating CI since Tuesday.
          - Entitlement mapping for Cardiff groups; Tier 1 correctly denied.

NUMBERS   Median triage time, Leeds pilot group: 90 -> 61 min (n=214).
          Guardrail - reopen rate within 14d: 33% -> 32% (unchanged, good).
          Cost: GBP 0.29 per claim, against GBP 6.10 of handler time.

LEARNED   Handlers stopped phoning Ops for ~70% of claims, which was the
          week-1 hypothesis. The remaining 30% are multi-site claims that
          we had not modelled. Adding them is ~3 days; proposing we do it
          before the pilot rather than after.

ASKS      1. Production access sign-off. I still do not have a NAME for the
             approver. This is now the only thing between us and week 10.
             Need it by Wed 12th or the pilot moves by a week. (Owner: ?)
          2. 2 hrs with a Cardiff supervisor to validate multi-site rules.

NEXT      Multi-site claim modelling; dry-run of the deploy with your SRE
          team; draft runbook to you Friday for review.
```

> **Tip**
>
> Put the ask in **bold, with a name and a date**. "We need production access" is a wish. "I need the name of the approver by Wednesday or the pilot slips a week" is a decision someone can make — and slipping the date publicly, once, is what makes the next ask land.

Every deployment happens inside an organisation with its own history, incentives and unresolved arguments. Ignoring that is not neutrality — it is how technically excellent projects die quietly.


<a id="54-3-the-map-to-draw-in-week-one"></a>

### 54.3 The map to draw in week one

1. **Who benefits** if this works? Name them. They are your allies and they should be visible in every demo.
2. **Who loses** — budget, headcount, relevance, control? They are not villains and they are not going away. Engage early, honestly.
3. **Who has a veto** that is not on the org chart? Security, a works council, a regulator, a long-tenured engineer everyone defers to.
4. **What was promised in the sales cycle?** Find out precisely. You will be measured against it whether or not it was realistic, and whether or not you were in the room.
5. **What failed here before?** There is almost always a previous project. Knowing why it failed tells you what the room is braced for.

> **Warning**
>
> **Automation anxiety is rational and must be addressed directly.** If operators believe the system will cost them their jobs, they will not tell you about the exception cases, and the exception cases are the deployment. Get a clear statement from the sponsor about what happens to freed capacity, and have it said out loud to the team — not by you, by them.


<a id="54-4-staying-useful-without-taking-sides"></a>

### 54.4 Staying useful without taking sides

- **Be the person with the data** — In an argument about whether the process is slow, the one who can show the distribution wins without needing an opinion.
- **Give credit outward** — Every win belongs to the customer's team in public. You are not there to be seen; you are there to be renewed.
- **Do not become a weapon in someone's internal fight** — You will be invited to, and it always looks like being trusted. It ends the engagement when that person loses.
- **Do not promise on behalf of the sponsor** — Especially about headcount, timelines or anything involving another department's budget.

<a id="55-reference-architectures"></a>

## 55. Two Reference Architectures & The Framework Landscape

Two end-to-end shapes that recur across engagements. Neither is exotic; the value is in seeing which sections of this course each component comes from, and in the ordering of the delivery.

<a id="55-reference-architectures"></a>

### 55.1 A secure assistant over regulated data

```text
SSO (OIDC) ─► FastAPI ─► rails in ─► redact ─┬─► hybrid retrieve ──► rerank
   §48          §50        §48        §48    │      §29 (ACL pre-filter, §48)
                                             │              │
                                             │              ▼
                                             └─► text-to-SQL (read-only replica)
                                                    §43      │
                                                             ▼
                                              gateway ─► model ─► rails out ─► restore
                                                §47       §41       §48        §48
                                                             │
                                                             ▼
                                              traces · cost · evals in CI
                                                 §48            §33
```

Delivery order matters more than the diagram. Identity and entitlements first, because they constrain everything and unblock the security review. Then retrieval quality with a measured eval set. Then the SQL path, which is the highest-risk component and the one most likely to be cut. Guardrails and the gateway go in alongside from day one because they are the pieces that are painful to retrofit.

<a id="55-reference-architectures"></a>

### 55.2 A multi-agent compliance workflow

```text
trigger (ticket / schedule)
      │
      ▼
 LangGraph supervisor ──────────────────────────────── checkpointer (Postgres)
      │   §36/§37                                            §36
      ├─► evidence agent    → vector + graph retrieval        §29 §33
      ├─► policy agent      → clause lookup, versioned        §26
      └─► systems agent     → MCP server (Jira, SAP), read     §40
      │
      ▼
 draft finding  ──► interrupt() ──► human approval UI ──► resume
      │                §36                                  │
      ▼                                                    ▼
 audit record: inputs, evidence ids, model + prompt versions, approver, time
                                   §48
```

Everything here exists because a compliance workflow is judged on its record, not its answer. The checkpointer gives durable pause across days. The interrupt makes approval structural rather than procedural. The audit span ties a decision to the exact prompt, model, evidence and human. And the human-approval UI is where preference pairs come from for free (§40) — the reviewer's edits are training data you did not have to commission.

> **Tip**
>
> In both architectures, notice how little of the diagram is the model. That ratio is the honest picture of forward deployed AI work, and showing it early to a customer who expects “we just plug in the AI” is one of the most useful conversations you can have in week one.

You will be asked to justify a stack in the first architecture review of every engagement, usually by someone whose team must maintain it. “It is what I know” is an honest answer and a losing one. This section is the map, and the argument for each choice.


<a id="55-3-the-map"></a>

### 55.3 The map

| Tool | What it really is | Reach for it when | Cost of using it |
| --- | --- | --- | --- |
| **LangChain / LCEL** | A component library plus a pipe operator. `prompt \| model \| parser` composes runnables with batching, streaming and retries for free | Gluing many providers quickly; you want streaming and async without writing it | Abstraction depth — debugging means reading framework source. Pin the version |
| **LlamaIndex** | A retrieval-first framework: loaders, node parsers, indexes, query engines | Document-heavy RAG where the ingest zoo (PDF, Notion, Confluence, SQL) is the work | Its index abstractions can hide the retrieval decisions you most need to control |
| **LangGraph** | A durable state machine (§36) | Cycles, human approval, resumable runs — anything audited | More ceremony than a loop; worth it exactly when durability is a requirement |
| **CrewAI** | Role-based multi-agent teams with sequential or hierarchical process | Fast prototyping of a “team of specialists” demo | Less control over state and termination; I would not hand it to an ops team unmodified |
| **AutoGen** | Conversational multi-agent: agents message each other, with a group chat manager | Research-style exploration, code-execution loops | Free-form conversation is the topology to avoid in customer work (§37.1) |
| **DSPy** | A compiler for prompts (§24) | You have a metric and 50+ examples and want the small model to do the job | Needs data before it needs anything else |
| **n8n / Zapier-class** | Visual workflow automation with LLM nodes | Genuinely useful for the customer's own ops team to own simple automations | Version control and testing are weak; keep the AI-critical path in code |
| **Plain HTML / CSS / JS** | Simple web UI for a demo or an internal review queue | Week one, and for human-approval screens | The standard for production and simple demos alike |
| **Tavily / search APIs** | A web-search tool shaped for LLM consumption | Public-information lookups inside an agent | Egress. In most regulated estates it will simply be blocked — check first |


<a id="55-4-lcel-vs-plain"></a>

### 55.4 What the abstraction buys, concretely

**The same chain, framework and plain**

```python
# LCEL: composition, batching, streaming and retries come with the operator.
from langchain_core.output_parsers import JsonOutputParser
from langchain_core.prompts import ChatPromptTemplate

chain = (
    {"context": retriever | format_docs, "question": RunnablePassthrough()}
    | ChatPromptTemplate.from_template(ANSWER_PROMPT)
    | model.with_retry(stop_after_attempt=3)
    | JsonOutputParser()
)
answers = await chain.abatch(questions, config={"max_concurrency": 8})

# Plain: twenty more lines, and every one of them is yours to debug.
async def chain_plain(question: str) -> dict:
    docs = await retriever.aget(question)
    prompt = ANSWER_PROMPT.format(context=format_docs(docs), question=question)
    raw = await call_with_retry(prompt, attempts=3)
    return json.loads(raw)

# The trade is not "easy vs hard". It is "whose code is in the stack trace
# at 2am, and can the customer's team read it?" — which is why I default to
# the framework for I/O plumbing and plain code for the business logic.
```

```text
How to answer "why this stack?" in a review, in order:

1. Name the constraint it satisfies (runs in our VPC / their team knows
   Python / audit needs resumable runs).
2. Name what you are NOT using it for (no framework in the security
   path, no framework holding the schema).
3. Name the exit: "the retriever, the prompts and the tool schemas are
   plain objects; swapping the orchestration layer is two days."

That third point is what a customer architect is actually testing.
Frameworks churn; a stack you cannot exit is a liability you handed
to someone else.
```

> **Key idea**
>
> Keep the things that are expensive to rebuild — the ontology, the chunking pipeline, the tool schemas, the golden set, the ACL model — in plain code and plain data. Let the framework own the plumbing. Then a framework's next breaking release is an afternoon rather than a quarter, and you can say so with a straight face in the review.

<a id="56-cloud-network-linux"></a>

## 56. The Ground You Deploy Onto: Cloud, Network, Linux

- **Their account** `their rules`
- **Private subnets** `for anything stateful`
- **IAM** `least privilege, per service`
- **Budget alarm** `before the first deploy`

An FDE deploys into infrastructure they did not build and cannot redesign. You will not be the cloud architect, but you must be able to read their network diagram, ask for exactly the right resources, and debug a box over SSH at nine at night. This section is the minimum ground floor.

<a id="56-cloud-network-linux"></a>

### 56.1 The network picture

```text
                         VPC 10.0.0.0/16
 ┌──────────────────────────────────────────────────────────────────┐
 │  public subnet 10.0.1.0/24          private subnet 10.0.10.0/24  │
 │  ┌────────────┐                     ┌───────────────┐            │
 │  │ ALB :443   │───────────────────► │ ECS service   │            │
 │  └────────────┘                     │ (your API)    │            │
 │  ┌────────────┐   outbound only     └───────┬───────┘            │
 │  │ NAT gw     │◄────────────────────────────┤                    │
 │  └─────┬──────┘                             │                    │
 │        │                            ┌───────▼───────┐            │
 │        │                            │ RDS Postgres  │ (private)  │
 │        │                            │ + pgvector    │            │
 │        │                            └───────────────┘            │
 │        │                      VPC endpoints → S3, ECR, Secrets   │
 └────────┼─────────────────────────────────────────────────────────┘
          ▼
   internet (model provider) — or nothing at all, if air-gapped

Security groups are stateful allow-lists between these boxes.
"Can the app reach the database?" is always: SG on RDS allows :5432
from the SG of the ECS service. Not from a CIDR. From the SG.
```

Two details decide most deployment arguments. **VPC endpoints** let your service reach S3, ECR and the secrets store without traversing the internet at all, which is frequently the difference between passing and failing a zero-egress policy. And **NAT is one-way**: private subnets can call out, nothing can call in — which is why the database belongs there and the load balancer does not.

<a id="56-cloud-network-linux"></a>

### 56.2 The services you will actually ask for

| Need | Service | What to specify |
| --- | --- | --- |
| Run the API | ECS Fargate (or their Kubernetes cluster) | Task definition: image digest, CPU/memory, env from Secrets Manager, log driver, health-check path |
| Front it | Application Load Balancer | Target group on `/readyz`, idle timeout above your longest stream (default 60s will cut it) |
| Store images | ECR | Scan on push, immutable tags, lifecycle rule to expire old images |
| Documents and artefacts | S3 | Block public access, SSE-KMS, versioning, lifecycle to Glacier, and a bucket policy that names the task role |
| Relational + vectors | RDS Postgres with `pgvector` | Private subnet, automated backups, a read replica for §42, and a read-only role |
| Batch ingest | Lambda or a Fargate task on a schedule | Lambda's 15-minute ceiling rules it out for large re-index jobs — know this before you promise it |
| Cheap compute | Spot / interruptible instances | Fine for ingest and fine-tuning, wrong for the API. Checkpoint your jobs |
| Not surprising anyone | Budgets and cost anomaly alerts | Set thresholds on day zero, tagged by project. This is a ten-minute task that saves a difficult conversation |

<a id="56-cloud-network-linux"></a>

### 56.3 IAM and least privilege

**A task role that a security reviewer will approve**

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "ReadCorpusOnly",
      "Effect": "Allow",
      "Action": ["s3:GetObject", "s3:ListBucket"],
      "Resource": ["arn:aws:s3:::acme-corpus",
                   "arn:aws:s3:::acme-corpus/ingest/*"],
      "Condition": {"Bool": {"aws:SecureTransport": "true"}}
    },
    {
      "Sid": "OwnSecretsOnly",
      "Effect": "Allow",
      "Action": ["secretsmanager:GetSecretValue"],
      "Resource": "arn:aws:secretsmanager:eu-west-2:*:secret:claims/ai/*"
    }
  ]
}

Three habits that pass review:
  · one role per service, never a shared "app role"
  · resource ARNs, never "*" — including on the Resource of a Deny
  · cross-account access via AssumeRole with an ExternalId, never keys
```

```bash
# Linux you need at 9pm when a container is misbehaving

id; groups                      # who am I, and is that why it's 403?
ls -l /app/prompts              # rwx for owner/group/other — chmod 640
chown -R app:app /app/data      # container runs as uid 10001, not root

ps aux --sort=-%mem | head      # what is eating the box
top -o %CPU                     # or htop if it exists
ss -tulpn | grep 8000           # is anything actually listening
lsof -p $(pgrep -f uvicorn)     # which files/sockets it holds open
journalctl -u myapp -f --since '10 min ago'
dmesg | tail                    # OOM killer leaves its note here

df -h; du -sh /var/lib/docker/* # "disk full" is half of all incidents
free -m                         # and memory pressure is most of the rest

# Config comes from the environment, never from a file in the image
printenv | grep -i -E 'model|db' | sed 's/=.*/=***/'   # print keys, not values

# A safe ingest loop: set -euo pipefail or a failure mid-way is silent
set -euo pipefail
for f in /data/incoming/*.pdf; do
  python -m ingest "$f" >> /var/log/ingest.log 2>&1 || echo "FAILED $f"
done
```

> **Warning**
>
> Ask for the network diagram, the IAM boundary and the egress policy in week one, in writing. Almost every “the pilot cannot go to production” story ends at one of those three, and all three are cheap to discover early and extremely expensive to discover after you have built against the wrong assumption.

<a id="57-model-foundations"></a>

## 57. Model Foundations You Must Be Able to Explain

- **Depth needed** `explain, not derive`
- **Asked by** `their data scientist`
- **Also asked in** `the interview loop`
- **Rule** `mechanism, then consequence`

You will not train a CNN on an engagement. You will, repeatedly, be in a room with someone who has, and who wants to know whether you understand what you are deploying. This section is the floor: enough to explain any of it accurately in two minutes and to know which ideas still matter operationally.

<a id="57-model-foundations"></a>

### 57.1 From perceptron to transformer

```text
perceptron        y = f(Σ wᵢxᵢ + b)      one linear boundary. Cannot do XOR.
MLP               stack them, add a non-linear activation → any function,
                  given enough width. Activation is the whole trick: without
                  it, ten layers collapse into one matrix.
loss              a number saying how wrong (cross-entropy for classes,
                  MSE for values). Training = make this smaller.
gradient descent  which way is downhill for every weight, take a small step.
backprop          the chain rule, applied efficiently backwards through the
                  network to get those gradients. Not magic; bookkeeping.
CNN               weight sharing over space. Same edge detector everywhere →
                  far fewer parameters. Images, and 1-D over signals.
RNN / LSTM        a hidden state carried along a sequence. LSTM adds gates so
                  the gradient survives long sequences.
limitation        recurrence is inherently sequential: step t needs t-1, so
                  you cannot parallelise training across the sequence, and
                  long-range information still degrades.
attention         drop recurrence. Let every position look at every other
                  position directly, in parallel (§16). That is the whole
                  reason transformers won — throughput, not just accuracy.
```

<a id="57-model-foundations"></a>

### 57.2 The training regimes, named correctly

| Stage | What happens | Why you care |
| --- | --- | --- |
| Pre-training | Next-token prediction over a very large corpus | Where general capability comes from; you will never do it |
| Continued / domain-adaptive pre-training (DAPT) | More next-token training on in-domain raw text | Occasionally right for genuinely alien vocabulary (clinical codes, legal citation). Expensive; try retrieval first |
| Instruction tuning / SFT | Supervised on (prompt, ideal response) pairs | The behaviour fine-tune of §39 |
| Preference optimisation | RLHF, or directly with DPO / ORPO / KTO on preference pairs | Teaches “better than” where correctness is a matter of degree |
| Distillation | Train a small model on a large model's outputs for one narrow task | The cheapest route to an affordable in-tenant model. Check the provider's terms first |
| Transfer learning | Reusing pre-trained representations for a new task | The umbrella idea under all of the above; also what an embedding model is doing |

<a id="57-model-foundations"></a>

### 57.3 The NLP layer under retrieval

Classical NLP did not disappear; it moved into the ingest pipeline, where it is cheap and deterministic and therefore often better than a model call.

- **Normalisation** Case folding, Unicode NFKC, whitespace and ligature repair, de-hyphenation across line breaks. Do this before embedding or your vectors carry PDF artefacts.
- **Tokenisation** BPE for the model (§18); word tokenisation and stemming for BM25. They are different jobs and different vocabularies — do not conflate them.
- **Sparse representation** TF-IDF and BM25 are feature engineering: term frequency, inverse document frequency, length normalisation. Understanding *why* BM25 saturates term frequency explains why it beats embeddings on identifiers.
- **NER and POS** Entity extraction at ingest gives you the metadata that makes filtering possible (§27) and the nodes that populate a graph (§32). A domain NER model is often the highest-value small model in the whole pipeline.
- **Not worth it** Hand-built sentiment lexicons, bag-of-words classifiers, topic models. A small instruction model beats them and needs no maintenance.

<a id="57-model-foundations"></a>

### 57.4 Vision bridges and generative models

**CLIP** trains an image encoder and a text encoder jointly with a contrastive objective, so a picture of a brake caliper and the words “brake caliper” land near each other in one shared space. That single property gives you image-to-image similarity search, text-to-image search over a photo archive, and zero-shot classification by comparing an image against candidate label strings — all with the vector infrastructure you already have from §27. Vision-language models extend the idea: a vision encoder produces patch embeddings that are projected into the language model's token space, which is why you can put an image in a prompt at all, and why doing so costs hundreds of tokens.

**GANs** (a generator and a discriminator competing) and **diffusion models** (learn to reverse a noising process, then denoise from pure noise, steered by a text embedding) are how image generation works. In enterprise field work you will rarely deploy them; you will regularly be asked about them, and occasionally asked to explain why a marketing team's image tool cannot be pointed at the claims archive.

> **Interview**
>
> The form these questions take is always the same: “explain X, and tell me why it matters here.” The second half is the marking scheme. Attention → therefore quadratic prefill and a KV cache budget. Distillation → therefore an affordable in-tenant model. Contrastive image-text training → therefore we can search the photo archive with the vector database we already run. Mechanism, then consequence, every time.

<a id="58-agentic-ides"></a>

## 58. AI-Assisted Development with Agentic IDEs

- **Where it pays** `integration & migration`
- **Permission** `read-only by default`
- **Memory** `AGENTS.md in the repo`
- **Non-negotiable** `you own the diff`

An FDE's edge is throughput: one engineer, one quarter, someone else's codebase. Coding agents are the largest single multiplier available on that, and they are also the fastest way to put code you do not understand into a regulated customer's repository. Both things are true, and the difference is entirely operational discipline.

<a id="58-agentic-ides"></a>

### 58.1 The surfaces

| Surface | Shape | Best for |
| --- | --- | --- |
| IDE agent (Copilot, Cursor, Antigravity) | In-editor, sees open files and the workspace index | Change sets you will review line by line; refactors with tests |
| Terminal agent (Claude Code, Codex CLI) | Runs commands, reads output, iterates | Migrations, dependency upgrades, “make the test suite pass” |
| Cloud / CI agent | Triggered by an issue or a PR, opens a branch | Mechanical, well-specified backlog items; flaky-test triage |
| Review agent | Comments on diffs | A second pair of eyes on your own PRs when you are the only engineer on site |

<a id="58-agentic-ides"></a>

### 58.2 The controls that make it safe on a customer's repo

1. **Permission mode, chosen per task.** Read-only for exploring an unfamiliar codebase; approved edits for real work; full autonomy only in a scratch worktree you are willing to delete. On a customer's machine, start at the most restrictive and justify every step up.
2. **Reasoning effort, chosen per task.** Low for mechanical edits, high for the design question you are actually stuck on. It is a cost and latency dial (§17) in another costume.
3. **Project memory.** An `AGENTS.md` at the repo root carrying the build command, the test command, the house conventions, the deployment constraint and the things that look wrong but are deliberate. It is also, conveniently, a genuine handover artefact: the next human reads the same file.
4. **A plan before a diff.** Make the agent write the plan, read it, correct it, then let it execute. Plan-and-execute (§34) applies to your own tooling for the same reason it applies to production agents.
5. **Tools via MCP.** The same servers from §38 — their ticket system, their logs — with the same review checklist. A coding agent connected to a customer's Jira is an integration, with all the security implications of one.
6. **Skills and subagents.** Package a repeated procedure (“scaffold a connector to this house standard”) as a reusable instruction file, and delegate wide searches to a subagent so the main context stays clean. This is the platform-feature move applied to your own workflow.
7. **Hooks.** Deterministic checks that run on every agent action — formatter, linter, secret scanner, forbidden-path guard. The agent cannot talk its way past a hook, which is exactly why hooks are where the real safety lives.
8. **Human-in-the-loop review.** You read every line that reaches a customer branch. Not because the code is bad, but because **you will be the one defending it in the architecture review**, and “the agent wrote it” is not an answer anyone accepts.

**A repo memory file worth committing**

```text
# AGENTS.md

## Commands
- install: `uv sync`
- test:    `pytest -q` (unit) / `pytest -m integration` (needs docker compose up)
- lint:    `ruff check . && mypy src`
- evals:   `python -m evals.run --suite golden`

## Constraints that are NOT negotiable here
- Runs in the customer's VPC. No new outbound hosts, ever.
- Postgres 14 — no features above that. pgvector 0.7.
- Python 3.11 (their base image). Do not use 3.12 syntax.
- Every DB call goes through `db/` with a read-only role. No raw psycopg
  in feature code.

## Conventions
- Prompts live in `prompts/*.md` with a semver header. Never inline.
- Tool schemas in `tools/schemas.py`; adding a tool requires a golden-set case.
- All new endpoints need an entitlement test in `tests/test_acl.py`.

## Things that look wrong and are deliberate
- `retriever.py` re-embeds the query twice: once for dense, once for the
  HyDE variant. Measured; do not "optimise" it away.
- The 60-second ALB idle timeout is a customer platform setting, not ours.
```

```text
Where agents actually earn their keep on an engagement:

  schema archaeology (§41)   profile 1,400 tables, write the data
                             dictionary — days of work, well specified
  connector scaffolding      the fifth REST/SOAP client is identical
                             to the first four
  test backfill              generate the entitlement denial cases from
                             the ACL matrix, then YOU verify each one
  migration toil             framework upgrades, dialect ports,
                             typing a legacy module
  eval harness plumbing      the runner, the report, the CI gate

Where they do not:

  the ontology               it encodes the customer's business logic;
                             it comes from conversations, not code
  the scoping decision       what NOT to build is the whole job
  anything you cannot        if you would not sign the PR, do not merge it
  defend line by line
```

> **Warning**
>
> Before running any agent on a customer's code, check the contract. Many engagements forbid source code leaving the estate, which rules out every hosted coding assistant and leaves you with a local model or nothing. Ask in week one, in writing, and note the answer in the same document as the egress policy from §51 — it is the same question.

<a id="59-getting-hired"></a>

## 59. Getting Hired & The Worked Decomposition Interview

- **Top differentiator** `eval harness with real numbers`
- **Highest-weight round** `60-min decomposition case`
- **Portfolio formula** `1 real user + 1 enterprise API + 1 eval'd AI app`


<a id="59-1-what-the-bar-actually-is"></a>

### 59.1 What the bar actually is

Hiring for this role screens for a specific and unusual combination. Palantir's version of the bar has four components, and every company copying the model screens for something close to it:

1. **Engineering depth.** Production experience with real systems — typed languages, distributed systems, data engineering. Not "familiar with".
2. **Domain curiosity.** Willingness to spend three months learning anti-money-laundering rules, naval logistics or trial enrolment, and to find it interesting.
3. **Conversational range.** Interview a warrant officer and a Fortune 100 executive in the same week and extract what each of them needs.
4. **Refusal to hide behind process.** Walk into a site with no statement of work and start delivering value.


<a id="59-2-the-backgrounds-that-convert"></a>

### 59.2 The backgrounds that convert

- **Early-stage startup engineer** — The single strongest predictor. First ten engineers have already done this job: talked to customers, worn every hat, shipped under existential pressure.
- **Hands-on solutions architect** — Not the ones who only produce diagrams — the ones who build the proof of concept themselves.
- **Data or ML engineer with real systems chops** — If you have built and operated pipelines rather than living in notebooks.
- **Consulting with delivery** — ThoughtWorks-style engagements where you shipped code in a client's environment map almost directly.
- **Deep-but-narrow backend specialist** — Strong signal on one axis and nothing on the others. Fix it by building the portfolio below before applying.


<a id="59-3-the-portfolio"></a>

### 59.3 The portfolio that gets you past screening

Three projects, each mapping to one round of the loop. Build them in this order:

1. **Something deployed in someone else's environment.** A non-profit, a small business, a partner team. The specific experience being screened for is running discovery, shipping into constraints you did not choose, and managing the relationship.
2. **An enterprise integration.** Pick a real enterprise API, implement OAuth 2.0 properly, handle rate limits and retries, add structured logging and a monitoring setup. Write up what broke.
3. **An AI deployment under constraint.** Run an open-weight model on hardware you control, build retrieval over a realistic corpus, and — the part that differentiates — **build the eval harness and show the numbers**. Very few candidates do the third part.


<a id="59-4-the-loop"></a>

### 59.4 The loop

| Round | Tests | Prepare by |
| --- | --- | --- |
| Recruiter screen | Motivation, travel tolerance, salary alignment | Having an honest answer about the trade-offs |
| Behavioural | Ownership, ambiguity, stakeholder management | Five written STAR stories where *you* owned it |
| Practical coding | Can you build the unglamorous thing quickly | Messy-data parsing, API building, not LeetCode |
| System design | Data-heavy and AI-heavy architecture | Practising a RAG-over-internal-wikis and a private deployment |
| Decomposition case | Scoping, sequencing, judgement under ambiguity | §59.5–§59.6 — this is the one people fail |
| Deployment simulation | Hands-on execution plus communication, together | Palantir-specific; several hours on a simplified platform |

> **Warning**
>
> The most common reason a strong engineer is rejected: **over-preparing the coding and system design rounds and under-preparing the case study.** Engineers practise what they already enjoy. Nobody has deliberately practised turning an ambiguous customer brief into a scoped plan, and it is the round that carries the most weight.

Sixty minutes, a whiteboard, and one ambiguous sentence. The interviewer is not looking for an answer — they are watching how you handle not having one.

> **Interactive animation:** `decomposition` — rendered by the page script in the HTML version.


<a id="59-5-the-method"></a>

### 59.5 The method

1. **Do not solve.** The first instinct — "train a model to predict traffic" — fails immediately, because you have optimised something before knowing whether it is the constraint.
2. **Interview the interviewer.** Metric, user, data, constraint. Each answer can invalidate half your ideas, which is the point of asking first.
3. **Decompose by dependency.** Sub-problems in the order they must be solved, stating which depends on which.
4. **Propose the boring MVP.** The simplest thing that changes someone's day. Usually no model at all.
5. **Iterate out loud on trade-offs.** When they push, reason rather than defend. Changing your mind on new information is a positive signal, not a retreat.
6. **Name what you would not build,** and why. This is the clearest evidence of judgement you can give them.


<a id="59-6-a-full-worked-answer"></a>

### 59.6 A full worked answer

**Interview question**

*"A hospital group wants to use AI to reduce patients missing outpatient appointments. They have the appointment system, patient demographics, and two years of history. You have an hour."*

The trap is that this reads as a prediction problem, and prediction is the part that will not survive contact with the ward. Notice where the answer spends its time: almost all of it on scoping, and the model appears in the last third as an option rather than a plan.

**Sixty minutes, out loud**

```text
MIN 0-12   SCOPE. Four questions before any design.

  "What does a missed appointment cost you?" -- If it is an empty slot,
  the goal is BACKFILL, not attendance. Completely different system.
  Say: "GBP 160 and the slot is usually unfillable at short notice."

  "Who acts on the output, and when?" -- A booking clerk two days out?
  An automated SMS? A nurse calling? Determines latency, autonomy and
  whether this is even an AI problem.
  Say: "Booking clerks, and they have capacity to call ~40 patients/day."

  ** That answer just reframed the problem. It is not "predict
     no-shows". It is "rank patients so 40 calls are the RIGHT 40." **

  "What is already being done?" -- There is always an existing SMS
  reminder. Its opt-out rate and delivery failures are the baseline.

  "Which patients must be treated carefully?" -- Deprivation, language,
  disability, transport. This is a fairness constraint, not a nicety:
  a model will learn that poor patients miss appointments and will
  quietly deprioritise them.

MIN 12-25  DECOMPOSE, by dependency.

  (a) Join appointments to outcomes. Sounds trivial. Is not: "DNA"
      vs cancelled vs rescheduled vs clinic-cancelled are different
      and the coding is inconsistent across sites. Nothing works
      until this is right.
  (b) Baseline: what is the current DNA rate, by clinic, by slot time,
      by lead time? Half the value may be in "Friday 4pm has a 31%
      DNA rate" -- a scheduling fix, not a model.
  (c) Rank patients for the 40 calls.
  (d) Close the loop: record the call outcome so we learn.

  State plainly: (c) is worthless without (a), and (d) is what makes
  (c) improve. Most teams build (c) first and never build (d).

MIN 25-40  MVP. Weeks 1-6, no model.

  Rank by a transparent rule: previous DNA count, lead time, distance,
  slot time. Clerks call the top 40. Log every call and its outcome.

  Why this and not a model:
   - Shippable in six weeks, explainable to a clinician, and auditable.
   - It produces the labelled dataset (d) that any model would need.
   - If the rule captures most of the signal -- and simple rules often
     do here -- a model adds cost and opacity for very little lift.
   - It is reversible. A clinician can see why a patient was called.

  I would also report (b) in week 2. If Friday 4pm is the problem,
  moving the clinic beats everything else in this list and costs
  nothing.

MIN 40-52  ITERATE under push-back.

  "Why not a model?" -- I would, at week 8, IF the rule's precision@40
  is meaningfully below what a model achieves on held-out data. That
  is a measurable bar, and I would set it before building.

  "How do you evaluate?" -- Precision@40, because 40 is the real
  capacity. Not AUC. And segmented by deprivation decile and language,
  reported every time, because an aggregate improvement that comes
  from dropping hard-to-reach patients is a harm, not a win.

  "What about fairness?" -- Two guardrails: (1) the called-list
  demographic mix must not drift from the booked-list mix beyond a
  threshold; (2) never use protected characteristics as features, and
  audit proxies -- postcode is a proxy for almost everything.

MIN 52-60  WHAT I WOULD NOT BUILD.

  - Automated calling. Regulatory and consent complexity far exceeds
    the value; the clerks have capacity.
  - Per-patient risk scores shown in the clinical record. It changes
    how patients are treated and needs clinical governance we do not
    have in six weeks.
  - Anything that overbooks on predicted DNAs. That is a policy
    decision with real patient harm attached and it is not mine to
    make.
```

> **Key idea**
>
> Read that answer again and count how much of it is engineering. The scoring is: did you scope before solving, did you sequence by dependency, did you propose something shippable, did you adapt when pushed, and did you show judgement about what *not* to build. Naming a technology earns nothing at all.

<a id="unit-9"></a>

## Unit 9 — Reference & Review

One-page technical and engagement cheat sheet, customer-and-field pattern recognition playbook, and a concrete practice roadmap.

<a id="60-cheat-sheet"></a>

## 60. Cheat Sheet

<a id="60-cheat-sheet"></a>

### 60.1 Numbers worth knowing by heart

| Quantity | Rule of thumb |
| --- | --- |
| English text | ~4 characters per token; code and ids, ~2–3 |
| Model weights | params × bits / 8 — 8B at fp16 = 16 GB, at Q4 = ~5 GB |
| KV cache | 2 × layers × kv_heads × head_dim × ctx × 2 bytes |
| Vector index | chunks × dims × 4 bytes, ×1.5 for HNSW links, × replicas |
| Chunks | 400–800 tokens, 10–20% overlap, structure-aware where possible |
| Retrieval | 50 candidates per retriever → fuse → rerank → keep 3–8 |
| Reranker | 50–200 ms for 50–60 pairs on CPU |
| Agent budget | 8 steps, 12 tool calls, 45 seconds, an explicit cost cap |
| Golden set | 30–50 to start, stratified, including negatives |
| LoRA | r = 16–64, alpha = 2r, 2–3 epochs, target attention + MLP |
| Prompt cache | Static prefix first, ≥1,024–4,096 tok, ~90% read discount, 5–60 min TTL |

<a id="60-cheat-sheet"></a>

### 60.2 Symptom → likely cause

| Symptom | Look here first | Section |
| --- | --- | --- |
| “It hallucinated” | Print the retrieved chunks. Usually chunking or recall, not the model | §26, §29 |
| Right topic, wrong entity | Missing metadata filter; add id/date/region predicates | §29, §44 |
| Answer buried in the context | Too many chunks; rerank and cut | §19, §30 |
| Fails on ids and codes | Pure vector search; add BM25 and fuse | §29 |
| Inconsistent JSON | Constrained decoding, then a bounded repair loop | §23 |
| Calls the wrong tool | Descriptions do not distinguish them; or too many are in scope | §23 |
| Agent loops / burns budget | No no-progress detector; no step cap | §35 |
| Slow first token | Prefill too long or prompt cache busted by a volatile field at token 0 | §17, §20 |
| Quality fell, nothing errored | Model, corpus or permission drift. Run the golden set | §32, §48 |
| Security review stalled | Identity chain broken by a service account somewhere | §44 |
| Bill surprised everyone | No per-tenant budget; retrieval too wide; no routing | §47, §51 |


<a id="60-3-the-engagement"></a>

### 60.3 The engagement

| Stage | Do | Deliverable | Exit criterion |
| --- | --- | --- | --- |
| Qualify | Named workflow, data access path, operator time, a decision downstream | Go / no-go with reasons | You can name the production approver |
| Discover | Watch the work; find the exception process; profile the data | One-page scoping doc + measured baseline | An operator argues with a line of it |
| Model | 3–6 entities in their vocabulary; links; actions | Typed ontology + tool surface | One real decision is expressible in it |
| Prototype | Real data, their environment, narrow scope | Working artefact by day 1; end-to-end by day 3 | A real user completes a real task |
| Harden | Evals in CI, traces, entitlements, security review | Gated pipeline, runbook, audit records | A week passes without you touching it |
| Hand off | Pair in reverse; transfer pager and eval suite | Bus factor ≥ 3 | Their engineer ships a change alone |
| Feed back | Rule of three; intersection not union; migrate forks | A platform feature | The next engagement starts with it |


<a id="60-4-the-rules"></a>

### 60.4 The rules worth memorising

1. **The model is the easy part.** Deployment is the product.
2. **A prompt is a suggestion; code is a control.** Anything whose violation is an incident lives in code.
3. **Discovery is engineering.** You cannot eval your way out of building the wrong thing.
4. **Ship on day one, narrow not shoddy.** Access and fit are only discoverable by trying.
5. **Read-only first.** Shortest approval chain; earn write access with a track record.
6. **One definition, everywhere.** UI, alerts and model call the same `is_overdue`.
7. **Filter by entitlement inside the query.** Never post-filter, never ask the model to be discreet.
8. **Diff evals per case, not in aggregate.** Red-to-green-to-red is a release blocker.
9. **Traces are personal data.** They live where the data lives.
10. **Freshness alerts beat error-rate alerts.** Stale indexes produce no errors.
11. **Cost per resolved case**, never cost per token.
12. **Start every agent at propose-only.** The approvals are your labelled dataset.
13. **Rule of three.** Third repeat is a missing platform feature.
14. **Bus factor ≥ 3**, where one means you.
15. **Put the ask in bold with a name and a date.**

<a id="61-pattern-recognition"></a>

## 61. Pattern Recognition Playbook

What a customer says, what it usually means technically, and what to build.

| They say | It is | Build |
| --- | --- | --- |
| “Chat with our documents” | Retrieval quality and citation, not conversation | Structure-aware chunking, hybrid + rerank, visible citations, abstention |
| “Ask questions of our data warehouse” | Text-to-SQL, and a metadata problem | Schema retrieval, AST validation, read-only replica, show the SQL |
| “Which of our X are affected by Y?” | A traversal, not a search | Ontology and a graph; vectors only for the narrative text |
| “It must never say anything wrong” | A request for abstention and review, not for accuracy | Relevance floor, confidence routing, human gate, measured override rate |
| “It has to run in our data centre” | A placement and capacity problem | Open-weights + LoRA + quantisation, vLLM, honest VRAM arithmetic |
| “Everyone should see only their own data” | Pre-filtered retrieval and an unbroken identity chain | ACL in chunk metadata, on-behalf-of tokens, denial tests in CI |
| “Our PDFs are terrible” | An ingest project wearing an AI hat | Layout + OCR pipeline, table models, bounding-box citations |
| “We want agents” | Usually a workflow with two decision points | A graph with explicit budgets; agency only where enumeration fails |
| “Can you fine-tune it on our data?” | Nearly always a retrieval or format problem | Diagnose the gap; fine-tune only behaviour, and only with an eval set |
| “It worked in the pilot” | The pilot had no permissions, no drift and no volume | Entitlements, evals, gateway budgets, observability — the boring half |
| “Our agent gets slow and expensive after turn 5” | Unbounded tool outputs + busted prefix cache | Static-first prefix caching (§20), tool-output pruning, structured compaction |

<a id="61-1-field-and-organisational-signals"></a>

### 61.1 Field & organisational signals

What to do when you see a given signal. This is the table to re-read before a decomposition interview and in the first fortnight of any engagement.

| You observe | It usually means | Do this |
| --- | --- | --- |
| The brief is a technology, not a problem | Nobody has named a workflow | Refuse to scope until a workflow with a number exists |
| Everyone praises the process diagram | You have seen the espoused process only | Ask "and when does that not work?" |
| An operator keeps a personal spreadsheet | A real requirement lives outside every system | Model it as an entity; it is load-bearing |
| Two systems disagree on a number | There is an unwritten rule about which is right | Find the rule; encode it once in the ontology |
| Data access "will be fine" | Nobody has actually asked the owner | Get a name and a date this week; it is the critical path |
| The demo is flawless on five cases | The cases were curated | Demo a failure deliberately, before the sponsor does |
| Answers are wrong but fluent | Retrieval, not generation | Measure recall@k before touching the prompt |
| Quality argument with no numbers | No eval suite | Stop; build twenty cases with the domain expert |
| Scores flat but a new case broke | Aggregate reporting is hiding a regression | Diff per case; gate CI on pass-to-fail |
| Rising abstention or low confidence | Inputs have drifted from the design | Sample the new inputs; promote them into evals |
| Usage plateaus at ~15% | It lives outside the workflow | Move the output into the ticket or record |
| Output accepted without reading | Rubber-stamping; review is theatre | Show evidence and reasoning; make rejection one click |
| Security engaged in month four | Your architecture may be void | Take them a threat model now; expect rework |
| You are the only one who can deploy | Hero trap | Reverse the pairing; give away the pager |
| You have built this integration a third time | Missing platform feature | Extract the intersection; migrate the forks |
| Every account needs bespoke work | Platform–product mismatch | Escalate the pattern; do not absorb it heroically |

<a id="62-practice-roadmap"></a>

## 62. Practice Roadmap & Where to Go Next

Reading this is not the same as being able to do it under a customer's questioning. Build the following, in order. Each one is small; together they cover every section above and give you a portfolio you can open in an interview.

<a id="62-practice-roadmap"></a>

### 62.1 The builds

1. **A measured RAG baseline.** Take 200 messy PDFs. Build a 40-question golden set by hand. Ship fixed-size chunking, then structure-aware, then hybrid, then reranking — recording the score at each step. You now own the table from §26 with your own numbers, which is worth more than any certificate.
2. **An extraction service with a schema.** Constrained decoding, a bounded repair loop, repair and failure metrics, and a human queue for failures. Measure the repair rate.
3. **A graph layer.** Model six entity types from a relational dump, load them, and answer three two-hop questions that your vector index cannot.
4. **A durable agent.** LangGraph, a real checkpointer, an interrupt before a write, resume from a different process. Add all six termination conditions from §35 and plot the stop reasons.
5. **Entitlements end to end.** Two users, different groups, one index. Prove by test that user B cannot obtain A's document by any phrasing, including an injection attempt. This is the single most valuable thing on this list.
6. **A text-to-SQL path.** With AST validation, predicate injection, `EXPLAIN` gating and the SQL shown in the UI. Try to break your own validator.
7. **A LoRA fine-tune.** Take a formatting behaviour your prompt cannot enforce reliably, build 600 examples, train with QLoRA, and evaluate against the prompt-only baseline. Be prepared for the answer to be “the prompt was fine”.
8. **The full stack, wired.** Gateway with fallback, OpenTelemetry traces, evals in CI, a cost dashboard, and a per-tenant budget that actually refuses. Then write the one-page architecture document and have someone attack it.

<a id="62-practice-roadmap"></a>

### 62.3 Rehearsing the defence

For each build, write down the three numbers you would quote, the trade-off you made, and the failure mode you would warn the customer about. Then have someone ask “why not the other option?” until you either have an answer or discover you were guessing. That exercise, repeated, is what converts this material from knowledge into the thing an FDE is actually paid for.

<a id="62-practice-roadmap"></a>

### 62.4 Where to go next

1. [All FDE Courses](fde-courses.html) — the catalogue page for Forward Deployed Engineering.
2. [AI Engineering Course](../ai-engineering/ai-engineering-course.html) — deeper on the model side: tokenisation internals, sampling, embeddings, serving and evaluation as a discipline in its own right.
3. [Distributed Communication Patterns](../distributed-communication-patterns/distributed-communication-patterns-course.html) — the queueing, retry, idempotency and event-driven material that §47 and §50 lean on.
4. Palantir's Foundry Ontology documentation and MIT NANDA's *State of AI in Business* report — primary references for enterprise ontology design and the pilot-failure baseline from §1.

> **Key idea**
>
> If you remember one thing from this course: **almost none of the hard problems in forward deployed AI are model problems.** They are retrieval problems, permission problems, integration problems and measurement problems, wearing a model-shaped mask. The engineer who reaches for the chunker, the ACL and the eval set before the prompt is the one whose systems are still running a year later.

---

TechToday Study Library — Forward Deployed Engineer
