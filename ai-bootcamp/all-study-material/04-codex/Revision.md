# Revision Notes: Fullstack Backend Engineering with Codex

A fast, conceptual revision guide for `04-codex`. Covers both **how to direct an AI coding agent with engineering discipline** (grilling, vertical slices, `AGENTS.md`, context hygiene, cross-model reviews, `/goal`, worktrees) and **the real backend architecture** built across Parts 1–8 of the Auction House app (PostgreSQL row locking, Redis + Socket.IO real-time fan-out, RabbitMQ transactional outbox, Stripe-style webhooks, and OpenTelemetry + Jaeger tracing).

---

## Index

1. [Codex as a Coding Agent, Thinking Levels & Cost Control](#1-codex-as-a-coding-agent-thinking-levels--cost-control) (`1. Introduction.html` – `3. Thinking Levels.html`)
2. [Tech Stack, Vertical Slices & Agent Guardrails (`AGENTS.md` & Skills)](#2-tech-stack-vertical-slices--agent-guardrails-agentsmd--skills) (`4. Specifying a Tech Stack.html` – `7. Create Auctions & Bids Site.html`, `codex-project-code/AGENTS.md`, `part-1-foundation/`)
3. [Plan Mode, Grilling, ADRs & Context Hygiene](#3-plan-mode-grilling-adrs--context-hygiene) (`8. Plan Mode & Grilling.html` – `10. Bidding & Constraints.html`, `part-2-create-auction-and-bid/`)
4. [Concurrency, Race Conditions & PostgreSQL Row Locking](#4-concurrency-race-conditions--postgresql-row-locking) (`11. Understanding the Concurrency Problem.html` – `15. Closing the Auction.html`, `part-3-business-rules-concurrency/`)
5. [Code Reviews, Cross-Model Blind Spots & Defect Investigation](#5-code-reviews-cross-model-blind-spots--defect-investigation) (`16. Code Reviews with Codex & Claude.html`, `19. Finding a Concurrency Defect.html`, `part-5-hidden-defect-review/`)
6. [Real-Time Fan-Out with Socket.IO & Redis Backplane](#6-real-time-fan-out-with-socketio--redis-backplane) (`17. Socket.io & Redis.html` – `18. Implementing the Real-Time Updates.html`, `part-4-realtime-socketio-redis/`)
7. [Asynchronous Workflows: Workers, RabbitMQ & Transactional Outbox](#7-asynchronous-workflows-workers-rabbitmq--transactional-outbox) (`20. Closing Auction Plan.html` – `21. Messaging with RabbitMQ.html`, `part-6-async-close-rabbitmq/`)
8. [Issue-Driven Autonomy (`/goal`), Git Worktrees & PR Reviews](#8-issue-driven-autonomy-goal-git-worktrees--pr-reviews) (`22. Codex Goals.html`, `24. Reviewing the Pull Request.html`)
9. [Winner Checkout, Signed Webhooks & Replay Safety](#9-winner-checkout-signed-webhooks--replay-safety) (`23. Stripe Checkout.html` – `24. Reviewing the Pull Request.html`, `part-7-winner-checkout/`, `stripe-service/`)
10. [Distributed Observability with OpenTelemetry & Jaeger](#10-distributed-observability-with-opentelemetry--jaeger) (`25. Observability.html` – `26. Observability with Jaeger.html`, `part-8-cross-stack-debugging/`)
11. [How All Building Blocks Connect](#how-all-building-blocks-connect)
12. [Quick Self-Check Questions](#quick-self-check-questions)

---

## 1. Codex as a Coding Agent, Thinking Levels & Cost Control

**Reference files:** `codex-project-notes/1. Introduction.html`, `2. Codex Overview.html`, `3. Thinking Levels.html`

### Concept

Strip away the desktop UI and every coding agent is the same four primitives: **a loop + an LLM + filesystem access + command-line access**. Unlike a chatbot that only generates text, a coding agent reads files, edits code, runs tests, inspects errors, and iterates until it believes the job is done. The core engineering skill is not "vibe coding" — it is directing the agent, controlling cost and risk, and verifying every claim.

### Key Mental Models

1. **Model vs. Effort vs. Speed**:
   1. **Model** is *which brain* you use (e.g., strongest tier like Sol for planning, architecture, and reviews; smaller tiers like Terra/Luna for simple, bounded tasks).
   2. **Effort (reasoning level)** controls how many hidden **reasoning tokens** the model spends thinking before acting. Higher effort helps on hard design/debugging problems but wastes tokens and causes overthinking on simple tasks.
   3. **Speed** only affects latency, not answer quality.
2. **Tests as guardrails for cheaper models**: A high-leverage workflow is letting a strong model plan and write the automated tests, then delegating implementation to a cheaper model. Passing tests act as **back pressure** that catches mistakes before you review.
3. **Sub-agents (`Ultra`)**: Splits large independent tasks across parallel sub-agents managed by a lead agent — powerful for massive jobs, but very token-hungry and unnecessary for small vertical slices.
4. **Approvals & API safety**:
   1. Use **Approve for me** for routine local dev commands, and never grant **Full access** on a machine you care about.
   2. With API-key billing, always set both a **hard monthly budget** (caps spend) and an **email alert** (early warning before a task gets halted mid-run).
5. **Custom instructions vs. `AGENTS.md`**: Custom instructions live in your Codex user settings and apply silently to *every* chat across *all* projects; `AGENTS.md` lives inside a repository and scopes rules to *that* codebase.

---

## 2. Tech Stack, Vertical Slices & Agent Guardrails (`AGENTS.md` & Skills)

**Reference files:** `codex-project-notes/4. Specifying a Tech Stack.html` – `7. Create Auctions & Bids Site.html`, `codex-project-code/AGENTS.md`, `codex-project-code/docker-compose.yml`, `codex-project-code/part-1-foundation/`

### Concept

Never let an AI agent silently pick your tech stack — you are the one who must maintain and debug the result. Instead, lock down a clear stack, build in **vertical slices** rather than horizontal layers, and encode non-negotiable conventions in `AGENTS.md` and reusable **skills** (`SKILL.md`).

### Key Mental Models

1. **Fixed fullstack architecture**:
   1. **Application layer**: TypeScript across the stack, React + Vite (frontend), Fastify (API), Zod (boundary input validation), Socket.IO (real-time), Playwright (E2E browser verification).
   2. **Infrastructure in Docker Compose**: PostgreSQL (primary database), Redis (pub/sub backplane), RabbitMQ (async messaging), Jaeger (distributed tracing). Each part (`part-1` through `part-8`) runs on its own ports and isolated Postgres database so parts can run side by side as "before/after" snapshots.
2. **Vertical slices over horizontal layers**:
   1. A **vertical slice** cuts through every layer at once (DB migration + API endpoint + React UI + automated tests) to deliver one complete, browser-reviewable behavior.
   2. Part 1 (`part-1-foundation`) proves the thinnest possible slice: `React → Fastify → Postgres` via `/api/health`. Always verify the health chain first before debugging higher layers.
3. **Curating `AGENTS.md` like a garden**:
   1. Codex reads `AGENTS.md` automatically at the start of every chat — it is the primary lever for making a non-deterministic agent behave predictably.
   2. Keep constraints, canonical commands, verification checklists, and architecture rules; **delete** descriptions of current file state that quickly go stale.
   3. To share one source of truth with Claude Code, put `@AGENTS.md` inside `CLAUDE.md`.
4. **Custom skills (`SKILL.md`)**: Reusable slash-command workflows stored in `~/.agents/skills` (such as `/grill-me` / `grill-with-docs` and Playwright browser skills) so you do not retype complex prompt templates.
5. **Browser use puts you in the reviewer's chair**: Running **headed Playwright** (visible Chrome/Edge windows) lets you watch real user flows instead of trusting an agent's text summary.

---

## 3. Plan Mode, Grilling, ADRs & Context Hygiene

**Reference files:** `codex-project-notes/8. Plan Mode & Grilling.html` – `10. Bidding & Constraints.html`, `codex-project-code/part-2-create-auction-and-bid/` (`GRILL.md`, `AGENTS.md`)

### Concept

When you jump straight into coding, an agent silently makes dozens of architectural assumptions that only surface later as bugs. **Grilling** flips the workflow: the agent interviews *you* in structured rounds (with options and recommendations) *before* writing code, locking decisions into durable docs (`GRILL.md`, `CONTEXT.md`, ADRs) where changing your mind is free.

### How It Works

```text
Feature Goal ──► Grilling (1–2 rounds of Q&A) ──► GRILL.md + Mermaid Diagram + 2–4 Vertical Slices
                                                              │
                                                              ▼
                        Commit ◄── Real Browser Check + Tests ◄── Build 1 Slice at a Time
```

### Key Mental Models

1. **Plan mode vs. Grilling**:
   1. Built-in **Plan mode** is read-only and produces a plan mostly from the model's assumptions.
   2. **Grilling (`grill-with-docs`)** forces explicit human decisions on edge cases, records them next to the code, and decomposes work into 2–4 browser-reviewable vertical slices.
   3. Read every question: accept recommendations when sensible, override them when your domain knowledge disagrees, and say **no** to premature complexity.
2. **Core backend fundamentals established in Part 2**:
   1. **Money as integer cents (`_cents`)**: Never use floating-point dollars due to binary rounding errors.
   2. **Timestamps in UTC (`TIMESTAMPTZ`)**: Store all deadlines and events in UTC; format for local time only in the UI.
   3. **Plain parameterized SQL over ORMs**: Writing explicit SQL migrations and `$1, $2` parameterized queries keeps database behavior transparent (critical for concurrency) and prevents SQL injection.
   4. **Enforce every business rule in the API, not only the browser**: UI checks are for UX; the API must validate inputs with Zod and enforce rules (e.g., sellers cannot bid on their own auction, minimum increment, closed auction) returning `409 Conflict` when violated.
3. **Review hierarchy**: Inspect the **database schema/migrations first** (tables, types, `_cents`), then **diffs** and **test names**, then verify in a real browser. Commit after every slice so each diff stays small and reviewable.
4. **Context window hygiene**:
   1. Every turn resends the entire chat history as tokens. Long chats get slower, pricier, and cause the agent to drift.
   2. **Compact** at natural pauses, use **side chats** as temporary scratch paper for questions that should not pollute main context, and start a **new chat per task** (relying on `AGENTS.md`, `GRILL.md`, and ADRs for long-term memory).

---

## 4. Concurrency, Race Conditions & PostgreSQL Row Locking

**Reference files:** `codex-project-notes/11. Understanding the Concurrency Problem.html` – `15. Closing the Auction.html`, `codex-project-code/part-3-business-rules-concurrency/`

### Concept

Sequential tests hide one of the most dangerous backend bugs: the **check-then-act race condition**. When multiple bidders submit the same amount at the exact same millisecond, separate "read current price → check → insert bid" statements allow all of them to pass the check before any write commits, creating duplicate winning bids. The fix is not "checking more carefully" — it is **serializing bids per auction** inside a PostgreSQL transaction with a row lock.

### How Row Locking Fixes the Race

```text
Bidder A: BEGIN ──► SELECT ... FOR UPDATE (locks auction row) ──► checks $107 > $100 ──► INSERT $107 ──► COMMIT
Bidder B: BEGIN ──► SELECT ... FOR UPDATE (waits for lock)  ─────────────────────────► reads $107 ──► 409 BID_TOO_LOW
```

### Key Mental Models

1. **Red before green (reproduction → protection)**:
   1. First write a **headed 4-window Playwright "bidding war" test** that deliberately fires simultaneous bids and *reproduces* duplicate `$107` bids.
   2. Then flip the test into a **protection test** that fails if any duplicate bid slips through. Passing tests after the fix are proof; an agent's "done" is not.
2. **Transaction (`BEGIN … COMMIT`) + Row Lock (`SELECT … FOR UPDATE`)**:
   1. Wraps reading, validating, and inserting into one atomic unit.
   2. Locking **only the single auction row** serializes competing bids on *that* auction without slowing down bids on any other auction.
3. **Isolation levels trade-off**:
   1. PostgreSQL's default `READ COMMITTED` does not stop check-then-act races on its own.
   2. `SERIALIZABLE` detects conflicts automatically but aborts transactions and requires application-level retry loops. Keeping `READ COMMITTED` + explicit `SELECT … FOR UPDATE` is simpler, predictable, and needs no retry machinery.
4. **Authoritative closing & Injected App Clock**:
   1. Never call `Date.now()` directly inside business rules — you cannot deterministically test `1ms` before vs. after closing.
   2. **Inject a clock dependency** into the API (real system clock in production, fake controllable clock in tests) and read the clock **after acquiring the row lock** so the close decision and stored timestamp belong to the exact same serialized moment.
5. **Typed `409 Conflict` & graceful stale-bid recovery**:
   1. Returning machine-readable error codes (`BID_TOO_LOW`, `AUCTION_CLOSED`) lets the frontend refresh the auction cleanly on conflict instead of polling constantly or showing vague errors.

---

## 5. Code Reviews, Cross-Model Blind Spots & Defect Investigation

**Reference files:** `codex-project-notes/16. Code Reviews with Codex & Claude.html`, `19. Finding a Concurrency Defect.html`, `codex-project-code/part-5-hidden-defect-review/`

### Concept

Code written by an AI agent must be reviewed with the same rigor as a teammate's code. A model reviewing its own output often shares the same blind spots, and concurrency defects are invisible to standard unit tests — making **independent cross-model reviews**, **clean commit diffs**, and **targeted debugging prompts** essential engineering habits.

### Key Mental Models

1. **Clean review mechanics**:
   1. Commit before reviewing, then run `/review last commit` in a **fresh chat** so the reviewer evaluates only the diff without memory of how the code was written.
   2. Triage by severity: **`P1`** = real bug/data-loss risk (fix before shipping); **`P2`** = worth improving, not blocking. Severity badges are opinions — the human decides what matters.
   3. Use the **strongest model** for reviews; a weak reviewer that misses a real bug creates dangerous false confidence. Pairing **two different models** (e.g., Codex + Claude) catches defects neither finds alone.
2. **The `FOR UPDATE` vs. `FOR SHARE` concurrency defect (`part-5-hidden-defect-review`)**:
   1. `SELECT … FOR UPDATE` is an exclusive lock ("I am modifying this row; everyone else wait").
   2. `SELECT … FOR SHARE` allows multiple concurrent transactions to read the same row simultaneously — changing a single word silently breaks duplicate-bid protection while every sequential test still passes.
3. **Prescriptive vs. vague debugging prompts**:
   1. A **vague prompt** ("find the bug") lets an agent take shortcuts (such as diffing against `part-4` or reading Git history).
   2. A **prescriptive prompt** constrains the method and off-limits folders when testing an agent's true reasoning — and in real production debugging, you flip that strength in your favor ("reproduce the bug first, then inspect Git history to find the regression").
4. **Model sizing & credential boundaries**:
   1. Smaller models (like Luna) are fast and cost-effective for focused detective work in a small codebase; reserve top models for planning and multi-file builds.
   2. Give agents broad database/tool access only on local dev/Docker containers — **never** production or cloud-admin credentials.

---

## 6. Real-Time Fan-Out with Socket.IO & Redis Backplane

**Reference files:** `codex-project-notes/17. Socket.io & Redis.html`, `18. Implementing the Real-Time Updates.html`, `codex-project-code/part-4-realtime-socketio-redis/`

### Concept

HTTP is strictly request-response: the browser must ask, and the server cannot speak first. Polling every 1–2 seconds wastes server capacity and still feels laggy. Replacing polling with **WebSockets (Socket.IO)** lets the server push live updates to all viewers immediately, while a **Redis pub/sub backplane** ensures those events still reach every viewer when multiple API servers run behind a load balancer.

### How Distributed Real-Time Fan-Out Works

```text
Bidder ──► HTTP POST /bids ──► API Instance 1 ──► Postgres COMMIT
                                     │
                                     ▼ (post-commit publish)
                               Redis Pub/Sub
                              /             \
                             ▼               ▼
                      API Instance 1   API Instance 2
                             │               │
                             ▼ (Socket.IO room: auction:changed)
                         Browser A       Browser B
                             │               │
                             ▼               ▼
                     HTTP GET refetch (source of truth)
```

### Key Mental Models

1. **Socket.IO over raw WebSockets**: Adds named events (`auction:changed`), per-auction **rooms** (browsers only receive updates for the auction they are viewing), and automatic reconnection.
2. **Why Redis pub/sub is needed**: With one API process, in-memory Socket.IO works alone. With multiple API replicas, Browser A may be connected to Instance 1 while Browser B is on Instance 2; Redis pub/sub broadcasts each event across all instances.
3. **Post-commit emission + thin event pattern**:
   1. Emit the socket event **only after** the PostgreSQL transaction commits — never broadcast uncommitted data that might roll back.
   2. Send a lightweight "something changed" signal over the socket and let the browser refetch authoritative state over HTTP, avoiding state drift and complex client-side merge logic.
4. **Agent steering lessons**:
   1. **Prompts bias the model**: Casual jokes (e.g., "100,000 users") turn into over-engineered requirements; write only what you actually mean, and review Mermaid architecture diagrams *before* approving implementation.
   2. **Screenshots as prompts**: For visual/layout defects caught in headed Playwright runs, attaching a screenshot with 2 numbered points beats long text descriptions.
   3. **Branching beats arguing**: If a chat goes off-track, branch into a new chat from the last good message instead of fighting polluted context.

---

## 7. Asynchronous Workflows: Workers, RabbitMQ & Transactional Outbox

**Reference files:** `codex-project-notes/20. Closing Auction Plan.html`, `21. Messaging with RabbitMQ.html`, `codex-project-code/part-6-async-close-rabbitmq/`

### Concept

When an auction's deadline passes, closing the auction and notifying the winner/seller should not depend on a user clicking refresh or a brittle chain of synchronous HTTP calls. Part 6 splits the backend into **three independent processes** — the **API**, an **Auction Close Worker**, and a **Notification Worker** — decoupled by **RabbitMQ** and protected against crashes by the **Transactional Outbox** pattern.

### How the Async Close Pipeline Works

```text
⏱️ Close Worker (polls Postgres with FOR UPDATE SKIP LOCKED)
        │
        ▼ (Single Postgres Transaction)
  1. Mark auction closed + record winner
  2. Insert event row into outbox table
        │
        ▼ (Publish + RabbitMQ publisher confirm → mark outbox published)
🐇 RabbitMQ (Exchange ──► routing key: auction.closed ──► Queue)
        │
        ▼ (At-least-once delivery + manual ack)
🔔 Notification Worker (UNIQUE (event, recipient) ON CONFLICT DO NOTHING)
        │
        ▼ (Redis + Socket.IO)
🌐 Winner / Seller Modal Popup
```

### Key Mental Models

1. **Loose coupling over HTTP chains**: If the Close Worker called the Notification service directly over HTTP, any downtime in notifications would block closing auctions. With RabbitMQ (exchange → routing key → queue), the producer drops the event and moves on; the consumer processes it when ready.
2. **Polling with `FOR UPDATE SKIP LOCKED`**: Polling Postgres every second is simple, reliable ("boring" is a strength), and `SKIP LOCKED` allows multiple Close Worker replicas to run safely in parallel without grabbing the same expired auction.
3. **The Transactional Outbox problem & solution**:
   1. You cannot wrap a PostgreSQL write and a RabbitMQ publish in one distributed transaction. If the worker crashes between them, the auction closes in Postgres but the notification event is lost forever.
   2. **Fix**: Write the auction close *and* an outbox event row in the **same Postgres transaction**, then publish from the outbox and mark it published only after **RabbitMQ publisher confirms**.
4. **At-least-once delivery & Idempotent Consumers**:
   1. If a consumer crashes before sending `ack`, RabbitMQ redelivers the message.
   2. Enforce "only once" in the database (`PRIMARY KEY`, `UNIQUE` constraints, `ON CONFLICT DO NOTHING`) at every boundary: one close per auction, one outbox event, one notification delivery per `(event, recipient)`, and one modal per notification.

---

## 8. Issue-Driven Autonomy (`/goal`), Git Worktrees & PR Reviews

**Reference files:** `codex-project-notes/22. Codex Goals.html`, `24. Reviewing the Pull Request.html`

### Concept

Interactive turn-by-turn prompting is ideal for exploratory feature design, but for well-scoped backlog tickets you can hand Codex an outcome with **`/goal`**, connect it to GitHub issues via the `gh` CLI, isolate its work in a **Git worktree**, and review the resulting **Pull Request (PR)** like any teammate's contribution.

### Key Mental Models

1. **`/goal` vs. normal turns**: A normal turn executes once and stops. `/goal` runs an autonomous plan → execute → verify → re-plan loop until the success criteria are satisfied (and you can steer it mid-run).
2. **Git worktrees for parallel work**: A worktree checks out a separate branch into its own directory linked to the same Git repo. This lets a background `/goal` (e.g., evaluating a Drizzle ORM migration) run concurrently while you grill and build another part in your main folder without file collisions.
3. **Ticket quality dictates output quality**:
   1. A vague, exploratory issue produces a design decision/ADR (e.g., documenting why to keep plain `pg` instead of migrating to Drizzle).
   2. A concrete issue with explicit acceptance criteria produces ready-to-review code in a PR.
4. **Disciplined PR review checklist**:
   1. Does the PR summary match the issue's acceptance criteria?
   2. Are the changed files strictly where expected?
   3. Read the critical diffs (schema, business logic, security boundaries) line by line.
   4. **Verify test claims**: Agents can over-claim without intending to lie (e.g., running unit tests while skipping slow headed E2E tests). Always list every required verification command explicitly in `AGENTS.md` and ask directly whether E2E tests ran.

---

## 9. Winner Checkout, Signed Webhooks & Replay Safety

**Reference files:** `codex-project-notes/23. Stripe Checkout.html`, `24. Reviewing the Pull Request.html`, `codex-project-code/part-7-winner-checkout/`, `codex-project-code/stripe-service/`

### Concept

Payment handling is security-critical: your backend should never handle raw credit card numbers, never trust prices sent from the browser, and never mark an order "paid" just because a browser redirected to a success URL. Part 7 models real **Stripe Checkout** using a local **Mock Stripe** service (`stripe-service/`) with hosted checkout pages, test cards, and **signed webhooks**.

### End-to-End Winner Checkout Flow

```text
Winner clicks "Complete purchase"
        │
        ▼
⚡ Fastify API (verifies winner + closed auction; owns price; creates pending purchase row)
        │
        ▼ (creates Checkout Session)
Mock Stripe (hosted payment page — card numbers never touch Auction API)
        │
        ▼ (card accepted → signed POST /webhooks/stripe: checkout.session.completed)
⚡ Fastify API (verifies signature + replay-safe transition → marks purchase paid)
        │
        ▼
🌐 Auction UI displays "Paid" badge
```

### Key Mental Models

1. **Server owns the amount**: The browser never tells the API how much to charge; the API reads the authoritative winning bid from PostgreSQL.
2. **Only a signed webhook proves payment**: Browser redirects can be forged or interrupted if a tab closes. The payment provider calls *your* server (`POST /webhooks/stripe`) with a cryptographically signed event to confirm settlement.
3. **Replay safety (idempotency) everywhere**:
   1. Webhooks are delivered **at least once** — slow responses trigger retries. Your webhook handler must safely ignore duplicate `checkout.session.completed` deliveries without double-charging or duplicating records.
   2. The same principle applies to database seeds (`ON CONFLICT DO NOTHING`): whenever an operation can run more than once, make repeated executions harmless.
4. **Local mock parity**: Using a realistic local mock (`stripe-service/`) lets you run full headed Playwright checkout tests with zero external accounts, API keys, or real money.

---

## 10. Distributed Observability with OpenTelemetry & Jaeger

**Reference files:** `codex-project-notes/25. Observability.html`, `26. Observability with Jaeger.html`, `codex-project-code/part-8-cross-stack-debugging/`

### Concept

Once an application spans an API, PostgreSQL, Redis, RabbitMQ, two background workers, and a payment service, plain logs cannot tell you where a workflow broke or stalled. **Distributed tracing** with **OpenTelemetry (OTel)** and **Jaeger** stitches every timed step (**span**) across processes and minutes of wall-clock time into one visual **trace** timeline.

### How the "Golden Trace" Stays Connected

```text
🌐 Bid ──► ⚡ auction.bid.accept (creates Trace ID; stores trace context in Postgres)
                                         │ (minutes pass)
                                         ▼
           ⏱️ auction.close ──► auction.closed.publish (puts trace context in RabbitMQ headers)
                                         │
                                         ▼
           🔔 auction.closed.consume (extracts trace context; emits winner/seller notifications)
                                         │
                                         ▼
           ⚡ winner.checkout.start ──► Mock Stripe (create + payment) ──► winner.purchase.mark-paid
```

### Key Mental Models

1. **Three observability signals**:
   1. **Logs**: Detailed text lines per service (hard to stitch across distributed hops).
   2. **Metrics**: Aggregated numbers over time (great for dashboards/alerts, bad for debugging one specific user's failure).
   3. **Traces**: Parent/child trees of timed **spans** following one workflow end to end across services.
2. **OTel → OTLP → Jaeger**: OpenTelemetry inside each Node.js service creates spans and exports them via the standard **OTLP** wire protocol to Jaeger, which stores and visualizes them (`http://localhost:16686`).
3. **Trace context propagation across async boundaries**: HTTP calls propagate trace headers automatically, but **async handoffs break traces** unless you explicitly persist the trace context in the **database outbox row** and copy it into **RabbitMQ message headers**.
4. **High signal beats noisy data**:
   1. Turn off noisy low-value auto-instrumentation and define meaningful business spans (`auction.bid.accept`, `auction.close`, `winner.checkout.start`).
   2. **PII hygiene**: Record IDs and amounts in span tags — never names, emails, or card numbers.
   3. **Reserve red error spans for real failures**: Rejected low bids or declined test cards are normal business outcomes, not crashes. If normal rejections turn spans red, real failures (`ECONNREFUSED`, timeouts, slow `805ms` queries) get drowned out.
5. **Cross-stack debugging with agents**: Agents excel at reading Jaeger traces to pinpoint a broken service, port mismatch, or slow query — just restrict them to **read-only access** in production environments.

---

## How All Building Blocks Connect

This module pairs **two reinforcing tracks** that evolve together from Part 1 to Part 8:

1. **The Backend Architecture Progression**:
   1. **Part 1 (`part-1-foundation`)**: Vertical health slice (`React → Fastify → Postgres`) + Docker Compose baseline.
   2. **Part 2 (`part-2-create-auction-and-bid`)**: Auctions, users, bids, integer cents, UTC timestamps, Zod validation, plain SQL migrations.
   3. **Part 3 (`part-3-business-rules-concurrency`)**: `SELECT … FOR UPDATE` row locking, injected app clock, authoritative closing, typed `409 Conflict` recovery, headed Playwright bidding-war tests.
   4. **Part 4 (`part-4-realtime-socketio-redis`)**: Post-commit WebSocket fan-out via Socket.IO rooms + Redis pub/sub backplane for horizontal scale.
   5. **Part 5 (`part-5-hidden-defect-review`)**: Seeded `FOR SHARE` concurrency defect proving why sequential tests miss races and how targeted agent investigation catches them.
   6. **Part 6 (`part-6-async-close-rabbitmq`)**: Polling close worker (`SKIP LOCKED`) + transactional outbox + RabbitMQ + idempotent notification worker.
   7. **Part 7 (`part-7-winner-checkout` + `stripe-service`)**: Hosted Stripe-style checkout, server-owned pricing, replay-safe signed webhooks.
   8. **Part 8 (`part-8-cross-stack-debugging`)**: OpenTelemetry + Jaeger end-to-end "golden trace" across HTTP, Postgres, RabbitMQ, workers, and Mock Stripe.
2. **The AI-Assisted Engineering Loop**:
   1. **Lock guardrails** in `AGENTS.md` and custom skills.
   2. **Grill before building** (`GRILL.md`, ADRs, Mermaid diagrams) and slice work into 2–4 browser-reviewable vertical slices.
   3. **Enforce back pressure** with automated tests, type checks, headed Playwright runs, fresh-chat commits, and cross-model reviews.
   4. **Scale your workflow** with context hygiene (compaction, side chats, one chat per task), cheaper models guarded by tests, and `/goal` + Git worktrees for issue-driven PRs.

---

## Quick Self-Check Questions

1. **Why is `SELECT … FOR UPDATE` preferred over `READ COMMITTED` alone or `SERIALIZABLE` for handling simultaneous bids on an auction?**
   - `READ COMMITTED` alone allows check-then-act races where multiple concurrent requests read the same old price and insert duplicate bids. `SELECT … FOR UPDATE` locks only that single auction row so competing bids serialize cleanly without blocking other auctions or requiring `SERIALIZABLE` retry loops.
2. **Why does changing `FOR UPDATE` to `FOR SHARE` break bidding concurrency while leaving normal unit tests green?**
   - `FOR SHARE` permits multiple concurrent transactions to read the same auction row simultaneously, reintroducing the check-then-act race. Sequential unit tests only send one request at a time, so only a concurrent test (like the 4-window bidding war) exposes it.
3. **Why inject an app clock instead of calling `Date.now()` directly inside auction-closing logic?**
   - Calling `Date.now()` couples business rules to real wall-clock time, making exact boundary tests (`1ms` before vs. after `endsAt`) impossible without waiting. An injected clock lets tests control time deterministically and ensures a single time source read *after* acquiring the row lock.
4. **Why does Socket.IO need a Redis pub/sub backplane, and why should events emit only after the database commits?**
   - With multiple API server instances behind a load balancer, a browser connected to Instance 2 would miss bids processed by Instance 1 unless Redis fans events out to all instances. Emitting *after* `COMMIT` prevents broadcasting bids that later roll back.
5. **What failure mode does the Transactional Outbox solve between PostgreSQL and RabbitMQ?**
   - Because Postgres and RabbitMQ cannot share a single atomic transaction, a crash after closing an auction in Postgres but before publishing to RabbitMQ would permanently lose the close event. Writing the state change and outbox row in the same Postgres transaction guarantees the event is persisted and eventually published.
6. **Why must both RabbitMQ notification consumers and Stripe webhook handlers be idempotent (replay-safe)?**
   - Both message queues and webhooks provide **at-least-once** delivery, meaning crashes or slow responses cause duplicate deliveries. Enforcing uniqueness in the database (`UNIQUE`, `ON CONFLICT DO NOTHING`) ensures processing the same event twice produces the same final state with no duplicate popups or payments.
7. **How does a single Jaeger trace stay connected across a bid, an auction close minutes later, and a notification worker?**
   - By persisting the OpenTelemetry trace context in the PostgreSQL outbox row when the bid/close is recorded, propagating it in RabbitMQ message headers, and extracting it in the notification worker so each process continues the same trace ID instead of starting disconnected traces.
