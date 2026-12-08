<!--
Source: distributed-communication-patterns-course.html
Title: Distributed Communication Patterns Course | TechToday
Description: One complete course in distributed communication — Basic fundamentals (partial failure, sync vs async, REST/gRPC/GraphQL, discovery, timeouts, retries, idempotency, circuit breakers, queues, outbox, sagas, SSE, WebSockets, webhooks) through Advanced internals (TCP/HTTP/3, wire formats, service mesh, mTLS zero trust, Kafka logs, CDC, CQRS, durable execution, Raft consensus, clocks, tracing, and chaos testing).
-->

<a id="distributed-communication-patterns-course"></a>

# Distributed Communication Patterns

The moment your code makes a call that leaves the process, everything you knew about function calls stops being true. Start with **Basic** (Topics 1–15) for the everyday patterns every backend engineer reaches for weekly, then move to **Advanced** (Topics 16–46) for wire internals, production failure modes, zero-trust security, consensus, and operations. Press **Play** on any animation to watch the mechanism move step by step.

> **Key idea**
>
> Every pattern on this page answers one question: **how do you build something dependable out of components that can be slow, can be down, and can never tell you which?** Timeouts, retries, idempotency keys, circuit breakers, queues, outboxes, and sagas are not unrelated tools. They are answers to that single question, and each one buys reliability with a currency you must be willing to spend: latency, duplication, staleness, or complexity.

<a id="table-of-contents"></a>

## Table of Contents

**Basic**

1. [The Third Outcome & Partial Failure](#1-the-third-outcome)
2. [Synchronous vs Asynchronous Communication](#2-sync-vs-async)
3. [REST, gRPC & GraphQL Essentials](#3-rest-grpc-graphql)
4. [Service Discovery & Load Balancing Basics](#4-discovery-and-load-balancing)
5. [Timeouts & Deadlines](#5-timeouts-and-deadlines)
6. [Retries, Exponential Backoff & Jitter](#6-retries-and-backoff)
7. [Idempotency Keys](#7-idempotency-keys)
8. [Circuit Breakers, Bulkheads & Rate Limiting](#8-circuit-breakers-and-bulkheads)
9. [Queues, Topics & Competing Consumers](#9-queues-and-topics)
10. [Delivery Guarantees, Ordering & Dead Letters](#10-delivery-and-ordering)
11. [The Dual Write Problem & Transactional Outbox](#11-dual-write-and-outbox)
12. [Sagas & Compensating Transactions](#12-sagas)
13. [Polling, Server-Sent Events (SSE) & WebSockets](#13-polling-sse-websockets)
14. [Webhooks & Async Request-Reply](#14-webhooks-and-async-request-reply)
15. [Basic Recap](#15-basic-recap)

**Advanced**

16. [The Coupling Spectrum & Remote Call Semantics](#16-coupling-spectrum)
17. [Transports Deep Dive: TCP, HTTP/1.1, HTTP/2 & HTTP/3](#17-transports-deep-dive)
18. [Serialization Formats: JSON, Protobuf, Avro & FlatBuffers](#18-serialization-formats)
19. [Schema Evolution & Compatibility](#19-schema-evolution)
20. [API Versioning & Deprecation Strategies](#20-api-versioning)
21. [REST, gRPC & GraphQL Under the Hood](#21-rest-grpc-graphql-internals)
22. [Service Discovery & Load Balancing Internals](#22-discovery-and-lb-internals)
23. [API Gateways, BFFs & Service Meshes](#23-gateways-bff-mesh)
24. [Service-to-Service Security & Zero Trust](#24-service-security-zero-trust)
25. [Deadline Propagation, Hedging & Tail Latency](#25-deadline-propagation-hedging)
26. [Retry Budgets, Adaptive Concurrency & Load Shedding](#26-retry-budgets-and-shedding)
27. [Distributed Idempotency & Deduplication Internals](#27-idempotency-internals)
28. [Circuit Breakers, Health Checks & Failure Detection](#28-breakers-and-health-checks)
29. [Log-Based Streaming Internals](#29-log-based-streaming)
30. [Delivery Semantics, Partition Ordering & Replay](#30-delivery-ordering-replay)
31. [Backpressure & End-to-End Flow Control](#31-backpressure-flow-control)
32. [Transactional Outbox, CDC & Debezium Internals](#32-outbox-and-cdc-internals)
33. [Event-Driven Architecture, CQRS & Read Models](#33-eda-and-cqrs)
34. [Sagas, Two-Phase Commit & Durable Execution](#34-sagas-2pc-durable-execution)
35. [Service Composition & Distributed Caching](#35-composition-and-caching)
36. [Polling, Long Polling & Cursor Design](#36-polling-and-long-polling)
37. [Server-Sent Events (SSE) Internals & Resumption](#37-sse-internals)
38. [WebSockets at Scale](#38-websockets-at-scale)
39. [Webhooks & Async Request-Reply in Production](#39-webhooks-and-async-reply-prod)
40. [Consensus, Quorums & Leader Election](#40-consensus-quorums-raft)
41. [Time, Clocks & Causality](#41-time-clocks-causality)
42. [Observability: Distributed Tracing, Context Propagation & RED](#42-observability-tracing)
43. [Testing Distributed Communication: Contracts, Chaos & Fault Injection](#43-testing-contracts-chaos)
44. [Cheat Sheet](#44-cheat-sheet)
45. [Pattern-Recognition Playbook](#45-pattern-playbook)
46. [Where to Go Next](#46-where-to-go-next)

---

<a id="basic"></a>

## Basic

The fundamental communication patterns every backend engineer uses weekly — mental models first, runnable code second, so you can build reliable services before diving into wire internals.

<a id="unit-1"></a>

## Unit 1 — Calling Another Service

The prerequisite mental model of partial failure, choosing whether to wait for an answer, picking an API style, and finding a healthy instance to call.

<a id="1-the-third-outcome"></a>

## 1. The Third Outcome & Partial Failure

- **In-process call** `~1 ns` <!-- great -->
- **Same-DC RPC** `~0.5 ms` <!-- good -->
- **Cross-region RPC** `~70 ms` <!-- ok -->
- **Remote outcomes** `3 (not 2)` <!-- bad -->

Before any pattern makes sense you need one idea. A local function call has two outcomes: it returns, or it throws. A **remote** call has three: it returns, it fails, or **you never find out**. That third outcome does not exist inside a process, cannot be eliminated, and every pattern in this course is machinery for surviving it.

> **Analogy** 📮
>
> **Picture it — posting a cheque with no tracking**
>
> You post a cheque and hear nothing for a week. Did it get lost on the way there? Did it arrive and get lost in their office? Did they cash it and the receipt got lost on the way back? *You cannot tell.* And the decision you have to make — send another cheque or not — is exactly the decision your HTTP client makes on every timeout, dozens of times a second.

> **Interactive animation:** `partial-failure` — rendered by the page script in the HTML version.

Notice what went wrong there. Nobody wrote a bug. The server did its job, the network dropped one packet out of billions, and the client did the textbook thing. The double charge is an emergent property of a correct client talking to a correct server over an imperfect wire.

Beyond the third outcome, the network changes your arithmetic. Availability **multiplies** across a synchronous call chain, while tail latency **adds**:

```python
# Availability multiplies across 4 serial services (each 99.9% available).
availabilities = [0.999, 0.999, 0.999, 0.999]
chain_avail = 1.0
for a in availabilities:
    chain_avail *= a

downtime_mins = (1 - chain_avail) * 30 * 24 * 60
print(f"chain availability: {chain_avail:.4%}")   # chain availability: 99.6006%
print(f"monthly downtime:   {downtime_mins:.1f} min")   # monthly downtime:   172.5 min
```

- **Strength — explicit failure boundaries** — Once you accept that every remote arrow can hang or vanish, you design timeouts, retries, and idempotency upfront instead of discovering them at 3 a.m.
- **Weakness — grey failure is harder than crashes** — A dead service returns connection-refused in 1 ms. A slow service answering in 30 seconds holds your threads, sockets, and memory hostage until your own service tips over.

> **Warning**
>
> **A timeout is not an error.** An HTTP `500` tells you the work failed. A timeout tells you *nothing* — the request may never have arrived, may have failed, or may have completely succeeded. Code that treats timeouts and `500`s identically is code that double-charges people.

**Interview question**

*A checkout service calls four downstream microservices synchronously, each with a 99.9% SLA. Product asks why checkout only hit 99.6% availability this month. Explain why and what you would change.*

When calls are chained synchronously, availability multiplies: `0.999^4 = 99.60%`, turning 43 minutes of monthly downtime per service into 172.5 minutes for the user. Worse, tail latencies add: a user's request is slow whenever *any* of the four hits its p99. The fix is architectural, not tuning timeouts: remove non-critical dependencies (recommendations, analytics, email) from the synchronous request path by publishing an event or degrading gracefully with cached defaults.

---

<a id="2-sync-vs-async"></a>

## 2. Synchronous vs Asynchronous Communication

- **Sync latency** `sum of chain` <!-- ok -->
- **Sync availability** `product of chain` <!-- bad -->
- **Async latency** `1 broker write` <!-- great -->
- **Async consistency** `eventual` <!-- ok -->

This is the first and biggest fork in the road, and it is not a technology choice — it is a choice about **who waits**. In a synchronous call the caller holds a connection open until the work is finished. In an asynchronous one the caller hands the work to a broker, gets an acknowledgement, and returns immediately.

> **Analogy** ☕
>
> **Picture it — a coffee shop**
>
> *Synchronous* is the barista taking your order, making the drink, and handing it over before serving the next customer. Simple, and the queue moves only as fast as the slowest drink. *Asynchronous* is the cashier writing your name on a cup and putting it on the rail: the till keeps moving, three baristas work in parallel, and you learn your drink is ready later. The second design serves far more people — and introduces a state the first never had: **paid for, not yet made**.

> **Interactive animation:** `sync-vs-async` — rendered by the page script in the HTML version.

```python
# Compare user-facing wait time when non-critical work moves off the request path.
def sync_checkout(steps_ms):
    return sum(steps_ms.values())

def async_checkout(sync_ms, queued_ms):
    return sum(sync_ms.values()), sum(queued_ms.values())

print("sync total ms:", sync_checkout({"charge": 120, "email": 400, "analytics": 250}))   # sync total ms: 770
print("async (user_wait, bg_work):", async_checkout({"charge": 120, "enqueue": 5}, {"email": 400, "analytics": 250}))   # async (user_wait, bg_work): (125, 650)
```

- **Strength — synchronous is simple when you need the answer** — Prices, auth checks, seat holds, and login cannot proceed without the result. A queue only adds machinery around a wait you still have to do.
- **Strength — asynchronous isolates latency and outages** — Sending emails, building thumbnails, indexing search, and emitting audit logs should never slow down or break the user's request.
- **Weakness — the sync trap** — "It is only one more call" is how a 200 ms endpoint becomes a 2 s endpoint over eighteen months, one reasonable pull request at a time.
- **Weakness — the async trap** — Eventual consistency is a *product* problem as much as an engineering one. Someone has to design what the screen shows while the order exists but is not yet confirmed.

> **Warning**
>
> **Do not put a queue in front of a synchronous UX.** If the user stares at a spinner waiting for a worker to finish, you have built a synchronous call with extra hops, worse debugging, and harder backpressure.

**Interview question**

*A user uploads a profile photo. What happens synchronously, and what happens asynchronously?*

Split by what the user must see before the request can return. They must see that the upload *succeeded* — so storing the original file in object storage, updating the user record to `processing`, and returning `202 Accepted` with the original URL is synchronous. Everything derived from it is asynchronous: generating five thumbnail sizes, running content moderation, stripping EXIF metadata, and notifying followers. The key product decision is the intermediate state: serve the original scaled in CSS or show a shimmer until the thumbnail event lands.

**Answer — synchronous upload fast-path with async fan-out**

```python
def upload_photo(user_id, file_bytes, storage, outbox):
    key = f"users/{user_id}/original.jpg"
    storage[key] = len(file_bytes)
    outbox.append({"topic": "photo.uploaded", "user_id": user_id, "key": key})
    return {"status": 202, "state": "processing", "url": f"https://cdn.example/{key}"}

storage, outbox = {}, []
resp = upload_photo("u-42", b"jpeg-bytes", storage, outbox)
print(resp["status"], resp["state"])   # 202 processing
print("queued events:", len(outbox))   # queued events: 1
```

```javascript
function uploadPhoto(userId, fileBytes, storage, outbox) {
  const key = `users/${userId}/original.jpg`;
  storage[key] = fileBytes.length;
  outbox.push({ topic: "photo.uploaded", userId, key });
  return { status: 202, state: "processing", url: `https://cdn.example/${key}` };
}

const storage = {}, outbox = [];
const resp = uploadPhoto("u-42", "jpeg-bytes", storage, outbox);
console.log(resp.status, resp.state);   // 202 processing
console.log("queued events:", outbox.length);   // queued events: 1
```

---

<a id="3-rest-grpc-graphql"></a>

## 3. REST, gRPC & GraphQL Essentials

- **REST + JSON** `universal edge` <!-- great -->
- **gRPC + Protobuf** `~4x smaller` <!-- great -->
- **GraphQL** `client-shaped` <!-- good -->

Once you decide to make a synchronous call, you pick a style. All three run over HTTP; they differ in *who decides the shape of the response* and *how much the two ends must agree in advance*.

> **Analogy** 🍽️
>
> **Picture it — three ways to order dinner**
>
> *REST* is a printed menu of fixed dishes (`GET /orders/4471`). *gRPC* is a kitchen ticket in shorthand between waiters and chefs — compact, strict, and typed, not meant for guests to read directly. *GraphQL* is a build-your-own bowl where the guest lists the exact ingredients they want in one trip.

> **Interactive animation:** `rpc-modes` — rendered by the page script in the HTML version.

The wire encoding is where most of the internal performance gap lives: JSON repeats field names on every message, while Protobuf sends compact numeric tags and binary values.

> **Interactive animation:** `wire-formats` — rendered by the page script in the HTML version.

```python
import json, struct

# Same order serialized as JSON text vs a compact binary layout.
order_json = json.dumps({
    "order_id": "A-4471", "status": "paid", "total_minor": 8210, "currency": "GBP"
}).encode()
order_bin = struct.pack("!6sBq3s", b"A-4471", 2, 8210, b"GBP")

print("json bytes:", len(order_json))                   # json bytes: 80
print("binary bytes:", len(order_bin))                  # binary bytes: 18
print(f"ratio: {len(order_json) / len(order_bin):.1f}x")   # ratio: 4.4x
```

**The same contract, three ways**

```proto
syntax = "proto3";
package orders.v1;

service Orders {
  rpc GetOrder(GetOrderRequest) returns (Order);
  rpc WatchOrder(GetOrderRequest) returns (stream OrderEvent);
}

message GetOrderRequest {
  string order_id = 1;
}

message Order {
  string order_id    = 1;
  string status      = 2;   // never renumber a tag
  int64  total_minor = 3;
  string currency    = 4;
  reserved 5;               // 5 was 'legacy_total', do not reuse
}
```

```json
{
  "id": "A-4471",
  "status": "paid",
  "total_minor": 8210,
  "currency": "GBP",
  "_links": { "cancel": "/v1/orders/A-4471/cancellation" }
}
```

```graphql
# GraphQL: the CLIENT chooses the exact fields in one round trip
query {
  order(id: "A-4471") {
    status
    totalMinor
    customer { name tier }
    items { sku qty }
  }
}
```

- **Strength — REST wins at the public edge** — Cacheable by URL, debuggable with `curl`, understood by every proxy and developer, and works without shared code generation.
- **Strength — gRPC wins between your own services** — Strongly typed generated clients, HTTP/2 multiplexing and streaming, built-in deadlines/cancellation, and ~4× smaller payloads.
- **Strength — GraphQL wins for varied UI clients** — When iOS, Android, and web dashboards each need different slices of the same graph, one flexible query beats maintaining three bespoke endpoints.
- **Weakness — hidden costs of gRPC and GraphQL** — gRPC is awkward from browsers (requires grpc-web or a gateway) and uncacheable by HTTP caches. GraphQL shifts query cost to runtime, inviting N+1 storms unless you enforce DataLoader batching, depth limits, and cost budgets.

> **Warning**
>
> **Your real contract is the schema, and it will outlive your code.** During every rolling deploy, v1 and v2 are live at the same time. Add optional fields with defaults, never reuse or retype a protobuf field number, and test compatibility in CI.

> **Interactive animation:** `schema-evolution` — rendered by the page script in the HTML version.

**Interview question**

*You are building a new e-commerce platform with a web storefront, mobile apps, public partner webhooks/APIs, and 12 internal backend services. Which API style goes where?*

Use **REST + JSON** for the public partner API (universal tooling, HTTP caching, no SDK required). Use **gRPC + Protobuf** for internal east-west calls between the 12 backend services (strict contracts, low serialization CPU, built-in deadline propagation, streaming). Put a **GraphQL** (or BFF) aggregation layer at the edge for the web and mobile clients if their screen data shapes diverge rapidly, backed by DataLoader and query-depth limits.

---

<a id="4-discovery-and-load-balancing"></a>

## 4. Service Discovery & Load Balancing Basics

- **Discovery** `a freshness problem` <!-- ok -->
- **Round robin** `counts turns` <!-- ok -->
- **Least connections** `counts work` <!-- great -->
- **Consistent hash** `keeps caches warm` <!-- good -->

"Call the orders service" hides two questions. *Where is it?* — containers are ephemeral and their IP addresses change every deploy. And *which instance?* — because there are eleven of them and they are rarely equally healthy.

> **Analogy** 🚕
>
> **Picture it — a taxi rank vs a live dispatch app**
>
> *Static config* is a phone number written on a sticky note — useless the day the driver changes numbers. *Service discovery* is the dispatch board showing which cars are on shift right now. *Round robin* hands fares to cars in strict order even if one driver is stuck in traffic; *least connections* hands the next fare to whoever has the fewest waiting passengers.

> **Interactive animation:** `service-discovery` — rendered by the page script in the HTML version.

> **Key idea**
>
> Discovery is not a lookup problem; it is a **freshness** problem. The window between "an instance died" and "callers stop sending it traffic" is `probe interval × failure threshold` plus DNS/cache TTL. During that window, callers send requests into a black hole.

Once you have a list of instances, you pick one. Round robin is the default everyone inherits, and it breaks whenever one instance is slower than its peers:

> **Interactive animation:** `load-balancing` — rendered by the page script in the HTML version.

```python
# Least-connections naturally steers traffic away from a slow instance.
def pick_least_conn(instances):
    return min(instances, key=lambda s: s["in_flight"])["name"]

pool = [
    {"name": "ord-1", "in_flight": 12},
    {"name": "ord-2", "in_flight": 2},
    {"name": "ord-3", "in_flight": 7},
]
print("least-conn pick:", pick_least_conn(pool))   # least-conn pick: ord-2
```

- **Strength — least-connections adapts to grey failure** — Because a slow server holds requests longer, its in-flight count rises and it automatically receives fewer new requests.
- **Weakness — round robin is blind to latency** — It sends identical traffic to a healthy 5 ms box and a struggling 500 ms box, pulling up fleet-wide p99.

> **Warning**
>
> **A shallow `/healthz` that only returns `200 OK` hides broken instances.** If an instance loses its database connection pool or hangs on GC pauses while `/healthz` still succeeds, the load balancer will happily keep feeding it live traffic.

**Interview question**

*Your p50 latency is healthy after a deploy, but p99 tripled. Every instance passes its health check. What is your first hypothesis?*

One instance (or a small subset) is *grey failing* — alive enough to pass a shallow `/healthz`, but slow due to noisy neighbours, CPU throttling, or a degraded connection pool. With round robin, that single instance receives `1/N` of all requests, leaving the median untouched while spiking p99. Check per-instance latency histograms, switch from round robin to least-connections (or EWMA), and add **outlier detection** to eject instances whose latency or error rate diverges from peers.

---

<a id="unit-2"></a>

## Unit 2 — Surviving Failure

Timeouts, retries, idempotency, circuit breakers, bulkheads, and rate limits — the everyday controls that turn the third outcome from an outage into a blip.

<a id="5-timeouts-and-deadlines"></a>

## 5. Timeouts & Deadlines

- **No timeout** `wait forever` <!-- bad -->
- **Per-hop timeout** `wasted work` <!-- ok -->
- **Propagated deadline** `nothing wasted` <!-- great -->

A timeout is the only way to turn the third outcome ("I do not know") into a definite failure you can act on. Every remote call needs one — both a **connect timeout** and a **read timeout**. But setting independent per-hop timeouts across a chain of services creates a subtle bug: downstream services keep working long after the upstream caller has already given up.

> **Analogy** 🍽️
>
> **Picture it — a table that has already left**
>
> A table orders, waits twenty minutes, gives up, and walks out. Nobody tells the kitchen. The kitchen finishes cooking, plates the food, and the waiter carries it to an empty table — while eleven new tables wait for the same stove. **The wasted work is not the meal; it is the stove time.** A propagated deadline tells the kitchen when the table will walk out so it stops cooking the moment the clock runs dry.

> **Interactive animation:** `timeout-deadline` — rendered by the page script in the HTML version.

```python
# Propagate one absolute deadline across hops so late hops abort before wasting work.
def call_hop(name, work_ms, deadline_ms, now_ms):
    remaining = deadline_ms - now_ms
    if remaining < 50:
        return f"{name}: ABORTED (only {remaining}ms left)"
    if work_ms > remaining:
        return f"{name}: TIMED OUT after {remaining}ms"
    return f"{name}: OK ({work_ms}ms used, {remaining - work_ms}ms left)"

print(call_hop("pricing", 180, deadline_ms=500, now_ms=0))     # pricing: OK (180ms used, 320ms left)
print(call_hop("inventory", 290, deadline_ms=500, now_ms=180)) # inventory: OK (290ms used, 30ms left)
print(call_hop("shipping", 100, deadline_ms=500, now_ms=470))  # shipping: ABORTED (only 30ms left)
```

- **Strength — deadlines reclaim capacity during overload** — Shedding doomed requests before they hit the database is the cheapest speedup you will ever get.
- **Weakness — clock skew breaks raw wall-clock timestamps** — Pass remaining milliseconds (e.g. gRPC `grpc-timeout`) rather than a raw epoch timestamp, because server clocks drift.

> **Warning**
>
> **Three universal timeout bugs.** First: many HTTP clients (Python `requests`, older JDBC drivers) default to *infinite* timeouts. Second: connect timeout and read timeout are separate knobs; setting only one leaves the other unbounded. Third: an inner timeout larger than an outer timeout is always a bug — the inner call can never beat the outer caller's cutoff.

**Interview question**

*Service A has a 500 ms timeout calling Service B. Service B has a 2,000 ms timeout calling the database. During a DB slowdown, B's CPU spikes to 100% even though A is returning 504s in 500 ms. Why?*

Service B does not know A gave up at 500 ms. For the remaining 1,500 ms, B keeps holding DB connections, running queries, and serializing responses for a dead socket — while A's retries pile new requests on top. Fix it by propagating A's remaining budget (`grpc-timeout` or `X-Request-Deadline-Ms`), cancelling DB queries when the context cancels, and ensuring downstream timeouts are strictly shorter than upstream ones.

---

<a id="6-retries-and-backoff"></a>

## 6. Retries, Exponential Backoff & Jitter

- **Immediate retry** `load amplifier` <!-- bad -->
- **Exponential only** `synchronised waves` <!-- ok -->
- **Full jitter** `smooth recovery` <!-- great -->
- **Retry budget** `≤ 10% of traffic` <!-- good -->

Retrying is the obvious reaction to a transient error and the fastest way to turn a brief hiccup into a full outage. The difference between healing and self-DDoS is *which errors you retry*, *how you space them*, and *how many layers retry*.

> **Analogy** 🚪
>
> **Picture it — a jammed revolving door**
>
> If fifty people hit a stuck door and all push again at the exact same second (1 s, 2 s, 4 s), the door never unjams. If each person waits a random fraction of a widening interval (**full jitter**), they arrive one by one and the door clears.

> **Interactive animation:** `retry-backoff` — rendered by the page script in the HTML version.

```python
import random

# Full jitter samples uniformly from [0, min(cap, base * 2**attempt)].
rng = random.Random(42)
base, cap = 0.2, 5.0
for attempt in range(4):
    window = min(cap, base * (2 ** attempt))
    delay = rng.uniform(0, window)
    print(f"attempt {attempt}: window={window:.1f}s -> sleep={delay:.3f}s")
# attempt 0: window=0.2s -> sleep=0.128s
# attempt 1: window=0.4s -> sleep=0.010s
# attempt 2: window=0.8s -> sleep=0.220s
# attempt 3: window=1.6s -> sleep=0.357s
```

Retries also **multiply across layers**. If your gateway retries 3 times, Service A retries 3 times, and Service B retries 3 times, one failing request becomes `3 × 3 × 3 = 27` requests hitting the struggling leaf service:

> **Interactive animation:** `retry-storm` — rendered by the page script in the HTML version.

- **Strength — masks transient blips** — Single-packet drops, rolling restarts, and brief leader elections disappear from user metrics.
- **Weakness — amplifies brownouts** — Retrying non-retryable `4xx` errors or retrying at multiple layers turns a 10% error rate into a 10× traffic spike.

> **Warning**
>
> **Never retry `400`, `401`, `403`, `404`, or `422`.** The request itself is invalid and will fail identically every time. Only retry network errors, `408`, `429` (honouring `Retry-After`), and `502/503/504` — and only if the operation is **idempotent**.

**Interview question**

*Write a retry helper that implements exponential backoff with full jitter and refuses to retry non-retryable HTTP status codes.*

Check the status code against an explicit allow-list (`408, 429, 500, 502, 503, 504`), honour `Retry-After` if present, compute `window = min(cap, base * 2 ** attempt)`, and sleep `random(0, window)`.

**Answer — retry helper with full jitter and status guard**

```python
RETRYABLE = {408, 429, 500, 502, 503, 504}

def run_with_retry(statuses, max_attempts=4):
    attempts = 0
    for code in statuses:
        attempts += 1
        if code < 400:
            return (code, attempts)
        if code not in RETRYABLE or attempts == max_attempts:
            return (code, attempts)
    return (None, attempts)

print(run_with_retry([503, 503, 200]))   # (200, 3)
print(run_with_retry([400, 200]))        # (400, 1)
```

```javascript
const RETRYABLE = new Set([408, 429, 500, 502, 503, 504]);

function runWithRetry(statuses, maxAttempts = 4) {
  let attempts = 0;
  for (const code of statuses) {
    attempts += 1;
    if (code < 400) return [code, attempts];
    if (!RETRYABLE.has(code) || attempts === maxAttempts) return [code, attempts];
  }
  return [null, attempts];
}

console.log(runWithRetry([503, 503, 200]));   // [ 200, 3 ]
console.log(runWithRetry([400, 200]));        // [ 400, 1 ]
```

---

<a id="7-idempotency-keys"></a>

## 7. Idempotency Keys

- **Naturally idempotent** `GET, PUT, DELETE` <!-- great -->
- **Not safe to retry** `POST charge/send` <!-- bad -->
- **Fix** `client-minted key` <!-- great -->

Retries and at-least-once message queues guarantee one thing: **your handler will be called more than once with the same input**. Idempotency means running an operation multiple times has the same effect as running it once — and it is the single highest-leverage design habit in distributed systems.

> **Analogy** 🛗
>
> **Picture it — an elevator button**
>
> Press the call button once or jab it eleven times: the elevator comes once. The button is idempotent, so nobody worries about retries. A vending machine's coin slot is *not* idempotent — drop two coins and you pay twice. Design your write APIs to behave like elevator buttons.

> **Interactive animation:** `idempotency-key` — rendered by the page script in the HTML version.

```python
import hashlib, json

# Enforce idempotency with a unique key + request payload hash check.
store = {}

def create_charge(key, payload):
    body_hash = hashlib.sha256(json.dumps(payload, sort_keys=True).encode()).hexdigest()[:8]
    if key in store:
        if store[key]["hash"] != body_hash:
            return (422, "key reused with different body")
        return (200, store[key]["response"])
    resp = {"charge_id": f"ch_{len(store) + 1}", "amount": payload["amount"]}
    store[key] = {"hash": body_hash, "response": resp}
    return (201, resp)

print(create_charge("k-101", {"amount": 500}))   # (201, {'charge_id': 'ch_1', 'amount': 500})
print(create_charge("k-101", {"amount": 500}))   # (200, {'charge_id': 'ch_1', 'amount': 500})
print(create_charge("k-101", {"amount": 900}))   # (422, 'key reused with different body')
```

- **Strength — makes retries and replays safe** — Clients can retry on every timeout without risking duplicate charges, orders, or emails.
- **Weakness — requires atomic storage and TTL management** — You must store the idempotency record in the **same database transaction** as the side effect, and decide how long to retain keys (often 24 hours).

> **Warning**
>
> **Three ways idempotency breaks in practice.** First: generating a new key per *retry attempt* instead of per *user intent* (the key must be minted before the first try). Second: checking with `SELECT` before `INSERT` — two concurrent retries both see nothing and both execute; use a database `UNIQUE` constraint. Third: not hashing the request body, which silently returns the old response if a buggy client reuses a key for a different amount.

**Interview question**

*Why is `UPDATE accounts SET balance = balance - 10` dangerous under retries, and how do you make it safe?*

A relative delta is non-idempotent: if the first call commits and the response drops, the retry subtracts another 10. Make it safe either by using an idempotency key inserted atomically into a `ledger_entries (idempotency_key UNIQUE)` table in the same transaction as the balance update, or by deriving balances from an immutable ledger keyed by unique transaction IDs.

---

<a id="8-circuit-breakers-and-bulkheads"></a>

## 8. Circuit Breakers, Bulkheads & Rate Limiting

- **Circuit breaker** `fail fast` <!-- great -->
- **Bulkhead** `isolate pools` <!-- great -->
- **Rate limiter** `cap intake` <!-- good -->

Timeouts, retries, and idempotency protect a *single* call. Circuit breakers, bulkheads, and rate limiters protect the **whole service** from being dragged down by one broken dependency or one noisy caller.

> **Analogy** ⚡
>
> **Picture it — your home breaker box and ship watertight doors**
>
> A short circuit in the kitchen trips *one* breaker — the lights and router stay on. That is a **circuit breaker**: it stops calling a broken dependency and probes occasionally to see if it recovered. Watertight compartments on a ship (**bulkheads**) ensure a hole in one section cannot flood the whole hull. A bouncer at the door (**rate limiter**) caps how many guests enter per minute so the room never collapses.

> **Interactive animation:** `circuit-breaker` — rendered by the page script in the HTML version.

> **Interactive animation:** `bulkhead` — rendered by the page script in the HTML version.

> **Interactive animation:** `rate-limit` — rendered by the page script in the HTML version.

```python
# Minimal circuit breaker: opens after N consecutive failures, resets on success.
class CircuitBreaker:
    def __init__(self, threshold=2):
        self.state = "CLOSED"
        self.failures = 0
        self.threshold = threshold

    def record(self, ok):
        if ok:
            self.state, self.failures = "CLOSED", 0
        else:
            self.failures += 1
            if self.failures >= self.threshold:
                self.state = "OPEN"
        return self.state

cb = CircuitBreaker(threshold=2)
print(cb.record(False), cb.record(False), cb.record(True))   # CLOSED OPEN CLOSED
```

- **Strength — stops cascading failure** — Failing fast in 0.1 ms instead of waiting 5 seconds for a timeout frees threads immediately and gives the sick downstream service breathing room to recover.
- **Weakness — misconfigured breakers cause self-inflicted outages** — Tripping on `4xx` client errors, or setting the threshold too low on low-traffic endpoints, can falsely cut off a healthy service.

> **Warning**
>
> **Always scope breakers and bulkheads per dependency, and pair every breaker with a fallback.** One shared thread pool or one global breaker turns every minor dependency into a single point of failure.

**Interview question**

*Your recommendations service is down, and now the entire product page is timing out. Walk through the four layers that should have prevented this.*

First, a **short timeout** (e.g. 200 ms) so hanging calls release workers quickly. Second, a **bulkhead** capping recommendations at ~20% of the worker/connection pool so it can never starve checkout or product details. Third, a **circuit breaker** that opens once failure rates spike, stopping traffic to the sick service. Fourth, a **fallback** (cached popular items or hiding the carousel) — because recommendations is a *non-critical* dependency and should be structurally incapable of breaking a critical page.

---

<a id="unit-3"></a>

## Unit 3 — Asynchronous Messaging & Consistency

Putting a broker between services, handling duplicates and poison pills, closing the dual-write gap with the transactional outbox, and coordinating multi-service workflows with sagas.

<a id="9-queues-and-topics"></a>

## 9. Queues, Topics & Competing Consumers

- **Queue** `one consumer gets it` <!-- great -->
- **Topic** `every subscriber gets it` <!-- good -->
- **Log** `topic + replay` <!-- great -->

A message broker decouples services in **time** (the receiver can be offline), **identity** (the sender does not know who listens), and **load** (a traffic spike becomes a backlog instead of 503s). Your first design choice is the delivery shape: a **queue** splits work across competing workers; a **topic** fans a copy out to every interested service; a **log** (Kafka, Pulsar, Kinesis) keeps messages on disk so independent consumer groups can read and replay at their own pace.

> **Analogy** 📬
>
> **Picture it — a help-desk inbox vs a company newsletter**
>
> A *queue* is a shared support inbox: whichever agent grabs ticket #402 owns it, and no other agent works it. A *topic* is a newsletter: every subscriber gets their own copy. A *log* is an archive of every newsletter ever sent — a new hire joining next month can read from issue #1.

> **Interactive animation:** `queue-consumers` — rendered by the page script in the HTML version.

> **Interactive animation:** `pubsub-fanout` — rendered by the page script in the HTML version.

> **Interactive animation:** `log-stream` — rendered by the page script in the HTML version.

```python
# Queue splits messages across workers; topic copies every message to every subscriber.
events = ["ord-1", "ord-2", "ord-3", "ord-4"]

queue_workers = [[], []]
for i, ev in enumerate(events):
    queue_workers[i % len(queue_workers)].append(ev)

topic_subs = {"billing": list(events), "analytics": list(events)}

print("queue workers:", queue_workers)   # queue workers: [['ord-1', 'ord-3'], ['ord-2', 'ord-4']]
print("topic subs:", topic_subs)         # topic subs: {'billing': ['ord-1', 'ord-2', 'ord-3', 'ord-4'], 'analytics': ['ord-1', 'ord-2', 'ord-3', 'ord-4']}
```

- **Strength — queues absorb spikes and scale workers horizontally** — Add more consumer replicas to drain a backlog without touching the producer.
- **Strength — logs unlock replay and multiple independent readers** — Fix a consumer bug, rewind the offset, and reprocess yesterday's events.
- **Weakness — mixing up queue vs topic semantics causes silent data loss** — Putting two different services on the same queue means each service only sees half the events.

> **Warning**
>
> **Monitor both queue depth and oldest-message age.** A steady depth of 50 messages looks harmless whether each message takes 20 ms or 20 minutes to process. Oldest-message age tells you immediately when consumers are stalled.

**Interview question**

*You have an `order.placed` event that must trigger billing, warehouse picking, and analytics. Should you use one queue, three queues behind a topic, or a log?*

Never use a single shared queue — the three services would steal messages from each other. Use either **pub/sub fan-out** (one topic fanning into three per-service queues, such as SNS → SQS) or a **log** (one Kafka topic with three distinct consumer groups). Each service then scales its own competing consumers independently without affecting the others.

---

<a id="10-delivery-and-ordering"></a>

## 10. Delivery Guarantees, Ordering & Dead Letters

- **At most once** `may lose` <!-- bad -->
- **At least once** `may duplicate` <!-- great -->
- **Ordering** `per partition key` <!-- good -->
- **Poison pill** `route to DLQ` <!-- great -->

Every broker's delivery guarantee boils down to one line in the consumer: **do you acknowledge before or after doing the work?** Ack before work gives *at-most-once* (fast, loses messages on crash). Ack after work gives *at-least-once* (safe, delivers duplicates on crash). True *exactly-once delivery* over an unreliable network does not exist — you achieve **exactly-once effect** by pairing at-least-once delivery with idempotent consumers.

> **Analogy** 📦
>
> **Picture it — a parcel delivery signature and a jammed conveyor belt**
>
> Signing before the box is inside your house is *at-most-once*. Signing after is *at-least-once*. Keeping all boxes for House #42 in the same truck preserves per-house **ordering** without forcing the whole city to use one truck. And if one box is leaking and keeps jamming the belt (a **poison message**), you pull it off to the inspection bin (**Dead Letter Queue**) so the rest of the belt keeps moving.

> **Interactive animation:** `delivery-semantics` — rendered by the page script in the HTML version.

> **Interactive animation:** `ordering-keys` — rendered by the page script in the HTML version.

> **Interactive animation:** `dlq` — rendered by the page script in the HTML version.

> **Interactive animation:** `backpressure` — rendered by the page script in the HTML version.

```python
# 1. Deterministic partition routing keeps one entity's events in order.
def partition_for(key, num_partitions=4):
    return sum(key.encode()) % num_partitions

print("ord-42 partition:", partition_for("ord-42"), partition_for("ord-42"))   # ord-42 partition: 0 0

# 2. Monotonic version guard ignores stale or duplicate events safely.
order_state = {"version": 2, "status": "paid"}

def apply_event(ev):
    if ev["version"] <= order_state["version"]:
        return "ignored stale/duplicate"
    order_state.update(ev)
    return f"updated to {ev['status']} v{ev['version']}"

print(apply_event({"version": 1, "status": "created"}))   # ignored stale/duplicate
print(apply_event({"version": 3, "status": "shipped"}))   # updated to shipped v3
```

```python
# Route poison messages to a Dead Letter Queue after max_retries so the stream unblocks.
dlq = []

def process_batch(messages, max_retries=2):
    for msg in messages:
        if msg["attempts"] >= max_retries:
            dlq.append(msg["id"])
        else:
            msg["attempts"] += 1

process_batch([{"id": "m1", "attempts": 2}, {"id": "m2", "attempts": 0}])
print("dlq:", dlq)   # dlq: ['m1']
```

- **Strength — partition keys give scalable ordering** — Keying by `order_id` orders all events for one order while scaling across dozens of partitions in parallel.
- **Weakness — unbounded queues and ignored DLQs fail silently** — An unbounded queue is just bounded by RAM (discovered via OOM), and a DLQ without alerts and a redrive tool is a silent data graveyard.

> **Warning**
>
> **Never ask for global ordering.** Global ordering forces a single partition and a single consumer, throwing away horizontal scale. Ask instead: *which entity's events must stay ordered?* Use that entity ID as the partition key.

**Interview question**

*A Kafka consumer crashes every time it reads a malformed JSON message at offset 9,412, halting the entire partition. How do you prevent one bad message from stalling 100,000 good ones?*

Classify errors into **transient** (network/DB blip → retry with bounded backoff) and **permanent** (deserialization/schema error → never retry in-place). After `N` attempts (or immediately on permanent errors), publish the raw bytes, headers, and stack trace to a **Dead Letter Topic** and commit the offset so the partition advances. Alert on DLQ depth > 0 and provide a redrive tool once the bug is fixed.

---

<a id="11-dual-write-and-outbox"></a>

## 11. The Dual Write Problem & Transactional Outbox

- **Dual write** `no correct version` <!-- bad -->
- **Outbox** `1 DB transaction` <!-- great -->
- **CDC** `zero app polling` <!-- good -->

The most common bug in event-driven backends looks completely innocent: save a row to the database, then publish an event to Kafka or RabbitMQ. That is a **dual write** — two separate systems with no shared transaction. If the process crashes between the two calls, the database has an order nobody was told about (or reversing the order publishes an event for an order that never committed).

> **Analogy** 📓
>
> **Picture it — a restaurant kitchen slip**
>
> Instead of updating the register and shouting across the room (and hoping you don't faint in between), the cashier writes the order and the kitchen ticket on the same carbon-copy pad in one stroke. A runner picks up the carbon copy and walks it to the kitchen. If the runner trips, the copy is still on the pad — nothing is ever lost.

> **Interactive animation:** `outbox` — rendered by the page script in the HTML version.

```python
# Transactional Outbox: write domain row and outbox event in ONE atomic transaction.
db_orders, db_outbox = [], []

def place_order_atomic(order_id, total):
    db_orders.append({"id": order_id, "total": total})
    db_outbox.append({"event": "order.placed", "order_id": order_id, "published": False})

place_order_atomic("ord-7", 4900)
print("orders:", len(db_orders), "unpublished outbox:", sum(not r["published"] for r in db_outbox))
# orders: 1 unpublished outbox: 1
```

A separate relay worker (or **Change Data Capture** reading the database write-ahead log) publishes unpublished outbox rows to the broker and marks them sent. If the relay crashes after publishing and before marking, it republishes on restart — which is safe because consumers are idempotent.

> **Interactive animation:** `cdc` — rendered by the page script in the HTML version.

- **Strength — eliminates silent drift between DB and broker** — Either both the state change and the event commit, or neither does.
- **Weakness — adds a table, a relay/CDC pipeline, and at-least-once duplicates** — You must prune published outbox rows and deduplicate in consumers.

> **Warning**
>
> **Retrying `broker.publish()` after `db.commit()` does NOT fix a dual write.** It narrows the window, but if the pod is killed mid-retry or the broker is down for five minutes, the event is lost forever.

**Interview question**

*Why can't you wrap a Postgres `INSERT` and a Kafka `produce()` in a single `try/except` block to keep them consistent?*

Because `try/except` only catches exceptions inside a live process; it cannot survive a SIGKILL, OOM, or network timeout after the first system commits. If Postgres commits and the pod dies before Kafka acks, the event is lost. If Kafka acks first and Postgres rolls back, downstream services act on phantom data. The **Transactional Outbox** collapses both writes into one local Postgres transaction.

---

<a id="12-sagas"></a>

## 12. Sagas & Compensating Transactions

- **Steps** `local transactions` <!-- great -->
- **DB rollback** `does not exist` <!-- bad -->
- **Undo** `compensations` <!-- good -->

When a single business workflow spans four services and four databases (reserve stock, charge card, book courier, send receipt), you cannot wrap it in a single ACID transaction. A **saga** replaces one distributed transaction with a sequence of local transactions — each paired with a **compensating transaction** that semantically undoes it if a later step fails.

> **Analogy** 🧾
>
> **Picture it — a refund is not an un-charge**
>
> A database rollback erases history: the row never existed. A compensation is a *new forward transaction* — the customer's bank statement shows both the charge and the refund, and the warehouse log shows both the reservation and the release. Compensation is bookkeeping, not time travel.

> **Interactive animation:** `saga` — rendered by the page script in the HTML version.

```python
# Orchestrated saga: run steps forward; on failure, run compensations in reverse order.
log = []

def run_saga(fail_at):
    done = []
    steps = [
        ("reserve_stock", "release_stock"),
        ("charge_card", "refund_card"),
        ("book_courier", "cancel_courier"),
    ]
    for step, comp in steps:
        if step == fail_at:
            log.append(f"FAIL:{step}")
            for c in reversed(done):
                log.append(f"COMP:{c}")
            return "COMPENSATED"
        log.append(f"DO:{step}")
        done.append(comp)
    return "COMPLETED"

print(run_saga("book_courier"), log)
# COMPENSATED ['DO:reserve_stock', 'DO:charge_card', 'FAIL:book_courier', 'COMP:refund_card', 'COMP:release_stock']
```

- **Strength — Orchestration makes complex flows visible** — One state machine owns the steps, timeouts, retries, and manual intervention hooks. Ideal for 4+ steps or critical money flows.
- **Strength — Choreography maximizes decoupling** — Services react to events and emit their own with no central coordinator. Good for 2–3 stable steps.
- **Weakness — lack of isolation (dirty reads)** — Between Step 1 and Step 3, other users can see intermediate states (e.g. stock reserved for an order that later cancels).

> **Warning**
>
> **Design the compensations first, and put non-compensatable steps last.** Sending an email or dispatching a physical truck cannot be undone. Put irreversible actions after the "pivot transaction" — the point of no return where the workflow must retry forward until it succeeds.

**Interview question**

*In an e-commerce checkout saga (reserve inventory, authorize payment, send confirmation email), what order should the steps run in and why?*

Put **reserve inventory** first (easy to release), **authorize/charge payment** second (the pivot transaction — once charged, you can still refund if needed, or retry fulfillment), and **send confirmation email** last (non-compensatable; you can never un-send an email). Every step and compensation must be idempotent so retries on timeout never double-charge or double-release.

---

<a id="unit-4"></a>

## Unit 4 — Reaching Clients & Basic Recap

Pushing live updates to browsers and mobile apps, handling long-running jobs cleanly, and a one-screen recap of everything in Basic.

<a id="13-polling-sse-websockets"></a>

## 13. Polling, Server-Sent Events (SSE) & WebSockets

- **Polling** `simple, wasteful` <!-- ok -->
- **Long polling** `push over plain HTTP` <!-- ok -->
- **SSE** `server → client` <!-- great -->
- **WebSocket** `full-duplex` <!-- good -->

Servers can call servers, but browsers and mobile apps sit behind NATs and flaky cellular links — they cannot be called directly. Every real-time client pattern starts from the client and differs in how long the connection stays open: a fresh request every few seconds (**polling**), a request held until news arrives (**long polling**), a single streaming HTTP response (**Server-Sent Events**), or a full-duplex TCP upgrade (**WebSockets**).

> **Analogy** 📬
>
> **Picture it — waiting for a parcel**
>
> *Polling* is walking to the post office every hour to ask if anything arrived. *Long polling* is standing at the counter until a parcel arrives, then walking back to the end of the line. *SSE* is a courier who rings your bell for every parcel and checks your last receipt number (`Last-Event-ID`) to deliver anything you missed while away. *WebSockets* is an open phone call all day: both sides talk freely, but someone pays for the open line and nobody redials automatically if it drops.

> **Interactive animation:** `push-channels` — rendered by the page script in the HTML version.

Connections *will* drop — every deploy drops all of them at once. SSE shines because `EventSource` reconnects automatically and sends `Last-Event-ID` so the server can replay missed events:

> **Interactive animation:** `sse-resume` — rendered by the page script in the HTML version.

```python
# Replay missed SSE events from a per-order backlog using Last-Event-ID.
backlog = [(1, "preparing"), (2, "picked_up"), (3, "nearby")]

def replay_sse(last_event_id):
    return [f"id: {seq}\ndata: {state}\n" for seq, state in backlog if seq > last_event_id]

print(replay_sse(1))   # ['id: 2\ndata: picked_up\n', 'id: 3\ndata: nearby\n']
```

- **Strength — SSE is plain HTTP** — Keeps your existing auth, CORS, HTTP/2 multiplexing, and auto-reconnect with `Last-Event-ID`. Default to SSE for dashboards, feeds, AI streaming, and order tracking.
- **Strength — WebSockets give low-latency two-way framing** — Essential for chat, multiplayer games, and collaborative editors where the client sends high-frequency frames too.
- **Weakness — long-lived connections turn stateless servers stateful** — Deploys trigger reconnect storms (use jittered reconnect), autoscaling depends on open sockets, and multi-node delivery requires a pub/sub backplane.

> **Warning**
>
> **Proxy buffering breaks SSE in production.** If updates work locally but arrive in sudden bursts in production, nginx or your CDN is buffering the stream. Send `Cache-Control: no-cache` and `X-Accel-Buffering: no`, and disable gzip compression on `text/event-stream`.

**Interview question**

*A food-delivery app shows live order status ("preparing", "picked up", "2 minutes away") to 2 million concurrent users. Would you choose polling, SSE, or WebSockets?*

Choose **SSE**. Traffic is strictly server → client, so WebSockets add unnecessary protocol complexity (custom heartbeats, acks, reconnect logic), while 5-second polling would create 400,000 req/s of mostly empty responses. Assign each order event a monotonic `id`, keep a short backlog for `Last-Event-ID` resume when phones enter tunnels, fan out across nodes via a pub/sub backplane, send `: keepalive` comments every 15 s, and jitter the `retry:` delay so deploys do not cause a thundering herd.

---

<a id="14-webhooks-and-async-request-reply"></a>

## 14. Webhooks & Async Request-Reply

- **Webhook** `server → server` <!-- ok -->
- **Retry window** `hours, not ms` <!-- bad -->
- **Long job** `202 + status URL` <!-- great -->
- **Reply matching** `correlation id` <!-- good -->

Two patterns cover work whose answer cannot return on the original HTTP connection. A **webhook** pushes events to another company's HTTP endpoint — which you do not control and which may be offline for hours. **Asynchronous Request-Reply** handles jobs that outlast any sane load-balancer timeout (PDF exports, ML inference, bulk imports): return `202 Accepted` with a `Location` status URL immediately, and let the client poll, stream, or receive a webhook when finished.

> **Analogy** 🎫
>
> **Picture it — a dry cleaner's claim ticket**
>
> You do not stand at the counter while your suit is cleaned. You take a numbered ticket and leave. Later you check the status board (*polling the status URL*) or get a text when it is ready (*webhook*). The ticket number is the **correlation ID** linking the finished suit back to your request.

> **Interactive animation:** `webhook-retry` — rendered by the page script in the HTML version.

> **Interactive animation:** `async-request-reply` — rendered by the page script in the HTML version.

```python
# Async Request-Reply: POST returns 202 + job handle; idempotency key deduplicates double clicks.
jobs = {}

def start_job(idem_key):
    if idem_key in jobs:
        return (202, jobs[idem_key], "reused")
    job = {"job_id": f"job_{len(jobs) + 1}", "status": "queued"}
    jobs[idem_key] = job
    return (202, job, "created")

print(start_job("stmt-2026-u9"))   # (202, {'job_id': 'job_1', 'status': 'queued'}, 'created')
print(start_job("stmt-2026-u9"))   # (202, {'job_id': 'job_1', 'status': 'queued'}, 'reused')
```

- **Strength — releases connections in milliseconds** — Load balancers never time out, workers scale independently, and deploys mid-job lose nothing because job state lives in a database.
- **Weakness — you now own a job lifecycle and untrusted URLs** — Jobs need persistence, progress reporting, and expiry (`410 Gone`); webhooks need HMAC signatures, long retry schedules, and SSRF validation.

> **Warning**
>
> **Never hold an HTTP request open for a 2-minute job.** The load balancer kills it at 60 s, the user clicks again, and now two expensive jobs run in parallel. Always return `202 Accepted` with an idempotency key and a `Retry-After` header on the status endpoint.

**Interview question**

*A "Download Annual Statement" endpoint takes 3 minutes to generate a PDF, times out at the load balancer, and causes duplicate jobs when users click twice. Redesign it.*

Split submission from completion: `POST /statements` requires an `Idempotency-Key`, creates a durable job row + outbox event in one transaction, and immediately returns `202 Accepted` with `Location: /jobs/{id}` and `Retry-After: 5`. A background worker builds the PDF and uploads it to object storage. `GET /jobs/{id}` returns progress until done, then responds `303 See Other` pointing to a signed download URL.

**Answer — idempotent job submission + status endpoint**

```python
def handle_statement(jobs, idem_key):
    if idem_key not in jobs:
        jobs[idem_key] = {"id": f"job-{len(jobs)+1}", "status": "running", "file": None}
    return 202, {"Location": f"/jobs/{jobs[idem_key]['id']}", "Retry-After": "5"}

def check_status(job):
    if job["status"] == "succeeded":
        return 303, {"Location": job["file"]}
    return 200, {"status": job["status"], "Retry-After": "10"}

jobs = {}
print(handle_statement(jobs, "req-9"))           # (202, {'Location': '/jobs/job-1', 'Retry-After': '5'})
jobs["req-9"].update(status="succeeded", file="/files/stmt-1.pdf")
print(check_status(jobs["req-9"]))               # (303, {'Location': '/files/stmt-1.pdf'})
```

```javascript
function handleStatement(jobs, idemKey) {
  if (!jobs[idemKey]) {
    jobs[idemKey] = { id: `job-${Object.keys(jobs).length + 1}`, status: "running", file: null };
  }
  return [202, { Location: `/jobs/${jobs[idemKey].id}`, "Retry-After": "5" }];
}

function checkStatus(job) {
  if (job.status === "succeeded") return [303, { Location: job.file }];
  return [200, { status: job.status, "Retry-After": "10" }];
}

const jobs = {};
console.log(handleStatement(jobs, "req-9"));   // [ 202, { Location: '/jobs/job-1', 'Retry-After': '5' } ]
Object.assign(jobs["req-9"], { status: "succeeded", file: "/files/stmt-1.pdf" });
console.log(checkStatus(jobs["req-9"]));       // [ 303, { Location: '/files/stmt-1.pdf' } ]
```

---

<a id="15-basic-recap"></a>

## 15. Basic Recap

Everything in Level 1 compressed into two quick decision lists you can keep beside your editor.

<a id="basic-pick-a-style"></a>

### Pick a communication style

1. **Caller needs the answer right now** — use synchronous RPC (**gRPC** internally, **REST** at the public edge, **GraphQL** for varied UI clients). You accept that latency adds and availability multiplies.
2. **Caller needs only an acknowledgement** — use a **queue** (competing consumers). You accept eventual consistency and duplicate handling.
3. **Announcing a fact to unknown listeners** — use a **topic** (pub/sub fan-out). You accept an implicit call graph and a public event schema.
4. **Need replay or multiple independent readers** — use a **log** (Kafka, Pulsar, Kinesis). You accept partition-capped parallelism and rebalance duplicates.
5. **Pushing live updates to a browser** — default to **SSE**; reach for **WebSockets** only when the client also sends frequently. You accept stateful connections and a pub/sub backplane.
6. **Notifying another company's server** — use a signed **webhook** retried over hours. You accept out-of-order delivery and endpoints you cannot inspect.
7. **Job outlasts any HTTP timeout** — use **Async Request-Reply** (`202 Accepted` + status URL + `Retry-After`). You accept storing a durable job resource.

<a id="basic-pick-a-guardrail"></a>

### Pick a reliability guardrail

1. **Calls hang forever** — set explicit **connect + read timeouts** and propagate an absolute **deadline**.
2. **Transient blips reach users** — **retry with exponential backoff and full jitter** at one layer only, under a retry budget.
3. **Retries cause duplicate writes** — enforce a client-minted **idempotency key** via a database `UNIQUE` constraint.
4. **One sick dependency drags down your service** — isolate pools with a **bulkhead**, fail fast with a **circuit breaker**, and serve a **fallback**.
5. **One malformed message stalls a queue** — route poison pills to a **Dead Letter Queue** and bound queue depth with **backpressure**.
6. **Database and broker drift apart** — use the **Transactional Outbox** (or CDC); never `db.save()` followed by `broker.publish()`.
7. **Multi-service workflow fails halfway** — use a **Saga** with idempotent compensations, placing irreversible steps last.

> **Tip**
>
> **You can now…** design everyday service-to-service APIs, bound every remote call with deadlines and jittered retries, make writes safe with idempotency keys, decouple background work with queues and outboxes, and stream updates cleanly to browsers. Ready to go under the hood? Continue to **Advanced** (Topics 16–46) for wire protocols, meshes, zero-trust security, Kafka internals, consensus, and observability.

---

<a id="advanced"></a>

## Advanced

Wire internals, production failure modes, zero-trust service security, streaming logs, consensus, and observability — building directly on Basic without repeating it.

<a id="unit-5"></a>

## Unit 5 — Wire Foundations & Contracts

What actually travels over sockets: coupling dimensions, TCP/HTTP/2/HTTP/3 mechanics, binary wire encodings, schema compatibility rules, and zero-downtime API versioning.

<a id="16-coupling-spectrum"></a>

## 16. The Coupling Spectrum & Remote Call Semantics

- **Temporal** `both up now` <!-- bad -->
- **Spatial** `knows address` <!-- ok -->
- **Schema** `shared wire contract` <!-- ok -->
- **Failure** `cascades upward` <!-- bad -->

In §2 you split calls into synchronous vs asynchronous. Under the hood, "coupling" is not a single toggle — it is four independent axes: **temporal** (must both services be alive simultaneously?), **spatial** (must the caller know the receiver's location?), **schema** (how tightly bound are the payload types?), and **failure** (does the receiver's outage break the caller?). Every communication pattern trades one axis for another.

> **Analogy** 🔌
>
> **Picture it — a phone call vs a PO box vs a newspaper classified**
>
> A phone call couples you in time and space (both must answer now, and you need the number). A PO box breaks temporal coupling (drop mail anytime) while keeping spatial coupling (you know the box). A newspaper classified breaks both — publishers and readers never meet, but they still share a **schema** (language and format).

```python
# Classify coupling dimensions for a direct RPC vs a brokered event.
def classify_call(blocks_caller, knows_ip, shares_binary_schema):
    dims = []
    if blocks_caller: dims.append("temporal")
    if knows_ip: dims.append("spatial")
    if shares_binary_schema: dims.append("schema")
    return dims

print("direct HTTP:", classify_call(True, True, False))    # direct HTTP: ['temporal', 'spatial']
print("broker event:", classify_call(False, False, False)) # broker event: []
```

<a id="16-1-rpc-illusion"></a>

### The RPC transparency illusion

Early RPC frameworks (CORBA, Java RMI) tried to make remote calls look identical to local method calls. That abstraction leaks catastrophically: a local call never times out after mutating state, never suffers a 200 ms network partition, and never returns a partial byte stream. Modern RPC (gRPC, Connect) embraces explicit contexts, deadlines, and typed status codes so the caller can never forget the wire is there.

- **Strength — explicit coupling analysis prevents accidental monoliths** — Mapping the four axes reveals when a "microservices" architecture is actually a distributed monolith with synchronous failure chains.
- **Weakness — decoupling everything creates operational fog** — Eliminating temporal and spatial coupling everywhere makes tracing, debugging, and end-to-end latency budgets dramatically harder.

> **Interview**
>
> **What interviewers probe:** "You replaced a REST call with Kafka — are the two services now decoupled?" Answer: you removed *temporal* and *spatial* coupling, but **schema coupling** and **semantic coupling** (what `OrderPlaced` means) remain — and are often harder to evolve because you no longer see who reads the topic.

**Interview question**

*Service A publishes an event to Kafka and then blocks polling a Redis key until Service B processes it and writes a result. What coupling did this actually remove?*

Almost none. Spatial coupling is slightly looser, but temporal and failure coupling are still 100% present — if Service B is down or lagging, Service A still times out and fails. Worse, you added broker latency, Redis polling load, and harder tracing. If the caller genuinely cannot proceed without the answer, a direct synchronous RPC with a strict deadline is simpler and faster.

---

<a id="17-transports-deep-dive"></a>

## 17. Transports Deep Dive: TCP, HTTP/1.1, HTTP/2 & HTTP/3

- **HTTP/1.1** `1 req/conn + HoL` <!-- bad -->
- **HTTP/2** `multiplexed streams` <!-- good -->
- **HTTP/3 (QUIC)** `UDP, no TCP HoL` <!-- great -->
- **Keep-alive** `reuse TLS handshakes` <!-- great -->

Every REST, gRPC, and GraphQL call rides on a transport layer whose quirks show up directly in your p99 latency. Opening a fresh TCP + TLS 1.3 connection costs 2–3 network round trips (plus slow-start congestion window ramp-up). Reusing connections via pooling is mandatory — but *how* connections are reused differs sharply across HTTP versions.

> **Analogy** 🛣️
>
> **Picture it — a one-lane bridge vs a multi-lane highway vs separate ferries**
>
> *HTTP/1.1* is a one-lane bridge: one slow truck blocks every car behind it, so browsers open 6 bridges in parallel. *HTTP/2* puts 100 lanes onto one TCP bridge — great until one pothole (a dropped TCP packet) halts all 100 lanes while TCP retransmits. *HTTP/3 (QUIC)* runs independent streams over UDP: a dropped packet only pauses the single stream that owned it.

<a id="17-1-hol-blocking"></a>

### Head-of-line blocking at two layers

1. **HTTP/1.1 application HoL** — A connection must finish receiving Response 1 before sending Request 2. Under load, you maintain large connection pools (hundreds of sockets per peer), burning file descriptors and TLS memory.
2. **HTTP/2 TCP-level HoL** — HTTP/2 multiplexes many logical streams over *one* TCP connection, eliminating application HoL and compressing headers with HPACK. However, TCP delivers an ordered byte stream: a single lost packet stalls *all* multiplexed streams on that socket until retransmitted. Also, L4 load balancers see only one long-lived TCP connection and pin all HTTP/2 traffic to a single backend pod unless you use L7 load balancing!
3. **HTTP/3 over QUIC** — Moves streams, encryption (TLS 1.3), and congestion control into user-space over UDP. Streams are independent on loss, 0-RTT resumption speeds up reconnects, and **Connection IDs** survive Wi-Fi → 5G IP changes on mobile.

```python
# Compare HTTP/1.1 (2 connections) vs HTTP/2 multiplexing for 1 slow + 3 fast requests.
def simulate_http11(sizes_ms, conns=2):
    lanes = [0] * conns
    for ms in sizes_ms:
        i = lanes.index(min(lanes))
        lanes[i] += ms
    return max(lanes)

def simulate_http2(sizes_ms, bandwidth_share=1):
    return sum(sizes_ms) // bandwidth_share, min(sizes_ms) * len(sizes_ms)

print("HTTP/1.1 2-conn makespan:", simulate_http11([200, 10, 10, 10]))   # HTTP/1.1 2-conn makespan: 200
print("HTTP/2 total & first-small:", simulate_http2([200, 10, 10, 10])) # HTTP/2 total & first-small: (230, 40)
```

- **Strength — HTTP/2 + L7 LB slashes connection count and tail latency in datacenters** — Packet loss inside a datacenter is near zero, so TCP HoL rarely bites while multiplexing shines.
- **Weakness — L4 load balancing breaks HTTP/2 scaling** — Adding 10 new backend pods does nothing if existing clients keep multiplexing all RPCs over old TCP connections to the original 2 pods.

> **Warning**
>
> **HTTP/2 + L4 load balancer = hot pods.** When you autoscale a gRPC service behind a Kubernetes ClusterIP (L4) or AWS NLB, new pods receive almost zero traffic because existing clients reuse their pinned HTTP/2 TCP sockets. Fix it with an L7 proxy (Envoy/service mesh), client-side gRPC load balancing, or `MAX_CONNECTION_AGE` on the server to force periodic graceful reconnects.

**Interview question**

*You migrated an internal service from REST/HTTP/1.1 to gRPC/HTTP/2 on Kubernetes. After autoscaling from 4 pods to 12 during peak traffic, the 8 new pods sit at 0% CPU while the original 4 melt down. Why?*

Kubernetes `ClusterIP` services use `iptables`/IPVS at Layer 4 (per-TCP-connection load balancing). HTTP/1.1 opened new connections frequently enough to spread load; HTTP/2 opens one persistent TCP connection per client and multiplexes thousands of RPCs over it. The 8 new pods never get existing connections. Fix it by using a headless service with client-side gRPC round-robin, an L7 mesh/proxy (Envoy), or configuring gRPC `MaxConnectionAge` (e.g. 5 minutes) with jitter so clients smoothly rebalance.

---

<a id="18-serialization-formats"></a>

## 18. Serialization Formats: JSON, Protobuf, Avro & FlatBuffers

- **JSON** `self-describing text` <!-- ok -->
- **Protobuf** `tag + varint binary` <!-- great -->
- **Avro** `schema-less payload` <!-- great -->
- **FlatBuffers** `zero-copy reads` <!-- good -->

In §3 you saw that binary payloads are ~4× smaller than JSON. Here is *how* they achieve it, and why size is often secondary to **CPU parsing cost** and **schema evolution safety**.

> **Analogy** 🏷️
>
> **Picture it — labelled boxes vs numbered slots vs a blueprint**
>
> *JSON* writes `"order_id":` on every single box. *Protobuf* stamps a 1-byte field number (`1`) and a compact variable-length integer (**varint**). *Avro* omits even the field numbers — it relies on both reader and writer having the exact schema blueprint (referenced by a 4-byte Schema Registry ID). *FlatBuffers* lays bytes out in memory order so you can read a field at an offset without parsing the rest of the message at all.

> **Interactive animation:** `wire-formats` — rendered by the page script in the HTML version.

<a id="18-1-varints"></a>

### How Protobuf varints save bytes

Small integers dominate real payloads (status enums, quantities, field tags). Instead of spending 8 bytes on every `int64`, Protobuf encodes 7 bits per byte and uses the top bit (`0x80`) as a continuation flag:

```python
# Protobuf base-128 varint encoding: small numbers fit in 1 byte.
def encode_varint(n):
    out = []
    while True:
        byte = n & 0x7F
        n >>= 7
        if n:
            out.append(byte | 0x80)
        else:
            out.append(byte)
            return bytes(out)

print("varint(1):", encode_varint(1).hex())          # varint(1): 01
print("varint(300):", encode_varint(300).hex())      # varint(300): ac02
print("varint(150000):", encode_varint(150000).hex())# varint(150000): f09309
```

- **Strength — Protobuf balances compactness, speed, and independent evolution** — Unknown fields are skipped cleanly, making rolling upgrades safe across polyglot teams.
- **Strength — Avro shines in high-volume Kafka streams and data lakes** — Zero per-record field tags means minimal storage overhead when writing millions of events per second.
- **Weakness — Proto3 default-value ambiguity** — In proto3, an unset `int32` and an explicit `0` are indistinguishable on the wire unless you declare `optional` (presence tracking). Never use bare `int32` where `0` differs from "not provided".

> **Warning**
>
> **Never use `float` or `double` for money in any wire format.** Binary floating point cannot represent `0.10` exactly. Serialize money as integer minor units (`int64 total_minor` + `string currency`) or fixed-point decimals.

**Interview question**

*When would you pick Avro over Protobuf, and when would you pick FlatBuffers over both?*

Pick **Avro** for append-only analytical event streams (Kafka → Parquet/Iceberg) where you already run a Schema Registry and want dynamic schema resolution without generating code for every Hadoop/Spark consumer. Pick **FlatBuffers** (or Cap'n Proto) when parsing latency and GC allocations are the bottleneck — e.g. game servers, high-frequency trading, or reading one field out of a 5 MB cached object without deserializing the whole blob.

---

<a id="19-schema-evolution"></a>

## 19. Schema Evolution & Compatibility

- **Backward** `new reads old` <!-- great -->
- **Forward** `old reads new` <!-- good -->
- **Full** `both directions` <!-- great -->

In a distributed system you can never deploy producers and consumers at the exact same millisecond. During every rollout — and whenever a consumer replays last month's Kafka topic — old and new schemas coexist on the wire. **Schema compatibility** is the set of rules that guarantees neither side crashes.

> **Interactive animation:** `schema-evolution` — rendered by the page script in the HTML version.

<a id="19-1-compatibility-modes"></a>

### The three compatibility guarantees

1. **Backward compatible (new code reads old data)** — Required for Kafka replay and rolling upgrades where consumers upgrade *first*. Safe changes: add an optional field with a default; delete a field only if readers no longer require it.
2. **Forward compatible (old code reads new data)** — Required when producers upgrade *first* (or mobile apps lag months behind). Safe changes: add fields (old readers ignore unknown tags); never delete a field old readers require.
3. **Full compatible (both directions)** — Only add optional fields with defaults and only remove optional fields that already had defaults. This is the safest default for shared Schema Registries.

```python
# Automated backward-compatibility check: new required fields must have defaults.
def check_backward(old_req, new_req, new_defaults):
    breaking = [f for f in new_req if f not in old_req and f not in new_defaults]
    return "COMPATIBLE" if not breaking else f"BREAKING: missing default for {breaking}"

print(check_backward({"id", "total"}, {"id", "total", "currency"}, {"currency": "USD"}))
# COMPATIBLE
print(check_backward({"id", "total"}, {"id", "total", "tax_id"}, {}))
# BREAKING: missing default for ['tax_id']
```

- **Strength — Expand-and-Contract makes breaking renames zero-downtime** — Step 1: add `new_field` alongside `old_field` (dual-write). Step 2: migrate all readers to `new_field`. Step 3: stop writing `old_field` and mark its protobuf tag `reserved`.
- **Weakness — silent semantic drift beats schema checkers** — Changing `amount` from dollars to cents keeps the exact same `int64` type, passes every CI schema check, and silently corrupts billing by 100×. Always mint a new field (`amount_minor`) when semantics change.

> **Warning**
>
> **Never reuse a deleted Protobuf field number.** An old message sitting in a dead-letter queue or Kafka partition still carries tag `5` as a `string`; if you reuse tag `5` as an `int64`, the decoder either corrupts the value or throws a wire-type error. Always write `reserved 5;`.

**Interview question**

*You need to rename `user_name` (string) to `full_name` (string) on a high-traffic Kafka topic with 14 downstream consumer teams. How do you ship this with zero downtime?*

Run an **Expand-and-Contract** migration across three deploys: (1) Expand the schema by adding optional `full_name` and update producers to dual-write both `user_name` and `full_name`; (2) Migrate all 14 consumer teams to read `full_name` (falling back to `user_name` during replay); (3) Once metrics confirm zero readers depend on `user_name` and retention has aged out old records, stop writing `user_name` and reserve its tag.

---

<a id="20-api-versioning"></a>

## 20. API Versioning & Deprecation Strategies

- **Additive evolution** `default choice` <!-- great -->
- **URI `/v2/`** `explicit, cacheable` <!-- good -->
- **Date header** `Stripe-style` <!-- good -->
- **Sunset header** `RFC 8594` <!-- great -->

Versioning is what you reach for when additive schema evolution is no longer enough — you are changing resource boundaries, auth models, or error semantics. The best versioned API is the one you rarely need to bump because additive changes cover 95% of product growth.

<a id="20-1-versioning-styles"></a>

### Comparing the three versioning styles

1. **URI path (`/v1/orders` → `/v2/orders`)** — Dead simple to route, log, cache, and debug in `curl`. Downside: forces a big-bang version bump for the whole resource tree even when one field changes.
2. **Header / Media-Type (`Accept: application/vnd.orders.v2+json`)** — Keeps URLs clean and RESTful, but harder to test in a browser and easy to break CDN caching if `Vary: Accept` is forgotten.
3. **Date-pinned rolling versions (`API-Version: 2026-05-01`)** — Popularized by Stripe: every client is pinned to the date they integrated, and the server runs a small chain of request/response transformation layers (gates) from the latest internal model back to the client's pinned date.

```python
# Emit standard RFC 8594 Sunset + Deprecation headers on retiring endpoints.
def deprecation_headers(sunset_date, successor):
    return {
        "Deprecation": "true",
        "Sunset": sunset_date,
        "Link": f'<{successor}>; rel="successor-version"',
    }

print(deprecation_headers("Wed, 01 Jul 2027 00:00:00 GMT", "/v2/orders"))
# {'Deprecation': 'true', 'Sunset': 'Wed, 01 Jul 2027 00:00:00 GMT', 'Link': '</v2/orders>; rel="successor-version"'}
```

- **Strength — machine-readable deprecation (`Sunset` header + telemetry) actually retires old versions** — Combine headers with per-client traffic dashboards and scheduled "brownout windows" (short intentional `410 Gone` windows announced ahead of final cutoff) so stragglers notice before hard shutdown.
- **Weakness — maintaining 5 parallel codebases** — Copy-pasting controllers for `v1`..`v5` guarantees bug fixes diverge. Keep *one* internal domain model and translate at the edge adapter.

> **Warning**
>
> **A deprecated version with no telemetry and no sunset date lives forever.** Never ship `v2` without instrumenting `v1` callers by client ID so you know exactly who to email before turning `v1` off.

**Interview question**

*How do you sunset `/v1/orders` when 3% of traffic still calls it and you don't know which partner integrations own those keys?*

First, attribute every `v1` request to an API key / client ID in metrics and logs. Second, attach `Deprecation: true`, `Sunset`, and `Link` headers to every `v1` response and email the mapped account owners 90/60/30 days out. Third, run announced 15-minute **scream tests** (returning `410 Gone` during business hours with a migration link) so unmonitored scripts surface while engineers are awake, before permanently disabling `v1`.

---

<a id="unit-6"></a>

## Unit 6 — Routing, Edge & Mesh Internals

How REST, gRPC, and GraphQL actually execute under load, smart load-balancing algorithms, API gateways and service meshes, and zero-trust service-to-service security with mTLS.

<a id="21-rest-grpc-graphql-internals"></a>

## 21. REST, gRPC & GraphQL Under the Hood

- **REST ETags** `304 zero-body` <!-- great -->
- **gRPC trailers** `status after stream` <!-- good -->
- **GraphQL DataLoader** `kills N+1` <!-- great -->

In §3 you picked between REST, gRPC, and GraphQL. Here are the internal mechanics that make or break each one in production.

<a id="21-1-rest-caching"></a>

### REST: conditional requests and optimistic concurrency

HTTP's secret weapon is conditional semantics: `ETag` + `If-None-Match` lets caches return `304 Not Modified` with zero body bytes, and `If-Match: "v7"` turns a `PUT`/`PATCH` into an atomic compare-and-swap (returning `412 Precondition Failed` if someone modified the resource in between), preventing lost updates without distributed locks.

<a id="21-2-grpc-trailers"></a>

### gRPC: HTTP/2 frames, deadlines, and trailers

A gRPC call is an HTTP/2 `POST` with `Content-Type: application/grpc`, length-prefixed Protobuf frames (`1-byte compressed flag + 4-byte length + payload`), and a `grpc-timeout` header. Crucially, the real status (`grpc-status: 0` or `4 DEADLINE_EXCEEDED`) arrives in **HTTP/2 trailers** *after* the body — because a streaming RPC can fail halfway through after already sending `200 OK` headers.

<a id="21-3-graphql-n-plus-1"></a>

### GraphQL: the N+1 trap and DataLoader batching

Because GraphQL resolves each field independently, fetching 50 orders and each order's `customer` naively fires 1 query for orders + 50 queries for customers. **DataLoader** collects every `customer_id` requested within a single event-loop tick and issues one batched `WHERE id IN (...)` query:

```python
# GraphQL N+1 vs DataLoader batching for 5 orders across 3 customers.
def fetch_without_loader(order_ids):
    return 1 + len(order_ids)

def fetch_with_dataloader(order_ids):
    unique_customers = len(set(o.split("-")[0] for o in order_ids))
    return 1 + (1 if unique_customers else 0)

orders = ["c1-1", "c2-2", "c1-3", "c3-4", "c2-5"]
print("N+1 queries:", fetch_without_loader(orders), "DataLoader queries:", fetch_with_dataloader(orders))
# N+1 queries: 6 DataLoader queries: 2
```

- **Strength — persisted queries lock down public GraphQL** — Allow clients to send only pre-approved query hashes in production, eliminating arbitrary deep-nesting DoS queries and enabling GET CDN caching.
- **Weakness — gRPC trailers get stripped by naive proxies** — Older HTTP/1.1 proxies and some WAFs drop HTTP/2 trailers, turning every gRPC error into an opaque `UNKNOWN` transport failure.

> **Warning**
>
> **Never expose an unbounded GraphQL schema to the public internet.** Without query-depth limits, complexity scoring, and DataLoader batching, a 10-line cyclic query (`user { friends { friends { friends { ... } } } }`) will bring down your database in a single HTTP request.

**Interview question**

*Why does gRPC send its status code in HTTP/2 trailers instead of the HTTP status line?*

In server-streaming or bidirectional-streaming RPCs, the server sends HTTP `200 OK` headers as soon as the stream opens and begins emitting messages. If the database fails on message #400, it is too late to change the HTTP status header — so HTTP/2 **trailers** carry `grpc-status` and `grpc-message` at the very end of the stream.

---

<a id="22-discovery-and-lb-internals"></a>

## 22. Service Discovery & Load Balancing Internals

- **P2C** `O(1) smart pick` <!-- great -->
- **EWMA** `tracks latency` <!-- great -->
- **Consistent hash** `1/N remapping` <!-- good -->
- **Outlier ejection** `auto-quarantine` <!-- great -->

In §4 you saw round robin vs least connections. At scale — hundreds of pods, thousands of callers, and noisy cloud VMs — naive least-connections has its own flaw: **herd behavior**. If every caller sees that Pod 7 has the lowest in-flight count, all 100 callers send their next request to Pod 7 simultaneously, crushing it.

<a id="22-1-p2c-ewma"></a>

### Power of Two Choices (P2C) + EWMA

Instead of scanning all `N` backends (expensive and herd-prone), **Power of Two Choices** picks *two* random healthy instances and routes to whichever has lower load (in-flight count × exponentially weighted moving average latency, **EWMA**). Mathematically, P2C reduces maximum queue load from `O(log N)` to `O(log log N)` in `O(1)` time with zero central coordination.

<a id="22-2-consistent-hashing"></a>

### Consistent hashing with virtual nodes

When backends hold warm in-memory caches or sticky state, hashing `hash(key) % N` invalidates almost every key whenever `N` changes. **Consistent hashing** places both nodes (as 100–200 virtual nodes each to prevent skew) and keys on a ring so adding or removing a node only moves `~1/N` of keys:

```python
import bisect, hashlib

# Minimal consistent-hash ring: keys map to the next clockwise node.
def ring_lookup(nodes, key):
    ring = sorted((int(hashlib.md5(n.encode()).hexdigest(), 16), n) for n in nodes)
    h = int(hashlib.md5(key.encode()).hexdigest(), 16)
    idx = bisect.bisect_right(ring, (h, "")) % len(ring)
    return ring[idx][1]

nodes = ["cache-a", "cache-b", "cache-c"]
print("user:42 ->", ring_lookup(nodes, "user:42"))   # user:42 -> cache-c
print("user:99 ->", ring_lookup(nodes, "user:99"))   # user:99 -> cache-c
```

- **Strength — passive outlier detection catches grey failures in seconds** — Envoy tracks consecutive `5xx` responses or local origin timeouts per upstream IP and temporarily ejects bad hosts (capped at `max_ejection_percent`, e.g. 50%, so a global outage never ejects the entire fleet).
- **Weakness — client-side DNS caching ignores short TTLs** — Older JVMs and Go/Node pools can cache resolved IPs forever unless configured to respect DNS TTLs or use an xDS control plane.

> **Warning**
>
> **Always cap `max_ejection_percent` in outlier detection (e.g. 50%).** If a downstream database hiccup makes *all* pods return 500s for 3 seconds, an uncapped outlier detector will eject 100% of your fleet and keep it dark during recovery.

**Interview question**

*Explain why Power of Two Choices (P2C) often outperforms global least-connections in a distributed microservices fleet.*

Global least-connections requires either a central proxy that sees every request or stale metrics shared across clients; when 200 callers independently pick the "least loaded" pod, they all stampede onto the same newly-booted pod simultaneously. P2C picks two candidates at random per request and chooses the less loaded one, eliminating herd stampedes while still avoiding slow or overloaded pods in `O(1)` time.

---

<a id="23-gateways-bff-mesh"></a>

## 23. API Gateways, BFFs & Service Meshes

- **API Gateway** `north-south edge` <!-- great -->
- **BFF** `per-client shape` <!-- good -->
- **Service Mesh** `east-west sidecar` <!-- good -->

As your service count grows from 5 to 50, cross-cutting concerns (TLS termination, auth, rate limiting, retries, tracing, traffic splitting) cannot be re-implemented cleanly in six different programming languages. Three proxy patterns centralize them at different boundaries:

> **Interactive animation:** `api-gateway` — rendered by the page script in the HTML version.

> **Interactive animation:** `service-mesh` — rendered by the page script in the HTML version.

<a id="23-1-gateway-vs-bff-vs-mesh"></a>

### Where each layer belongs

1. **API Gateway (North–South edge)** — Terminates public TLS, validates external JWTs/API keys, enforces per-tenant rate limits, handles CORS, and routes `/orders/*` to internal services. Keep business logic *out* of the gateway so it does not become an untestable monolith.
2. **Backend for Frontend (BFF)** — A thin aggregation service owned by a frontend team (one for mobile, one for web) that fans out to internal gRPC services and trims payloads for that specific client:

```python
# BFF trims a heavy internal domain object down to the fields mobile actually renders.
full_product = {"id": "p-9", "title": "Router", "price": 8900, "specs": "x" * 200, "audit_log": [1, 2, 3]}
mobile_view = {k: full_product[k] for k in ("id", "title", "price")}

print("full keys:", len(full_product), "mobile keys:", len(mobile_view))   # full keys: 5 mobile keys: 3
```

3. **Service Mesh (East–West internal traffic)** — Attaches an L7 proxy (typically Envoy sidecar, or node-level ambient proxy in newer meshes) next to every pod, configured dynamically by a control plane (Istio/Linkerd via Envoy xDS). It provides automatic mTLS, L7 load balancing for gRPC, retries, timeouts, canary traffic splitting, and uniform RED metrics without touching application code.

- **Strength — uniform resilience and mTLS across polyglot fleets** — A Python ML service, a Go API, and a Java billing worker all get identical mTLS, tracing headers, and outlier detection.
- **Weakness — operational weight and tail-latency tax** — Sidecars add 2 proxy hops per RPC (~1–3 ms), consume significant RAM/CPU at high pod counts, and make debugging "why did Envoy return `503 UF`?" a mandatory team skill.

> **Warning**
>
> **Do not duplicate retries in both the application SDK and the service mesh.** If your HTTP client retries 3 times and the Envoy sidecar also retries 3 times, you silently re-create a 9× retry storm (§6). Pick *one* owner for retries.

**Interview question**

*A 12-person startup with 6 Node.js services asks if they should adopt Istio for their service mesh. What do you advise?*

Advise **no** for now. With 6 services in a single language, a shared 200-line internal HTTP/gRPC client library + Kubernetes Ingress/API Gateway gives 90% of the benefits (timeouts, tracing, retries) with almost zero operational overhead. Adopt a service mesh when you have polyglot services, strict compliance mandates for automated east-west mTLS rotation, or enough teams that upgrading client libraries across the fleet becomes impossible.

---

<a id="24-service-security-zero-trust"></a>

## 24. Service-to-Service Security & Zero Trust

- **Perimeter-only** `flat VPC risk` <!-- bad -->
- **mTLS + SPIFFE** `cryptographic ID` <!-- great -->
- **Webhook HMAC** `constant-time verify` <!-- great -->
- **SSRF guard** `block private IPs` <!-- great -->

Classic architectures relied on "castle-and-moat" security: authenticate at the API Gateway, then trust every packet inside the private VPC. In modern cloud environments, one compromised container, SSRF bug, or leaked API key grants full lateral movement across the flat internal network. **Zero Trust** assumes the internal network is hostile: every hop must be encrypted, mutually authenticated, and explicitly authorized.

> **Analogy** 🪪
>
> **Picture it — badge-gated rooms vs a single front-door guard**
>
> A perimeter firewall is one guard at the building lobby: once inside, anyone can walk into the vault. Zero Trust puts a badge reader on every room (**mTLS** verifies the badge is real; **RBAC** checks whether *this* badge is allowed in the vault) and automatically expires every badge every hour (**short-lived certificates**).

> **Interactive animation:** `mtls-zero-trust` — rendered by the page script in the HTML version.

<a id="24-1-mtls-spiffe"></a>

### mTLS, SPIFFE IDs, and Token Delegation

1. **Workload Identity (SPIFFE / SPIRE)** — Instead of static API keys in `.env` files, each workload receives a short-lived X.509 certificate (SVID, e.g. 1-hour TTL) whose Subject Alternative Name encodes `spiffe://prod.example/ns/payments/sa/checkout`. Both client and server verify certificates during the TLS handshake (mTLS) and enforce L7 authorization policies (`checkout` may call `POST /charge`, `analytics` may not).
2. **End-user identity propagation (Token Exchange vs Forwarding)** — Forwarding a user's raw public JWT five hops deep lets any compromised leaf service impersonate that user everywhere (the *confused deputy* problem). Prefer OAuth 2.0 **Token Exchange (RFC 8693)** to mint a short-lived, audience-scoped (`aud: payments-svc`), least-privilege token for the specific downstream hop.

<a id="24-2-webhook-hmac-ssrf"></a>

### Signing webhooks and stopping SSRF

Out-of-band server callbacks have two classic security holes: **spoofing** (an attacker posts fake `payment.succeeded` JSON to your webhook receiver) and **SSRF** (a user registers `http://169.254.169.254/latest/meta-data/` as their webhook URL to steal cloud IAM credentials). Fix spoofing with HMAC-SHA256 signatures over `timestamp + "." + raw_body` verified in **constant time** (plus rejecting timestamps older than 5 minutes to block replays). Fix SSRF by resolving DNS and blocking all non-global IPs (loopback, RFC 1918 private ranges, link-local metadata IPs) at the egress proxy:

```python
import hashlib, hmac, ipaddress

# 1. Sign and verify a webhook payload in constant time.
secret = b"whsec_test_key"
payload = b'{"event":"payment.succeeded","id":"ev_1"}'
sig = hmac.new(secret, payload, hashlib.sha256).hexdigest()

print("sig prefix:", sig[:16])   # sig prefix: 1abbc7b222cf169e
print("valid verify:", hmac.compare_digest(sig, hmac.new(secret, payload, hashlib.sha256).hexdigest()))       # valid verify: True
print("tampered verify:", hmac.compare_digest(sig, hmac.new(secret, payload + b" ", hashlib.sha256).hexdigest())) # tampered verify: False

# 2. SSRF guard: reject private, loopback, and cloud metadata IPs before connecting.
def is_safe_webhook_ip(ip_str):
    return ipaddress.ip_address(ip_str).is_global

print("169.254.169.254 safe?", is_safe_webhook_ip("169.254.169.254"))   # 169.254.169.254 safe? False
print("93.184.216.34 safe?", is_safe_webhook_ip("93.184.216.34"))       # 93.184.216.34 safe? True
```

- **Strength — eliminates static secrets and lateral movement** — Short-lived mTLS certs rotate automatically without downtime, and strict egress proxies neutralize SSRF even against DNS rebinding attacks.
- **Weakness — certificate expiry outages** — If your mesh CA or cert-manager stops renewing SVIDs, *every* service-to-service call fails simultaneously when the 1-hour TTL expires. Monitor cert expiry ratios aggressively and keep a fallback renewal path.

> **Warning**
>
> **Beware DNS rebinding in SSRF checks.** If you validate `resolve(url)` first and then let `requests.get(url)` resolve DNS a second time, an attacker's DNS server can return a public IP on lookup #1 and `169.254.169.254` on lookup #2. Always pin the validated IP on the actual socket connection (or route all webhooks through a dedicated egress proxy with no access to internal VPC/metadata routes).

**Interview question**

*Your webhook delivery service checks that the user-supplied URL starts with `https://` and does not contain `localhost` or `169.254.169.254`. A penetration tester still reads your AWS IAM role credentials. How did they bypass it, and how do you fix it?*

String-matching URLs is trivially bypassed via HTTP `302` redirects to `http://169.254.169.254`, IPv6/decimal IP encodings (`http://2852039166/`), or a custom domain (`evil.example`) whose DNS A-record points to `169.254.169.254`. Fix it at the network layer: run webhook workers in an isolated egress subnet/proxy with zero route to VPC/metadata IPs, disable automatic redirects (or re-validate every hop), enforce IMDSv2 on cloud instances, and validate the *resolved* IP right before opening the socket.

---

<a id="unit-7"></a>

## Unit 7 — Resilience & Flow Control at Scale

Tail-latency amplification, hedged requests, metastable retry storms, adaptive concurrency limits, idempotency state machines, and production failure detection.

<a id="25-deadline-propagation-hedging"></a>

## 25. Deadline Propagation, Hedging & Tail Latency

- **100-shard fan-out** `63.4% hit p99` <!-- bad -->
- **Hedged request** `2nd try at p95` <!-- great -->
- **Extra load** `only ~5%` <!-- good -->

In §5 you propagated a deadline down a serial chain. When a request fans out *in parallel* to `N` shards (search, feature stores, feed aggregation), you hit **tail latency amplification** (Google's *"The Tail at Scale"*): even if every individual shard is fast 99% of the time, the probability that *at least one* of 100 shards is slow is `1 - 0.99^100 = 63.4%` — your p99 becomes the caller's median!

```python
# Probability that at least one shard hits its p99 (1%) in a parallel fan-out.
def fanout_slow_prob(n_shards, single_p99=0.01):
    return 1 - (1 - single_p99) ** n_shards

print(f"10 shards slow prob:  {fanout_slow_prob(10):.1%}")    # 10 shards slow prob:  9.6%
print(f"100 shards slow prob: {fanout_slow_prob(100):.1%}")   # 100 shards slow prob: 63.4%
```

<a id="25-1-hedged-requests"></a>

### Hedged requests and tied requests

When a read call has not responded after the backend's **p95** latency (not after a full timeout), send a duplicate **hedged request** to a different replica and take whichever finishes first, cancelling the loser. Because only the slowest 5% of calls trigger a hedge, you slash p99.9 latency by 50–90% for just ~5% extra backend load.

- **Strength — dramatic tail-latency drop with tiny overhead** — Especially effective against GC pauses and transient noisy-neighbour spikes on stateless read replicas.
- **Weakness — dangerous during systemic overload** — If the whole cluster is saturated, hedging adds 5–100% more traffic precisely when capacity is exhausted. Always gate hedging behind a **retry/hedge budget** and restrict it strictly to read-only, idempotent operations.

> **Warning**
>
> **Propagate remaining *duration*, not wall-clock timestamps, across hosts.** Server clocks drift by tens of milliseconds. gRPC's `grpc-timeout` header transmits a relative remaining budget (e.g. `420m` for 420 ms), which the receiver converts using its own local monotonic clock.

**Interview question**

*Your search endpoint queries 40 shards in parallel. Every shard has p50 = 15 ms and p99 = 180 ms, yet the aggregate search p99 is 210 ms and p50 is 85 ms. How do you bring p99 down?*

Combine three techniques: (1) **Hedged requests** fired at shard p95 (~40 ms) to a secondary replica, gated by a 5% hedge budget; (2) **Partial results** — return the top documents from the 39 shards that answered within 100 ms rather than blocking on the 1 straggler; (3) **Canary/pre-warm** connections and use P2C/EWMA load balancing to avoid GC-paused replicas.

---

<a id="26-retry-budgets-and-shedding"></a>

## 26. Retry Budgets, Adaptive Concurrency & Load Shedding

- **Retry budget** `cap at ~10%` <!-- great -->
- **Little's Law** `L = λ × W` <!-- good -->
- **AIMD** `+1 ok, ×0.5 slow` <!-- great -->
- **Priority shedding** `drop low-prio` <!-- great -->

In §6 you added full jitter to retries. Under a sustained brownout, jitter alone is not enough — **metastable failure** occurs when a brief trigger (a 10-second GC pause) causes retries to double incoming load, keeping the service saturated *forever* even after the original trigger is gone.

<a id="26-1-retry-budget-and-aimd"></a>

### Stopping metastable collapse: retry budgets and adaptive concurrency

1. **Retry Budgets** — Instead of "3 retries per request", cap total retries across the client at a fixed ratio (e.g. 10% of normal traffic, plus a small minimum per second for low-QPS services). When an outage hits, retries stay bounded at `1.1×` normal load instead of `4×`.
2. **Adaptive Concurrency (AIMD / Vegas / Gradient)** — Static concurrency limits rot as hardware and traffic change. Borrow TCP's **Additive Increase, Multiplicative Decrease (AIMD)**: track baseline minimum latency; when latency stays near baseline, nudge the concurrency limit up by `+1`; when queueing inflates latency, cut the limit in half and shed excess requests immediately with `503 Service Unavailable`.

```python
# 1. Retry budget: stop retrying once retries exceed 10% of requests.
class RetryBudget:
    def __init__(self, ratio=0.10):
        self.requests, self.retries, self.ratio = 0, 0, ratio

    def allow_retry(self):
        if self.requests > 0 and (self.retries + 1) / self.requests > self.ratio:
            return False
        self.retries += 1
        return True

b = RetryBudget(ratio=0.10)
b.requests = 20
print("retries allowed:", [b.allow_retry() for _ in range(3)])   # retries allowed: [True, True, False]

# 2. AIMD concurrency controller: grow slowly when fast, halve on queueing delay.
def aimd_limit(limit, latency_ms, target_ms=50):
    return limit + 1 if latency_ms <= target_ms else max(1, int(limit * 0.5))

print("healthy:", aimd_limit(10, 30), "congested:", aimd_limit(10, 140))   # healthy: 11 congested: 5
```

<a id="26-2-priority-shedding"></a>

### Priority-based load shedding and CoDel

When you *must* shed load, do not shed randomly: tag requests by criticality (`CRITICAL`: checkout, `STANDARD`: search, `BATCH`: background sync) and drop `BATCH` first, then `STANDARD`, while preserving 100% of `CRITICAL`. Inside queues, use **CoDel (Controlled Delay)** — drop the *oldest* queued request (LIFO or head-drop) once wait time exceeds a threshold, because the oldest caller has likely already timed out while the newest caller can still succeed.

- **Strength — breaks metastable failure loops automatically** — Goodput stays flat at peak capacity instead of collapsing to zero under overload.
- **Weakness — shedding without caller visibility triggers retries** — Return `503` with `Retry-After` (or a gRPC `RESOURCE_EXHAUSTED` non-retryable signal) so upstream callers do not immediately hammer you again.

> **Warning**
>
> **FIFO queues make overload worse.** Under sustained saturation, every request sits in a FIFO queue until it is *just* past its timeout, gets processed anyway, and returns to a dead socket — achieving **0% goodput at 100% CPU**. Bounding queue time (CoDel) or switching to LIFO under overload rescues goodput immediately.

**Interview question**

*A 15-second database lock stall caused your API service to saturate. The database recovered 20 minutes ago, yet your API is still stuck at 100% CPU and 95% timeouts. Explain this metastable failure and how to break it.*

During the 15-second stall, clients timed out and retried, filling the API's queues and connection pools. Once the DB recovered, the API kept spending 100% of its CPU processing *already-timed-out* requests from the back of its FIFO queue while fresh retries refilled the queue — a self-sustaining metastable state. Short-term fix: shed 50% of traffic at the gateway for 30 seconds to drain queues. Permanent fix: propagate deadlines, enforce a 10% retry budget, and add adaptive concurrency + CoDel queue shedding.

---

<a id="27-idempotency-internals"></a>

## 27. Distributed Idempotency & Deduplication Internals

- **State machine** `IN_PROGRESS → DONE` <!-- great -->
- **Concurrent dup** `409 Conflict` <!-- good -->
- **Crash recovery** `lease TTL` <!-- ok -->

In §7 you enforced idempotency inside a single database transaction. Real payment and order handlers often call an **external** API (Stripe, FedEx, an SMS provider) in the middle — and you must *never* hold a database transaction open across a slow external HTTP call, or you will exhaust your DB connection pool in seconds.

<a id="27-1-three-phase-idempotency"></a>

### The three-phase idempotency state machine

Split the handler into three short phases:
1. **Claim (TX 1)** — `INSERT INTO idempotency_keys (key, request_hash, state, lease_until) VALUES (...)` with a `UNIQUE(key)` constraint. If a row already exists:
   - `state == 'COMPLETED'` → return the cached response immediately.
   - `state == 'IN_PROGRESS'` and lease not expired → return `409 Conflict` with `Retry-After: 1` (a concurrent retry is already running).
   - `request_hash` differs → return `422 Unprocessable Entity`.
2. **Execute (no DB transaction held)** — Call the external API, passing *the same idempotency key* downstream so the external provider deduplicates too.
3. **Finalize (TX 2)** — Update `state = 'COMPLETED', response = ...` (or delete the key if the error is retryable so the next attempt can proceed).

```python
# Three-phase idempotency state machine handling concurrent in-flight retries.
idem_db = {}

def begin_op(key):
    rec = idem_db.get(key)
    if rec is None:
        idem_db[key] = {"state": "IN_PROGRESS", "resp": None}
        return "PROCEED"
    if rec["state"] == "IN_PROGRESS":
        return "409_CONFLICT_RETRY_LATER"
    return f"REPLAY:{rec['resp']}"

print(begin_op("k1"))                                  # PROCEED
print(begin_op("k1"))                                  # 409_CONFLICT_RETRY_LATER
idem_db["k1"] = {"state": "COMPLETED", "resp": "ch_99"}
print(begin_op("k1"))                                  # REPLAY:ch_99
```

- **Strength — zero long-held DB locks while staying safe under concurrent retries** — Works cleanly with external payment gateways and multi-step orchestration.
- **Weakness — crash between Phase 2 and Phase 3 leaves a stuck `IN_PROGRESS` row** — Solve this with a lease expiry (`lease_until = now() + 30s`) plus forwarding the same key to the downstream provider so a takeover retry gets the provider's original result rather than double-charging.

> **Warning**
>
> **Never cache `5xx` transient failures as `COMPLETED` in the idempotency table.** If a downstream 503 gets cached as the permanent response for key `k1`, every future retry of `k1` will replay the 503 forever. Only cache terminal `2xx` (and deterministic `4xx`) outcomes; delete or release the key on retryable `5xx`.

**Interview question**

*Your payment handler crashes right after Stripe charges the card, before saving `COMPLETED` to your local idempotency table. Walk through what happens when the client retries 5 seconds later.*

If the lease has expired (or after the lease expires), the retry sees `IN_PROGRESS` with an expired lease, re-acquires the lease, and calls Stripe again with the **exact same `Idempotency-Key`**. Stripe recognizes the key, returns the original `ch_...` charge object without charging a second time, and your handler saves `COMPLETED` and returns `200 OK` to the client.

---

<a id="28-breakers-and-health-checks"></a>

## 28. Circuit Breakers, Health Checks & Failure Detection

- **Sliding window** `ring buffer / buckets` <!-- great -->
- **Liveness** `restart container?` <!-- bad -->
- **Readiness** `remove from LB?` <!-- great -->
- **Phi accrual** `continuous suspicion` <!-- good -->

In §8 you saw a simple consecutive-failure circuit breaker. Production breakers use **sliding windows** (count-based or time-bucketed) with a **minimum request volume** (`min_calls = 20`) so 2 errors at 3 a.m. don't trip the breaker, and **half-open** probes that allow a bounded number of canary requests before closing again.

```python
# Sliding-window failure rate check before tripping a circuit breaker.
window = [True, True, False, False, False]
err_rate = window.count(False) / len(window)
print(f"error rate: {err_rate:.0%}, trip? {err_rate >= 0.5}")   # error rate: 60%, trip? True
```

<a id="28-1-liveness-vs-readiness"></a>

### Liveness vs Readiness vs Startup probes

1. **Liveness probe** — Answers *"is this process deadlocked and needs a `SIGKILL`?"* **Never** check downstream databases or external APIs in a liveness probe! If Postgres blinks for 5 seconds and your liveness probe checks Postgres, Kubernetes restarts *every* pod in your fleet simultaneously, turning a 5-second blip into a 10-minute cold-start outage.
2. **Readiness probe** — Answers *"should the load balancer send traffic here right now?"* Safe to check local warm-up, cache load, or critical local pools — though even here, fail open or cap ejections when a shared dependency is down.
3. **Phi-accrual failure detector** — Used by Akka and Cassandra: instead of a binary "alive / dead" timeout, it models the distribution of recent heartbeat arrival intervals and outputs a continuous suspicion score φ. Higher φ triggers progressively stronger actions (warn → stop routing → mark dead).

- **Strength — separating liveness from readiness prevents restart storms** — Pods stay alive and recover instantly the moment the database returns.
- **Weakness — slow-call blind spots** — A breaker that only counts HTTP `5xx` misses a dependency that returns `200 OK` in 15 seconds. Configure a **slow-call duration threshold** (e.g. > 2 s counts as a failure).

> **Warning**
>
> **Never put downstream dependency checks inside Kubernetes `livenessProbe`.** A shared downstream outage will make every pod fail liveness at once and trigger a fleet-wide crash loop.

**Interview question**

*During a 10-second Redis failover, all 40 pods of your stateless API entered `CrashLoopBackOff` and stayed down for 8 minutes after Redis recovered. What caused it?*

The API's `livenessProbe` pinged Redis. When Redis failed over, all 40 pods failed liveness and Kubernetes killed them simultaneously. When they restarted, 40 cold JVM/Python processes hit the database and Redis at once, exhausting CPU and failing startup probes repeatedly. Remove Redis from `livenessProbe` (keep liveness strictly local to the process event loop) and handle Redis unavailability via circuit breakers and fallbacks.

---

<a id="unit-8"></a>

## Unit 8 — Streaming, Events & Distributed Data

Inside append-only logs, Kafka partitions and rebalances, end-to-end backpressure, WAL-based CDC, CQRS projections, durable execution workflows, and distributed caching.

<a id="29-log-based-streaming"></a>

## 29. Log-Based Streaming Internals

- **Storage** `append-only segments` <!-- great -->
- **Zero-copy** `sendfile() page cache` <!-- great -->
- **Max parallelism** `= partition count` <!-- ok -->
- **Compaction** `latest per key` <!-- good -->

In §9 you contrasted queues, topics, and logs. Log brokers (Kafka, Redpanda, Pulsar) achieve millions of messages per second on commodity disks because they never do random I/O: producers append sequentially to disk segment files, and consumers read sequentially straight from the OS page cache using `sendfile()` (zero-copy directly from kernel buffer to NIC).

<a id="29-1-partitions-and-rebalances"></a>

### Partitions, consumer groups, and rebalance storms

Within a consumer group, each partition is assigned to **at most one** consumer at a time. That gives you two hard rules:
1. Adding more consumers than partitions leaves extra consumers completely idle.
2. Whenever a consumer joins, crashes, or takes longer than `max.poll.interval.ms` to process a batch, the group triggers a **rebalance**. Classic eager rebalances pause the entire group ("stop the world"); modern **cooperative sticky rebalancing** moves only the partitions that must change so unaffected consumers keep processing.

```python
# Partition assignment: a 5th consumer on a 4-partition topic sits completely idle.
def assign_partitions(n_parts, consumers):
    out = {c: [] for c in consumers}
    for p in range(n_parts):
        out[consumers[p % len(consumers)]].append(p)
    return out

print("2 consumers:", assign_partitions(4, ["c1", "c2"]))
# 2 consumers: {'c1': [0, 2], 'c2': [1, 3]}
print("5 consumers:", assign_partitions(4, ["c1", "c2", "c3", "c4", "c5"]))
# 5 consumers: {'c1': [0], 'c2': [1], 'c3': [2], 'c4': [3], 'c5': []}
```

<a id="29-2-log-compaction"></a>

### Retention vs log compaction

Normal topics delete segments by age (e.g. 7 days) or size. **Compacted topics** retain at least the *latest* value for every distinct message key forever (and delete a key when a `null`-value **tombstone** record is published), turning a Kafka topic into a replayable key-value changelog for bootstrapping new service replicas.

- **Strength — decouples slow readers from fast readers** — A real-time fraud detector reads from hot page cache while a nightly Spark job reads 12-hour-old segments without slowing the fraud detector down.
- **Weakness — hot partitions skew load** — If 40% of orders belong to one giant enterprise tenant and you key by `tenant_id`, one partition melts while 31 others sit at 2% CPU.

> **Warning**
>
> **A slow consumer handler triggers an infinite rebalance loop.** If `max.poll.records = 500` and each record takes 1 second to call an external API, the batch takes 500 s — exceeding `max.poll.interval.ms` (default 300 s). The broker kicks the consumer out, reassigns the partition to another consumer, which also times out, and the same 500 records loop forever. Lower `max.poll.records` and keep processing well under `max.poll.interval.ms`.

**Interview question**

*Your Kafka topic has 12 partitions, 12 consumers, and consumer lag is growing steadily. Scaling from 12 to 24 pods did nothing. Why, and what are your options?*

Each partition can only be owned by one consumer in a consumer group, so pods 13–24 are idle. Your options: (1) Increase partition count (note: changing partition count breaks key-to-partition hashing for in-flight ordering, so do it carefully); (2) Parallelize *within* a consumer by partitioning work in-memory by key across worker goroutines/threads while committing offsets only after contiguous sequences finish (the Confluent Parallel Consumer pattern); (3) Optimize batching/I/O per record.

---

<a id="30-delivery-ordering-replay"></a>

## 30. Delivery Semantics, Partition Ordering & Replay

- **Producer idempotence** `PID + seq` <!-- great -->
- **Kafka EOS** `inside Kafka only` <!-- ok -->
- **End-to-end EOS** `at-least-once + dedupe` <!-- great -->

In §10 you saw why ack-before vs ack-after defines delivery semantics. Under the hood, Kafka's "Exactly-Once Semantics (EOS)" combines two mechanisms: **idempotent producers** (each producer gets a `PID` and monotonic sequence number per partition so broker retries never write duplicate log entries) and **Kafka transactions** (atomically committing output records and consumer offsets together for read-process-write pipelines).

Crucially, Kafka EOS only covers **Kafka → Kafka** pipelines. The moment your consumer writes to Postgres, sends an email, or charges a card, you are back to **at-least-once delivery + idempotent deduplication**:

```python
# Exactly-once effect: check and record event_id in the same atomic transaction as the state change.
seen_events, balance = set(), 100

def consume_credit(event_id, amount):
    global balance
    if event_id in seen_events:
        return (balance, "deduped")
    seen_events.add(event_id)
    balance += amount
    return (balance, "applied")

print(consume_credit("ev-1", 50))   # (150, 'applied')
print(consume_credit("ev-1", 50))   # (150, 'deduped')
```

<a id="30-1-replay-traps"></a>

### Safe replay and non-blocking retries

1. **Retry topics (delayed tiers)** — Instead of sleeping inside a Kafka consumer (which stalls the partition), publish transient failures to `orders.retry.1m` → `orders.retry.10m` → `orders.dlq`. Separate consumers drain each retry topic after its delay, keeping the main partition moving at full speed.
2. **Side-effect guards during replay** — Replaying last Tuesday's events to rebuild a search index is great — unless the same topic also triggers "Send welcome email". Separate state-building projections from external side-effect consumers, or gate side effects on event age/dedupe tables.

- **Strength — tiered retry topics eliminate head-of-line blocking on partitions** — Transient downstream outages no longer freeze healthy traffic.
- **Weakness — retry topics break strict per-key ordering** — While event #1 sits in `retry.1m`, event #2 for the same key may process on the main topic. Protect handlers with monotonic version checks (`WHERE version < $new_version`).

> **Warning**
>
> **Never rely on `enable.auto.commit = true` for critical data.** Auto-commit commits offsets on a timer every 5 seconds regardless of whether your handler finished processing the batch — silently downgrading you to *at-most-once* (data loss on crash). Disable auto-commit and commit offsets explicitly only after durable writes succeed.

**Interview question**

*A team enabled Kafka `isolation.level=read_committed` and `enable.idempotence=true`, believing their payment consumer now has end-to-end exactly-once processing with Stripe. Why are customers still getting double-charged occasionally?*

Kafka's transactional EOS only spans writes *inside* Kafka. Stripe is an external system outside the Kafka transaction: if the consumer calls Stripe (succeeds) and crashes before committing its Kafka offset, the next consumer reads the same offset and calls Stripe again. Fix it by passing `event_id` (or `order_id`) as Stripe's `Idempotency-Key`.

---

<a id="31-backpressure-flow-control"></a>

## 31. Backpressure & End-to-End Flow Control

- **TCP window** `kernel flow control` <!-- great -->
- **Reactive streams** `pull-based credits` <!-- great -->
- **Unbounded buffer** `OOM time bomb` <!-- bad -->

In §10 you bounded queues to avoid OOM. **Backpressure** is the protocol by which a slow downstream receiver tells an upstream sender *"slow down — I can only accept `N` more items right now."* Without end-to-end backpressure, fast producers simply shift overload from one layer to the next until the weakest buffer explodes.

<a id="31-1-flow-control-mechanisms"></a>

### How flow control works across layers

1. **TCP Receive Window (`rwnd`)** — When a server stops calling `read()` on its socket, the kernel receive buffer fills and advertises `rwnd = 0`. The sender's kernel pauses transmission and blocks `write()`.
2. **HTTP/2 & gRPC per-stream windows** — Because many streams share one TCP socket, HTTP/2 runs a second credit window (`WINDOW_UPDATE` frames) per stream so one slow stream does not freeze sibling streams.
3. **Credit-based application streams (RSocket / Reactive Streams)** — The consumer explicitly requests `request(n)` items; the producer is forbidden from emitting more than `n` until more credits arrive:

```python
# Credit-based flow control: producer pauses automatically when consumer credits hit zero.
class CreditStream:
    def __init__(self, credits):
        self.credits = credits

    def send(self, item):
        if self.credits == 0:
            return f"PAUSED({item})"
        self.credits -= 1
        return f"SENT({item}, rem={self.credits})"

s = CreditStream(credits=2)
print(s.send("a"), s.send("b"), s.send("c"))   # SENT(a, rem=1) SENT(b, rem=0) PAUSED(c)
```

- **Strength — pull-based consumers naturally regulate their own intake** — Kafka consumers call `poll()` only when ready, giving built-in backpressure without complex push-throttling.
- **Weakness — backpressure cannot cross a public HTTP boundary forever** — You cannot hold 100,000 mobile HTTP requests open waiting for a slow warehouse DB. At the edge, convert backpressure into **load shedding** (`429`/`503` + `Retry-After`) or **durable buffering** (accept to disk/queue with `202`).

> **Warning**
>
> **Watch out for hidden unbounded buffers in async frameworks.** Spawning an untracked `asyncio.create_task()` or pushing onto an unbounded `asyncio.Queue()` / Go buffered channel inside a consumer loop breaks backpressure immediately — the loop keeps pulling from the socket/broker while RAM climbs to OOM. Always bound concurrency with a semaphore (`asyncio.Semaphore(max_in_flight)`).

**Interview question**

*Your Node.js Kafka consumer uses `forEach` with unawaited async calls to process messages faster. Under a traffic spike, the pod OOM-kills every 4 minutes. Why?*

Firing unawaited promises inside the message callback returns control to the Kafka consumer immediately, telling it the consumer is ready for more batches. Thousands of in-flight HTTP/DB promises pile up in V8 heap memory until OOM — and worse, offsets get committed before promises finish. Fix it by awaiting bounded concurrency (e.g. a worker pool of size 16) and pausing partition consumption (`consumer.pause()`) when the in-flight queue hits its high-water mark.

---

<a id="32-outbox-and-cdc-internals"></a>

## 32. Transactional Outbox, CDC & Debezium Internals

- **Polling relay** `SKIP LOCKED` <!-- good -->
- **WAL CDC** `Debezium tailing` <!-- great -->
- **Cleanup** `prune / partition` <!-- ok -->

In §11 you solved the dual-write problem with the Transactional Outbox. In production, the two operational questions are: **how do you get rows out of the outbox table cleanly?** and **how do you stop the outbox table from bloating your database?**

<a id="32-1-polling-vs-wal"></a>

### Polling Publisher vs WAL-Based CDC (Debezium)

1. **Polling Publisher** — Simple to operate (no extra infra). Run multiple relay replicas safely using Postgres `FOR UPDATE SKIP LOCKED` so workers never fight over the same rows:

```sql
-- Safe multi-worker outbox claim without lock contention
SELECT id, topic, partition_key, payload
FROM outbox
WHERE published_at IS NULL
ORDER BY id
LIMIT 100
FOR UPDATE SKIP LOCKED;
```

```python
# Simulating SKIP LOCKED: worker skips rows locked by another relay and claims unlocked ones.
rows = [{"id": 1, "locked": True}, {"id": 2, "locked": False}, {"id": 3, "locked": False}]
claimed = [r["id"] for r in rows if not r["locked"]][:2]
print("claimed unlocked rows:", claimed)   # claimed unlocked rows: [2, 3]
```

2. **Log-Based CDC (Debezium + Postgres Logical Replication)** — Instead of polling with `SELECT` queries, Debezium attaches to Postgres's Write-Ahead Log (WAL) via a replication slot and streams every committed `INSERT` into `outbox` straight to Kafka in single-digit milliseconds, with near-zero query load on the primary DB. You can even `DELETE` the outbox row inside the same transaction right after inserting it (the WAL still records the `INSERT`), keeping the outbox table at 0 rows!

- **Strength — WAL CDC gives sub-10 ms publish latency and zero polling load** — Works cleanly even at tens of thousands of writes per second.
- **Weakness — inactive replication slots can fill the primary DB disk** — If Debezium crashes and nobody notices for 12 hours, Postgres refuses to recycle WAL segments needed by the dead slot until the database disk hits 100% and crashes.

> **Warning**
>
> **Never expose raw internal database tables directly via CDC as a public API.** If you stream every `UPDATE` on your `orders` table straight to 10 teams, you can never refactor a column or normalize a table without breaking everyone. Use CDC specifically on a dedicated **outbox table** whose payload is a clean, versioned domain event.

**Interview question**

*You adopted Debezium on Postgres for your outbox table. Over the weekend, Kafka had a 6-hour outage and your primary Postgres database crashed with "No space left on device" even though table sizes barely grew. What happened?*

Because Kafka was unreachable, Debezium stopped advancing its Postgres logical replication slot LSN. Postgres retained every WAL segment generated during those 6 hours so Debezium wouldn't miss data — filling the disk. Prevent this by setting `max_slot_wal_keep_size` in Postgres, alerting on replication slot lag (bytes retained), and keeping a runbook to drop/resnapshot stalled slots if necessary.

<a id="33-eda-and-cqrs"></a>

## 33. Event-Driven Architecture, CQRS & Read Models

- **Notification** `tiny, callback needed` <!-- ok -->
- **State transfer** `autonomous consumer` <!-- great -->
- **Event sourcing** `log IS the DB` <!-- ok -->
- **CQRS** `separate read/write` <!-- good -->

Teams often say "we're event-driven" while meaning three wildly different architectures (Martin Fowler's taxonomy). Knowing which flavour you are building prevents painful surprises:

> **Interactive animation:** `event-flavours` — rendered by the page script in the HTML version.

<a id="33-1-cqrs"></a>

### CQRS & Read Models

**Command Query Responsibility Segregation (CQRS)** splits the write database (normalized Postgres optimized for transactional integrity) from one or more **read models** (Elasticsearch for full-text search, Redis for sub-millisecond lookups, ClickHouse for dashboards) updated asynchronously by projecting domain events:

> **Interactive animation:** `cqrs` — rendered by the page script in the HTML version.

```python
# CQRS projection: fold domain events into a denormalized read model.
read_model = {}
for ev in [("OrderPlaced", "o1", 40), ("ItemAdded", "o1", 15), ("OrderCancelled", "o1", 0)]:
    kind, oid, amt = ev
    if kind == "OrderPlaced":
        read_model[oid] = {"total": amt, "status": "open"}
    elif kind == "ItemAdded":
        read_model[oid]["total"] += amt
    elif kind == "OrderCancelled":
        read_model[oid]["status"] = "cancelled"

print("read model:", read_model)   # read model: {'o1': {'total': 55, 'status': 'cancelled'}}
```

- **Strength — read and write workloads scale and evolve independently** — Heavy reporting queries never lock checkout tables, and you can rebuild a broken search index from the event log.
- **Weakness — projection lag breaks "read-your-own-writes"** — A user updates their profile, refreshes the page 100 ms later, and sees the old name because the read model hasn't caught up yet.

> **Warning**
>
> **Solve read-your-own-writes explicitly when using CQRS.** Return the new entity version/state directly in the `POST`/`PATCH` response (and update client UI state optimistically), or pass a monotonic `min_version` token so the read endpoint waits briefly or falls back to the primary if the projection lags behind.

**Interview question**

*When should you NOT use Event Sourcing?*

Do not use Event Sourcing for standard CRUD apps where only current state matters, where schemas churn weekly, or where GDPR "right to erasure" requires deleting user PII cleanly (erasing fields inside an immutable append-only log requires crypto-shredding per-user encryption keys). Reserve Event Sourcing for domains where history *is* the product — financial ledgers, medical/compliance audit trails, and collaborative document state.

---

<a id="34-sagas-2pc-durable-execution"></a>

## 34. Sagas, Two-Phase Commit & Durable Execution

- **2PC** `blocks on crash` <!-- bad -->
- **Saga** `compensating steps` <!-- good -->
- **Durable Execution** `replay from log` <!-- great -->

In §12 you built a Saga with compensating transactions. Now compare it against the two bookends of distributed workflow coordination: **Two-Phase Commit (2PC)** on the strict-consistency end, and **Durable Execution** (Temporal, Restate, Azure Durable Functions) on the modern production-ergonomics end.

<a id="34-1-two-phase-commit"></a>

### Why Two-Phase Commit (2PC) rarely survives microservices

2PC splits a commit into **Phase 1 (Prepare)** — every participant acquires locks, writes to its WAL, and votes YES/NO — and **Phase 2 (Commit/Abort)**. It guarantees atomicity, *until the coordinator crashes right after participants vote YES*: every participant must hold row locks indefinitely waiting for the coordinator's decision (a blocking protocol). Across heterogeneous microservices and third-party APIs (Stripe does not support XA 2PC), 2PC is unworkable.

> **Interactive animation:** `two-phase-commit` — rendered by the page script in the HTML version.

<a id="34-2-durable-execution"></a>

### Durable Execution: Sagas without hand-rolled state machines

Hand-rolling a Saga orchestrator requires building your own database state tables, retry timers, crash recovery loops, and dead-letter sweeps. **Durable Execution** engines (like Temporal or Restate) turn ordinary sequential code into a crash-proof distributed workflow: every side effect (**activity**) is recorded in an append-only history log. If the worker crashes mid-workflow, another worker replays the function from line 1, feeding cached results back for already-completed activities and resuming live execution at the exact next step!

> **Interactive animation:** `durable-execution` — rendered by the page script in the HTML version.

```python
# Durable execution replay: completed activities return cached results; only unfinished steps run.
history = {"reserve": "res-9", "charge": "chg-4"}
executed = []

def run_activity(name):
    if name in history:
        return history[name]
    executed.append(name)
    history[name] = f"{name}-live"
    return history[name]

print("results:", run_activity("reserve"), run_activity("charge"), run_activity("ship"))
# results: res-9 chg-4 ship-live
print("actually executed on replay:", executed)
# actually executed on replay: ['ship']
```

- **Strength — turns multi-day sagas into readable, testable code** — Sleep for 30 days (`workflow.sleep(days=30)`), wait for external webhook signals, retry activities with backoff, and run compensations in a standard `try/except` block.
- **Weakness — determinism rules and versioning** — Workflow code outside activities must be strictly deterministic (no raw `datetime.now()`, `random()`, or direct HTTP calls) so replay follows the exact same control-flow path. Changing workflow logic while 10,000 workflows are mid-flight requires explicit patching/versioning.

> **Warning**
>
> **Activities in durable execution are still at-least-once.** If an activity finishes charging a card and the worker dies before reporting completion to the workflow engine, the engine will retry the activity — so every activity still needs an **idempotency key** (e.g. `workflow_id + activity_id`).

**Interview question**

*Why must durable workflow code avoid calling `time.time()` or `uuid.uuid4()` directly outside of an activity?*

Because recovery works by **replaying** the workflow function from the beginning against its recorded event history. If a branch depends on `time.time()` or generates a fresh `uuid4()` during replay, the replayed execution can take a different branch or issue a different command than what is in the history log, causing a non-determinism error. Durable engines provide deterministic wrappers (`workflow.now()`, `workflow.uuid4()`) whose values are recorded once and replayed identically.

---

<a id="35-composition-and-caching"></a>

## 35. Service Composition & Distributed Caching

- **Scatter-Gather** `parallel fan-out` <!-- good -->
- **Claim Check** `pointer in queue` <!-- great -->
- **Singleflight** `coalesce misses` <!-- great -->
- **Jittered TTL** `no sync expiry` <!-- great -->

When one business action must assemble data from multiple services or move large payloads, three composition patterns and two caching guardrails keep latency and bandwidth under control.

> **Interactive animation:** `scatter-gather` — rendered by the page script in the HTML version.

<a id="35-1-composition-patterns"></a>

### Scatter-Gather, Aggregator, and Claim Check

1. **Scatter-Gather / Aggregator** — Fan out parallel requests (e.g. querying 5 airline pricing services), set a strict overall deadline, and return partial results from whichever responders finish in time.
2. **Claim Check** — Brokers like Kafka and SQS choke on 50 MB payloads (bloating replication, RAM, and broker disk). Upload the large file to S3/GCS and put only the small **claim check** (`{ "s3_uri": "s3://bucket/inv-42.pdf", "sha256": "..." }`) onto the queue.

<a id="35-2-cache-stampede"></a>

### Stopping cache stampedes (Thundering Herd)

When a hot cached key expires (or a service restarts with a cold cache), 500 concurrent requests miss the cache at the exact same millisecond and all 500 slam the database simultaneously:

> **Interactive animation:** `cache-stampede` — rendered by the page script in the HTML version.

Defeat stampedes with three layers:
1. **Request coalescing (Singleflight)** — If a fetch for key `K` is already in flight on this node, attach all concurrent callers for `K` to the same promise/future so only *one* DB query runs:

```python
# Singleflight coalesces concurrent cache misses into a single database fetch.
in_flight = {}
db_hits = 0

def get_with_singleflight(key):
    global db_hits
    if key in in_flight:
        return (in_flight[key], "coalesced")
    db_hits += 1
    in_flight[key] = f"val:{key}"
    return (in_flight[key], "db_fetch")

print(get_with_singleflight("hot-sku"), get_with_singleflight("hot-sku"), "db_hits:", db_hits)
# ('val:hot-sku', 'db_fetch') ('val:hot-sku', 'coalesced') db_hits: 1
```

2. **TTL jitter** — Set TTL to `300s + random(0, 60s)` so keys seeded at boot do not all expire at the exact same second.
3. **Stale-while-revalidate** — Serve the slightly expired value immediately while refreshing asynchronously in the background.

- **Strength — singleflight + stale-while-revalidate turns cache misses from outages into zero-latency blips** — Protects databases during viral traffic spikes.
- **Weakness — caching negative results (`404`) carelessly** — Caching "not found" stops cache-penetration attacks, but keep negative TTLs short (15–30 s) so newly created records appear promptly.

> **Warning**
>
> **Never store large binary blobs inside Kafka or Redis Pub/Sub messages.** Use the Claim Check pattern (object storage + signed pointer) to keep broker latency low and replication fast.

**Interview question**

*Every day at 00:00 UTC your homepage cache expires and your Postgres CPU pegs at 100% for 90 seconds. Give two immediate fixes.*

First, add **random TTL jitter** (e.g. `±15%`) so keys expire gradually instead of simultaneously. Second, add **singleflight coalescing** (or probabilistic early expiration / stale-while-revalidate) so only one worker refreshes an expired key while concurrent readers either share that single in-flight fetch or receive the stale value during the 20 ms refresh.

---

<a id="unit-9"></a>

## Unit 9 — Real-Time & Client Protocols at Scale

Production details of long polling cursors, SSE resumption without gaps, WebSocket pub/sub backplanes and graceful draining, and industrial-strength webhook delivery engines.

<a id="36-polling-and-long-polling"></a>

## 36. Polling, Long Polling & Cursor Design

- **Conditional GET** `ETag → 304` <!-- great -->
- **Cursor** `monotonic ID` <!-- great -->
- **Long poll hold** `25–55 s (< LB)` <!-- good -->

In §13 you saw why polling is a bad default for high-frequency feeds, yet polling and long polling remain indispensable fallbacks for restrictive corporate proxies, low-frequency sync, and mobile background refresh. Production polling relies on **monotonic cursors** (never wall-clock timestamps, which miss events during clock skew or same-millisecond bursts) and **ETag / `If-None-Match`** so unchanged polls return `304 Not Modified` with zero JSON serialization cost.

> **Interactive animation:** `long-poll-cursor` — rendered by the page script in the HTML version.

```python
# Cursor-based polling with ETag short-circuiting to 304 Not Modified.
events = [{"id": 101, "msg": "created"}, {"id": 102, "msg": "paid"}, {"id": 103, "msg": "shipped"}]

def poll_since(cursor, etag, client_etag=None):
    items = [e for e in events if e["id"] > cursor]
    if not items and client_etag == etag:
        return (304, None, cursor)
    next_cursor = items[-1]["id"] if items else cursor
    return (200, items, next_cursor)

print(poll_since(101, "v103"))                      # (200, [{'id': 102, 'msg': 'paid'}, {'id': 103, 'msg': 'shipped'}], 103)
print(poll_since(103, "v103", client_etag="v103"))  # (304, None, 103)
```

- **Strength — server-controlled pacing via `Retry-After` or `poll_after_ms`** — During a traffic spike, you can instantly cut polling load by 4× without shipping a client update.
- **Weakness — long polling still pays HTTP header overhead on every wakeup** — If events fire multiple times per second, long polling degrades into rapid HTTP request loops; switch to SSE or WebSockets.

> **Warning**
>
> **Set long-poll server hold time strictly shorter than the load balancer idle timeout.** If your ALB idle timeout is 60 seconds, hold long polls for at most 25–45 seconds and return an empty `200`/`204` with the current cursor so the client cleanly re-polls instead of hitting a `504 Gateway Timeout`.

**Interview question**

*Why do timestamp cursors (`?since=2026-05-01T12:00:00Z`) silently drop events in distributed systems?*

Two events can commit within the same millisecond, or an older transaction with an earlier timestamp can commit *after* a newer transaction has already been read by the poller. Use a database-assigned monotonic sequence (`BIGSERIAL` / Kafka offset) or an opaque composite cursor `(committed_seq, id)` instead.

---

<a id="37-sse-internals"></a>

## 37. Server-Sent Events (SSE) Internals & Resumption

- **Subscribe first** `zero gap race` <!-- great -->
- **HTTP/1.1 limit** `6 conns / origin` <!-- bad -->
- **HTTP/2** `100+ streams` <!-- great -->
- **Reconnect** `jittered retry:` <!-- great -->

In §13 you saw `Last-Event-ID` resumption. The subtle production bug is the **replay-to-live race**: if you replay missed events from the backlog *first* and subscribe to the live pub/sub channel *second*, any event published during the 5 ms replay window vanishes into the gap! Always **subscribe first** (buffering incoming live events), replay the backlog, then flush buffered live events while deduplicating `ev.seq <= last_sent_seq`.

<a id="37-1-sse-production-gotchas"></a>

### Four production SSE pitfalls

1. **HTTP/1.1 6-connection browser limit** — Browsers allow only 6 concurrent HTTP/1.1 connections per origin. Open 6 tabs with SSE and every normal `fetch()` in tab 7 freezes! Serving SSE over **HTTP/2** multiplexes 100+ streams over a single TCP connection and eliminates this limit.
2. **Deploy reconnect storms** — When you roll a deployment, 50,000 open SSE connections close simultaneously and browsers reconnect after the exact same `retry:` interval. Send a **jittered `retry:`** value per connection so reconnects spread across several seconds:

```python
import random

# Send a jittered SSE retry directive (e.g. "retry: 3663\n\n") to prevent deploy storms.
rng = random.Random(7)
retry_ms = 3000 + rng.randint(0, 2000)
print("jittered retry ms:", retry_ms)   # jittered retry ms: 3663
```

3. **Auth headers on native `EventSource`** — Browser `EventSource` cannot attach custom `Authorization: Bearer ...` headers. Either use `HttpOnly; SameSite=Lax` cookies, exchange the bearer token for a short-lived single-use stream ticket (`POST /stream-ticket`), or consume SSE via `fetch()` + `ReadableStream`.
4. **Heartbeats** — Emit `: keepalive\n\n` every 15–30 s so proxies don't reap idle connections and the server detects half-open TCP sockets promptly.

- **Strength — zero-gap resumption + automatic browser reconnect** — Far simpler to operate than WebSockets for unidirectional feeds and LLM token streaming.
- **Weakness — text-only UTF-8 framing** — Binary frames require Base64 (~33% overhead).

> **Warning**
>
> **Never put a long-lived JWT in the SSE query string (`?token=eyJ...`).** Query strings get logged in plaintext by load balancers, CDNs, browser history, and APM tools. Use cookies, `fetch()` streaming with headers, or a 30-second single-use ticket.

**Interview question**

*Users complain that opening 7 tabs of your live dashboard freezes the entire web app — even clicking logout hangs. What is happening?*

Your site is serving SSE over HTTP/1.1. Browsers enforce a hard cap of 6 concurrent HTTP/1.1 connections per origin; 6 open SSE tabs consume all 6 slots, starving every subsequent `fetch()` call. Fix it by enabling **HTTP/2** (multiplexing streams on one connection) and/or sharing a single SSE stream across tabs using a browser `BroadcastChannel` or `SharedWorker`.

---

<a id="38-websockets-at-scale"></a>

## 38. WebSockets at Scale

- **Handshake** `HTTP 101 Upgrade` <!-- ok -->
- **Backplane** `Redis / NATS pubsub` <!-- great -->
- **Liveness** `app ping / pong` <!-- great -->
- **Drain** `staggered close` <!-- good -->

Once a WebSocket completes its `101 Switching Protocols` handshake, HTTP disappears: you now own a raw bidirectional frame pipe. Scaling WebSockets beyond a single server introduces two hard problems: **routing messages across nodes** and **draining stateful connections during deploys**.

> **Interactive animation:** `websocket-backplane` — rendered by the page script in the HTML version.

```python
# Pub/sub backplane fans a room message out to whichever gateway nodes hold room members.
node_sockets = {"node-1": {"u1", "u2"}, "node-2": {"u3"}}

def broadcast_room(room_members, msg):
    delivered = []
    for node, socks in node_sockets.items():
        targets = sorted(socks & room_members)
        if targets:
            delivered.append((node, targets, msg))
    return delivered

print(broadcast_room({"u1", "u3"}, "hello"))
# [('node-1', ['u1'], 'hello'), ('node-2', ['u3'], 'hello')]
```

<a id="38-1-ws-production"></a>

### Production WebSocket checklist

1. **Application-level heartbeats & dead-socket reaping** — TCP keep-alives take hours by default; mobile NATs drop idle sockets in 30–60 s without sending a FIN. Send `ping` frames every 20–30 s and terminate connections that miss 2 consecutive `pong`s.
2. **Per-socket send-buffer bounds** — A slow mobile client that stops reading will cause your server's outbound WebSocket buffer to grow until OOM. Cap each socket's write queue (e.g. 256 KB or 100 messages); if exceeded, disconnect the slow consumer and let it resync via REST/cursor on reconnect.
3. **Graceful rolling drains** — On `SIGTERM`, stop accepting new upgrades, send a `reconnect-soon` frame (or close with `1001 Going Away`) to a random 10% of sockets per second over 10 seconds so clients smoothly migrate to new pods without a reconnect stampede.

- **Strength — minimal framing overhead (2–14 bytes) for high-frequency bidirectional messaging** — Ideal for chat, live cursors, trading order books, and multiplayer state sync.
- **Weakness — every HTTP convenience is gone** — You must build your own message envelopes (`id`, `type`, `seq`), acknowledgements, replay cursors, and periodic re-authentication when a user's session is revoked.

> **Warning**
>
> **WebSockets do NOT automatically revoke access when a user logs out or gets banned.** Auth only ran once during the `101` HTTP upgrade. Push a `session.revoked` event over your backplane (or periodically re-verify tokens) so gateway nodes close revoked sockets immediately.

**Interview question**

*How do you handle 1 million concurrent WebSockets across 50 gateway pods when a user on Pod 4 sends a chat message to a 200-person channel spread across all 50 pods?*

Keep gateway pods thin and stateless aside from the open sockets. Each pod maintains a local map `room_id → set[socket]` and subscribes on a pub/sub backplane (Redis Pub/Sub, NATS, or Kafka) *once per room* that has at least one local member (not once per socket). When Pod 4 receives a message for `room:99`, it persists the message to the database, publishes it to `room:99` on the backplane, and only pods subscribed to `room:99` fan it out locally to their attached sockets.

---

<a id="39-webhooks-and-async-reply-prod"></a>

## 39. Webhooks & Async Request-Reply in Production

- **Retry span** `hours (exp backoff)` <!-- great -->
- **Isolation** `per-tenant queues` <!-- great -->
- **Idempotency** `unique event_id` <!-- great -->
- **Job expiry** `410 Gone` <!-- good -->

In §14 you saw the basics of webhooks and `202 Accepted` async request-reply. Running a webhook delivery system for thousands of external customers exposes a classic multi-tenant hazard: **noisy neighbours**. If Customer A's webhook endpoint hangs for 30 seconds on every call, a shared worker pool fills up with Customer A's timeouts and delays Customer B's healthy deliveries by 20 minutes.

<a id="39-1-webhook-engine"></a>

### Building an industrial-strength webhook dispatcher

1. **Per-endpoint circuit breakers & isolated queues** — Enforce strict 5–10 s timeouts per delivery, track per-endpoint health, and pause/backoff failing endpoints into delayed retry queues so one dead partner never starves healthy ones.
2. **Multi-hour retry schedules** — Partners deploy bugs and have maintenance windows; retrying for 3 seconds is useless. Spread retries over hours (e.g. 1 m, 5 m, 30 m, 2 h, 8 h) and auto-disable endpoints after 3–5 consecutive days of failure with an alert email:

```python
# Webhook retry schedule spanning ~10.6 hours across 5 attempts.
schedule_min = [1, 5, 30, 120, 480]
print("total retry span (hours):", round(sum(schedule_min) / 60, 1))   # total retry span (hours): 10.6
```

3. **Zero-downtime secret rotation** — Support *two* active HMAC signing secrets per endpoint (current + previous) during a 24-hour rotation window so receivers can verify against either secret without dropping events.
4. **Receiver best practices** — Verify the HMAC signature + timestamp, enqueue the raw event into your own internal queue, and return `200 OK` in under 200 ms. Never run slow business logic synchronously inside a webhook receiver, or the sender will time out and retry.

- **Strength — decoupled delivery queues + `202` job handles survive arbitrary partner outages** — Customers can also pull missed events via a `GET /events?since=<cursor>` reconciliation API.
- **Weakness — webhook ordering is never guaranteed** — Retries mean `order.shipped` can arrive before `order.paid`. Receivers must either fetch current state or guard transitions with monotonic versions.

> **Warning**
>
> **Never rely on webhooks as your sole source of truth for money.** Always pair webhooks with a periodic reconciliation poll (or allow receivers to query the latest resource state by ID) so missed or expired deliveries are caught automatically.

**Interview question**

*Your webhook receiver processes Stripe `invoice.paid` events by generating a PDF and emailing the customer before returning `200 OK`. Sometimes the email takes 25 seconds, Stripe times out and retries, and customers get 3 duplicate emails. How do you fix it?*

Decouple receipt from processing: (1) Verify Stripe's HMAC signature; (2) Insert `event.id` into a Postgres `processed_webhooks (event_id UNIQUE)` + outbox/job table in one fast transaction (< 20 ms) and immediately return `200 OK` (if `event.id` already exists, return `200 OK` right away); (3) Let a background worker generate the PDF and send the email asynchronously with its own idempotency guard.

---

<a id="unit-10"></a>

## Unit 10 — Coordination, Operations & Reference

How distributed nodes agree without split-brain, why clocks lie, tracing requests across twenty hops, testing with contracts and chaos, plus the complete Cheat Sheet and Playbook.

<a id="40-consensus-quorums-raft"></a>

## 40. Consensus, Quorums & Leader Election

- **Quorum** `R + W > N` <!-- great -->
- **Raft terms** `monotonic epochs` <!-- great -->
- **Split-brain** `2 leaders = corruption` <!-- bad -->
- **Fencing token** `blocks zombie writes` <!-- great -->

Every broker, service registry, and database you relied on in earlier units (etcd, ZooKeeper, Kafka KRaft, CockroachDB) must answer one foundational question: *how do `N` unreliable machines agree on a single leader or a single ordered log when the network splits in half?*

<a id="40-1-raft-and-quorums"></a>

### Raft leader election and quorum math

Raft divides time into monotonically increasing **terms**. A candidate must win votes from a strict majority (`> N/2`, e.g. 2 of 3 or 3 of 5) to become leader. Because any two majorities overlap by at least one node, two leaders can never be elected in the same term — and a minority partition can never commit writes. Similarly, Dynamo-style quorum reads/writes require `R + W > N` (to guarantee a read sees the latest write) and `W > N/2` (to avoid conflicting concurrent writes):

> **Interactive animation:** `raft-election` — rendered by the page script in the HTML version.

> **Interactive animation:** `quorum` — rendered by the page script in the HTML version.

<a id="40-2-fencing-tokens"></a>

### Fencing tokens: stopping zombie leaders

Suppose Leader A holds a lease, freezes for a 15-second GC pause, and wakes up unaware that Leader B was elected while it slept. If Leader A still sends a write to storage, it corrupts Leader B's data! The fix is a **fencing token** — a monotonically increasing number (like the Raft term or lock epoch) issued with every lease and checked by the *storage layer*:

```python
# 1. Quorum safety check: R + W > N and W > N / 2.
def quorum_safe(n, r, w):
    return (r + w > n) and (w > n / 2)

print("N=3 R=2 W=2:", quorum_safe(3, 2, 2))   # N=3 R=2 W=2: True
print("N=3 R=1 W=2:", quorum_safe(3, 1, 2))   # N=3 R=1 W=2: False
print("N=3 R=1 W=1:", quorum_safe(3, 1, 1))   # N=3 R=1 W=1: False

# 2. Storage layer rejects writes carrying an older fencing token from a zombie leader.
last_token = 33

def write_with_fence(token, data):
    global last_token
    if token < last_token:
        return "REJECTED_STALE_LEADER"
    last_token = token
    return f"WRITTEN(token={token}, data={data})"

print(write_with_fence(34, "new"))      # WRITTEN(token=34, data=new)
print(write_with_fence(33, "zombie"))   # REJECTED_STALE_LEADER
```

- **Strength — odd cluster sizes (3 or 5) maximize fault tolerance per node** — A 3-node cluster tolerates 1 failure; a 4-node cluster *also* tolerates only 1 failure (quorum = 3) while adding more machines that can fail!
- **Weakness — consensus is slow across wide-area regions** — Every commit requires a majority round trip; cross-continent Raft commits pay 80–150 ms per write.

> **Warning**
>
> **A Redis `SET NX EX` lock without a fencing token is NOT safe for correctness.** If a worker pauses on GC after acquiring the lock, the TTL expires, Worker B acquires the lock, and both workers write to the database simultaneously. Use Redis locks only for *efficiency* (avoiding duplicate work), never for strict mutual exclusion without a storage-enforced fencing token.

**Interview question**

*Why do production etcd and ZooKeeper clusters almost always run 3 or 5 nodes — never 2 or 4?*

A cluster of `N` nodes needs a strict majority `⌊N/2⌋ + 1` to form a quorum. For `N = 2`, majority is 2 — losing *either* node halts the entire cluster (worse availability than 1 node!). For `N = 4`, majority is 3, which tolerates only 1 failure — identical to `N = 3`, except you pay for 4 machines and have a higher probability of a second node failing. Always deploy odd sizes (`3` for 1 failure, `5` for 2 failures).

---

<a id="41-time-clocks-causality"></a>

## 41. Time, Clocks & Causality

- **Wall clock (NTP)** `can jump backwards` <!-- bad -->
- **Monotonic clock** `safe for durations` <!-- great -->
- **Lamport clock** `causal order` <!-- good -->
- **HLC** `wall + logical` <!-- great -->

In a single process, `t2 > t1` tells you Event 2 happened after Event 1. Across two servers, **physical clocks lie**: quartz oscillators drift by 10–50 ppm, and NTP periodically steps the wall clock *backwards*. Comparing `created_at` timestamps from two different services to decide "which write won" (Last-Write-Wins) silently drops real updates.

<a id="41-1-clock-types"></a>

### Wall clocks vs Monotonic clocks vs Logical clocks

1. **Monotonic clocks (`time.monotonic()` / `process.hrtime.bigint()`)** — Guaranteed never to jump backwards. Always use monotonic clocks for measuring timeouts, latencies, and lease expirations — never `time.time()` or `Date.now()`.
2. **Lamport Clocks** — Each node keeps an integer counter `c`. On local event or send, increment `c += 1` and attach `c` to the message. On receive with `msg_c`, set `c = max(c, msg_c) + 1`. If `A` causally caused `B` (`A → B`), then `L(A) < L(B)` is guaranteed:

```python
# Lamport logical clock: captures causal ordering without synchronized physical clocks.
def lamport_send(local_clock):
    return local_clock + 1

def lamport_recv(local_clock, msg_clock):
    return max(local_clock, msg_clock) + 1

a, b = 0, 0
a = lamport_send(a)      # a sends (1)
b = lamport_recv(b, a)   # b receives (1) -> 2
b = lamport_send(b)      # b replies (3)
a = lamport_recv(a, b)   # a receives (3) -> 4
print("final clocks (a, b):", (a, b))   # final clocks (a, b): (4, 3)
```

3. **Vector Clocks & Hybrid Logical Clocks (HLC)** — Vector clocks detect *concurrent* conflicting writes (used in Dynamo/Riak) at the cost of `O(N)` metadata per node. **Hybrid Logical Clocks** (used by CockroachDB and YugabyteDB) combine physical wall time with a small logical counter, giving human-readable timestamps that still preserve strict causality without atomic GPS clocks (Google Spanner's TrueTime).

- **Strength — monotonic clocks eliminate negative-latency and instant-expiry bugs** — Essential for every timeout and rate limiter.
- **Weakness — Lamport clocks cannot distinguish concurrent events** — `L(A) < L(B)` does *not* prove `A` caused `B`; only the converse (`A → B ⇒ L(A) < L(B)`) holds.

> **Warning**
>
> **Never use `Date.now()` or `time.time()` to compute a timeout or rate-limiter elapsed window.** If NTP steps the clock backwards by 30 seconds during a leap second or VM resume, a 5-second timeout silently turns into a 35-second hang.

**Interview question**

*Two users edit the same document on different regional replicas within 20 ms. Your system uses Last-Write-Wins (LWW) based on each server's `UTC` wall clock. What can go wrong, and what are two better approaches?*

If Replica B's clock is 50 ms behind Replica A's clock, a genuinely *newer* edit on Replica B gets an earlier timestamp and is silently discarded by LWW. Better approaches: (1) Use **optimistic concurrency control** (monotonic entity version `WHERE version = $expected`, returning `409 Conflict` on mismatch); or (2) Use **CRDTs** / version vectors that preserve concurrent edits and merge them deterministically.

---

<a id="42-observability-tracing"></a>

## 42. Observability: Distributed Tracing, Context Propagation & RED

- **W3C traceparent** `standard header` <!-- great -->
- **RED metrics** `Rate, Errors, Duration` <!-- great -->
- **Tail sampling** `keep slow + errors` <!-- great -->

When one user click fans out across 12 services and 3 Kafka topics, grepping logs on individual containers is hopeless. **Distributed tracing** stitches the entire call tree back together by propagating a single `trace-id` and per-hop `span-id` across every HTTP header, gRPC metadata entry, and Kafka message header.

> **Interactive animation:** `trace-propagation` — rendered by the page script in the HTML version.

<a id="42-1-w3c-traceparent"></a>

### W3C `traceparent`, OpenTelemetry, and Tail Sampling

Every hop parses the standard W3C header `traceparent: 00-<32-hex-trace-id>-<16-hex-parent-span-id>-<flags>`, generates a fresh child `span-id` for its own work, logs `trace_id` on every structured JSON log line, and forwards the updated header to downstream calls and async queues:

```python
# Parse a W3C traceparent header and mint a child span preserving the same trace_id.
tp = "00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01"
ver, trace_id, parent_span, flags = tp.split("-")
child_tp = f"{ver}-{trace_id}-a1b2c3d4e5f60708-{flags}"

print("same trace?", child_tp.split("-")[1] == trace_id, "sampled?", flags == "01")
# same trace? True sampled? True
```

At high QPS, storing 100% of traces is unaffordable. **Head-based sampling** (randomly keeping 1% at the gateway) throws away 99% of your rare errors! **Tail-based sampling** (in an OpenTelemetry Collector) buffers spans for a few seconds and keeps **100% of error traces and slow p99 traces**, while sampling only 1% of healthy fast traces.

<a id="42-2-red-and-use"></a>

### What to alert on: RED for services, USE for infrastructure

1. **RED (for every RPC endpoint & consumer)** — **R**ate (requests/sec), **E**rrors (5xx/DLQ ratio), **D**uration (p50, p95, p99 histograms — never averages!).
2. **USE (for queues, pools, CPUs, sockets)** — **U**tilization (% busy), **S**aturation (queue depth / waiting threads), **E**rrors (dropped packets / pool exhaustion).

- **Strength — structured logs + `trace_id` link metrics to root-cause spans in one click** — Cuts mean time to resolution (MTTR) from hours to minutes.
- **Weakness — high-cardinality metric labels blow up Prometheus** — Never put `user_id`, `order_id`, or `trace_id` as a Prometheus metric label (keep them in traces and logs, not time-series labels).

> **Warning**
>
> **Do not drop `traceparent` at the Kafka/SQS boundary.** If your producer omits `traceparent` from message headers, every trace snaps in half at the broker and you lose visibility into async consumers and outbox relays.

**Interview question**

*Why are averages (mean latency) misleading for distributed APIs, and why can't you average p99 across 10 servers?*

Latency distributions are heavily right-skewed: 99 requests at 10 ms and 1 request at 10,000 ms have a deceptive mean of 110 ms while 1 in 100 users waits 10 seconds. Likewise, averaging per-server p99s is mathematically invalid (you cannot average percentiles); emit **histograms** (HDR/OpenTelemetry buckets) from each instance and aggregate the buckets at query time to compute true fleet-wide p99.

---

<a id="43-testing-contracts-chaos"></a>

## 43. Testing Distributed Communication: Contracts, Chaos & Fault Injection

- **Contract tests** `fast CI schema check` <!-- great -->
- **Fault injection** `latency, 503, drops` <!-- great -->
- **Deterministic sim** `reproducible bugs` <!-- great -->

Unit tests mock the network as a clean, instant function call — which hides every single failure mode in this course. Conversely, full end-to-end staging environments with 30 live microservices are slow, flaky, and impossible to isolate. Production teams close the gap with three targeted layers:

<a id="43-1-testing-layers"></a>

### Contract testing, fault injection, and deterministic simulation

1. **Consumer-Driven Contract Testing (Pact / Buf)** — Each consumer writes a small contract asserting the exact fields and types it depends on; the provider verifies all consumer contracts in its own CI pipeline in seconds without spinning up any consumer services:

```python
# Minimal consumer-driven contract check run in the provider's CI pipeline.
def verify_contract(provider_response, expected_types):
    missing = [k for k in expected_types if k not in provider_response]
    wrong = [k for k, t in expected_types.items() if k in provider_response and not isinstance(provider_response[k], t)]
    return "PASS" if not missing and not wrong else f"FAIL missing={missing} wrong={wrong}"

print(verify_contract({"id": "ord-1", "total_minor": 4900}, {"id": str, "total_minor": int}))
# PASS
print(verify_contract({"id": "ord-1", "total_minor": "49.00"}, {"id": str, "total_minor": int}))
# FAIL missing=[] wrong=['total_minor']
```

2. **Fault Injection & Chaos Engineering (Toxiproxy / Envoy fault filter)** — Deliberately inject 500 ms latency, 5% HTTP `503`s, TCP resets mid-body, and duplicate webhook deliveries in CI and controlled production GameDays. Verify that timeouts fire, circuit breakers trip, fallbacks render, and idempotency prevents duplicate writes.
3. **Deterministic Simulation Testing (DST)** — Popularized by FoundationDB and TigerBeetle: replace the real network, clock, and RNG with a deterministic in-memory simulator seeded by a single integer. You can simulate years of partitions, packet reorderings, and crashes in seconds — and replay any discovered bug 100% deterministically from its seed.

- **Strength — catches breaking API changes and missing timeouts before production** — Eliminates the "staging is broken again" bottleneck.
- **Weakness — chaos in production without a blast-radius limit is just an outage** — Always define a steady-state hypothesis, inject faults on a single canary/header-scoped slice first, and keep an instant kill switch.

> **Warning**
>
> **If you have never tested your fallback, circuit breaker, or DLQ redrive under injected faults, assume it does not work.** Untested fallback code frequently fails on the very first real outage because its schema or permissions drifted months ago.

**Interview question**

*Your team wants to run its first Chaos Engineering experiment on checkout. What is a safe, high-signal first experiment?*

Inject a **2-second delay and 100% `503`s** exclusively on requests carrying a synthetic test header (`X-Chaos-Test: recs-down`) or on 1% of traffic to a *non-critical* dependency like Recommendations, while monitoring checkout conversion, p99 latency, and thread-pool saturation. Verify that the bulkhead isolates pools, the circuit breaker opens, and the fallback carousel renders — with an immediate abort switch if checkout error rate moves by > 0.1%.

---

<a id="44-cheat-sheet"></a>

## 44. Cheat Sheet

One-page reference of every core protocol, resilience knob, and failure guardrail across the course.

<a id="cs-protocols"></a>

### Protocols & Wire Formats

1. **REST + JSON** — Public/edge APIs, URL caching, `ETag`/`If-Match` optimistic concurrency, `curl`-friendly.
2. **gRPC + Protobuf** — Internal east-west RPCs, HTTP/2 multiplexing, 4 streaming shapes, built-in `grpc-timeout`, ~4× smaller wire payloads; requires L7 load balancing (Envoy/client-side) so HTTP/2 doesn't pin to hot pods.
3. **GraphQL** — Multi-client UI aggregation; always pair with DataLoader (kills N+1), query depth/cost limits, and persisted queries.
4. **HTTP/1.1 → HTTP/2 → HTTP/3 (QUIC)** — HTTP/1.1 has app HoL; HTTP/2 fixes app HoL but has TCP HoL; HTTP/3 moves streams to UDP with independent loss recovery and mobile connection migration.
5. **Schema evolution** — Add optional fields with defaults; never reuse deleted Protobuf field numbers (`reserved`); use Expand-and-Contract for renames.

<a id="cs-resilience"></a>

### Resilience & Security Knobs

1. **Timeouts & Deadlines** — Set both connect and read timeouts; propagate remaining duration (`grpc-timeout`), never raw wall-clock timestamps; inner timeout < outer timeout.
2. **Retries** — Retry only transient errors (`408/429/502/503/504`, network), only idempotent operations, at **one layer only**, using exponential backoff + **full jitter** under a **≤ 10% retry budget**.
3. **Idempotency** — Client-minted key per *intent*; enforce via DB `UNIQUE` constraint + request payload hash; use 3-phase `IN_PROGRESS → COMPLETED` state machine around external API calls.
4. **Breakers, Bulkheads & Shedding** — Scope per dependency; pair with fallbacks; never check downstream DBs in Kubernetes `livenessProbe`; shed low-priority traffic and drop old queued items (CoDel) under overload.
5. **Zero-Trust Security** — mTLS + short-lived SPIFFE SVIDs for east-west auth; OAuth Token Exchange for scoped user delegation; constant-time HMAC + timestamp window for webhooks; dedicated egress proxy blocking private/metadata IPs for SSRF.

<a id="cs-async-and-coordination"></a>

### Messaging, Real-Time & Coordination

1. **Queues vs Topics vs Logs** — Queue = competing consumers (work); Topic = fan-out (everyone gets a copy); Log = retained partitioned stream with replay (`parallelism ≤ partitions`).
2. **Delivery & Consistency** — At-least-once + idempotent consumer = effectively-once; order per partition key (never global); route poison pills to DLQ; fix dual writes with **Transactional Outbox** (`SKIP LOCKED` or Debezium WAL CDC).
3. **Workflows** — Prefer **Sagas** (or **Durable Execution** like Temporal) over blocking 2PC; put non-compensatable steps last.
4. **Client Push** — Default to **SSE** (`Last-Event-ID`, subscribe-before-replay, `X-Accel-Buffering: no`, HTTP/2, jittered `retry:`); use **WebSockets** only for bidirectional traffic (pub/sub backplane + ping/pong + staggered drain); use `202 Accepted` + status URL for long jobs.
5. **Consensus & Observability** — Odd cluster sizes (3/5), `R + W > N`, fencing tokens against zombie leaders, monotonic clocks for durations, W3C `traceparent` across sync + async hops, RED metrics + tail-based trace sampling.

---

<a id="45-pattern-playbook"></a>

## 45. Pattern-Recognition Playbook

When you see a symptom in production or in a system-design interview, reach directly for the matching pattern:

1. **When you see** *"a slow downstream service is making our healthy endpoints time out"* → **Reach for** per-dependency **Bulkheads**, strict **Timeouts**, a **Circuit Breaker**, and a **Fallback**.
2. **When you see** *"autoscaling a gRPC service from 4 to 12 pods left the 8 new pods at 0% CPU"* → **Reach for** **L7 Load Balancing** (Envoy/mesh or client-side gRPC LB) plus `MAX_CONNECTION_AGE`.
3. **When you see** *"a brief DB hiccup ended 20 minutes ago, yet the API is still pegged at 100% CPU"* → **Reach for** **Deadline Propagation**, **Retry Budgets (≤ 10%)**, **Adaptive Concurrency (AIMD)**, and **CoDel** queue shedding to break metastable overload.
4. **When you see** *"customers are occasionally charged twice after network timeouts"* → **Reach for** **Client-Minted Idempotency Keys** enforced by a DB `UNIQUE` constraint and forwarded to the payment gateway.
5. **When you see** *"orders exist in Postgres with no matching Kafka event"* → **Reach for** the **Transactional Outbox** (polling with `SKIP LOCKED` or Debezium WAL CDC) to eliminate the dual write.
6. **When you see** *"one bad Kafka message froze an entire partition"* → **Reach for** error classification + **Dead Letter Topic** (and tiered retry topics for transient failures).
7. **When you see** *"p50 is 15 ms but p99 across a 50-shard fan-out is 250 ms"* → **Reach for** **Hedged Requests** (at p95, under a hedge budget) and **Partial Results**.
8. **When you see** *"cache expiry at midnight spikes Postgres CPU to 100%"* → **Reach for** **Singleflight Coalescing**, **TTL Jitter**, and **Stale-While-Revalidate**.
9. **When you see** *"browsers need live order/AI updates with automatic resume"* → **Reach for** **Server-Sent Events (SSE)** over HTTP/2 with `Last-Event-ID` and `X-Accel-Buffering: no`.
10. **When you see** *"a 3-minute export endpoint times out at the load balancer and runs twice"* → **Reach for** **Async Request-Reply** (`202 Accepted` + `Idempotency-Key` + `Location` status URL + `Retry-After`).
11. **When you see** *"a compromised pod in the VPC can call the payments API"* → **Reach for** **mTLS + SPIFFE Workload Identity** with strict L7 RBAC allow-lists.
12. **When you see** *"a Redis lock expired during a GC pause and two workers corrupted state"* → **Reach for** **Fencing Tokens** validated by the storage layer (or Raft/database-backed leases).

---

<a id="46-where-to-go-next"></a>

## 46. Where to Go Next

1. **Course Catalog** — Return to [Distributed Communication Patterns Courses](distributed-communication-patterns-courses.html) or explore more system-design guides on [TechToday](../../index.html).
2. **Designing Data-Intensive Applications (Martin Kleppmann)** — The definitive deep dive into replication, consensus, clocks, stream processing, and distributed consistency.
3. **Google SRE Book & *The Tail at Scale* (Jeffrey Dean & Luiz André Barroso)** — Essential primary reading on overload handling, retry budgets, cascading failures, and hedged requests.
4. **AWS Builders' Library** — Concise, battle-tested production essays on *Timeouts, retries, and backoff with jitter*, *Making retries safe with idempotent APIs*, and *Avoiding fallback in distributed systems*.
