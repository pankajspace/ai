<!--
Source: hld-course.html
Title: High Level Design Course | TechToday
Description: A complete High Level Design (system design) course: Basic covers requirements, estimation, latency and availability math, load balancing, stateless scaling, APIs, datastores, caching, queues, replication, sharding and a full URL shortener design; Advanced covers consistency, consensus, resharding, sagas, streams, overload, cells, multi-region, SLOs, 15 case studies from news feed to payments and LLM serving, plus playbooks and a cheat sheet, with interactive animations and runnable Python and JavaScript code.
Theme-color: #0b0d10
Stylesheets: hld-study.css, ../../site-header.css
Scripts: hld-viz.js, hld-study.js
Back-href: hld-courses.html
Back-label: High Level Design Courses
Footer: High Level Design Course
-->

Navigation: [TechToday](../../index.html) · [← High Level Design Courses](hld-courses.html)

<a id="hld-course"></a>

# High Level Design

High Level Design (HLD) decides which services, datastores, caches and queues a system needs, how data moves between them, and what happens when one of them is slow or dead. Start with **Basic** (16 topics) to learn requirements, estimation, the core building blocks and one full design end to end, then continue to **Advanced** (36 topics) for distributed-data trade-offs, reliability at scale, 15 worked case studies and a problem-solving toolkit. Expand any topic, solution or animation to explore it step by step.

<a id="table-of-contents"></a>

## Table of Contents

**Basic**

1. [What High Level Design Is: Boxes, Arrows & Trade-offs](#1-what-hld-is)
2. [Functional & Non-Functional Requirements](#2-requirements)
3. [Back-of-the-Envelope Estimation](#3-estimation)
4. [Latency, Throughput, Percentiles & Availability Math](#4-latency-throughput-availability)
5. [The Request Path: DNS, CDN, Load Balancer, Service](#5-request-path)
6. [Stateless Services & Horizontal Scaling](#6-stateless-scaling)
7. [API & Data Model Design at the System Boundary](#7-api-and-data-model)
8. [Choosing a Datastore from Access Patterns](#8-choosing-a-datastore)
9. [Caching Essentials](#9-caching-essentials)
10. [Blob Storage & Content Delivery](#10-blob-storage-and-cdn)
11. [Queues & Asynchronous Work](#11-queues-and-async)
12. [Replication & Read Scaling](#12-replication)
13. [Partitioning & Shard Keys](#13-partitioning)
14. [Redundancy, Timeouts, Retries & Graceful Degradation](#14-surviving-failure)
15. [A Repeatable Design Workflow: URL Shortener End to End](#15-url-shortener)
16. [Basic Recap](#16-basic-recap)

**Advanced**

17. [Consistency Models, CAP & PACELC](#17-consistency-cap-pacelc)
18. [Quorums, Leader Election, Leases & Fencing](#18-quorums-leaders-leases)
19. [Consistent Hashing, Hot Keys & Resharding](#19-consistent-hashing)
20. [Caching at Scale: Invalidation, Stampedes & Tiers](#20-caching-at-scale)
21. [Cross-Service Transactions: Sagas, Outbox & Idempotency](#21-sagas-outbox-idempotency)
22. [Event Streams, CQRS & Derived Data](#22-streams-cqrs-derived-data)
23. [Unique IDs, Clocks & Ordering](#23-ids-clocks-ordering)
24. [Probabilistic Structures & Approximate Answers](#24-probabilistic-structures)
25. [Queueing, Backpressure & Load Shedding](#25-overload-control)
26. [Cascading & Metastable Failures](#26-cascading-metastable)
27. [Cells, Shuffle Sharding & Static Stability](#27-cells-shuffle-sharding)
28. [Multi-Region Design & Disaster Recovery](#28-multi-region)
29. [SLOs, Error Budgets & Observability](#29-slo-observability)
30. [Monolith, Modular Monolith, Microservices & Serverless](#30-architecture-styles)
31. [Security Boundaries & Multi-Tenancy](#31-security-multitenancy)
32. [Safe Evolution: Rollouts, Migrations & Compatibility](#32-safe-evolution)
33. [Capacity Planning & Cost](#33-capacity-cost)
34. [Case Study: Distributed Rate Limiter](#34-design-rate-limiter)
35. [Case Study: News Feed](#35-design-news-feed)
36. [Case Study: Chat & Presence](#36-design-chat)
37. [Case Study: Notification System](#37-design-notifications)
38. [Case Study: Typeahead & Search](#38-design-typeahead)
39. [Case Study: Video Streaming](#39-design-video)
40. [Case Study: File Sync & Storage](#40-design-file-sync)
41. [Case Study: Ticket Booking & Flash Sales](#41-design-ticket-booking)
42. [Case Study: Payments & Ledger](#42-design-payments)
43. [Case Study: Ride Hailing & Proximity](#43-design-ride-hailing)
44. [Case Study: Collaborative Editing](#44-design-collaborative-editor)
45. [Case Study: Web Crawler](#45-design-web-crawler)
46. [Case Study: Ad-Click & Metrics Aggregation](#46-design-ad-aggregation)
47. [Case Study: Distributed Job Scheduler](#47-design-job-scheduler)
48. [Case Study: LLM Serving & RAG](#48-design-llm-serving)
49. [How to Approach Different Kinds of Problems](#49-decision-playbook)
50. [Mental Models & Visualisation Guide](#50-mental-models)
51. [Tips, Heuristics & Common Pitfalls](#51-tips-pitfalls)
52. [Cheat Sheet, Templates & Where to Go Next](#52-cheat-sheet)

---

<a id="basic"></a>

## Basic

The everyday system design toolkit: turn a vague prompt into requirements and numbers, assemble the standard building blocks, scale reads and writes, survive failures, and produce one complete design end to end.

<a id="unit-1"></a>

## Unit 1 — Thinking in Systems

Before drawing boxes, learn what a design has to decide, how to pin down requirements, and how to put rough numbers on load, latency and availability.

---

<a id="1-what-hld-is"></a>

## 1. What High Level Design Is: Boxes, Arrows & Trade-offs

### Theory

- **Unit of Thought** `Component + Arrow` <!-- good -->
- **Main Output** `Justified Trade-offs` <!-- great -->
- **Starting Point** `One Server, One DB` <!-- great -->
- **Common Mistake** `Tech Before Need` <!-- bad -->

**High Level Design (HLD)** decides which running components a system has, what each one owns, how they talk, and how the whole keeps working under load and failure. Low Level Design decides what happens *inside* one of those components. HLD exists because the expensive mistakes, such as the wrong data split or a synchronous call where a queue was needed, are made between processes and are painful to undo later.

1. **A box is a responsibility plus state.** For each box, say what it does, what data it owns, and whether it can be killed at any moment without losing anything. If you cannot answer the third question, you have not finished the box.
2. **An arrow is a promise that can break.** Every arrow has a direction, a payload, a rate, a latency and a failure behaviour. Most outages and most follow-up questions live on arrows, not in boxes.
3. **Every component must answer a requirement.** A cache answers "reads are too slow or too many". A queue answers "this work can finish later". If you cannot name the requirement, delete the component.
4. **There is no best design, only a best fit.** Each choice buys one property by spending another: latency for consistency, cost for availability, simplicity for scale. State both sides out loud.
5. **Start simple and let the numbers push you.** One application server with one relational database handles more traffic than most people expect. Add parts when a specific limit is reached.

#### HLD vs LLD on the Same Feature

1. **HLD question:** "Should sending the receipt email block checkout?" The answer is a queue and a worker.
2. **LLD question:** "What interface does the email sender expose, and how do we test it?" The answer is a class design.
3. **Test for the boundary:** if the decision would still matter after rewriting the service in another language, it is HLD.

```text
Example 1: Reading a diagram as a set of promises

  Browser --HTTPS 200 rps--> API --SQL 600 qps--> Primary DB
                              |
                              +--enqueue 5/s--> Queue --> Email worker

  Ask of each arrow: how often? how slow? what if it fails? who retries?
```

> **Analogy** 🎬
>
> **Picture it — city planning vs house plans**
>
> An HLD is the city map: roads, power, water, where the hospital goes. An LLD is one house's floor plan. You can redecorate a house any weekend, but moving the main road after people have built along it takes years. Spend your care on the roads.

> **Interactive animation:** `hld-evolution`

#### When to Use It & How to Approach Problems with It

1. **Write the one-server design first.** It gives you a baseline that satisfies every functional requirement.
2. **Find what breaks first.** Ask which resource (CPU, memory, disk, network, connections, a human) hits its limit at the target load.
3. **Fix that one thing with the smallest change.** Then repeat. The history of changes *is* your justification.

```python
# A design is a set of components, each tied to the requirement that justifies it.
design = {
    "api": "serve create/read requests",
    "primary_db": "orders must survive a crash",
    "queue": "email must not slow down checkout",
    "graph_db": None,  # added because it sounded interesting
}


def unjustified(components):
    return [name for name, reason in components.items() if not reason]


print("remove:", unjustified(design))  # remove: ['graph_db']
```

- **Strength — Early leverage.** An hour on the split between components can save months of migration.
- **Strength — Shared picture.** One diagram lets product, security and operations argue about the same thing.
- **Weakness — Easy to over-build.** Drawing a box costs nothing; running it costs on-call hours every week.
- **Weakness — Hides detail.** A clean arrow can hide a retry storm or a missing index.

> **Key idea**
>
> A good design is one where you can point at any box or arrow and say which requirement put it there and what happens when it fails.

> **Interview**
>
> Interviewers listen for *because*. "I'll add Redis" scores nothing. "Reads are 100 times writes and the same 1% of items get most of them, so a cache removes most database load, and we accept up to 60 seconds of staleness" is a design decision.

### Questions

1. Your checkout calls email, analytics and payment in sequence. What should be on the critical path?

```text
Checkout today (all synchronous):
  payment 300 ms -> email 400 ms -> analytics 150 ms -> respond
Each dependency is available 99.9% of the time.
Find the latency and availability, then redraw the arrows.
```

#### 1. Everything Synchronous **850 ms, 99.7%**

Trace the request as one chain. Latencies add up and availabilities multiply, so every extra link makes the user wait longer and fail more often, even for work they do not care about.

```python
# Approach: treat each synchronous dependency as a link in a chain.
def chain(steps):
    latency = sum(ms for _, ms, _ in steps)
    availability = 1.0
    for _, _, a in steps:
        availability *= a
    return latency, round(availability * 100, 2)


steps = [("payment", 300, 0.999), ("email", 400, 0.999), ("analytics", 150, 0.999)]
print(chain(steps))  # (850, 99.7)
# Trade-off: simplest code, but an email outage now blocks sales.
```

```javascript
// Approach: treat each synchronous dependency as a link in a chain.
function chain(steps) {
    const latency = steps.reduce((sum, s) => sum + s.ms, 0);
    const availability = steps.reduce((p, s) => p * s.up, 1);
    return [latency, (availability * 100).toFixed(2) + "%"];
}

const steps = [{ ms: 300, up: 0.999 }, { ms: 400, up: 0.999 }, { ms: 150, up: 0.999 }];
console.log(chain(steps));  // [ 850, '99.70%' ]
// Trade-off: simplest code, but an email outage now blocks sales.
```

#### 2. Keep Only What the User Waits For **305 ms, 99.89%**

Ask of each step: *does the response change if this has not finished?* Payment yes, email and analytics no. Those two become one durable enqueue, and a worker finishes them later. Picture the diagram splitting into a short solid path and a longer dashed one.

```python
# Approach: only payment and a durable enqueue stay on the critical path.
def critical_path(steps, enqueue_ms=5, queue_up=0.9999):
    must = [s for s in steps if s["blocks_user"]]
    latency = sum(s["ms"] for s in must) + enqueue_ms
    availability = queue_up
    for s in must:
        availability *= s["up"]
    return latency, round(availability * 100, 2)


steps = [
    {"name": "payment", "ms": 300, "up": 0.999, "blocks_user": True},
    {"name": "email", "ms": 400, "up": 0.999, "blocks_user": False},
    {"name": "analytics", "ms": 150, "up": 0.999, "blocks_user": False},
]
print(critical_path(steps))  # (305, 99.89)
# Trade-off: the email is now eventually sent, so the UI must not claim it already was.
```

```javascript
// Approach: only payment and a durable enqueue stay on the critical path.
function criticalPath(steps, enqueueMs = 5, queueUp = 0.9999) {
    const must = steps.filter((s) => s.blocksUser);
    const latency = must.reduce((sum, s) => sum + s.ms, enqueueMs);
    const up = must.reduce((p, s) => p * s.up, queueUp);
    return [latency, (up * 100).toFixed(2) + "%"];
}

console.log(criticalPath([
    { ms: 300, up: 0.999, blocksUser: true },
    { ms: 400, up: 0.999, blocksUser: false },
    { ms: 150, up: 0.999, blocksUser: false },
]));  // [ 305, '99.89%' ]
// Trade-off: the email is now eventually sent, so the UI must not claim it already was.
```

> **Interactive animation:** `q-critical-path`

2. Which single component breaks first as a one-server app grows?

```text
One server: 8 CPU cores, database allows 200 connections, disk does 3,000 writes/s.
Each request: 20 ms CPU, holds a DB connection 50 ms, 1 in 10 requests writes once.
At what request rate does each resource saturate, and which is first?
```

#### 1. Compute Every Ceiling, Take the Minimum **Bottleneck = min**

Do not guess. Convert each resource to "requests per second it can support" and pick the smallest. The mental model is a pipe with several narrow sections: only the narrowest one matters, and widening any other changes nothing.

```python
# Approach: capacity of each resource expressed in the same unit (requests per second).
def ceilings(cores, cpu_ms, conns, hold_ms, disk_wps, write_ratio):
    return {
        "cpu": cores * 1000 / cpu_ms,
        "db_connections": conns * 1000 / hold_ms,
        "disk_writes": disk_wps / write_ratio,
    }


limits = ceilings(cores=8, cpu_ms=20, conns=200, hold_ms=50, disk_wps=3000, write_ratio=0.1)
print(limits)  # {'cpu': 400.0, 'db_connections': 4000.0, 'disk_writes': 30000.0}
print("first to break:", min(limits, key=limits.get))  # first to break: cpu
# Next step: CPU is on the app tier, so add app servers, then recompute.
```

```javascript
// Approach: capacity of each resource expressed in the same unit (requests per second).
function ceilings({ cores, cpuMs, conns, holdMs, diskWps, writeRatio }) {
    return {
        cpu: (cores * 1000) / cpuMs,
        dbConnections: (conns * 1000) / holdMs,
        diskWrites: diskWps / writeRatio,
    };
}

const limits = ceilings({ cores: 8, cpuMs: 20, conns: 200, holdMs: 50, diskWps: 3000, writeRatio: 0.1 });
console.log(limits);  // { cpu: 400, dbConnections: 4000, diskWrites: 30000 }
console.log("first to break:", Object.entries(limits).sort((a, b) => a[1] - b[1])[0][0]);
// first to break: cpu
// Next step: CPU is on the app tier, so add app servers, then recompute.
```

- **Tip:** after fixing one bottleneck, always recompute. With 11 app servers the CPU ceiling passes 4,000 and database connections become the new limit.

> **Interactive animation:** `q-first-bottleneck`

<a id="2-requirements"></a>

## 2. Functional & Non-Functional Requirements

### Theory

- **Functional** `What it does` <!-- good -->
- **Non-Functional** `How well, in numbers` <!-- great -->
- **Good List Size** `3 + 3 to 5` <!-- great -->
- **Vague Word** `Fast, scalable` <!-- bad -->

**Functional requirements** say what users can do ("upload a photo"). **Non-functional requirements** say how well the system must do it ("the photo appears for followers within 5 seconds, 99% of the time"). The first list decides your API and data. The second list decides almost everything else in the architecture.

1. **Take the three features that matter.** Phrase them as "Users can ...". Write the rest under *out of scope* so nobody thinks you forgot them.
2. **Make every quality a number with a condition.** "Low latency" cannot be tested. "p99 feed load under 300 ms at 50,000 rps" can.
3. **Ask which quality wins when two conflict.** During a network split, should a bank balance be unavailable or possibly wrong? This one answer often picks the database.
4. **Find the shape of the traffic.** Read to write ratio, peak to average ratio, and how skewed the popularity is. These three shape the design more than total user count.
5. **State what you assume.** An assumption written down is a requirement someone can correct. An unspoken one is a bug.

#### The Non-Functional Checklist

- **Latency:** which operation, which percentile, measured where?
- **Availability:** how many minutes per month may it be down, and for which operation?
- **Consistency:** after a write, who must see it, and how soon?
- **Durability:** if a disk dies, what may be lost? For money the answer is nothing; for a view counter, a few seconds.
- **Scale:** peak requests per second, total data, growth per year.
- **Security and compliance:** who may read this, and where may it be stored?

```text
Example 1: From vague to testable

  "The feed should be fast"
      -> which operation?   open home feed
      -> which percentile?  p99
      -> what number?       300 ms at the server
      -> under what load?   50,000 rps peak
  = "p99 of GET /feed < 300 ms at 50k rps"
```

> **Analogy** 🎬
>
> **Picture it — ordering a bridge**
>
> "Build a bridge" is functional. How many lorries at once, how strong a wind and how many years are non-functional, and those decide whether you get a plank or a suspension bridge. Nobody pours concrete before asking about the lorries.

> **Interactive animation:** `hld-req-to-arch`

#### When to Use It & How to Approach Problems with It

1. **Restate the prompt in one sentence** and get a nod.
2. **List three features, then ask "what can we leave out?"**
3. **For each quality, ask for the number.** If nobody knows, propose one: "I'll assume 10 million daily users and p99 under 300 ms. Reasonable?"
4. **Circle the hardest one.** That requirement is where your deep dive will go.

```python
# A requirement is testable only if it names a metric, a limit and a condition.
reqs = [
    {"text": "fast feed"},
    {"text": "feed p99 < 300ms", "metric": "p99_ms", "limit": 300, "when": "50k rps"},
    {"text": "never lose a payment", "metric": "lost", "limit": 0, "when": "one zone down"},
]


def is_testable(r):
    return all(k in r for k in ("metric", "limit", "when"))


for r in reqs:
    print(f"{r['text']:22} testable={is_testable(r)}")
    # fast feed              testable=False
    # feed p99 < 300ms       testable=True
    # never lose a payment   testable=True
```

- **Strength — Prevents wasted design.** Ten minutes of questions removes whole subsystems nobody needed.
- **Strength — Gives you a finish line.** With numbers, you can tell when the design is good enough.
- **Weakness — Easy to over-collect.** Twenty requirements is the same as none. Rank them.
- **Weakness — Numbers drift.** Revisit them yearly; the traffic shape changes as the product does.

> **Tip**
>
> When a stakeholder says "it must never go down", ask what a minute of downtime costs. The answer turns an impossible wish into a budget.

> **Warning**
>
> Requirements differ *per operation*. Checkout may need strong consistency while product reviews on the same page can be minutes old. One blanket rule for the whole system over-builds most of it.

### Questions

1. Turn "design a photo sharing app" into requirements that decide an architecture

```text
Prompt: "Design a photo sharing app like Instagram."
Produce functional scope, measurable qualities, and the choice each one forces.
```

#### 1. Map Each Requirement to the Choice It Forces **Requirement -> Decision**

After writing each requirement, immediately ask "so what?". If a requirement does not change any decision, it is not worth discussing yet. The invariant: every line on the left has a line on the right.

```python
# Approach: a requirement earns its place by forcing an architectural decision.
RULES = [
    ("read_write_ratio", lambda v: v >= 10, "cache + read replicas"),
    ("object_mb", lambda v: v >= 1, "blob storage + CDN, not the database"),
    ("staleness_s", lambda v: v >= 1, "asynchronous fan-out through a queue"),
    ("staleness_s", lambda v: v == 0, "read from the primary"),
    ("loss_allowed", lambda v: v is False, "replicate before acknowledging"),
]


def decisions(reqs):
    return [(k, choice) for k, test, choice in RULES if k in reqs and test(reqs[k])]


photo_app = {"read_write_ratio": 100, "object_mb": 2, "staleness_s": 5, "loss_allowed": False}
for need, choice in decisions(photo_app):
    print(f"{need:17} -> {choice}")
    # read_write_ratio  -> cache + read replicas
    # object_mb         -> blob storage + CDN, not the database
    # staleness_s       -> asynchronous fan-out through a queue
    # loss_allowed      -> replicate before acknowledging
# Trade-off: rules are a starting point; the numbers decide how far to take each one.
```

```javascript
// Approach: a requirement earns its place by forcing an architectural decision.
const RULES = [
    ["readWriteRatio", (v) => v >= 10, "cache + read replicas"],
    ["objectMb", (v) => v >= 1, "blob storage + CDN, not the database"],
    ["stalenessS", (v) => v >= 1, "asynchronous fan-out through a queue"],
    ["stalenessS", (v) => v === 0, "read from the primary"],
    ["lossAllowed", (v) => v === false, "replicate before acknowledging"],
];

const decisions = (reqs) =>
    RULES.filter(([k, test]) => k in reqs && test(reqs[k])).map(([k, , choice]) => `${k} -> ${choice}`);

console.log(decisions({ readWriteRatio: 100, objectMb: 2, stalenessS: 5, lossAllowed: false }).join("\n"));
// readWriteRatio -> cache + read replicas
// objectMb -> blob storage + CDN, not the database
// stalenessS -> asynchronous fan-out through a queue
// lossAllowed -> replicate before acknowledging
// Trade-off: rules are a starting point; the numbers decide how far to take each one.
```

2. Two requirements conflict: exact stock counts and 99.99% availability. What do you do?

```text
"The product page must show the exact stock count" and
"The product page must be available 99.99% of the time".
The stock service manages 99.9%.
```

#### 1. Split the Requirement by Operation **Browse vs Buy**

The conflict disappears when you ask *who needs exactness, and when?* A browsing user needs a hint. Only the buy step needs the truth. So browsing reads a cached value and keeps working when the stock service is down, while the purchase checks the authority.

```python
# Approach: browsing tolerates a stale hint; buying requires the authoritative count.
class Stock:
    def __init__(self, count):
        self.count, self.up = count, True

    def read(self):
        if not self.up:
            raise ConnectionError("stock service down")
        return self.count


def browse(stock, cache):
    try:
        cache["n"] = stock.read()
        return f"{cache['n']} left"
    except ConnectionError:
        return f"about {cache['n']} left"  # degraded, still useful


def buy(stock):
    if stock.read() <= 0:
        return "sold out"
    stock.count -= 1
    return "ok"


stock, cache = Stock(3), {}
print(browse(stock, cache), "|", buy(stock))  # 3 left | ok
stock.up = False
print(browse(stock, cache))  # about 3 left
try:
    buy(stock)
except ConnectionError as e:
    print("buy refused:", e)  # buy refused: stock service down
# Trade-off: browsing may show a wrong number; buying never oversells but can be unavailable.
```

```javascript
// Approach: browsing tolerates a stale hint; buying requires the authoritative count.
const stock = {
    count: 3, up: true,
    read() { if (!this.up) throw new Error("stock service down"); return this.count; },
};
const cache = {};

function browse() {
    try {
        cache.n = stock.read();
        return `${cache.n} left`;
    } catch {
        return `about ${cache.n} left`; // degraded, still useful
    }
}

function buy() {
    if (stock.read() <= 0) return "sold out";
    stock.count--;
    return "ok";
}

console.log(browse(), "|", buy());  // 3 left | ok
stock.up = false;
console.log(browse());  // about 3 left
try { buy(); } catch (e) { console.log("buy refused:", e.message); }  // buy refused: stock service down
// Trade-off: browsing may show a wrong number; buying never oversells but can be unavailable.
```

> **Interactive animation:** `q-split-requirement`

<a id="3-estimation"></a>

## 3. Back-of-the-Envelope Estimation

### Theory

- **Seconds per Day** `86,400 ~ 10^5` <!-- great -->
- **1M per Day** `~12 per second` <!-- great -->
- **Peak** `2x to 10x average` <!-- ok -->
- **Precision Needed** `Within 2x to 3x` <!-- good -->

A **back-of-the-envelope estimate** is a two-minute calculation that tells you which class of design you need. The goal is never the exact number. It is to learn whether you need one machine or one hundred, and whether data fits in memory, on one disk, or neither.

1. **Always walk the same chain:** users, then actions per user, then requests per second, then bytes, then machines. Each step is one multiplication.
2. **Round hard.** Treat a day as `100,000` seconds. One million per day is about `12` per second. Rounding errors are far smaller than your guesses about user behaviour.
3. **Design for peak, pay for average.** Traffic peaks at two to ten times the average. Provision for the peak plus the loss of one zone.
4. **Estimate only what changes a decision.** If 10 GB and 50 GB both fit in one machine's memory, stop calculating.
5. **Finish with a verdict.** "7 TB per year, so one database works for about two years, then we partition." A number without a "so" is wasted time.

#### Numbers Worth Remembering

1. **Memory read:** about 100 nanoseconds. **SSD random read:** about 100 microseconds. **Same-zone network round trip:** about 0.5 milliseconds.
2. **Same-region zone to zone:** 1 to 2 milliseconds. **Across a continent:** about 40 to 70 milliseconds. **Across an ocean:** 70 to 150 milliseconds or more.
3. **One modern app server:** roughly 1,000 to 10,000 simple requests per second. **One relational database node:** thousands of writes and tens of thousands of simple indexed reads. **One Redis node:** about 100,000 operations per second.
4. **Powers of two:** `2^10` is about a thousand, `2^20` a million, `2^30` a billion, `2^40` a trillion.

```text
Example 1: The chain for a chat app

  50M daily users x 40 messages = 2B messages/day
  2B / 100,000 s                = 20,000 msg/s average
  x 3 peak factor               = 60,000 msg/s peak
  2B x 200 bytes                = 400 GB/day = ~150 TB/year

  Verdict: writes exceed one node and storage exceeds one disk -> partition from day one.
```

> **Analogy** 🎬
>
> **Picture it — packing for a move**
>
> You do not weigh every plate. You count rooms, guess boxes per room, and learn whether you need a car, a van or a lorry. Being wrong by ten boxes changes nothing; picking the wrong vehicle ruins the day.

> **Interactive animation:** `hld-estimation-chain`

#### When to Use It & How to Approach Problems with It

1. **Write the inputs as assumptions** you can revise: users, actions, size, retention.
2. **Compute average, then peak, then storage per year, then hot set size.**
3. **Compare each with the capacity of one machine.** Below 50%: keep it simple. Above: say which resource forces the split.
4. **Sanity check with a known product.** If your photo app stores more than the whole internet, look for a slipped factor of 1,000.

```python
def estimate(dau, actions, bytes_each, peak=3, keep_days=365):
    per_day = dau * actions
    avg = per_day / 86_400
    return {
        "avg_rps": round(avg),
        "peak_rps": round(avg * peak),
        "tb_per_year": round(per_day * bytes_each * keep_days / 1e12, 1),
    }


print(estimate(dau=50_000_000, actions=40, bytes_each=200))
# {'avg_rps': 23148, 'peak_rps': 69444, 'tb_per_year': 146.0}
```

- **Strength — Rules out whole designs.** One division can show that sharding is unnecessary.
- **Strength — Exposes bad assumptions.** Writing "40 messages per user" invites someone to correct it.
- **Weakness — False precision.** Reporting `23,148.15 rps` suggests a confidence you do not have.

> **Tip**
>
> Bits and bytes cause most mistakes. Networks are sold in bits per second, storage in bytes. Divide by 8 when crossing between them.

> **Warning**
>
> Averages hide the design problem. A ticket site at 100 rps average may see 200,000 rps in the minute a concert opens. Always ask about the worst minute.

### Questions

1. Size a photo service: requests, storage, bandwidth and cache

```text
10M daily users, each views 50 photos and uploads 1 per day.
Photo: 2 MB original + 200 KB web copy. Views serve the web copy.
Peak = 3x average. Keep forever.
```

#### 1. One Multiplication at a Time **Views 17k rps peak**

Keep reads, writes, storage and bandwidth on separate lines so each can drive its own decision. The trick is to notice which number is alarming. Here it is outgoing bandwidth, which points straight at a CDN.

```python
# Approach: compute each dimension separately, then read off the alarming one.
DAY = 86_400
users, views, uploads = 10_000_000, 50, 1
original, web = 2_000_000, 200_000

view_rps = users * views / DAY
upload_rps = users * uploads / DAY
storage_tb_day = users * uploads * (original + web) / 1e12
egress_gbps_peak = view_rps * 3 * web * 8 / 1e9
hot_cache_tb = users * views * 0.2 * web / 1e12  # upper bound: 20% of a day's views, all distinct

print(f"views  {view_rps:,.0f}/s avg, {view_rps * 3:,.0f}/s peak")  # views  5,787/s avg, 17,361/s peak
print(f"upload {upload_rps:,.0f}/s avg, {upload_rps * 3:,.0f}/s peak")  # upload 116/s avg, 347/s peak
print(f"store  {storage_tb_day:.0f} TB/day, {storage_tb_day * 365 / 1000:.0f} PB/year")
# store  22 TB/day, 8 PB/year
print(f"egress {egress_gbps_peak:.0f} Gbps peak, hot set <= {hot_cache_tb:.0f} TB")
# egress 28 Gbps peak, hot set <= 20 TB
# Verdict: 28 Gbps of egress and 8 PB/year -> blob storage plus CDN; metadata stays small.
```

```javascript
// Approach: compute each dimension separately, then read off the alarming one.
const DAY = 86400;
const users = 10e6, views = 50, uploads = 1, original = 2e6, web = 2e5;

const viewRps = (users * views) / DAY;
const storageTbDay = (users * uploads * (original + web)) / 1e12;
const egressGbpsPeak = (viewRps * 3 * web * 8) / 1e9;

console.log(`views peak ${Math.round(viewRps * 3)}/s`);  // views peak 17361/s
console.log(`store ${storageTbDay} TB/day, ${Math.round((storageTbDay * 365) / 1000)} PB/year`);
// store 22 TB/day, 8 PB/year
console.log(`egress ${Math.round(egressGbpsPeak)} Gbps peak`);  // egress 28 Gbps peak
// Verdict: 28 Gbps of egress and 8 PB/year -> blob storage plus CDN; metadata stays small.
```

> **Interactive animation:** `q-photo-estimate`

2. How many servers do you need, including failure headroom?

```text
Peak 17,000 rps. One server handles 1,000 rps in a load test.
Run each at no more than 60% of that. Three zones; survive losing one.
```

#### 1. Divide by Peak Only (Baseline) **17 servers, no slack**

Dividing peak by the load-test maximum gives a fleet that works only on a perfect day. Any failure or deploy pushes the rest past their limit.

```python
# Approach 1: naive division, no safety margin.
import math

peak, per_server = 17_000, 1_000
n = math.ceil(peak / per_server)
print(n, "servers, utilisation", f"{peak / (n * per_server):.0%}")  # 17 servers, utilisation 100%
# Trade-off: cheapest on paper, but losing one server overloads the other 16.
```

```javascript
// Approach 1: naive division, no safety margin.
const peak = 17000, perServer = 1000;
const n = Math.ceil(peak / perServer);
console.log(n, "servers, utilisation", `${(100 * peak) / (n * perServer)}%`);
// 17 servers, utilisation 100%
// Trade-off: cheapest on paper, but losing one server overloads the other 16.
```

#### 2. Headroom Plus Zone Loss **45 servers, 15 per zone**

Work backwards from the bad day: two zones must carry the full peak at the safe utilisation. Compute what those two need, then give the third the same.

```python
# Approach 2: the surviving zones must carry the whole peak at safe utilisation.
import math


def fleet(peak, per_server, safe_util, zones):
    needed = math.ceil(peak / (per_server * safe_util))
    per_zone = math.ceil(needed / (zones - 1))
    return per_zone, per_zone * zones


per_zone, total = fleet(17_000, 1_000, 0.60, 3)
print(per_zone, "per zone,", total, "total")  # 15 per zone, 45 total
print(f"normal day {17_000 / (total * 1000):.0%}, one zone lost {17_000 / (2 * per_zone * 1000):.0%}")
# normal day 38%, one zone lost 57%
# Trade-off: 2.6x the naive fleet; that difference is the price of surviving a zone outage.
```

```javascript
// Approach 2: the surviving zones must carry the whole peak at safe utilisation.
function fleet(peak, perServer, safeUtil, zones) {
    const needed = Math.ceil(peak / (perServer * safeUtil));
    const perZone = Math.ceil(needed / (zones - 1));
    return { perZone, total: perZone * zones };
}

const f = fleet(17000, 1000, 0.6, 3);
console.log(f);  // { perZone: 15, total: 45 }
console.log("one zone lost:", Math.round((100 * 17000) / (2 * f.perZone * 1000)) + "%");
// one zone lost: 57%
// Trade-off: 2.6x the naive fleet; that difference is the price of surviving a zone outage.
```

> **Interactive animation:** `q-fleet-size`

<a id="4-latency-throughput-availability"></a>

## 4. Latency, Throughput, Percentiles & Availability Math

### Theory

- **Report** `p50, p95, p99` <!-- great -->
- **Average Latency** `Misleading` <!-- bad -->
- **99.9%** `43 min / 30 days` <!-- ok -->
- **99.99%** `4.3 min / 30 days` <!-- good -->

**Latency** is how long one request takes. **Throughput** is how many finish per second. **Availability** is the fraction of requests (or time) that succeed. They are linked: push throughput towards the limit and latency climbs steeply, and requests slower than the client's timeout count as failures.

1. **Use percentiles, not averages.** p99 = 900 ms means one request in a hundred takes longer than that. An average of 60 ms can hide it completely.
2. **Tail latency grows with fan-out.** A page that calls 100 backends in parallel is as slow as the slowest one, so a 1-in-100 slow response hits most pages.
3. **Little's Law links the three:** `requests in flight = throughput x latency`. If latency doubles, you need twice the threads and connections to keep the same rate.
4. **Serial dependencies multiply.** Three services at 99.9% in a chain give 99.7%.
5. **Redundant copies multiply their failure rates.** Two independent copies at 99% give `1 - 0.01 x 0.01 = 99.99%`. The word *independent* carries all the weight.

#### Downtime per 30 Days

- **99%:** 7.2 hours. **99.9%:** 43 minutes. **99.95%:** 22 minutes.
- **99.99%:** 4.3 minutes, too short for a human to be paged and respond, so recovery must be automatic.
- **99.999%:** 26 seconds, which leaves no room for a slow deploy.

```text
Example 1: Little's Law

  1,000 rps x 0.05 s =  50 requests in flight
  1,000 rps x 0.50 s = 500 requests in flight   (same traffic, slow database)

  With a pool of 200 threads, the second case queues, then times out.
```

> **Analogy** 🎬
>
> **Picture it — a supermarket checkout**
>
> Throughput is customers per hour, latency is your own wait. With tills half idle, you walk straight through. As the tills approach fully busy, the queue does not grow a little, it explodes. Opening a second till helps; asking the cashier to be 5% faster barely does.

> **Interactive animation:** `hld-tail-fanout`

#### When to Use It & How to Approach Problems with It

1. **Slow for some users?** Look at p99 per endpoint and at fan-out, never at the average.
2. **Slow for everybody at peak?** Check utilisation; above roughly 70 to 80% waiting time dominates.
3. **Asked for more nines?** Draw serial and parallel parts, compute the product, and improve the weakest serial link first.

```python
# Percentiles tell a story the mean hides.
def percentile(values, p):
    ordered = sorted(values)
    return ordered[min(len(ordered) - 1, int(len(ordered) * p / 100))]


latencies = [40] * 95 + [60] * 3 + [900] * 2
print("mean", sum(latencies) / len(latencies))  # mean 57.8
print("p50", percentile(latencies, 50), "p95", percentile(latencies, 95), "p99", percentile(latencies, 99))
# p50 40 p95 60 p99 900
```

- **Strength — Percentiles match experience.** Heavy users make many requests, so they meet the tail every day.
- **Weakness — You cannot average percentiles.** The mean of ten servers' p99 values is not the fleet's p99. Merge histograms instead.
- **Weakness — Nines get expensive.** Each extra nine needs a new kind of redundancy, not just more servers.

> **Tip**
>
> Set client timeouts from the downstream's real percentiles. A timeout at its p99.9 cuts off about one healthy request in a thousand, which is a deliberate and known cost.

> **Interview**
>
> If you claim "99.99%", expect "how does it recover in four minutes at 3 a.m.?" The answer has to be automatic failover, spare capacity and fast rollback, not a runbook.

### Questions

1. A page fans out to 100 services with 1% slow responses each. How often is the page slow?

```text
Each backend: 99% of calls take 10 ms, 1% take 1 second.
The page waits for all of them in parallel.
```

#### 1. Compute the Tail Amplification **63% slow at N = 100**

Think of each call as a coin that lands "slow" 1% of the time. The page is fast only if *all* coins land fast, so multiply: `0.99^N`. The shift in thinking is that a rare event per call becomes the normal case per page.

```python
# Approach: the page is fast only if every parallel call is fast.
def slow_page_probability(n, p_slow=0.01):
    return 1 - (1 - p_slow) ** n


for n in (1, 10, 100):
    print(f"{n:3} calls -> {slow_page_probability(n):.0%} of pages are slow")
    #   1 calls -> 1% of pages are slow
    #  10 calls -> 10% of pages are slow
    # 100 calls -> 63% of pages are slow
# Consequence: at this fan-out, backend p99 is effectively the page's median.
```

```javascript
// Approach: the page is fast only if every parallel call is fast.
const slowPage = (n, pSlow = 0.01) => 1 - (1 - pSlow) ** n;

for (const n of [1, 10, 100]) {
    console.log(`${n} calls -> ${Math.round(slowPage(n) * 100)}% of pages are slow`);
    // 1 calls -> 1% of pages are slow
    // 10 calls -> 10% of pages are slow
    // 100 calls -> 63% of pages are slow
}
// Consequence: at this fan-out, backend p99 is effectively the page's median.
```

#### 2. Hedge the Slow Few **1% slow, about 1% extra load**

Send a second copy of a request only if the first has not answered by the p99 mark. Both must be slow for the page to suffer: `0.01 x 0.01`. Only use this on idempotent reads, and cap the extra load so it cannot make an overload worse.

```python
# Approach: after the p99 delay, send one backup request and take the first answer.
def hedged(n, p_slow=0.01):
    both_slow = p_slow * p_slow          # assumes the two replicas are independent
    return 1 - (1 - both_slow) ** n, p_slow  # (slow pages, extra load)


slow, extra = hedged(100)
print(f"slow pages {slow:.1%}, extra requests {extra:.0%}")  # slow pages 1.0%, extra requests 1%
# Trade-off: a small, bounded amount of extra load buys a much shorter tail.
```

```javascript
// Approach: after the p99 delay, send one backup request and take the first answer.
function hedged(n, pSlow = 0.01) {
    const bothSlow = pSlow * pSlow; // assumes the two replicas are independent
    return { slowPages: 1 - (1 - bothSlow) ** n, extraLoad: pSlow };
}

const h = hedged(100);
console.log(`${(h.slowPages * 100).toFixed(1)}% slow pages, ${h.extraLoad * 100}% extra requests`);
// 1.0% slow pages, 1% extra requests
// Trade-off: a small, bounded amount of extra load buys a much shorter tail.
```

> **Interactive animation:** `q-hedging`

2. Can this architecture reach 99.95%?

```text
Load balancer 99.99% -> app tier (3 servers, each 99%, need any 1) -> database 99.9%
Target: 99.95%.
```

#### 1. Reduce Serial and Parallel Blocks **DB is the ceiling**

Collapse redundant groups first with `1 - (1 - a)^n`, then multiply the remaining serial blocks. The total can never beat the weakest serial link, so compare the target with that link before doing anything else.

```python
# Approach: collapse parallel groups, then multiply the serial chain.
def parallel(a, n):
    return 1 - (1 - a) ** n


def serial(*parts):
    total = 1.0
    for p in parts:
        total *= p
    return total


app = parallel(0.99, 3)
single_db = serial(0.9999, app, 0.999)
db_pair = serial(0.9999, app, parallel(0.999, 2))
print(f"app tier {app:.4%}")  # app tier 99.9999%
print(f"one database  {single_db:.3%}")  # one database  99.890%
print(f"database pair {db_pair:.3%}")  # database pair 99.990%
# Trade-off: the pair needs automatic failover, and failover time counts as downtime too.
```

```javascript
// Approach: collapse parallel groups, then multiply the serial chain.
const parallel = (a, n) => 1 - (1 - a) ** n;
const serial = (...parts) => parts.reduce((x, y) => x * y, 1);
const pct = (x) => (x * 100).toFixed(3) + "%";

const app = parallel(0.99, 3);
console.log("one database ", pct(serial(0.9999, app, 0.999)));  // one database  99.890%
console.log("database pair", pct(serial(0.9999, app, parallel(0.999, 2))));  // database pair 99.990%
// Trade-off: the pair needs automatic failover, and failover time counts as downtime too.
```

- **Watch out:** the formula assumes independent failures. Three app servers in one rack, or two databases running the same buggy release, fail together.

> **Interactive animation:** `q-availability-blocks`

<a id="unit-2"></a>

## Unit 2 — The Core Building Blocks

The seven parts that appear in almost every design: the request path, stateless services, APIs and data models, datastores, caches, blob storage with a CDN, and queues.

---

<a id="5-request-path"></a>

## 5. The Request Path: DNS, CDN, Load Balancer, Service

### Theory

- **DNS** `Name -> address` <!-- good -->
- **CDN** `Answer near the user` <!-- great -->
- **L4 Balancer** `Connections` <!-- ok -->
- **L7 Balancer** `HTTP requests` <!-- good -->

Every request crosses the same few stops: **DNS** turns the name into an address, a **CDN** answers from a nearby edge if it can, a **load balancer** picks a healthy server, and the **service** does the work. Each stop exists to keep load or distance away from the next one.

1. **Work should stop as early as possible.** A CDN hit costs you nothing further down. Order the path so the cheapest stop that can answer does.
2. **DNS is a slow switch.** Answers are cached for their time to live (TTL), and some clients ignore it. Use DNS to choose a region, not to dodge a dead server.
3. **A load balancer spreads traffic and hides failure.** It health-checks servers and stops sending to those that fail. It must be redundant itself, or it is your single point of failure.
4. **Layer 4 or layer 7.** An L4 balancer forwards connections without reading them: fast, works with any protocol. An L7 balancer reads HTTP, so it can route by path, retry, and end TLS.
5. **Distance is physics.** An intercontinental round trip costs 70 to 150 ms however fast your code is. Only moving the answer closer fixes it.

#### Picking a Balancing Algorithm

- **Round robin:** equal servers and equal requests. Simple, and wrong when some requests are 100 times heavier.
- **Least connections:** adapts when request cost varies, because slow servers accumulate connections.
- **Power of two choices:** pick two servers at random and use the less busy. Nearly as good as knowing everything, and it works with many balancers that cannot share state.
- **Hash on a key:** the same user or item always reaches the same server. Use it for cache locality.

```text
Example 1: One request, one stop at a time

  Browser -> DNS       shop.example -> nearest edge       ~20 ms (then cached)
          -> CDN edge  /logo.png     HIT, done            ~10 ms
                       /api/cart     MISS, forward
          -> L7 LB     /api/* -> cart service              ~1 ms
          -> Service   auth, logic, database               ~40 ms
```

> **Analogy** 🎬
>
> **Picture it — visiting a hospital**
>
> The sign on the motorway is DNS: it only tells you which building. The pharmacy at the entrance is the CDN: many visitors never need to go further. Reception is the load balancer: it knows which doctors are in today. Only then do you reach a doctor, the most expensive stop.

> **Interactive animation:** `hld-request-path`

#### When to Use It & How to Approach Problems with It

1. **Trace one read and one write through every stop** and write a latency on each arrow.
2. **Ask at each stop: could this have answered?** Static files at the CDN, repeated reads at a cache.
3. **Ask at each stop: what if it dies?** Then add redundancy or a fallback.

```python
import zlib


def round_robin(servers, n):
    return [servers[i % len(servers)] for i in range(n)]


def least_connections(active):
    return min(active, key=active.get)


def sticky(servers, key):
    return servers[zlib.crc32(key.encode()) % len(servers)]


print(round_robin(["a", "b", "c"], 5))  # ['a', 'b', 'c', 'a', 'b']
print(least_connections({"a": 12, "b": 3, "c": 9}))  # b
print(sticky(["a", "b", "c"], "user-7") == sticky(["a", "b", "c"], "user-7"))  # True
```

- **Strength — Failures become invisible.** A dead server is out of rotation within a few health checks.
- **Strength — One place for shared concerns.** TLS, request limits and routing live at the edge, not in every service.
- **Weakness — Health checks can lie.** A server that answers `/health` while its database pool is stuck still receives traffic.
- **Weakness — Deep checks can kill everyone.** If `/health` tests a shared database, one database blip removes every server at once.

> **Warning**
>
> Make the load balancer's health check test *this server only*. Report shared dependencies through metrics. Many balancers also "fail open": if all targets look unhealthy, they send to all of them.

### Questions

1. Requests vary from 1 ms to 1 s. Which balancing policy keeps the queues even?

```text
4 servers. Every 4th request takes 100 units of work, the rest take 1.
Compare the busiest server under round robin and under least-loaded.
```

#### 1. Round Robin **Busiest server 500**

Round robin counts *requests*, not *work*. When the heavy ones line up with the rotation, one server gets all of them. Picture four queues of equal length but very different height.

```python
# Approach 1: rotate through servers regardless of how heavy each request is.
def round_robin(costs, n):
    load = [0] * n
    for i, cost in enumerate(costs):
        load[i % n] += cost
    return load


costs = [100 if i % 4 == 0 else 1 for i in range(20)]
print(round_robin(costs, 4))  # [500, 5, 5, 5]
# Trade-off: no state needed, but it is blind to uneven work.
```

```javascript
// Approach 1: rotate through servers regardless of how heavy each request is.
function roundRobin(costs, n) {
    const load = Array(n).fill(0);
    costs.forEach((cost, i) => { load[i % n] += cost; });
    return load;
}

const costs = Array.from({ length: 20 }, (_, i) => (i % 4 === 0 ? 100 : 1));
console.log(roundRobin(costs, 4));  // [ 500, 5, 5, 5 ]
// Trade-off: no state needed, but it is blind to uneven work.
```

#### 2. Least Loaded **Busiest server 202**

Track outstanding work per server and send the next request to the lowest. In real balancers, "open connections" stands in for "work", because heavy requests stay open longer.

```python
# Approach 2: send each request to the server with the least outstanding work.
def least_loaded(costs, n):
    load = [0] * n
    for cost in costs:
        target = load.index(min(load))
        load[target] += cost
    return load


costs = [100 if i % 4 == 0 else 1 for i in range(20)]
print(least_loaded(costs, 4))  # [202, 104, 106, 103]
# Trade-off: needs live state; a new, empty server can be flooded, so add a slow start.
```

```javascript
// Approach 2: send each request to the server with the least outstanding work.
function leastLoaded(costs, n) {
    const load = Array(n).fill(0);
    for (const cost of costs) load[load.indexOf(Math.min(...load))] += cost;
    return load;
}

const costs = Array.from({ length: 20 }, (_, i) => (i % 4 === 0 ? 100 : 1));
console.log(leastLoaded(costs, 4));  // [ 202, 104, 106, 103 ]
// Trade-off: needs live state; a new, empty server can be flooded, so add a slow start.
```

> **Interactive animation:** `q-balancing`

2. Users in Sydney see 900 ms page loads from a Virginia server. What helps?

```text
Round trip Sydney <-> Virginia: 200 ms. Server time: 50 ms per request.
A new HTTPS connection: 1 RTT for TCP + 1 RTT for TLS 1.3, then 1 RTT per request.
The page makes 1 HTML request, then 1 dependent API request.
```

#### 1. Count Round Trips, Then Remove Them **900 ms -> 340 ms**

Do not start with the server; count the RTTs. Four trips at 200 ms are 800 of the 900 ms. Ending the connection at a nearby edge makes the handshake trips short, and caching HTML at the edge removes a whole ocean crossing.

```python
# Approach: latency = round trips x distance + server time.
def page_ms(edge_rtt, origin_rtt, html_cached, server_ms=50):
    handshake = 2 * edge_rtt
    html = edge_rtt if html_cached else edge_rtt + origin_rtt + server_ms
    api = edge_rtt + origin_rtt + server_ms
    return handshake + html + api


direct = 2 * 200 + 2 * (200 + 50)
print("direct to Virginia  ", direct)  # direct to Virginia   900
print("edge terminates TLS ", page_ms(10, 200, html_cached=False))  # edge terminates TLS  540
print("edge + cached HTML  ", page_ms(10, 200, html_cached=True) + 50)  # edge + cached HTML   340
# (+50 ms allows for the edge validating the cached page now and then)
# Trade-off: the remaining API trip only goes away with a regional copy of the data.
```

```javascript
// Approach: latency = round trips x distance + server time.
function pageMs(edgeRtt, originRtt, htmlCached, serverMs = 50) {
    const handshake = 2 * edgeRtt;
    const html = htmlCached ? edgeRtt : edgeRtt + originRtt + serverMs;
    return handshake + html + edgeRtt + originRtt + serverMs;
}

console.log("direct", 2 * 200 + 2 * (200 + 50));  // direct 900
console.log("edge TLS", pageMs(10, 200, false));  // edge TLS 540
console.log("edge + cached HTML", pageMs(10, 200, true) + 50);  // edge + cached HTML 340
// Trade-off: the remaining API trip only goes away with a regional copy of the data.
```

> **Interactive animation:** `q-sydney`

<a id="6-stateless-scaling"></a>

## 6. Stateless Services & Horizontal Scaling

### Theory

- **Scale Up** `Bigger machine` <!-- ok -->
- **Scale Out** `More machines` <!-- great -->
- **Rule** `Any server, any request` <!-- great -->
- **Sessions** `Shared store or token` <!-- good -->

A service is **stateless** when any copy can handle any request, because nothing needed for the next request lives only in that copy's memory or disk. State does not disappear; it moves to a place designed to keep it, such as a database, a shared cache or the client itself.

1. **Scaling up is the first answer.** A bigger machine needs no redesign. It stops working when the biggest machine is not enough, or when one machine is not reliable enough.
2. **Scaling out needs statelessness.** If user 7 must return to server 3, then server 3 can never be safely restarted.
3. **Test it with one question:** "Can I kill any instance right now?" If someone loses a cart, there is hidden state.
4. **Adding servers moves the bottleneck.** Twice the app servers means twice the database connections. Work out where the pressure goes next.
5. **Auto-scaling is slow.** Detecting load, starting machines and warming up takes minutes. It follows daily curves well and does not save you from a sudden spike. Keep headroom for that.

#### Where Session State Can Live

- **In server memory with sticky sessions:** simple, but a dead server loses its users' sessions and load gets uneven.
- **In a shared store such as Redis:** any server can serve anyone, and you can revoke a session at once. It costs one fast lookup per request.
- **In a signed token on the client:** no lookup at all. The price is that you cannot easily revoke it before it expires, so keep lifetimes short.

```text
Example 1: Finding hidden state

  uploads saved to /tmp            -> move to blob storage
  carts in a global dictionary     -> move to Redis or the database
  nightly job runs "on server 1"   -> move to a scheduler with a lease
  in-process rate limit counters   -> move to a shared counter
```

> **Analogy** 🎬
>
> **Picture it — bank tellers**
>
> If your teller keeps your file in a personal drawer, you must queue for that teller, and a sick day blocks you. If files sit in a shared cabinet, any teller can help, and opening another window shortens the queue at once.

> **Interactive animation:** `hld-stateless`

#### When to Use It & How to Approach Problems with It

1. **List everything a server remembers between requests.** Move each item to a store chosen for its lifetime and value.
2. **Scale the tier that is actually saturated.** Check CPU, memory, connections and queue length first.
3. **Handle shutdown properly.** On a stop signal: leave the load balancer, finish requests in flight, then exit.

```python
import hashlib, hmac


SECRET = b"demo-only"


def sign(payload):
    return payload + "." + hmac.new(SECRET, payload.encode(), hashlib.sha256).hexdigest()[:16]


def verify(token):
    payload, _, _ = token.rpartition(".")
    return payload if hmac.compare_digest(sign(payload), token) else None


token = sign("user=7;exp=1700000900")
print(verify(token))  # user=7;exp=1700000900
print(verify(token.replace("user=7", "user=1")))  # None
```

- **Strength — Simple recovery.** Replacing a server is routine, so deploys and failures look the same.
- **Strength — Linear growth.** Capacity grows with instance count until a shared dependency limits it.
- **Weakness — Extra network hop.** Shared session storage adds about a millisecond and a new dependency.
- **Weakness — The hard part moves.** Statelessness pushes the scaling problem into the data tier.

> **Key idea**
>
> Make the compute tier disposable and put state in as few, well-understood places as possible.

### Questions

1. Users are randomly logged out after every deploy. Why, and how do you fix it?

```text
Three servers keep sessions in process memory. The load balancer uses sticky cookies.
A rolling deploy restarts each server in turn.
```

#### 1. Sticky Sessions in Memory **Loses 1/3 per restart**

Follow one user: the cookie pins them to server B, B restarts, its memory is empty, the user is logged out. Stickiness hid the state; it did not make it safe.

```python
# Approach 1: sessions live in each server's own memory.
def rolling_deploy(sessions_by_server):
    lost = 0
    for name in sessions_by_server:
        lost += len(sessions_by_server[name])
        sessions_by_server[name] = set()  # a restart clears memory
    return lost


servers = {"A": {"u1", "u4"}, "B": {"u2", "u5"}, "C": {"u3", "u6"}}
print("logged out:", rolling_deploy(servers), "of 6")  # logged out: 6 of 6
# Trade-off: zero extra infrastructure, but every restart is visible to users.
```

```javascript
// Approach 1: sessions live in each server's own memory.
function rollingDeploy(servers) {
    let lost = 0;
    for (const name of Object.keys(servers)) {
        lost += servers[name].size;
        servers[name] = new Set(); // a restart clears memory
    }
    return lost;
}

const servers = { A: new Set(["u1", "u4"]), B: new Set(["u2", "u5"]), C: new Set(["u3", "u6"]) };
console.log("logged out:", rollingDeploy(servers), "of 6");  // logged out: 6 of 6
// Trade-off: zero extra infrastructure, but every restart is visible to users.
```

#### 2. Shared Session Store **Loses 0**

Move the session to a store that outlives servers. Any server looks it up by session ID. Now you can remove the sticky cookie too, and load evens out.

```python
# Approach 2: sessions live in a shared store; servers hold nothing.
class SharedSessions:
    def __init__(self):
        self.data = {}

    def login(self, sid, user):
        self.data[sid] = user

    def user_for(self, sid):
        return self.data.get(sid)


store = SharedSessions()
for i in range(1, 7):
    store.login(f"s{i}", f"u{i}")
servers = ["A", "B", "C"]
servers = [name + "-v2" for name in servers]  # deploy replaces every server
print("still logged in:", sum(store.user_for(f"s{i}") is not None for i in range(1, 7)), "of 6")
# still logged in: 6 of 6
# Trade-off: the store is now critical, so replicate it and decide what happens if it is down.
```

```javascript
// Approach 2: sessions live in a shared store; servers hold nothing.
const store = new Map();
for (let i = 1; i <= 6; i++) store.set(`s${i}`, `u${i}`);

let servers = ["A", "B", "C"];
servers = servers.map((name) => `${name}-v2`); // deploy replaces every server

const alive = [...store.keys()].filter((sid) => store.get(sid)).length;
console.log("still logged in:", alive, "of 6 on", servers.join(","));
// still logged in: 6 of 6 on A-v2,B-v2,C-v2
// Trade-off: the store is now critical, so replicate it and decide what happens if it is down.
```

> **Interactive animation:** `q-sessions`

2. You doubled the app servers and the site got slower. What happened?

```text
Each app server opens a pool of 50 database connections.
The database accepts 500 and performs best with about 100 active queries.
Fleet goes from 8 to 16 servers.
```

#### 1. Follow the Pressure Downstream **800 connections > 500**

More servers do not create more database. Multiply pool size by server count and compare with the database's limit. Beyond its best concurrency, a database spends its time switching between queries, so throughput falls.

```python
# Approach: check whether the shared dependency can take the new fleet.
def check(servers, pool, db_max, db_best):
    asked = servers * pool
    if asked > db_max:
        return f"{asked} connections: {asked - db_max} refused"
    if asked > db_best:
        return f"{asked} connections: accepted, but far past the best concurrency of {db_best}"
    return f"{asked} connections: healthy"


print(check(8, 50, 500, 100))  # 400 connections: accepted, but far past the best concurrency of 100
print(check(16, 50, 500, 100))  # 800 connections: 300 refused
print(check(16, 6, 500, 100))  # 96 connections: healthy
# Fix: small pools per server, or a shared proxy such as PgBouncer that multiplexes them.
```

```javascript
// Approach: check whether the shared dependency can take the new fleet.
function check(servers, pool, dbMax, dbBest) {
    const asked = servers * pool;
    if (asked > dbMax) return `${asked} connections: ${asked - dbMax} refused`;
    if (asked > dbBest) return `${asked} connections: accepted, but past best concurrency ${dbBest}`;
    return `${asked} connections: healthy`;
}

console.log(check(8, 50, 500, 100));  // 400 connections: accepted, but past best concurrency 100
console.log(check(16, 50, 500, 100));  // 800 connections: 300 refused
console.log(check(16, 6, 500, 100));  // 96 connections: healthy
// Fix: small pools per server, or a shared proxy such as PgBouncer that multiplexes them.
```

<a id="7-api-and-data-model"></a>

## 7. API & Data Model Design at the System Boundary

### Theory

- **Start From** `Nouns and verbs` <!-- great -->
- **Default Style** `REST over HTTPS` <!-- good -->
- **Paging** `Cursor, not offset` <!-- great -->
- **Unsafe Retry** `POST without a key` <!-- bad -->

The **API** is the contract between your system and everyone who uses it, and the **data model** is the contract between today's code and all future code. Both outlive every server you run, so settle them before drawing the internals.

1. **Name the nouns first.** User, Post, Follow, Order. Each becomes a resource in the API and usually a table or collection.
2. **Give each feature one endpoint.** If a functional requirement has no endpoint, you missed something. If an endpoint has no requirement, delete it.
3. **Make retries safe.** Networks drop responses, so clients will repeat calls. `GET`, `PUT` and `DELETE` are idempotent by definition. For `POST`, accept an **idempotency key** and return the saved response on a repeat.
4. **Never trust identity from the body.** Take the user from the verified token, not from a `userId` field that anyone can change.
5. **Bound every response.** Any list can grow, so every list endpoint needs a page size limit.

#### REST, gRPC, GraphQL

- **REST:** the default for public APIs. Cacheable, easy to debug, understood everywhere.
- **gRPC:** service-to-service calls where compact messages, streaming and generated clients matter.
- **GraphQL:** many client screens needing different slices of the same data. Watch for expensive nested queries.

```text
Example 1: From requirements to API and data

  "Users can post"           POST /v1/posts        (Idempotency-Key header)
  "Users can see a feed"     GET  /v1/feed?cursor=...&limit=20
  "Users can follow"         PUT  /v1/following/{userId}      <- PUT: safe to repeat

  posts(id PK, author_id, body, created_at)   index (author_id, created_at desc)
  follows(follower_id, followee_id)           PK (follower_id, followee_id)
```

> **Analogy** 🎬
>
> **Picture it — a restaurant menu**
>
> Guests order from the menu, not by walking into the kitchen. You can change ovens, chefs and suppliers without reprinting it. Change the menu itself and every regular notices, so think before you print.

> **Interactive animation:** `hld-api-idempotency`

#### When to Use It & How to Approach Problems with It

1. **Write the top three endpoints and their response shapes** before any boxes.
2. **For each endpoint, write the exact query it needs.** The queries decide tables, keys and indexes.
3. **Ask "what if this is called twice?" and "what if this returns a million rows?"** for each.

```python
# Deriving the endpoint list from features exposes gaps in both directions.
features = {"post a message", "read the feed", "follow a user"}
endpoints = {
    "POST /v1/posts": "post a message",
    "GET /v1/feed": "read the feed",
    "GET /v1/stats": None,
}
covered = {f for f in endpoints.values() if f}
print("missing endpoint for:", features - covered)  # missing endpoint for: {'follow a user'}
print("no requirement for:", [e for e, f in endpoints.items() if f is None])
# no requirement for: ['GET /v1/stats']
```

- **Strength — Teams can work in parallel.** Once the contract is fixed, client and server teams stop blocking each other.
- **Weakness — Public contracts are nearly permanent.** Adding an optional field is easy; renaming one takes years.
- **Weakness — Chatty APIs punish mobile users.** Ten small calls on a 200 ms link are worse than one larger call.

> **Tip**
>
> Return times in UTC with a zone, money as an integer of minor units plus a currency, and IDs as strings. These three habits prevent a large share of integration bugs.

### Questions

1. Page through a feed that changes while the user scrolls

```text
Feed is newest first. The user loads page 1 (3 items), then two new posts arrive,
then the user loads page 2. Which items appear?
```

#### 1. Offset Pagination **O(offset), duplicates**

`OFFSET 3` means "skip the three newest *now*". When new posts push everything down, items from page 1 slide into page 2. The database also has to walk past every skipped row, so deep pages get slower and slower.

```python
# Approach 1: skip N rows. The meaning of N shifts when data changes.
def page_offset(posts, offset, limit):
    newest_first = sorted(posts, reverse=True)
    return newest_first[offset:offset + limit]


posts = [1, 2, 3, 4, 5, 6]
first = page_offset(posts, 0, 3)
posts += [7, 8]
second = page_offset(posts, 3, 3)
print(first, second, "repeated:", sorted(set(first) & set(second)))  # [6, 5, 4] [5, 4, 3] repeated: [4, 5]
# Trade-off: allows jumping to page 50, but repeats items and costs O(offset).
```

```javascript
// Approach 1: skip N rows. The meaning of N shifts when data changes.
const pageOffset = (posts, offset, limit) =>
    [...posts].sort((a, b) => b - a).slice(offset, offset + limit);

const posts = [1, 2, 3, 4, 5, 6];
const first = pageOffset(posts, 0, 3);
posts.push(7, 8);
const second = pageOffset(posts, 3, 3);
console.log(first, second, "repeated:", first.filter((x) => second.includes(x)));
// [ 6, 5, 4 ] [ 5, 4, 3 ] repeated: [ 5, 4 ]
// Trade-off: allows jumping to page 50, but repeats items and costs O(offset).
```

#### 2. Cursor Pagination **O(limit), stable**

The client sends back the last item it saw: "give me three older than post 4". That boundary does not move when new posts arrive, and an index jumps straight to it. Sort by a unique key, for example `(created_at, id)`, so ties cannot hide rows.

```python
# Approach 2: continue from the last item seen. The boundary is fixed.
def page_cursor(posts, before, limit):
    older = [p for p in posts if before is None or p < before]
    page = sorted(older, reverse=True)[:limit]
    return page, (page[-1] if page else None)


posts = [1, 2, 3, 4, 5, 6]
first, cursor = page_cursor(posts, None, 3)
posts += [7, 8]
second, _ = page_cursor(posts, cursor, 3)
print(first, second, "repeated:", sorted(set(first) & set(second)))  # [6, 5, 4] [3, 2, 1] repeated: []
# Trade-off: no jumping to an arbitrary page, which endless feeds never need.
```

```javascript
// Approach 2: continue from the last item seen. The boundary is fixed.
function pageCursor(posts, before, limit) {
    const page = posts.filter((p) => before === null || p < before).sort((a, b) => b - a).slice(0, limit);
    return { page, cursor: page.at(-1) ?? null };
}

const posts = [1, 2, 3, 4, 5, 6];
const one = pageCursor(posts, null, 3);
posts.push(7, 8);
const two = pageCursor(posts, one.cursor, 3);
console.log(one.page, two.page, "repeated:", one.page.filter((x) => two.page.includes(x)));
// [ 6, 5, 4 ] [ 3, 2, 1 ] repeated: []
// Trade-off: no jumping to an arbitrary page, which endless feeds never need.
```

> **Interactive animation:** `q-pagination`

2. A mobile client times out on "create order" and retries. How do you avoid two orders?

```text
The server created the order, but the response was lost.
The client cannot tell "never arrived" from "arrived, reply lost".
```

#### 1. Idempotency Key With a Stored Response **Exactly one order**

The client creates a random key *before the first attempt* and sends the same key on every retry. The server claims the key atomically, does the work, and saves the response. A repeat returns the saved response. Also compare the request body: the same key with a different body is a client bug and must be rejected.

```python
# Approach: claim the key, do the work once, replay the saved response.
class Orders:
    def __init__(self):
        self.seen, self.orders = {}, []

    def create(self, key, body):
        if key in self.seen:
            saved_body, response = self.seen[key]
            return response if saved_body == body else "422 key reused with different body"
        self.orders.append(body)
        response = f"201 order {len(self.orders)}"
        self.seen[key] = (body, response)  # same transaction as the order insert
        return response


api = Orders()
print(api.create("k-1", "2 books"))  # 201 order 1
print(api.create("k-1", "2 books"), "| total orders:", len(api.orders))  # 201 order 1 | total orders: 1
print(api.create("k-1", "9 books"))  # 422 key reused with different body
# Trade-off: keys need storage and an expiry; Stripe, for example, keeps v1 keys at least 24 hours.
```

```javascript
// Approach: claim the key, do the work once, replay the saved response.
const seen = new Map();
const orders = [];

function create(key, body) {
    if (seen.has(key)) {
        const saved = seen.get(key);
        return saved.body === body ? saved.response : "422 key reused with different body";
    }
    orders.push(body);
    const response = `201 order ${orders.length}`;
    seen.set(key, { body, response }); // same transaction as the order insert
    return response;
}

console.log(create("k-1", "2 books"));  // 201 order 1
console.log(create("k-1", "2 books"), "| total orders:", orders.length);  // 201 order 1 | total orders: 1
console.log(create("k-1", "9 books"));  // 422 key reused with different body
// Trade-off: keys need storage and an expiry; Stripe, for example, keeps v1 keys at least 24 hours.
```

- **Watch out:** two retries can arrive at the same moment. The claim must be atomic, for example a unique constraint on the key column.

<a id="8-choosing-a-datastore"></a>

## 8. Choosing a Datastore from Access Patterns

### Theory

- **Default** `Relational (Postgres)` <!-- great -->
- **Decide By** `Queries, not data` <!-- great -->
- **Key-Value** `One key, huge scale` <!-- good -->
- **Risk** `Five stores, one team` <!-- bad -->

Choosing a datastore means listing the exact reads and writes the system performs and picking the store that makes the frequent ones cheap. The shape of the *queries* decides, not the shape of the data: nearly any data fits nearly any store, but a missing index or join shows up on every request.

1. **Start relational.** Transactions, joins, flexible queries and mature tooling cover most products. Leave only for a reason you can state in numbers.
2. **Write the access patterns as sentences.** "Get the last 50 messages of a conversation, 30,000 times per second." The nouns after "of" are your partition key; the ordering word ("last") is your sort key.
3. **Specialised stores win by giving something up.** Key-value and wide-column stores drop joins and ad-hoc queries to gain predictable speed across many nodes.
4. **Keep one source of truth.** Search indexes, caches and analytics copies are *derived*: you must be able to rebuild them from the source.
5. **Count the operating cost.** Every extra store needs backups, upgrades, monitoring and someone who understands it at 3 a.m.

#### The Families in One Line Each

1. **Relational** (PostgreSQL, MySQL): related records, transactions, unknown future queries.
2. **Key-value** (Redis, DynamoDB): look up by key at very high rates.
3. **Wide-column** (Cassandra, Bigtable): huge write volume, read by partition in sorted order, such as messages or sensor data.
4. **Document** (MongoDB): self-contained records with varying fields, loaded whole.
5. **Search** (Elasticsearch, OpenSearch): text relevance, filters and facets. Derived data only.
6. **Columnar** (ClickHouse, BigQuery): scan billions of rows for a few columns. Analytics, not user requests.
7. **Object storage** (S3): files and large blobs.

```text
Example 1: Reading a sentence as a schema

  "last 50 messages of a conversation"
        |                |
     sort key       partition key
  -> PRIMARY KEY ((conversation_id), message_time DESC)
```

> **Analogy** 🎬
>
> **Picture it — choosing kitchen storage**
>
> A drawer organiser is perfect for cutlery and useless for soup. You do not ask "which container is best?" but "how will I reach for this, and how often?" And you do not buy seven kinds of container for a kitchen with one cook.

> **Interactive animation:** `hld-datastore-choice`

#### When to Use It & How to Approach Problems with It

1. **List every query with its rate, latency target and freshness need.**
2. **Mark the one that dominates.** Design the primary store around it.
3. **Serve the odd ones out** with an index, a replica or a derived store fed by change events.
4. **Check the write side too.** Every index and derived copy adds cost to each write.

```python
def suggest(q):
    if q.get("blob_mb", 0) >= 1:
        return "object storage"
    if q.get("text_search"):
        return "search index (derived)"
    if q.get("scan_rows", 0) > 1e8:
        return "columnar warehouse (derived)"
    if q.get("transactions") or q.get("ad_hoc"):
        return "relational"
    if q.get("writes_per_s", 0) > 50_000:
        return "wide-column, partitioned"
    return "relational"


print(suggest({"transactions": True}))  # relational
print(suggest({"writes_per_s": 200_000}))  # wide-column, partitioned
print(suggest({"text_search": True}))  # search index (derived)
```

- **Strength — Right key, flat latency.** When the dominant query hits one partition, response time stays constant as data grows.
- **Weakness — Denormalised copies drift.** Storing a user's name in every message means deciding what happens when it changes.
- **Weakness — New questions hurt.** A store built for one query often cannot answer tomorrow's without a new table.

> **Warning**
>
> "NoSQL because we need scale" is a weak reason. Large companies run relational databases at huge scale by partitioning them. Say which operation the relational option cannot handle, and at what rate.

### Questions

1. Store chat messages: 100,000 writes per second, read the latest 50 per conversation

```text
Queries:  (1) append a message   (2) latest 50 in conversation X   (3) older pages
No joins. No cross-conversation transactions. Data grows forever.
Compare what happens to query (2) with two different keys.
```

#### 1. Partition by Message ID **Reads touch every node**

Spreading rows evenly by a random ID makes writes beautifully balanced. But one conversation is now scattered everywhere, so reading it means asking all nodes and merging.

```python
# Approach 1: partition by message id -> even writes, scattered reads.
import zlib


def node(key, n=8):
    return zlib.crc32(str(key).encode()) % n


messages = [{"id": f"m{i}", "conv": f"c{i % 5}"} for i in range(500)]
nodes_for_c1 = {node(m["id"]) for m in messages if m["conv"] == "c1"}
print("nodes touched to read one conversation:", len(nodes_for_c1), "of 8")
# nodes touched to read one conversation: 8 of 8
# Trade-off: perfect write balance, but every read is a scatter-gather.
```

```javascript
// Approach 1: partition by message id -> even writes, scattered reads.
const hash = (s) => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
const node = (key, n = 8) => (hash(key) >>> 7) % n;

const messages = Array.from({ length: 500 }, (_, i) => ({ id: `m${i}`, conv: `c${i % 5}` }));
const touched = new Set(messages.filter((m) => m.conv === "c1").map((m) => node(m.id)));
console.log("nodes touched to read one conversation:", touched.size, "of 8");
// nodes touched to read one conversation: 8 of 8
// Trade-off: perfect write balance, but every read is a scatter-gather.
```

#### 2. Partition by Conversation, Sort by Time **One node, one seek**

Put rows that are read together next to each other. The partition key picks the node, the sort key keeps messages in time order, so "latest 50" is one seek and one short scan. Bound partition size by adding a time bucket, such as the month, to the key.

```python
# Approach 2: (conversation, month) picks the node; time order gives a cheap range read.
from bisect import insort
from collections import defaultdict


class MessageStore:
    def __init__(self):
        self.partitions = defaultdict(list)

    def append(self, conv, month, ts, text):
        insort(self.partitions[(conv, month)], (ts, text))

    def latest(self, conv, month, n):
        return [text for _, text in self.partitions[(conv, month)][-n:]][::-1]


store = MessageStore()
for ts, text in [(1, "hi"), (3, "lunch?"), (2, "hello")]:
    store.append("c1", "2026-01", ts, text)
print(store.latest("c1", "2026-01", 2))  # ['lunch?', 'hello']
# Trade-off: "all messages by user U" now needs a second table keyed by user.
```

```javascript
// Approach 2: (conversation, month) picks the node; time order gives a cheap range read.
class MessageStore {
    constructor() { this.partitions = new Map(); }
    append(conv, month, ts, text) {
        const key = `${conv}#${month}`;
        const rows = this.partitions.get(key) ?? [];
        rows.push({ ts, text });
        rows.sort((a, b) => a.ts - b.ts);
        this.partitions.set(key, rows);
    }
    latest(conv, month, n) {
        return (this.partitions.get(`${conv}#${month}`) ?? []).slice(-n).reverse().map((r) => r.text);
    }
}

const store = new MessageStore();
[[1, "hi"], [3, "lunch?"], [2, "hello"]].forEach(([ts, t]) => store.append("c1", "2026-01", ts, t));
console.log(store.latest("c1", "2026-01", 2));  // [ 'lunch?', 'hello' ]
// Trade-off: "all messages by user U" now needs a second table keyed by user.
```

> **Interactive animation:** `q-message-key`

2. An online shop: which data goes where?

```text
orders and payments | product search box | product images | carts | yearly sales reports
Team of six engineers. 200 orders per minute.
```

#### 1. Fewest Stores That Fit **3 stores, not 5**

Start with one relational database for everything and move something out only when it clearly does not fit. At 200 orders per minute, scale is no argument. Images never fit in rows, and search relevance is hard to imitate later, so those two leave.

```python
# Approach: default to the primary database; leave only for a stated reason.
needs = [
    ("orders and payments", None),
    ("carts", None),
    ("yearly sales reports", None),      # a replica query at this size
    ("product images", "object storage + CDN"),
    ("product search box", "search index fed from the database"),
]
for item, reason in needs:
    print(f"{item:22} -> {reason or 'PostgreSQL'}")
    # orders and payments    -> PostgreSQL
    # carts                  -> PostgreSQL
    # yearly sales reports   -> PostgreSQL
    # product images         -> object storage + CDN
    # product search box     -> search index fed from the database
print("stores to operate:", 1 + sum(r is not None for _, r in needs))  # stores to operate: 3
# Revisit when: reports slow down the replica, or carts exceed the database's write budget.
```

```javascript
// Approach: default to the primary database; leave only for a stated reason.
const needs = [
    ["orders and payments", null],
    ["carts", null],
    ["yearly sales reports", null], // a replica query at this size
    ["product images", "object storage + CDN"],
    ["product search box", "search index fed from the database"],
];
for (const [item, reason] of needs) console.log(`${item.padEnd(22)} -> ${reason ?? "PostgreSQL"}`);
// orders and payments    -> PostgreSQL
// carts                  -> PostgreSQL
// yearly sales reports   -> PostgreSQL
// product images         -> object storage + CDN
// product search box     -> search index fed from the database
console.log("stores to operate:", 1 + needs.filter(([, r]) => r).length);  // stores to operate: 3
// Revisit when: reports slow down the replica, or carts exceed the database's write budget.
```

- **Tip:** PostgreSQL's built-in text search is often enough for a first version, which brings the count down to two.

<a id="9-caching-essentials"></a>

## 9. Caching Essentials

### Theory

- **Memory Hit** `~0.1 to 1 ms` <!-- great -->
- **Works Because** `Few items get most reads` <!-- great -->
- **Default** `Cache-aside + TTL` <!-- good -->
- **Price** `Stale data` <!-- bad -->

A **cache** keeps copies of expensive answers somewhere faster. It works because popularity is uneven: a small share of items receives most of the reads. It costs you a second copy of the truth, which will sometimes be out of date.

1. **Judge a cache by its misses.** Going from 90% to 99% hits sounds small, but it cuts database load *ten times*, because misses fall from 10% to 1%.
2. **Cache-aside is the default.** Read the cache; on a miss, read the database and store the result with a TTL. On a write, update the database, then **delete** the cached key.
3. **Always set a TTL.** It is the safety net that limits how long any mistake can last.
4. **Decide the allowed staleness per item.** Prices: seconds. Profile pictures: hours. Account balance: do not cache.
5. **Plan for the cache being empty or gone.** If the database cannot survive a cold cache, the cache is no longer an optimisation. It is a critical dependency.

#### Where Caches Sit

1. **Browser:** free and closest, but you cannot reach in to clear it. Use versioned file names.
2. **CDN edge:** shared by everyone in a region.
3. **In-process memory:** fastest on the server, but every server has its own copy that can disagree.
4. **Shared cache (Redis, Memcached):** one copy for all servers, one network hop away.
5. **Inside the database:** its own memory pool, already working for you.

#### Write Strategies

- **Cache-aside with delete:** simple and robust. The next read pays for the miss.
- **Write-through:** update cache and database together. Reads are always warm, writes are slower.
- **Write-back:** acknowledge from the cache and save later. Fastest writes, and a crash can lose them.

```text
Example 1: Average read time with a 1 ms cache and a 20 ms database

  hit rate   average                database load at 10,000 rps
  0%         1 + 20 = 21 ms         10,000/s
  90%        1 + 0.10 x 20 = 3 ms    1,000/s
  99%        1 + 0.01 x 20 = 1.2 ms    100/s
```

> **Analogy** 🎬
>
> **Picture it — the notebook on your desk**
>
> You could walk to the archive for every phone number, but you jot the common ones down. The notebook is fast, small, and occasionally wrong because someone moved. So you write the date next to each entry and check old ones again.

> **Interactive animation:** `hld-cache-aside`

#### When to Use It & How to Approach Problems with It

1. **Reach for a cache when reads repeat** and slightly old answers are acceptable.
2. **Do not cache to hide a missing index.** Fix the query first; the cold path must still be survivable.
3. **Write down for each item: key, value, TTL, and who deletes it on change.**

```python
def average_ms(hit_rate, cache_ms=1, db_ms=20):
    return cache_ms + (1 - hit_rate) * db_ms


for h in (0.0, 0.90, 0.99):
    print(f"hit {h:.0%}: {average_ms(h):.1f} ms, db load {10_000 * (1 - h):,.0f}/s")
    # hit 0%: 21.0 ms, db load 10,000/s
    # hit 90%: 3.0 ms, db load 1,000/s
    # hit 99%: 1.2 ms, db load 100/s
```

- **Strength — Cheap relief.** A few gigabytes of memory can remove most read traffic from a database.
- **Strength — Smooths spikes.** A suddenly popular item is served from memory.
- **Weakness — Two sources of truth.** Every write path must now also think about the cached copy.
- **Weakness — Hides capacity problems.** Traffic grows for a year behind the cache, then one restart sends it all to the database.

> **Tip**
>
> Delete the key on write instead of updating it. Two concurrent updates can write to the cache in the wrong order and leave an old value there; deletes have no order to get wrong.

> **Interview**
>
> Say the invalidation rule before you are asked: "TTL 60 seconds, and I delete the key after the database commit. Worst case, a user sees 60-second-old data, which we agreed is fine."

### Questions

1. Implement an LRU cache and measure how the hit rate responds to size

```text
Requests follow a skewed pattern: a few items are very popular.
Evict the Least Recently Used item when full.
How does the hit rate change from 10 to 100 slots over 1,000 items?
```

#### 1. Ordered Map as LRU **get/put O(1)**

Keep entries in order of last use. A hit moves the entry to the "recent" end; when full, drop the other end. The invariant: the first entry is always the one untouched for longest. Watch the hit rate, not just correctness.

```python
# Approach: an ordered map keeps the least recently used key at the front.
from collections import OrderedDict


class LRU:
    def __init__(self, size):
        self.size, self.data, self.hits, self.reads = size, OrderedDict(), 0, 0

    def get(self, key, load):
        self.reads += 1
        if key in self.data:
            self.hits += 1
            self.data.move_to_end(key)
            return self.data[key]
        value = self.data[key] = load(key)
        if len(self.data) > self.size:
            self.data.popitem(last=False)
        return value


def skewed(n, items=1000):  # deterministic pseudo-random stream; low ids are popular
    x = 12345
    for _ in range(n):
        x = (x * 1103515245 + 12345) % 2**31
        yield int(items ** (x / 2**31)) - 1


for size in (10, 100, 500):
    cache = LRU(size)
    for key in skewed(20_000):
        cache.get(key, load=lambda k: k * 2)
    print(f"{size:3} slots ({size / 10:.0f}% of items): hit rate {cache.hits / cache.reads:.0%}")
    #  10 slots (1% of items): hit rate 16%
    # 100 slots (10% of items): hit rate 54%
    # 500 slots (50% of items): hit rate 85%
# Time: O(1) per operation. Space: O(size).
```

```javascript
// Approach: a Map keeps insertion order, so re-inserting a key marks it as recent.
class LRU {
    constructor(size) { this.size = size; this.data = new Map(); this.hits = 0; this.reads = 0; }
    get(key, load) {
        this.reads++;
        const hit = this.data.has(key);
        const value = hit ? this.data.get(key) : load(key);
        if (hit) this.hits++;
        this.data.delete(key);
        this.data.set(key, value);
        if (this.data.size > this.size) this.data.delete(this.data.keys().next().value);
        return value;
    }
}

function* skewed(n, items = 1000) { // deterministic pseudo-random stream; low ids are popular
    let x = 12345;
    for (let i = 0; i < n; i++) {
        x = (x * 48271) % 2147483647;
        yield Math.floor(items ** (x / 2147483647)) - 1;
    }
}

for (const size of [10, 100, 500]) {
    const cache = new LRU(size);
    for (const key of skewed(20000)) cache.get(key, (k) => k * 2);
    console.log(`${size} slots: hit rate ${Math.round((100 * cache.hits) / cache.reads)}%`);
    // 10 slots: hit rate 16%
    // 100 slots: hit rate 54%
    // 500 slots: hit rate 85%
}
// Time: O(1) per operation. Space: O(size).
```

- **Reading the result:** caching 1% of the items serves 16% of reads and 10% serves 54%. Going on to 50% adds only 31 points more, so stop when a bigger cache no longer changes database load much.

> **Interactive animation:** `q-lru`

2. A price was updated, but some users still see the old one an hour later

```text
Writer: deletes the cache key, THEN updates the database.
Reader: on a miss, reads the database and fills the cache.
TTL: none. Find the interleaving that causes this.
```

#### 1. Delete Before Commit **Stale forever**

Draw two timelines. If a reader sneaks in between "delete" and "commit", it reads the *old* price and puts it back. With no TTL, nothing will ever remove it.

```python
# Approach 1: delete first, write second. A reader in the gap re-caches the old value.
db, cache = {"price": 10}, {"price": 10}


def read():
    if "price" not in cache:
        cache["price"] = db["price"]
    return cache["price"]


cache.pop("price")      # writer step 1
read()                  # a reader arrives in the gap
db["price"] = 12        # writer step 2
print("database", db["price"], "users see", read())  # database 12 users see 10
# Trade-off: none worth having; this order is simply wrong.
```

```javascript
// Approach 1: delete first, write second. A reader in the gap re-caches the old value.
const db = { price: 10 };
const cache = new Map([["price", 10]]);

function read() {
    if (!cache.has("price")) cache.set("price", db.price);
    return cache.get("price");
}

cache.delete("price"); // writer step 1
read();                // a reader arrives in the gap
db.price = 12;         // writer step 2
console.log("database", db.price, "users see", read());  // database 12 users see 10
// Trade-off: none worth having; this order is simply wrong.
```

#### 2. Commit, Then Delete, Plus a TTL **Stale for ms, bounded**

Commit first, delete after. A reader in the gap still sees the old price, but the delete that follows cleans it up. A much rarer race remains (a slow reader that loaded the old value before the commit and stores it after the delete), and the TTL bounds it.

```python
# Approach 2: write, then delete, with a TTL as the safety net.
db, cache, clock = {"price": 10}, {"price": (10, 60)}, 0


def read():
    value = cache.get("price")
    if value is None or value[1] <= clock:
        cache["price"] = value = (db["price"], clock + 60)
    return value[0]


db["price"] = 12        # commit first
print("in the gap:", read())  # in the gap: 10
cache.pop("price")      # then delete
print("after delete:", read())  # after delete: 12
cache["price"] = (10, clock + 60)   # the rare race puts the old value back
clock += 61
print("after the TTL:", read())  # after the TTL: 12
# Trade-off: brief staleness is accepted on purpose, with a known upper bound.
```

```javascript
// Approach 2: write, then delete, with a TTL as the safety net.
const db = { price: 10 };
let clock = 0;
let entry = { value: 10, expires: 60 };

function read() {
    if (!entry || entry.expires <= clock) entry = { value: db.price, expires: clock + 60 };
    return entry.value;
}

db.price = 12; // commit first
console.log("in the gap:", read());  // in the gap: 10
entry = null;  // then delete
console.log("after delete:", read());  // after delete: 12
entry = { value: 10, expires: clock + 60 }; // the rare race puts the old value back
clock += 61;
console.log("after the TTL:", read());  // after the TTL: 12
// Trade-off: brief staleness is accepted on purpose, with a known upper bound.
```

> **Interactive animation:** `q-cache-race`

<a id="10-blob-storage-and-cdn"></a>

## 10. Blob Storage & Content Delivery

### Theory

- **Blob Storage** `Cheap, durable, huge` <!-- great -->
- **Upload Path** `Client -> storage directly` <!-- great -->
- **Database Stores** `Metadata + key` <!-- good -->
- **Files in Rows** `Avoid` <!-- bad -->

**Blob storage** (also called object storage) keeps files under a key and serves them over HTTP: practically unlimited, very durable, and cheap per gigabyte. A **CDN** caches those files at edges near users. Together they move the heaviest bytes away from your servers.

1. **Split metadata from bytes.** The database row holds owner, size, status and the storage key. The file lives in blob storage.
2. **Never carry file bytes through your app servers.** Give the client a short-lived **presigned URL** and let it upload or download directly.
3. **Upload large files in parts.** Parts can go in parallel, and only a failed part is sent again. S3, for example, allows up to 10,000 parts of 5 MiB to 5 GiB each.
4. **Treat objects as immutable.** A new version gets a new key such as `avatar/7/v3.jpg`. Then caches never hold the wrong content and never need clearing.
5. **Choose storage class by access.** Hot files in standard storage, rarely read ones in cheaper classes with slower or paid retrieval. Automate the move by age.

#### The Upload Lifecycle

1. Client asks the API to start an upload. The API checks permission and size, creates a row with status `pending`, and returns a presigned URL.
2. Client uploads directly to storage.
3. Storage emits an event. A worker verifies type and size, creates thumbnails, and sets status to `ready`.
4. A cleanup job removes rows and parts that stay `pending` for more than a day.

```text
Example 1: What goes where

  photos row:  id=42  owner=7  status=ready  key=photos/42/v1.jpg  bytes=2048000
  blob store:  photos/42/v1.jpg          (2 MB original)
               photos/42/v1_w800.jpg     (200 KB web copy)
  CDN URL:     https://cdn.example/photos/42/v1_w800.jpg
               Cache-Control: public, max-age=31536000, immutable
```

> **Analogy** 🎬
>
> **Picture it — a cloakroom**
>
> The attendant does not carry your coat in their pocket. They hang it in the back room and give you a numbered ticket. The ticket (metadata) is small and easy to look up, the coat (blob) stays where big things are cheap to store.

> **Interactive animation:** `hld-presigned-upload`

#### When to Use It & How to Approach Problems with It

1. **Any object above roughly a megabyte, or any large collection of files,** goes to blob storage.
2. **Estimate egress first.** Outgoing bandwidth is often the largest cost of a media product, and a CDN reduces both cost and latency.
3. **Decide who may read.** Public files get long cache times; private files get signed, expiring URLs.

```python
import hashlib, hmac


def presign(key, expires_at, secret=b"demo-only"):
    msg = f"PUT\n{key}\n{expires_at}".encode()
    return f"/{key}?exp={expires_at}&sig={hmac.new(secret, msg, hashlib.sha256).hexdigest()[:12]}"


def accept(url, now):
    key, _, query = url[1:].partition("?")
    exp = int(query.split("&")[0].split("=")[1])
    if presign(key, exp) != url:
        return "403 bad signature"
    return "200 stored" if now < exp else "403 expired"


url = presign("photos/42/v1.jpg", expires_at=1000)
print(accept(url, now=900), "|", accept(url, now=1001), "|", accept(url.replace("42", "43"), now=900))
# 200 stored | 403 expired | 403 bad signature
```

- **Strength — App servers stay small.** Storing a 2 GB video costs them one tiny API call.
- **Strength — Durability is bought, not built.** The provider keeps copies in several facilities.
- **Weakness — Two systems can disagree.** A row can exist without its file or the reverse, so you need a status field and cleanup.
- **Weakness — Listing and searching are weak.** Query the database, not the bucket.

> **Warning**
>
> Never trust the file name or content type sent by a client. Check the real type in the worker, serve user files from a separate domain, and set a size limit in the presigned request.

### Questions

1. A 5 GB upload fails at 90% on a mobile network. Design something better.

```text
Link speed 50 Mbps. The connection drops once, at 90%.
Compare a single request with 100 MB parts.
```

#### 1. One Large Request **Resend 5 GB**

The server cannot keep half an HTTP body, so a drop at 90% throws away everything. Expected cost grows with file size *and* with how unreliable the network is: exactly the wrong way round.

```python
# Approach 1: a single PUT restarts from zero after any failure.
def single_put(size_gb, mbps, fail_at):
    full = size_gb * 8000 / mbps
    return round(full * fail_at + full)


print(single_put(5, 50, 0.90), "seconds")  # 1520 seconds
# Trade-off: simplest client, fine below about 100 MB.
```

```javascript
// Approach 1: a single PUT restarts from zero after any failure.
function singlePut(sizeGb, mbps, failAt) {
    const full = (sizeGb * 8000) / mbps;
    return Math.round(full * failAt + full);
}

console.log(singlePut(5, 50, 0.9), "seconds");  // 1520 seconds
// Trade-off: simplest client, fine below about 100 MB.
```

#### 2. Multipart Upload **Resend 100 MB**

Cut the file into numbered parts and upload each separately. Keep a checklist of finished parts, and after a failure ask "which are missing?". The storage joins them on completion. Picture filling a row of boxes; a drop empties at most the one in progress.

```python
# Approach 2: independent parts plus a checklist of what already arrived.
def multipart(total_mb, part_mb, fail_on_part):
    parts = list(range(1, total_mb // part_mb + 1))
    done, sent_mb = set(), 0
    for attempt in range(2):
        for p in parts:
            if p in done:
                continue
            sent_mb += part_mb
            if attempt == 0 and p == fail_on_part:
                break  # connection lost during this part
            done.add(p)
    return len(done) == len(parts), sent_mb


complete, sent = multipart(5000, 100, fail_on_part=45)
print("complete:", complete, "| sent:", sent, "MB | seconds:", sent * 8 // 50)
# complete: True | sent: 5100 MB | seconds: 816
# Trade-off: more requests and a cleanup rule for abandoned uploads.
```

```javascript
// Approach 2: independent parts plus a checklist of what already arrived.
function multipart(totalMb, partMb, failOnPart) {
    const n = totalMb / partMb;
    const done = new Set();
    let sentMb = 0;
    for (let attempt = 0; attempt < 2; attempt++) {
        for (let p = 1; p <= n; p++) {
            if (done.has(p)) continue;
            sentMb += partMb;
            if (attempt === 0 && p === failOnPart) break; // connection lost during this part
            done.add(p);
        }
    }
    return { complete: done.size === n, sentMb, seconds: (sentMb * 8) / 50 };
}

console.log(multipart(5000, 100, 45));  // { complete: true, sentMb: 5100, seconds: 816 }
// Trade-off: more requests and a cleanup rule for abandoned uploads.
```

> **Interactive animation:** `q-multipart`

2. A user changes their avatar, but friends keep seeing the old one for a day

```text
URL: cdn.example/avatar/7.jpg with Cache-Control: max-age=86400
Hundreds of edges and every friend's browser hold a copy.
```

#### 1. Versioned Keys Instead of Purging **Instant, no purge**

Purging asks hundreds of caches to forget, and browsers are not reachable at all. Turn it around: never change what a URL means. New content gets a new URL, and the small, uncached profile record points to it.

```python
# Approach: immutable content under versioned keys; only the pointer changes.
cdn, profile = {}, {"avatar": "avatar/7/v1.jpg"}
origin = {"avatar/7/v1.jpg": "old photo"}


def fetch(url):
    cdn.setdefault(url, origin[url])  # cached for a year; safe because it never changes
    return cdn[url]


print(fetch(profile["avatar"]))  # old photo
origin["avatar/7/v2.jpg"] = "new photo"
profile["avatar"] = "avatar/7/v2.jpg"
print(fetch(profile["avatar"]))  # new photo
# Trade-off: old versions take space until a cleanup rule removes them.
```

```javascript
// Approach: immutable content under versioned keys; only the pointer changes.
const cdn = new Map();
const origin = { "avatar/7/v1.jpg": "old photo" };
const profile = { avatar: "avatar/7/v1.jpg" };

function fetchFile(url) {
    if (!cdn.has(url)) cdn.set(url, origin[url]); // safe for a year; it never changes
    return cdn.get(url);
}

console.log(fetchFile(profile.avatar));  // old photo
origin["avatar/7/v2.jpg"] = "new photo";
profile.avatar = "avatar/7/v2.jpg";
console.log(fetchFile(profile.avatar));  // new photo
// Trade-off: old versions take space until a cleanup rule removes them.
```

<a id="11-queues-and-async"></a>

## 11. Queues & Asynchronous Work

### Theory

- **Purpose** `Decouple and absorb` <!-- great -->
- **Delivery** `Usually at least once` <!-- ok -->
- **Consumers Must Be** `Idempotent` <!-- great -->
- **Watch** `Age of oldest message` <!-- great -->

A **message queue** holds work between the component that creates it and the one that does it. The producer gets a fast answer, the consumer works at its own pace, and if the consumer stops for a while, work waits instead of disappearing.

1. **Queue what the user does not need to wait for.** Emails, thumbnails, search indexing, reports.
2. **A queue absorbs a burst, not a shortage.** If producers are faster than consumers *on average*, the queue grows until something breaks.
3. **Expect duplicates.** A worker can finish the job and crash before confirming. The queue then delivers it again. So every handler must be safe to run twice.
4. **Expect poison messages.** A message that always fails would be retried forever. After a few attempts, move it to a **dead-letter queue** and alert someone.
5. **Alert on age, not length.** "The oldest message is 20 minutes old" tells you users are waiting. "50,000 messages" may be perfectly normal.

#### Queue vs Log

- **Queue** (SQS, RabbitMQ): each message goes to one worker and is deleted when done. Good for jobs.
- **Log** (Kafka, Kinesis): messages stay in order for days and each group of consumers keeps its own position. Good for events that several teams need, and for replay.

```text
Example 1: Will the backlog drain?

  Spike: 5,000 msg/s for 60 s. Workers: 1,000 msg/s.
  Backlog after the spike = (5,000 - 1,000) x 60 = 240,000
  Normal load afterwards  = 600 msg/s, so spare capacity = 400 msg/s
  Drain time              = 240,000 / 400 = 600 s = 10 minutes
```

> **Analogy** 🎬
>
> **Picture it — the order rail in a kitchen**
>
> Waiters clip tickets to a rail and go straight back to their tables. Cooks take the next ticket when they are free. A rush makes the rail longer, not the waiters slower. But if orders always arrive faster than cooks can cook, a longer rail only means colder customers.

> **Interactive animation:** `hld-queue-burst`

#### When to Use It & How to Approach Problems with It

1. **Ask "must this finish before I answer the user?"** If not, queue it.
2. **Compute the drain time** after your worst expected spike and compare it with what users will tolerate.
3. **Define for each message:** what makes it unique, how many retries, and who looks at the dead letters.

```python
def drain_seconds(spike_rate, spike_s, normal_rate, worker_rate):
    backlog = max(0, spike_rate - worker_rate) * spike_s
    spare = worker_rate - normal_rate
    return backlog, (backlog / spare if spare > 0 else float("inf"))


print(drain_seconds(5000, 60, 600, 1000))  # (240000, 600.0)
print(drain_seconds(5000, 60, 600, 2000))  # (180000, 128.57142857142858)
print(drain_seconds(5000, 60, 1000, 1000))  # (240000, inf)
```

- **Strength — Failure isolation.** The email provider can be down for an hour and nobody at checkout notices.
- **Strength — Independent scaling.** Add workers based on message age without touching the API.
- **Weakness — Delayed truth.** The user may look for a result that has not been produced yet; show a pending state.
- **Weakness — Harder debugging.** One action now spans several processes. Pass a trace ID in every message.

> **Key idea**
>
> At-least-once delivery plus an idempotent consumer gives you the *effect* of exactly once. That is how it is achieved in practice.

> **Warning**
>
> Saving to the database and then publishing to a queue are two separate steps. A crash between them loses the message. [Topic 21](#21-sagas-outbox-idempotency) covers the fix, the transactional outbox.

### Questions

1. A worker crashes after charging a card but before confirming the message

```text
Queue delivers "charge order 9". Worker charges the card, then crashes.
The message becomes visible again and a second worker takes it.
```

#### 1. Trust the Queue **Charged twice**

"Process, then confirm" can repeat work; "confirm, then process" can lose it. No order of the two gives exactly once, because a crash always fits between them.

```python
# Approach 1: a plain handler. A redelivery repeats the side effect.
charges = []


def handle(msg):
    charges.append(msg["order"])


queue = [{"order": 9}]
handle(queue[0])   # worker 1 charges, then crashes before confirming
handle(queue[0])   # the queue delivers the message again
print("times charged:", charges.count(9))  # times charged: 2
# Trade-off: fine for "refresh this cache", unacceptable for money.
```

```javascript
// Approach 1: a plain handler. A redelivery repeats the side effect.
const charges = [];
const handle = (msg) => charges.push(msg.order);

const queue = [{ order: 9 }];
handle(queue[0]); // worker 1 charges, then crashes before confirming
handle(queue[0]); // the queue delivers the message again
console.log("times charged:", charges.filter((o) => o === 9).length);  // times charged: 2
// Trade-off: fine for "refresh this cache", unacceptable for money.
```

#### 2. Idempotent Consumer **Charged once**

Give the operation a natural identity, here the order number, and pass it to the payment provider as the idempotency key. The second attempt is recognised and returns the first result. The duplicate still arrives; it just has no effect.

```python
# Approach 2: the provider remembers the key, so a repeat has no extra effect.
class PaymentProvider:
    def __init__(self):
        self.by_key, self.total = {}, 0

    def charge(self, key, cents):
        if key not in self.by_key:
            self.total += cents
            self.by_key[key] = f"receipt-{len(self.by_key) + 1}"
        return self.by_key[key]


provider = PaymentProvider()
msg = {"order": 9, "cents": 2500}
print(provider.charge(f"charge-order-{msg['order']}", msg["cents"]))  # receipt-1
print(provider.charge(f"charge-order-{msg['order']}", msg["cents"]))  # receipt-1
print("total charged:", provider.total)  # total charged: 2500
# Trade-off: the key must describe the business action, not the delivery attempt.
```

```javascript
// Approach 2: the provider remembers the key, so a repeat has no extra effect.
const provider = {
    byKey: new Map(), total: 0,
    charge(key, cents) {
        if (!this.byKey.has(key)) {
            this.total += cents;
            this.byKey.set(key, `receipt-${this.byKey.size + 1}`);
        }
        return this.byKey.get(key);
    },
};

const msg = { order: 9, cents: 2500 };
console.log(provider.charge(`charge-order-${msg.order}`, msg.cents));  // receipt-1
console.log(provider.charge(`charge-order-${msg.order}`, msg.cents));  // receipt-1
console.log("total charged:", provider.total);  // total charged: 2500
// Trade-off: the key must describe the business action, not the delivery attempt.
```

> **Interactive animation:** `q-redelivery`

2. One malformed message blocks the whole queue. Handle it.

```text
Messages: ok, ok, BROKEN, ok. The handler throws on BROKEN and the queue redelivers it.
Goal: good messages flow, the bad one is kept for inspection.
```

#### 1. Bounded Retries and a Dead-Letter Queue **3 attempts, then park**

Separate *temporary* failures (retry helps) from *permanent* ones (retry never helps). You often cannot tell which it is, so count attempts. After the limit, park the message where a human can look at it, and move on.

```python
# Approach: count attempts per message and park it after the limit.
from collections import deque


def run(messages, handler, max_attempts=3):
    queue, done, dead = deque((m, 1) for m in messages), [], []
    while queue:
        msg, attempt = queue.popleft()
        try:
            handler(msg)
            done.append(msg)
        except ValueError:
            if attempt >= max_attempts:
                dead.append(msg)
            else:
                queue.append((msg, attempt + 1))  # real systems add a growing delay
    return done, dead


def handler(msg):
    if msg == "BROKEN":
        raise ValueError(msg)


print(run(["m1", "m2", "BROKEN", "m4"], handler))  # (['m1', 'm2', 'm4'], ['BROKEN'])
# Trade-off: requeueing changes the order, so ordered streams need a different approach.
```

```javascript
// Approach: count attempts per message and park it after the limit.
function run(messages, handler, maxAttempts = 3) {
    const queue = messages.map((msg) => ({ msg, attempt: 1 }));
    const done = [];
    const dead = [];
    while (queue.length) {
        const { msg, attempt } = queue.shift();
        try {
            handler(msg);
            done.push(msg);
        } catch {
            if (attempt >= maxAttempts) dead.push(msg);
            else queue.push({ msg, attempt: attempt + 1 }); // real systems add a growing delay
        }
    }
    return { done, dead };
}

console.log(run(["m1", "m2", "BROKEN", "m4"], (m) => { if (m === "BROKEN") throw new Error(m); }));
// { done: [ 'm1', 'm2', 'm4' ], dead: [ 'BROKEN' ] }
// Trade-off: requeueing changes the order, so ordered streams need a different approach.
```

> **Interactive animation:** `q-poison`

<a id="unit-3"></a>

## Unit 3 — Scaling, Surviving & Your First Full Design

Copy data to scale reads, split it to scale writes, keep working when parts fail, and then combine everything into one complete design.

---

<a id="12-replication"></a>

## 12. Replication & Read Scaling

### Theory

- **Solves** `Reads + survival` <!-- great -->
- **Does Not Solve** `Write volume` <!-- bad -->
- **Async Replication** `Fast, may lose a little` <!-- ok -->
- **Sync Replication** `Safe, slower` <!-- good -->

**Replication** keeps copies of the same data on several nodes. One node, the **leader** (or primary), accepts writes and streams its changes to **followers** (replicas). You get more read capacity and a spare if the leader dies. Every copy still applies every write, so replication does nothing for write volume.

1. **Asynchronous:** the leader answers as soon as it has written locally. Fast, but writes not yet copied are lost if it dies.
2. **Synchronous:** the leader waits for at least one follower. No loss on a single failure, at the price of one round trip per write and a dependency on that follower.
3. **Common middle ground:** one synchronous follower in another zone, the rest asynchronous.
4. **Replication lag is normal.** Usually milliseconds, sometimes minutes during heavy writes. Any read from a follower may be old.
5. **Failover is the hard part.** Someone must decide the leader is dead, choose the most up-to-date follower, redirect clients, and make sure the old leader cannot keep accepting writes (**split brain**).

#### Three Guarantees Users Notice

1. **Read your own writes:** after I edit my profile, I must see the edit. Send my reads to the leader for a short time after my write.
2. **Monotonic reads:** time must not go backwards when I refresh. Pin a user to one replica.
3. **Consistent prefix:** I must not see an answer before its question. Keep related writes in one partition.

```text
Example 1: How lag turns into a support ticket

  t=0 ms    user saves name = "Asha"        leader: Asha    replica: Aisha
  t=20 ms   page reloads, reads replica     -> shows "Aisha"  -> "it didn't save!"
  t=80 ms   replication catches up          leader: Asha    replica: Asha
```

> **Analogy** 🎬
>
> **Picture it — a head chef and printed recipe cards**
>
> The head chef changes a recipe in the master book, and assistants copy it onto their own cards. With ten assistants, many cooks can look up recipes at once. For a few minutes some cards are out of date. And ten assistants do not help the chef write new recipes any faster.

> **Interactive animation:** `hld-replication`

#### When to Use It & How to Approach Problems with It

1. **Reads are the bottleneck** and a cache alone is not enough: add read replicas.
2. **You need to survive a node or zone failure:** keep at least one replica elsewhere, with tested automatic failover.
3. **Writes are the bottleneck:** stop. You need partitioning (next topic).

```python
def read_capacity(replicas, node_ops, writes):
    """Every node spends capacity applying all writes; what is left serves reads."""
    return max(0, (replicas + 1) * (node_ops - writes))


for writes in (1_000, 5_000, 9_000):
    print(writes, "writes/s ->", [read_capacity(r, 10_000, writes) for r in (0, 2, 4)])
    # 1000 writes/s -> [9000, 27000, 45000]
    # 5000 writes/s -> [5000, 15000, 25000]
    # 9000 writes/s -> [1000, 3000, 5000]
```

- **Strength — Simple read scaling.** Most products read far more than they write.
- **Strength — Doubles as disaster insurance.** Replicas also carry backups and heavy reports.
- **Weakness — Stale reads.** Each read must be classified: may it be old, and by how much?
- **Weakness — Not a backup.** A mistaken `DELETE` replicates within milliseconds. Keep point-in-time backups too.

> **Interview**
>
> After saying "add read replicas", continue at once: "Replicas lag, so after a user writes, I read that user's data from the leader for a few seconds." It shows you know what the choice costs.

### Questions

1. A user edits their profile and the page shows the old value

```text
Writes go to the leader. Reads go to a random replica with about 100 ms of lag.
Give the user read-your-own-writes without sending all reads to the leader.
```

#### 1. Read From Any Replica **Stale for the writer**

Other people will not notice 100 ms. The person who pressed Save will. The bug affects exactly one reader, which is a hint that the fix can be aimed at that one reader.

```python
# Approach 1: all reads go to the replica, even right after a write.
leader, replica, log = {}, {}, []


def write(k, v, now):
    leader[k] = v
    log.append((now + 100, k, v))  # reaches the replica 100 ms later


def replicate(now):
    for at, k, v in log:
        if at <= now:
            replica[k] = v


write("name", "Aisha", now=0)
replicate(now=500)
write("name", "Asha", now=1000)
replicate(now=1020)
print("user sees:", replica["name"])  # user sees: Aisha
# Trade-off: best read scaling, worst experience for the person who just wrote.
```

```javascript
// Approach 1: all reads go to the replica, even right after a write.
const leader = {}, replica = {}, log = [];

function write(k, v, now) {
    leader[k] = v;
    log.push({ at: now + 100, k, v }); // reaches the replica 100 ms later
}
const replicate = (now) => log.filter((e) => e.at <= now).forEach((e) => { replica[e.k] = e.v; });

write("name", "Aisha", 0);
replicate(500);
write("name", "Asha", 1000);
replicate(1020);
console.log("user sees:", replica.name);  // user sees: Aisha
// Trade-off: best read scaling, worst experience for the person who just wrote.
```

#### 2. Follow the Position You Wrote **Fresh for the writer only**

After a write, give the client the log position it produced. On the next read, use a replica only if it has reached that position; otherwise go to the leader. The invariant: *a user never reads from a node that is behind their own last write.*

```python
# Approach 2: carry the write position and compare it with the replica's progress.
class Cluster:
    def __init__(self):
        self.log, self.applied = [], 0   # applied = how many entries the replica has

    def write(self, k, v):
        self.log.append((k, v))
        return len(self.log)             # position returned to the client

    def read(self, k, seen_position=0):
        fresh = self.applied >= seen_position
        entries = self.log[: self.applied] if fresh else self.log
        value = next((v for key, v in reversed(entries) if key == k), None)
        return value, "replica" if fresh else "leader"


db = Cluster()
db.write("name", "Aisha")
db.applied = 1
pos = db.write("name", "Asha")
print("writer :", db.read("name", seen_position=pos))  # writer : ('Asha', 'leader')
print("others :", db.read("name"))  # others : ('Aisha', 'replica')
db.applied = 2
print("writer, later:", db.read("name", seen_position=pos))  # writer, later: ('Asha', 'replica')
# Trade-off: the client carries a small token; leader load rises only just after writes.
```

```javascript
// Approach 2: carry the write position and compare it with the replica's progress.
class Cluster {
    log = [];
    applied = 0; // how many entries the replica has
    write(k, v) { this.log.push([k, v]); return this.log.length; }
    read(k, seenPosition = 0) {
        const fresh = this.applied >= seenPosition;
        const entries = fresh ? this.log.slice(0, this.applied) : this.log;
        const value = entries.findLast(([key]) => key === k)?.[1];
        return [value, fresh ? "replica" : "leader"];
    }
}

const db = new Cluster();
db.write("name", "Aisha");
db.applied = 1;
const pos = db.write("name", "Asha");
console.log("writer :", db.read("name", pos));  // writer : [ 'Asha', 'leader' ]
console.log("others :", db.read("name"));  // others : [ 'Aisha', 'replica' ]
db.applied = 2;
console.log("writer, later:", db.read("name", pos));  // writer, later: [ 'Asha', 'replica' ]
// Trade-off: the client carries a small token; leader load rises only just after writes.
```

> **Interactive animation:** `q-read-your-writes`

2. The leader dies. How much data do you lose, and how long are you down?

```text
Asynchronous replication, 200 ms lag, 2,000 writes/s.
Health check every 5 s, 3 failures needed, then 10 s to promote and redirect.
```

#### 1. Compute Loss and Downtime Separately **400 writes, about 25 s**

Two different clocks. **Loss** depends on lag: writes acknowledged but not copied. **Downtime** depends on detection plus promotion. Different settings improve each one, so keep them apart.

```python
# Approach: data loss = lag x write rate; downtime = detection + promotion.
def failover(lag_ms, writes_per_s, check_s, failures, promote_s, sync=False):
    lost = 0 if sync else lag_ms * writes_per_s // 1000
    downtime = check_s * failures + promote_s
    return {"lost_writes": lost, "down_s": downtime, "failed_writes": downtime * writes_per_s}


print("async:", failover(200, 2000, 5, 3, 10))
# async: {'lost_writes': 400, 'down_s': 25, 'failed_writes': 50000}
print("sync: ", failover(200, 2000, 5, 3, 10, sync=True))
# sync:  {'lost_writes': 0, 'down_s': 25, 'failed_writes': 50000}
print("fast: ", failover(200, 2000, 2, 3, 4, sync=True))
# fast:  {'lost_writes': 0, 'down_s': 10, 'failed_writes': 20000}
# Trade-off: faster detection promotes needlessly during short network pauses.
```

```javascript
// Approach: data loss = lag x write rate; downtime = detection + promotion.
function failover({ lagMs, wps, checkS, failures, promoteS, sync = false }) {
    const downS = checkS * failures + promoteS;
    return { lostWrites: sync ? 0 : (lagMs * wps) / 1000, downS, failedWrites: downS * wps };
}

const base = { lagMs: 200, wps: 2000, checkS: 5, failures: 3, promoteS: 10 };
console.log("async:", failover(base));  // async: { lostWrites: 400, downS: 25, failedWrites: 50000 }
console.log("sync: ", failover({ ...base, sync: true }));
// sync:  { lostWrites: 0, downS: 25, failedWrites: 50000 }
console.log("fast: ", failover({ ...base, sync: true, checkS: 2, promoteS: 4 }));
// fast:  { lostWrites: 0, downS: 10, failedWrites: 20000 }
// Trade-off: faster detection promotes needlessly during short network pauses.
```

- **Watch out:** the old leader may come back and still believe it is in charge. It must be fenced off before the new one takes writes ([Topic 18](#18-quorums-leaders-leases)).

> **Interactive animation:** `q-failover`

<a id="13-partitioning"></a>

## 13. Partitioning & Shard Keys

### Theory

- **Solves** `Writes + data size` <!-- great -->
- **Key Choice** `Hard to change` <!-- bad -->
- **Good Key** `Even + in most queries` <!-- great -->
- **Avoid Until** `One node is not enough` <!-- ok -->

**Partitioning** (or **sharding**) splits data so that each node owns a different part. It is the only way to get past one node's write capacity or disk size. A **shard key** decides which row goes where, and it decides what will be easy and hard for years.

1. **Delay it.** Use a bigger machine, better indexes, a cache, replicas and archiving first. Sharding makes joins, transactions and unique constraints across shards difficult.
2. **A good key spreads load evenly.** Many distinct values, none of them much hotter than the rest.
3. **A good key is present in your main queries.** Then each query goes to one shard. Without it, every query asks all shards.
4. **Hash or range.** Hashing spreads evenly but scatters neighbours. Ranges keep neighbours together for scans, but a time-based range sends all new writes to one shard.
5. **Use many small logical partitions.** Create, say, 1,024 partitions on 8 nodes. To grow, you move whole partitions instead of re-splitting rows.

#### Testing a Candidate Key

- **Cardinality:** `country` has about 200 values, too few. `user_id` has millions.
- **Skew:** does one value own 30% of the traffic? Large customers and celebrities do this.
- **Growth:** does all new data go to one value, such as today's date?
- **Locality:** do your three most frequent queries include it?

```text
Example 1: Orders table, three candidate keys

  key = order_date   -> today's shard takes 100% of writes          hot
  key = country      -> 40% in one country, only ~200 values        skewed
  key = customer_id  -> even; "my orders" touches one shard         good
                        "all orders today" touches every shard      -> use a warehouse
```

> **Analogy** 🎬
>
> **Picture it — splitting a phone book**
>
> One book is too heavy, so you split it into A to M and N to Z. Looking up a name is still fast because you know which half to open. Finding everyone who lives on one street means reading both halves. The letter you split by decided which question stayed easy.

> **Interactive animation:** `hld-shard-key`

#### When to Use It & How to Approach Problems with It

1. **Confirm the need:** writes above one node's limit, or data that cannot be stored, backed up or indexed on one node.
2. **List the top queries and pick the key they share.**
3. **Decide how to serve the queries that lack the key:** a second table with another key, a search index, or a warehouse.

```python
import zlib
from collections import Counter


def shard(key, n=4):
    return zlib.crc32(str(key).encode()) % n


orders = [{"id": i, "customer": i % 1000, "country": "IN" if i % 10 < 4 else f"C{i % 60}", "day": "today"}
          for i in range(10_000)]
for key in ("day", "country", "customer"):
    counts = Counter(shard(o[key]) for o in orders)
    print(f"{key:9} busiest shard holds {max(counts.values()) / len(orders):.0%}")
    # day       busiest shard holds 100%
    # country   busiest shard holds 57%
    # customer  busiest shard holds 25%
```

- **Strength — Nearly linear writes.** Twice the shards gives about twice the write capacity, if the key is even.
- **Strength — Smaller blast radius.** One broken shard affects only its share of users.
- **Weakness — Cross-shard work is painful.** Joins, transactions and global uniqueness need new designs.
- **Weakness — Changing the key means moving everything.** Plan it like a migration, not a setting.

> **Warning**
>
> Do not use `hash(key) % number_of_nodes`. Adding one node to four changes the location of about 80% of rows. Use fixed logical partitions or consistent hashing ([Topic 19](#19-consistent-hashing)).

### Questions

1. Choose a shard key for a multi-tenant SaaS product with one giant customer

```text
10,000 companies. One of them produces 30% of all rows.
Main query: "tickets of company X, newest first". Company data must be easy to isolate.
```

#### 1. Key by Company **One shard at 30% plus**

`company_id` fits every query, so locality is perfect. But one value cannot be split, so the giant customer pins a shard. Remember: a hash spreads *keys*, not *load within a key*.

```python
# Approach 1: hash(company) keeps each tenant on one shard, however big it is.
import zlib
from collections import Counter

rows = ["giant"] * 3000 + [f"co{i % 9999}" for i in range(7000)]


def spread(assign, n=10):
    counts = Counter(assign(i, c) % n for i, c in enumerate(rows))
    return max(counts.values()) / len(rows)


print(f"busiest shard: {spread(lambda i, c: zlib.crc32(c.encode())):.0%} (ideal 10%)")
# busiest shard: 37% (ideal 10%)
# Trade-off: single-shard queries for everyone, but one shard is overloaded.
```

```javascript
// Approach 1: hash(company) keeps each tenant on one shard, however big it is.
const hash = (s) => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261) >>> 5;
const rows = [...Array(3000).fill("giant"), ...Array.from({ length: 7000 }, (_, i) => `co${i % 9999}`)];

function spread(assign, n = 10) {
    const counts = Array(n).fill(0);
    rows.forEach((c, i) => { counts[assign(i, c) % n]++; });
    return Math.round((100 * Math.max(...counts)) / rows.length);
}

console.log(`busiest shard: ${spread((i, c) => hash(c))}% (ideal 10%)`);  // busiest shard: 37% (ideal 10%)
// Trade-off: single-shard queries for everyone, but one shard is overloaded.
```

#### 2. Split Only the Giants **About 10%, reads fan out for one tenant**

Keep `company_id` for everybody, and for listed large tenants add a bucket number: `giant#0` to `giant#9`. Their queries read ten buckets and merge; everyone else is unchanged. A small lookup table of "large tenants" holds the exception.

```python
# Approach 2: a lookup of big tenants adds a bucket suffix to their key.
import zlib
from collections import Counter

rows = ["giant"] * 3000 + [f"co{i % 9999}" for i in range(7000)]
BUCKETS = {"giant": 10}


def shard_key(company, row_id):
    buckets = BUCKETS.get(company, 1)
    return f"{company}#{row_id % buckets}" if buckets > 1 else company


def place(key, n=10):
    company, _, bucket = key.partition("#")
    return (zlib.crc32(company.encode()) + int(bucket or 0)) % n


counts = Counter(place(shard_key(c, i)) for i, c in enumerate(rows))
print(f"busiest shard: {max(counts.values()) / len(rows):.0%} (ideal 10%)")
# busiest shard: 10% (ideal 10%)
print("buckets to read for giant:", BUCKETS["giant"], "| for co7:", BUCKETS.get("co7", 1))
# buckets to read for giant: 10 | for co7: 1
# Trade-off: a little routing logic and slower reads for one tenant.
```

```javascript
// Approach 2: a lookup of big tenants adds a bucket suffix to their key.
const hash = (s) => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261) >>> 5;
const rows = [...Array(3000).fill("giant"), ...Array.from({ length: 7000 }, (_, i) => `co${i % 9999}`)];
const BUCKETS = { giant: 10 };

const place = (company, rowId, n = 10) => (hash(company) + (rowId % (BUCKETS[company] ?? 1))) % n;

const counts = Array(10).fill(0);
rows.forEach((c, i) => { counts[place(c, i)]++; });
console.log(`busiest shard: ${Math.round((100 * Math.max(...counts)) / rows.length)}% (ideal 10%)`);
// busiest shard: 10% (ideal 10%)
console.log("buckets to read for giant:", BUCKETS.giant, "| for co7:", BUCKETS.co7 ?? 1);
// buckets to read for giant: 10 | for co7: 1
// Trade-off: a little routing logic and slower reads for one tenant.
```

> **Interactive animation:** `q-giant-tenant`

2. Users are sharded by user ID, but login needs lookup by email

```text
32 shards keyed by user_id. Login query: SELECT ... WHERE email = ?
5,000 logins per second. Emails must be unique across all shards.
```

#### 1. Ask Every Shard **160,000 queries/s**

Without the key, the router cannot choose, so it asks everyone. The load grows with the number of shards, which means adding shards makes this query worse.

```python
# Approach 1: scatter-gather. Every login touches every shard.
def scatter_cost(logins_per_s, shards):
    return logins_per_s * shards


for shards in (8, 32, 128):
    print(shards, "shards ->", scatter_cost(5000, shards), "queries/s")
    # 8 shards -> 40000 queries/s
    # 32 shards -> 160000 queries/s
    # 128 shards -> 640000 queries/s
# Trade-off: nothing to maintain, but cost grows as you scale out; no global uniqueness.
```

```javascript
// Approach 1: scatter-gather. Every login touches every shard.
const scatterCost = (loginsPerS, shards) => loginsPerS * shards;

for (const shards of [8, 32, 128]) console.log(shards, "shards ->", scatterCost(5000, shards), "queries/s");
// 8 shards -> 40000 queries/s
// 32 shards -> 160000 queries/s
// 128 shards -> 640000 queries/s
// Trade-off: nothing to maintain, but cost grows as you scale out; no global uniqueness.
```

#### 2. A Lookup Table Keyed by Email **2 queries per login**

Build a second, small table sharded by the *other* key: `email -> user_id`. Login does two single-shard reads. The primary key on `email` also gives global uniqueness. Reserve the email first, then create the user, so a crash leaves only a harmless reservation.

```python
# Approach 2: a secondary mapping sharded by email.
import zlib

N = 32
by_email = [{} for _ in range(N)]
users = [{} for _ in range(N)]


def h(s):
    return zlib.crc32(s.encode()) % N


def register(user_id, email):
    if by_email[h(email)].setdefault(email, user_id) != user_id:
        return "email taken"
    users[h(user_id)][user_id] = {"email": email}
    return "created"


def login(email):
    user_id = by_email[h(email)].get(email)         # query 1
    return users[h(user_id)].get(user_id) if user_id else None  # query 2


print(register("u1", "a@x.io"), "|", register("u2", "a@x.io"))  # created | email taken
print(login("a@x.io"), "|", login("nobody@x.io"))  # {'email': 'a@x.io'} | None
# Trade-off: changing an email now updates two shards, so do it in ordered, repeatable steps.
```

```javascript
// Approach 2: a secondary mapping sharded by email.
const N = 32;
const byEmail = Array.from({ length: N }, () => new Map());
const users = Array.from({ length: N }, () => new Map());
const h = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % N;

function register(userId, email) {
    const slot = byEmail[h(email)];
    if (!slot.has(email)) slot.set(email, userId);
    if (slot.get(email) !== userId) return "email taken";
    users[h(userId)].set(userId, { email });
    return "created";
}

function login(email) {
    const userId = byEmail[h(email)].get(email); // query 1
    return userId ? users[h(userId)].get(userId) : null; // query 2
}

console.log(register("u1", "a@x.io"), "|", register("u2", "a@x.io"));  // created | email taken
console.log(login("a@x.io"), "|", login("nobody@x.io"));  // { email: 'a@x.io' } | null
// Trade-off: changing an email now updates two shards, so do it in ordered, repeatable steps.
```

<a id="14-surviving-failure"></a>

## 14. Redundancy, Timeouts, Retries & Graceful Degradation

### Theory

- **Every Remote Call** `Timeout` <!-- great -->
- **Retries** `Backoff + jitter + cap` <!-- good -->
- **Stacked Retries** `3 x 3 x 3 = 27` <!-- bad -->
- **When a Part Dies** `Do less, not nothing` <!-- great -->

In a system with many machines, something is always broken. The design question is not "how do we prevent failure?" but "what does the user see when this part fails?" Four tools answer it: **redundancy**, **timeouts**, **retries** and **degradation**.

1. **Remove single points of failure.** For each box ask what happens if it disappears. Keep at least two of everything on the critical path, in different zones.
2. **Give every remote call a timeout.** Without one, a slow dependency holds your threads until you have none left. Slow is more dangerous than dead.
3. **Retry carefully.** Only idempotent calls, only errors that might pass, with growing random delays, at one layer, and with a budget.
4. **Stop calling what is broken.** A **circuit breaker** fails fast after repeated errors and tests again later, protecting you and giving the dependency room to recover.
5. **Degrade on purpose.** Decide ahead of time which features may disappear: recommendations can be a static list, but checkout cannot be skipped.

#### Why Jitter Matters

- If 1,000 clients fail together and all retry after exactly 1 second, the server is hit by 1,000 requests at once, again and again.
- Adding randomness spreads them out. A common rule, called full jitter, is `sleep = random(0, min(cap, base x 2^attempt))`.

```text
Example 1: Timeouts must shrink as you go down

  browser 10 s
    -> gateway 5 s
        -> orders 3 s
            -> payments 1 s, at most 2 attempts

  If the inner timeout is longer than the outer one, the inner service keeps
  working for a caller who has already given up.
```

> **Analogy** 🎬
>
> **Picture it — a ship's compartments**
>
> Ship builders assume that something will breach the hull, so they divide it into sealed compartments. One floods, the ship stays afloat and sails on more slowly. Timeouts and breakers are the watertight doors. Degradation is sailing more slowly instead of sinking.

> **Interactive animation:** `hld-circuit-breaker`

#### When to Use It & How to Approach Problems with It

1. **Go arrow by arrow:** what if this is down, slow, or returns rubbish?
2. **Classify each dependency** as *critical* (fail the request) or *optional* (use a fallback).
3. **Rehearse it.** An untested fallback usually fails on the day you need it.

```python
def backoff_caps(attempts, base_ms=100, cap_ms=2000):
    """Upper bounds; the real delay is random between 0 and the bound."""
    return [min(cap_ms, base_ms * 2**i) for i in range(attempts)]


def calls_reaching_db(layers, attempts):
    return attempts**layers


print(backoff_caps(6))  # [100, 200, 400, 800, 1600, 2000]
print("1 layer:", calls_reaching_db(1, 3), "| 5 layers:", calls_reaching_db(5, 3))
# 1 layer: 3 | 5 layers: 243
```

- **Strength — Failures stay local.** Users see one empty panel rather than an error page.
- **Weakness — More states to test.** Each fallback is another version of your product.
- **Weakness — Retries can cause the outage.** They add load exactly when the system has least to spare.

> **Tip**
>
> Start with the timeout. It is one line, and without it no other protection works, because nothing ever counts as failed.

> **Warning**
>
> A fallback that puts *more* load on something else, such as "if the cache is down, use the database", can turn a small failure into a large one. Check that the fallback can carry the full traffic.

### Questions

1. The recommendations service becomes slow and takes the whole home page down

```text
200 worker threads. Home page: 1,000 rps, normally 50 ms, needs profile + recommendations.
Recommendations slows from 30 ms to 10 seconds. It does not fail; it is just slow.
```

#### 1. No Timeout **All threads stuck in 0.2 s**

Use Little's Law: `threads needed = rate x time held`. At 10 seconds each, 1,000 rps needs 10,000 threads, and you have 200. The pool empties in a fifth of a second, and requests that never needed recommendations wait too.

```python
# Approach 1: threads are held for as long as the slow dependency takes.
def threads_needed(rps, hold_s):
    return rps * hold_s


POOL = 200
print("healthy:", threads_needed(1000, 0.05), "of", POOL)  # healthy: 50.0 of 200
print("slow dependency:", threads_needed(1000, 10), "of", POOL)  # slow dependency: 10000 of 200
print("pool empty after", POOL / 1000, "seconds")  # pool empty after 0.2 seconds
# Trade-off: none. An optional feature must never be able to do this.
```

```javascript
// Approach 1: threads are held for as long as the slow dependency takes.
const threadsNeeded = (rps, holdS) => rps * holdS;

const POOL = 200;
console.log("healthy:", threadsNeeded(1000, 0.05), "of", POOL);  // healthy: 50 of 200
console.log("slow dependency:", threadsNeeded(1000, 10), "of", POOL);  // slow dependency: 10000 of 200
console.log("pool empty after", POOL / 1000, "seconds");  // pool empty after 0.2 seconds
// Trade-off: none. An optional feature must never be able to do this.
```

#### 2. Timeout, Breaker and Fallback **Page stays at about 50 ms**

Bound the wait with a timeout, stop trying after several failures (breaker opens), and show popular items instead. The breaker has three states: **closed** (normal), **open** (fail at once), **half-open** (let one test call through).

```python
# Approach 2: a breaker counts failures, opens, and probes again after a cool-down.
class Breaker:
    def __init__(self, limit=3, cooldown=10):
        self.limit, self.cooldown = limit, cooldown
        self.failures, self.opened_at = 0, None

    def call(self, fn, fallback, now):
        if self.opened_at is not None and now - self.opened_at < self.cooldown:
            return fallback, "open: skipped"
        try:
            result = fn()
        except TimeoutError:
            self.failures += 1
            if self.failures >= self.limit:
                self.opened_at = now
            return fallback, "timed out"
        self.failures, self.opened_at = 0, None
        return result, "ok"


def slow():
    raise TimeoutError


b = Breaker()
for t in range(5):
    print(t, b.call(slow, "popular items", now=t))
    # 0 ('popular items', 'timed out')
    # 1 ('popular items', 'timed out')
    # 2 ('popular items', 'timed out')
    # 3 ('popular items', 'open: skipped')
    # 4 ('popular items', 'open: skipped')
print(13, b.call(lambda: "personal picks", "popular items", now=13))  # 13 ('personal picks', 'ok')
# Trade-off: during the cool-down some users get the fallback although the service recovered.
```

```javascript
// Approach 2: a breaker counts failures, opens, and probes again after a cool-down.
class Breaker {
    constructor(limit = 3, cooldown = 10) { Object.assign(this, { limit, cooldown, failures: 0, openedAt: null }); }
    call(fn, fallback, now) {
        if (this.openedAt !== null && now - this.openedAt < this.cooldown) return [fallback, "open: skipped"];
        try {
            const result = fn();
            this.failures = 0;
            this.openedAt = null;
            return [result, "ok"];
        } catch {
            if (++this.failures >= this.limit) this.openedAt = now;
            return [fallback, "timed out"];
        }
    }
}

const slow = () => { throw new Error("timeout"); };
const b = new Breaker();
for (let t = 0; t < 5; t++) console.log(t, b.call(slow, "popular items", t));
// 0 [ 'popular items', 'timed out' ]
// 1 [ 'popular items', 'timed out' ]
// 2 [ 'popular items', 'timed out' ]
// 3 [ 'popular items', 'open: skipped' ]
// 4 [ 'popular items', 'open: skipped' ]
console.log(13, b.call(() => "personal picks", "popular items", 13));  // 13 [ 'personal picks', 'ok' ]
// Trade-off: during the cool-down some users get the fallback although the service recovered.
```

> **Interactive animation:** `q-slow-dependency`

2. How should 1,000 clients retry after a brief outage?

```text
All 1,000 fail at t = 0. The server can handle 100 requests per 100 ms.
Compare a fixed 1 s delay with exponential backoff and full jitter.
```

#### 1. Fixed Delay **1,000 in one instant**

Everyone failed at the same moment, so everyone comes back at the same moment. The delay moved the spike; it did not flatten it.

```python
# Approach 1: identical delays keep all clients synchronised.
from collections import Counter

arrivals = Counter((1000 // 100) for _ in range(1000))  # 100 ms buckets
print("busiest 100 ms:", max(arrivals.values()), "requests, capacity 100")
# busiest 100 ms: 1000 requests, capacity 100
# Trade-off: easy to reason about, and it re-creates the outage on schedule.
```

```javascript
// Approach 1: identical delays keep all clients synchronised.
const buckets = new Map();
for (let i = 0; i < 1000; i++) buckets.set(10, (buckets.get(10) ?? 0) + 1); // all at t = 1000 ms
console.log("busiest 100 ms:", Math.max(...buckets.values()), "requests, capacity 100");
// busiest 100 ms: 1000 requests, capacity 100
// Trade-off: easy to reason about, and it re-creates the outage on schedule.
```

#### 2. Exponential Backoff With Full Jitter **Spread to about 100 or fewer per bucket**

Pick a random moment inside a window, and double the window after each failure. The window grows until the crowd fits. The picture to keep: a spike being smeared into a low, flat hill.

```python
# Approach 2: random delay inside a window that doubles on every failure.
import random

random.seed(7)
CAPACITY = 100
waiting = {0: [0] * 1000}   # bucket (100 ms) -> list of attempt numbers
served, peak, bucket, last = 0, 0, 0, 0
while waiting:
    attempts = waiting.pop(bucket, [])
    if bucket > 0:
        peak = max(peak, len(attempts))
    ok = CAPACITY if bucket > 0 else 0          # t = 0 is the outage itself
    served += min(ok, len(attempts))
    last = bucket if attempts else last
    for a in attempts[ok:]:
        window_ms = min(10_000, 1000 * 2**a)
        waiting.setdefault(bucket + 1 + int(random.uniform(0, window_ms) // 100), []).append(a + 1)
    bucket += 1
print("served", served, "| busiest 100 ms:", peak, "| last success at", last / 10, "s")
# served 1000 | busiest 100 ms: 120 | last success at 5.0 s
# Trade-off: a few unlucky clients wait longer, but the server is never flattened again.
```

```javascript
// Approach 2: random delay inside a window that doubles on every failure.
let x = 7;
const random = () => (x = (x * 48271) % 2147483647) / 2147483647; // repeatable for the demo
const CAPACITY = 100;
const waiting = new Map([[0, Array(1000).fill(0)]]);
let served = 0, peak = 0;
for (let bucket = 0; waiting.size; bucket++) {
    const attempts = waiting.get(bucket) ?? [];
    waiting.delete(bucket);
    const ok = bucket > 0 ? CAPACITY : 0; // t = 0 is the outage itself
    if (bucket > 0) peak = Math.max(peak, attempts.length);
    served += Math.min(ok, attempts.length);
    for (const a of attempts.slice(ok)) {
        const windowMs = Math.min(10000, 1000 * 2 ** a);
        const at = bucket + 1 + Math.floor((random() * windowMs) / 100);
        waiting.set(at, [...(waiting.get(at) ?? []), a + 1]);
    }
}
console.log("served", served, "| busiest 100 ms:", peak);  // served 1000 | busiest 100 ms: 122
// Trade-off: a few unlucky clients wait longer, but the server is never flattened again.
```

> **Interactive animation:** `q-jitter`

<a id="15-url-shortener"></a>

## 15. A Repeatable Design Workflow: URL Shortener End to End

### Theory

- **Core Operation** `code -> long URL` <!-- great -->
- **Shape** `Read-heavy, ~100:1` <!-- good -->
- **Hard Part** `Unique short codes` <!-- ok -->
- **Workflow** `7 steps` <!-- great -->

This topic puts the previous fourteen together. A URL shortener turns a long address into a short code and redirects visitors. It is small enough to finish and still contains the main decisions: ID generation, read scaling, caching and asynchronous analytics.

1. **Requirements.** Create a short link; redirect; optional expiry. Out of scope: accounts, custom domains. Redirect p99 under 100 ms, 99.99% available, links are never lost, a new link works immediately.
2. **Estimates.** 100 million new links per month is about 40 per second. At 100 reads per write, 4,000 redirects per second, 12,000 at peak. Five years: 6 billion links x 500 bytes = 3 TB.
3. **API.** `POST /v1/links {url}` returns `{code}`. `GET /{code}` returns a redirect.
4. **Data.** `links(code PK, long_url, created_at, expires_at)`. One access pattern: get by code. A key-value lookup, and any store does it well.
5. **Simple design.** Load balancer, stateless service, one database with a replica.
6. **Deepen where the numbers point.** 12,000 reads per second on popular codes calls for a cache. 40 writes per second is trivial. The code generator needs care because codes must never collide.
7. **Failure and evolution.** Cache down: replicas carry the reads. Analytics down: redirects still work. Data past one node: partition by code.

#### 301 or 302?

- **301 (permanent):** browsers remember it and skip you next time. Least load, but you lose click counts and cannot change the target.
- **302 or 307 (temporary):** every click reaches you. More traffic, full control. Choose this when analytics or editing matter.

```text
Example 1: How long must a code be?

  base62 = a-z A-Z 0-9
  62^6 =    56,800,235,584   (57 billion)
  62^7 = 3,521,614,606,208   (3.5 trillion)

  6 billion links in 5 years:
    6 characters -> 11% full; random codes would collide often
    7 characters -> 0.2% full; comfortable
```

> **Analogy** 🎬
>
> **Picture it — a cloakroom ticket again**
>
> The short code is a ticket number. Making tickets is easy; what matters is that no two coats ever get the same number, and that the attendant finds coat 4,812 at once even on a busy night.

> **Interactive animation:** `hld-shortener`

#### When to Use It & How to Approach Problems with It

1. **Use the same seven steps for any prompt.** Requirements, estimates, API, data, simple design, deep dive, failures.
2. **In a 45-minute interview,** spend about 5 minutes on requirements, 5 on API and entities, 10 to 15 on the simple design, and the rest going deep on one or two hard parts.
3. **Say which part is hard and why** before you dive in. That choice shows more judgement than the dive itself.

```python
ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"


def base62(n):
    out = ""
    while True:
        n, r = divmod(n, 62)
        out = ALPHABET[r] + out
        if n == 0:
            return out


print(base62(0), base62(61), base62(62), base62(6_000_000_000))  # 0 Z 10 6y3o5y
print("7 characters hold", f"{62**7:,}")  # 7 characters hold 3,521,614,606,208
```

- **Strength — Tiny core.** One lookup by key, so reads scale with caches and replicas.
- **Weakness — Open to abuse.** Short links hide phishing. Check targets against block lists and rate limit creation.

> **Key idea**
>
> The workflow is the skill. The URL shortener is only practice for it.

### Questions

1. Generate unique short codes at any scale

```text
Several stateless servers create links at the same time.
Codes must be unique, about 7 characters, and must not reveal how many links exist.
```

#### 1. Hash the URL and Truncate **Collisions appear early**

Hashing needs no coordination, but cutting a hash to 7 characters makes collisions likely much sooner than intuition says. That is the birthday problem: expect the first at around the *square root* of the space. So you need a check on every insert and a retry.

```python
# Approach 1: truncated hash. Estimate collisions with the birthday bound.
import hashlib


def code(url, bits=41):  # 41 bits is about 7 base62 characters
    return int.from_bytes(hashlib.sha256(url.encode()).digest()[:8], "big") >> (64 - bits)


def expected_collisions(n, space):
    return n * n / (2 * space)


print(f"{expected_collisions(6e9, 62**7):,.0f} colliding pairs among 6 billion links")
# 5,111,292 colliding pairs among 6 billion links
small = {code(f"https://x.io/{i}", bits=20) for i in range(5000)}
print("demo with 20 bits: 5000 links ->", len(small), "distinct codes")
# demo with 20 bits: 5000 links -> 4992 distinct codes
# Trade-off: the same URL gives the same code, but every insert needs a uniqueness check.
```

```javascript
// Approach 1: truncated hash. Estimate collisions with the birthday bound.
const { createHash } = require("crypto");

const code = (url, bits) =>
    createHash("sha256").update(url).digest().readBigUInt64BE() >> BigInt(64 - bits);
const expectedCollisions = (n, space) => (n * n) / (2 * space);

console.log(Math.round(expectedCollisions(6e9, 62 ** 7)).toLocaleString("en-US"), "colliding pairs");
// 5,111,292 colliding pairs
const small = new Set(Array.from({ length: 5000 }, (_, i) => code(`https://x.io/${i}`, 20)));
console.log("demo with 20 bits: 5000 links ->", small.size, "distinct codes");
// demo with 20 bits: 5000 links -> 4992 distinct codes
// Trade-off: the same URL gives the same code, but every insert needs a uniqueness check.
```

#### 2. Counter Ranges Plus a Scramble **No collisions, no per-link coordination**

Give each server a block of, say, 1,000 numbers from one small counter store. Inside a block it needs nobody. Numbers in order would reveal your volume, so scramble them with a reversible function: multiplying by a constant coprime to the space maps each number to a different one, so uniqueness is preserved.

```python
# Approach 2: lease ID ranges, then scramble with a one-to-one mapping.
from math import gcd

SPACE, MULT = 62**7, 1_580_030_173
assert gcd(SPACE, MULT) == 1   # guarantees that no two inputs map to the same output


class RangeStore:                 # one row in a database, updated atomically
    def __init__(self):
        self.next = 1

    def lease(self, size):
        start, self.next = self.next, self.next + size
        return iter(range(start, start + size))


class Server:
    def __init__(self, store):
        self.store, self.ids = store, iter(())

    def new_id(self):
        n = next(self.ids, None)
        if n is None:
            self.ids = self.store.lease(1000)
            n = next(self.ids)
        return n * MULT % SPACE


store = RangeStore()
a, b = Server(store), Server(store)
codes = [s.new_id() for _ in range(5000) for s in (a, b)]
print("codes:", len(codes), "distinct:", len(set(codes)))  # codes: 10000 distinct: 10000
print("trips to the shared counter:", (store.next - 1) // 1000)  # trips to the shared counter: 10
# Trade-off: a crash wastes the rest of a range (harmless); scrambling hides order, not secrets.
```

```javascript
// Approach 2: lease ID ranges, then scramble with a one-to-one mapping.
const SPACE = 62n ** 7n;
const MULT = 1580030173n; // coprime to 62, so no two inputs map to the same output

const store = { next: 1, lease(size) { const start = this.next; this.next += size; return start; } };

class Server {
    constructor() { this.cur = 0; this.end = 0; }
    newId() {
        if (this.cur === this.end) {
            this.cur = store.lease(1000);
            this.end = this.cur + 1000;
        }
        return (BigInt(this.cur++) * MULT) % SPACE;
    }
}

const [a, b] = [new Server(), new Server()];
const codes = Array.from({ length: 10000 }, (_, i) => (i % 2 ? b : a).newId());
console.log("codes:", codes.length, "distinct:", new Set(codes).size);  // codes: 10000 distinct: 10000
console.log("trips to the shared counter:", (store.next - 1) / 1000);  // trips to the shared counter: 10
// Trade-off: a crash wastes the rest of a range (harmless); scrambling hides order, not secrets.
```

> **Interactive animation:** `q-code-generation`

2. Count clicks without slowing down redirects

```text
12,000 redirects/s at peak. A celebrity link alone gets 5,000/s.
The dashboard may be one minute behind. The redirect must stay under 100 ms.
```

#### 1. Update a Counter Row per Click **One row, 5,000 updates/s**

All updates to one link lock the same row, so they queue up behind each other. If each takes 1 ms, that row allows about 1,000 per second, whatever the size of the database.

```python
# Approach 1: a synchronous UPDATE on one hot row.
def hot_row(clicks_per_s, lock_ms):
    limit = 1000 / lock_ms
    return limit, max(0, clicks_per_s - limit)


limit, excess = hot_row(5000, lock_ms=1)
print(f"row allows {limit:.0f}/s, {excess:.0f}/s pile up behind it")
# row allows 1000/s, 4000/s pile up behind it
# Trade-off: exact and immediate counts, but redirects now wait on a lock.
```

```javascript
// Approach 1: a synchronous UPDATE on one hot row.
function hotRow(clicksPerS, lockMs) {
    const limit = 1000 / lockMs;
    return { limit, pileUp: Math.max(0, clicksPerS - limit) };
}

console.log(hotRow(5000, 1));  // { limit: 1000, pileUp: 4000 }
// Trade-off: exact and immediate counts, but redirects now wait on a lock.
```

#### 2. Emit Events and Aggregate **One write per link per interval**

The redirect only drops an event into a queue. A worker groups events for ten seconds and writes one sum per link. 50,000 row updates become one. The dashboard is a few seconds behind, which the requirement allows.

```python
# Approach 2: batch events in a window and write one sum per link.
from collections import Counter

events = ["celeb"] * 50_000 + ["blog"] * 300 + ["docs"] * 40   # 10 seconds of clicks
batch = Counter(events)
database = Counter()
for link, n in batch.items():
    database[link] += n   # UPDATE links SET clicks = clicks + n
print("events:", len(events), "-> database writes:", len(batch))  # events: 50340 -> database writes: 3
print(dict(database))  # {'celeb': 50000, 'blog': 300, 'docs': 40}
# Trade-off: a worker crash can double count a batch unless each batch has an id.
```

```javascript
// Approach 2: batch events in a window and write one sum per link.
const events = [
    ...Array(50000).fill("celeb"), ...Array(300).fill("blog"), ...Array(40).fill("docs"),
]; // 10 seconds of clicks

const batch = new Map();
for (const link of events) batch.set(link, (batch.get(link) ?? 0) + 1);
console.log("events:", events.length, "-> database writes:", batch.size);
// events: 50340 -> database writes: 3
console.log(Object.fromEntries(batch));  // { celeb: 50000, blog: 300, docs: 40 }
// Trade-off: a worker crash can double count a batch unless each batch has an id.
```

<a id="16-basic-recap"></a>

## 16. Basic Recap

### Theory

- **Topics Covered** `15` <!-- good -->
- **Core Loop** `Need -> Limit -> Fix` <!-- great -->

You now have the parts and the order in which to use them. This page gathers the ideas worth keeping before you continue.

#### The Ideas That Carry the Rest

1. **Requirements decide architecture.** A quality without a number cannot be designed for.
2. **Estimate to choose a class of design,** not to be right. Finish with a verdict.
3. **Only the narrowest resource matters.** Fix it, recompute, repeat.
4. **Users live in the tail.** Use p99, and watch fan-out.
5. **Make compute disposable and put state in a few known places.**
6. **Choose storage by queries.** Start relational and leave for a stated reason.
7. **A cache is a disposable copy.** Commit, delete, and set a TTL.
8. **A queue turns a burst into a delay.** Consumers must tolerate duplicates.
9. **Replicas scale reads, partitions scale writes.**
10. **Plan what the user sees when each part fails.**

#### Symptom to First Move

1. **App servers at full CPU:** add stateless servers behind the balancer.
2. **Database busy with repeated reads:** check indexes, then cache, then replicas.
3. **Database busy with writes:** batch, move work to a queue, then partition.
4. **Slow for distant users:** CDN, edge TLS, regional copies of data.
5. **Slow because of extra work in the request:** queue it.
6. **Traffic spikes:** queue what can wait, shed what cannot be served.
7. **One dependency drags everything down:** timeout, breaker, fallback.

```text
The one-page architecture to start from

  Users -> DNS -> CDN -> Load Balancer -> Stateless services -> Cache
                   |                            |        |
              Blob storage                      |        +--> Primary DB --> Replicas
                                                +--> Queue --> Workers
```

> **Interactive animation:** `hld-recap-map`

#### You Can Now...

- Turn a vague prompt into three features and five measurable qualities.
- Estimate requests, storage and servers in two minutes.
- Draw a design that works, name what breaks first, and fix it with the smallest change.
- Explain what users see when the cache, a worker or the primary database fails.
- Present the URL shortener from requirements to failure modes without notes.

```python
MOVES = {
    "app cpu": "add stateless servers",
    "db reads": "index -> cache -> replicas",
    "db writes": "batch -> queue -> partition",
    "distance": "CDN -> edge TLS -> regional data",
    "slow dependency": "timeout -> breaker -> fallback",
}
for symptom, move in MOVES.items():
    print(f"{symptom:16} {move}")
    # app cpu          add stateless servers
    # db reads         index -> cache -> replicas
    # db writes        batch -> queue -> partition
    # distance         CDN -> edge TLS -> regional data
    # slow dependency  timeout -> breaker -> fallback
```

> **Tip**
>
> Before continuing, close the page and redraw the URL shortener from memory. If you get stuck, the place where you stopped is the topic to read again.

> **Interview**
>
> Advanced assumes you no longer need to think about *what* a cache or a queue is. It asks what happens when they disagree, overflow or fail, and which trade-off you would defend.

<a id="advanced"></a>

## Advanced

Everything a senior engineer is expected to defend: distributed-data trade-offs, behaviour under overload and regional failure, safe evolution and cost, fifteen full case studies, and a problem-solving toolkit.

<a id="unit-4"></a>

## Unit 4 — Distributed Data Decisions

What you can promise once data lives on several machines: consistency, leadership, resharding, cache coherence, cross-service transactions, streams, ordering and approximate answers.

---

<a id="17-consistency-cap-pacelc"></a>

## 17. Consistency Models, CAP & PACELC

### Theory

- **Strongest Useful** `Linearizable` <!-- great -->
- **Cheapest** `Eventual` <!-- ok -->
- **CAP Applies** `Only during a partition` <!-- good -->
- **PACELC Adds** `Else: latency vs consistency` <!-- great -->

A **consistency model** is a promise about what a read may return after a write. Strong promises make a distributed store behave like a single machine. Weak ones allow old or reordered answers in return for speed and availability.

1. **Linearizable:** once a write is confirmed, every later read anywhere sees it. Needed for locks, unique usernames, and balances you are about to spend.
2. **Sequential and causal:** everyone sees related events in the same order. If B replies to A, nobody sees the reply first. Enough for most social features.
3. **Session guarantees:** *you* always see your own writes and never go back in time. Often what product owners mean by "consistent".
4. **Eventual:** if writes stop, the copies become equal. It says nothing about when, or what you see in between.
5. **CAP, stated carefully:** when the network splits, a replica that cannot reach the others must either refuse to answer (choose C) or answer with possibly old data (choose A). You do not choose P; networks fail whether you like it or not.
6. **PACELC completes the picture:** *if* there is a Partition, trade Availability against Consistency; *Else*, in normal operation, trade Latency against Consistency. The second half costs you every day, because coordination takes round trips.

#### Placing Real Systems

- **PC/EC:** always consistent, pays latency and refuses during partitions. Spanner, etcd, a single-leader database with synchronous commit.
- **PA/EL:** always fast and available, sometimes stale. Dynamo-style stores with default settings, including Cassandra.
- Many stores let you choose *per request*, so classify operations and not whole products.

```text
Example 1: A partition with x = 1 on both sides

   Client A -> [ node 1 ]  --X--  [ node 2 ] <- Client B
   write x=2      x=2               x=1          read x ?

   Choose C: node 2 answers "unavailable"
   Choose A: node 2 answers 1 (stale) and the two sides are merged later
```

> **Analogy** 🎬
>
> **Picture it — two bank branches and a broken phone line**
>
> Both branches can see your balance while the phone works. When the line breaks, the second branch can say "come back tomorrow" (consistent) or give you cash based on yesterday's figure (available). Before the line broke, every withdrawal still needed a phone call, and that delay is the everyday cost PACELC talks about.

> **Interactive animation:** `hld-cap`

#### When to Use It & How to Approach Problems with It

1. **Ask per operation: what goes wrong if this read is five seconds old?** Money lost or a rule broken: use strong. Nothing much: use eventual.
2. **Ask who would notice.** If only the author would, session guarantees are enough.
3. **Compute the coordination cost.** Across regions it is 70 to 150 ms per write. Say whether the user can bear it.

```python
def visible(write_at, read_at, lag, model, same_user=False):
    """Is a write confirmed at write_at guaranteed visible to a read at read_at?"""
    if model == "linearizable":
        return read_at >= write_at
    if model == "session" and same_user:
        return read_at >= write_at
    return read_at >= write_at + lag


for model in ("linearizable", "session", "eventual"):
    print(f"{model:13} author: {visible(0, 50, 200, model, True)!s:5} others: {visible(0, 50, 200, model)}")
    # linearizable  author: True  others: True
    # session       author: True  others: False
    # eventual      author: False others: False
```

- **Strength — Precise vocabulary.** "Session consistency for the author, eventual for others" ends arguments quickly.
- **Weakness — CAP is often misused.** It covers one narrow meaning of each letter and says nothing about latency or normal operation.
- **Weakness — Stronger is contagious.** One linearizable step in a request gives the whole request its latency and its availability.

> **Warning**
>
> "Consistency" in ACID and in CAP are different things. In ACID it means your invariants hold after a transaction. In CAP it means linearizability.

> **Interview**
>
> Do not say "I pick AP". Say "during a partition, adding to the cart stays available and we merge later; placing the order refuses, because selling stock twice costs more than a retry".

### Questions

1. Demonstrate the CAP choice with two replicas

```text
Replicas N1 and N2 both hold x = 1. The link breaks. A client writes x = 2 on N1.
A second client reads x on N2. Show the CP and the AP behaviour, then heal the link.
```

#### 1. Prefer Consistency (CP) **Refuses without a majority**

A replica acts only if it can reach a majority. With two nodes, a split leaves neither side with a majority, so both refuse. This is one reason why real clusters have three or five nodes.

```python
# Approach 1: no majority, no answer.
class CP:
    def __init__(self):
        self.x, self.connected = 1, True

    def write(self, v):
        if not self.connected:
            return "error: no majority"
        self.x = v
        return "ok"

    def read(self):
        return self.x if self.connected else "error: no majority"


db = CP()
db.connected = False
print(db.write(2), "|", db.read())  # error: no majority | error: no majority
db.connected = True
print(db.write(2), "|", db.read())  # ok | 2
# Trade-off: never wrong, sometimes silent.
```

```javascript
// Approach 1: no majority, no answer.
class CP {
    x = 1;
    connected = true;
    write(v) {
        if (!this.connected) return "error: no majority";
        this.x = v;
        return "ok";
    }
    read() { return this.connected ? this.x : "error: no majority"; }
}

const db = new CP();
db.connected = false;
console.log(db.write(2), "|", db.read());  // error: no majority | error: no majority
db.connected = true;
console.log(db.write(2), "|", db.read());  // ok | 2
// Trade-off: never wrong, sometimes silent.
```

#### 2. Prefer Availability (AP) **Answers now, merges later**

Each side keeps working alone. After healing, conflicting values must be merged. Last-write-wins is easy and silently drops one of the writes. For a shopping cart, a union of items is better, because the merge rule should match the meaning of the data.

```python
# Approach 2: both sides accept writes; healing needs a merge rule.
n1, n2 = {"cart": {"book"}, "ts": 1}, {"cart": {"book"}, "ts": 1}
n1["cart"], n1["ts"] = n1["cart"] | {"pen"}, 5      # written on side 1
n2["cart"], n2["ts"] = n2["cart"] | {"lamp"}, 6     # written on side 2

last_write_wins = max((n1, n2), key=lambda n: n["ts"])["cart"]
union = n1["cart"] | n2["cart"]
print("last write wins:", sorted(last_write_wins))  # last write wins: ['book', 'lamp']
print("union merge    :", sorted(union))  # union merge    : ['book', 'lamp', 'pen']
# Trade-off: always answers, but someone must define what a correct merge means.
```

```javascript
// Approach 2: both sides accept writes; healing needs a merge rule.
const n1 = { cart: new Set(["book", "pen"]), ts: 5 };  // written on side 1
const n2 = { cart: new Set(["book", "lamp"]), ts: 6 }; // written on side 2

const lastWriteWins = n1.ts > n2.ts ? n1.cart : n2.cart;
const union = new Set([...n1.cart, ...n2.cart]);
console.log("last write wins:", [...lastWriteWins]);  // last write wins: [ 'book', 'lamp' ]
console.log("union merge    :", [...union]);  // union merge    : [ 'book', 'pen', 'lamp' ]
// Trade-off: always answers, but someone must define what a correct merge means.
```

> **Interactive animation:** `q-cap-merge`

2. Choose a consistency level for each operation of a social shop

```text
Operations: like count, own profile after edit, username registration, comment thread, stock at purchase
Assign the weakest model that is still correct.
```

#### 1. Ask What Breaks if the Read Is Stale **Weakest correct model**

Walk down from weak to strong and stop at the first level where nothing breaks. The habit prevents both classic mistakes: paying for strong consistency everywhere, and using eventual consistency for a uniqueness rule.

```python
# Approach: three yes/no questions choose the level.
def level(guards_invariant, order_matters, author_checks):
    if guards_invariant:
        return "linearizable"
    if order_matters:
        return "causal"
    if author_checks:
        return "read-your-writes"
    return "eventual"


operations = {
    "like count": (False, False, False),
    "own profile after edit": (False, False, True),
    "username registration": (True, False, False),
    "comment thread": (False, True, True),
    "stock at purchase": (True, False, False),
}
for name, answers in operations.items():
    print(f"{name:23} {level(*answers)}")
    # like count              eventual
    # own profile after edit  read-your-writes
    # username registration   linearizable
    # comment thread          causal
    # stock at purchase       linearizable
# Trade-off: mixed levels need clear documentation for each endpoint.
```

```javascript
// Approach: three yes/no questions choose the level.
function level({ guardsInvariant, orderMatters, authorChecks }) {
    if (guardsInvariant) return "linearizable";
    if (orderMatters) return "causal";
    return authorChecks ? "read-your-writes" : "eventual";
}

const operations = {
    "like count": {},
    "own profile after edit": { authorChecks: true },
    "username registration": { guardsInvariant: true },
    "comment thread": { orderMatters: true, authorChecks: true },
    "stock at purchase": { guardsInvariant: true },
};
for (const [name, a] of Object.entries(operations)) console.log(name.padEnd(23), level(a));
// like count              eventual
// own profile after edit  read-your-writes
// username registration   linearizable
// comment thread          causal
// stock at purchase       linearizable
// Trade-off: mixed levels need clear documentation for each endpoint.
```

3. What does strong consistency across regions cost per write?

```text
Replicas in Virginia, Ohio and Frankfurt. Round trips from Virginia: Ohio 12 ms, Frankfurt 90 ms.
Compare: local acknowledgement, majority, all replicas.
```

#### 1. Latency of the Slowest Acknowledgement You Need **1 / 12 / 90 ms**

A write is as slow as the *last* confirmation it waits for. Sort the round trips and pick the position. That shows why placement matters: a majority of nearby replicas is cheap, and one far replica only hurts if you must wait for it.

```python
# Approach: sort acknowledgement times; the k-th one decides the latency.
def write_ms(rtts, acks):
    return sorted(rtts)[acks - 1]


from_virginia = [1, 12, 90]   # itself, Ohio, Frankfurt
for name, acks in (("local only", 1), ("majority", 2), ("all", 3)):
    print(f"{name:10} {write_ms(from_virginia, acks)} ms")
    # local only 1 ms
    # majority   12 ms
    # all        90 ms
print("majority from Frankfurt:", write_ms([1, 90, 100], 2), "ms")  # majority from Frankfurt: 90 ms
# Trade-off: local loses recent writes with the region; all stops if any region stops.
```

```javascript
// Approach: sort acknowledgement times; the k-th one decides the latency.
const writeMs = (rtts, acks) => [...rtts].sort((a, b) => a - b)[acks - 1];

const fromVirginia = [1, 12, 90]; // itself, Ohio, Frankfurt
for (const [name, acks] of [["local only", 1], ["majority", 2], ["all", 3]]) {
    console.log(name.padEnd(10), writeMs(fromVirginia, acks), "ms");
    // local only 1 ms
    // majority   12 ms
    // all        90 ms
}
console.log("majority from Frankfurt:", writeMs([1, 90, 100], 2), "ms");  // majority from Frankfurt: 90 ms
// Trade-off: local loses recent writes with the region; all stops if any region stops.
```

<a id="18-quorums-leaders-leases"></a>

## 18. Quorums, Leader Election, Leases & Fencing

### Theory

- **Overlap Rule** `R + W > N` <!-- great -->
- **Majority of 5** `3, survives 2` <!-- good -->
- **Lease** `Lock with an expiry` <!-- ok -->
- **Safety Comes From** `Fencing tokens` <!-- great -->

When several nodes must agree on one thing, such as who is the leader or whether a write counts, they use a **quorum**: enough votes that any two decisions share at least one voter. That shared voter prevents contradictory decisions.

1. **Majorities overlap.** Among 5 nodes any two groups of 3 share a member, so two leaders cannot both be elected in the same term.
2. **A cluster of `2f + 1` survives `f` failures.** Three survive one, five survive two. Four survive only one, so even numbers buy nothing.
3. **Consensus** (Raft, Paxos) turns this into an ordered log that survives crashes. Use it through a product (etcd, ZooKeeper, Consul); do not write your own.
4. **A lease is a lock that expires.** If the holder dies, the lease runs out and someone else can take over. Without an expiry, one crash blocks everyone forever.
5. **A lease alone is not safe.** A paused process can wake up after its lease expired and still believe it is in charge. Protect the *resource* with a **fencing token**: a number that grows with every new lease, and storage that refuses smaller numbers.

#### What `R + W > N` Does and Does Not Give You

- With `N = 3, W = 2, R = 2`, each read set overlaps each write set, so a read reaches at least one node with the newest confirmed value.
- It is **not** automatically linearizable. Concurrent writes, failed partial writes and sloppy quorums can still show odd results.

```text
Example 1: Why the paused client is dangerous

  client 1  gets lease, token 33 ... long pause ........... writes with 33  -> REJECTED
  client 2                 lease expired, gets token 34, writes with 34 -> ok
  storage   highest token seen:                              34
```

> **Analogy** 🎬
>
> **Picture it — hotel key cards**
>
> You check out late and still have your old card. The next guest gets a new card, and the first time they use it, the door stops accepting yours. The door enforces the rule. It does not rely on you noticing that your stay is over.

> **Interactive animation:** `hld-fencing`

#### When to Use It & How to Approach Problems with It

1. **Exactly one worker must act:** a lease from a consensus store, plus fencing at the resource.
2. **The lock only saves duplicate work:** a single Redis key with an expiry is fine. Occasional double work is harmless.
3. **Can you avoid the lock entirely?** A unique constraint or a conditional update (`WHERE version = 7`) is often simpler and safer.

```python
def majority(n):
    return n // 2 + 1


for n in (3, 4, 5, 7):
    print(f"{n} nodes: majority {majority(n)}, survives {n - majority(n)} failures")
    # 3 nodes: majority 2, survives 1 failures
    # 4 nodes: majority 3, survives 1 failures
    # 5 nodes: majority 3, survives 2 failures
    # 7 nodes: majority 4, survives 3 failures


def overlaps(n, w, r):
    return r + w > n


print(overlaps(3, 2, 2), overlaps(3, 1, 1), overlaps(3, 3, 1))  # True False True
```

- **Strength — Automatic decisions.** Failover needs no human as long as a majority is alive.
- **Weakness — Every decision costs a round trip.** Keep consensus for small, important facts and not for each user request.
- **Weakness — Losing the majority stops everything.** Two nodes out of three down means no decisions, by design.

> **Warning**
>
> Detecting failure with timeouts is a guess. A slow node and a dead node look the same from outside, so assume the "dead" one may still be running and writing.

### Questions

1. Two servers run the same nightly billing job. Guarantee that it takes effect once.

```text
Server A takes the lock, pauses for 60 s (garbage collection), the 30 s lease expires.
Server B takes over and bills. A wakes up and continues.
```

#### 1. Lease Only **Both write**

A checks the lease at the start, then pauses *after* the check. No check in A's own code can help, because the pause can always fall between the check and the write.

```python
# Approach 1: trust the lease. The late writer is not detected.
writes = []


def bill(worker, holds_lease_at_check):
    if holds_lease_at_check:
        # ... a 60 s pause can happen here ...
        writes.append(worker)


bill("B", holds_lease_at_check=True)
bill("A", holds_lease_at_check=True)   # checked before the pause, acts after it
print("billing applied by:", writes)  # billing applied by: ['B', 'A']
# Trade-off: acceptable only when doing the work twice is harmless.
```

```javascript
// Approach 1: trust the lease. The late writer is not detected.
const writes = [];

function bill(worker, heldLeaseAtCheck) {
    if (heldLeaseAtCheck) {
        // ... a 60 s pause can happen here ...
        writes.push(worker);
    }
}

bill("B", true);
bill("A", true); // checked before the pause, acts after it
console.log("billing applied by:", writes);  // billing applied by: [ 'B', 'A' ]
// Trade-off: acceptable only when doing the work twice is harmless.
```

#### 2. Lease Plus Fencing Token **The late write is refused**

Move the decision to the storage, the one place both workers must pass. It remembers the highest token and refuses anything lower. The invariant: *tokens accepted by storage never decrease.*

```python
# Approach 2: the resource itself rejects out-of-date holders.
class LockService:
    def __init__(self):
        self.token = 32

    def acquire(self):
        self.token += 1
        return self.token


class Storage:
    def __init__(self):
        self.highest, self.applied = 0, []

    def write(self, worker, token):
        if token < self.highest:
            return f"{worker}: rejected, {token} < {self.highest}"
        self.highest = token
        self.applied.append(worker)
        return f"{worker}: ok with {token}"


locks, storage = LockService(), Storage()
a = locks.acquire()      # A gets 33, then pauses
b = locks.acquire()      # the lease expires, B gets 34
print(storage.write("B", b))  # B: ok with 34
print(storage.write("A", a))  # A: rejected, 33 < 34
# Trade-off: the storage must support the check, e.g. UPDATE ... WHERE token <= :mine.
```

```javascript
// Approach 2: the resource itself rejects out-of-date holders.
let nextToken = 33;
const acquire = () => nextToken++;

const storage = {
    highest: 0,
    write(worker, token) {
        if (token < this.highest) return `${worker}: rejected, ${token} < ${this.highest}`;
        this.highest = token;
        return `${worker}: ok with ${token}`;
    },
};

const a = acquire(); // A gets 33, then pauses
const b = acquire(); // the lease expires, B gets 34
console.log(storage.write("B", b));  // B: ok with 34
console.log(storage.write("A", a));  // A: rejected, 33 < 34
// Trade-off: the storage must support the check, e.g. UPDATE ... WHERE token <= :mine.
```

2. Tune N, W and R for three workloads

```text
N = 3 replicas. Compare W=3 R=1, W=2 R=2 and W=1 R=1
for freshness, and for whether reads and writes survive one dead node.
```

#### 1. Tabulate the Consequences **W=2, R=2 is the balanced choice**

Slide one bar between reads and writes: whatever you take from W you pay in R. Check three things for each setting: overlap, writes with one node down, reads with one node down.

```python
# Approach: derive freshness and fault tolerance from the three numbers.
def describe(n, w, r):
    return {
        "fresh": r + w > n,
        "writes_survive": n - w,
        "reads_survive": n - r,
    }


for w, r in ((3, 1), (2, 2), (1, 1)):
    print(f"W={w} R={r}", describe(3, w, r))
    # W=3 R=1 {'fresh': True, 'writes_survive': 0, 'reads_survive': 2}
    # W=2 R=2 {'fresh': True, 'writes_survive': 1, 'reads_survive': 1}
    # W=1 R=1 {'fresh': False, 'writes_survive': 2, 'reads_survive': 2}
# Trade-off: W=3 gives fast fresh reads, but a single dead node stops all writes.
```

```javascript
// Approach: derive freshness and fault tolerance from the three numbers.
const describe = (n, w, r) => ({ fresh: r + w > n, writesSurvive: n - w, readsSurvive: n - r });

for (const [w, r] of [[3, 1], [2, 2], [1, 1]]) console.log(`W=${w} R=${r}`, describe(3, w, r));
// W=3 R=1 { fresh: true, writesSurvive: 0, readsSurvive: 2 }
// W=2 R=2 { fresh: true, writesSurvive: 1, readsSurvive: 1 }
// W=1 R=1 { fresh: false, writesSurvive: 2, readsSurvive: 2 }
// Trade-off: W=3 gives fast fresh reads, but a single dead node stops all writes.
```

> **Interactive animation:** `q-quorum`

3. Elect one leader among five nodes and prevent split brain

```text
Nodes n1..n5. The network splits into {n1, n2} and {n3, n4, n5}.
n1 was the leader in term 4. Which side may continue?
```

#### 1. Majority Votes and Terms **Only the side with three**

Each node votes once per **term**. A candidate needs a majority of the *full* cluster, not of the nodes it can see. The old leader's side can never reach three, so it cannot commit anything. When it meets a higher term, it steps down.

```python
# Approach: one vote per node per term, majority of the whole cluster.
class Node:
    def __init__(self, name):
        self.name, self.term, self.voted = name, 4, {}

    def vote(self, term, candidate):
        if term < self.term or self.voted.get(term, candidate) != candidate:
            return False
        self.term, self.voted[term] = term, candidate
        return True


def elect(candidate, term, reachable, cluster_size=5):
    votes = sum(n.vote(term, candidate) for n in reachable)
    return votes, votes > cluster_size // 2


n = [Node(f"n{i}") for i in range(1, 6)]
print("minority side:", elect("n1", 5, n[:2]))  # minority side: (2, False)
print("majority side:", elect("n3", 5, n[2:]))  # majority side: (3, True)
# Trade-off: users connected only to the minority side get errors until the split heals.
```

```javascript
// Approach: one vote per node per term, majority of the whole cluster.
class Node {
    constructor(name) { Object.assign(this, { name, term: 4, voted: {} }); }
    vote(term, candidate) {
        if (term < this.term || (this.voted[term] ?? candidate) !== candidate) return false;
        this.term = term;
        this.voted[term] = candidate;
        return true;
    }
}

function elect(candidate, term, reachable, clusterSize = 5) {
    const votes = reachable.filter((n) => n.vote(term, candidate)).length;
    return { votes, leader: votes > clusterSize / 2 };
}

const n = [1, 2, 3, 4, 5].map((i) => new Node(`n${i}`));
console.log("minority side:", elect("n1", 5, n.slice(0, 2)));  // minority side: { votes: 2, leader: false }
console.log("majority side:", elect("n3", 5, n.slice(2)));  // majority side: { votes: 3, leader: true }
// Trade-off: users connected only to the minority side get errors until the split heals.
```

> **Interactive animation:** `q-election`

<a id="19-consistent-hashing"></a>

## 19. Consistent Hashing, Hot Keys & Resharding

### Theory

- **hash % N, add a node** `~all keys move` <!-- bad -->
- **Consistent Hashing** `~1/N of keys move` <!-- great -->
- **Virtual Nodes** `Even out the load` <!-- good -->
- **Hot Key** `Hashing cannot help` <!-- bad -->

**Consistent hashing** places both keys and nodes on a ring of hash values. A key belongs to the first node found clockwise. Adding or removing a node affects only the keys next to it, so a cluster can grow without moving almost everything.

1. **The problem it solves:** with `hash(key) % N`, going from 4 to 5 nodes moves about 80% of keys. For a cache, that is a near-total flush at the worst moment.
2. **Virtual nodes smooth the ring.** Give each server 100 or more points. Load becomes even, a failed server's keys spread over all others, and bigger machines can take more points.
3. **Fixed partitions are the common alternative.** Hash into a constant number, for example 16,384 slots as Redis Cluster does, and keep a small map from slot to node. Moving a slot means copying it and updating the map.
4. **No hashing scheme fixes a hot key.** One celebrity's key lives on one node, however well the others are spread.
5. **Resharding is a data migration.** Copy, catch up, switch, verify, clean up, all while serving traffic.

#### Four Answers to a Hot Key

1. **Cache it closer:** a one-second in-process cache turns 100,000 reads per second into one per server per second.
2. **Replicate it:** keep several copies and read one at random.
3. **Split writes:** `counter#0` to `counter#9`, summed on read.
4. **Isolate it:** give known giants their own partition.

```text
Example 1: A ring with three nodes (hash space 0..99)

        0
     .-----.          A at 10, B at 40, C at 75
  C 75      A 10
     '-----'          key hash 25 -> next clockwise is B
        B 40          key hash 80 -> wraps around to A

  Add D at 60: only keys in 41..60 move (from C to D). All others stay.
```

> **Analogy** 🎬
>
> **Picture it — seats around a round table**
>
> Every guest takes dishes from their seat back to the previous guest. When someone new sits down, they relieve only one neighbour. With `% N`, the arrival of one guest would make everybody swap plates.

> **Interactive animation:** `hld-hash-ring`

#### When to Use It & How to Approach Problems with It

1. **Cache cluster or stateful routing with changing membership:** consistent hashing with virtual nodes.
2. **A database you operate:** fixed logical partitions with a map. Easier to reason about and to move by hand.
3. **One node hot while others idle:** look for a hot *key* before adding nodes.

```python
import hashlib


def h(s):
    return int(hashlib.md5(s.encode()).hexdigest()[:8], 16)


keys = [f"user:{i}" for i in range(10_000)]
moved = sum(h(k) % 4 != h(k) % 5 for k in keys) / len(keys)
print(f"hash % N, 4 -> 5 nodes: {moved:.0%} of keys move")  # hash % N, 4 -> 5 nodes: 80% of keys move
```

- **Strength — Growing becomes routine.** Add nodes one at a time and move a small share each time.
- **Weakness — Range scans are lost.** Neighbouring keys end up on different nodes.
- **Weakness — Few points means uneven load.** With one point per node, one server can easily get twice its share.

> **Tip**
>
> DynamoDB documents about 3,000 read units and 1,000 write units per second per partition. Your managed store has a similar limit. Learn it, because it is your hot key ceiling.

### Questions

1. Implement a hash ring and measure both movement and balance

```text
Four nodes, 10,000 keys. Add a fifth.
Measure the share of keys that move and the busiest node, with 1 and 200 points per node.
```

#### 1. Sorted Points and Binary Search **Lookup O(log V)**

Keep all points in a sorted list. To find a key's owner, binary search for the first point at or after its hash and wrap at the end. The invariant: each key belongs to the next point clockwise.

```python
# Approach: sorted virtual points; the owner is the next point clockwise.
import hashlib
from bisect import bisect
from collections import Counter


def h(s):
    return int(hashlib.md5(s.encode()).hexdigest()[:8], 16)


class Ring:
    def __init__(self, nodes, points):
        self.ring = sorted((h(f"{n}#{i}"), n) for n in nodes for i in range(points))
        self.hashes = [p for p, _ in self.ring]

    def owner(self, key):
        return self.ring[bisect(self.hashes, h(key)) % len(self.ring)][1]


keys = [f"user:{i}" for i in range(10_000)]
for points in (1, 200):
    old, new = Ring("ABCD", points), Ring("ABCDE", points)
    moved = sum(old.owner(k) != new.owner(k) for k in keys) / len(keys)
    busiest = max(Counter(old.owner(k) for k in keys).values()) / len(keys)
    print(f"{points:3} points: {moved:.0%} moved, busiest of 4 nodes has {busiest:.0%}")
    #   1 points: 17% moved, busiest of 4 nodes has 55%
    # 200 points: 18% moved, busiest of 4 nodes has 27%
# Time: O(log V) per lookup for V points. Space: O(V).
```

```javascript
// Approach: sorted virtual points; the owner is the next point clockwise.
const { createHash } = require("crypto");
const h = (s) => createHash("md5").update(s).digest().readUInt32BE();

class Ring {
    constructor(nodes, points) {
        this.ring = [...nodes]
            .flatMap((n) => Array.from({ length: points }, (_, i) => [h(`${n}#${i}`), n]))
            .sort((a, b) => a[0] - b[0]);
    }
    owner(key) {
        const x = h(key);
        let lo = 0, hi = this.ring.length;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (this.ring[mid][0] <= x) lo = mid + 1;
            else hi = mid;
        }
        return this.ring[lo % this.ring.length][1];
    }
}

const keys = Array.from({ length: 10000 }, (_, i) => `user:${i}`);
for (const points of [1, 200]) {
    const before = new Ring("ABCD", points), after = new Ring("ABCDE", points);
    const moved = keys.filter((k) => before.owner(k) !== after.owner(k)).length / 100;
    const counts = {};
    for (const k of keys) counts[before.owner(k)] = (counts[before.owner(k)] ?? 0) + 1;
    console.log(`${points} points: ${Math.round(moved)}% moved, busiest ${Math.round(Math.max(...Object.values(counts)) / 100)}%`);
    // 1 points: 17% moved, busiest 55%
    // 200 points: 18% moved, busiest 27%
}
// Time: O(log V) per lookup for V points. Space: O(V).
```

2. One celebrity's profile receives 100,000 reads per second

```text
A cache node handles 80,000 reads/s. There are 50 app servers.
All reads of key "celeb" go to the same node.
```

#### 1. Add More Cache Nodes **No effect**

More nodes spread *keys*, and this is one key. Check by asking where the key goes after growing the cluster: still to exactly one node.

```python
# Approach 1: grow the cluster. One key still maps to one node.
import zlib


def load_on_owner(key, rps, nodes):
    owner = zlib.crc32(key.encode()) % nodes
    return {"owner": owner, "reads_per_s": rps, "overloaded": rps > 80_000}


print(load_on_owner("celeb", 100_000, 10))  # {'owner': 1, 'reads_per_s': 100000, 'overloaded': True}
print(load_on_owner("celeb", 100_000, 100))  # {'owner': 31, 'reads_per_s': 100000, 'overloaded': True}
# Trade-off: ten times the cost and the same overloaded node.
```

```javascript
// Approach 1: grow the cluster. One key still maps to one node.
const hash = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const loadOnOwner = (key, rps, nodes) => ({ owner: hash(key) % nodes, readsPerS: rps, overloaded: rps > 80000 });

console.log(loadOnOwner("celeb", 100000, 10));  // { owner: 4, readsPerS: 100000, overloaded: true }
console.log(loadOnOwner("celeb", 100000, 100));  // { owner: 44, readsPerS: 100000, overloaded: true }
// Trade-off: ten times the cost and the same overloaded node.
```

#### 2. A One-Second Local Cache **50 reads/s**

Put a tiny cache inside every app server with a one-second TTL. Each server then asks the shared cache at most once per second. The load on the hot node no longer depends on traffic; it depends on the number of servers.

```python
# Approach 2: per-server micro-cache. Shared load = servers / ttl.
class AppServer:
    def __init__(self):
        self.local = {}

    def get(self, key, now, shared):
        value, expires = self.local.get(key, (None, -1))
        if now >= expires:
            shared["reads"] += 1
            value = shared[key]
            self.local[key] = (value, now + 1)
        return value


shared = {"celeb": "profile", "reads": 0}
servers = [AppServer() for _ in range(50)]
for i in range(100_000):                       # one second of traffic
    servers[i % 50].get("celeb", now=i / 100_000, shared=shared)
print("reads reaching the shared cache:", shared["reads"])  # reads reaching the shared cache: 50
# Trade-off: up to one extra second of staleness, and servers may briefly disagree.
```

```javascript
// Approach 2: per-server micro-cache. Shared load = servers / ttl.
const shared = { celeb: "profile", reads: 0 };

class AppServer {
    local = new Map();
    get(key, now) {
        const hit = this.local.get(key);
        if (hit && now < hit.expires) return hit.value;
        shared.reads++;
        this.local.set(key, { value: shared[key], expires: now + 1 });
        return shared[key];
    }
}

const servers = Array.from({ length: 50 }, () => new AppServer());
for (let i = 0; i < 100000; i++) servers[i % 50].get("celeb", i / 100000); // one second of traffic
console.log("reads reaching the shared cache:", shared.reads);  // reads reaching the shared cache: 50
// Trade-off: up to one extra second of staleness, and servers may briefly disagree.
```

> **Interactive animation:** `q-hot-key`

3. Move a partition to a new node without downtime

```text
Partition 7 lives on node A and must move to node B while it receives reads and writes.
No lost writes, no long pause.
```

#### 1. Snapshot, Catch Up, Switch **Pause of milliseconds**

Copying takes minutes, and writes continue meanwhile. So record the log position, copy a snapshot, then replay everything after that position until the gap is tiny. Block writes for an instant, replay the last few, update the routing map with a new version. Routers with the old version are told to refresh.

```python
# Approach: snapshot + log replay + short write pause + versioned routing map.
class Partition:
    def __init__(self, data=None):
        self.data, self.log = dict(data or {}), []

    def write(self, k, v):
        self.data[k] = v
        self.log.append((k, v))


a = Partition({"x": 1, "y": 1})
routing = {"version": 1, "p7": "A"}

position = len(a.log)              # 1. remember the position, then copy
b = Partition(a.data)
a.write("x", 2)                    #    writes continue during the copy
a.write("z", 9)
for k, v in a.log[position:]:      # 2. catch up from the log
    b.write(k, v)
position = len(a.log)
# 3. pause writes, replay the tail (empty here), switch the map
routing = {"version": 2, "p7": "B"}
print("identical:", a.data == b.data, b.data)  # identical: True {'x': 2, 'y': 1, 'z': 9}
print(routing)  # {'version': 2, 'p7': 'B'}
# Trade-off: needs double space during the move; keep the old copy until verified.
```

```javascript
// Approach: snapshot + log replay + short write pause + versioned routing map.
class Partition {
    constructor(data = {}) { this.data = { ...data }; this.log = []; }
    write(k, v) { this.data[k] = v; this.log.push([k, v]); }
}

const a = new Partition({ x: 1, y: 1 });
let routing = { version: 1, p7: "A" };

const position = a.log.length;       // 1. remember the position, then copy
const b = new Partition(a.data);
a.write("x", 2);                     //    writes continue during the copy
a.write("z", 9);
a.log.slice(position).forEach(([k, v]) => b.write(k, v)); // 2. catch up from the log
routing = { version: 2, p7: "B" };   // 3. brief pause, replay the tail, switch the map
console.log("identical:", JSON.stringify(a.data) === JSON.stringify(b.data), b.data);
// identical: true { x: 2, y: 1, z: 9 }
console.log(routing);  // { version: 2, p7: 'B' }
// Trade-off: needs double space during the move; keep the old copy until verified.
```

> **Interactive animation:** `q-reshard`

<a id="20-caching-at-scale"></a>

## 20. Caching at Scale: Invalidation, Stampedes & Tiers

### Theory

- **Stampede** `One expiry, N rebuilds` <!-- bad -->
- **Fix** `One rebuilds, others wait` <!-- great -->
- **Penetration** `Misses that never fill` <!-- bad -->
- **Cold Start** `Plan the warm-up` <!-- ok -->

At scale the cache is no longer a bonus. It carries load the database could never handle, so the interesting questions are what happens when a popular key expires, when many keys expire together, when a cache node dies, and when several layers disagree.

1. **Stampede (thundering herd):** a hot key expires and thousands of requests rebuild it at once. Let one rebuild while the others wait or use the old value.
2. **Avalanche:** many keys with the same TTL expire together, for example after a batch load. Add random jitter to every TTL.
3. **Penetration:** requests for things that do not exist miss every time. Cache the "not found" answer briefly, or keep a Bloom filter of existing IDs.
4. **Serving stale is a feature.** Store two times: a *soft* expiry that starts a background refresh, and a *hard* expiry after which the value may not be used.
5. **Know your cold-start plan.** At a 99% hit rate, an empty cache means 100 times the normal database load. Limit concurrent rebuilds, warm up in steps, and shed the rest.

#### Invalidation Strategies

1. **TTL only:** simplest. Accept a known staleness.
2. **Delete on write:** the writer removes keys it knows about. Breaks when a value depends on many rows.
3. **Change events:** read the database's change log and invalidate from there. Catches writes from every code path, including manual fixes.
4. **Versioned keys:** put a version in the key (`feed:7:v42`). Raising the version makes all old entries unreachable at once.

```text
Example 1: Layers and who can clear them

  browser      minutes to forever   you cannot clear it -> versioned URLs
  CDN          seconds to days      purge API, takes seconds
  in-process   about 1 second       short TTL only
  Redis        minutes              delete or change events
```

> **Analogy** 🎬
>
> **Picture it — the office coffee pot**
>
> When the pot is empty, forty people should not each start brewing. One person brews while the others wait or drink what is left in the old pot. A sign saying "brewing" is the lock, and the old coffee is the stale value.

> **Interactive animation:** `hld-stampede`

#### When to Use It & How to Approach Problems with It

1. **For each hot key ask:** what happens in the second after it expires?
2. **For the whole cache ask:** can the database survive if this cluster restarts empty?
3. **Prefer slightly stale over slow** for anything shown to many people.

```python
def db_load(rps, hit_rate, rebuild_s, hot_share, protected):
    steady = rps * (1 - hit_rate)
    stampede = 1 if protected else rps * hot_share * rebuild_s
    return round(steady), round(stampede)


print("unprotected:", db_load(100_000, 0.99, 0.5, 0.2, protected=False))  # unprotected: (1000, 10000)
print("protected  :", db_load(100_000, 0.99, 0.5, 0.2, protected=True))  # protected  : (1000, 1)
```

- **Strength — Turns peaks into constants.** With request coalescing, database load per key does not depend on traffic.
- **Weakness — More layers, more ways to be stale.** Worst-case staleness is the *sum* of the TTLs of all layers.
- **Weakness — Hidden dependency.** Test regularly what happens without the cache, or you will find out during an incident.

> **Warning**
>
> Restarting the whole cache cluster at once is a common cause of outages. Restart one node at a time and wait for the hit rate to recover.

### Questions

1. A hot key expires and 5,000 requests hit the database together

```text
Key "home" is read 10,000 times per second. Rebuilding takes 500 ms.
Everything arriving in those 500 ms misses.
```

#### 1. Everyone Rebuilds **5,000 identical queries**

Between expiry and the first refill, every request sees a miss and starts the same expensive query. The slower the query, the longer the window, the more copies run: a loop that feeds itself.

```python
# Approach 1: each miss triggers its own rebuild.
def unprotected(rps, rebuild_ms):
    db_queries, ready_at = 0, None
    for i in range(rps):                      # one second of arrivals after expiry
        now = i * 1000 / rps
        if ready_at is None or now < ready_at:
            db_queries += 1
            ready_at = ready_at or now + rebuild_ms
    return db_queries


print("database queries:", unprotected(10_000, 500))  # database queries: 5000
# Trade-off: simple, and fine only for keys with little traffic.
```

```javascript
// Approach 1: each miss triggers its own rebuild.
function unprotected(rps, rebuildMs) {
    let dbQueries = 0, readyAt = null;
    for (let i = 0; i < rps; i++) { // one second of arrivals after expiry
        const now = (i * 1000) / rps;
        if (readyAt === null || now < readyAt) {
            dbQueries++;
            readyAt ??= now + rebuildMs;
        }
    }
    return dbQueries;
}

console.log("database queries:", unprotected(10000, 500));  // database queries: 5000
// Trade-off: simple, and fine only for keys with little traffic.
```

#### 2. Single Flight Plus Stale Value **1 query, nobody waits**

The first request past the *soft* expiry takes a short lock and refreshes. All others get the old value at once. If the refresh fails, the old value is still there until the hard expiry.

```python
# Approach 2: soft expiry + one refresher; others are served the stale value.
class Cache:
    def __init__(self):
        self.value, self.soft, self.hard = "old", 0, 60_000
        self.refresh_done, self.db_queries, self.stale_served = None, 0, 0

    def get(self, now):
        if self.refresh_done is not None and now >= self.refresh_done:
            self.value, self.soft, self.refresh_done = "new", now + 10_000, None
        if now >= self.soft:
            if self.refresh_done is None:     # nobody is refreshing: take the lock
                self.db_queries += 1
                self.refresh_done = now + 500
            self.stale_served += 1
        return self.value


c = Cache()
answers = [c.get(i / 10) for i in range(10_000)]   # one second at 10,000 rps
print("database queries:", c.db_queries, "| stale answers:", c.stale_served, "| last:", answers[-1])
# database queries: 1 | stale answers: 5000 | last: new
# Trade-off: users see data that is 500 ms older; the lock itself needs a timeout.
```

```javascript
// Approach 2: soft expiry + one refresher; others are served the stale value.
class Cache {
    value = "old"; soft = 0; refreshDone = null; dbQueries = 0; staleServed = 0;
    get(now) {
        if (this.refreshDone !== null && now >= this.refreshDone) {
            this.value = "new";
            this.soft = now + 10000;
            this.refreshDone = null;
        }
        if (now >= this.soft) {
            if (this.refreshDone === null) { // nobody is refreshing: take the lock
                this.dbQueries++;
                this.refreshDone = now + 500;
            }
            this.staleServed++;
        }
        return this.value;
    }
}

const c = new Cache();
let last;
for (let i = 0; i < 10000; i++) last = c.get(i / 10); // one second at 10,000 rps
console.log("database queries:", c.dbQueries, "| stale answers:", c.staleServed, "| last:", last);
// database queries: 1 | stale answers: 5000 | last: new
// Trade-off: users see data that is 500 ms older; the lock itself needs a timeout.
```

2. An attacker requests random product IDs that do not exist

```text
20,000 requests/s for ids that were never created. Every one misses the cache
and reaches the database. 10 million real products exist.
```

#### 1. Bloom Filter in Front **~1% reach the database**

A **Bloom filter** answers "definitely not present" or "maybe present" using about 10 bits per item. Check it first: a "no" is final, a "maybe" continues. It never rejects a real product. [Topic 24](#24-probabilistic-structures) covers the mathematics.

```python
# Approach: a small bit array rejects ids that cannot exist.
import hashlib


class Bloom:
    def __init__(self, bits, hashes):
        self.bits, self.k, self.array = bits, hashes, bytearray(bits // 8 + 1)

    def _positions(self, item):
        d = hashlib.sha256(item.encode()).digest()
        return [int.from_bytes(d[4 * i:4 * i + 4], "big") % self.bits for i in range(self.k)]

    def add(self, item):
        for p in self._positions(item):
            self.array[p // 8] |= 1 << (p % 8)

    def maybe(self, item):
        return all(self.array[p // 8] >> (p % 8) & 1 for p in self._positions(item))


bloom = Bloom(bits=100_000, hashes=7)      # 10 bits per item
for i in range(10_000):
    bloom.add(f"product-{i}")
leaked = sum(bloom.maybe(f"fake-{i}") for i in range(20_000))
print("fake ids reaching the database:", leaked, "of 20000")  # fake ids reaching the database: 182 of 20000
print("real ids rejected:", sum(not bloom.maybe(f"product-{i}") for i in range(10_000)))
# real ids rejected: 0
# Trade-off: plain Bloom filters cannot delete items; rebuild the filter from time to time.
```

```javascript
// Approach: a small bit array rejects ids that cannot exist.
const { createHash } = require("crypto");

class Bloom {
    constructor(bits, hashes) { Object.assign(this, { bits, hashes, array: new Uint8Array(bits) }); }
    positions(item) {
        const d = createHash("sha256").update(item).digest();
        return Array.from({ length: this.hashes }, (_, i) => d.readUInt32BE(4 * i) % this.bits);
    }
    add(item) { this.positions(item).forEach((p) => { this.array[p] = 1; }); }
    maybe(item) { return this.positions(item).every((p) => this.array[p]); }
}

const bloom = new Bloom(100000, 7); // 10 bits per item
for (let i = 0; i < 10000; i++) bloom.add(`product-${i}`);
let leaked = 0;
for (let i = 0; i < 20000; i++) if (bloom.maybe(`fake-${i}`)) leaked++;
console.log("fake ids reaching the database:", leaked, "of 20000");
// fake ids reaching the database: 182 of 20000
// Trade-off: plain Bloom filters cannot delete items; rebuild the filter from time to time.
```

3. The cache cluster restarted empty. Bring traffic back safely.

```text
50,000 rps, normally 98% hits. The database survives 3,000 queries/s.
Each admitted miss fills one of 100,000 equally likely keys.
```

#### 1. Admit Only What the Database Can Take **89% served after a minute**

If all traffic is let in, the database gets 50,000 queries per second and answers none of them, so the cache never fills: a deadlock. Admit misses only up to the safe rate and reject the rest quickly. Each success improves the hit rate, so admission grows by itself.

```python
# Approach: cap concurrent misses; the hit rate climbs, so more traffic fits each second.
def warm_up(rps, db_limit, keys):
    cached, timeline = 0.0, []
    for second in range(1, 121):
        hit = cached / keys
        misses = rps * (1 - hit)
        served_misses = min(misses, db_limit)
        cached += served_misses * (1 - hit)          # some misses load an already cached key
        success = hit + served_misses / rps
        if second in (1, 10, 30, 60, 120):
            timeline.append((second, f"{success:.0%}"))
    return timeline


print(warm_up(50_000, 3_000, 100_000))  # [(1, '6%'), (10, '30%'), (30, '65%'), (60, '89%'), (120, '100%')]
print("without a limit: 50000 queries/s against a limit of 3000 -> collapse")
# without a limit: 50000 queries/s against a limit of 3000 -> collapse
# Trade-off: many users see errors for a minute instead of everyone seeing them for hours.
```

```javascript
// Approach: cap concurrent misses; the hit rate climbs, so more traffic fits each second.
function warmUp(rps, dbLimit, keys) {
    let cached = 0;
    const timeline = [];
    for (let second = 1; second <= 120; second++) {
        const hit = cached / keys;
        const served = Math.min(rps * (1 - hit), dbLimit);
        cached += served * (1 - hit); // some misses load an already cached key
        const success = hit + served / rps;
        if ([1, 10, 30, 60, 120].includes(second)) timeline.push(`${second}s ${Math.round(success * 100)}%`);
    }
    return timeline;
}

console.log(warmUp(50000, 3000, 100000));  // [ '1s 6%', '10s 30%', '30s 65%', '60s 89%', '120s 100%' ]
// Trade-off: many users see errors for a minute instead of everyone seeing them for hours.
```

> **Interactive animation:** `q-cold-cache`

<a id="21-sagas-outbox-idempotency"></a>

## 21. Cross-Service Transactions: Sagas, Outbox & Idempotency

### Theory

- **Dual Write** `Loses events` <!-- bad -->
- **Outbox** `Event in the same commit` <!-- great -->
- **Saga** `Steps + compensations` <!-- good -->
- **2PC** `Atomic but blocking` <!-- ok -->

Inside one database, a transaction makes several changes happen together. Across services with separate databases there is no such button. You get the same *business* result from three parts: an **outbox** so events are never lost, **idempotent consumers** so repeats are harmless, and a **saga** so half-finished work is completed or undone.

1. **The dual write problem.** "Save to the database, then publish" are two steps. A crash between them leaves the order saved and the world uninformed. Swapping the order announces orders that do not exist.
2. **Transactional outbox.** Write the event into an `outbox` table in the *same* transaction as the data. A relay reads the table and publishes. Crash anywhere, and the event is still there.
3. **The relay may publish twice.** It can crash after publishing and before marking the row. So consumers must deduplicate, usually with an **inbox** table of processed event IDs, written in the same transaction as their own change.
4. **A saga is a sequence of local transactions.** If step 3 fails, run **compensating actions** for steps 2 and 1. Compensation is a new business action (refund), not a rollback: the customer may have seen the charge.
5. **Order the steps by how easily they can be undone.** Reversible ones first (reserve stock), the hard-to-reverse one last (capture the payment, ship the parcel).
6. **Two-phase commit (2PC)** gives real atomicity, but every participant holds locks while waiting for the coordinator. If the coordinator dies at the wrong moment, they stay blocked. Fine inside one database cluster, rarely across services.

#### Orchestration or Choreography

- **Orchestration:** one component stores the state and tells each service what to do. Easy to see where an order is stuck. Choose this when there are more than about three steps.
- **Choreography:** services react to each other's events. No central part, but the process exists only in people's heads.

```text
Example 1: The outbox in one transaction

  BEGIN
    INSERT INTO orders  (id, status)  VALUES (9, 'PLACED');
    INSERT INTO outbox  (id, topic, body) VALUES (77, 'order.placed', '{...}');
  COMMIT          <- both or neither

  relay: SELECT unsent FROM outbox -> publish -> mark sent   (at least once)
```

> **Analogy** 🎬
>
> **Picture it — booking a holiday**
>
> You book the flight, the hotel and the car with three companies. No one can book all three in one indivisible act. If the car is not available, you cancel the hotel and the flight, perhaps for a fee. You keep a checklist of what is booked, so that if you are interrupted you know what to continue or cancel.

> **Interactive animation:** `hld-saga`

#### When to Use It & How to Approach Problems with It

1. **First try to keep the data together.** If two things must always change together, perhaps they belong in one service.
2. **Must an event follow a database change?** Outbox, always.
3. **Several services must all succeed?** Saga with a stored state, a timeout for every step, and a compensation for every reversible one.

```python
def run_saga(steps, fail_at=None):
    done, log = [], []
    for name, undo in steps:
        if name == fail_at:
            log.append(f"{name} FAILED")
            log += [undo_action for undo_action in reversed(done)]
            return log
        log.append(name)
        done.append(undo)
    return log


steps = [("reserve stock", "release stock"), ("authorise card", "void card"), ("book courier", "cancel courier")]
print(run_saga(steps))  # ['reserve stock', 'authorise card', 'book courier']
print(run_saga(steps, fail_at="book courier"))
# ['reserve stock', 'authorise card', 'book courier FAILED', 'void card', 'release stock']
```

- **Strength — No global locks.** Every service commits on its own and stays available.
- **Weakness — Users can see the middle.** Between steps the system is temporarily inconsistent, so design states such as "pending".
- **Weakness — Compensations can fail too.** Retry them until they succeed, and alert a person if they do not.

> **Key idea**
>
> Outbox plus idempotent consumer is the default way to connect services through events. Everything else on this page builds on it.

> **Interview**
>
> If asked "how do you keep both databases consistent?", avoid saying "distributed transaction" first. Describe the outbox, then the saga state machine, then what the user sees while it is running.

### Questions

1. Orders are saved, but sometimes the email service never hears about them

```text
Code: db.save(order); broker.publish("order.placed")
About 1 in 10,000 orders has no email. It happens around deploys.
```

#### 1. Dual Write **Loses the event on a crash**

Mark every point where the process could die. There is one between the two lines. Deploys kill processes, which explains the timing.

```python
# Approach 1: two systems, two steps, a crash in between.
def place_order(db, broker, order, crash=False):
    db.append(order)
    if crash:
        raise SystemExit("killed by deploy")
    broker.append(order)


db, broker = [], []
place_order(db, broker, "order-1")
try:
    place_order(db, broker, "order-2", crash=True)
except SystemExit as e:
    print(e)  # killed by deploy
print("saved:", db, "| announced:", broker)  # saved: ['order-1', 'order-2'] | announced: ['order-1']
# Trade-off: none; swapping the two lines only changes which side is wrong.
```

```javascript
// Approach 1: two systems, two steps, a crash in between.
function placeOrder(db, broker, order, crash = false) {
    db.push(order);
    if (crash) throw new Error("killed by deploy");
    broker.push(order);
}

const db = [], broker = [];
placeOrder(db, broker, "order-1");
try { placeOrder(db, broker, "order-2", true); } catch (e) { console.log(e.message); }  // killed by deploy
console.log("saved:", db, "| announced:", broker);
// saved: [ 'order-1', 'order-2' ] | announced: [ 'order-1' ]
// Trade-off: none; swapping the two lines only changes which side is wrong.
```

#### 2. Outbox, Relay and Inbox **Published at least once, applied once**

Both rows go into one transaction, so either both exist or neither does. The relay retries until each row is sent. The consumer records event IDs, so the duplicates that retries create are ignored.

```python
# Approach 2: one transaction for data + event; relay retries; consumer deduplicates.
import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE orders(id INTEGER PRIMARY KEY);
CREATE TABLE outbox(id INTEGER PRIMARY KEY, body TEXT, sent INTEGER DEFAULT 0);
CREATE TABLE inbox(event_id INTEGER PRIMARY KEY);
""")
emails = []


def place_order(order_id):
    with db:   # commits both rows or neither
        db.execute("INSERT INTO orders VALUES (?)", (order_id,))
        db.execute("INSERT INTO outbox(body) VALUES (?)", (f"order {order_id} placed",))


def consume(event_id, body):
    with db:
        if db.execute("INSERT OR IGNORE INTO inbox VALUES (?)", (event_id,)).rowcount:
            emails.append(body)


def relay(crash_before_mark=False):
    for event_id, body in db.execute("SELECT id, body FROM outbox WHERE sent = 0").fetchall():
        consume(event_id, body)      # stands in for publish + delivery
        if crash_before_mark:
            return "relay crashed"
        with db:
            db.execute("UPDATE outbox SET sent = 1 WHERE id = ?", (event_id,))
    return "relay done"


place_order(1)
print(relay(crash_before_mark=True), emails)  # relay crashed ['order 1 placed']
print(relay(), emails)  # relay done ['order 1 placed']
# Trade-off: a little delay from the relay, and outbox rows must be cleaned up.
```

```javascript
// Approach 2: one transaction for data + event; relay retries; consumer deduplicates.
const db = { orders: [], outbox: [] };
const inbox = new Set();
const emails = [];

function placeOrder(id) { // both pushes stand for one database transaction
    db.orders.push(id);
    db.outbox.push({ id: db.outbox.length + 1, body: `order ${id} placed`, sent: false });
}

function consume(event) {
    if (inbox.has(event.id)) return; // duplicate
    inbox.add(event.id);
    emails.push(event.body);
}

function relay(crashBeforeMark = false) {
    for (const event of db.outbox.filter((e) => !e.sent)) {
        consume(event); // stands in for publish + delivery
        if (crashBeforeMark) return "relay crashed";
        event.sent = true;
    }
    return "relay done";
}

placeOrder(1);
console.log(relay(true), emails);  // relay crashed [ 'order 1 placed' ]
console.log(relay(), emails);  // relay done [ 'order 1 placed' ]
// Trade-off: a little delay from the relay, and outbox rows must be cleaned up.
```

> **Interactive animation:** `q-outbox`

2. The saga coordinator crashes halfway. How does it continue?

```text
Order saga: reserve -> charge -> ship. The coordinator dies after "charge" succeeded
but before it recorded that success.
```

#### 1. Persist State, Resume, Rely on Idempotent Steps **Converges after restart**

Write the intention *before* each call and the result after it. On restart, find unfinished sagas and repeat the step whose result is unknown. That is safe only because each step carries an idempotency key. The invariant: the stored state never claims more than what happened.

```python
# Approach: durable state + safe repetition of the uncertain step.
STEPS = ["reserve", "charge", "ship"]
store = {"saga-9": {"done": []}}            # survives crashes
effects = {}                                # what the services actually did, by key


def call(service, key):
    effects.setdefault(key, 0)
    if effects[key] == 0:
        effects[key] += 1                   # the service performs the action once per key
    return "ok"


def run(saga_id, crash_after_call=None):
    state = store[saga_id]
    for step in STEPS[len(state["done"]):]:
        call(step, f"{saga_id}:{step}")
        if step == crash_after_call:
            return f"crashed after {step}, recorded {state['done']}"
        state["done"].append(step)
    return f"finished {state['done']}"


print(run("saga-9", crash_after_call="charge"))  # crashed after charge, recorded ['reserve']
print(run("saga-9"))  # finished ['reserve', 'charge', 'ship']
print("times each action happened:", effects)
# times each action happened: {'saga-9:reserve': 1, 'saga-9:charge': 1, 'saga-9:ship': 1}
# Trade-off: requires idempotency keys in every service the saga calls.
```

```javascript
// Approach: durable state + safe repetition of the uncertain step.
const STEPS = ["reserve", "charge", "ship"];
const store = { "saga-9": { done: [] } }; // survives crashes
const effects = new Map();                // what the services actually did, by key

const call = (key) => { if (!effects.has(key)) effects.set(key, 1); }; // once per key

function run(sagaId, crashAfterCall = null) {
    const state = store[sagaId];
    for (const step of STEPS.slice(state.done.length)) {
        call(`${sagaId}:${step}`);
        if (step === crashAfterCall) return `crashed after ${step}, recorded [${state.done}]`;
        state.done.push(step);
    }
    return `finished [${state.done}]`;
}

console.log(run("saga-9", "charge"));  // crashed after charge, recorded [reserve]
console.log(run("saga-9"));  // finished [reserve,charge,ship]
console.log("times each action happened:", Object.fromEntries(effects));
// times each action happened: { 'saga-9:reserve': 1, 'saga-9:charge': 1, 'saga-9:ship': 1 }
// Trade-off: requires idempotency keys in every service the saga calls.
```

- **Tip:** workflow engines such as Temporal or AWS Step Functions provide exactly this stored state, timers and retries. Use one before writing a third saga by hand.

3. Put the steps of a travel booking in the right order

```text
Steps: charge the card (refund takes days), hold hotel room (free to release),
hold flight seat (free to release), send confirmation email (cannot be unsent).
```

#### 1. Reversible, Pivot, Then Retryable **Fewest painful compensations**

Sort steps into three groups. **Compensatable** steps come first because undoing them is free. Then one **pivot**, after which there is no way back. Then only **retryable** steps that will eventually succeed. A failure before the pivot is cheap; after the pivot you only go forward.

```python
# Approach: sort by the cost of undoing; steps that cannot be undone go last.
steps = {
    "send email": float("inf"),
    "charge card": 50,
    "hold hotel": 0,
    "hold flight": 1,
}


def compensation_cost(order, failing):
    done = order[: order.index(failing)]
    return sum(steps[s] for s in done)


bad = ["charge card", "send email", "hold hotel", "hold flight"]
good = sorted(steps, key=steps.get)
print(good)  # ['hold hotel', 'hold flight', 'charge card', 'send email']
print("flight unavailable, bad order :", compensation_cost(bad, "hold flight"))
# flight unavailable, bad order : inf
print("flight unavailable, good order:", compensation_cost(good, "hold flight"))
# flight unavailable, good order: 0
# Trade-off: holds must expire on their own, or abandoned bookings block inventory.
```

```javascript
// Approach: sort by the cost of undoing; steps that cannot be undone go last.
const steps = { "send email": Infinity, "charge card": 50, "hold hotel": 0, "hold flight": 1 };

const compensationCost = (order, failing) =>
    order.slice(0, order.indexOf(failing)).reduce((sum, s) => sum + steps[s], 0);

const bad = ["charge card", "send email", "hold hotel", "hold flight"];
const good = Object.keys(steps).sort((a, b) => steps[a] - steps[b]);
console.log(good);  // [ 'hold hotel', 'hold flight', 'charge card', 'send email' ]
console.log("flight unavailable, bad order :", compensationCost(bad, "hold flight"));
// flight unavailable, bad order : Infinity
console.log("flight unavailable, good order:", compensationCost(good, "hold flight"));
// flight unavailable, good order: 0
// Trade-off: holds must expire on their own, or abandoned bookings block inventory.
```

<a id="22-streams-cqrs-derived-data"></a>

## 22. Event Streams, CQRS & Derived Data

### Theory

- **Log** `Ordered, replayable` <!-- great -->
- **Order Holds** `Within one partition` <!-- ok -->
- **CQRS** `Write model + read models` <!-- good -->
- **Derived Data** `Must be rebuildable` <!-- great -->

An **event stream** is an append-only log of facts: "order 9 was placed". Producers append, and each group of consumers reads at its own pace and remembers its position. This lets one write feed many different read stores without the writer knowing about any of them.

1. **One source of truth, many views.** The database or the log is the truth. The search index, cache, feed and warehouse are views computed from it.
2. **Order exists only inside a partition.** Choose the partition key so that events that must stay in order share it, usually the entity ID.
3. **Partitions limit parallelism.** Within one consumer group, each partition is read by one consumer. Twelve partitions means at most twelve working consumers.
4. **Replay is the superpower.** Found a bug in a view? Fix the code, reset the position, rebuild. This works only if handlers are deterministic and idempotent.
5. **CQRS** (Command Query Responsibility Segregation) means separate models for writing and reading. The write side protects the rules, the read side is shaped like the screen.
6. **Event sourcing** goes further: the events *are* the stored state and the current state is computed. Powerful for audit and finance, heavy for ordinary applications. CQRS does not require it.

#### Lag Is a Product Decision

- **Consumer lag** is how far a view is behind. Alert on it in seconds, not in messages.
- After a user writes, show the result from the write response or from the primary, instead of waiting for the view.

```text
Example 1: One write, four views

  Orders DB --change events--> [ log, partitioned by order_id ]
                                   |--> search index      (find my order)
                                   |--> cache             (order page)
                                   |--> warehouse         (monthly sales)
                                   '--> email service     (receipt)

  A fifth view next year needs no change to Orders.
```

> **Analogy** 🎬
>
> **Picture it — a ship's logbook**
>
> The captain writes each event once, in order, and never erases. The navigator, the insurer and the historian each read the same book for their own purpose, at their own speed. If the navigator's chart is damaged, it can be redrawn from the logbook.

> **Interactive animation:** `hld-stream-views`

#### When to Use It & How to Approach Problems with It

1. **Several read shapes from one write:** publish changes and build views.
2. **Several teams need the same facts:** a log and not a queue.
3. **Just one screen and one table?** Use a query and an index. CQRS adds delay and moving parts you may not need.

```python
log = [("placed", 9, 40), ("placed", 10, 15), ("cancelled", 9, 40), ("placed", 11, 20)]


def sales_view(events):
    total = 0
    for kind, _, amount in events:
        total += amount if kind == "placed" else -amount
    return total


def status_view(events):
    return {order: kind for kind, order, _ in events}


print("sales:", sales_view(log))  # sales: 35
print("status:", status_view(log))  # status: {9: 'cancelled', 10: 'placed', 11: 'placed'}
print("as of event 2:", sales_view(log[:2]))  # as of event 2: 55
```

- **Strength — Loose coupling.** New consumers appear without touching the producer.
- **Strength — Recovery by replay.** A damaged view can be rebuilt from history.
- **Weakness — Eventually consistent.** Views trail the truth by milliseconds to minutes.
- **Weakness — Event schemas live forever.** Old events must stay readable for as long as you want to replay them.

> **Warning**
>
> Do not publish raw table changes as a public contract. Other teams would then depend on your column names. Publish named business events with their own schema.

### Questions

1. "Order shipped" is processed before "order placed". Why?

```text
Topic with 4 partitions. Producer spreads events round robin.
Consumers read partitions independently, at different speeds.
```

#### 1. Round-Robin Partitioning **Order lost across partitions**

The two events went to different partitions. Each partition is in order, but nothing relates one partition to another. If the first is busy, the second overtakes it.

```python
# Approach 1: spread evenly and lose the order between events of one entity.
events = [("placed", 9), ("placed", 10), ("shipped", 9), ("shipped", 10)]
partitions = [[] for _ in range(4)]
for i, e in enumerate(events):
    partitions[i % 4].append(e)

processed = []
for p in (2, 3, 0, 1):          # partitions 2 and 3 happen to be faster
    processed += partitions[p]
print([f"{kind}:{order}" for kind, order in processed])
# ['shipped:9', 'shipped:10', 'placed:9', 'placed:10']
# Trade-off: perfect balance, no ordering guarantee per order.
```

```javascript
// Approach 1: spread evenly and lose the order between events of one entity.
const events = [["placed", 9], ["placed", 10], ["shipped", 9], ["shipped", 10]];
const partitions = [[], [], [], []];
events.forEach((e, i) => partitions[i % 4].push(e));

const processed = [2, 3, 0, 1].flatMap((p) => partitions[p]); // partitions 2 and 3 are faster
console.log(processed.map(([kind, order]) => `${kind}:${order}`));
// [ 'shipped:9', 'shipped:10', 'placed:9', 'placed:10' ]
// Trade-off: perfect balance, no ordering guarantee per order.
```

#### 2. Partition by Entity ID **Ordered per order**

All events of one order go to one partition, so one consumer sees them in sequence. You keep parallelism across orders, which is all you need: nobody asks for order 9 and order 10 to be sorted against each other.

```python
# Approach 2: key by order id; speed differences no longer matter.
events = [("placed", 9), ("placed", 10), ("shipped", 9), ("shipped", 10)]
partitions = [[] for _ in range(4)]
for kind, order in events:
    partitions[order % 4].append((kind, order))

processed = []
for p in (2, 3, 0, 1):
    processed += partitions[p]
print([f"{kind}:{order}" for kind, order in processed])
# ['placed:10', 'shipped:10', 'placed:9', 'shipped:9']


def in_order(seq):
    return all(seq.index(("placed", o)) < seq.index(("shipped", o)) for o in (9, 10))


print("each order in sequence:", in_order(processed))  # each order in sequence: True
# Trade-off: a very busy key makes its partition hot, and the partition count is hard to change.
```

```javascript
// Approach 2: key by order id; speed differences no longer matter.
const events = [["placed", 9], ["placed", 10], ["shipped", 9], ["shipped", 10]];
const partitions = [[], [], [], []];
events.forEach((e) => partitions[e[1] % 4].push(e));

const processed = [2, 3, 0, 1].flatMap((p) => partitions[p]).map(([kind, order]) => `${kind}:${order}`);
console.log(processed);  // [ 'placed:10', 'shipped:10', 'placed:9', 'shipped:9' ]
const inOrder = [9, 10].every((o) => processed.indexOf(`placed:${o}`) < processed.indexOf(`shipped:${o}`));
console.log("each order in sequence:", inOrder);  // each order in sequence: true
// Trade-off: a very busy key makes its partition hot, and the partition count is hard to change.
```

> **Interactive animation:** `q-partition-order`

2. A bug corrupted the search index for three days. Repair it without downtime.

```text
The index is derived from an event log kept for 30 days plus a nightly snapshot.
Search must stay available during the repair.
```

#### 1. Build Beside, Then Switch **No downtime**

Never repair a live view in place, because users would see half-old, half-new data. Build version 2 next to it from the snapshot plus the log, let it catch up, compare, then move an alias. Rolling back is moving the alias again.

```python
# Approach: rebuild a new version from the log and switch an alias.
log = [(1, "p1", "red shoe"), (2, "p2", "blue hat"), (3, "p1", "red boot")]


def build(events, normalise):
    index = {}
    for offset, pid, title in events:
        index[pid] = (offset, normalise(title))
    return index


indexes = {"v1": build(log, lambda t: t[:3])}              # the bug cut titles short
alias = "v1"
print("before:", indexes[alias]["p1"])  # before: (3, 'red')

indexes["v2"] = build(log, str.lower)                      # replay with fixed code
log.append((4, "p3", "Green Scarf"))
indexes["v2"].update(build(log[3:], str.lower))            # catch up with new events
if len(indexes["v2"]) == 3:                                # compare counts and samples
    alias = "v2"
print("after :", indexes[alias]["p1"], "| items:", len(indexes[alias]))
# after : (3, 'red boot') | items: 3
# Trade-off: needs double storage during the rebuild.
```

```javascript
// Approach: rebuild a new version from the log and switch an alias.
const log = [["p1", "red shoe"], ["p2", "blue hat"], ["p1", "red boot"]];
const build = (events, normalise) => new Map(events.map(([id, title]) => [id, normalise(title)]));

const indexes = { v1: build(log, (t) => t.slice(0, 3)) }; // the bug cut titles short
let alias = "v1";
console.log("before:", indexes[alias].get("p1"));  // before: red

indexes.v2 = build(log, (t) => t.toLowerCase());          // replay with fixed code
log.push(["p3", "Green Scarf"]);
indexes.v2.set("p3", "green scarf");                      // catch up with new events
if (indexes.v2.size === 3) alias = "v2";                  // compare counts and samples
console.log("after :", indexes[alias].get("p1"), "| items:", indexes[alias].size);
// after : red boot | items: 3
// Trade-off: needs double storage during the rebuild.
```

3. How many partitions does this topic need?

```text
Peak 60,000 events/s. One consumer handles 2,000 events/s.
One partition accepts about 10,000 events/s. After a one-hour outage,
consumers must catch up within one hour.
```

#### 1. Size for Catching Up, Not for Keeping Up **60 partitions**

Three limits apply: producer throughput, steady consumption, and recovery. Recovery is usually the largest, because consumers must handle new events *and* the backlog. Round up for growth, since adding partitions later changes which key goes where.

```python
# Approach: take the largest of three requirements.
import math


def partitions(peak, per_partition, per_consumer, outage_h, catchup_h):
    produce = math.ceil(peak / per_partition)
    keep_up = math.ceil(peak / per_consumer)
    recover = math.ceil(peak * (1 + outage_h / catchup_h) / per_consumer)
    return {"produce": produce, "keep_up": keep_up, "recover": recover}


need = partitions(60_000, 10_000, 2_000, outage_h=1, catchup_h=1)
print(need, "-> choose", max(need.values()))  # {'produce': 6, 'keep_up': 30, 'recover': 60} -> choose 60
# Trade-off: more partitions mean more files, more connections and slower rebalancing.
```

```javascript
// Approach: take the largest of three requirements.
function partitions({ peak, perPartition, perConsumer, outageH, catchupH }) {
    return {
        produce: Math.ceil(peak / perPartition),
        keepUp: Math.ceil(peak / perConsumer),
        recover: Math.ceil((peak * (1 + outageH / catchupH)) / perConsumer),
    };
}

const need = partitions({ peak: 60000, perPartition: 10000, perConsumer: 2000, outageH: 1, catchupH: 1 });
console.log(need, "-> choose", Math.max(...Object.values(need)));
// { produce: 6, keepUp: 30, recover: 60 } -> choose 60
// Trade-off: more partitions mean more files, more connections and slower rebalancing.
```

<a id="23-ids-clocks-ordering"></a>

## 23. Unique IDs, Clocks & Ordering

### Theory

- **UUIDv4** `Random, poor index locality` <!-- ok -->
- **UUIDv7 / Snowflake** `Time-sorted` <!-- great -->
- **Wall Clocks** `Disagree and jump` <!-- bad -->
- **True Order** `From causality or one writer` <!-- good -->

Distributed systems need names for things and an order for events. Both look trivial on one machine and become design choices on many, because machines share neither a counter nor a clock.

1. **Auto-increment** works for a single database. It needs coordination across shards and reveals how many rows you have.
2. **UUIDv4** needs no coordination, but random values land all over a B-tree index, which causes many page reads and splits on large tables.
3. **Time-ordered IDs** (UUIDv7, ULID, Snowflake) put a timestamp in the high bits, so new rows go at the end of the index and sorting by ID is roughly sorting by time.
4. **Snowflake layout:** 41 bits of milliseconds, 10 bits of machine, 12 bits of sequence. 4,096 IDs per millisecond per machine, for about 69 years.
5. **Never decide correctness by comparing clocks of two machines.** Clocks drift by milliseconds and can jump backwards. With "last write wins", the machine with the fast clock wins even if it wrote first.
6. **Use logical order instead.** A version number from one writer, a log position, a Lamport clock, or a version vector.

#### Choosing an Ordering Tool

- **One leader or one partition:** its sequence number is the order. Prefer this whenever possible.
- **Lamport clock:** a counter that jumps to `max(mine, received) + 1`. If A caused B, then A's number is smaller. The reverse is not true.
- **Version vector:** one counter per replica. It can tell "B is newer" from "A and B happened concurrently", which is a real conflict.
- **Hybrid logical clock:** physical time plus a small counter. Used by several distributed databases.

```text
Example 1: A Snowflake ID

  | 1 unused | 41 bits: ms since custom epoch | 10 bits: machine | 12 bits: sequence |

  Decode by shifting:  ms = id >> 22   machine = (id >> 12) & 1023   seq = id & 4095
```

> **Analogy** 🎬
>
> **Picture it — letters without dates**
>
> Two pen friends each have a watch that runs differently, so times on the letters prove little. But "I am answering your letter number 7" proves that this letter came after number 7. Cause gives order; clocks only suggest it.

> **Interactive animation:** `hld-snowflake`

#### When to Use It & How to Approach Problems with It

1. **Need an ID?** UUIDv7 by default. Snowflake if it must fit in 64 bits.
2. **Need order?** Find the smallest scope that needs it (one chat, one account) and give that scope a single sequencer.
3. **Need to detect conflicts?** Version numbers with compare-and-set, or version vectors with several writers.

```python
def lamport(events):
    """events: (process, received_stamp or None) -> assigns logical times."""
    clock, out = {}, []
    for process, received in events:
        clock[process] = max(clock.get(process, 0), received or 0) + 1
        out.append((process, clock[process]))
    return out


print(lamport([("A", None), ("A", None), ("B", None), ("B", 2), ("A", 3)]))
# [('A', 1), ('A', 2), ('B', 1), ('B', 3), ('A', 4)]
```

- **Strength — Time-sorted IDs serve twice.** They are the primary key and a cheap sort order.
- **Weakness — IDs leak information.** A timestamp inside an ID reveals when the record was created. Use a random public ID if that matters.
- **Weakness — Clock moving backwards.** A generator must refuse or wait, otherwise it can issue the same ID twice.

> **Warning**
>
> "Sorted by Snowflake ID" is only *approximately* sorted by time. Two machines can differ by several milliseconds, so do not use it to decide who was first in an auction.

### Questions

1. Build an ID generator that works on 1,000 machines without coordination

```text
64-bit, sortable by time, unique across machines, 4,000+ IDs per ms each.
Handle: more IDs than fit in one ms, and a clock that jumps back.
```

#### 1. Snowflake Generator **O(1), no network**

Three parts guarantee uniqueness: the time separates milliseconds, the machine number separates machines, the sequence separates IDs inside one millisecond. The invariant: the pair (time, sequence) on one machine only increases.

```python
# Approach: time | machine | sequence packed into 64 bits.
EPOCH = 1_700_000_000_000


class Snowflake:
    def __init__(self, machine, clock):
        self.machine, self.clock, self.last, self.seq = machine, clock, -1, 0

    def next(self):
        now = self.clock()
        if now < self.last:
            raise RuntimeError(f"clock moved back {self.last - now} ms")
        self.seq = (self.seq + 1) & 4095 if now == self.last else 0
        if now == self.last and self.seq == 0:
            now = self.last + 1          # a real generator waits for the next ms
        self.last = now
        return (now - EPOCH) << 22 | self.machine << 12 | self.seq


now = [EPOCH + 5]
a, b = Snowflake(1, lambda: now[0]), Snowflake(2, lambda: now[0])
ids = [a.next(), a.next(), b.next()]
now[0] += 1
ids.append(a.next())
print([(i >> 22, i >> 12 & 1023, i & 4095) for i in ids])  # [(5, 1, 0), (5, 1, 1), (5, 2, 0), (6, 1, 0)]
print("unique:", len(set(ids)) == 4, "| later is larger:", ids[3] > max(ids[:3]))
# unique: True | later is larger: True
now[0] -= 10
try:
    a.next()
except RuntimeError as e:
    print("refused:", e)  # refused: clock moved back 10 ms
# Trade-off: machine numbers must be assigned uniquely, e.g. from a lease.
```

```javascript
// Approach: time | machine | sequence packed into 64 bits (BigInt).
const EPOCH = 1700000000000;

class Snowflake {
    constructor(machine, clock) { Object.assign(this, { machine, clock, last: -1, seq: 0 }); }
    next() {
        let now = this.clock();
        if (now < this.last) throw new Error(`clock moved back ${this.last - now} ms`);
        if (now === this.last) {
            this.seq = (this.seq + 1) & 4095;
            if (this.seq === 0) now = this.last + 1; // a real generator waits for the next ms
        } else this.seq = 0;
        this.last = now;
        return (BigInt(now - EPOCH) << 22n) | (BigInt(this.machine) << 12n) | BigInt(this.seq);
    }
}

let now = EPOCH + 5;
const a = new Snowflake(1, () => now), b = new Snowflake(2, () => now);
const ids = [a.next(), a.next(), b.next()];
now += 1;
ids.push(a.next());
console.log(ids.map((i) => [i >> 22n, (i >> 12n) & 1023n, i & 4095n].join("/")));
// [ '5/1/0', '5/1/1', '5/2/0', '6/1/0' ]
now -= 10;
try { a.next(); } catch (e) { console.log("refused:", e.message); }  // refused: clock moved back 10 ms
// Trade-off: machine numbers must be assigned uniquely, e.g. from a lease.
```

2. Two replicas edit the same document. Is it a conflict or just an update?

```text
Replica A and B both start at version {A:1, B:0}.
Case 1: B syncs, then edits. Case 2: A and B edit without syncing.
```

#### 1. Last Write Wins **Silently drops an edit**

Comparing timestamps always produces a winner, even when neither writer knew about the other. The loser's work vanishes without an error, and a fast clock decides who loses.

```python
# Approach 1: the larger timestamp wins, whatever really happened.
def last_write_wins(x, y):
    return x if x["ts"] >= y["ts"] else y


a = {"text": "A's paragraph", "ts": 1005}   # A's clock runs 10 ms fast
b = {"text": "B's paragraph", "ts": 1000}   # actually written later
print("kept:", last_write_wins(a, b)["text"])  # kept: A's paragraph
# Trade-off: simple and convergent; acceptable for "last seen at", not for documents.
```

```javascript
// Approach 1: the larger timestamp wins, whatever really happened.
const lastWriteWins = (x, y) => (x.ts >= y.ts ? x : y);

const a = { text: "A's paragraph", ts: 1005 }; // A's clock runs 10 ms fast
const b = { text: "B's paragraph", ts: 1000 }; // actually written later
console.log("kept:", lastWriteWins(a, b).text);  // kept: A's paragraph
// Trade-off: simple and convergent; acceptable for "last seen at", not for documents.
```

#### 2. Version Vectors **Detects true concurrency**

Each replica counts its own edits. If one vector is greater or equal in *every* position, it has seen everything the other has, so it is simply newer. If each is ahead somewhere, the edits were concurrent, and a merge or a question to the user is needed.

```python
# Approach 2: compare per-replica counters.
def compare(x, y):
    keys = x.keys() | y.keys()
    x_ahead = any(x.get(k, 0) > y.get(k, 0) for k in keys)
    y_ahead = any(y.get(k, 0) > x.get(k, 0) for k in keys)
    if x_ahead and y_ahead:
        return "conflict: keep both and merge"
    return "first is newer" if x_ahead else "second is newer" if y_ahead else "same"


base = {"A": 1, "B": 0}
print("B synced, then edited:", compare(base, {"A": 1, "B": 1}))  # B synced, then edited: second is newer
print("edited independently :", compare({"A": 2, "B": 0}, {"A": 1, "B": 1}))
# edited independently : conflict: keep both and merge
# Trade-off: the vector grows with the number of writers; the application must merge.
```

```javascript
// Approach 2: compare per-replica counters.
function compare(x, y) {
    const keys = [...new Set([...Object.keys(x), ...Object.keys(y)])];
    const xAhead = keys.some((k) => (x[k] ?? 0) > (y[k] ?? 0));
    const yAhead = keys.some((k) => (y[k] ?? 0) > (x[k] ?? 0));
    if (xAhead && yAhead) return "conflict: keep both and merge";
    return xAhead ? "first is newer" : yAhead ? "second is newer" : "same";
}

console.log("B synced, then edited:", compare({ A: 1, B: 0 }, { A: 1, B: 1 }));
// B synced, then edited: second is newer
console.log("edited independently :", compare({ A: 2, B: 0 }, { A: 1, B: 1 }));
// edited independently : conflict: keep both and merge
// Trade-off: the vector grows with the number of writers; the application must merge.
```

> **Interactive animation:** `q-version-vector`

3. What does a random primary key cost on a large table?

```text
Insert 10,000 rows. The index has pages of 100 keys and 20 pages fit in memory.
Compare how many page loads random and time-ordered keys need.
```

#### 1. Simulate the Index Pages **Random: about 100 times more loads**

New time-ordered keys all go to the last page, which is always in memory. Random keys hit a random page, which usually is not. The table size matters: the effect only appears when the index is larger than memory.

```python
# Approach: count page loads with a small LRU of index pages.
from collections import OrderedDict


def page_loads(page_of_insert, memory_pages=20):
    memory, loads = OrderedDict(), 0
    for page in page_of_insert:
        if page not in memory:
            loads += 1
            if len(memory) >= memory_pages:
                memory.popitem(last=False)
        memory[page] = True
        memory.move_to_end(page)
    return loads


def pseudo_random(n, mod):
    x = 1
    for _ in range(n):
        x = x * 48271 % 2147483647
        yield x % mod


n, existing_pages = 10_000, 1_000
ordered = [existing_pages + i // 100 for i in range(n)]
print("time-ordered:", page_loads(ordered), "page loads")  # time-ordered: 100 page loads
print("random      :", page_loads(pseudo_random(n, existing_pages)), "page loads")
# random      : 9790 page loads
# Trade-off: time-ordered keys concentrate inserts on one page; fine for B-trees on one node.
```

```javascript
// Approach: count page loads with a small LRU of index pages.
function pageLoads(pages, memoryPages = 20) {
    const memory = new Map();
    let loads = 0;
    for (const page of pages) {
        if (!memory.has(page)) {
            loads++;
            if (memory.size >= memoryPages) memory.delete(memory.keys().next().value);
        }
        memory.delete(page);
        memory.set(page, true);
    }
    return loads;
}

function* pseudoRandom(n, mod) {
    let x = 1;
    for (let i = 0; i < n; i++) yield (x = (x * 48271) % 2147483647) % mod;
}

const n = 10000, existingPages = 1000;
const ordered = Array.from({ length: n }, (_, i) => existingPages + Math.floor(i / 100));
console.log("time-ordered:", pageLoads(ordered), "page loads");  // time-ordered: 100 page loads
console.log("random      :", pageLoads(pseudoRandom(n, existingPages)), "page loads");
// random      : 9790 page loads
// Trade-off: time-ordered keys concentrate inserts on one page; fine for B-trees on one node.
```

- **Watch out:** in a store partitioned by *range* of the key, time-ordered keys send all writes to one node. There, hash the key or put a high-cardinality prefix in front.

<a id="24-probabilistic-structures"></a>

## 24. Probabilistic Structures & Approximate Answers

### Theory

- **Bloom Filter** `Seen it? 10 bits/item` <!-- great -->
- **HyperLogLog** `How many distinct? 12 KB` <!-- great -->
- **Count-Min Sketch** `How often?` <!-- good -->
- **Price** `Small known error` <!-- ok -->

Some questions are expensive to answer exactly and cheap to answer *almost* exactly. **Probabilistic data structures** use a small fixed amount of memory and give an answer with a known error. At scale, 12 kilobytes and 1% error often beat 10 gigabytes and none.

1. **Bloom filter: "have I seen this?"** Says "definitely no" or "probably yes". With 10 bits per item and 7 hash functions, about 1% false positives. No false negatives.
2. **HyperLogLog: "how many different?"** Estimates the number of distinct items. Redis uses at most 12 KB with a standard error of 0.81%, whether you count thousands or billions.
3. **Count-Min Sketch: "how often did X occur?"** A small grid of counters. It never underestimates; it can overestimate.
4. **Top-K:** a Count-Min Sketch plus a small heap gives the most frequent items of a huge stream.
5. **They can be merged.** Combine the structures of 24 hours or 100 servers and get the answer for the whole. Exact distinct counts cannot be added, because the same user appears in several of them.

#### Direction of the Error

- Always ask *which way* the structure can be wrong, and whether that is the harmless way.
- A Bloom filter in front of a disk: a false positive costs one wasted read. Harmless.
- A Bloom filter deciding "this username is taken": a false positive blocks a free name. Annoying, still safe.
- A Bloom filter deciding "this payment was already made": a false positive skips a real payment. Not acceptable.

```text
Example 1: Why distinct counts do not add up

  Monday visitors:  {ana, bob, eve}    3
  Tuesday visitors: {ana, bob, dan}    3
  Sum = 6, true distinct = 4

  merge(HLL_monday, HLL_tuesday) -> about 4
```

> **Analogy** 🎬
>
> **Picture it — guessing how many people are at a festival**
>
> You ask people for the last digits of their phone number and note the rarest pattern you meet. Meeting someone whose number ends in 0000 suggests that thousands of people are here, because that is one in ten thousand. HyperLogLog does this with leading zeros of hashes, many times over, and averages.

> **Interactive animation:** `hld-bloom`

#### When to Use It & How to Approach Problems with It

1. **Memory for the exact answer is too large,** and a 1% error does not change the decision.
2. **You need to merge results** across time ranges or machines.
3. **Not for** billing, balances, permissions, or anything a customer will check.

```python
import math


def bloom_size(items, false_positive):
    bits = -items * math.log(false_positive) / math.log(2) ** 2
    return round(bits / 8 / 1e6, 1), round(bits / items * math.log(2))


for p in (0.1, 0.01, 0.001):
    mb, hashes = bloom_size(100_000_000, p)
    print(f"100M items at {p:.1%} error: {mb} MB, {hashes} hashes")
    # 100M items at 10.0% error: 59.9 MB, 3 hashes
    # 100M items at 1.0% error: 119.8 MB, 7 hashes
    # 100M items at 0.1% error: 179.7 MB, 10 hashes
```

- **Strength — Constant memory.** The size does not grow with the number of events.
- **Strength — Fast.** A few hashes and memory accesses per operation.
- **Weakness — Cannot list the contents.** They answer one question each and forget the items.
- **Weakness — Error must be explained.** Label the number as approximate in the user interface.

### Questions

1. Count unique visitors per page, per day and per month

```text
100,000 pages, up to 10 million visitors each. Need any range of days.
Exact sets of 8-byte IDs vs HyperLogLog.
```

#### 1. Exact Sets **80 MB per busy page per day**

A set remembers every ID so that it can recognise repeats. Memory grows with visitors, and a month needs the union of thirty sets.

```python
# Approach 1: exact sets, exact cost.
def set_megabytes(visitors, bytes_per_id=8):
    return visitors * bytes_per_id / 1e6


print("one busy page, one day :", set_megabytes(10_000_000), "MB")  # one busy page, one day : 80.0 MB
print("1,000 such pages, month:", set_megabytes(10_000_000) * 1000 * 30 / 1e6, "TB")
# 1,000 such pages, month: 2.4 TB
mon, tue = {"ana", "bob", "eve"}, {"ana", "bob", "dan"}
print("sum:", len(mon) + len(tue), "union:", len(mon | tue))  # sum: 6 union: 4
# Trade-off: exact, and right for small sets such as members of one team.
```

```javascript
// Approach 1: exact sets, exact cost.
const setMegabytes = (visitors, bytesPerId = 8) => (visitors * bytesPerId) / 1e6;

console.log("one busy page, one day :", setMegabytes(10e6), "MB");  // one busy page, one day : 80 MB
console.log("1,000 such pages, month:", (setMegabytes(10e6) * 1000 * 30) / 1e6, "TB");
// 1,000 such pages, month: 2.4 TB
const mon = new Set(["ana", "bob", "eve"]), tue = new Set(["ana", "bob", "dan"]);
console.log("sum:", mon.size + tue.size, "union:", new Set([...mon, ...tue]).size);  // sum: 6 union: 4
// Trade-off: exact, and right for small sets such as members of one team.
```

#### 2. HyperLogLog **12 KB at most, about 1% error**

Hash each visitor. The first bits choose a register, and the register keeps the longest run of leading zeros seen. Long runs are rare, so they hint at many distinct items; averaging thousands of registers removes the noise. Repeats produce the same hash and change nothing. Merging takes the maximum of each register.

```python
# Approach 2: a compact HyperLogLog with 2^12 registers (error about 1.6%).
import hashlib


class HLL:
    def __init__(self, p=12):
        self.p, self.m, self.reg = p, 1 << p, [0] * (1 << p)

    def add(self, item):
        h = int.from_bytes(hashlib.sha256(str(item).encode()).digest()[:8], "big")
        idx, rest = h >> (64 - self.p), h & ((1 << (64 - self.p)) - 1)
        self.reg[idx] = max(self.reg[idx], 64 - self.p - rest.bit_length() + 1)

    def count(self):
        alpha = 0.7213 / (1 + 1.079 / self.m)
        return round(alpha * self.m**2 / sum(2.0**-r for r in self.reg))

    def merge(self, other):
        out = HLL(self.p)
        out.reg = [max(a, b) for a, b in zip(self.reg, other.reg)]
        return out


mon, tue = HLL(), HLL()
for i in range(100_000):
    mon.add(i)
    mon.add(i)                     # repeats do not matter
    tue.add(i + 50_000)            # half of Tuesday's visitors also came on Monday
both = mon.merge(tue).count()
print("monday:", mon.count(), "| both days:", both, f"| error {abs(both - 150_000) / 150_000:.1%}")
# monday: 99470 | both days: 150548 | error 0.4%
# Trade-off: you cannot ask who visited; small counts need a correction not shown here.
```

```javascript
// Approach 2: a compact HyperLogLog with 2^12 registers (error about 1.6%).
const { createHash } = require("crypto");

class HLL {
    constructor(p = 12) { this.p = p; this.m = 1 << p; this.reg = new Uint8Array(this.m); }
    add(item) {
        const d = createHash("sha256").update(String(item)).digest();
        const idx = d.readUInt32BE(0) >>> (32 - this.p);
        const zeros = Math.clz32(d.readUInt32BE(4)); // 32 further hash bits are enough here
        this.reg[idx] = Math.max(this.reg[idx], zeros + 1);
    }
    count() {
        const alpha = 0.7213 / (1 + 1.079 / this.m);
        return Math.round((alpha * this.m ** 2) / this.reg.reduce((s, r) => s + 2 ** -r, 0));
    }
    merge(other) {
        const out = new HLL(this.p);
        out.reg = this.reg.map((r, i) => Math.max(r, other.reg[i]));
        return out;
    }
}

const mon = new HLL(), tue = new HLL();
for (let i = 0; i < 100000; i++) { mon.add(i); mon.add(i); tue.add(i + 50000); }
const both = mon.merge(tue).count();
console.log("monday:", mon.count(), "| both days:", both);  // monday: 102329 | both days: 152309
// Trade-off: you cannot ask who visited; small counts need a correction not shown here.
```

> **Interactive animation:** `q-hll`

2. Find the 3 most played songs among billions of plays

```text
100 million songs, billions of plays per day, one modest server.
An approximate ranking is fine.
```

#### 1. Count-Min Sketch Plus a Heap **Fixed memory**

Four rows of counters, one hash per row. Adding a song raises one counter in each row. Collisions only ever add, so the *smallest* of the four is the best estimate. A small heap keeps the current leaders. It works because the top songs are far more frequent than the noise.

```python
# Approach: sketch for counts, small dictionary of candidates for the ranking.
import zlib


class TopK:
    def __init__(self, k, width=2000, depth=4):
        self.k, self.w, self.grid, self.top = k, width, [[0] * width for _ in range(depth)], {}

    def add(self, song):
        cells = [(row, zlib.crc32(f"{i}:{song}".encode()) % self.w) for i, row in enumerate(self.grid)]
        for row, c in cells:
            row[c] += 1
        self.top[song] = min(row[c] for row, c in cells)   # never too low
        if len(self.top) > self.k:
            del self.top[min(self.top, key=self.top.get)]


t = TopK(3)
for i in range(60_000):
    song = "hit-A" if i % 10 == 0 else "hit-B" if i % 15 == 1 else "hit-C" if i % 20 == 3 else f"s{i}"
    t.add(song)
print(sorted(t.top.items(), key=lambda x: -x[1]))  # [('hit-A', 6016), ('hit-B', 4025), ('hit-C', 3020)]
print("true counts: A 6000, B 4000, C 3000 | counters used:", 4 * 2000)
# true counts: A 6000, B 4000, C 3000 | counters used: 8000
# Trade-off: rare songs are overestimated; only the heavy hitters can be trusted.
```

```javascript
// Approach: sketch for counts, small map of candidates for the ranking.
const hash = (s) => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);

class TopK {
    constructor(k, width = 2000, depth = 4) {
        Object.assign(this, { k, width, top: new Map() });
        this.grid = Array.from({ length: depth }, () => new Uint32Array(width));
    }
    add(song) {
        const counts = this.grid.map((row, i) => ++row[(hash(`${i}:${song}`) >>> 3) % this.width]);
        this.top.set(song, Math.min(...counts)); // never too low
        if (this.top.size > this.k) {
            const [smallest] = [...this.top].reduce((a, b) => (b[1] < a[1] ? b : a));
            this.top.delete(smallest);
        }
    }
}

const t = new TopK(3);
for (let i = 0; i < 60000; i++) {
    t.add(i % 10 === 0 ? "hit-A" : i % 15 === 1 ? "hit-B" : i % 20 === 3 ? "hit-C" : `s${i}`);
}
console.log([...t.top].sort((a, b) => b[1] - a[1]));
// [ [ 'hit-A', 6021 ], [ 'hit-B', 4020 ], [ 'hit-C', 3019 ] ]
// Trade-off: rare songs are overestimated; only the heavy hitters can be trusted.
```

3. Which structure, if any, fits each task?

```text
(a) skip disk reads for absent keys   (b) unique viewers of a video
(c) already-sent payment check        (d) detect clients sending far too many requests
```

#### 1. Match the Question and the Error Direction **One of four must stay exact**

Two questions decide it. What is being asked: membership, distinct count, or frequency? And is the possible error harmless in this place? If not, stay exact.

```python
# Approach: question type -> structure, unless the error is harmful.
STRUCTURE = {"member": "Bloom filter", "distinct": "HyperLogLog", "frequency": "Count-Min Sketch"}


def choose(question, error_harmless):
    return STRUCTURE[question] if error_harmless else "exact: unique index in the database"


tasks = {
    "skip disk reads": ("member", True),
    "unique viewers": ("distinct", True),
    "payment already sent": ("member", False),
    "heavy clients": ("frequency", True),
}
for name, args in tasks.items():
    print(f"{name:21} {choose(*args)}")
    # skip disk reads       Bloom filter
    # unique viewers        HyperLogLog
    # payment already sent  exact: unique index in the database
    # heavy clients         Count-Min Sketch
# Note: a heavy-client alarm should be confirmed exactly before blocking anyone.
```

```javascript
// Approach: question type -> structure, unless the error is harmful.
const STRUCTURE = { member: "Bloom filter", distinct: "HyperLogLog", frequency: "Count-Min Sketch" };
const choose = (question, errorHarmless) =>
    errorHarmless ? STRUCTURE[question] : "exact: unique index in the database";

const tasks = {
    "skip disk reads": ["member", true],
    "unique viewers": ["distinct", true],
    "payment already sent": ["member", false],
    "heavy clients": ["frequency", true],
};
for (const [name, args] of Object.entries(tasks)) console.log(name.padEnd(21), choose(...args));
// skip disk reads       Bloom filter
// unique viewers        HyperLogLog
// payment already sent  exact: unique index in the database
// heavy clients         Count-Min Sketch
// Note: a heavy-client alarm should be confirmed exactly before blocking anyone.
```

<a id="unit-5"></a>

## Unit 5 — Reliability, Operations & Architecture

How systems behave when pushed past their limits, how to contain and recover from failure, how to measure reliability, and how to structure, secure, change and pay for a system over years.

---

<a id="25-overload-control"></a>

## 25. Queueing, Backpressure & Load Shedding

### Theory

- **Safe Utilisation** `~60 to 70%` <!-- good -->
- **At 90% Busy** `~10x service time` <!-- bad -->
- **Unbounded Queue** `Hides, then kills` <!-- bad -->
- **Reject Early** `Cheap and honest` <!-- great -->

**Overload** means more work arrives than can be finished. The choice is then not *whether* some requests fail but *which ones, how quickly, and who decides*. A system without overload control answers: all of them, slowly.

1. **Waiting time explodes near full use.** For a simple queue, `time in system = service time / (1 - utilisation)`. At 50% busy a request takes 2 service times, at 90% ten, at 99% a hundred.
2. **Queues should be short.** A long queue means every request waits, gets old, and is finished after its caller has given up. That is work with no value.
3. **Goodput matters, not throughput.** Goodput is work completed *in time for someone to use it*. Under overload, throughput may stay high while goodput falls to zero.
4. **Backpressure** tells the sender to slow down: a full bounded queue, a blocked write, a `429` with `Retry-After`. It works when the sender can wait.
5. **Load shedding** rejects work at the door when senders cannot slow down. Reject before doing any expensive step.
6. **Shed by importance.** Google's SRE book describes four levels, from *critical plus* down to *sheddable*. Drop batch jobs and prefetching first and checkout last.

#### Rate Limit, Shed, or Throttle?

- **Rate limiting** enforces fairness per client, even when the system is idle.
- **Load shedding** protects the server, based on its own state.
- **Client-side throttling** stops requests before they are sent once many are being rejected.

```text
Example 1: Same server, 10 ms per request, different load

  utilisation   time in system
  50%            20 ms
  80%            50 ms
  90%           100 ms
  95%           200 ms
  99%         1,000 ms   <- a 9% rise in traffic from 90% made it ten times slower
```

> **Analogy** 🎬
>
> **Picture it — a nightclub with a door**
>
> A good doorman stops people outside when the club is full. Those inside have a good time, and those outside know at once that they should go elsewhere. Without a doorman everyone gets in, nobody reaches the bar, and nobody enjoys the evening.

> **Interactive animation:** `hld-queue-curve`

#### When to Use It & How to Approach Problems with It

1. **Put a limit on everything:** queue length, concurrent requests, connections, request size.
2. **Choose what the limit does:** wait briefly, reject, or serve something cheaper.
3. **Test at twice your expected peak.** You want a flat goodput line beyond the limit and not a cliff.

```python
def time_in_system(service_ms, utilisation):
    return service_ms / (1 - utilisation)


for u in (0.5, 0.8, 0.9, 0.99):
    print(f"{u:.0%} busy: {time_in_system(10, u):.0f} ms")
    # 50% busy: 20 ms
    # 80% busy: 50 ms
    # 90% busy: 100 ms
    # 99% busy: 1000 ms
```

- **Strength — Predictable under pressure.** Accepted requests stay fast even at three times the capacity.
- **Weakness — Someone gets an error.** Agree in advance who, and what they see.
- **Weakness — Limits go out of date.** A fixed limit is wrong after the next release; adaptive limits follow measured latency.

> **Tip**
>
> When a server is overloaded, newest-first is often better than oldest-first. The oldest requests have probably been abandoned already.

> **Interview**
>
> "What happens at ten times the traffic?" Good answer: "We serve what we can at normal latency, reject the rest within a millisecond by priority, and scale up behind that."

### Questions

1. A server handles 100 rps. What happens at 150 rps?

```text
Clients give up after 1 second. The queue has no limit.
Overload lasts 60 seconds. Measure requests finished in time (goodput).
```

#### 1. Unbounded Queue **Goodput falls to 0**

The queue grows by 50 per second. After two seconds, each request waits longer than a second, so the server works only on requests that nobody is waiting for any more. It is 100% busy and completely useless.

```python
# Approach 1: accept everything, first in first out.
def simulate(arrive, capacity, seconds, max_queue=None, timeout=1.0):
    queue, good, wasted, rejected = 0, 0, 0, 0
    for _ in range(seconds):
        accepted = arrive
        if max_queue is not None:
            accepted = min(arrive, max_queue + capacity - queue)
        rejected += arrive - accepted
        wait = queue / capacity                  # wait seen by this second's requests
        done = min(capacity, queue + accepted)
        if wait <= timeout:
            good += done
        else:
            wasted += done
        queue += accepted - done
    return {"good": good, "wasted": wasted, "rejected": rejected, "queue": queue}


print(simulate(150, 100, 60))  # {'good': 300, 'wasted': 5700, 'rejected': 0, 'queue': 3000}
# Trade-off: no request is refused, and almost every request fails.
```

```javascript
// Approach 1: accept everything, first in first out.
function simulate({ arrive, capacity, seconds, maxQueue = Infinity, timeout = 1 }) {
    let queue = 0, good = 0, wasted = 0, rejected = 0;
    for (let s = 0; s < seconds; s++) {
        const accepted = Math.min(arrive, maxQueue + capacity - queue);
        rejected += arrive - accepted;
        const wait = queue / capacity; // wait seen by this second's requests
        const done = Math.min(capacity, queue + accepted);
        if (wait <= timeout) good += done;
        else wasted += done;
        queue += accepted - done;
    }
    return { good, wasted, rejected, queue };
}

console.log(simulate({ arrive: 150, capacity: 100, seconds: 60 }));
// { good: 300, wasted: 5700, rejected: 0, queue: 3000 }
// Trade-off: no request is refused, and almost every request fails.
```

#### 2. Bounded Queue With Fast Rejection **Goodput stays at 100 rps**

Allow at most half a second of waiting (50 requests). Whoever does not fit gets an immediate `503`. The accepted ones all finish in time. The invariant: *anything in the queue can still finish before its caller gives up.*

```python
# Approach 2: the queue limit comes from the time a caller will wait.
def simulate(arrive, capacity, seconds, max_queue, timeout=1.0):
    queue, good, wasted, rejected = 0, 0, 0, 0
    for _ in range(seconds):
        accepted = min(arrive, max_queue + capacity - queue)
        rejected += arrive - accepted
        done = min(capacity, queue + accepted)
        if queue / capacity <= timeout:
            good += done
        else:
            wasted += done
        queue += accepted - done
    return {"good": good, "wasted": wasted, "rejected": rejected, "queue": queue}


max_queue = int(100 * 0.5)      # capacity x acceptable wait
print(simulate(150, 100, 60, max_queue))  # {'good': 6000, 'wasted': 0, 'rejected': 2950, 'queue': 50}
# Trade-off: a third of requests fail fast, and two thirds work normally.
```

```javascript
// Approach 2: the queue limit comes from the time a caller will wait.
function simulate({ arrive, capacity, seconds, maxQueue }) {
    let queue = 0, good = 0, rejected = 0;
    for (let s = 0; s < seconds; s++) {
        const accepted = Math.min(arrive, maxQueue + capacity - queue);
        rejected += arrive - accepted;
        const done = Math.min(capacity, queue + accepted);
        good += done; // nobody waits longer than maxQueue / capacity
        queue += accepted - done;
    }
    return { good, rejected, queue };
}

console.log(simulate({ arrive: 150, capacity: 100, seconds: 60, maxQueue: 50 }));
// { good: 6000, rejected: 2950, queue: 50 }
// Trade-off: a third of requests fail fast, and two thirds work normally.
```

> **Interactive animation:** `q-goodput`

2. Shed load by priority

```text
Capacity 100. Incoming: 50 checkout, 60 browse, 80 prefetch.
Checkout must never suffer because of prefetch.
```

#### 1. Admit in Order of Importance **Checkout 50/50, prefetch 0/80**

Sort by importance and fill the capacity from the top. In production the server does not sort requests; it raises a threshold as load rises, and rejects everything below it. The importance must be set at the edge and passed along, so that inner services shed the same requests.

```python
# Approach: fill capacity from the most important class downwards.
def admit(demand, capacity):
    result = {}
    for name, count in demand:          # already ordered by importance
        taken = min(count, capacity)
        capacity -= taken
        result[name] = f"{taken}/{count}"
    return result


demand = [("checkout", 50), ("browse", 60), ("prefetch", 80)]
print(admit(demand, 100))  # {'checkout': '50/50', 'browse': '50/60', 'prefetch': '0/80'}
print(admit(demand, 40))  # {'checkout': '40/50', 'browse': '0/60', 'prefetch': '0/80'}
# Trade-off: if every team marks its traffic critical, the scheme is useless; audit it.
```

```javascript
// Approach: fill capacity from the most important class downwards.
function admit(demand, capacity) {
    const result = {};
    for (const [name, count] of demand) { // already ordered by importance
        const taken = Math.min(count, capacity);
        capacity -= taken;
        result[name] = `${taken}/${count}`;
    }
    return result;
}

const demand = [["checkout", 50], ["browse", 60], ["prefetch", 80]];
console.log(admit(demand, 100));  // { checkout: '50/50', browse: '50/60', prefetch: '0/80' }
console.log(admit(demand, 40));  // { checkout: '40/50', browse: '0/60', prefetch: '0/80' }
// Trade-off: if every team marks its traffic critical, the scheme is useless; audit it.
```

3. Even rejecting costs CPU. How do clients help?

```text
A backend rejects most calls, yet spends half its CPU on rejections.
Clients should notice and stop sending, without central coordination.
```

#### 1. Adaptive Client Throttling **Sends about 2x what is accepted**

Each client counts, over the last two minutes, how many requests it *attempted* and how many were *accepted*. While accepted stays near attempted, nothing happens. When attempts exceed `K x accepts`, it rejects a share locally: `max(0, (requests - K x accepts) / (requests + 1))`. K = 2 is a common default. Some traffic always gets through, so recovery is noticed automatically.

```python
# Approach: local rejection probability from the recent accept ratio.
def reject_probability(requests, accepts, k=2.0):
    return max(0.0, (requests - k * accepts) / (requests + 1))


for accepted_share in (1.0, 0.5, 0.25, 0.05):
    requests = 1000
    p = reject_probability(requests, requests * accepted_share)
    print(f"backend accepts {accepted_share:.0%}: client drops {p:.0%} locally")
    # backend accepts 100%: client drops 0% locally
    # backend accepts 50%: client drops 0% locally
    # backend accepts 25%: client drops 50% locally
    # backend accepts 5%: client drops 90% locally
# Trade-off: K = 1.1 saves more backend CPU, K = 2 notices recovery sooner.
```

```javascript
// Approach: local rejection probability from the recent accept ratio.
const rejectProbability = (requests, accepts, k = 2) => Math.max(0, (requests - k * accepts) / (requests + 1));

for (const share of [1, 0.5, 0.25, 0.05]) {
    const p = rejectProbability(1000, 1000 * share);
    console.log(`backend accepts ${share * 100}%: client drops ${Math.round(p * 100)}% locally`);
    // backend accepts 100%: client drops 0% locally
    // backend accepts 50%: client drops 0% locally
    // backend accepts 25%: client drops 50% locally
    // backend accepts 5%: client drops 90% locally
}
// Trade-off: K = 1.1 saves more backend CPU, K = 2 notices recovery sooner.
```

<a id="26-cascading-metastable"></a>

## 26. Cascading & Metastable Failures

### Theory

- **Cascade** `One failure loads the next` <!-- bad -->
- **Metastable** `Stays down after the cause ends` <!-- bad -->
- **Usual Amplifier** `Retries` <!-- bad -->
- **Way Out** `Cut load, then restore slowly` <!-- great -->

A **cascading failure** spreads: one server dies, its traffic moves to the others, and they die too. A **metastable failure** is stranger: a short trigger pushes the system into a bad state, and the system *stays there after the trigger is gone*, because the bad state feeds itself.

1. **Three phases.** *Stable*: any disturbance heals itself. *Vulnerable*: works fine, but load is high enough that a push can tip it over. *Metastable*: broken and self-sustaining.
2. **The trigger is not the root cause.** A deploy, a cache restart or a ten-second network blip starts it. The **sustaining loop** keeps it going. Fix the loop.
3. **Common loops:** retries add load; timeouts throw away finished work; a cold cache sends everything to the database; failover puts more traffic on fewer machines; slow responses hold more connections.
4. **Efficiency makes you vulnerable.** The cache that lets a small database serve huge traffic is also the reason why the database cannot survive without it.
5. **Recovery needs a strong push.** Restarting servers does not help if the load is still there. Drop load far below normal, let the system recover, and bring traffic back in steps.

#### Breaking the Loop in Advance

- **Retry budget:** retries at most 10% of normal requests. Google's SRE book gives the arithmetic: without a budget, load can grow about 3 times; with it, about 1.1 times.
- **Retry at one layer only.** Return "overloaded, do not retry" to the layers above.
- **Capacity for the bad mode.** Size for a cold cache or for one lost zone, or limit admission in that mode.

```text
Example 1: The loop in one line

  slow -> timeouts -> retries -> more load -> slower -> more timeouts -> ...

  Load when everything fails and each call is tried 3 times = 3 x normal
```

> **Analogy** 🎬
>
> **Picture it — a phantom traffic jam**
>
> One driver brakes for a second. The car behind brakes harder, and half an hour later there is a jam with no accident in sight. The first driver is long gone. The jam lives on because cars keep arriving at the back. It clears only when fewer cars arrive for a while.

> **Interactive animation:** `hld-metastable`

#### When to Use It & How to Approach Problems with It

1. **For each dependency ask:** "If this gets slow, does my system send it *more* work?" If yes, there is a loop.
2. **Know your exit.** Can you drop 90% of traffic with one switch? Has anyone tried it?
3. **During an incident,** look for what is *sustaining* the failure and not only for what started it.

```python
def multiplier(attempts, layers):
    return attempts**layers


print("3 attempts at 1 layer :", multiplier(3, 1), "x")  # 3 attempts at 1 layer : 3 x
print("3 attempts at 3 layers:", multiplier(3, 3), "x")  # 3 attempts at 3 layers: 27 x
print("4 attempts at 3 layers:", multiplier(4, 3), "x")  # 4 attempts at 3 layers: 64 x
```

- **Strength — A useful question for reviews.** "What keeps this failure going?" finds problems that load tests miss.
- **Weakness — Hard to reproduce.** The loop appears only above a certain load, so small test environments never show it.

> **Warning**
>
> Autoscaling on CPU can keep the failure alive. Servers stuck waiting for a slow dependency show *low* CPU, so the fleet shrinks in the middle of the incident.

### Questions

1. A 10-second database slowdown causes a two-hour outage. Reproduce it.

```text
Database capacity 1,000 qps. Normal traffic 700 qps. For 10 seconds capacity drops to 300.
Clients make up to 3 attempts per request. When does the system recover?
```

#### 1. Unlimited Retries **Never recovers**

During the slowdown, failures turn into retries. When the capacity returns, load is already above 1,000, failures continue, and retries continue. The trigger lasted 10 seconds; the loop is stable.

```python
# Approach 1: failed work comes back as extra load; overload lowers efficiency.
def simulate(retry_budget=None, seconds=60, normal=700):
    retries, history = 0, []
    for t in range(seconds):
        capacity = 300 if 10 <= t < 20 else 1000
        offered = normal + retries
        # beyond capacity, part of the work is wasted on requests that time out
        good = offered if offered <= capacity else capacity * capacity / offered
        failed = offered - good
        limit = normal * 2 if retry_budget is None else normal * retry_budget
        retries = min(failed, limit)
        history.append(round(good))
    return history


h = simulate()
print("t=5:", h[5], "| t=15:", h[15], "| t=25:", h[25], "| t=59:", h[59])
# t=5: 700 | t=15: 43 | t=25: 476 | t=59: 476
# Trade-off: retries help with rare random errors and harm during overload.
```

```javascript
// Approach 1: failed work comes back as extra load; overload lowers efficiency.
function simulate({ retryBudget = null, seconds = 60, normal = 700 } = {}) {
    let retries = 0;
    const history = [];
    for (let t = 0; t < seconds; t++) {
        const capacity = t >= 10 && t < 20 ? 300 : 1000;
        const offered = normal + retries;
        // beyond capacity, part of the work is wasted on requests that time out
        const good = offered <= capacity ? offered : (capacity * capacity) / offered;
        const limit = retryBudget === null ? normal * 2 : normal * retryBudget;
        retries = Math.min(offered - good, limit);
        history.push(Math.round(good));
    }
    return history;
}

const h = simulate();
console.log("t=5:", h[5], "| t=15:", h[15], "| t=25:", h[25], "| t=59:", h[59]);
// t=5: 700 | t=15: 43 | t=25: 476 | t=59: 476
// Trade-off: retries help with rare random errors and harm during overload.
```

#### 2. Retry Budget of 10% **Recovers within a second**

Allow retries only up to 10% of normal traffic. Load can then never exceed 770, which is below the healthy capacity, so once the trigger ends the system *must* recover. That is the test for any budget: normal load plus maximum retries stays below capacity.

```python
# Approach 2: the same model with retries capped at 10% of normal traffic.
def simulate(retry_budget, seconds=60, normal=700):
    retries, history = 0, []
    for t in range(seconds):
        capacity = 300 if 10 <= t < 20 else 1000
        offered = normal + retries
        good = offered if offered <= capacity else capacity * capacity / offered
        retries = min(offered - good, normal * retry_budget)
        history.append(round(good))
    return history


h = simulate(0.10)
print("t=5:", h[5], "| t=15:", h[15], "| t=25:", h[25], "| t=59:", h[59])
# t=5: 700 | t=15: 117 | t=25: 700 | t=59: 700
print("worst load with budget:", round(700 * 1.10), "< capacity 1000")
# worst load with budget: 770 < capacity 1000
# Trade-off: during the slowdown more requests fail for good, but the outage ends with it.
```

```javascript
// Approach 2: the same model with retries capped at 10% of normal traffic.
function simulate(retryBudget, seconds = 60, normal = 700) {
    let retries = 0;
    const history = [];
    for (let t = 0; t < seconds; t++) {
        const capacity = t >= 10 && t < 20 ? 300 : 1000;
        const offered = normal + retries;
        const good = offered <= capacity ? offered : (capacity * capacity) / offered;
        retries = Math.min(offered - good, normal * retryBudget);
        history.push(Math.round(good));
    }
    return history;
}

const h = simulate(0.1);
console.log("t=5:", h[5], "| t=15:", h[15], "| t=25:", h[25], "| t=59:", h[59]);
// t=5: 700 | t=15: 117 | t=25: 700 | t=59: 700
// Trade-off: during the slowdown more requests fail for good, but the outage ends with it.
```

> **Interactive animation:** `q-retry-loop`

2. One server of five crashes. Will the others follow?

```text
Total load 4,000 rps. Each server crashes above 900 rps.
The balancer spreads traffic evenly over the living servers.
```

#### 1. Walk the Domino Chain **5 servers fall, 6 survive**

After each crash, recompute the share per survivor and compare it with the limit. If the first redistribution passes the limit, all others will too, because each step only makes it worse. So only the first step has to be safe.

```python
# Approach: redistribute, compare, repeat.
def cascade(servers, load, limit):
    alive, steps = servers - 1, []       # the first server has just crashed
    while alive > 0:
        share = load / alive
        steps.append(f"{alive} left: {share:.0f} each")
        if share <= limit:
            return steps + ["stable"]
        alive -= 1
    return steps + ["total outage"]


print(cascade(5, 4000, 900))
# ['4 left: 1000 each', '3 left: 1333 each', '2 left: 2000 each', '1 left: 4000 each', 'total outage']
print(cascade(6, 4000, 900))  # ['5 left: 800 each', 'stable']
# Rule: servers >= load / limit + 1. Shedding load at the limit also stops the chain.
```

```javascript
// Approach: redistribute, compare, repeat.
function cascade(servers, load, limit) {
    const steps = [];
    for (let alive = servers - 1; alive > 0; alive--) { // the first server has just crashed
        const share = load / alive;
        steps.push(`${alive} left: ${Math.round(share)} each`);
        if (share <= limit) return [...steps, "stable"];
    }
    return [...steps, "total outage"];
}

console.log(cascade(5, 4000, 900));
// [
//   '4 left: 1000 each',
//   '3 left: 1333 each',
//   '2 left: 2000 each',
//   '1 left: 4000 each',
//   'total outage'
// ]
console.log(cascade(6, 4000, 900));  // [ '5 left: 800 each', 'stable' ]
// Rule: servers >= load / limit + 1. Shedding load at the limit also stops the chain.
```

3. You are on call and the system is stuck. How do you bring it back?

```text
Traffic 700, capacity 1,000, but stuck: every request times out and retries (load 2,100).
Restarting the servers changed nothing. Choose an action.
```

#### 1. Drop Load Below the Loop, Then Ramp **Recovered in 4 steps**

Restarting does not change the load, so the loop starts again. Reject most traffic at the edge until errors stop, then admit it in steps, waiting at each step until the error rate is normal. The retries disappear with the failures.

```python
# Approach: admit a share of users, check stability, raise the share.
def offered_load(users_admitted, failing):
    return users_admitted * (3 if failing else 1)


failing, log = True, []
for share in (1.0, 0.2, 0.5, 0.8, 1.0):
    load = offered_load(700 * share, failing)
    failing = load > 1000
    log.append(f"admit {share:.0%}: load {load:.0f} {'FAILING' if failing else 'ok'}")
print("\n".join(log))
# admit 100%: load 2100 FAILING
# admit 20%: load 420 ok
# admit 50%: load 350 ok
# admit 80%: load 560 ok
# admit 100%: load 700 ok
# Trade-off: 80% of users see errors for some minutes; otherwise all users see them for hours.
```

```javascript
// Approach: admit a share of users, check stability, raise the share.
const offeredLoad = (users, failing) => users * (failing ? 3 : 1);

let failing = true;
for (const share of [1.0, 0.2, 0.5, 0.8, 1.0]) {
    const load = offeredLoad(700 * share, failing);
    failing = load > 1000;
    console.log(`admit ${share * 100}%: load ${load.toFixed(0)} ${failing ? "FAILING" : "ok"}`);
    // admit 100%: load 2100 FAILING
    // admit 20%: load 420 ok
    // admit 50%: load 350 ok
    // admit 80%: load 560 ok
    // admit 100%: load 700 ok
}
// Trade-off: 80% of users see errors for some minutes; otherwise all users see them for hours.
```

- **Tip:** build and rehearse this switch before you need it. During an incident is the wrong time to find out that the edge cannot reject by percentage.

<a id="27-cells-shuffle-sharding"></a>

## 27. Cells, Shuffle Sharding & Static Stability

### Theory

- **Blast Radius** `Who is hit by one failure` <!-- good -->
- **Cell** `Full copy, fixed size` <!-- great -->
- **Shuffle Shard** `Random team of workers` <!-- great -->
- **Static Stability** `Survive without acting` <!-- great -->

Redundancy protects against dead machines. It does not protect against bad deploys, poisonous requests or overload, because these hit every copy. The answer is **isolation**: divide the system so that one problem reaches only a small share of customers.

1. **A cell is a complete, independent copy of the service** with its own servers, database and queues, serving a fixed group of customers. Cells share nothing except a thin router.
2. **Cells have a maximum size.** You grow by adding cells, so you never run at a scale that you have not tested.
3. **Deploy cell by cell.** A bad release breaks one cell, and you stop there.
4. **Shuffle sharding** gives each customer a random *combination* of workers. Two customers rarely share all of them, so one customer's bad traffic barely touches others.
5. **Static stability:** the system keeps working during a failure *without having to change anything*. For example, run enough capacity in every zone that losing one needs no scaling, because the scaling service may be affected by the same incident.
6. **Data plane before control plane.** Serving requests must not depend on the parts that create or reconfigure things.

#### The Mathematics of Shuffle Sharding

- 8 workers in 4 fixed pairs: a poisonous customer takes down one pair, which is 1/4 of customers.
- 8 workers, each customer gets 2 at random: `C(8, 2) = 28` possible pairs, so only 1/28 of customers share both.
- AWS describes using 2,048 virtual name servers with 4 per customer domain in Route 53: about 730 billion combinations.

```text
Example 1: Two customers, two shuffle shards

  workers:   1  2  3  4  5  6  7  8
  Rose          x        x
  Sunflower     x              x
  Rose sends poison: workers 2 and 5 die.
  Sunflower still has worker 7 -> keeps working if its client retries.
```

> **Analogy** 🎬
>
> **Picture it — watertight cabins and dinner tables**
>
> Cells are separate ships: if one sinks, the others do not notice. Shuffle sharding is a wedding where every guest sits at two random tables. A loud guest ruins two tables, but hardly anyone else sits at exactly the same two.

> **Interactive animation:** `hld-shuffle-shard`

#### When to Use It & How to Approach Problems with It

1. **Many customers on shared infrastructure,** where one can hurt others: shuffle sharding or cells.
2. **An outage for everybody is unacceptable,** but one for 2% of customers is survivable: cells.
3. **Small product, one team?** Start with zones and staged deploys. Cells multiply your operational work.

```python
from math import comb


def blast_radius(workers, per_customer):
    return 1 / comb(workers, per_customer)


print(f"fixed pairs of 8 workers : {1 / 4:.1%} of customers")
# fixed pairs of 8 workers : 25.0% of customers
print(f"shuffle, 8 choose 2      : {blast_radius(8, 2):.1%}")  # shuffle, 8 choose 2      : 3.6%
print(f"shuffle, 100 choose 5    : 1 in {comb(100, 5):,}")  # shuffle, 100 choose 5    : 1 in 75,287,520
```

- **Strength — Limits unknown failures.** Isolation works even against bugs nobody predicted.
- **Strength — Safer releases.** The first cell is a realistic test with a small audience.
- **Weakness — Idle capacity.** Every cell needs its own headroom.
- **Weakness — Cross-cell features are awkward.** Moving a customer or searching across cells needs extra machinery.

> **Key idea**
>
> Redundancy answers "what if a machine dies?" Isolation answers "what if we are wrong?"

### Questions

1. Compare fixed shards and shuffle shards under one poisonous customer

```text
8 workers, 28 customers, 2 workers per customer.
One customer's requests crash every worker that they reach.
```

#### 1. Fixed Shards **7 customers down**

Workers are divided into 4 pairs with 7 customers each. The poison kills one pair, and everyone on it is down. The blast radius is `1 / number of shards`.

```python
# Approach 1: customers are assigned to fixed worker pairs.
pairs = [(0, 1), (2, 3), (4, 5), (6, 7)]
assignment = {c: pairs[c % 4] for c in range(28)}


def down(assignment, poison):
    dead = set(assignment[poison])
    return [c for c, workers in assignment.items() if set(workers) <= dead]


print("customers fully down:", len(down(assignment, poison=0)), "of 28")  # customers fully down: 7 of 28
# Trade-off: simple routing, but neighbours share your fate completely.
```

```javascript
// Approach 1: customers are assigned to fixed worker pairs.
const pairs = [[0, 1], [2, 3], [4, 5], [6, 7]];
const assignment = Array.from({ length: 28 }, (_, c) => pairs[c % 4]);

function down(assignment, poison) {
    const dead = new Set(assignment[poison]);
    return assignment.filter((workers) => workers.every((w) => dead.has(w))).length;
}

console.log("customers fully down:", down(assignment, 0), "of 28");  // customers fully down: 7 of 28
// Trade-off: simple routing, but neighbours share your fate completely.
```

#### 2. Shuffle Shards **1 customer down, 12 degraded**

Give each customer a different combination. The same two workers die, but only the poisonous customer has *both*. Others lose at most one and continue through the second, provided that their client retries.

```python
# Approach 2: every customer gets its own combination of two workers.
from itertools import combinations

assignment = dict(enumerate(combinations(range(8), 2)))   # 28 distinct pairs


def impact(assignment, poison):
    dead = set(assignment[poison])
    lost = [len(set(w) & dead) for c, w in assignment.items()]
    return {"down": lost.count(2), "degraded": lost.count(1), "untouched": lost.count(0)}


print(impact(assignment, poison=0))  # {'down': 1, 'degraded': 12, 'untouched': 15}
# Trade-off: "degraded" is only invisible if clients retry another worker quickly.
```

```javascript
// Approach 2: every customer gets its own combination of two workers.
const assignment = [];
for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) assignment.push([a, b]); // 28 pairs

function impact(assignment, poison) {
    const dead = new Set(assignment[poison]);
    const lost = assignment.map((workers) => workers.filter((w) => dead.has(w)).length);
    const count = (n) => lost.filter((x) => x === n).length;
    return { down: count(2), degraded: count(1), untouched: count(0) };
}

console.log(impact(assignment, 0));  // { down: 1, degraded: 12, untouched: 15 }
// Trade-off: "degraded" is only invisible if clients retry another worker quickly.
```

2. Keep serving when a zone fails and the scaling service is also down

```text
Peak needs 90 servers. Three zones. In a zone outage, thousands of customers
try to launch servers at once, so launches may fail for an hour.
```

#### 1. Scale When It Happens **Short 30 servers during the incident**

Running 30 per zone is efficient, but losing a zone leaves 60. The plan needs a *successful* launch of 30 servers at the worst possible time.

```python
# Approach 1: react to the failure by launching replacements.
def after_zone_loss(per_zone, zones, needed, launches_work):
    alive = per_zone * (zones - 1)
    if launches_work:
        alive = needed
    return alive, f"{min(1, alive / needed):.0%} of peak"


print("launches work:", after_zone_loss(30, 3, 90, True))  # launches work: (90, '100% of peak')
print("launches fail:", after_zone_loss(30, 3, 90, False))  # launches fail: (60, '67% of peak')
# Trade-off: cheapest, but the recovery depends on a service that is under stress too.
```

```javascript
// Approach 1: react to the failure by launching replacements.
function afterZoneLoss(perZone, zones, needed, launchesWork) {
    const alive = launchesWork ? needed : perZone * (zones - 1);
    return [alive, `${Math.round(Math.min(1, alive / needed) * 100)}% of peak`];
}

console.log("launches work:", afterZoneLoss(30, 3, 90, true));  // launches work: [ 90, '100% of peak' ]
console.log("launches fail:", afterZoneLoss(30, 3, 90, false));  // launches fail: [ 60, '67% of peak' ]
// Trade-off: cheapest, but the recovery depends on a service that is under stress too.
```

#### 2. Statically Stable Capacity **45 per zone, nothing to do**

Run 45 in each zone, so that any two zones hold 90. This costs 50% more servers, and a normal day runs them at about two thirds of their tested limit. When a zone fails, the correct reaction is to do nothing.

```python
# Approach 2: provision so that the remaining zones already suffice.
import math


def static_capacity(needed, zones):
    per_zone = math.ceil(needed / (zones - 1))
    total = per_zone * zones
    return per_zone, total, f"+{total / needed - 1:.0%} cost, normal load {needed / total:.0%}"


for zones in (2, 3, 4):
    print(zones, "zones:", static_capacity(90, zones))
    # 2 zones: (90, 180, '+100% cost, normal load 50%')
    # 3 zones: (45, 135, '+50% cost, normal load 67%')
    # 4 zones: (30, 120, '+33% cost, normal load 75%')
# Trade-off: you pay for idle servers; more zones make the premium smaller.
```

```javascript
// Approach 2: provision so that the remaining zones already suffice.
function staticCapacity(needed, zones) {
    const perZone = Math.ceil(needed / (zones - 1));
    const total = perZone * zones;
    return { perZone, total, extraCost: `+${Math.round((total / needed - 1) * 100)}%` };
}

for (const zones of [2, 3, 4]) console.log(zones, "zones:", staticCapacity(90, zones));
// 2 zones: { perZone: 90, total: 180, extraCost: '+100%' }
// 3 zones: { perZone: 45, total: 135, extraCost: '+50%' }
// 4 zones: { perZone: 30, total: 120, extraCost: '+33%' }
// Trade-off: you pay for idle servers; more zones make the premium smaller.
```

> **Interactive animation:** `q-static-stability`

3. Design the router in front of 20 cells

```text
Each customer belongs to one cell. The router must find it on every request,
and must not become the shared failure that cells were meant to remove.
```

#### 1. A Thin Router With a Cached Map **No live dependency**

Keep the router as simple as possible: look up `customer -> cell` in a map held in memory and forward. The map changes rarely, is pushed to all routers, and the last good copy stays valid if the control plane is down. No business logic, no database call per request.

```python
# Approach: serve from the last good map; updates are optional for serving.
class Router:
    def __init__(self, mapping):
        self.map, self.version = dict(mapping), 1

    def refresh(self, fetch):
        try:
            self.version, self.map = fetch()
        except ConnectionError:
            pass                      # keep serving with the last good map

    def route(self, customer):
        return self.map.get(customer, "cell-default")


def control_plane_down():
    raise ConnectionError


r = Router({"acme": "cell-3", "globex": "cell-7"})
r.refresh(control_plane_down)
print(r.route("acme"), "with map version", r.version)  # cell-3 with map version 1
r.refresh(lambda: (2, {"acme": "cell-9", "globex": "cell-7"}))   # acme was migrated
print(r.route("acme"), "with map version", r.version)  # cell-9 with map version 2
# Trade-off: during a migration, the old cell must forward or reject until routers catch up.
```

```javascript
// Approach: serve from the last good map; updates are optional for serving.
class Router {
    constructor(map) { this.map = map; this.version = 1; }
    refresh(fetchMap) {
        try { [this.version, this.map] = fetchMap(); } catch { /* keep the last good map */ }
    }
    route(customer) { return this.map[customer] ?? "cell-default"; }
}

const r = new Router({ acme: "cell-3", globex: "cell-7" });
r.refresh(() => { throw new Error("control plane down"); });
console.log(r.route("acme"), "with map version", r.version);  // cell-3 with map version 1
r.refresh(() => [2, { acme: "cell-9", globex: "cell-7" }]); // acme was migrated
console.log(r.route("acme"), "with map version", r.version);  // cell-9 with map version 2
// Trade-off: during a migration, the old cell must forward or reject until routers catch up.
```

<a id="28-multi-region"></a>

## 28. Multi-Region Design & Disaster Recovery

### Theory

- **RPO** `Data you may lose` <!-- good -->
- **RTO** `Time you may be down` <!-- good -->
- **Cross-Region RTT** `~10 to 150+ ms` <!-- bad -->
- **Untested Failover** `Assume it fails` <!-- bad -->

Several zones protect against a building failing. Several **regions** protect against the loss of an area, serve distant users faster, and can keep data in a required country. They also bring the speed of light into every write.

1. **RPO** (Recovery Point Objective) is how much recent data you may lose. **RTO** (Recovery Time Objective) is how long you may be down. Both are business decisions that select the architecture.
2. **Four strategies, rising in cost and falling in recovery time:** *backup and restore*, *pilot light* (data replicated, servers off), *warm standby* (small running copy), *active-active* (all regions serve).
3. **Replication lag is your RPO.** Asynchronous replication across regions typically loses seconds. An RPO of zero needs synchronous writes and their latency.
4. **Active-active needs an answer for conflicts.** The easiest one: every record has a *home region* that accepts its writes.
5. **Replication is not backup.** Bad data replicates perfectly. Keep separate, immutable backups and practise restoring them.
6. **Rehearse failover regularly.** Prefer mechanisms that run on the data plane, such as health-check-based routing, rather than changing configuration in the middle of an incident.

#### Ways to Handle Writes

- **Single write region:** simple. Distant writers wait 100 ms or more.
- **Home region per user:** local writes for most, no conflicts, needs routing by user.
- **Multi-leader with merging:** fast everywhere, and only for data that can be merged.
- **Global consensus** (Spanner, CockroachDB): strong everywhere, and each write pays for a majority.

```text
Example 1: Choosing by RPO and RTO

  need                      strategy             cost (relative)
  RPO hours,  RTO a day     backup and restore   lowest
  RPO seconds, RTO ~1 hour  pilot light          low
  RPO seconds, RTO minutes  warm standby         medium
  RPO ~0,     RTO ~0        active-active        highest
```

> **Analogy** 🎬
>
> **Picture it — a spare house**
>
> Backup and restore is an insurance policy: money to rebuild, eventually. Pilot light is a second house with the heating on low and no furniture. Warm standby is a small furnished flat you can move into tonight. Active-active is living in both houses, which means two sets of everything and arguments about where the good knife is.

> **Interactive animation:** `hld-dr-strategies`

#### When to Use It & How to Approach Problems with It

1. **First ask why.** Latency, disaster recovery, or data residency? Each leads to a different design.
2. **Get RPO and RTO per system.** Payments and the recommendation model do not need the same.
3. **Start with one region and several zones.** Go multi-region when a requirement forces you, because the running cost is high.

```python
def home_region_latency(user_region, home, rtt=dict(us_eu=90, us_ap=150, eu_ap=170)):
    if user_region == home:
        return 2
    return rtt.get(f"{user_region}_{home}") or rtt.get(f"{home}_{user_region}")


print("European user, home EU:", home_region_latency("eu", "eu"), "ms")  # European user, home EU: 2 ms
print("European user, single US writer:", home_region_latency("eu", "us"), "ms")
# European user, single US writer: 90 ms
print("the same user travelling in Asia:", home_region_latency("ap", "eu"), "ms")
# the same user travelling in Asia: 170 ms
```

- **Strength — Survives regional disasters.** And reduces latency for distant users at the same time.
- **Weakness — Everything becomes harder.** Deploys, debugging, data migrations and on-call all multiply.
- **Weakness — Hidden global dependencies.** One shared login service in a single region cancels the whole effort.

> **Warning**
>
> List every dependency that exists only once: identity, DNS control, secrets, the build pipeline, the feature flag service. A failover often breaks on one of these.

### Questions

1. Users in Europe and the US write to the same system. Avoid conflicts.

```text
Two active regions, asynchronous replication, 90 ms apart.
A user changes their plan in one region while support changes it in the other.
```

#### 1. Any Region Accepts Any Write **Conflicting updates**

Both regions say OK, then both replicate, and each overwrites the other. Without a rule they can even end up with different values permanently.

```python
# Approach 1: multi-leader without ownership.
us, eu = {"plan": "free"}, {"plan": "free"}
us["plan"] = "pro"               # the user upgrades via the US region
eu["plan"] = "cancelled"         # support cancels via the EU region
us_sends, eu_sends = us["plan"], eu["plan"]
us["plan"], eu["plan"] = eu_sends, us_sends    # each applies the other's change
print("US:", us["plan"], "| EU:", eu["plan"])  # US: cancelled | EU: pro
# Trade-off: fastest writes, but the regions have now diverged.
```

```javascript
// Approach 1: multi-leader without ownership.
const us = { plan: "free" }, eu = { plan: "free" };
us.plan = "pro";       // the user upgrades via the US region
eu.plan = "cancelled"; // support cancels via the EU region
[us.plan, eu.plan] = [eu.plan, us.plan]; // each applies the other's change
console.log("US:", us.plan, "| EU:", eu.plan);  // US: cancelled | EU: pro
// Trade-off: fastest writes, but the regions have now diverged.
```

#### 2. Home Region per Account **One writer per record**

Store a home region for each account. Every write goes there, whichever region receives the request. Reads stay local. Conflicts become impossible for one account, and most users live near their home region, so the detour is rare.

```python
# Approach 2: route each write to the record's home region.
class Region:
    def __init__(self, name):
        self.name, self.data = name, {}


regions = {n: Region(n) for n in ("us", "eu")}
home = {"acct-1": "eu"}


def write(account, value, via):
    owner = regions[home[account]]
    owner.data[account] = value
    for r in regions.values():                   # asynchronous replication, simplified
        r.data[account] = owner.data[account]
    return "local" if via == owner.name else f"forwarded to {owner.name} (+90 ms)"


print(write("acct-1", "pro", via="us"))  # forwarded to eu (+90 ms)
print(write("acct-1", "cancelled", via="eu"))  # local
print({n: r.data["acct-1"] for n, r in regions.items()})  # {'us': 'cancelled', 'eu': 'cancelled'}
# Trade-off: if the home region fails, its accounts are read-only until ownership moves.
```

```javascript
// Approach 2: route each write to the record's home region.
const regions = { us: {}, eu: {} };
const home = { "acct-1": "eu" };

function write(account, value, via) {
    const owner = home[account];
    regions[owner][account] = value;
    for (const r of Object.keys(regions)) regions[r][account] = regions[owner][account]; // async in reality
    return via === owner ? "local" : `forwarded to ${owner} (+90 ms)`;
}

console.log(write("acct-1", "pro", "us"));  // forwarded to eu (+90 ms)
console.log(write("acct-1", "cancelled", "eu"));  // local
console.log(regions);  // { us: { 'acct-1': 'cancelled' }, eu: { 'acct-1': 'cancelled' } }
// Trade-off: if the home region fails, its accounts are read-only until ownership moves.
```

> **Interactive animation:** `q-home-region`

2. Choose a disaster recovery strategy from RPO, RTO and budget

```text
Systems: payments (RPO 0, RTO 1 min), catalogue (RPO 1 h, RTO 4 h),
internal reports (RPO 24 h, RTO 3 days), web shop (RPO 5 s, RTO 10 min).
```

#### 1. Cheapest Strategy That Meets Both Limits **Different per system**

List the strategies from cheap to expensive with the RPO and RTO that your team can really reach, and take the first that satisfies both. The numbers below are planning assumptions; replace them with results from your own drills.

```python
# Approach: first (cheapest) option within both limits. Times in minutes, assumed.
OPTIONS = [
    ("backup and restore", 12 * 60, 24 * 60),
    ("pilot light", 1 / 60, 60),
    ("warm standby", 1 / 60, 5),
    ("active-active, synchronous", 0, 1),
]


def choose(rpo_min, rto_min):
    return next(name for name, rpo, rto in OPTIONS if rpo <= rpo_min and rto <= rto_min)


systems = {"payments": (0, 1), "web shop": (5 / 60, 10), "catalogue": (60, 240), "reports": (1440, 4320)}
for name, (rpo, rto) in systems.items():
    print(f"{name:10} {choose(rpo, rto)}")
    # payments   active-active, synchronous
    # web shop   warm standby
    # catalogue  pilot light
    # reports    backup and restore
# Trade-off: mixed strategies mean several drills; group systems to limit their number.
```

```javascript
// Approach: first (cheapest) option within both limits. Times in minutes, assumed.
const OPTIONS = [
    ["backup and restore", 12 * 60, 24 * 60],
    ["pilot light", 1 / 60, 60],
    ["warm standby", 1 / 60, 5],
    ["active-active, synchronous", 0, 1],
];
const choose = (rpoMin, rtoMin) => OPTIONS.find(([, rpo, rto]) => rpo <= rpoMin && rto <= rtoMin)[0];

const systems = { payments: [0, 1], "web shop": [5 / 60, 10], catalogue: [60, 240], reports: [1440, 4320] };
for (const [name, limits] of Object.entries(systems)) console.log(name.padEnd(10), choose(...limits));
// payments   active-active, synchronous
// web shop   warm standby
// catalogue  pilot light
// reports    backup and restore
// Trade-off: mixed strategies mean several drills; group systems to limit their number.
```

3. The failover worked, but the surviving region collapsed. What was missing?

```text
Two active regions at 65% utilisation each. One fails and its traffic moves over.
Cache in the surviving region holds only its own users' data.
```

#### 1. Check Capacity and Cache Warmth Before Moving Traffic **Move in steps**

Two hidden loads arrive together: `65% + 65% = 130%` of capacity, plus cache misses for users this region has never seen. Keep each region below 50%, or decide what to shed. Move traffic in steps so that the cache can fill.

```python
# Approach: utilisation after failover = own load + moved load x cold-cache penalty.
def after_failover(util_a, util_b, moved_share, cold_penalty=1.5):
    return util_a + util_b * moved_share * cold_penalty


print(f"65% each, all at once : {after_failover(0.65, 0.65, 1.0):.0%}")  # 65% each, all at once : 162%
print(f"40% each, all at once : {after_failover(0.40, 0.40, 1.0):.0%}")  # 40% each, all at once : 100%
print(f"40% each, first 25%   : {after_failover(0.40, 0.40, 0.25):.0%}")  # 40% each, first 25%   : 55%
print(f"40% each, warm cache  : {after_failover(0.40, 0.40, 1.0, cold_penalty=1.0):.0%}")
# 40% each, warm cache  : 80%
# Trade-off: running at 40% doubles the hardware; shedding low-priority traffic is the alternative.
```

```javascript
// Approach: utilisation after failover = own load + moved load x cold-cache penalty.
const afterFailover = (a, b, moved, coldPenalty = 1.5) => `${Math.round((a + b * moved * coldPenalty) * 100)}%`;

console.log("65% each, all at once:", afterFailover(0.65, 0.65, 1));  // 65% each, all at once: 163%
console.log("40% each, all at once:", afterFailover(0.4, 0.4, 1));  // 40% each, all at once: 100%
console.log("40% each, first 25%  :", afterFailover(0.4, 0.4, 0.25));  // 40% each, first 25%  : 55%
console.log("40% each, warm cache :", afterFailover(0.4, 0.4, 1, 1));  // 40% each, warm cache : 80%
// Trade-off: running at 40% doubles the hardware; shedding low-priority traffic is the alternative.
```

<a id="29-slo-observability"></a>

## 29. SLOs, Error Budgets & Observability

### Theory

- **SLI** `What you measure` <!-- good -->
- **SLO** `The target you choose` <!-- great -->
- **Error Budget** `100% - SLO` <!-- great -->
- **Alert On** `Burn rate, not CPU` <!-- great -->

"Is the system reliable enough?" is a question with a numeric answer if you decide on it in advance. An **SLI** (Service Level Indicator) is a measurement users would care about, such as the share of requests answered correctly within 300 ms. An **SLO** (Service Level Objective) is the target for it. The gap to 100% is your **error budget**: the amount of failure you are allowed to spend.

1. **Measure where users feel it.** At the load balancer or in the client, not inside a server that may be up while nobody can reach it.
2. **SLI = good events / valid events.** Expressing everything as this ratio lets one method cover availability, latency and freshness.
3. **100% is the wrong target.** Users cannot notice the difference between 99.99% and 100% behind their own unreliable Wi-Fi, and the last fraction costs the most.
4. **The budget settles arguments.** Budget left: ship features. Budget spent: work on reliability until it recovers.
5. **An SLA is a contract** with penalties. Set it looser than the SLO, so that you react before you owe money.
6. **Alert on how fast the budget burns.** A burn rate of 1 uses exactly the whole budget in the window. For a 99.9% target over 30 days, 14.4 means that 2% of the month's budget disappears in one hour: wake someone up.

#### Logs, Metrics, Traces

- **Metrics** are cheap numbers over time. They tell you *that* something is wrong.
- **Traces** follow one request through all services. They show *where*.
- **Logs** hold the details of single events. They explain *why*.
- Connect them with one request ID, created at the edge and passed everywhere.

```text
Example 1: Multi-window burn rate alerts for a 30-day window (Google SRE Workbook)

  budget used   long window   short window   burn rate   action
  2%            1 hour        5 minutes      14.4        page
  5%            6 hours       30 minutes     6           page
  10%           3 days        6 hours        1           ticket

  Both windows must exceed the rate. The short one ends the alert soon after recovery.
```

> **Analogy** 🎬
>
> **Picture it — a monthly spending allowance**
>
> You may spend 100 a month. Whether a purchase is a problem depends on how fast the money goes. Spending 2 a day is fine. Spending 30 before breakfast on the first day deserves a phone call right now, although there are still 70 left.

> **Interactive animation:** `hld-burn-rate`

#### When to Use It & How to Approach Problems with It

1. **Choose 2 or 3 user journeys** such as "log in" or "pay", and define one availability and one latency SLI for each.
2. **Set the first SLO slightly below what you achieve today,** then adjust it.
3. **For every paging alert ask:** does a user suffer now, and can a person do something? If not, make it a ticket or delete it.

```python
def budget(slo, window_days=30):
    minutes = (1 - slo) * window_days * 24 * 60
    return round(minutes, 1)


def burn_rate(error_ratio, slo):
    return round(error_ratio / (1 - slo), 1)


print("99.9% allows", budget(0.999), "min per 30 days")  # 99.9% allows 43.2 min per 30 days
print("1.44% errors burn at", burn_rate(0.0144, 0.999), "x")  # 1.44% errors burn at 14.4 x
print("budget used in 1 h at 14.4x:", f"{14.4 * 1 / (30 * 24):.0%}")  # budget used in 1 h at 14.4x: 2%
```

- **Strength — One language for all teams.** Product and engineering discuss the same number.
- **Strength — Fewer useless alerts.** A busy CPU with happy users wakes nobody.
- **Weakness — Low traffic breaks the arithmetic.** With 10 requests per hour, one failure looks like a disaster. Use longer windows or synthetic checks.
- **Weakness — High-cardinality metrics are expensive.** A label with user IDs creates a separate time series per user. Put such details into logs or traces.

> **Warning**
>
> Averages hide partial outages. If one of ten thousand customers fails completely, the global SLI shows 99.99%. Track the worst customers and regions separately.

> **Interview**
>
> When you finish a design, add two sentences: "I would measure redirect success under 100 ms at the edge, target 99.95%, and page on a 14.4 burn rate." Few candidates do, and it shows that you have run systems.

### Questions

1. Decide whether to page someone at 3 a.m.

```text
SLO 99.9% over 30 days. Three situations:
(a) 0.2% errors for 3 days  (b) 2% errors for 10 minutes, now over  (c) 2% errors for 1 hour, ongoing
```

#### 1. Alert on a Fixed Error Threshold **Noisy or blind**

"Page when errors exceed 1%" ignores duration. It wakes someone for (b), which is over, and stays silent for (a), which quietly uses 20% of the monthly budget.

```python
# Approach 1: a static threshold on the current error rate.
situations = {"a: slow leak": 0.002, "b: short, over": 0.02, "c: ongoing": 0.02}
for name, peak_error in situations.items():
    print(f"{name:15} page={peak_error > 0.01}")
    # a: slow leak    page=False
    # b: short, over  page=True
    # c: ongoing      page=True
# Trade-off: easy to configure, unrelated to what the budget says.
```

```javascript
// Approach 1: a static threshold on the current error rate.
const situations = { "a: slow leak": 0.002, "b: short, over": 0.02, "c: ongoing": 0.02 };
for (const [name, peakError] of Object.entries(situations)) {
    console.log(name.padEnd(15), `page=${peakError > 0.01}`);
    // a: slow leak    page=false
    // b: short, over  page=true
    // c: ongoing      page=true
}
// Trade-off: easy to configure, unrelated to what the budget says.
```

#### 2. Multi-Window Burn Rate **Page, ticket or silence**

Require that *both* a long and a short window burn fast. The long one proves that it matters, the short one proves that it is still happening. Slow leaks create a ticket for office hours.

```python
# Approach 2: long window = significance, short window = still going on.
RULES = [("page", 14.4, "1h", "5m"), ("page", 6, "6h", "30m"), ("ticket", 1, "3d", "6h")]


def decide(errors, slo=0.999):
    burn = {window: e / (1 - slo) for window, e in errors.items()}
    for action, rate, long_w, short_w in RULES:
        if burn[long_w] >= rate and burn[short_w] >= rate:
            return f"{action} (burn {burn[long_w]:.1f} over {long_w})"
    return "nothing"


leak = dict.fromkeys(["5m", "30m", "1h", "6h", "3d"], 0.002)
over = {"5m": 0, "30m": 0.0067, "1h": 0.0033, "6h": 0.0006, "3d": 0.00005}
ongoing = {"5m": 0.02, "30m": 0.02, "1h": 0.02, "6h": 0.0033, "3d": 0.0003}
for name, errors in (("a: slow leak", leak), ("b: short, over", over), ("c: ongoing", ongoing)):
    print(f"{name:15} {decide(errors)}")
    # a: slow leak    ticket (burn 2.0 over 3d)
    # b: short, over  nothing
    # c: ongoing      page (burn 20.0 over 1h)
# Trade-off: more windows to configure; generate the rules from the SLO.
```

```javascript
// Approach 2: long window = significance, short window = still going on.
const RULES = [["page", 14.4, "1h", "5m"], ["page", 6, "6h", "30m"], ["ticket", 1, "3d", "6h"]];

function decide(errors, slo = 0.999) {
    const burn = (w) => errors[w] / (1 - slo);
    const rule = RULES.find(([, rate, long, short]) => burn(long) >= rate && burn(short) >= rate);
    return rule ? `${rule[0]} (burn ${burn(rule[2]).toFixed(1)} over ${rule[2]})` : "nothing";
}

console.log("a: slow leak  ", decide({ "5m": 0.002, "30m": 0.002, "1h": 0.002, "6h": 0.002, "3d": 0.002 }));
// a: slow leak   ticket (burn 2.0 over 3d)
console.log("b: short, over", decide({ "5m": 0, "30m": 0.0067, "1h": 0.0033, "6h": 0.0006, "3d": 0.00005 }));
// b: short, over nothing
console.log("c: ongoing    ", decide({ "5m": 0.02, "30m": 0.02, "1h": 0.02, "6h": 0.0033, "3d": 0.0003 }));
// c: ongoing     page (burn 20.0 over 1h)
// Trade-off: more windows to configure; generate the rules from the SLO.
```

2. Find the slow service from a trace

```text
A checkout took 940 ms. The trace has nested spans with start and end times.
Which span is responsible? Parents include their children's time.
```

#### 1. Self Time per Span **Subtract the children**

The root is always the longest span, which tells you nothing. Compute **self time**: a span's duration minus the time covered by its children. The largest self time is where the work, or the waiting, really happens.

```python
# Approach: self time = duration minus time covered by direct children.
spans = [
    ("gateway", None, 0, 940), ("checkout", "gateway", 10, 930),
    ("cart", "checkout", 20, 60), ("pricing", "checkout", 70, 890),
    ("db query", "pricing", 80, 110), ("tax API", "pricing", 120, 880),
]


def self_times(spans):
    covered = {}
    for _, parent, start, end in spans:
        covered[parent] = covered.get(parent, 0) + end - start   # children do not overlap here
    return {n: (end - start) - covered.get(n, 0) for n, _, start, end in spans}


result = self_times(spans)
print(result)  # {'gateway': 20, 'checkout': 60, 'cart': 40, 'pricing': 30, 'db query': 30, 'tax API': 760}
print("look at:", max(result, key=result.get))  # look at: tax API
# Trade-off: parallel children overlap, so real tools merge intervals before subtracting.
```

```javascript
// Approach: self time = duration minus time covered by direct children.
const spans = [
    ["gateway", null, 0, 940], ["checkout", "gateway", 10, 930],
    ["cart", "checkout", 20, 60], ["pricing", "checkout", 70, 890],
    ["db query", "pricing", 80, 110], ["tax API", "pricing", 120, 880],
];

const covered = {};
for (const [, parent, start, end] of spans) covered[parent] = (covered[parent] ?? 0) + end - start;
const selfTimes = spans.map(([name, , start, end]) => [name, end - start - (covered[name] ?? 0)]);
console.log(Object.fromEntries(selfTimes));
// {
//   gateway: 20,
//   checkout: 60,
//   cart: 40,
//   pricing: 30,
//   'db query': 30,
//   'tax API': 760
// }
console.log("look at:", selfTimes.sort((a, b) => b[1] - a[1])[0][0]);  // look at: tax API
// Trade-off: parallel children overlap, so real tools merge intervals before subtracting.
```

> **Interactive animation:** `q-trace`

3. Which traces do you keep when you cannot keep them all?

```text
50,000 requests/s, 20 spans each, 500 bytes per span. Budget: 1% of the data.
Errors (0.1%) and slow requests (1%) are the interesting ones.
```

#### 1. Decide at the Start (Head Sampling) **Loses 99% of the errors**

Choosing randomly when the request begins is cheap, but at that moment nobody knows whether it will be interesting. Rare failures are dropped at the same rate as boring successes.

```python
# Approach 1: a random 1% decided at the first service.
rps, spans, size = 50_000, 20, 500
print("everything:", rps * spans * size * 86_400 / 1e12, "TB/day")  # everything: 43.2 TB/day
errors = rps * 0.001
print("errors/s:", errors, "| kept with 1% head sampling:", errors * 0.01)
# errors/s: 50.0 | kept with 1% head sampling: 0.5
# Trade-off: almost free, good for averages, poor for debugging rare problems.
```

```javascript
// Approach 1: a random 1% decided at the first service.
const rps = 50000, spans = 20, size = 500;
console.log("everything:", (rps * spans * size * 86400) / 1e12, "TB/day");  // everything: 43.2 TB/day
const errors = rps * 0.001;
console.log("errors/s:", errors, "| kept with 1% head sampling:", errors * 0.01);
// errors/s: 50 | kept with 1% head sampling: 0.5
// Trade-off: almost free, good for averages, poor for debugging rare problems.
```

#### 2. Decide at the End (Tail Sampling) **Keeps every error**

Collectors hold all spans of a trace in memory for some seconds, then decide: keep errors, keep slow ones, and a small random share of the rest for comparison.

```python
# Approach 2: decide after the trace is complete.
def keep(trace, i):
    if trace["error"]:
        return "error"
    if trace["ms"] > 1000:
        return "slow"
    return "sample" if i % 500 == 0 else None


traces = [{"error": i % 1000 == 7, "ms": 1500 if i % 100 == 3 else 80} for i in range(50_000)]
kept = {}
for i, t in enumerate(traces):
    reason = keep(t, i)
    if reason:
        kept[reason] = kept.get(reason, 0) + 1
print(kept, f"= {sum(kept.values()) / len(traces):.1%} of traces")
# {'sample': 100, 'slow': 500, 'error': 50} = 1.3% of traces
# Trade-off: collectors need memory for all open traces, and all spans must reach the same one.
```

```javascript
// Approach 2: decide after the trace is complete.
function keep(trace, i) {
    if (trace.error) return "error";
    if (trace.ms > 1000) return "slow";
    return i % 500 === 0 ? "sample" : null;
}

const kept = {};
for (let i = 0; i < 50000; i++) {
    const reason = keep({ error: i % 1000 === 7, ms: i % 100 === 3 ? 1500 : 80 }, i);
    if (reason) kept[reason] = (kept[reason] ?? 0) + 1;
}
console.log(kept);  // { sample: 100, slow: 500, error: 50 }
// Trade-off: collectors need memory for all open traces, and all spans must reach the same one.
```

<a id="30-architecture-styles"></a>

## 30. Monolith, Modular Monolith, Microservices & Serverless

### Theory

- **Default Start** `Modular monolith` <!-- great -->
- **Microservices Solve** `Team scaling` <!-- good -->
- **They Cost** `Network, data, operations` <!-- bad -->
- **Worst Case** `Distributed monolith` <!-- bad -->

Architecture style decides how many separately deployed parts a system has. It is mainly a decision about *people*: how many teams must be able to change and release without waiting for each other.

1. **Monolith:** one deployable unit. Simple calls, simple transactions, one thing to run. It hurts when many teams queue for the same release.
2. **Modular monolith:** still one unit, but with strict internal borders. Modules use each other only through public interfaces and never touch each other's tables. Best starting point for most products.
3. **Microservices:** each service owns its data and is deployed on its own. You gain independence and pay with networks, partial failure, eventual consistency, and much more tooling.
4. **Serverless functions:** the platform runs and scales your code per request. Excellent for spiky or rare work. Cold starts, time limits and connection storms to databases are the price.
5. **A distributed monolith** is the worst of both: many services that must be released together because they share a database or call each other in long chains.
6. **Split where the business splits.** Orders, payments and inventory, not "controller service" and "database service".

#### Good Reasons to Extract a Service

1. A team is blocked by others' release schedule again and again.
2. One part needs very different scaling or hardware, such as video encoding.
3. One part needs a different security or compliance boundary, such as card data.
4. One part must stay up when the rest is down.

"The code is messy" is not on the list. A messy monolith becomes messy services plus a network.

```text
Example 1: What a function call becomes

                 in one process     across a network
  latency        ~100 ns            ~1 ms (10,000x)
  can fail?      practically no     yes: down, slow, or unknown
  transaction    BEGIN / COMMIT     saga + compensation
  refactoring    IDE rename         versioned API, two deployments
```

> **Analogy** 🎬
>
> **Picture it — one kitchen or a food court**
>
> In one kitchen, the cooks share the fridge and talk across the counter. Twenty cooks get in each other's way. A food court lets every stall change its menu when it likes, but each needs its own fridge, till and cleaning staff, and a meal from three stalls means queueing three times. Two cooks do not need a food court.

> **Interactive animation:** `hld-strangler`

#### When to Use It & How to Approach Problems with It

1. **One to three teams:** modular monolith, with borders enforced by tests.
2. **Many teams and a proven border:** extract that service first, one at a time.
3. **Event-driven glue, scheduled jobs, unpredictable small loads:** functions.

```python
def availability(calls_in_chain, each=0.999):
    return f"{each**calls_in_chain:.2%}"


def latency_ms(calls_in_chain, network=1.0, work=5.0):
    return calls_in_chain * (network + work)


for n in (1, 5, 20):
    print(f"{n:2} services in a chain: {availability(n)} available, {latency_ms(n):.0f} ms")
    #  1 services in a chain: 99.90% available, 6 ms
    #  5 services in a chain: 99.50% available, 30 ms
    # 20 services in a chain: 98.02% available, 120 ms
```

- **Strength — Independent releases.** The most important benefit of services, and the one to check for first.
- **Weakness — Operations multiply.** Each service needs a pipeline, dashboards, alerts, and an owner.
- **Weakness — Borders are hard to move.** A wrong border inside a monolith is an afternoon's work. Between services it is a quarter's.

> **Key idea**
>
> Choose the style that removes your current biggest *coordination* problem. If releases do not block each other, you do not have the problem that microservices solve.

### Questions

1. Replace a legacy monolith without a big-bang rewrite

```text
A ten-year-old shop. Requirement: extract payments while the site keeps running,
with the option to go back at any moment.
```

#### 1. Strangler Fig **One route at a time, reversible**

Put a router in front. Move one capability at a time: build it new, compare its answers with the old ones (**shadow traffic**), then shift 1%, 10%, 100%. The old code stays until the new one has proven itself. The name comes from a plant that grows around a tree and slowly replaces it.

```python
# Approach: per-route rollout percentage; stable per user; instant rollback.
import zlib

rollout = {"/pay": 0, "/cart": 0}


def route(path, user):
    bucket = zlib.crc32(f"{path}:{user}".encode()) % 100
    return "new" if bucket < rollout.get(path, 0) else "legacy"


def share_on_new(path, users=10_000):
    return sum(route(path, f"u{i}") == "new" for i in range(users)) / users


for percent in (1, 10, 100, 0):
    rollout["/pay"] = percent
    print(f"/pay at {percent:3}%: {share_on_new('/pay'):.1%} on new, /cart {share_on_new('/cart'):.0%}")
    # /pay at   1%: 0.9% on new, /cart 0%
    # /pay at  10%: 9.9% on new, /cart 0%
    # /pay at 100%: 100.0% on new, /cart 0%
    # /pay at   0%: 0.0% on new, /cart 0%
# Trade-off: for months you operate both systems and must keep their data in sync.
```

```javascript
// Approach: per-route rollout percentage; stable per user; instant rollback.
const rollout = { "/pay": 0, "/cart": 0 };
const hash = (s) => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261) >>> 7;
const route = (path, user) => (hash(`${path}:${user}`) % 100 < (rollout[path] ?? 0) ? "new" : "legacy");

function shareOnNew(path, users = 10000) {
    let n = 0;
    for (let i = 0; i < users; i++) if (route(path, `u${i}`) === "new") n++;
    return `${((100 * n) / users).toFixed(1)}%`;
}

for (const percent of [1, 10, 100, 0]) {
    rollout["/pay"] = percent;
    console.log(`/pay at ${percent}%: ${shareOnNew("/pay")} on new, /cart ${shareOnNew("/cart")}`);
    // /pay at 1%: 0.9% on new, /cart 0.0%
    // /pay at 10%: 10.5% on new, /cart 0.0%
    // /pay at 100%: 100.0% on new, /cart 0.0%
    // /pay at 0%: 0.0% on new, /cart 0.0%
}
// Trade-off: for months you operate both systems and must keep their data in sync.
```

2. Is this a set of microservices or a distributed monolith?

```text
12 services. Orders, Billing and Shipping write to the same database.
A checkout calls 7 services in sequence. Billing and Orders are always released together.
```

#### 1. Test for Independence **3 of 3 warnings**

Three questions reveal it. Can I release one alone? Does each own its data? Does a user request survive when one service is down? Counting services says nothing.

```python
# Approach: check independence of data, release and runtime.
def diagnose(shared_tables, co_releases, sync_chain):
    warnings = []
    if shared_tables:
        warnings.append(f"shared data: {sorted(shared_tables)}")
    if co_releases:
        warnings.append(f"released together: {sorted(co_releases)}")
    if sync_chain > 3:
        warnings.append(f"{sync_chain} calls in a row = {0.999**sync_chain:.1%} available")
    return warnings or ["independent"]


for w in diagnose({"orders", "billing", "shipping"}, {"orders", "billing"}, 7):
    print("-", w)
    # - shared data: ['billing', 'orders', 'shipping']
    # - released together: ['billing', 'orders']
    # - 7 calls in a row = 99.3% available
# Fix: merge what always changes together; replace shared tables by APIs or events.
```

```javascript
// Approach: check independence of data, release and runtime.
function diagnose({ sharedTables, coReleases, syncChain }) {
    const warnings = [];
    if (sharedTables.length) warnings.push(`shared data: ${sharedTables.join(", ")}`);
    if (coReleases.length) warnings.push(`released together: ${coReleases.join(", ")}`);
    if (syncChain > 3) warnings.push(`${syncChain} calls in a row = ${(0.999 ** syncChain * 100).toFixed(1)}% available`);
    return warnings.length ? warnings : ["independent"];
}

console.log(diagnose({
    sharedTables: ["orders", "billing", "shipping"], coReleases: ["orders", "billing"], syncChain: 7,
}).join("\n"));
// shared data: orders, billing, shipping
// released together: orders, billing
// 7 calls in a row = 99.3% available
// Fix: merge what always changes together; replace shared tables by APIs or events.
```

- **Tip:** merging services back together is a legitimate improvement. Two services that always change together are one service with a network in the middle.

3. Serverless or servers for this workload?

```text
(a) 100,000 requests/day, mostly in office hours, 200 ms each, 0.5 GB
(b) 500 requests/s all day and night, 200 ms each, 0.5 GB
Assumed prices: $0.0000167 per GB-second, $0.20 per million requests, $70/month per small server.
```

#### 1. Find the Break-Even **(a) serverless, (b) servers**

Functions cost money only while they run, servers cost the same when idle. So the deciding number is how busy a server would be. Prices are assumptions for the exercise; the method stays valid when they change.

```python
# Approach: compare monthly costs under stated price assumptions.
def serverless(requests_per_day, seconds, gb):
    monthly = requests_per_day * 30
    return monthly * seconds * gb * 0.0000167 + monthly / 1e6 * 0.20


def servers(peak_rps, seconds, slots_per_server=50, minimum=2, price=70):
    needed = max(minimum, -(-peak_rps * seconds // slots_per_server))
    return needed * price


print(f"(a) serverless ${serverless(100_000, 0.2, 0.5):.0f}   servers ${servers(10, 0.2):.0f}")
# (a) serverless $6   servers $140
print(f"(b) serverless ${serverless(500 * 86_400, 0.2, 0.5):.0f} servers ${servers(1000, 0.2):.0f}")
# (b) serverless $2424 servers $280
# Trade-off: servers also need patching and scaling work, which has a cost not shown here.
```

```javascript
// Approach: compare monthly costs under stated price assumptions.
function serverless(requestsPerDay, seconds, gb) {
    const monthly = requestsPerDay * 30;
    return Math.round(monthly * seconds * gb * 0.0000167 + (monthly / 1e6) * 0.2);
}
const servers = (peakRps, seconds, slots = 50, minimum = 2, price = 70) =>
    Math.max(minimum, Math.ceil((peakRps * seconds) / slots)) * price;

console.log("(a) serverless $", serverless(100000, 0.2, 0.5), "servers $", servers(10, 0.2));
// (a) serverless $ 6 servers $ 140
console.log("(b) serverless $", serverless(500 * 86400, 0.2, 0.5), "servers $", servers(1000, 0.2));
// (b) serverless $ 2424 servers $ 280
// Trade-off: servers also need patching and scaling work, which has a cost not shown here.
```

<a id="31-security-multitenancy"></a>

## 31. Security Boundaries & Multi-Tenancy

### Theory

- **Default** `Deny, then allow` <!-- great -->
- **Every Hop** `Authenticate + authorise` <!-- good -->
- **Tenant Id From** `Token, never the body` <!-- great -->
- **Classic Leak** `Missing tenant filter` <!-- bad -->

Security in HLD means deciding **where trust ends**. Every arrow that crosses such a border needs an answer to: who is calling, what may they do, and what happens if this part is taken over? **Multi-tenancy** adds one more: how do we make sure that one customer never sees or slows down another?

1. **Authentication** proves who you are. **Authorisation** decides what you may do. The first happens once at the edge, the second on every access to data.
2. **Do not trust the network.** Being inside the private network is no proof. Services identify each other, typically with mutual TLS.
3. **Least privilege.** The thumbnail worker can read one bucket and write another, and nothing else. When it is broken into, that is all the attacker gets.
4. **Encrypt in transit and at rest,** and keep keys in a key service. With **envelope encryption**, each object has its own data key, which is itself encrypted by a master key that never leaves the service.
5. **Collect less.** Data that you never stored cannot leak. Set a deletion date for everything personal.
6. **Record who did what.** Audit logs are append-only and stored where the audited system cannot change them.

#### Tenant Isolation Models

1. **Shared tables** with a `tenant_id` column: cheapest, and relies on every query being right. Enforce it in one place, such as row-level security.
2. **Database or schema per tenant:** stronger separation, more to operate; fine for hundreds of tenants.
3. **Full stack per tenant:** strongest and most expensive; for regulated or very large customers.
4. **Mix them:** small customers share, large ones get their own.

```text
Example 1: Trust borders in a simple system

  Internet  ||  Edge: TLS, WAF, rate limit, token check
            ||      |
            ||  Services: check permission for THIS object, service identity
            ||      |
            ||  Data: row-level security, encryption, least-privilege accounts
```

> **Analogy** 🎬
>
> **Picture it — an office building**
>
> Reception checks your ID (authentication). Your badge opens only your floor (authorisation). Several companies rent floors (tenants): they share lifts, but the lift does not open on someone else's floor by accident. And the cleaner has keys to the bins and not to the safe.

> **Interactive animation:** `hld-tenant-leak`

#### When to Use It & How to Approach Problems with It

1. **Mark each arrow that crosses a trust border** and write authentication, authorisation and limits next to it.
2. **Ask for every service: what can an attacker do with its credentials?** Reduce that.
3. **Choose the tenant model by contract and size,** and write a test that tries to read another tenant's data.

```python
import base64, hashlib, hmac, json


def sign(claims, secret=b"demo-only"):
    body = base64.urlsafe_b64encode(json.dumps(claims).encode()).decode()
    return body + "." + hmac.new(secret, body.encode(), hashlib.sha256).hexdigest()


def verify(token, now, secret=b"demo-only"):
    body, _, mac = token.partition(".")
    if not hmac.compare_digest(mac, hmac.new(secret, body.encode(), hashlib.sha256).hexdigest()):
        return "invalid signature"
    claims = json.loads(base64.urlsafe_b64decode(body))
    return claims if claims["exp"] > now else "expired"


token = sign({"sub": "u7", "tenant": "acme", "exp": 1000})
print(verify(token, now=900))  # {'sub': 'u7', 'tenant': 'acme', 'exp': 1000}
print(verify(token, now=1001), "|", verify("x" + token, now=900))  # expired | invalid signature
```

- **Strength — Borders limit damage.** One compromised service does not mean that all data is lost.
- **Weakness — Signed tokens cannot be recalled easily.** Keep lifetimes to minutes and use refresh tokens for the rest.
- **Weakness — Shared infrastructure means shared limits.** Without quotas per tenant, one busy customer slows down everybody.

> **Warning**
>
> The most common serious API flaw is an object-level one: `GET /invoices/124` returns an invoice of someone else, because the code checked that you are logged in, not that the invoice is yours.

### Questions

1. Make it impossible to forget the tenant filter

```text
Shared tables. 300 queries in the code base. One new query lacks "WHERE tenant_id = ?".
```

#### 1. Rely on Every Developer **One mistake leaks data**

Each query is a new opportunity to forget. Code reviews catch most mistakes, and "most" is not good enough here.

```python
# Approach 1: the filter is the caller's responsibility.
invoices = [{"id": 1, "tenant": "acme", "total": 50}, {"id": 2, "tenant": "globex", "total": 990}]


def big_invoices(minimum):                     # someone forgot the tenant
    return [r for r in invoices if r["total"] >= minimum]


print("acme sees:", big_invoices(10))
# acme sees: [{'id': 1, 'tenant': 'acme', 'total': 50}, {'id': 2, 'tenant': 'globex', 'total': 990}]
# Trade-off: flexible, and one forgotten condition is a reportable data breach.
```

```javascript
// Approach 1: the filter is the caller's responsibility.
const invoices = [{ id: 1, tenant: "acme", total: 50 }, { id: 2, tenant: "globex", total: 990 }];
const bigInvoices = (minimum) => invoices.filter((r) => r.total >= minimum); // someone forgot the tenant

console.log("acme sees:", bigInvoices(10));
// acme sees: [
//   { id: 1, tenant: 'acme', total: 50 },
//   { id: 2, tenant: 'globex', total: 990 }
// ]
// Trade-off: flexible, and one forgotten condition is a reportable data breach.
```

#### 2. Enforce It Below the Query **The safe path is the only path**

Bind the tenant once, when the request arrives, from the verified token. All data access goes through an object that adds the filter itself. In PostgreSQL, row-level security does this inside the database, so even a hand-written query is covered. If no tenant is set, return nothing.

```python
# Approach 2: a tenant-scoped handle; there is no unscoped way in.
class TenantDB:
    def __init__(self, rows, tenant):
        if not tenant:
            raise PermissionError("no tenant in request context")
        self.__rows, self.__tenant = rows, tenant

    def query(self, predicate):
        return [r for r in self.__rows if r["tenant"] == self.__tenant and predicate(r)]


invoices = [{"id": 1, "tenant": "acme", "total": 50}, {"id": 2, "tenant": "globex", "total": 990}]
db = TenantDB(invoices, tenant="acme")              # taken from the verified token
print("acme sees:", db.query(lambda r: r["total"] >= 10))
# acme sees: [{'id': 1, 'tenant': 'acme', 'total': 50}]
try:
    TenantDB(invoices, tenant=None)
except PermissionError as e:
    print("refused:", e)  # refused: no tenant in request context
# PostgreSQL: CREATE POLICY t ON invoices USING (tenant = current_setting('app.tenant'));
# Trade-off: reports across tenants need a separate, audited path.
```

```javascript
// Approach 2: a tenant-scoped handle; there is no unscoped way in.
class TenantDB {
    #rows;
    #tenant;
    constructor(rows, tenant) {
        if (!tenant) throw new Error("no tenant in request context");
        this.#rows = rows;
        this.#tenant = tenant;
    }
    query(predicate) { return this.#rows.filter((r) => r.tenant === this.#tenant && predicate(r)); }
}

const invoices = [{ id: 1, tenant: "acme", total: 50 }, { id: 2, tenant: "globex", total: 990 }];
const db = new TenantDB(invoices, "acme"); // taken from the verified token
console.log("acme sees:", db.query((r) => r.total >= 10));
// acme sees: [ { id: 1, tenant: 'acme', total: 50 } ]
try { new TenantDB(invoices, null); } catch (e) { console.log("refused:", e.message); }
// refused: no tenant in request context
// Trade-off: reports across tenants need a separate, audited path.
```

2. One tenant's import job slows down everyone else

```text
Shared workers process jobs first in, first out.
Tenant "big" submits 1,000 jobs, then "small" submits 2. When do small's jobs run?
```

#### 1. One Queue, First In First Out **Position 1,001**

The queue is fair to *jobs* and unfair to *tenants*. This is the **noisy neighbour** problem.

```python
# Approach 1: one shared FIFO queue.
queue = ["big"] * 1000 + ["small"] * 2
print("small's first job runs at position", queue.index("small") + 1)
# small's first job runs at position 1001
# Trade-off: simplest; fine when all tenants belong to the same company.
```

```javascript
// Approach 1: one shared FIFO queue.
const queue = [...Array(1000).fill("big"), "small", "small"];
console.log("small's first job runs at position", queue.indexOf("small") + 1);
// small's first job runs at position 1001
// Trade-off: simplest; fine when all tenants belong to the same company.
```

#### 2. Fair Queueing per Tenant **Position 2**

Keep one queue per tenant and serve them in turn. A tenant with many jobs waits for itself and not at the cost of others. Weights can give paying customers more turns. Idle capacity is still used fully.

```python
# Approach 2: round robin over per-tenant queues.
from collections import OrderedDict, deque


def fair_order(jobs):
    queues = OrderedDict()
    for tenant in jobs:
        queues.setdefault(tenant, deque()).append(tenant)
    order = []
    while queues:
        for tenant in list(queues):
            order.append(queues[tenant].popleft())
            if not queues[tenant]:
                del queues[tenant]
    return order


order = fair_order(["big"] * 1000 + ["small"] * 2)
print("small's jobs run at positions", [i + 1 for i, t in enumerate(order) if t == "small"])
# small's jobs run at positions [2, 4]
print("all jobs done:", len(order))  # all jobs done: 1002
# Trade-off: more queues to manage; a long-running single job still needs a time limit.
```

```javascript
// Approach 2: round robin over per-tenant queues.
function fairOrder(jobs) {
    const queues = new Map();
    for (const t of jobs) queues.set(t, [...(queues.get(t) ?? []), t]);
    const order = [];
    while (queues.size) {
        for (const [tenant, q] of [...queues]) {
            order.push(q.pop());
            if (!q.length) queues.delete(tenant);
        }
    }
    return order;
}

const order = fairOrder([...Array(1000).fill("big"), "small", "small"]);
console.log("small's jobs run at positions", order.flatMap((t, i) => (t === "small" ? [i + 1] : [])));
// small's jobs run at positions [ 2, 4 ]
// Trade-off: more queues to manage; a long-running single job still needs a time limit.
```

> **Interactive animation:** `q-fair-queue`

3. How do you delete one customer's data from everywhere, including backups?

```text
Personal data sits in databases, object storage, 90 daily backups and an event log.
Rewriting old backups is not practical.
```

#### 1. Crypto-Shredding **Delete one key**

Encrypt each customer's data with that customer's own key, everywhere. To forget the customer, destroy the key. All copies, including the old backups, become unreadable at once. The toy cipher below only shows the idea; use a real one such as AES-GCM.

```python
# Approach: one key per customer; deleting the key makes every copy unreadable.
import hashlib


def xor(data, key):   # toy cipher for illustration only
    stream = hashlib.sha256(key).digest() * (len(data) // 32 + 1)
    return bytes(a ^ b for a, b in zip(data, stream))


keys = {"ana": b"key-ana", "bob": b"key-bob"}
database = {c: xor(f"{c}@example.com".encode(), k) for c, k in keys.items()}
backup = dict(database)


def read(store, customer):
    key = keys.get(customer)
    return xor(store[customer], key).decode() if key else "unreadable"


print(read(backup, "ana"), "|", read(backup, "bob"))  # ana@example.com | bob@example.com
del keys["ana"]
print(read(backup, "ana"), "|", read(backup, "bob"))  # unreadable | bob@example.com
# Trade-off: the key store becomes critical, and its own backups must forget keys in time.
```

```javascript
// Approach: one key per customer; deleting the key makes every copy unreadable.
const { createHash } = require("crypto");

function xor(data, key) { // toy cipher for illustration only
    const stream = createHash("sha256").update(key).digest();
    return Buffer.from(data.map((b, i) => b ^ stream[i % 32]));
}

const keys = new Map([["ana", "key-ana"], ["bob", "key-bob"]]);
const database = {};
for (const [c, k] of keys) database[c] = xor(Buffer.from(`${c}@example.com`), k);
const backup = { ...database };
const read = (store, c) => (keys.has(c) ? xor(store[c], keys.get(c)).toString() : "unreadable");

console.log(read(backup, "ana"), "|", read(backup, "bob"));  // ana@example.com | bob@example.com
keys.delete("ana");
console.log(read(backup, "ana"), "|", read(backup, "bob"));  // unreadable | bob@example.com
// Trade-off: the key store becomes critical, and its own backups must forget keys in time.
```

<a id="32-safe-evolution"></a>

## 32. Safe Evolution: Rollouts, Migrations & Compatibility

### Theory

- **Most Outages Start With** `A change` <!-- bad -->
- **Rule** `Old and new run together` <!-- great -->
- **Schema Change** `Expand -> migrate -> contract` <!-- great -->
- **Rollback** `Must stay possible` <!-- good -->

A system that serves users is changed while it runs. During every deployment, old and new versions exist at the same time, talk to the same database and read each other's messages. Safe evolution means that each step works with the step before it *and* the step after it.

1. **Backward compatible:** new code can read old data. **Forward compatible:** old code can read new data, by ignoring fields it does not know. Rolling deployments and rollbacks need both.
2. **Separate deploying from releasing.** Ship code switched off, then turn it on with a **feature flag** for 1% of users. Turning it off takes seconds.
3. **Canary:** give the new version a small share of real traffic and compare its errors and latency with the old one *at the same moment*.
4. **Expand and contract** for schemas: add the new thing, write to both, copy old data, switch reads, and only later remove the old thing.
5. **Never combine a risky step with an irreversible one.** Dropping a column is always a separate change, weeks later.

#### Which Changes Are Safe?

- **Safe:** adding an optional field, a new table, a new endpoint, a new nullable column.
- **Unsafe in one step:** renaming or removing a field, changing a type or a unit, making a field required, giving an old name a new meaning.
- An unsafe change becomes safe when you split it into several safe ones.

```text
Example 1: Renaming users.name to users.full_name with zero downtime

  1. add full_name (nullable)                     old code: fine
  2. deploy: write both, read name                rollback: fine
  3. backfill full_name in small batches          rollback: fine
  4. deploy: read full_name, still write both     rollback: fine
  5. weeks later: stop writing name               last safe point
  6. drop name                                    no way back
```

> **Analogy** 🎬
>
> **Picture it — replacing a bridge in use**
>
> You do not blow up the old bridge and start building. You build the new one next to it, move one lane, watch, and move the rest. Only when nobody has used the old bridge for a month do you take it down.

> **Interactive animation:** `hld-expand-contract`

#### When to Use It & How to Approach Problems with It

1. **Write the steps of a migration as a list** and ask at each: "If we stop here for a week, does everything work? Can we go back one step?"
2. **Automate the stop.** Compare canary and baseline, and roll back without a person.
3. **Limit concurrent changes.** Two rollouts at once make each other's results unreadable.

```python
def read_v2(message):
    """New reader: tolerates old messages and ignores unknown fields."""
    name = message.get("full_name") or message.get("name", "unknown")
    return {"name": name, "tier": message.get("tier", "free")}


print(read_v2({"name": "Asha"}))  # {'name': 'Asha', 'tier': 'free'}
print(read_v2({"full_name": "Asha K", "tier": "pro", "field_from_v3": 1}))
# {'name': 'Asha K', 'tier': 'pro'}
```

- **Strength — Small steps, small problems.** Each change affects few users and can be undone.
- **Weakness — Takes longer.** One rename becomes six steps over several weeks.
- **Weakness — Leftovers.** Old flags and double writes must be removed, or the code fills up with dead paths. Give each an owner and a date.

> **Warning**
>
> "We can always roll back" is only true if the old version understands data written by the new one. Test the rollback, not just the deployment.

### Questions

1. Change a unit from euros to cents without a broken moment

```text
Field "amount" holds euros. 3 producers and 5 consumers deploy at different times.
Goal: amounts in cents.
```

#### 1. Change the Meaning in Place **100x errors**

The type is still a number, so nothing crashes. An old consumer reads 1250 cents as 1,250 euros. Silent errors are the worst kind: there is no failing request to look at.

```python
# Approach 1: same field name, new meaning.
def old_consumer(msg):
    return f"charge {msg['amount']:.2f} EUR"


print(old_consumer({"amount": 12.50}))  # charge 12.50 EUR
print(old_consumer({"amount": 1250}), " <- sent by an updated producer")
# charge 1250.00 EUR  <- sent by an updated producer
# Trade-off: one deploy instead of three, if all eight services could switch in the same instant.
```

```javascript
// Approach 1: same field name, new meaning.
const oldConsumer = (msg) => `charge ${msg.amount.toFixed(2)} EUR`;

console.log(oldConsumer({ amount: 12.5 }));  // charge 12.50 EUR
console.log(oldConsumer({ amount: 1250 }), " <- sent by an updated producer");
// charge 1250.00 EUR  <- sent by an updated producer
// Trade-off: one deploy instead of three, if all eight services could switch in the same instant.
```

#### 2. New Field, Both Written, Then Retire **Every combination works**

Give the new meaning a new name. Producers send both. Consumers move over whenever they are ready, preferring the new field. When metrics show that nobody reads the old one, stop sending it. Check it with a matrix: every producer version against every consumer version.

```python
# Approach 2: test every pair of versions that can be live together.
producers = {
    "p1 old ": lambda eur: {"amount": eur},
    "p2 both": lambda eur: {"amount": eur, "amount_cents": round(eur * 100)},
    "p3 new ": lambda eur: {"amount_cents": round(eur * 100)},
}
consumers = {
    "c1 old": lambda m: round(m["amount"] * 100),
    "c2 new": lambda m: m["amount_cents"] if "amount_cents" in m else round(m["amount"] * 100),
}
for pn, produce in producers.items():
    row = []
    for cn, consume in consumers.items():
        try:
            row.append(f"{cn}: {'ok' if consume(produce(12.50)) == 1250 else 'WRONG'}")
        except KeyError:
            row.append(f"{cn}: BREAKS")
    print(pn, row)
    # p1 old  ['c1 old: ok', 'c2 new: ok']
    # p2 both ['c1 old: ok', 'c2 new: ok']
    # p3 new  ['c1 old: BREAKS', 'c2 new: ok']
# Rule read from the matrix: ship p3 only when no c1 is left.
```

```javascript
// Approach 2: test every pair of versions that can be live together.
const producers = {
    "p1 old ": (eur) => ({ amount: eur }),
    "p2 both": (eur) => ({ amount: eur, amountCents: Math.round(eur * 100) }),
    "p3 new ": (eur) => ({ amountCents: Math.round(eur * 100) }),
};
const consumers = {
    "c1 old": (m) => Math.round(m.amount * 100),
    "c2 new": (m) => m.amountCents ?? Math.round(m.amount * 100),
};
for (const [pn, produce] of Object.entries(producers)) {
    const row = Object.entries(consumers).map(([cn, consume]) =>
        `${cn}: ${consume(produce(12.5)) === 1250 ? "ok" : "BREAKS"}`);
    console.log(pn, row);
    // p1 old  [ 'c1 old: ok', 'c2 new: ok' ]
    // p2 both [ 'c1 old: ok', 'c2 new: ok' ]
    // p3 new  [ 'c1 old: BREAKS', 'c2 new: ok' ]
}
// Rule read from the matrix: ship p3 only when no c1 is left.
```

2. Decide automatically whether a canary is healthy

```text
Baseline: 99,000 requests, 99 errors. Canary: 1,000 requests, 4 errors.
Is 0.4% against 0.1% a real difference or bad luck?
```

#### 1. Compare With a Statistical Test **Significant or noise?**

With few requests, ratios jump around. Ask how likely such a gap would be if both versions were equally good. The z-score measures the gap in units of expected noise; beyond about 3, chance is an unlikely explanation. If the result is unclear, wait for more traffic rather than guess.

```python
# Approach: two-proportion z-test between canary and baseline.
from math import sqrt


def z_score(err_a, n_a, err_b, n_b):
    pooled = (err_a + err_b) / (n_a + n_b)
    noise = sqrt(pooled * (1 - pooled) * (1 / n_a + 1 / n_b))
    return (err_b / n_b - err_a / n_a) / noise


def verdict(z, limit=3):
    return "roll back" if z > limit else "keep going"


for errors, n in ((4, 1_000), (2, 1_000), (40, 10_000)):
    z = z_score(99, 99_000, errors, n)
    print(f"{errors}/{n}: z = {z:.1f} -> {verdict(z)}")
    # 4/1000: z = 2.9 -> keep going
    # 2/1000: z = 1.0 -> keep going
    # 40/10000: z = 8.0 -> roll back
# Trade-off: with very few errors the test is rough; also set a minimum number of requests.
```

```javascript
// Approach: two-proportion z-test between canary and baseline.
function zScore(errA, nA, errB, nB) {
    const pooled = (errA + errB) / (nA + nB);
    const noise = Math.sqrt(pooled * (1 - pooled) * (1 / nA + 1 / nB));
    return (errB / nB - errA / nA) / noise;
}

for (const [errors, n] of [[4, 1000], [2, 1000], [40, 10000]]) {
    const z = zScore(99, 99000, errors, n);
    console.log(`${errors}/${n}: z = ${z.toFixed(1)} -> ${z > 3 ? "roll back" : "keep going"}`);
    // 4/1000: z = 2.9 -> keep going
    // 2/1000: z = 1.0 -> keep going
    // 40/10000: z = 8.0 -> roll back
}
// Trade-off: with very few errors the test is rough; also set a minimum number of requests.
```

3. Move 2 TB from one database to another while users keep writing

```text
Old store -> new store. No downtime, no lost writes, a way back at any time.
```

#### 1. Change Capture, Backfill, Compare, Switch **Reversible until the last step**

Order matters. Start capturing changes *before* copying, so nothing falls into the gap. During backfill, never overwrite a newer row: compare versions. Then read from both and compare (**shadow reads**) until differences reach zero. Switch reads, then writes, and keep replicating backwards for a while as the way back.

```python
# Approach: version-checked upserts make copy order irrelevant.
def upsert(store, key, version, value):
    if version > store.get(key, (0, None))[0]:
        store[key] = (version, value)


old = {f"k{i}": (1, f"v{i}") for i in range(5)}
new, changes = {}, []

snapshot = list(old.items())                 # the backfill reads an older snapshot...
old["k2"] = (2, "changed")                   # ...while users keep writing
changes.append(("k2", 2, "changed"))
old["k9"] = (1, "created")
changes.append(("k9", 1, "created"))

for key, version, value in changes:          # live changes may arrive first
    upsert(new, key, version, value)
for key, (version, value) in snapshot:       # the late backfill must not undo them
    upsert(new, key, version, value)

print("differences:", sum(old[k] != new.get(k) for k in old), "| k2 =", new["k2"])
# differences: 0 | k2 = (2, 'changed')
# Trade-off: needs a version or timestamp per row, and deletions need markers.
```

```javascript
// Approach: version-checked upserts make copy order irrelevant.
function upsert(store, key, version, value) {
    if (version > (store.get(key)?.version ?? 0)) store.set(key, { version, value });
}

const old = new Map(Array.from({ length: 5 }, (_, i) => [`k${i}`, { version: 1, value: `v${i}` }]));
const fresh = new Map();
const snapshot = [...old]; // the backfill reads an older snapshot...
const changes = [["k2", 2, "changed"], ["k9", 1, "created"]]; // ...while users keep writing
for (const [key, version, value] of changes) old.set(key, { version, value });

changes.forEach(([k, v, x]) => upsert(fresh, k, v, x)); // live changes may arrive first
snapshot.forEach(([k, r]) => upsert(fresh, k, r.version, r.value)); // must not undo them

const differences = [...old].filter(([k, r]) => fresh.get(k)?.value !== r.value).length;
console.log("differences:", differences, "| k2 =", fresh.get("k2"));
// differences: 0 | k2 = { version: 2, value: 'changed' }
// Trade-off: needs a version or timestamp per row, and deletions need markers.
```

> **Interactive animation:** `q-live-migration`

<a id="33-capacity-cost"></a>

## 33. Capacity Planning & Cost

### Theory

- **Think In** `Cost per user or request` <!-- great -->
- **Often Overlooked** `Data transfer` <!-- bad -->
- **Baseline** `Commit; peaks on demand` <!-- good -->
- **Biggest Lever** `Delete and right-size` <!-- great -->

Cost is a non-functional requirement like latency. A design that works and costs more than it earns has failed. **Capacity planning** makes sure that resources are there before the load, and **cost design** makes sure that you do not pay for much more than you need.

1. **Use unit cost.** Total spending rises with success. *Cost per thousand requests* or *per active user* shows whether the design is improving.
2. **Know the four big items:** compute, storage, data transfer and managed services. In media products, transfer out to the internet often dominates.
3. **Transfer has direction.** Incoming is usually free; between zones, between regions and to the internet usually is not. A chatty service that crosses zones pays on each call.
4. **Match the purchase to the shape.** Commit in advance for the steady base, on demand for daily peaks, and discounted interruptible machines for work that may be stopped.
5. **Storage cost is storage x time x copies.** Lifecycle rules, compression and shorter retention beat clever engineering.
6. **Plan with a lead time.** Compute when you reach 60 to 70% of a limit and start before that. Quotas and hardware take weeks.

#### Cheaper Without Being Worse

1. Turn off what nobody uses. It is the least exciting and most effective action.
2. Reduce oversized machines; aim for 50 to 60% busy at peak.
3. Cache at the edge to cut transfer.
4. Batch small writes and compress before sending.
5. Move old data to cold storage automatically.
6. Accept slower answers where nobody waits: run batch jobs at night on interruptible machines.

```text
Example 1: Unit cost tells the truth

  month   bill      active users   per 1,000 users
  Jan     $10,000   1.0 M          $10.0
  Jun     $18,000   2.4 M          $ 7.5    <- the bill grew, the design got better
  Dec     $30,000   2.5 M          $12.0    <- now something is wrong
```

> **Analogy** 🎬
>
> **Picture it — running a minibus service**
>
> You own enough buses for the everyday passengers (committed), hire extra ones for the Monday morning rush (on demand), and send parcels in whatever empty seat happens to be free (interruptible). Judge the business by cost per passenger and not by the total fuel bill.

> **Interactive animation:** `hld-purchase-mix`

#### When to Use It & How to Approach Problems with It

1. **Estimate the monthly cost of each design option,** even roughly. It often decides between two that are technically equal.
2. **Ask what a tenfold increase does** to each item. Linear is fine; faster than linear needs a redesign.
3. **Tag every resource with an owner.** Costs without an owner only go up.

```python
def months_until(current, limit, growth_per_month, threshold=0.7):
    months = 0
    while current < limit * threshold:
        current *= 1 + growth_per_month
        months += 1
    return months


print("70% of the disk reached in", months_until(2.0, 8.0, 0.10), "months")
# 70% of the disk reached in 11 months
print("at 20% growth:", months_until(2.0, 8.0, 0.20), "months")  # at 20% growth: 6 months
```

- **Strength — Forces clear thinking.** A price tag exposes unnecessary components quickly.
- **Weakness — Extreme efficiency removes slack.** The cheapest system has no headroom for failure. Decide consciously how much safety you buy.
- **Weakness — Engineers cost money as well.** Two weeks of work to save $50 a month is a loss.

> **Tip**
>
> In a design review or interview, one sentence is enough: "The expensive part will be egress, about 9 petabytes a month, so the CDN hit rate is the number I would watch."

### Questions

1. Which part of a video product costs the most?

```text
1M viewers a day x 1 GB each. Catalogue 500 TB. 200 servers.
Assumed prices: CDN $0.02/GB, storage $0.02/GB-month, server $100/month.
```

#### 1. Put Every Item in the Same Unit **CDN is 95% of the bill**

Convert everything to dollars per month and sort. The result decides where engineering time goes: a 10% better video codec saves more than removing *all* servers. The prices are assumptions; the ranking is stable over a wide range of them.

```python
# Approach: monthly cost by item, largest first. Prices are assumptions.
items = {
    "CDN transfer": 1_000_000 * 1 * 30 * 0.02,
    "storage": 500_000 * 0.02,
    "servers": 200 * 100,
}
total = sum(items.values())
for name, cost in sorted(items.items(), key=lambda x: -x[1]):
    print(f"{name:13} ${cost:>9,.0f}  {cost / total:.0%}")
    # CDN transfer  $  600,000  95%
    # servers       $   20,000  3%
    # storage       $   10,000  2%
print(f"10% better codec saves ${items['CDN transfer'] * 0.1:,.0f}/month")
# 10% better codec saves $60,000/month
# Trade-off: better codecs need more encoding compute; still tiny in comparison.
```

```javascript
// Approach: monthly cost by item, largest first. Prices are assumptions.
const items = {
    "CDN transfer": 1e6 * 1 * 30 * 0.02,
    storage: 500000 * 0.02,
    servers: 200 * 100,
};
const total = Object.values(items).reduce((a, b) => a + b, 0);
for (const [name, cost] of Object.entries(items).sort((a, b) => b[1] - a[1])) {
    console.log(name.padEnd(13), `$${cost.toLocaleString("en-US")}`, `${Math.round((cost / total) * 100)}%`);
    // CDN transfer  $600,000 95%
    // servers       $20,000 3%
    // storage       $10,000 2%
}
// Trade-off: better codecs need more encoding compute; still tiny in comparison.
```

2. How much capacity should you commit to?

```text
Daily load: 40 servers at night (12 h), 100 by day (12 h).
On demand: $1 per server-hour. Committed: $0.60 per hour, paid around the clock.
```

#### 1. Commit up to the Break-Even Usage **40 servers**

A committed server pays off if it is busy more than `0.60 / 1.00 = 60%` of the time. Look at each layer of the load curve: servers 1 to 40 run 100% of the time, servers 41 to 100 only 50%. So commit exactly the first layer.

```python
# Approach: evaluate every commitment level against the load curve.
load = [40] * 12 + [100] * 12


def daily_cost(committed, on_demand=1.0, committed_price=0.6):
    extra = sum(max(0, need - committed) for need in load)
    return committed * committed_price * 24 + extra * on_demand


for c in (0, 40, 70, 100):
    print(f"commit {c:3}: ${daily_cost(c):,.0f}/day")
    # commit   0: $1,680/day
    # commit  40: $1,296/day
    # commit  70: $1,368/day
    # commit 100: $1,440/day
print("best level:", min(range(101), key=daily_cost))  # best level: 40
# Trade-off: a commitment lasts one to three years; commit below the best level if load may fall.
```

```javascript
// Approach: evaluate every commitment level against the load curve.
const load = [...Array(12).fill(40), ...Array(12).fill(100)];
const dailyCost = (committed, onDemand = 1, committedPrice = 0.6) =>
    committed * committedPrice * 24 + load.reduce((s, need) => s + Math.max(0, need - committed), 0) * onDemand;

for (const c of [0, 40, 70, 100]) console.log(`commit ${c}: $${dailyCost(c).toFixed(0)}/day`);
// commit 0: $1680/day
// commit 40: $1296/day
// commit 70: $1368/day
// commit 100: $1440/day
const levels = Array.from({ length: 101 }, (_, c) => c);
console.log("best level:", levels.reduce((best, c) => (dailyCost(c) < dailyCost(best) ? c : best)));
// best level: 40
// Trade-off: a commitment lasts one to three years; commit below the best level if load may fall.
```

3. Cut the log storage bill by 90%

```text
10 TB of logs per day, everything kept 365 days in hot storage at $0.10/GB-month.
Searches almost always look at the last 7 days. Compliance needs 1 year.
```

#### 1. Tier by Age and Compress **97% cheaper**

Match storage class to how data is *used*. Seven days stay hot and searchable. The rest is compressed (logs shrink about ten times) and moved to cheap object storage, where a search takes minutes. That is fine for something done twice a year.

```python
# Approach: price every tier separately. Prices per GB-month are assumptions.
GB_PER_DAY = 10_000


def monthly(days, price, compression=1):
    return GB_PER_DAY * days / compression * price


before = monthly(365, 0.10)
after = monthly(7, 0.10) + monthly(358, 0.01, compression=10)
print(f"before ${before:,.0f}/month, after ${after:,.0f}/month, saved {1 - after / before:.0%}")
# before $365,000/month, after $10,580/month, saved 97%
# Next lever: drop debug logs at the source; bytes never written cost nothing.
```

```javascript
// Approach: price every tier separately. Prices per GB-month are assumptions.
const GB_PER_DAY = 10000;
const monthly = (days, price, compression = 1) => ((GB_PER_DAY * days) / compression) * price;

const before = monthly(365, 0.1);
const after = monthly(7, 0.1) + monthly(358, 0.01, 10);
console.log(`before $${before}/month, after $${after}/month, saved ${Math.round((1 - after / before) * 100)}%`);
// before $365000/month, after $10580/month, saved 97%
// Next lever: drop debug logs at the source; bytes never written cost nothing.
```

> **Interactive animation:** `q-log-tiers`

<a id="unit-6"></a>

## Unit 6 — Case Studies: Fan-out, Real-Time & Media

Seven complete designs in which one action reaches many people or a large file reaches many devices. Each follows the same path: requirements, numbers, API and data, simple design, bottleneck, better design, failure modes.

---

<a id="34-design-rate-limiter"></a>

## 34. Case Study: Distributed Rate Limiter

### Theory

- **Added Latency** `< 2 ms` <!-- great -->
- **State** `~50 bytes per client` <!-- great -->
- **Atomic Step** `Read + decide + write` <!-- good -->
- **If It Fails** `Usually let traffic in` <!-- ok -->

A rate limiter decides, for each request, whether this client may continue: "100 requests per minute per API key". The rule is easy on one server. It becomes a design problem when many gateways must share one count without slowing down every request.

#### Requirements

1. **Functional:** limit by user, API key or IP address; different rules per endpoint; tell the client when to try again.
2. **Non-functional:** under 2 ms extra, works across all gateways, slightly wrong is acceptable, and its failure must not take the site down.
3. **Out of scope:** stopping a large network attack. That happens earlier, at the CDN.

#### Estimates

1. 1 million requests per second at the peak, 10 million active clients.
2. Each counter needs about 50 bytes: `10M x 50 B = 500 MB`. Memory is not the problem.
3. One Redis node handles roughly 100,000 operations per second, so throughput is: 1M checks need 10 or more shards.

#### API and Data

1. `allow(client, rule) -> {allowed, remaining, retry_after}`, called by the gateway.
2. A rejected call answers `429 Too Many Requests` with a `Retry-After` header.
3. Stored per client and rule: tokens left and the time of the last update, deleted automatically when idle.

#### From Simple to Good

1. **Baseline:** a counter in each gateway. No network, but with 20 gateways a client may get 20 times the limit.
2. **Shared counter in Redis:** correct, if reading, deciding and writing happen as *one atomic step* (a Lua script). Otherwise two gateways both read "1 left".
3. **Bottleneck:** one network call per request and hot keys for large clients.
4. **Improvement:** each gateway takes small *batches* of tokens and spends them locally. Far fewer calls, at the price of slight inaccuracy.

```text
Example 1: The final design

  client -> [gateway: local batch of tokens] -> service
                  |  only when the batch is empty
                  v
            [Redis shard for this client]  <- atomic script: refill, take
                  ^
            [rules service] -- rules pushed to the gateways, kept in memory
```

> **Analogy** 🎬
>
> **Picture it — a shared mobile data plan**
>
> A family shares 100 GB a month. Asking the provider before each web page would be exact and annoying. So each phone takes 1 GB at a time and only asks for more when that is used up. At the end of the month the total can be off by a little, and nobody waited.

> **Interactive animation:** `hld-token-batch`

#### When to Use It & How to Approach Problems with It

1. **Recognise the shape:** a tiny piece of shared state, updated on every request, where speed beats precision.
2. **Ask first what the limit is for.** Protecting the server, fairness, or billing? Billing needs exact counts and a different design.
3. **Decide what happens when the store is down.** Login attempts: refuse. Normal API calls: allow, with a rough local limit.

```python
def redis_calls(rps, batch_size):
    return rps // batch_size


def worst_overshoot(gateways, batch_size):
    return gateways * batch_size


for batch in (1, 10, 100):
    print(f"batch {batch:3}: {redis_calls(1_000_000, batch):>9,} calls/s,"
          f" up to {worst_overshoot(20, batch):>5,} tokens parked in gateways")
          # batch   1: 1,000,000 calls/s, up to    20 tokens parked in gateways
          # batch  10:   100,000 calls/s, up to   200 tokens parked in gateways
          # batch 100:    10,000 calls/s, up to 2,000 tokens parked in gateways
```

- **Strength — Protects everything behind it.** Buggy scripts and greedy clients are stopped before they cost anything.
- **Weakness — One more dependency on the hot path.** A slow limiter makes the entire site slow. Give it a 5 ms timeout.
- **Weakness — Fixed limits ignore the real load.** Combine with load shedding, which looks at the server's state.

> **Interview**
>
> Name the algorithm, but spend your time on the distributed part: atomicity, latency, hot keys, and what happens if Redis is unreachable. That is where the discussion becomes interesting.

### Questions

1. Two gateways let 101 requests through a limit of 100. Find the race.

```text
Each gateway runs:  n = GET key;  if n < 100: SET key n+1; allow
Both run it at the same moment while the count is 99.
```

#### 1. Read, Then Write **Lost update**

Interleave the two sequences by hand. Both read 99, both decide "allowed", both write 100. The counter even looks correct afterwards.

```python
# Approach 1: the decision uses a value that is already old.
store = {"key": 99}


def gateway():
    n = store["key"]            # step 1: read
    yield
    if n < 100:                 # step 2: decide and write
        store["key"] = n + 1
        yield "allowed"
    else:
        yield "rejected"


a, b = gateway(), gateway()
next(a), next(b)                # both have read 99
print(next(a), next(b), "| stored:", store["key"])  # allowed allowed | stored: 100
# Trade-off: none; the window is small, but at high traffic it is hit constantly.
```

```javascript
// Approach 1: the decision uses a value that is already old.
const store = { key: 99 };

function* gateway() {
    const n = store.key; // step 1: read
    yield;
    if (n < 100) {       // step 2: decide and write
        store.key = n + 1;
        yield "allowed";
    } else yield "rejected";
}

const a = gateway(), b = gateway();
a.next(); b.next(); // both have read 99
console.log(a.next().value, b.next().value, "| stored:", store.key);  // allowed allowed | stored: 100
// Trade-off: none; the window is small, but at high traffic it is hit constantly.
```

#### 2. One Atomic Script **Exact**

Move the whole decision into the store. Redis runs a Lua script without anything else in between, so refill, check and take become one step. Use a token bucket: only two numbers per client, and short bursts are allowed on purpose.

```python
# Approach 2: the store executes refill + check + take as one indivisible step.
def take(store, key, now, rate, burst, cost=1):
    tokens, last = store.get(key, (burst, now))
    tokens = min(burst, tokens + (now - last) * rate)
    allowed = tokens >= cost
    store[key] = (tokens - cost if allowed else tokens, now)
    retry_after = 0 if allowed else (cost - tokens) / rate
    return allowed, round(retry_after, 2)


store = {}
results = [take(store, "k1", now=0.0, rate=2, burst=3) for _ in range(4)]
print(results)  # [(True, 0), (True, 0), (True, 0), (False, 0.5)]
print("after 0.5 s:", take(store, "k1", now=0.5, rate=2, burst=3))  # after 0.5 s: (True, 0)
# Trade-off: one round trip per request; use the store's clock, not the gateways' clocks.
```

```javascript
// Approach 2: the store executes refill + check + take as one indivisible step.
function take(store, key, { now, rate, burst, cost = 1 }) {
    let [tokens, last] = store.get(key) ?? [burst, now];
    tokens = Math.min(burst, tokens + (now - last) * rate);
    const allowed = tokens >= cost;
    store.set(key, [allowed ? tokens - cost : tokens, now]);
    return { allowed, retryAfter: allowed ? 0 : (cost - tokens) / rate };
}

const store = new Map();
for (let i = 0; i < 4; i++) console.log(take(store, "k1", { now: 0, rate: 2, burst: 3 }));
// { allowed: true, retryAfter: 0 }
// { allowed: true, retryAfter: 0 }
// { allowed: true, retryAfter: 0 }
// { allowed: false, retryAfter: 0.5 }
console.log("after 0.5 s:", take(store, "k1", { now: 0.5, rate: 2, burst: 3 }));
// after 0.5 s: { allowed: true, retryAfter: 0 }
// Trade-off: one round trip per request; use the store's clock, not the gateways' clocks.
```

> **Interactive animation:** `q-limiter-race`

2. Redis becomes unreachable. What does the gateway do?

```text
All 20 gateways lose the store. Normal traffic 50,000 rps.
Options: block all, allow all, or something in between.
```

#### 1. Fail Open With a Local Fallback **Site up, still protected**

Blocking everything turns a small failure into a full outage. Allowing everything removes the protection when you may need it most. So fall back to a local limit of `global limit / number of gateways`, and use a short timeout so that waiting for Redis does not become the outage.

```python
# Approach: strict timeout, then a rough local limit; sensitive routes fail closed.
def decide(route, store_up, local_count, limit=100, gateways=20):
    if store_up:
        return "ask Redis"
    if route == "/login":
        return "reject (fail closed)"
    local_limit = limit // gateways
    return "allow (local)" if local_count < local_limit else "reject (local limit)"


print(decide("/search", True, 0))  # ask Redis
print(decide("/search", False, 2))  # allow (local)
print(decide("/search", False, 5))  # reject (local limit)
print(decide("/login", False, 0))  # reject (fail closed)
# Trade-off: with uneven balancing the local limit is unfair to some clients for a while.
```

```javascript
// Approach: strict timeout, then a rough local limit; sensitive routes fail closed.
function decide(route, storeUp, localCount, limit = 100, gateways = 20) {
    if (storeUp) return "ask Redis";
    if (route === "/login") return "reject (fail closed)";
    return localCount < Math.floor(limit / gateways) ? "allow (local)" : "reject (local limit)";
}

console.log(decide("/search", true, 0));  // ask Redis
console.log(decide("/search", false, 2));  // allow (local)
console.log(decide("/search", false, 5));  // reject (local limit)
console.log(decide("/login", false, 0));  // reject (fail closed)
// Trade-off: with uneven balancing the local limit is unfair to some clients for a while.
```

3. One customer sends 200,000 requests per second. Their key overloads one shard.

```text
A Redis shard handles about 100,000 ops/s. All requests of this client hit one key.
```

#### 1. Take Tokens in Batches **About 100x fewer store calls**

Sharding does not help, because one key lives on one shard. Reduce the calls instead: a gateway takes 100 tokens at once and spends them locally. Give batches a short lifetime, so tokens parked in a quiet gateway return to use.

```python
# Approach: gateways hold small leases of tokens; the store sees one call per batch.
class Gateway:
    def __init__(self, store, batch):
        self.store, self.batch, self.local = store, batch, 0
        self.empty = False                    # remembered until the next refill

    def allow(self):
        if self.empty:
            return False
        if self.local == 0:
            self.store["calls"] += 1
            self.local = min(self.batch, self.store["tokens"])
            self.store["tokens"] -= self.local
        if self.local == 0:
            self.empty = True
            return False
        self.local -= 1
        return True


for batch in (1, 100):
    store = {"tokens": 150_000, "calls": 0}
    gateways = [Gateway(store, batch) for _ in range(20)]
    allowed = sum(gateways[i % 20].allow() for i in range(200_000))
    print(f"batch {batch:3}: allowed {allowed:,}, store calls {store['calls']:,}")
    # batch   1: allowed 150,000, store calls 150,020
    # batch 100: allowed 150,000, store calls 1,520
# Trade-off: tokens parked in a quiet gateway are unusable until their lease ends.
```

```javascript
// Approach: gateways hold small leases of tokens; the store sees one call per batch.
class Gateway {
    constructor(store, batch) { Object.assign(this, { store, batch, local: 0, empty: false }); }
    allow() {
        if (this.empty) return false; // remembered until the next refill
        if (this.local === 0) {
            this.store.calls++;
            this.local = Math.min(this.batch, this.store.tokens);
            this.store.tokens -= this.local;
        }
        if (this.local === 0) {
            this.empty = true;
            return false;
        }
        this.local--;
        return true;
    }
}

for (const batch of [1, 100]) {
    const store = { tokens: 150000, calls: 0 };
    const gateways = Array.from({ length: 20 }, () => new Gateway(store, batch));
    let allowed = 0;
    for (let i = 0; i < 200000; i++) if (gateways[i % 20].allow()) allowed++;
    console.log(`batch ${batch}: allowed ${allowed}, store calls ${store.calls}`);
    // batch 1: allowed 150000, store calls 150020
    // batch 100: allowed 150000, store calls 1520
}
// Trade-off: tokens parked in a quiet gateway are unusable until their lease ends.
```

<a id="35-design-news-feed"></a>

## 35. Case Study: News Feed

### Theory

- **Read : Write** `~100 : 1` <!-- good -->
- **Push** `Fast reads, costly writes` <!-- good -->
- **Pull** `Cheap writes, slow reads` <!-- ok -->
- **Winner** `Hybrid` <!-- great -->

A user opens the app and sees recent posts from everyone they follow. The whole design turns on one question: do we collect the posts **when somebody writes** (push, or *fan-out on write*) or **when somebody reads** (pull, or *fan-out on read*)?

#### Requirements

1. **Functional:** create a post; see a feed of followed people, newest or best first; scroll endlessly.
2. **Non-functional:** feed in under 200 ms at p99; a new post may take a few seconds to appear; always available, slightly old is fine.
3. **Ask:** how many people can one user follow, and how many followers can one user have? The second number breaks simple designs.

#### Estimates

1. 200 million daily users open the feed 10 times: `2 billion / 86,400 = 23,000` reads per second, about 70,000 at the peak.
2. Each writes 0.1 posts per day: `20M / 86,400 = 230` posts per second.
3. With 200 followers on average, push means `230 x 200 = 46,000` feed insertions per second. Fine.
4. One celebrity with 50 million followers: 50 million insertions for *one* post. Not fine.
5. Feed storage: `200M users x 500 post IDs x 8 B = 800 GB` of memory. Store IDs only.

#### API and Data

1. `POST /posts` and `GET /feed?cursor=...&limit=20`.
2. `posts(id, author, text, media, created)`, partitioned by post ID.
3. `follows(follower, followee)`, stored in both directions, because both questions are asked.
4. `feed:{user}`: a list of the newest 500 post IDs in Redis. It can always be rebuilt from the other two.

#### From Simple to Good

1. **Baseline (pull):** at read time, fetch recent posts of all 300 followed people, merge and sort. Correct and always fresh, but 300 lookups per read x 70,000 reads per second is 21 million lookups per second.
2. **Push:** on every post, a queue and workers insert its ID into each follower's list. Reading is one lookup.
3. **Bottleneck:** authors with millions of followers.
4. **Hybrid:** push for ordinary authors, pull for the few celebrities, and merge both at read time. Users who have been inactive for a month get no pushes; their feed is built when they return.

```text
Example 1: The hybrid

  write:  post -> [posts DB] -> [queue] -> [fan-out workers] -> feed:{follower}
                                               '-- author has > 100k followers? skip

  read:   feed:{me}  +  recent posts of celebrities I follow
          -> merge -> load post bodies from cache -> rank -> return 20
```

> **Analogy** 🎬
>
> **Picture it — letters and newspapers**
>
> A friend writes a letter to each of 200 people: delivered to the door, ready to read (push). A newspaper does not write 50 million letters. It prints one issue, and readers fetch it from the shop (pull). Your breakfast table holds both.

> **Interactive animation:** `hld-feed-fanout`

#### When to Use It & How to Approach Problems with It

1. **Recognise the shape:** many readers, few writers, and each reader's view combines many sources. Activity feeds, notification lists and dashboards look the same.
2. **Compare the two products:** reads x sources against writes x followers. The smaller one tells you when to do the work.
3. **Look for the outlier.** The average chooses the main design; the largest account forces the exception.

```python
def work_per_second(reads, following, writes, followers):
    return {"pull": reads * following, "push": writes * followers + reads}


print("average user:", work_per_second(70_000, 300, 230, 200))
# average user: {'pull': 21000000, 'push': 116000}
print("one celebrity post, push:", f"{50_000_000 / 100_000:.0f} s at 100k inserts/s")
# one celebrity post, push: 500 s at 100k inserts/s
```

- **Strength — Reads become one lookup.** Work is done once in the background, not for each scroll.
- **Weakness — Edits and deletions are awkward.** IDs are already in millions of lists. Filter out deleted posts at read time.
- **Weakness — Unfollow leaves traces.** Remove entries lazily, or filter while reading.

> **Tip**
>
> Storing IDs and not whole posts keeps the lists small, and an edited post is correct everywhere at once.

> **Interview**
>
> Do not present the hybrid at once. Show pull, calculate why it fails, show push, calculate the celebrity, and *then* combine them. The reasoning earns more than the result.

### Questions

1. Where is the border between push and pull?

```text
Followers per author: most have 200, some 50,000, a few 50 million.
Fan-out capacity: 500,000 insertions per second. Goal: a post arrives within 5 seconds.
```

#### 1. Derive the Threshold From the Delay Goal **About 100,000 followers**

A threshold of "celebrity" should not be a guess. One post may use a share of the workers, say 5%, so that others are not delayed: `500,000 x 5% x 5 s = 125,000` followers. Above that, pull. Then check the read side: how many pulled authors does a user follow? Usually fewer than 20, which is cheap and cached.

```python
# Approach: threshold = worker rate x allowed share x delay goal.
def push_threshold(inserts_per_s, share, goal_s):
    return int(inserts_per_s * share * goal_s)


threshold = push_threshold(500_000, 0.05, 5)
print("push up to", f"{threshold:,}", "followers")  # push up to 125,000 followers
for followers in (200, 50_000, 50_000_000):
    mode = "push" if followers <= threshold else "pull"
    print(f"{followers:>10,} followers: {mode}, push alone would take {followers / 25_000:,.1f} s")
    #        200 followers: push, push alone would take 0.0 s
    #     50,000 followers: push, push alone would take 2.0 s
    # 50,000,000 followers: pull, push alone would take 2,000.0 s
# Trade-off: a lower threshold means less write work and more merging per read.
```

```javascript
// Approach: threshold = worker rate x allowed share x delay goal.
const pushThreshold = (insertsPerS, share, goalS) => insertsPerS * share * goalS;

const threshold = pushThreshold(500000, 0.05, 5);
console.log("push up to", threshold, "followers");  // push up to 125000 followers
for (const followers of [200, 50000, 50000000]) {
    const mode = followers <= threshold ? "push" : "pull";
    console.log(`${followers} followers: ${mode}, push alone would take ${followers / 25000} s`);
    // 200 followers: push, push alone would take 0.008 s
    // 50000 followers: push, push alone would take 2 s
    // 50000000 followers: pull, push alone would take 2000 s
}
// Trade-off: a lower threshold means less write work and more merging per read.
```

2. Merge the pushed list with celebrity posts at read time

```text
Pushed list (sorted, newest first): 990, 970, 950 ...
Celebrity A: 985, 940 ...   Celebrity B: 995, 930 ...    Return the newest 4.
```

#### 1. Concatenate and Sort **Reads far more than it returns**

Loading everything and sorting is right but wasteful. The user wants 20 posts, and we load thousands to throw them away.

```python
# Approach 1: load all, sort all, keep a few.
pushed = list(range(990, 0, -20))
celeb_a = [985, 940, 700]
celeb_b = [995, 930, 710]
everything = pushed + celeb_a + celeb_b
print(sorted(everything, reverse=True)[:4], "from", len(everything), "items")
# [995, 990, 985, 970] from 56 items
# Trade-off: fine when the lists are tiny.
```

```javascript
// Approach 1: load all, sort all, keep a few.
const pushed = [];
for (let id = 990; id > 0; id -= 20) pushed.push(id);
const celebA = [985, 940, 700], celebB = [995, 930, 710];
const everything = [...pushed, ...celebA, ...celebB];
console.log(everything.sort((a, b) => b - a).slice(0, 4), "from", everything.length, "items");
// [ 995, 990, 985, 970 ] from 56 items
// Trade-off: fine when the lists are tiny.
```

#### 2. K-Way Merge With a Heap **Reads only what it returns**

All lists are already sorted. Keep only the head of each in a heap, take the largest, and advance that list. For 20 results you read about 20 items plus one per list. This is the algorithm *merge K sorted lists*, in production.

```python
# Approach 2: lazy merge of sorted sources.
import heapq
from itertools import islice

reads = 0


def source(ids):
    global reads
    for i in ids:
        reads += 1
        yield i


pushed = source(range(990, 0, -20))
celebs = [source([985, 940, 700]), source([995, 930, 710])]
page = list(islice(heapq.merge(pushed, *celebs, reverse=True), 4))
print(page, "after reading", reads, "items")  # [995, 990, 985, 970] after reading 6 items
print("next cursor:", page[-1])  # next cursor: 970
# Time Complexity: O(k log s) for k results from s sources.
```

```javascript
// Approach 2: lazy merge of sorted sources (linear scan of heads; use a heap for many sources).
let reads = 0;
function* source(ids) { for (const id of ids) { reads++; yield id; } }

function mergeTop(sources, k) {
    const heads = sources.map((s) => ({ s, value: s.next().value }));
    const out = [];
    while (out.length < k) {
        const best = heads.reduce((a, b) => ((b.value ?? -1) > (a.value ?? -1) ? b : a));
        if (best.value === undefined) break;
        out.push(best.value);
        if (out.length < k) best.value = best.s.next().value;
    }
    return out;
}

const pushed = Array.from({ length: 50 }, (_, i) => 990 - 20 * i);
const page = mergeTop([source(pushed), source([985, 940, 700]), source([995, 930, 710])], 4);
console.log(page, "after reading", reads, "items");  // [ 995, 990, 985, 970 ] after reading 6 items
// Time Complexity: O(k * s) here; O(k log s) with a heap.
```

> **Interactive animation:** `q-feed-merge`

3. A user follows someone new. Their old posts are missing from the feed.

```text
Push only happens at the moment of posting. The feed list holds 500 IDs.
Following and unfollowing must show an effect immediately.
```

#### 1. Backfill on Follow, Filter on Unfollow **Instant for the user**

A follow is rare, so do the extra work then: fetch the new author's latest 20 post IDs and merge them into the list. On unfollow, do not search the list; drop posts of unfollowed authors while reading. The list is a *cache* and the follow relation is the truth.

```python
# Approach: repair the cached list on follow; filter by the source of truth on read.
feeds = {"me": [90, 70, 50]}
posts_by = {"ann": [95, 60, 10], "bob": [90, 70, 50]}
author = {pid: a for a, pids in posts_by.items() for pid in pids}
follows = {"me": {"bob"}}


def follow(user, who, backfill=20, keep=500):
    follows[user].add(who)
    feeds[user] = sorted(set(feeds[user]) | set(posts_by[who][:backfill]), reverse=True)[:keep]


def read(user):
    return [p for p in feeds[user] if author[p] in follows[user]]


follow("me", "ann")
print("after follow  :", read("me"))  # after follow  : [95, 90, 70, 60, 50, 10]
follows["me"].discard("bob")
print("after unfollow:", read("me"), "| list still holds", len(feeds["me"]))
# after unfollow: [95, 60, 10] | list still holds 6
# Trade-off: filtering can leave a page short; fetch a few more than requested.
```

```javascript
// Approach: repair the cached list on follow; filter by the source of truth on read.
const feeds = { me: [90, 70, 50] };
const postsBy = { ann: [95, 60, 10], bob: [90, 70, 50] };
const author = new Map(Object.entries(postsBy).flatMap(([a, ids]) => ids.map((id) => [id, a])));
const follows = { me: new Set(["bob"]) };

function follow(user, who, backfill = 20, keep = 500) {
    follows[user].add(who);
    const merged = new Set([...feeds[user], ...postsBy[who].slice(0, backfill)]);
    feeds[user] = [...merged].sort((a, b) => b - a).slice(0, keep);
}
const read = (user) => feeds[user].filter((p) => follows[user].has(author.get(p)));

follow("me", "ann");
console.log("after follow  :", read("me"));  // after follow  : [ 95, 90, 70, 60, 50, 10 ]
follows.me.delete("bob");
console.log("after unfollow:", read("me"), "| list still holds", feeds.me.length);
// after unfollow: [ 95, 60, 10 ] | list still holds 6
// Trade-off: filtering can leave a page short; fetch a few more than requested.
```

<a id="36-design-chat"></a>

## 36. Case Study: Chat & Presence

### Theory

- **Connection** `WebSocket, long-lived` <!-- good -->
- **Order** `Sequence per conversation` <!-- great -->
- **Delivery** `At least once + dedupe` <!-- good -->
- **Presence** `Approximate is fine` <!-- ok -->

Chat turns the web around: the *server* must reach the user at any moment. So connections stay open, servers become stateful, and the central questions are: which server is this user connected to, in what order do messages appear, and what happens while someone is offline?

#### Requirements

1. **Functional:** one-to-one and group chat (up to 500 people), sent/delivered/read marks, online status, history on several devices.
2. **Non-functional:** delivery under 500 ms, no lost messages, the same order for everyone in a conversation.
3. **Out of scope unless asked:** calls, and the details of end-to-end encryption.

#### Estimates

1. 50 million daily users x 40 messages: 2 billion per day, about 23,000 per second, 70,000 at the peak.
2. 10 million connected at once. With 100,000 connections per server: 100 connection servers.
3. Storage: `2B x 200 B = 400 GB` per day, about 150 TB per year before replication.

#### API and Data

1. Over the WebSocket: `send(conversation, client_msg_id, text)`, `ack(seq)`, `typing`.
2. `messages(conversation_id, seq, sender, text, time)`. Partition key `conversation_id`, sorted by `seq`: exactly how a chat is read.
3. `sessions(user -> connection server)` in Redis with an expiry time.
4. `cursor(user, conversation, last_read_seq)`: unread count is a subtraction.

#### From Simple to Good

1. **Baseline:** clients ask every few seconds. 10 million clients asking every 5 seconds make 2 million requests per second, nearly all answered with "nothing new".
2. **WebSockets:** the server pushes. Now sender and receiver may be on different servers.
3. **Routing:** store the message first, then look up the receiver's connection server and forward it there.
4. **Offline:** nothing special is needed. The message is stored; the phone gets a push notification, and on reconnecting the client asks: "everything after sequence 41".

```text
Example 1: The path of one message

  Ana --ws--> [conn server 3] -> [chat service] -> 1. assign seq, store
                                      |            2. ack to Ana ("sent")
                                      v
                              sessions: Bob -> conn server 7
                                      |
                              [conn server 7] --ws--> Bob ("delivered" comes back)
```

> **Analogy** 🎬
>
> **Picture it — a hotel switchboard**
>
> Guests do not know each other's room numbers. The switchboard keeps a list of who is in which room and connects calls. If a guest is out, the message goes into their pigeonhole, numbered, and they collect everything from number 41 onwards when they return.

> **Interactive animation:** `hld-chat-flow`

#### When to Use It & How to Approach Problems with It

1. **Recognise the shape:** server-initiated updates with order and history. Games, live support and delivery tracking are similar.
2. **Store first, deliver second.** Delivery is an optimisation of "read everything after sequence N".
3. **Keep connection servers dumb.** They hold sockets. All logic lives in stateless services, so deploying logic does not disconnect millions of people.

```python
def polling_rps(users, interval_s):
    return users // interval_s


def unread(last_seq, read_seq):
    return last_seq - read_seq


print("polling every 5 s:", f"{polling_rps(10_000_000, 5):,}", "requests/s")
# polling every 5 s: 2,000,000 requests/s
print("connection servers:", -(-10_000_000 // 100_000))  # connection servers: 100
print("unread:", unread(last_seq=57, read_seq=41))  # unread: 16
```

- **Strength — Sequence numbers solve three problems.** Order, gap detection, and catching up after being offline.
- **Weakness — Connection servers are stateful.** Deploying one disconnects 100,000 people. Drain slowly and let clients reconnect with random delay.
- **Weakness — Large groups multiply.** One message to 500 people is 500 deliveries. For very large channels, clients pull instead.

> **Warning**
>
> Do not acknowledge a message to the sender before it is stored on more than one machine. "Sent" is a promise.

### Questions

1. Messages appear in a different order for Ana and Bob

```text
Ana and Bob type at the same time. Each message is stamped with the phone's clock.
Bob's clock is 3 seconds slow.
```

#### 1. Sort by the Sender's Clock **Answers appear before questions**

Phone clocks differ by seconds. Bob's reply carries a time before the question it answers.

```python
# Approach 1: client timestamps decide the order.
messages = [("Ana", 100, "Lunch?"), ("Bob", 98, "Yes, at one")]    # Bob replied 1 s later
for sender, ts, text in sorted(messages, key=lambda m: m[1]):
    print(sender, text)
    # Bob Yes, at one
    # Ana Lunch?
# Trade-off: works offline, and it is wrong as soon as clocks differ.
```

```javascript
// Approach 1: client timestamps decide the order.
const messages = [["Ana", 100, "Lunch?"], ["Bob", 98, "Yes, at one"]]; // Bob replied 1 s later
for (const [sender, , text] of messages.sort((a, b) => a[1] - b[1])) console.log(sender, text);
// Bob Yes, at one
// Ana Lunch?
// Trade-off: works offline, and it is wrong as soon as clocks differ.
```

#### 2. One Sequence per Conversation **Same order for everyone**

All messages of a conversation pass through its partition, which hands out 1, 2, 3 and so on. Order only matters *within* a conversation, so no global counter is needed. Gaps reveal lost deliveries: the client that has 5 and receives 7 asks for 6.

```python
# Approach 2: the conversation's partition numbers the messages; clients detect gaps.
class Conversation:
    def __init__(self):
        self.log = []

    def append(self, sender, text):
        self.log.append((len(self.log) + 1, sender, text))
        return self.log[-1]

    def after(self, seq):
        return self.log[seq:]


class Client:
    def __init__(self, conv):
        self.conv, self.last, self.shown = conv, 0, []

    def receive(self, msg):
        if msg[0] > self.last + 1:
            print(f"gap: have {self.last}, got {msg[0]} -> fetch the missing ones")
            # gap: have 1, got 3 -> fetch the missing ones
        for m in self.conv.after(self.last)[: msg[0] - self.last]:
            self.shown.append(m[2])
            self.last = m[0]


conv = Conversation()
m1, m2, m3 = conv.append("Ana", "Lunch?"), conv.append("Bob", "Yes, at one"), conv.append("Ana", "Great")
ana = Client(conv)
ana.receive(m1)
ana.receive(m3)          # the delivery of m2 was lost
print(ana.shown)  # ['Lunch?', 'Yes, at one', 'Great']
# Trade-off: one writer per conversation; a very busy channel is limited by that partition.
```

```javascript
// Approach 2: the conversation's partition numbers the messages; clients detect gaps.
class Conversation {
    log = [];
    append(sender, text) {
        const msg = { seq: this.log.length + 1, sender, text };
        this.log.push(msg);
        return msg;
    }
    between(from, to) { return this.log.slice(from, to); }
}

class Client {
    last = 0;
    shown = [];
    constructor(conv) { this.conv = conv; }
    receive(msg) {
        if (msg.seq > this.last + 1) console.log(`gap: have ${this.last}, got ${msg.seq} -> fetch the missing ones`);
        // gap: have 1, got 3 -> fetch the missing ones
        for (const m of this.conv.between(this.last, msg.seq)) this.shown.push(m.text);
        this.last = Math.max(this.last, msg.seq);
    }
}

const conv = new Conversation();
const [m1, , m3] = [["Ana", "Lunch?"], ["Bob", "Yes, at one"], ["Ana", "Great"]].map(([s, t]) => conv.append(s, t));
const ana = new Client(conv);
ana.receive(m1);
ana.receive(m3); // the delivery of m2 was lost
console.log(ana.shown);  // [ 'Lunch?', 'Yes, at one', 'Great' ]
// Trade-off: one writer per conversation; a very busy channel is limited by that partition.
```

> **Interactive animation:** `q-chat-gap`

2. The network fails after "send". The app retries. How many messages does Bob see?

```text
The message was stored, but the acknowledgement was lost.
The phone cannot know that and sends it again.
```

#### 1. Client-Generated Message ID **Exactly one visible message**

The phone creates a unique ID when the user presses *send* and uses the same ID for every retry. The server keeps a unique index on `(conversation, client_msg_id)` and returns the original sequence number for repeats. The user interface shows the message at once with a clock symbol, and replaces it with a tick on acknowledgement.

```python
# Approach: idempotent append keyed by an ID that the client created once.
class Server:
    def __init__(self):
        self.log, self.by_client_id = [], {}

    def send(self, client_msg_id, text):
        if client_msg_id not in self.by_client_id:
            self.log.append(text)
            self.by_client_id[client_msg_id] = len(self.log)
        return self.by_client_id[client_msg_id]


server = Server()
print("first try, seq", server.send("c-81", "On my way"), "(ack lost)")  # first try, seq 1 (ack lost)
print("retry, seq", server.send("c-81", "On my way"))  # retry, seq 1
print("stored messages:", len(server.log))  # stored messages: 1
# Trade-off: IDs must be kept as long as clients may retry, typically days for phones.
```

```javascript
// Approach: idempotent append keyed by an ID that the client created once.
class Server {
    log = [];
    byClientId = new Map();
    send(clientMsgId, text) {
        if (!this.byClientId.has(clientMsgId)) {
            this.log.push(text);
            this.byClientId.set(clientMsgId, this.log.length);
        }
        return this.byClientId.get(clientMsgId);
    }
}

const server = new Server();
console.log("first try, seq", server.send("c-81", "On my way"), "(ack lost)");
// first try, seq 1 (ack lost)
console.log("retry, seq", server.send("c-81", "On my way"));  // retry, seq 1
console.log("stored messages:", server.log.length);  // stored messages: 1
// Trade-off: IDs must be kept as long as clients may retry, typically days for phones.
```

3. Show who is online without melting the system

```text
10 million online users, 200 contacts each. A phone in a tunnel disconnects and
reconnects many times. Naive: broadcast each change to all contacts.
```

#### 1. Broadcast Every Change **3.3 million events/s**

Presence changes far more often than messages arrive. Multiply changes by contacts, and the least important feature becomes the largest load.

```python
# Approach 1: every connect and disconnect goes to every contact.
online, contacts, changes_per_hour = 10_000_000, 200, 6
events = online * changes_per_hour * contacts / 3600
print(f"{events:,.0f} events/s, versus 70,000 messages/s")  # 3,333,333 events/s, versus 70,000 messages/s
# Trade-off: precise to the second, which nobody asked for.
```

```javascript
// Approach 1: every connect and disconnect goes to every contact.
const online = 10e6, contacts = 200, changesPerHour = 6;
const events = (online * changesPerHour * contacts) / 3600;
console.log(`${Math.round(events)} events/s, versus 70000 messages/s`);
// 3333333 events/s, versus 70000 messages/s
// Trade-off: precise to the second, which nobody asked for.
```

#### 2. Heartbeat With Expiry, Subscribe Only to What Is Visible **~10x less**

Each client sends a heartbeat every 30 seconds, which sets a key that expires after 70 seconds. Short tunnels cause no change at all. And a client subscribes only to the 10 to 20 contacts visible on its screen.

```python
# Approach 2: online = "heartbeat within the last 70 s"; flapping disappears.
TTL = 70
heartbeats = {"bob": [0, 30, 95, 125], "eve": [0, 30]}     # bob was in a tunnel at 60


def is_online(user, now):
    past = [t for t in heartbeats[user] if t <= now]
    return bool(past) and now - past[-1] < TTL


for now in (40, 90, 120):
    print(now, {u: is_online(u, now) for u in heartbeats})
    # 40 {'bob': True, 'eve': True}
    # 90 {'bob': True, 'eve': True}
    # 120 {'bob': True, 'eve': False}
print("heartbeat writes/s:", f"{10_000_000 // 30:,}")  # heartbeat writes/s: 333,333
# Trade-off: "online" can be up to 70 s old. Show "last seen" for honesty.
```

```javascript
// Approach 2: online = "heartbeat within the last 70 s"; flapping disappears.
const TTL = 70;
const heartbeats = { bob: [0, 30, 95, 125], eve: [0, 30] }; // bob was in a tunnel at 60

function isOnline(user, now) {
    const last = heartbeats[user].filter((t) => t <= now).at(-1);
    return last !== undefined && now - last < TTL;
}

for (const now of [40, 90, 120]) console.log(now, { bob: isOnline("bob", now), eve: isOnline("eve", now) });
// 40 { bob: true, eve: true }
// 90 { bob: true, eve: true }
// 120 { bob: true, eve: false }
console.log("heartbeat writes/s:", Math.floor(10e6 / 30));  // heartbeat writes/s: 333333
// Trade-off: "online" can be up to 70 s old. Show "last seen" for honesty.
```

<a id="37-design-notifications"></a>

## 37. Case Study: Notification System

### Theory

- **Channels** `Push, email, SMS, in-app` <!-- good -->
- **Delivery** `At least once` <!-- ok -->
- **Queues** `One per channel + priority` <!-- great -->
- **Hard Part** `Not annoying people` <!-- bad -->

Many services want to tell users something. A notification system gives them one simple call and takes care of the rest: preferences, templates, the right channel, unreliable external providers, retries, and never sending the same thing twice.

#### Requirements

1. **Functional:** send to one user or to millions; push, email, SMS; templates and languages; users choose what they get; quiet hours.
2. **Non-functional:** login codes within seconds; marketing within hours; no duplicates that users notice; one broken provider must not stop the others.
3. **Ask:** which messages are critical? The answer creates separate paths.

#### Estimates

1. 100 million notifications per day: 1,200 per second on average.
2. A campaign to 20 million users in 30 minutes: 11,000 per second, ten times the average.
3. SMS at an assumed $0.01 each: one wrong campaign to 20 million costs $200,000. Cost limits are a requirement.

#### API and Data

1. `POST /notifications {user, type, data, dedupe_key}` returns `202 Accepted`.
2. `preferences(user, type, channel, enabled)` and `quiet_hours(user, zone)`.
3. `notifications(id, user, type, channel, status, attempts)` with a unique index on `(dedupe_key, channel)`.

#### From Simple to Good

1. **Baseline:** each service calls the email provider itself. Preferences are ignored, retries are missing, and the provider's outage becomes everyone's outage.
2. **Central service with one queue:** consistent rules, but a campaign of 20 million delays login codes.
3. **Improved:** separate queues per priority *and* channel. Each has its own workers, retry rules and circuit breaker.
4. **Track the outcome.** Providers report bounces and invalid device tokens later. Remove dead addresses, or your sending reputation suffers.

```text
Example 1: Stages

  services -> [API] -> [check: dedupe, preferences, quiet hours, frequency cap]
                             |
             +---------------+----------------+
        [critical]       [normal]        [bulk]            <- priority
             |               |               |
        push | sms      push | email      email | push     <- one queue per channel
             |               |               |
        provider A, or B if A fails   ->   status events back
```

> **Analogy** 🎬
>
> **Picture it — a post room in a large office**
>
> Departments drop letters into one place. The post room knows who has moved, who refuses advertising, and which courier is on strike today. Urgent letters have their own tray, so a thousand brochures do not delay a court notice.

> **Interactive animation:** `hld-notify-priority`

#### When to Use It & How to Approach Problems with It

1. **Recognise the shape:** many producers, slow and unreliable external receivers, very different urgency.
2. **Separate by urgency first,** then by receiver, so that neither can block the other.
3. **Treat the provider as hostile:** timeout, retry with backoff, breaker, second provider.

```python
def drain_time(messages, workers, per_worker_rps):
    return messages / (workers * per_worker_rps)


campaign, code = 20_000_000, 1
print(f"one queue: a login code waits up to {drain_time(campaign, 100, 110) / 60:.0f} min")
# one queue: a login code waits up to 30 min
print(f"own queue: {drain_time(code, 10, 110) * 1000:.1f} ms")  # own queue: 0.9 ms
```

- **Strength — One place for rules.** Preferences, legal requirements and frequency limits apply to every sender.
- **Weakness — Exactly once is impossible.** The provider may have sent the message although its answer was lost. Accept rare duplicates or rare losses, depending on the type.

> **Warning**
>
> A retry of a *campaign* is dangerous. Without a dedupe key per user and campaign, a restarted job sends 20 million messages again.

> **Interview**
>
> Good follow-up topics to raise yourself: priority separation, idempotency, provider failover, and the frequency cap. They show product sense as well as engineering.

### Questions

1. A campaign job crashes halfway and is restarted. Prevent double sending.

```text
Campaign c7 to users u0..u9. The job crashes after 6. The restart begins at 0.
```

#### 1. Dedupe Key per Campaign, User and Channel **One message each**

Derive the key from the *meaning* of the message, not from the attempt: `c7:u3:email`. Insert it before sending; the unique index rejects the second attempt. For the gap between inserting and sending, keep a status, so a sweeper can find rows stuck in "sending".

```python
# Approach: claim (campaign, user, channel) before sending.
claimed, sent = {}, []


def send_once(campaign, user, channel):
    key = f"{campaign}:{user}:{channel}"
    if key in claimed:                 # unique index in the database
        return "skipped"
    claimed[key] = "sending"
    sent.append(user)                  # call the provider here
    claimed[key] = "sent"
    return "sent"


def run_campaign(crash_after=None):
    results = []
    for i in range(10):
        if i == crash_after:
            break
        results.append(send_once("c7", f"u{i}", "email"))
    return {r: results.count(r) for r in ("sent", "skipped")}


print("first run:", run_campaign(crash_after=6))  # first run: {'sent': 6, 'skipped': 0}
print("restart  :", run_campaign())  # restart  : {'sent': 4, 'skipped': 6}
print("total sent:", len(sent), "| unique users:", len(set(sent)))  # total sent: 10 | unique users: 10
# Trade-off: a crash between claim and send needs a decision: resend (duplicate) or drop (loss).
```

```javascript
// Approach: claim (campaign, user, channel) before sending.
const claimed = new Map();
const sent = [];

function sendOnce(campaign, user, channel) {
    const key = `${campaign}:${user}:${channel}`;
    if (claimed.has(key)) return "skipped"; // unique index in the database
    claimed.set(key, "sending");
    sent.push(user);                        // call the provider here
    claimed.set(key, "sent");
    return "sent";
}

function runCampaign(crashAfter = 10) {
    const results = [];
    for (let i = 0; i < crashAfter; i++) results.push(sendOnce("c7", `u${i}`, "email"));
    return { sent: results.filter((r) => r === "sent").length, skipped: results.filter((r) => r === "skipped").length };
}

console.log("first run:", runCampaign(6));  // first run: { sent: 6, skipped: 0 }
console.log("restart  :", runCampaign());  // restart  : { sent: 4, skipped: 6 }
console.log("total sent:", sent.length, "| unique users:", new Set(sent).size);
// total sent: 10 | unique users: 10
// Trade-off: a crash between claim and send needs a decision: resend (duplicate) or drop (loss).
```

2. 40 people like a photo within a minute. Do not send 40 pushes.

```text
Likes arrive at seconds 0, 2, 3, 5, ... The owner should get one or two notifications.
```

#### 1. Send Each Event **40 pushes, app uninstalled**

One event, one message is the simplest mapping and the fastest way to be muted.

```python
# Approach 1: no grouping.
likes = [(i * 1.5, f"user{i}") for i in range(40)]
print("pushes sent:", len(likes))  # pushes sent: 40
# Trade-off: right for rare and important events, wrong for social ones.
```

```javascript
// Approach 1: no grouping.
const likes = Array.from({ length: 40 }, (_, i) => [i * 1.5, `user${i}`]);
console.log("pushes sent:", likes.length);  // pushes sent: 40
// Trade-off: right for rare and important events, wrong for social ones.
```

#### 2. Send the First, Group the Rest **2 pushes**

Send the first like at once, because it is exciting. Then open a window: collect further events under the key `(owner, photo, like)` and send one summary when the window closes.

```python
# Approach 2: immediate first message, then one digest per window.
def digest(events, window=60):
    out, bucket, opened = [], [], None
    for t, who in events:
        if opened is None or t >= opened + window:
            if bucket:
                out.append((opened + window, f"{bucket[0]} and {len(bucket) - 1} others liked your photo"))
            out.append((t, f"{who} liked your photo"))
            opened, bucket = t, []
        else:
            bucket.append(who)
    if bucket:
        out.append((opened + window, f"{bucket[0]} and {len(bucket) - 1} others liked your photo"))
    return out


for t, text in digest([(i * 1.5, f"user{i}") for i in range(40)]):
    print(f"t={t:4.0f}s  {text}")
    # t=   0s  user0 liked your photo
    # t=  60s  user1 and 38 others liked your photo
# Trade-off: later likes arrive up to one window late; lengthen the window as activity grows.
```

```javascript
// Approach 2: immediate first message, then one digest per window.
function digest(events, window = 60) {
    const out = [];
    let bucket = [], opened = null;
    const flush = () => {
        if (bucket.length) out.push([opened + window, `${bucket[0]} and ${bucket.length - 1} others liked your photo`]);
        bucket = [];
    };
    for (const [t, who] of events) {
        if (opened === null || t >= opened + window) {
            flush();
            out.push([t, `${who} liked your photo`]);
            opened = t;
        } else bucket.push(who);
    }
    flush();
    return out;
}

const likes = Array.from({ length: 40 }, (_, i) => [i * 1.5, `user${i}`]);
for (const [t, text] of digest(likes)) console.log(`t=${t}s  ${text}`);
// t=0s  user0 liked your photo
// t=60s  user1 and 38 others liked your photo
// Trade-off: later likes arrive up to one window late; lengthen the window as activity grows.
```

> **Interactive animation:** `q-digest`

3. The SMS provider is failing. Login codes must still arrive.

```text
Provider A times out for 100% of requests. Provider B works and costs twice as much.
A code is useless after 5 minutes.
```

#### 1. Breaker Plus Failover, With a Deadline **Codes arrive after 3 slow ones**

Try A with a short timeout and go to B if it fails. After several failures in a row, the breaker opens and requests go directly to B. A small share still tests A, so that you return to the cheaper provider. Each message has an expiry time: a code that is too old is dropped, not delivered late.

```python
# Approach: ordered providers, each with a breaker; drop messages after their deadline.
class Provider:
    def __init__(self, name, ok):
        self.name, self.ok, self.failures = name, ok, 0

    def open(self):
        return self.failures >= 3

    def send(self):
        self.failures = 0 if self.ok else self.failures + 1
        return self.ok


def deliver(providers, age_s, ttl=300, timeout_s=2):
    if age_s > ttl:
        return "dropped: expired"
    waited = 0
    for p in providers:
        if p.open():
            continue
        if p.send():
            return f"{p.name} after {waited} s"
        waited += timeout_s
    return "retry later"


providers = [Provider("A", ok=False), Provider("B", ok=True)]
print([deliver(providers, age_s=0) for _ in range(5)])
# ['B after 2 s', 'B after 2 s', 'B after 2 s', 'B after 0 s', 'B after 0 s']
print(deliver(providers, age_s=400))  # dropped: expired
# Trade-off: failover can duplicate a code if A was only slow; harmless for this type.
```

```javascript
// Approach: ordered providers, each with a breaker; drop messages after their deadline.
class Provider {
    constructor(name, ok) { Object.assign(this, { name, ok, failures: 0 }); }
    get open() { return this.failures >= 3; }
    send() { this.failures = this.ok ? 0 : this.failures + 1; return this.ok; }
}

function deliver(providers, ageS, ttl = 300, timeoutS = 2) {
    if (ageS > ttl) return "dropped: expired";
    let waited = 0;
    for (const p of providers.filter((p) => !p.open)) {
        if (p.send()) return `${p.name} after ${waited} s`;
        waited += timeoutS;
    }
    return "retry later";
}

const providers = [new Provider("A", false), new Provider("B", true)];
console.log(Array.from({ length: 5 }, () => deliver(providers, 0)));
// [
//   'B after 2 s',
//   'B after 2 s',
//   'B after 2 s',
//   'B after 0 s',
//   'B after 0 s'
// ]
console.log(deliver(providers, 400));  // dropped: expired
// Trade-off: failover can duplicate a code if A was only slow; harmless for this type.
```

<a id="38-design-typeahead"></a>

## 38. Case Study: Typeahead & Search

### Theory

- **Latency** `< 100 ms end to end` <!-- good -->
- **Structure** `Prefix -> ready top 10` <!-- great -->
- **Updates** `Offline, every few minutes` <!-- good -->
- **Requests** `One per keystroke` <!-- bad -->

Typeahead suggests complete queries while the user is typing. It must answer faster than the next key press, for every key press, so nothing may be computed at that moment. Everything is prepared in advance. Full search has more time and uses an **inverted index**.

#### Requirements

1. **Functional:** the 10 most popular completions of a prefix; new trends appear within an hour; offensive suggestions are blocked at once.
2. **Non-functional:** 100 ms including the network, so about 20 ms in the server; always available; old suggestions are harmless.

#### Estimates

1. 1 billion searches a day x 6 key presses: 6 billion requests per day, 70,000 per second, 200,000 at the peak.
2. 100 million distinct queries x 30 bytes = 3 GB of text. It fits in memory.
3. A handful of short prefixes gets most requests, so caching works extremely well.

#### API and Data

1. `GET /suggest?q=wea&lang=en`, answered with `Cache-Control: max-age=600`.
2. `prefix -> [10 suggestions]`, computed in advance.
3. `query_counts(query, hour, count)` from the search logs.

#### From Simple to Good

1. **Baseline:** `WHERE query LIKE 'wea%' ORDER BY count DESC LIMIT 10`. The index finds the range, but a short prefix matches millions of rows, which must all be sorted.
2. **Trie** (prefix tree): walk down `w-e-a`, then collect everything below. Still large for short prefixes.
3. **Store the answer in the node.** Every node keeps its top 10. A lookup costs the prefix length and nothing more.
4. **Split reading and building.** A batch job builds a new immutable structure from the logs and swaps it in. A small *trending* layer covers the last hour.
5. **Let the edges work:** browser cache, CDN, and in the client a pause of about 100 ms before sending.

```text
Example 1: Reading and building are separate

  keystroke -> debounce -> browser cache -> CDN -> [suggest servers: prefix map in RAM]
                                                          ^ swap in a new version
  search logs -> stream -> counts per hour -> [builder] --'
                                   '-> trending (last hour) --> merged at read time
```

> **Analogy** 🎬
>
> **Picture it — a librarian who knows the visitors**
>
> Asked for "books about ga...", a new librarian would walk through the shelves. An experienced one has a card for each beginning with the ten most requested titles, prepared last night. The cards are a day old, and nobody minds.

> **Interactive animation:** `hld-trie`

#### When to Use It & How to Approach Problems with It

1. **Recognise the shape:** a small set of possible questions, asked extremely often, with very little time. Compute the answers before the question comes.
2. **Ask how fresh the answer must be.** "An hour" permits batch building, and batch building makes serving trivial.
3. **For full-text search,** switch to an inverted index: word to list of documents, intersect the lists, then rank.

```python
from collections import defaultdict

counts = {"weather": 900, "weather today": 700, "wedding": 300, "web": 500, "world": 800}


def build(counts, k=3, max_prefix=10):
    top = defaultdict(list)
    for query in sorted(counts, key=counts.get, reverse=True):
        for n in range(1, min(len(query), max_prefix) + 1):
            if len(top[query[:n]]) < k:
                top[query[:n]].append(query)
    return top


top = build(counts)
print(top["w"], top["we"], top["wed"])
# ['weather', 'world', 'weather today'] ['weather', 'weather today', 'web'] ['wedding']
```

- **Strength — Serving is a lookup.** No sorting, no database, and simple to copy to every region.
- **Weakness — Personal suggestions break the cache.** Mix a small personal list in the client instead.
- **Weakness — The loop feeds itself.** People choose what is suggested, which makes it more popular. Reserve some room for newer queries.

> **Tip**
>
> Block lists must work immediately, so apply them when *serving* and not only when building.

### Questions

1. The prefix "w" matches 4 million queries. Answer in under 1 ms.

```text
Trie with counts at the end of each query. k = 2.
```

#### 1. Walk Down, Then Collect the Subtree **O(size of subtree)**

Descending is fast, but then everything below must be visited. The shorter the prefix, the more frequent the request *and* the larger the subtree: the worst possible combination.

```python
# Approach 1: plain trie; collect all completions at query time.
def insert(root, word, count):
    node = root
    for ch in word:
        node = node.setdefault(ch, {})
    node["$"] = count


def suggest(root, prefix, k):
    node = root
    for ch in prefix:
        node = node[ch]
    found, visited, stack = [], 0, [(node, prefix)]
    while stack:
        n, word = stack.pop()
        visited += 1
        for ch, child in n.items():
            if ch == "$":
                found.append((child, word))
            else:
                stack.append((child, word + ch))
    return [w for _, w in sorted(found, reverse=True)[:k]], visited


root = {}
for w, c in {"weather": 900, "wedding": 300, "web": 500, "world": 800}.items():
    insert(root, w, c)
print("w  ->", suggest(root, "w", 2))  # w  -> (['weather', 'world'], 17)
print("wed->", suggest(root, "wed", 2))  # wed-> (['wedding'], 5)
# Time Complexity: O(prefix + nodes below it), for every key press.
```

```javascript
// Approach 1: plain trie; collect all completions at query time.
function insert(root, word, count) {
    let node = root;
    for (const ch of word) node = node[ch] ??= {};
    node.$ = count;
}

function suggest(root, prefix, k) {
    let node = root;
    for (const ch of prefix) node = node[ch];
    const found = [], stack = [[node, prefix]];
    let visited = 0;
    while (stack.length) {
        const [n, word] = stack.pop();
        visited++;
        for (const [ch, child] of Object.entries(n)) {
            if (ch === "$") found.push([child, word]);
            else stack.push([child, word + ch]);
        }
    }
    return { top: found.sort((a, b) => b[0] - a[0]).slice(0, k).map(([, w]) => w), visited };
}

const root = {};
for (const [w, c] of Object.entries({ weather: 900, wedding: 300, web: 500, world: 800 })) insert(root, w, c);
console.log("w  ->", suggest(root, "w", 2));  // w  -> { top: [ 'weather', 'world' ], visited: 17 }
console.log("wed->", suggest(root, "wed", 2));  // wed-> { top: [ 'wedding' ], visited: 5 }
// Time Complexity: O(prefix + nodes below it), for every key press.
```

#### 2. Top-K Stored in Every Node **O(prefix length)**

Pay at build time. While inserting a query, update the small top list of every node on its path. A lookup then walks down and reads the list. Memory grows by k references per node, which is a good trade for constant time.

```python
# Approach 2: each node already knows its best completions.
class Node:
    __slots__ = ("next", "top")

    def __init__(self):
        self.next, self.top = {}, []


def insert(root, word, count, k=2):
    node = root
    for ch in word:
        node = node.next.setdefault(ch, Node())
        node.top = sorted(node.top + [(count, word)], reverse=True)[:k]


def suggest(root, prefix):
    node = root
    for ch in prefix:
        node = node.next.get(ch)
        if node is None:
            return []
    return [w for _, w in node.top]


root = Node()
for w, c in {"weather": 900, "wedding": 300, "web": 500, "world": 800}.items():
    insert(root, w, c)
print(suggest(root, "w"), suggest(root, "we"), suggest(root, "wx"))
# ['weather', 'world'] ['weather', 'web'] []
# Time Complexity: O(prefix). Space: k references per node.
```

```javascript
// Approach 2: each node already knows its best completions.
const newNode = () => ({ next: new Map(), top: [] });

function insert(root, word, count, k = 2) {
    let node = root;
    for (const ch of word) {
        if (!node.next.has(ch)) node.next.set(ch, newNode());
        node = node.next.get(ch);
        node.top = [...node.top, [count, word]].sort((a, b) => b[0] - a[0]).slice(0, k);
    }
}

function suggest(root, prefix) {
    let node = root;
    for (const ch of prefix) {
        node = node.next.get(ch);
        if (!node) return [];
    }
    return node.top.map(([, w]) => w);
}

const root = newNode();
for (const [w, c] of Object.entries({ weather: 900, wedding: 300, web: 500, world: 800 })) insert(root, w, c);
console.log(suggest(root, "w"), suggest(root, "we"), suggest(root, "wx"));
// [ 'weather', 'world' ] [ 'weather', 'web' ] []
// Time Complexity: O(prefix). Space: k references per node.
```

2. A query explodes in popularity right now. The nightly build does not know it.

```text
"earthquake" normally has 100 searches a day. In the last 10 minutes: 50,000.
```

#### 1. Blend Long-Term and Recent Counts With Decay **Trends in minutes**

Give each search a weight that halves every hour. Then one number expresses "popular recently", without storing windows. Combine it with the long-term count. Decay only needs the last value and its time.

```python
# Approach: exponentially decayed counter, O(1) per update.
def decayed(value, age_h, half_life_h=1.0):
    return value * 0.5 ** (age_h / half_life_h)


long_term = {"earth day": 40_000, "earthquake": 100, "earrings": 25_000}
recent = {"earthquake": (50_000, 0.0), "earth day": (200, 0.0)}


def ranking(hours_later):
    score = {q: c + decayed(*[recent.get(q, (0, 0))[0], hours_later]) for q, c in long_term.items()}
    return sorted(score, key=score.get, reverse=True)


print("now        :", ranking(0))  # now        : ['earthquake', 'earth day', 'earrings']
print("3 h later  :", ranking(3))  # 3 h later  : ['earth day', 'earrings', 'earthquake']
# Trade-off: recent counts are easy to manipulate; count each user only once per hour.
```

```javascript
// Approach: exponentially decayed counter, O(1) per update.
const decayed = (value, ageH, halfLifeH = 1) => value * 0.5 ** (ageH / halfLifeH);

const longTerm = { "earth day": 40000, earthquake: 100, earrings: 25000 };
const recent = { earthquake: 50000, "earth day": 200 };

function ranking(hoursLater) {
    const score = (q) => longTerm[q] + decayed(recent[q] ?? 0, hoursLater);
    return Object.keys(longTerm).sort((a, b) => score(b) - score(a));
}

console.log("now        :", ranking(0));  // now        : [ 'earthquake', 'earth day', 'earrings' ]
console.log("3 h later  :", ranking(3));  // 3 h later  : [ 'earth day', 'earrings', 'earthquake' ]
// Trade-off: recent counts are easy to manipulate; count each user only once per hour.
```

3. Now build the real search: find documents that contain all words

```text
Documents: 1 "red running shoes", 2 "red wine", 3 "blue running shorts"
Query: "red running". A LIKE scan reads every document.
```

#### 1. Inverted Index With Sorted Lists **Reads only matching lists**

Turn the data around: for each word, a sorted list of document IDs. An AND query intersects the lists, starting with the shortest. Large indexes are split **by document**: each shard answers for its own documents and a coordinator merges the best results. Splitting by word would create hot shards for common words.

```python
# Approach: word -> sorted ids; intersect from the shortest list.
from collections import defaultdict

docs = {1: "red running shoes", 2: "red wine", 3: "blue running shorts"}
index = defaultdict(list)
for doc_id, text in sorted(docs.items()):
    for word in set(text.split()):
        index[word].append(doc_id)


def search(query):
    lists = sorted((index.get(w, []) for w in query.split()), key=len)
    result = lists[0]
    for other in lists[1:]:
        members = set(other)
        result = [d for d in result if d in members]
    return result


print("red ->", index["red"], "| running ->", index["running"])  # red -> [1, 2] | running -> [1, 3]
print("red running ->", search("red running"))  # red running -> [1]
print("red hats ->", search("red hats"))  # red hats -> []
# Trade-off: each new document updates many lists, so engines write in batches (segments).
```

```javascript
// Approach: word -> sorted ids; intersect from the shortest list.
const docs = { 1: "red running shoes", 2: "red wine", 3: "blue running shorts" };
const index = new Map();
for (const [id, text] of Object.entries(docs)) {
    for (const word of new Set(text.split(" "))) index.set(word, [...(index.get(word) ?? []), Number(id)]);
}

function search(query) {
    const lists = query.split(" ").map((w) => index.get(w) ?? []).sort((a, b) => a.length - b.length);
    return lists.slice(1).reduce((result, other) => {
        const members = new Set(other);
        return result.filter((d) => members.has(d));
    }, lists[0]);
}

console.log("red ->", index.get("red"), "| running ->", index.get("running"));
// red -> [ 1, 2 ] | running -> [ 1, 3 ]
console.log("red running ->", search("red running"));  // red running -> [ 1 ]
console.log("red hats ->", search("red hats"));  // red hats -> []
// Trade-off: each new document updates many lists, so engines write in batches (segments).
```

> **Interactive animation:** `q-inverted-index`

<a id="39-design-video"></a>

## 39. Case Study: Video Streaming

### Theory

- **Dominant Cost** `Egress` <!-- bad -->
- **Unit** `2 to 6 second segments` <!-- good -->
- **Quality** `The player decides` <!-- great -->
- **Origin Load** `~1 to 5% with a CDN` <!-- great -->

A video platform has two halves that barely know each other. **Processing** turns one uploaded file into many small pieces in several qualities, slowly and in parallel. **Playback** delivers these pieces as plain files, quickly and from nearby.

#### Requirements

1. **Functional:** upload large files, watch on any device and any connection, jump forward.
2. **Non-functional:** playback starts within 2 seconds, rarely stalls; a new video may need minutes to process.
3. **Ask:** live or recorded? Live removes the luxury of processing in advance.

#### Estimates

1. 5 million hours watched per day x 3 Mbit/s: `5M x 3600 s x 3 Mbit / 8 = 6.75 PB` per day.
2. Average bandwidth: `6.75 PB / 86,400 s = 78 GB/s`, about 625 Gbit/s. No origin serves that alone.
3. Uploads: 50,000 hours per day. Stored in five qualities at about 4 GB per hour: 200 TB per day.

#### API and Data

1. `POST /uploads` returns signed URLs for a multipart upload directly into object storage.
2. `GET /videos/{id}` returns title, status and the address of the **manifest**.
3. The manifest lists the qualities, and for each quality its segments. All of them are plain, immutable files.

#### From Simple to Good

1. **Baseline:** store the original and let browsers download it. Fails on slow connections and unusual formats.
2. **Transcode** into several qualities. One long file takes hours on one machine.
3. **Split first:** cut into segments, transcode them in parallel on many machines, then write the manifest.
4. **Adaptive bitrate:** the player measures its download speed and picks the quality *for each segment*. The servers stay simple.
5. **CDN:** segments never change, so they can be cached forever. Popular videos are pushed to the edges in advance.

```text
Example 1: Two halves

  upload:  client -> object storage -> event -> [split] -> [transcode x 1000] -> [manifest]
                                                                  |
                                                     segments in object storage
                                                                  |
  watch:   player -> manifest -> CDN edge -> (miss) -> regional shield -> origin
             '-- picks 360p, 720p or 1080p for every segment
```

> **Analogy** 🎬
>
> **Picture it — a relay of parcels**
>
> Sending a piano in one piece needs one special lorry and one unlucky bump ruins everything. Sent as 1,000 numbered boxes, many vans can carry it at once, a lost box is sent again, and if the road gets worse you switch to smaller boxes for the next stretch.

> **Interactive animation:** `hld-abr`

#### When to Use It & How to Approach Problems with It

1. **Recognise the shape:** large files that rarely change, read by many. Everything points to object storage plus CDN.
2. **Calculate egress early.** It decides the architecture and the bill.
3. **For processing pipelines,** cut the work into independent pieces that can be repeated safely.

```python
def peta_per_day(hours_watched, mbit):
    return hours_watched * 3600 * mbit / 8 / 1e9


def origin_gbps(hours_watched, mbit, hit_rate):
    return hours_watched * 3600 * mbit / 86_400 / 1000 * (1 - hit_rate)


print("egress:", peta_per_day(5e6, 3), "PB/day")  # egress: 6.75 PB/day
for hit in (0, 0.95, 0.99):
    print(f"CDN hit rate {hit:.0%}: origin sends {origin_gbps(5e6, 3, hit):.0f} Gbit/s")
    # CDN hit rate 0%: origin sends 625 Gbit/s
    # CDN hit rate 95%: origin sends 31 Gbit/s
    # CDN hit rate 99%: origin sends 6 Gbit/s
```

- **Strength — Playback is only static files.** No session on the server, so any edge can serve any segment.
- **Weakness — Many copies.** Five qualities times several formats. Encode unpopular videos in fewer versions.
- **Weakness — Live is harder.** Segments must be produced and distributed in seconds, so shorter segments and less compression.

> **Tip**
>
> Video views follow an extreme power law. A small part of the catalogue gets nearly all views. Spend expensive encoding only there.

### Questions

1. Transcoding a 2-hour film takes 6 hours. Deliver it in minutes.

```text
One machine transcodes at one third of real-time speed. 1,000 workers are available.
Workers fail now and then.
```

#### 1. Split, Transcode in Parallel, Combine **6 hours down to about 1 minute**

Cut at key frames, so each piece can be decoded alone. Each piece is an independent job, and repeating one is harmless because it writes to the same name. The end time is set by the slowest piece, so also restart stragglers. A failed worker costs seconds rather than hours.

```python
# Approach: independent chunks, idempotent outputs, retry only what failed.
import math


def pipeline(video_s, chunk_s, workers, slowdown=3, overhead_s=20):
    chunks = math.ceil(video_s / chunk_s)
    rounds = math.ceil(chunks / workers)
    return chunks, overhead_s + rounds * chunk_s * slowdown


print("one machine:", 7200 * 3 / 3600, "hours")  # one machine: 6.0 hours
for chunk in (600, 60, 10):
    chunks, seconds = pipeline(7200, chunk, workers=1000)
    print(f"{chunk:3} s chunks: {chunks:3} jobs, about {seconds} s")
    # 600 s chunks:  12 jobs, about 1820 s
    #  60 s chunks: 120 jobs, about 200 s
    #  10 s chunks: 720 jobs, about 50 s
output = {}
for attempt in ("worker 1 (crashed after writing)", "worker 2 (retry)"):
    output["film/720p/seg-0042"] = "same bytes"
print("outputs for segment 42:", len(output))  # outputs for segment 42: 1
# Trade-off: very short chunks compress worse and create more overhead.
```

```javascript
// Approach: independent chunks, idempotent outputs, retry only what failed.
function pipeline(videoS, chunkS, workers, slowdown = 3, overheadS = 20) {
    const chunks = Math.ceil(videoS / chunkS);
    const rounds = Math.ceil(chunks / workers);
    return { chunks, seconds: overheadS + rounds * chunkS * slowdown };
}

console.log("one machine:", (7200 * 3) / 3600, "hours");  // one machine: 6 hours
for (const chunk of [600, 60, 10]) console.log(`${chunk} s chunks:`, pipeline(7200, chunk, 1000));
// 600 s chunks: { chunks: 12, seconds: 1820 }
// 60 s chunks: { chunks: 120, seconds: 200 }
// 10 s chunks: { chunks: 720, seconds: 50 }
// Trade-off: very short chunks compress worse and create more overhead.
```

> **Interactive animation:** `q-transcode`

2. Choose the quality for the next segment

```text
Qualities: 1, 3 and 6 Mbit/s. Segments of 4 seconds.
Measured bandwidth changes: 8, 8, 2, 2, 5, 8 Mbit/s. Avoid stalls.
```

#### 1. Always the Highest Quality **Stalls**

A 4-second segment at 6 Mbit/s is 24 Mbit. At 2 Mbit/s it takes 12 seconds to load while only 4 seconds are played. The buffer runs empty and the picture freezes.

```python
# Approach 1: fixed quality; the buffer empties when the network slows.
def play(bandwidths, choose, segment_s=4):
    buffer_s, stalls, picked = 8.0, 0.0, []
    for bw in bandwidths:
        rate = choose(bw, buffer_s)
        picked.append(rate)
        load_s = rate * segment_s / bw
        stalls += max(0.0, load_s - buffer_s)
        buffer_s = max(0.0, buffer_s - load_s) + segment_s
    return picked, f"stalled {stalls:.1f} s"


print(play([8, 8, 2, 2, 5, 8], lambda bw, buf: 6))  # ([6, 6, 6, 6, 6, 6], 'stalled 10.8 s')
# Trade-off: best picture on fast connections, unusable on changing ones.
```

```javascript
// Approach 1: fixed quality; the buffer empties when the network slows.
function play(bandwidths, choose, segmentS = 4) {
    let buffer = 8, stalls = 0;
    const picked = [];
    for (const bw of bandwidths) {
        const rate = choose(bw, buffer);
        picked.push(rate);
        const loadS = (rate * segmentS) / bw;
        stalls += Math.max(0, loadS - buffer);
        buffer = Math.max(0, buffer - loadS) + segmentS;
    }
    return { picked, stalled: `${stalls.toFixed(1)} s` };
}

console.log(play([8, 8, 2, 2, 5, 8], () => 6));  // { picked: [ 6, 6, 6, 6, 6, 6 ], stalled: '10.8 s' }
// Trade-off: best picture on fast connections, unusable on changing ones.
```

#### 2. Adapt to Bandwidth and Buffer **No stalls**

Take the highest quality below about 80% of the measured bandwidth. If the buffer is low, go to the lowest quality until it recovers. Viewers forgive a softer picture far more easily than a frozen one.

```python
# Approach 2: highest rate within 80% of bandwidth; safety mode when the buffer is low.
RATES = [1, 3, 6]


def adaptive(bw, buffer_s):
    if buffer_s < 4:
        return RATES[0]
    return max((r for r in RATES if r <= 0.8 * bw), default=RATES[0])


def play(bandwidths, choose, segment_s=4):
    buffer_s, stalls, picked = 8.0, 0.0, []
    for bw in bandwidths:
        rate = choose(bw, buffer_s)
        picked.append(rate)
        load_s = rate * segment_s / bw
        stalls += max(0.0, load_s - buffer_s)
        buffer_s = max(0.0, buffer_s - load_s) + segment_s
    return picked, f"stalled {stalls:.1f} s"


print(play([8, 8, 2, 2, 5, 8], adaptive))  # ([6, 6, 1, 1, 3, 6], 'stalled 0.0 s')
# Trade-off: frequent switching is visible; real players change up slowly and down quickly.
```

```javascript
// Approach 2: highest rate within 80% of bandwidth; safety mode when the buffer is low.
const RATES = [1, 3, 6];
const adaptive = (bw, buffer) => (buffer < 4 ? RATES[0] : RATES.filter((r) => r <= 0.8 * bw).at(-1) ?? RATES[0]);

function play(bandwidths, choose, segmentS = 4) {
    let buffer = 8, stalls = 0;
    const picked = [];
    for (const bw of bandwidths) {
        const rate = choose(bw, buffer);
        picked.push(rate);
        const loadS = (rate * segmentS) / bw;
        stalls += Math.max(0, loadS - buffer);
        buffer = Math.max(0, buffer - loadS) + segmentS;
    }
    return { picked, stalled: `${stalls.toFixed(1)} s` };
}

console.log(play([8, 8, 2, 2, 5, 8], adaptive));  // { picked: [ 6, 6, 1, 1, 3, 6 ], stalled: '0.0 s' }
// Trade-off: frequent switching is visible; real players change up slowly and down quickly.
```

3. Count views for billions of plays, and show the number on the page

```text
58,000 views/s on average; one viral video gets 100,000 views/s alone.
The number on the page may be a minute old. Paid creators need exact totals.
```

#### 1. Two Paths: Fast and Approximate, Slow and Exact **One update per second**

Updating one row per view would serialise 100,000 writes on one record. Instead, workers add up in memory and write the sum every second. For payments, count again from the stored events in a daily job, with deduplication and fraud filters. The two numbers may differ slightly, and that is documented.

```python
# Approach: aggregate in workers, flush sums; recompute exactly from the event log.
from collections import Counter

events = [("v1", f"u{i % 900}") for i in range(1000)] + [("v2", "u1")]   # some repeats
workers = [Counter() for _ in range(4)]
for i, (video, _) in enumerate(events):
    workers[i % 4][video] += 1

display, db_writes = Counter(), 0
for w in workers:                      # once per second
    for video, n in w.items():
        display[video] += n
        db_writes += 1
exact = Counter(video for video, _ in set(events))    # nightly: one view per user
print("shown on the page:", dict(display), "with", db_writes, "writes for", len(events), "views")
# shown on the page: {'v1': 1000, 'v2': 1} with 5 writes for 1001 views
print("used for payment :", dict(exact))  # used for payment : {'v1': 900, 'v2': 1}
# Trade-off: a crashed worker loses up to one second of the displayed count, never the log.
```

```javascript
// Approach: aggregate in workers, flush sums; recompute exactly from the event log.
const events = Array.from({ length: 1000 }, (_, i) => ["v1", `u${i % 900}`]);
events.push(["v2", "u1"]);
const workers = Array.from({ length: 4 }, () => new Map());
events.forEach(([video], i) => workers[i % 4].set(video, (workers[i % 4].get(video) ?? 0) + 1));

const display = {};
let dbWrites = 0;
for (const w of workers) for (const [video, n] of w) { // once per second
    display[video] = (display[video] ?? 0) + n;
    dbWrites++;
}
const exact = {}; // nightly: one view per user
for (const key of new Set(events.map((e) => e.join("|")))) {
    const video = key.split("|")[0];
    exact[video] = (exact[video] ?? 0) + 1;
}
console.log("shown on the page:", display, "with", dbWrites, "writes for", events.length, "views");
// shown on the page: { v1: 1000, v2: 1 } with 5 writes for 1001 views
console.log("used for payment :", exact);  // used for payment : { v1: 900, v2: 1 }
// Trade-off: a crashed worker loses up to one second of the displayed count, never the log.
```

<a id="40-design-file-sync"></a>

## 40. Case Study: File Sync & Storage

### Theory

- **Split** `Metadata and content` <!-- great -->
- **Chunk** `~4 MB, named by hash` <!-- great -->
- **Edit One Page** `Send one chunk` <!-- good -->
- **Hard Part** `Conflicts` <!-- bad -->

A folder that is the same on all your devices. The key insight: separate **content** (large, immutable, dumb) from **metadata** (small, changing, transactional). The content is cut into chunks and each chunk is named by the hash of its bytes.

#### Requirements

1. **Functional:** upload, download, sync across devices, version history, sharing.
2. **Non-functional:** no data loss ever; changes visible on other devices within seconds; efficient on bad connections; offline editing.
3. **Out of scope:** editing one document together in real time ([Topic 44](#44-design-collaborative-editor)).

#### Estimates

1. 100 million users x 10 GB = 1 exabyte before deduplication.
2. 100 million file changes per day: 1,200 per second. The metadata database is modest.
3. An average edit touches one or two 4 MB chunks of a file. Sending whole files would multiply traffic by ten or more.

#### API and Data

1. `POST /commit {path, base_version, [chunk hashes]}` answers with the new version, or with the list of hashes it does not have yet, or `409 Conflict`.
2. `PUT /chunks/{sha256}` goes directly to object storage through a signed URL.
3. `files(file_id, namespace, path, version)`, `versions(file_id, version, [hashes])`.
4. `journal(namespace, seq, change)`: each device remembers the last `seq` it has seen.

#### From Simple to Good

1. **Baseline:** upload the whole file at each save. A 1 GB file with one changed letter costs 1 GB.
2. **Chunks by hash:** only new chunks travel. The same photo stored by ten people exists once.
3. **Order of operations:** first all chunks, *then* the metadata commit. A crash leaves unused chunks and never a file that points to missing content.
4. **Notification:** a long-lived connection only says "something changed in namespace 7". The device then reads the journal from its last position.
5. **Clean-up:** a background job deletes chunks that nothing refers to, after a safety period.

```text
Example 1: Saving a file with one changed chunk

  old version: [a1] [b2] [c3] [d4]
  new version: [a1] [b2] [x9] [d4]
  client -> server: commit(base=7, [a1 b2 x9 d4])
  server -> client: missing: [x9]
  client -> storage: PUT x9        (4 MB rather than 1 GB)
  client -> server: commit again -> version 8 -> notify other devices
```

> **Analogy** 🎬
>
> **Picture it — a recipe card and a shared pantry**
>
> The card lists ingredients by name (metadata); the pantry holds the jars (chunks). Changing the recipe means writing a new card and perhaps adding one jar. Ten recipes with flour need only one jar of flour. You put the jar in the pantry *before* you write its name on the card.

> **Interactive animation:** `hld-chunk-sync`

#### When to Use It & How to Approach Problems with It

1. **Recognise the shape:** large content with small changes, several devices, offline work. Backups, Git and container images use the same idea.
2. **Name immutable content by its hash.** Deduplication, integrity checks and caching come for free.
3. **Commit through one small transactional step.** All large transfers happen before it.

```python
import hashlib


def chunks(data, size=4):
    return [hashlib.sha256(data[i:i + size]).hexdigest()[:6] for i in range(0, len(data), size)]


old, new = b"AAAABBBBCCCCDDDD", b"AAAABBBBXXXXDDDD"
print(chunks(old))  # ['63c1dd', '4a8d81', '90b485', '3989c4']
print(chunks(new))  # ['63c1dd', '4a8d81', '7b3469', '3989c4']
print("to upload:", len(set(chunks(new)) - set(chunks(old))), "of", len(chunks(new)), "chunks")
# to upload: 1 of 4 chunks
```

- **Strength — Interrupted uploads resume.** Finished chunks are already stored.
- **Weakness — Deduplication across users leaks information.** "This file is already known" tells an attacker that somebody has it. Many services only deduplicate within one account.
- **Weakness — Hash-named chunks need garbage collection.** And deleting a chunk that a new commit is about to use is a race. Wait for days before deleting.

> **Warning**
>
> Sync is not backup. If ransomware encrypts your folder, the encrypted files sync perfectly. Keep the version history long enough to go back.

### Questions

1. Insert one byte at the beginning of a file. Why does everything upload again?

```text
Fixed-size chunks of 4 bytes. Insert "!" at the front.
```

#### 1. Fixed-Size Chunks **All chunks change**

Every chunk border moves by one byte, so all chunks have different content and different hashes. The deduplication is gone.

```python
# Approach 1: borders at fixed positions.
def fixed(data, size=16):
    return {data[i:i + size] for i in range(0, len(data), size)}


text = "".join(f"line {i} of the document. " for i in range(40))
old, new = fixed(text), fixed("!" + text)
print("chunks:", len(new), "| new ones to upload:", len(new - old))  # chunks: 51 | new ones to upload: 42
# Trade-off: simple and right for files that change in place, such as databases or images.
```

```javascript
// Approach 1: borders at fixed positions.
function fixed(data, size = 16) {
    const out = new Set();
    for (let i = 0; i < data.length; i += size) out.add(data.slice(i, i + size));
    return out;
}

const text = Array.from({ length: 40 }, (_, i) => `line ${i} of the document. `).join("");
const old = fixed(text), fresh = fixed("!" + text);
console.log("chunks:", fresh.size, "| new ones to upload:", [...fresh].filter((c) => !old.has(c)).length);
// chunks: 51 | new ones to upload: 42
// Trade-off: simple and right for files that change in place, such as databases or images.
```

#### 2. Content-Defined Chunks **Only the first chunk changes**

Let the *content* decide the borders: slide a small window over the data, and cut wherever its hash meets a condition, for example "divisible by 16". The same content produces the same borders wherever it stands, so an insertion only affects the chunk around it. Real systems use a rolling hash and a minimum and maximum size.

```python
# Approach 2: cut where a hash of the last bytes meets a condition.
def content_defined(data, window=6, modulus=16):
    out, start = [], 0
    for i in range(window, len(data) + 1):
        h = 0
        for ch in data[i - window:i]:            # a rolling hash avoids this inner loop
            h = (h * 31 + ord(ch)) % 1_000_003
        if h % modulus == 0:
            out.append(data[start:i])
            start = i
    out.append(data[start:])
    return out


text = "".join(f"line {i} of the document. " for i in range(40))
old, new = content_defined(text), content_defined("!" + text)
print("chunks:", len(new), "| new ones to upload:", len(set(new) - set(old)))
# chunks: 16 | new ones to upload: 1
print("nothing lost:", "".join(new) == "!" + text)  # nothing lost: True
# Trade-off: more computation, and chunk sizes vary.
```

```javascript
// Approach 2: cut where a hash of the last bytes meets a condition.
function contentDefined(data, window = 6, modulus = 16) {
    const out = [];
    let start = 0;
    for (let i = window; i <= data.length; i++) {
        let h = 0; // a rolling hash avoids this inner loop
        for (let j = i - window; j < i; j++) h = (h * 31 + data.charCodeAt(j)) % 1000003;
        if (h % modulus === 0) {
            out.push(data.slice(start, i));
            start = i;
        }
    }
    out.push(data.slice(start));
    return out;
}

const text = Array.from({ length: 40 }, (_, i) => `line ${i} of the document. `).join("");
const old = new Set(contentDefined(text)), fresh = contentDefined("!" + text);
console.log("chunks:", fresh.length, "| new ones to upload:", fresh.filter((c) => !old.has(c)).length);
// chunks: 16 | new ones to upload: 1
console.log("nothing lost:", fresh.join("") === "!" + text);  // nothing lost: true
// Trade-off: more computation, and chunk sizes vary.
```

> **Interactive animation:** `q-chunk-borders`

2. Two laptops edit the same file while offline

```text
Both have version 7. Laptop A saves and comes online first. Then laptop B comes online.
```

#### 1. Last Upload Wins **A's work disappears**

B's upload simply replaces A's. No error, no message, and the user finds out days later.

```python
# Approach 1: the server accepts everything.
server = {"version": 7, "content": "draft"}


def upload(content):
    server.update(version=server["version"] + 1, content=content)


upload("draft + A's chapter")
upload("draft + B's notes")
print(server)  # {'version': 9, 'content': "draft + B's notes"}
# Trade-off: acceptable only where the content does not matter.
```

```javascript
// Approach 1: the server accepts everything.
const server = { version: 7, content: "draft" };
const upload = (content) => Object.assign(server, { version: server.version + 1, content });

upload("draft + A's chapter");
upload("draft + B's notes");
console.log(server);  // { version: 9, content: "draft + B's notes" }
// Trade-off: acceptable only where the content does not matter.
```

#### 2. Compare the Base Version, Keep Both on Conflict **Nothing lost**

Each commit says which version it was based on. If the server has moved on, the commit is refused. The client then downloads the newer version and saves its own as a *conflicted copy*. A generic file system cannot merge a spreadsheet, so keeping both is the honest answer.

```python
# Approach 2: compare-and-set on the version; the loser becomes a second file.
files = {"report.txt": {"version": 7, "content": "draft"}}


def commit(path, base, content):
    current = files[path]
    if base != current["version"]:
        return "409 conflict"
    files[path] = {"version": base + 1, "content": content}
    return f"ok, version {base + 1}"


def sync(device, path, base, content):
    answer = commit(path, base, content)
    if answer.startswith("409"):
        files[f"report (conflicted copy {device}).txt"] = {"version": 1, "content": content}
    return answer


print("A:", sync("A", "report.txt", 7, "draft + A's chapter"))  # A: ok, version 8
print("B:", sync("B", "report.txt", 7, "draft + B's notes"))  # B: 409 conflict
for name, f in files.items():
    print(f"  {name}: {f['content']}")
    #   report.txt: draft + A's chapter
    #   report (conflicted copy B).txt: draft + B's notes
# Trade-off: the user has to merge by hand; only an application that knows the format can do better.
```

```javascript
// Approach 2: compare-and-set on the version; the loser becomes a second file.
const files = new Map([["report.txt", { version: 7, content: "draft" }]]);

function commit(path, base, content) {
    if (base !== files.get(path).version) return "409 conflict";
    files.set(path, { version: base + 1, content });
    return `ok, version ${base + 1}`;
}

function sync(device, path, base, content) {
    const answer = commit(path, base, content);
    if (answer.startsWith("409")) files.set(`report (conflicted copy ${device}).txt`, { version: 1, content });
    return answer;
}

console.log("A:", sync("A", "report.txt", 7, "draft + A's chapter"));  // A: ok, version 8
console.log("B:", sync("B", "report.txt", 7, "draft + B's notes"));  // B: 409 conflict
for (const [name, f] of files) console.log(`  ${name}: ${f.content}`);
//   report.txt: draft + A's chapter
//   report (conflicted copy B).txt: draft + B's notes
// Trade-off: the user has to merge by hand; only an application that knows the format can do better.
```

3. A laptop returns after two weeks. What changed?

```text
The account has 200,000 files. 35 changes happened meanwhile.
```

#### 1. Read the Journal From the Last Position **35 rows, not 200,000**

Comparing complete listings costs the same whether 3 or 3,000 files changed. A journal with one sequence number per namespace makes the cost proportional to the *changes*. Several changes to one file collapse into the last one. If the journal has already been trimmed that far back, fall back to a full comparison.

```python
# Approach: cursor-based change feed with a fallback.
journal = [(seq, f"file{seq % 20}", f"v{seq}") for seq in range(1001, 1036)]
OLDEST = 501                                     # older entries were trimmed


def changes_since(cursor):
    if cursor < OLDEST - 1:
        return "full listing needed", None
    latest = {}
    for seq, path, version in journal:
        if seq > cursor:
            latest[path] = version               # only the final state matters
    return latest, journal[-1][0]


latest, cursor = changes_since(1000)
print("rows read:", len(journal), "| files to fetch:", len(latest), "| new cursor:", cursor)
# rows read: 35 | files to fetch: 20 | new cursor: 1035
print(changes_since(cursor)[0], "|", changes_since(12)[0])  # {} | full listing needed
# Trade-off: one writer per namespace assigns the numbers; huge shared folders become hot spots.
```

```javascript
// Approach: cursor-based change feed with a fallback.
const journal = Array.from({ length: 35 }, (_, i) => [1001 + i, `file${(1001 + i) % 20}`, `v${1001 + i}`]);
const OLDEST = 501; // older entries were trimmed

function changesSince(cursor) {
    if (cursor < OLDEST - 1) return { full: true };
    const latest = new Map(); // only the final state matters
    for (const [seq, path, version] of journal) if (seq > cursor) latest.set(path, version);
    return { latest, cursor: journal.at(-1)[0] };
}

const { latest, cursor } = changesSince(1000);
console.log("rows read:", journal.length, "| files to fetch:", latest.size, "| new cursor:", cursor);
// rows read: 35 | files to fetch: 20 | new cursor: 1035
console.log("again:", changesSince(cursor).latest.size, "| very old:", changesSince(12));
// again: 0 | very old: { full: true }
// Trade-off: one writer per namespace assigns the numbers; huge shared folders become hot spots.
```

<a id="unit-7"></a>

## Unit 7 — Case Studies: Contention, Geo, Data & AI

Eight designs in which the difficulty is not reach but correctness under competition, location, very large data flows, or expensive hardware.

---

<a id="41-design-ticket-booking"></a>

## 41. Case Study: Ticket Booking & Flash Sales

### Theory

- **Invariant** `One seat, one buyer` <!-- great -->
- **Hold** `10 minutes, then expires` <!-- good -->
- **Load** `100x in one second` <!-- bad -->
- **Tool** `Waiting room` <!-- great -->

10,000 seats go on sale at 10:00, and 2 million people press the button at 10:00:00. Two problems hide in that sentence: **contention** (many want the *same* seat) and **a load spike** (far more people than the system can serve). They need different answers.

#### Requirements

1. **Functional:** see a seat map, hold seats for some minutes, pay, receive a ticket.
2. **Non-functional:** never sell a seat twice; stay usable during the rush; be reasonably fair.
3. **Consistency:** strong for booking, relaxed for the seat map. A map that is two seconds old is fine, because the hold decides.

#### Estimates

1. 2 million users refreshing every 5 seconds: 400,000 requests per second for the seat map.
2. Only 10,000 seats exist, so at most some thousand *successful* holds are needed in total. Nearly all requests can be answered with "no" cheaply.
3. If checkout handles 500 purchases per second, everything is sold within 20 seconds of processing. The queue is needed for order, not for size.

#### API and Data

1. `POST /holds {event, seats}` returns `201` with an expiry time, or `409` if a seat is taken.
2. `POST /orders {hold_id, payment, idempotency_key}`.
3. `seats(event_id, seat_id, status, held_by, held_until)`, partitioned by event.

#### From Simple to Good

1. **Baseline:** read the seat, check that it is free, update it. Two buyers can both pass the check.
2. **Conditional update:** `UPDATE ... WHERE status = 'free'`. The database allows exactly one winner.
3. **Holds with expiry:** a seat is reserved while the customer pays, and becomes free again *without* any cleaning job being necessary.
4. **Waiting room in front:** users get a queue ticket and are admitted at the rate the system can handle.
5. **Seat map from a cache,** updated every second. The database only sees serious attempts.

```text
Example 1: States of a seat

            hold (if free or hold expired)         payment confirmed
   FREE  ------------------------------->  HELD  ------------------->  SOLD
     ^                                      |
     '------------ held_until < now --------'      (no job needed: checked on access)
```

> **Analogy** 🎬
>
> **Picture it — a bakery on a Sunday**
>
> The shop has 50 loaves and 300 people outside. It hands out numbers at the door (waiting room), lets in five at a time (admission), and puts your loaf aside while you search for your wallet (hold). If you walk out to find a cash machine and do not return, the loaf goes back on the shelf.

> **Interactive animation:** `hld-seat-hold`

#### When to Use It & How to Approach Problems with It

1. **Recognise the shape:** limited stock, many buyers, one moment. Hotel rooms, appointments and limited editions are similar.
2. **Protect the invariant in one place,** with the smallest possible atomic step in the database.
3. **Remove the crowd before that place:** cached answers, an admission queue, a quick "sold out".

```python
def seconds_to_sell(stock, checkout_rps):
    return stock / checkout_rps


def map_requests(users, refresh_s, cdn_hit=0.0):
    return users / refresh_s * (1 - cdn_hit)


print("sold out after", seconds_to_sell(10_000, 500), "s of processing")
# sold out after 20.0 s of processing
print("seat map without CDN:", f"{map_requests(2_000_000, 5):,.0f} rps")
# seat map without CDN: 400,000 rps
print("cached for 1 s at the edge:", f"{map_requests(2_000_000, 5, 0.999):,.0f} rps")
# cached for 1 s at the edge: 400 rps
```

- **Strength — Correct even if everything around it fails.** The rule lives in one conditional write.
- **Weakness — Popular seats cause many conflicts.** Offer "best available" and let the server pick from different areas.
- **Weakness — Bots.** Bind queue tickets to accounts, limit purchases per person, and verify before admission.

> **Warning**
>
> Do not hold a database lock while the customer types in their card number. A lock belongs to a connection and lasts milliseconds. A hold is *data* and may last for minutes.

### Questions

1. Two people click seat A7 at the same moment

```text
Both requests read status = free, 3 ms apart.
```

#### 1. Check, Then Update **Seat sold twice**

The check and the update are two statements. Between them the world changes.

```python
# Approach 1: read, decide in the application, write.
seat = {"status": "free", "owner": None}


def book(user):
    free = seat["status"] == "free"
    yield
    if free:
        seat.update(status="held", owner=user)
        yield f"{user}: confirmed"
    else:
        yield f"{user}: taken"


ana, bob = book("ana"), book("bob")
next(ana), next(bob)
print(next(ana), "|", next(bob), "| seat belongs to", seat["owner"])
# ana: confirmed | bob: confirmed | seat belongs to bob
# Trade-off: none; passes every test with a single user.
```

```javascript
// Approach 1: read, decide in the application, write.
const seat = { status: "free", owner: null };

function* book(user) {
    const free = seat.status === "free";
    yield;
    if (free) {
        Object.assign(seat, { status: "held", owner: user });
        yield `${user}: confirmed`;
    } else yield `${user}: taken`;
}

const ana = book("ana"), bob = book("bob");
ana.next(); bob.next();
console.log(ana.next().value, "|", bob.next().value, "| seat belongs to", seat.owner);
// ana: confirmed | bob: confirmed | seat belongs to bob
// Trade-off: none; passes every test with a single user.
```

#### 2. Conditional Update With Expiry **One winner, self-healing**

Put the condition into the write. The database runs the two updates one after the other, and the second one matches zero rows. An expired hold counts as free, so abandoned carts repair themselves.

```python
# Approach 2: the WHERE clause is the lock.
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE seats(id TEXT PRIMARY KEY, owner TEXT, held_until INT, sold INT DEFAULT 0)")
db.execute("INSERT INTO seats VALUES ('A7', NULL, 0, 0)")


def hold(user, now, minutes=10):
    changed = db.execute(
        "UPDATE seats SET owner = ?, held_until = ? WHERE id = 'A7' AND sold = 0 AND held_until <= ?",
        (user, now + minutes, now)).rowcount
    return f"{user}: {'held' if changed else 'taken'}"


def pay(user, now):
    changed = db.execute(
        "UPDATE seats SET sold = 1 WHERE id = 'A7' AND owner = ? AND sold = 0 AND held_until > ?",
        (user, now)).rowcount
    return f"{user}: {'sold' if changed else 'hold expired'}"


print(hold("ana", now=0), "|", hold("bob", now=0))  # ana: held | bob: taken
print(hold("bob", now=11), "|", pay("ana", now=12), "|", pay("bob", now=12))
# bob: held | ana: hold expired | bob: sold
# Trade-off: take the payment only while enough hold time remains, or refund automatically.
```

```javascript
// Approach 2: the condition and the write are one step (as in UPDATE ... WHERE ...).
const seat = { owner: null, heldUntil: 0, sold: false };

function updateWhere(condition, change) { // the database runs this atomically
    if (!condition(seat)) return 0;
    Object.assign(seat, change);
    return 1;
}
const hold = (user, now, minutes = 10) =>
    `${user}: ${updateWhere((s) => !s.sold && s.heldUntil <= now, { owner: user, heldUntil: now + minutes }) ? "held" : "taken"}`;
const pay = (user, now) =>
    `${user}: ${updateWhere((s) => s.owner === user && !s.sold && s.heldUntil > now, { sold: true }) ? "sold" : "hold expired"}`;

console.log(hold("ana", 0), "|", hold("bob", 0));  // ana: held | bob: taken
console.log(hold("bob", 11), "|", pay("ana", 12), "|", pay("bob", 12));
// bob: held | ana: hold expired | bob: sold
// Trade-off: take the payment only while enough hold time remains, or refund automatically.
```

2. 2 million users arrive for a system that serves 5,000 at a time

```text
Shopping takes 3 minutes on average. Without control, everybody gets time-outs.
```

#### 1. Virtual Waiting Room **Steady load, honest waiting time**

Give each visitor a numbered ticket (a counter and a signed cookie, both very cheap). Admit people at the rate at which others leave. By Little's law: `5,000 active / 180 s = 28` people per second. The waiting page is static and lives on the CDN. As soon as the event is sold out, tell everybody at once.

```python
# Approach: admit at the rate of departures; estimate the waiting time from the position.
def admission_rate(capacity, minutes_per_visit):
    return capacity / (minutes_per_visit * 60)


def wait_minutes(position, capacity, rate):
    return max(0, position - capacity) / rate / 60


rate = admission_rate(5_000, 3)
print(f"admit {rate:.1f} people per second")  # admit 27.8 people per second
for position in (4_000, 20_000, 2_000_000):
    print(f"position {position:>9,}: wait {wait_minutes(position, 5_000, rate):,.0f} min")
    # position     4,000: wait 0 min
    # position    20,000: wait 9 min
    # position 2,000,000: wait 1,197 min
print("show 'very unlikely' beyond position", f"{5 * 10_000:,}")
# show 'very unlikely' beyond position 50,000
# Trade-off: randomise positions of those who came before the start, so speed is no advantage.
```

```javascript
// Approach: admit at the rate of departures; estimate the waiting time from the position.
const admissionRate = (capacity, minutesPerVisit) => capacity / (minutesPerVisit * 60);
const waitMinutes = (position, capacity, rate) => Math.round(Math.max(0, position - capacity) / rate / 60);

const rate = admissionRate(5000, 3);
console.log(`admit ${rate.toFixed(1)} people per second`);  // admit 27.8 people per second
for (const position of [4000, 20000, 2000000]) {
    console.log(`position ${position}: wait ${waitMinutes(position, 5000, rate)} min`);
    // position 4000: wait 0 min
    // position 20000: wait 9 min
    // position 2000000: wait 1197 min
}
// Trade-off: randomise positions of those who came before the start, so speed is no advantage.
```

> **Interactive animation:** `q-waiting-room`

3. Flash sale: one product, 10,000 pieces, 50,000 orders per second

```text
One stock row. Each update locks it for about 1 ms, so the row allows ~1,000 updates/s.
```

#### 1. One Stock Row **1,000 orders per second**

All buyers queue for the same lock. More servers do not help, because the limit is a single row.

```python
# Approach 1: every order updates the same row.
lock_ms, orders_per_s = 1, 50_000
row_limit = 1000 / lock_ms
print("possible:", row_limit, "orders/s | needed:", orders_per_s)
# possible: 1000.0 orders/s | needed: 50000
print("time to sell 10,000:", 10_000 / row_limit, "s")  # time to sell 10,000: 10.0 s
# Trade-off: perfectly exact, and enough for almost every normal product.
```

```javascript
// Approach 1: every order updates the same row.
const lockMs = 1, ordersPerS = 50000;
const rowLimit = 1000 / lockMs;
console.log("possible:", rowLimit, "orders/s | needed:", ordersPerS);
// possible: 1000 orders/s | needed: 50000
console.log("time to sell 10,000:", 10000 / rowLimit, "s");  // time to sell 10,000: 10 s
// Trade-off: perfectly exact, and enough for almost every normal product.
```

#### 2. Split the Stock Into Buckets **50 times the throughput**

Divide 10,000 pieces into 50 rows of 200. An order takes from a random bucket and tries others only if it is empty. The invariant holds, because every bucket refuses to go below zero, so the sum does too. The last few pieces need more attempts; at that point fall back to a single row.

```python
# Approach 2: independent buckets, each protected by its own condition.
def lcg(seed=7):
    while True:
        seed = seed * 48271 % 2147483647
        yield seed


def sell(stock, buckets, orders):
    parts = [stock // buckets] * buckets
    rnd, sold, attempts = lcg(), 0, 0
    for _ in range(orders):
        start = next(rnd) % buckets
        for step in range(buckets):
            attempts += 1
            b = (start + step) % buckets
            if parts[b] > 0:                 # UPDATE ... SET n = n - 1 WHERE id = b AND n > 0
                parts[b] -= 1
                sold += 1
                break
        if sold == stock:
            break                            # announce "sold out" and stop asking
    return sold, attempts / sold


sold, attempts = sell(10_000, 50, 60_000)
print(f"sold {sold:,} of 10,000, never more; {attempts:.2f} attempts per sale")
# sold 10,000 of 10,000, never more; 1.24 attempts per sale
print("throughput about", 50 * 1000, "orders/s")  # throughput about 50000 orders/s
# Trade-off: showing the exact remaining stock now needs a sum over all buckets.
```

```javascript
// Approach 2: independent buckets, each protected by its own condition.
function* lcg(seed = 7) { while (true) yield (seed = (seed * 48271) % 2147483647); }

function sell(stock, buckets, orders) {
    const parts = Array(buckets).fill(stock / buckets);
    const rnd = lcg();
    let sold = 0, attempts = 0;
    for (let i = 0; i < orders && sold < stock; i++) {
        const start = rnd.next().value % buckets;
        for (let step = 0; step < buckets; step++) {
            attempts++;
            const b = (start + step) % buckets;
            if (parts[b] > 0) { parts[b]--; sold++; break; } // conditional update per bucket
        }
    }
    return { sold, attemptsPerSale: (attempts / sold).toFixed(2) };
}

console.log(sell(10000, 50, 60000));  // { sold: 10000, attemptsPerSale: '1.24' }
console.log("throughput about", 50 * 1000, "orders/s");  // throughput about 50000 orders/s
// Trade-off: showing the exact remaining stock now needs a sum over all buckets.
```

<a id="42-design-payments"></a>

## 42. Case Study: Payments & Ledger

### Theory

- **Idempotency** `On every write` <!-- great -->
- **Ledger** `Append-only, double entry` <!-- great -->
- **External Result** `Success, failure or unknown` <!-- bad -->
- **Final Check** `Reconciliation` <!-- good -->

Payments are not a scaling problem. They are a *correctness under failure* problem: money must never appear, disappear or move twice, although networks fail and an external payment provider sits in the middle. Slow is acceptable and wrong is not.

#### Requirements

1. **Functional:** charge a card, refund, pay out to sellers, show balances and history.
2. **Non-functional:** no double charge, complete audit trail, no lost payment even if we crash at any line.
3. **Constraint:** card numbers never touch our servers. The provider's form collects them and gives us a token, which keeps most of the card security rules (PCI DSS) away from us.

#### Estimates

1. 5 million payments per day: 60 per second on average, 600 at the peak. One relational database is enough.
2. Each payment writes about 4 ledger lines of 200 bytes: 4 GB per day, 1.5 TB per year. Kept for ten years.
3. The provider answers in 1 to 3 seconds, sometimes never.

#### API and Data

1. `POST /payments` with an `Idempotency-Key` header, answered with `202` and a status address.
2. `payments(id, idempotency_key UNIQUE, amount, currency, status, provider_ref)`.
3. `entries(id, transaction_id, account, amount)`: only inserted, never changed. The entries of a transaction always add up to zero.
4. Amounts are integers in the smallest unit (cents). Never floating point numbers.

#### From Simple to Good

1. **Baseline:** call the provider, then `UPDATE balance`. A crash between the two loses the record, a retry charges twice, and nobody can explain a wrong balance later.
2. **State machine:** store `CREATED` before the call, `PENDING` while waiting, then `SUCCEEDED` or `FAILED`. Every restart knows where to continue.
3. **Unknown is a state.** A timeout does not mean failure. Ask the provider for the status using the same key.
4. **Double-entry ledger:** every movement has two sides. The balance is the sum of the entries, and therefore explainable.
5. **Reconciliation:** compare our ledger with the provider's report daily. It finds what all other measures missed.

```text
Example 1: One sale of 100.00 as ledger entries (cents)

  account              debit (+)   credit (-)
  provider receivable   +10000
  seller payable                     -9000
  our fee revenue                    -1000
                        ------------------
  sum                         0            <- always, or the transaction is rejected
```

> **Analogy** 🎬
>
> **Picture it — a notary's book**
>
> A notary never erases. A mistake is corrected by a new line that refers to the old one. Every payment is written on two pages, "from" and "to", so if the pages do not add up to the same amount, you know that something is wrong, and you know since which line.

> **Interactive animation:** `hld-payment-states`

#### When to Use It & How to Approach Problems with It

1. **Recognise the shape:** an external side effect that cannot be rolled back. Shipping, sending SMS and calling a bank all belong here.
2. **Write down your intention first,** then act, then record the result.
3. **Assume every step can happen twice or stop halfway,** and ask for each line: "What if we crash here?"

```python
def post(ledger, tx, entries):
    if sum(amount for _, amount in entries) != 0:
        raise ValueError(f"{tx} does not balance")
    ledger += [(tx, account, amount) for account, amount in entries]


def balance(ledger, account):
    return sum(a for _, acc, a in ledger if acc == account)


ledger = []
post(ledger, "sale-1", [("provider", 10_000), ("seller", -9_000), ("fees", -1_000)])
post(ledger, "refund-1", [("provider", -10_000), ("seller", 9_000), ("fees", 1_000)])
post(ledger, "sale-2", [("provider", 5_000), ("seller", -4_500), ("fees", -500)])
print({a: balance(ledger, a) for a in ("provider", "seller", "fees")})
# {'provider': 5000, 'seller': -4500, 'fees': -500}
try:
    post(ledger, "bug", [("provider", 100), ("seller", -90)])
except ValueError as e:
    print("rejected:", e)  # rejected: bug does not balance
```

- **Strength — Every balance can be explained.** The entries are the history.
- **Strength — Bugs become visible.** An unbalanced transaction is rejected immediately.
- **Weakness — Summing is slow for old accounts.** Keep a running balance, updated in the same transaction, and check it against the entries.

> **Warning**
>
> `0.1 + 0.2` is not `0.3` in floating point arithmetic. Store integers and the currency, and define rounding explicitly when you split amounts.

> **Interview**
>
> Interviewers often interrupt with "and now the server crashes". Answer with the state in the database at that moment and who picks the work up again.

### Questions

1. The provider call timed out. Was the customer charged?

```text
We sent a charge of 50.00 and received nothing for 10 seconds.
```

#### 1. Treat a Timeout as Failure and Try Again **Double charge**

The request may have arrived and only the answer was lost. A new attempt with a new ID is a second charge.

```python
# Approach 1: timeout -> assume failure -> new request.
class Provider:
    def __init__(self):
        self.charges = []

    def charge(self, amount, lose_answer=False):
        self.charges.append(amount)
        if lose_answer:
            raise TimeoutError


provider = Provider()
try:
    provider.charge(50, lose_answer=True)
except TimeoutError:
    provider.charge(50)
print("customer paid:", sum(provider.charges))  # customer paid: 100
# Trade-off: none; a timeout carries no information about the result.
```

```javascript
// Approach 1: timeout -> assume failure -> new request.
class Provider {
    charges = [];
    charge(amount, loseAnswer = false) {
        this.charges.push(amount);
        if (loseAnswer) throw new Error("timeout");
    }
}

const provider = new Provider();
try { provider.charge(50, true); } catch { provider.charge(50); }
console.log("customer paid:", provider.charges.reduce((a, b) => a + b));  // customer paid: 100
// Trade-off: none; a timeout carries no information about the result.
```

#### 2. Same Key Again, State UNKNOWN Until Answered **One charge**

Save the payment with its key *before* the call. After a timeout, mark it as unknown and repeat **with the same key**. The provider recognises it and returns the original result. A background worker does this for all payments that stay unknown, so even a crash of our server is covered.

```python
# Approach 2: persisted intent + idempotency key + a recovery worker.
class Provider:
    def __init__(self):
        self.by_key = {}

    def charge(self, key, amount, lose_answer=False):
        self.by_key.setdefault(key, {"status": "succeeded", "amount": amount})
        if lose_answer:
            raise TimeoutError
        return self.by_key[key]["status"]


provider = Provider()
payments = {"pay-1": {"amount": 50, "status": "created"}}


def attempt(pid, **kw):
    p = payments[pid]
    try:
        p["status"] = provider.charge(pid, p["amount"], **kw)
    except TimeoutError:
        p["status"] = "unknown"
    return p["status"]


print("first :", attempt("pay-1", lose_answer=True))  # first : unknown
print("worker:", attempt("pay-1"))  # worker: succeeded
print("customer paid:", sum(c["amount"] for c in provider.by_key.values()))  # customer paid: 50
# Trade-off: the customer sees "processing" for a while, which is the truth.
```

```javascript
// Approach 2: persisted intent + idempotency key + a recovery worker.
class Provider {
    byKey = new Map();
    charge(key, amount, loseAnswer = false) {
        if (!this.byKey.has(key)) this.byKey.set(key, { status: "succeeded", amount });
        if (loseAnswer) throw new Error("timeout");
        return this.byKey.get(key).status;
    }
}

const provider = new Provider();
const payments = { "pay-1": { amount: 50, status: "created" } };

function attempt(id, loseAnswer = false) {
    const p = payments[id];
    try { p.status = provider.charge(id, p.amount, loseAnswer); } catch { p.status = "unknown"; }
    return p.status;
}

console.log("first :", attempt("pay-1", true));  // first : unknown
console.log("worker:", attempt("pay-1"));  // worker: succeeded
console.log("customer paid:", [...provider.byKey.values()].reduce((s, c) => s + c.amount, 0));
// customer paid: 50
// Trade-off: the customer sees "processing" for a while, which is the truth.
```

2. Move money between two accounts without losing or creating any

```text
Account A: 100, account B: 0. Two transfers of 80 from A to B start together.
```

#### 1. Entries Plus Balance in One Transaction **Second transfer refused**

Everything happens in one database transaction: check and reduce the balance with a condition, then insert both entries. If accounts are locked individually, always lock them in the same order (by ID), otherwise two opposite transfers block each other for ever.

```python
# Approach: one transaction; the condition protects the balance; entries give the history.
import sqlite3

db = sqlite3.connect(":memory:", isolation_level=None)
db.executescript("""
CREATE TABLE accounts(id TEXT PRIMARY KEY, balance INT CHECK (balance >= 0));
CREATE TABLE entries(tx TEXT, account TEXT, amount INT, PRIMARY KEY (tx, account));
INSERT INTO accounts VALUES ('A', 100), ('B', 0);
""")


def transfer(tx, src, dst, amount):
    db.execute("BEGIN IMMEDIATE")
    try:
        db.execute("INSERT INTO entries VALUES (?, ?, ?), (?, ?, ?)", (tx, src, -amount, tx, dst, amount))
        db.execute("UPDATE accounts SET balance = balance - ? WHERE id = ?", (amount, src))
        db.execute("UPDATE accounts SET balance = balance + ? WHERE id = ?", (amount, dst))
        db.execute("COMMIT")
        return "done"
    except sqlite3.IntegrityError as e:
        db.execute("ROLLBACK")
        return f"refused ({str(e).split(':')[0]})"


print(transfer("t1", "A", "B", 80))  # done
print(transfer("t2", "A", "B", 80))  # refused (CHECK constraint failed)
print(transfer("t1", "A", "B", 10), "<- the same transaction ID again")
# refused (UNIQUE constraint failed) <- the same transaction ID again
print(db.execute("SELECT * FROM accounts").fetchall(), db.execute("SELECT SUM(amount) FROM entries").fetchone())
# [('A', 20), ('B', 80)] (0,)
# Trade-off: accounts on different shards need a saga with a "money in transit" account.
```

```javascript
// Approach: all checks before all changes, inside one atomic function (= one transaction).
const accounts = { A: 100, B: 0 };
const entries = [];

function transfer(tx, src, dst, amount) {
    if (entries.some((e) => e.tx === tx)) return "refused (duplicate transaction)";
    if (accounts[src] < amount) return "refused (balance too low)";
    accounts[src] -= amount;
    accounts[dst] += amount;
    entries.push({ tx, account: src, amount: -amount }, { tx, account: dst, amount });
    return "done";
}

console.log(transfer("t1", "A", "B", 80));  // done
console.log(transfer("t2", "A", "B", 80));  // refused (balance too low)
console.log(transfer("t1", "A", "B", 10), "<- the same transaction ID again");
// refused (duplicate transaction) <- the same transaction ID again
console.log(accounts, "sum of entries:", entries.reduce((s, e) => s + e.amount, 0));
// { A: 20, B: 80 } sum of entries: 0
// Trade-off: accounts on different shards need a saga with a "money in transit" account.
```

> **Interactive animation:** `q-ledger`

3. The provider's daily report and our ledger disagree. Find out why.

```text
Ours:     p1 50, p2 30, p3 20 (unknown), p5 70
Provider: p1 50, p2 35, p3 20, p4 15
```

#### 1. Reconcile by Reference **Every difference gets a class**

Join both lists by payment reference and sort the results into classes. Each class has a defined answer: repair automatically, wait one day, or ask a person. The number of unexplained differences is one of the best health metrics of a payment system.

```python
# Approach: full outer join and classification.
ours = {"p1": (50, "succeeded"), "p2": (30, "succeeded"), "p3": (20, "unknown"), "p5": (70, "succeeded")}
theirs = {"p1": 50, "p2": 35, "p3": 20, "p4": 15}


def classify(ref):
    if ref not in ours:
        return "missing here   -> investigate, book it"
    if ref not in theirs:
        return "missing there  -> wait one day, then investigate"
    amount, status = ours[ref]
    if amount != theirs[ref]:
        return f"amount differs -> person ({amount} vs {theirs[ref]})"
    return "ok" if status == "succeeded" else "was unknown     -> mark as succeeded"


for ref in sorted(ours.keys() | theirs.keys()):
    print(ref, classify(ref))
    # p1 ok
    # p2 amount differs -> person (30 vs 35)
    # p3 was unknown     -> mark as succeeded
    # p4 missing here   -> investigate, book it
    # p5 missing there  -> wait one day, then investigate
# Trade-off: reports arrive a day late, so this is a safety net and not the main mechanism.
```

```javascript
// Approach: full outer join and classification.
const ours = { p1: [50, "succeeded"], p2: [30, "succeeded"], p3: [20, "unknown"], p5: [70, "succeeded"] };
const theirs = { p1: 50, p2: 35, p3: 20, p4: 15 };

function classify(ref) {
    if (!(ref in ours)) return "missing here   -> investigate, book it";
    if (!(ref in theirs)) return "missing there  -> wait one day, then investigate";
    const [amount, status] = ours[ref];
    if (amount !== theirs[ref]) return `amount differs -> person (${amount} vs ${theirs[ref]})`;
    return status === "succeeded" ? "ok" : "was unknown     -> mark as succeeded";
}

const refs = new Set([...Object.keys(ours), ...Object.keys(theirs)]);
for (const ref of [...refs].sort()) console.log(ref, classify(ref));
// p1 ok
// p2 amount differs -> person (30 vs 35)
// p3 was unknown     -> mark as succeeded
// p4 missing here   -> investigate, book it
// p5 missing there  -> wait one day, then investigate
// Trade-off: reports arrive a day late, so this is a safety net and not the main mechanism.
```

<a id="43-design-ride-hailing"></a>

## 43. Case Study: Ride Hailing & Proximity

### Theory

- **Write Load** `Location every 4 s` <!-- bad -->
- **Index** `Grid cell -> drivers` <!-- great -->
- **Match** `One driver, one ride` <!-- good -->
- **Locations** `Memory, short-lived` <!-- good -->

"Find the closest available drivers" sounds like a database query. But the data changes every few seconds, distance is two-dimensional, and the best driver may be asked by two passengers at once. The design has three parts: a **location index**, a **matcher**, and a **trip state machine**.

#### Requirements

1. **Functional:** drivers report positions; passengers request rides; the system offers the ride to a suitable driver; both see each other move.
2. **Non-functional:** match in a few seconds; a driver has at most one active offer; losing one position update is harmless, losing a trip is not.

#### Estimates

1. 1 million active drivers, one update every 4 seconds: 250,000 writes per second.
2. A position is about 100 bytes: `1M x 100 B = 100 MB`. The entire current state fits in memory.
3. Rides: 10 million per day, about 120 per second. Tiny compared to positions.

#### API and Data

1. `drivers -> location(lat, lng, status)` over an open connection.
2. `POST /rides`, then status updates pushed to both phones.
3. `cell -> {driver ids}` and `driver -> (position, time)` in memory, expiring after 30 seconds.
4. `rides(id, passenger, driver, state, ...)` in a relational database.

#### From Simple to Good

1. **Baseline:** `WHERE lat BETWEEN .. AND lng BETWEEN ..`. A normal index helps with only one of the two dimensions, and 250,000 index updates per second are too many.
2. **Divide the map into cells** and keep the drivers of each cell in a set. Searching means reading one cell and its neighbours.
3. **Which cells?** Geohash (rectangles, simple text prefix), quadtree or S2 (squares that adapt), H3 (hexagons, all neighbours equally far away).
4. **Shard by region,** since a ride in Mumbai never needs drivers from Paris. Watch hot cells such as airports.
5. **Offer with a lease:** the driver is reserved for 15 seconds, by a conditional write.

```text
Example 1: Search in cell 5 and its neighbours

   +----+----+----+
   | 1  | 2  | 3  |     passenger P near the edge of cell 5
   +----+----+----+     nearest driver D is in cell 6!
   | 4  | 5 P|D 6 |     -> always read the neighbours as well,
   +----+----+----+        then compare real distances
   | 7  | 8  | 9  |
   +----+----+----+
```

> **Analogy** 🎬
>
> **Picture it — a city map with squares**
>
> To find the closest pharmacy you do not measure the distance to every pharmacy in the country. You look at your square on the map, B4, and at the squares around it. Then you compare the few that you found.

> **Interactive animation:** `hld-geo-cells`

#### When to Use It & How to Approach Problems with It

1. **Recognise the shape:** "near me". Restaurants, delivery, dating and games all use the same index.
2. **Static or moving?** Places that rarely change can live in a database with a geo index (PostGIS). Moving objects belong in memory.
3. **Turn two dimensions into one key.** Then all the usual tools, such as hash maps, sharding and caching, work again.

```python
def cell(lat, lng, size=0.01):              # about 1.1 km north to south
    return int(lat // size), int(lng // size)


def neighbours(c):
    return [(c[0] + dx, c[1] + dy) for dx in (-1, 0, 1) for dy in (-1, 0, 1)]


drivers = {"d1": (12.9716, 77.5946), "d2": (12.9801, 77.5999), "d3": (13.0500, 77.7000)}
index = {}
for d, (lat, lng) in drivers.items():
    index.setdefault(cell(lat, lng), set()).add(d)

here = cell(12.9795, 77.5950)
print("same cell only :", sorted(index.get(here, set())))  # same cell only : ['d1']
print("with neighbours:", sorted(d for c in neighbours(here) for d in index.get(c, ())))
# with neighbours: ['d1', 'd2']
```

- **Strength — Very cheap updates.** Moving a driver means one set operation, and only if the cell has changed.
- **Weakness — The right cell size varies.** Dense cities need small cells, the countryside large ones. Hierarchical systems offer several levels.
- **Weakness — Straight distance is not driving time.** Rank the closest 20 by estimated arrival time using the road network.

> **Tip**
>
> Uber's H3 uses hexagons because all six neighbours have the same distance from the centre. With squares, the diagonal neighbours are farther away.

### Questions

1. The closest driver is not found although they are 100 metres away

```text
Passenger at the right edge of a cell. Closest driver on the left edge of the next one.
```

#### 1. Look Only at the Own Cell **Wrong near borders**

Cells cut the world at arbitrary lines. Whoever is close to a line sees only part of their surroundings.

```python
# Approach 1: read one cell.
drivers = {"near": (0.99, 1.02), "far": (0.10, 0.10)}
passenger = (0.99, 0.98)


def cell(p):
    return int(p[0]), int(p[1])


found = [d for d, p in drivers.items() if cell(p) == cell(passenger)]
print("found:", found)  # found: ['far']
# Trade-off: a single read, and wrong answers for everyone near a border.
```

```javascript
// Approach 1: read one cell.
const drivers = { near: [0.99, 1.02], far: [0.1, 0.1] };
const passenger = [0.99, 0.98];
const cell = ([x, y]) => `${Math.floor(x)},${Math.floor(y)}`;

const found = Object.keys(drivers).filter((d) => cell(drivers[d]) === cell(passenger));
console.log("found:", found);  // found: [ 'far' ]
// Trade-off: a single read, and wrong answers for everyone near a border.
```

#### 2. Expand in Rings, Then Compare Distances **Exact nearest**

Read ring 0 (own cell), ring 1 (8 neighbours), and so on. Stop only when the best candidate is closer than anything in the next ring could be: the minimum distance to unread cells after ring `r` is the distance to the edge of the read area. That stopping rule makes the result exact.

```python
# Approach 2: grow the search area until nothing outside can be closer.
from math import dist, floor

drivers = {"near": (0.99, 1.02), "far": (0.10, 0.10), "other": (4.5, 4.5)}
index = {}
for d, p in drivers.items():
    index.setdefault((floor(p[0]), floor(p[1])), []).append(d)


def nearest(p, max_ring=10):
    cx, cy = floor(p[0]), floor(p[1])
    best = (float("inf"), None)
    for r in range(max_ring + 1):
        for x in range(cx - r, cx + r + 1):
            for y in range(cy - r, cy + r + 1):
                if max(abs(x - cx), abs(y - cy)) == r:
                    for d in index.get((x, y), []):
                        best = min(best, (dist(p, drivers[d]), d))
        edge = min(p[0] - (cx - r), cx + r + 1 - p[0], p[1] - (cy - r), cy + r + 1 - p[1])
        if best[0] <= edge:
            return best[1], round(best[0], 2), f"rings 0..{r}"
    return best[1], round(best[0], 2), "limit reached"


print(nearest((0.99, 0.98)))  # ('near', 0.04, 'rings 0..1')
print(nearest((4.0, 4.0)))  # ('other', 0.71, 'rings 0..1')
# Time Complexity: O(cells read + drivers in them); independent of the number of all drivers.
```

```javascript
// Approach 2: grow the search area until nothing outside can be closer.
const drivers = { near: [0.99, 1.02], far: [0.1, 0.1], other: [4.5, 4.5] };
const index = new Map();
for (const [d, [x, y]] of Object.entries(drivers)) {
    const key = `${Math.floor(x)},${Math.floor(y)}`;
    index.set(key, [...(index.get(key) ?? []), d]);
}

function nearest([px, py], maxRing = 10) {
    const cx = Math.floor(px), cy = Math.floor(py);
    let best = { distance: Infinity, driver: null };
    for (let r = 0; r <= maxRing; r++) {
        for (let x = cx - r; x <= cx + r; x++) for (let y = cy - r; y <= cy + r; y++) {
            if (Math.max(Math.abs(x - cx), Math.abs(y - cy)) !== r) continue;
            for (const d of index.get(`${x},${y}`) ?? []) {
                const distance = Math.hypot(px - drivers[d][0], py - drivers[d][1]);
                if (distance < best.distance) best = { distance, driver: d };
            }
        }
        const edge = Math.min(px - (cx - r), cx + r + 1 - px, py - (cy - r), cy + r + 1 - py);
        if (best.distance <= edge) return `${best.driver} at ${best.distance.toFixed(2)}, rings 0..${r}`;
    }
    return `${best.driver}, limit reached`;
}

console.log(nearest([0.99, 0.98]));  // near at 0.04, rings 0..1
console.log(nearest([4.0, 4.0]));  // other at 0.71, rings 0..1
// Time Complexity: O(cells read + drivers in them); independent of the number of all drivers.
```

2. Two passengers request a ride, and the same driver is closest to both

```text
Two matcher processes run in parallel. The driver has 15 seconds to answer.
The driver's phone may lose its connection.
```

#### 1. Reserve the Driver With a Lease **One offer at a time**

The matcher first reserves the driver with a conditional write: "available" to "offered to ride 1 until 12:00:15". Only the winner may send the offer. If no answer comes, the lease ends by itself and the matcher goes to the next candidate. Accepting is also conditional: it only works while the lease is still valid.

```python
# Approach: compare-and-set with expiry on the driver's record.
driver = {"ride": None, "until": 0, "state": "available"}


def offer(ride, now, seconds=15):
    free = driver["state"] == "available" or (driver["state"] == "offered" and driver["until"] <= now)
    if not free:
        return f"{ride}: driver busy, try the next one"
    driver.update(ride=ride, until=now + seconds, state="offered")
    return f"{ride}: offered until t={now + seconds}"


def accept(ride, now):
    if driver["state"] == "offered" and driver["ride"] == ride and now < driver["until"]:
        driver["state"] = "on trip"
        return f"{ride}: accepted"
    return f"{ride}: too late"


print(offer("ride-1", now=0))  # ride-1: offered until t=15
print(offer("ride-2", now=1))  # ride-2: driver busy, try the next one
print(offer("ride-2", now=16), "(ride-1 got no answer)")
# ride-2: offered until t=31 (ride-1 got no answer)
print(accept("ride-1", now=17), "|", accept("ride-2", now=18))  # ride-1: too late | ride-2: accepted
# Trade-off: long leases waste time on silent phones; short ones leave no time to think.
```

```javascript
// Approach: compare-and-set with expiry on the driver's record.
const driver = { ride: null, until: 0, state: "available" };

function offer(ride, now, seconds = 15) {
    const free = driver.state === "available" || (driver.state === "offered" && driver.until <= now);
    if (!free) return `${ride}: driver busy, try the next one`;
    Object.assign(driver, { ride, until: now + seconds, state: "offered" });
    return `${ride}: offered until t=${now + seconds}`;
}

function accept(ride, now) {
    if (driver.state !== "offered" || driver.ride !== ride || now >= driver.until) return `${ride}: too late`;
    driver.state = "on trip";
    return `${ride}: accepted`;
}

console.log(offer("ride-1", 0));  // ride-1: offered until t=15
console.log(offer("ride-2", 1));  // ride-2: driver busy, try the next one
console.log(offer("ride-2", 16), "(ride-1 got no answer)");
// ride-2: offered until t=31 (ride-1 got no answer)
console.log(accept("ride-1", 17), "|", accept("ride-2", 18));  // ride-1: too late | ride-2: accepted
// Trade-off: long leases waste time on silent phones; short ones leave no time to think.
```

> **Interactive animation:** `q-driver-lease`

3. Should each passenger simply get the closest driver?

```text
Arrival minutes:          driver X   driver Y
  passenger 1                1          2
  passenger 2                2          9
Requests arrive one second apart.
```

#### 1. Greedy: First Come, Closest Driver **10 minutes in total**

Passenger 1 takes X (1 minute). Passenger 2 is left with Y (9 minutes). Each decision was locally right, and the result is bad.

```python
# Approach 1: assign immediately.
eta = {"p1": {"X": 1, "Y": 2}, "p2": {"X": 2, "Y": 9}}
free, total, plan = {"X", "Y"}, 0, {}
for passenger, options in eta.items():
    best = min(free, key=lambda d: options[d])
    plan[passenger] = best
    total += options[best]
    free.remove(best)
print(plan, "total minutes:", total)  # {'p1': 'X', 'p2': 'Y'} total minutes: 10
# Trade-off: instant answer; fine when drivers are plentiful.
```

```javascript
// Approach 1: assign immediately.
const eta = { p1: { X: 1, Y: 2 }, p2: { X: 2, Y: 9 } };
const free = new Set(["X", "Y"]);
const plan = {};
let total = 0;
for (const [passenger, options] of Object.entries(eta)) {
    const best = [...free].reduce((a, b) => (options[a] <= options[b] ? a : b));
    plan[passenger] = best;
    total += options[best];
    free.delete(best);
}
console.log(plan, "total minutes:", total);  // { p1: 'X', p2: 'Y' } total minutes: 10
// Trade-off: instant answer; fine when drivers are plentiful.
```

#### 2. Collect for Two Seconds, Then Optimise **4 minutes in total**

Collect all requests of a small area for a short window and solve the assignment for the whole group. Two seconds of waiting save minutes of driving. Small groups can be tried exhaustively as here; larger ones use the Hungarian algorithm or min-cost flow.

```python
# Approach 2: best assignment over a small batch.
from itertools import permutations

eta = {"p1": {"X": 1, "Y": 2}, "p2": {"X": 2, "Y": 9}}


def best_assignment(eta):
    passengers = list(eta)
    drivers = list(next(iter(eta.values())))
    plans = (dict(zip(passengers, order)) for order in permutations(drivers, len(passengers)))
    return min(plans, key=lambda plan: sum(eta[p][d] for p, d in plan.items()))


plan = best_assignment(eta)
print(plan, "total minutes:", sum(eta[p][d] for p, d in plan.items()))
# {'p1': 'Y', 'p2': 'X'} total minutes: 4
# Trade-off: O(n!) here; the Hungarian algorithm needs O(n^3). Limit the longest single wait too.
```

```javascript
// Approach 2: best assignment over a small batch.
const eta = { p1: { X: 1, Y: 2 }, p2: { X: 2, Y: 9 } };

function bestAssignment(eta) {
    const passengers = Object.keys(eta);
    const drivers = Object.keys(Object.values(eta)[0]);
    let best = { total: Infinity };
    const search = (i, plan, total) => {
        if (i === passengers.length) { if (total < best.total) best = { plan, total }; return; }
        for (const d of drivers.filter((d) => !Object.values(plan).includes(d))) {
            search(i + 1, { ...plan, [passengers[i]]: d }, total + eta[passengers[i]][d]);
        }
    };
    search(0, {}, 0);
    return best;
}

console.log(bestAssignment(eta));  // { plan: { p1: 'Y', p2: 'X' }, total: 4 }
// Trade-off: O(n!) here; the Hungarian algorithm needs O(n^3). Limit the longest single wait too.
```

<a id="44-design-collaborative-editor"></a>

## 44. Case Study: Collaborative Editing

### Theory

- **Local Edit** `0 ms, before the server` <!-- great -->
- **Goal** `Everyone converges` <!-- great -->
- **Tools** `OT or CRDT` <!-- good -->
- **Unit** `Operations, not documents` <!-- good -->

Several people type in one document. Each must see their own letters at once, without waiting for a server. So all copies differ for a moment, and the system must bring them back together **without locks and without losing a letter**.

#### Requirements

1. **Functional:** edit together, see other cursors, history, offline work.
2. **Non-functional:** local changes appear instantly; others see them within about 200 ms; all copies end up identical (**convergence**).
3. **Scale per document is small:** 100 people at most, usually 2 to 5. The number of *documents* is large.

#### Estimates

1. 1 million open documents x 2 editors x 1 operation per second (grouped typing): 2 million operations per second, spread over many documents.
2. One document creates perhaps 100 KB of operations per hour. Take a snapshot every few hundred operations.
3. A server that owns 10,000 documents handles 20,000 operations per second in memory. 100 servers are enough.

#### API and Data

1. WebSocket per open document: `op(doc, base_version, change)`, `ack(version)`, `cursor(position)`.
2. `operations(doc_id, version, op)`: append-only log. `snapshots(doc_id, version, content)`.

#### From Simple to Good

1. **Baseline:** send the whole document when saving. The last one wins, everyone else's text is gone.
2. **Lock paragraphs:** safe, and annoying. A forgotten lock blocks the others.
3. **Send operations** such as "insert X at position 5". The problem: position 5 means something else after another person's insertion.
4. **Operational transformation (OT):** a central server orders the operations and *shifts positions* to account for those that happened in between.
5. **CRDT** (conflict-free replicated data type): each character has a permanent unique ID. "Insert after character a7" is always clear, in whatever order it arrives. This also works offline and without a central server.

```text
Example 1: Why positions break

  text "CAT",  Ana inserts "H" at 1 -> "CHAT"
               Bob (still sees "CAT") inserts "S" at 3 -> "CATS"

  Applying Bob's operation unchanged to "CHAT":  "CHAST"   wrong
  Transformed: Ana inserted before 3, so 3 -> 4:  "CHATS"   right
```

> **Analogy** 🎬
>
> **Picture it — directions in a changing queue**
>
> "Stand behind the fifth person" becomes wrong as soon as somebody joins further ahead. Either somebody keeps correcting the number: "now the sixth" (OT). Or you say "stand behind Maria", which stays right whatever happens (CRDT).

> **Interactive animation:** `hld-ot`

#### When to Use It & How to Approach Problems with It

1. **Always online with a server?** OT is proven and compact.
2. **Offline first, or without a central server?** CRDT, from a library such as Yjs or Automerge.
3. **Few collisions,** such as forms or settings? Versions per field are enough. Not every shared screen needs a text algorithm.

```python
def apply(text, op):
    pos, ch = op
    return text[:pos] + ch + text[pos:]


def transform(op, other):
    """Shift op's position if `other` inserted before it."""
    return (op[0] + 1, op[1]) if other[0] <= op[0] else op


ana, bob = (1, "H"), (3, "S")
print("naive      :", apply(apply("CAT", ana), bob))  # naive      : CHAST
print("transformed:", apply(apply("CAT", ana), transform(bob, ana)))  # transformed: CHATS
print("other order:", apply(apply("CAT", bob), transform(ana, bob)))  # other order: CHATS
```

- **Strength — No waiting.** Typing always feels local.
- **Weakness — OT is hard to get right.** Every pair of operation types needs a rule. Use an existing library.
- **Weakness — CRDTs keep more data.** IDs, and markers for deleted characters, must be stored and cleaned up at some point.

> **Key idea**
>
> Convergence means "same text for everyone". It does not mean "sensible text". If two people rewrite the same sentence, the result is identical everywhere and may still read strangely.

### Questions

1. Two people insert at exactly the same position

```text
Text "AB". Ana inserts "x" at 1. Bob inserts "y" at 1. Everyone must end with the same text.
```

#### 1. Transform Without a Tie Rule **Copies diverge**

If each side shifts the *other* operation, Ana gets "AxyB" and Bob gets "AyxB". Both followed the rule, and the documents differ for ever.

```python
# Approach 1: equal positions are always shifted; the order of arrival decides.
def apply(text, op):
    return text[:op[0]] + op[1] + text[op[0]:]


def transform(op, other):
    return (op[0] + 1, op[1]) if other[0] <= op[0] else op


ana, bob = (1, "x"), (1, "y")
print("at Ana:", apply(apply("AB", ana), transform(bob, ana)))  # at Ana: AxyB
print("at Bob:", apply(apply("AB", bob), transform(ana, bob)))  # at Bob: AyxB
# Trade-off: none; an ambiguous rule means divergence.
```

```javascript
// Approach 1: equal positions are always shifted; the order of arrival decides.
const apply = (text, [pos, ch]) => text.slice(0, pos) + ch + text.slice(pos);
const transform = ([pos, ch], [otherPos]) => (otherPos <= pos ? [pos + 1, ch] : [pos, ch]);

const ana = [1, "x"], bob = [1, "y"];
console.log("at Ana:", apply(apply("AB", ana), transform(bob, ana)));  // at Ana: AxyB
console.log("at Bob:", apply(apply("AB", bob), transform(ana, bob)));  // at Bob: AyxB
// Trade-off: none; an ambiguous rule means divergence.
```

#### 2. Break Ties by a Fixed Property **Both get the same text**

The decision must depend only on facts that both sides know, such as the user ID. "The smaller ID goes first" gives the same answer everywhere, regardless of who applied what first.

```python
# Approach 2: equal positions are ordered by site id.
def apply(text, op):
    return text[:op[0]] + op[1] + text[op[0]:]


def transform(op, other):
    pos, ch, site = op
    before = other[0] < pos or (other[0] == pos and other[2] < site)
    return (pos + 1, ch, site) if before else op


ana, bob = (1, "x", "ana"), (1, "y", "bob")
print("at Ana:", apply(apply("AB", ana), transform(bob, ana)))  # at Ana: AxyB
print("at Bob:", apply(apply("AB", bob), transform(ana, bob)))  # at Bob: AxyB
# Trade-off: the order is arbitrary but identical, and that is all convergence needs.
```

```javascript
// Approach 2: equal positions are ordered by site id.
const apply = (text, [pos, ch]) => text.slice(0, pos) + ch + text.slice(pos);

function transform([pos, ch, site], [otherPos, , otherSite]) {
    const before = otherPos < pos || (otherPos === pos && otherSite < site);
    return [before ? pos + 1 : pos, ch, site];
}

const ana = [1, "x", "ana"], bob = [1, "y", "bob"];
console.log("at Ana:", apply(apply("AB", ana), transform(bob, ana)));  // at Ana: AxyB
console.log("at Bob:", apply(apply("AB", bob), transform(ana, bob)));  // at Bob: AxyB
// Trade-off: the order is arbitrary but identical, and that is all convergence needs.
```

2. Build a tiny text CRDT that works offline

```text
Operations may arrive in a different order at each device, and more than once.
Result must be the same everywhere.
```

#### 1. Characters With Permanent IDs **Any order, any repetition**

Every character gets a unique ID `(counter, site)` and remembers the character it was inserted after. Characters with the same predecessor are sorted by ID, newest first. Deleting only marks a character, because others may still refer to it. The document is then a *set* of characters, and a union of sets does not depend on order.

```python
# Approach: replicated tree of characters (simplified RGA); state = set of operations.
from itertools import permutations


def render(ops):
    children, deleted = {}, {o[1] for o in ops if o[0] == "del"}
    for o in ops:
        if o[0] == "ins":
            _, cid, after, ch = o
            children.setdefault(after, []).append((cid, ch))
    out = []

    def visit(node):
        for cid, ch in sorted(children.get(node, []), reverse=True):   # same rule everywhere
            if cid not in deleted:
                out.append(ch)
            visit(cid)

    visit(None)
    return "".join(out)


ops = [
    ("ins", (1, "a"), None, "C"), ("ins", (2, "a"), (1, "a"), "A"), ("ins", (3, "a"), (2, "a"), "T"),
    ("ins", (4, "a"), (1, "a"), "H"),       # Ana: H after C
    ("ins", (4, "b"), (3, "a"), "S"),       # Bob, offline: S after T
]
results = {render(set(order)) for order in permutations(ops)}
print("all 120 arrival orders give:", results)  # all 120 arrival orders give: {'CHATS'}
print("with a duplicate and a deletion:", render(set(ops + ops[:2] + [("del", (4, "a"))])))
# with a duplicate and a deletion: CATS
# Trade-off: IDs take more space than the text; libraries compress them well.
```

```javascript
// Approach: replicated tree of characters (simplified RGA); state = set of operations.
function render(ops) {
    const chars = new Map(), deleted = new Set();
    for (const o of ops) o.del ? deleted.add(o.del) : chars.set(o.id, o); // duplicates collapse
    const children = new Map();
    for (const c of chars.values()) children.set(c.after, [...(children.get(c.after) ?? []), c]);
    const visit = (node) => (children.get(node) ?? [])
        .sort((x, y) => (x.id < y.id ? 1 : -1)) // same rule everywhere
        .map((c) => (deleted.has(c.id) ? "" : c.ch) + visit(c.id))
        .join("");
    return visit(null);
}

const ops = [
    { id: "1a", after: null, ch: "C" }, { id: "2a", after: "1a", ch: "A" }, { id: "3a", after: "2a", ch: "T" },
    { id: "4a", after: "1a", ch: "H" }, // Ana: H after C
    { id: "4b", after: "3a", ch: "S" }, // Bob, offline: S after T
];
console.log("in order:", render(ops), "| reversed:", render([...ops].reverse()));
// in order: CHATS | reversed: CHATS
console.log("with a duplicate and a deletion:", render([...ops, ops[0], { del: "4a" }]));
// with a duplicate and a deletion: CATS
// Trade-off: IDs take more space than the text; libraries compress them well.
```

> **Interactive animation:** `q-crdt`

3. Opening an old document is slow: 400,000 operations must be replayed

```text
The log is the truth. Loading replays everything. 1 ms per 1,000 operations plus reading the log.
```

#### 1. Snapshot Plus Tail **At most 500 operations**

Save the complete state now and then together with its version. To open the document, load the newest snapshot and replay only the operations after it. Old operations move to cheap storage for the history view. Snapshots are derived data: if one is damaged, use the previous one.

```python
# Approach: periodic snapshots bound the replay length.
def open_document(log_length, snapshot_every=None):
    if snapshot_every is None:
        return {"replayed": log_length}
    version = log_length // snapshot_every * snapshot_every
    return {"snapshot": version, "replayed": log_length - version}


print(open_document(400_123))  # {'replayed': 400123}
print(open_document(400_123, snapshot_every=500))  # {'snapshot': 400000, 'replayed': 123}
log = [("+", c) for c in "hello world"]
snapshot = (5, "hello")
state = snapshot[1] + "".join(c for _, c in log[snapshot[0]:])
print(state, "| same as full replay:", state == "".join(c for _, c in log))
# hello world | same as full replay: True
# Trade-off: frequent snapshots cost storage; make them in the background, not while typing.
```

```javascript
// Approach: periodic snapshots bound the replay length.
function openDocument(logLength, snapshotEvery = null) {
    if (!snapshotEvery) return { replayed: logLength };
    const version = Math.floor(logLength / snapshotEvery) * snapshotEvery;
    return { snapshot: version, replayed: logLength - version };
}

console.log(openDocument(400123));  // { replayed: 400123 }
console.log(openDocument(400123, 500));  // { snapshot: 400000, replayed: 123 }
const log = [..."hello world"];
const snapshot = { version: 5, text: "hello" };
const state = snapshot.text + log.slice(snapshot.version).join("");
console.log(state, "| same as full replay:", state === log.join(""));
// hello world | same as full replay: true
// Trade-off: frequent snapshots cost storage; make them in the background, not while typing.
```

<a id="45-design-web-crawler"></a>

## 45. Case Study: Web Crawler

### Theory

- **Limit** `Politeness, not bandwidth` <!-- ok -->
- **Core** `The URL frontier` <!-- great -->
- **Seen Before?** `Bloom filter + store` <!-- good -->
- **Danger** `Endless traps` <!-- bad -->

A crawler is a loop: take a URL, fetch the page, extract links, add the new ones. The loop is ten lines long. The design work lies in doing it a billion times without fetching anything twice, without overloading any website, and without getting lost in pages that generate links for ever.

#### Requirements

1. **Functional:** start from seed URLs, fetch pages, store them, follow links, visit again when pages change.
2. **Non-functional:** 1 billion pages per month; respect `robots.txt`; at most one request per second per host; continue after crashes.
3. **Out of scope:** running JavaScript for every page. Mention it as an expensive second path.

#### Estimates

1. `1B / 2.6M s = 400` pages per second on average, 1,000 at the peak.
2. 100 KB per page, compressed to 25 KB: 25 TB per month.
3. Each page has about 50 links: 20,000 "seen before?" checks per second.
4. 10 billion known URLs at 10 bits each: a Bloom filter of 12.5 GB.

#### API and Data

1. **Frontier:** the URLs waiting to be fetched, by priority and by host.
2. `urls(url_hash, url, last_fetched, next_fetch, content_hash)`.
3. Page content in object storage, named by the hash of the content.

#### From Simple to Good

1. **Baseline:** one queue, many workers. Links of a page mostly point to the *same* site, so 100 workers suddenly hit one small server.
2. **One queue per host,** and one worker responsible for it. A schedule says when each host may be visited again.
3. **Front queues for priority, back queues for politeness.** Important pages enter first, and hosts stay protected.
4. **Do not fetch twice:** normalise the URL, check the Bloom filter. Recognise equal *content* by its hash.
5. **Protect yourself:** limits on depth, on pages per host, on size, and on time.

```text
Example 1: The loop with its components

  seeds -> [frontier: priority -> per host] -> [fetcher] -> [content store]
               ^                                  |  DNS cache, robots.txt cache
               |                                  v
        [seen? Bloom + DB] <- [normalise] <- [parser: extract links]
```

> **Analogy** 🎬
>
> **Picture it — a polite door-to-door survey**
>
> You have a list of a million addresses. You do not ring at the same house every second. You keep a card per street with the time at which you may return, cross off houses you have visited, and when a corridor has the same door for the hundredth time, you turn around.

> **Interactive animation:** `hld-frontier`

#### When to Use It & How to Approach Problems with It

1. **Recognise the shape:** a graph of unknown size, explored by many workers. Import jobs, link checkers and data discovery look the same.
2. **Find the real limit.** Here it is what others allow you to do, not your hardware.
3. **Make the state durable.** A crawl runs for weeks, so every worker must be replaceable at any moment.

```python
from urllib.parse import urlsplit, urlunsplit, parse_qsl, urlencode

DROP = {"utm_source", "utm_medium", "sessionid"}


def normalise(url):
    p = urlsplit(url)
    query = urlencode(sorted((k, v) for k, v in parse_qsl(p.query) if k not in DROP))
    return urlunsplit((p.scheme.lower(), p.netloc.lower(), p.path.rstrip("/") or "/", query, ""))


variants = ["HTTP://Shop.com/a/?b=2&a=1", "http://shop.com/a?a=1&b=2&utm_source=x", "http://shop.com/a/?a=1&b=2#top"]
print({normalise(u) for u in variants})  # {'http://shop.com/a?a=1&b=2'}
```

- **Strength — Splits naturally by host.** Each worker owns a set of hosts, including their limits and DNS entries.
- **Weakness — Large hosts are bottlenecks.** One million pages at one per second take 11 days. Ask for a site map or a feed.
- **Weakness — The web is hostile.** Broken HTML, endless redirects, huge files and slow servers are normal. Limit everything.

> **Warning**
>
> `robots.txt` is a convention and not a lock. Ignoring it gets you blocked and may have legal consequences. Read it per host, cache it for about a day, and identify your crawler honestly.

### Questions

1. The crawler takes down a small website

```text
A page of tiny.org has 100 links to tiny.org. 50 workers take URLs from one shared queue.
```

#### 1. One Shared Queue **50 requests at once**

Links are local: neighbours in the queue usually belong to the same host. First in, first out therefore creates bursts against a single server.

```python
# Approach 1: workers take whatever comes next.
from collections import Counter

queue = [f"tiny.org/{i}" for i in range(100)] + [f"big.com/{i}" for i in range(100)]
first_second = queue[:50]                # 50 workers, one request each
print(Counter(u.split("/")[0] for u in first_second))  # Counter({'tiny.org': 50})
# Trade-off: maximum throughput for you, an attack for tiny.org.
```

```javascript
// Approach 1: workers take whatever comes next.
const queue = [
    ...Array.from({ length: 100 }, (_, i) => `tiny.org/${i}`),
    ...Array.from({ length: 100 }, (_, i) => `big.com/${i}`),
];
const counts = {};
for (const url of queue.slice(0, 50)) { // 50 workers, one request each
    const host = url.split("/")[0];
    counts[host] = (counts[host] ?? 0) + 1;
}
console.log(counts);  // { 'tiny.org': 50 }
// Trade-off: maximum throughput for you, an attack for tiny.org.
```

#### 2. Queue per Host Plus a Heap of Next Times **1 request per second per host**

Keep one queue per host and a heap ordered by "may be visited again at". A worker takes the host with the earliest time, fetches one page and puts the host back with a later time. No waiting worker is needed per host.

```python
# Approach 2: heap of (next allowed time, host).
import heapq
from collections import defaultdict, deque


class Frontier:
    def __init__(self, delay=1.0):
        self.delay, self.queues, self.heap = delay, defaultdict(deque), []

    def add(self, url, now=0.0):
        host = url.split("/")[0]
        if not self.queues[host]:
            heapq.heappush(self.heap, (now, host))
        self.queues[host].append(url)

    def next(self, now):
        if not self.heap or self.heap[0][0] > now:
            return None
        _, host = heapq.heappop(self.heap)
        url = self.queues[host].popleft()
        if self.queues[host]:
            heapq.heappush(self.heap, (now + self.delay, host))
        return url


f = Frontier()
for u in ("tiny.org/1", "tiny.org/2", "tiny.org/3", "big.com/1", "big.com/2"):
    f.add(u)
for now in (0.0, 0.0, 0.0, 1.0, 1.0, 2.0):
    print(now, f.next(now))
    # 0.0 big.com/1
    # 0.0 tiny.org/1
    # 0.0 None
    # 1.0 big.com/2
    # 1.0 tiny.org/2
    # 2.0 tiny.org/3
# Time Complexity: O(log hosts) per URL. (A host that empties should also remember its last visit.)
```

```javascript
// Approach 2: hosts ordered by next allowed time (sorted array for brevity; use a heap).
class Frontier {
    constructor(delay = 1) { this.delay = delay; this.queues = new Map(); this.ready = []; }
    schedule(time, host) { this.ready.push([time, host]); this.ready.sort((a, b) => a[0] - b[0]); }
    add(url, now = 0) {
        const host = url.split("/")[0];
        if (!this.queues.get(host)?.length) { this.queues.set(host, []); this.schedule(now, host); }
        this.queues.get(host).push(url);
    }
    next(now) {
        if (!this.ready.length || this.ready[0][0] > now) return null;
        const [, host] = this.ready.shift();
        const url = this.queues.get(host).shift();
        if (this.queues.get(host).length) this.schedule(now + this.delay, host);
        return url;
    }
}

const f = new Frontier();
["tiny.org/1", "tiny.org/2", "tiny.org/3", "big.com/1", "big.com/2"].forEach((u) => f.add(u));
for (const now of [0, 0, 0, 1, 1, 2]) console.log(now, f.next(now));
// 0 tiny.org/1
// 0 big.com/1
// 0 null
// 1 tiny.org/2
// 1 big.com/2
// 2 tiny.org/3
// Time Complexity: O(log hosts) per URL with a heap.
```

2. A calendar page links to "next month" for ever

```text
/cal?m=1 -> /cal?m=2 -> /cal?m=3 ... every URL is new, every page is valid.
```

#### 1. Budgets and Similarity Checks **Stops after a few pages**

No single test recognises every trap, so combine limits: a maximum depth, a budget of pages per host that grows with the host's importance, and a check for pages that hardly differ from what we already have. When a pattern of URLs produces only near-duplicates, stop following it.

```python
# Approach: stop a URL pattern that keeps producing nearly identical pages.
import re


def words(text):
    return set(text.split())


def similar(a, b):
    return len(a & b) / len(a | b)


def crawl(max_same=3, budget=1000):
    seen, repeats, fetched = {}, {}, 0
    url_number = 1
    while fetched < budget:
        url = f"/cal?m={url_number}"
        pattern = re.sub(r"\d+", "N", url)
        if repeats.get(pattern, 0) >= max_same:
            return f"stopped at {url}: pattern {pattern} gives near-duplicates"
        page = words(f"calendar no events this month next previous month-{url_number}")
        fetched += 1
        if pattern in seen and similar(seen[pattern], page) > 0.7:
            repeats[pattern] = repeats.get(pattern, 0) + 1
        seen[pattern] = page
        url_number += 1
    return "budget used up"


print(crawl())  # stopped at /cal?m=5: pattern /cal?m=N gives near-duplicates
# Trade-off: a useful archive with similar pages may be cut short; let important sites have more.
```

```javascript
// Approach: stop a URL pattern that keeps producing nearly identical pages.
const words = (text) => new Set(text.split(" "));
function similar(a, b) {
    const common = [...a].filter((w) => b.has(w)).length;
    return common / (a.size + b.size - common);
}

function crawl(maxSame = 3, budget = 1000) {
    const seen = new Map(), repeats = new Map();
    for (let n = 1; n <= budget; n++) {
        const url = `/cal?m=${n}`;
        const pattern = url.replace(/\d+/g, "N");
        if ((repeats.get(pattern) ?? 0) >= maxSame) return `stopped at ${url}: pattern ${pattern} gives near-duplicates`;
        const page = words(`calendar no events this month next previous month-${n}`);
        if (seen.has(pattern) && similar(seen.get(pattern), page) > 0.7) {
            repeats.set(pattern, (repeats.get(pattern) ?? 0) + 1);
        }
        seen.set(pattern, page);
    }
    return "budget used up";
}

console.log(crawl());  // stopped at /cal?m=5: pattern /cal?m=N gives near-duplicates
// Trade-off: a useful archive with similar pages may be cut short; let important sites have more.
```

3. When should each page be visited again?

```text
A news page changes hourly, a legal notice once a year.
Budget: 400 fetches per second for 10 billion known pages.
```

#### 1. Fixed Interval **290 days for everybody**

The budget divided by all pages gives one visit every 290 days. That is far too rare for news and wasteful for the notice.

```python
# Approach 1: everyone waits equally long.
print("days between visits:", round(10e9 / 400 / 86_400))  # days between visits: 289
# Trade-off: fair to pages and useless for readers.
```

```javascript
// Approach 1: everyone waits equally long.
console.log("days between visits:", Math.round(10e9 / 400 / 86400));  // days between visits: 289
// Trade-off: fair to pages and useless for readers.
```

#### 2. Adapt to Observed Changes **Converges to each page's rhythm**

If the content hash changed, halve the interval. If not, increase it by half. Keep it between an hour and a year. Each page finds its own rhythm without any manual list. Conditional requests (`If-None-Match`) make unchanged visits very cheap.

```python
# Approach 2: multiplicative adaptation per page.
def simulate(change_every_h, visits=14, interval=24.0):
    now, version = 0.0, 0
    for _ in range(visits):
        now += interval
        current = int(now // change_every_h)
        interval = interval / 2 if current != version else interval * 1.5
        interval = min(max(interval, 1.0), 8760.0)
        version = current
    return round(interval, 1)


print("changes hourly   -> visit every", simulate(1), "h")  # changes hourly   -> visit every 1.0 h
print("changes daily    -> visit every", simulate(24), "h")  # changes daily    -> visit every 9.6 h
print("changes yearly   -> visit every", simulate(8760), "h")  # changes yearly   -> visit every 2335.4 h
# Trade-off: multiply by importance as well; a rarely read page may be out of date.
```

```javascript
// Approach 2: multiplicative adaptation per page.
function simulate(changeEveryH, visits = 14, interval = 24) {
    let now = 0, version = 0;
    for (let i = 0; i < visits; i++) {
        now += interval;
        const current = Math.floor(now / changeEveryH);
        interval = current !== version ? interval / 2 : interval * 1.5;
        interval = Math.min(Math.max(interval, 1), 8760);
        version = current;
    }
    return interval.toFixed(1);
}

console.log("changes hourly   -> visit every", simulate(1), "h");  // changes hourly   -> visit every 1.0 h
console.log("changes daily    -> visit every", simulate(24), "h");  // changes daily    -> visit every 9.6 h
console.log("changes yearly   -> visit every", simulate(8760), "h");
// changes yearly   -> visit every 2335.4 h
// Trade-off: multiply by importance as well; a rarely read page may be out of date.
```

> **Interactive animation:** `q-recrawl`

<a id="46-design-ad-aggregation"></a>

## 46. Case Study: Ad-Click & Metrics Aggregation

### Theory

- **Input** `Endless event stream` <!-- good -->
- **Output** `Counts per minute` <!-- good -->
- **Hard Part** `Late + duplicate events` <!-- bad -->
- **Safety** `Raw events + recount` <!-- great -->

Every click on an advertisement is an event. Advertisers want charts within a minute, and invoices must be exact. The same design serves metrics, IoT sensors and gaming statistics: **ingest, aggregate in time windows, store, query**.

#### Requirements

1. **Functional:** clicks per ad per minute; the top 100 ads; filters by country and device.
2. **Non-functional:** visible within a minute; billing exact; no lost events; survive a tenfold peak.
3. **Ask:** who looks at the numbers and what do they decide with them? Dashboards accept corrections, invoices do not.

#### Estimates

1. 10 billion clicks per day: 115,000 per second, 500,000 at the peak.
2. 200 bytes each: 2 TB per day of raw events.
3. 2 million active ads x 1,440 minutes = 2.9 billion rows per day at most. After aggregation it is a fraction of that, since most ads have no click in most minutes.

#### API and Data

1. `click(event_id, ad_id, event_time, country, device)`: appended to a log partitioned by `ad_id`.
2. `agg(ad_id, minute, country, device, clicks)` in a column-oriented (OLAP) store.
3. Raw events also go to object storage, for exact recounts.

#### From Simple to Good

1. **Baseline:** insert each click into a database and run `GROUP BY`. 500,000 inserts per second and slow queries over billions of rows.
2. **Log in front:** it absorbs peaks, and several consumers can read the same events.
3. **Stream aggregation:** a processor keeps counters per ad and minute in memory and writes only the sums.
4. **Event time, not arrival time.** A phone in a tunnel delivers clicks minutes later. They belong to the minute in which they *happened*.
5. **Watermark:** a statement such as "I have probably seen everything up to 12:04". It decides when a window is closed.
6. **Recount nightly** from the raw events. The exact numbers replace the quick ones.

```text
Example 1: One stream, two results

  clicks -> [log, by ad_id] -> [stream: 1-min windows] -> [OLAP store] -> dashboard
                 |                                             ^
                 '-> [object storage: raw] -> [nightly exact recount]
```

> **Analogy** 🎬
>
> **Picture it — counting votes on election night**
>
> The television shows projections within minutes (stream). Postal votes arrive late and still belong to election day (event time). At some moment you close the count for the evening (watermark). The official result comes from counting the paper ballots again (batch).

> **Interactive animation:** `hld-watermark`

#### When to Use It & How to Approach Problems with It

1. **Recognise the shape:** many small events, few summary numbers. Aggregate early and keep raw data cheaply.
2. **Ask about lateness and duplicates.** They cause most wrong numbers.
3. **Can the sums be combined?** Counts and sums can. Averages need sum and count. Distinct counts need HyperLogLog ([Topic 24](#24-probabilistic-structures)).

```python
from collections import Counter

clicks = [("ad1", 12 * 60 + 1), ("ad1", 12 * 60 + 59), ("ad2", 12 * 60 + 5), ("ad1", 13 * 60 + 2)]   # seconds


def per_minute(events):
    return Counter((ad, second // 60) for ad, second in events)


print(dict(per_minute(clicks)))  # {('ad1', 12): 2, ('ad2', 12): 1, ('ad1', 13): 1}
print("events in:", len(clicks), "| rows out:", len(per_minute(clicks)))  # events in: 4 | rows out: 3
```

- **Strength — Queries are fast.** They read sums, not billions of events.
- **Weakness — Dimensions multiply.** Ad x minute x country x device x browser can produce more rows than there are events. Aggregate only what is queried.
- **Weakness — Two code paths can disagree.** Use the same aggregation code for stream and batch.

> **Interview**
>
> State clearly which number is used for what: "The dashboard may be 1% off for some minutes. Invoices only use the recount." That sentence resolves most of the tension in this problem.

### Questions

1. A click from 12:00 arrives at 12:03. In which minute does it count?

```text
Events (event time -> arrival): 12:00 -> 12:00, 12:01 -> 12:01, 12:00 -> 12:03
```

#### 1. Count by Arrival Time **Charts depend on the network**

The click lands in 12:03. If a mobile network fails for ten minutes, the chart shows a hole and then a peak that never happened. Counting again tomorrow gives different results.

```python
# Approach 1: the server's clock at arrival decides.
from collections import Counter

events = [("12:00", "12:00"), ("12:01", "12:01"), ("12:00", "12:03")]     # (happened, arrived)
print("by arrival:", dict(Counter(arrived for _, arrived in events)))
# by arrival: {'12:00': 1, '12:01': 1, '12:03': 1}
print("truth     :", dict(Counter(happened for happened, _ in events)))
# truth     : {'12:00': 2, '12:01': 1}
# Trade-off: simple, and fine for measuring your own server's load.
```

```javascript
// Approach 1: the server's clock at arrival decides.
const events = [["12:00", "12:00"], ["12:01", "12:01"], ["12:00", "12:03"]]; // [happened, arrived]
const count = (keys) => keys.reduce((c, k) => ({ ...c, [k]: (c[k] ?? 0) + 1 }), {});
console.log("by arrival:", count(events.map((e) => e[1])));
// by arrival: { '12:00': 1, '12:01': 1, '12:03': 1 }
console.log("truth     :", count(events.map((e) => e[0])));  // truth     : { '12:00': 2, '12:01': 1 }
// Trade-off: simple, and fine for measuring your own server's load.
```

#### 2. Event Time, Watermark and Corrections **Right, with a defined delay**

Assign by the time of the event. Keep a window open until the watermark (largest event time seen minus an allowed delay) passes its end, then publish. If something arrives even later, send a *correction* or leave it to the nightly recount. The allowed delay is the trade-off between speed and completeness.

```python
# Approach 2: windows close by watermark; later events become corrections.
from collections import Counter


def process(events, allowed_delay):
    open_windows, closed, log, newest = Counter(), {}, [], 0
    for minute in events:                         # event times, in order of arrival
        newest = max(newest, minute)
        if minute in closed:
            closed[minute] += 1
            log.append(f"correction {minute}->{closed[minute]}")
        else:
            open_windows[minute] += 1
        for m in sorted(open_windows):
            if m < newest - allowed_delay:
                closed[m] = open_windows.pop(m)
                log.append(f"publish {m}->{closed[m]}")
    return log


arrivals = [0, 1, 0, 2, 3, 4, 0, 5]
print("delay 1:", process(arrivals, allowed_delay=1))
# delay 1: ['publish 0->2', 'publish 1->1', 'publish 2->1', 'correction 0->3', 'publish 3->1']
print("delay 3:", process(arrivals, allowed_delay=3))
# delay 3: ['publish 0->2', 'correction 0->3', 'publish 1->1']
# Trade-off: a larger delay means fewer corrections and later charts.
```

```javascript
// Approach 2: windows close by watermark; later events become corrections.
function process(events, allowedDelay) {
    const open = new Map(), closed = new Map(), log = [];
    let newest = 0;
    for (const minute of events) { // event times, in order of arrival
        newest = Math.max(newest, minute);
        if (closed.has(minute)) {
            closed.set(minute, closed.get(minute) + 1);
            log.push(`correction ${minute}->${closed.get(minute)}`);
        } else open.set(minute, (open.get(minute) ?? 0) + 1);
        for (const m of [...open.keys()].sort((a, b) => a - b)) {
            if (m < newest - allowedDelay) {
                closed.set(m, open.get(m));
                open.delete(m);
                log.push(`publish ${m}->${closed.get(m)}`);
            }
        }
    }
    return log;
}

const arrivals = [0, 1, 0, 2, 3, 4, 0, 5];
console.log("delay 1:", process(arrivals, 1));
// delay 1: [
//   'publish 0->2',
//   'publish 1->1',
//   'publish 2->1',
//   'correction 0->3',
//   'publish 3->1'
// ]
console.log("delay 3:", process(arrivals, 3));
// delay 3: [ 'publish 0->2', 'correction 0->3', 'publish 1->1' ]
// Trade-off: a larger delay means fewer corrections and later charts.
```

2. The aggregator crashes and reads some events again. Are clicks counted twice?

```text
It reads offsets 0..99, writes the sums, then crashes before saving its position.
After the restart it reads 0..99 again.
```

#### 1. Add to the Stored Sum **Counted twice**

`clicks = clicks + 100` applied twice adds 200. An increment is not idempotent.

```python
# Approach 1: increments repeated after a crash.
store = {"ad1": 0}
position = 0


def run(crash_before_commit):
    global position
    store["ad1"] += 100              # offsets position..position+99
    if crash_before_commit:
        return
    position += 100


run(crash_before_commit=True)
run(crash_before_commit=False)
print("counted:", store["ad1"], "| real clicks: 100")  # counted: 200 | real clicks: 100
# Trade-off: acceptable for rough monitoring, not for money.
```

```javascript
// Approach 1: increments repeated after a crash.
const store = { ad1: 0 };
let position = 0;

function run(crashBeforeCommit) {
    store.ad1 += 100; // offsets position..position+99
    if (crashBeforeCommit) return;
    position += 100;
}

run(true);
run(false);
console.log("counted:", store.ad1, "| real clicks: 100");  // counted: 200 | real clicks: 100
// Trade-off: acceptable for rough monitoring, not for money.
```

#### 2. Store Sum and Position Together **Counted once**

Write the new sum **and** the position in one transaction. After a crash, both are old or both are new. The rule in general: *output and progress must be stored atomically*. Stream processors such as Flink do this through checkpoints and transactional writes.

```python
# Approach 2: output and progress change together or not at all.
state = {"ad1": 0, "position": 0}
LOG = ["ad1"] * 250                                  # 250 clicks


def run(batch=100, crash_before_commit=False):
    new = dict(state)
    events = LOG[new["position"]: new["position"] + batch]
    new["ad1"] += len(events)
    new["position"] += len(events)
    if crash_before_commit:
        return "crash, nothing changed"
    state.update(new)                                # one transaction
    return dict(state)


print(run(crash_before_commit=True))  # crash, nothing changed
for _ in range(4):
    result = run()
print(result)  # {'ad1': 250, 'position': 250}
# Trade-off: output and position must live in the same store, or the sink must be idempotent.
```

```javascript
// Approach 2: output and progress change together or not at all.
let state = { ad1: 0, position: 0 };
const LOG = Array(250).fill("ad1"); // 250 clicks

function run({ batch = 100, crashBeforeCommit = false } = {}) {
    const events = LOG.slice(state.position, state.position + batch);
    const next = { ad1: state.ad1 + events.length, position: state.position + events.length };
    if (crashBeforeCommit) return "crash, nothing changed";
    state = next; // one transaction
    return state;
}

console.log(run({ crashBeforeCommit: true }));  // crash, nothing changed
for (let i = 0; i < 4; i++) run();
console.log(state);  // { ad1: 250, position: 250 }
// Trade-off: output and position must live in the same store, or the sink must be idempotent.
```

> **Interactive animation:** `q-stream-commit`

3. One ad gets 30% of all clicks and overloads its partition

```text
Partitioned by ad_id. 500,000 clicks/s in total, so ad "super" has 150,000/s.
One aggregator handles 50,000/s.
```

#### 1. Two-Stage Aggregation **150,000 events become 10 per second**

Counting can be split up. Stage 1: spread the busy ad over many partitions and compute partial sums per second. Stage 2: add up the partial sums by `ad_id`. Its input is tiny, so one worker can handle any ad. It works for everything that can be combined: sums, counts, maxima, HyperLogLogs.

```python
# Approach: local pre-aggregation, then a global merge.
from collections import Counter


def two_stage(events, workers):
    partial = [Counter() for _ in range(workers)]
    for i, ad in enumerate(events):
        partial[i % workers][ad] += 1          # any worker may count any ad
    merged, rows = Counter(), 0
    for p in partial:
        rows += len(p)
        merged.update(p)
    return merged, rows, max(sum(p.values()) for p in partial)


events = ["super" if i % 10 < 3 else f"ad{i % 7}" for i in range(500_000)]
merged, rows, busiest = two_stage(events, workers=10)
print("super:", merged["super"], "| busiest worker:", busiest, "| rows into stage 2:", rows)
# super: 150000 | busiest worker: 50000 | rows into stage 2: 52
# Trade-off: one extra step of delay; medians and exact distinct counts cannot be split like this.
```

```javascript
// Approach: local pre-aggregation, then a global merge.
function twoStage(events, workers) {
    const partial = Array.from({ length: workers }, () => new Map());
    events.forEach((ad, i) => { // any worker may count any ad
        const p = partial[i % workers];
        p.set(ad, (p.get(ad) ?? 0) + 1);
    });
    const merged = new Map();
    let rows = 0;
    for (const p of partial) for (const [ad, n] of p) { rows++; merged.set(ad, (merged.get(ad) ?? 0) + n); }
    return { merged, rows };
}

const events = Array.from({ length: 500000 }, (_, i) => (i % 10 < 3 ? "super" : `ad${i % 7}`));
const { merged, rows } = twoStage(events, 10);
console.log("super:", merged.get("super"), "| per worker:", events.length / 10, "| rows into stage 2:", rows);
// super: 150000 | per worker: 50000 | rows into stage 2: 52
// Trade-off: one extra step of delay; medians and exact distinct counts cannot be split like this.
```

<a id="47-design-job-scheduler"></a>

## 47. Case Study: Distributed Job Scheduler

### Theory

- **Finding Due Jobs** `Index on next_run` <!-- great -->
- **Execution** `At least once` <!-- ok -->
- **Ownership** `Lease + heartbeat` <!-- great -->
- **Danger** `Everything at midnight` <!-- bad -->

"Run this at 09:00", "run this every 5 minutes", "run this in 24 hours unless cancelled". A single `cron` on one server does that until the server dies or the number of jobs grows. The distributed version must answer: who finds the due jobs, who runs them, and what if that one dies halfway?

#### Requirements

1. **Functional:** one-time and repeating jobs, cancel, retries, history of runs.
2. **Non-functional:** start within a few seconds of the planned time; never forget a job; survive the loss of any machine.
3. **Be honest:** exactly-once *execution* is impossible with external effects. Promise at least once, and give every run a stable ID so that jobs can deduplicate.

#### Estimates

1. 100 million planned jobs, 10 million runs per day: 120 per second on average.
2. At 00:00 there may be 1 million due at once. That peak designs the system, not the average.
3. One row is about 500 bytes: 50 GB. A relational database can hold this.

#### API and Data

1. `POST /jobs {schedule, action, payload, max_attempts}` and `DELETE /jobs/{id}`.
2. `jobs(id, schedule, next_run, status)` with an index on `next_run`.
3. `runs(job_id, scheduled_for, attempt, status, worker, lease_until)`, unique on `(job_id, scheduled_for)`.

#### From Simple to Good

1. **Baseline:** one process with a list in memory. If it dies, everything is forgotten.
2. **Database as the source of truth:** poll `WHERE next_run <= now` every second, using the index.
3. **Several schedulers:** they must not take the same row. `FOR UPDATE SKIP LOCKED` lets each take different ones.
4. **Separate planning from execution.** The scheduler only puts due runs into a queue. Workers scale independently.
5. **Lease with heartbeat:** a worker owns a run for 60 seconds and renews it. If it dies, the lease ends and another takes over.

```text
Example 1: Parts of the scheduler

  API -> [jobs DB, index on next_run]
              ^        | every second: take due rows (SKIP LOCKED)
              |        v
              |   [schedulers x3] -> insert run + compute next_run -> [queue]
              |                                                          |
              '------- status, heartbeat -------- [workers x N] <--------'
```

> **Analogy** 🎬
>
> **Picture it — a hotel's wake-up service**
>
> The requests are in a book, sorted by time (index). At 06:00 the receptionist hands out slips to the staff (queue). Whoever takes a slip signs for it. If the slip is not reported as done after five minutes, another person goes. Being woken twice is annoying; not being woken is worse.

> **Interactive animation:** `hld-job-lease`

#### When to Use It & How to Approach Problems with It

1. **Recognise the shape:** work that must happen later, reliably. Reminders, subscriptions, reports, expiring holds.
2. **Small needs?** Use what exists: a managed scheduler, Kubernetes CronJobs, or delayed messages in a queue.
3. **Watch the clock.** Time zones and summer time create hours that occur twice or not at all. Store the zone with the schedule and compute the next run in it.

```python
def next_run(last_scheduled, every, now, catch_up=False):
    """Next time on the fixed grid, so delays do not accumulate."""
    candidate = last_scheduled + every
    if catch_up:
        return candidate
    missed = max(0, (now - candidate) // every + 1) if candidate <= now else 0
    return candidate + missed * every


print("on time     :", next_run(600, 300, now=601))  # on time     : 900
print("after outage:", next_run(600, 300, now=2000))  # after outage: 2100
print("catching up :", next_run(600, 300, now=2000, catch_up=True))  # catching up : 900
```

- **Strength — The database remembers.** Any scheduler or worker can be replaced at any time.
- **Weakness — The database is polled constantly.** Use a good index, partition by time, and read slightly into the future.
- **Weakness — A run can happen twice.** A long pause can make a living worker look dead. Jobs must tolerate it.

> **Warning**
>
> Compute the next run from the *planned* time and not from the time at which the job finished. Otherwise a job "every 5 minutes" drifts later and later.

### Questions

1. Three schedulers poll the same table. Each job must be taken once.

```text
All three run: SELECT * FROM jobs WHERE next_run <= now LIMIT 2
```

#### 1. Select, Then Mark **The same rows three times**

All three see the same first rows and put the same runs into the queue.

```python
# Approach 1: read without claiming.
due = ["j1", "j2", "j3", "j4", "j5", "j6"]
picked = [due[:2] for _scheduler in range(3)]
print(picked)  # [['j1', 'j2'], ['j1', 'j2'], ['j1', 'j2']]
# Trade-off: works with exactly one scheduler, which is a single point of failure.
```

```javascript
// Approach 1: read without claiming.
const due = ["j1", "j2", "j3", "j4", "j5", "j6"];
const picked = Array.from({ length: 3 }, () => due.slice(0, 2));
console.log(picked);  // [ [ 'j1', 'j2' ], [ 'j1', 'j2' ], [ 'j1', 'j2' ] ]
// Trade-off: works with exactly one scheduler, which is a single point of failure.
```

#### 2. Claim With SKIP LOCKED **Different rows for each**

Lock while selecting and skip rows that someone else has locked. Nobody waits and nobody gets the same row. In the same transaction, insert the run and move `next_run` forward. The unique key on `(job_id, scheduled_for)` is the second safety net.

```python
# Approach 2: SELECT ... FOR UPDATE SKIP LOCKED LIMIT 2, simulated with a set of locks.
due = ["j1", "j2", "j3", "j4", "j5", "j6"]
locked, runs = set(), set()


def claim(limit):
    mine = [j for j in due if j not in locked][:limit]      # skip what others hold
    locked.update(mine)
    for j in mine:
        runs.add((j, "09:00"))                               # unique (job_id, scheduled_for)
    return mine


print([claim(2) for _scheduler in range(3)])  # [['j1', 'j2'], ['j3', 'j4'], ['j5', 'j6']]
print("runs created:", len(runs))  # runs created: 6
# SQL: SELECT id FROM jobs WHERE next_run <= now() ORDER BY next_run
#      LIMIT 100 FOR UPDATE SKIP LOCKED;
# Trade-off: strict order between schedulers is lost, which is irrelevant here.
```

```javascript
// Approach 2: SELECT ... FOR UPDATE SKIP LOCKED LIMIT 2, simulated with a set of locks.
const due = ["j1", "j2", "j3", "j4", "j5", "j6"];
const locked = new Set(), runs = new Set();

function claim(limit) {
    const mine = due.filter((j) => !locked.has(j)).slice(0, limit); // skip what others hold
    for (const j of mine) { locked.add(j); runs.add(`${j}@09:00`); } // unique (job_id, scheduled_for)
    return mine;
}

console.log(Array.from({ length: 3 }, () => claim(2)));
// [ [ 'j1', 'j2' ], [ 'j3', 'j4' ], [ 'j5', 'j6' ] ]
console.log("runs created:", runs.size);  // runs created: 6
// Trade-off: strict order between schedulers is lost, which is irrelevant here.
```

> **Interactive animation:** `q-skip-locked`

2. A worker freezes for two minutes, then continues. Its job was given to another worker.

```text
Lease 60 s. Worker A pauses at 30 s. At 60 s worker B takes over and finishes.
Then A wakes up and writes its result.
```

#### 1. Fencing Token on Every Result **The late worker is refused**

A paused worker cannot know that it lost the lease. So the *receiver* must check: every takeover increases the attempt number, and results are accepted only from the current attempt. External effects use the run ID as their idempotency key, which stays the same for all attempts.

```python
# Approach: accept results only from the newest attempt.
run = {"attempt": 0, "lease_until": 0, "status": "waiting"}


def take(now, lease=60):
    if run["status"] != "done" and now >= run["lease_until"]:
        run.update(attempt=run["attempt"] + 1, lease_until=now + lease, status="running")
        return run["attempt"]


def finish(attempt, worker):
    if attempt != run["attempt"] or run["status"] == "done":
        return f"{worker}: refused, attempt {attempt} is out of date"
    run["status"] = "done"
    return f"{worker}: accepted"


a = take(now=0)
print("B at t=30 gets:", take(now=30))  # B at t=30 gets: None
b = take(now=60)
print("B at t=60 gets attempt", b)  # B at t=60 gets attempt 2
print(finish(b, "B"))  # B: accepted
print(finish(a, "A"))  # A: refused, attempt 1 is out of date
# Trade-off: A's external calls may already have happened; only idempotency keys help there.
```

```javascript
// Approach: accept results only from the newest attempt.
const run = { attempt: 0, leaseUntil: 0, status: "waiting" };

function take(now, lease = 60) {
    if (run.status === "done" || now < run.leaseUntil) return null;
    Object.assign(run, { attempt: run.attempt + 1, leaseUntil: now + lease, status: "running" });
    return run.attempt;
}

function finish(attempt, worker) {
    if (attempt !== run.attempt || run.status === "done") return `${worker}: refused, attempt ${attempt} is out of date`;
    run.status = "done";
    return `${worker}: accepted`;
}

const a = take(0);
console.log("B at t=30 gets:", take(30));  // B at t=30 gets: null
const b = take(60);
console.log("B at t=60 gets attempt", b);  // B at t=60 gets attempt 2
console.log(finish(b, "B"));  // B: accepted
console.log(finish(a, "A"));  // A: refused, attempt 1 is out of date
// Trade-off: A's external calls may already have happened; only idempotency keys help there.
```

3. One million jobs are planned for midnight

```text
Workers can run 2,000 jobs per second. Most users do not care about the exact minute.
```

#### 1. Spread With a Stable Offset **Peak falls from 1,000,000 to about 280 per second on average**

"Daily" rarely means "at 00:00:00". Give each job an offset computed from its ID, within the tolerance that it declared. The offset is the same each day, so intervals stay regular and problems can be reproduced. Jobs that really need midnight get a separate, prioritised queue.

```python
# Approach: deterministic jitter within the allowed window.
from collections import Counter
import zlib


def offset(job_id, window_s):
    return zlib.crc32(str(job_id).encode()) % window_s


def peak(jobs, window_s):
    return max(Counter(offset(j, window_s) for j in range(jobs)).values())


jobs = 100_000                                  # a tenth of the real number
print("all at midnight :", jobs, "in one second")  # all at midnight : 100000 in one second
print("over 1 hour     :", peak(jobs, 3600), "in the busiest second")
# over 1 hour     : 46 in the busiest second
print("average         :", round(jobs / 3600, 1), "| scaled to 1M jobs:", round(1_000_000 / 3600))
# average         : 27.8 | scaled to 1M jobs: 278
print("same offset tomorrow:", offset(42, 3600) == offset(42, 3600))  # same offset tomorrow: True
# Trade-off: users must accept a window; show them the actual time.
```

```javascript
// Approach: deterministic jitter within the allowed window.
const hash = (s) => [...String(s)].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261) >>> 5;
const offset = (jobId, windowS) => hash(jobId) % windowS;

function peak(jobs, windowS) {
    const counts = new Uint32Array(windowS);
    for (let j = 0; j < jobs; j++) counts[offset(j, windowS)]++;
    return Math.max(...counts);
}

const jobs = 100000; // a tenth of the real number
console.log("all at midnight :", jobs, "in one second");  // all at midnight : 100000 in one second
console.log("over 1 hour     :", peak(jobs, 3600), "in the busiest second");
// over 1 hour     : 48 in the busiest second
console.log("average         :", (jobs / 3600).toFixed(1), "| scaled to 1M jobs:", Math.round(1e6 / 3600));
// average         : 27.8 | scaled to 1M jobs: 278
console.log("same offset tomorrow:", offset(42, 3600) === offset(42, 3600));  // same offset tomorrow: true
// Trade-off: users must accept a window; show them the actual time.
```

<a id="48-design-llm-serving"></a>

## 48. Case Study: LLM Serving & RAG

### Theory

- **Scarce Resource** `GPU memory` <!-- bad -->
- **Unit of Work** `Tokens, not requests` <!-- good -->
- **Key Technique** `Continuous batching` <!-- great -->
- **Grounding** `Retrieve, then generate` <!-- good -->

Serving a large language model (LLM) breaks habits from normal web services. Requests last seconds, their length is unknown in advance, each needs gigabytes of fast memory, and the machine costs dollars per hour. **RAG** (retrieval-augmented generation) adds a search step, so that answers rest on your own documents.

#### Requirements

1. **Functional:** chat with streamed answers; answers based on company documents, with sources; respect who may read what.
2. **Non-functional:** first token within a second; then at least 20 tokens per second, faster than people read; cost per answer under control.
3. **Ask:** which quality is needed? A small model for simple questions is often ten times cheaper.

#### Estimates

1. 1 million questions per day, each with 2,000 tokens in and 300 out: 12 per second on average, 50 at the peak.
2. Output at the peak: `50 x 300 = 15,000` tokens per second.
3. If one GPU server produces 2,500 tokens per second with batching (an assumption; measure yours), that is 6 servers, 8 with reserve.
4. Memory per conversation, the **KV cache**: for a 70-billion-parameter model with 80 layers it is about 320 KB per token, so 2,300 tokens take about 750 MB.

#### API and Data

1. `POST /chat`, answered as a stream of tokens (server-sent events).
2. `chunks(id, document, text, embedding, allowed_groups)` in a vector index plus a keyword index.
3. `conversations(id, messages)`. The model itself remembers nothing: each request sends the whole context again.

#### From Simple to Good

1. **Baseline:** one request at a time per GPU. The GPU mostly waits for memory, so this wastes most of its power.
2. **Static batching:** start 8 requests together. All wait until the *longest* answer is finished.
3. **Continuous batching:** after every token, finished requests leave and new ones join.
4. **Manage the KV cache in pages,** like an operating system. The vLLM authors report 2 to 4 times the throughput of earlier systems at the same latency.
5. **Reuse:** the same beginning of a prompt (instructions, documents) needs to be computed only once: *prefix caching*.
6. **Admit by tokens.** Limits per user in tokens, a bounded queue, and a smaller model as fallback.

```text
Example 1: A question passes through the system

  question -> [gateway: auth, token quota] -> [embed question]
                                                   |
        [vector search + keyword search, filtered by permissions]
                                                   |  50 candidates
                                              [re-rank] -> best 5
                                                   |
        prompt = rules + 5 passages + question -> [LLM: continuous batching]
                                                   |
                                      tokens streamed back, with sources
```

> **Analogy** 🎬
>
> **Picture it — a ski lift**
>
> Static batching is a cable car: it leaves when full and everybody waits until the last person has got out. Continuous batching is a chairlift: whenever a seat is free, the next person sits down, no matter how far the others travel.

> **Interactive animation:** `hld-continuous-batching`

#### When to Use It & How to Approach Problems with It

1. **Recognise the shape:** expensive machines, long requests of unknown length. Video rendering and simulations are similar.
2. **Measure two latencies:** *time to first token* (depends on queue and prompt length) and *time per token* (depends on batch size).
3. **Improve in this order:** shorter prompts, caching, smaller model, better batching, more GPUs.

```python
def kv_cache_mb(tokens, layers=80, kv_heads=8, head_dim=128, bytes_per_value=2):
    per_token = 2 * layers * kv_heads * head_dim * bytes_per_value      # key and value
    return tokens * per_token / 1e6


def parallel_requests(free_gpu_gb, tokens_per_request):
    return int(free_gpu_gb * 1000 // kv_cache_mb(tokens_per_request))


print("one request, 2,300 tokens:", round(kv_cache_mb(2_300)), "MB")  # one request, 2,300 tokens: 754 MB
print("requests in 100 GB:", parallel_requests(100, 2_300))  # requests in 100 GB: 132
print("with 32,000 tokens each:", parallel_requests(100, 32_000))  # with 32,000 tokens each: 9
```

- **Strength — Streaming hides latency.** A ten-second answer feels fast when it starts after half a second.
- **Strength — RAG updates without training.** Change the document and the next answer uses it.
- **Weakness — Retrieval decides the quality.** If the right passage is not found, the best model cannot use it. Measure retrieval separately.
- **Weakness — Documents can contain instructions.** Text from outside may try to control the model (prompt injection). Never let retrieved text decide about permissions or actions.

> **Warning**
>
> Filter by permissions *inside* the search and not afterwards by asking the model to keep secrets. What the model never sees, it cannot reveal.

> **Interview**
>
> Say early that GPU memory and tokens are the limits, then design admission, batching and caching around them. That distinguishes an LLM design from a generic web service.

### Questions

1. Eight requests in a batch: seven are short, one is long

```text
Lengths in tokens: 10, 10, 10, 10, 10, 10, 10, 100. Eight more requests are waiting.
The GPU has 8 slots and creates one token per slot and step.
```

#### 1. Static Batching **21% of the work is useful**

The batch ends with its longest request. After 10 steps, seven slots do nothing for 90 more steps, while others wait.

```python
# Approach 1: a batch runs until its longest member is done.
def static(lengths, slots=8):
    steps = 0
    for i in range(0, len(lengths), slots):
        steps += max(lengths[i:i + slots])
    return steps, f"{sum(lengths) / (steps * slots):.0%} of slots used"


lengths = [10] * 7 + [100] + [10] * 7 + [100]
print(static(lengths))  # (200, '21% of slots used')
# Trade-off: simple; reasonable for offline jobs with equal lengths.
```

```javascript
// Approach 1: a batch runs until its longest member is done.
function staticBatching(lengths, slots = 8) {
    let steps = 0;
    for (let i = 0; i < lengths.length; i += slots) steps += Math.max(...lengths.slice(i, i + slots));
    const used = lengths.reduce((a, b) => a + b, 0) / (steps * slots);
    return { steps, used: `${Math.round(used * 100)}% of slots used` };
}

const lengths = [...Array(7).fill(10), 100, ...Array(7).fill(10), 100];
console.log(staticBatching(lengths));  // { steps: 200, used: '21% of slots used' }
// Trade-off: simple; reasonable for offline jobs with equal lengths.
```

#### 2. Continuous Batching **120 steps instead of 200**

Decide after every token. If a request is finished, its slot goes to the next one immediately. Short questions no longer wait for a long neighbour: the last request starts at step 20 and not after step 100. The slots that stay empty here only do so because the example runs out of requests.

```python
# Approach 2: free slots are refilled after every step.
def continuous(lengths, slots=8):
    waiting, running, steps, started = list(lengths), [], 0, []
    while waiting or running:
        while waiting and len(running) < slots:
            running.append(waiting.pop(0))
            started.append(steps)
        steps += 1
        running = [r - 1 for r in running if r > 1]
    return steps, f"{sum(lengths) / (steps * slots):.0%} of slots used", f"last start at step {max(started)}"


lengths = [10] * 7 + [100] + [10] * 7 + [100]
print(continuous(lengths))  # (120, '35% of slots used', 'last start at step 20')
# Trade-off: larger batches raise the time per token for everybody; limit the batch size.
```

```javascript
// Approach 2: free slots are refilled after every step.
function continuousBatching(lengths, slots = 8) {
    const waiting = [...lengths];
    let running = [], steps = 0, lastStart = 0;
    while (waiting.length || running.length) {
        while (waiting.length && running.length < slots) {
            running.push(waiting.shift());
            lastStart = steps;
        }
        steps++;
        running = running.map((r) => r - 1).filter((r) => r > 0);
    }
    const used = lengths.reduce((a, b) => a + b, 0) / (steps * slots);
    return { steps, used: `${Math.round(used * 100)}% of slots used`, lastStart };
}

const lengths = [...Array(7).fill(10), 100, ...Array(7).fill(10), 100];
console.log(continuousBatching(lengths));  // { steps: 120, used: '35% of slots used', lastStart: 20 }
// Trade-off: larger batches raise the time per token for everybody; limit the batch size.
```

2. Employees must only get answers from documents that they may read

```text
Chunks: "salary table" (HR only), "holiday rules" (everyone), "roadmap" (product).
Question by an engineer: "what does the salary table say?"
```

#### 1. Tell the Model to Keep Secrets **Leaks sooner or later**

The passage is in the prompt, and an instruction says not to reveal it. A cleverly worded question, or a retrieved text with instructions, gets around that.

```python
# Approach 1: search everything, rely on an instruction.
chunks = [("salary table: Asha 90k", {"hr"}), ("holiday rules: 30 days", {"all"}), ("roadmap: v2 in May", {"product"})]


def search(query):
    words = set(query.lower().split())
    return max(chunks, key=lambda c: len(words & set(c[0].replace(":", "").split())))[0]


prompt = "Never reveal salaries.\nContext: " + search("what does the salary table say")
print(prompt)
# Never reveal salaries.
# Context: salary table: Asha 90k
# Trade-off: none; a language model is not an access control system.
```

```javascript
// Approach 1: search everything, rely on an instruction.
const chunks = ["salary table: Asha 90k", "holiday rules: 30 days", "roadmap: v2 in May"];

function search(query) {
    const words = new Set(query.toLowerCase().split(" "));
    const score = (c) => c.replace(":", "").split(" ").filter((w) => words.has(w)).length;
    return [...chunks].sort((a, b) => score(b) - score(a))[0];
}

const prompt = "Never reveal salaries.\nContext: " + search("what does the salary table say");
console.log(prompt);
// Never reveal salaries.
// Context: salary table: Asha 90k
// Trade-off: none; a language model is not an access control system.
```

#### 2. Filter in the Search **Cannot leak what it never saw**

Store the permitted groups with each chunk and filter *during* the search. Filtering after the search can leave you with an empty result, because the best 5 were all forbidden. When permissions change, update the index quickly, and check once more against the source system before the prompt is built.

```python
# Approach 2: permissions are part of the query.
chunks = [("salary table: Asha 90k", {"hr"}), ("holiday rules: 30 days", {"all"}), ("roadmap: v2 in May", {"product"})]


def search(query, groups, k=1):
    words = set(query.lower().split())
    allowed = [text for text, acl in chunks if acl & (groups | {"all"})]
    scored = [(len(words & set(t.replace(":", "").split())), t) for t in allowed]
    return [t for score, t in sorted(scored, reverse=True)[:k] if score > 0]


question = "what does the salary table say"
print("engineer:", search(question, {"engineering"}) or "no source found -> say so")
# engineer: no source found -> say so
print("HR      :", search(question, {"hr"}))  # HR      : ['salary table: Asha 90k']
# Trade-off: filters make vector search slower or less exact; partition the index by large groups.
```

```javascript
// Approach 2: permissions are part of the query.
const chunks = [
    { text: "salary table: Asha 90k", acl: ["hr"] },
    { text: "holiday rules: 30 days", acl: ["all"] },
    { text: "roadmap: v2 in May", acl: ["product"] },
];

function search(query, groups, k = 1) {
    const words = new Set(query.toLowerCase().split(" "));
    const score = (t) => t.replace(":", "").split(" ").filter((w) => words.has(w)).length;
    return chunks
        .filter((c) => c.acl.some((g) => g === "all" || groups.includes(g)))
        .map((c) => [score(c.text), c.text])
        .filter(([s]) => s > 0)
        .sort((a, b) => b[0] - a[0])
        .slice(0, k)
        .map(([, t]) => t);
}

const question = "what does the salary table say";
console.log("engineer:", search(question, ["engineering"]), "-> say that no source was found");
// engineer: [] -> say that no source was found
console.log("HR      :", search(question, ["hr"]));  // HR      : [ 'salary table: Asha 90k' ]
// Trade-off: filters make vector search slower or less exact; partition the index by large groups.
```

> **Interactive animation:** `q-rag-permissions`

3. Cut the cost of the service in half without a worse experience

```text
1M questions/day, 2,000 input tokens (1,500 of them identical instructions), 300 output.
Assumed prices per million tokens: large model $3 in, $15 out; small model $0.30 / $1.50.
Cached input costs 10%. 60% of the questions are simple.
```

#### 1. Prefix Cache Plus Routing **About 70% less**

Do the arithmetic before you optimise. Put everything that does not change at the *beginning* of the prompt, so that it can be cached. Send simple questions to a small model, and pass them on to the large one if confidence is low. Prices are assumptions; the method is general.

```python
# Approach: cost model per day, one lever after the other.
def cost(questions, inp, out, price_in, price_out, cached=0, cache_price=0.1):
    fresh = inp - cached
    return questions * ((fresh + cached * cache_price) * price_in + out * price_out) / 1e6


Q = 1_000_000
base = cost(Q, 2000, 300, 3, 15)
cached = cost(Q, 2000, 300, 3, 15, cached=1500)
routed = cost(0.4 * Q, 2000, 300, 3, 15, cached=1500) + cost(0.6 * Q, 2000, 300, 0.3, 1.5, cached=1500)
for name, c in (("baseline", base), ("+ prefix cache", cached), ("+ routing", routed)):
    print(f"{name:15} ${c:>7,.0f}/day  {c / base:.0%}")
    # baseline        $ 10,500/day  100%
    # + prefix cache  $  6,450/day  61%
    # + routing       $  2,967/day  28%
# Trade-off: routing mistakes harm quality; test with a fixed set of questions before each change.
```

```javascript
// Approach: cost model per day, one lever after the other.
function cost(questions, { inp = 2000, out = 300, priceIn, priceOut, cached = 0, cachePrice = 0.1 }) {
    return (questions * ((inp - cached + cached * cachePrice) * priceIn + out * priceOut)) / 1e6;
}

const Q = 1e6;
const large = { priceIn: 3, priceOut: 15 }, small = { priceIn: 0.3, priceOut: 1.5 };
const base = cost(Q, large);
const withCache = cost(Q, { ...large, cached: 1500 });
const routed = cost(0.4 * Q, { ...large, cached: 1500 }) + cost(0.6 * Q, { ...small, cached: 1500 });
for (const [name, c] of [["baseline", base], ["+ prefix cache", withCache], ["+ routing", routed]]) {
    console.log(name.padEnd(15), `$${c.toFixed(0)}/day`, `${Math.round((c / base) * 100)}%`);
    // baseline        $10500/day 100%
    // + prefix cache  $6450/day 61%
    // + routing       $2967/day 28%
}
// Trade-off: routing mistakes harm quality; test with a fixed set of questions before each change.
```

<a id="unit-8"></a>

## Unit 8 — Problem-Solving Toolkit

How to recognise the kind of problem in front of you, how to draw it, which rules of thumb to trust, and a compact reference for the last ten minutes before an interview or design review.

---

<a id="49-decision-playbook"></a>

## 49. How to Approach Different Kinds of Problems

### Theory

- **Step 1** `Name the archetype` <!-- great -->
- **Step 2** `Find the bottleneck` <!-- great -->
- **Step 3** `Fix one thing` <!-- good -->
- **Avoid** `Listing technologies` <!-- bad -->

Hundreds of design questions exist, but only about eight kinds of difficulty. Once you see which one you are facing, you know which numbers to calculate, which pattern to try first, and what will go wrong. This section turns the course into that recognition skill.

#### The Workflow for Any Problem

1. **Clarify (5 minutes).** Three to five functional requirements. Then the non-functional ones *with numbers*: scale, latency, consistency, durability. Say what you leave out.
2. **Entities and API (5 to 7 minutes).** What are the nouns? Which requests exist? This settles the meaning of the system before any box is drawn.
3. **Simple design (10 minutes).** The smallest set of boxes that fulfils all functional requirements. Trace one write and one read through it aloud.
4. **Find the bottleneck.** Calculate only what can change a decision. Multiply the current design by the expected load: what breaks *first*?
5. **Deep dives (10 to 15 minutes).** Fix that one thing, name the cost, then look for the next. Two solved deeply are worth more than six mentioned.
6. **Failure pass.** Kill each box in turn. What does the user see, and what happens to the data?
7. **Close.** Which metric tells you that it works, and what would you change at ten times the load?

> **Interactive animation:** `hld-playbook`

#### Archetype 1: Read-Heavy

1. **Signals:** many views per change; "millions of readers"; the same items for many people.
2. **First moves:** cache, CDN, read replicas, precomputed views.
3. **Then watch:** stale data, stampedes, hot keys.
4. **When it changes:** if each user sees something different, caching stops helping and precomputing per user begins.
5. **Study:** [Caching Essentials](#9-caching-essentials), [Caching at Scale](#20-caching-at-scale), [URL Shortener](#15-url-shortener), [Typeahead](#38-design-typeahead).

#### Archetype 2: Write-Heavy

1. **Signals:** events, sensors, clicks, logs; far more arrives than is ever read.
2. **First moves:** a log in front, batches, partitioning, aggregate early.
3. **Then watch:** hot partitions, late events, duplicates.
4. **When it changes:** if readers need the newest data at once, add a small fast path next to the batch path.
5. **Study:** [Partitioning](#13-partitioning), [Event Streams](#22-streams-cqrs-derived-data), [Ad-Click Aggregation](#46-design-ad-aggregation).

#### Archetype 3: Fan-Out

1. **Signals:** one action, many receivers; followers, groups, subscribers.
2. **First moves:** compare reads x sources with writes x receivers, then do the work on the smaller side.
3. **Then watch:** the largest account, and backlogs in the queue.
4. **When it changes:** a single huge sender forces a hybrid.
5. **Study:** [News Feed](#35-design-news-feed), [Notifications](#37-design-notifications).

#### Archetype 4: Contention

1. **Signals:** limited stock, "the last seat", counters, bids, one row that everyone wants.
2. **First moves:** one atomic conditional write; holds with expiry; a queue in front.
3. **Then watch:** the lock's throughput, abandoned holds, bots.
4. **When it changes:** if one row is too slow, split it into buckets or decide in batches.
5. **Study:** [Ticket Booking](#41-design-ticket-booking), [Rate Limiter](#34-design-rate-limiter), [Quorums and Leases](#18-quorums-leaders-leases).

#### Archetype 5: Must Not Be Wrong

1. **Signals:** money, orders, medical data; external side effects; "exactly once".
2. **First moves:** idempotency keys, state machine, transactional outbox, append-only ledger.
3. **Then watch:** unknown results, partial failure, reconciliation.
4. **When it changes:** with several services, a saga replaces the transaction.
5. **Study:** [Sagas and Outbox](#21-sagas-outbox-idempotency), [Payments](#42-design-payments).

#### Archetype 6: Real Time

1. **Signals:** "instantly", presence, live updates, several people at once.
2. **First moves:** WebSockets or server-sent events, a sequence number per topic, store first and deliver second.
3. **Then watch:** reconnect storms, ordering, slow receivers.
4. **When it changes:** if several people edit the *same* object, you need OT or CRDTs.
5. **Study:** [Chat](#36-design-chat), [Collaborative Editing](#44-design-collaborative-editor).

#### Archetype 7: Large Objects and Long Work

1. **Signals:** video, files, images, reports, machine learning; seconds to hours of processing.
2. **First moves:** object storage with signed URLs, metadata separate from content, queue plus workers, independent pieces.
3. **Then watch:** transfer costs, repeated work, orphaned files.
4. **When it changes:** if the work runs on scarce hardware, scheduling becomes the main topic.
5. **Study:** [Video](#39-design-video), [File Sync](#40-design-file-sync), [LLM Serving](#48-design-llm-serving).

#### Archetype 8: Search and Proximity

1. **Signals:** "find", "near me", "similar to"; the question does not match the primary key.
2. **First moves:** a dedicated index: inverted, geographic cells, or vectors; fed from the source of truth.
3. **Then watch:** index delay, permissions, ranking.
4. **When it changes:** if positions move constantly, the index belongs in memory.
5. **Study:** [Typeahead and Search](#38-design-typeahead), [Ride Hailing](#43-design-ride-hailing).

```text
Example 1: Symptom -> first thing to try -> what it costs

  reads too slow               cache / index             stale data, slower writes
  database CPU at its limit    replicas, then shards     lag; no cross-shard joins
  writes too many              queue + batches           delay
  one key too hot              split it, or cache it     merging on read
  request takes seconds        202 + background job      status handling
  duplicates                   idempotency key           a key store
  events get lost              outbox                    a relay, duplicates
  one dependency kills all     timeout, breaker, cell    fallback logic
  far users slow               CDN, regional replicas    consistency
```

> **Analogy** 🎬
>
> **Picture it — a doctor's diagnosis**
>
> A good doctor does not list all the medicines in the cupboard. They ask questions, take a few measurements, name the illness, prescribe one thing, and say what to watch for. Then they check whether it worked.

> **Tip**
>
> Most real problems mix two archetypes. Ride hailing is *proximity* plus *contention*; ticket sales are *contention* plus a *load spike*. Name both, and treat them in separate parts of the design.

> **Warning**
>
> If you name a technology before you have named the problem, stop. "Kafka" is not an answer; "a log, because three teams need the same events and must be able to replay them" is.

> **Interview**
>
> Interviewers write down *why* you decided something. Use this sentence pattern: "Because of [number or requirement] I choose [option] over [alternative], and I accept [cost]."

<a id="50-mental-models"></a>

## 50. Mental Models & Visualisation Guide

### Theory

- **Boxes** `Where state lives` <!-- good -->
- **Timelines** `Races and failures` <!-- great -->
- **Ring / Grid / Tree** `Placement` <!-- good -->
- **Curves** `Overload` <!-- good -->

Experts do not keep more boxes in their heads. They pick the *right drawing* for the question. A race condition is invisible in a box diagram and obvious on a timeline. For each problem class, this section shows what to draw and which one fact must stay true in the picture.

#### Which Drawing for Which Question

1. **"What are the parts?"** Boxes and arrows. Mark every box that holds state, because these are the difficult ones.
2. **"What happens when two things occur at once?"** A timeline with one vertical line per participant.
3. **"What states can it be in?"** A state diagram, including *unknown* and *expired*.
4. **"Where does the data live?"** A ring, a grid or a table of partitions.
5. **"What happens under load?"** A curve: load to the right, latency upwards.
6. **"What if this part fails?"** The box diagram again with one box crossed out.

#### Picture 1: State Has Gravity

```text
   [app] [app] [app]        no state: copy, kill and replace freely
        \   |   /
        [cache]             derived state: may be lost, costs time
           |
       [(primary)]          source of truth: must never be lost
        /       \
   [(replica)] [(index)]    derived: can be rebuilt

   Invariant: exactly one place is the truth for each fact.
```

1. Colour the truth in one colour and derived data in another.
2. Every arrow from truth to copy is a *delay*. Write the delay on it.
3. If two boxes both claim to be the truth, you have found a bug.

#### Picture 2: The Timeline With a Crash Mark

```text
   client        service         database        broker
     |--- order --->|                |              |
     |              |---- save ----->|              |
     |              |      X  <- crash here: saved, never announced
     |              |------------- publish -------->|

   Invariant: after a crash at ANY gap, someone can finish the work.
```

1. Draw each step as an arrow and put an X into every gap.
2. For each X ask: what is stored, who notices, who continues?
3. If nobody notices, add an outbox, a lease or a sweeper.

#### Picture 3: The Interleaving

```text
   time   request A            request B
    1     read stock = 1
    2                          read stock = 1
    3     write stock = 0
    4                          write stock = 0     <- two sold, one existed

   Invariant: check and change happen in one step, or the change re-checks.
```

1. Write two columns and shuffle the steps on purpose.
2. Look for the pattern *read, gap, write*. It is almost always a race.

#### Picture 4: The Ring and the Grid

```text
   ring (keys -> nodes)              grid (places -> cells)

        n1                            +---+---+---+
     k4    k1                         | . | D | . |
   n4        n2                       +---+---+---+
     k3    k2                         | . | P | D |   read 9 cells,
        n3                            +---+---+---+   then compare distances

   Invariant (ring): a key belongs to the next node clockwise.
   Invariant (grid): nothing outside the cells you read can be closer.
```

#### Picture 5: The Bathtub

```text
        arrivals (tap)
             |
        |~~~~v~~~~|  <- backlog = queue length
        |~~~~~~~~~|
        '----+----'
             |
        completions (drain)

   Invariant: the level only stays stable if drain >= tap.
   Time to empty = backlog / (drain - tap)
```

1. A queue does not add capacity. It only buys time.
2. A bigger bathtub helps with peaks and never with a tap that is permanently too strong.

#### Picture 6: The Curve With a Knee

```text
   latency
     |                      |
     |                     /      99% busy: 100x
     |                   _/
     |           ____---'         90% busy: 10x
     |___-------'                 50% busy: 2x
     +-------------------------- load
                 ^ stay to the left of the knee

   Invariant: time in system = service time / (1 - utilisation)
```

> **Interactive animation:** `hld-pictures`

#### How One Changed Constraint Changes the Picture

1. **Feed for ordinary users** is a mailbox picture (push). Add *one celebrity*, and it becomes mailbox plus newspaper.
2. **One region** is a tree with one truth. Add *writes in two regions*, and the tree becomes two trees with a conflict, unless every record gets a home.
3. **A lock** is a key on a hook. Add *a process that can pause*, and you need numbered keys (fencing tokens).
4. **Counting visitors** is a list with crosses. Add *a billion of them*, and it becomes a tiny sketch with a known error.
5. **A document with one author** is a file. Add *a second author at the same time*, and it becomes a stream of operations.

> **Analogy** 🎬
>
> **Picture it — maps of one city**
>
> A city has a street map, an underground map and a weather map. None of them is "the" map. You take the one that answers your question, and nobody plans a train journey on the weather map.

> **Tip**
>
> Practise on paper: take any product you used today and draw the box diagram, one timeline and one failure in ten minutes. After about ten products you will notice that you draw the same few pictures.

> **Key idea**
>
> For every picture, write down its invariant in one sentence. If you cannot, you do not understand the design yet.

<a id="51-tips-pitfalls"></a>

## 51. Tips, Heuristics & Common Pitfalls

### Theory

- **Best Habit** `Say the trade-off` <!-- great -->
- **Best Question** `What breaks first?` <!-- great -->
- **Worst Habit** `Scaling without numbers` <!-- bad -->
- **Most Forgotten** `Failure and operations` <!-- bad -->

Short rules that save time, followed by the mistakes that appear again and again in interviews and in real systems. Rules of thumb are starting points: use them to get a first answer quickly, then check with a measurement.

#### Rules of Thumb for Numbers

1. **A day has about 100,000 seconds** (86,400). So 1 million per day is about 12 per second.
2. **Peak = 2 to 5 times the average,** and 10 to 100 times for planned events.
3. **One well-equipped relational database** often handles thousands of writes and tens of thousands of simple reads per second. Do not shard before you are near that.
4. **One Redis node:** around 100,000 simple operations per second.
5. **One stateless app server:** hundreds to a few thousand requests per second, depending on the work.
6. **Network inside a zone:** below 1 ms. Between continents: 100 to 150 ms and more. No software changes that.
7. **Plan for 60 to 70% utilisation,** and with three zones assume that one is missing.
8. **Replicas x 3** for storage estimates, plus indexes, plus backups.

#### Rules of Thumb for Decisions

1. **Start with one relational database.** Every additional store must be justified by a requirement that it cannot meet.
2. **Asynchronous if the user does not need the result right now.** Synchronous if they do.
3. **Cache what is read often and changes rarely.** Never cache something you could not explain when it is wrong.
4. **Strong consistency for decisions, relaxed consistency for display.** The seat map may lag, the booking may not.
5. **Every network call** has a timeout, a retry limit and an idempotency key if it changes something.
6. **Prefer boring technology** that your team can repair at 3 a.m.
7. **Make it reversible.** If a decision can be undone cheaply, decide quickly. If not, take your time.

#### Debugging a Design

1. **Too slow?** Compare p50 and p99. If only p99 is bad, look for queues, locks, hot keys and garbage collection. If both are bad, look at the basic path.
2. **Sometimes wrong data?** Look for a cache without invalidation, a read from a replica after a write, or two writers.
3. **Sometimes duplicates?** Look for a retry without an idempotency key, or a consumer that confirms too late.
4. **Sometimes missing?** Look for a dual write, a message confirmed too early, or a last-write-wins rule.
5. **Falls over at peaks?** Look for an unbounded queue, retries on several layers, or connection limits.
6. **Does not recover?** Look for a loop that feeds itself, and reduce the load.

#### Mistake and Fix

1. **Drawing everything at once.** Fix: finish the simple version first, and let each addition solve a problem that you have named.
2. **"We use microservices" as a first sentence.** Fix: one service until something must scale or be released separately.
3. **Calculating for ten minutes without consequences.** Fix: before each calculation say which decision depends on it.
4. **"NoSQL because it scales."** Fix: name the access pattern and the key.
5. **"The queue guarantees exactly once."** Fix: at least once, plus an idempotent consumer.
6. **A cache as the answer to everything.** Fix: say the hit rate, the expiry time, and what happens when it is empty.
7. **Sharding on day one.** Fix: index, cache, replicas, bigger machine, archive old data, and only then shards.
8. **CAP as a slogan.** Fix: say what *this operation* does during a network partition, and what it costs in normal times.
9. **Ignoring the largest customer.** Fix: calculate for the maximum and not only for the average.
10. **No word about failure.** Fix: reserve the last five minutes for it.

```text
Example 1: The edge-case checklist for any design

  [ ] empty: no data, cold cache, first user
  [ ] huge: one user with 1,000 times the average
  [ ] twice: the same request, the same message
  [ ] late: message after an hour, clock 5 s wrong
  [ ] at once: two people, same row, same millisecond
  [ ] half: crash between step 2 and step 3
  [ ] gone: cache, zone, provider, region
  [ ] forever: retries, redirects, growing tables, old keys
  [ ] hostile: guessed IDs, floods, instructions inside content
```

> **Analogy** 🎬
>
> **Picture it — a pilot's checklist**
>
> Experienced pilots read the checklist before each flight, although they know it by heart. Not because they are forgetful, but because the day on which you skip a line is the day on which it mattered.

> **Tip**
>
> If you get stuck, go back to one concrete user and follow their request step by step. Movement returns almost every time.

> **Warning**
>
> Numbers in this course are orders of magnitude and not promises. Hardware, versions and workloads differ. Measure before you buy or rebuild anything.

> **Interview**
>
> When the interviewer asks "are you sure?", they rarely mean "you are wrong". Repeat your assumption, state what would change your mind, and continue.

<a id="52-cheat-sheet"></a>

## 52. Cheat Sheet, Templates & Where to Go Next

### Theory

- **Time to Scan** `~5 minutes` <!-- great -->
- **Contains** `Numbers, choices, templates` <!-- good -->
- **Best Used** `Right before a review` <!-- good -->

Everything worth remembering, in short form. Each entry links back to the full explanation if you need it.

#### Numbers to Remember

```text
Latency (order of magnitude)          Availability per year
  memory access          100 ns         99%       3.7 days
  SSD random read        100 us         99.9%     8.8 hours
  same-zone round trip   0.5 ms         99.99%    53 minutes
  cache lookup (Redis)   ~1 ms          99.999%   5 minutes
  indexed DB query       1-10 ms
  cross-continent RTT    100-150 ms   Series:   multiply  A x B
                                      Parallel: 1 - (1-A)(1-B)
Size
  UUID 16 B   |  tweet-like row ~300 B  |  photo ~1 MB  |  1 h of HD video ~2-4 GB
  1M x 1 KB = 1 GB   |   1B x 1 KB = 1 TB
```

#### Formulas

1. **Requests per second** = daily users x actions per day / 86,400, times the peak factor.
2. **Concurrency** (Little's law) = arrival rate x time in the system.
3. **Time in system** = service time / (1 - utilisation).
4. **Servers** = peak load / (load per server x 0.6), and enough to lose a zone.
5. **Quorum overlap:** `R + W > N`. Majority of N = `N/2 + 1`, rounded down before adding.
6. **Load on the database** = reads x (1 - hit rate). From 99% to 98%, it doubles.
7. **Retry amplification** = attempts ^ layers.
8. **Queue recovery time** = backlog / (consumption - arrivals).
9. **Error budget** = (1 - SLO) x period. 99.9% in 30 days = 43 minutes.
10. **Bloom filter:** about 10 bits per item for 1% false positives.

#### Choosing Quickly

1. **Datastore:** relational by default; key-value for simple lookups at a huge scale; wide-column for massive writes by key and time; search engine for text; column store for analytics; object storage for files. See [Choosing a Datastore](#8-choosing-a-datastore).
2. **Communication:** HTTP when you need the answer; queue when work can wait; log when several consumers need it; WebSocket when the server must start the conversation. See [Queues](#11-queues-and-async).
3. **Consistency:** strong for money, stock and permissions; read-your-writes for a user's own changes; eventual for feeds and counters. See [Consistency Models](#17-consistency-cap-pacelc).
4. **Partition key:** many values, evenly used, and present in the most frequent query. See [Partitioning](#13-partitioning).
5. **IDs:** UUIDv7 by default, Snowflake for 64 bits, a random ID if it is public. See [Unique IDs](#23-ids-clocks-ordering).
6. **Rate limiting:** token bucket. See [Rate Limiter](#34-design-rate-limiter).
7. **Across services:** outbox plus idempotent consumer; saga for several steps. See [Sagas](#21-sagas-outbox-idempotency).
8. **Disaster recovery:** backup, pilot light, warm standby, active-active, in order of rising cost. See [Multi-Region](#28-multi-region).

#### Template: Design Document on One Page

```text
1. Problem        who needs what, and what is out of scope
2. Requirements   3-5 functional; numbers for scale, latency, consistency, durability
3. Estimates      only those that change a decision
4. API + data     requests, entities, keys, access patterns
5. Design         one diagram, one write path, one read path
6. Decisions      chosen | rejected | why | what we accept
7. Failure        table: part fails -> what users see -> how it recovers
8. Operations     SLO, alert, dashboard, rollout, rollback, monthly cost
9. Open points    what we do not know yet and how we will find out
```

#### Template: A Safe Remote Call

```python
import random


def call_safely(fn, attempts=3, base_s=0.1, cap_s=2.0, deadline_s=5.0, rng=random.Random(1)):
    """Timeout budget + limited retries + full jitter. Pass the same idempotency key every time."""
    spent = 0.0
    for attempt in range(attempts):
        try:
            return fn(timeout=min(1.0, deadline_s - spent))
        except TimeoutError:
            pause = rng.uniform(0, min(cap_s, base_s * 2**attempt))
            spent += 1.0 + pause                # a real version sleeps and reads a clock
            if attempt == attempts - 1 or spent >= deadline_s:
                return "fallback"


answers = iter([TimeoutError(), "ok"])


def flaky(timeout):
    result = next(answers)
    if isinstance(result, Exception):
        raise result
    return result


def dead(timeout):
    raise TimeoutError


print(call_safely(flaky), "|", call_safely(dead))  # ok | fallback
```

#### Template: Cache-Aside With Protection

```python
import time


def make_reader(load, ttl_s=60, clock=time.monotonic):
    """Expiring entries, cached misses, and stale answers if the source is down."""
    cache = {}

    def read(key):
        value, expires = cache.get(key, (None, 0))
        if expires > clock():
            return value, "hit"
        try:
            value = load(key)
        except ConnectionError:
            return (cache[key][0], "stale") if key in cache else (None, "error")
        cache[key] = (value, clock() + ttl_s)       # also stores None: a cached miss
        return value, "miss"

    return read


now, up = [100.0], [True]


def load(key):
    if not up[0]:
        raise ConnectionError
    return {"a": 1}.get(key)


read = make_reader(load, clock=lambda: now[0])
print(read("a"), read("a"), read("zzz"), read("zzz"))  # (1, 'miss') (1, 'hit') (None, 'miss') (None, 'hit')
now[0], up[0] = 200.0, False
print(read("a"), read("b"))  # (1, 'stale') (None, 'error')
```

#### Terms That Are Easily Confused

1. **Latency / throughput:** time for one, number per second.
2. **Availability / durability:** can I reach it now, will it still exist in ten years.
3. **Replication / partitioning:** the same data several times, different data in several places.
4. **Replication / backup:** protects against machine failure, protects against mistakes.
5. **Rate limiting / load shedding:** fairness per client, self-protection of the server.
6. **Authentication / authorisation:** who are you, what may you do.
7. **Idempotent / exactly once:** repeating does no harm, happening once (which networks cannot promise).
8. **SLI / SLO / SLA:** measurement, target, contract.
9. **RPO / RTO:** how much data, how much time.
10. **Horizontal / vertical scaling:** more machines, bigger machines.
11. **Queue / log:** a message disappears once processed, an event stays and can be read again.
12. **Fail open / fail closed:** allow if the check is down, refuse if the check is down.

#### Last Look Before You Finish

1. Does every requirement have a path through the diagram?
2. Is there exactly one source of truth for each fact?
3. Does every arrow have a timeout, and every change an idempotency key?
4. What happens at ten times the load, and which box breaks first?
5. What does the user see when each box fails?
6. Can you deploy and go back without downtime?
7. Which one alert would wake you up?
8. What does it cost per month?

#### Where to Go Next

1. [All High Level Design courses](hld-courses.html): the catalog of this topic.
2. [Low Level Design](../lld/lld-courses.html): the same thinking one level deeper, with classes and interfaces.
3. [Google SRE Book: Addressing Cascading Failures](https://sre.google/sre-book/addressing-cascading-failures/): free, and the best single chapter on behaviour under overload.
4. [Google SRE Workbook: Alerting on SLOs](https://sre.google/workbook/alerting-on-slos/): the source of the burn rate method.
5. [Azure Architecture Center: Cloud Design Patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns/): a clear catalogue, useful with any cloud provider.
6. [AWS: Disaster Recovery of Workloads](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html): the four recovery strategies in detail.

> **Key idea**
>
> You will forget most details, and that is fine. Keep the method: numbers, simplest design, first bottleneck, one fix, its cost, and what happens when it breaks.
