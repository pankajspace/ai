<!--
Source: 20-codex-fullstack-engineering.html
Title: 20. Fullstack Backend Engineering with Codex | AI Study | TechToday
Description: Plan mode, concurrency defects, Socket.io + Redis real-time updates, RabbitMQ, Stripe Checkout, and Jaeger OTel.
-->

# 20. Fullstack Backend Engineering with Codex

A fast, conceptual revision guide for `04-codex`. Covers both **how to direct an AI coding agent with engineering discipline** (grilling, vertical slices, `AGENTS.md`, context hygiene, cross-model reviews, `/goal`, worktrees) and **the real backend architecture** built across Parts 1–8 of the Auction House app (PostgreSQL row locking, Redis + Socket.IO real-time fan-out, RabbitMQ transactional outbox, Stripe-style webhooks, and OpenTelemetry + Jaeger tracing).

## Table of Contents

1. [Codex as a Coding Agent, Thinking Levels & Cost Control](#1-codex-as-a-coding-agent-thinking-levels-cost-control)
2. [Tech Stack, Vertical Slices & Agent Guardrails (`AGENTS.md` & Skills)](#2-tech-stack-vertical-slices-agent-guardrails-agentsmd-skills)
3. [Plan Mode, Grilling, ADRs & Context Hygiene](#3-plan-mode-grilling-adrs-context-hygiene)
4. [Concurrency, Race Conditions & PostgreSQL Row Locking](#4-concurrency-race-conditions-postgresql-row-locking)
5. [Code Reviews, Cross-Model Blind Spots & Defect Investigation](#5-code-reviews-cross-model-blind-spots-defect-investigation)
6. [Real-Time Fan-Out with Socket.IO & Redis Backplane](#6-real-time-fan-out-with-socketio-redis-backplane)
7. [Asynchronous Workflows: Workers, RabbitMQ & Transactional Outbox](#7-asynchronous-workflows-workers-rabbitmq-transactional-outbox)
8. [Issue-Driven Autonomy (`/goal`), Git Worktrees & PR Reviews](#8-issue-driven-autonomy-goal-git-worktrees-pr-reviews)
9. [Winner Checkout, Signed Webhooks & Replay Safety](#9-winner-checkout-signed-webhooks-replay-safety)
10. [Distributed Observability with OpenTelemetry & Jaeger](#10-distributed-observability-with-opentelemetry-jaeger)
11. [How All Building Blocks Connect](#11-how-all-building-blocks-connect)
12. [Quick Self-Check Questions](#12-quick-self-check-questions)
---

<a id="1-codex-as-a-coding-agent-thinking-levels-cost-control"></a>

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

---

<a id="2-tech-stack-vertical-slices-agent-guardrails-agentsmd-skills"></a>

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

### Code Reference

**Docker Compose** (`codex-project-code/docker-compose.yml`)

```yaml
services:
  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: auction
      POSTGRES_PASSWORD: auction
      POSTGRES_DB: postgres
    # Map to non-default host port 55432 to avoid colliding with a local Postgres instance.
    ports:
      - "55432:5432"
    # Healthcheck lets dependent setup scripts wait until Postgres accepts SQL connections.
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U auction -d postgres"]
      interval: 2s
      timeout: 5s
      retries: 10
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    # Disable RDB snapshots and AOF persistence: Redis is used only for ephemeral pub/sub & cache.
    command: ["redis-server", "--save", "", "--appendonly", "no"]
    # Bind to loopback (127.0.0.1) so local dev services are not exposed on the LAN.
    ports:
      - "127.0.0.1:56379:6379"
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 2s
      timeout: 5s
      retries: 10

  rabbitmq:
    image: rabbitmq:4-management-alpine
    environment:
      RABBITMQ_DEFAULT_USER: auction
      RABBITMQ_DEFAULT_PASS: auction
    # 56726 = AMQP broker port; 15676 = web management UI for inspecting queues and DLQs.
    ports:
      - "127.0.0.1:56726:5672"
      - "127.0.0.1:15676:15672"
    # RabbitMQ boots slower than Redis/Postgres, so allow up to 20 retries (40s).
    healthcheck:
      test: ["CMD", "rabbitmq-diagnostics", "-q", "ping"]
      interval: 2s
      timeout: 5s
      retries: 20
    volumes:
      - rabbitmq_data:/var/lib/rabbitmq

  jaeger:
    image: jaegertracing/all-in-one:1.76.0
    environment:
      # Whitelist every multi-bidder dev origin (including subdomains) so browser OTLP spans pass CORS.
      COLLECTOR_OTLP_HTTP_CORS_ALLOWED_ORIGINS: "http://localhost:5106,http://127.0.0.1:5106,http://bidder-two.localhost:5106,http://bidder-three.localhost:5106,http://localhost:5107,http://127.0.0.1:5107,http://bidder-two.localhost:5107,http://bidder-three.localhost:5107,http://localhost:5108,http://127.0.0.1:5108,http://bidder-two.localhost:5108,http://bidder-three.localhost:5108"
      COLLECTOR_OTLP_HTTP_CORS_ALLOWED_HEADERS: "Content-Type"
    # Enable OTLP receiver so Node/browser OpenTelemetry SDKs can push traces directly to Jaeger.
    command:
      - "--collector.otlp.enabled=true"
    # 16686 = Jaeger UI; 4318 = OTLP/HTTP trace ingestion endpoint.
    ports:
      - "127.0.0.1:16686:16686"
      - "127.0.0.1:4318:4318"
    # Port 14269 is Jaeger's internal admin/health endpoint.
    healthcheck:
      test: ["CMD", "wget", "-q", "--spider", "http://localhost:14269/"]
      interval: 2s
      timeout: 5s
# ... (see full file: docker-compose.yml)
```

**Usage & Sample Output:**

```text
$ docker compose up -d
[+] Running 5/5
 ✔ Network codex-project-code_default       Created                 0.1s
 ✔ Container codex-project-code-postgres-1  Healthy                 3.4s
 ✔ Container codex-project-code-redis-1     Healthy                 2.6s
 ✔ Container codex-project-code-rabbitmq-1  Healthy                 9.8s
 ✔ Container codex-project-code-jaeger-1    Healthy                 2.9s

$ docker compose ps --format "table {{.Service}}\t{{.Status}}\t{{.Ports}}"
SERVICE    STATUS                    PORTS
jaeger     Up 14 seconds (healthy)   127.0.0.1:4318->4318/tcp, 127.0.0.1:16686->16686/tcp
postgres   Up 14 seconds (healthy)   0.0.0.0:55432->5432/tcp
rabbitmq   Up 14 seconds (healthy)   127.0.0.1:56726->5672/tcp, 127.0.0.1:15676->15672/tcp
redis      Up 14 seconds (healthy)   127.0.0.1:56379->6379/tcp
```

---

<a id="3-plan-mode-grilling-adrs-context-hygiene"></a>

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

### Code Reference

**App** (`codex-project-code/part-2-create-auction-and-bid/server/src/app.ts`)

```typescript
import { randomUUID } from 'node:crypto';
import Fastify from 'fastify';
import pg from 'pg';
import { z } from 'zod';

// Fall back to the local Docker Compose Postgres instance for Part 2's isolated database.
const connectionString = process.env.DATABASE_URL ?? 'postgres://auction:auction@localhost:55432/auction_part_2';

// Validate query/path params at the HTTP boundary before touching SQL.
const listQuerySchema = z.object({ q: z.string().trim().max(100).optional() });
const slugParamsSchema = z.object({ slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/) });
const categorySchema = z.enum(['GPUs', 'CPUs', 'Memory', 'Chassis', 'Networking', 'Cooling']);

// Enforce domain invariants with Zod: integer cents avoid floating-point money bugs,
// and the refine check ensures an auction cannot be created already expired or closing immediately.
const createAuctionSchema = z.object({
  userId: z.number().int().positive(),
  title: z.string().trim().min(3).max(120),
  category: categorySchema,
  description: z.string().trim().min(10).max(4000),
  condition: z.string().trim().min(2).max(100),
  location: z.string().trim().min(2).max(100),
  startingPriceCents: z.number().int().positive().max(1_000_000_000),
  endsAt: z.string().datetime({ offset: true }),
}).refine((auction) => Date.parse(auction.endsAt) > Date.now() + 60_000, {
  message: 'Closing time must be in the future',
  path: ['endsAt'],
});

const createBidSchema = z.object({
  userId: z.number().int().positive(),
  amountCents: z.number().int().positive().max(1_000_000_000),
});

// Map display categories to frontend artwork asset keys.
const artByCategory = {
  GPUs: 'gpu',
  CPUs: 'cpu',
  Memory: 'memory',
  Chassis: 'chassis',
  Networking: 'switch',
  Cooling: 'cooling',
} as const;

// Produce URL-safe slugs: NFKD decomposes accents so diacritics can be stripped cleanly,
// and fallback to 'auction' if the title had only punctuation.
function slugify(title: string): string {
  return title.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80) || 'auction';
  // -> 'NVIDIA RTX 4090 Founders Edition' -> 'nvidia-rtx-4090-founders-edition'
}

// Mirrors the joined SQL projection returned by auction listing and detail queries.
type AuctionRow = {
  slug: string;
  title: string;
  kicker: string;
  category: string;
  art: string;
  current_price_cents: number;
  bid_count: number;
  current_bidder: string | null;
  ends_at: Date;
  seller_id: number;
  seller_display_name: string;
  seller_handle: string;
  location: string;
  condition: string;
  description: string;
// ... (see full file: app.ts)
```

**Usage & Sample Output:**

```text
$ curl -s -X POST http://localhost:4002/api/auctions \
  -H "Content-Type: application/json" \
  -d '{"userId":1,"title":"NVIDIA RTX 4090 Founders Edition","category":"GPUs","description":"Lightly used in climate-controlled rack, original box included.","condition":"Mint","location":"Austin, TX","startingPriceCents":140000,"endsAt":"2026-12-03T18:00:00Z"}' | jq
{
  "slug": "nvidia-rtx-4090-founders-edition",
  "title": "NVIDIA RTX 4090 Founders Edition",
  "category": "GPUs",
  "art": "gpu",
  "currentPriceCents": 140000,
  "bidCount": 0,
  "currentBidder": null,
  "endsAt": "2026-12-03T18:00:00.000Z"
}

$ curl -s -X POST http://localhost:4002/api/auctions/nvidia-rtx-4090-founders-edition/bids \
  -H "Content-Type: application/json" \
  -d '{"userId":2,"amountCents":145000}' | jq
{
  "slug": "nvidia-rtx-4090-founders-edition",
  "currentPriceCents": 145000,
  "bidCount": 1,
  "currentBidder": "bidder-two"
}
```

---

<a id="4-concurrency-race-conditions-postgresql-row-locking"></a>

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

### Code Reference

**App** (`codex-project-code/part-8-cross-stack-debugging/server/src/app.ts`)

```typescript
import { randomUUID } from 'node:crypto';
import Fastify from 'fastify';
import pg from 'pg';
import { z } from 'zod';
// Real-time event contract published over Redis/SSE when bids, closes, or payments mutate an auction.
import type { AuctionChangedEvent } from './realtime.js';
// Payment client + HMAC signature verification + Zod payload schema for mock Stripe webhooks.
import {
  createMockStripeClient,
  type StripeClient,
  StripeSessionNotFoundError,
  stripeWebhookEventSchema,
  verifyStripeSignature,
} from './payments.js';
// Distributed tracing helpers: propagate W3C traceparent across HTTP, RabbitMQ jobs, and Stripe callbacks.
import {
  activeTraceparent,
  contextFromHeaders,
  contextFromTraceparent,
  withBusinessSpan,
} from './tracing.js';

const connectionString = process.env.DATABASE_URL ?? 'postgres://auction:auction@localhost:55432/auction_part_8';

const listQuerySchema = z.object({ q: z.string().trim().max(100).optional() });
const slugParamsSchema = z.object({ slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/) });
const categorySchema = z.enum(['GPUs', 'CPUs', 'Memory', 'Chassis', 'Networking', 'Cooling']);

// Part 8 drops the >60s refine constraint so cross-stack tests can create fast-closing auctions.
const createAuctionSchema = z.object({
  userId: z.number().int().positive(),
  title: z.string().trim().min(3).max(120),
  category: categorySchema,
  description: z.string().trim().min(10).max(4000),
  condition: z.string().trim().min(2).max(100),
  location: z.string().trim().min(2).max(100),
  startingPriceCents: z.number().int().positive().max(1_000_000_000),
  endsAt: z.string().datetime({ offset: true }),
});

const createBidSchema = z.object({
  userId: z.number().int().positive(),
  amountCents: z.number().int().positive().max(1_000_000_000),
});
// Checkout endpoints accept userId either in JSON body (POST) or coerced from query string (GET).
const checkoutBodySchema = z.object({ userId: z.number().int().positive() });
const checkoutQuerySchema = z.object({ userId: z.coerce.number().int().positive() });
// -> parses query string { userId: '2' } -> { userId: 2 }

const artByCategory = {
  GPUs: 'gpu',
  CPUs: 'cpu',
  Memory: 'memory',
  Chassis: 'chassis',
  Networking: 'switch',
  Cooling: 'cooling',
} as const;

function slugify(title: string): string {
  return title.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80) || 'auction';
}

type AuctionRow = {
  slug: string;
  title: string;
// ... (see full file: app.ts)
```

**Usage & Sample Output:**

```text
$ curl -s -X POST http://localhost:4008/api/auctions/rtx-4090-fe/checkout \
  -H "Content-Type: application/json" \
  -H "traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01" \
  -d '{"userId":2}' | jq
{
  "sessionId": "cs_test_9c8f1a2b",
  "checkoutUrl": "http://localhost:4242/checkout/cs_test_9c8f1a2b",
  "status": "open",
  "amountCents": 145000
}

# After mock-stripe delivers signed POST /api/webhooks/stripe with the same traceparent:
# HTTP/1.1 200 OK
# {"received":true,"auctionSlug":"rtx-4090-fe","paymentStatus":"paid"}
```

---

<a id="5-code-reviews-cross-model-blind-spots-defect-investigation"></a>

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

### Code Reference

**Auctionclose** (`codex-project-code/part-8-cross-stack-debugging/web/src/auctionClose.ts`)

```typescript
// Injectable clock/timer interface so unit tests can advance time deterministically without real sleeps.
export type AuctionCloseRefreshEnvironment = {
  now(): number;
  setTimeout(callback: () => void, delayMs: number): number;
  clearTimeout(timer: number): void;
};

// Default runtime adapter bound to the browser's global clock and timers.
const browserEnvironment: AuctionCloseRefreshEnvironment = {
  now: () => Date.now(),
  setTimeout: (callback, delayMs) => window.setTimeout(callback, delayMs),
  clearTimeout: (timer) => window.clearTimeout(timer),
};

// Ensures the UI learns the final close outcome even if an SSE/realtime close event is missed
// or the backend worker finishes closing the auction slightly after `endsAt`.
export function watchAuctionCloseOutcome(
  endsAt: string,
  closedAt: string | null,
  refresh: () => Promise<void>,
  environment: AuctionCloseRefreshEnvironment = browserEnvironment,
): () => void {
  // Already closed on the server — no polling needed; return a no-op disposer.
  if (closedAt) return () => undefined;

  let stopped = false;
  let timer: number | null = null;
  const deadline = Date.parse(endsAt);
  // -> epoch ms for '2026-12-02T14:00:05.000Z'

  const schedule = (delayMs: number) => {
    timer = environment.setTimeout(() => {
      timer = null;
      // Swallow transient network errors so a single failed fetch never kills the retry loop,
      // then poll every 1s until the caller sees `closedAt` and invokes the cleanup callback.
      void refresh().catch(() => undefined).finally(() => {
        if (!stopped) schedule(1_000);
        // -> retries 1s later (e.g. 14:00:06.018Z) until closedAt is set & cleanup runs
      });
    }, delayMs);
  };

  // Sleep until the exact auction deadline (or fire immediately if already past `endsAt`).
  schedule(Math.max(0, deadline - environment.now()));
  // -> at 14:00:00.000Z: Math.max(0, 5000) = 5000 ms (fires at 14:00:05.000Z)

  // Return a React useEffect-compatible cleanup function that halts any future retry.
  return () => {
    stopped = true;
    if (timer !== null) environment.clearTimeout(timer);
  };
}
```

**Usage & Sample Output:**

```text
// Example usage in a React effect or test harness:
const stopWatching = watchAuctionCloseOutcome(
  '2026-12-02T14:00:05.000Z',
  null,
  async () => {
    const auction = await fetchAuction('rtx-4090-fe');
    console.log('refreshed closedAt:', auction.closedAt);
    if (auction.closedAt) stopWatching();
  },
);

// Console timeline (assuming current time is 14:00:00.000Z):
// [14:00:05.002Z] refreshed closedAt: null                     // fires at deadline
// [14:00:06.018Z] refreshed closedAt: 2026-12-02T14:00:05.412Z // 1s retry sees worker result -> stops
```

---

<a id="6-real-time-fan-out-with-socketio-redis-backplane"></a>

## 6. Real-Time Fan-Out with Socket.IO & Redis Backplane

**Reference files:** `codex-project-notes/17. Socket.io & Redis.html`, `18. Implementing the Real-Time Updates.html`, `codex-project-code/part-4-realtime-socketio-redis/`

### Concept

HTTP is strictly request-response: the browser must ask, and the server cannot speak first. Polling every 1–2 seconds wastes server capacity and still feels laggy. Replacing polling with **WebSockets (Socket.IO)** lets the server push live updates to all viewers immediately, while a **Redis pub/sub backplane** ensures those events still reach every viewer when multiple API servers run behind a load balancer.

### How Distributed Real-Time Fan-Out Works

<!-- diagram:m20-d1 -->
**Figure 1: Row-Locked Bid Commit & Redis Socket.IO Fan-Out — LIVE AUCTIONS**

*Competing bids serialize on one PostgreSQL row via SELECT ... FOR UPDATE; only after COMMIT does Redis Pub/Sub broadcast a thin Socket.IO signal across API replicas for coalesced HTTP refetching.*

```mermaid
flowchart LR
    E["Bidder POST /bids"] --> H["PG Lock + Redis"]
    H --> B0["API Replica 1 Room"]
    B0 --> S["Browser Refetch"]
    H --> B1["API Replica 2 Room"]
    B1 --> S["Browser Refetch"]
```
<!-- /diagram:m20-d1 -->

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

### Code Reference

**Liveauction.Test** (`codex-project-code/part-8-cross-stack-debugging/web/src/liveAuction.test.ts`)

```typescript
import { describe, expect, it, vi } from 'vitest';
import { createRefreshCoalescer } from './liveAuction';

describe('live auction refresh coalescing', () => {
  it('turns overlapping requests into one in-flight and one trailing refresh', async () => {
    let releaseFirst: (() => void) | undefined;
    // First call pauses on a deferred promise so we can trigger overlapping SSE events while it's in flight.
    const refresh = vi.fn()
      .mockImplementationOnce(() => new Promise<void>((resolve) => {
        releaseFirst = resolve;
      }))
      .mockResolvedValue(undefined);
    const coalescedRefresh = createRefreshCoalescer(refresh);

    // Three rapid events arrive; only the first starts immediately while the other two coalesce into one pending run.
    const first = coalescedRefresh();
    const second = coalescedRefresh();
    const third = coalescedRefresh();
    // -> first is in-flight; second & third share a single queued trailing refresh
    expect(refresh).toHaveBeenCalledTimes(1);

    // Completing the first refresh drains the single trailing refresh so the UI still sees the latest state.
    releaseFirst?.();
    await Promise.all([first, second, third]);
    // -> first resolves -> queued trailing refresh executes once -> total calls = 2

    expect(refresh).toHaveBeenCalledTimes(2);
  });

  it('allows a later event to retry after a failed background refresh', async () => {
    // Verify the coalescer resets its in-flight state in a `finally` block so a rejected fetch doesn't wedge it.
    const refresh = vi.fn()
      .mockRejectedValueOnce(new Error('temporary read failure'))
      .mockResolvedValue(undefined);
    const coalescedRefresh = createRefreshCoalescer(refresh);

    await expect(coalescedRefresh()).rejects.toThrow('temporary read failure');
    await expect(coalescedRefresh()).resolves.toBeUndefined();
    expect(refresh).toHaveBeenCalledTimes(2);
  });
});
```

**Sample Output:**

```text
$ npx vitest run src/liveAuction.test.ts

 RUN  v3.1.1 /workspace/codex-project-code/part-8-cross-stack-debugging/web

 ✓ src/liveAuction.test.ts (2 tests) 6ms
   ✓ live auction refresh coalescing (2)
     ✓ turns overlapping requests into one in-flight and one trailing refresh 3ms
     ✓ allows a later event to retry after a failed background refresh 2ms

 Test Files  1 passed (1)
      Tests  2 passed (2)
   Duration  412ms
```

---

<a id="7-asynchronous-workflows-workers-rabbitmq-transactional-outbox"></a>

## 7. Asynchronous Workflows: Workers, RabbitMQ & Transactional Outbox

**Reference files:** `codex-project-notes/20. Closing Auction Plan.html`, `21. Messaging with RabbitMQ.html`, `codex-project-code/part-6-async-close-rabbitmq/`

### Concept

When an auction's deadline passes, closing the auction and notifying the winner/seller should not depend on a user clicking refresh or a brittle chain of synchronous HTTP calls. Part 6 splits the backend into **three independent processes** — the **API**, an **Auction Close Worker**, and a **Notification Worker** — decoupled by **RabbitMQ** and protected against crashes by the **Transactional Outbox** pattern.

### How the Async Close Pipeline Works

<!-- diagram:m20-d2 -->
**Figure 2: Transactional Outbox & Idempotent RabbitMQ Workers — ASYNC OUTBOX**

*Writing the auction close and outbox event in one PostgreSQL transaction prevents lost events on crash, while UNIQUE database constraints make at-least-once RabbitMQ redeliveries harmless.*

```mermaid
flowchart LR
    S0["Close Worker: • 1s expired poll · • FOR UPDATE SKIP"]
    S1["Postgres + Outbox: • Sets closed_at · • Inserts outbox row"]
    S2["RabbitMQ Broker: • Publisher confirms · • Key: auction.closed"]
    S3["Notify Worker: • UNIQUE (evt, user) · • ON CONFLICT skip"]
    S0 --> S1
    S1 --> S2
    S2 --> S3
```
<!-- /diagram:m20-d2 -->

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

---

<a id="8-issue-driven-autonomy-goal-git-worktrees-pr-reviews"></a>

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

---

<a id="9-winner-checkout-signed-webhooks-replay-safety"></a>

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

---

<a id="10-distributed-observability-with-opentelemetry-jaeger"></a>

## 10. Distributed Observability with OpenTelemetry & Jaeger

**Reference files:** `codex-project-notes/25. Observability.html`, `26. Observability with Jaeger.html`, `codex-project-code/part-8-cross-stack-debugging/`

### Concept

Once an application spans an API, PostgreSQL, Redis, RabbitMQ, two background workers, and a payment service, plain logs cannot tell you where a workflow broke or stalled. **Distributed tracing** with **OpenTelemetry (OTel)** and **Jaeger** stitches every timed step (**span**) across processes and minutes of wall-clock time into one visual **trace** timeline.

### How the "Golden Trace" Stays Connected

<!-- diagram:m20-d3 -->
**Figure 3: Stripe Webhook & OpenTelemetry Golden Trace — OTEL + STRIPE**

*Persisting W3C traceparent across PostgreSQL outbox rows, RabbitMQ headers, and signed Stripe Checkout webhooks stitches asynchronous hops minutes apart into one Jaeger trace.*

```mermaid
flowchart TD
    subgraph TOP["ASYNC BID-TO-CLOSE TRACE PROPAGATION (POSTGRES + RABBITMQ)"]
        direction LR
        T0["1. Bid Accepted"]
        T1["2. Close + Outbox"]
        T2["3. Notify Consume"]
        T0 --> T1
        T1 --> T2
    end
    subgraph BOT["WINNER STRIPE CHECKOUT & SIGNED WEBHOOK SETTLEMENT"]
        direction LR
        B0["4. Checkout Start"]
        B1["5. Mock Stripe :4242"]
        B2["6. Webhook Paid"]
        B0 --> B1
        B1 --> B2
    end
    T2 -.->|"W3C traceparent links close & Stripe webhook"| B0
```
<!-- /diagram:m20-d3 -->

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

### Code Reference

**Otel** (`codex-project-code/stripe-service/src/otel.ts`)

```typescript
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
import { UndiciInstrumentation } from '@opentelemetry/instrumentation-undici';
import { NodeSDK } from '@opentelemetry/sdk-node';
import {
  ParentBasedSampler,
  SamplingDecision,
  type Sampler,
  type SamplingResult,
} from '@opentelemetry/sdk-trace-base';

// Custom root sampler keeps Jaeger focused on business flows:
// only root spans explicitly prefixed with `mock-stripe.` are recorded; noisy healthchecks are dropped.
class StripeRootSampler implements Sampler {
  shouldSample(
    _parentContext: Parameters<Sampler['shouldSample']>[0],
    _traceId: string,
    spanName: string,
  ): SamplingResult {
    return {
      decision: spanName.startsWith('mock-stripe.')
        ? SamplingDecision.RECORD_AND_SAMPLED
        : SamplingDecision.NOT_RECORD,
      // -> 'mock-stripe.checkout.complete' -> RECORD_AND_SAMPLED; 'GET /health' -> NOT_RECORD
    };
  }

  toString(): string {
    return 'StripeRootSampler';
  }
}

// Must be initialized before the HTTP server starts so Undici's `fetch` is patched in time.
const sdk = new NodeSDK({
  serviceName: process.env.OTEL_SERVICE_NAME ?? 'mock-stripe',
  // Skip cloud/host resource detectors to keep local startup fast and deterministic.
  autoDetectResources: false,
  // Respect incoming upstream sampling decisions (from the auction server), falling back to StripeRootSampler for roots.
  sampler: new ParentBasedSampler({ root: new StripeRootSampler() }),
  // Exports OTLP/HTTP spans to OTEL_EXPORTER_OTLP_ENDPOINT (Jaeger on localhost:4318).
  traceExporter: new OTLPTraceExporter(),
  instrumentations: [new UndiciInstrumentation({
    // Prevent orphan HTTP client spans from background traffic outside a traced business operation.
    requireParentforSpans: true,
    // Give outbound webhook calls a domain-meaningful span name instead of generic "HTTP POST".
    requestHook(span, request) {
      if (request.path === '/api/webhooks/stripe') {
        span.updateName('winner.purchase.webhook HTTP');
        // -> renames generic HTTP POST span in Jaeger for /api/webhooks/stripe
      }
    },
  })],
});

sdk.start();

// Flush buffered spans cleanly on container stop or Ctrl+C.
process.once('SIGTERM', () => void sdk.shutdown());
process.once('SIGINT', () => void sdk.shutdown());
```

**Usage & Sample Output:**

```text
$ OTEL_EXPORTER_OTLP_ENDPOINT=http://127.0.0.1:4318 \
  node --import ./dist/otel.js ./dist/index.js
mock-stripe listening on http://127.0.0.1:4242

# Resulting trace tree visible in Jaeger (http://127.0.0.1:16686):
# Trace 4bf92f3577b34da6a3ce929d0e0e4736 (total: 42.6ms)
# ├─ [auction-server] winner.checkout.create            (14.2ms)
# └─ [mock-stripe]    mock-stripe.checkout.complete     (21.8ms)
#    └─ [mock-stripe] winner.purchase.webhook HTTP      (11.4ms)  <- renamed by requestHook
#       └─ [auction-server] winner.purchase.webhook     ( 8.9ms)
```

**Tracing** (`codex-project-code/stripe-service/src/tracing.ts`)

```typescript
import {
  context,
  propagation,
  ROOT_CONTEXT,
  SpanStatusCode,
  trace,
  type Attributes,
  type Context,
  type Span,
} from '@opentelemetry/api';

// Named tracer scopes all manual business spans emitted by the mock Stripe service.
const tracer = trace.getTracer('mock-stripe-business');

// Reconstruct an OpenTelemetry Context from a stored or received W3C `traceparent` header
// so asynchronous callbacks (e.g., webhook delivery) attach to the original checkout trace.
export function contextFromTraceparent(traceparent?: string): Context {
  return traceparent ? propagation.extract(ROOT_CONTEXT, { traceparent }) : ROOT_CONTEXT;
  // -> Context carrying traceId '4bf92f3577b34da6a3ce929d0e0e4736' from stored header
}

// Serialize the currently active span context into a W3C `traceparent` string
// for persisting in DB rows or forwarding over queues/webhooks.
export function activeTraceparent(): string | null {
  const carrier: Record<string, string> = {};
  propagation.inject(context.active(), carrier);
  // -> carrier = { traceparent: '00-4bf92f3577b34da6a3ce929d0e0e4736-a91c4e82f01b3d74-01' }
  return carrier.traceparent ?? null;
}

// Run an async business operation inside a child span: guarantees context activation
// (so outbound Undici fetches inherit this span), error recording, and `span.end()` on every exit path.
export async function withStripeSpan<T>(
  name: string,
  attributes: Attributes,
  parent: Context,
  work: (span: Span) => Promise<T>,
): Promise<T> {
  const span = tracer.startSpan(name, { attributes }, parent);
  return context.with(trace.setSpan(parent, span), async () => {
    try {
      return await work(span);
    } catch (error) {
      // Attach stack trace + mark span ERROR so Jaeger highlights failed payment/webhook attempts.
      span.recordException(error instanceof Error ? error : String(error));
      span.setStatus({ code: SpanStatusCode.ERROR });
      throw error;
    } finally {
      span.end();
    }
  });
}
```

**Usage & Sample Output:**

```text
// Example usage when completing a checkout session and dispatching a webhook:
const parentCtx = contextFromTraceparent(session.traceparent);

await withStripeSpan(
  'mock-stripe.checkout.complete',
  { 'stripe.session_id': session.id, 'auction.slug': session.auctionSlug },
  parentCtx,
  async () => {
    console.log('outbound traceparent:', activeTraceparent());
    await deliverSignedWebhook(session);
  },
);

// Output:
// outbound traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-a91c4e82f01b3d74-01
```

---

<a id="11-how-all-building-blocks-connect"></a>

## 11. How All Building Blocks Connect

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

---

<a id="12-quick-self-check-questions"></a>

## 12. Quick Self-Check Questions


1. **Why is PostgreSQL's `READ COMMITTED` paired with `SELECT ... FOR UPDATE` preferred over `READ COMMITTED` alone or `SERIALIZABLE` for handling simultaneous bids on an auction?**
   - **A.** `READ COMMITTED` alone permits check-then-act races that create duplicate winning bids; `SELECT ... FOR UPDATE` locks only that single auction row so competing bids serialize cleanly without blocking other auctions or requiring `SERIALIZABLE` retry loops.
   - **B.** `SERIALIZABLE` cannot detect concurrent bid conflicts in PostgreSQL, whereas `SELECT ... FOR UPDATE` locks the entire `auctions` table globally.
   - **C.** `SELECT ... FOR UPDATE` bypasses PostgreSQL transactions so bids commit faster without `BEGIN ... COMMIT`.
   - **D.** `READ COMMITTED` automatically rolls back duplicate bids, while `SELECT ... FOR UPDATE` is only used to speed up read-only `GET /api/auctions` queries.
   - **Answer:** **A** — Default `READ COMMITTED` lets concurrent transactions read the same stale price and insert duplicate bids. Locking just the target auction row with `SELECT ... FOR UPDATE` inside a transaction serializes bids per auction without the abort-and-retry complexity of `SERIALIZABLE`.
2. **In `part-5-hidden-defect-review`, why does changing a single word from `FOR UPDATE` to `FOR SHARE` break bidding concurrency while leaving normal unit tests green?**
   - **A.** `FOR SHARE` raises a syntax error only when RabbitMQ is running, so local unit tests skip that code path.
   - **B.** `FOR SHARE` disables Zod schema validation on `amountCents`, which unit tests mock out.
   - **C.** `FOR SHARE` allows multiple concurrent transactions to read the same auction row simultaneously, reintroducing the check-then-act race; sequential unit tests send one request at a time, so only a concurrent test (like a 4-window bidding war) exposes it.
   - **D.** `FOR SHARE` converts integer cents into floating-point dollars only when more than two bidders are logged in.
   - **Answer:** **C** — `SELECT ... FOR UPDATE` acquires an exclusive lock that forces competing writers to wait, whereas `SELECT ... FOR SHARE` permits simultaneous readers. Sequential tests never trigger lock contention, so only a parallel concurrency test catches the regression.
3. **Why should you inject an app clock dependency instead of calling `Date.now()` directly inside auction-closing business logic?**
   - **A.** Node.js disables `Date.now()` inside Fastify route handlers when PostgreSQL transactions are open.
   - **B.** Calling `Date.now()` couples business rules to real wall-clock time, making exact boundary tests (`1ms` before vs. after `endsAt`) flaky or slow; an injected clock enables deterministic testing and ensures one consistent time read after acquiring the row lock.
   - **C.** An injected clock automatically converts browser local time into integer cents before writing to Postgres.
   - **D.** Calling `Date.now()` bypasses UTC `TIMESTAMPTZ` storage in PostgreSQL and writes naive local timestamps.
   - **Answer:** **B** — Injecting a clock lets production use the real system clock while tests control time deterministically to the millisecond. Reading the injected clock *after* acquiring the row lock guarantees the close decision and stored timestamp belong to the exact same serialized moment.
4. **Why does Socket.IO require a Redis pub/sub backplane in production, and why must `auction:changed` events emit only after PostgreSQL `COMMIT`?**
   - **A.** Redis persists WebSocket messages permanently to disk with AOF enabled, and emitting before `COMMIT` slows down browser rendering.
   - **B.** Socket.IO cannot create per-auction rooms without Redis, and emitting after `COMMIT` allows the server to skip HTTP refetching.
   - **C.** Redis replaces PostgreSQL row locking across replicas, and emitting after `COMMIT` prevents CORS errors in Jaeger.
   - **D.** With multiple API replicas behind a load balancer, a browser on Instance 2 would miss bids handled by Instance 1 unless Redis fans events out to all replicas; emitting only after `COMMIT` prevents broadcasting bids that later roll back.
   - **Answer:** **D** — In-memory Socket.IO only reaches sockets on the same Node process; a Redis pub/sub backplane relays room events across all API replicas. Emitting post-commit ensures viewers never receive notifications for rolled-back transactions.
5. **What distributed-systems failure mode does the Transactional Outbox pattern solve between PostgreSQL and RabbitMQ?**
   - **A.** Postgres and RabbitMQ cannot share one atomic transaction, so a crash after closing an auction in Postgres but before publishing to RabbitMQ would permanently lose the close event; writing the close and an outbox row in the same Postgres transaction guarantees eventual publishing.
   - **B.** RabbitMQ cannot route messages with the `auction.closed` key unless every consumer polls PostgreSQL directly every second.
   - **C.** PostgreSQL drops `TIMESTAMPTZ` columns when publishing to AMQP unless an outbox table converts them to strings.
   - **D.** The Transactional Outbox eliminates the need for RabbitMQ publisher confirms or consumer idempotency.
   - **Answer:** **A** — Without an outbox, a crash between `COMMIT` in Postgres and `publish` to RabbitMQ leaves the auction closed with no notification ever sent. Recording both the state change and the outbox event in one local Postgres transaction—then marking it published only after RabbitMQ publisher confirms—prevents lost events.
6. **Why must both RabbitMQ notification consumers and Stripe webhook handlers be idempotent (replay-safe)?**
   - **A.** Both RabbitMQ and Stripe guarantee exactly-once delivery, but Fastify executes every `POST` route twice by default.
   - **B.** Browsers automatically replay `POST /webhooks/stripe` every second until the user refreshes the page.
   - **C.** Both message brokers and webhooks provide at-least-once delivery—crashes before `ack` or slow responses trigger duplicate deliveries—so database uniqueness constraints (`UNIQUE`, `ON CONFLICT DO NOTHING`) ensure repeated processing causes no duplicate notifications or payments.
   - **D.** Idempotency allows the server to skip cryptographic webhook signature verification on retried requests.
   - **Answer:** **C** — At-least-once delivery means duplicates are a normal operating condition, not an edge case. Enforcing uniqueness at the database boundary (`PRIMARY KEY`, `UNIQUE (event, recipient)`, `ON CONFLICT DO NOTHING`) makes replays completely harmless.
7. **How does a single Jaeger 'golden trace' stay connected across a bid, an auction close minutes later, a RabbitMQ notification worker, and Stripe webhook settlement?**
   - **A.** Jaeger automatically merges all spans from the same IP address within a 15-minute window into one trace ID.
   - **B.** By persisting the W3C `traceparent` context in the PostgreSQL outbox row and session record, copying it into RabbitMQ headers and webhook metadata, and extracting it in downstream workers (`contextFromTraceparent`) so each hop continues the same trace ID.
   - **C.** By keeping a single HTTP connection open from bid creation until Stripe checkout completes.
   - **D.** By disabling `ParentBasedSampler` so every service generates a fresh root span with the auction slug as its trace ID.
   - **Answer:** **B** — HTTP libraries propagate trace headers automatically, but async boundaries (DB outbox tables, message queues, delayed webhooks) break traces unless you explicitly persist `activeTraceparent()` and reconstruct the parent context with `contextFromTraceparent()` in each consumer.
8. **In Codex workflows, how do Model, Effort, and Speed differ, and how do Custom Instructions differ from `AGENTS.md`?**
   - **A.** Effort controls network latency while Speed controls reasoning quality; Custom Instructions apply only to one repo while `AGENTS.md` applies globally.
   - **B.** Using a cheaper model removes the need for automated tests; `AGENTS.md` is ignored by Codex unless imported via `@CLAUDE.md`.
   - **C.** Speed and Effort are synonyms for token budget; both Custom Instructions and `AGENTS.md` should list every current file path in the repo.
   - **D.** Model is which brain you pick, Effort controls hidden reasoning tokens (overthinking wastes tokens on simple tasks), and Speed affects only latency; Custom Instructions apply silently across all chats while `AGENTS.md` lives in the repo to scope rules to that codebase.
   - **Answer:** **D** — Choosing the right Model and Effort prevents wasted reasoning tokens, and letting a strong model write plans/tests provides back pressure for cheaper implementation models. `AGENTS.md` scopes rules to a repository, whereas Custom Instructions apply globally across all projects.
9. **Why should you build in vertical slices rather than horizontal layers, and what is the rule for maintaining `AGENTS.md`?**
   - **A.** Vertical slices complete all database migrations across all 8 parts before creating any UI; `AGENTS.md` should document the exact current state of every file.
   - **B.** A vertical slice cuts through DB migration, API endpoint, React UI, and tests at once to deliver one browser-reviewable behavior; curate `AGENTS.md` like a garden by keeping constraints and canonical commands while deleting stale descriptions of current file state.
   - **C.** Vertical slices skip automated tests in favor of text summaries from the agent; `AGENTS.md` is replaced by `GRILL.md` once Part 1 passes.
   - **D.** Vertical slices keep frontend and backend in separate Git repositories; `AGENTS.md` cannot be shared with Claude Code.
   - **Answer:** **B** — Vertical slices (starting with the thin `React -> Fastify -> Postgres` `/api/health` slice) deliver end-to-end verifiable behavior early, and headed Playwright puts you in the reviewer's chair. Keeping `AGENTS.md` focused on durable constraints/commands—and referencing `@AGENTS.md` in `CLAUDE.md`—prevents stale-doc drift.
10. **How does Grilling (`grill-with-docs`) improve on default Plan Mode, and which backend and context-hygiene practices are established alongside it?**
   - **A.** Grilling interviews you in structured rounds before coding to lock edge-case decisions into `GRILL.md` and 2-4 vertical slices; store money as integer `_cents`, timestamps as UTC `TIMESTAMPTZ`, use plain parameterized SQL, and keep chats clean via compaction, side chats, and a new chat per task.
   - **B.** Grilling skips human review by auto-accepting all agent assumptions; store money as `FLOAT` dollars, use an ORM to hide SQL, and keep all 8 parts in one continuous chat thread.
   - **C.** Grilling enforces business rules exclusively in React UI components to reduce Fastify latency, and relies on chat history instead of `GRILL.md` or ADRs.
   - **D.** Grilling runs Playwright tests before writing a database schema, and avoids committing after each slice so all diffs stay in one large PR.
   - **Answer:** **A** — Grilling surfaces architectural assumptions early when changes are free. Pairing it with integer `_cents`, UTC `TIMESTAMPTZ`, parameterized SQL, API-enforced rules (`409 Conflict`), and disciplined context hygiene prevents both backend bugs and long-chat agent drift.
11. **What are the best practices for running AI code reviews and writing debugging prompts when investigating a subtle defect?**
   - **A.** Run `/review` in the same chat that wrote the code using the cheapest model so it remembers its own intent, and always use vague prompts like 'find the bug'.
   - **B.** Treat every `P2` badge as a mandatory release blocker and delegate final triage decisions to the reviewer model.
   - **C.** Give the debugging agent production database credentials so it can reproduce concurrency issues against live customer traffic.
   - **D.** Commit first, run `/review last commit` in a fresh chat with the strongest model (ideally pairing two different models like Codex + Claude to defeat shared blind spots), triage `P1` vs. `P2` as a human, and use prescriptive prompts to control investigation scope.
   - **Answer:** **D** — A fresh chat prevents confirmation bias, cross-model reviews catch blind spots a single model misses, and `P1`/`P2` badges are advisory opinions triaged by the human. Prescriptive prompts prevent shortcutting when testing reasoning—or deliberately direct the agent to reproduce first and check Git history in real debugging.
12. **In the real-time and async-close architecture, how do `createRefreshCoalescer` (thin event pattern) and `FOR UPDATE SKIP LOCKED` work together to keep the system scalable?**
   - **A.** `createRefreshCoalescer` cancels all incoming HTTP responses immediately, while `SKIP LOCKED` forces all Close Worker replicas to process the same expired auction for redundancy.
   - **B.** `createRefreshCoalescer` embeds full auction payloads inside Redis pub/sub messages, while `SKIP LOCKED` disables transactions in the Close Worker.
   - **C.** `createRefreshCoalescer` collapses overlapping socket bursts into one in-flight HTTP refetch plus at most one trailing refresh (resetting state in `finally`), while `FOR UPDATE SKIP LOCKED` lets multiple Close Worker replicas poll expired auctions in parallel without colliding on the same row.
   - **D.** `createRefreshCoalescer` retries failed fetches in an infinite synchronous loop, while `SKIP LOCKED` replaces the need for an outbox table.
   - **Answer:** **C** — Thin socket signals paired with `createRefreshCoalescer` avoid client-side state merge bugs and redundant HTTP floods during bidding wars. On the backend, `FOR UPDATE SKIP LOCKED` lets horizontal Close Worker replicas safely claim distinct expired auctions in parallel.
13. **How do `/goal` and Git worktrees change your engineering workflow for backlog issues, and what must you verify when reviewing an agent-authored PR?**
   - **A.** `/goal` runs an autonomous plan -> execute -> verify -> re-plan loop until acceptance criteria pass, Git worktrees isolate parallel branches in separate directories without file collisions, and PR review must verify test claims directly (e.g., confirming slow headed E2E tests actually ran).
   - **B.** `/goal` executes a single turn and stops immediately; Git worktrees copy the `.git` repository into a new cloud VM; and PR review can trust the agent's summary without reading schema diffs.
   - **C.** Vague exploratory issues always produce production-ready PRs under `/goal`, while concrete issues with acceptance criteria only produce ADRs.
   - **D.** Git worktrees share a single working directory so two `/goal` runs can edit the same file simultaneously.
   - **Answer:** **A** — Unlike a normal turn, `/goal` iterates autonomously until criteria are met, and Git worktrees let a background `/goal` run cleanly in parallel with your main workspace. Because agents can over-claim test coverage (e.g., skipping slow E2E tests), always list required commands in `AGENTS.md` and verify directly.
14. **In Part 7 (Winner Checkout) and Part 8 (OpenTelemetry + Jaeger), which pair of security and observability practices is essential?**
   - **A.** Trust the checkout price sent from the browser and mark the order paid upon redirect to the success URL; log full customer emails and card numbers in Jaeger span attributes.
   - **B.** Mark every rejected low bid (`409 BID_TOO_LOW`) and declined test card as `SpanStatusCode.ERROR` so every business rejection turns red in Jaeger.
   - **C.** Disable `StripeRootSampler` so `/health` probes flood Jaeger with traces, and send raw credit card numbers through Fastify before forwarding to Mock Stripe.
   - **D.** Keep raw card numbers off the Auction API, read the authoritative winning bid from Postgres, mark paid only on a cryptographically verified `POST /webhooks/stripe` event; keep Jaeger high-signal by dropping noisy healthchecks (`StripeRootSampler`), excluding PII from tags, and reserving red error spans for real failures.
   - **Answer:** **D** — Server-owned pricing, hosted checkout, and signed webhooks prevent forged payments. In observability, custom root sampling (`StripeRootSampler`), PII-free IDs/amounts in attributes, and reserving `SpanStatusCode.ERROR` for genuine failures (`ECONNREFUSED`, timeouts, slow queries) keep traces actionable.
