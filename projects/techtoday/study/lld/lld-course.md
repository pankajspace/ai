<!--
Source: lld-course.html
Title: Low Level Design Course | TechToday
Description: A complete Low Level Design (LLD) course from Basic foundations (Parnas information hiding, Ousterhout deep modules, GRASP, UML, DDD aggregates, type-driven design, Design by Contract, SOLID, API design, hexagonal boundaries, Vending Machine, Parking Lot, Board Game Engine) to Advanced depth (concurrency primitives, lock striping, CAS, idempotency, backpressure, resilience, Cache, Rate Limiter, Logging, Scheduler, Pub/Sub, Rules Engine, Elevator, Movie Booking, Interval Reservations, Ride-Hailing, Food Delivery, Splitwise, Double-Entry Ledger, Chess, File System, testability, refactoring, playbooks and cheat sheet) with interactive animations and runnable Python and JavaScript code.
Theme-color: #0b0d10
Stylesheets: lld-study.css, ../../site-header.css
Scripts: lld-viz.js, lld-study.js
Back-href: lld-courses.html
Back-label: Low Level Design Courses
Footer: Low Level Design Course
-->

Navigation: [TechToday](../../index.html) · [← Low Level Design Courses](lld-courses.html)

<a id="lld-course"></a>

# Low Level Design

Low Level Design (LLD) is the discipline of turning ambiguous product requirements into clean, modular, bug-resistant code whose invariants hold under real traffic and shifting business rules. Start with **Basic** (15 topics) for first-principles modularity, domain modeling, contracts, API ergonomics and starter systems, then continue to **Advanced** (27 topics) for concurrency design, resilience, infrastructure libraries, contention-heavy case studies, refactoring and a complete problem-solving toolkit. Expand any topic, solution or animation to explore step by step.

<a id="table-of-contents"></a>

## Table of Contents

**Basic**

1. [What Low Level Design Really Is: Managing Complexity](#1-what-lld-is)
2. [Requirements, Use Cases, Invariants & Scope Boundaries](#2-requirements-and-invariants)
3. [Deep Modules, Information Hiding & Avoiding Classitis](#3-deep-modules-and-information-hiding)
4. [Assigning Responsibilities: OOP Pillars & GRASP Principles](#4-oop-and-grasp)
5. [Visualizing Designs: Class, Sequence & State Diagrams in Practice](#5-uml-in-practice)
6. [Rich Domain Modeling: Entities, Value Objects & Aggregates](#6-domain-modeling-and-aggregates)
7. [Type-Driven Design: Parse Don't Validate & Unrepresentable Illegal States](#7-type-driven-design)
8. [Design by Contract & SOLID Principles in Practice](#8-contracts-and-solid)
9. [Designing Clean APIs, Error Contracts & Defining Errors Out of Existence](#9-api-and-error-design)
10. [Architecture Inside a Service: Hexagonal Boundaries, Functional Core & Storage Mapping](#10-boundaries-and-storage)
11. [Applying Core Patterns Without Over-Engineering](#11-applying-core-patterns)
12. [State Machines & Lifecycle Modeling: Vending Machine](#12-vending-machine)
13. [Resource Allocation & Pluggable Policies: Parking Lot System](#13-parking-lot)
14. [Turn-Based Rules & Extensible Engines: Board Game Engine](#14-board-game-engine)
15. [Basic Recap](#15-basic-recap)

**Advanced**

16. [Designing Thread-Safe Classes: Immutability, Confinement & Safe Publication](#16-thread-safe-class-design)
17. [Synchronization Primitives: Mutexes, Read-Write Locks, Semaphores & Condition Variables](#17-synchronization-primitives)
18. [Optimistic vs Pessimistic Concurrency, CAS, Versioning & Idempotency](#18-optimistic-pessimistic-idempotency)
19. [Deadlocks, Livelocks, Starvation, Lock Ordering & Backpressure](#19-deadlocks-and-backpressure)
20. [Domain Events, Pub/Sub Decoupling & Resilience Primitives](#20-events-and-resilience)
21. [In-Memory Cache Engine: LRU, LFU, TTL & Striped Concurrency](#21-in-memory-cache)
22. [Rate Limiter Library: Token Bucket, Leaky Bucket & Sliding Window](#22-rate-limiter)
23. [Asynchronous Logging & Telemetry Sink Pipeline](#23-logging-framework)
24. [Thread Pool, Task Scheduler & Delayed Job Queue](#24-task-scheduler)
25. [In-Memory Pub/Sub Broker & Consumer Groups](#25-pubsub-broker)
26. [Rule-Driven Pricing, Promotion & Notification Engine](#26-rules-and-notification-engine)
27. [Elevator Control & Dispatch System](#27-elevator-system)
28. [Movie Ticket Booking System: Seat Holds, TTL Expiry & Payment Coordination](#28-movie-ticket-booking)
29. [Interval Reservation System: Hotel & Car Rental Booking](#29-interval-reservation-system)
30. [Ride-Hailing Dispatch System: Spatial Indexing, Matching & Trip FSM](#30-ride-hailing-dispatch)
31. [Food Delivery & Multi-Actor Fulfillment System](#31-food-delivery)
32. [Splitwise Expense-Sharing & Debt-Simplification Engine](#32-splitwise)
33. [Digital Wallet, ATM & Double-Entry Ledger System](#33-wallet-and-ledger)
34. [Chess Game Engine: Complex Rule Validation, Check & Replay](#34-chess-engine)
35. [In-Memory File System & Composable Search Engine](#35-in-memory-file-system)
36. [Collaborative Undo/Redo Document Editor & Q&A Platform Modeling](#36-editor-and-social-modeling)
37. [Testability by Design: Fakes, Deterministic Clocks, Property & Contract Tests](#37-testability-by-design)
38. [Code Smells, Refactoring Legacy LLD & Evolving Public APIs Safely](#38-refactoring-and-api-evolution)
39. [How to Approach & Solve Different Kinds of LLD Problems](#39-problem-solving-playbook)
40. [Mental Models & Visualisation Guide for LLD](#40-mental-models-and-visualisation)
41. [Machine Coding Execution, Practical Tips & Common LLD Pitfalls](#41-tips-and-pitfalls)
42. [LLD Cheat Sheet, Reusable Blueprints & Where to Go Next](#42-cheat-sheet)

---

<a id="basic"></a>

## Basic

The fifteen foundational topics every software engineer relies on daily: managing complexity, scoping invariants, deep modules, GRASP responsibility assignment, UML sketches, DDD aggregates, type-driven modeling, Design by Contract, SOLID, clean APIs, hexagonal boundaries, pragmatic patterns, and three complete starter systems. Stop after Basic and you can design clean, extensible single-process modules with confidence.

<a id="unit-1"></a>

## Unit 1 — Fighting Complexity: Modularity, Responsibilities & Visual Thinking

Why software rots, how to decompose a system by hidden design decisions rather than execution steps, who should own each method, and how to sketch designs quickly before coding.

---

<a id="1-what-lld-is"></a>

## 1. What Low Level Design Really Is: Managing Complexity

### Theory

- **Primary Enemy** `Complexity` <!-- bad -->
- **Root Causes** `Dependencies + Obscurity` <!-- ok -->
- **Core Goal** `Localized Change` <!-- great -->
- **Best Habit** `Design It Twice` <!-- great -->

**Low Level Design (LLD)** is the craft of decomposing a single service, library or subsystem into modules, data structures, interfaces and state transitions so that a team can understand, test and evolve it over years without breaking invariants. Whereas High Level Design (HLD) decides *which machines, queues and databases talk across the network*, LLD decides *what lives inside each process* — the class boundaries, ownership of state, error contracts and concurrency rules.

1. **Complexity is the real bottleneck.** Following John Ousterhout (*A Philosophy of Software Design*), complexity is anything that makes software hard to understand or modify. It shows up in three symptoms: **change amplification** (a tiny tweak edits ten files), **cognitive load** (you must hold half the codebase in working memory to change one function), and **unknown unknowns** (it is not obvious which piece of code must be updated).
2. **Complexity has exactly two root causes: dependencies and obscurity.** A *dependency* exists whenever code cannot be understood or changed in isolation. *Obscurity* exists when important information (invariants, side effects, unit conventions) is missing or non-obvious.
3. **Decompose by design decisions likely to change, not by execution order.** In his seminal 1972 paper, David Parnas showed that splitting a system along flowchart steps (*Read → Parse → Transform → Write*, called **temporal decomposition**) leaks data-format knowledge across every stage. Splitting by *hidden design decisions* (one module owns the storage format; callers only ask semantic questions) isolates change to one module.
4. **Strategic programming beats tactical patching.** Tactical programming ("just hack it in so tests pass today") saves ten minutes now and compounds complexity every week. Strategic programming spends an extra 10–20% up front on clean boundaries so future features stay fast.
5. **Design it twice.** Never commit to your first class diagram. Sketch two genuinely different decompositions (for example, state-centric vs event-centric), list what each makes easy and painful, and pick the cleaner boundary.

#### Temporal Decomposition vs Information-Hiding Decomposition

1. **Temporal decomposition** splits code by *when* steps run: `OrderReader`, `OrderValidator`, `OrderPricer`, `OrderWriter`. If the order representation changes (for instance, adding tax-exempt line items), all four classes change together.
2. **Information-hiding decomposition** splits code by *secret knowledge*: `Order` hides line-item storage and invariants; `TaxPolicy` hides regional tax rules; `OrderRepository` hides persistence encoding. Changing tax rules touches only `TaxPolicy`.

```text
Temporal Decomposition (Change Amplification)
  [JSON Schema Change] ──► touches OrderReader + OrderValidator + OrderPricer + OrderWriter

Information-Hiding Decomposition (Localized Change)
  [JSON Schema Change] ──► touches OrderSerializer ONLY
  [Tax Rule Change]    ──► touches TaxPolicy ONLY
```

> **Analogy** 🎬
>
> **Picture it — a car's steering wheel vs exposed linkage rods**
>
> A driver turns one steering wheel regardless of whether the car uses hydraulic power steering, electric assist, or steer-by-wire. The steering column hides a complex, evolving mechanism behind a narrow, stable interface. Good LLD builds steering wheels between parts of your codebase so changing the engine does not require relearning how to steer.

> **Interactive animation:** `lld-complexity-decomp`

#### When to Use It & How to Approach Problems with It

1. **Ask "what is likely to change?" before naming a single class.** List the 3–4 axes of volatility (pricing rules, storage backend, notification channel, dispatch algorithm).
2. **Draw one box per secret.** Every volatile decision gets its own module behind a narrow interface.
3. **Compare two candidate boundaries.** Ask: "If requirement X changes next sprint, how many files do I edit in Design A vs Design B?"

```python
# Comparing temporal decomposition (leaked format) vs information hiding (localized secret)
class Invoice:
    """Hides line-item storage and total calculation behind one cohesive boundary."""

    def __init__(self, items):
        self._items = list(items)  # (name, unit_cents, qty)

    def subtotal_cents(self):
        return sum(price * qty for _, price, qty in self._items)


class FlatTaxPolicy:
    def __init__(self, rate):
        self._rate = rate

    def tax_cents(self, subtotal_cents):
        return round(subtotal_cents * self._rate)


inv = Invoice([("Book", 1500, 2), ("Pen", 250, 3)])
tax = FlatTaxPolicy(0.10)
print(inv.subtotal_cents(), tax.tax_cents(inv.subtotal_cents()))  # 3750 375
```

- **Strength — Predictable change cost.** Each requirement tweak maps to one obvious owner instead of a codebase-wide grep.
- **Weakness — Slight upfront design time.** Requires 5–10 minutes of boundary thinking before writing code.

> **Key idea**
>
> Good LLD is not about maximizing the number of classes or design patterns. It is about **minimizing the number of places a future change must touch** while keeping every invariant obvious.

> **Interview**
>
> When an interviewer asks "Why did you separate `PricingPolicy` from `Order`?", answer in Parnas terms: "Because pricing rules vary independently from order lifecycle state; hiding each behind its own interface prevents change amplification."

### Questions

1. Refactoring a Monolithic Checkout Script into Change-Isolated Modules **Change Amplification**

```text
Scenario: A 40-line checkout function parses a raw dict, computes discounts, formats an
email receipt, and writes a CSV line. Product now wants: (a) a new VIP discount tier,
and (b) JSON audit logs alongside CSV.
Design two approaches and contrast how many units change when a new discount or sink is added.
```

#### 1. Procedural / Temporal Script (Baseline) **Coupled · High Change Amplification**

Putting parsing, pricing and formatting in one procedure works for a prototype, but every new discount tier or output sink forces edits inside the same branching function and risks breaking unrelated logic.

```python
# Approach 1: Monolithic procedural script (tactical baseline)
def checkout_script(order_dict, tier, output_format):
    subtotal = sum(item["price"] * item["qty"] for item in order_dict["items"])
    if tier == "VIP":
        total = round(subtotal * 0.85)
    else:
        total = subtotal
    if output_format == "csv":
        return f"{order_dict['id']},{total}"
    return f'{{"id":"{order_dict["id"]}","total":{total}}}'


sample = {"id": "ORD-1", "items": [{"price": 1000, "qty": 2}]}
print(checkout_script(sample, "VIP", "csv"))   # ORD-1,1700
print(checkout_script(sample, "VIP", "json"))  # {"id":"ORD-1","total":1700}
# Trade-off: 1 function, but every new tier or sink edits and re-tests the whole function.
```

```javascript
// Approach 1: Monolithic procedural script (tactical baseline)
function checkoutScript(orderObj, tier, outputFormat) {
    const subtotal = orderObj.items.reduce((s, it) => s + it.price * it.qty, 0);
    const total = tier === "VIP" ? Math.round(subtotal * 0.85) : subtotal;
    if (outputFormat === "csv") return `${orderObj.id},${total}`;
    return JSON.stringify({ id: orderObj.id, total });
}

const sample = { id: "ORD-1", items: [{ price: 1000, qty: 2 }] };
console.log(checkoutScript(sample, "VIP", "csv"));   // ORD-1,1700
console.log(checkoutScript(sample, "VIP", "json"));  // {"id":"ORD-1","total":1700}
// Trade-off: Simple at day 1, but pricing and formatting changes collide in one function.
```

#### 2. Information-Hiding Decomposition (Optimal) **Localized Change · 1 Module per Secret**

Identify the two independent axes of change — **discount policy** and **output formatter** — and hide each behind a narrow callable/interface. `CheckoutService` orchestrates them without knowing any discount math or serialization syntax.

```python
# Approach 2: Decompose by hidden design decisions (Parnas / Ousterhout)
# Secret 1: Discount calculation rule. Secret 2: Audit record encoding.
class VipDiscount:
    def apply(self, subtotal_cents):
        return round(subtotal_cents * 0.85)


class CsvFormatter:
    def format(self, order_id, total_cents):
        return f"{order_id},{total_cents}"


class JsonFormatter:
    def format(self, order_id, total_cents):
        return f'{{"id":"{order_id}","total":{total_cents}}}'


class CheckoutService:
    def __init__(self, discount_policy, formatter):
        self._discount = discount_policy
        self._formatter = formatter

    def process(self, order_id, items):
        subtotal = sum(price * qty for price, qty in items)
        total = self._discount.apply(subtotal)
        return self._formatter.format(order_id, total)


items = [(1000, 2)]
print(CheckoutService(VipDiscount(), CsvFormatter()).process("ORD-1", items))   # ORD-1,1700
print(CheckoutService(VipDiscount(), JsonFormatter()).process("ORD-1", items))  # {"id":"ORD-1","total":1700}
# Trade-off: Adding a HolidayDiscount or ParquetFormatter touches 0 lines of CheckoutService.
```

```javascript
// Approach 2: Decompose by hidden design decisions (Parnas / Ousterhout)
const vipDiscount = { apply: (subtotal) => Math.round(subtotal * 0.85) };
const csvFormatter = { format: (id, total) => `${id},${total}` };
const jsonFormatter = { format: (id, total) => JSON.stringify({ id, total }) };

class CheckoutService {
    constructor(discountPolicy, formatter) {
        this.discount = discountPolicy;
        this.formatter = formatter;
    }

    process(orderId, items) {
        const subtotal = items.reduce((s, [price, qty]) => s + price * qty, 0);
        const total = this.discount.apply(subtotal);
        return this.formatter.format(orderId, total);
    }
}

const items = [[1000, 2]];
console.log(new CheckoutService(vipDiscount, csvFormatter).process("ORD-1", items));   // ORD-1,1700
console.log(new CheckoutService(vipDiscount, jsonFormatter).process("ORD-1", items));  // {"id":"ORD-1","total":1700}
// Trade-off: Pricing rules and serialization formats evolve independently without touching CheckoutService.
```

> **Interactive animation:** `q-checkout-decomp`

2. Applying "Design It Twice" to a Notification Preference Store **Interface Depth**

```text
Scenario: Users can mute email/SMS alerts per category ("billing", "marketing").
Compare two API designs: (A) exposing raw mutable preference dicts to callers vs
(B) hiding preference resolution behind a deep `NotificationPreferences` object.
```

#### 1. Exposing Raw Nested Maps (Leaky Design) **High Cognitive Load**

Callers must remember dict key names, default-value semantics (`True` when missing?), and global mute precedence in every call site.

```python
# Approach 1: Leaky raw dict - every caller duplicates precedence & default logic
def should_send_leaky(prefs, user_id, category, channel):
    user = prefs.get(user_id, {})
    if user.get("global_mute", False):
        return False
    return user.get("categories", {}).get(category, {}).get(channel, True)


raw_prefs = {"u1": {"global_mute": False, "categories": {"marketing": {"email": False}}}}
print(should_send_leaky(raw_prefs, "u1", "marketing", "email"))  # False
print(should_send_leaky(raw_prefs, "u1", "billing", "email"))    # True
# Trade-off: Any schema rename ("global_mute" -> "dnd") breaks every caller across the codebase.
```

```javascript
// Approach 1: Leaky raw object - callers hardcode internal key structure & defaults
function shouldSendLeaky(prefs, userId, category, channel) {
    const user = prefs[userId] || {};
    if (user.globalMute) return false;
    return user.categories?.[category]?.[channel] ?? true;
}

const rawPrefs = { u1: { globalMute: false, categories: { marketing: { email: false } } } };
console.log(shouldSendLeaky(rawPrefs, "u1", "marketing", "email"));  // false
console.log(shouldSendLeaky(rawPrefs, "u1", "billing", "email"));    // true
// Trade-off: Internal schema leaks everywhere; callers can also mutate prefs into invalid states.
```

#### 2. Deep Preference Object (Information Hiding) **Narrow API · Safe Evolution**

Pull default rules, precedence (billing always overrides global mute), and storage structure *downward* inside `NotificationPreferences`. Callers ask one semantic question: `can_notify(category, channel)`.

```python
# Approach 2: Deep module hiding precedence rules and storage layout
class NotificationPreferences:
    NON_MUTABLE = {"security"}

    def __init__(self):
        self._global_mute = False
        self._muted = set()  # (category, channel)

    def set_global_mute(self, enabled):
        self._global_mute = bool(enabled)

    def mute(self, category, channel):
        if category in self.NON_MUTABLE:
            raise ValueError(f"Cannot mute mandatory category: {category}")
        self._muted.add((category, channel))

    def can_notify(self, category, channel):
        if category in self.NON_MUTABLE:
            return True
        if self._global_mute:
            return False
        return (category, channel) not in self._muted


prefs = NotificationPreferences()
prefs.mute("marketing", "email")
print(prefs.can_notify("marketing", "email"))  # False
print(prefs.can_notify("billing", "email"))    # True
print(prefs.can_notify("security", "email"))   # True
# Trade-off: Precedence and invariants live in one place; storage can switch to bitmasks transparently.
```

```javascript
// Approach 2: Deep module hiding precedence rules and storage layout
class NotificationPreferences {
    static NON_MUTABLE = new Set(["security"]);

    constructor() {
        this.globalMute = false;
        this.muted = new Set();
    }

    setGlobalMute(enabled) {
        this.globalMute = Boolean(enabled);
    }

    mute(category, channel) {
        if (NotificationPreferences.NON_MUTABLE.has(category)) {
            throw new Error(`Cannot mute mandatory category: ${category}`);
        }
        this.muted.add(`${category}:${channel}`);
    }

    canNotify(category, channel) {
        if (NotificationPreferences.NON_MUTABLE.has(category)) return true;
        if (this.globalMute) return false;
        return !this.muted.has(`${category}:${channel}`);
    }
}

const prefs = new NotificationPreferences();
prefs.mute("marketing", "email");
console.log(prefs.canNotify("marketing", "email"));  // false
console.log(prefs.canNotify("billing", "email"));    // true
console.log(prefs.canNotify("security", "email"));   // true
// Trade-off: Small surface area; business invariant (security alerts unmutable) is enforced centrally.
```

---

<a id="2-requirements-and-invariants"></a>

## 2. Requirements, Use Cases, Invariants & Scope Boundaries

### Theory

- **First 5 Minutes** `Clarify & Bound` <!-- great -->
- **Key Artifact** `Core Invariants` <!-- great -->
- **Classic Trap** `Premature Coding` <!-- bad -->
- **Rule (Bloch)** `Distill Problems, Not Solutions` <!-- good -->

The single highest-leverage habit in Low Level Design — both in production RFCs and 60-minute machine coding interviews — is refusing to name classes until you have pinned down **actors, core use cases, non-functional constraints, and system invariants**. As Joshua Bloch puts it, *"Gather requirements with a healthy degree of skepticism: users often propose specific solutions rather than stating their underlying problems."*

1. **Separate functional requirements from non-functional constraints.** Functional requirements define *what* actions exist (park a vehicle, reserve a seat, cancel an order). Non-functional constraints define *how* the design must behave (thread-safe under concurrent buyers, `O(1)` eviction, extensible pricing strategies, deterministic unit tests).
2. **Identify actors and core happy-path + failure-path use cases.** For every actor (Customer, Operator, System Clock/Expiry Job), list the 3–5 verbs they trigger and what happens when preconditions fail.
3. **State explicit out-of-scope boundaries.** Saying *"We will keep persistence behind an in-memory repository interface and treat payment processing as an injected gateway port"* prevents scope creep while showing architectural maturity.
4. **Extract system invariants before drawing a single class.** An **invariant** is a truth that must hold before and after every valid operation — e.g., *"A seat cannot belong to two active bookings simultaneously"*, *"Total wallet balance equals the sum of all ledger entries"*, *"A cancelled order can never transition to shipped."* Invariants directly dictate where locks, aggregates and state checks belong.
5. **Identify axes of future extension.** Ask which 2–3 rules will change most often (pricing, matching, eviction, payment providers) so you create seams *only* there and nowhere else.

#### The 5-Step LLD Requirements Checklist

1. **Actors & Verbs**: Who interacts with the system (including background timers/schedulers)?
2. **Core Operations (MVP)**: What are the 4–6 commands and queries that form the vertical slice?
3. **Invariants**: What must *never* become true, even under retries, invalid input, or concurrent threads?
4. **Scale & Contention Hotspots**: Where do multiple callers contend on the same resource (one parking spot, one seat, one account)?
5. **Explicit Non-Goals**: What is intentionally mocked, abstracted behind a port, or deferred to v2?

```text
Prompt: "Design an Online Auction System"
  ├── Actors:      Seller, Bidder, Clock/Scheduler
  ├── Core Verbs:  createAuction, placeBid, closeAuction, getHighestBid
  ├── Invariants:
  │     1. Bid amount > current highest bid (and >= reserve/start price)
  │     2. Seller cannot bid on their own auction
  │     3. No bids accepted once now >= endTime or status != OPEN
  ├── Contention:  Concurrent bids on the same auction in the final second
  └── Out of Scope: Payment settlement (behind PaymentGateway port), UI rendering
```

> **Analogy** 🎬
>
> **Picture it — surveying the lot before pouring concrete**
>
> An architect checks load limits, zoning setbacks and soil drainage before sketching rooms. Discovering you needed a basement *after* pouring the slab means jackhammering concrete. Listing invariants and concurrency hotspots up front is surveying the lot before writing classes.

> **Interactive animation:** `lld-req-to-invariants`

#### When to Use It & How to Approach Problems with It

1. **Turn every vague noun into a concrete question.** If someone says "support discounts," ask: "Do discounts stack? Percentage vs flat? Order-level vs item-level? Floor at zero?"
2. **Convert every "never" statement into an enforceable invariant.** "Never double-book a room" → interval-overlap invariant inside the `RoomSchedule` aggregate.
3. **Write a one-page mini-spec before coding** (Bloch's rule): 5 bullets for requirements, 3 invariants, 4 interfaces.

```python
# Encoding explicit invariants directly in a minimal Auction aggregate
class Auction:
    def __init__(self, auction_id, seller_id, start_price_cents, end_ts):
        if start_price_cents <= 0:
            raise ValueError("Start price must be positive")
        self.auction_id = auction_id
        self.seller_id = seller_id
        self.highest_bid = start_price_cents
        self.highest_bidder = None
        self.end_ts = end_ts
        self.closed = False

    def place_bid(self, bidder_id, amount_cents, now_ts):
        if self.closed or now_ts >= self.end_ts:
            raise ValueError("Auction is closed")
        if bidder_id == self.seller_id:
            raise ValueError("Seller cannot bid on own auction")
        if amount_cents <= self.highest_bid:
            raise ValueError("Bid must exceed current highest bid")
        self.highest_bid = amount_cents
        self.highest_bidder = bidder_id


a = Auction("AUC-1", "seller-1", 1000, end_ts=100)
a.place_bid("buyer-1", 1200, now_ts=50)
print(a.highest_bidder, a.highest_bid)  # buyer-1 1200
```

- **Strength — Prevents architectural rework.** Catching one concurrency or expiry invariant early avoids rewriting half your classes later.
- **Weakness — Analysis paralysis risk.** Spending 25 minutes on edge-case trivia leaves no time to implement; cap discovery at 5–8 minutes.

> **Tip**
>
> Always ask **"Is there a clock or expiry involved?"** (seat holds, OTPs, TTL caches, auction end times). Injecting a `Clock` interface from minute one turns flaky time-dependent bugs into instant deterministic unit tests.

> **Warning**
>
> Never start an LLD session by saying "Let's create a `User` class with `id`, `name`, `email`, `phone`, `address`." Starting with boilerplate CRUD fields wastes time and hides the real domain invariants.

### Questions

1. Scoped Invariant Enforcement for an Online Auction **Invariants & Clock Injection**

```text
Given an Auction with a start price and end timestamp, enforce all three invariants:
(1) bids strictly increase, (2) seller cannot self-bid, (3) bids at or after end_ts are rejected.
Compare an ad-hoc system-clock check against an explicit injected-clock invariant model.
```

#### 1. Ad-Hoc Checks Scattered in Caller + System Clock (Baseline) **Untestable · Leaky**

Checking rules outside the auction object and reading wall-clock time directly makes tests slow/flaky and allows another caller to forget a rule.

```python
# Approach 1: Scattered checks using wall-clock time (hard to test deterministically)
import time


def place_bid_adhoc(auction, bidder_id, amount):
    # Relies on real wall-clock time; cannot simulate expiry cleanly in unit tests
    if time.time() >= auction["end_ts"]:
        return False
    if amount > auction["highest"]:
        auction["highest"] = amount
        auction["winner"] = bidder_id
        return True
    return False


auc = {"seller": "s1", "highest": 500, "winner": None, "end_ts": time.time() + 60}
# Notice: caller forgot the "seller cannot self-bid" invariant!
print(place_bid_adhoc(auc, "s1", 600), auc["winner"])  # True s1
# Trade-off: Fragile invariants and non-deterministic clock coupling.
```

```javascript
// Approach 1: Scattered checks using Date.now() (non-deterministic & leaky)
function placeBidAdhoc(auction, bidderId, amount) {
    if (Date.now() >= auction.endTs) return false;
    if (amount > auction.highest) {
        auction.highest = amount;
        auction.winner = bidderId;
        return true;
    }
    return false;
}

const auc = { seller: "s1", highest: 500, winner: null, endTs: Date.now() + 60000 };
console.log(placeBidAdhoc(auc, "s1", 600), auc.winner);  // true s1
// Trade-off: Missing self-bid guard and tight coupling to real system time.
```

#### 2. Invariant-Guarded Aggregate with Injected Clock (Optimal) **Deterministic · Unbypassable**

Keep every invariant inside `Auction.place_bid` and inject a `clock` function so expiry transitions are 100% deterministic and zero callers can bypass rules.

```python
# Approach 2: Centralized invariants + injected deterministic clock
class FakeClock:
    def __init__(self, now=0):
        self.now = now

    def __call__(self):
        return self.now

    def advance(self, seconds):
        self.now += seconds


class GuardedAuction:
    def __init__(self, seller_id, start_price, end_ts, clock):
        self._seller_id = seller_id
        self._highest = start_price
        self._winner = None
        self._end_ts = end_ts
        self._clock = clock

    def place_bid(self, bidder_id, amount):
        if self._clock() >= self._end_ts:
            raise ValueError("Auction expired")
        if bidder_id == self._seller_id:
            raise ValueError("Seller cannot self-bid")
        if amount <= self._highest:
            raise ValueError("Bid too low")
        self._highest = amount
        self._winner = bidder_id
        return (self._winner, self._highest)


clock = FakeClock(now=10)
auction = GuardedAuction("s1", 500, end_ts=20, clock=clock)
print(auction.place_bid("b1", 650))  # ('b1', 650)
clock.advance(15)
try:
    auction.place_bid("b2", 700)
except ValueError as err:
    print(err)  # Auction expired
# Trade-off: Instant deterministic tests and all invariants enforced in one place.
```

```javascript
// Approach 2: Centralized invariants + injected deterministic clock
class FakeClock {
    constructor(now = 0) { this.now = now; }
    time() { return this.now; }
    advance(sec) { this.now += sec; }
}

class GuardedAuction {
    constructor(sellerId, startPrice, endTs, clock) {
        this.sellerId = sellerId;
        this.highest = startPrice;
        this.winner = null;
        this.endTs = endTs;
        this.clock = clock;
    }

    placeBid(bidderId, amount) {
        if (this.clock.time() >= this.endTs) throw new Error("Auction expired");
        if (bidderId === this.sellerId) throw new Error("Seller cannot self-bid");
        if (amount <= this.highest) throw new Error("Bid too low");
        this.highest = amount;
        this.winner = bidderId;
        return [this.winner, this.highest];
    }
}

const clock = new FakeClock(10);
const auction = new GuardedAuction("s1", 500, 20, clock);
console.log(auction.placeBid("b1", 650));  // [ 'b1', 650 ]
clock.advance(15);
try {
    auction.placeBid("b2", 700);
} catch (err) {
    console.log(err.message);  // Auction expired
}
// Trade-off: All three invariants enforced centrally; time is fully controllable in tests.
```

> **Interactive animation:** `q-auction-invariants`

---

<a id="3-deep-modules-and-information-hiding"></a>

## 3. Deep Modules, Information Hiding & Avoiding Classitis

### Theory

- **Ideal Shape** `Small API, Rich Internals` <!-- great -->
- **Anti-Pattern** `Shallow Pass-Throughs` <!-- bad -->
- **Rule** `Pull Complexity Downwards` <!-- great -->
- **Rule** `Different Layer, Different Abstraction` <!-- good -->

A common mistake among engineers learning LLD is **classitis** — slicing a simple feature into a dozen tiny wrapper classes (`UserValidator`, `UserMapper`, `UserHelper`, `UserFacade`, `UserManager`) that each add five lines of boilerplate and pass arguments straight through. John Ousterhout explains why this backfires using the rectangle model of **module depth**.

1. **Module depth = functionality (area) divided by interface cost (top edge).** A **deep module** exposes a tiny, obvious interface while hiding substantial machinery inside (think of Unix file I/O: just `open`, `read`, `write`, `close` hiding disk blocks, page cache, permissions, and journaling). A **shallow module** has a complex interface relative to the trivial work it does — the interface costs more cognitive load than it saves.
2. **Avoid pass-through methods and pass-through variables.** When `Controller.cancel(id, ctx)` calls `Service.cancel(id, ctx)` which calls `Manager.cancel(id, ctx)` which calls `Repo.cancel(id, ctx)` with identical signatures and zero added abstraction, adjacent layers share the same abstraction. Collapse redundant layers unless each layer introduces a genuinely distinct abstraction or policy boundary.
3. **Pull complexity downwards.** When complexity cannot be eliminated, absorb it inside the module implementation rather than forcing every caller to configure ten flags or manage edge cases. One implementer suffers once so fifty callers stay simple.
4. **Information leakage is the silent killer of modularity.** Whenever two modules both know the same hidden detail (a binary header layout, a key delimiter like `user:123`, or a sorting order), changing that detail breaks both. Merge shared secrets into one module or expose a semantic helper.
5. **General-purpose modules are often deeper than hyper-specialized ones.** Making an interface *somewhat* general-purpose (for instance, a generic `TextBuffer` with `insert`/`delete`/`get_range` rather than `backspace_on_cursor` and `delete_selected_word` methods) shrinks the API surface while enabling future features cleanly.

#### Visualizing Deep vs Shallow Modules

```text
  Deep Module (Low Cognitive Load)          Shallow Module / "Classitis"
  ┌──────────┐  ◄─ small, clean API         ┌──────────────────────────────┐ ◄─ wide API
  │          │                              │  tiny wrapper / pass-through │
  │  rich    │                              └──────────────────────────────┘
  │  hidden  │                              Needs 6 shallow classes stacked together
  │  logic   │                              to do what 1 deep module hides cleanly.
  └──────────┘
```

> **Analogy** 🎬
>
> **Picture it — a thermostat vs raw furnace valves**
>
> A home thermostat exposes one number (`21°C`) and hides temperature sensing, hysteresis, compressor delay protection and fan staging. A "shallow" thermostat would force you to manually open the gas valve, start the blower motor, and set a 3-minute cooldown timer yourself.

> **Interactive animation:** `lld-deep-vs-shallow`

#### When to Use It & How to Approach Problems with It

1. **Audit every class you propose by asking:** "What non-trivial secret or invariant does this class hide?" If the answer is "nothing — it just forwards calls," delete or merge it.
2. **Check constructor parameter counts.** If callers must wire 4 helper objects just to read a config file (classic Java `FileInputStream` → `BufferedInputStream` → `ObjectInputStream`), provide a deep default facade or factory that absorbs the common case.
3. **Prefer sensible defaults over configuration explosion.** Expose tuning knobs only when callers truly need them; pull smart defaults inside the module.

```python
# Deep module: one method hides parsing, comment stripping, env overrides & type coercion
class ConfigStore:
    def __init__(self, raw_lines, overrides=None):
        self._data = {}
        for line in raw_lines:
            clean = line.split("#", 1)[0].strip()
            if "=" in clean:
                k, v = clean.split("=", 1)
                self._data[k.strip()] = v.strip()
        if overrides:
            self._data.update(overrides)

    def get_int(self, key, default):
        raw = self._data.get(key)
        return int(raw) if raw is not None else default


cfg = ConfigStore(["port = 8080 # web", "workers = 4"], overrides={"workers": "8"})
print(cfg.get_int("port", 3000), cfg.get_int("workers", 1), cfg.get_int("timeout", 30))  # 8080 8 30
```

- **Strength — Drastically lower cognitive load.** Readers learn 3 deep interfaces instead of chasing call chains across 18 shallow wrappers.
- **Weakness — Risk of over-merging into a God Class.** Only merge pieces that share a secret or invariant; keep truly independent policies separate.

> **Warning**
>
> "Smaller classes" is NOT automatically "cleaner design." Splitting one cohesive 80-line class into six 15-line classes that constantly call each other *increases* total complexity because you added six interfaces and cross-class dependencies.

### Questions

1. Eliminating Pass-Through Layers & Information Leakage in a Key-Value Cache **Module Depth**

```text
Scenario: A codebase has separate `KeyEncoder`, `ExpiryHelper`, and `MapWrapper` classes
where callers manually encode keys ("ns:key"), check expiry timestamps, and call the map.
Refactor this shallow tangle into one deep `NamespacedCache` module.
```

#### 1. Shallow Fragmented Wrappers (Leaky Baseline) **3 Classes · Leaked Key Format & Expiry**

Every caller must know the exact call sequence (encode key → fetch entry → check expiry → delete if expired) and the delimiter convention.

```python
# Approach 1: Shallow wrappers leaking orchestration and key-delimiter secrets to callers
class KeyEncoder:
    def encode(self, ns, key):
        return f"{ns}:{key}"


class ExpiryHelper:
    def is_expired(self, expires_at, now):
        return now >= expires_at


class RawStore:
    def __init__(self):
        self.data = {}

    def put(self, full_key, entry):
        self.data[full_key] = entry

    def get(self, full_key):
        return self.data.get(full_key)


enc, exp, store = KeyEncoder(), ExpiryHelper(), RawStore()
k = enc.encode("user", "42")
store.put(k, ("Alice", 100))
entry = store.get(enc.encode("user", "42"))
val = None if (entry is None or exp.is_expired(entry[1], now=50)) else entry[0]
print(val)  # Alice
# Trade-off: 3 shallow classes, yet every caller still manually checks expiry and encodes keys.
```

```javascript
// Approach 1: Shallow wrappers leaking key format and expiry orchestration
class KeyEncoder { encode(ns, key) { return `${ns}:${key}`; } }
class ExpiryHelper { isExpired(expiresAt, now) { return now >= expiresAt; } }
class RawStore {
    constructor() { this.data = new Map(); }
    put(k, entry) { this.data.set(k, entry); }
    get(k) { return this.data.get(k); }
}

const enc = new KeyEncoder(), exp = new ExpiryHelper(), store = new RawStore();
store.put(enc.encode("user", "42"), ["Alice", 100]);
const entry = store.get(enc.encode("user", "42"));
const val = !entry || exp.isExpired(entry[1], 50) ? null : entry[0];
console.log(val);  // Alice
// Trade-off: High caller burden; forgetting isExpired returns stale data silently.
```

#### 2. Deep `NamespacedCache` Module (Optimal) **2 Methods · All Secrets Hidden**

Pull namespace isolation, tuple/composite keys (no delimiter collision bugs like `"a:b"` + `"c"` == `"a"` + `"b:c"`), and lazy expiration downward into one deep module.

```python
# Approach 2: Deep module absorbing namespacing, collision safety, and lazy TTL expiry
class NamespacedCache:
    def __init__(self, clock):
        self._clock = clock
        self._entries = {}  # (namespace, key) -> (value, expires_at)

    def set(self, namespace, key, value, ttl_seconds):
        if ttl_seconds <= 0:
            raise ValueError("TTL must be positive")
        self._entries[(namespace, key)] = (value, self._clock() + ttl_seconds)

    def get(self, namespace, key, default=None):
        composite = (namespace, key)
        entry = self._entries.get(composite)
        if entry is None:
            return default
        value, expires_at = entry
        if self._clock() >= expires_at:
            del self._entries[composite]
            return default
        return value


now = [10]
cache = NamespacedCache(clock=lambda: now[0])
cache.set("user", "42", "Alice", ttl_seconds=90)
print(cache.get("user", "42"))  # Alice
now[0] = 100
print(cache.get("user", "42", default="MISS"))  # MISS
# Trade-off: Tiny 2-method API; eliminates delimiter collisions and stale-read bugs at once.
```

```javascript
// Approach 2: Deep module absorbing namespacing, collision safety, and lazy TTL expiry
class NamespacedCache {
    constructor(clock) {
        this.clock = clock;
        this.namespaces = new Map(); // ns -> Map(key -> { value, expiresAt })
    }

    set(ns, key, value, ttlSeconds) {
        if (ttlSeconds <= 0) throw new Error("TTL must be positive");
        if (!this.namespaces.has(ns)) this.namespaces.set(ns, new Map());
        this.namespaces.get(ns).set(key, { value, expiresAt: this.clock() + ttlSeconds });
    }

    get(ns, key, fallback = null) {
        const bucket = this.namespaces.get(ns);
        const entry = bucket?.get(key);
        if (!entry) return fallback;
        if (this.clock() >= entry.expiresAt) {
            bucket.delete(key);
            return fallback;
        }
        return entry.value;
    }
}

let now = 10;
const cache = new NamespacedCache(() => now);
cache.set("user", "42", "Alice", 90);
console.log(cache.get("user", "42"));  // Alice
now = 100;
console.log(cache.get("user", "42", "MISS"));  // MISS
// Trade-off: Nested Map avoids "a:b"+"c" collisions and keeps expiry strictly hidden inside.
```

> **Interactive animation:** `q-deep-cache-refactor`

---

<a id="4-oop-and-grasp"></a>

## 4. Assigning Responsibilities: OOP Pillars & GRASP Principles

### Theory

- **Core Question** `Which class owns this method?` <!-- ok -->
- **Key Rule** `Information Expert` <!-- great -->
- **Structure Rule** `Composition > Inheritance` <!-- great -->
- **Behavior Rule** `Tell, Don't Ask` <!-- good -->

Beginners often understand OOP syntax (`class`, `extends`, `private`) yet still stall on the hardest practical LLD question: **"I have five classes — which class should own `calculateTotal()`, `createLineItem()`, or `assignDriver()`?"** Craig Larman's **GRASP** (*General Responsibility Assignment Software Patterns*) combined with disciplined OOP answers this systematically.

1. **Encapsulation & Tell, Don't Ask.** Encapsulation is not "private fields with public getters and setters." True encapsulation hides state representation and exposes *intent-revealing commands* (`account.withdraw(amount)` instead of `if account.get_balance() >= amount: account.set_balance(...)`). Tell objects what to do; do not pull their data out to make decisions on their behalf.
2. **Composition over Inheritance.** Inheritance couples a subclass tightly to its parent's internals (the fragile base-class problem) and locks behavior at compile/creation time. Composition holds a collaborator reference (`self._pricing = pricing_policy`), letting you mix and swap behaviors at runtime without class explosions (`ElectricAutonomousDiscountedTruck`).
3. **GRASP — Information Expert.** Assign a responsibility to the class that already has the data needed to fulfill it. `Order` holds `LineItem`s, so `Order.total()` asks each `LineItem.subtotal()` instead of an external `OrderCalculator` ripping lists out of `Order`.
4. **GRASP — Creator.** Give class `B` responsibility to create `A` when `B` contains/aggregates `A`, closely uses `A`, or already holds the initialization data for `A` (e.g., `Order.add_item(sku, qty, unit_price)` creates `LineItem`).
5. **GRASP — Protected Variations & Polymorphism.** Identify points of predicted variation (tax rules, payment gateways, eviction policies) and wrap them in a stable interface with polymorphic implementations so callers never write `if type == ...` ladders.
6. **GRASP — Pure Fabrication & Indirection.** When assigning a responsibility to a domain class would ruin its cohesion (e.g., making `Order` know SQL or SMTP), invent a *Pure Fabrication* (`OrderRepository`, `EmailNotifier`) to keep domain objects pure and loosely coupled.

#### Quick GRASP Decision Map

```text
Need to place a new method or responsibility?
  1. Does a domain class already hold the data?       ──► Information Expert (put it there)
  2. Does class B own/contain lifecycle of A?         ──► Creator (B creates A)
  3. Does behavior vary by type or business policy?   ──► Polymorphism / Protected Variations
  4. Would adding it pollute domain with I/O or glue? ──► Pure Fabrication (Repository / Service)
  5. Are two classes too tightly coupled directly?    ──► Indirection (Mediator / Adapter / EventBus)
```

> **Analogy** 🎬
>
> **Picture it — a restaurant kitchen**
>
> A waiter does not walk behind the stove, grab ingredients from the chef's pantry, and check oven temperatures ("Ask"). The waiter hands over an order ticket ("Tell"), the chef (Information Expert) prepares the dish using their own station, and the expediter (Indirection) coordinates plating without waiter and grill cook blocking each other.

> **Interactive animation:** `lld-grasp-assignment`

#### When to Use It & How to Approach Problems with It

1. **Check for "Feature Envy."** If `ServiceA` calls three getters on `EntityB` just to compute a value, move that method onto `EntityB` (Information Expert).
2. **Use inheritance strictly for genuine behavioral `is-a` substitutability** (usually 1 level deep, implementing an interface/ABC). Use composition for everything else.
3. **Name Pure Fabrications honestly** (`PaymentGateway`, `ReceiptRenderer`, `SeatLockStore`) instead of dumping unrelated methods into `Utils` or `Manager`.

```python
# GRASP in action: Information Expert + Creator + Composition (Protected Variations)
class LineItem:
    def __init__(self, sku, unit_cents, qty):
        self.sku = sku
        self._unit_cents = unit_cents
        self._qty = qty

    def subtotal_cents(self):  # Information Expert: LineItem holds unit_cents & qty
        return self._unit_cents * self._qty


class Cart:
    def __init__(self, shipping_policy):  # Composition for Protected Variations
        self._items = []
        self._shipping_policy = shipping_policy

    def add_item(self, sku, unit_cents, qty):  # Creator: Cart owns LineItem lifecycle
        self._items.append(LineItem(sku, unit_cents, qty))

    def grand_total_cents(self):  # Information Expert: Cart aggregates items
        subtotal = sum(item.subtotal_cents() for item in self._items)
        return subtotal + self._shipping_policy.fee_cents(subtotal)


class FreeOverThresholdShipping:
    def __init__(self, threshold_cents, flat_fee_cents):
        self._threshold = threshold_cents
        self._fee = flat_fee_cents

    def fee_cents(self, subtotal_cents):
        return 0 if subtotal_cents >= self._threshold else self._fee


cart = Cart(FreeOverThresholdShipping(threshold_cents=5000, flat_fee_cents=500))
cart.add_item("BOOK-1", 2000, 2)
print(cart.grand_total_cents())  # 4500
cart.add_item("MUG-1", 1500, 1)
print(cart.grand_total_cents())  # 5500
```

- **Strength — Objective method placement.** GRASP replaces guesswork with repeatable reasoning during code reviews and interviews.
- **Weakness — Over-applying Pure Fabrication.** Creating unnecessary service layers for trivial domain calculations leads to Anemic Domain Models (covered in Topic 6).

> **Tip**
>
> Whenever you catch yourself writing `obj.get_x()` followed immediately by an `if` and `obj.set_x(...)`, pause and ask: *"Should this decision be a method ON `obj`?"* Nine times out of ten, Tell-Don't-Ask yields cleaner code.

### Questions

1. Fixing Inheritance Explosion in a Notification & Pricing Domain **Composition over Inheritance**

```text
Scenario: A ride-hailing app models fare rules with subclasses:
`StandardRide`, `SurgeStandardRide`, `AirportStandardRide`, `SurgeAirportPremiumRide`.
With 3 ride tiers × 2 surge states × 2 airport modes = 12 subclasses!
Compare the inheritance hierarchy against a composed rule pipeline.
```

#### 1. Subclass Combinatorial Explosion (Anti-Pattern) **O(M × N × K) Classes**

Every orthogonal feature axis multiplies the number of subclasses and forces code duplication across sibling branches.

```python
# Approach 1: Rigid inheritance hierarchy - adding one modifier doubles the class count
class StandardRide:
    def fare(self, km):
        return 100 * km


class SurgeStandardRide(StandardRide):
    def fare(self, km):
        return round(super().fare(km) * 1.5)


class SurgeAirportStandardRide(SurgeStandardRide):
    def fare(self, km):
        return super().fare(km) + 500


print(SurgeAirportStandardRide().fare(10))  # 2000
# Trade-off: Adding "NightSurcharge" or "PromoCode" explodes the hierarchy exponentially.
```

```javascript
// Approach 1: Rigid inheritance hierarchy - orthogonal features multiply subclasses
class StandardRide {
    fare(km) { return 100 * km; }
}
class SurgeStandardRide extends StandardRide {
    fare(km) { return Math.round(super.fare(km) * 1.5); }
}
class SurgeAirportStandardRide extends SurgeStandardRide {
    fare(km) { return super.fare(km) + 500; }
}

console.log(new SurgeAirportStandardRide().fare(10));  // 2000
// Trade-off: Cannot toggle surge or airport fees dynamically without swapping class types.
```

#### 2. Composed Pricing Modifiers (Optimal) **O(M + N + K) Components**

Separate base rate from composable fare modifiers. Adding a new modifier adds 1 small object instead of doubling the class hierarchy.

```python
# Approach 2: Composition + Protected Variations (linear growth in components)
class BaseDistanceRate:
    def __init__(self, cents_per_km):
        self._cents_per_km = cents_per_km

    def compute(self, km):
        return self._cents_per_km * km


class SurgeMultiplier:
    def __init__(self, factor):
        self._factor = factor

    def adjust(self, current_cents):
        return round(current_cents * self._factor)


class FlatSurcharge:
    def __init__(self, extra_cents):
        self._extra = extra_cents

    def adjust(self, current_cents):
        return current_cents + self._extra


class FareCalculator:
    def __init__(self, base_rate, modifiers=()):
        self._base = base_rate
        self._modifiers = list(modifiers)

    def calculate(self, km):
        total = self._base.compute(km)
        for mod in self._modifiers:
            total = mod.adjust(total)
        return total


calc = FareCalculator(BaseDistanceRate(100), [SurgeMultiplier(1.5), FlatSurcharge(500)])
print(calc.calculate(10))  # 2000
# Trade-off: Modifiers compose in any order at runtime with zero subclass explosion.
```

```javascript
// Approach 2: Composition + Protected Variations (linear growth in components)
class FareCalculator {
    constructor(baseRate, modifiers = []) {
        this.baseRate = baseRate;
        this.modifiers = modifiers;
    }

    calculate(km) {
        return this.modifiers.reduce((amt, mod) => mod.adjust(amt), this.baseRate.compute(km));
    }
}

const standardBase = { compute: (km) => 100 * km };
const surge = (factor) => ({ adjust: (amt) => Math.round(amt * factor) });
const flatFee = (extra) => ({ adjust: (amt) => amt + extra });

const calc = new FareCalculator(standardBase, [surge(1.5), flatFee(500)]);
console.log(calc.calculate(10));  // 2000
// Trade-off: Independent pricing rules are testable in isolation and dynamically composable.
```

> **Interactive animation:** `q-composition-vs-inheritance`

---

<a id="5-uml-in-practice"></a>

## 5. Visualizing Designs: Class, Sequence & State Diagrams in Practice

### Theory

- **Diagrams You Need** `Class + Sequence + State` <!-- great -->
- **Role of UML** `Thinking Tool, Not Paperwork` <!-- great -->
- **Key Arrows** `Composition vs Aggregation` <!-- ok -->
- **Time Budget** `2–4 min sketch` <!-- good -->

UML is often taught as tedious textbook notation with 14 diagram types. In modern engineering and LLD interviews, you only need **three lightweight diagrams**, each answering a fundamentally different question: **Class Diagrams** (what objects exist and how they connect), **Sequence Diagrams** (who calls whom in what order over time), and **State Diagrams** (which lifecycle transitions are legal).

1. **Class Diagram — Static structure & ownership.** Each box lists Class Name, key state fields, and key behavioral methods. The arrows matter far more than decorations:
   - **Composition (`*──`, filled diamond)**: strong whole-part ownership; when the whole dies, parts die (`Order *── LineItem`, `ParkingFloor *── ParkingSpot`).
   - **Aggregation (`o──`, hollow diamond)**: weak "has-a" container; parts survive independently (`Library o── Book`, `Team o── Player`).
   - **Association (`──>`)**: long-lived reference between peers (`Ticket ──> Vehicle`).
   - **Dependency (`- - >`)**: transient use as a parameter or local variable (`CheckoutService - - > Receipt`).
   - **Realization (`- - |>`)** vs **Inheritance (`──|>`)**: implementing an interface vs extending a base class.
2. **Sequence Diagram — Runtime choreography & concurrency.** Class diagrams hide *time*. A sequence diagram lays participants left-to-right and time top-to-bottom, exposing hidden round-trips, lock scopes, failure rollbacks, and race windows between two concurrent actors.
3. **State Transition Diagram — Legal lifecycles.** Whenever an entity has a `status` field (`PENDING`, `HELD`, `CONFIRMED`, `CANCELLED`, `EXPIRED`), draw nodes for states and labelled arrows for `event [guard] / action`. Any missing arrow is an illegal transition you must reject.
4. **Keep diagrams "just enough."** Omit trivial getters/setters and utility types; focus every box and arrow on ownership boundaries, interfaces and invariants.

#### The Three Essential LLD Sketches Side by Side

```text
1. Class Diagram (Ownership & Contracts)
   ParkingLot *── ParkingFloor *── ParkingSpot
   ParkingLot ──> SpotAllocationStrategy <|- - NearestSpotStrategy

2. Sequence Diagram (Time & Contention)
   Buyer1        BookingService       SeatLockStore       PaymentGateway
     |-- hold(S1) ------>|                 |                    |
     |                   |-- tryLock(S1) ->| (OK, TTL=5m)       |
     |-- confirm() ----->|------------------------------------->| (charge)
     |<-- Ticket --------|<-------------------------------------|

3. State Diagram (Legal Transitions)
   [AVAILABLE] --hold()--> [LOCKED] --pay()--> [BOOKED]
                              |
                         timeout/release
                              v
                          [AVAILABLE]
```

> **Analogy** 🎬
>
> **Picture it — building blueprints vs plumbing schedule vs electrical interlock**
>
> A floor plan (Class Diagram) shows which rooms exist and which walls are load-bearing; a construction timeline (Sequence Diagram) shows which crew enters in what order so painters don't block electricians; a safety interlock chart (State Diagram) guarantees the elevator doors never open while the car is moving. You need all three views because no single view shows structure, time, and safety simultaneously.

> **Interactive animation:** `lld-uml-three-views`

#### When to Use It & How to Approach Problems with It

1. **Draw a State Diagram first** for lifecycle-heavy systems (Vending Machine, Order Fulfillment, Ride Trip, Circuit Breaker).
2. **Draw a Sequence Diagram** whenever two threads or external ports interact (Seat Hold + Payment, Cache Miss + DB Load, Transfer between two accounts).
3. **Draw a Class Diagram** to verify dependency direction: arrows should point *toward* stable abstractions/interfaces, with zero cycles.

```python
# Translating a State Diagram directly into an explicit transition table
ALLOWED_TRANSITIONS = {
    "AVAILABLE": {"LOCKED"},
    "LOCKED": {"BOOKED", "AVAILABLE"},
    "BOOKED": {"CANCELLED"},
    "CANCELLED": set(),
}


class Seat:
    def __init__(self, seat_id):
        self.seat_id = seat_id
        self.state = "AVAILABLE"

    def transition(self, next_state):
        if next_state not in ALLOWED_TRANSITIONS[self.state]:
            raise ValueError(f"Illegal transition: {self.state} -> {next_state}")
        self.state = next_state


seat = Seat("A1")
seat.transition("LOCKED")
seat.transition("BOOKED")
print(seat.seat_id, seat.state)  # A1 BOOKED
```

- **Strength — Catches design flaws in 2 minutes on paper.** Spot circular dependencies, missing lock releases, and illegal state transitions before writing 300 lines of code.
- **Weakness — Stale diagrams mislead.** Keep diagrams small and aligned with code; never spend half an interview drawing getters in ASCII boxes.

> **Tip**
>
> Check your Class Diagram for **dependency cycles** (`A -> B -> A`). Almost every cycle means a shared abstraction or domain event is missing.

### Questions

1. Catching a Hidden Race Condition with a Sequence Diagram **Runtime Choreography**

```text
Scenario: Two buyers concurrently click "Book Seat A1".
Compare (1) an uncoordinated check-then-act sequence vs (2) an atomic lock-before-pay
sequence modeled directly from the Sequence + State diagrams.
```

#### 1. Uncoordinated Check-Then-Act (Broken Sequence) **Double-Booking Race**

When the check (`is_available`) and mutation (`book`) are separated by payment latency, two interleaved calls both observe `AVAILABLE` and double-book the seat.

```python
# Approach 1: Check-then-act race (no LOCKED intermediate state)
class NaiveSeatStore:
    def __init__(self):
        self.seats = {"A1": "AVAILABLE"}

    def check(self, seat_id):
        return self.seats[seat_id] == "AVAILABLE"

    def confirm(self, seat_id, user):
        self.seats[seat_id] = f"BOOKED:{user}"


store = NaiveSeatStore()
# Interleaved sequence: both buyers check before either confirms
b1_ok = store.check("A1")
b2_ok = store.check("A1")
if b1_ok:
    store.confirm("A1", "Alice")
if b2_ok:
    store.confirm("A1", "Bob")
print(b1_ok, b2_ok, store.seats["A1"])  # True True BOOKED:Bob
# Trade-off: Alice paid, yet Bob silently overwrote her seat!
```

```javascript
// Approach 1: Check-then-act race (missing LOCKED state)
const seats = { A1: "AVAILABLE" };
const b1Ok = seats.A1 === "AVAILABLE";
const b2Ok = seats.A1 === "AVAILABLE";
if (b1Ok) seats.A1 = "BOOKED:Alice";
if (b2Ok) seats.A1 = "BOOKED:Bob";
console.log(b1Ok, b2Ok, seats.A1);  // true true BOOKED:Bob
// Trade-off: Double-booking occurs because payment sits between check and state change.
```

#### 2. Atomic Hold-Then-Confirm State Machine (Safe Sequence) **Single-Owner Invariant**

Introducing an explicit `LOCKED` state with an atomic `try_hold` ensures only one buyer owns the hold token; the second buyer is rejected immediately before payment even starts.

```python
# Approach 2: Explicit AVAILABLE -> LOCKED -> BOOKED transition with ownership token
class SafeSeat:
    def __init__(self, seat_id):
        self.seat_id = seat_id
        self.state = "AVAILABLE"
        self.holder = None

    def try_hold(self, user):
        if self.state != "AVAILABLE":
            return False
        self.state = "LOCKED"
        self.holder = user
        return True

    def confirm(self, user):
        if self.state != "LOCKED" or self.holder != user:
            raise ValueError(f"{user} does not hold lock on {self.seat_id}")
        self.state = "BOOKED"


seat = SafeSeat("A1")
print(seat.try_hold("Alice"), seat.try_hold("Bob"))  # True False
seat.confirm("Alice")
print(seat.state, seat.holder)  # BOOKED Alice
# Trade-off: Adding the intermediate LOCKED state eliminates double-booking cleanly.
```

```javascript
// Approach 2: Explicit AVAILABLE -> LOCKED -> BOOKED transition with ownership token
class SafeSeat {
    constructor(seatId) {
        this.seatId = seatId;
        this.state = "AVAILABLE";
        this.holder = null;
    }

    tryHold(user) {
        if (this.state !== "AVAILABLE") return false;
        this.state = "LOCKED";
        this.holder = user;
        return true;
    }

    confirm(user) {
        if (this.state !== "LOCKED" || this.holder !== user) {
            throw new Error(`${user} does not hold lock on ${this.seatId}`);
        }
        this.state = "BOOKED";
    }
}

const seat = new SafeSeat("A1");
console.log(seat.tryHold("Alice"), seat.tryHold("Bob"));  // true false
seat.confirm("Alice");
console.log(seat.state, seat.holder);  // BOOKED Alice
// Trade-off: Second buyer fails fast before payment is ever attempted.
```

> **Interactive animation:** `q-seat-sequence-race`

<a id="unit-2"></a>

## Unit 2 — Domain Modeling, Contracts & Clean Boundaries

How to build rich domain models that protect business invariants, eliminate illegal states by construction, combine Design by Contract with SOLID, design ergonomic APIs under Hyrum's Law, and isolate pure domain logic from storage and I/O.

---

<a id="6-domain-modeling-and-aggregates"></a>

## 6. Rich Domain Modeling: Entities, Value Objects & Aggregates

### Theory

- **Identity Matters** `Entity` <!-- good -->
- **Value Matters** `Immutable Value Object` <!-- great -->
- **Consistency Unit** `Aggregate Root` <!-- great -->
- **Anti-Pattern** `Anemic Domain Model` <!-- bad -->

Most real-world LLD failures happen not because someone picked the wrong design pattern, but because their domain objects are **Anemic Domain Models** — passive bags of getters and setters (`order.setStatus("PAID")`) while business rules scatter across five different service classes. Eric Evans and Vaughn Vernon's **Domain-Driven Design (DDD) tactical patterns** give us precise structural primitives to keep invariants airtight.

1. **Entities have continuous identity across time and mutation.** Two `User` objects with the same name are still different users if their `user_id` differs; a `User` who changes email is still the same entity. Equality is defined by identity (`id`), never by mutable attributes.
2. **Value Objects have no identity, are completely immutable, and compare by value.** `Money(500, "USD")`, `DateRange(start, end)`, `EmailAddress`, and `SeatCoordinate(row, col)` are Value Objects. Wrapping primitives in Value Objects eliminates **Primitive Obsession** (accidentally adding USD to EUR, or swapping `start_ts` and `end_ts`).
3. **Aggregates define transactional consistency boundaries.** An **Aggregate** is a cluster of Entities and Value Objects treated as one atomic unit of change, guarded by a single entry point called the **Aggregate Root** (e.g., `Order` is the root owning `OrderLine` items).
4. **External code may ONLY hold references to Aggregate Roots and mutate via root commands.** Nobody outside `Order` may directly mutate `order.lines.append(...)` or `order.status = "PAID"`. Instead, callers invoke intent-revealing commands (`order.add_line(...)`, `order.mark_paid(receipt)`) that enforce every cross-field invariant atomically.
5. **Reference other Aggregates by ID, not direct object graphs.** Keeping Aggregates small (e.g., `Order` stores `customer_id`, not the entire mutable `Customer` object) prevents giant object graphs, avoids lock contention across unrelated entities, and maps cleanly to databases.

#### Rich Aggregate vs Anemic Domain Model

```text
Anemic Model (Broken Invariants)
  OrderService  ──► order.items.append(x)      (forgot to check status == DRAFT!)
  RefundService ──► order.status = "REFUNDED"  (forgot to verify order was PAID!)

Rich Aggregate Root (Protected Invariants)
  Callers ──► Order (Aggregate Root)
                ├── add_item(sku, money, qty)  ── enforces status == DRAFT & qty > 0
                ├── mark_paid(receipt)         ── enforces total == receipt.amount
                └── refund()                   ── enforces status == PAID
```

> **Analogy** 🎬
>
> **Picture it — a bank vault door vs an open cash drawer**
>
> An Anemic Model is an open cash drawer in the lobby: every clerk grabs bills directly and is merely *hoped* to write a receipt. An Aggregate Root is a vault with one teller window: every deposit and withdrawal passes through the same guarded counter so the ledger can never go out of balance.

> **Interactive animation:** `lld-ddd-aggregate`

#### When to Use It & How to Approach Problems with It

1. **Hunt for Primitive Obsession first.** Whenever you see raw `float` for money, raw `(start, end)` ints for bookings, or raw `str` for emails/currencies, turn them into immutable Value Objects.
2. **Draw boxes around invariants to find Aggregate Roots.** Ask: "Which objects MUST change together to keep business rules true?" Group those inside one Aggregate; link separate Aggregates by ID.
3. **Replace every `set_status()` with a domain verb.** Prefer `order.submit()`, `order.cancel(reason)`, `booking.confirm(payment_id)`.

```python
# Immutable Value Object (Money) + Rich Aggregate Root (Order)
from dataclasses import dataclass


@dataclass(frozen=True)
class Money:
    cents: int
    currency: str

    def __post_init__(self):
        if self.cents < 0:
            raise ValueError("Money cannot be negative")

    def add(self, other):
        if self.currency != other.currency:
            raise ValueError(f"Currency mismatch: {self.currency} vs {other.currency}")
        return Money(self.cents + other.cents, self.currency)


class Order:
    def __init__(self, order_id, currency="USD"):
        self.order_id = order_id
        self._currency = currency
        self._lines = []
        self._status = "DRAFT"

    def add_line(self, sku, unit_price, qty):
        if self._status != "DRAFT":
            raise ValueError("Cannot modify a submitted order")
        if qty <= 0:
            raise ValueError("Quantity must be positive")
        self._lines.append((sku, unit_price, qty))

    def total(self):
        acc = Money(0, self._currency)
        for _, price, qty in self._lines:
            acc = acc.add(Money(price.cents * qty, price.currency))
        return acc

    def submit(self):
        if not self._lines:
            raise ValueError("Cannot submit an empty order")
        self._status = "SUBMITTED"


order = Order("O-1", "USD")
order.add_line("KB-1", Money(5000, "USD"), 2)
order.submit()
print(order.total().cents, order.total().currency, order._status)  # 10000 USD SUBMITTED
```

- **Strength — Impossible to bypass invariants.** Every mutation enters through the Aggregate Root, eliminating duplicate checks across services.
- **Weakness — Oversized Aggregates hurt concurrency.** Never bundle an entire `Customer` + all historical `Orders` into one Aggregate; keep Aggregates as small as the true consistency invariant allows.

> **Warning**
>
> Never store money as binary `float` (`0.1 + 0.2 == 0.30000000000000004`). Always model `Money` as integer minor units (`cents`) + `currency` (or exact `Decimal`), and validate currency equality on every arithmetic operation.

### Questions

1. Enforcing Cross-Entity Invariants in an E-Commerce Order Aggregate **Aggregate Root vs Anemic Model**

```text
Scenario: An Order holds OrderLines and a discount coupon. Invariants:
(1) total discount can never exceed subtotal,
(2) no lines can be added or removed once CONFIRMED,
(3) confirming an empty order is forbidden.
Compare an Anemic Service approach against a Rich Aggregate Root.
```

#### 1. Anemic Data Bag + External Service (Fragile Baseline) **Bypassable Invariants**

With public mutable fields, any secondary service or admin script can add items after confirmation or apply a discount larger than the order total.

```python
# Approach 1: Anemic data bag - invariants depend on every caller remembering all rules
class AnemicOrder:
    def __init__(self, order_id):
        self.id = order_id
        self.items = []      # public mutable list
        self.discount = 0
        self.status = "DRAFT"


def confirm_order(order):
    order.status = "CONFIRMED"


o = AnemicOrder("O-9")
o.items.append(("Mouse", 2000))
confirm_order(o)
o.items.append(("SneakyItem", 9999))  # silently breaks post-confirm invariant!
o.discount = 50000                    # negative total!
print(o.status, len(o.items), sum(p for _, p in o.items) - o.discount)  # CONFIRMED 2 -38001
# Trade-off: Zero protection; every caller must defensively re-check status and totals.
```

```javascript
// Approach 1: Anemic plain object - invariants can be broken from anywhere
const order = { id: "O-9", items: [["Mouse", 2000]], discount: 0, status: "DRAFT" };
order.status = "CONFIRMED";
order.items.push(["SneakyItem", 9999]); // breaks invariant silently
order.discount = 50000;                 // yields negative net total
const net = order.items.reduce((s, [, p]) => s + p, 0) - order.discount;
console.log(order.status, order.items.length, net);  // CONFIRMED 2 -38001
// Trade-off: Business rules scatter across callers and drift out of sync.
```

#### 2. Rich `Order` Aggregate Root with Value Objects (Optimal) **Self-Validating · Atomic**

Encapsulate `_items`, `_discount`, and `_status` privately; return defensive snapshots on read; enforce all three invariants on every command.

```python
# Approach 2: Rich Aggregate Root enforcing all invariants atomically
class RichOrder:
    def __init__(self, order_id):
        self.order_id = order_id
        self._items = []
        self._discount_cents = 0
        self._status = "DRAFT"

    def add_item(self, sku, price_cents):
        if self._status != "DRAFT":
            raise ValueError("Cannot edit confirmed order")
        if price_cents <= 0:
            raise ValueError("Price must be positive")
        self._items.append((sku, price_cents))

    def apply_discount(self, cents):
        if self._status != "DRAFT":
            raise ValueError("Cannot discount confirmed order")
        if cents < 0 or cents > self.subtotal_cents():
            raise ValueError("Discount exceeds subtotal")
        self._discount_cents = cents

    def subtotal_cents(self):
        return sum(p for _, p in self._items)

    def net_total_cents(self):
        return self.subtotal_cents() - self._discount_cents

    def confirm(self):
        if not self._items:
            raise ValueError("Cannot confirm empty order")
        self._status = "CONFIRMED"

    def items_snapshot(self):
        return tuple(self._items)  # defensive immutable copy


order = RichOrder("O-9")
order.add_item("Mouse", 2000)
order.apply_discount(500)
order.confirm()
print(order._status, len(order.items_snapshot()), order.net_total_cents())  # CONFIRMED 1 1500
# Trade-off: All three invariants are guaranteed structurally; callers cannot corrupt state.
```

```javascript
// Approach 2: Rich Aggregate Root enforcing all invariants atomically
class RichOrder {
    #items = [];
    #discountCents = 0;
    #status = "DRAFT";

    constructor(orderId) { this.orderId = orderId; }

    addItem(sku, priceCents) {
        if (this.#status !== "DRAFT") throw new Error("Cannot edit confirmed order");
        if (priceCents <= 0) throw new Error("Price must be positive");
        this.#items.push(Object.freeze({ sku, priceCents }));
    }

    applyDiscount(cents) {
        if (this.#status !== "DRAFT") throw new Error("Cannot discount confirmed order");
        if (cents < 0 || cents > this.subtotalCents()) throw new Error("Discount exceeds subtotal");
        this.#discountCents = cents;
    }

    subtotalCents() { return this.#items.reduce((s, it) => s + it.priceCents, 0); }
    netTotalCents() { return this.subtotalCents() - this.#discountCents; }

    confirm() {
        if (this.#items.length === 0) throw new Error("Cannot confirm empty order");
        this.#status = "CONFIRMED";
    }

    get status() { return this.#status; }
    itemsSnapshot() { return Object.freeze([...this.#items]); }
}

const order = new RichOrder("O-9");
order.addItem("Mouse", 2000);
order.applyDiscount(500);
order.confirm();
console.log(order.status, order.itemsSnapshot().length, order.netTotalCents());  // CONFIRMED 1 1500
// Trade-off: Private fields + frozen snapshots protect invariants against accidental mutation.
```

> **Interactive animation:** `q-aggregate-vs-anemic`

---

<a id="7-type-driven-design"></a>

## 7. Type-Driven Design: Parse Don't Validate & Unrepresentable Illegal States

### Theory

- **Boundary Rule** `Parse, Don't Validate` <!-- great -->
- **Modeling Rule** `Make Illegal States Unrepresentable` <!-- great -->
- **Anti-Pattern** `Boolean & Nullable Soup` <!-- bad -->
- **Payoff** `Zero Redundant Checks Inside Core` <!-- good -->

Two ideas popularized by Yaron Minsky and Alexis King have reshaped modern low-level design across TypeScript, Rust, Kotlin, Java (`sealed` classes), and Python (`dataclass` + union types): **Make Illegal States Unrepresentable** and **Parse, Don't Validate**. Together, they turn runtime defensive-programming spaghetti into clean, self-verifying domain models.

1. **Boolean and nullable flag soup breeds illegal states.** Consider a `Payment` record with `{ status, paid_at, failure_reason, refund_id }`. Nothing stops code from creating a `FAILED` payment with a non-null `paid_at` and a null `failure_reason`. Every downstream consumer must add paranoid `if` checks because the data shape permits nonsensical combinations.
2. **Make illegal states unrepresentable with tagged state types (Sum Types / ADTs).** Model each mutually exclusive lifecycle state as its own distinct type holding *only* the fields valid in that state:
   - `PendingPayment(amount)`
   - `CapturedPayment(amount, paid_at, receipt_id)`
   - `FailedPayment(amount, reason)`
   - `RefundedPayment(amount, receipt_id, refund_id)`
   Now a `FailedPayment` literally cannot hold a `receipt_id`, and a `CapturedPayment` is guaranteed to have `paid_at`.
3. **Validation forgets; parsing remembers.** A *validator* takes a raw `str`, checks `if "@" in email`, returns `True`, and leaves the value as an untyped `str`. Three functions deeper, the next engineer has no proof that the `str` was checked, so they validate it again (shotgun parsing). A *parser* checks the raw input **once at the system boundary** and transforms it into a refined domain type (`EmailAddress`, `NonEmptyList`, `PositiveCents`).
4. **Core domain functions accept only parsed types.** Once untrusted JSON/HTTP/CLI input is parsed at the boundary, inner domain methods assume validity and stay remarkably clean, fast, and branch-free.

#### Flag Soup vs Tagged State Modeling

```text
Flag Soup (16 combinations; only 4 are legal!)
  Payment { is_paid: bool, is_failed: bool, paid_at: Optional, reason: Optional }

Tagged State Types (4 constructors; 100% legal!)
  Payment = Pending(amount)
          | Captured(amount, paid_at, receipt_id)
          | Failed(amount, reason)
          | Refunded(amount, receipt_id, refund_id)
```

> **Analogy** 🎬
>
> **Picture it — airport security vs checking passports at every boarding gate seat**
>
> Parsing at the boundary is airport security: once you pass the checkpoint, you receive a stamped boarding pass (a refined type). Gate agents and flight attendants don't x-ray your luggage again at every row — possessing the boarding pass *is* the proof.

> **Interactive animation:** `lld-parse-dont-validate`

#### When to Use It & How to Approach Problems with It

1. **Inspect any class with 2+ booleans (`is_loading`, `is_error`, `is_cancelled`) or optional fields that depend on a `status` enum.** Replace them with explicit state classes or tagged unions.
2. **Create smart constructors / `parse()` factory methods** at system edges (API controllers, CLI parsers, file readers) that return either a valid domain object or a structured error.
3. **Keep core domain logic ignorant of raw strings, nulls and wire formats.**

```python
# Parse once at the boundary into refined Value Objects + Tagged States
from dataclasses import dataclass


@dataclass(frozen=True)
class EmailAddress:
    value: str

    @classmethod
    def parse(cls, raw):
        cleaned = str(raw).strip().lower()
        if "@" not in cleaned or "." not in cleaned.split("@")[-1]:
            raise ValueError(f"Invalid email: {raw!r}")
        return cls(cleaned)


@dataclass(frozen=True)
class GuestUser:
    session_id: str


@dataclass(frozen=True)
class VerifiedUser:
    user_id: str
    email: EmailAddress


def send_receipt(user):  # Only VerifiedUser even HAS an email attribute
    if isinstance(user, GuestUser):
        return f"skip:{user.session_id}"
    return f"sent:{user.email.value}"


u = VerifiedUser("u1", EmailAddress.parse("  Alice@Example.COM "))
print(send_receipt(GuestUser("s9")), send_receipt(u))  # skip:s9 sent:alice@example.com
```

- **Strength — Eliminates entire categories of null-pointer and impossible-state bugs.** Reviewers and compilers verify completeness automatically.
- **Weakness — Slight verbosity in dynamic languages.** Even in Python/JS, small frozen dataclasses or tagged objects pay for themselves quickly on core lifecycle entities.

> **Tip**
>
> Whenever you write a comment like `# only non-null when status == SHIPPED`, treat that comment as a flashing alarm bell: split that entity into distinct state types so the invariant is enforced by structure instead of comments.

### Questions

1. Eliminating Illegal States in an Async Connection / Request Lifecycle **Tagged States vs Flag Soup**

```text
Scenario: Model a remote fetch / payment job that moves through IDLE, IN_FLIGHT,
SUCCEEDED (has data), or FAILED (has error).
Compare a nullable boolean-flag object against tagged state variants.
```

#### 1. Nullable Boolean Flags (Illegal States Possible) **Defensively Checked Everywhere**

Callers can easily set `error = "timeout"` while forgetting to clear `is_loading = True` or stale `data`, creating contradictory states.

```python
# Approach 1: Nullable flag soup allows contradictory states (loading AND failed AND data)
class FlagJob:
    def __init__(self):
        self.loading = False
        self.data = None
        self.error = None


job = FlagJob()
job.loading = True
job.data = {"tx": 1}
job.error = "timeout"  # Contradictory state silently permitted!
print(job.loading, job.data is not None, job.error)  # True True timeout
# Trade-off: Every consumer must guess precedence between loading, data, and error.
```

```javascript
// Approach 1: Nullable flag soup allows contradictory states
const job = { loading: true, data: { tx: 1 }, error: "timeout" };
console.log(job.loading, job.data !== null, job.error);  // true true timeout
// Trade-off: Impossible combinations sneak into UI/services whenever one field is forgotten.
```

#### 2. Tagged State Variants with Boundary Parser (Optimal) **100% Legal States**

Each variant carries *only* the fields valid for that state, and `render_status` handles every variant cleanly with zero null ambiguity.

```python
# Approach 2: Mutually exclusive tagged states (illegal combinations unrepresentable)
from dataclasses import dataclass


@dataclass(frozen=True)
class Idle:
    pass


@dataclass(frozen=True)
class InFlight:
    attempt: int


@dataclass(frozen=True)
class Succeeded:
    receipt_id: str


@dataclass(frozen=True)
class Failed:
    reason: str


def describe(state):
    if isinstance(state, Idle):
        return "ready"
    if isinstance(state, InFlight):
        return f"running#{state.attempt}"
    if isinstance(state, Succeeded):
        return f"ok:{state.receipt_id}"
    if isinstance(state, Failed):
        return f"err:{state.reason}"
    raise TypeError(f"Unknown state: {state!r}")


states = [Idle(), InFlight(1), Succeeded("RX-77"), Failed("timeout")]
print([describe(s) for s in states])  # ['ready', 'running#1', 'ok:RX-77', 'err:timeout']
# Trade-off: Zero stale-field bugs; switching states replaces the whole immutable state object.
```

```javascript
// Approach 2: Mutually exclusive discriminated union states
const Idle = () => Object.freeze({ kind: "IDLE" });
const InFlight = (attempt) => Object.freeze({ kind: "IN_FLIGHT", attempt });
const Succeeded = (receiptId) => Object.freeze({ kind: "SUCCEEDED", receiptId });
const Failed = (reason) => Object.freeze({ kind: "FAILED", reason });

function describe(state) {
    switch (state.kind) {
        case "IDLE": return "ready";
        case "IN_FLIGHT": return `running#${state.attempt}`;
        case "SUCCEEDED": return `ok:${state.receiptId}`;
        case "FAILED": return `err:${state.reason}`;
        default: throw new Error(`Unknown state: ${state.kind}`);
    }
}

const states = [Idle(), InFlight(1), Succeeded("RX-77"), Failed("timeout")];
console.log(states.map(describe).join(", "));  // ready, running#1, ok:RX-77, err:timeout
// Trade-off: Discriminated `kind` guarantees only valid fields exist per state.
```

> **Interactive animation:** `q-illegal-states-adt`

---

<a id="8-contracts-and-solid"></a>

## 8. Design by Contract & SOLID Principles in Practice

### Theory

- **Correctness** `Design by Contract (Meyer)` <!-- great -->
- **Structure** `SOLID (Martin)` <!-- great -->
- **Coupling Guard** `Law of Demeter` <!-- good -->
- **Pragmatism** `KISS + YAGNI + DRY` <!-- good -->

SOLID principles are often recited as vague slogans. Pairing Robert Martin's **SOLID** with Bertrand Meyer's **Design by Contract (DbC)** turns those slogans into sharp, verifiable engineering rules — especially for the Liskov Substitution Principle, which is mathematically *defined* by contracts.

1. **Design by Contract (Meyer) defines three mutual obligations between caller and supplier:**
   - **Preconditions (`requires`)**: what the caller must satisfy before calling (e.g., `amount > 0`).
   - **Postconditions (`ensures`)**: what the method guarantees upon return (e.g., `balance == old_balance + amount`).
   - **Class Invariants**: what holds true before and after every public method (e.g., `balance >= -overdraft_limit`).
2. **S — Single Responsibility Principle (SRP).** A module should have *one reason to change* (one actor/stakeholder driving its rules). Test it via DbC: if a class mixes unrelated invariants (e.g., payroll tax rules AND HTML table rendering), split it.
3. **O — Open/Closed Principle (OCP).** Open for extension, closed for modification. Add new behaviors by plugging in a new implementation behind a stable interface (e.g., `DiscountStrategy`), not by editing an ever-growing `if/elif` chain.
4. **L — Liskov Substitution Principle (LSP) via DbC rules.** A subtype `Sub` is safely substitutable for `Base` if and only if:
   - **Preconditions are NOT strengthened** (`Sub` must accept every valid input `Base` accepts).
   - **Postconditions are NOT weakened** (`Sub` must deliver at least everything `Base` promised).
   - **Invariants are preserved** (`Sub` never breaks a `Base` invariant — this is why mutable `Square extends Rectangle` violates LSP: calling `set_width(5)` breaks the postcondition that `height` stays unchanged!).
5. **I — Interface Segregation Principle (ISP).** Keep interfaces small and role-focused (`ReadableStore`, `WritableStore`) so clients aren't forced to implement stub methods raising `NotImplementedError`.
6. **D — Dependency Inversion Principle (DIP).** High-level business policies must not import low-level concrete drivers (PostgreSQL, Stripe SDK); both depend on a narrow abstraction owned by the domain.
7. **Law of Demeter, KISS, YAGNI & DRY.** Talk only to immediate collaborators (avoid train wrecks like `order.get_customer().get_wallet().get_bank().charge()`), build only the extensibility justified by real requirements (YAGNI), and remember DRY means **don't duplicate knowledge**, not "merge two unrelated pieces of code that happen to look similar today."

#### How DbC + SOLID Lock Together

```text
  SRP  ──► Each class owns ONE coherent set of invariants
  OCP  ──► Extend via new implementations of stable contracts
  LSP  ──► Subtypes NEVER strengthen preconditions or weaken postconditions
  ISP  ──► Split fat contracts so no subtype throws UnsupportedOperation
  DIP  ──► Domain defines the contract; infrastructure implements it
```

> **Analogy** 🎬
>
> **Picture it — a standard electrical wall outlet**
>
> The outlet specifies a strict contract: 120V/230V AC, 50/60Hz, standard prongs (DIP + ISP). Any toaster, lamp, or laptop charger can plug in without rewiring the wall (OCP). If a "smart" outlet secretly drops to 5V or refuses three-prong plugs, it violates the contract (LSP).

> **Interactive animation:** `lld-solid-dbc`

#### When to Use It & How to Approach Problems with It

1. **Spot LSP violations fast:** any subclass throwing `NotImplementedError`, silently ignoring a method call, or requiring `isinstance(x, SpecialSub)` in callers is breaking LSP.
2. **Apply ISP whenever a mock in tests needs 8 stub methods** just to test 1 read operation.
3. **Respect YAGNI:** do NOT create `IUserService` + `UserServiceImpl` when there is only one implementation and zero axis of variation. Introduce interfaces at *real* boundaries (I/O ports, swappable policies, external providers).

```python
# LSP violation fix: separate ReadOnlyStorage from MutableStorage (ISP + LSP)
class ReadOnlyStore:
    def __init__(self, initial):
        self._data = dict(initial)

    def get(self, key):
        return self._data.get(key)


class WritableStore(ReadOnlyStore):
    def put(self, key, value):
        self._data[key] = value


def read_setting(store, key):  # Depends only on the minimal ReadOnlyStore contract
    return store.get(key)


ro = ReadOnlyStore({"theme": "dark"})
rw = WritableStore({"theme": "light"})
rw.put("theme", "midnight")
print(read_setting(ro, "theme"), read_setting(rw, "theme"))  # dark midnight
```

- **Strength — Prevents brittle hierarchies and cascading edits.** Contracts make substitution safe without reading every subclass implementation.
- **Weakness — Blindly applying SOLID causes over-abstraction.** Balance SOLID against Ousterhout's Deep Modules and YAGNI.

> **Interview**
>
> If asked for a real-world LSP violation beyond `Square/Rectangle`, cite **a `ReadOnlyFile` subclassing `File` and throwing `UnsupportedOperationError` on `write()`**, or a `FreeShippingPromo` throwing an error for orders under \$50 when `PromoPolicy` promises to accept any non-negative subtotal.

### Questions

1. Fixing an LSP + ISP Violation in a Payment Processor Hierarchy **DbC Contract Conformance**

```text
Scenario: A base `PaymentMethod` exposes `authorize(amount)`, `capture(tx_id)`, and
`refund(tx_id)`. Now product adds `GiftCard` (supports authorize & capture, CANNOT refund)
and `CashOnDelivery` (cannot pre-authorize online).
Contrast a broken single-interface hierarchy against segregated, LSP-safe contracts.
```

#### 1. Fat Interface with Unsupported Overrides (LSP & ISP Violation) **Runtime Surprises**

Forcing every payment method to implement `refund()` causes callers holding a `PaymentMethod` reference to crash at runtime when a `GiftCard` is passed in.

```python
# Approach 1: Fat base class forces subclasses to break contracts with NotImplementedError
class FatPaymentMethod:
    def charge(self, amount): raise NotImplementedError
    def refund(self, tx_id): raise NotImplementedError


class CreditCard(FatPaymentMethod):
    def charge(self, amount): return f"cc_charged:{amount}"
    def refund(self, tx_id): return f"cc_refunded:{tx_id}"


class GiftCard(FatPaymentMethod):
    def charge(self, amount): return f"gc_charged:{amount}"
    def refund(self, tx_id): raise RuntimeError("GiftCard does not support refunds")


for pm in [CreditCard(), GiftCard()]:
    try:
        print(pm.charge(500), "|", pm.refund("TX-1"))
    except RuntimeError as e:
        print(pm.charge(500), "|", e)
# cc_charged:500 | cc_refunded:TX-1
# gc_charged:500 | GiftCard does not support refunds
# Trade-off: Breaks LSP; callers cannot trust refund() without isinstance checks.
```

```javascript
// Approach 1: Fat base class forces subclasses to throw unsupported errors
class CreditCard {
    charge(amount) { return `cc_charged:${amount}`; }
    refund(txId) { return `cc_refunded:${txId}`; }
}
class GiftCard {
    charge(amount) { return `gc_charged:${amount}`; }
    refund() { throw new Error("GiftCard does not support refunds"); }
}

for (const pm of [new CreditCard(), new GiftCard()]) {
    try {
        console.log(`${pm.charge(500)} | ${pm.refund("TX-1")}`);
    } catch (e) {
        console.log(`${pm.charge(500)} | ${e.message}`);
    }
}
// cc_charged:500 | cc_refunded:TX-1
// gc_charged:500 | GiftCard does not support refunds
// Trade-off: Violates LSP and ISP; refund flows crash unexpectedly on GiftCard.
```

#### 2. Role-Segregated Capabilities (`Chargeable` + `Refundable`) (Optimal) **LSP-Safe · Explicit**

Split the fat contract into narrow capabilities. Checkout requires only `Chargeable`; the Refund service requires `Refundable`. Every implementation strictly honors 100% of every contract it implements.

```python
# Approach 2: Segregated capability contracts (ISP + LSP compliant)
from typing import Protocol, runtime_checkable


@runtime_checkable
class Chargeable(Protocol):
    def charge(self, amount_cents: int) -> str: ...


@runtime_checkable
class Refundable(Protocol):
    def refund(self, tx_id: str) -> str: ...


class CreditCardGateway:
    def charge(self, amount_cents: int) -> str:
        return f"cc_charged:{amount_cents}"

    def refund(self, tx_id: str) -> str:
        return f"cc_refunded:{tx_id}"


class GiftCardGateway:
    def charge(self, amount_cents: int) -> str:
        return f"gc_charged:{amount_cents}"


def process_refund(gateway: Refundable, tx_id: str) -> str:
    return gateway.refund(tx_id)


cc, gc = CreditCardGateway(), GiftCardGateway()
print(cc.charge(500), gc.charge(500))  # cc_charged:500 gc_charged:500
print(isinstance(cc, Refundable), isinstance(gc, Refundable), process_refund(cc, "TX-1"))  # True False cc_refunded:TX-1
# Trade-off: Zero NotImplementedError stubs; GiftCard cannot even be passed to process_refund.
```

```javascript
// Approach 2: Segregated capability contracts (ISP + LSP compliant)
class CreditCardGateway {
    charge(amount) { return `cc_charged:${amount}`; }
    refund(txId) { return `cc_refunded:${txId}`; }
}

class GiftCardGateway {
    charge(amount) { return `gc_charged:${amount}`; }
}

const isRefundable = (gw) => typeof gw.refund === "function";

const cc = new CreditCardGateway();
const gc = new GiftCardGateway();
console.log(cc.charge(500), gc.charge(500));  // cc_charged:500 gc_charged:500
console.log(isRefundable(cc), isRefundable(gc), cc.refund("TX-1"));  // true false cc_refunded:TX-1
// Trade-off: Callers depend only on the exact capability they invoke; no broken overrides.
```

> **Interactive animation:** `q-lsp-payment-segregation`

---

<a id="9-api-and-error-design"></a>

## 9. Designing Clean APIs, Error Contracts & Defining Errors Out of Existence

### Theory

- **Golden Rule (Bloch)** `Public APIs Are Forever` <!-- bad -->
- **Reality Check** `Hyrum's Law` <!-- ok -->
- **Error Strategy** `Define Errors Out of Existence` <!-- great -->
- **Caller Ergonomics** `Hard to Misuse` <!-- great -->

Every class, interface and package you design *is* an API for your teammates and your future self. Combining Joshua Bloch's *"How to Design a Good API"*, John Ousterhout's *"Define Errors Out of Existence"*, and Titus Winters's **Hyrum's Law** gives us a sharp playbook for designing interfaces that stay clean for years.

1. **Hyrum's Law:** *"With a sufficient number of users of an API, it does not matter what you promise in the contract: all observable behaviors of your system will be depended on by somebody."* Return order, error message text, subtle timing, and null semantics all become de-facto contracts. Therefore: **minimize public surface area aggressively.** When in doubt, leave it private — you can always expose a method later, but removing one breaks callers.
2. **Make APIs easy to use and hard to misuse (Bloch).**
   - Keep parameter lists short (≤ 3–4 args); never accept consecutive parameters of the same type like `transfer(str, str, int, int)` where callers easily swap `from_id` and `to_id` or `amount` and `fee` — use named parameter objects or distinct Value Objects.
   - Return empty collections (`[]`), never `null`/`None`, for multi-item queries so callers skip boilerplate null checks.
   - Minimize mutability and make defensive copies of mutable inputs/outputs.
3. **Define errors out of existence whenever semantics allow (Ousterhout).** Every exception forces callers to add branches and error-recovery code. Where possible, make edge cases have clean, natural behavior:
   - `delete(key)` on an absent key is a safe idempotent no-op (the postcondition *"key is absent"* already holds!).
   - `substring(s, start, end)` clamping out-of-range indices (like Python slicing `s[start:end]`) removes hundreds of bounds checks.
4. **When an error truly matters, fail fast with typed, actionable contracts — never silently corrupt state.** Distinguish two error classes cleanly:
   - **Domain / Expected Outcomes** (insufficient funds, seat already locked, rate limit exceeded): return a structured `Result` object or raise a specific domain exception (`InsufficientFundsError(available, requested)`) carrying structured data callers can act on.
   - **Programmer / Contract Bugs** (null ID, negative quantity, corrupted invariant): fail fast immediately at the boundary.

#### Error Handling Decision Matrix (Numbered Rules)

1. **Can the edge case have a clean, lossless natural meaning?** (e.g., `remove(absent_item)`, `cancel(already_cancelled)` idempotently, empty list for no search matches) → **Define the error out of existence.**
2. **Is it an expected business rejection the caller must branch on?** (e.g., `SeatAlreadyTaken`, `CardDeclined`) → **Return a typed `Result(ok, value, error_code)` or raise a specific domain exception.**
3. **Is it a bug or violated precondition?** (e.g., `limit <= 0`, `currency is None`) → **Fail fast immediately** so bugs never propagate silently.

```text
  API Surface Checklist (Bloch + Ousterhout + Hyrum)
  1. Smallest possible public surface (hide internal fields/helpers)
  2. Distinct types / options object instead of positional (str, str, bool, bool)
  3. Empty collection [] instead of None/null
  4. Define trivial edge errors out of existence; fail fast on invariant breaks
  5. Consistent naming ("the API is a little language": get/find/try_*)
```

> **Analogy** 🎬
>
> **Picture it — a USB-C plug vs a 40-pin ribbon cable**
>
> A ribbon cable lets you plug it in upside-down and fry the motherboard (easy to misuse). USB-C is symmetrical (defined upside-down errors out of existence) and physically rejects incompatible plugs (fail-fast). Great class APIs feel like USB-C.

> **Interactive animation:** `lld-api-error-design`

#### When to Use It & How to Approach Problems with It

1. **Name lookup methods consistently to signal null/error behavior:** `find_by_id(id) -> Optional[T]` (absence is normal), `get_by_id(id) -> T` (raises `NotFoundError`), `list_by_user(uid) -> list[T]` (always returns a list, possibly `[]`).
2. **Avoid boolean trap arguments** like `cache.put(k, v, True, False)`. Use explicit keyword arguments or enum options (`overwrite=True`, `eviction=EvictionPolicy.LRU`).

```python
# Clean API: idempotent delete (error defined out of existence) + structured Result for domain rejection
from dataclasses import dataclass


@dataclass(frozen=True)
class Result:
    ok: bool
    value: object = None
    error: str = ""


class TagRegistry:
    def __init__(self):
        self._tags = {}  # item_id -> set[str]

    def add_tag(self, item_id, tag):
        clean = tag.strip().lower()
        if not clean:
            return Result(False, error="EMPTY_TAG")
        self._tags.setdefault(item_id, set()).add(clean)
        return Result(True, value=clean)

    def remove_tag(self, item_id, tag):
        # Defined out of existence: removing a missing tag leaves postcondition satisfied
        self._tags.get(item_id, set()).discard(tag.strip().lower())

    def list_tags(self, item_id):
        # Always returns a sorted deterministic list (never None, never arbitrary set order!)
        return sorted(self._tags.get(item_id, ()))


reg = TagRegistry()
print(reg.add_tag("i1", "  Urgent ").ok, reg.add_tag("i1", "   ").error)  # True EMPTY_TAG
reg.remove_tag("i1", "nonexistent")  # no exception
print(reg.list_tags("i1"), reg.list_tags("unknown"))  # ['urgent'] []
```

- **Strength — Callers write linear, bug-free code with minimal boilerplate.** Deterministic return ordering also prevents Hyrum's Law surprises.
- **Weakness — Over-suppressing real errors hides bugs.** Never swallow payment failures or corrupted state as silent no-ops.

> **Warning**
>
> Never return unordered hash-set iteration order from a public API if callers might snapshot or paginate it. Hyrum's Law guarantees someone will rely on that order — sort explicitly or document and test non-ordering.

### Questions

1. Redesigning a Misuse-Prone Transfer API **Hard to Misuse + Typed Result**

```text
Scenario: A legacy wallet API exposes `transfer(a, b, amt, flag)` where callers frequently
swap `a`/`b`, pass negative `amt`, or misremember whether `flag=True` means allow_overdraft
or dry_run, and the method returns `None` on failure!
Compare the misuse-prone API against an ergonomic, contract-safe API.
```

#### 1. Positional Primitive API Returning Ambiguous `None` (Anti-Pattern) **Easy to Misuse**

Swapping two string IDs or passing `True` for the wrong flag compiles/runs without complaint, and returning `None` hides *why* the transfer failed.

```python
# Approach 1: Misuse-prone positional primitives and ambiguous None returns
def transfer_legacy(balances, a, b, amt, flag=False):
    if amt <= 0:
        return None
    if not flag and balances.get(a, 0) < amt:
        return None
    balances[a] = balances.get(a, 0) - amt
    balances[b] = balances.get(b, 0) + amt
    return balances[a]


bals = {"alice": 100, "bob": 50}
print(transfer_legacy(bals, "alice", "bob", 200, False))  # None
print(transfer_legacy(bals, "alice", "bob", -10, False))  # None
# Trade-off: Callers cannot distinguish insufficient funds from invalid input, and `flag` is obscure.
```

```javascript
// Approach 1: Misuse-prone positional primitives and ambiguous null returns
function transferLegacy(balances, a, b, amt, flag = false) {
    if (amt <= 0) return null;
    if (!flag && (balances[a] ?? 0) < amt) return null;
    balances[a] = (balances[a] ?? 0) - amt;
    balances[b] = (balances[b] ?? 0) + amt;
    return balances[a];
}

const bals = { alice: 100, bob: 50 };
console.log(transferLegacy(bals, "alice", "bob", 200, false));  // null
console.log(transferLegacy(bals, "alice", "bob", -10, false));  // null
// Trade-off: Opaque boolean flag and indistinguishable null failures.
```

#### 2. Named Request Object + Fail-Fast Preconditions + Typed Result (Optimal) **Self-Documenting**

Use an explicit `TransferRequest` with named fields, fail fast on programmer errors (negative amount / self-transfer), and return a structured `TransferResult` for expected domain rejections (`INSUFFICIENT_FUNDS`).

```python
# Approach 2: Explicit request contract, fail-fast bugs, typed Result for business rejections
from dataclasses import dataclass


@dataclass(frozen=True)
class TransferRequest:
    from_account: str
    to_account: str
    amount_cents: int
    allow_overdraft: bool = False


@dataclass(frozen=True)
class TransferResult:
    ok: bool
    new_sender_balance: int = 0
    error_code: str = ""


class WalletLedger:
    def __init__(self, balances):
        self._balances = dict(balances)

    def transfer(self, req: TransferRequest) -> TransferResult:
        # Fail fast on programmer / contract errors
        if req.amount_cents <= 0:
            raise ValueError("amount_cents must be positive")
        if req.from_account == req.to_account:
            return TransferResult(ok=True, new_sender_balance=self._balances.get(req.from_account, 0))
        bal = self._balances.get(req.from_account, 0)
        if not req.allow_overdraft and bal < req.amount_cents:
            return TransferResult(ok=False, new_sender_balance=bal, error_code="INSUFFICIENT_FUNDS")
        self._balances[req.from_account] = bal - req.amount_cents
        self._balances[req.to_account] = self._balances.get(req.to_account, 0) + req.amount_cents
        return TransferResult(ok=True, new_sender_balance=self._balances[req.from_account])


ledger = WalletLedger({"alice": 100, "bob": 50})
r1 = ledger.transfer(TransferRequest(from_account="alice", to_account="bob", amount_cents=200))
r2 = ledger.transfer(TransferRequest(from_account="alice", to_account="bob", amount_cents=40))
print(r1.ok, r1.error_code, "|", r2.ok, r2.new_sender_balance)  # False INSUFFICIENT_FUNDS | True 60
# Trade-off: Impossible to confuse arguments; self-transfer is a clean no-op; domain failure is structured.
```

```javascript
// Approach 2: Named options contract, fail-fast preconditions, typed result object
class WalletLedger {
    constructor(balances) { this.balances = { ...balances }; }

    transfer({ fromAccount, toAccount, amountCents, allowOverdraft = false }) {
        if (amountCents <= 0) throw new Error("amountCents must be positive");
        if (fromAccount === toAccount) {
            return { ok: true, newSenderBalance: this.balances[fromAccount] ?? 0, errorCode: "" };
        }
        const bal = this.balances[fromAccount] ?? 0;
        if (!allowOverdraft && bal < amountCents) {
            return { ok: false, newSenderBalance: bal, errorCode: "INSUFFICIENT_FUNDS" };
        }
        this.balances[fromAccount] = bal - amountCents;
        this.balances[toAccount] = (this.balances[toAccount] ?? 0) + amountCents;
        return { ok: true, newSenderBalance: this.balances[fromAccount], errorCode: "" };
    }
}

const ledger = new WalletLedger({ alice: 100, bob: 50 });
const r1 = ledger.transfer({ fromAccount: "alice", toAccount: "bob", amountCents: 200 });
const r2 = ledger.transfer({ fromAccount: "alice", toAccount: "bob", amountCents: 40 });
console.log(`${r1.ok} ${r1.errorCode} | ${r2.ok} ${r2.newSenderBalance}`);  // false INSUFFICIENT_FUNDS | true 60
// Trade-off: Self-documenting call sites and explicit error codes instead of silent nulls.
```

> **Interactive animation:** `q-api-transfer-redesign`

---

<a id="10-boundaries-and-storage"></a>

## 10. Architecture Inside a Service: Hexagonal Boundaries, Functional Core & Storage Mapping

### Theory

- **Architecture** `Hexagonal (Ports & Adapters)` <!-- great -->
- **Execution Model** `Functional Core, Imperative Shell` <!-- great -->
- **Rule** `Dependencies Point Inward` <!-- great -->
- **Scale Bridge** `Domain Model != DB Schema` <!-- ok -->

Even a brilliant set of domain classes rots quickly if SQL queries, HTTP status codes and Stripe SDK calls get tangled directly into business methods. Three complementary ideas — Martin Fowler's **Transaction Script vs Domain Model**, Alistair Cockburn's **Hexagonal Architecture (Ports & Adapters)**, and Gary Bernhardt's **Functional Core, Imperative Shell** — keep internal service architecture clean, fast to test, and easy to migrate.

1. **Transaction Script vs Domain Model (Fowler).** A *Transaction Script* is a single procedural function per endpoint (`handle_create_user`) — great for simple CRUD with zero complex invariants. A *Domain Model* places rules inside cohesive entities/aggregates — essential once lifecycles, policies, and cross-field invariants appear. Pick the right weight for the module; don't force heavy DDD on a static settings endpoint.
2. **Hexagonal Architecture (Ports & Adapters — Cockburn).** Draw a hard boundary around your core business logic:
   - **Driving (Inbound) Adapters** (HTTP controllers, CLI runners, message consumers) translate external input into domain commands.
   - **Driven (Outbound) Ports** are narrow interfaces owned by the core (`OrderRepository`, `PaymentGateway`, `Clock`).
   - **Driven Adapters** (PostgreSQL repo, In-Memory fake repo, Stripe HTTP client) implement those ports on the outside. **All source-code dependencies point inward** toward the core.
3. **Functional Core, Imperative Shell (Bernhardt).** Push I/O to the outer shell:
   - The **Imperative Shell** loads data from repositories/network, calls the pure core, then persists the resulting state changes and emits events.
   - The **Functional Core** makes decisions using pure in-memory inputs and returns new states/decisions/events with zero I/O — making unit tests instantaneous and rock-solid.
4. **Separate domain models from storage schemas & in-memory indexes.** Your domain `Reservation` object should not inherit ORM base classes or leak SQL join shapes. In memory (and in LLD interviews), repositories encapsulate secondary indexes (`by_id`, `by_user_id`, `by_room_intervals`) behind one clean interface so you can swap `dict` for PostgreSQL or Redis without touching domain code.

#### Inside a Clean Service (Hexagonal + Functional Core)

```text
  [HTTP / CLI Adapter] ──► (Driving Port: BookingService / Imperative Shell)
                                  │
                     loads state  │  passes pure data
                                  ▼
                         ┌─────────────────┐
                         │ Functional Core │  ◄── Pure domain rules, invariants,
                         │ (Domain Models) │      pricing, state transitions (0 I/O)
                         └─────────────────┘
                                  │
                  returns new state + events
                                  ▼
           (Driven Ports: Repository, PaymentGateway, Clock)
                    ▲                          ▲
       [InMemoryRepo (Tests)]         [PostgresRepo (Prod)]
```

> **Analogy** 🎬
>
> **Picture it — a chess engine vs the physical board & clock**
>
> The chess engine (Functional Core) takes a board position and returns the best legal move. Whether those moves come from a wooden electronic board, a web browser, or an automated test harness (Adapters), the core rules never change and never know what socket or screen exists outside.

> **Interactive animation:** `lld-hexagonal-core-shell`

#### When to Use It & How to Approach Problems with It

1. **Always put storage behind a Repository interface** (`save`, `find_by_id`, `find_by_...`) even in single-file machine coding — it cleanly isolates secondary indexes from domain rules.
2. **Never pass raw HTTP request objects or DB cursors into domain methods.** Parse into domain types in the adapter first.
3. **Keep pure decision functions separate from side-effect execution** (e.g., compute the refund amount & new state purely; then charge/refund via the gateway port in the shell).

```python
# Functional Core (pure policy) + Imperative Shell (orchestrates Repository & Gateway ports)
from dataclasses import dataclass


@dataclass(frozen=True)
class RefundDecision:
    approved: bool
    refund_cents: int
    reason: str


# Functional Core: 100% pure, zero I/O, instant to test
def evaluate_refund(paid_cents, hours_since_purchase):
    if hours_since_purchase <= 24:
        return RefundDecision(True, paid_cents, "FULL_24H_WINDOW")
    if hours_since_purchase <= 72:
        return RefundDecision(True, paid_cents // 2, "PARTIAL_72H_WINDOW")
    return RefundDecision(False, 0, "WINDOW_EXPIRED")


# Imperative Shell: coordinates Ports (repo + gateway) around the pure core
class RefundApplicationService:
    def __init__(self, order_repo, payment_gateway, clock):
        self._repo = order_repo
        self._gateway = payment_gateway
        self._clock = clock

    def request_refund(self, order_id):
        order = self._repo.get(order_id)
        decision = evaluate_refund(order["paid_cents"], self._clock() - order["purchased_hr"])
        if decision.approved:
            self._gateway.refund(order_id, decision.refund_cents)
            order["refunded"] = decision.refund_cents
            self._repo.save(order_id, order)
        return decision


repo = {"O1": {"paid_cents": 4000, "purchased_hr": 10, "refunded": 0}}
sent = []
class InMemoryRepo:
    def get(self, oid): return repo[oid]
    def save(self, oid, data): repo[oid] = data
class FakeGateway:
    def refund(self, oid, cents): sent.append((oid, cents))

svc = RefundApplicationService(InMemoryRepo(), FakeGateway(), clock=lambda: 40)
dec = svc.request_refund("O1")
print(dec.approved, dec.refund_cents, dec.reason, sent)  # True 2000 PARTIAL_72H_WINDOW [('O1', 2000)]
```

- **Strength — Instantaneous tests and painless infrastructure swaps.** Replacing in-memory dicts with SQL or switching payment vendors touches only outer adapters.
- **Weakness — Extra mapping boilerplate for tiny CRUD.** Use a lightweight Transaction Script when there are no real domain rules to isolate.

> **Tip**
>
> A great sanity check in any LLD design: **Can you test 90% of your business rules without starting a database, HTTP server, or sleeping on a real clock?** If yes, your Hexagonal + Functional Core boundaries are healthy.

### Questions

1. Decoupling a Tightly Coupled In-Memory Repository & Secondary Index **Ports & Adapters**

```text
Scenario: A `LibraryService` directly embeds three dicts (`books`, `by_author`, `by_isbn`)
inside its business logic methods, making it impossible to swap storage or test queries cleanly.
Compare embedded storage maps against a `BookRepository` port encapsulating secondary indexes.
```

#### 1. Business Logic Tangled with Storage Indexes (Coupled Baseline) **Mixed Concerns**

Every service method manually maintains multiple hash maps; forgetting to update `by_author` on removal silently corrupts search results.

```python
# Approach 1: Storage indexes directly mutated inside service logic
class CoupledLibrary:
    def __init__(self):
        self.books = {}
        self.by_author = {}

    def add_book(self, isbn, title, author):
        self.books[isbn] = {"isbn": isbn, "title": title, "author": author, "borrowed": False}
        self.by_author.setdefault(author, []).append(isbn)

    def borrow(self, isbn):
        if self.books[isbn]["borrowed"]:
            return False
        self.books[isbn]["borrowed"] = True
        return True


lib = CoupledLibrary()
lib.add_book("111", "DDIA", "Kleppmann")
print(lib.borrow("111"), lib.borrow("111"))  # True False
# Trade-off: Persistence indexes and lending rules live in the same class; cannot swap DB cleanly.
```

```javascript
// Approach 1: Storage indexes directly mutated inside service logic
class CoupledLibrary {
    constructor() { this.books = new Map(); this.byAuthor = new Map(); }
    addBook(isbn, title, author) {
        this.books.set(isbn, { isbn, title, author, borrowed: false });
        if (!this.byAuthor.has(author)) this.byAuthor.set(author, []);
        this.byAuthor.get(author).push(isbn);
    }
    borrow(isbn) {
        const b = this.books.get(isbn);
        if (!b || b.borrowed) return false;
        b.borrowed = true;
        return true;
    }
}

const lib = new CoupledLibrary();
lib.addBook("111", "DDIA", "Kleppmann");
console.log(lib.borrow("111"), lib.borrow("111"));  // true false
// Trade-off: Storage indexing and domain state transitions are fused together.
```

#### 2. Domain Aggregate + Driven `BookRepository` Port (Optimal) **Clean Hexagonal Boundary**

`Book` enforces lending state invariants; `InMemoryBookRepository` hides secondary indexes behind a narrow port; `LendingService` orchestrates them cleanly.

```python
# Approach 2: Clean separation - Book (domain), BookRepository (driven port), LendingService (shell)
class Book:
    def __init__(self, isbn, title, author):
        self.isbn = isbn
        self.title = title
        self.author = author
        self._borrowed = False

    def checkout(self):
        if self._borrowed:
            raise ValueError(f"Book {self.isbn} already borrowed")
        self._borrowed = True


class InMemoryBookRepository:
    def __init__(self):
        self._by_isbn = {}
        self._by_author = {}

    def save(self, book):
        self._by_isbn[book.isbn] = book
        self._by_author.setdefault(book.author, set()).add(book.isbn)

    def get(self, isbn):
        if isbn not in self._by_isbn:
            raise KeyError(f"Unknown ISBN: {isbn}")
        return self._by_isbn[isbn]

    def find_by_author(self, author):
        return [self._by_isbn[i] for i in sorted(self._by_author.get(author, ()))]


class LendingService:
    def __init__(self, book_repo):
        self._repo = book_repo

    def checkout_book(self, isbn):
        book = self._repo.get(isbn)
        book.checkout()
        self._repo.save(book)
        return book.title


repo = InMemoryBookRepository()
repo.save(Book("111", "DDIA", "Kleppmann"))
svc = LendingService(repo)
print(svc.checkout_book("111"), len(repo.find_by_author("Kleppmann")))  # DDIA 1
# Trade-off: Swapping InMemoryBookRepository for PostgresBookRepository touches 0 lines of Book or LendingService.
```

```javascript
// Approach 2: Clean Hexagonal boundary (Book domain + Repository port + Service shell)
class Book {
    constructor(isbn, title, author) {
        this.isbn = isbn;
        this.title = title;
        this.author = author;
        this.borrowed = false;
    }

    checkout() {
        if (this.borrowed) throw new Error(`Book ${this.isbn} already borrowed`);
        this.borrowed = true;
    }
}

class InMemoryBookRepository {
    constructor() { this.byIsbn = new Map(); this.byAuthor = new Map(); }

    save(book) {
        this.byIsbn.set(book.isbn, book);
        if (!this.byAuthor.has(book.author)) this.byAuthor.set(book.author, new Set());
        this.byAuthor.get(book.author).add(book.isbn);
    }

    get(isbn) {
        const b = this.byIsbn.get(isbn);
        if (!b) throw new Error(`Unknown ISBN: ${isbn}`);
        return b;
    }

    findByAuthor(author) {
        return [...(this.byAuthor.get(author) ?? [])].sort().map((i) => this.byIsbn.get(i));
    }
}

class LendingService {
    constructor(bookRepo) { this.repo = bookRepo; }
    checkoutBook(isbn) {
        const book = this.repo.get(isbn);
        book.checkout();
        this.repo.save(book);
        return book.title;
    }
}

const repo = new InMemoryBookRepository();
repo.save(new Book("111", "DDIA", "Kleppmann"));
const svc = new LendingService(repo);
console.log(svc.checkoutBook("111"), repo.findByAuthor("Kleppmann").length);  // DDIA 1
// Trade-off: Secondary index maintenance lives strictly inside the repository adapter.
```

> **Interactive animation:** `q-hexagonal-library-repo`

<a id="unit-3"></a>

## Unit 3 — Pragmatic Patterns, Starter Systems & Basic Recap

Applying the highest-leverage design patterns only where real variation exists, then putting every Basic principle to work across three complete end-to-end systems — Vending Machine, Parking Lot, and an extensible Board Game Engine — before locking in the Basic Recap.

---

<a id="11-applying-core-patterns"></a>

## 11. Applying Core Patterns Without Over-Engineering

### Theory

- **Rule of Three** `Wait Until Real Variation Appears` <!-- great -->
- **Big 6 in LLD** `Strategy, State, Factory, Observer, Decorator, Command` <!-- great -->
- **Core Purpose** `Protected Variations (GRASP)` <!-- good -->
- **Anti-Pattern** `Pattern-First Resume-Driven Design` <!-- bad -->

Design patterns are **not** a checklist to cram into every problem. In real LLD, a pattern earns its keep only when it isolates a genuine axis of variation or complexity. Reaching for a `FactoryBuilderVisitorProxy` when a plain function suffices violates Ousterhout's Deep Modules and creates pure shallow-class noise.

1. **Strategy — Swappable algorithms & business policies.** Use whenever *one* operation has multiple interchangeable rules (parking fee calculation, spot allocation, eviction policy, surge pricing, discount calculation). In Python/JS, a Strategy can be a tiny class *or* a plain function!
2. **State — Explicit object lifecycles.** Use whenever an entity behaves differently across 3+ lifecycle stages (`IDLE`, `HAS_MONEY`, `DISPENSING`) and illegal transitions must be rejected cleanly without a 200-line `if/elif` matrix.
3. **Factory / Registry — Decoupling creation from selection.** Use when object construction depends on runtime input (vehicle type, payment provider, rule type) so callers don't duplicate `if kind == "CAR": ...` ladders everywhere.
4. **Observer — Decoupled side effects.** Use when one state change triggers multiple independent reactions (order confirmed → send email, update analytics, notify kitchen) without coupling the core domain to downstream listeners.
5. **Decorator — Stacking orthogonal behaviors.** Use when optional modifiers wrap a shared interface (retry + logging + caching around a repository, or fare surcharges + discounts around a base rate).
6. **Command — Reifying actions as objects.** Use when actions must be queued, logged, retried, or undone/redone (text editor edits, chess move history, background job queues).

#### Pattern Selection Quick-Map (Variation → Pattern)

1. **Swappable algorithm or policy** → **Strategy** (or plain first-class function).
2. **Behavior depends heavily on lifecycle phase** → **State** (or explicit transition table).
3. **Constructing concrete subtypes from config/input** → **Factory / Registry**.
4. **1 event triggers N independent listeners** → **Observer / Event Bus**.
5. **Stacking cross-cutting wrappers dynamically** → **Decorator**.
6. **Undo/redo, queuing, or audit replay of actions** → **Command**.

```text
  Ask: "What changes independently here?"
    ├── Nothing changes yet           ──► Plain class / function (YAGNI!)
    ├── Algorithm / policy varies     ──► Strategy
    ├── Lifecycle rules vary by phase ──► State
    └── Side-effect subscribers vary  ──► Observer
```

> **Analogy** 🎬
>
> **Picture it — a carpenter's tool belt**
>
> A master carpenter doesn't use a router, biscuit joiner, and miter saw on a project just to prove they own them — they pick the exact tool that fits the joint. In LLD, every pattern carries an indirection cost; pay that cost only when variation repays it.

> **Interactive animation:** `lld-pattern-selection`

#### When to Use It & How to Approach Problems with It

1. **Start simple, then extract at the real seam.** If a policy has only one implementation today, keep it as a method or single collaborator; extract a Strategy interface as soon as a second concrete rule arrives (or is explicitly required).
2. **Prefer functions over single-method interfaces** in Python/JavaScript when a Strategy holds no complex internal state.

```python
# Lightweight Strategy + Decorator without boilerplate class hierarchies
def standard_fee(hours):
    return hours * 500


def weekend_fee(hours):
    return hours * 300


def with_daily_cap(policy, cap_cents):
    def wrapped(hours):
        return min(policy(hours), cap_cents)
    return wrapped


capped_standard = with_daily_cap(standard_fee, cap_cents=2000)
print(capped_standard(3), capped_standard(6), weekend_fee(4))  # 1500 2000 1200
```

- **Strength — High leverage when matched to true variation.** Six core patterns solve ~90% of real LLD extensibility requirements.
- **Weakness — Pattern abuse destroys readability.** Wrapping trivial logic in unnecessary Factories and AbstractVisitors hides intent behind indirection.

> **Interview**
>
> Never say *"I'll use Strategy Pattern here because it's a best practice."* Always justify it concretely: *"Pricing rules will change per city and promotion, so injecting a `PricingStrategy` keeps `ParkingLot` closed for modification."*

### Questions

1. Replacing Type-Tag `if/elif` Ladders with a Strategy Registry **OCP + Protected Variations**

```text
Scenario: A notification dispatcher formats messages for SMS, Email, and Slack using a
growing `if/elif` block inside `send()`. Adding Push notifications requires modifying the
core dispatcher and risks breaking existing channels.
Compare the branching dispatcher against an extensible Strategy Registry.
```

#### 1. Hardcoded `if/elif` Branching (Closed to Extension) **High Change Amplification**

Every new channel forces edits inside `send_notification`, violating Open/Closed and mixing formatting details of all channels together.

```python
# Approach 1: Hardcoded branching inside core dispatcher
def send_legacy(channel, to, msg):
    if channel == "email":
        return f"EMAIL({to}): <p>{msg}</p>"
    elif channel == "sms":
        return f"SMS({to}): {msg[:16]}"
    elif channel == "slack":
        return f"SLACK(#{to}): *{msg}*"
    raise ValueError(f"Unknown channel: {channel}")


print(send_legacy("sms", "555", "Your order shipped today"))  # SMS(555): Your order shipp
# Trade-off: Every new channel edits send_legacy and re-tests all existing channels.
```

```javascript
// Approach 1: Hardcoded branching inside core dispatcher
function sendLegacy(channel, to, msg) {
    if (channel === "email") return `EMAIL(${to}): <p>${msg}</p>`;
    if (channel === "sms") return `SMS(${to}): ${msg.slice(0, 16)}`;
    if (channel === "slack") return `SLACK(#${to}): *${msg}*`;
    throw new Error(`Unknown channel: ${channel}`);
}

console.log(sendLegacy("sms", "555", "Your order shipped today"));  // SMS(555): Your order shipp
// Trade-off: Violates Open/Closed; channel logic cannot be deployed or tested independently.
```

#### 2. Pluggable Channel Registry (Strategy + Factory) (Optimal) **Open for Extension**

Register channel strategies by key so new channels (like `"push"`) plug in without modifying one line of `NotificationDispatcher`.

```python
# Approach 2: Registry of channel strategies (Open/Closed + Protected Variations)
class NotificationDispatcher:
    def __init__(self):
        self._channels = {}

    def register(self, name, sender_fn):
        self._channels[name] = sender_fn

    def send(self, channel, to, msg):
        if channel not in self._channels:
            raise ValueError(f"Unsupported channel: {channel}")
        return self._channels[channel](to, msg)


dispatcher = NotificationDispatcher()
dispatcher.register("email", lambda to, m: f"EMAIL({to}): <p>{m}</p>")
dispatcher.register("sms", lambda to, m: f"SMS({to}): {m[:16]}")
dispatcher.register("push", lambda to, m: f"PUSH({to}): {m}")
print(dispatcher.send("sms", "555", "Your order shipped today"))  # SMS(555): Your order shipp
print(dispatcher.send("push", "dev-1", "Arriving now"))           # PUSH(dev-1): Arriving now
# Trade-off: Adding new channels touches zero lines of NotificationDispatcher.
```

```javascript
// Approach 2: Registry of channel strategies (Open/Closed + Protected Variations)
class NotificationDispatcher {
    constructor() { this.channels = new Map(); }
    register(name, fn) { this.channels.set(name, fn); }
    send(channel, to, msg) {
        const fn = this.channels.get(channel);
        if (!fn) throw new Error(`Unsupported channel: ${channel}`);
        return fn(to, msg);
    }
}

const dispatcher = new NotificationDispatcher();
dispatcher.register("email", (to, m) => `EMAIL(${to}): <p>${m}</p>`);
dispatcher.register("sms", (to, m) => `SMS(${to}): ${m.slice(0, 16)}`);
dispatcher.register("push", (to, m) => `PUSH(${to}): ${m}`);
console.log(dispatcher.send("sms", "555", "Your order shipped today"));  // SMS(555): Your order shipp
console.log(dispatcher.send("push", "dev-1", "Arriving now"));           // PUSH(dev-1): Arriving now
// Trade-off: Zero conditional ladders; each channel is isolated and trivially unit-testable.
```

> **Interactive animation:** `q-strategy-registry`

---

<a id="12-vending-machine"></a>

## 12. State Machines & Lifecycle Modeling: Vending Machine

### Theory

- **Archetype** `Finite State Machine (FSM)` <!-- great -->
- **Core Invariant** `Balance + Inventory Atomicity` <!-- great -->
- **Key Pattern** `State Pattern + Coin Change` <!-- good -->
- **Classic Edge Case** `Cannot Make Exact Change` <!-- bad -->

A **Vending Machine** is the canonical LLD benchmark for **lifecycle-driven systems**. Its challenge is not storing products — it is guaranteeing that money, product inventory, and physical dispensing stay strictly atomic across every valid sequence (and reject every invalid sequence like dispensing without payment or cancelling mid-dispense).

1. **Clarify requirements & invariants first:**
   - Operations: `select_item(code)`, `insert_coin(cents)`, `dispense()`, `cancel()` (plus admin `restock`).
   - **Invariant 1 (No free items):** Item stock decrements if and only if `inserted >= price`.
   - **Invariant 2 (Exact change guarantee):** Before dispensing, verify the coin bank can actually return `inserted - price` in available denominations; if not, reject and refund the exact inserted coins instead of trapping the buyer's money!
   - **Invariant 3 (No illegal transitions):** Cancelling in `IDLE` is a clean no-op (or rejected explicitly); inserting coins in `IDLE` before selecting (or vice versa — pick one flow cleanly and enforce it).
2. **Model the Finite State Machine explicitly:**
   - `IDLE`: waits for `select_item(code)` (checks stock > 0) → transitions to `ACCEPTING_MONEY`.
   - `ACCEPTING_MONEY`: accumulates `insert_coin(denom)`, allows `cancel()` (full refund → `IDLE`), allows `dispense()` when `balance >= price` → verifies change, decrements stock, updates coin bank, returns `(item, change)` → `IDLE`.
3. **Separate `Inventory` and `CoinBank` as cohesive Information Experts.** `Inventory` owns slot codes, prices and quantities; `CoinBank` owns coin denominations and exact-change calculation (greedy for canonical US/EUR coins, or DP fallback for arbitrary coin sets). `VendingMachine` coordinates state transitions without mixing coin math into item stock.

#### Vending Machine State Graph & Architecture

```text
  [IDLE] --select_item(code) [in_stock]--> [ACCEPTING_MONEY]
     ▲                                        │    │
     │             cancel() / refund_all      │    │ insert_coin(c) [self-loop]
     ├────────────────────────────────────────┘    │
     │                                             ▼
     └──── dispense() [balance >= price & change ok] / dec_stock + give_change
```

> **Analogy** 🎬
>
> **Picture it — an airlock chamber**
>
> An airlock never opens the outer hatch while the inner hatch is unsealed. Each vending state acts like an interlock: `ACCEPTING_MONEY` accepts coins and refunds, `DISPENSING` commits stock and change atomically, and `IDLE` resets cleanly for the next buyer.

> **Interactive animation:** `lld-vending-fsm`

#### When to Use It & How to Approach Problems with It

1. **Draw the State × Event table first** (mentally or as a numbered list) so you never forget an edge case like `cancel()` after inserting 2 coins or `select_item()` while already mid-purchase.
2. **Commit changes transactionally:** check *all* preconditions (sufficient balance, item in stock, exact change possible) **before** mutating either `Inventory` or `CoinBank`.

```python
# CoinBank Information Expert: checks & dispenses exact change atomically (greedy)
class CoinBank:
    def __init__(self, counts):
        self._counts = dict(counts)  # denom_cents -> count

    def add_coins(self, coins):
        for c in coins:
            self._counts[c] = self._counts.get(c, 0) + 1

    def make_change(self, amount):
        plan = []
        rem = amount
        for denom in sorted(self._counts.keys(), reverse=True):
            avail = self._counts[denom]
            take = min(rem // denom, avail)
            if take > 0:
                plan.extend([denom] * take)
                rem -= denom * take
        if rem != 0:
            return None  # Cannot make exact change; nothing mutated!
        for c in plan:
            self._counts[c] -= 1
        return plan


bank = CoinBank({25: 1, 10: 2, 5: 1})
print(bank.make_change(35), bank.make_change(40))  # [25, 10] None
```

- **Strength — Explicit states make invalid user flows impossible.** Adding a new `OUT_OF_SERVICE` or `CARD_AUTH` state is localized and clean.
- **Weakness — Full State-class objects can be verbose for 2–3 states.** For tiny machines, an enum + explicit state-handler map gives the same clarity with half the boilerplate.

> **Warning**
>
> The #1 bug in Vending Machine implementations is mutating `inventory` or `coin_bank` *before* checking whether exact change can be returned. Always validate change availability first so failed purchases leave machine state 100% untouched.

### Questions

1. Complete Vending Machine with State Pattern, Atomic Change & Refund **FSM + Transactional Rollback**

```text
Design a VendingMachine supporting: select_item(code), insert_coin(cents), dispense(),
and cancel(). Must reject out-of-stock items, reject illegal state calls, verify exact
change before committing stock, and refund exact inserted coins on cancel or change failure.
Compare (1) a monolithic flag-based machine vs (2) State Pattern + Inventory/CoinBank experts.
```

#### 1. Monolithic `if/elif` Status Flags (Baseline) **Scattered Checks**

Mixing stock maps, coin counters, and status string checks in one class quickly turns messy as states (`MAINTENANCE`, `CARD_PAYMENT`) grow.

```python
# Approach 1: Single-class flag-driven vending machine (baseline)
class SimpleVending:
    def __init__(self, items):
        self.items = dict(items)  # code -> [price, qty]
        self.selected = None
        self.balance = 0

    def select(self, code):
        if self.selected or self.items[code][1] <= 0:
            return False
        self.selected = code
        return True

    def insert(self, cents):
        if not self.selected:
            return False
        self.balance += cents
        return True

    def dispense(self):
        price, qty = self.items[self.selected]
        if self.balance < price:
            return None
        self.items[self.selected][1] = qty - 1
        change = self.balance - price
        self.selected, self.balance = None, 0
        return (price, change)


vm = SimpleVending({"A1": [65, 2]})
vm.select("A1")
vm.insert(50)
vm.insert(25)
print(vm.dispense())  # (65, 10)
# Trade-off: Ignores physical coin denominations; change can fail in real machines!
```

```javascript
// Approach 1: Single-class flag-driven vending machine (baseline)
class SimpleVending {
    constructor(items) { this.items = items; this.selected = null; this.balance = 0; }
    select(code) {
        if (this.selected || this.items[code].qty <= 0) return false;
        this.selected = code;
        return true;
    }
    insert(cents) {
        if (!this.selected) return false;
        this.balance += cents;
        return true;
    }
    dispense() {
        const it = this.items[this.selected];
        if (this.balance < it.price) return null;
        it.qty -= 1;
        const change = this.balance - it.price;
        this.selected = null;
        this.balance = 0;
        return [it.price, change];
    }
}

const vm = new SimpleVending({ A1: { price: 65, qty: 2 } });
vm.select("A1"); vm.insert(50); vm.insert(25);
console.log(vm.dispense());  // [ 65, 10 ]
// Trade-off: No coin-denomination accounting or clean state separation.
```

#### 2. State Pattern + Cohesive `Inventory` & `CoinBank` Experts (Optimal) **Atomic · Extensible**

Each state class (`IdleState`, `AcceptingMoneyState`) explicitly defines legal commands and rejects illegal ones. `CoinBank` guarantees exact change using coins already in the bank *plus* the buyer's inserted coins, committing atomically or rolling back completely.

```python
# Approach 2: State Pattern + atomic Inventory & CoinBank experts
class IdleState:
    def select_item(self, vm, code):
        if not vm.inventory.has_stock(code):
            raise ValueError(f"Item {code} out of stock")
        vm.selected_code = code
        vm.state = vm.accepting_state

    def insert_coin(self, vm, coin):
        raise ValueError("Select an item before inserting coins")

    def dispense(self, vm):
        raise ValueError("No item selected")

    def cancel(self, vm):
        return []  # Error defined out of existence: cancelling while idle returns []


class AcceptingMoneyState:
    def select_item(self, vm, code):
        raise ValueError("Finish or cancel current selection first")

    def insert_coin(self, vm, coin):
        if coin <= 0:
            raise ValueError("Invalid coin")
        vm.inserted_coins.append(coin)

    def cancel(self, vm):
        refund = list(vm.inserted_coins)
        vm.reset()
        return refund

    def dispense(self, vm):
        price = vm.inventory.price_of(vm.selected_code)
        paid = sum(vm.inserted_coins)
        if paid < price:
            raise ValueError(f"Insufficient funds: need {price - paid} more")
        change = vm.coin_bank.commit_and_make_change(vm.inserted_coins, paid - price)
        if change is None:
            refund = list(vm.inserted_coins)
            vm.reset()
            return (None, refund, "NO_EXACT_CHANGE")
        item = vm.inventory.deduct(vm.selected_code)
        vm.reset()
        return (item, change, "OK")


class Inventory:
    def __init__(self, slots):
        self._slots = {k: list(v) for k, v in slots.items()}  # code -> [name, price, qty]

    def has_stock(self, code):
        return code in self._slots and self._slots[code][2] > 0

    def price_of(self, code):
        return self._slots[code][1]

    def deduct(self, code):
        self._slots[code][2] -= 1
        return self._slots[code][0]


class AtomicCoinBank:
    def __init__(self, counts):
        self._counts = dict(counts)

    def commit_and_make_change(self, inserted, change_due):
        trial = dict(self._counts)
        for c in inserted:
            trial[c] = trial.get(c, 0) + 1
        plan, rem = [], change_due
        for denom in sorted(trial.keys(), reverse=True):
            take = min(rem // denom, trial[denom])
            if take > 0:
                plan.extend([denom] * take)
                trial[denom] -= take
                rem -= denom * take
        if rem != 0:
            return None  # Atomic rollback: self._counts untouched!
        self._counts = trial
        return plan


class VendingMachine:
    def __init__(self, slots, coins):
        self.inventory = Inventory(slots)
        self.coin_bank = AtomicCoinBank(coins)
        self.idle_state = IdleState()
        self.accepting_state = AcceptingMoneyState()
        self.state = self.idle_state
        self.selected_code = None
        self.inserted_coins = []

    def reset(self):
        self.selected_code = None
        self.inserted_coins = []
        self.state = self.idle_state

    def select_item(self, code): self.state.select_item(self, code)
    def insert_coin(self, coin): self.state.insert_coin(self, coin)
    def dispense(self): return self.state.dispense(self)
    def cancel(self): return self.state.cancel(self)


vm = VendingMachine({"A1": ("Cola", 65, 2)}, {25: 1, 10: 1})
vm.select_item("A1")
vm.insert_coin(50)
vm.insert_coin(25)
print(vm.dispense())  # ('Cola', [10], 'OK')
vm.select_item("A1")
vm.insert_coin(100)   # Needs 35c change, only 50s/25s left -> cannot make 35c!
print(vm.dispense())  # (None, [100], 'NO_EXACT_CHANGE')
# Trade-off: Zero stock loss or trapped coins on change failure; states isolate transition rules.
```

```javascript
// Approach 2: State Pattern + atomic Inventory & CoinBank experts
class Inventory {
    constructor(slots) { this.slots = new Map(Object.entries(slots)); }
    hasStock(code) { return (this.slots.get(code)?.qty ?? 0) > 0; }
    priceOf(code) { return this.slots.get(code).price; }
    deduct(code) { const s = this.slots.get(code); s.qty -= 1; return s.name; }
}

class AtomicCoinBank {
    constructor(counts) { this.counts = { ...counts }; }
    commitAndMakeChange(inserted, changeDue) {
        const trial = { ...this.counts };
        for (const c of inserted) trial[c] = (trial[c] ?? 0) + 1;
        const plan = [];
        let rem = changeDue;
        const denoms = Object.keys(trial).map(Number).sort((a, b) => b - a);
        for (const d of denoms) {
            const take = Math.min(Math.floor(rem / d), trial[d]);
            for (let i = 0; i < take; i++) plan.push(d);
            trial[d] -= take;
            rem -= d * take;
        }
        if (rem !== 0) return null;
        this.counts = trial;
        return plan;
    }
}

const IdleState = {
    selectItem(vm, code) {
        if (!vm.inventory.hasStock(code)) throw new Error(`Item ${code} out of stock`);
        vm.selectedCode = code;
        vm.state = AcceptingMoneyState;
    },
    insertCoin() { throw new Error("Select an item first"); },
    dispense() { throw new Error("No item selected"); },
    cancel() { return []; },
};

const AcceptingMoneyState = {
    selectItem() { throw new Error("Finish or cancel current selection first"); },
    insertCoin(vm, coin) { vm.insertedCoins.push(coin); },
    cancel(vm) { const r = [...vm.insertedCoins]; vm.reset(); return r; },
    dispense(vm) {
        const price = vm.inventory.priceOf(vm.selectedCode);
        const paid = vm.insertedCoins.reduce((a, b) => a + b, 0);
        if (paid < price) throw new Error(`Need ${price - paid} more`);
        const change = vm.coinBank.commitAndMakeChange(vm.insertedCoins, paid - price);
        if (!change) { const r = [...vm.insertedCoins]; vm.reset(); return [null, r, "NO_EXACT_CHANGE"]; }
        const item = vm.inventory.deduct(vm.selectedCode);
        vm.reset();
        return [item, change, "OK"];
    },
};

class VendingMachine {
    constructor(slots, coins) {
        this.inventory = new Inventory(slots);
        this.coinBank = new AtomicCoinBank(coins);
        this.reset();
    }
    reset() { this.selectedCode = null; this.insertedCoins = []; this.state = IdleState; }
    selectItem(code) { this.state.selectItem(this, code); }
    insertCoin(coin) { this.state.insertCoin(this, coin); }
    dispense() { return this.state.dispense(this); }
    cancel() { return this.state.cancel(this); }
}

const vm = new VendingMachine({ A1: { name: "Cola", price: 65, qty: 2 } }, { 25: 1, 10: 1 });
vm.selectItem("A1"); vm.insertCoin(50); vm.insertCoin(25);
console.log(JSON.stringify(vm.dispense()));  // ["Cola",[10],"OK"]
vm.selectItem("A1"); vm.insertCoin(100);
console.log(JSON.stringify(vm.dispense()));  // [null,[100],"NO_EXACT_CHANGE"]
// Trade-off: Atomic trial coin bank guarantees machine never corrupts state on failed change.
```

> **Interactive animation:** `q-vending-machine-flow`

---

<a id="13-parking-lot"></a>

## 13. Resource Allocation & Pluggable Policies: Parking Lot System

### Theory

- **Archetype** `Resource Allocation & Capacity` <!-- great -->
- **Key Invariants** `1 Spot = ≤1 Vehicle · Size Fit` <!-- great -->
- **Axes of Change** `Allocation + Pricing Strategies` <!-- good -->
- **Data Structure** `Min-Heap / Indexed Free Pools` <!-- good -->

The **Parking Lot** is the quintessential LLD resource-allocation problem. Its design tests whether you can separate **physical topology** (`ParkingLot *── Floor *── Spot`), **lifecycle entities** (`Ticket`), and **pluggable policies** (`SpotAllocationStrategy`, `PricingStrategy`) without turning the lot into a giant scanning loop.

1. **Core requirements & invariants:**
   - Multi-floor lot with typed spots (`MOTORCYCLE`, `COMPACT`, `LARGE`, `EV`) and typed vehicles (`BIKE`, `CAR`, `TRUCK`).
   - **Invariant 1:** A spot holds at most one vehicle at a time, and only a size-compatible vehicle (`BIKE` fits in `MOTORCYCLE`/`COMPACT`/`LARGE`; `CAR` fits in `COMPACT`/`LARGE`; `TRUCK` fits only in `LARGE`).
   - **Invariant 2:** Every active vehicle has exactly one open `Ticket`; closing a ticket frees its spot and calculates fee atomically (preventing double-exit or leaked spots).
2. **Identify the two independent axes of change (Parnas):**
   - **Spot Allocation Policy** (nearest to entrance gate, lowest floor first, spread load across floors, smallest-fit first so bikes don't waste `LARGE` spots!).
   - **Pricing Policy** (hourly flat rate, tiered first-hour-free, vehicle-type multiplier, weekend cap).
3. **Avoid `O(S)` linear scans under scale.** Maintaining per-type free pools (e.g., min-heaps keyed by `(floor, spot_num)` or gate distance) turns spot assignment from `O(total_spots)` into `O(log S)` and makes displaying live floor availability `O(1)`.

#### Parking Lot Boundaries & Compatibility

```text
  ParkingLot (Aggregate / Coordinator)
   ├── Floors *── Spots (free pools indexed by SpotType)
   ├── ActiveTickets: ticket_id -> Ticket(id, plate, spot, entry_ts)
   ├── AllocationStrategy (SmallestFitNearest / LowestFloor)
   └── PricingStrategy (HourlyRate / TieredRate)

  Size Compatibility (Smallest-Fit Priority):
    BIKE  ──► [MOTORCYCLE, COMPACT, LARGE]
    CAR   ──► [COMPACT, LARGE]
    TRUCK ──► [LARGE]
```

> **Analogy** 🎬
>
> **Picture it — a restaurant host stand**
>
> A smart host never seats a solo diner at an 8-person booth while 2-tops are empty (smallest-fit allocation), tracks open tables by size on a board (`O(1)` lookup instead of walking the dining room every minute), and leaves the bill calculation to the kitchen/POS policy (PricingStrategy).

> **Interactive animation:** `lld-parking-lot-alloc`

#### When to Use It & How to Approach Problems with It

1. **Always model `Ticket` as an immutable entry receipt + explicit `exit_ts` settlement** (never store entry time on the `Spot` alone, or you lose billing history once the spot is freed!).
2. **Inject a `Clock`** so duration billing (`ceil((exit - entry) / 3600)`) is deterministically testable without sleeping.

```python
# Smallest-fit spot compatibility + O(log S) heap allocation preview
import heapq

COMPAT = {"BIKE": ("SMALL", "MEDIUM", "LARGE"), "CAR": ("MEDIUM", "LARGE"), "TRUCK": ("LARGE",)}
pools = {"SMALL": [(1, "F1-S1")], "MEDIUM": [(1, "F1-M1")], "LARGE": [(1, "F1-L1")]}
for q in pools.values():
    heapq.heapify(q)


def allocate(vehicle_type):
    for spot_type in COMPAT[vehicle_type]:
        if pools[spot_type]:
            return (spot_type, heapq.heappop(pools[spot_type])[1])
    return None


print(allocate("CAR"), allocate("CAR"), allocate("TRUCK"))  # ('MEDIUM', 'F1-M1') ('LARGE', 'F1-L1') None
```

- **Strength — Clean separation of topology, allocation, and billing.** Swapping pricing or adding `EV_CHARGING` spots touches zero core lot logic.
- **Weakness — Multi-gate concurrency needs synchronization.** In Advanced Unit 4 we add per-pool locks and optimistic checks for simultaneous entry gates.

> **Interview**
>
> A classic follow-up twist: *"What if there are 4 entry gates and each wants the spot nearest to THAT gate?"* Answer: maintain one min-heap per `(gate_id, spot_type)` ordered by precomputed distance, lazily discarding already-occupied spots popped from another gate's heap!

### Questions

1. Complete Parking Lot with Smallest-Fit Allocation & Pluggable Pricing **O(log S) Allocation + Strategy**

```text
Design a ParkingLot supporting park(plate, vehicle_type) -> Ticket and unpark(ticket_id) -> Receipt.
Compare (1) linear scan allocation + hardcoded hourly rate vs (2) indexed smallest-fit pools +
pluggable PricingStrategy with injected Clock.
```

#### 1. Linear Spot Scan + Hardcoded Pricing (Baseline) **T(S) Park · Coupled Billing**

Scanning every spot on every arrival is `O(S)` and mixes size matching, availability tracking, and billing math inside one class.

```python
# Approach 1: Linear scan over flat spot list + hardcoded hourly rate
import math


class LinearParkingLot:
    def __init__(self, spots):
        # spots: list of [spot_id, spot_type, occupied]
        self.spots = [list(s) for s in spots]
        self.tickets = {}

    def park(self, plate, vtype, now_sec):
        allowed = {"CAR": ("MEDIUM", "LARGE"), "TRUCK": ("LARGE",)}[vtype]
        for s in self.spots:
            if not s[2] and s[1] in allowed:
                s[2] = True
                tid = f"T-{len(self.tickets) + 1}"
                self.tickets[tid] = (plate, s, now_sec)
                return tid
        return None

    def unpark(self, tid, now_sec):
        plate, spot, start = self.tickets.pop(tid)
        spot[2] = False
        hours = max(1, math.ceil((now_sec - start) / 3600))
        return (spot[0], hours * 500)


lot = LinearParkingLot([("L1", "LARGE", False), ("M1", "MEDIUM", False)])
# Notice: CAR grabs L1 (first in list) instead of preserving LARGE for TRUCK!
t1 = lot.park("KA-01", "CAR", 0)
t2 = lot.park("KA-02", "TRUCK", 60)
print(t1, t2, lot.unpark(t1, 3700))  # T-1 None ('L1', 1000)
# Trade-off: O(S) scan AND wastes LARGE spots on small cars when list order isn't smallest-fit.
```

```javascript
// Approach 1: Linear scan over flat spot list (wastes LARGE spots on smaller cars)
class LinearParkingLot {
    constructor(spots) { this.spots = spots.map((s) => ({ ...s, taken: false })); this.tickets = new Map(); }
    park(plate, vtype, nowSec) {
        const allowed = { CAR: ["MEDIUM", "LARGE"], TRUCK: ["LARGE"] }[vtype];
        const spot = this.spots.find((s) => !s.taken && allowed.includes(s.type));
        if (!spot) return null;
        spot.taken = true;
        const tid = `T-${this.tickets.size + 1}`;
        this.tickets.set(tid, { plate, spot, start: nowSec });
        return tid;
    }
    unpark(tid, nowSec) {
        const { spot, start } = this.tickets.get(tid);
        this.tickets.delete(tid);
        spot.taken = false;
        const hours = Math.max(1, Math.ceil((nowSec - start) / 3600));
        return [spot.id, hours * 500];
    }
}

const lot = new LinearParkingLot([{ id: "L1", type: "LARGE" }, { id: "M1", type: "MEDIUM" }]);
const t1 = lot.park("KA-01", "CAR", 0);
const t2 = lot.park("KA-02", "TRUCK", 60);
console.log(t1, t2, JSON.stringify(lot.unpark(t1, 3700)));  // T-1 null ["L1",1000]
// Trade-off: Linear scan and poor utilization because CAR grabbed the only LARGE spot.
```

#### 2. Smallest-Fit Indexed Pools + Pluggable Pricing Strategy (Optimal) **O(log S) Park · Decoupled Policies**

Separate `SmallestFitAllocator` (per-size min-heaps preserving `LARGE` spots for trucks) and `TieredHourlyPricing` (first hour \$5, extra hours \$3) with an injected `clock`.

```python
# Approach 2: Indexed smallest-fit allocation + pluggable pricing strategy + injected clock
import heapq
import math
from dataclasses import dataclass


@dataclass(frozen=True)
class Spot:
    floor: int
    spot_id: str
    spot_type: str


@dataclass(frozen=True)
class Ticket:
    ticket_id: str
    plate: str
    vehicle_type: str
    spot: Spot
    entry_ts: int


class SmallestFitAllocator:
    COMPAT = {"BIKE": ("SMALL", "MEDIUM", "LARGE"), "CAR": ("MEDIUM", "LARGE"), "TRUCK": ("LARGE",)}

    def __init__(self, spots):
        self._pools = {"SMALL": [], "MEDIUM": [], "LARGE": []}
        for s in spots:
            heapq.heappush(self._pools[s.spot_type], (s.floor, s.spot_id, s))

    def allocate(self, vehicle_type):
        for stype in self.COMPAT[vehicle_type]:
            if self._pools[stype]:
                return heapq.heappop(self._pools[stype])[2]
        return None

    def release(self, spot):
        heapq.heappush(self._pools[spot.spot_type], (spot.floor, spot.spot_id, spot))


class TieredHourlyPricing:
    def compute_cents(self, vehicle_type, duration_sec):
        hours = max(1, math.ceil(duration_sec / 3600))
        first = 500 if vehicle_type != "TRUCK" else 800
        return first + (hours - 1) * 300


class ParkingLot:
    def __init__(self, allocator, pricing, clock):
        self._allocator = allocator
        self._pricing = pricing
        self._clock = clock
        self._active = {}
        self._seq = 0

    def park(self, plate, vehicle_type):
        spot = self._allocator.allocate(vehicle_type)
        if spot is None:
            return None
        self._seq += 1
        t = Ticket(f"T-{self._seq}", plate, vehicle_type, spot, self._clock())
        self._active[t.ticket_id] = t
        return t

    def unpark(self, ticket_id):
        if ticket_id not in self._active:
            raise ValueError(f"Unknown or closed ticket: {ticket_id}")
        t = self._active.pop(ticket_id)
        self._allocator.release(t.spot)
        fee = self._pricing.compute_cents(t.vehicle_type, self._clock() - t.entry_ts)
        return (t.spot.spot_id, fee)


now = [0]
alloc = SmallestFitAllocator([Spot(1, "L1", "LARGE"), Spot(1, "M1", "MEDIUM")])
lot = ParkingLot(alloc, TieredHourlyPricing(), clock=lambda: now[0])
t1 = lot.park("KA-01", "CAR")
t2 = lot.park("KA-02", "TRUCK")
now[0] = 3700
print(t1.spot.spot_id, t2.spot.spot_id, lot.unpark(t1.ticket_id))  # M1 L1 ('M1', 800)
# Trade-off: CAR gets M1 so TRUCK still gets L1; allocation is O(log S) and billing is swappable.
```

```javascript
// Approach 2: Indexed smallest-fit allocation + pluggable pricing strategy + injected clock
class SmallestFitAllocator {
    static COMPAT = { BIKE: ["SMALL", "MEDIUM", "LARGE"], CAR: ["MEDIUM", "LARGE"], TRUCK: ["LARGE"] };
    constructor(spots) {
        this.pools = { SMALL: [], MEDIUM: [], LARGE: [] };
        for (const s of spots) this.pools[s.spotType].push(s);
        for (const k of Object.keys(this.pools)) {
            this.pools[k].sort((a, b) => a.floor - b.floor || a.spotId.localeCompare(b.spotId));
        }
    }
    allocate(vtype) {
        for (const st of SmallestFitAllocator.COMPAT[vtype]) {
            if (this.pools[st].length) return this.pools[st].shift();
        }
        return null;
    }
    release(spot) {
        const pool = this.pools[spot.spotType];
        pool.push(spot);
        pool.sort((a, b) => a.floor - b.floor || a.spotId.localeCompare(b.spotId));
    }
}

const tieredPricing = {
    computeCents(vtype, durationSec) {
        const hours = Math.max(1, Math.ceil(durationSec / 3600));
        const first = vtype === "TRUCK" ? 800 : 500;
        return first + (hours - 1) * 300;
    },
};

class ParkingLot {
    constructor(allocator, pricing, clock) {
        this.allocator = allocator; this.pricing = pricing; this.clock = clock;
        this.active = new Map(); this.seq = 0;
    }
    park(plate, vtype) {
        const spot = this.allocator.allocate(vtype);
        if (!spot) return null;
        const ticket = { ticketId: `T-${++this.seq}`, plate, vtype, spot, entryTs: this.clock() };
        this.active.set(ticket.ticketId, ticket);
        return ticket;
    }
    unpark(ticketId) {
        const t = this.active.get(ticketId);
        if (!t) throw new Error(`Unknown ticket: ${ticketId}`);
        this.active.delete(ticketId);
        this.allocator.release(t.spot);
        return [t.spot.spotId, this.pricing.computeCents(t.vtype, this.clock() - t.entryTs)];
    }
}

let now = 0;
const alloc = new SmallestFitAllocator([{ floor: 1, spotId: "L1", spotType: "LARGE" }, { floor: 1, spotId: "M1", spotType: "MEDIUM" }]);
const lot = new ParkingLot(alloc, tieredPricing, () => now);
const t1 = lot.park("KA-01", "CAR");
const t2 = lot.park("KA-02", "TRUCK");
now = 3700;
console.log(t1.spot.spotId, t2.spot.spotId, JSON.stringify(lot.unpark(t1.ticketId)));  // M1 L1 ["M1",800]
// Trade-off: Smallest-fit preserves LARGE spots; policies and clock are cleanly decoupled.
```

> **Interactive animation:** `q-parking-lot-smallest-fit`

---

<a id="14-board-game-engine"></a>

## 14. Turn-Based Rules & Extensible Engines: Board Game Engine

### Theory

- **Archetype** `Turn-Based Rule Engine` <!-- great -->
- **Key Separation** `State vs Rules vs Players` <!-- great -->
- **Win Check** `O(1) Counters vs O(N^2) Scan` <!-- good -->
- **Extensibility** `N×N Grid · K-in-a-Row · Bots` <!-- good -->

Designing **Tic-Tac-Toe** looks deceptively simple — until the interviewer asks: *"Now make it `N×N`, support 3 players, add an AI Bot player, add Undo, and check winners in `O(1)` time."* This is where separating **Board State**, **Rule / Win Evaluator**, **Turn Manager**, and **Player Controller** shines.

1. **Decouple the four distinct responsibilities (SRP + GRASP):**
   - `Board`: owns grid dimensions, cell occupancy, bounds checking, and move placement/undo — *zero* knowledge of turns or win logic.
   - `WinEvaluator` (Strategy): checks whether the latest move `(r, c, symbol)` wins (either `O(1)` counter-based for standard `N×N` full-line win, or `O(K)` ray-scan for Connect-`K`).
   - `Player` (Human / Bot Strategy): supplies the next move given a read-only board view.
   - `GameEngine`: enforces game lifecycle (`IN_PROGRESS`, `WON`, `DRAW`), turn order (round-robin deque), move history stack for `undo()`, and coordinates `Board` + `WinEvaluator`.
2. **Never scan the entire `N×N` board on every turn when incremental invariants work.** For `N×N` Tic-Tac-Toe (need `N` in a row), maintaining per-player arrays `rows[r]`, `cols[c]`, `diag`, `anti_diag` checks wins in `O(1)` time and `O(P·N)` space — and reversing a counter on `undo()` is equally `O(1)`.
3. **Model `Move` as an immutable Value Object / Command.** Storing `Move(player, r, c)` on a history stack gives you free move replay, audit logging, and `undo()`.

#### Clean Turn-Based Engine Separation

```text
  GameEngine (Lifecycle + Turn Queue + Move History Stack)
     ├── Board (N×N occupancy + bounds invariant)
     ├── WinEvaluator (O(1) N-in-a-row counters OR O(K) directional ray check)
     └── Players[] (HumanController / BotStrategy)
```

> **Analogy** 🎬
>
> **Picture it — a tournament referee, wooden board, and rulebook**
>
> The wooden board only holds pieces on squares. The players only decide where to move. The referee enforces whose turn it is, records moves on a scoresheet (for replay/undo), and checks the rulebook for a winner. Swapping a human player for a chess bot doesn't change the board or the referee.

> **Interactive animation:** `lld-board-engine-o1`

#### When to Use It & How to Approach Problems with It

1. **Always pass a read-only snapshot (or query methods) to Bot players** so a buggy bot cannot illegally overwrite opponent pieces on the board.
2. **Enforce terminal-state invariants:** once `status != IN_PROGRESS`, reject any further `play_move()` calls cleanly.

```python
# O(1) incremental win evaluator for N×N Tic-Tac-Toe with undo support
class FastWinEvaluator:
    def __init__(self, n):
        self.n = n
        self._stats = {}  # symbol -> {rows, cols, diag, anti}

    def _bucket(self, sym):
        if sym not in self._stats:
            self._stats[sym] = {"rows": [0] * self.n, "cols": [0] * self.n, "diag": 0, "anti": 0}
        return self._stats[sym]

    def record(self, sym, r, c, delta=1):
        b = self._bucket(sym)
        b["rows"][r] += delta
        b["cols"][c] += delta
        if r == c:
            b["diag"] += delta
        if r + c == self.n - 1:
            b["anti"] += delta
        return self.n in (b["rows"][r], b["cols"][c], b["diag"], b["anti"])


ev = FastWinEvaluator(3)
print(ev.record("X", 0, 0), ev.record("X", 1, 1), ev.record("X", 2, 2))  # False False True
```

- **Strength — Adding undo, bots, or Connect-K touches only one collaborator.**
- **Weakness — `O(1)` counters assume win length `K == N`.** For generalized Connect-`K` on an `M×N` board, swap in a directional ray-scan `WinEvaluator` strategy (`O(K)` per move).

### Questions

1. Extensible `N×N` Board Game Engine with Undo & Swappable Win Rules **O(1) Win Check vs O(K) Ray Scan**

```text
Build a turn-based BoardGame supporting play_move(r, c), undo(), draw detection, and
extensible win rules. Compare (1) O(1) counter-based N-in-a-row engine vs (2) O(K)
ray-scan evaluator supporting arbitrary K-in-a-row on M×N boards.
```

#### 1. `O(1)` Counter-Based `N×N` Engine with Undo **T(1) Win Check · S(P·N)**

Tracks row/col/diagonal counts incrementally per player, decrementing cleanly on `undo()`.

```python
# Approach 1: O(1) incremental counter engine with turn rotation & undo stack
from collections import deque


class TicTacToeEngine:
    def __init__(self, n, players):
        self.n = n
        self.grid = [[None] * n for _ in range(n)]
        self.turns = deque(players)
        self.history = []
        self.stats = {p: {"r": [0] * n, "c": [0] * n, "d": 0, "a": 0} for p in players}
        self.winner = None

    def play(self, r, c):
        if self.winner or len(self.history) == self.n * self.n:
            raise ValueError("Game already finished")
        if not (0 <= r < self.n and 0 <= c < self.n) or self.grid[r][c] is not None:
            raise ValueError("Invalid move")
        p = self.turns[0]
        self.grid[r][c] = p
        self.history.append((p, r, c))
        s = self.stats[p]
        s["r"][r] += 1
        s["c"][c] += 1
        if r == c: s["d"] += 1
        if r + c == self.n - 1: s["a"] += 1
        if self.n in (s["r"][r], s["c"][c], s["d"], s["a"]):
            self.winner = p
            return f"WIN:{p}"
        self.turns.rotate(-1)
        return "DRAW" if len(self.history) == self.n * self.n else "CONTINUE"

    def undo(self):
        if not self.history:
            return None
        p, r, c = self.history.pop()
        self.grid[r][c] = None
        s = self.stats[p]
        s["r"][r] -= 1
        s["c"][c] -= 1
        if r == c: s["d"] -= 1
        if r + c == self.n - 1: s["a"] -= 1
        if self.winner is None:
            self.turns.rotate(1)
        self.winner = None
        return (p, r, c)


g = TicTacToeEngine(3, ["X", "O"])
g.play(0, 0); g.play(0, 1); g.play(1, 1); g.play(0, 2)
print(g.play(2, 2))  # WIN:X
print(g.undo(), g.winner)  # ('X', 2, 2) None
# Time Complexity: O(1) per play() and undo(); Space Complexity: O(N^2) for board.
```

```javascript
// Approach 1: O(1) incremental counter engine with turn rotation & undo stack
class TicTacToeEngine {
    constructor(n, players) {
        this.n = n;
        this.grid = Array.from({ length: n }, () => Array(n).fill(null));
        this.players = [...players];
        this.turnIdx = 0;
        this.history = [];
        this.stats = Object.fromEntries(players.map((p) => [p, { r: Array(n).fill(0), c: Array(n).fill(0), d: 0, a: 0 }]));
        this.winner = null;
    }

    play(r, c) {
        if (this.winner || this.history.length === this.n * this.n) throw new Error("Game finished");
        if (r < 0 || r >= this.n || c < 0 || c >= this.n || this.grid[r][c] !== null) throw new Error("Invalid move");
        const p = this.players[this.turnIdx];
        this.grid[r][c] = p;
        this.history.push([p, r, c]);
        const s = this.stats[p];
        s.r[r]++; s.c[c]++;
        if (r === c) s.d++;
        if (r + c === this.n - 1) s.a++;
        if ([s.r[r], s.c[c], s.d, s.a].includes(this.n)) {
            this.winner = p;
            return `WIN:${p}`;
        }
        this.turnIdx = (this.turnIdx + 1) % this.players.length;
        return this.history.length === this.n * this.n ? "DRAW" : "CONTINUE";
    }

    undo() {
        if (!this.history.length) return null;
        const [p, r, c] = this.history.pop();
        this.grid[r][c] = null;
        const s = this.stats[p];
        s.r[r]--; s.c[c]--;
        if (r === c) s.d--;
        if (r + c === this.n - 1) s.a--;
        if (!this.winner) this.turnIdx = (this.turnIdx - 1 + this.players.length) % this.players.length;
        this.winner = null;
        return [p, r, c];
    }
}

const g = new TicTacToeEngine(3, ["X", "O"]);
g.play(0, 0); g.play(0, 1); g.play(1, 1); g.play(0, 2);
console.log(g.play(2, 2));  // WIN:X
console.log(JSON.stringify(g.undo()), g.winner);  // ["X",2,2] null
// Time Complexity: O(1) per play() and undo(); Space Complexity: O(N^2).
```

#### 2. Generalized `K`-in-a-Row Ray-Scan Strategy (`M×N` Board) **T(K) Win Check · Arbitrary K**

When `K < N` (like Gomoku 5-in-a-row on a 15×15 board, or Connect-4), row/col sums no longer work because pieces must be *contiguous*. Scanning 4 axis pairs outward from the last move `(r, c)` checks contiguity in `O(K)` time with zero extra counter memory.

```python
# Approach 2: Generalized K-in-a-row Strategy (checks 4 axes from last move in O(K))
class ConnectKEvaluator:
    AXES = ((0, 1), (1, 0), (1, 1), (1, -1))

    def __init__(self, k):
        self.k = k

    def is_winner(self, grid, r, c, sym):
        if grid[r][c] != sym:
            return False
        rows, cols = len(grid), len(grid[0])
        for dr, dc in self.AXES:
            count = 1
            for sign in (1, -1):
                nr, nc = r + dr * sign, c + dc * sign
                while 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == sym:
                    count += 1
                    nr += dr * sign
                    nc += dc * sign
            if count >= self.k:
                return True
        return False


board = [[None] * 5 for _ in range(5)]
ev = ConnectKEvaluator(k=3)
for pos in [(1, 1), (2, 2), (3, 3)]:
    board[pos[0]][pos[1]] = "X"
print(ev.is_winner(board, 3, 3, "X"), ev.is_winner(board, 0, 0, "X"))  # True False
# Time Complexity: O(K) per move; works for any M×N grid and any streak length K.
```

```javascript
// Approach 2: Generalized K-in-a-row Strategy (scans 4 axes outward in O(K))
class ConnectKEvaluator {
    static AXES = [[0, 1], [1, 0], [1, 1], [1, -1]];
    constructor(k) { this.k = k; }

    isWinner(grid, r, c, sym) {
        if (grid[r][c] !== sym) return false;
        const rows = grid.length, cols = grid[0].length;
        for (const [dr, dc] of ConnectKEvaluator.AXES) {
            let count = 1;
            for (const sign of [1, -1]) {
                let nr = r + dr * sign, nc = c + dc * sign;
                while (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === sym) {
                    count++; nr += dr * sign; nc += dc * sign;
                }
            }
            if (count >= this.k) return true;
        }
        return false;
    }
}

const board = Array.from({ length: 5 }, () => Array(5).fill(null));
const ev = new ConnectKEvaluator(3);
[[1, 1], [2, 2], [3, 3]].forEach(([r, c]) => { board[r][c] = "X"; });
console.log(ev.isWinner(board, 3, 3, "X"), ev.isWinner(board, 0, 0, "X"));  // true false
// Time Complexity: O(K) per move; handles non-square boards and arbitrary K cleanly.
```

> **Interactive animation:** `q-board-win-strategies`

---

<a id="15-basic-recap"></a>

## 15. Basic Recap

### Theory

- **Basic Topics** `1–14 Complete` <!-- great -->
- **Core Lens** `Localized Change + Protected Invariants` <!-- great -->
- **Next Level** `Concurrency, Infra & Contention Systems` <!-- good -->

You now own the complete single-process Low Level Design foundation. Everything in **Advanced** builds directly on these core habits without repeating them.

#### Core Mental Models Locked In

1. **Fight complexity at the root (Parnas & Ousterhout):** Complexity comes from *dependencies* and *obscurity*. Decompose by **hidden design decisions likely to change**, never by temporal execution order, and aim for **deep modules** (small interface, rich internals) instead of shallow wrapper "classitis."
2. **Pin down invariants before classes:** Every LLD session starts with actors, core verbs, non-functional constraints, explicit non-goals, and the 3–5 invariants that must *never* break — plus injecting a `Clock` whenever time or expiry exists.
3. **Assign responsibilities objectively (GRASP + OOP):** Put behavior where the data lives (**Information Expert**), let containers instantiate parts (**Creator**), wrap volatile rules behind interfaces (**Protected Variations**), isolate I/O in **Pure Fabrications**, and favor **Composition + Tell-Don't-Ask** over deep inheritance.
4. **Sketch just-enough UML:** Class diagrams show static ownership (`*──` vs `o──`), Sequence diagrams expose runtime order & race windows, and State diagrams lock down legal lifecycles.
5. **Protect invariants structurally (DDD + Type-Driven Design):** Wrap primitives in immutable **Value Objects**, guard multi-field invariants inside **Aggregate Roots** (never Anemic data bags), **Parse, Don't Validate** at system edges, and replace boolean/nullable flag soup with tagged states that **make illegal states unrepresentable**.
6. **Design strict, ergonomic contracts (Meyer + SOLID + Bloch + Hyrum):** Preconditions, postconditions and invariants mathematically govern LSP; keep public surfaces minimal (Hyrum's Law), return `[]` instead of `None`, **define trivial edge errors out of existence**, and fail fast on contract violations.
7. **Isolate pure logic from I/O:** Keep domain rules in a **Functional Core** behind **Ports & Adapters** (Repositories, Gateways, Clocks) so business logic runs deterministically with zero database or network dependencies.
8. **Use patterns pragmatically:** Reach for Strategy, State, Factory, Observer, Decorator, and Command *only* at real seams of variation — demonstrated end-to-end in Vending Machine (FSM + atomic rollback), Parking Lot (smallest-fit pools + pricing strategy), and Board Game Engine (`O(1)` vs `O(K)` win evaluators + undo).

#### You Can Now…

1. Break down an open-ended LLD prompt in 5 minutes into actors, invariants, boundaries, and 3 quick diagrams.
2. Spot and fix Anemic Domain Models, Primitive Obsession, shallow pass-through wrappers, and LSP/ISP contract violations during code reviews.
3. Build clean, unit-testable single-process engines (Vending Machine, Parking Lot, Board Games, Order/Lending services) with zero leaked storage details and deterministic clocks.

> **Key idea**
>
> Ready for **Advanced**? Real production LLD gets hard the moment **multiple threads contend on the same aggregate**, **locks deadlock**, **network calls fail halfway**, or **in-memory structures must stay `O(1)` under high throughput**. Let's dive into Unit 4!

---

<a id="advanced"></a>

## Advanced

Deep production and staff-level Low Level Design: thread-safe class engineering, synchronization primitives, optimistic/pessimistic consistency, deadlock prevention, resilience, high-throughput infrastructure libraries, contention-heavy booking and dispatch systems, double-entry financial ledgers, testability, refactoring, and a complete problem-solving toolkit.

<a id="unit-4"></a>

## Unit 4 — Concurrency, Consistency & Event-Driven LLD

How to preserve class invariants when multiple threads execute simultaneously, choose between immutability, confinement, locks and CAS, prevent deadlocks and overload, and decouple side effects safely under partial failures.

---

<a id="16-thread-safe-class-design"></a>

## 16. Designing Thread-Safe Classes: Immutability, Confinement & Safe Publication

### Theory

- **Rule 1 (Goetz)** `Prefer Immutability First` <!-- great -->
- **Rule 2** `Confine Mutable State to 1 Thread` <!-- great -->
- **Rule 3** `Tie Every Lock to an Invariant` <!-- good -->
- **Classic Bug** `Check-Then-Act & Escape` <!-- bad -->

Most engineers treat concurrency as "slap a `Lock` on every method." As Brian Goetz (*Java Concurrency in Practice*) demonstrates, blindly synchronizing individual methods is both **slow** and **often still broken** because compound check-then-act invariants span multiple fields or multiple method calls.

1. **Follow Goetz's 3-step thread-safe class design procedure:**
   - **Identify all state variables** (including fields inside referenced mutable objects!).
   - **Identify the invariants** constraining those variables (e.g., `lower <= upper`, `reserved <= capacity`).
   - **Establish a synchronization policy** that guards *every* variable participating in an invariant with the **same** lock — or eliminates shared mutability altogether.
2. **Climb the Concurrency Safety Ladder from safest to hardest:**
   - **Tier 1 — Immutability:** Immutable objects (`frozen` dataclasses, `Object.freeze` snapshots) are *automatically* thread-safe with zero locks, zero contention, and zero defensive-copy bugs.
   - **Tier 2 — Thread Confinement:** If mutable state lives solely on one thread's stack or inside one dedicated actor/event-loop worker (like Node.js single-threaded event loop or an actor mailbox), no locks are needed.
   - **Tier 3 — Safe Publication:** Never let a partially constructed object or internal mutable collection escape (e.g., returning `self._items` directly lets another thread mutate it outside your lock — return an immutable snapshot `tuple(self._items)`!).
   - **Tier 4 — Guarded Shared Mutable State:** Protect compound operations atomically under an explicit guard lock.
3. **Beware "thread-safe components don't compose into thread-safe compounds."** Two individually thread-safe methods `get_balance()` and `set_balance()` still race when called back-to-back (`bal = get(); set(bal - 50)`). The *entire* check-then-act invariant must execute atomically inside one guarded method.

#### Goetz's Concurrency Safety Ladder

```text
  Safest & Fastest ──► [1. Immutable Value Objects]   (0 locks, freely shareable)
                   ──► [2. Thread / Actor Confined]   (0 locks, 1 owner thread)
                   ──► [3. Guarded by Explicit Lock]  (1 lock per invariant boundary)
  Hardest          ──► [4. Lock-Free / CAS Atomics]   (high throughput, subtle memory order)
```

> **Analogy** 🎬
>
> **Picture it — a printed menu vs a chalkboard**
>
> Handing 20 diners printed laminated menus (Immutability) requires zero traffic control — everyone reads safely at once. Letting 20 people erase and rewrite one shared chalkboard (Shared Mutable State) demands a single chalk-holder rule so two people don't write half a price on top of each other.

> **Interactive animation:** `lld-goetz-safety-ladder`

#### When to Use It & How to Approach Problems with It

1. **Document your lock policy in one comment above every mutable field** (e.g., `# Guarded by self._lock`).
2. **Never return raw mutable internals** (`list`, `dict`, `set`) from a thread-safe class; return immutable snapshots or defensive copies.
3. **Bundle related fields into one immutable Value Object** (like `PriceRange(low, high)`) and swap the single reference atomically instead of locking two separate setters.

```python
# Immutable Value Object replacement guarantees invariant (low <= high) without torn reads
from dataclasses import dataclass
import threading


@dataclass(frozen=True)
class Bounds:
    low: int
    high: int

    def __post_init__(self):
        if self.low > self.high:
            raise ValueError("Invariant violated: low > high")


class AtomicBoundsHolder:
    def __init__(self, low, high):
        self._lock = threading.Lock()
        self._bounds = Bounds(low, high)

    def update(self, low, high):
        new_val = Bounds(low, high)  # validates before acquiring lock
        with self._lock:
            self._bounds = new_val

    def snapshot(self):
        return self._bounds  # Immutable object: safe to read without lock


holder = AtomicBoundsHolder(10, 50)
holder.update(20, 40)
snap = holder.snapshot()
print(snap.low, snap.high)  # 20 40
```

- **Strength — Eliminates entire classes of torn reads and stale-reference bugs.**
- **Weakness — Copying large collections on every mutation costs `O(N)`.** Use copy-on-write for small/read-heavy state; use explicit locks for large write-heavy structures.

> **Warning**
>
> Even in Python (with the GIL) or JS (with `async/await`), check-then-act races happen constantly: Python threads switch between bytecode instructions (and across I/O), and JS `async` functions interleave at every `await` point!

### Questions

1. Fixing Broken Compound Invariants & Escaped Internals in a Range Tracker **Atomic Invariant Guard**

```text
Scenario: A `SafeRange` tracks `(low, high)` with invariant `low <= high`.
Compare (1) independently locked `set_low` / `set_high` (broken under interleaving)
against (2) immutable `Bounds` snapshot + atomic guarded update.
```

#### 1. Separate Per-Field Setters (Broken Compound Invariant) **Torn State Race**

Even if `set_low` and `set_high` each acquire a lock, two interleaved calls (`set_low(8)` and `set_high(4)` starting from `(0, 10)`) both pass their individual checks and leave `(8, 4)`!

```python
# Approach 1: Individual checks pass in isolation, yet interleaved updates violate low <= high
class BrokenRange:
    def __init__(self, low, high):
        self.low = low
        self.high = high

    def check_and_set_low(self, new_low, observed_high):
        if new_low <= observed_high:
            self.low = new_low

    def check_and_set_high(self, new_high, observed_low):
        if new_high >= observed_low:
            self.high = new_high


r = BrokenRange(0, 10)
# Thread A reads high=10, Thread B reads low=0; both checks pass -> broken invariant (8 > 4)!
obs_high, obs_low = r.high, r.low
r.check_and_set_low(8, obs_high)
r.check_and_set_high(4, obs_low)
print(r.low, r.high, r.low <= r.high)  # 8 4 False
# Trade-off: Checking against stale reads breaks multi-field invariants.
```

```javascript
// Approach 1: Separate async/interleaved checks break low <= high invariant
const range = { low: 0, high: 10 };
const obsHigh = range.high; // Task A reads 10 before await
const obsLow = range.low;   // Task B reads 0 before await
if (8 <= obsHigh) range.low = 8;
if (4 >= obsLow) range.high = 4;
console.log(range.low, range.high, range.low <= range.high);  // 8 4 false
// Trade-off: Stale check-then-act leaves impossible state (8, 4).
```

#### 2. Single-Lock Compound Guard + Immutable Snapshot (Optimal) **Invariant Preserved**

Guard *both* `low` and `high` under one lock (or one atomic transition) so the second conflicting write always observes the first write's result and rejects cleanly.

```python
# Approach 2: Single lock guarding the full (low <= high) compound invariant
import threading


class ThreadSafeRange:
    def __init__(self, low, high):
        if low > high:
            raise ValueError("low > high")
        self._lock = threading.Lock()
        self._low = low
        self._high = high

    def set_low(self, new_low):
        with self._lock:
            if new_low > self._high:
                return False
            self._low = new_low
            return True

    def set_high(self, new_high):
        with self._lock:
            if new_high < self._low:
                return False
            self._high = new_high
            return True

    def snapshot(self):
        with self._lock:
            return (self._low, self._high)


r = ThreadSafeRange(0, 10)
print(r.set_low(8), r.set_high(4), r.snapshot())  # True False (8, 10)
# Trade-off: Second writer sees low=8 under the same lock and safely rejects high=4.
```

```javascript
// Approach 2: Atomic invariant guard + immutable snapshot return
class SafeRange {
    #low;
    #high;

    constructor(low, high) {
        if (low > high) throw new Error("low > high");
        this.#low = low;
        this.#high = high;
    }

    setLow(newLow) {
        if (newLow > this.#high) return false;
        this.#low = newLow;
        return true;
    }

    setHigh(newHigh) {
        if (newHigh < this.#low) return false;
        this.#high = newHigh;
        return true;
    }

    snapshot() { return Object.freeze([this.#low, this.#high]); }
}

const r = new SafeRange(0, 10);
console.log(r.setLow(8), r.setHigh(4), JSON.stringify(r.snapshot()));  // true false [8,10]
// Trade-off: Synchronous non-yielding check+write keeps invariant airtight.
```

> **Interactive animation:** `q-range-compound-race`

---

<a id="17-synchronization-primitives"></a>

## 17. Synchronization Primitives: Mutexes, Read-Write Locks, Semaphores & Condition Variables

### Theory

- **Mutual Exclusion** `Mutex / ReentrantLock` <!-- good -->
- **Read-Heavy Scale** `ReadWriteLock` <!-- great -->
- **Bounded Access** `Semaphore` <!-- good -->
- **High Contention** `Lock Striping (N Buckets)` <!-- great -->

Choosing the right synchronization primitive is a core LLD skill: using a single coarse mutex where 95% of operations are reads or touch independent keys creates an artificial bottleneck, whereas picking the wrong primitive (like busy-waiting in a `while` loop) burns CPU cores.

1. **Mutex (`Lock` / `RLock`) — Exclusive ownership of a critical section.** Only one thread enters at a time. Keep critical sections tiny: **never perform network I/O, disk flushes, or unknown callbacks while holding a mutex.**
2. **Read-Write Lock (`RWLock`) — Many concurrent readers, one exclusive writer.** Ideal for configuration stores, routing tables, or feature flags where reads outnumber writes 100:1. Watch out for *writer starvation* if continuous readers keep the read count > 0; production RW locks use writer-preference or fair queuing.
3. **Semaphore — Counting permit pool (`N` concurrent entrants).** Unlike a mutex (owned by 1 thread), a semaphore caps concurrency across `N` permits (database connection pool of 10, max 4 concurrent downloads, bounded queue slot counts).
4. **Condition Variable (`Condition`) — Sleep until a predicate becomes true.** Eliminates busy-spinning in Producer-Consumer queues and Task Schedulers. **Golden rule:** always wait inside a **`while not condition:`** loop (never `if`), because of spurious wakeups and another waiter stealing the state between `notify()` and lock re-acquisition.
5. **Lock Striping (Goetz) — Partition one coarse lock into `M` independent bucket locks.** Just like `ConcurrentHashMap`, hashing `key -> lock_idx = hash(key) % M` allows `M` writers on different keys to run completely in parallel while keeping memory overhead tiny (e.g., 16 or 64 locks instead of 10 million per-key locks).

#### Choosing the Right Primitive (Numbered Decision Guide)

1. **Single critical section, balanced read/write** → **Mutex (`Lock`)**.
2. **90%+ reads, rare writes, moderate read duration** → **Read-Write Lock**.
3. **Limiting `K` concurrent users of a resource pool** → **Semaphore(`K`)**.
4. **Waiting for state changes (`not_empty`, `not_full`, `next_job_due`)** → **Condition Variable + `while` loop**.
5. **High-throughput key-value map / cache / per-key rate limiter** → **Lock Striping (`M` stripe locks)**.

```text
Coarse Single Lock:  [T1 key=A] ──► [T2 key=B waits!] ──► [T3 key=C waits!]
Striped Locks (4):   Stripe 0: [T1 key=A]  (runs in parallel!)
                     Stripe 1: [T2 key=B]  (runs in parallel!)
                     Stripe 2: [T3 key=C]  (runs in parallel!)
```

> **Analogy** 🎬
>
> **Picture it — one cashier vs 16 supermarket lanes**
>
> A coarse global mutex is a giant store with one checkout register: a customer buying gum waits behind a full cart. Lock striping opens 16 lanes hashed by customer bucket — throughput scales 16× without building a private register for every person in the city.

> **Interactive animation:** `lld-lock-striping`

#### When to Use It & How to Approach Problems with It

1. **Always check if operations touch 1 key or all keys.** Single-key operations use `stripe_lock(key)`; rare global operations (like `total_size()` or `snapshot_all()`) acquire all stripes in fixed ascending index order `0..M-1` (zero deadlock!).
2. **In Condition Variables, pair every state mutation with `notify()` or `notify_all()`** and re-check the predicate in a `while` loop.

```python
# Lock-striped concurrent counter map (16 stripes -> high parallel throughput)
import threading


class StripedCounterMap:
    def __init__(self, stripes=16):
        self._stripes = [threading.Lock() for _ in range(stripes)]
        self._buckets = [{} for _ in range(stripes)]

    def _idx(self, key):
        return hash(key) % len(self._stripes)

    def increment(self, key, delta=1):
        i = self._idx(key)
        with self._stripes[i]:
            self._buckets[i][key] = self._buckets[i].get(key, 0) + delta
            return self._buckets[i][key]

    def total_all(self):
        # Acquire stripes in strict ascending order 0..M-1 to guarantee deadlock-free snapshot
        acquired = []
        try:
            for lock in self._stripes:
                lock.acquire()
                acquired.append(lock)
            return sum(v for b in self._buckets for v in b.values())
        finally:
            for lock in reversed(acquired):
                lock.release()


m = StripedCounterMap(stripes=4)
print(m.increment("hits", 2), m.increment("misses", 1), m.total_all())  # 2 1 3
```

- **Strength — Scales linearly across CPU cores up to stripe count with `O(M)` lock memory.**
- **Weakness — Global cross-stripe scans must lock all stripes in canonical order.**

### Questions

1. Bounded Blocking Producer-Consumer Queue with Condition Variables **Condition Variable + `while` Invariant**

```text
Design a thread-safe BoundedQueue(capacity) supporting put(item) (blocks when full)
and get() (blocks when empty).
Compare (1) single-lock polling / busy-wait vs (2) Condition Variable `not_full` / `not_empty`.
```

#### 1. Naive Busy-Wait Spin Polling (Anti-Pattern) **Wastes 100% CPU**

Spinning in a tight loop checking `len(q) < cap` burns CPU cycles and starves the very producer/consumer thread trying to free a slot.

```python
# Approach 1: Bounded non-blocking check (demo of why polling needs manual retries)
from collections import deque


class NonBlockingBoundedQueue:
    def __init__(self, capacity):
        self._cap = capacity
        self._q = deque()

    def try_put(self, item):
        if len(self._q) >= self._cap:
            return False  # Caller forced to spin/retry
        self._q.append(item)
        return True

    def try_get(self):
        return self._q.popleft() if self._q else None


q = NonBlockingBoundedQueue(2)
print(q.try_put("A"), q.try_put("B"), q.try_put("C"), q.try_get())  # True True False A
# Trade-off: Without a Condition wait queue, callers either drop work or waste CPU spinning.
```

```javascript
// Approach 1: Non-blocking bounded ring (no waiter wakeup queue)
class NonBlockingQueue {
    constructor(cap) { this.cap = cap; this.items = []; }
    tryPut(x) { if (this.items.length >= this.cap) return false; this.items.push(x); return true; }
    tryGet() { return this.items.length ? this.items.shift() : null; }
}

const q = new NonBlockingQueue(2);
console.log(q.tryPut("A"), q.tryPut("B"), q.tryPut("C"), q.tryGet());  // true true false A
// Trade-off: Caller must implement manual backoff or lose work when full.
```

#### 2. Blocking Bounded Queue with `not_full` & `not_empty` Condition Variables (Optimal) **0% Idle CPU · Thread-Safe**

Producers sleep on `not_full` whenever `len == capacity`; consumers sleep on `not_empty` whenever `len == 0`; both loop with `while` to guard against spurious wakeups and races. (In JavaScript's async event loop, the exact equivalent uses parked Promise resolver queues!)

```python
# Approach 2: Thread-safe BoundedBlockingQueue using Condition variables
from collections import deque
import threading


class BoundedBlockingQueue:
    def __init__(self, capacity):
        if capacity <= 0:
            raise ValueError("capacity must be positive")
        self._cap = capacity
        self._q = deque()
        self._lock = threading.Lock()
        self._not_empty = threading.Condition(self._lock)
        self._not_full = threading.Condition(self._lock)

    def put(self, item):
        with self._not_full:
            while len(self._q) >= self._cap:  # ALWAYS while, never if!
                self._not_full.wait()
            self._q.append(item)
            self._not_empty.notify()

    def get(self):
        with self._not_empty:
            while not self._q:
                self._not_empty.wait()
            item = self._q.popleft()
            self._not_full.notify()
            return item


bq = BoundedBlockingQueue(2)
results = []
t = threading.Thread(target=lambda: [bq.put(x) for x in ("J1", "J2", "J3")])
t.start()
for _ in range(3):
    results.append(bq.get())
t.join()
print(results)  # ['J1', 'J2', 'J3']
# Trade-off: Zero busy-waiting; backpressure naturally throttles fast producers.
```

```javascript
// Approach 2: Async BoundedBlockingQueue (Promise waiter queues = JS Condition equivalent)
class AsyncBoundedQueue {
    constructor(cap) {
        this.cap = cap;
        this.items = [];
        this.putWaiters = [];
        this.getWaiters = [];
    }

    async put(item) {
        while (this.items.length >= this.cap) {
            await new Promise((resolve) => this.putWaiters.push(resolve));
        }
        this.items.push(item);
        if (this.getWaiters.length) this.getWaiters.shift()();
    }

    async get() {
        while (this.items.length === 0) {
            await new Promise((resolve) => this.getWaiters.push(resolve));
        }
        const item = this.items.shift();
        if (this.putWaiters.length) this.putWaiters.shift()();
        return item;
    }
}

(async () => {
    const q = new AsyncBoundedQueue(2);
    const producer = (async () => { for (const x of ["J1", "J2", "J3"]) await q.put(x); })();
    const out = [await q.get(), await q.get(), await q.get()];
    await producer;
    console.log(JSON.stringify(out));  // ["J1","J2","J3"]
})();
// Trade-off: Parks producers/consumers cleanly with zero polling and built-in backpressure.
```

> **Interactive animation:** `q-bounded-blocking-queue`

---

<a id="18-optimistic-pessimistic-idempotency"></a>

## 18. Optimistic vs Pessimistic Concurrency, CAS, Versioning & Idempotency

### Theory

- **Low Contention** `Optimistic (Version / CAS)` <!-- great -->
- **High Contention** `Pessimistic (Locking)` <!-- good -->
- **Retry Safety** `Idempotency Key` <!-- great -->
- **Classic Trap** `Double-Charge on Timeout` <!-- bad -->

When two requests try to update the same booking, inventory item, or account balance, holding an exclusive lock across network calls or user think-time stalls the whole system. Understanding **pessimistic locking**, **optimistic concurrency control (OCC / CAS)**, and **idempotency keys** lets you design safe APIs under both high concurrency and flaky networks.

1. **Pessimistic Concurrency — Assume conflict, lock before reading.** Acquires a lock (`SELECT ... FOR UPDATE` or in-memory mutex) before inspecting state, guaranteeing zero wasted work on conflict — ideal when contention on one row/seat is *very high* (e.g., last concert ticket) and the critical section is *short* (microseconds, never across user think-time).
2. **Optimistic Concurrency (OCC / Compare-And-Swap) — Assume rare conflict, verify version on commit.** Read `(state, version=v)` with zero locks, compute the new state, then atomically write *only if* `current_version == v` (incrementing to `v + 1`). If another writer won first, reject with `VersionConflictError` (or retry the read-compute-CAS loop). Ideal for read-heavy workloads, collaborative edits, and multi-second user workflows.
3. **Compare-And-Swap (`CAS(addr, expected, new_val)`)** is the hardware/atomic foundation of lock-free counters and OCC: it updates only when the value still equals `expected`, preventing lost updates without blocking readers.
4. **Idempotency Keys — Making retries safe across uncertain networks.** If a client calls `charge(order_id, $50)` and the HTTP response times out, the client retries. Without an **idempotency key** (`idem_key -> stored_response`), the server charges the card twice! Store the key + request hash + result atomically alongside the state mutation so duplicate requests return the original response instead of re-executing side effects.

#### Pessimistic vs Optimistic Decision Guide

1. **Short critical section + very high contention on one hot key** → **Pessimistic Lock** (avoids livelock of endless CAS retries).
2. **Low-to-moderate contention OR long read/think phase before write** → **Optimistic Versioning (OCC)** (never holds locks while waiting on users/I/O).
3. **Any mutating command callers might retry on timeout (payments, bookings, ledger posts)** → **Mandatory Idempotency Key** (reject with `409 Conflict` if the same key is reused with a *different* payload!).

```text
Optimistic Concurrency (Version = 3)
  Writer A reads v=3 ──► computes v3->v4 ──► CAS(expected=3, new=4) ──► COMMIT (v=4)
  Writer B reads v=3 ──► computes v3->v4 ──► CAS(expected=3, new=4) ──► CONFLICT (retry from v=4!)

Idempotency Store
  Req 1 (key="K-9", amt=50) ──► executes charge ──► saves K-9 -> {tx:"TX-1", amt:50}
  Req 2 (key="K-9", amt=50) ──► cache HIT       ──► returns {tx:"TX-1", amt:50} (0 extra charge!)
```

> **Analogy** 🎬
>
> **Picture it — editing a wiki page vs reserving a conference room**
>
> A wiki uses Optimistic Concurrency: two editors type freely without locking the page, and whoever saves second gets an edit-conflict diff rather than overwriting the first person's edits. A conference room uses a Pessimistic Lock while booking because two teams trying to hold a meeting in the same room at once can't merge cleanly.

> **Interactive animation:** `lld-occ-vs-pessimistic`

#### When to Use It & How to Approach Problems with It

1. **Add an integer `version` field to every Aggregate Root** that can be updated concurrently from multiple sessions.
2. **Validate payload fingerprint on idempotency replay:** if a client sends `idem_key="K1"` with `$50` and later sends `idem_key="K1"` with `$90`, fail fast with `IdempotencyPayloadMismatchError`.

```python
# Optimistic Versioned Inventory Store (compare-and-swap commit)
class VersionConflictError(Exception):
    pass


class OptimisticInventory:
    def __init__(self, stock):
        self._stock = stock
        self._version = 1

    def read(self):
        return (self._stock, self._version)

    def commit_deduct(self, qty, expected_version):
        if self._version != expected_version:
            raise VersionConflictError(f"Expected v{expected_version}, found v{self._version}")
        if self._stock < qty:
            raise ValueError("Out of stock")
        self._stock -= qty
        self._version += 1
        return (self._stock, self._version)


inv = OptimisticInventory(5)
s1, v1 = inv.read()
s2, v2 = inv.read()
print(inv.commit_deduct(2, v1))  # (3, 2)
try:
    inv.commit_deduct(2, v2)
except VersionConflictError as err:
    print(err)  # Expected v1, found v2
```

- **Strength — High concurrency without holding locks across think-time or I/O.**
- **Weakness — Under extreme hot-key contention, OCC causes retry storms.** Fall back to pessimistic queuing or per-key locks when conflict rates exceed ~20–30%.

### Questions

1. Idempotent Payment Processor with Optimistic Balance Check **Idempotency + OCC**

```text
Design a PaymentService supporting charge(idem_key, account_id, amount_cents).
Guarantees: (1) retrying the exact same idem_key returns the original receipt without double-charging,
(2) reusing idem_key with a different amount raises a conflict error,
(3) concurrent balance updates never lose an update.
Compare (1) non-idempotent charging vs (2) atomic idempotency + versioned balance commit.
```

#### 1. Non-Idempotent Charge (Double-Charge Bug) **Unsafe on Retries**

When a client retries after a network timeout, the balance is debited a second time because the service has no memory of the prior request key.

```python
# Approach 1: Non-idempotent debit - network retry charges the user twice!
class NaiveBilling:
    def __init__(self, balances):
        self.balances = dict(balances)
        self.seq = 0

    def charge(self, acct, cents):
        self.balances[acct] -= cents
        self.seq += 1
        return f"TX-{self.seq}"


b = NaiveBilling({"u1": 1000})
print(b.charge("u1", 300), b.charge("u1", 300), b.balances["u1"])  # TX-1 TX-2 400
# Trade-off: Retrying one logical purchase drained 600 instead of 300!
```

```javascript
// Approach 1: Non-idempotent debit - retry charges user twice
const bal = { u1: 1000 };
let seq = 0;
const charge = (acct, cents) => { bal[acct] -= cents; return `TX-${++seq}`; };
console.log(charge("u1", 300), charge("u1", 300), bal.u1);  // TX-1 TX-2 400
// Trade-off: Unsafe across any network timeout or client retry.
```

#### 2. Idempotency-Key Guarded Service with Payload Fingerprinting (Optimal) **Exactly-Once Effect**

Store `(fingerprint, receipt)` keyed by `idem_key` inside the atomic critical section. Identical retries replay the exact saved receipt; conflicting payloads fail loudly.

```python
# Approach 2: Atomic idempotency store + payload mismatch detection
import threading


class IdempotentBillingService:
    def __init__(self, balances):
        self._lock = threading.Lock()
        self._balances = dict(balances)
        self._idem = {}  # idem_key -> (fingerprint, receipt)
        self._seq = 0

    def charge(self, idem_key, acct, cents):
        if cents <= 0:
            raise ValueError("cents must be positive")
        fingerprint = (acct, cents)
        with self._lock:
            if idem_key in self._idem:
                saved_fp, saved_receipt = self._idem[idem_key]
                if saved_fp != fingerprint:
                    raise ValueError(f"Idempotency key {idem_key} reused with different payload")
                return saved_receipt
            if self._balances.get(acct, 0) < cents:
                raise ValueError("Insufficient funds")
            self._balances[acct] -= cents
            self._seq += 1
            receipt = {"tx_id": f"TX-{self._seq}", "acct": acct, "cents": cents, "balance": self._balances[acct]}
            self._idem[idem_key] = (fingerprint, receipt)
            return receipt


svc = IdempotentBillingService({"u1": 1000})
r1 = svc.charge("K-42", "u1", 300)
r2 = svc.charge("K-42", "u1", 300)  # retry!
print(r1["tx_id"], r2["tx_id"], r2["balance"])  # TX-1 TX-1 700
try:
    svc.charge("K-42", "u1", 500)
except ValueError as err:
    print(err)  # Idempotency key K-42 reused with different payload
# Trade-off: Safe retries with zero double-charging and strict misuse detection.
```

```javascript
// Approach 2: Idempotency-key store + payload fingerprint verification
class IdempotentBillingService {
    constructor(balances) {
        this.balances = { ...balances };
        this.idem = new Map();
        this.seq = 0;
    }

    charge(idemKey, acct, cents) {
        if (cents <= 0) throw new Error("cents must be positive");
        const fp = `${acct}:${cents}`;
        if (this.idem.has(idemKey)) {
            const { fp: savedFp, receipt } = this.idem.get(idemKey);
            if (savedFp !== fp) throw new Error(`Idempotency key ${idemKey} reused with different payload`);
            return receipt;
        }
        if ((this.balances[acct] ?? 0) < cents) throw new Error("Insufficient funds");
        this.balances[acct] -= cents;
        const receipt = { txId: `TX-${++this.seq}`, acct, cents, balance: this.balances[acct] };
        this.idem.set(idemKey, { fp, receipt });
        return receipt;
    }
}

const svc = new IdempotentBillingService({ u1: 1000 });
const r1 = svc.charge("K-42", "u1", 300);
const r2 = svc.charge("K-42", "u1", 300);
console.log(r1.txId, r2.txId, r2.balance);  // TX-1 TX-1 700
try {
    svc.charge("K-42", "u1", 500);
} catch (err) {
    console.log(err.message);  // Idempotency key K-42 reused with different payload
}
// Trade-off: Retries return the exact prior receipt; mismatched reuse fails fast.
```

> **Interactive animation:** `q-idempotent-charge`

---

<a id="19-deadlocks-and-backpressure"></a>

## 19. Deadlocks, Livelocks, Starvation, Lock Ordering & Backpressure

### Theory

- **Deadlock Fix** `Canonical Lock Ordering` <!-- great -->
- **Overload Fix** `Bounded Queues + Shedding` <!-- great -->
- **Livelock Fix** `Randomized Backoff` <!-- good -->
- **Never Do** `Unbounded Queue in Production` <!-- bad -->

Even when every individual lock is correct, acquiring **multiple locks** can freeze a service forever (deadlock), spin forever making zero progress (livelock), or let an unbounded queue exhaust RAM under traffic spikes.

1. **Deadlock requires all four Coffman conditions simultaneously:** Mutual Exclusion, Hold-and-Wait, No Preemption, and **Circular Wait** (Thread 1 holds A waiting for B; Thread 2 holds B waiting for A). Break *Circular Wait* and deadlock becomes mathematically impossible!
2. **Canonical (Total) Lock Ordering breaks Circular Wait cleanly.** Whenever an operation locks two or more resources (like transferring money between `acct_a` and `acct_b`, or locking seats `[S5, S2, S9]`), sort them by a unique total key (`min(a.id, b.id)` first, then `max(a.id, b.id)`). Every thread acquires locks in strictly ascending order, so no cycle can ever form.
3. **Timed `try_lock` + randomized backoff** is a secondary defense when dynamic lock graphs cannot be ordered upfront (and breaks **livelock**, where two polite threads keep releasing and retrying in lockstep).
4. **Starvation happens when unfair locks or priorities permanently postpone low-priority work.** Fix with fair FIFO queues or priority aging (boosting wait-time priority gradually).
5. **Backpressure prevents cascading OOM crashes.** Never put an unbounded queue between producers and consumers! Use a **bounded queue** with an explicit overload policy:
   - **Block producer** (natural backpressure in pipelines),
   - **Fail fast / Load shed** (`QueueFullError` → HTTP `429`/`503` so callers back off), or
   - **Drop oldest / Drop newest** (for telemetry/metrics where freshness beats completeness).

#### Breaking Circular Wait & Applying Backpressure

```text
Deadlock (Arbitrary Order):
  T1: transfer(A -> B) locks A, waits for B ──┐
  T2: transfer(B -> A) locks B, waits for A ◄─┘ (CYCLE -> FROZEN FOREVER)

Deadlock-Free (Canonical Order A < B):
  T1: transfer(A -> B) locks A, then locks B ──► commits, releases B, A
  T2: transfer(B -> A) locks A (waits for T1), then locks B ──► commits!
```

> **Analogy** 🎬
>
> **Picture it — single-lane bridge rules & nightclub capacity**
>
> Total lock ordering is a one-way traffic rule ("always cross from North to South"): two cars can never meet nose-to-nose in the middle. Backpressure is a bouncer holding a clicker at the door: refusing entry when full keeps everyone inside safe instead of collapsing the floor.

> **Interactive animation:** `lld-deadlock-ordering`

#### When to Use It & How to Approach Problems with It

1. **Audit every method that acquires 2+ locks** (wallet transfers, multi-seat bookings, graph edge updates): sort resource IDs first and deduplicate before locking!
2. **Audit every in-memory queue or buffer in your LLD:** always specify `max_size` and state what happens when full (`REJECT`, `BLOCK`, or `DROP_OLDEST`).

```python
# Canonical lock ordering for deadlock-free multi-account transfers
import threading


class Account:
    def __init__(self, acct_id, balance):
        self.acct_id = acct_id
        self.balance = balance
        self.lock = threading.Lock()


def safe_transfer(src, dst, amount):
    if src.acct_id == dst.acct_id:
        return True
    first, second = (src, dst) if src.acct_id < dst.acct_id else (dst, src)
    with first.lock:
        with second.lock:
            if src.balance < amount:
                return False
            src.balance -= amount
            dst.balance += amount
            return True


a, b = Account("A", 500), Account("B", 500)
t1 = threading.Thread(target=lambda: [safe_transfer(a, b, 10) for _ in range(25)])
t2 = threading.Thread(target=lambda: [safe_transfer(b, a, 10) for _ in range(25)])
t1.start(); t2.start(); t1.join(); t2.join()
print(a.balance, b.balance, a.balance + b.balance)  # 500 500 1000
```

- **Strength — Zero deadlock with zero global serialization bottleneck.** Transfers on `(A, B)` and `(C, D)` run completely in parallel!
- **Weakness — Requires a strict, immutable ordering key** (e.g., `account_id` or `seat_id`).

> **Warning**
>
> Watch out for **hidden nested locks via callbacks**! If `Order.confirm()` holds `self._lock` and calls `listener.on_order_confirmed()`, and that listener calls back into `Order` or locks another service, you have an invisible deadlock waiting to happen. Always invoke callbacks/observers **after releasing locks** (open calls — Goetz).

### Questions

1. Multi-Seat Atomic Lock Acquisition with Backpressure & Load Shedding **Canonical Ordering + Bounded Admission**

```text
Scenario: A booking engine lets users atomically lock a set of seats (e.g., ["B2", "A1"])
while capping concurrent in-flight checkout admissions to `max_inflight` (load shedding).
Compare (1) unsorted lock acquisition with unbounded admission vs (2) canonical sorted
multi-lock acquisition + bounded semaphore load-shedding.
```

#### 1. Unsorted Multi-Lock Acquisition (Deadlock Risk) **Circular Wait Possible**

Locking seats in caller-supplied order (`["A1", "B2"]` vs `["B2", "A1"]`) creates an instant deadlock cycle under concurrent buyers.

```python
# Approach 1: Showing the lock order conflict when callers pass seats in different orders
def acquire_order_unsorted(req_seats):
    return list(req_seats)


u1_order = acquire_order_unsorted(["A1", "B2"])
u2_order = acquire_order_unsorted(["B2", "A1"])
# Conflict: u1 acquires A1 then waits for B2; u2 acquires B2 then waits for A1!
print(u1_order, "vs", u2_order, "cycle=", u1_order[0] == u2_order[1] and u2_order[0] == u1_order[1])  # ['A1', 'B2'] vs ['B2', 'A1'] cycle= True
# Trade-off: Unsorted acquisition guarantees eventual deadlock under overlapping multi-seat requests.
```

```javascript
// Approach 1: Unsorted multi-seat lock order creates a circular wait cycle
const u1 = ["A1", "B2"];
const u2 = ["B2", "A1"];
console.log(u1.join(">"), "vs", u2.join(">"), "cycle=", u1[0] === u2[1] && u2[0] === u1[1]);  // A1>B2 vs B2>A1 cycle= true
// Trade-off: Opposite acquisition orders deadlock immediately under concurrent buyers.
```

#### 2. Canonical Sorted Multi-Lock + Bounded Admission Shedding (Optimal) **Deadlock-Free · Overload-Safe**

Deduplicate and sort seat IDs into canonical order before acquiring locks, and guard entry with a non-blocking semaphore so excess traffic fails fast (`OVERLOADED`) instead of piling up unbounded threads.

```python
# Approach 2: Canonical sorted multi-seat locking + non-blocking load-shedding admission
import threading


class SeatLockManager:
    def __init__(self, seat_ids, max_inflight=2):
        self._locks = {s: threading.Lock() for s in seat_ids}
        self._held_by = {}
        self._admission = threading.BoundedSemaphore(max_inflight)

    def try_hold_group(self, user_id, seat_ids):
        if not self._admission.acquire(blocking=False):
            return (False, "OVERLOADED")
        ordered = sorted(set(seat_ids))  # Canonical order eliminates circular wait
        acquired = []
        try:
            for sid in ordered:
                self._locks[sid].acquire()
                acquired.append(self._locks[sid])
            if any(sid in self._held_by for sid in ordered):
                return (False, "SEAT_CONFLICT")
            for sid in ordered:
                self._held_by[sid] = user_id
            return (True, ordered)
        finally:
            for lk in reversed(acquired):
                lk.release()
            self._admission.release()


mgr = SeatLockManager(["A1", "A2", "B1", "B2"], max_inflight=2)
print(mgr.try_hold_group("Alice", ["B2", "A1"]))  # (True, ['A1', 'B2'])
print(mgr.try_hold_group("Bob", ["A1", "A2"]))    # (False, 'SEAT_CONFLICT')
print(mgr.try_hold_group("Carol", ["B1", "A2"]))  # (True, ['A2', 'B1'])
# Trade-off: Deadlock-free atomic multi-seat holds + fail-fast load shedding under spikes.
```

```javascript
// Approach 2: Canonical sorted seat locking + bounded concurrency admission gate
class SeatLockManager {
    constructor(seatIds, maxInflight = 2) {
        this.valid = new Set(seatIds);
        this.heldBy = new Map();
        this.maxInflight = maxInflight;
        this.inflight = 0;
    }

    tryHoldGroup(userId, seatIds) {
        if (this.inflight >= this.maxInflight) return [false, "OVERLOADED"];
        this.inflight++;
        try {
            const ordered = [...new Set(seatIds)].sort(); // canonical lock order
            if (ordered.some((s) => !this.valid.has(s) || this.heldBy.has(s))) {
                return [false, "SEAT_CONFLICT"];
            }
            for (const s of ordered) this.heldBy.set(s, userId);
            return [true, ordered];
        } finally {
            this.inflight--;
        }
    }
}

const mgr = new SeatLockManager(["A1", "A2", "B1", "B2"], 2);
console.log(JSON.stringify(mgr.tryHoldGroup("Alice", ["B2", "A1"])));  // [true,["A1","B2"]]
console.log(JSON.stringify(mgr.tryHoldGroup("Bob", ["A1", "A2"])));    // [false,"SEAT_CONFLICT"]
console.log(JSON.stringify(mgr.tryHoldGroup("Carol", ["B1", "A2"])));  // [true,["A2","B1"]]
// Trade-off: Canonical ordering prevents deadlocks; admission cap protects against overload.
```

> **Interactive animation:** `q-seat-canonical-lock`

---

<a id="20-events-and-resilience"></a>

## 20. Domain Events, Pub/Sub Decoupling & Resilience Primitives

### Theory

- **Decoupling** `Domain Events` <!-- great -->
- **Transient Faults** `Retry + Exp Backoff + Jitter` <!-- great -->
- **Cascading Faults** `Circuit Breaker FSM` <!-- great -->
- **Blast Radius** `Timeouts + Bulkheads` <!-- good -->

When `Order.confirm()` finishes, five downstream subsystems care: email receipts, loyalty points, analytics, warehouse picking, and fraud scoring. Calling all five synchronously inside `OrderService` turns one flaky email server into a checkout outage. **Domain Events** decouple secondary side effects, while **Resilience Primitives** (Timeouts, Retries with Jitter, Circuit Breakers, Bulkheads) protect outbound ports from cascading failures.

1. **Domain Events (DDD) record facts that already happened** (past-tense immutable records like `OrderConfirmed(order_id, total_cents, occurred_at)`). The Aggregate appends events internally; the Imperative Shell dispatches them **after** persisting the state change and releasing locks (open calls).
2. **Handler isolation:** One failing subscriber (e.g., analytics throwing an exception) must never roll back the core domain commit or prevent other subscribers from running. Wrap each listener call with error isolation / dead-letter capture.
3. **Retry with Exponential Backoff + Jitter — for transient, idempotent faults only.** Never retry non-idempotent writes without an idempotency key, and never retry `400 Bad Request` validation errors. Adding randomized **jitter** prevents synchronized "thundering herd" retry waves.
4. **Circuit Breaker State Machine — stop hammering an already-dead dependency:**
   - `CLOSED`: requests flow normally; tracks consecutive failures (or sliding failure rate).
   - `OPEN`: once failures cross `failure_threshold`, short-circuit calls *immediately* (`CircuitOpenError`) for `cooldown_sec` — freeing threads and letting the downstream recover.
   - `HALF_OPEN`: after `cooldown_sec`, let `1` probe call through; success resets to `CLOSED`, failure trips straight back to `OPEN`.
5. **Timeouts & Bulkheads:** Every outbound port call needs a strict timeout; separate semaphore pools (Bulkheads) ensure slow recommendation calls cannot consume all threads needed by checkout.

#### Circuit Breaker Finite State Machine

```text
  [CLOSED] ──(failures >= threshold)──► [OPEN] (fail fast, 0 downstream load)
     ▲                                     │
     │ probe succeeds                      │ (now >= opened_at + cooldown)
     │                                     ▼
     └─────────────────────────────── [HALF_OPEN] ──(probe fails)──► [OPEN]
```

> **Analogy** 🎬
>
> **Picture it — a household electrical breaker panel**
>
> When a toaster shorts out, the kitchen circuit breaker trips (`OPEN`) so the wire doesn't melt and burn down the house. Your bedroom lights stay on (Bulkhead). After you unplug the broken toaster, flipping the breaker back tests if the circuit is healthy (`HALF_OPEN` → `CLOSED`).

> **Interactive animation:** `lld-circuit-breaker-fsm`

#### When to Use It & How to Approach Problems with It

1. **Keep resilience policies as Decorators around outbound Ports** (`CircuitBreaker(RetryPolicy(StripeGateway))`) — never pollute domain logic with retry loops or sleep timers!
2. **Always inject a `Clock`** into Circuit Breakers and Backoff calculators so cooldown transitions test in milliseconds.

```python
# In-process Domain Event Bus with isolated subscriber failures
class EventBus:
    def __init__(self):
        self._subs = {}

    def subscribe(self, event_type, handler):
        self._subs.setdefault(event_type, []).append(handler)

    def publish(self, event_type, payload):
        errors = []
        for h in self._subs.get(event_type, ()):
            try:
                h(payload)
            except Exception as err:
                errors.append((h.__name__, str(err)))
        return errors


log = []
bus = EventBus()
def send_email(p): log.append(f"email:{p['id']}")
def flaky_analytics(p): raise RuntimeError("timeout")
def award_points(p): log.append(f"pts:{p['id']}")
bus.subscribe("OrderConfirmed", send_email)
bus.subscribe("OrderConfirmed", flaky_analytics)
bus.subscribe("OrderConfirmed", award_points)
errs = bus.publish("OrderConfirmed", {"id": "O-7"})
print(log, errs)  # ['email:O-7', 'pts:O-7'] [('flaky_analytics', 'timeout')]
```

- **Strength — Isolates blast radius and keeps core aggregates clean and fast.**
- **Weakness — Eventual consistency across subscribers.** For critical cross-service events (like payment → shipping), production systems pair domain events with a transactional outbox table.

### Questions

1. Implementing a Clock-Injected Circuit Breaker Decorator **FSM + Resilience Decorator**

```text
Build a CircuitBreaker(fn, failure_threshold, cooldown_sec, clock) protecting an unreliable
downstream payment port. Transitions: CLOSED -> OPEN on threshold failures -> HALF_OPEN after
cooldown -> CLOSED on probe success (or OPEN on probe failure).
Compare (1) naive blind retries against (2) Circuit Breaker Decorator with injected clock.
```

#### 1. Naive Unbounded Retry Loop (Amplifies Outage) **Cascading Load**

Blindly retrying a down dependency multiplies traffic by 3–5× right when the downstream is struggling to recover.

```python
# Approach 1: Blind retries hit an already-failing service repeatedly with every request
calls = 0
def flaky_port():
    global calls
    calls += 1
    raise RuntimeError("503 down")


def call_with_blind_retry(fn, retries=3):
    for _ in range(retries):
        try:
            return fn()
        except RuntimeError:
            pass
    return "FAILED"


print(call_with_blind_retry(flaky_port), call_with_blind_retry(flaky_port), "total_calls=", calls)  # FAILED FAILED total_calls= 6
# Trade-off: 2 incoming requests sent 6 doomed calls to a dead downstream service!
```

```javascript
// Approach 1: Blind retries multiply traffic on a failing downstream
let calls = 0;
const flakyPort = () => { calls++; throw new Error("503 down"); };
function blindRetry(fn, retries = 3) {
    for (let i = 0; i < retries; i++) {
        try { return fn(); } catch {}
    }
    return "FAILED";
}
console.log(blindRetry(flakyPort), blindRetry(flakyPort), "total_calls=", calls);  // FAILED FAILED total_calls= 6
// Trade-off: Amplifies outage load instead of failing fast.
```

#### 2. Clock-Injected Circuit Breaker Decorator (Optimal) **Fail-Fast · Self-Healing**

Trips to `OPEN` after `failure_threshold` failures, fails fast with zero downstream calls during cooldown, then probes once in `HALF_OPEN` to recover cleanly.

```python
# Approach 2: Explicit Circuit Breaker FSM Decorator with injected clock
class CircuitOpenError(Exception):
    pass


class CircuitBreaker:
    def __init__(self, failure_threshold, cooldown_sec, clock):
        self._threshold = failure_threshold
        self._cooldown = cooldown_sec
        self._clock = clock
        self.state = "CLOSED"
        self._failures = 0
        self._opened_at = 0

    def call(self, fn):
        if self.state == "OPEN":
            if self._clock() - self._opened_at >= self._cooldown:
                self.state = "HALF_OPEN"
            else:
                raise CircuitOpenError("Circuit is OPEN")
        try:
            res = fn()
        except Exception:
            self._failures += 1
            if self.state == "HALF_OPEN" or self._failures >= self._threshold:
                self.state = "OPEN"
                self._opened_at = self._clock()
            raise
        self._failures = 0
        self.state = "CLOSED"
        return res


now = [0]
cb = CircuitBreaker(failure_threshold=2, cooldown_sec=30, clock=lambda: now[0])
def fail(): raise RuntimeError("503")
def ok(): return "200 OK"

for _ in range(2):
    try: cb.call(fail)
    except RuntimeError: pass
print("after 2 fails:", cb.state)  # after 2 fails: OPEN
try: cb.call(ok)
except CircuitOpenError as e: print("during cooldown:", e)  # during cooldown: Circuit is OPEN
now[0] = 35
print("after cooldown:", cb.call(ok), cb.state)  # after cooldown: 200 OK CLOSED
# Trade-off: Protects downstream during outage and heals automatically once cooldown passes.
```

```javascript
// Approach 2: Explicit Circuit Breaker FSM Decorator with injected clock
class CircuitBreaker {
    constructor(threshold, cooldownSec, clock) {
        this.threshold = threshold;
        this.cooldown = cooldownSec;
        this.clock = clock;
        this.state = "CLOSED";
        this.failures = 0;
        this.openedAt = 0;
    }

    call(fn) {
        if (this.state === "OPEN") {
            if (this.clock() - this.openedAt >= this.cooldown) {
                this.state = "HALF_OPEN";
            } else {
                throw new Error("Circuit is OPEN");
            }
        }
        try {
            const res = fn();
            this.failures = 0;
            this.state = "CLOSED";
            return res;
        } catch (err) {
            this.failures++;
            if (this.state === "HALF_OPEN" || this.failures >= this.threshold) {
                this.state = "OPEN";
                this.openedAt = this.clock();
            }
            throw err;
        }
    }
}

let now = 0;
const cb = new CircuitBreaker(2, 30, () => now);
const fail = () => { throw new Error("503"); };
const ok = () => "200 OK";

for (let i = 0; i < 2; i++) { try { cb.call(fail); } catch {} }
console.log("after 2 fails:", cb.state);  // after 2 fails: OPEN
try { cb.call(ok); } catch (e) { console.log("during cooldown:", e.message); }  // during cooldown: Circuit is OPEN
now = 35;
console.log("after cooldown:", cb.call(ok), cb.state);  // after cooldown: 200 OK CLOSED
// Trade-off: Zero wasted downstream calls while OPEN; deterministic recovery test via clock.
```

> **Interactive animation:** `q-circuit-breaker-flow`

<a id="unit-5"></a>

## Unit 5 — Core Infrastructure, Library & Platform LLD

Reusable infrastructure libraries where algorithmic complexity (`O(1)` eviction, `O(log N)` scheduling), clean Strategy seams, and thread safety must work together seamlessly.

---

<a id="21-in-memory-cache"></a>

## 21. In-Memory Cache Engine: LRU, LFU, TTL & Striped Concurrency

### Theory

- **Core Ops** `O(1) get() & put()` <!-- great -->
- **Pluggable Seam** `EvictionPolicy (LRU / LFU)` <!-- great -->
- **Expiry Strategy** `Lazy + Active TTL` <!-- good -->
- **Concurrency** `Striped / Sharded Cache` <!-- great -->

Designing an **In-Memory Cache** tests whether you can combine clean LLD seams (`Storage` + `EvictionPolicy` + `Clock`) with `O(1)` pointer manipulation and high-concurrency sharding.

1. **Decouple the two volatile decisions:**
   - **Storage**: `key -> Entry(value, expires_at)` backed by a hash map.
   - **EvictionPolicy (Strategy)**: tracks access order/frequency and decides *which* key to evict when capacity is reached (`LRU`, `LFU`, `FIFO`).
2. **Why `O(1)` LRU uses Hash Map + Doubly Linked List:**
   - A hash map gives `O(1)` lookup of the list node for any key.
   - A doubly linked list lets you detach a node from anywhere and move it to the head (most-recent) or pop from the tail (least-recent) in `O(1)` without scanning.
3. **Why `O(1)` LFU uses `freq -> DoublyLinkedList` + `min_freq`:**
   - Keep a map from integer frequency `f` to an ordered list of keys with frequency `f`, plus an integer `min_freq`.
   - On `get(k)`: increment `k`'s frequency from `f` to `f+1`, move `k` to bucket `f+1`, and if bucket `f` becomes empty and `f == min_freq`, increment `min_freq`. Eviction simply pops the oldest key from `buckets[min_freq]` in `O(1)`!
4. **TTL expiration needs BOTH lazy and active cleanup:**
   - **Lazy check on `get()`:** guarantees callers *never* read an expired entry.
   - **Active background sweep (or sampling like Redis):** reclaims memory for expired keys that are never read again.
5. **Scaling concurrency via Sharded/Striped Cache:** Splitting one cache of capacity `C` into `S` independent sub-caches (each with its own lock and capacity `C // S`, routed by `hash(key) % S`) removes the single global lock bottleneck on reads (remember: even an LRU `get()` mutates the linked list, so a ReadWriteLock alone does NOT allow concurrent LRU reads!).

#### LRU vs LFU + Sharded Architecture

```text
  ShardedCache (S=16 shards)
    key ──► hash(key) % 16 ──► Shard[i] (own Lock + own EvictionPolicy + own Storage)

  LRU Internals:  HEAD [most recent] ◄──► [B] ◄──► [A] ◄──► TAIL [evict next]
  LFU Internals:  freq=1: [k3 -> k1] (min_freq=1)  |  freq=3: [k2]
```

> **Analogy** 🎬
>
> **Picture it — a chef's prep counter**
>
> LRU keeps the ingredients you just touched closest to the cutting board and puts the one sitting untouched longest back in the fridge. LFU counts how many dishes used each spice today and shelves the least-used jar first.

> **Interactive animation:** `lld-cache-lru-lfu`

#### When to Use It & How to Approach Problems with It

1. **Always check whether `get()` mutates eviction metadata.** Because LRU/LFU `get()` mutates pointers, sharding (`N` independent shards) scales far better than an RWLock.
2. **Handle edge cases explicitly:** updating an *existing* key should NOT evict another key even when the cache is at full capacity!

```python
# O(1) LRU + Lazy TTL Cache with injected Clock
from collections import OrderedDict


class LruTtlCache:
    def __init__(self, capacity, clock):
        if capacity <= 0:
            raise ValueError("capacity must be positive")
        self._cap = capacity
        self._clock = clock
        self._data = OrderedDict()  # key -> (val, expires_at)

    def get(self, key):
        if key not in self._data:
            return None
        val, exp = self._data[key]
        if exp is not None and self._clock() >= exp:
            del self._data[key]
            return None
        self._data.move_to_end(key)
        return val

    def put(self, key, val, ttl=None):
        exp = None if ttl is None else self._clock() + ttl
        if key in self._data:
            self._data.move_to_end(key)
        elif len(self._data) >= self._cap:
            self._data.popitem(last=False)  # Evict least-recently used
        self._data[key] = (val, exp)


now = [0]
c = LruTtlCache(2, clock=lambda: now[0])
c.put("a", 1, ttl=10); c.put("b", 2)
c.get("a")       # "a" becomes MRU; "b" becomes LRU
c.put("c", 3)    # evicts "b"
print(c.get("a"), c.get("b"), c.get("c"))  # 1 None 3
now[0] = 12
print(c.get("a"))  # None
```

- **Strength — `O(1)` lookup, update, and eviction with pluggable policies.**
- **Weakness — Sharding makes eviction approximate globally** (one hot shard can evict slightly earlier than another cold shard — an intentional scalability trade-off).

### Questions

1. Pluggable Eviction Cache: LRU vs `O(1)` LFU Strategy **Strategy + O(1) Data Structures**

```text
Design a Cache(capacity, eviction_policy) that swaps cleanly between LRU and LFU eviction
without changing Cache's public API. Both get() and put() must run in O(1) time.
Compare (1) LRU Policy vs (2) O(1) LFU Policy (frequency buckets + min_freq).
```

#### 1. LRU Eviction Policy (`OrderedDict` / Doubly-Linked List) **T(1) Get/Put · S(C)**

Evicts the least-recently accessed key. Great for temporal locality; vulnerable to one-off full-table scans flushing hot entries.

```python
# Approach 1: Pluggable LRU EvictionPolicy paired with Cache facade
from collections import OrderedDict


class LruPolicy:
    def __init__(self):
        self._order = OrderedDict()

    def on_access(self, key):
        if key in self._order:
            self._order.move_to_end(key)

    def on_insert(self, key):
        self._order[key] = None
        self._order.move_to_end(key)

    def evict(self):
        return self._order.popitem(last=False)[0]


class PluggableCache:
    def __init__(self, capacity, policy):
        self._cap = capacity
        self._policy = policy
        self._store = {}

    def get(self, key):
        if key not in self._store:
            return None
        self._policy.on_access(key)
        return self._store[key]

    def put(self, key, val):
        if key in self._store:
            self._store[key] = val
            self._policy.on_access(key)
            return
        if len(self._store) >= self._cap:
            victim = self._policy.evict()
            del self._store[victim]
        self._store[key] = val
        self._policy.on_insert(key)


cache = PluggableCache(2, LruPolicy())
cache.put("k1", 10); cache.put("k2", 20); cache.get("k1"); cache.put("k3", 30)
print(cache.get("k1"), cache.get("k2"), cache.get("k3"))  # 10 None 30
# Time Complexity: O(1) get/put; Space Complexity: O(capacity).
```

```javascript
// Approach 1: Pluggable LRU EvictionPolicy (JS Map preserves insertion order in O(1))
class LruPolicy {
    constructor() { this.order = new Set(); }
    onAccess(key) { this.order.delete(key); this.order.add(key); }
    onInsert(key) { this.order.add(key); }
    evict() { const first = this.order.values().next().value; this.order.delete(first); return first; }
}

class PluggableCache {
    constructor(capacity, policy) { this.cap = capacity; this.policy = policy; this.store = new Map(); }
    get(key) {
        if (!this.store.has(key)) return null;
        this.policy.onAccess(key);
        return this.store.get(key);
    }
    put(key, val) {
        if (this.store.has(key)) { this.store.set(key, val); this.policy.onAccess(key); return; }
        if (this.store.size >= this.cap) this.store.delete(this.policy.evict());
        this.store.set(key, val);
        this.policy.onInsert(key);
    }
}

const cache = new PluggableCache(2, new LruPolicy());
cache.put("k1", 10); cache.put("k2", 20); cache.get("k1"); cache.put("k3", 30);
console.log(cache.get("k1"), cache.get("k2"), cache.get("k3"));  // 10 null 30
// Time Complexity: O(1) get/put; Space Complexity: O(capacity).
```

#### 2. `O(1)` LFU Eviction Policy (Frequency Buckets + `min_freq`) **T(1) Get/Put · Scan-Resistant**

Maintains `freq[key]`, `buckets[f]` (LRU-ordered keys at frequency `f`), and `min_freq`. Ties in frequency break by LRU! Plugs into the *exact same* `PluggableCache` with zero changes to `PluggableCache`.

```python
# Approach 2: O(1) LFU Policy (frequency buckets + min_freq with LRU tie-breaker)
from collections import OrderedDict


class LfuPolicy:
    def __init__(self):
        self._freq = {}
        self._buckets = {}
        self._min_freq = 0

    def on_access(self, key):
        f = self._freq[key]
        del self._buckets[f][key]
        if not self._buckets[f]:
            del self._buckets[f]
            if self._min_freq == f:
                self._min_freq += 1
        nf = f + 1
        self._freq[key] = nf
        self._buckets.setdefault(nf, OrderedDict())[key] = None

    def on_insert(self, key):
        self._freq[key] = 1
        self._buckets.setdefault(1, OrderedDict())[key] = None
        self._min_freq = 1

    def evict(self):
        victim, _ = self._buckets[self._min_freq].popitem(last=False)
        if not self._buckets[self._min_freq]:
            del self._buckets[self._min_freq]
        del self._freq[victim]
        return victim


# Reuse the exact same cache coordinator pattern
class CacheWithPolicy:
    def __init__(self, cap, policy):
        self._cap, self._policy, self._store = cap, policy, {}
    def get(self, k):
        if k not in self._store: return None
        self._policy.on_access(k)
        return self._store[k]
    def put(self, k, v):
        if k in self._store:
            self._store[k] = v; self._policy.on_access(k); return
        if len(self._store) >= self._cap:
            del self._store[self._policy.evict()]
        self._store[k] = v; self._policy.on_insert(k)


c = CacheWithPolicy(2, LfuPolicy())
c.put("hot", 1); c.get("hot"); c.get("hot")  # freq("hot") = 3
c.put("cold", 2)                              # freq("cold") = 1 (more recent than hot!)
c.put("new", 3)                               # LFU evicts "cold", keeps "hot"!
print(c.get("hot"), c.get("cold"), c.get("new"))  # 1 None 3
# Time Complexity: O(1) get/put/evict; Space Complexity: O(capacity).
```

```javascript
// Approach 2: O(1) LFU Policy (frequency buckets + minFreq with LRU tie-breaker)
class LfuPolicy {
    constructor() { this.freq = new Map(); this.buckets = new Map(); this.minFreq = 0; }
    onAccess(key) {
        const f = this.freq.get(key);
        const bucket = this.buckets.get(f);
        bucket.delete(key);
        if (bucket.size === 0) {
            this.buckets.delete(f);
            if (this.minFreq === f) this.minFreq++;
        }
        const nf = f + 1;
        this.freq.set(key, nf);
        if (!this.buckets.has(nf)) this.buckets.set(nf, new Set());
        this.buckets.get(nf).add(key);
    }
    onInsert(key) {
        this.freq.set(key, 1);
        if (!this.buckets.has(1)) this.buckets.set(1, new Set());
        this.buckets.get(1).add(key);
        this.minFreq = 1;
    }
    evict() {
        const bucket = this.buckets.get(this.minFreq);
        const victim = bucket.values().next().value;
        bucket.delete(victim);
        if (bucket.size === 0) this.buckets.delete(this.minFreq);
        this.freq.delete(victim);
        return victim;
    }
}

class CacheWithPolicy {
    constructor(cap, policy) { this.cap = cap; this.policy = policy; this.store = new Map(); }
    get(k) { if (!this.store.has(k)) return null; this.policy.onAccess(k); return this.store.get(k); }
    put(k, v) {
        if (this.store.has(k)) { this.store.set(k, v); this.policy.onAccess(k); return; }
        if (this.store.size >= this.cap) this.store.delete(this.policy.evict());
        this.store.set(k, v); this.policy.onInsert(k);
    }
}

const c = new CacheWithPolicy(2, new LfuPolicy());
c.put("hot", 1); c.get("hot"); c.get("hot");
c.put("cold", 2);
c.put("new", 3);
console.log(c.get("hot"), c.get("cold"), c.get("new"));  // 1 null 3
// Time Complexity: O(1) get/put/evict; Space Complexity: O(capacity).
```

> **Interactive animation:** `q-cache-lru-vs-lfu`

---

<a id="22-rate-limiter"></a>

## 22. Rate Limiter Library: Token Bucket, Leaky Bucket & Sliding Window

### Theory

- **Burst-Friendly** `Token Bucket (O(1) Space)` <!-- great -->
- **Smooth Output** `Leaky Bucket` <!-- good -->
- **Exact Window** `Sliding Window Log / Counter` <!-- good -->
- **Critical Rule** `Monotonic Clock (Never Wall Clock)` <!-- great -->

A **Rate Limiter** protects APIs and downstream services from abuse and traffic spikes by enforcing quotas per client/tenant/route (`allow(key) -> Decision(allowed, remaining, retry_after)`). Good LLD separates **quota lookup / key routing**, **algorithm Strategy**, **monotonic clock**, and **per-key concurrency**.

1. **Token Bucket (most common in production APIs):**
   - Each key holds a bucket with `capacity` (max burst) and `refill_rate` (tokens/sec).
   - **Lazy refill on arrival** (no background timer thread needed!): `tokens = min(capacity, tokens + (now - last_ts) * rate)`. If `tokens >= 1`, deduct 1 and allow; else reject with `retry_after = (1 - tokens) / rate`.
   - `O(1)` time and `O(1)` memory per key; permits controlled short bursts while enforcing the long-term average rate.
2. **Leaky Bucket (queue/smoothing):** Requests drip out at a fixed constant rate; excess requests overflow and drop. Smooths bursty input into flat steady outflow.
3. **Fixed Window Counter vs Sliding Window Log vs Sliding Window Counter:**
   - **Fixed Window** (`count[floor(now/W)]`) is `O(1)` memory but suffers the **boundary burst bug** (2× allowed traffic right across a minute boundary!).
   - **Sliding Window Log** stores exact timestamps in a deque (`popleft` while `<= now - W`): 100% accurate, `O(limit)` memory per key.
   - **Sliding Window Counter** blends current and previous fixed windows weighted by overlap ratio: `O(1)` memory and eliminates almost all boundary spikes!
4. **Always use a monotonic clock (`time.monotonic()`)** — never wall-clock time (`time.time()`), which can jump backward on NTP adjustments and break `now - last_ts`.

#### Comparing the Three Main Rate-Limiting Algorithms

```text
Token Bucket:          [Refill at R/s] ──► (Bucket cap B) ──► allows burst up to B, avg R/s
Sliding Window Log:    Deque [t1, t2, t3] ──► evict <= now-W ──► exact count, O(limit) RAM
Sliding Window Counter: prev_count * (1 - elapsed/W) + curr_count ──► O(1) RAM, smooth edge
```

> **Analogy** 🎬
>
> **Picture it — subway turnstile tokens vs a nightclub 60-second clicker**
>
> Token Bucket hands you a refillable pouch of transit tokens so you can pass a small group through quickly, then wait for new tokens to mint. Sliding Window Log checks the exact timestamp of every person who entered in the last 60 seconds.

> **Interactive animation:** `lld-rate-limiter-algos`

#### When to Use It & How to Approach Problems with It

1. **Return rich `RateLimitDecision(allowed, remaining, retry_after_sec)`** — never just a bare boolean — so HTTP middleware can emit standard `Retry-After` and `X-RateLimit-Remaining` headers.
2. **Guard per-key state with striped locks** and periodically evict idle keys (TTL) so millions of one-time IPs don't leak memory.

```python
# O(1) Lazy Token Bucket returning rich RateLimitDecision
from dataclasses import dataclass


@dataclass(frozen=True)
class Decision:
    allowed: bool
    remaining: int
    retry_after: float


class TokenBucket:
    def __init__(self, capacity, refill_per_sec, clock):
        self._cap = float(capacity)
        self._rate = float(refill_per_sec)
        self._clock = clock
        self._tokens = float(capacity)
        self._last = clock()

    def allow(self, cost=1):
        now = self._clock()
        elapsed = max(0.0, now - self._last)
        self._tokens = min(self._cap, self._tokens + elapsed * self._rate)
        self._last = now
        if self._tokens >= cost:
            self._tokens -= cost
            return Decision(True, int(self._tokens), 0.0)
        wait = (cost - self._tokens) / self._rate
        return Decision(False, 0, round(wait, 2))


t = [0.0]
tb = TokenBucket(capacity=2, refill_per_sec=0.5, clock=lambda: t[0])
print(tb.allow().allowed, tb.allow().allowed, tb.allow().retry_after)  # True True 2.0
t[0] = 2.0
print(tb.allow().allowed)  # True
```

- **Strength — Lazy refill needs zero background threads and runs in `O(1)` time & memory.**
- **Weakness — Single-process memory state doesn't coordinate across a fleet** (multi-node rate limiting pushes the exact same algorithm into a Redis Lua script).

### Questions

1. Multi-Tenant Rate Limiter: Token Bucket vs Sliding Window Log Strategy **Pluggable Policy + Rich Decisions**

```text
Design a RateLimiter(policy_factory) supporting per-user quotas with swappable algorithms.
Compare (1) Token Bucket (O(1) memory, burst-friendly) vs (2) Sliding Window Log
(exact rolling window, O(limit) memory) on the same request timestamps.
```

#### 1. Token Bucket Strategy (Lazy Refill) **T(1), S(1) per Key**

Refills tokens lazily on every call; allows burst up to `capacity` and computes exact `retry_after` when empty.

```python
# Approach 1: Per-key RateLimiter using Token Bucket strategy (O(1) memory per key)
class TokenBucketLimiter:
    def __init__(self, capacity, refill_per_sec, clock):
        self._cap = capacity
        self._rate = refill_per_sec
        self._clock = clock
        self._state = {}  # key -> [tokens, last_ts]

    def allow(self, key):
        now = self._clock()
        tokens, last = self._state.get(key, [float(self._cap), now])
        tokens = min(float(self._cap), tokens + max(0.0, now - last) * self._rate)
        if tokens >= 1.0:
            self._state[key] = [tokens - 1.0, now]
            return True
        self._state[key] = [tokens, now]
        return False


now = [0.0]
rl = TokenBucketLimiter(capacity=2, refill_per_sec=1.0, clock=lambda: now[0])
out = []
for ts in (0.0, 0.1, 0.2, 1.2):
    now[0] = ts
    out.append(rl.allow("u1"))
print(out)  # [True, True, False, True]
# Time Complexity: O(1); Space Complexity: O(1) per active key.
```

```javascript
// Approach 1: Per-key Token Bucket rate limiter (O(1) time & space per key)
class TokenBucketLimiter {
    constructor(capacity, refillPerSec, clock) {
        this.cap = capacity; this.rate = refillPerSec; this.clock = clock;
        this.state = new Map();
    }
    allow(key) {
        const now = this.clock();
        const cur = this.state.get(key) ?? { tokens: this.cap, last: now };
        const tokens = Math.min(this.cap, cur.tokens + Math.max(0, now - cur.last) * this.rate);
        if (tokens >= 1) {
            this.state.set(key, { tokens: tokens - 1, last: now });
            return true;
        }
        this.state.set(key, { tokens, last: now });
        return false;
    }
}

let now = 0;
const rl = new TokenBucketLimiter(2, 1.0, () => now);
const out = [0.0, 0.1, 0.2, 1.2].map((ts) => { now = ts; return rl.allow("u1"); });
console.log(JSON.stringify(out));  // [true,true,false,true]
// Time Complexity: O(1); Space Complexity: O(1) per active key.
```

#### 2. Sliding Window Log Strategy (Exact Rolling Window) **T(1) Amortized, S(Limit) per Key**

Maintains a timestamp deque per key, evicting entries older than `now - window_sec`. Guarantees zero boundary-burst violations at the cost of storing up to `limit` timestamps per key.

```python
# Approach 2: Sliding Window Log rate limiter (100% exact rolling window)
from collections import deque


class SlidingWindowLogLimiter:
    def __init__(self, limit, window_sec, clock):
        self._limit = limit
        self._window = window_sec
        self._clock = clock
        self._logs = {}

    def allow(self, key):
        now = self._clock()
        q = self._logs.setdefault(key, deque())
        cutoff = now - self._window
        while q and q[0] <= cutoff:
            q.popleft()
        if len(q) >= self._limit:
            return False
        q.append(now)
        return True


now = [0.0]
rl = SlidingWindowLogLimiter(limit=2, window_sec=1.0, clock=lambda: now[0])
out = []
for ts in (0.0, 0.4, 0.9, 1.05):
    now[0] = ts
    out.append(rl.allow("u1"))
print(out)  # [True, True, False, True]
# Time Complexity: O(1) amortized (each timestamp appended & popped once); Space: O(limit) per key.
```

```javascript
// Approach 2: Sliding Window Log rate limiter (exact rolling window)
class SlidingWindowLogLimiter {
    constructor(limit, windowSec, clock) {
        this.limit = limit; this.window = windowSec; this.clock = clock;
        this.logs = new Map();
    }
    allow(key) {
        const now = this.clock();
        if (!this.logs.has(key)) this.logs.set(key, []);
        const q = this.logs.get(key);
        const cutoff = now - this.window;
        while (q.length && q[0] <= cutoff) q.shift();
        if (q.length >= this.limit) return false;
        q.push(now);
        return true;
    }
}

let now = 0;
const rl = new SlidingWindowLogLimiter(2, 1.0, () => now);
const out = [0.0, 0.4, 0.9, 1.05].map((ts) => { now = ts; return rl.allow("u1"); });
console.log(JSON.stringify(out));  // [true,true,false,true]
// Time Complexity: O(1) amortized; Space Complexity: O(limit) per active key.
```

> **Interactive animation:** `q-rate-limiter-compare`

---

<a id="23-logging-framework"></a>

## 23. Asynchronous Logging & Telemetry Sink Pipeline

### Theory

- **Core Pipeline** `Filter -> Format -> Async Queue -> Sinks` <!-- great -->
- **Patterns** `Chain / Strategy / Observer / Bounded Buffer` <!-- good -->
- **Overload Policy** `Drop Low-Level vs Block` <!-- great -->
- **Critical Rule** `Never Block Hot Request Thread on Disk I/O` <!-- bad -->

A production **Logging Framework** (like Log4j2, Zap, or Python `logging` + `QueueHandler`) is a textbook example of separating **message capture**, **severity filtering**, **structured formatting**, **asynchronous buffering**, and **pluggable output sinks**.

1. **Four clean, orthogonal components:**
   - `LogRecord` (immutable Value Object): `(timestamp, level, logger_name, message, context_dict)`.
   - `LevelFilter` (`DEBUG < INFO < WARN < ERROR`): drops below-threshold records *before* expensive string formatting or serialization!
   - `Formatter` (Strategy): renders a `LogRecord` as plain text, JSON, or key-value logfmt.
   - `LogSink` / `Appender` (Observer / Strategy): writes formatted records to Console, Rotating File, or Remote HTTP collector — each sink can even carry its own minimum level (e.g., `INFO+` to console, `ERROR+` to PagerDuty).
2. **Synchronous vs Asynchronous Logging:**
   - Writing directly to disk or network inside `logger.info(...)` puts slow disk/socket latency on your hot request path (and locks every thread behind one file handle!).
   - An **Async Logger** pushes immutable `LogRecord`s into a **bounded ring/queue** in microseconds; a dedicated background flusher thread batches and writes them to sinks.
3. **Explicit overload policy (Backpressure):** When the bounded log queue fills during an incident spike, NEVER allow logging to OOM or deadlock the application! Drop `DEBUG`/`INFO` messages (and increment a `dropped_logs` counter) while preserving `ERROR` records, and always provide `shutdown(flush=True)` so buffered logs drain cleanly on process exit.

#### Structured Async Logging Pipeline

```text
  App Thread: logger.error("db down", {"host":"db1"})
       │ (level >= threshold?)
       ▼
  [Immutable LogRecord] ──► [Bounded Queue (cap=1024)] ──► (returns immediately!)
                                       │
                              Background Flusher
                                       ▼
                     ┌─────────────────┴─────────────────┐
                     ▼                                   ▼
            [ConsoleSink (Text)]              [AlertSink (JSON, ERROR only)]
```

> **Analogy** 🎬
>
> **Picture it — a restaurant order spike & kitchen printer**
>
> Servers don't hand-carve tickets into stone tablets while tables wait — they tap an order into a fast buffer and walk right back to guests, while the kitchen printer and receipt archive print asynchronously from the queue.

> **Interactive animation:** `lld-async-logger-pipeline`

#### When to Use It & How to Approach Problems with It

1. **Always check level BEFORE building expensive payloads** (lazy evaluation or structured dict fields instead of eager f-strings for `DEBUG` logs).
2. **Isolate sink errors:** if the remote HTTP log collector times out, the local Console/File sink must still receive the log!

```python
# Structured Logger with per-sink level threshold + pluggable Formatter
from dataclasses import dataclass

LEVELS = {"DEBUG": 10, "INFO": 20, "WARN": 30, "ERROR": 40}


@dataclass(frozen=True)
class LogRecord:
    ts: int
    level: str
    msg: str
    fields: tuple


class MemorySink:
    def __init__(self, min_level, formatter):
        self.min_level = LEVELS[min_level]
        self._fmt = formatter
        self.lines = []

    def emit(self, rec):
        if LEVELS[rec.level] >= self.min_level:
            self.lines.append(self._fmt(rec))


class Logger:
    def __init__(self, min_level, sinks, clock):
        self._min = LEVELS[min_level]
        self._sinks = list(sinks)
        self._clock = clock

    def log(self, level, msg, **fields):
        if LEVELS[level] < self._min:
            return
        rec = LogRecord(self._clock(), level, msg, tuple(sorted(fields.items())))
        for s in self._sinks:
            s.emit(rec)


all_sink = MemorySink("INFO", lambda r: f"[{r.level}] {r.msg} {dict(r.fields)}")
err_sink = MemorySink("ERROR", lambda r: f"ALERT:{r.msg}")
lg = Logger("INFO", [all_sink, err_sink], clock=lambda: 100)
lg.log("DEBUG", "trace")
lg.log("INFO", "started", port=8080)
lg.log("ERROR", "disk full", pct=99)
print(len(all_sink.lines), err_sink.lines)  # 2 ['ALERT:disk full']
```

- **Strength — Decouples hot-path latency from slow I/O sinks and isolates failing appenders.**
- **Weakness — Buffered async logs can be lost on abrupt `SIGKILL`** unless flushed explicitly on graceful shutdown.

### Questions

1. Async Bounded Logger with Priority-Aware Drop Policy & Graceful Flush **Bounded Queue + Drop Counter**

```text
Design an AsyncLogger with a bounded buffer of size `cap`. When the buffer is full,
drop DEBUG/INFO records (incrementing `dropped`), while still evicting a queued INFO
record if needed so an ERROR record is never lost.
Compare (1) synchronous direct sink dispatch vs (2) bounded async buffer + background flush.
```

#### 1. Synchronous Direct Sink Dispatch (Baseline) **Zero Queue · Blocks Caller**

Simple and crash-safe, but every caller thread pays the full latency of all sinks sequentially.

```python
# Approach 1: Synchronous fan-out (simple, zero drops, but blocks caller on slowest sink)
class SyncLogger:
    def __init__(self, sinks):
        self._sinks = sinks

    def log(self, level, msg):
        for s in self._sinks:
            s(f"{level}:{msg}")


out = []
lg = SyncLogger([out.append])
lg.log("INFO", "boot"); lg.log("ERROR", "boom")
print(out)  # ['INFO:boot', 'ERROR:boom']
# Trade-off: Zero async complexity, but slow file/network sinks stall application threads.
```

```javascript
// Approach 1: Synchronous fan-out (blocks caller on every sink write)
class SyncLogger {
    constructor(sinks) { this.sinks = sinks; }
    log(level, msg) { for (const s of this.sinks) s(`${level}:${msg}`); }
}
const out = [];
const lg = new SyncLogger([(x) => out.push(x)]);
lg.log("INFO", "boot"); lg.log("ERROR", "boom");
console.log(JSON.stringify(out));  // ["INFO:boot","ERROR:boom"]
// Trade-off: Simple, but slow sinks directly add latency to hot request paths.
```

#### 2. Priority-Aware Bounded Async Buffer with Graceful Drain (Optimal) **Non-Blocking · Preserves Errors**

Queues immutable records up to `cap`, tracks dropped low-severity logs under pressure, prioritizes `ERROR` over queued `INFO`, and flushes deterministically via `flush()`.

```python
# Approach 2: Bounded async log buffer with error-preserving drop policy & graceful flush
from collections import deque


class BufferedAsyncLogger:
    PRIO = {"DEBUG": 10, "INFO": 20, "WARN": 30, "ERROR": 40}

    def __init__(self, capacity, sinks):
        self._cap = capacity
        self._sinks = list(sinks)
        self._buf = deque()
        self.dropped = 0

    def enqueue(self, level, msg):
        if len(self._buf) < self._cap:
            self._buf.append((level, msg))
            return True
        # Buffer full: if incoming is ERROR, evict oldest lower-severity entry
        if self.PRIO[level] >= self.PRIO["ERROR"]:
            for idx, (lv, _) in enumerate(self._buf):
                if self.PRIO[lv] < self.PRIO["ERROR"]:
                    del self._buf[idx]
                    self.dropped += 1
                    self._buf.append((level, msg))
                    return True
        self.dropped += 1
        return False

    def flush(self):
        while self._buf:
            lv, msg = self._buf.popleft()
            for s in self._sinks:
                try:
                    s(f"{lv}:{msg}")
                except Exception:
                    pass  # Isolate sink failure


written = []
logger = BufferedAsyncLogger(capacity=2, sinks=[written.append])
logger.enqueue("INFO", "req-1")
logger.enqueue("INFO", "req-2")
logger.enqueue("INFO", "req-3")   # dropped
logger.enqueue("ERROR", "db-err") # evicts INFO req-1 so ERROR survives!
logger.flush()
print(written, "dropped=", logger.dropped)  # ['INFO:req-2', 'ERROR:db-err'] dropped= 2
# Trade-off: Bounded memory, non-blocking hot path, and errors survive overload spikes.
```

```javascript
// Approach 2: Bounded async log buffer with error-preserving drop policy & flush
class BufferedAsyncLogger {
    static PRIO = { DEBUG: 10, INFO: 20, WARN: 30, ERROR: 40 };
    constructor(cap, sinks) { this.cap = cap; this.sinks = sinks; this.buf = []; this.dropped = 0; }

    enqueue(level, msg) {
        if (this.buf.length < this.cap) { this.buf.push([level, msg]); return true; }
        if (BufferedAsyncLogger.PRIO[level] >= BufferedAsyncLogger.PRIO.ERROR) {
            const idx = this.buf.findIndex(([lv]) => BufferedAsyncLogger.PRIO[lv] < BufferedAsyncLogger.PRIO.ERROR);
            if (idx !== -1) {
                this.buf.splice(idx, 1);
                this.dropped++;
                this.buf.push([level, msg]);
                return true;
            }
        }
        this.dropped++;
        return false;
    }

    flush() {
        while (this.buf.length) {
            const [lv, msg] = this.buf.shift();
            for (const s of this.sinks) {
                try { s(`${lv}:${msg}`); } catch {}
            }
        }
    }
}

const written = [];
const logger = new BufferedAsyncLogger(2, [(x) => written.push(x)]);
logger.enqueue("INFO", "req-1");
logger.enqueue("INFO", "req-2");
logger.enqueue("INFO", "req-3");
logger.enqueue("ERROR", "db-err");
logger.flush();
console.log(JSON.stringify(written), "dropped=", logger.dropped);  // ["INFO:req-2","ERROR:db-err"] dropped= 2
// Trade-off: Protects RAM under log storms while ensuring ERROR events aren't silently lost.
```

> **Interactive animation:** `q-async-logger-drop`

---

<a id="24-task-scheduler"></a>

## 24. Thread Pool, Task Scheduler & Delayed Job Queue

### Theory

- **Core Structure** `Min-Heap keyed by next_run_ts` <!-- great -->
- **Wait Strategy** `Condition.wait(timeout=delta)` <!-- great -->
- **Cancellation** `Lazy Tombstone Flag (O(1))` <!-- great -->
- **Execution** `Fixed Worker Pool + Graceful Shutdown` <!-- good -->

A **Task Scheduler / Delayed Job Queue** (like Java's `ScheduledThreadPoolExecutor`, Go timers, or Celery beat) runs one-shot delayed tasks (`schedule_once`), fixed-rate recurring tasks (`schedule_fixed_rate`), and fixed-delay recurring tasks (`schedule_fixed_delay`) on a bounded pool of worker threads without busy-looping.

1. **Min-Heap + Condition Variable beats 1-thread-per-task and beats sleep-polling:**
   - Store scheduled jobs in a **min-heap** ordered by `(run_at, seq_id)` so the earliest due job is always at `heap[0]` in `O(1)` peek and `O(log N)` insert/pop.
   - The dispatcher thread peeks `heap[0]`: if `heap[0].run_at > now`, it calls `cond.wait(timeout=run_at - now)`. Whenever a *new* task arrives earlier than `heap[0]`, `schedule()` calls `cond.notify()` to wake the dispatcher immediately!
2. **Fixed-Rate vs Fixed-Delay recurring semantics:**
   - **Fixed-Rate (`period`):** next run = `scheduled_at + period` (preserves steady cadence like "every 10s on the tick").
   - **Fixed-Delay (`delay`):** next run = `finished_at + delay` (guarantees a breathing gap after slow jobs so runs never overlap!).
3. **O(1) Lazy Cancellation:** Removing an arbitrary item from the middle of a binary heap costs `O(N)` to find. Instead, give every scheduled handle a `cancelled = True` flag (tombstone): when the dispatcher pops a cancelled task, it discards it in `O(1)`.
4. **Separate Dispatcher from Worker Pool:** Never run user task callbacks directly on the dispatcher thread! A slow 5-second task would block every other due task in the heap. Dispatch due tasks into a bounded `WorkerPool` and support `shutdown(wait=True)` to drain cleanly.

#### Delayed Task Scheduler Architecture

```text
  schedule(fn, delay) ──► Min-Heap [(t=12, J2), (t=15, J1), (t=30, J3)]
                                   │ (cond.wait until heap[0].run_at)
                                   ▼
                             [Dispatcher] ──► [Bounded Ready Queue] ──► [Workers 1..W]
```

> **Analogy** 🎬
>
> **Picture it — a kitchen expo board with a single egg timer**
>
> Instead of hiring one cook to stare at every simmering pot (1 thread per task), the expo chef keeps tickets sorted by finish time (min-heap), sets *one* timer for the earliest dish (`cond.wait(delta)`), resets it if a rush order jumps to the front, and hands ready tickets to line cooks (worker pool).

> **Interactive animation:** `lld-task-scheduler-heap`

#### When to Use It & How to Approach Problems with It

1. **Always include a monotonic tie-breaker `seq`** in heap tuples `(run_at, seq, task)` so equal timestamps never try to compare two `Task` objects (which raises `TypeError` in Python!).
2. **Wrap task execution in `try/except`** so one crashing user callback never kills a worker thread or stops a recurring schedule unexpectedly.

```python
# Deterministic Min-Heap Task Scheduler with O(1) lazy cancel & fixed-delay recurrence
import heapq


class TaskHandle:
    def __init__(self, task_id, fn, interval=None):
        self.task_id = task_id
        self.fn = fn
        self.interval = interval
        self.cancelled = False

    def cancel(self):
        self.cancelled = True


class InMemoryScheduler:
    def __init__(self, clock):
        self._clock = clock
        self._heap = []
        self._seq = 0

    def schedule(self, delay, fn, interval=None):
        self._seq += 1
        handle = TaskHandle(self._seq, fn, interval)
        heapq.heappush(self._heap, (self._clock() + delay, self._seq, handle))
        return handle

    def tick(self):
        ran = []
        now = self._clock()
        while self._heap and self._heap[0][0] <= now:
            run_at, _, handle = heapq.heappop(self._heap)
            if handle.cancelled:
                continue
            ran.append(handle.fn())
            if handle.interval is not None and not handle.cancelled:
                self._seq += 1
                heapq.heappush(self._heap, (run_at + handle.interval, self._seq, handle))
        return ran


now = [0]
sched = InMemoryScheduler(clock=lambda: now[0])
h1 = sched.schedule(5, lambda: "ping", interval=10)
h2 = sched.schedule(8, lambda: "cancel-me")
h2.cancel()
now[0] = 16
print(sched.tick())  # ['ping', 'ping']
```

- **Strength — `O(log N)` scheduling, `O(1)` cancellation, zero busy-waiting.**
- **Weakness — Lazy tombstones stay in RAM until their scheduled `run_at` arrives** (compact heap only if cancelled count exceeds 50% of heap size).

### Questions

1. Delayed & Recurring Task Scheduler: Linear Scan vs Min-Heap + Lazy Cancel **T(log N) vs T(N)**

```text
Implement a TaskScheduler supporting schedule_once(delay, fn), schedule_fixed_rate(delay, period, fn),
cancel(handle), and run_due(now).
Compare (1) scanning an unsorted task list on every tick vs (2) a Min-Heap with monotonic
tie-breakers and O(1) lazy cancellation.
```

#### 1. Unsorted List Poll Scan (Baseline) **T(N) per Tick · Poor at Scale**

Inspecting every registered task on every clock tick degrades linearly as thousands of future jobs accumulate.

```python
# Approach 1: Linear scan over all tasks every tick (O(N) even when 0 tasks are due)
class LinearScheduler:
    def __init__(self):
        self.tasks = []

    def schedule_once(self, run_at, name):
        self.tasks.append([run_at, name, False])

    def run_due(self, now):
        due = []
        for t in self.tasks:
            if not t[2] and t[0] <= now:
                t[2] = True
                due.append(t[1])
        return sorted(due)


s = LinearScheduler()
s.schedule_once(10, "B"); s.schedule_once(5, "A"); s.schedule_once(20, "C")
print(s.run_due(12))  # ['A', 'B']
# Time Complexity: O(N) per tick regardless of how many tasks are actually due.
```

```javascript
// Approach 1: Linear scan over all tasks every tick
class LinearScheduler {
    constructor() { this.tasks = []; }
    scheduleOnce(runAt, name) { this.tasks.push({ runAt, name, done: false }); }
    runDue(now) {
        const due = [];
        for (const t of this.tasks) {
            if (!t.done && t.runAt <= now) { t.done = true; due.push(t.name); }
        }
        return due.sort();
    }
}
const s = new LinearScheduler();
s.scheduleOnce(10, "B"); s.scheduleOnce(5, "A"); s.scheduleOnce(20, "C");
console.log(JSON.stringify(s.runDue(12)));  // ["A","B"]
// Time Complexity: O(N) per tick even if nothing is due.
```

#### 2. Min-Heap Scheduler with Fixed-Rate, Fixed-Delay & Lazy Cancel (Optimal) **T(K log N) for K Due Tasks**

Only pops tasks whose `run_at <= now`, skips cancelled handles in `O(1)`, and reschedules recurring jobs cleanly according to `fixed_rate` vs `fixed_delay`.

```python
# Approach 2: Min-Heap scheduler with fixed-rate / fixed-delay modes & O(1) lazy cancellation
import heapq


class ScheduledTask:
    def __init__(self, name, period=None, mode="once", duration=0):
        self.name = name
        self.period = period
        self.mode = mode  # "once" | "fixed_rate" | "fixed_delay"
        self.duration = duration
        self.cancelled = False


class HeapScheduler:
    def __init__(self):
        self._heap = []
        self._seq = 0

    def submit(self, run_at, task):
        self._seq += 1
        heapq.heappush(self._heap, (run_at, self._seq, task))
        return task

    def run_until(self, now):
        executed = []
        while self._heap and self._heap[0][0] <= now:
            run_at, _, task = heapq.heappop(self._heap)
            if task.cancelled:
                continue
            executed.append((run_at, task.name))
            if task.mode == "fixed_rate":
                self.submit(run_at + task.period, task)
            elif task.mode == "fixed_delay":
                self.submit(run_at + task.duration + task.period, task)
        return executed


sched = HeapScheduler()
sched.submit(0, ScheduledTask("rate", period=10, mode="fixed_rate", duration=3))
sched.submit(0, ScheduledTask("delay", period=10, mode="fixed_delay", duration=3))
c = sched.submit(5, ScheduledTask("ghost"))
c.cancelled = True
print(sched.run_until(20))  # [(0, 'rate'), (0, 'delay'), (10, 'rate'), (13, 'delay'), (20, 'rate')]
# Time Complexity: O(log N) per submit/pop; O(1) lazy cancellation.
```

```javascript
// Approach 2: Binary Min-Heap scheduler with fixed_rate / fixed_delay & O(1) cancel
class MinHeap {
    constructor() { this.a = []; }
    push(x) {
        this.a.push(x);
        let i = this.a.length - 1;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (this.a[p].runAt < this.a[i].runAt || (this.a[p].runAt === this.a[i].runAt && this.a[p].seq < this.a[i].seq)) break;
            [this.a[p], this.a[i]] = [this.a[i], this.a[p]];
            i = p;
        }
    }
    peek() { return this.a[0]; }
    pop() {
        const top = this.a[0], last = this.a.pop();
        if (this.a.length) {
            this.a[0] = last;
            let i = 0;
            while (true) {
                let s = i, l = 2 * i + 1, r = 2 * i + 2;
                const cmp = (x, y) => x.runAt < y.runAt || (x.runAt === y.runAt && x.seq < y.seq);
                if (l < this.a.length && cmp(this.a[l], this.a[s])) s = l;
                if (r < this.a.length && cmp(this.a[r], this.a[s])) s = r;
                if (s === i) break;
                [this.a[i], this.a[s]] = [this.a[s], this.a[i]];
                i = s;
            }
        }
        return top;
    }
}

class HeapScheduler {
    constructor() { this.heap = new MinHeap(); this.seq = 0; }
    submit(runAt, task) { this.heap.push({ runAt, seq: ++this.seq, task }); return task; }
    runUntil(now) {
        const out = [];
        while (this.heap.peek() && this.heap.peek().runAt <= now) {
            const { runAt, task } = this.heap.pop();
            if (task.cancelled) continue;
            out.push([runAt, task.name]);
            if (task.mode === "fixed_rate") this.submit(runAt + task.period, task);
            else if (task.mode === "fixed_delay") this.submit(runAt + task.duration + task.period, task);
        }
        return out;
    }
}

const sched = new HeapScheduler();
sched.submit(0, { name: "rate", period: 10, mode: "fixed_rate", duration: 3, cancelled: false });
sched.submit(0, { name: "delay", period: 10, mode: "fixed_delay", duration: 3, cancelled: false });
const ghost = sched.submit(5, { name: "ghost", mode: "once", cancelled: false });
ghost.cancelled = true;
console.log(JSON.stringify(sched.runUntil(20)));  // [[0,"rate"],[0,"delay"],[10,"rate"],[13,"delay"],[20,"rate"]]
// Time Complexity: O(log N) per submit/pop; O(1) lazy cancellation.
```

> **Interactive animation:** `q-scheduler-heap-recurrence`

---

<a id="25-pubsub-broker"></a>

## 25. In-Memory Pub/Sub Broker & Consumer Groups

### Theory

- **Core Model** `Append-Only Log + Per-Subscriber Offset` <!-- great -->
- **Replay** `reset_offset(topic, group, idx)` <!-- great -->
- **Fault Isolation** `Dead-Letter Queue (DLQ)` <!-- good -->
- **Key Difference** `Fan-Out Groups vs Competing Workers` <!-- good -->

A naive Observer list (`for cb in listeners: cb(msg)`) breaks down fast: slow subscribers stall publishers, missed messages can't be replayed, and failed deliveries vanish forever. Modeling an **In-Memory Pub/Sub Broker** like Kafka/NATS with an **append-only topic log** and **explicit subscriber offsets** solves all three cleanly.

1. **Topics own an immutable append-only message log (`messages[0..N-1]`).** Publishing simply appends `Message(offset, key, payload)` in `O(1)` and never mutates prior entries.
2. **Subscribers / Consumer Groups track their own `next_offset` independently:**
   - **Pub/Sub Fan-Out (different groups):** Group `"email"` and Group `"analytics"` each keep their own offset, so *every* group receives every message independently.
   - **Competing Consumers (workers inside ONE group):** Multiple workers share one group offset so each message is processed by **one** worker in that group (work scaling).
3. **Replay & Slow-Consumer Isolation:** Because messages remain in the append-only log (up to retention limit), a slow or restarted consumer reads at its own pace without blocking publishers or faster groups — and can rewind `reset_offset(0)` to replay history!
4. **Retries + Dead-Letter Queue (DLQ):** When a consumer fails to process message `offset`, retry up to `max_retries` and then route the poison pill to a dedicated `DLQ` instead of infinitely blocking the partition offset.

#### Append-Only Topic Log + Independent Offsets

```text
  Topic "orders":  [0: Ord1] [1: Ord2] [2: Ord3] [3: Ord4]
                                 ▲                   ▲
                     Group "billing" (off=1)   Group "email" (off=3)
                                               (independent speeds + replay!)
```

> **Analogy** 🎬
>
> **Picture it — a shared newspaper archive with personal bookmarks**
>
> Instead of shouting news once into a room where anyone who stepped out misses it, the publisher files numbered issues on a shelf (append-only log). Each reader keeps their own bookmark (offset), reads at their own speed, and can flip back to Issue #1 anytime.

> **Interactive animation:** `lld-pubsub-offsets`

#### When to Use It & How to Approach Problems with It

1. **Never invoke subscriber callbacks inside the topic's publish lock.** Append under lock, release, and let consumer loops poll/drain asynchronously.
2. **Always support `ack(offset)` and `reset_offset(offset)`** cleanly so consumers achieve at-least-once delivery with idempotent handlers.

```python
# Append-only Topic Log with independent consumer-group offsets and replay
class Topic:
    def __init__(self, name):
        self.name = name
        self._log = []
        self._offsets = {}  # group -> next_offset

    def publish(self, payload):
        offset = len(self._log)
        self._log.append((offset, payload))
        return offset

    def poll(self, group, max_items=1):
        pos = self._offsets.get(group, 0)
        batch = self._log[pos : pos + max_items]
        self._offsets[group] = pos + len(batch)
        return batch

    def reset_offset(self, group, offset=0):
        self._offsets[group] = max(0, min(offset, len(self._log)))


t = Topic("orders")
t.publish("O1"); t.publish("O2"); t.publish("O3")
print(t.poll("email", 2), t.poll("billing", 1))  # [(0, 'O1'), (1, 'O2')] [(0, 'O1')]
t.reset_offset("email", 0)
print(t.poll("email", 1))  # [(0, 'O1')]
```

- **Strength — Decouples publisher speed from consumer speed; trivial replay and fan-out.**
- **Weakness — Unbounded retention grows RAM forever** unless capped by ring-buffer/retention window.

### Questions

1. In-Memory Broker with Consumer Groups, Offset Replay & Dead-Letter Queue **Offsets + DLQ Isolation**

```text
Build a Broker supporting create_topic, publish, subscribe(topic, group, handler),
poll_group(topic, group) with max_retries -> DLQ, and reset_offset for replay.
Compare (1) direct push Observer list vs (2) offset-tracked log + DLQ poison-pill isolation.
```

#### 1. Direct Push Observer List (Baseline) **No Replay · Poison Pill Blocks**

Pushing straight into callbacks loses history for late subscribers and lets one failing handler disrupt delivery.

```python
# Approach 1: Simple synchronous push Observer (no offset history, no replay)
class SimplePushBus:
    def __init__(self):
        self.subs = {}

    def subscribe(self, topic, fn):
        self.subs.setdefault(topic, []).append(fn)

    def publish(self, topic, msg):
        for fn in self.subs.get(topic, ()):
            fn(msg)


seen = []
bus = SimplePushBus()
bus.publish("events", "missed-before-sub")
bus.subscribe("events", seen.append)
bus.publish("events", "live-msg")
print(seen)  # ['live-msg']
# Trade-off: Late subscribers miss earlier events; zero replay or DLQ support.
```

```javascript
// Approach 1: Synchronous push Observer (no history, no replay)
class SimplePushBus {
    constructor() { this.subs = new Map(); }
    subscribe(topic, fn) {
        if (!this.subs.has(topic)) this.subs.set(topic, []);
        this.subs.get(topic).push(fn);
    }
    publish(topic, msg) { for (const fn of this.subs.get(topic) ?? []) fn(msg); }
}
const seen = [];
const bus = new SimplePushBus();
bus.publish("events", "missed-before-sub");
bus.subscribe("events", (m) => seen.push(m));
bus.publish("events", "live-msg");
console.log(JSON.stringify(seen));  // ["live-msg"]
// Trade-off: No offset tracking, no replay, and slow handlers block publishers.
```

#### 2. Offset-Tracked Broker with Retries, Replay & DLQ (Optimal) **Fault-Isolated · Replayable**

Each consumer group maintains its own offset cursor. Failed messages retry `max_retries` times before moving to the group's DLQ so subsequent valid messages keep flowing without stalling.

```python
# Approach 2: Offset-tracked Pub/Sub Broker with retry budget, DLQ & offset replay
class OffsetBroker:
    def __init__(self, max_retries=2):
        self._topics = {}   # topic -> list[msg]
        self._offsets = {}  # (topic, group) -> int
        self._max_retries = max_retries
        self.dlq = []       # list[(topic, group, offset, msg, err)]

    def publish(self, topic, msg):
        log = self._topics.setdefault(topic, [])
        log.append(msg)
        return len(log) - 1

    def reset_offset(self, topic, group, offset=0):
        self._offsets[(topic, group)] = offset

    def drain(self, topic, group, handler):
        log = self._topics.get(topic, [])
        pos = self._offsets.get((topic, group), 0)
        delivered = []
        while pos < len(log):
            msg = log[pos]
            ok, last_err = False, ""
            for _ in range(self._max_retries):
                try:
                    handler(msg)
                    ok = True
                    break
                except Exception as e:
                    last_err = str(e)
            if ok:
                delivered.append(msg)
            else:
                self.dlq.append((topic, group, pos, msg, last_err))
            pos += 1
        self._offsets[(topic, group)] = pos
        return delivered


broker = OffsetBroker(max_retries=2)
broker.publish("pay", "OK-1"); broker.publish("pay", "POISON"); broker.publish("pay", "OK-2")
def handle(m):
    if m == "POISON":
        raise ValueError("bad payload")
out = broker.drain("pay", "ledger", handle)
print(out, "dlq=", [(x[2], x[3]) for x in broker.dlq])  # ['OK-1', 'OK-2'] dlq= [(1, 'POISON')]
# Trade-off: Poison pills move to DLQ instead of stalling the whole topic; offsets enable full replay.
```

```javascript
// Approach 2: Offset-tracked Pub/Sub Broker with retries, DLQ & replay
class OffsetBroker {
    constructor(maxRetries = 2) {
        this.topics = new Map();
        this.offsets = new Map();
        this.maxRetries = maxRetries;
        this.dlq = [];
    }
    publish(topic, msg) {
        if (!this.topics.has(topic)) this.topics.set(topic, []);
        const log = this.topics.get(topic);
        log.push(msg);
        return log.length - 1;
    }
    resetOffset(topic, group, offset = 0) { this.offsets.set(`${topic}:${group}`, offset); }
    drain(topic, group, handler) {
        const log = this.topics.get(topic) ?? [];
        const key = `${topic}:${group}`;
        let pos = this.offsets.get(key) ?? 0;
        const delivered = [];
        while (pos < log.length) {
            const msg = log[pos];
            let ok = false, errMsg = "";
            for (let attempt = 0; attempt < this.maxRetries; attempt++) {
                try { handler(msg); ok = true; break; } catch (e) { errMsg = e.message; }
            }
            if (ok) delivered.push(msg);
            else this.dlq.push([pos, msg, errMsg]);
            pos++;
        }
        this.offsets.set(key, pos);
        return delivered;
    }
}

const broker = new OffsetBroker(2);
broker.publish("pay", "OK-1"); broker.publish("pay", "POISON"); broker.publish("pay", "OK-2");
const out = broker.drain("pay", "ledger", (m) => { if (m === "POISON") throw new Error("bad"); });
console.log(JSON.stringify(out), "dlq=", JSON.stringify(broker.dlq.map(([o, m]) => [o, m])));  // ["OK-1","OK-2"] dlq= [[1,"POISON"]]
// Trade-off: Poison pill isolated to DLQ; consumer groups progress & replay independently.
```

> **Interactive animation:** `q-pubsub-dlq-offsets`

---

<a id="26-rules-and-notification-engine"></a>

## 26. Rule-Driven Pricing, Promotion & Notification Engine

### Theory

- **Core Pattern** `Specification + Rule Pipeline` <!-- great -->
- **Composability** `And / Or / Not Combinators` <!-- great -->
- **Explainability** `Audit Trail of Applied Rules` <!-- good -->
- **Notification** `Template + Preference + Channel Port` <!-- good -->

Real-world commerce and platform LLD constantly revolves around **dynamic business rules**: *"Apply 15% off if cart ≥ \$100 AND user is VIP AND NOT already using a clearance coupon, capped at \$30 — and explain why each promo applied or failed."* Hardcoding nested `if` trees is unmaintainable; combining **Specification** (boolean eligibility trees) with an ordered **Rule Engine** solves it cleanly.

1. **Specification Pattern (Evans & Fowler) turns eligibility predicates into composable trees:**
   - Every rule implements `is_satisfied_by(ctx) -> bool`.
   - Combinators `AndSpec(a, b)`, `OrSpec(a, b)`, `NotSpec(a)` let product teams build arbitrarily rich conditions without writing new custom classes for every combination.
2. **Separate Eligibility (`Spec`) from Effect (`Action`) and Conflict Resolution (`Policy`):**
   - `PromoRule(id, priority, spec, discount_fn, stackable)`.
   - Sort candidate rules by `priority`; resolve conflicts explicitly (`BEST_SINGLE` vs `STACKABLE_ORDER`), and floor net price at `0` (invariant: never pay a customer negative money!).
3. **Return an explainable `PricingBreakdown(subtotal, applied_rules, total)`** — never just a bare integer — so checkout UIs, invoices, and customer support can explain *why* the total is \$85.
4. **Apply the same composable design to Multi-Channel Notification Engines:** `Eligibility/Preference Filter` → `Template Renderer` → `Channel Adapter (Email/SMS/Push)` → `Retry/Fallback Policy`.

#### Specification Tree + Explainable Rule Pipeline

```text
  Eligibility Spec Tree:
        AND
       /   \
  MinCart(100)  OR
               /  \
          IsVIP    FirstOrder

  Rule Pipeline:  [Subtotal] ──► Rule 1 (if spec) ──► Rule 2 (if stackable & spec) ──► Breakdown
```

> **Analogy** 🎬
>
> **Picture it — Lego logic gates feeding an itemized receipt**
>
> Instead of welding custom metal brackets for every marketing campaign, Specification gives you reusable snap-together `AND`/`OR`/`NOT` blocks, and the pipeline prints every discount line cleanly on the receipt.

> **Interactive animation:** `lld-rules-spec-pipeline`

#### When to Use It & How to Approach Problems with It

1. **Keep `PricingContext` immutable** during rule evaluation (pass current running subtotal cleanly) so rule order bugs are easy to trace and reproduce.
2. **Always define conflict resolution upfront:** Can two coupons stack? Do percentage discounts apply before or after flat coupons?

```python
# Composable Specification combinators + explainable PromoRule evaluation
class Spec:
    def check(self, ctx): raise NotImplementedError
    def __and__(self, other): return AndSpec(self, other)
    def __or__(self, other): return OrSpec(self, other)
    def __invert__(self): return NotSpec(self)


class AndSpec(Spec):
    def __init__(self, a, b): self.a, self.b = a, b
    def check(self, ctx): return self.a.check(ctx) and self.b.check(ctx)


class OrSpec(Spec):
    def __init__(self, a, b): self.a, self.b = a, b
    def check(self, ctx): return self.a.check(ctx) or self.b.check(ctx)


class NotSpec(Spec):
    def __init__(self, a): self.a = a
    def check(self, ctx): return not self.a.check(ctx)


class FnSpec(Spec):
    def __init__(self, fn): self.fn = fn
    def check(self, ctx): return self.fn(ctx)


eligible = FnSpec(lambda c: c["subtotal"] >= 5000) & (
    FnSpec(lambda c: c["vip"]) | FnSpec(lambda c: c["first_order"])
) & ~FnSpec(lambda c: c["clearance"])
print(eligible.check({"subtotal": 6000, "vip": True, "first_order": False, "clearance": False}))  # True
print(eligible.check({"subtotal": 6000, "vip": True, "first_order": False, "clearance": True}))   # False
```

- **Strength — Infinite rule combinations from a tiny library of atomic specs, with full explainability.**
- **Weakness — Over-abstracting into a generic DSL when you only have 2 static rules violates YAGNI.**

### Questions

1. Explainable Promotion Engine: Stackable vs Best-Single Conflict Resolution **Specification + Audit Trail**

```text
Given a cart context and a list of PromoRules (each with id, spec, discount_fn, stackable),
compute the final price and itemized audit trail.
Compare (1) best-single non-stackable selection vs (2) priority-ordered stackable pipeline
with a floor-at-zero invariant.
```

#### 1. Best-Single Non-Stackable Evaluator **Max Savings · 1 Rule Applied**

Evaluates every eligible rule against the original subtotal and picks the single rule yielding the largest discount.

```python
# Approach 1: Best-single promotion selector (picks highest saving among eligible rules)
def apply_best_single(ctx, rules):
    best_id, best_off = None, 0
    for r in rules:
        if r["spec"](ctx):
            off = min(ctx["subtotal"], r["discount"](ctx["subtotal"]))
            if off > best_off:
                best_id, best_off = r["id"], off
    return {"total": ctx["subtotal"] - best_off, "applied": [best_id] if best_id else []}


rules = [
    {"id": "VIP15", "spec": lambda c: c["vip"], "discount": lambda s: round(s * 0.15)},
    {"id": "FLAT10", "spec": lambda c: c["subtotal"] >= 4000, "discount": lambda s: 1000},
]
print(apply_best_single({"subtotal": 5000, "vip": True}, rules))  # {'total': 4000, 'applied': ['FLAT10']}
# Trade-off: Guarantees customer gets best single deal without unbounded discount stacking.
```

```javascript
// Approach 1: Best-single promotion selector
function applyBestSingle(ctx, rules) {
    let bestId = null, bestOff = 0;
    for (const r of rules) {
        if (r.spec(ctx)) {
            const off = Math.min(ctx.subtotal, r.discount(ctx.subtotal));
            if (off > bestOff) { bestId = r.id; bestOff = off; }
        }
    }
    return { total: ctx.subtotal - bestOff, applied: bestId ? [bestId] : [] };
}

const rules = [
    { id: "VIP15", spec: (c) => c.vip, discount: (s) => Math.round(s * 0.15) },
    { id: "FLAT10", spec: (c) => c.subtotal >= 4000, discount: () => 1000 },
];
console.log(JSON.stringify(applyBestSingle({ subtotal: 5000, vip: true }, rules)));  // {"total":4000,"applied":["FLAT10"]}
// Trade-off: Deterministic best single discount with zero unintended stacking.
```

#### 2. Priority-Ordered Stackable Pipeline with Itemized Breakdown (Optimal) **Explainable · Floor >= 0**

Evaluates rules in priority order; stops chaining after a non-stackable rule, floors total at 0, and emits an audit line for every applied rule.

```python
# Approach 2: Priority-ordered stackable rule pipeline with full audit breakdown
def evaluate_promo_pipeline(ctx, rules):
    remaining = ctx["subtotal"]
    breakdown = []
    for r in sorted(rules, key=lambda x: x["priority"]):
        if not r["spec"](ctx):
            continue
        off = min(remaining, r["discount"](remaining))
        if off <= 0:
            continue
        remaining -= off
        breakdown.append((r["id"], off))
        if not r["stackable"]:
            break
    return {"total": remaining, "breakdown": breakdown}


rules = [
    {"id": "VIP15", "priority": 1, "stackable": True, "spec": lambda c: c["vip"], "discount": lambda s: round(s * 0.15)},
    {"id": "FLAT10", "priority": 2, "stackable": False, "spec": lambda c: c["subtotal"] >= 4000, "discount": lambda s: 1000},
    {"id": "EXTRA5", "priority": 3, "stackable": True, "spec": lambda c: True, "discount": lambda s: 500},
]
print(evaluate_promo_pipeline({"subtotal": 5000, "vip": True}, rules))  # {'total': 3250, 'breakdown': [('VIP15', 750), ('FLAT10', 1000)]}
# Trade-off: Priority order + stackable flag + itemized breakdown prevent negative totals & mystery math.
```

```javascript
// Approach 2: Priority-ordered stackable rule pipeline with itemized breakdown
function evaluatePromoPipeline(ctx, rules) {
    let remaining = ctx.subtotal;
    const breakdown = [];
    for (const r of [...rules].sort((a, b) => a.priority - b.priority)) {
        if (!r.spec(ctx)) continue;
        const off = Math.min(remaining, r.discount(remaining));
        if (off <= 0) continue;
        remaining -= off;
        breakdown.push([r.id, off]);
        if (!r.stackable) break;
    }
    return { total: remaining, breakdown };
}

const rules = [
    { id: "VIP15", priority: 1, stackable: true, spec: (c) => c.vip, discount: (s) => Math.round(s * 0.15) },
    { id: "FLAT10", priority: 2, stackable: false, spec: (c) => c.subtotal >= 4000, discount: () => 1000 },
    { id: "EXTRA5", priority: 3, stackable: true, spec: () => true, discount: () => 500 },
];
console.log(JSON.stringify(evaluatePromoPipeline({ subtotal: 5000, vip: true }, rules)));  // {"total":3250,"breakdown":[["VIP15",750],["FLAT10",1000]]}
// Trade-off: Transparent audit trail and explicit non-stackable termination guard.
```

> **Interactive animation:** `q-promo-rules-pipeline`

<a id="unit-6"></a>

## Unit 6 — Contention-Heavy Booking, Inventory & Dispatch Systems

Real-world systems where physical constraints, multi-actor state machines, temporary leases, time-interval overlaps, and spatial matching collide under high concurrency.

---

<a id="27-elevator-system"></a>

## 27. Elevator Control & Dispatch System

### Theory

- **Archetype** `Real-Time Directional Scheduler` <!-- great -->
- **Key Algorithm** `LOOK (Two-Heap Sweep)` <!-- great -->
- **Pluggable Seam** `DispatcherStrategy (Nearest / Same-Dir)` <!-- good -->
- **Safety Invariant** `Doors Closed While Moving` <!-- bad -->

An **Elevator Control System** is a classic two-layer LLD problem: a **Building Dispatcher** assigns external hall calls (`floor, UP/DOWN`) across `K` elevator cars, while each **ElevatorCar** maintains its own directional stop schedule and physical safety FSM (`IDLE`, `MOVING_UP`, `MOVING_DOWN`, `DOORS_OPEN`, `MAINTENANCE`).

1. **Why FCFS fails and LOOK wins:**
   - First-Come-First-Served (`FCFS`) ping-pongs wildly (`1 → 10 → 2 → 9`), wasting travel time and energy.
   - **LOOK Algorithm** sweeps in the current direction serving all stops ahead, and reverses as soon as no further requests remain in that direction (unlike classic SCAN, LOOK does *not* travel needlessly to the top/bottom floor if nobody asked for it!).
2. **Two-Heap Stop Queue inside each `ElevatorCar`:**
   - `up_stops`: **min-heap** (serves ascending floors above current position).
   - `down_stops`: **max-heap** (serves descending floors below current position).
   - Adding a stop is `O(log F)` (with a `set` to deduplicate repeated button presses!).
3. **Multi-Car Dispatch Strategy (Protected Variations):**
   - Score each eligible (non-maintenance, non-overloaded) car:
     - **Priority 1:** Car already moving *toward* the hall call in the *same* direction (cost = `|car.floor - call.floor|`).
     - **Priority 2:** `IDLE` car (cost = `|car.floor - call.floor|`).
     - **Priority 3:** Car moving away or opposite direction (penalized by distance to its turnaround floor + return distance).
4. **Safety & capacity invariants:** Reject movement while `doors_open` or `current_weight > max_weight`; bypass overloaded cars in the dispatcher automatically.

#### Multi-Car Elevator Architecture

```text
  HallButton(floor, dir) ──► ElevatorDispatcher (DispatchStrategy)
                                      │ selects lowest-cost car
                                      ▼
                     ElevatorCar[i] (FSM: IDLE/UP/DOWN/MAINTENANCE)
                       ├── up_stops   (min-heap)
                       └── down_stops (max-heap)
```

> **Analogy** 🎬
>
> **Picture it — a city bus loop vs a private taxi**
>
> FCFS behaves like one taxi ping-ponging across town for every passenger. LOOK behaves like a smart shuttle that picks up everyone heading North along the avenue, then turns around at the last North rider's stop to serve everyone heading South.

> **Interactive animation:** `lld-elevator-look`

#### When to Use It & How to Approach Problems with It

1. **Always separate `ExternalRequest(floor, dir)` from `InternalRequest(target_floor)`:** external hall calls go to `Dispatcher`; internal cabin buttons go directly to that `ElevatorCar`.
2. **Prevent duplicate stops** by pairing each heap with a deduplicating `set`.

```python
# LOOK sweep step order on one ElevatorCar using min-heap (UP) + max-heap (DOWN)
import heapq


class LookElevatorCar:
    def __init__(self, car_id, start_floor=1):
        self.car_id = car_id
        self.floor = start_floor
        self.direction = "UP"
        self._up = []     # min-heap
        self._down = []   # max-heap via negated floor
        self._seen = set()

    def add_stop(self, target):
        if target == self.floor or target in self._seen:
            return
        self._seen.add(target)
        if target > self.floor:
            heapq.heappush(self._up, target)
        else:
            heapq.heappush(self._down, -target)

    def run_all(self):
        visited = []
        while self._up or self._down:
            if self.direction == "UP":
                if self._up:
                    self.floor = heapq.heappop(self._up)
                    self._seen.remove(self.floor)
                    visited.append(self.floor)
                else:
                    self.direction = "DOWN"
            else:
                if self._down:
                    self.floor = -heapq.heappop(self._down)
                    self._seen.remove(self.floor)
                    visited.append(self.floor)
                else:
                    self.direction = "UP"
        return visited


car = LookElevatorCar("E1", start_floor=4)
for f in (7, 2, 5, 9, 1):
    car.add_stop(f)
print(car.run_all())  # [5, 7, 9, 2, 1]
```

- **Strength — Dramatically cuts total floor travel vs FCFS and prevents starvation on both ends.**
- **Weakness — Extreme traffic on one direction can delay opposite-direction waiting calls** unless bounded by max-wait aging in the dispatcher.

### Questions

1. Multi-Elevator Dispatch: FCFS Ping-Pong vs Direction-Aware LOOK Dispatcher **Travel Distance + Dispatch Strategy**

```text
Given 2 elevators (E1 at floor 2 moving UP toward 8; E2 at floor 9 IDLE) and hall calls,
compare (1) naive nearest-floor ignoring direction vs (2) direction-aware cost scoring
dispatcher.
```

#### 1. Naive Nearest-Car Dispatcher (Ignores Direction) **Suboptimal Turnarounds**

Picking solely by `abs(car.floor - call.floor)` assigns a `DOWN` call at floor 5 to a car already heading `UP` past 5 toward 10, causing unnecessary delay.

```python
# Approach 1: Nearest-car ignoring direction of travel
def dispatch_nearest(cars, call_floor):
    return min(cars, key=lambda c: abs(c["floor"] - call_floor))["id"]


cars = [
    {"id": "E1", "floor": 6, "dir": "UP", "furthest": 10},
    {"id": "E2", "floor": 8, "dir": "IDLE", "furthest": 8},
]
# Call at floor 5 going DOWN: E1 is closer (dist 1) but heading AWAY to 10!
print(dispatch_nearest(cars, 5))  # E1
# Trade-off: Ignores car momentum; E1 actually travels 4 up + 5 down = 9 floors vs E2's 3 floors!
```

```javascript
// Approach 1: Nearest-car ignoring direction of travel
function dispatchNearest(cars, callFloor) {
    return cars.reduce((best, c) => Math.abs(c.floor - callFloor) < Math.abs(best.floor - callFloor) ? c : best).id;
}
const cars = [
    { id: "E1", floor: 6, dir: "UP", furthest: 10 },
    { id: "E2", floor: 8, dir: "IDLE", furthest: 8 },
];
console.log(dispatchNearest(cars, 5));  // E1
// Trade-off: E1 travels 9 floors (6->10->5) while IDLE E2 was only 3 floors away!
```

#### 2. Direction-Aware Turnaround Cost Dispatcher (Optimal) **Minimum True ETA**

Estimates real floor-distance cost including turnaround distance whenever a car is moving away from the call or in the opposite direction, skipping cars in `MAINTENANCE`.

```python
# Approach 2: Direction-aware ETA cost dispatcher (accounts for turnaround distance)
def estimated_cost(car, call_floor, call_dir):
    if car["status"] != "ACTIVE":
        return float("inf")
    cur, d, end = car["floor"], car["dir"], car["furthest"]
    if d == "IDLE":
        return abs(cur - call_floor)
    if d == call_dir:
        if (d == "UP" and cur <= call_floor) or (d == "DOWN" and cur >= call_floor):
            return abs(cur - call_floor)  # On the way!
    # Must finish current sweep to `end` before turning around to reach call_floor
    return abs(end - cur) + abs(end - call_floor)


def dispatch_smart(cars, call_floor, call_dir):
    return min(cars, key=lambda c: estimated_cost(c, call_floor, call_dir))["id"]


cars = [
    {"id": "E1", "floor": 6, "dir": "UP", "furthest": 10, "status": "ACTIVE"},
    {"id": "E2", "floor": 8, "dir": "IDLE", "furthest": 8, "status": "ACTIVE"},
    {"id": "E3", "floor": 5, "dir": "IDLE", "furthest": 5, "status": "MAINTENANCE"},
]
print(
    dispatch_smart(cars, 5, "DOWN"),
    estimated_cost(cars[0], 5, "DOWN"),
    estimated_cost(cars[1], 5, "DOWN"),
)  # E2 9 3
# Trade-off: Picks E2 (3 floors) over E1 (9 floors) and skips MAINTENANCE car E3.
```

```javascript
// Approach 2: Direction-aware ETA cost dispatcher (accounts for turnaround distance)
function estimatedCost(car, callFloor, callDir) {
    if (car.status !== "ACTIVE") return Infinity;
    const { floor: cur, dir: d, furthest: end } = car;
    if (d === "IDLE") return Math.abs(cur - callFloor);
    if (d === callDir && ((d === "UP" && cur <= callFloor) || (d === "DOWN" && cur >= callFloor))) {
        return Math.abs(cur - callFloor);
    }
    return Math.abs(end - cur) + Math.abs(end - callFloor);
}

const cars = [
    { id: "E1", floor: 6, dir: "UP", furthest: 10, status: "ACTIVE" },
    { id: "E2", floor: 8, dir: "IDLE", furthest: 8, status: "ACTIVE" },
    { id: "E3", floor: 5, dir: "IDLE", furthest: 5, status: "MAINTENANCE" },
];
const best = cars.reduce((a, b) => estimatedCost(a, 5, "DOWN") <= estimatedCost(b, 5, "DOWN") ? a : b);
console.log(best.id, estimatedCost(cars[0], 5, "DOWN"), estimatedCost(cars[1], 5, "DOWN"));  // E2 9 3
// Trade-off: Accurate turnaround ETA avoids wasting momentum and skips offline cars.
```

> **Interactive animation:** `q-elevator-dispatch-cost`

---

<a id="28-movie-ticket-booking"></a>

## 28. Movie Ticket Booking System: Seat Holds, TTL Expiry & Payment Coordination

### Theory

- **Archetype** `Temporary Lease + Two-Phase Commit` <!-- great -->
- **Core Invariant** `Zero Double-Booking Across ShowSeats` <!-- great -->
- **Key Mechanism** `Monotonic TTL Seat Lock` <!-- great -->
- **Critical Trap** `Stale Payment After Hold Expired` <!-- bad -->

A **Movie Ticket Booking System** (BookMyShow / Fandango) is the gold-standard LLD concurrency problem. Hundreds of fans click the exact same center-row seats for a premiere simultaneously, while payment gateways take 10–90 seconds to confirm.

1. **Separate static catalog from per-show seat inventory:**
   - `Theater *── Screen *── Seat` (physical layout: row/col/tier — immutable per screen).
   - `Show(show_id, movie, screen, start_ts)` creates independent `ShowSeat(show_id, seat_id)` records for *that* specific screening. Never mutate `Seat` directly, or booking the 7 PM show blocks the 10 PM show!
2. **Two-phase booking flow with TTL Seat Holds:**
   - **Phase 1 — `hold_seats(show_id, seat_ids, user_id, ttl_sec)`:** Atomically checks that every requested seat is neither `BOOKED` nor actively `HELD` (`now < lock.expires_at`), then creates a `SeatHold(hold_id, user_id, seat_ids, expires_at)`. All-or-nothing (if 1 of 3 seats is taken, release all and fail cleanly!).
   - **Phase 2 — `confirm_booking(hold_id, user_id, payment_id)`:** Inside the lock, **re-verify `now < hold.expires_at`** and `hold.user_id == user_id` *before* marking seats `BOOKED`.
3. **Handling the classic race: payment succeeds 1 second *after* hold expired!**
   - If the lock expired at `t=300` and another user grabbed seat `A1` at `t=301`, then User 1's late payment callback arrives at `t=302`: `confirm_booking` MUST reject the stale hold and trigger an **automatic compensating refund** via `PaymentGateway` — never silently overwrite User 2's seat!
4. **Canonical sorted locking across multi-seat holds** prevents deadlock when User 1 requests `["A1", "A2"]` and User 2 requests `["A2", "A1"]`.

#### ShowSeat Lifecycle with TTL Hold & Late-Payment Guard

```text
  [AVAILABLE] ──try_hold(user, ttl)──► [HELD(user, exp)]
       ▲                                  │         │
       │  (now >= exp) lazy expiry        │         │ confirm(user) [now < exp]
       └──────────────────────────────────┘         ▼
                                                [BOOKED]
  (If payment arrives when now >= exp ──► Reject + Compensating Refund!)
```

> **Analogy** 🎬
>
> **Picture it — a 5-minute checkout timer at a concert box office**
>
> Putting seats in your cart places a temporary sticky note with an expiration timestamp on them. If you pay before the buzzer, the seats are permanently stamped with your name; if the buzzer rings first, the sticky note dissolves automatically so another fan isn't locked out forever.

> **Interactive animation:** `lld-movie-seat-ttl`

#### When to Use It & How to Approach Problems with It

1. **Always check expiry lazily (`now >= lock.expires_at`) inside every `hold` and `confirm` check** — never rely solely on a background cleanup thread (a 1-second sweep lag would let expired holds block real buyers or confirm stale holds!).
2. **Make `confirm_booking` idempotent by `hold_id`** so retried payment webhooks return the confirmed `Booking` cleanly.

```python
# Lazy-expiry SeatHold verification preventing stale confirmation
class SeatLock:
    def __init__(self, user_id, expires_at):
        self.user_id = user_id
        self.expires_at = expires_at

    def is_active(self, now):
        return now < self.expires_at


lock = SeatLock("Alice", expires_at=300)
print(lock.is_active(299), lock.is_active(300))  # True False
```

- **Strength — Zero double-booking even when buyers abandon carts or payments lag past TTL.**
- **Weakness — Needs compensating refund workflow when external payment capture beats expiry by milliseconds.**

### Questions

1. Atomic Multi-Seat Hold, Lazy TTL Expiry & Late-Payment Refund Guard **All-or-Nothing + Compensation**

```text
Design a ShowBookingEngine supporting hold_seats(user, seats, ttl), confirm(hold_id, user),
and available_seats(). Must handle: (1) all-or-nothing multi-seat holds, (2) automatic lazy
expiry once clock >= expires_at, (3) rejecting late payment after hold expiry with refund.
Compare (1) permanent lock without TTL (cart-abandonment deadlock) vs (2) TTL hold +
expiry re-check + compensating refund hook.
```

#### 1. Non-Expiring Seat Lock (Cart-Abandonment Leak) **Permanent Starvation**

Holding seats without a TTL allows a user who closes their browser tab to lock prime seats permanently until manual admin cleanup.

```python
# Approach 1: Non-expiring lock (abandoned checkout permanently blocks seats)
class LeakySeatLocker:
    def __init__(self, seats):
        self.held = {}
        self.seats = set(seats)

    def hold(self, user, seat):
        if seat in self.held:
            return False
        self.held[seat] = user
        return True


lk = LeakySeatLocker(["A1", "A2"])
print(lk.hold("Alice", "A1"), lk.hold("Bob", "A1"))  # True False
# Trade-off: If Alice closes her browser, Bob can NEVER book A1!
```

```javascript
// Approach 1: Non-expiring lock (abandoned checkout locks seat forever)
const held = new Map();
const hold = (user, seat) => { if (held.has(seat)) return false; held.set(seat, user); return true; };
console.log(hold("Alice", "A1"), hold("Bob", "A1"));  // true false
// Trade-off: No expiry means abandoned carts starve real buyers indefinitely.
```

#### 2. Atomic Multi-Seat TTL Hold + Confirm Guard + Compensating Refund (Optimal) **Leak-Free · Race-Safe**

Checks availability with lazy TTL evaluation, holds all seats atomically, re-validates expiry on confirm, and invokes `refund_fn` if payment completed after expiry.

```python
# Approach 2: Atomic multi-seat TTL holds + confirm expiry guard + compensating refund
class ShowBookingEngine:
    def __init__(self, seat_ids, clock, refund_fn):
        self._seats = set(seat_ids)
        self._clock = clock
        self._refund = refund_fn
        self._booked = {}     # seat_id -> booking_id
        self._seat_hold = {}  # seat_id -> hold_id
        self._holds = {}      # hold_id -> {user, seats, exp, confirmed}
        self._seq = 0

    def _is_seat_taken(self, seat_id, now):
        if seat_id in self._booked:
            return True
        hid = self._seat_hold.get(seat_id)
        if hid is None:
            return False
        h = self._holds[hid]
        if now >= h["exp"]:
            del self._seat_hold[seat_id]  # Lazy eviction of expired hold
            return False
        return True

    def hold_seats(self, user, seat_ids, ttl_sec):
        now = self._clock()
        ordered = sorted(set(seat_ids))
        if any(s not in self._seats or self._is_seat_taken(s, now) for s in ordered):
            return None  # All-or-nothing rejection
        self._seq += 1
        hid = f"H-{self._seq}"
        self._holds[hid] = {"user": user, "seats": ordered, "exp": now + ttl_sec, "confirmed": False}
        for s in ordered:
            self._seat_hold[s] = hid
        return hid

    def confirm(self, hold_id, user, payment_tx):
        now = self._clock()
        h = self._holds.get(hold_id)
        if not h or h["user"] != user:
            self._refund(payment_tx, "INVALID_HOLD")
            return (False, "INVALID_HOLD")
        if h["confirmed"]:
            return (True, f"B-{hold_id}")  # Idempotent replay
        if now >= h["exp"] or any(self._seat_hold.get(s) != hold_id or s in self._booked for s in h["seats"]):
            self._refund(payment_tx, "HOLD_EXPIRED")
            return (False, "HOLD_EXPIRED_REFUNDED")
        h["confirmed"] = True
        for s in h["seats"]:
            self._booked[s] = f"B-{hold_id}"
            self._seat_hold.pop(s, None)
        return (True, f"B-{hold_id}")


now = [0]
refunds = []
eng = ShowBookingEngine(["A1", "A2"], clock=lambda: now[0], refund_fn=lambda tx, r: refunds.append((tx, r)))
h_alice = eng.hold_seats("Alice", ["A1", "A2"], ttl_sec=60)
print("bob_at_30:", eng.hold_seats("Bob", ["A1"], ttl_sec=60))  # bob_at_30: None
now[0] = 65  # Alice's hold expired!
h_bob = eng.hold_seats("Bob", ["A1"], ttl_sec=60)
print("alice_late:", eng.confirm(h_alice, "Alice", "PAY-1"), "refunds:", refunds)  # alice_late: (False, 'HOLD_EXPIRED_REFUNDED') refunds: [('PAY-1', 'HOLD_EXPIRED')]
print("bob_ok:", eng.confirm(h_bob, "Bob", "PAY-2"))  # bob_ok: (True, 'B-H-2')
# Trade-off: Guarantees zero double-bookings and safe automatic refunds on late payments.
```

```javascript
// Approach 2: Atomic multi-seat TTL holds + confirm expiry guard + compensating refund
class ShowBookingEngine {
    constructor(seatIds, clock, refundFn) {
        this.seats = new Set(seatIds);
        this.clock = clock;
        this.refundFn = refundFn;
        this.booked = new Map();
        this.seatHold = new Map();
        this.holds = new Map();
        this.seq = 0;
    }

    isTaken(seatId, now) {
        if (this.booked.has(seatId)) return true;
        const hid = this.seatHold.get(seatId);
        if (!hid) return false;
        const h = this.holds.get(hid);
        if (now >= h.exp) { this.seatHold.delete(seatId); return false; }
        return true;
    }

    holdSeats(user, seatIds, ttlSec) {
        const now = this.clock();
        const ordered = [...new Set(seatIds)].sort();
        if (ordered.some((s) => !this.seats.has(s) || this.isTaken(s, now))) return null;
        const hid = `H-${++this.seq}`;
        this.holds.set(hid, { user, seats: ordered, exp: now + ttlSec, confirmed: false });
        for (const s of ordered) this.seatHold.set(s, hid);
        return hid;
    }

    confirm(holdId, user, paymentTx) {
        const now = this.clock();
        const h = this.holds.get(holdId);
        if (!h || h.user !== user) { this.refundFn(paymentTx, "INVALID_HOLD"); return [false, "INVALID_HOLD"]; }
        if (h.confirmed) return [true, `B-${holdId}`];
        if (now >= h.exp || h.seats.some((s) => this.seatHold.get(s) !== holdId || this.booked.has(s))) {
            this.refundFn(paymentTx, "HOLD_EXPIRED");
            return [false, "HOLD_EXPIRED_REFUNDED"];
        }
        h.confirmed = true;
        for (const s of h.seats) { this.booked.set(s, `B-${holdId}`); this.seatHold.delete(s); }
        return [true, `B-${holdId}`];
    }
}

let now = 0;
const refunds = [];
const eng = new ShowBookingEngine(["A1", "A2"], () => now, (tx, r) => refunds.push([tx, r]));
const hAlice = eng.holdSeats("Alice", ["A1", "A2"], 60);
console.log("bob_at_30:", eng.holdSeats("Bob", ["A1"], 60));  // bob_at_30: null
now = 65;
const hBob = eng.holdSeats("Bob", ["A1"], 60);
console.log("alice_late:", JSON.stringify(eng.confirm(hAlice, "Alice", "PAY-1")), "refunds:", JSON.stringify(refunds));  // alice_late: [false,"HOLD_EXPIRED_REFUNDED"] refunds: [["PAY-1","HOLD_EXPIRED"]]
console.log("bob_ok:", JSON.stringify(eng.confirm(hBob, "Bob", "PAY-2")));  // bob_ok: [true,"B-H-2"]
// Trade-off: All-or-nothing holds, lazy TTL eviction, and compensating refunds on late payment.
```

> **Interactive animation:** `q-movie-booking-ttl-race`

---

<a id="29-interval-reservation-system"></a>

## 29. Interval Reservation System: Hotel & Car Rental Booking

### Theory

- **Archetype** `Time-Interval Inventory & Overlap` <!-- great -->
- **Golden Convention** `Half-Open Intervals [start, end)` <!-- great -->
- **Overlap Formula** `a.start < b.end and b.start < a.end` <!-- great -->
- **Query Speed** `Sorted Intervals + Binary Search O(log N)` <!-- good -->

Unlike a movie seat (booked for one discrete showtime), **Hotels, Car Rentals, and Meeting Rooms** are booked across continuous **time intervals**. Two bugs plague naive interval designs: off-by-one boundary overlaps (can Guest B check in on the exact day Guest A checks out?) and scanning every historical booking linearly.

1. **Always model date/time spans as half-open Value Objects `[start, end)` with invariant `start < end`.**
   - Guest A books `[Day 1, Day 4)` (nights 1, 2, 3; checks out Day 4 morning).
   - Guest B books `[Day 4, Day 6)` (checks in Day 4 afternoon).
   - Half-open overlap test `a.start < b.end and b.start < a.end` yields `1 < 6 and 4 < 4 == False` — back-to-back check-out/check-in works cleanly with zero off-by-one hacks!
2. **Distinguish Unit-Specific vs Pool/Category Inventory:**
   - **Unit-specific** (Meeting Room 4B, Car VIN #99): maintain sorted non-overlapping `[start, end)` intervals per unit; binary search checks overlap in `O(log N)`.
   - **Category/Pool** (20 Deluxe Rooms in a hotel): track per-day (or sweep-line event) active counts; a booking `[s, e)` succeeds if `max_occupied(d) < total_rooms` for every day `d` in `[s, e)` — assigning a physical room number only at check-in avoids artificial fragmentation!
3. **Separate `PricingPolicy` (seasonal/weekend rates) and `CancellationPolicy` (tiered refund windows)** from `ReservationSchedule` so pricing tweaks never risk breaking overlap invariants.

#### Half-Open `[start, end)` Non-Overlapping Schedule

```text
  Room 101 Timeline:
    [Day 1 ────────► Day 4)   [Day 4 ────► Day 6)     (back-to-back: NO overlap!)
                  [Day 3 ──────► Day 5)                (3 < 4 && 1 < 5: CONFLICT!)
```

> **Analogy** 🎬
>
> **Picture it — hotel nights vs hotel days**
>
> Thinking in half-open intervals `[check_in, check_out)` counts the *nights* you occupy the bed (days 1, 2, 3 for `[1, 4)`), so the next guest checking in on day 4 never collides with your checkout morning.

> **Interactive animation:** `lld-interval-booking`

#### When to Use It & How to Approach Problems with It

1. **Validate `start < end` inside the `DateRange` Value Object constructor** (Parse, Don't Validate) so negative or zero-length bookings are impossible anywhere in the system.
2. **Prefer Category-Pool booking for hotels/rental fleets** so two short bookings `[1,3)` on Room 1 and `[3,5)` on Room 2 don't falsely block a `[1,5)` request when swapping rooms would fit both!

```python
# Immutable DateRange Value Object with half-open [start, end) overlap check
from dataclasses import dataclass


@dataclass(frozen=True)
class DateRange:
    start: int
    end: int

    def __post_init__(self):
        if self.start >= self.end:
            raise ValueError(f"Invalid half-open range: [{self.start}, {self.end})")

    def overlaps(self, other):
        return self.start < other.end and other.start < self.end

    def nights(self):
        return self.end - self.start


a = DateRange(1, 4)
b = DateRange(4, 6)
c = DateRange(3, 5)
print(a.overlaps(b), a.overlaps(c), a.nights())  # False True 3
```

- **Strength — Half-open intervals eliminate checkout/checkin boundary bugs completely.**
- **Weakness — Pool booking defers physical room assignment until check-in** (if a guest specifically requests "Room 305 Ocean View," treat that as unit-specific).

### Questions

1. Interval Conflict Detection: Linear Scan vs Sorted Binary-Search Schedule **T(log N) vs T(N)**

```text
Design a RoomSchedule supporting book(start, end, guest) and cancel(start, end) using
half-open [start, end) intervals.
Compare (1) unsorted linear scan over all bookings vs (2) sorted interval list with
binary search (`bisect`) checking only the immediate left and right neighbors.
```

#### 1. Unsorted Linear Scan (Baseline) **T(N) per Booking**

Checks overlap against every existing reservation on that unit.

```python
# Approach 1: Linear overlap scan over unsorted bookings
class LinearRoomSchedule:
    def __init__(self):
        self.bookings = []

    def book(self, start, end):
        if start >= end:
            raise ValueError("Invalid range")
        for s, e in self.bookings:
            if start < e and s < end:
                return False
        self.bookings.append((start, end))
        return True


rs = LinearRoomSchedule()
print(rs.book(1, 4), rs.book(4, 7), rs.book(3, 5))  # True True False
# Time Complexity: O(N) per booking check.
```

```javascript
// Approach 1: Linear overlap scan over unsorted bookings
class LinearRoomSchedule {
    constructor() { this.bookings = []; }
    book(start, end) {
        if (start >= end) throw new Error("Invalid range");
        if (this.bookings.some(([s, e]) => start < e && s < end)) return false;
        this.bookings.push([start, end]);
        return true;
    }
}
const rs = new LinearRoomSchedule();
console.log(rs.book(1, 4), rs.book(4, 7), rs.book(3, 5));  // true true false
// Time Complexity: O(N) per booking check.
```

#### 2. Sorted Non-Overlapping Intervals with Binary Search (Optimal) **T(log N) Conflict Check**

Because all stored intervals are sorted and disjoint, a new interval `[start, end)` can ONLY collide with the neighbor immediately before (`idx - 1`) or at (`idx`) its insertion point! (In balanced-BST languages like Java `TreeMap`, both lookup and insert are `O(log N)`.)

```python
# Approach 2: Sorted disjoint intervals - binary search checks only 2 adjacent neighbors
import bisect


class SortedRoomSchedule:
    def __init__(self):
        self._starts = []
        self._intervals = []  # sorted list of (start, end, booking_id)
        self._seq = 0

    def book(self, start, end):
        if start >= end:
            raise ValueError("Invalid half-open range")
        idx = bisect.bisect_left(self._starts, start)
        if idx > 0 and self._intervals[idx - 1][1] > start:
            return None  # Overlaps predecessor
        if idx < len(self._intervals) and self._intervals[idx][0] < end:
            return None  # Overlaps successor
        self._seq += 1
        bid = f"R-{self._seq}"
        self._starts.insert(idx, start)
        self._intervals.insert(idx, (start, end, bid))
        return bid

    def cancel(self, booking_id):
        for i, (_, _, bid) in enumerate(self._intervals):
            if bid == booking_id:
                self._starts.pop(i)
                self._intervals.pop(i)
                return True
        return False


sch = SortedRoomSchedule()
r1 = sch.book(10, 14)
r2 = sch.book(14, 18)
r3 = sch.book(13, 15)  # conflicts with r1
sch.cancel(r1)
r4 = sch.book(12, 14)  # now fits!
print(r1, r2, r3, r4)  # R-1 R-2 None R-3
# Time Complexity: O(log N) conflict check (O(log N) insert with balanced BST / TreeMap).
```

```javascript
// Approach 2: Sorted disjoint intervals - binary search checks only immediate neighbors
class SortedRoomSchedule {
    constructor() { this.intervals = []; this.seq = 0; }

    _lowerBound(start) {
        let lo = 0, hi = this.intervals.length;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (this.intervals[mid][0] < start) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    book(start, end) {
        if (start >= end) throw new Error("Invalid range");
        const idx = this._lowerBound(start);
        if (idx > 0 && this.intervals[idx - 1][1] > start) return null;
        if (idx < this.intervals.length && this.intervals[idx][0] < end) return null;
        const bid = `R-${++this.seq}`;
        this.intervals.splice(idx, 0, [start, end, bid]);
        return bid;
    }

    cancel(bid) {
        const i = this.intervals.findIndex((x) => x[2] === bid);
        if (i === -1) return false;
        this.intervals.splice(i, 1);
        return true;
    }
}

const sch = new SortedRoomSchedule();
const r1 = sch.book(10, 14), r2 = sch.book(14, 18), r3 = sch.book(13, 15);
sch.cancel(r1);
const r4 = sch.book(12, 14);
console.log(r1, r2, r3, r4);  // R-1 R-2 null R-3
// Time Complexity: O(log N) conflict check; half-open [10,14) & [14,18) never collide.
```

> **Interactive animation:** `q-interval-bisect-booking`

---

<a id="30-ride-hailing-dispatch"></a>

## 30. Ride-Hailing Dispatch System: Spatial Indexing, Matching & Trip FSM

### Theory

- **Archetype** `Spatial Matching + Multi-Actor FSM` <!-- great -->
- **Spatial Index** `Grid / Geohash Cell Buckets` <!-- great -->
- **Core Invariant** `1 Driver = ≤1 Active Trip` <!-- great -->
- **Pluggable Seams** `MatchingStrategy + SurgePricingStrategy` <!-- good -->

A **Ride-Hailing Dispatch System** (Uber / Lyft LLD) blends **spatial proximity search**, **driver-offer concurrency** (preventing two riders from claiming the same driver), **dynamic surge pricing**, and a strict **Trip Finite State Machine**.

1. **Spatial Indexing without scanning all `D` drivers:**
   - Partition 2D coordinates `(x, y)` into uniform grid cells `(floor(x / cell_size), floor(y / cell_size))` (a clean in-memory equivalent of Geohash / H3 hex cells).
   - Moving a driver updates their cell bucket in `O(1)`. Finding nearby available drivers searches the rider's cell + expanding ring of 8 neighbor cells instead of scanning 100,000 drivers!
2. **Strict Trip FSM & Driver State Invariant:**
   - `Trip`: `REQUESTED` → `DRIVER_ASSIGNED` → `IN_PROGRESS` → `COMPLETED` (or `CANCELLED` before completion).
   - `Driver`: `OFFLINE` ↔ `AVAILABLE` → `ON_TRIP` → `AVAILABLE`.
   - **Invariant:** Transitioning a driver from `AVAILABLE` to `ON_TRIP` must be atomic so two concurrent ride requests never double-assign the same driver.
3. **Pluggable Matching & Pricing Strategies:**
   - `MatchingStrategy`: Nearest Available, Highest-Rated Within Radius, or ETA-weighted.
   - `PricingStrategy`: Base + Distance + Time × `SurgeMultiplier(demand / supply)` (computed from active requests vs available drivers in the pickup cell!).

#### Ride-Hailing Architecture & Trip Lifecycle

```text
  SpatialGrid: cell(gx, gy) -> set[driver_id] (O(1) move, local 3×3 search)
  Trip FSM:    [REQUESTED] ──assign──► [ASSIGNED] ──start──► [IN_PROGRESS] ──end──► [COMPLETED]
                    │                      │
                    └──────cancel──────────┴──► [CANCELLED] (releases driver!)
```

> **Analogy** 🎬
>
> **Picture it — a city taxi dispatcher using a gridded map with magnetic pins**
>
> Rather than calling every taxi in the country to ask where they are, the dispatcher looks only at the map square around the caller (plus adjacent squares), grabs the closest green magnet (atomic claim), and flips it to red until the ride finishes.

> **Interactive animation:** `lld-ride-hailing-grid`

#### When to Use It & How to Approach Problems with It

1. **Always check cancellation cleanup:** cancelling an `ASSIGNED` trip MUST transition the driver back to `AVAILABLE` and re-register them in the spatial grid.
2. **Handle driver decline / offer timeout cleanly:** keep a `rejected_driver_ids` set on the `Trip` so re-matching skips drivers who already declined.

```python
# Grid-cell SpatialIndex for O(1) driver updates and local neighborhood queries
import math


class SpatialGrid:
    def __init__(self, cell_size=10):
        self._size = cell_size
        self._cells = {}      # (gx, gy) -> set[driver_id]
        self._pos = {}        # driver_id -> (x, y)

    def _cell(self, x, y):
        return (int(math.floor(x / self._size)), int(math.floor(y / self._size)))

    def update(self, driver_id, x, y):
        if driver_id in self._pos:
            old_c = self._cell(*self._pos[driver_id])
            self._cells.get(old_c, set()).discard(driver_id)
        self._pos[driver_id] = (x, y)
        self._cells.setdefault(self._cell(x, y), set()).add(driver_id)

    def remove(self, driver_id):
        if driver_id in self._pos:
            old_c = self._cell(*self._pos.pop(driver_id))
            self._cells.get(old_c, set()).discard(driver_id)

    def nearby(self, x, y, ring=1):
        cx, cy = self._cell(x, y)
        found = []
        for dx in range(-ring, ring + 1):
            for dy in range(-ring, ring + 1):
                for did in self._cells.get((cx + dx, cy + dy), ()):
                    px, py = self._pos[did]
                    found.append((math.hypot(px - x, py - y), did))
        return sorted(found)


grid = SpatialGrid(cell_size=10)
grid.update("D1", 2, 3); grid.update("D2", 50, 50); grid.update("D3", 8, 9)
print([(round(dist, 1), did) for dist, did in grid.nearby(5, 5)])  # [(3.6, 'D1'), (5.0, 'D3')]
```

- **Strength — Local cell search avoids `O(D)` global scans and naturally computes cell-level surge ratios.**
- **Weakness — Sparse rural regions may need expanding ring radii (`ring = 1, 2, 3`)** until a driver is found.

### Questions

1. Ride Dispatch Engine with Spatial Grid, Atomic Driver Claim & Trip FSM **Spatial Index + Surge Pricing**

```text
Design a RideDispatcher supporting register_driver, request_ride(rider, pickup, dropoff),
complete_trip(trip_id), and cancel_trip(trip_id).
Compare (1) brute-force O(D) driver scan vs (2) SpatialGrid cell lookup + atomic
AVAILABLE->ON_TRIP claim + surge fare calculation.
```

#### 1. Brute-Force Global Driver Scan (Baseline) **T(D) per Request**

Iterates over every driver in the city on every ride request.

```python
# Approach 1: Brute-force linear scan across all drivers
import math


def match_linear(drivers, px, py):
    avail = [d for d in drivers if d["avail"]]
    if not avail:
        return None
    best = min(avail, key=lambda d: math.hypot(d["x"] - px, d["y"] - py))
    best["avail"] = False
    return best["id"]


drivers = [{"id": "D1", "x": 40, "y": 40, "avail": True}, {"id": "D2", "x": 3, "y": 4, "avail": True}]
print(match_linear(drivers, 0, 0), match_linear(drivers, 0, 0))  # D2 D1
# Time Complexity: O(D) per ride request regardless of city size.
```

```javascript
// Approach 1: Brute-force linear scan across all drivers
function matchLinear(drivers, px, py) {
    let best = null, bestD = Infinity;
    for (const d of drivers) {
        if (!d.avail) continue;
        const dist = Math.hypot(d.x - px, d.y - py);
        if (dist < bestD) { bestD = dist; best = d; }
    }
    if (best) best.avail = false;
    return best?.id ?? null;
}
const drivers = [{ id: "D1", x: 40, y: 40, avail: true }, { id: "D2", x: 3, y: 4, avail: true }];
console.log(matchLinear(drivers, 0, 0), matchLinear(drivers, 0, 0));  // D2 D1
// Time Complexity: O(D) per ride request.
```

#### 2. Spatial Grid + Atomic Driver Claim + Trip FSM & Surge Pricing (Optimal) **O(K_local) Match · Clean Lifecycle**

Matches locally within grid cells, removes claimed driver from the available grid immediately (preventing double-dispatch), and restores the driver at the dropoff coordinates upon completion (or pickup on cancel).

```python
# Approach 2: SpatialGrid + Atomic Claim + Trip FSM + Surge Fare
import math


class RideDispatchEngine:
    def __init__(self, cell_size=10):
        self._size = cell_size
        self._cells = {}
        self._drivers = {}  # id -> {x, y, state}
        self._trips = {}
        self._seq = 0

    def _cell(self, x, y):
        return (int(math.floor(x / self._size)), int(math.floor(y / self._size)))

    def set_driver_available(self, did, x, y):
        if did in self._drivers:
            old = self._drivers[did]
            self._cells.get(self._cell(old["x"], old["y"]), set()).discard(did)
        self._drivers[did] = {"x": x, "y": y, "state": "AVAILABLE"}
        self._cells.setdefault(self._cell(x, y), set()).add(did)

    def request_ride(self, rider, pickup, dropoff, surge=1.0):
        cx, cy = self._cell(*pickup)
        candidates = []
        for dx in (-1, 0, 1):
            for dy in (-1, 0, 1):
                for did in self._cells.get((cx + dx, cy + dy), ()):
                    d = self._drivers[did]
                    if d["state"] == "AVAILABLE":
                        candidates.append((math.hypot(d["x"] - pickup[0], d["y"] - pickup[1]), did))
        if not candidates:
            return None
        _, chosen = min(candidates)
        d = self._drivers[chosen]
        d["state"] = "ON_TRIP"
        self._cells[self._cell(d["x"], d["y"])].discard(chosen)
        self._seq += 1
        tid = f"TRIP-{self._seq}"
        dist = math.hypot(dropoff[0] - pickup[0], dropoff[1] - pickup[1])
        fare = round((300 + dist * 150) * surge)
        self._trips[tid] = {"rider": rider, "driver": chosen, "dropoff": dropoff, "state": "ASSIGNED", "fare": fare}
        return (tid, chosen, fare)

    def complete_trip(self, tid):
        t = self._trips[tid]
        if t["state"] != "ASSIGNED":
            raise ValueError("Trip not active")
        t["state"] = "COMPLETED"
        self.set_driver_available(t["driver"], *t["dropoff"])
        return (t["state"], t["fare"])


eng = RideDispatchEngine(cell_size=10)
eng.set_driver_available("D1", 2, 2)
eng.set_driver_available("D2", 80, 80)
r1 = eng.request_ride("Alice", (0, 0), (3, 4), surge=1.5)
r2 = eng.request_ride("Bob", (1, 1), (4, 5))  # D1 busy, D2 outside local ring!
print(r1, r2, eng.complete_trip(r1[0]))  # ('TRIP-1', 'D1', 1575) None ('COMPLETED', 1575)
# Trade-off: Local grid search + atomic driver removal guarantees 1 driver <= 1 active trip.
```

```javascript
// Approach 2: SpatialGrid + Atomic Driver Claim + Trip FSM + Surge Fare
class RideDispatchEngine {
    constructor(cellSize = 10) {
        this.size = cellSize; this.cells = new Map(); this.drivers = new Map(); this.trips = new Map(); this.seq = 0;
    }
    _key(x, y) { return `${Math.floor(x / this.size)},${Math.floor(y / this.size)}`; }

    setDriverAvailable(did, x, y) {
        if (this.drivers.has(did)) {
            const old = this.drivers.get(did);
            this.cells.get(this._key(old.x, old.y))?.delete(did);
        }
        this.drivers.set(did, { x, y, state: "AVAILABLE" });
        const k = this._key(x, y);
        if (!this.cells.has(k)) this.cells.set(k, new Set());
        this.cells.get(k).add(did);
    }

    requestRide(rider, pickup, dropoff, surge = 1.0) {
        const cx = Math.floor(pickup[0] / this.size), cy = Math.floor(pickup[1] / this.size);
        let best = null, bestDist = Infinity;
        for (let dx = -1; dx <= 1; dx++) {
            for (let dy = -1; dy <= 1; dy++) {
                for (const did of this.cells.get(`${cx + dx},${cy + dy}`) ?? []) {
                    const d = this.drivers.get(did);
                    if (d.state !== "AVAILABLE") continue;
                    const dist = Math.hypot(d.x - pickup[0], d.y - pickup[1]);
                    if (dist < bestDist) { bestDist = dist; best = did; }
                }
            }
        }
        if (!best) return null;
        const d = this.drivers.get(best);
        d.state = "ON_TRIP";
        this.cells.get(this._key(d.x, d.y)).delete(best);
        const tid = `TRIP-${++this.seq}`;
        const fare = Math.round((300 + Math.hypot(dropoff[0] - pickup[0], dropoff[1] - pickup[1]) * 150) * surge);
        this.trips.set(tid, { rider, driver: best, dropoff, state: "ASSIGNED", fare });
        return [tid, best, fare];
    }

    completeTrip(tid) {
        const t = this.trips.get(tid);
        if (t.state !== "ASSIGNED") throw new Error("Trip not active");
        t.state = "COMPLETED";
        this.setDriverAvailable(t.driver, t.dropoff[0], t.dropoff[1]);
        return [t.state, t.fare];
    }
}

const eng = new RideDispatchEngine(10);
eng.setDriverAvailable("D1", 2, 2);
eng.setDriverAvailable("D2", 80, 80);
const r1 = eng.requestRide("Alice", [0, 0], [3, 4], 1.5);
const r2 = eng.requestRide("Bob", [1, 1], [4, 5]);
console.log(JSON.stringify(r1), r2, JSON.stringify(eng.completeTrip(r1[0])));  // ["TRIP-1","D1",1575] null ["COMPLETED",1575]
// Trade-off: O(local) spatial matching, atomic driver lock, and clean dropoff re-indexing.
```

> **Interactive animation:** `q-ride-dispatch-grid`

---

<a id="31-food-delivery"></a>

## 31. Food Delivery & Multi-Actor Fulfillment System

### Theory

- **Archetype** `Multi-Actor Orchestration + Compensation` <!-- great -->
- **Bounded Contexts** `Cart · Order · Kitchen · Courier` <!-- great -->
- **Critical Invariant** `Immutable Price Snapshot at Checkout` <!-- great -->
- **Failure Path** `Restaurant Rejects -> Auto-Refund` <!-- bad -->

A **Food Delivery System** (DoorDash / Swiggy / UberEats) tests whether you can design clean **Bounded Contexts** across three independent actors — Customer, Restaurant Kitchen, and Delivery Courier — and handle real-world cancellations/compensations without creating a 1,000-line `FoodDeliveryGodClass`.

1. **Split into four clean Aggregates / Bounded Contexts:**
   - `MenuCatalog`: owns restaurant menus, item prices, and stock availability.
   - `Cart` (mutable draft): single-restaurant invariant (adding an item from Restaurant B either rejects or clears Restaurant A's cart explicitly).
   - `Order` (immutable line-item snapshot!): **snapshot item prices and names at checkout time!** If the restaurant raises Pizza from \$12 to \$15 five minutes later, already-placed orders MUST keep their original \$12 price.
   - `DeliveryAssignment`: matches an available courier once the kitchen accepts (`PREPARING`) and tracks pickup/drop-off.
2. **Multi-Actor Order Lifecycle & Compensation:**
   - `CREATED` → `PAID` → `RESTAURANT_ACCEPTED` → `PREPARING` → `PICKED_UP` → `DELIVERED`.
   - **Failure/Compensation paths:** If the restaurant rejects (`RESTAURANT_REJECTED`) or times out after payment, transition to `CANCELLED_REFUNDED` and invoke a compensating refund automatically; once `PREPARING` begins, disallow free customer cancellation (or apply cancellation fee policy).
3. **Decouple cross-actor notifications via Domain Events:** `OrderAccepted` notifies the customer and wakes the `CourierMatcher`; `OrderPickedUp` updates live ETA without `Order` knowing SMS/Push details.

#### Multi-Actor Order Fulfillment & Compensation Flow

```text
  [PAID] ──kitchen_accepts──► [PREPARING] ──courier_pickup──► [PICKED_UP] ──► [DELIVERED]
     │                            │
     └──kitchen_rejects──► [REFUNDED]   (Domain Event ──► CourierMatcher + CustomerNotifier)
```

> **Analogy** 🎬
>
> **Picture it — a paper kitchen ticket carbon-copied at checkout**
>
> The moment you pay, the register prints a fixed receipt (immutable price snapshot). Even if the restaurant chalks a new price on the wall board two minutes later, your printed order ticket stays locked at what you paid.

> **Interactive animation:** `lld-food-delivery-fsm`

#### When to Use It & How to Approach Problems with It

1. **Always snapshot mutable catalog items into Value Objects (`OrderItem(sku, title, unit_cents, qty)`) inside `Order`.** Never reference live mutable `MenuItem` objects from a placed order!
2. **Enforce single-restaurant cart invariant** inside `Cart.add_item()`.

```python
# Immutable Order price snapshot vs live MenuCatalog mutation
from dataclasses import dataclass


@dataclass(frozen=True)
class OrderLine:
    item_id: str
    unit_cents: int
    qty: int


menu_prices = {"PIZZA": 1200}
order_lines = (OrderLine("PIZZA", menu_prices["PIZZA"], 2),)  # Frozen snapshot!
menu_prices["PIZZA"] = 1500  # Menu changes 1 minute later
order_total = sum(l.unit_cents * l.qty for l in order_lines)
print("order_total=", order_total, "new_menu_price=", menu_prices["PIZZA"])  # order_total= 2400 new_menu_price= 1500
```

- **Strength — Clean bounded contexts keep Cart, Menu, Order and Delivery independently evolvable.**
- **Weakness — Multi-actor flows have many failure transitions** (kitchen rejects, courier cancels mid-way); an explicit transition table prevents dangling states.

### Questions

1. Food Order Aggregate with Price Snapshotting, Restaurant Rejection Refund & Courier Assignment **Bounded Contexts + Compensation**

```text
Design an OrderFulfillmentService supporting place_order, restaurant_accept, restaurant_reject
(auto-refunds customer), assign_courier, and mark_delivered.
Compare (1) live menu reference + ad-hoc status flags vs (2) immutable price snapshot +
guarded FSM + automatic refund compensation & event emission.
```

#### 1. Live Menu Reference & Unguarded Status Mutation (Broken Baseline) **Price Drift + Missing Refund**

Referencing live menu prices retroactively changes past order totals, and setting `status = "REJECTED"` forgets to refund the customer.

```python
# Approach 1: Live menu dict reference causes historical order total to drift!
menu = {"BURGER": 800}
order = {"items": [("BURGER", 2)], "status": "PAID"}
menu["BURGER"] = 1000  # Menu price updated after checkout
total = sum(menu[sku] * qty for sku, qty in order["items"])
print("drifted_total=", total)  # drifted_total= 2000
# Trade-off: Customer was charged 1600, yet order now claims 2000!
```

```javascript
// Approach 1: Live menu reference causes historical order total to drift
const menu = { BURGER: 800 };
const order = { items: [["BURGER", 2]], status: "PAID" };
menu.BURGER = 1000;
const total = order.items.reduce((s, [sku, qty]) => s + menu[sku] * qty, 0);
console.log("drifted_total=", total);  // drifted_total= 2000
// Trade-off: Mutating catalog corrupts already-placed orders.
```

#### 2. Immutable Price Snapshot + Guarded Multi-Actor FSM & Auto-Refund (Optimal) **Consistent · Compensated**

Snapshots menu prices at order creation, enforces valid actor transitions, automatically issues a compensating refund on restaurant rejection, and emits domain events for downstream subscribers.

```python
# Approach 2: Immutable price snapshot + guarded multi-actor FSM + compensating refund + events
class FoodOrder:
    def __init__(self, order_id, restaurant_id, lines):
        self.order_id = order_id
        self.restaurant_id = restaurant_id
        self.lines = tuple(lines)  # immutable (sku, unit_cents, qty) snapshot
        self.total_cents = sum(p * q for _, p, q in self.lines)
        self.state = "PAID"
        self.courier_id = None


class FulfillmentService:
    def __init__(self, menu, refund_port, events):
        self._menu = menu
        self._refund = refund_port
        self._events = events
        self._orders = {}

    def place_order(self, order_id, restaurant_id, items):
        snapshot = [(sku, self._menu[sku], qty) for sku, qty in items]
        order = FoodOrder(order_id, restaurant_id, snapshot)
        self._orders[order_id] = order
        self._events.append(f"OrderPaid:{order_id}:{order.total_cents}")
        return order

    def restaurant_reject(self, order_id, reason):
        o = self._orders[order_id]
        if o.state != "PAID":
            raise ValueError("Can only reject PAID orders")
        o.state = "REFUNDED"
        self._refund.append((order_id, o.total_cents, reason))
        self._events.append(f"OrderRefunded:{order_id}")

    def restaurant_accept(self, order_id, courier_id):
        o = self._orders[order_id]
        if o.state != "PAID":
            raise ValueError("Order must be PAID")
        o.state = "PREPARING"
        o.courier_id = courier_id
        self._events.append(f"CourierAssigned:{order_id}:{courier_id}")


menu = {"BURGER": 800}
refunds, events = [], []
svc = FulfillmentService(menu, refunds, events)
o1 = svc.place_order("O1", "R1", [("BURGER", 2)])
o2 = svc.place_order("O2", "R1", [("BURGER", 1)])
menu["BURGER"] = 1000  # Price rises; o1 and o2 totals stay locked!
svc.restaurant_accept("O1", "C-9")
svc.restaurant_reject("O2", "OUT_OF_BUNS")
print(o1.total_cents, o1.state, refunds, events)  # 1600 PREPARING [('O2', 800, 'OUT_OF_BUNS')] ['OrderPaid:O1:1600', 'OrderPaid:O2:800', 'CourierAssigned:O1:C-9', 'OrderRefunded:O2']
# Trade-off: Price snapshots stay immutable; rejection triggers compensating refund cleanly.
```

```javascript
// Approach 2: Immutable price snapshot + guarded FSM + compensating refund + events
class FulfillmentService {
    constructor(menu, refunds, events) {
        this.menu = menu; this.refunds = refunds; this.events = events; this.orders = new Map();
    }
    placeOrder(orderId, restaurantId, items) {
        const lines = Object.freeze(items.map(([sku, qty]) => Object.freeze([sku, this.menu[sku], qty])));
        const totalCents = lines.reduce((s, [, p, q]) => s + p * q, 0);
        const order = { orderId, restaurantId, lines, totalCents, state: "PAID", courierId: null };
        this.orders.set(orderId, order);
        this.events.push(`OrderPaid:${orderId}:${totalCents}`);
        return order;
    }
    restaurantAccept(orderId, courierId) {
        const o = this.orders.get(orderId);
        if (o.state !== "PAID") throw new Error("Order must be PAID");
        o.state = "PREPARING"; o.courierId = courierId;
        this.events.push(`CourierAssigned:${orderId}:${courierId}`);
    }
    restaurantReject(orderId, reason) {
        const o = this.orders.get(orderId);
        if (o.state !== "PAID") throw new Error("Can only reject PAID orders");
        o.state = "REFUNDED";
        this.refunds.push([orderId, o.totalCents, reason]);
        this.events.push(`OrderRefunded:${orderId}`);
    }
}

const menu = { BURGER: 800 }, refunds = [], events = [];
const svc = new FulfillmentService(menu, refunds, events);
const o1 = svc.placeOrder("O1", "R1", [["BURGER", 2]]);
svc.placeOrder("O2", "R1", [["BURGER", 1]]);
menu.BURGER = 1000;
svc.restaurantAccept("O1", "C-9");
svc.restaurantReject("O2", "OUT_OF_BUNS");
console.log(o1.totalCents, o1.state, JSON.stringify(refunds), events.length);  // 1600 PREPARING [["O2",800,"OUT_OF_BUNS"]] 4
// Trade-off: Locked order snapshots + automatic compensation on restaurant rejection.
```

> **Interactive animation:** `q-food-delivery-compensation`

<a id="unit-7"></a>

## Unit 7 — Financial Integrity, Complex Rule Engines & Hierarchical Domains

Systems where penny-exact accounting invariants, immutable double-entry ledgers, intricate multi-piece validation rules, recursive Composite trees, and undo/redo history stacks define design quality.

---

<a id="32-splitwise"></a>

## 32. Splitwise Expense-Sharing & Debt-Simplification Engine

### Theory

- **Archetype** `Financial Split Strategy + Graph Simplification` <!-- great -->
- **Penny Invariant** `sum(shares) == total_cents` <!-- great -->
- **Zero-Sum Invariant** `sum(net_balances) == 0` <!-- great -->
- **Simplification** `Greedy Two-Heap vs Backtracking Min-Tx` <!-- good -->

**Splitwise** is a superb LLD problem because it combines **immutable integer-cent money invariants**, **Strategy-based split validation** (`EQUAL`, `EXACT`, `PERCENT`, `SHARES`), and **debt-graph simplification** (turning a tangled web of IOUs into the fewest settlement transfers).

1. **Money & Penny-Allocation Invariant (No Lost Pennies!):**
   - Never use floats! Splitting \$10.00 (`1000` cents) equally among 3 people gives `333 + 333 + 333 = 999` — 1 cent vanished!
   - Use **Largest-Remainder / Deterministic Remainder Allocation:** `base = total // n`, `rem = total % n`, distributing `+1` cent to the first `rem` participants so `sum(shares) == total` holds 100% of the time.
2. **Pluggable `SplitStrategy` (Strategy Pattern):**
   - `EqualSplit`: divides `total_cents` evenly with deterministic penny remainder.
   - `ExactSplit`: validates `sum(exact_amounts) == total_cents` and every amount `>= 0`.
   - `PercentSplit`: validates `sum(percents) == 100` (or `10000` basis points) and reconciles rounding remainder cleanly.
3. **Net Balance Accounting (Zero-Sum Invariant):**
   - For each expense where `payer` paid `total` and participant `u` owes `share[u]`: `net[payer] += total` and `net[u] -= share[u]`.
   - Across the entire group, `sum(net.values()) == 0` is an unbreakable mathematical invariant!
4. **Debt Simplification (Minimizing Settlements):**
   - Partition non-zero users into **Creditors (`net > 0`)** and **Debtors (`net < 0`)**.
   - **Greedy Max-Match (`O(U log U)`):** Repeatedly match the largest creditor with the largest debtor via two max-heaps, settling `min(cred, debt)` in at most `U - 1` transactions.
   - **Exact Minimum Transactions (Subset-Sum Backtracking):** Optimal when small subgroups cancel out to zero (NP-complete in general, fast for group sizes `U <= 12`).

#### Penny-Exact Split + Net-Balance Graph Simplification

```text
  Raw IOUs:  Alice -> Bob $10,  Bob -> Carol $10,  Carol -> Alice $10
  Net Balances:  Alice: 0,  Bob: 0,  Carol: 0   ──► 0 transfers needed!

  General Group:
    Debtors:  [Deb1: -600, Deb2: -400]   ──►  Greedy Match  ──►  Creditors: [+1000]
    Settlements: Deb1 -> Cred (600), Deb2 -> Cred (400)  (<= U - 1 transfers!)
```

> **Analogy** 🎬
>
> **Picture it — pooling chips on a poker table**
>
> Instead of everyone handing cash back and forth after every single hand (O(N²) IOUs), everyone tracks only their net chip gain or loss relative to the pot, and settles once at the end of the night in a handful of transfers.

> **Interactive animation:** `lld-splitwise-simplify`

#### When to Use It & How to Approach Problems with It

1. **Store immutable `Expense` events as the source of truth** and derive/cache `net_balances` from them so editing or deleting an expense recalculates cleanly without drift.
2. **Keep `SplitStrategy` strictly validating its inputs** (e.g., reject negative shares or percentages not summing to 100).

```python
# Penny-exact EqualSplit + Zero-Sum net balance check
def equal_split_cents(total_cents, users):
    n = len(users)
    base, rem = divmod(total_cents, n)
    return {u: base + (1 if i < rem else 0) for i, u in enumerate(users)}


shares = equal_split_cents(1000, ["Alice", "Bob", "Carol"])
print(shares, "sum=", sum(shares.values()))  # {'Alice': 334, 'Bob': 333, 'Carol': 333} sum= 1000
```

- **Strength — Zero penny drift, extensible split types, and clean separation of ledger vs settlement optimization.**
- **Weakness — Greedy max-heap simplification isn't always minimal when disjoint subsets sum to zero** (for instance, `[-5, +5, -3, +3]` can match greedily if sorted well, while `[-7, -3, +5, +5]` vs `[-6, -4, +6, +4]` shows exact subset cancellation).

### Questions

1. Expense-Sharing Group: Greedy Max-Heap vs Exact Min-Transaction Debt Simplification **O(U log U) vs Exact Backtracking**

```text
Given a group's net balances (positive = owed money, negative = owes money, sum == 0),
compute settlement transfers `(debtor, creditor, cents)`.
Compare (1) Greedy Max-Heap matching (<= U - 1 transfers, fast for large groups) vs
(2) Backtracking exact minimum-transaction solver (optimal for small groups).
```

#### 1. Greedy Two-Heap Debt Simplification **T(U log U), S(U) · ≤ U−1 Transfers**

Matches the largest debtor with the largest creditor iteratively. Fast, deterministic, and guarantees at most `U - 1` transfers.

```python
# Approach 1: Greedy two-heap debt simplification (O(U log U))
import heapq


def simplify_greedy(net_balances):
    creditors = [(-amt, u) for u, amt in net_balances.items() if amt > 0]
    debtors = [(amt, u) for u, amt in net_balances.items() if amt < 0]
    heapq.heapify(creditors)
    heapq.heapify(debtors)
    txs = []
    while creditors and debtors:
        neg_c, cred = heapq.heappop(creditors)
        debt, deb = heapq.heappop(debtors)
        pay = min(-neg_c, -debt)
        txs.append((deb, cred, pay))
        if -neg_c > pay:
            heapq.heappush(creditors, (-(-neg_c - pay), cred))
        if -debt > pay:
            heapq.heappush(debtors, (debt + pay, deb))
    return txs


# Example where two exact pairs (-400/+400 and -300/+300) exist alongside another user:
nets = {"A": -700, "B": -300, "C": 600, "D": 400}
print(simplify_greedy(nets))  # [('A', 'C', 600), ('B', 'D', 300), ('A', 'D', 100)]
# Time Complexity: O(U log U); Space Complexity: O(U).
```

```javascript
// Approach 1: Greedy max-creditor / max-debtor matching
function simplifyGreedy(netBalances) {
    const creds = Object.entries(netBalances).filter(([, v]) => v > 0).map(([u, v]) => ({ u, v }));
    const debs = Object.entries(netBalances).filter(([, v]) => v < 0).map(([u, v]) => ({ u, v: -v }));
    const txs = [];
    while (creds.length && debs.length) {
        creds.sort((a, b) => b.v - a.v);
        debs.sort((a, b) => b.v - a.v);
        const c = creds[0], d = debs[0];
        const pay = Math.min(c.v, d.v);
        txs.push([d.u, c.u, pay]);
        c.v -= pay; d.v -= pay;
        if (c.v === 0) creds.shift();
        if (d.v === 0) debs.shift();
    }
    return txs;
}

console.log(JSON.stringify(simplifyGreedy({ A: -700, B: -300, C: 600, D: 400 })));  // [["A","C",600],["B","D",300],["A","D",100]]
// Time Complexity: O(U^2 log U) with sort (O(U log U) with binary heaps).
```

#### 2. Exact Minimum-Transaction Backtracking Solver **Optimal Transfers for Small Groups**

Searches opposite-sign settlements recursively with pruning (skipping duplicate balance values), finding the true minimum transaction count when subgroups cancel cleanly (`[-6, -4, +6, +4]` → 2 transfers instead of 3!).

```python
# Approach 2: Exact minimum-transaction count via pruned backtracking (for small groups)
def min_transfers_exact(net_balances):
    debts = [v for v in net_balances.values() if v != 0]

    def dfs(start):
        while start < len(debts) and debts[start] == 0:
            start += 1
        if start == len(debts):
            return 0
        best = float("inf")
        seen = set()
        for i in range(start + 1, len(debts)):
            if debts[start] * debts[i] < 0 and debts[i] not in seen:
                seen.add(debts[i])
                debts[i] += debts[start]
                best = min(best, 1 + dfs(start + 1))
                debts[i] -= debts[start]
                if debts[start] + debts[i] == 0:
                    break  # Exact zero-cancellation is always optimal for this branch!
        return best

    return dfs(0)


print(min_transfers_exact({"A": -700, "B": -300, "C": 600, "D": 400}))  # 3
print(min_transfers_exact({"A": -600, "B": -400, "C": 600, "D": 400}))  # 2
# Time Complexity: Exponential worst-case (practical for U <= 12); finds true minimum.
```

```javascript
// Approach 2: Exact minimum-transaction count via pruned backtracking
function minTransfersExact(netBalances) {
    const debts = Object.values(netBalances).filter((v) => v !== 0);
    function dfs(start) {
        while (start < debts.length && debts[start] === 0) start++;
        if (start === debts.length) return 0;
        let best = Infinity;
        const seen = new Set();
        for (let i = start + 1; i < debts.length; i++) {
            if (debts[start] * debts[i] < 0 && !seen.has(debts[i])) {
                seen.add(debts[i]);
                debts[i] += debts[start];
                best = Math.min(best, 1 + dfs(start + 1));
                debts[i] -= debts[start];
                if (debts[start] + debts[i] === 0) break;
            }
        }
        return best;
    }
    return dfs(0);
}

console.log(minTransfersExact({ A: -700, B: -300, C: 600, D: 400 }));  // 3
console.log(minTransfersExact({ A: -600, B: -400, C: 600, D: 400 }));  // 2
// Trade-off: Finds exact minimum count; use Greedy when group size U > 12.
```

> **Interactive animation:** `q-splitwise-greedy-vs-exact`

---

<a id="33-wallet-and-ledger"></a>

## 33. Digital Wallet, ATM & Double-Entry Ledger System

### Theory

- **Gold Standard** `Immutable Double-Entry Ledger` <!-- great -->
- **Invariant** `Sum(Debits) == Sum(Credits)` <!-- great -->
- **Auditability** `Append-Only (Reversals, Never Edits)` <!-- great -->
- **ATM Dispense** `State FSM + Cassette Dispense Strategy` <!-- good -->

If you build a Digital Wallet by storing a single mutable column `balance = 500` and overwriting `balance -= 100`, you will eventually suffer an un-debuggable accounting discrepancy. Every serious financial LLD uses **Double-Entry Bookkeeping** — an immutable append-only ledger where every monetary movement writes balanced debit and credit legs.

1. **Double-Entry Invariant:** Every `JournalEntry(tx_id, idem_key, legs)` consists of at least two immutable `LedgerLeg(account_id, delta_cents)` records whose deltas sum to **strictly `0`** (`Alice: -100`, `Bob: +100`). Money is never created or destroyed inside the ledger — external deposits move money from a system `EXTERNAL_FUNDING` account into `Alice`.
2. **Never `UPDATE` or `DELETE` posted ledger rows.** To fix a mistake or process a refund, append a *new* compensating `JournalEntry` reversing the legs. Your audit trail is 100% immutable and reconstructible at any historical timestamp!
3. **Materialized Balance Cache + Canonical Lock Ordering:** Computing `balance(acct)` by summing millions of rows on every transfer is slow, so maintain a cached `balance` updated atomically inside the same lock/transaction as the appended `JournalEntry` — acquiring account locks in canonical ascending ID order (`min(src, dst) < max(src, dst)`) to eliminate deadlocks.
4. **ATM Cash Dispenser LLD (State Machine + Dispensing Algorithm):**
   - FSM: `IDLE` → `CARD_INSERTED` → `AUTHENTICATED` → `DISPENSING` → `IDLE` (eject card on every exit path!).
   - **Cassette Dispensing Trap:** A naive greedy dispenser (`$100 -> $50 -> $20`) **fails** to dispense `$60` when the ATM holds `{50: 1, 20: 3}` (greedy picks `$50`, gets stuck with `$10` left, even though `3 × $20 = $60` works!). Bounded Dynamic Programming / backtracking finds an exact cassette plan whenever one exists.

#### Double-Entry Ledger + ATM Cassette Architecture

```text
  JournalEntry #42 (idem="K-9", sum == 0):
    Leg 1: Account(Alice)  -500 cents
    Leg 2: Account(Bob)    +500 cents
    ──► Reversal = New JournalEntry #43 (Alice +500, Bob -500) [Never edit #42!]
```

> **Analogy** 🎬
>
> **Picture it — an ink-pen accounting book vs an erasable whiteboard**
>
> A mutable `balance` field is a whiteboard: once erased, nobody knows why \$50 disappeared. A double-entry ledger is a numbered ink book where every dollar leaving one column enters another column on the same line, and corrections are written as new reversal lines.

> **Interactive animation:** `lld-double-entry-ledger`

#### When to Use It & How to Approach Problems with It

1. **Always check `sum(leg.delta for leg in legs) == 0` inside `Ledger.post()`** — fail fast if any transfer isn't balanced.
2. **Combine Double-Entry + Idempotency Key + Canonical Lock Ordering** for production-grade financial transfers.

```python
# Immutable Double-Entry Ledger enforcing zero-sum journal entries & auditability
from dataclasses import dataclass


@dataclass(frozen=True)
class Leg:
    account_id: str
    delta_cents: int


class DoubleEntryLedger:
    def __init__(self):
        self._entries = []
        self._balances = {}
        self._seen_idem = {}

    def post(self, idem_key, legs):
        if idem_key in self._seen_idem:
            return self._seen_idem[idem_key]
        if sum(l.delta_cents for l in legs) != 0:
            raise ValueError("Unbalanced journal entry: deltas must sum to 0")
        # Enforce non-negative balance for customer accounts (not SYSTEM_FUNDING)
        for l in legs:
            if not l.account_id.startswith("SYS_"):
                if self._balances.get(l.account_id, 0) + l.delta_cents < 0:
                    raise ValueError(f"Insufficient funds in {l.account_id}")
        entry_id = f"JE-{len(self._entries) + 1}"
        self._entries.append((entry_id, tuple(legs)))
        for l in legs:
            self._balances[l.account_id] = self._balances.get(l.account_id, 0) + l.delta_cents
        self._seen_idem[idem_key] = entry_id
        return entry_id

    def balance(self, acct):
        return self._balances.get(acct, 0)


led = DoubleEntryLedger()
led.post("dep-1", [Leg("SYS_BANK", -1000), Leg("Alice", 1000)])
led.post("tx-1", [Leg("Alice", -350), Leg("Bob", 350)])
led.post("tx-1", [Leg("Alice", -350), Leg("Bob", 350)])  # idempotent retry!
print(led.balance("Alice"), led.balance("Bob"), sum(led._balances.values()))  # 650 350 0
```

- **Strength — Complete audit trail, mathematically verifiable conservation of money (`sum == 0`), effortless reconciliation.**
- **Weakness — Slightly more write volume (2+ rows per transfer)**, which is negligible compared to the cost of silent balance corruption.

### Questions

1. ATM Cash Dispenser: Greedy Chain of Responsibility vs Exact Bounded-Cassette Solver **Greedy Failure vs Exact DP**

```text
Scenario: An ATM holds cassettes `{50: 1, 20: 3}` and a customer withdraws `$60`.
Compare (1) Greedy Chain of Responsibility (fails on $60 because it grabs $50 first!)
vs (2) Exact Bounded-Cassette solver (finds `{20: 3}` and commits atomically).
```

#### 1. Greedy Denomination Chain (Fails on Non-Canonical Cassettes) **False Rejection**

Greedy always takes the largest bill first, getting stuck at remainder `$10` when `{50: 1, 20: 3}` is asked for `$60`.

```python
# Approach 1: Greedy dispenser (fast, but misses valid combinations like 3x$20 for $60)
def dispense_greedy(cassettes, amount):
    plan, rem = {}, amount
    for bill in sorted(cassettes.keys(), reverse=True):
        take = min(rem // bill, cassettes[bill])
        if take > 0:
            plan[bill] = take
            rem -= bill * take
    return plan if rem == 0 else None


print(dispense_greedy({50: 1, 20: 3}, 60))  # None
# Trade-off: Fails on {50:1, 20:3} for $60 even though 3x$20 = $60 is available!
```

```javascript
// Approach 1: Greedy dispenser (misses 3x$20 when $50 bill is present)
function dispenseGreedy(cassettes, amount) {
    const plan = {};
    let rem = amount;
    for (const bill of Object.keys(cassettes).map(Number).sort((a, b) => b - a)) {
        const take = Math.min(Math.floor(rem / bill), cassettes[bill]);
        if (take > 0) { plan[bill] = take; rem -= bill * take; }
    }
    return rem === 0 ? plan : null;
}
console.log(dispenseGreedy({ 50: 1, 20: 3 }, 60));  // null
// Trade-off: Greedy fails whenever a larger bill leaves an unmakeable remainder.
```

#### 2. Exact Bounded-Cassette Backtracking Dispenser (Optimal) **100% Exact · Atomic Commit**

Searches largest-bill-first (so it prefers fewest bills like greedy) but backtracks when a remainder cannot be made, committing cassette decrements *only* after finding an exact plan.

```python
# Approach 2: Exact bounded-cassette solver (prefers fewest bills, never false-rejects)
class AtmDispenser:
    def __init__(self, cassettes):
        self._cassettes = dict(cassettes)

    def dispense(self, amount):
        bills = sorted(self._cassettes.keys(), reverse=True)

        def solve(idx, rem, chosen):
            if rem == 0:
                return dict(chosen)
            if idx == len(bills):
                return None
            b = bills[idx]
            max_take = min(rem // b, self._cassettes[b])
            for take in range(max_take, -1, -1):
                if take > 0:
                    chosen[b] = take
                elif b in chosen:
                    del chosen[b]
                res = solve(idx + 1, rem - b * take, chosen)
                if res is not None:
                    return res
            chosen.pop(b, None)
            return None

        plan = solve(0, amount, {})
        if plan is None:
            return None
        for b, cnt in plan.items():
            self._cassettes[b] -= cnt
        return plan


atm = AtmDispenser({50: 1, 20: 3})
print(atm.dispense(60), atm._cassettes)  # {20: 3} {50: 1, 20: 0}
# Trade-off: Finds exact 3x$20 cleanly and commits cassette inventory atomically.
```

```javascript
// Approach 2: Exact bounded-cassette backtracking dispenser (atomic commit)
class AtmDispenser {
    constructor(cassettes) { this.cassettes = { ...cassettes }; }

    dispense(amount) {
        const bills = Object.keys(this.cassettes).map(Number).sort((a, b) => b - a);
        const solve = (idx, rem, chosen) => {
            if (rem === 0) return { ...chosen };
            if (idx === bills.length) return null;
            const b = bills[idx];
            const maxTake = Math.min(Math.floor(rem / b), this.cassettes[b]);
            for (let take = maxTake; take >= 0; take--) {
                if (take > 0) chosen[b] = take; else delete chosen[b];
                const res = solve(idx + 1, rem - b * take, chosen);
                if (res) return res;
            }
            delete chosen[b];
            return null;
        };
        const plan = solve(0, amount, {});
        if (!plan) return null;
        for (const [b, cnt] of Object.entries(plan)) this.cassettes[b] -= cnt;
        return plan;
    }
}

const atm = new AtmDispenser({ 50: 1, 20: 3 });
console.log(JSON.stringify(atm.dispense(60)), JSON.stringify(atm.cassettes));  // {"20":3} {"20":0,"50":1}
// Trade-off: Never falsely rejects valid cassette combinations; atomic stock update.
```

> **Interactive animation:** `q-atm-greedy-vs-exact`

---

<a id="34-chess-engine"></a>

## 34. Chess Game Engine: Complex Rule Validation, Check & Replay

### Theory

- **Archetype** `Complex Polymorphic Rule Engine` <!-- great -->
- **Key Split** `Pseudo-Legal vs Fully Legal Moves` <!-- great -->
- **Patterns** `Strategy (Piece) + Command (Move/Undo)` <!-- great -->
- **Key Invariant** `Own King Never Left in Check` <!-- bad -->

**Chess** is the ultimate test of separating **piece movement geometry** from **global board invariants**. Engineers who try to compute "does this move expose my king to a pin?" inside `Rook.can_move()` end up with a knotted mess. Real chess engines split validation cleanly into two stages.

1. **Two-Stage Move Validation (The Secret of Clean Chess LLD):**
   - **Stage 1 — Pseudo-Legal Moves (Piece Strategy):** Each piece type (`King`, `Queen`, `Rook`, `Bishop`, `Knight`, `Pawn`) generates candidate squares based *only* on its movement geometry and path obstruction (sliding rays stop at the first piece; knights jump).
   - **Stage 2 — Global Legality Filter (`Board` + `KingSafety`):** Temporarily execute the candidate move (`apply_move`), test `not is_in_check(moving_color)`, and immediately roll it back (`undo_move`). Any move that leaves your own king under attack (pinned pieces, failing to escape check) is automatically filtered out!
2. **Command / MoveRecord Object for `undo()` and PGN Replay:**
   - Every executed move records `MoveRecord(from_sq, to_sq, moved_piece, captured_piece, prev_has_moved)` so `undo()` restores the *exact* prior board state in `O(1)` — powering both Stage-2 king-safety simulation and player undo/game replay!
3. **Checkmate vs Stalemate fall out cleanly from `legal_moves(color)`:**
   - `len(legal_moves(color)) == 0` AND `is_in_check(color)` → **CHECKMATE**.
   - `len(legal_moves(color)) == 0` AND `not is_in_check(color)` → **STALEMATE**.

#### Two-Stage Chess Move Pipeline

```text
  PieceStrategy.pseudo_moves(board, sq)
       │ (geometry + ray obstruction only)
       ▼
  For each candidate move:
    apply_move(m) ──► is_in_check(my_color)? ──► undo_move(m)
                            │ No
                            ▼
                     Fully Legal Move!
```

> **Analogy** 🎬
>
> **Picture it — a draft-and-verify safety check**
>
> Instead of teaching every individual chess piece how every *other* piece on the board might pin it, each piece knows only how it walks, and the referee runs a 1-move "what-if" simulation to verify the king stays safe before approving the move.

> **Interactive animation:** `lld-chess-two-stage`

#### When to Use It & How to Approach Problems with It

1. **Reuse one sliding-ray helper** for Rook (`orthogonal`), Bishop (`diagonal`), and Queen (`orthogonal + diagonal`) — zero duplicated loop logic.
2. **Track `king_pos[color]` directly on `Board`** so `is_in_check(color)` never has to scan 64 squares just to find the king.

```python
# Shared ray generator reused cleanly by Rook, Bishop & Queen strategies
def sliding_moves(grid, r, c, color, dirs):
    moves = []
    for dr, dc in dirs:
        nr, nc = r + dr, c + dc
        while 0 <= nr < 8 and 0 <= nc < 8:
            target = grid[nr][nc]
            if target is None:
                moves.append((nr, nc))
            else:
                if target[0] != color:
                    moves.append((nr, nc))  # capture enemy
                break  # blocked by any piece
            nr += dr
            nc += dc
    return moves


g = [[None] * 8 for _ in range(8)]
g[0][0] = ("W", "R"); g[0][2] = ("B", "P"); g[2][0] = ("W", "P")
print(sliding_moves(g, 0, 0, "W", [(0, 1), (0, -1), (1, 0), (-1, 0)]))  # [(0, 1), (0, 2), (1, 0)]
```

- **Strength — Keeps every Piece class tiny and guarantees 100% accurate pin, check, checkmate & stalemate handling.**
- **Weakness — Special rules (castling rights, en passant target square, promotion) must also be stored on `MoveRecord` for exact undo.**

### Questions

1. Detecting Pinned Pieces & Checkmate via Two-Stage Apply/Undo Filtering **Two-Stage Validation**

```text
Scenario: White King at (0,0), White Rook at (0,1), Black Rook at (0,4). The White Rook is
horizontally pinned to its King — moving vertically to (1,1) would expose the White King!
Compare (1) Pseudo-legal move generation alone (allows illegal pinned move) vs
(2) Two-stage Apply -> Check-Test -> Undo legal-move filtering.
```

#### 1. Pseudo-Legal Generation Only (Allows Illegal Pin Exposure) **Broken King-Safety Invariant**

Checking only rook ray geometry allows moving `(0,1) -> (1,1)`, illegally exposing the White King at `(0,0)` to the Black Rook at `(0,4)`.

```python
# Approach 1: Pseudo-legal moves only (ignores king safety / pins)
def rook_pseudo(board, r, c, color):
    out = []
    for dr, dc in ((0, 1), (0, -1), (1, 0), (-1, 0)):
        nr, nc = r + dr, c + dc
        while 0 <= nr < 8 and 0 <= nc < 8:
            if (nr, nc) not in board:
                out.append((nr, nc))
            else:
                if board[(nr, nc)][0] != color:
                    out.append((nr, nc))
                break
            nr += dr; nc += dc
    return out


pos = {(0, 0): ("W", "K"), (0, 1): ("W", "R"), (0, 4): ("B", "R")}
# Notice (1, 1) is in pseudo-moves even though it exposes W-King to B-Rook!
print((1, 1) in rook_pseudo(pos, 0, 1, "W"))  # True
# Trade-off: Violates chess invariant by leaving own king in check.
```

```javascript
// Approach 1: Pseudo-legal moves only (misses horizontal pin on White Rook)
function rookPseudo(board, r, c, color) {
    const out = [];
    for (const [dr, dc] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
        let nr = r + dr, nc = c + dc;
        while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
            const k = `${nr},${nc}`;
            if (!board.has(k)) out.push(k);
            else { if (board.get(k)[0] !== color) out.push(k); break; }
            nr += dr; nc += dc;
        }
    }
    return out;
}
const pos = new Map([["0,0", ["W", "K"]], ["0,1", ["W", "R"]], ["0,4", ["B", "R"]]]);
console.log(rookPseudo(pos, 0, 1, "W").includes("1,1"));  // true
// Trade-off: Fails to reject moves that expose own king to check.
```

#### 2. Two-Stage Legal Move Filter with Reversible `apply`/`undo` (Optimal) **Pin-Safe · Clean Separation**

Simulates each pseudo-legal move, verifies no enemy piece attacks the moving side's king, and undoes cleanly. Only moves staying along the pin ray `(0,2), (0,3), (0,4)` survive!

```python
# Approach 2: Two-stage Apply -> Check-Test -> Undo legal move filtering
class MiniChessBoard:
    DIRS = {"R": ((0, 1), (0, -1), (1, 0), (-1, 0)), "K": ((0, 1), (0, -1), (1, 0), (-1, 0), (1, 1), (1, -1), (-1, 1), (-1, -1))}

    def __init__(self, pieces):
        self.pieces = dict(pieces)  # (r,c) -> (color, kind)

    def pseudo_moves(self, sq):
        color, kind = self.pieces[sq]
        r, c = sq
        out = []
        for dr, dc in self.DIRS[kind]:
            nr, nc = r + dr, c + dc
            while 0 <= nr < 8 and 0 <= nc < 8:
                if (nr, nc) not in self.pieces:
                    out.append((nr, nc))
                else:
                    if self.pieces[(nr, nc)][0] != color:
                        out.append((nr, nc))
                    break
                if kind == "K":
                    break
                nr += dr; nc += dc
        return out

    def is_in_check(self, color):
        king_sq = next(sq for sq, p in self.pieces.items() if p == (color, "K"))
        for sq, (c, _) in self.pieces.items():
            if c != color and king_sq in self.pseudo_moves(sq):
                return True
        return False

    def legal_moves(self, sq):
        color = self.pieces[sq][0]
        legal = []
        for dst in self.pseudo_moves(sq):
            moved = self.pieces.pop(sq)
            captured = self.pieces.get(dst)
            self.pieces[dst] = moved
            if not self.is_in_check(color):
                legal.append(dst)
            # Undo move in O(1)
            self.pieces[sq] = self.pieces.pop(dst)
            if captured is not None:
                self.pieces[dst] = captured
        return sorted(legal)


b = MiniChessBoard({(0, 0): ("W", "K"), (0, 1): ("W", "R"), (0, 4): ("B", "R")})
print("pinned_rook_legal:", b.legal_moves((0, 1)))  # pinned_rook_legal: [(0, 2), (0, 3), (0, 4)]
# Trade-off: Piece geometry stays simple while pins, checks, and checkmate are 100% exact.
```

```javascript
// Approach 2: Two-stage Apply -> Check-Test -> Undo legal move filtering
class MiniChessBoard {
    static DIRS = {
        R: [[0, 1], [0, -1], [1, 0], [-1, 0]],
        K: [[0, 1], [0, -1], [1, 0], [-1, 0], [1, 1], [1, -1], [-1, 1], [-1, -1]],
    };
    constructor(entries) { this.pieces = new Map(entries); }

    pseudoMoves(sq) {
        const [color, kind] = this.pieces.get(sq);
        const [r, c] = sq.split(",").map(Number);
        const out = [];
        for (const [dr, dc] of MiniChessBoard.DIRS[kind]) {
            let nr = r + dr, nc = c + dc;
            while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
                const k = `${nr},${nc}`;
                if (!this.pieces.has(k)) out.push(k);
                else { if (this.pieces.get(k)[0] !== color) out.push(k); break; }
                if (kind === "K") break;
                nr += dr; nc += dc;
            }
        }
        return out;
    }

    isInCheck(color) {
        let kingSq = null;
        for (const [sq, [c, k]] of this.pieces) if (c === color && k === "K") kingSq = sq;
        for (const [sq, [c]] of this.pieces) {
            if (c !== color && this.pseudoMoves(sq).includes(kingSq)) return true;
        }
        return false;
    }

    legalMoves(sq) {
        const color = this.pieces.get(sq)[0];
        const legal = [];
        for (const dst of this.pseudoMoves(sq)) {
            const moved = this.pieces.get(sq);
            const captured = this.pieces.get(dst);
            this.pieces.delete(sq);
            this.pieces.set(dst, moved);
            if (!this.isInCheck(color)) legal.push(dst);
            this.pieces.delete(dst);
            this.pieces.set(sq, moved);
            if (captured) this.pieces.set(dst, captured);
        }
        return legal.sort();
    }
}

const b = new MiniChessBoard([["0,0", ["W", "K"]], ["0,1", ["W", "R"]], ["0,4", ["B", "R"]]]);
console.log("pinned_rook_legal:", JSON.stringify(b.legalMoves("0,1")));  // pinned_rook_legal: ["0,2","0,3","0,4"]
// Trade-off: Cleanly filters out vertical moves that would expose the White King.
```

> **Interactive animation:** `q-chess-pin-filter`

---

<a id="35-in-memory-file-system"></a>

## 35. In-Memory File System & Composable Search Engine

### Theory

- **Core Pattern** `Composite Tree (File + Directory)` <!-- great -->
- **Search Pattern** `Specification Filter Combinators` <!-- great -->
- **Path Parsing** `Normalize / Split Segments Safely` <!-- good -->
- **Classic Extension** `Permissions + Size Caching` <!-- good -->

Designing an **In-Memory File System** (plus Unix `find`-style search) is a favorite Amazon/Google LLD interview question because it pairs the **Composite Pattern** (uniform recursive tree of `FileNode` and `DirectoryNode`) with **Specification Filters** (composable search by extension, min size, name prefix, or modified time).

1. **Composite Hierarchy (`FSNode` → `File` | `Directory`):**
   - Both `File` and `Directory` share common metadata (`name`, `created_at`, `owner`, `permissions`) and a uniform `size_bytes()` method (`File` returns `len(content)`; `Directory` sums children recursively or reads a maintained size counter).
   - Keep `Directory`-only operations (`add_child`, `list_children`) off `File` (ISP!) so `File` never throws `NotImplementedError` on `add_child()`.
2. **Path Normalization & Traversal Safety:**
   - Parse `/a/b/../c/` at the boundary into clean segments `["a", "c"]` (rejecting path traversal above root or empty/illegal segment names cleanly).
   - `mkdir_p(path)` creates missing parent directories along the path, failing cleanly if an intermediate segment is a `File`!
3. **Composable `find(root, spec)` Search Engine:**
   - Instead of writing `find_by_ext()`, `find_by_size()`, `find_by_ext_and_size()`, pass any **Specification** predicate (`ExtSpec(".log") & MinSizeSpec(1024)`) into one DFS/BFS traversal!

#### Composite File Tree + Composable Search Filter

```text
  / (Directory)
   ├── logs/ (Directory)
   │     ├── app.log (File, 2048 B)    ◄── matches Ext(".log") AND Size >= 1000
   │     └── tiny.log (File, 100 B)
   └── README.md (File, 1500 B)
```

> **Analogy** 🎬
>
> **Picture it — Russian nesting boxes with smart search lenses**
>
> A folder holds either documents or more folders (Composite). Instead of building a separate flashlight for every search query, you stack color lenses (`AND`, `OR`, `NOT` Specifications) onto one universal scanner.

> **Interactive animation:** `lld-fs-composite-search`

#### When to Use It & How to Approach Problems with It

1. **Always check intermediate path conflicts:** creating `/a/b` when `/a` is already a `File` must fail fast with a clear `NotADirectoryError`.
2. **Return deterministic sorted listings** from `ls()` (Hyrum's Law!) so callers never depend on hash insertion order.

```python
# Clean path normalization handling repeated slashes and '..' segments safely
def normalize_path(raw_path):
    parts = []
    for seg in raw_path.split("/"):
        if seg in ("", "."):
            continue
        if seg == "..":
            if parts:
                parts.pop()
        else:
            parts.append(seg)
    return parts


print(normalize_path("/var/log/../tmp//app.log"))  # ['var', 'tmp', 'app.log']
```

- **Strength — Infinite search combinations via tiny Specification objects; zero `if/elif` bloat.**
- **Weakness — Deep recursive DFS can hit stack limits** on ultra-deep trees; iterative BFS/stack traversal handles arbitrary depth safely.

### Questions

1. In-Memory File System with `mkdir`, `write_file`, `ls` & Composable `find` **Composite + Specification**

```text
Build an InMemoryFS supporting mkdir(path), write_file(path, content), read_file(path),
ls(path), and find(start_path, spec_fn).
Compare (1) hardcoded single-purpose search methods vs (2) Composite tree + composable
Specification filter predicates.
```

#### 1. Hardcoded Search Methods (Combinatorial API Bloat) **Rigid Interface**

Adding every filter combination (`find_by_ext`, `find_by_min_size`, `find_by_ext_and_min_size`) bloats the FileSystem API endlessly.

```python
# Approach 1: Separate method per filter combination (does not scale with new criteria)
files = [("a.log", 2000), ("b.log", 50), ("c.txt", 3000)]
def find_by_ext_and_size(items, ext, min_sz):
    return [name for name, sz in items if name.endswith(ext) and sz >= min_sz]


print(find_by_ext_and_size(files, ".log", 1000))  # ['a.log']
# Trade-off: Every new search attribute (owner, mtime, prefix) forces more methods on FileSystem.
```

```javascript
// Approach 1: Dedicated method per search combination (bloated API)
const files = [["a.log", 2000], ["b.log", 50], ["c.txt", 3000]];
const findByExtAndSize = (items, ext, minSz) => items.filter(([n, s]) => n.endsWith(ext) && s >= minSz).map(([n]) => n);
console.log(JSON.stringify(findByExtAndSize(files, ".log", 1000)));  // ["a.log"]
// Trade-off: Combinatorial explosion of search methods as criteria grow.
```

#### 2. Composite `File`/`Directory` Tree + Composable Specification `find()` (Optimal) **Extensible · Clean ISP**

`Directory` and `File` form a clean Composite tree; `find(path, predicate)` traverses iteratively and matches any composed Specification (`and_spec`, `or_spec`, `not_spec`).

```python
# Approach 2: Composite FileSystem + Composable Specification search filters
class FileNode:
    def __init__(self, name, content=""):
        self.name = name
        self.content = content

    def size_bytes(self):
        return len(self.content)


class DirNode:
    def __init__(self, name):
        self.name = name
        self.children = {}  # name -> FileNode | DirNode

    def size_bytes(self):
        return sum(ch.size_bytes() for ch in self.children.values())


class InMemoryFS:
    def __init__(self):
        self.root = DirNode("")

    def _segs(self, path):
        parts = []
        for s in path.split("/"):
            if s in ("", "."): continue
            if s == "..":
                if parts: parts.pop()
            else: parts.append(s)
        return parts

    def _mkdir_node(self, segs):
        cur = self.root
        for s in segs:
            if s not in cur.children:
                cur.children[s] = DirNode(s)
            elif not isinstance(cur.children[s], DirNode):
                raise ValueError(f"{s} is a file, not a directory")
            cur = cur.children[s]
        return cur

    def write_file(self, path, content):
        segs = self._segs(path)
        parent = self._mkdir_node(segs[:-1])
        parent.children[segs[-1]] = FileNode(segs[-1], content)

    def find(self, start_path, predicate):
        segs = self._segs(start_path)
        cur = self.root
        for s in segs:
            cur = cur.children[s]
        matches = []
        stack = [("/" + "/".join(segs), cur)]
        while stack:
            prefix, node = stack.pop()
            if isinstance(node, FileNode):
                if predicate(node):
                    matches.append(prefix)
            else:
                for name in sorted(node.children.keys(), reverse=True):
                    child_path = f"{prefix.rstrip('/')}/{name}"
                    stack.append((child_path, node.children[name]))
        return matches


fs = InMemoryFS()
fs.write_file("/logs/app.log", "x" * 2000)
fs.write_file("/logs/tiny.log", "hi")
fs.write_file("/docs/readme.md", "y" * 1500)
and_spec = lambda *fns: (lambda f: all(fn(f) for fn in fns))
ext = lambda suffix: (lambda f: f.name.endswith(suffix))
min_size = lambda n: (lambda f: f.size_bytes() >= n)
print(fs.find("/", and_spec(ext(".log"), min_size(1000))), fs.root.size_bytes())  # ['/logs/app.log'] 3502
# Trade-off: Single find() method supports unlimited filter compositions with iterative traversal.
```

```javascript
// Approach 2: Composite FileSystem + Composable Specification search filters
class FileNode {
    constructor(name, content = "") { this.name = name; this.content = content; this.isDir = false; }
    sizeBytes() { return this.content.length; }
}
class DirNode {
    constructor(name) { this.name = name; this.children = new Map(); this.isDir = true; }
    sizeBytes() { let s = 0; for (const ch of this.children.values()) s += ch.sizeBytes(); return s; }
}

class InMemoryFS {
    constructor() { this.root = new DirNode(""); }
    _segs(path) {
        const parts = [];
        for (const s of path.split("/")) {
            if (!s || s === ".") continue;
            if (s === "..") parts.pop(); else parts.push(s);
        }
        return parts;
    }
    _mkdirNode(segs) {
        let cur = this.root;
        for (const s of segs) {
            if (!cur.children.has(s)) cur.children.set(s, new DirNode(s));
            else if (!cur.children.get(s).isDir) throw new Error(`${s} is a file`);
            cur = cur.children.get(s);
        }
        return cur;
    }
    writeFile(path, content) {
        const segs = this._segs(path);
        const parent = this._mkdirNode(segs.slice(0, -1));
        const name = segs[segs.length - 1];
        parent.children.set(name, new FileNode(name, content));
    }
    find(startPath, pred) {
        const segs = this._segs(startPath);
        let cur = this.root;
        for (const s of segs) cur = cur.children.get(s);
        const matches = [];
        const stack = [["/" + segs.join("/"), cur]];
        while (stack.length) {
            const [prefix, node] = stack.pop();
            if (!node.isDir) { if (pred(node)) matches.push(prefix); }
            else {
                for (const name of [...node.children.keys()].sort().reverse()) {
                    stack.push([`${prefix.replace(/\/$/, "")}/${name}`, node.children.get(name)]);
                }
            }
        }
        return matches;
    }
}

const fs = new InMemoryFS();
fs.writeFile("/logs/app.log", "x".repeat(2000));
fs.writeFile("/logs/tiny.log", "hi");
fs.writeFile("/docs/readme.md", "y".repeat(1500));
const andSpec = (...fns) => (f) => fns.every((fn) => fn(f));
const ext = (suf) => (f) => f.name.endsWith(suf);
const minSize = (n) => (f) => f.sizeBytes() >= n;
console.log(JSON.stringify(fs.find("/", andSpec(ext(".log"), minSize(1000)))), fs.root.sizeBytes());  // ["/logs/app.log"] 3502
// Trade-off: Clean Composite size aggregation + infinite composable search filters.
```

> **Interactive animation:** `q-fs-composite-find`

---

<a id="36-editor-and-social-modeling"></a>

## 36. Collaborative Undo/Redo Document Editor & Q&A Platform Modeling

### Theory

- **Undo/Redo** `Command Stack vs Memento Snapshots` <!-- great -->
- **Collaboration** `Versioned Ops (OT / CRDT Intuition)` <!-- good -->
- **Social/Q&A** `Vote Uniqueness + Reputation Invariant` <!-- great -->
- **Key Trade-Off** `RAM (Snapshots) vs Complexity (Inverse Ops)` <!-- ok -->

Two distinct real-world interactive domains round out Unit 7: **Document Editors** (where every edit must be cleanly reversible and mergeable) and **Social / Q&A Platforms** like Stack Overflow (where voting uniqueness, reputation deltas, and tag/search indexes must stay consistent).

1. **Undo / Redo Modeling — Memento vs Reversible Command:**
   - **Memento (Full Snapshots):** Store full immutable document snapshots on an undo stack (`O(doc_size)` memory per edit). Trivial to implement and bug-free for small documents, expensive for 10 MB files.
   - **Reversible Command (Delta Operations):** Store tiny `Insert(pos, text)` and `Delete(pos, deleted_text)` commands (`O(edit_size)` memory). Executing a new command **clears the redo stack** (crucial invariant!).
   - **Collaborative Editing Intuition:** When Alice inserts `"X"` at index 2 and Bob concurrently deletes index 0, Bob's delete shifts Alice's index to 1 (**Operational Transformation** transforms offsets against concurrent ops, while **CRDTs** assign globally unique ordered character IDs so operations commute regardless of arrival order).
2. **Social Q&A / Feed Modeling (Stack Overflow LLD):**
   - **Vote Uniqueness Invariant:** One user gets at most **one** active vote (`+1` or `-1`) per post, and cannot vote on their own post! Changing an upvote to a downvote shifts score by `-2`, not `-1` (storing `votes[(user_id, post_id)] = +1 | -1` prevents double-voting and makes toggle/flip math exact!).
   - **Keep Post Aggregate separate from Tag Index & Reputation Listener:** Emit `PostVoted(post_id, author_id, score_delta)` so the `ReputationService` updates author karma cleanly without tangling karma rules inside `Question`.

#### Command Undo/Redo Stack + Q&A Vote State

```text
  Editor Command Stacks:
    undo_stack: [Insert(0,"Hi"), Insert(2,"!")]  ──undo()──►  redo_stack: [Insert(2,"!")]
    (Any new edit clears redo_stack!)

  Q&A Vote Toggle Math:
    None -> +1 (delta +1)  |  +1 -> -1 (delta -2)  |  +1 -> +1 (toggle off: delta -1)
```

> **Analogy** 🎬
>
> **Picture it — keeping receipts of individual edits vs photocopying the whole book**
>
> Memento photocopies the entire 500-page book every time you fix a comma. Command writes a tiny sticky note ("inserted 'a' on page 4, line 2") so undoing or replaying takes almost zero paper.

> **Interactive animation:** `lld-editor-undo-redo`

#### When to Use It & How to Approach Problems with It

1. **Always clear `redo_stack` on any new forward edit** — forgetting this lets `redo()` apply stale edits from an abandoned timeline and corrupts document offsets!
2. **In Q&A / social voting, compute `delta = new_vote - old_vote`** so creating, flipping (`+1` → `-1`), and toggling off (`+1` → `0`) all share one unified 3-line formula!

```python
# Unified Q&A Vote Toggle & Flip Math (prevents double-voting and self-voting)
class PostVotes:
    def __init__(self, author_id):
        self.author_id = author_id
        self._votes = {}  # user_id -> +1 or -1
        self.score = 0

    def vote(self, user_id, value):  # value in (+1, -1)
        if user_id == self.author_id:
            raise ValueError("Cannot vote on own post")
        old = self._votes.get(user_id, 0)
        new = 0 if old == value else value  # Clicking same vote toggles it off
        delta = new - old
        if new == 0:
            self._votes.pop(user_id, None)
        else:
            self._votes[user_id] = new
        self.score += delta
        return (self.score, delta)


pv = PostVotes("author-1")
print(pv.vote("u1", 1), pv.vote("u1", -1), pv.vote("u1", -1))  # (1, 1) (-1, -2) (0, 1)
```

- **Strength — Reversible Commands scale to huge documents; delta vote math makes reputation updates exact.**
- **Weakness — Complex macro operations require Composite Commands** so one `undo()` reverses an entire find-and-replace atomically.

### Questions

1. Text Editor Undo/Redo: Memento Snapshots vs Reversible Command Stack **Memory vs Delta Complexity**

```text
Design a TextEditor supporting insert(pos, text), delete(pos, length), undo(), and redo().
Compare (1) Memento full-string snapshots vs (2) Reversible Command objects storing only
minimal edit deltas (clearing redo stack on new edits).
```

#### 1. Memento Full-String Snapshots (Simple, High Memory) **S(E × DocSize)**

Stores the entire previous string before each edit — dead simple, but copying a 5 MB document on every keystroke wastes gigabytes.

```python
# Approach 1: Memento full-document snapshots on undo/redo stacks
class SnapshotEditor:
    def __init__(self):
        self.text = ""
        self._undo = []
        self._redo = []

    def insert(self, pos, s):
        self._undo.append(self.text)
        self._redo.clear()
        self.text = self.text[:pos] + s + self.text[pos:]

    def undo(self):
        if not self._undo: return
        self._redo.append(self.text)
        self.text = self._undo.pop()

    def redo(self):
        if not self._redo: return
        self._undo.append(self.text)
        self.text = self._redo.pop()


ed = SnapshotEditor()
ed.insert(0, "Hello"); ed.insert(5, " World"); ed.undo()
print(ed.text)  # Hello
ed.redo()
print(ed.text)  # Hello World
# Space Complexity: O(edits * doc_length).
```

```javascript
// Approach 1: Memento full-document snapshots
class SnapshotEditor {
    constructor() { this.text = ""; this.undoStack = []; this.redoStack = []; }
    insert(pos, s) {
        this.undoStack.push(this.text);
        this.redoStack.length = 0;
        this.text = this.text.slice(0, pos) + s + this.text.slice(pos);
    }
    undo() { if (this.undoStack.length) { this.redoStack.push(this.text); this.text = this.undoStack.pop(); } }
    redo() { if (this.redoStack.length) { this.undoStack.push(this.text); this.text = this.redoStack.pop(); } }
}
const ed = new SnapshotEditor();
ed.insert(0, "Hello"); ed.insert(5, " World"); ed.undo();
console.log(ed.text);  // Hello
ed.redo();
console.log(ed.text);  // Hello World
// Space Complexity: O(edits * doc_length).
```

#### 2. Reversible Delta Command Stack (Optimal) **S(Total Edited Chars) · Exact Undo/Redo**

Each `InsertCmd` / `DeleteCmd` captures only the delta (`pos`, `text`) needed to apply and invert itself, clearing `redo_stack` whenever a fresh command branches history.

```python
# Approach 2: Reversible Command Pattern storing only O(delta) edit payloads
class InsertCmd:
    def __init__(self, pos, text):
        self.pos, self.text = pos, text

    def apply(self, buf):
        return buf[:self.pos] + self.text + buf[self.pos:]

    def revert(self, buf):
        return buf[:self.pos] + buf[self.pos + len(self.text):]


class DeleteCmd:
    def __init__(self, pos, length):
        self.pos, self.length = pos, length
        self.deleted = ""

    def apply(self, buf):
        self.deleted = buf[self.pos : self.pos + self.length]
        return buf[:self.pos] + buf[self.pos + self.length:]

    def revert(self, buf):
        return buf[:self.pos] + self.deleted + buf[self.pos:]


class CommandEditor:
    def __init__(self):
        self.text = ""
        self._undo = []
        self._redo = []

    def execute(self, cmd):
        self.text = cmd.apply(self.text)
        self._undo.append(cmd)
        self._redo.clear()  # Branching history invalidates old redo branch!

    def undo(self):
        if not self._undo: return
        cmd = self._undo.pop()
        self.text = cmd.revert(self.text)
        self._redo.append(cmd)

    def redo(self):
        if not self._redo: return
        cmd = self._redo.pop()
        self.text = cmd.apply(self.text)
        self._undo.append(cmd)


ed = CommandEditor()
ed.execute(InsertCmd(0, "Hello World"))
ed.execute(DeleteCmd(5, 6))
print("after_del:", ed.text)  # after_del: Hello
ed.undo()
print("after_undo:", ed.text)  # after_undo: Hello World
ed.execute(InsertCmd(11, "!"))  # clears redo stack
ed.redo()                       # no-op because redo stack cleared
print("after_branch:", ed.text)  # after_branch: Hello World!
# Space Complexity: O(total edited characters) instead of O(edits * doc_length).
```

```javascript
// Approach 2: Reversible Command Pattern storing only O(delta) edit payloads
class InsertCmd {
    constructor(pos, text) { this.pos = pos; this.text = text; }
    apply(buf) { return buf.slice(0, this.pos) + this.text + buf.slice(this.pos); }
    revert(buf) { return buf.slice(0, this.pos) + buf.slice(this.pos + this.text.length); }
}
class DeleteCmd {
    constructor(pos, len) { this.pos = pos; this.len = len; this.deleted = ""; }
    apply(buf) { this.deleted = buf.slice(this.pos, this.pos + this.len); return buf.slice(0, this.pos) + buf.slice(this.pos + this.len); }
    revert(buf) { return buf.slice(0, this.pos) + this.deleted + buf.slice(this.pos); }
}

class CommandEditor {
    constructor() { this.text = ""; this.undoStack = []; this.redoStack = []; }
    execute(cmd) { this.text = cmd.apply(this.text); this.undoStack.push(cmd); this.redoStack.length = 0; }
    undo() { if (!this.undoStack.length) return; const c = this.undoStack.pop(); this.text = c.revert(this.text); this.redoStack.push(c); }
    redo() { if (!this.redoStack.length) return; const c = this.redoStack.pop(); this.text = c.apply(this.text); this.undoStack.push(c); }
}

const ed = new CommandEditor();
ed.execute(new InsertCmd(0, "Hello World"));
ed.execute(new DeleteCmd(5, 6));
console.log("after_del:", ed.text);  // after_del: Hello
ed.undo();
console.log("after_undo:", ed.text);  // after_undo: Hello World
ed.execute(new InsertCmd(11, "!"));
ed.redo();
console.log("after_branch:", ed.text);  // after_branch: Hello World!
// Space Complexity: O(total edited characters); clean redo invalidation on history branch.
```

> **Interactive animation:** `q-editor-command-undo`

<a id="unit-8"></a>

## Unit 8 — API Evolution, Refactoring & LLD Problem-Solving Toolkit

Designing for effortless testing, dismantling legacy smells and evolving public APIs safely under Hyrum's Law, followed by your complete LLD problem-solving playbook, mental-models & visualisation guide, machine coding tips & pitfalls, and quick-reference cheat sheet.

---

<a id="37-testability-by-design"></a>

## 37. Testability by Design: Fakes, Deterministic Clocks, Property & Contract Tests

### Theory

- **Diagnostic Signal** `Hard to Test == Design Smell` <!-- great -->
- **Test Double Rule** `Prefer In-Memory Fakes Over Mock Chains` <!-- great -->
- **Determinism** `Inject Clock, RNG & ID Generator` <!-- great -->
- **LSP Proof** `Shared Contract Test Suite` <!-- good -->

As *Software Engineering at Google* emphasizes, **testability is a live diagnostic for low-level design quality**. If writing a unit test for a class requires patching globals, mocking 7 internal method calls, or calling `sleep(2)`, the test isn't the problem — the class has hidden dependencies, mixed I/O, or weak seams.

1. **Test behavior through public contracts, not internal mocks (Winters et al.).** Over-mocking (`expect(repo.query).calledWith("SELECT ...")`) couples tests to implementation details — refactoring breaks 40 tests even when behavior is identical! Prefer **in-memory Fakes** (`InMemoryOrderRepo`, `FakePaymentGateway`) that honor the same contract as production adapters.
2. **Eliminate all three sources of non-determinism via Constructor Injection:**
   - **Time:** inject `clock` (`() -> float`) instead of calling `time.time()` / `Date.now()`.
   - **Randomness:** inject `rng` (seeded random generator) for jitter, shuffles, or A/B buckets.
   - **IDs:** inject `id_gen` (`() -> str`) instead of calling `uuid4()` inline.
3. **Contract Test Suites enforce LSP mechanically.** Write one shared suite `run_cache_contract_tests(cache_factory)` (verifying capacity cap, hit/miss, overwrite without eviction) and run it against *every* implementation (`LruCache`, `LfuCache`, `ShardedCache`) — proving substitutability automatically!
4. **Property-Based / Invariant Testing catches edge cases humans miss.** Instead of asserting only 2 hand-picked examples, generate 100 random command sequences (`deposit`, `transfer`, `refund`) and assert your **core invariant** (`sum(balances) == 0` and no negative customer balance) after *every single step*!

#### Test Double Hierarchy (Most Reliable to Most Brittle)

```text
  1. Real Pure Domain Objects (Functional Core)     ──► Zero doubles needed!
  2. In-Memory Fakes implementing Driven Ports      ──► High fidelity, refactor-safe
  3. Stubs (canned return values for error paths)   ──► Good for simulating 503 / timeout
  4. Interaction Mocks (asserting internal calls)   ──► Use sparingly (brittle on refactor!)
```

> **Analogy** 🎬
>
> **Picture it — a flight simulator vs taping cardboard over cockpit gauges**
>
> An in-memory Fake is a real flight simulator: pull the stick back and the horizon genuinely pitches up, testing real piloting behavior. A fragile mock chain only checks whether you touched switch #4 in a memorized order — useless the moment the cockpit layout changes.

> **Interactive animation:** `lld-testability-fakes`

#### When to Use It & How to Approach Problems with It

1. **Never use `sleep()` in unit tests** for TTL caches, rate limiters, seat holds, or circuit breakers — advance your injected `FakeClock` in 0.001 milliseconds.
2. **Write one contract test suite per core interface** (`EvictionPolicy`, `RateLimiter`, `Repository`) so every new implementation inherits instant verification.

```python
# Shared LSP Contract Test verifying two different Cache implementations uniformly
class DictCache:
    def __init__(self, cap): self.cap, self.d = cap, {}
    def put(self, k, v):
        if k not in self.d and len(self.d) >= self.cap:
            del self.d[next(iter(self.d))]
        self.d[k] = v
    def get(self, k): return self.d.get(k)


def verify_cache_contract(make_cache):
    c = make_cache(2)
    c.put("a", 1); c.put("b", 2)
    assert c.get("a") == 1 and c.get("b") == 2
    c.put("a", 99)  # Overwriting existing key must NOT evict "b"!
    assert c.get("a") == 99 and c.get("b") == 2
    return "CONTRACT_PASSED"


print(verify_cache_contract(DictCache))  # CONTRACT_PASSED
```

- **Strength — Fast (<10 ms), flake-free tests that survive aggressive internal refactoring.**
- **Weakness — Fakes must stay faithful to production adapter semantics** (run the same contract tests against both the Fake and the real DB adapter in CI!).

### Questions

1. Refactoring an Untestable Coupon Service into a Deterministic, Fake-Tested Design **Injected Clock + In-Memory Fake**

```text
Scenario: A `CouponRedeemer` reads `time.time()`, generates random receipt IDs, and talks
directly to a hardcoded global dict — making expiry & replay tests flaky and order-dependent.
Compare (1) coupled global/wall-clock implementation vs (2) injected Clock, IDGen, and
In-Memory Fake Repo with an invariant test harness.
```

#### 1. Hardcoded Wall Clock & Global State (Flaky Baseline) **Slow · Order-Dependent**

Tests depend on real system time and shared global dictionaries, causing flaky CI failures across runs.

```python
# Approach 1: Coupled to wall clock & global state (hard to test deterministically)
import time

GLOBAL_COUPONS = {"SAVE10": {"expires_at": time.time() + 100, "used": False}}


def redeem_coupled(code):
    c = GLOBAL_COUPONS.get(code)
    if not c or c["used"] or time.time() >= c["expires_at"]:
        return False
    c["used"] = True
    return True


print(redeem_coupled("SAVE10"), redeem_coupled("SAVE10"))  # True False
# Trade-off: Cannot test expiry without sleeping 100s or monkey-patching time.time!
```

```javascript
// Approach 1: Coupled to Date.now() and global state
const GLOBAL_COUPONS = { SAVE10: { expiresAt: Date.now() + 100000, used: false } };
function redeemCoupled(code) {
    const c = GLOBAL_COUPONS[code];
    if (!c || c.used || Date.now() >= c.expiresAt) return false;
    c.used = true;
    return true;
}
console.log(redeemCoupled("SAVE10"), redeemCoupled("SAVE10"));  // true false
// Trade-off: Cannot verify expiration cleanly without real waits or brittle global mocks.
```

#### 2. Dependency-Injected Service with Fake Repo, Fake Clock & Sequential IDGen (Optimal) **100% Deterministic · Zero Flakes**

Every external dependency (`repo`, `clock`, `id_gen`) is injected at construction, allowing instant testing of valid redemptions, duplicate rejections, and exact boundary expiration (`now == expires_at`).

```python
# Approach 2: Clean DI (FakeRepo + FakeClock + Deterministic IDGen)
class FakeCouponRepo:
    def __init__(self, initial):
        self._store = {k: dict(v) for k, v in initial.items()}

    def get(self, code):
        return self._store.get(code)

    def save(self, code, record):
        self._store[code] = record


class CouponRedeemer:
    def __init__(self, repo, clock, id_gen):
        self._repo = repo
        self._clock = clock
        self._id_gen = id_gen

    def redeem(self, code):
        rec = self._repo.get(code)
        if not rec:
            return (False, "NOT_FOUND")
        if rec["used"]:
            return (False, "ALREADY_USED")
        if self._clock() >= rec["expires_at"]:
            return (False, "EXPIRED")
        rec["used"] = True
        self._repo.save(code, rec)
        return (True, self._id_gen())


now = [50]
seq = [0]
def next_id():
    seq[0] += 1
    return f"R-{seq[0]}"

repo = FakeCouponRepo({"SAVE10": {"expires_at": 100, "used": False}, "OLD": {"expires_at": 50, "used": False}})
svc = CouponRedeemer(repo, clock=lambda: now[0], id_gen=next_id)
print(svc.redeem("SAVE10"), svc.redeem("SAVE10"), svc.redeem("OLD"))  # (True, 'R-1') (False, 'ALREADY_USED') (False, 'EXPIRED')
# Trade-off: Deterministic in <1ms; exact boundary (50 >= 50) verified with zero sleeps.
```

```javascript
// Approach 2: Clean DI (FakeRepo + FakeClock + Deterministic IDGen)
class FakeCouponRepo {
    constructor(init) { this.store = new Map(Object.entries(init).map(([k, v]) => [k, { ...v }])); }
    get(code) { return this.store.get(code) ?? null; }
    save(code, rec) { this.store.set(code, rec); }
}

class CouponRedeemer {
    constructor(repo, clock, idGen) { this.repo = repo; this.clock = clock; this.idGen = idGen; }
    redeem(code) {
        const rec = this.repo.get(code);
        if (!rec) return [false, "NOT_FOUND"];
        if (rec.used) return [false, "ALREADY_USED"];
        if (this.clock() >= rec.expiresAt) return [false, "EXPIRED"];
        rec.used = true;
        this.repo.save(code, rec);
        return [true, this.idGen()];
    }
}

let now = 50, seq = 0;
const repo = new FakeCouponRepo({ SAVE10: { expiresAt: 100, used: false }, OLD: { expiresAt: 50, used: false } });
const svc = new CouponRedeemer(repo, () => now, () => `R-${++seq}`);
console.log(JSON.stringify([svc.redeem("SAVE10"), svc.redeem("SAVE10"), svc.redeem("OLD")]));  // [[true,"R-1"],[false,"ALREADY_USED"],[false,"EXPIRED"]]
// Trade-off: Zero global state, zero sleeps, and 100% reproducible outputs.
```

> **Interactive animation:** `q-di-deterministic-test`

---

<a id="38-refactoring-and-api-evolution"></a>

## 38. Code Smells, Refactoring Legacy LLD & Evolving Public APIs Safely

### Theory

- **Top Smells** `God Class · Feature Envy · Shotgun Surgery` <!-- bad -->
- **Safe Migration** `Expand-Contract (Parallel Change)` <!-- great -->
- **Legacy Seam** `Strangler Fig / Facade Adapter` <!-- great -->
- **Hyrum Guard** `Graceful Deprecation Windows` <!-- good -->

In real jobs, you spend 80% of your career **evolving existing designs** rather than writing greenfield code. Recognizing Martin Fowler's structural **code smells**, refactoring incrementally without big-bang rewrites, and evolving public APIs safely under Hyrum's Law separates senior engineers from beginners.

1. **Five High-Signal LLD Code Smells & Exact Cures (Fowler):**
   - **God Class / Divergent Change:** One class edits for 4 unrelated reasons (billing, notifications, SQL, PDFs) → Extract cohesive domain classes & Ports.
   - **Shotgun Surgery:** One tiny business change forces edits in 9 scattered files → Consolidate the leaked design decision into one Deep Module (Parnas).
   - **Feature Envy:** Method in `ClassA` calls 4 getters on `ClassB` to compute a result → Move the method onto `ClassB` (GRASP Information Expert).
   - **Primitive Obsession & Data Clumps:** Same 3 primitives `(amount, currency)` or `(start, end)` passed together everywhere → Extract an immutable Value Object.
   - **Speculative Generality (Over-Engineering):** Empty abstract bases, 1-implementation factories, unused hooks "just in case" → Delete the indirection (YAGNI!).
2. **Evolving Public APIs Safely Under Hyrum's Law — Expand-Contract (Parallel Change):**
   - Never rename or change a widely used signature in one breaking commit!
   - **Phase 1 (Expand):** Introduce the new method/field alongside the old one; route the old method internally through the new implementation (single source of truth).
   - **Phase 2 (Migrate & Deprecate):** Mark the old method deprecated (emit warning/telemetry), migrate callers incrementally.
   - **Phase 3 (Contract):** Remove the old method only once telemetry confirms zero callers remain.
3. **Never rewrite from scratch without characterization tests.** Wrap the legacy module in a **Strangler Seam** (adapter preserving exact external behavior), lock down existing behavior with tests, then replace internals piece by piece.

#### Expand-Contract Safe API Evolution

```text
  v1 (Legacy):   charge(cents)
  v2 (Expand):   charge_money(Money)  ◄── legacy charge(cents) delegates here + logs deprecation
  v3 (Contract): charge_money(Money)  (legacy charge removed once callers == 0)
```

> **Analogy** 🎬
>
> **Picture it — replacing a highway bridge without shutting down traffic**
>
> You don't dynamite the old bridge on Monday and hope to finish the new one by Friday. You build the new span alongside (Expand), redirect lanes gradually while monitoring traffic (Migrate), and demolish the old span only after the last car crosses (Contract).

> **Interactive animation:** `lld-expand-contract-api`

#### When to Use It & How to Approach Problems with It

1. **Before refactoring legacy code, write 5–10 characterization tests** pinning down its observable outputs.
2. **Prefer 5 small behavior-preserving commits** (Extract Value Object → Move Method → Introduce Seam → Swap Policy → Remove Dead Wrapper) over one 2,000-line rewrite PR.

```python
# Expand-Contract API evolution: old positional API delegates cleanly to new Money API
from dataclasses import dataclass


@dataclass(frozen=True)
class Money:
    cents: int
    currency: str


class PaymentClient:
    def __init__(self):
        self.deprecations = 0

    # New v2 API (Expand)
    def charge_money(self, amount: Money):
        return f"CHARGED:{amount.cents}:{amount.currency}"

    # Legacy v1 API delegates to v2 -> zero duplicated logic, zero breaking change!
    def charge(self, cents: int):
        self.deprecations += 1
        return self.charge_money(Money(cents, "USD"))


client = PaymentClient()
print(client.charge(500), client.charge_money(Money(500, "EUR")), "legacy_calls=", client.deprecations)  # CHARGED:500:USD CHARGED:500:EUR legacy_calls= 1
```

- **Strength — Zero-downtime refactoring with continuous rollback safety.**
- **Weakness — Temporary dual-API maintenance until Phase 3 (Contract) finishes** — always track a removal deadline so deprecated methods don't live forever!

### Questions

1. Dismantling Feature Envy + Shotgun Surgery in a Shipping Estimator **Refactoring Without Breaking Callers**

```text
Scenario: A legacy `InvoicePrinter` reaches deep into `order.customer.address.country`
and duplicates international shipping surcharge math also copy-pasted in `CheckoutService`.
Compare (1) duplicated Feature Envy across callers vs (2) Information Expert extraction
with backwards-compatible delegation.
```

#### 1. Feature Envy + Duplicated Knowledge (Shotgun Surgery Trap) **2+ Places to Edit**

Both checkout and invoice rendering navigate 3 objects deep (violating Law of Demeter) and duplicate the `country != "US"` surcharge rule.

```python
# Approach 1: Feature Envy + Law of Demeter violation + duplicated shipping rule
class LegacyOrder:
    def __init__(self, subtotal, country):
        self.subtotal = subtotal
        self.customer = {"address": {"country": country}}


def checkout_total_legacy(order):
    ship = 500 if order.customer["address"]["country"] == "US" else 2000
    return order.subtotal + ship


def invoice_summary_legacy(order):
    ship = 500 if order.customer["address"]["country"] == "US" else 2000
    return f"sub={order.subtotal},ship={ship}"


o = LegacyOrder(3000, "UK")
print(checkout_total_legacy(o), "|", invoice_summary_legacy(o))  # 5000 | sub=3000,ship=2000
# Trade-off: Changing UK shipping to 2500 forces Shotgun Surgery across every caller!
```

```javascript
// Approach 1: Feature Envy + duplicated shipping rule across callers
const o = { subtotal: 3000, customer: { address: { country: "UK" } } };
const checkoutTotal = (ord) => ord.subtotal + (ord.customer.address.country === "US" ? 500 : 2000);
const invoiceSummary = (ord) => `sub=${ord.subtotal},ship=${ord.customer.address.country === "US" ? 500 : 2000}`;
console.log(`${checkoutTotal(o)} | ${invoiceSummary(o)}`);  // 5000 | sub=3000,ship=2000
// Trade-off: Duplicated business knowledge + Law of Demeter train-wreck navigation.
```

#### 2. Information Expert + Single Shipping Policy (Optimal Refactor) **1 Source of Truth**

Pull `destination_country()` inside `Order` (Law of Demeter) and centralize shipping rates inside one `ShippingPolicy` (single source of truth). Both checkout and invoice formatting stay clean and synchronized automatically.

```python
# Approach 2: Law of Demeter + single ShippingPolicy (zero Shotgun Surgery)
class Order:
    def __init__(self, subtotal_cents, country):
        self.subtotal_cents = subtotal_cents
        self._country = country

    def destination_country(self):
        return self._country


class ShippingPolicy:
    RATES = {"US": 500, "CA": 1200}

    def fee_for(self, order):
        return self.RATES.get(order.destination_country(), 2000)


policy = ShippingPolicy()
order = Order(3000, "UK")
print(order.subtotal_cents + policy.fee_for(order), "|", f"sub={order.subtotal_cents},ship={policy.fee_for(order)}")  # 5000 | sub=3000,ship=2000
# Trade-off: Updating international shipping edits exactly 1 map entry in ShippingPolicy.
```

```javascript
// Approach 2: Law of Demeter + single ShippingPolicy (zero Shotgun Surgery)
class Order {
    constructor(subtotalCents, country) { this.subtotalCents = subtotalCents; this.country = country; }
    destinationCountry() { return this.country; }
}
class ShippingPolicy {
    static RATES = { US: 500, CA: 1200 };
    feeFor(order) { return ShippingPolicy.RATES[order.destinationCountry()] ?? 2000; }
}

const policy = new ShippingPolicy();
const order = new Order(3000, "UK");
console.log(`${order.subtotalCents + policy.feeFor(order)} | sub=${order.subtotalCents},ship=${policy.feeFor(order)}`);  // 5000 | sub=3000,ship=2000
// Trade-off: One authoritative policy; callers no longer dig through nested address chains.
```

> **Interactive animation:** `q-refactor-feature-envy`

---

<a id="39-problem-solving-playbook"></a>

## 39. How to Approach & Solve Different Kinds of LLD Problems

### Theory

- **Universal Method** `6-Step Repeatable Playbook` <!-- great -->
- **Archetypes** `7 Core LLD Problem Families` <!-- great -->
- **Golden Pivot** `Start Simple -> Spot Invariant -> Extract Seam` <!-- good -->

Every Low Level Design prompt — whether a familiar Vending Machine or a brand-new domain you have never seen before (like an Airport Runway Scheduler or Feature-Flag Evaluation Engine) — belongs to one or two of **seven recurring LLD archetypes**. Once you recognize the archetype, the right entities, data structures, concurrency strategy, and extension seams almost assemble themselves.

#### The 7 LLD Problem Archetypes & Recognition Signals

1. **Lifecycle / Finite State Machine Systems** (*Vending Machine, ATM, Order Fulfillment, Circuit Breaker, Traffic Signal, Loan Approval*)
   - **Recognition cues:** Words like *"states," "transitions," "cancel only before X," "refund if step Y fails."*
   - **Reach for:** Explicit **State Pattern** (or transition table), immutable state variants (make illegal states unrepresentable), and transactional pre-checks before mutating inventory/money.
2. **Resource Allocation & Capacity Pools** (*Parking Lot, Amazon Locker, Connection Pool, Cloud VM Scheduler*)
   - **Recognition cues:** Typed resources (`SMALL`/`MEDIUM`/`LARGE`), compatibility rules, *"assign nearest / smallest-fit / least-loaded."*
   - **Reach for:** Per-type indexed free pools (**min-heaps / balanced sets**), pluggable **`AllocationStrategy` + `PricingStrategy`**, and immutable `Ticket`/`Lease` receipts.
3. **Contention-Heavy Booking & Time-Interval Inventory** (*Movie Seat Booking, Hotel/Car Rental, Meeting Room Scheduler, Flash Sale Inventory*)
   - **Recognition cues:** *"No double-booking," "hold for 5 minutes," "overlapping check-in/check-out dates," "concurrent buyers."*
   - **Reach for:** **Half-open intervals `[start, end)`** (sorted binary search / `TreeMap`), **TTL Holds with lazy expiry check + injected `Clock`**, **canonical sorted multi-lock ordering**, idempotent confirm, and compensating refunds on late payment.
4. **Real-Time Spatial Matching & Dispatch** (*Uber/Lyft Dispatch, Elevator Controller, Food Delivery Courier Matching*)
   - **Recognition cues:** Moving agents (cars, elevators, couriers), directional or geographic proximity, *"pick best available."*
   - **Reach for:** **Two-heap LOOK sweep** (1D elevators) or **Spatial Grid / Geohash buckets** (2D maps), pluggable **`DispatchStrategy`** scoring true ETA/turnaround cost, and atomic `AVAILABLE -> BUSY` agent claims.
5. **Financial Integrity, Splits & Ledgers** (*Digital Wallet, Payment Gateway, Splitwise, Stock Order Book, Billing System*)
   - **Recognition cues:** Money, balances, refunds, multi-party splits, audit logs, *"never lose a penny," "safe retries."*
   - **Reach for:** Integer minor units (`Money(cents, currency)`), **Immutable Double-Entry Ledger (`sum(legs) == 0`)**, mandatory **Idempotency Keys** with payload fingerprinting, canonical account lock ordering, and deterministic penny remainder allocation.
6. **High-Throughput Infrastructure & Utility Libraries** (*LRU/LFU Cache, Rate Limiter, Async Logger, Task Scheduler, Pub/Sub Broker, Thread Pool*)
   - **Recognition cues:** Strict Big-O latency (`O(1)` get/put/allow, `O(log N)` schedule), memory caps, backpressure, thread safety.
   - **Reach for:** **Hash Map + Doubly Linked List / Frequency Buckets**, **Min-Heap + Condition Variable**, **Append-Only Offset Logs**, **Lock Striping**, **Bounded Queues** with explicit drop/shedding policies, and monotonic `Clock` injection.
7. **Complex Rule, Tree & History Engines** (*Chess, Board Games, Promotion/Coupon Engine, In-Memory File System, Text Editor, Q&A Voting*)
   - **Recognition cues:** Composable filters (`AND`/`OR`/`NOT`), nested hierarchies, undo/redo, move validation, pluggable rules.
   - **Reach for:** **Composite** (trees), **Specification** (boolean filter combinators), **Two-Stage Apply/Test/Undo** (global rule validation like Chess pins), and **Reversible Command** stacks (clearing redo on branch).

#### The Universal 6-Step Solving Workflow (Works on Any Unseen Prompt)

1. **Clarify & Bound (3–5 min):** Name actors, 4–6 core verbs, non-functional constraints (scale, concurrency, Big-O), and explicitly state what sits behind an outbound Port (DB, Payment, Clock).
2. **Write Down the 3–5 Unbreakable Invariants:** Every *"never"* rule (*never double-book, never negative balance, never lose a penny, never move with doors open*). These dictate your Aggregate boundaries and lock scopes.
3. **Identify Volatile Axes of Change (Parnas):** List the 2–3 policies likely to evolve (pricing, matching, eviction, formatting) — add Strategy/Port interfaces *only* there (YAGNI everywhere else).
4. **Sketch Core Aggregates, Key Data Structures & One Critical Sequence:** Verify dependency arrows have zero cycles, choose `O(1)`/`O(log N)` indexes for hot queries, and trace the #1 concurrency/failure sequence.
5. **Implement a Working Vertical Slice First:** Write clean, deep modules with immutable Value Objects, Parse-at-boundary constructors, and deterministic injected `Clock`.
6. **Stress-Test Against Failure Twists:** Ask *"What if two threads call this simultaneously? What if the network retries? What if a hold expires 1 ms before payment confirms? What if input is empty or huge?"*

```text
Prompt arrives ──► Identify Archetype(s) (1..7)
                       │
                       ▼
   [1. Scope & Verbs] ─► [2. Invariants] ─► [3. Volatile Axes]
                                                   │
   [6. Concurrency/Retry Audit] ◄─ [5. Vertical Slice] ◄─ [4. Data Structures & Ports]
```

> **Interactive animation:** `lld-archetype-router`

> **Key idea**
>
> When your first design hits a wall (for example, `O(N)` scan becomes too slow, or two threads deadlock on a multi-seat hold), **pivot along the exact bottleneck**: slow lookup → add an encapsulated index inside the Repository; hot-lock contention → stripe locks or split Aggregates; cross-field race → merge into one Aggregate or wrap in an immutable Value Object.

---

<a id="40-mental-models-and-visualisation"></a>

## 40. Mental Models & Visualisation Guide for LLD

### Theory

- **Core Skill** `Sketch Before Coding` <!-- great -->
- **Visual Lenses** `6 Scratchpad Diagrams` <!-- great -->
- **Mental Anchor** `1 Invariant per Sketch` <!-- great -->

Great software designers rarely think directly in lines of code — they hold **compact visual mental models** in working memory and sketch them on a whiteboard or scratchpad in 60 seconds. Below are the **six visualisations** that cover nearly every LLD problem, what to draw for each, the single invariant to watch, and how changing one requirement shifts the picture.

#### 1. The Secret-Box Diagram (Modularity & Module Depth)

1. **What to draw:** Tall rectangles (deep modules) with tiny top lids (narrow public interfaces) and arrows showing *who knows what secret*.
2. **Invariant to track:** *"Every volatile design decision (storage layout, pricing formula, external SDK) sits inside ONE box only."*
3. **Constraint shift:** If changing one requirement forces you to draw red marks inside 3 different boxes, information has leaked — merge the shared secret or extract a dedicated policy box.

```text
  Good (Tall & Narrow)          Smell (Wide & Shallow)
   ┌──────┐  2 methods          ┌────────────────────────┐ 12 pass-through methods
   │      │                     │  leaks internal format │
   │ deep │                     └────────────────────────┘
   └──────┘
```

#### 2. The Aggregate Vault Box (DDD Consistency Boundaries)

1. **What to draw:** A dashed security perimeter around an Aggregate Root and its owned children, with **one door** (root commands) and ID-only dotted strings to other vaults.
2. **Invariant to track:** *"No external arrow may cross the dashed wall directly to a child entity or raw field."*
3. **Constraint shift:** Adding high concurrent writes across two child lists inside one vault? Split into two smaller Aggregate vaults connected by IDs + Domain Events to eliminate lock contention.

```text
  ┌ ─ ─ Order Vault ─ ─ ┐          ┌ ─ ─ Customer Vault ─ ─ ┐
  │  [Order (Root)]     │─ ─id─ ─► │  [Customer (Root)]     │
  │   └── OrderLine[]   │          └ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┘
  └ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┘
```

#### 3. The State Interlock Graph (Lifecycles & Illegal States)

1. **What to draw:** Circles for mutually exclusive states, labelled arrows for `event [guard] / action`, and explicit terminal sinks (`COMPLETED`, `CANCELLED`, `REFUNDED`).
2. **Invariant to track:** *"Every missing arrow is forbidden; every state carries ONLY the data valid in that state."*
3. **Constraint shift:** Adding a delayed payment confirmation? Introduce an explicit intermediate `HELD(expires_at)` circle with a timeout escape arrow back to `AVAILABLE`.

#### 4. The Contention Timeline (Concurrency, Locks & TTL Races)

1. **What to draw:** Two vertical lifelines (`Thread A`, `Thread B`) running top-to-bottom, with shaded brackets for lock acquisition/release and horizontal arrows for reads/writes/expiries.
2. **Invariant to track:** *"No two threads ever overlap inside the same invariant's critical section, and lock arrows never cross in opposite orders."*
3. **Constraint shift:** Adding a 2-second external HTTP payment call inside the shaded lock bracket? Pull the network call *outside* the bracket by switching to a `HELD` state + optimistic version check!

```text
  Thread A            Shared Seat A1            Thread B
     │── lock(A1) ─────────►│                      │
     │── hold(exp=60) ─────►│                      │
     │── unlock(A1) ───────►│                      │
     │   (slow payment...)  │◄── lock(A1) ─────────│
     │                      │◄── sees HELD -> FAIL │
```

#### 5. The Pointer & Index Layout (Infrastructure & O(1)/O(log N) Structures)

1. **What to draw:** Draw the exact dual-structure bridge — hash map slots pointing directly into doubly-linked list nodes (LRU/LFU), a min-heap triangle beside a tombstone map (Scheduler), or a 2D cell grid (Ride-Hailing).
2. **Invariant to track:** *"Every mutation updates BOTH the primary store and every secondary index atomically inside one private method."*
3. **Constraint shift:** Changing LRU (`O(1)` recency) to LFU (`O(1)` frequency)? Replace the single doubly-linked list with a `freq -> list` bucket map plus a `min_freq` pointer.

#### 6. The Dependency-Direction Compass (Hexagonal / Ports & Adapters)

1. **What to draw:** Concentric rings — pure Domain Core in the center, Ports on the rim, Databases/HTTP/Clocks on the outside — with **all import arrows pointing strictly inward**.
2. **Invariant to track:** *"Zero arrows point from the inner Domain Core outward to SQL, HTTP, or wall-clock APIs."*
3. **Constraint shift:** Need to add a second client (CLI or gRPC alongside REST) or swap in-memory storage for PostgreSQL? Only add one outer adapter arrow — the center ring stays untouched.

> **Interactive animation:** `lld-mental-models-gallery`

> **Tip**
>
> Whenever you feel stuck mid-design, stop typing for 30 seconds and pick **one** of these six sketches. Almost every LLD bug — race conditions, leaked formats, illegal transitions, or circular imports — becomes visually obvious the moment you draw the right diagram.

---

<a id="41-tips-and-pitfalls"></a>

## 41. Machine Coding Execution, Practical Tips & Common LLD Pitfalls

### Theory

- **Interview Window** `45–90 Minutes Time-Boxed` <!-- ok -->
- **Golden Rule** `Working Clean MVP First, Extensions Second` <!-- great -->
- **Top Mistake** `Boilerplate Getters & Over-Engineering` <!-- bad -->
- **Standout Signal** `Proactive Concurrency + Edge-Case Demo` <!-- great -->

Whether you are leading a production design review or facing a 60-minute machine coding round at a top tech company, **execution discipline** matters just as much as technical knowledge.

#### Time-Boxed Machine Coding Playbook (60-Minute Split)

1. **Minutes 0–7 — Requirements, Invariants & Scope:** Confirm 4–6 core verbs, identify 3–5 invariants, clarify concurrency/scale expectations, and explicitly park out-of-scope pieces (DB persistence, real payment gateways) behind clean interfaces.
2. **Minutes 7–15 — Design It Twice (Lightweight Sketch):** Name your 4–6 core classes/Aggregates, identify 1–2 Strategy/Port seams, pick your hot data structures (`OrderedDict`, heap, interval list, spatial grid), and verify zero circular dependencies.
3. **Minutes 15–40 — Build the Runnable Vertical Slice (MVP):** Implement immutable Value Objects, rich Aggregates, In-Memory Repositories, and a clean Service layer. Keep classes **deep** (avoid shallow wrapper noise!). Run a driver script every 10 minutes so your code is *always* executable.
4. **Minutes 40–52 — Concurrency, Edge Cases & Extensions:** Add thread safety (locks / canonical ordering / atomic transitions), lazy TTL expiry, idempotency, or the interviewer's surprise extension (e.g., *"Now add a new pricing tier or undo"*).
5. **Minutes 52–60 — Deterministic Verification Suite:** Run end-to-end tests with an injected `FakeClock` proving happy paths, edge rejections, concurrent conflicts, and zero invariant violations.

#### 10 Practical Heuristics & Rules of Thumb

1. **Inject `Clock` and `IdGenerator` whenever time or IDs appear.** It costs 2 lines and makes every TTL, rate limit, or billing test instant and flake-free.
2. **Represent money as integer minor units (`cents`) + `currency`, never `float`.**
3. **Represent continuous bookings as half-open intervals `[start, end)`** (`a.start < b.end and b.start < a.end`).
4. **Return empty collections `[]` instead of `None`/`null`**, and sort public outputs deterministically (Hyrum's Law).
5. **Validate and parse untrusted inputs once at the boundary** into immutable Value Objects.
6. **Check all preconditions BEFORE mutating state** (Vending Machine exact change, multi-seat holds, double-entry balance checks) so failures leave state 100% clean.
7. **Sort resource IDs canonically before acquiring multiple locks** (`sorted(set(ids))`) to make deadlocks mathematically impossible.
8. **Never call unknown callbacks, observers, or network I/O while holding a mutex** (open calls prevent deadlocks and stalls).
9. **Keep one-sentence lock comments above mutable shared fields** (`# Guarded by self._lock`).
10. **Stop abstracting once real variation is covered (YAGNI).** One concrete class with clean methods beats five empty abstract interfaces.

#### 10 High-Frequency LLD Pitfalls to Avoid

1. **Starting with a 20-field `User` CRUD class** instead of modeling the core domain invariants and contention hotspots.
2. **Anemic Domain Models:** putting public mutable lists/status fields on entities and scattering `if` checks across bloated `*Manager` classes.
3. **Classitis:** creating 15 shallow pass-through classes (`OrderValidatorHelperFacadeImpl`) that add interfaces without hiding complexity.
4. **Forgetting lazy TTL checks:** relying only on a background cleanup thread for seat holds or cache TTLs, allowing stale reads/confirmations between sweeps.
5. **Mutable live references inside historical records:** referencing live `MenuItem` prices from a placed `Order` instead of snapshotting immutable line items.
6. **Using wall-clock time (`time.time()`) for elapsed durations or rate limits** instead of monotonic time (`time.monotonic()`).
7. **Checking `if not condition:` instead of `while not condition:`** on Condition Variable waits.
8. **Forgetting to clear `redo_stack`** when a user performs a new edit after `undo()`.
9. **Greedy-only ATM / coin dispensing** without checking non-canonical cassette failures (`{50: 1, 20: 3}` for `$60`).
10. **Non-idempotent payment or booking retries** that double-charge or double-book when a client retries after a timeout.

> **Interview**
>
> Communicate trade-offs proactively as you build: *"I'm using a single lock per `Show` right now for simplicity; if one mega-concert show gets 10k req/s, I'd switch to canonical sorted per-seat locks or striped locks."* Naming the exact scaling upgrade path signals senior/staff-level judgment immediately.

---

<a id="42-cheat-sheet"></a>

## 42. LLD Cheat Sheet, Reusable Blueprints & Where to Go Next

### Theory

- **Format** `2-Minute Pre-Review & Interview Scan` <!-- great -->
- **Includes** `Decision Rules · Templates · Checklist · Glossary` <!-- great -->

#### Quick-Reference Decision Rules ("When You See X → Reach For Y")

1. **Volatile business rule (pricing, tax, matching, eviction)** → **Strategy** (or first-class function) injected into coordinator.
2. **3+ lifecycle phases with forbidden transitions** → **State Pattern** / explicit transition map + tagged state types.
3. **1 event triggers N independent downstream side effects** → **Domain Events + EventBus** (invoked *outside* locks, with per-handler error isolation).
4. **Nested hierarchies (`File`/`Directory`, org charts, nested rules)** → **Composite** + **Specification (`&`, `|`, `~`)**.
5. **Undo / Redo / Audit Replay / Queued Work** → **Reversible Command** stack (clear redo on new branch).
6. **`O(1)` recency/frequency eviction** → **Hash Map + Doubly-Linked List** (LRU) or **`freq -> OrderedDict` + `min_freq`** (LFU).
7. **Delayed / recurring jobs without polling** → **Min-Heap `(run_at, seq, task)` + Condition Variable + `O(1)` lazy tombstone cancel**.
8. **Time-span bookings (hotels, cars, rooms)** → **Half-open `[start, end)`** Value Object + sorted binary search (`O(log N)`) or category pool counts.
9. **2D proximity search (drivers, couriers, restaurants)** → **Spatial Grid / Geohash cell buckets** (`O(1)` updates, local 3×3 neighborhood lookup).
10. **Money & balances** → Integer minor units (`cents`) + **Immutable Double-Entry Ledger (`sum(legs) == 0`)** + **Idempotency Keys**.
11. **Multi-resource atomic updates (transfers, multi-seat holds)** → **Canonical sorted lock ordering (`sorted(set(ids))`)**.
12. **High-contention key-value map / cache** → **Lock Striping (`hash(key) % M`)** + **Immutability** for snapshots.
13. **Slow / flaky outbound dependency** → **Decorator stack:** `Timeout` + `CircuitBreaker FSM` + `Retry(exp backoff + jitter)` (idempotent calls only) + `Bulkhead Semaphore`.
14. **Breaking public API change under Hyrum's Law** → **Expand-Contract (Parallel Change)**: add new API → delegate legacy API to new + log deprecation → remove only when callers hit 0.

#### Reusable Starter Blueprints (Copy-Ready Skeletons)

```python
# Blueprint 1: Minimal Immutable Value Object + Rich Aggregate + Deterministic Clock + Result
from dataclasses import dataclass
import threading


@dataclass(frozen=True)
class Result:
    ok: bool
    value: object = None
    error: str = ""


@dataclass(frozen=True)
class Money:
    cents: int
    currency: str = "USD"

    def __post_init__(self):
        if self.cents < 0:
            raise ValueError("Negative money")


class ThreadSafeLeaseStore:
    """Reusable TTL lease template with lazy expiry, canonical multi-lock & injected clock."""

    def __init__(self, clock):
        self._clock = clock
        self._lock = threading.Lock()
        self._leases = {}  # resource_id -> (owner, expires_at)

    def acquire_all(self, owner, resource_ids, ttl_sec):
        now = self._clock()
        ids = sorted(set(resource_ids))
        with self._lock:
            for rid in ids:
                cur = self._leases.get(rid)
                if cur is not None and now < cur[1] and cur[0] != owner:
                    return Result(False, error=f"CONFLICT:{rid}")
            for rid in ids:
                self._leases[rid] = (owner, now + ttl_sec)
            return Result(True, value=ids)


now = [100]
store = ThreadSafeLeaseStore(clock=lambda: now[0])
print(store.acquire_all("u1", ["S2", "S1"], 30))  # Result(ok=True, value=['S1', 'S2'], error='')
print(store.acquire_all("u2", ["S1"], 30))        # Result(ok=False, value=None, error='CONFLICT:S1')
now[0] = 135
print(store.acquire_all("u2", ["S1"], 30).ok)     # True
```

```javascript
// Blueprint 2: Reusable Clock-Injected Result + TTL Lease Store + Specification Combinators
const ok = (value) => Object.freeze({ ok: true, value, error: "" });
const fail = (error) => Object.freeze({ ok: false, value: null, error });

class LeaseStore {
    constructor(clock) { this.clock = clock; this.leases = new Map(); }
    acquireAll(owner, resourceIds, ttlSec) {
        const now = this.clock();
        const ids = [...new Set(resourceIds)].sort();
        for (const rid of ids) {
            const cur = this.leases.get(rid);
            if (cur && now < cur.exp && cur.owner !== owner) return fail(`CONFLICT:${rid}`);
        }
        for (const rid of ids) this.leases.set(rid, { owner, exp: now + ttlSec });
        return ok(ids);
    }
}

let now = 100;
const store = new LeaseStore(() => now);
console.log(store.acquireAll("u1", ["S2", "S1"], 30).ok);   // true
console.log(store.acquireAll("u2", ["S1"], 30).error);      // CONFLICT:S1
now = 135;
console.log(store.acquireAll("u2", ["S1"], 30).ok);         // true
```

#### Final Pre-Submission & PR Edge-Case Checklist

1. **Empty / Boundary Inputs:** `0` items, empty strings, `capacity == 1`, `start == end`, `now == expires_at` (use `>=` consistently!).
2. **Idempotency & Retries:** What happens if the exact same request arrives twice? What if the same idempotency key arrives with a *different* payload?
3. **Concurrency & Locking:** Are multi-field invariants guarded by the *same* lock? Are multi-resource locks sorted canonically? Are callbacks/I/O called *outside* locks?
4. **Resource Leaks & Memory Bounds:** Do caches, queues, and log buffers have strict max capacities? Do expired holds/keys clean up lazily *and* reclaim memory?
5. **Determinism & Testability:** Zero wall-clock `sleep()`, zero global singletons, and deterministic return ordering on public methods.

#### Mini-Glossary of Frequently Confused LLD Terms

1. **Entity vs Value Object:** Entities are compared by *identity* (`user_id`) and evolve over time; Value Objects are *immutable* and compared solely by *attribute values* (`Money(500, "USD")`).
2. **Aggregation (`o──`) vs Composition (`*──`):** In Composition, the parent owns the child's lifetime (deleting `Order` deletes its `OrderLine`s); in Aggregation, parts live independently (`Team` and `Player`).
3. **Deep Module vs Shallow Module (Ousterhout):** Deep = narrow interface hiding rich complexity; Shallow = wide interface doing trivial pass-through work.
4. **Optimistic (OCC) vs Pessimistic Concurrency:** OCC verifies a `version` at commit time without holding locks across reads; Pessimistic acquires exclusive locks before reading.
5. **Fixed-Rate vs Fixed-Delay Scheduling:** Fixed-Rate schedules from the previous *start* time; Fixed-Delay schedules from the previous *finish* time.
6. **Stub vs Fake vs Mock:** Stub returns canned answers; Fake is a working lightweight implementation (e.g., `InMemoryRepo`); Mock asserts specific internal method interactions.

#### Where to Go Next

1. Browse all courses in the [Low Level Design Catalog](lld-courses.html) and pair this course with [Design Patterns](../design-patterns/design-patterns-course.html) for an exhaustive tour of all 23 Gang of Four patterns.
2. Read the foundational primary sources behind this curriculum:
   - David L. Parnas (1972), *"On the Criteria To Be Used in Decomposing Systems into Modules"* — the origin of information hiding.
   - John Ousterhout, *A Philosophy of Software Design* (2nd ed.) — deep modules, complexity, and defining errors out of existence.
   - Joshua Bloch, *"How to Design a Good API and Why it Matters"* ([Google Research](https://research.google/pubs/how-to-design-a-good-api-and-why-it-matters/)) & Titus Winters et al., *Software Engineering at Google* ([abseil.io/resources/swe-book](https://abseil.io/resources/swe-book)).
   - Eric Evans, *Domain-Driven Design* & Brian Goetz et al., *Java Concurrency in Practice*.
