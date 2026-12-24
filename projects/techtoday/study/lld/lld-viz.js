/* ==========================================================================
   TechToday - Low Level Design Course Animations
   76 interactive widgets (Basic + Advanced Theory & Multi-Approach Questions).
   Registers onto window.COURSE_VIZ_PLUGINS before lld-study.js mounts them.
   ========================================================================== */

window.COURSE_VIZ_PLUGINS = window.COURSE_VIZ_PLUGINS || [];

window.COURSE_VIZ_PLUGINS.push((api) => {
    const {
        VIZ,
        esc,
        cellsHTML,
        barsHTML,
        gridHTML,
        dataGridHTML,
        svgHTML,
        nodeHTML,
        edgeHTML,
        boxHTML,
        capHTML,
        arrowHTML,
        seqHTML,
        codeHTML,
        panesHTML,
        timelineHTML,
        scene,
        chipHTML,
        chipsHTML,
        rowHTML,
        stackHTML,
    } = api;

    /* Helper: step-through scene sequence */
    const sceneFrames = (W, H, nodes, edges, steps) =>
        steps.map(([st, note]) => ({ stage: scene(W, H, nodes, edges, st), note }));

    /* ---- 1. lld-complexity-decomp ---- */
    VIZ["lld-complexity-decomp"] = {
        title: "Temporal Decomposition vs Information Hiding (Parnas)",
        legend: [["lg-act", "changed module"], ["lg-out", "blast radius"], ["lg-done", "isolated secret"]],
        options: [
            { value: "hiding", label: "Information Hiding (1 Module)" },
            { value: "temporal", label: "Temporal Decomposition (4 Modules)" },
        ],
        build(opt = "hiding") {
            if (opt === "temporal") {
                const N = {
                    chg: { x: 20, y: 80, w: 120, h: 44, label: "Schema Edit" },
                    r: { x: 185, y: 18, w: 120, h: 38, label: "OrderReader" },
                    v: { x: 185, y: 68, w: 120, h: 38, label: "OrderValidator" },
                    p: { x: 185, y: 118, w: 120, h: 38, label: "OrderPricer" },
                    w: { x: 185, y: 168, w: 120, h: 38, label: "OrderWriter" },
                    all: { x: 365, y: 80, w: 145, h: 48, label: "4 Files Broken" },
                };
                const E = [
                    { a: "chg", b: "r" }, { a: "chg", b: "v" }, { a: "chg", b: "p" }, { a: "chg", b: "w" },
                    { a: "r", b: "all" }, { a: "v", b: "all" }, { a: "p", b: "all" }, { a: "w", b: "all" },
                ];
                return sceneFrames(530, 224, N, E, [
                    [{ n: { chg: "n-act" } }, "Requirement arrives: rename <code>line_items</code> to include <code>tax_exempt</code> flag."],
                    [{ n: { chg: "n-act", r: "n-out", v: "n-out" }, e: { "chg>r": "e-act", "chg>v": "e-act" } }, "<code>OrderReader</code> and <code>OrderValidator</code> both parsed the raw JSON keys directly."],
                    [{ n: { chg: "n-act", r: "n-out", v: "n-out", p: "n-out", w: "n-out" }, e: { "chg>p": "e-act", "chg>w": "e-act" } }, "<code>OrderPricer</code> and <code>OrderWriter</code> ALSO know the raw structure — all 4 stages break!"],
                    [{ n: { chg: "n-out", r: "n-out", v: "n-out", p: "n-out", w: "n-out", all: "n-out" }, e: { "r>all": "e-act", "v>all": "e-act", "p>all": "e-act", "w>all": "e-act" } }, "<b>Conclusion.</b> Splitting by execution timeline leaks data layout everywhere, causing severe change amplification."],
                ]);
            }
            const N = {
                chg: { x: 20, y: 82, w: 125, h: 44, label: "Schema Edit" },
                ser: { x: 200, y: 26, w: 145, h: 44, label: "OrderSerializer", sub: "hides wire format" },
                ord: { x: 200, y: 88, w: 145, h: 44, label: "Order", sub: "hides line invariants" },
                tax: { x: 200, y: 150, w: 145, h: 44, label: "TaxPolicy", sub: "hides tax math" },
                ok: { x: 400, y: 82, w: 115, h: 48, label: "1 File Edit" },
            };
            const E = [
                { a: "chg", b: "ser", label: "edit" },
                { a: "ser", b: "ord", label: "domain obj" },
                { a: "ord", b: "tax", label: "subtotal" },
                { a: "ser", b: "ok" },
            ];
            return sceneFrames(535, 224, N, E, [
                [{ n: { chg: "n-act" } }, "Same requirement: wire schema changes to add <code>tax_exempt</code>."],
                [{ n: { chg: "n-act", ser: "n-act" }, e: { "chg>ser": "e-act" } }, "Only <code>OrderSerializer</code> knows JSON field names — the secret is strictly hidden here."],
                [{ n: { ser: "n-done", ord: "n-idle", tax: "n-idle" }, e: { "ser>ord": "e-done" } }, "<code>Order</code> and <code>TaxPolicy</code> consume clean domain objects and require zero edits."],
                [{ n: { ser: "n-done", ord: "n-done", tax: "n-done", ok: "n-done" }, e: { "ser>ok": "e-done" } }, "<b>Conclusion.</b> Decomposing by likely-to-change design decisions localizes each change to one module."],
            ]);
        },
    };

    /* ---- 2. q-checkout-decomp ---- */
    VIZ["q-checkout-decomp"] = {
        title: "Checkout Refactor: Monolithic Script vs Policy/Formatter Seams",
        legend: [["lg-act", "active step"], ["lg-done", "localized"], ["lg-out", "coupled edit"]],
        options: [
            { value: "modular", label: "Information-Hiding Modules" },
            { value: "mono", label: "Monolithic Script" },
        ],
        build(opt = "modular") {
            if (opt === "mono") {
                return [
                    { stage: stackHTML(rowHTML("checkout_script()", [{ t: "parse()", c: "is-act" }, { t: "if VIP", c: "is-cmp" }, { t: "if csv/json", c: "is-cmp" }])), note: "All three concerns sit inside one branching procedure." },
                    { stage: stackHTML(rowHTML("Add HOLIDAY tier", [{ t: "edit checkout_script", c: "is-out" }]), rowHTML("Add XML sink", [{ t: "edit checkout_script", c: "is-out" }])), note: "Unrelated business and formatting changes collide in the same file." },
                    { stage: stackHTML(rowHTML("Risk", [{ t: "re-test ALL paths", c: "is-out" }, { t: "merge conflicts", c: "is-out" }])), note: "Every tweak forces full regression testing of checkout." },
                    { stage: stackHTML(rowHTML("Verdict", [{ t: "High Change Amplification", c: "is-out" }])), note: "<b>Conclusion.</b> Mixing volatile pricing and formatting rules inside one script creates constant churn." },
                ];
            }
            const N = {
                svc: { x: 20, y: 74, w: 140, h: 44, label: "CheckoutService" },
                disc: { x: 220, y: 24, w: 135, h: 44, label: "DiscountPolicy", iface: true },
                fmt: { x: 220, y: 124, w: 135, h: 44, label: "AuditFormatter", iface: true },
                vip: { x: 410, y: 24, w: 110, h: 42, label: "VipDiscount" },
                jsn: { x: 410, y: 124, w: 110, h: 42, label: "JsonFormatter" },
            };
            const E = [
                { a: "svc", b: "disc", label: "apply()" },
                { a: "svc", b: "fmt", label: "format()" },
                { a: "vip", b: "disc", dash: true },
                { a: "jsn", b: "fmt", dash: true },
            ];
            return sceneFrames(540, 196, N, E, [
                [{ n: { svc: "n-act" } }, "<code>CheckoutService.process('ORD-1', [(1000, 2)])</code> computes <code>subtotal = 2000</code>."],
                [{ n: { svc: "n-idle", disc: "n-act", vip: "n-act" }, e: { "svc>disc": "e-act", "vip>disc": "e-act" } }, "Delegates discount math to <code>VipDiscount</code>: <code>2000 * 0.85 = 1700</code>."],
                [{ n: { fmt: "n-act", jsn: "n-act" }, e: { "svc>fmt": "e-act", "jsn>fmt": "e-act" } }, "Delegates serialization to <code>JsonFormatter</code>: <code>{\"id\":\"ORD-1\",\"total\":1700}</code>."],
                [{ n: { svc: "n-done", disc: "n-done", fmt: "n-done", vip: "n-done", jsn: "n-done" }, e: { "svc>disc": "e-done", "svc>fmt": "e-done" } }, "<b>Conclusion.</b> Adding a new discount or formatter touches zero lines of <code>CheckoutService</code>."],
            ]);
        },
    };

    /* ---- 3. lld-req-to-invariants ---- */
    VIZ["lld-req-to-invariants"] = {
        title: "Requirements -> Invariants -> Architecture Pipeline",
        legend: [["lg-act", "active phase"], ["lg-done", "locked in"]],
        build() {
            const N = {
                req: { x: 16, y: 66, w: 105, h: 46, label: "1. Verbs" },
                inv: { x: 150, y: 66, w: 115, h: 46, label: "2. Invariants" },
                hot: { x: 294, y: 66, w: 115, h: 46, label: "3. Hotspots" },
                api: { x: 438, y: 66, w: 105, h: 46, label: "4. Classes" },
            };
            const E = [{ a: "req", b: "inv" }, { a: "inv", b: "hot" }, { a: "hot", b: "api" }];
            return sceneFrames(560, 165, N, E, [
                [{ n: { req: "n-act" } }, "Step 1: List actors & core verbs (<code>place_bid</code>, <code>close</code>) — skip boilerplate CRUD fields."],
                [{ n: { req: "n-done", inv: "n-act" }, e: { "req>inv": "e-act" } }, "Step 2: Write unbreakable invariants: <code>bid &gt; highest</code>, <code>bidder != seller</code>, <code>now &lt; end_ts</code>."],
                [{ n: { req: "n-done", inv: "n-done", hot: "n-act" }, e: { "inv>hot": "e-act" } }, "Step 3: Spot contention & time hotspots: final-second concurrent bids + injected <code>Clock</code>."],
                [{ n: { req: "n-done", inv: "n-done", hot: "n-done", api: "n-done" }, e: { "req>inv": "e-done", "inv>hot": "e-done", "hot>api": "e-done" } }, "<b>Conclusion.</b> Extracting invariants first guarantees every class and lock exists for a concrete reason."],
            ]);
        },
    };

    /* ---- 4. q-auction-invariants ---- */
    VIZ["q-auction-invariants"] = {
        title: "Auction Invariant Guards with Injected Clock",
        legend: [["lg-act", "evaluating"], ["lg-done", "accepted"], ["lg-out", "rejected"]],
        options: [
            { value: "guarded", label: "Guarded Aggregate + FakeClock" },
            { value: "adhoc", label: "Ad-Hoc Scattered Checks" },
        ],
        build(opt = "guarded") {
            if (opt === "adhoc") {
                return [
                    { stage: stackHTML(rowHTML("Auction", [{ t: "seller=s1" }, { t: "highest=500" }]), rowHTML("Call", [{ t: "bid(s1, 600)", c: "is-act" }])), note: "Seller <code>s1</code> submits a self-bid of 600 to artificially inflate the price." },
                    { stage: stackHTML(rowHTML("Check 1", [{ t: "time.time() < end? OK", c: "is-cmp" }]), rowHTML("Check 2", [{ t: "600 > 500? OK", c: "is-cmp" }])), note: "Ad-hoc caller forgot the <code>bidder != seller</code> check!" },
                    { stage: stackHTML(rowHTML("Auction", [{ t: "winner=s1 (CORRUPT!)", c: "is-out" }, { t: "highest=600", c: "is-out" }])), note: "Self-bid succeeded silently, and wall-clock time prevents deterministic expiry testing." },
                    { stage: stackHTML(rowHTML("Result", [{ t: "Broken Invariant", c: "is-out" }])), note: "<b>Conclusion.</b> Scattered caller checks inevitably drop invariants." },
                ];
            }
            return [
                { stage: stackHTML(rowHTML("Clock", [{ t: "now = 10", c: "is-act" }, { t: "end = 20" }]), rowHTML("Bid", [{ t: "b1 -> 650", c: "is-act" }])), note: "<code>place_bid('b1', 650)</code> at <code>now=10</code>: checks expiry, seller, and amount inside Aggregate." },
                { stage: stackHTML(rowHTML("Guards", [{ t: "10 < 20 OK", c: "is-done" }, { t: "b1 != s1 OK", c: "is-done" }, { t: "650 > 500 OK", c: "is-done" }])), note: "All three invariants hold — winner becomes <code>b1</code> at <code>650</code>." },
                { stage: stackHTML(rowHTML("Clock", [{ t: "advance(+15) -> now=25", c: "is-cmp" }]), rowHTML("Bid", [{ t: "b2 -> 700", c: "is-out" }])), note: "FakeClock jumps to <code>now=25</code> in 0ms; <code>b2</code> tries to bid <code>700</code>." },
                { stage: stackHTML(rowHTML("Outcome", [{ t: "Rejected: Auction expired", c: "is-out" }, { t: "Winner locked: b1 @ 650", c: "is-done" }])), note: "<b>Conclusion.</b> Centralized invariant guards + injected <code>Clock</code> yield 100% deterministic, unbypassable rules." },
            ];
        },
    };

    /* ---- 5. lld-deep-vs-shallow ---- */
    VIZ["lld-deep-vs-shallow"] = {
        title: "Deep Modules vs Shallow Wrapper Chains (Ousterhout)",
        legend: [["lg-act", "interface hop"], ["lg-done", "deep module"], ["lg-out", "shallow noise"]],
        build() {
            const N = {
                call: { x: 18, y: 74, w: 96, h: 44, label: "Caller" },
                w1: { x: 150, y: 20, w: 105, h: 36, label: "KeyEncoder" },
                w2: { x: 280, y: 20, w: 105, h: 36, label: "ExpiryUtil" },
                w3: { x: 410, y: 20, w: 105, h: 36, label: "RawStore" },
                deep: { x: 210, y: 102, w: 230, h: 80, label: "NamespacedCache", sub: "2 methods hide keys + TTL + storage" },
            };
            const E = [
                { a: "call", b: "w1" }, { a: "w1", b: "w2" }, { a: "w2", b: "w3" },
                { a: "call", b: "deep", label: "get(ns, k)" },
            ];
            return sceneFrames(536, 208, N, E, [
                [{ n: { call: "n-act", w1: "n-out", w2: "n-out", w3: "n-out", deep: "n-ghost" }, e: { "call>w1": "e-act", "w1>w2": "e-act", "w2>w3": "e-act" } }, "Shallow chain ('Classitis'): caller must orchestrate 3 tiny wrappers and know key delimiters."],
                [{ n: { call: "n-act", w1: "n-out", w2: "n-out", w3: "n-out", deep: "n-idle" } }, "If any caller forgets <code>ExpiryUtil</code>, stale entries leak silently!"],
                [{ n: { call: "n-act", w1: "n-ghost", w2: "n-ghost", w3: "n-ghost", deep: "n-act" }, e: { "call>deep": "e-act" } }, "Pull complexity downwards: absorb key safety, TTL checks, and eviction into one deep module."],
                [{ n: { call: "n-done", w1: "n-ghost", w2: "n-ghost", w3: "n-ghost", deep: "n-done" }, e: { "call>deep": "e-done" } }, "<b>Conclusion.</b> A deep module minimizes caller cognitive load with a tiny interface hiding rich internals."],
            ]);
        },
    };

    /* ---- 6. q-deep-cache-refactor ---- */
    VIZ["q-deep-cache-refactor"] = {
        title: "NamespacedCache: Lazy TTL & Collision-Free Composite Keys",
        legend: [["lg-act", "checking"], ["lg-done", "hit / clean"], ["lg-out", "expired / evicted"]],
        options: [
            { value: "deep", label: "Deep NamespacedCache" },
            { value: "shallow", label: "Shallow String-Concat Wrappers" },
        ],
        build(opt = "deep") {
            if (opt === "shallow") {
                return [
                    { stage: stackHTML(rowHTML("Key 1", [{ t: 'ns="a:b", key="c" -> "a:b:c"', c: "is-act" }]), rowHTML("Key 2", [{ t: 'ns="a", key="b:c" -> "a:b:c"', c: "is-out" }])), note: "String concatenation with <code>':'</code> causes silent namespace key collision!" },
                    { stage: stackHTML(rowHTML("Caller B", [{ t: "RawStore.get('user:42')", c: "is-out" }, { t: "forgot ExpiryHelper!", c: "is-out" }])), note: "Another caller reads <code>RawStore</code> directly and serves expired data." },
                    { stage: stackHTML(rowHTML("Impact", [{ t: "Silent Data Corruption", c: "is-out" }])), note: "Splitting secrets across shallow helpers leaks invariants to callers." },
                    { stage: stackHTML(rowHTML("Verdict", [{ t: "Shallow & Fragile", c: "is-out" }])), note: "<b>Conclusion.</b> Never expose raw key delimiters or force callers to enforce TTL manually." },
                ];
            }
            return [
                { stage: stackHTML(rowHTML("now=10", [{ t: "set('user','42','Alice', ttl=90)", c: "is-act" }]), rowHTML("Store", [{ t: "('user','42') -> (Alice, exp=100)", c: "is-done" }])), note: "Composite tuple key <code>('user', '42')</code> cannot collide with any delimiter." },
                { stage: stackHTML(rowHTML("now=10", [{ t: "get('user','42')", c: "is-act" }]), rowHTML("TTL Check", [{ t: "10 < 100 -> HIT: Alice", c: "is-done" }])), note: "Expiry check happens automatically inside <code>get()</code>." },
                { stage: stackHTML(rowHTML("now=100", [{ t: "get('user','42')", c: "is-cmp" }]), rowHTML("TTL Check", [{ t: "100 >= 100 -> EVICT + MISS", c: "is-out" }])), note: "At <code>now=100</code>, entry is lazily deleted and default <code>'MISS'</code> is returned." },
                { stage: stackHTML(rowHTML("Store", [{ t: "empty (0 stale leaks)", c: "is-done" }])), note: "<b>Conclusion.</b> Two methods hide namespace safety, lazy expiration, and storage layout cleanly." },
            ];
        },
    };

    /* ---- 7. lld-grasp-assignment ---- */
    VIZ["lld-grasp-assignment"] = {
        title: "GRASP Responsibility Assignment in Action (Cart & LineItem)",
        legend: [["lg-act", "owner class"], ["lg-done", "cohesive"]],
        build() {
            const N = {
                cart: { x: 24, y: 74, w: 135, h: 48, label: "Cart", sub: "Creator + Expert" },
                line: { x: 215, y: 24, w: 145, h: 46, label: "LineItem", sub: "Information Expert" },
                ship: { x: 215, y: 122, w: 145, h: 46, label: "ShippingPolicy", iface: true },
                free: { x: 405, y: 122, w: 125, h: 46, label: "FreeOver$50" },
            };
            const E = [
                { a: "cart", b: "line", label: "creates / sums" },
                { a: "cart", b: "ship", label: "fee_cents()" },
                { a: "free", b: "ship", dash: true },
            ];
            return sceneFrames(548, 200, N, E, [
                [{ n: { cart: "n-act" } }, "<b>GRASP Creator:</b> <code>Cart.add_item()</code> owns and instantiates <code>LineItem</code>."],
                [{ n: { cart: "n-idle", line: "n-act" }, e: { "cart>line": "e-act" } }, "<b>GRASP Information Expert:</b> <code>LineItem.subtotal_cents()</code> multiplies its own <code>unit * qty</code>."],
                [{ n: { cart: "n-act", ship: "n-act", free: "n-act" }, e: { "cart>ship": "e-act", "free>ship": "e-act" } }, "<b>GRASP Protected Variations:</b> <code>ShippingPolicy</code> isolates volatile shipping rules behind an interface."],
                [{ n: { cart: "n-done", line: "n-done", ship: "n-done", free: "n-done" }, e: { "cart>line": "e-done", "cart>ship": "e-done" } }, "<b>Conclusion.</b> Every method lives with the data it needs, and volatile policies stay cleanly pluggable."],
            ]);
        },
    };

    /* ---- 8. q-composition-vs-inheritance ---- */
    VIZ["q-composition-vs-inheritance"] = {
        title: "Fare Rules: Subclass Explosion vs Composed Modifier Pipeline",
        legend: [["lg-act", "active modifier"], ["lg-done", "final fare"], ["lg-out", "class explosion"]],
        options: [
            { value: "compose", label: "Composed Modifiers O(M+N)" },
            { value: "inherit", label: "Inheritance Tree O(M×N)" },
        ],
        build(opt = "compose") {
            if (opt === "inherit") {
                return [
                    { stage: stackHTML(rowHTML("Base", [{ t: "StandardRide" }]), rowHTML("Level 2", [{ t: "SurgeStandardRide", c: "is-cmp" }, { t: "AirportStandardRide", c: "is-cmp" }])), note: "Each orthogonal feature forks the class tree." },
                    { stage: stackHTML(rowHTML("Level 3", [{ t: "SurgeAirportStandard", c: "is-out" }, { t: "SurgeAirportPremium", c: "is-out" }, { t: "+ 10 more...", c: "is-out" }])), note: "3 tiers × 2 surge × 2 airport = 12 concrete subclasses!" },
                    { stage: stackHTML(rowHTML("Add Promo", [{ t: "24 subclasses needed!", c: "is-out" }])), note: "Adding one new boolean feature doubles the entire hierarchy." },
                    { stage: stackHTML(rowHTML("Verdict", [{ t: "Combinatorial Explosion", c: "is-out" }])), note: "<b>Conclusion.</b> Deep inheritance fails whenever features vary along independent axes." },
                ];
            }
            return [
                { stage: stackHTML(rowHTML("Input", [{ t: "10 km", c: "is-act" }]), rowHTML("Pipeline", [{ t: "Base(100/km)", c: "is-act" }, { t: "Surge(1.5x)" }, { t: "Airport(+500)" }])), note: "Step 1: <code>BaseDistanceRate.compute(10)</code> produces <code>1000</code> cents." },
                { stage: stackHTML(rowHTML("Running", [{ t: "1000 -> 1500", c: "is-act" }]), rowHTML("Pipeline", [{ t: "Base", c: "is-done" }, { t: "Surge(1.5x)", c: "is-act" }, { t: "Airport(+500)" }])), note: "Step 2: <code>SurgeMultiplier(1.5)</code> scales <code>1000 -&gt; 1500</code>." },
                { stage: stackHTML(rowHTML("Running", [{ t: "1500 -> 2000", c: "is-act" }]), rowHTML("Pipeline", [{ t: "Base", c: "is-done" }, { t: "Surge", c: "is-done" }, { t: "Airport(+500)", c: "is-act" }])), note: "Step 3: <code>FlatSurcharge(500)</code> adds airport fee: <code>1500 -&gt; 2000</code>." },
                { stage: stackHTML(rowHTML("Final Fare", [{ t: "2000 cents", c: "is-done" }, { t: "3 tiny composable parts", c: "is-done" }])), note: "<b>Conclusion.</b> Composition grows linearly <code>O(M+N+K)</code> and lets rules combine dynamically at runtime." },
            ];
        },
    };

    /* ---- 9. lld-uml-three-views ---- */
    VIZ["lld-uml-three-views"] = {
        title: "Three Essential UML Views: Structure, Time & State",
        legend: [["lg-act", "active view"], ["lg-done", "verified"]],
        build() {
            const N = {
                cls: { x: 18, y: 58, w: 150, h: 62, label: "1. Class Diagram", sub: "ownership & arrows" },
                seq: { x: 196, y: 58, w: 155, h: 62, label: "2. Sequence", sub: "order & race windows" },
                st: { x: 380, y: 58, w: 150, h: 62, label: "3. State Graph", sub: "legal transitions" },
            };
            const E = [{ a: "cls", b: "seq" }, { a: "seq", b: "st" }];
            return sceneFrames(548, 170, N, E, [
                [{ n: { cls: "n-act" } }, "<b>Class Diagram:</b> distinguishes Composition (<code>*──</code>) vs Aggregation (<code>o──</code>) and spots dependency cycles."],
                [{ n: { cls: "n-done", seq: "n-act" }, e: { "cls>seq": "e-act" } }, "<b>Sequence Diagram:</b> reveals time-ordered calls, lock duration, and concurrent interleaving races."],
                [{ n: { cls: "n-done", seq: "n-done", st: "n-act" }, e: { "seq>st": "e-act" } }, "<b>State Diagram:</b> locks down legal lifecycle moves (<code>AVAILABLE -&gt; LOCKED -&gt; BOOKED</code>)."],
                [{ n: { cls: "n-done", seq: "n-done", st: "n-done" }, e: { "cls>seq": "e-done", "seq>st": "e-done" } }, "<b>Conclusion.</b> Together these three 2-minute sketches expose structural, temporal, and lifecycle bugs before coding."],
            ]);
        },
    };

    /* ---- 10. q-seat-sequence-race ---- */
    VIZ["q-seat-sequence-race"] = {
        title: "Seat A1 Sequence: Check-Then-Act Race vs Atomic Hold",
        legend: [["lg-act", "in-flight call"], ["lg-done", "safe commit"], ["lg-out", "conflict / double-book"]],
        options: [
            { value: "safe", label: "Atomic LOCKED Hold" },
            { value: "race", label: "Naive Check-Then-Act" },
        ],
        build(opt = "safe") {
            const lanes = [
                { x: 92, label: "Alice" },
                { x: 270, label: "Seat A1" },
                { x: 448, label: "Bob" },
            ];
            if (opt === "race") {
                return [
                    { stage: seqHTML(540, 210, lanes, [{ from: 0, to: 1, y: 98, text: "check() -> AVAIL", state: "e-act" }]), note: "Alice checks <code>Seat A1</code>: sees <code>AVAILABLE</code> and starts payment." },
                    { stage: seqHTML(540, 210, lanes, [{ from: 0, to: 1, y: 98, text: "check() -> AVAIL", state: "e-idle" }, { from: 2, to: 1, y: 126, text: "check() -> AVAIL", state: "e-act" }]), note: "Before Alice confirms, Bob also checks <code>Seat A1</code> and ALSO sees <code>AVAILABLE</code>!" },
                    { stage: seqHTML(540, 210, lanes, [{ from: 0, to: 1, y: 98, text: "check() -> AVAIL", state: "e-idle" }, { from: 2, to: 1, y: 126, text: "check() -> AVAIL", state: "e-idle" }, { from: 0, to: 1, y: 154, text: "confirm(Alice)", state: "e-done" }, { from: 2, to: 1, y: 182, text: "confirm(Bob) OVERWRITE!", state: "e-act" }]), note: "Alice pays and books A1; Bob pays and silently overwrites A1!" },
                    { stage: seqHTML(540, 210, [{ ...lanes[0] }, { ...lanes[1], state: "n-out", sub: "DOUBLE BOOKED!" }, { ...lanes[2] }], [{ from: 0, to: 1, y: 154, text: "Alice paid", state: "e-act" }, { from: 2, to: 1, y: 182, text: "Bob owns A1", state: "e-act" }]), note: "<b>Conclusion.</b> Separating check and confirm without an intermediate <code>LOCKED</code> state causes double-booking." },
                ];
            }
            return [
                { stage: seqHTML(540, 210, lanes, [{ from: 0, to: 1, y: 98, text: "try_hold(Alice) -> OK", state: "e-act" }]), note: "Alice atomically flips <code>A1: AVAILABLE -&gt; LOCKED(Alice)</code>." },
                { stage: seqHTML(540, 210, [{ ...lanes[0] }, { ...lanes[1], state: "n-act", sub: "LOCKED: Alice" }, { ...lanes[2] }], [{ from: 0, to: 1, y: 98, text: "try_hold(Alice) -> OK", state: "e-done" }, { from: 2, to: 1, y: 132, text: "try_hold(Bob) -> FALSE", state: "e-act" }]), note: "Bob arrives 5ms later: sees <code>LOCKED</code> and fails fast BEFORE touching payment." },
                { stage: seqHTML(540, 210, [{ ...lanes[0] }, { ...lanes[1], state: "n-done", sub: "BOOKED: Alice" }, { ...lanes[2] }], [{ from: 0, to: 1, y: 98, text: "try_hold(Alice)", state: "e-done" }, { from: 0, to: 1, y: 168, text: "confirm(Alice) -> BOOKED", state: "e-done" }]), note: "Alice finishes payment and transitions <code>LOCKED -&gt; BOOKED</code>." },
                { stage: seqHTML(540, 210, [{ ...lanes[0], state: "n-done" }, { ...lanes[1], state: "n-done", sub: "BOOKED: Alice" }, { ...lanes[2] }], [{ from: 0, to: 1, y: 168, text: "Single owner guaranteed", state: "e-done" }]), note: "<b>Conclusion.</b> An atomic intermediate <code>LOCKED</code> state with owner verification eliminates double-booking." },
            ];
        },
    };

    /* ---- 11. lld-ddd-aggregate ---- */
    VIZ["lld-ddd-aggregate"] = {
        title: "DDD Aggregate Root Guarding Order & Money Invariants",
        legend: [["lg-act", "root command"], ["lg-done", "valid state"], ["lg-out", "blocked bypass"]],
        build() {
            const N = {
                ext: { x: 18, y: 74, w: 105, h: 44, label: "Caller" },
                root: { x: 175, y: 74, w: 145, h: 48, label: "Order (Root)", sub: "enforces invariants" },
                line: { x: 380, y: 26, w: 140, h: 42, label: "OrderLine[]" },
                money: { x: 380, y: 122, w: 140, h: 42, label: "Money (VO)", sub: "immutable cents" },
            };
            const E = [
                { a: "ext", b: "root", label: "add_line()" },
                { a: "root", b: "line", label: "owns" },
                { a: "root", b: "money", label: "sums" },
            ];
            return sceneFrames(540, 195, N, E, [
                [{ n: { ext: "n-act", root: "n-act" }, e: { "ext>root": "e-act" } }, "External callers enter ONLY through Aggregate Root commands (never mutating <code>_lines</code> directly)."],
                [{ n: { root: "n-act", line: "n-act" }, e: { "root>line": "e-act" } }, "<code>Order.add_line()</code> checks <code>status == DRAFT</code> and <code>qty &gt; 0</code> before appending."],
                [{ n: { root: "n-act", money: "n-act" }, e: { "root>money": "e-act" } }, "<code>Money(5000, 'USD')</code> enforces integer minor units and matching currencies on <code>add()</code>."],
                [{ n: { ext: "n-done", root: "n-done", line: "n-done", money: "n-done" }, e: { "ext>root": "e-done", "root>line": "e-done", "root>money": "e-done" } }, "<b>Conclusion.</b> Aggregate Roots + immutable Value Objects keep every business rule unbypassable."],
            ]);
        },
    };

    /* ---- 12. q-aggregate-vs-anemic ---- */
    VIZ["q-aggregate-vs-anemic"] = {
        title: "Order Invariants: Anemic Data Bag vs Rich Aggregate Root",
        legend: [["lg-act", "command"], ["lg-done", "protected"], ["lg-out", "corrupted"]],
        options: [
            { value: "rich", label: "Rich Aggregate Root" },
            { value: "anemic", label: "Anemic Data Bag" },
        ],
        build(opt = "rich") {
            if (opt === "anemic") {
                return [
                    { stage: stackHTML(rowHTML("Order", [{ t: "status=CONFIRMED" }, { t: "items=[Mouse:2000]" }])), note: "Order is confirmed via external service function." },
                    { stage: stackHTML(rowHTML("Rogue Edit", [{ t: "order.items.append(Sneaky:9999)", c: "is-out" }]), rowHTML("Rogue Edit 2", [{ t: "order.discount = 50000", c: "is-out" }])), note: "Public mutable fields let any caller edit a confirmed order and create negative net total." },
                    { stage: stackHTML(rowHTML("Corrupt State", [{ t: "net = -38001", c: "is-out" }, { t: "2 items after confirm!", c: "is-out" }])), note: "All invariants violated silently with zero exceptions." },
                    { stage: stackHTML(rowHTML("Verdict", [{ t: "Anemic = Bypassable", c: "is-out" }])), note: "<b>Conclusion.</b> Public setters and exposed lists cannot protect cross-field invariants." },
                ];
            }
            return [
                { stage: stackHTML(rowHTML("DRAFT", [{ t: "add_item('Mouse', 2000)", c: "is-act" }]), rowHTML("State", [{ t: "subtotal=2000", c: "is-done" }])), note: "Command succeeds because status is <code>DRAFT</code> and price &gt; 0." },
                { stage: stackHTML(rowHTML("DRAFT", [{ t: "apply_discount(500)", c: "is-act" }]), rowHTML("Invariant", [{ t: "500 <= 2000 OK", c: "is-done" }])), note: "Discount validated against current subtotal; net total is <code>1500</code>." },
                { stage: stackHTML(rowHTML("CONFIRMED", [{ t: "add_item('Sneaky', 9999)", c: "is-out" }]), rowHTML("Guard", [{ t: "ValueError: Cannot edit confirmed", c: "is-out" }])), note: "Post-confirmation mutation is rejected immediately at the Aggregate Root door." },
                { stage: stackHTML(rowHTML("Snapshot", [{ t: "tuple(items) immutable", c: "is-done" }, { t: "net=1500", c: "is-done" }])), note: "<b>Conclusion.</b> Private fields + root commands + defensive snapshots guarantee airtight invariants." },
            ];
        },
    };

    /* ---- 13. lld-parse-dont-validate ---- */
    VIZ["lld-parse-dont-validate"] = {
        title: "Parse, Don't Validate: Boundary Parsing vs Shotgun Checks",
        legend: [["lg-act", "parsing edge"], ["lg-done", "typed proof"], ["lg-out", "raw untrusted"]],
        build() {
            const N = {
                raw: { x: 18, y: 66, w: 120, h: 48, label: '" Alice@Ex.com "', sub: "untrusted str" },
                edge: { x: 185, y: 66, w: 140, h: 48, label: "Email.parse()", sub: "boundary gate" },
                core: { x: 375, y: 66, w: 150, h: 48, label: "Domain Core", sub: "accepts EmailAddress" },
            };
            const E = [{ a: "raw", b: "edge", label: "parse once" }, { a: "edge", b: "core", label: "EmailAddress" }];
            return sceneFrames(545, 165, N, E, [
                [{ n: { raw: "n-out" } }, "Raw HTTP/CLI strings arrive untrusted with spaces, uppercase, or malformed syntax."],
                [{ n: { raw: "n-out", edge: "n-act" }, e: { "raw>edge": "e-act" } }, "<code>EmailAddress.parse()</code> normalizes and checks once at the boundary, returning a typed Value Object."],
                [{ n: { edge: "n-done", core: "n-act" }, e: { "edge>core": "e-act" } }, "Core methods like <code>send_receipt(email: EmailAddress)</code> never re-validate strings."],
                [{ n: { raw: "n-idle", edge: "n-done", core: "n-done" }, e: { "raw>edge": "e-done", "edge>core": "e-done" } }, "<b>Conclusion.</b> Validation forgets; parsing preserves proof in the type system across the entire core."],
            ]);
        },
    };

    /* ---- 14. q-illegal-states-adt ---- */
    VIZ["q-illegal-states-adt"] = {
        title: "Async Job State: Flag Soup vs Tagged State Variants",
        legend: [["lg-act", "active state"], ["lg-done", "100% legal"], ["lg-out", "impossible state"]],
        options: [
            { value: "adt", label: "Tagged State Variants" },
            { value: "flags", label: "Nullable Flag Soup" },
        ],
        build(opt = "adt") {
            if (opt === "flags") {
                return [
                    { stage: stackHTML(rowHTML("FlagJob", [{ t: "loading=True", c: "is-act" }, { t: "data=None" }, { t: "error=None" }])), note: "Starts loading cleanly." },
                    { stage: stackHTML(rowHTML("Buggy Transition", [{ t: "loading=True", c: "is-out" }, { t: "data={tx:1}", c: "is-out" }, { t: "error='timeout'", c: "is-out" }])), note: "Forgot to reset <code>loading</code> and <code>data</code> when setting <code>error</code> — 3 contradictory states at once!" },
                    { stage: stackHTML(rowHTML("UI / Service", [{ t: "Which field wins?", c: "is-out" }])), note: "Every consumer must invent ad-hoc precedence rules." },
                    { stage: stackHTML(rowHTML("Verdict", [{ t: "12 of 16 combinations illegal", c: "is-out" }])), note: "<b>Conclusion.</b> Boolean + nullable flag combinations invite impossible runtime states." },
                ];
            }
            return [
                { stage: stackHTML(rowHTML("State 1", [{ t: "Idle()", c: "is-act" }])), note: "<code>Idle</code> holds zero payload fields — impossible to carry stale data or error." },
                { stage: stackHTML(rowHTML("State 2", [{ t: "InFlight(attempt=1)", c: "is-act" }])), note: "Replaces the whole immutable object with <code>InFlight(1)</code>." },
                { stage: stackHTML(rowHTML("State 3", [{ t: "Succeeded(receipt='RX-77')", c: "is-done" }])), note: "<code>Succeeded</code> guarantees <code>receipt_id</code> exists and error cannot exist." },
                { stage: stackHTML(rowHTML("State 4", [{ t: "Failed(reason='timeout')", c: "is-done" }])), note: "<b>Conclusion.</b> Tagged state variants make illegal combinations structurally unrepresentable." },
            ];
        },
    };

    /* ---- 15. lld-solid-dbc ---- */
    VIZ["lld-solid-dbc"] = {
        title: "Design by Contract (Meyer) Locking Down LSP & SOLID",
        legend: [["lg-act", "contract rule"], ["lg-done", "substitutable"], ["lg-out", "LSP break"]],
        build() {
            const N = {
                base: { x: 185, y: 16, w: 170, h: 46, label: "Base Contract", sub: "Pre: x >= 0 | Post: out > 0" },
                good: { x: 40, y: 112, w: 185, h: 52, label: "Valid Subtype", sub: "Pre: any x (weaker) | Post: out > 5" },
                bad: { x: 315, y: 112, w: 195, h: 52, label: "Broken Subtype", sub: "Pre: x > 100 (STRONGER!)" },
            };
            const E = [{ a: "good", b: "base", label: "honors DbC" }, { a: "bad", b: "base", label: "breaks LSP" }];
            return sceneFrames(540, 198, N, E, [
                [{ n: { base: "n-act" } }, "<b>Design by Contract:</b> Base promises preconditions (caller duty) and postconditions (supplier duty)."],
                [{ n: { base: "n-idle", good: "n-done" }, e: { "good>base": "e-done" } }, "Valid subtype may <b>weaken</b> preconditions and <b>strengthen</b> postconditions — every caller still works."],
                [{ n: { base: "n-idle", bad: "n-out" }, e: { "bad>base": "e-act" } }, "Broken subtype strengthens preconditions (e.g., throws <code>UnsupportedOperation</code>) — breaks callers!"],
                [{ n: { base: "n-done", good: "n-done", bad: "n-out" }, e: { "good>base": "e-done" } }, "<b>Conclusion.</b> Meyer's DbC gives LSP an exact mathematical test: never demand more, never deliver less."],
            ]);
        },
    };

    /* ---- 16. q-lsp-payment-segregation ---- */
    VIZ["q-lsp-payment-segregation"] = {
        title: "Payment Capabilities: Fat Base Class vs Segregated Protocols",
        legend: [["lg-act", "capability"], ["lg-done", "LSP-safe"], ["lg-out", "NotImplementedError"]],
        options: [
            { value: "seg", label: "Segregated Chargeable / Refundable" },
            { value: "fat", label: "Fat PaymentMethod Base" },
        ],
        build(opt = "seg") {
            if (opt === "fat") {
                const N = {
                    base: { x: 175, y: 16, w: 190, h: 44, label: "FatPaymentMethod", sub: "charge() + refund()" },
                    cc: { x: 55, y: 112, w: 150, h: 44, label: "CreditCard", sub: "charge + refund OK" },
                    gc: { x: 325, y: 112, w: 160, h: 44, label: "GiftCard", sub: "refund() CRASHES!" },
                };
                return sceneFrames(540, 188, N, [{ a: "cc", b: "base" }, { a: "gc", b: "base" }], [
                    [{ n: { base: "n-act" } }, "Fat interface forces every payment method to implement both <code>charge()</code> and <code>refund()</code>."],
                    [{ n: { cc: "n-done" }, e: { "cc>base": "e-done" } }, "<code>CreditCard</code> honors both methods cleanly."],
                    [{ n: { gc: "n-out" }, e: { "gc>base": "e-act" } }, "<code>GiftCard</code> cannot refund and throws <code>RuntimeError</code> at runtime!"],
                    [{ n: { base: "n-out", gc: "n-out", cc: "n-done" } }, "<b>Conclusion.</b> Fat interfaces cause ISP and LSP violations simultaneously."],
                ]);
            }
            const N = {
                ch: { x: 85, y: 16, w: 145, h: 44, label: "Chargeable", iface: true },
                rf: { x: 310, y: 16, w: 145, h: 44, label: "Refundable", iface: true },
                cc: { x: 85, y: 116, w: 150, h: 44, label: "CreditCardGateway" },
                gc: { x: 310, y: 116, w: 150, h: 44, label: "GiftCardGateway" },
            };
            return sceneFrames(540, 190, N, [{ a: "cc", b: "ch", dash: true }, { a: "cc", b: "rf", dash: true }, { a: "gc", b: "ch", dash: true }], [
                [{ n: { ch: "n-act", rf: "n-act" } }, "Split fat contract into minimal role protocols: <code>Chargeable</code> and <code>Refundable</code>."],
                [{ n: { cc: "n-act", ch: "n-done", rf: "n-done" }, e: { "cc>ch": "e-done", "cc>rf": "e-done" } }, "<code>CreditCardGateway</code> implements BOTH capabilities."],
                [{ n: { gc: "n-done", ch: "n-done" }, e: { "gc>ch": "e-done" } }, "<code>GiftCardGateway</code> implements ONLY <code>Chargeable</code> — zero fake stubs!"],
                [{ n: { ch: "n-done", rf: "n-done", cc: "n-done", gc: "n-done" }, e: { "cc>ch": "e-done", "cc>rf": "e-done", "gc>ch": "e-done" } }, "<b>Conclusion.</b> <code>process_refund(gateway: Refundable)</code> makes passing a GiftCard impossible by contract."],
            ]);
        },
    };

    /* ---- 17. lld-api-error-design ---- */
    VIZ["lld-api-error-design"] = {
        title: "API Error Strategy: Define Out of Existence vs Typed Result vs Fail-Fast",
        legend: [["lg-act", "routing"], ["lg-done", "clean contract"], ["lg-out", "fail-fast bug"]],
        build() {
            const N = {
                in: { x: 16, y: 74, w: 120, h: 46, label: "Edge Input" },
                noop: { x: 195, y: 16, w: 150, h: 42, label: "Natural Meaning?", sub: "e.g. delete(missing)" },
                res: { x: 195, y: 76, w: 150, h: 42, label: "Business Reject?", sub: "e.g. insufficient funds" },
                bug: { x: 195, y: 136, w: 150, h: 42, label: "Contract Bug?", sub: "e.g. amount <= 0" },
                out1: { x: 390, y: 16, w: 138, h: 42, label: "Idempotent No-Op" },
                out2: { x: 390, y: 76, w: 138, h: 42, label: "Typed Result(err)" },
                out3: { x: 390, y: 136, w: 138, h: 42, label: "Fail-Fast Raise" },
            };
            const E = [
                { a: "in", b: "noop" }, { a: "in", b: "res" }, { a: "in", b: "bug" },
                { a: "noop", b: "out1" }, { a: "res", b: "out2" }, { a: "bug", b: "out3" },
            ];
            return sceneFrames(545, 206, N, E, [
                [{ n: { in: "n-act", noop: "n-act", out1: "n-done" }, e: { "in>noop": "e-act", "noop>out1": "e-done" } }, "<b>Define out of existence:</b> <code>remove_tag(missing)</code> leaves the postcondition true — clean no-op."],
                [{ n: { in: "n-act", res: "n-act", out2: "n-done" }, e: { "in>res": "e-act", "res>out2": "e-done" } }, "<b>Expected domain outcome:</b> return structured <code>Result(ok=False, error='INSUFFICIENT_FUNDS')</code>."],
                [{ n: { in: "n-act", bug: "n-out", out3: "n-out" }, e: { "in>bug": "e-act", "bug>out3": "e-act" } }, "<b>Programmer bug:</b> negative price or null ID fails fast immediately instead of corrupting state."],
                [{ n: { in: "n-done", out1: "n-done", out2: "n-done", out3: "n-done" }, e: { "noop>out1": "e-done", "res>out2": "e-done", "bug>out3": "e-done" } }, "<b>Conclusion.</b> Matching each failure mode to the right API contract keeps callers linear and bug-free."],
            ]);
        },
    };

    /* ---- 18. q-api-transfer-redesign ---- */
    VIZ["q-api-transfer-redesign"] = {
        title: "Transfer API: Positional Primitives vs Named Contract & Result",
        legend: [["lg-act", "call"], ["lg-done", "clear contract"], ["lg-out", "ambiguous / bug"]],
        options: [
            { value: "clean", label: "Named TransferRequest + Result" },
            { value: "legacy", label: "Positional transfer(a, b, amt, flag)" },
        ],
        build(opt = "clean") {
            if (opt === "legacy") {
                return [
                    { stage: stackHTML(rowHTML("Call", [{ t: 'transfer("alice","bob",200,False)', c: "is-cmp" }])), note: "What does <code>False</code> mean? Dry run? Overdraft? Instant settle?" },
                    { stage: stackHTML(rowHTML("Return", [{ t: "None", c: "is-out" }]), rowHTML("Call 2", [{ t: 'transfer("alice","bob",-10,False) -> None', c: "is-out" }])), note: "Insufficient funds AND invalid negative amount both silently return <code>None</code>!" },
                    { stage: stackHTML(rowHTML("Swap Bug", [{ t: 'transfer("bob","alice",40)', c: "is-out" }])), note: "Two consecutive strings invite silent sender/receiver swaps." },
                    { stage: stackHTML(rowHTML("Verdict", [{ t: "Easy to Misuse", c: "is-out" }])), note: "<b>Conclusion.</b> Positional booleans and ambiguous <code>None</code> returns hide bugs." },
                ];
            }
            return [
                { stage: stackHTML(rowHTML("Request", [{ t: "from=alice" }, { t: "to=bob" }, { t: "cents=200", c: "is-act" }])), note: "Named fields eliminate argument-swap and boolean-trap bugs." },
                { stage: stackHTML(rowHTML("Check", [{ t: "balance 100 < 200", c: "is-cmp" }]), rowHTML("Result", [{ t: "ok=False, INSUFFICIENT_FUNDS", c: "is-done" }])), note: "Expected business rejection returns a structured, actionable <code>TransferResult</code>." },
                { stage: stackHTML(rowHTML("Request 2", [{ t: "from=alice, to=bob, cents=40", c: "is-act" }]), rowHTML("Result", [{ t: "ok=True, bal=60", c: "is-done" }])), note: "Valid transfer succeeds atomically: Alice <code>100 -&gt; 60</code>, Bob <code>50 -&gt; 90</code>." },
                { stage: stackHTML(rowHTML("Negative Amt", [{ t: "cents=-10 -> ValueError (fail-fast)", c: "is-out" }])), note: "<b>Conclusion.</b> Clear request contracts + typed results + fail-fast guards make APIs hard to misuse." },
            ];
        },
    };

    /* ---- 19. lld-hexagonal-core-shell ---- */
    VIZ["lld-hexagonal-core-shell"] = {
        title: "Hexagonal Architecture + Functional Core, Imperative Shell",
        legend: [["lg-act", "request flow"], ["lg-done", "pure core"]],
        build() {
            const N = {
                http: { x: 16, y: 74, w: 105, h: 46, label: "HTTP / CLI", sub: "Driving Adapter" },
                shell: { x: 160, y: 74, w: 120, h: 46, label: "App Service", sub: "Imperative Shell" },
                core: { x: 325, y: 20, w: 185, h: 48, label: "Functional Core", sub: "pure rules, 0 I/O" },
                port: { x: 325, y: 124, w: 185, h: 48, label: "Repo / Gateway", iface: true, sub: "Driven Ports" },
            };
            const E = [
                { a: "http", b: "shell", label: "cmd" },
                { a: "shell", b: "core", label: "pure data" },
                { a: "shell", b: "port", label: "load / save" },
            ];
            return sceneFrames(536, 200, N, E, [
                [{ n: { http: "n-act", shell: "n-act" }, e: { "http>shell": "e-act" } }, "Driving Adapter translates HTTP/CLI input and calls the Imperative Shell."],
                [{ n: { shell: "n-act", port: "n-act" }, e: { "shell>port": "e-act" } }, "Imperative Shell loads current state from the Driven Repository Port."],
                [{ n: { shell: "n-idle", core: "n-done" }, e: { "shell>core": "e-done" } }, "Pure Functional Core computes <code>RefundDecision</code> with zero database, network, or clock coupling."],
                [{ n: { http: "n-done", shell: "n-done", core: "n-done", port: "n-done" }, e: { "shell>port": "e-done", "shell>core": "e-done" } }, "<b>Conclusion.</b> Dependencies point inward; swapping SQL for an in-memory Fake touches zero core code."],
            ]);
        },
    };

    /* ---- 20. q-hexagonal-library-repo ---- */
    VIZ["q-hexagonal-library-repo"] = {
        title: "Library Service: Embedded Dicts vs Driven BookRepository Port",
        legend: [["lg-act", "active layer"], ["lg-done", "clean boundary"], ["lg-out", "tangled indexes"]],
        options: [
            { value: "hex", label: "Domain + BookRepository Port" },
            { value: "coupled", label: "Coupled Service Maps" },
        ],
        build(opt = "hex") {
            if (opt === "coupled") {
                return [
                    { stage: stackHTML(rowHTML("CoupledLibrary", [{ t: "books{}", c: "is-out" }, { t: "by_author{}", c: "is-out" }, { t: "borrow() logic", c: "is-out" }])), note: "Secondary hash indexes and lending business rules live in the exact same class." },
                    { stage: stackHTML(rowHTML("Add Delete", [{ t: "forgot by_author cleanup!", c: "is-out" }])), note: "One missed map update silently leaves ghost books in author search." },
                    { stage: stackHTML(rowHTML("Migrate to SQL", [{ t: "rewrite entire LendingService", c: "is-out" }])), note: "Switching from in-memory dicts to Postgres breaks all business methods." },
                    { stage: stackHTML(rowHTML("Verdict", [{ t: "Tight Storage Coupling", c: "is-out" }])), note: "<b>Conclusion.</b> Never tangle secondary storage indexes inside domain/service rules." },
                ];
            }
            const N = {
                svc: { x: 18, y: 72, w: 135, h: 46, label: "LendingService" },
                book: { x: 205, y: 20, w: 135, h: 46, label: "Book (Domain)", sub: "checkout() guard" },
                repo: { x: 205, y: 122, w: 145, h: 46, label: "BookRepository", iface: true },
                mem: { x: 398, y: 122, w: 130, h: 46, label: "InMemoryRepo", sub: "hides 2 indexes" },
            };
            return sceneFrames(545, 198, N, [{ a: "svc", b: "book" }, { a: "svc", b: "repo" }, { a: "mem", b: "repo", dash: true }], [
                [{ n: { svc: "n-act", repo: "n-act", mem: "n-act" }, e: { "svc>repo": "e-act", "mem>repo": "e-act" } }, "<code>LendingService</code> fetches <code>Book('111')</code> via the <code>BookRepository</code> port."],
                [{ n: { book: "n-act" }, e: { "svc>book": "e-act" } }, "<code>Book.checkout()</code> enforces the single-borrower invariant cleanly inside the domain."],
                [{ n: { repo: "n-done", mem: "n-done" }, e: { "svc>repo": "e-done" } }, "<code>InMemoryRepo.save(book)</code> keeps <code>_by_isbn</code> and <code>_by_author</code> synchronized in one place."],
                [{ n: { svc: "n-done", book: "n-done", repo: "n-done", mem: "n-done" }, e: { "svc>book": "e-done", "svc>repo": "e-done" } }, "<b>Conclusion.</b> Swapping to Postgres implements one new adapter with zero domain edits."],
            ]);
        },
    };

    /* ---- 21. lld-pattern-selection ---- */
    VIZ["lld-pattern-selection"] = {
        title: "Pragmatic Pattern Selection: Match Pattern to Real Variation",
        legend: [["lg-act", "variation seam"], ["lg-done", "chosen pattern"]],
        build() {
            return [
                { stage: stackHTML(rowHTML("No variation yet", [{ t: "Plain function / class (YAGNI)", c: "is-done" }])), note: "Rule #1: Do not introduce a pattern before a concrete axis of variation exists." },
                { stage: stackHTML(rowHTML("Algorithm varies", [{ t: "Pricing / Matching / Eviction", c: "is-act" }, { t: "-> Strategy", c: "is-done" }])), note: "When policy math varies independently, inject a Strategy function or interface." },
                { stage: stackHTML(rowHTML("Lifecycle varies", [{ t: "Vending / Order / Breaker", c: "is-act" }, { t: "-> State FSM", c: "is-done" }])), note: "When behavior and legal transitions change by phase, model explicit States." },
                { stage: stackHTML(rowHTML("Side effects / Undo", [{ t: "1->N alerts: Observer", c: "is-done" }, { t: "Undo/Replay: Command", c: "is-done" }])), note: "<b>Conclusion.</b> Six pragmatic patterns cover ~90% of real LLD seams without over-engineering." },
            ];
        },
    };

    /* ---- 22. q-strategy-registry ---- */
    VIZ["q-strategy-registry"] = {
        title: "Channel Dispatch: if/elif Ladder vs Strategy Registry",
        legend: [["lg-act", "dispatching"], ["lg-done", "OCP-open"], ["lg-out", "editing core"]],
        options: [
            { value: "reg", label: "Strategy Registry (OCP)" },
            { value: "if", label: "Hardcoded if/elif Ladder" },
        ],
        build(opt = "reg") {
            if (opt === "if") {
                return [
                    { stage: stackHTML(rowHTML("send_legacy()", [{ t: "if email", c: "is-cmp" }, { t: "elif sms", c: "is-cmp" }, { t: "elif slack", c: "is-cmp" }])), note: "Every channel's formatting rules are hardcoded inside one central function." },
                    { stage: stackHTML(rowHTML("Add Push", [{ t: "Edit core send_legacy()", c: "is-out" }, { t: "Re-test all 4 branches", c: "is-out" }])), note: "Core dispatcher must be reopened and modified for every new channel." },
                    { stage: stackHTML(rowHTML("Verdict", [{ t: "Violates Open/Closed", c: "is-out" }])), note: "Adding channels scales linearly in merge conflicts and regression risk." },
                    { stage: stackHTML(rowHTML("Summary", [{ t: "Closed to Extension", c: "is-out" }])), note: "<b>Conclusion.</b> Type-tag <code>if/elif</code> ladders concentrate churn in the core dispatcher." },
                ];
            }
            return [
                { stage: stackHTML(rowHTML("Registry", [{ t: "email -> fn" }, { t: "sms -> fn" }]), rowHTML("Register", [{ t: "register('push', fn)", c: "is-act" }])), note: "New <code>push</code> strategy registers at startup without modifying <code>NotificationDispatcher</code>." },
                { stage: stackHTML(rowHTML("Call", [{ t: "send('sms', '555', msg)", c: "is-act" }]), rowHTML("Lookup", [{ t: "O(1) dict hit -> sms fn", c: "is-done" }])), note: "Dispatches directly to SMS formatter in <code>O(1)</code>." },
                { stage: stackHTML(rowHTML("Call 2", [{ t: "send('push', 'dev-1', msg)", c: "is-act" }]), rowHTML("Output", [{ t: "PUSH(dev-1): Arriving now", c: "is-done" }])), note: "Push works immediately with zero edits to existing channels or dispatcher." },
                { stage: stackHTML(rowHTML("Result", [{ t: "Open for Extension, Closed for Modification", c: "is-done" }])), note: "<b>Conclusion.</b> A Strategy Registry turns growing conditional ladders into <code>O(1)</code> pluggable dispatch." },
            ];
        },
    };

    /* ---- 23. lld-vending-fsm ---- */
    VIZ["lld-vending-fsm"] = {
        title: "Vending Machine Finite State Machine & Atomic Change Guard",
        legend: [["lg-act", "current state"], ["lg-done", "committed"], ["lg-out", "rollback"]],
        build() {
            const N = {
                idle: { x: 24, y: 72, w: 120, h: 48, label: "IDLE" },
                pay: { x: 205, y: 72, w: 145, h: 48, label: "ACCEPTING_MONEY" },
                chk: { x: 405, y: 24, w: 125, h: 44, label: "Exact Change?", sub: "trial CoinBank" },
                disp: { x: 405, y: 122, w: 125, h: 44, label: "DISPENSE + RESET" },
            };
            const E = [
                { a: "idle", b: "pay", label: "select(A1)" },
                { a: "pay", b: "chk", label: "dispense()" },
                { a: "chk", b: "disp", label: "OK" },
                { a: "pay", b: "idle", label: "cancel()", off: 26 },
            ];
            return sceneFrames(548, 198, N, E, [
                [{ n: { idle: "n-act" } }, "Machine rests in <code>IDLE</code>; <code>insert_coin()</code> is rejected until an item is selected."],
                [{ n: { idle: "n-idle", pay: "n-act" }, e: { "idle>pay": "e-act" } }, "<code>select_item('A1')</code> checks stock &gt; 0 and enters <code>ACCEPTING_MONEY</code>."],
                [{ n: { pay: "n-idle", chk: "n-act" }, e: { "pay>chk": "e-act" } }, "On <code>dispense()</code>, trial-simulates exact change BEFORE mutating stock or coin counts."],
                [{ n: { disp: "n-done", idle: "n-done" }, e: { "chk>disp": "e-done" } }, "<b>Conclusion.</b> Validating change atomically first guarantees stock and coins can never go out of sync."],
            ]);
        },
    };

    /* ---- 24. q-vending-machine-flow ---- */
    VIZ["q-vending-machine-flow"] = {
        title: "Vending Purchase: Exact Change Success vs Atomic Rollback",
        legend: [["lg-act", "evaluating"], ["lg-done", "dispensed"], ["lg-out", "atomic refund"]],
        options: [
            { value: "atomic", label: "State Pattern + Atomic CoinBank" },
            { value: "simple", label: "Simple Integer Balance (No Coins)" },
        ],
        build(opt = "atomic") {
            if (opt === "simple") {
                return [
                    { stage: stackHTML(rowHTML("Item A1", [{ t: "price=65, qty=2" }]), rowHTML("Balance", [{ t: "50 + 25 = 75", c: "is-act" }])), note: "Simple integer tracker sums inserted cents without knowing coin denominations." },
                    { stage: stackHTML(rowHTML("Dispense", [{ t: "qty -> 1", c: "is-done" }, { t: "change = 10", c: "is-done" }])), note: "Computes <code>75 - 65 = 10</code> abstractly." },
                    { stage: stackHTML(rowHTML("Purchase 2", [{ t: "insert 100 -> needs 35c", c: "is-out" }]), rowHTML("Physical Bank", [{ t: "Only 50s & 25s left!", c: "is-out" }])), note: "Real machine cannot physically return 35c, yet simple code already decremented stock!" },
                    { stage: stackHTML(rowHTML("Verdict", [{ t: "Trapped Money / Bad Change", c: "is-out" }])), note: "<b>Conclusion.</b> Ignoring physical coin denominations breaks real vending invariants." },
                ];
            }
            return [
                { stage: stackHTML(rowHTML("State", [{ t: "ACCEPTING_MONEY (A1=65)", c: "is-act" }]), rowHTML("Bank", [{ t: "25x1" }, { t: "10x1" }]), rowHTML("Inserted", [{ t: "50" }, { t: "25" }])), note: "Purchase 1: paid <code>75</code> for <code>65</code> -> needs <code>10</code> change." },
                { stage: stackHTML(rowHTML("Trial Bank", [{ t: "50x1, 25x2, 10x0", c: "is-done" }]), rowHTML("Output", [{ t: "('Cola', [10], 'OK')", c: "is-done" }])), note: "Change <code>[10]</code> succeeds! Bank commits and stock drops <code>2 -&gt; 1</code>." },
                { stage: stackHTML(rowHTML("Purchase 2", [{ t: "Inserted: [100]", c: "is-cmp" }, { t: "Needs 35c change", c: "is-cmp" }]), rowHTML("Trial Bank", [{ t: "100x1, 50x1, 25x2 (0 tens/fives!)", c: "is-out" }])), note: "Trial change for 35c fails: <code>rem = 10 != 0</code>." },
                { stage: stackHTML(rowHTML("Rollback", [{ t: "Stock stays 1", c: "is-done" }, { t: "Full refund: [100]", c: "is-done" }, { t: "State -> IDLE", c: "is-done" }])), note: "<b>Conclusion.</b> Atomic trial bank preserves stock and refunds exact inserted coins on change failure." },
            ];
        },
    };

    /* ---- 25. lld-parking-lot-alloc ---- */
    VIZ["lld-parking-lot-alloc"] = {
        title: "Parking Lot Smallest-Fit Indexed Free Pools",
        legend: [["lg-act", "allocating"], ["lg-done", "assigned"], ["lg-out", "pool empty"]],
        build() {
            return [
                { stage: panesHTML([{ title: "SMALL pool", items: ["F1-S1"] }, { title: "MEDIUM pool", items: ["F1-M1"] }, { title: "LARGE pool", items: ["F1-L1"] }]), note: "Three separate min-heap free pools enable <code>O(log S)</code> lookup instead of scanning all spots." },
                { stage: panesHTML([{ title: "SMALL pool", items: ["F1-S1"] }, { title: "MEDIUM pool", items: [{ text: "F1-M1 -> CAR #1", cls: "is-act" }] }, { title: "LARGE pool", items: ["F1-L1"] }]), note: "<code>CAR #1</code> checks <code>[MEDIUM, LARGE]</code> in smallest-fit order and claims <code>F1-M1</code>." },
                { stage: panesHTML([{ title: "SMALL pool", items: ["F1-S1"] }, { title: "MEDIUM pool", items: [], empty: "empty" }, { title: "LARGE pool", items: [{ text: "F1-L1 -> CAR #2", cls: "is-act" }] }]), note: "<code>CAR #2</code> sees <code>MEDIUM</code> empty and gracefully overflows into <code>F1-L1</code>." },
                { stage: panesHTML([{ title: "SMALL pool", items: ["F1-S1"] }, { title: "MEDIUM pool", items: [], empty: "empty" }, { title: "LARGE pool", items: [{ text: "TRUCK rejected (full)", cls: "is-out" }] }]), note: "<b>Conclusion.</b> Per-size free heaps preserve scarce <code>LARGE</code> spots and run in <code>O(log S)</code>." },
            ];
        },
    };

    /* ---- 26. q-parking-lot-smallest-fit ---- */
    VIZ["q-parking-lot-smallest-fit"] = {
        title: "Parking CAR Then TRUCK: Linear Scan vs Smallest-Fit Pools",
        legend: [["lg-act", "matching"], ["lg-done", "parked"], ["lg-out", "wasted / rejected"]],
        options: [
            { value: "fit", label: "Smallest-Fit Pools (Optimal)" },
            { value: "linear", label: "Flat Linear Scan (Baseline)" },
        ],
        build(opt = "fit") {
            if (opt === "linear") {
                return [
                    { stage: stackHTML(rowHTML("Flat List", [{ t: "0: L1 (LARGE)", c: "is-act" }, { t: "1: M1 (MEDIUM)" }])), note: "<code>CAR</code> arrives; linear scan checks index 0 first: <code>L1</code> fits a car!" },
                    { stage: stackHTML(rowHTML("Flat List", [{ t: "0: L1 -> CAR", c: "is-out" }, { t: "1: M1 (free)" }])), note: "<code>CAR</code> wastes the only <code>LARGE</code> spot while <code>M1</code> sits empty." },
                    { stage: stackHTML(rowHTML("TRUCK arrives", [{ t: "L1 taken!", c: "is-out" }, { t: "M1 too small!", c: "is-out" }])), note: "<code>TRUCK</code> is turned away even though the lot could fit both vehicles!" },
                    { stage: stackHTML(rowHTML("Utilization", [{ t: "1/2 parked (50% waste)", c: "is-out" }])), note: "<b>Conclusion.</b> Unsorted linear scans are both <code>O(S)</code> slow and waste scarce large capacity." },
                ];
            }
            return [
                { stage: panesHTML([{ title: "MEDIUM heap", items: [{ text: "M1", cls: "is-act" }] }, { title: "LARGE heap", items: ["L1"] }]), note: "<code>CAR</code> queries <code>COMPAT['CAR'] = (MEDIUM, LARGE)</code> -> picks <code>M1</code> first." },
                { stage: panesHTML([{ title: "MEDIUM heap", items: [], empty: "0 free" }, { title: "LARGE heap", items: [{ text: "L1", cls: "is-act" }] }]), note: "<code>TRUCK</code> arrives -> <code>L1</code> is still free and assigned immediately!" },
                { stage: stackHTML(rowHTML("Clock = 3700s", [{ t: "unpark(T-1)", c: "is-act" }, { t: "ceil(3700/3600) = 2h", c: "is-cmp" }]), rowHTML("TieredPricing", [{ t: "500 + 1*300 = 800c", c: "is-done" }])), note: "Unparking releases <code>M1</code> back to the heap and delegates billing to <code>TieredHourlyPricing</code>." },
                { stage: stackHTML(rowHTML("Result", [{ t: "2/2 vehicles parked", c: "is-done" }, { t: "O(log S) alloc + decoupled pricing", c: "is-done" }])), note: "<b>Conclusion.</b> Smallest-fit pools maximize utilization while Strategy cleanly decouples billing." },
            ];
        },
    };

    /* ---- 27. lld-board-engine-o1 ---- */
    VIZ["lld-board-engine-o1"] = {
        title: "O(1) Incremental Row/Col/Diagonal Counters for N×N Board",
        legend: [["lg-act", "placed cell"], ["lg-done", "win counter == N"]],
        build() {
            const g1 = [["X", "", ""], ["", "", ""], ["", "", ""]];
            const g2 = [["X", "O", ""], ["", "X", ""], ["", "", ""]];
            const g3 = [["X", "O", "O"], ["", "X", ""], ["", "", "X"]];
            return [
                { stage: stackHTML(gridHTML(g1, { "0,0": "is-act" }), rowHTML("X counters", [{ t: "r0=1" }, { t: "c0=1" }, { t: "diag=1", c: "is-act" }])), note: "Move 1: <code>X</code> plays <code>(0,0)</code> — updates 3 counters in <code>O(1)</code>." },
                { stage: stackHTML(gridHTML(g2, { "1,1": "is-act" }), rowHTML("X counters", [{ t: "r1=1" }, { t: "c1=1" }, { t: "diag=2", c: "is-act" }])), note: "Move 3: <code>X</code> plays center <code>(1,1)</code> — <code>diag</code> increments to <code>2</code>." },
                { stage: stackHTML(gridHTML(g3, { "0,0": "is-done", "1,1": "is-done", "2,2": "is-done" }), rowHTML("X counters", [{ t: "r2=1" }, { t: "c2=1" }, { t: "diag=3 == N!", c: "is-done" }])), note: "Move 5: <code>X</code> plays <code>(2,2)</code> — <code>diag == 3</code> detects win in <code>O(1)</code>!" },
                { stage: stackHTML(gridHTML(g2, { "1,1": "is-act" }), rowHTML("undo()", [{ t: "pop (2,2)", c: "is-cmp" }, { t: "diag: 3 -> 2", c: "is-done" }])), note: "<b>Conclusion.</b> Incremental counters check wins and reverse on <code>undo()</code> in strict <code>O(1)</code> time." },
            ];
        },
    };

    /* ---- 28. q-board-win-strategies ---- */
    VIZ["q-board-win-strategies"] = {
        title: "Board Win Rules: O(1) Counters (K=N) vs O(K) Ray Scan (Arbitrary K)",
        legend: [["lg-act", "scanned / counted"], ["lg-done", "win streak"], ["lg-cmp", "origin cell"]],
        options: [
            { value: "ray", label: "O(K) Ray Scan (Connect-K)" },
            { value: "cnt", label: "O(1) Counters (N×N)" },
        ],
        build(opt = "ray") {
            if (opt === "cnt") {
                return [
                    { stage: stackHTML(rowHTML("Board 3×3", [{ t: "X at (0,0), (1,1), (2,2)", c: "is-done" }]), rowHTML("Counters", [{ t: "diag = 3", c: "is-done" }])), note: "When <code>K == N</code>, row/col/diag totals equal <code>N</code> if and only if every cell is occupied." },
                    { stage: stackHTML(rowHTML("Test K=3 on 5×5", [{ t: "X at (0,0), (0,2), (0,4)", c: "is-out" }]), rowHTML("r0 counter", [{ t: "3 (FALSE WIN!)", c: "is-out" }])), note: "On a 5×5 board with <code>K=3</code>, non-contiguous marks sum to 3 — counters fail!" },
                    { stage: stackHTML(rowHTML("Undo", [{ t: "O(1) decrement", c: "is-done" }])), note: "Counter strategy is ideal strictly when <code>K == N</code>." },
                    { stage: stackHTML(rowHTML("Rule", [{ t: "Use O(1) counters ONLY when K == N", c: "is-done" }])), note: "<b>Conclusion.</b> Swap to Ray Scan Strategy whenever <code>K &lt; N</code> requires contiguous streaks." },
                ];
            }
            const g = [
                ["", "", "", "", ""],
                ["", "X", "", "", ""],
                ["", "", "X", "", ""],
                ["", "", "", "X", ""],
                ["", "", "", "", ""],
            ];
            return [
                { stage: gridHTML(g, { "3,3": "is-head" }), note: "Last move at <code>(3,3)</code> on a 5×5 board with <code>K = 3</code>." },
                { stage: gridHTML(g, { "3,3": "is-head", "3,2": "is-cmp", "3,4": "is-cmp", "2,3": "is-cmp", "4,3": "is-cmp" }), note: "Horizontal and vertical rays from <code>(3,3)</code> stop immediately: streak = 1." },
                { stage: gridHTML(g, { "3,3": "is-done", "2,2": "is-done", "1,1": "is-done" }), note: "Main-diagonal ray <code>(-1,-1)</code> counts <code>(3,3) -&gt; (2,2) -&gt; (1,1)</code>: contiguous streak = <code>3 == K</code>!" },
                { stage: stackHTML(rowHTML("Origin check", [{ t: "grid[0][0] != 'X' -> False", c: "is-done" }]), rowHTML("Complexity", [{ t: "O(K) time, O(1) extra space", c: "is-done" }])), note: "<b>Conclusion.</b> Checking 4 axes outward from the last move generalizes cleanly to any <code>M×N</code> Connect-<code>K</code> game." },
            ];
        },
    };
});

window.COURSE_VIZ_PLUGINS.push((api) => {
    const {
        VIZ,
        cellsHTML,
        gridHTML,
        seqHTML,
        panesHTML,
        timelineHTML,
        scene,
        rowHTML,
        stackHTML,
    } = api;

    const sceneFrames = (W, H, nodes, edges, steps) =>
        steps.map(([st, note]) => ({ stage: scene(W, H, nodes, edges, st), note }));

    /* ---- 29. lld-goetz-safety-ladder ---- */
    VIZ["lld-goetz-safety-ladder"] = {
        title: "Brian Goetz Concurrency Safety Ladder",
        legend: [["lg-act", "evaluating tier"], ["lg-done", "safest default"]],
        build() {
            const tiers = (a) => stackHTML(
                rowHTML("Tier 1 (Best)", [{ t: "Immutability (0 locks, freely shared)", c: a === 0 ? "is-act" : a > 0 ? "is-done" : "" }]),
                rowHTML("Tier 2", [{ t: "Thread / Actor Confinement (1 owner)", c: a === 1 ? "is-act" : a > 1 ? "is-done" : "" }]),
                rowHTML("Tier 3", [{ t: "Explicit Guard Lock (1 lock per invariant)", c: a === 2 ? "is-act" : a > 2 ? "is-done" : "" }]),
                rowHTML("Tier 4 (Hardest)", [{ t: "Lock-Free CAS Atomics", c: a === 3 ? "is-act" : "" }])
            );
            return [
                { stage: tiers(0), note: "Start at Tier 1: immutable Value Objects (<code>Bounds(20, 40)</code>) need zero synchronization." },
                { stage: tiers(1), note: "Tier 2: if state mutates, confine it to one stack or single-threaded actor when possible." },
                { stage: tiers(2), note: "Tier 3: when threads must share mutable state, guard every variable in the same invariant with the SAME lock." },
                { stage: tiers(3), note: "<b>Conclusion.</b> Climb down the ladder only when profiling proves shared locks are a bottleneck." },
            ];
        },
    };

    /* ---- 30. q-range-compound-race ---- */
    VIZ["q-range-compound-race"] = {
        title: "Range Invariant (low <= high): Torn Race vs Atomic Lock Guard",
        legend: [["lg-act", "active op"], ["lg-done", "invariant holds"], ["lg-out", "broken invariant"]],
        options: [
            { value: "safe", label: "Single-Lock Compound Guard" },
            { value: "broken", label: "Separate Uncoordinated Checks" },
        ],
        build(opt = "safe") {
            const lanes = [{ x: 92, label: "Thread A" }, { x: 270, label: "Range(0, 10)" }, { x: 448, label: "Thread B" }];
            if (opt === "broken") {
                return [
                    { stage: seqHTML(540, 200, lanes, [{ from: 0, to: 1, y: 98, text: "read high=10 (8<=10 OK)", state: "e-act" }]), note: "Thread A wants <code>set_low(8)</code>; checks against current <code>high=10</code> -> passes!" },
                    { stage: seqHTML(540, 200, lanes, [{ from: 0, to: 1, y: 98, text: "read high=10", state: "e-idle" }, { from: 2, to: 1, y: 126, text: "read low=0 (4>=0 OK)", state: "e-act" }]), note: "Thread B wants <code>set_high(4)</code>; checks against stale <code>low=0</code> -> ALSO passes!" },
                    { stage: seqHTML(540, 200, [{ ...lanes[0] }, { ...lanes[1], state: "n-out", label: "Range(8, 4)!!" }, { ...lanes[2] }], [{ from: 0, to: 1, y: 152, text: "low = 8", state: "e-act" }, { from: 2, to: 1, y: 178, text: "high = 4", state: "e-act" }]), note: "Both writes land and produce impossible state <code>low=8 &gt; high=4</code>!" },
                    { stage: stackHTML(rowHTML("Broken", [{ t: "low=8, high=4 -> low <= high is FALSE!", c: "is-out" }])), note: "<b>Conclusion.</b> Guarding single setters separately cannot protect a multi-field invariant." },
                ];
            }
            return [
                { stage: seqHTML(540, 200, lanes, [{ from: 0, to: 1, y: 98, text: "lock + set_low(8) -> OK", state: "e-done" }]), note: "Thread A acquires the single invariant lock, verifies <code>8 &lt;= 10</code>, writes <code>low=8</code>, releases." },
                { stage: seqHTML(540, 200, [{ ...lanes[0] }, { ...lanes[1], state: "n-act", label: "Range(8, 10)" }, { ...lanes[2] }], [{ from: 2, to: 1, y: 136, text: "lock + check 4 >= 8 -> FAIL", state: "e-act" }]), note: "Thread B enters the same lock, observes updated <code>low=8</code>, and cleanly rejects <code>high=4</code>." },
                { stage: stackHTML(rowHTML("Snapshot", [{ t: "(8, 10)", c: "is-done" }, { t: "8 <= 10 TRUE", c: "is-done" }])), note: "<code>snapshot()</code> returns an immutable tuple <code>(8, 10)</code>." },
                { stage: stackHTML(rowHTML("Guarantee", [{ t: "Compound invariant preserved atomically", c: "is-done" }])), note: "<b>Conclusion.</b> Every variable participating in an invariant must share the exact same guard lock." },
            ];
        },
    };

    /* ---- 31. lld-lock-striping ---- */
    VIZ["lld-lock-striping"] = {
        title: "Coarse Global Mutex vs Striped Bucket Locks (16 Stripes)",
        legend: [["lg-act", "running in parallel"], ["lg-out", "blocked waiting"], ["lg-done", "completed"]],
        build() {
            return [
                { stage: stackHTML(rowHTML("Global Lock", [{ t: "T1: inc('hits') [RUN]", c: "is-act" }, { t: "T2: inc('misses') [WAIT]", c: "is-out" }, { t: "T3: inc('err') [WAIT]", c: "is-out" }])), note: "With 1 global lock, 3 threads touching 3 completely unrelated keys serialize one by one." },
                { stage: panesHTML([{ title: "Stripe 0 (Lock 0)", items: [{ text: "T1: inc('hits')", cls: "is-act" }] }, { title: "Stripe 1 (Lock 1)", items: [{ text: "T2: inc('misses')", cls: "is-act" }] }, { title: "Stripe 2 (Lock 2)", items: [{ text: "T3: inc('err')", cls: "is-act" }] }]), note: "With Striped Locks (<code>hash(key) % M</code>), all 3 threads run simultaneously on separate stripes!" },
                { stage: panesHTML([{ title: "Stripe 0", items: [{ text: "hits: 2", cls: "is-done" }] }, { title: "Stripe 1", items: [{ text: "misses: 1", cls: "is-done" }] }, { title: "Stripe 2", items: [{ text: "err: 0", cls: "is-done" }] }]), note: "Rare global <code>total_all()</code> acquires stripes in ascending index order <code>0 -&gt; 1 -&gt; 2</code> (deadlock-free)." },
                { stage: stackHTML(rowHTML("Throughput", [{ t: "Up to M× parallel writers", c: "is-done" }, { t: "O(M) fixed lock memory", c: "is-done" }])), note: "<b>Conclusion.</b> Lock striping delivers multi-core scalability without allocating one lock per key." },
            ];
        },
    };

    /* ---- 32. q-bounded-blocking-queue ---- */
    VIZ["q-bounded-blocking-queue"] = {
        title: "BoundedBlockingQueue: Condition Variable Producer-Consumer Flow",
        legend: [["lg-act", "active op"], ["lg-cmp", "parked on Condition"], ["lg-done", "delivered"]],
        options: [
            { value: "cond", label: "Condition Variables (0% Idle CPU)" },
            { value: "poll", label: "Busy-Wait Polling" },
        ],
        build(opt = "cond") {
            if (opt === "poll") {
                return [
                    { stage: stackHTML(rowHTML("Queue (cap=2)", [{ t: "A" }, { t: "B" }]), rowHTML("Producer", [{ t: "try_put('C') -> False (spin!)", c: "is-out" }])), note: "Queue is full; polling producer loops continuously burning 100% CPU." },
                    { stage: stackHTML(rowHTML("CPU Impact", [{ t: "Starves consumer thread!", c: "is-out" }])), note: "Spinning burns the exact core the consumer needs to drain the queue." },
                    { stage: stackHTML(rowHTML("Alternative", [{ t: "sleep(10ms) adds artificial latency", c: "is-cmp" }])), note: "Hardcoded sleeps either waste latency or still waste CPU." },
                    { stage: stackHTML(rowHTML("Verdict", [{ t: "Use Condition Variables instead", c: "is-out" }])), note: "<b>Conclusion.</b> Never busy-wait on bounded queues; sleep on a Condition until signaled." },
                ];
            }
            return [
                { stage: panesHTML([{ title: "Queue (cap=2)", items: [{ text: "J1", cls: "is-done" }, { text: "J2", cls: "is-done" }] }, { title: "not_full waiters", items: [], empty: "none" }]), note: "Producer puts <code>J1</code> and <code>J2</code>; queue reaches full capacity <code>2</code>." },
                { stage: panesHTML([{ title: "Queue (cap=2)", items: ["J1", "J2"] }, { title: "not_full waiters", items: [{ text: "Producer(J3) SLEEPING", cls: "is-cmp" }] }]), note: "Producer calls <code>put('J3')</code>: <code>while len == cap: not_full.wait()</code> parks thread with 0% CPU." },
                { stage: panesHTML([{ title: "Queue (cap=2)", items: ["J2", { text: "J3 (woken!)", cls: "is-act" }] }, { title: "Consumer", items: [{ text: "got J1 -> notify(not_full)", cls: "is-done" }] }]), note: "Consumer pops <code>J1</code> and calls <code>not_full.notify()</code>; Producer wakes, re-checks <code>while</code>, appends <code>J3</code>!" },
                { stage: panesHTML([{ title: "Queue", items: [], empty: "drained" }, { title: "Delivered", items: [{ text: "J1", cls: "is-done" }, { text: "J2", cls: "is-done" }, { text: "J3", cls: "is-done" }] }]), note: "<b>Conclusion.</b> Condition variables provide instant wakeup, zero idle CPU, and built-in backpressure." },
            ];
        },
    };

    /* ---- 33. lld-occ-vs-pessimistic ---- */
    VIZ["lld-occ-vs-pessimistic"] = {
        title: "Optimistic Concurrency (Versioned CAS) on Stock = 5, v = 1",
        legend: [["lg-act", "CAS check"], ["lg-done", "committed"], ["lg-out", "version conflict"]],
        build() {
            const lanes = [{ x: 92, label: "Writer A" }, { x: 270, label: "Inventory (s=5, v=1)" }, { x: 448, label: "Writer B" }];
            return [
                { stage: seqHTML(540, 200, lanes, [{ from: 0, to: 1, y: 98, text: "read() -> (5, v=1)", state: "e-act" }, { from: 2, to: 1, y: 124, text: "read() -> (5, v=1)", state: "e-act" }]), note: "Both writers read <code>(stock=5, v=1)</code> concurrently with zero read locks." },
                { stage: seqHTML(540, 200, [{ ...lanes[0] }, { ...lanes[1], state: "n-done", label: "Inventory (s=3, v=2)" }, { ...lanes[2] }], [{ from: 0, to: 1, y: 148, text: "commit(qty=2, exp_v=1) -> OK", state: "e-done" }]), note: "Writer A commits first: <code>v==1</code> matches -> stock becomes <code>3</code>, version increments to <code>2</code>." },
                { stage: seqHTML(540, 200, [{ ...lanes[0] }, { ...lanes[1], state: "n-act", label: "Inventory (s=3, v=2)" }, { ...lanes[2], state: "n-out" }], [{ from: 2, to: 1, y: 176, text: "commit(qty=2, exp_v=1) -> CONFLICT!", state: "e-act" }]), note: "Writer B tries <code>exp_v=1</code>, sees <code>v=2</code> -> raises <code>VersionConflictError</code> (zero lost update!)." },
                { stage: stackHTML(rowHTML("Retry", [{ t: "Writer B re-reads (3, v=2) -> commits (1, v=3)", c: "is-done" }])), note: "<b>Conclusion.</b> Optimistic versioning prevents lost updates without holding locks during think-time or I/O." },
            ];
        },
    };

    /* ---- 34. q-idempotent-charge ---- */
    VIZ["q-idempotent-charge"] = {
        title: "Payment Retries: Double-Charge Bug vs Idempotency Key Store",
        legend: [["lg-act", "incoming request"], ["lg-done", "safe replay"], ["lg-out", "double-charge / mismatch"]],
        options: [
            { value: "idem", label: "Idempotency Key + Fingerprint" },
            { value: "naive", label: "Non-Idempotent Charge" },
        ],
        build(opt = "idem") {
            if (opt === "naive") {
                return [
                    { stage: stackHTML(rowHTML("Balance", [{ t: "u1 = 1000" }]), rowHTML("Req 1", [{ t: "charge(u1, 300) -> TX-1", c: "is-act" }])), note: "First charge deducts 300 (balance = 700), but HTTP response times out!" },
                    { stage: stackHTML(rowHTML("Retry", [{ t: "charge(u1, 300) -> TX-2", c: "is-out" }]), rowHTML("Balance", [{ t: "u1 = 400 (CHARGED TWICE!)", c: "is-out" }])), note: "Client retries the exact same purchase and gets billed 600!" },
                    { stage: stackHTML(rowHTML("Damage", [{ t: "2 transactions for 1 order", c: "is-out" }])), note: "Without an idempotency key, network retries corrupt financial balances." },
                    { stage: stackHTML(rowHTML("Verdict", [{ t: "Unsafe on Retries", c: "is-out" }])), note: "<b>Conclusion.</b> Mutating payment endpoints must always enforce idempotency keys." },
                ];
            }
            return [
                { stage: stackHTML(rowHTML("Req 1", [{ t: "key=K-42, u1, 300", c: "is-act" }]), rowHTML("Idem Store", [{ t: "K-42 -> (u1:300, TX-1, bal=700)", c: "is-done" }])), note: "First call deducts 300 and saves <code>(fingerprint, receipt)</code> atomically." },
                { stage: stackHTML(rowHTML("Retry", [{ t: "key=K-42, u1, 300", c: "is-act" }]), rowHTML("Lookup", [{ t: "HIT + fingerprint matches -> replay TX-1", c: "is-done" }])), note: "Network retry returns exact saved <code>TX-1</code> without touching balance (still <code>700</code>!)." },
                { stage: stackHTML(rowHTML("Misuse", [{ t: "key=K-42, u1, 500", c: "is-out" }]), rowHTML("Fingerprint", [{ t: "(u1,500) != (u1,300) -> REJECT!", c: "is-out" }])), note: "Reusing <code>K-42</code> with a different amount fails loudly instead of silently returning the wrong receipt." },
                { stage: stackHTML(rowHTML("Result", [{ t: "Balance = 700 (exactly once)", c: "is-done" }])), note: "<b>Conclusion.</b> Idempotency keys + payload fingerprinting give exactly-once financial effects across retries." },
            ];
        },
    };

    /* ---- 35. lld-deadlock-ordering ---- */
    VIZ["lld-deadlock-ordering"] = {
        title: "Breaking Circular Wait via Canonical Lock Ordering (A < B)",
        legend: [["lg-act", "lock acquired"], ["lg-done", "deadlock-free"], ["lg-out", "deadlock cycle"]],
        options: [
            { value: "ordered", label: "Canonical Order (min -> max)" },
            { value: "deadlock", label: "Unsorted Order (Deadlock!)" },
        ],
        build(opt = "ordered") {
            const N = {
                t1: { x: 24, y: 24, w: 155, h: 42, label: "T1: transfer(A -> B)" },
                t2: { x: 24, y: 120, w: 155, h: 42, label: "T2: transfer(B -> A)" },
                la: { x: 355, y: 24, w: 145, h: 42, label: "Lock(A)" },
                lb: { x: 355, y: 120, w: 145, h: 42, label: "Lock(B)" },
            };
            if (opt === "deadlock") {
                return sceneFrames(530, 190, N, [
                    { a: "t1", b: "la", label: "holds A" }, { a: "t2", b: "lb", label: "holds B" },
                    { a: "t1", b: "lb", label: "waits B", dash: true }, { a: "t2", b: "la", label: "waits A", dash: true },
                ], [
                    [{ n: { t1: "n-act", la: "n-act", t2: "n-act", lb: "n-act" }, e: { "t1>la": "e-act", "t2>lb": "e-act", "t1>lb": "hide", "t2>la": "hide" } }, "T1 locks <code>A</code>; concurrently T2 locks <code>B</code>."],
                    [{ n: { t1: "n-out", t2: "n-out", la: "n-out", lb: "n-out" }, e: { "t1>la": "e-act", "t2>lb": "e-act", "t1>lb": "e-act", "t2>la": "e-act" } }, "T1 waits for <code>B</code> (held by T2) while T2 waits for <code>A</code> (held by T1) — CIRCULAR WAIT!"],
                    [{ n: { t1: "n-out", t2: "n-out", la: "n-out", lb: "n-out" } }, "Both threads freeze permanently; no timeout recovers unless killed."],
                    [{ n: { t1: "n-out", t2: "n-out" } }, "<b>Conclusion.</b> Acquiring multiple locks in arbitrary caller order guarantees eventual deadlock."],
                ]);
            }
            return sceneFrames(530, 190, N, [
                { a: "t1", b: "la", label: "1st: A" }, { a: "t1", b: "lb", label: "2nd: B" },
                { a: "t2", b: "la", label: "1st: A", off: 12 }, { a: "t2", b: "lb", label: "2nd: B" },
            ], [
                [{ n: { t1: "n-act", la: "n-act" }, e: { "t1>la": "e-act", "t1>lb": "hide", "t2>la": "hide", "t2>lb": "hide" } }, "Both threads sort <code>(A, B)</code> ascending so BOTH request <code>Lock(A)</code> first!"],
                [{ n: { t1: "n-act", la: "n-act", lb: "n-act", t2: "n-cmp" }, e: { "t1>la": "e-act", "t1>lb": "e-act", "t2>la": "e-idle", "t2>lb": "hide" } }, "T1 acquires <code>A</code> then <code>B</code> cleanly while T2 waits on <code>A</code> (holding zero locks!)."],
                [{ n: { t1: "n-done", t2: "n-act", la: "n-act", lb: "n-act" }, e: { "t2>la": "e-act", "t2>lb": "e-act", "t1>la": "hide", "t1>lb": "hide" } }, "T1 releases <code>B</code> and <code>A</code>; T2 acquires <code>A</code> then <code>B</code> and finishes cleanly!"],
                [{ n: { t1: "n-done", t2: "n-done", la: "n-done", lb: "n-done" } }, "<b>Conclusion.</b> Total lock ordering breaks Circular Wait mathematically with zero global bottleneck."],
            ]);
        },
    };

    /* ---- 36. q-seat-canonical-lock ---- */
    VIZ["q-seat-canonical-lock"] = {
        title: "Multi-Seat Hold: Canonical Lock Order + Bounded Admission Gate",
        legend: [["lg-act", "sorted locks"], ["lg-done", "held / safe"], ["lg-out", "conflict / shed"]],
        options: [
            { value: "safe", label: "Canonical Order + Admission Cap" },
            { value: "unsorted", label: "Unsorted Multi-Lock" },
        ],
        build(opt = "safe") {
            if (opt === "unsorted") {
                return [
                    { stage: stackHTML(rowHTML("User 1", [{ t: "lock(A1) -> wait(B2)", c: "is-out" }]), rowHTML("User 2", [{ t: "lock(B2) -> wait(A1)", c: "is-out" }])), note: "Opposite input arrays create a circular wait cycle instantly." },
                    { stage: stackHTML(rowHTML("Spike", [{ t: "10,000 threads queued -> OOM", c: "is-out" }])), note: "Unbounded admission lets traffic spikes exhaust threads and RAM." },
                    { stage: stackHTML(rowHTML("Risk", [{ t: "Deadlock + Cascading Crash", c: "is-out" }])), note: "Both correctness and availability collapse under load." },
                    { stage: stackHTML(rowHTML("Verdict", [{ t: "Always sort IDs & cap admission", c: "is-out" }])), note: "<b>Conclusion.</b> Sort multi-resource keys canonically and bound concurrent admissions." },
                ];
            }
            return [
                { stage: stackHTML(rowHTML("Admission", [{ t: "Semaphore(2): 1/2 OK", c: "is-done" }]), rowHTML("Alice ['B2','A1']", [{ t: "sorted -> ['A1','B2']", c: "is-act" }])), note: "Alice's input is deduplicated and sorted canonically before locking." },
                { stage: stackHTML(rowHTML("Seats Held", [{ t: "A1: Alice", c: "is-done" }, { t: "B2: Alice", c: "is-done" }]), rowHTML("Bob ['A1','A2']", [{ t: "sees A1 taken -> SEAT_CONFLICT", c: "is-out" }])), note: "Bob checks <code>A1</code> under sorted locks, rejects atomically without holding <code>A2</code>." },
                { stage: stackHTML(rowHTML("Carol ['B1','A2']", [{ t: "sorted -> ['A2','B1']", c: "is-act" }, { t: "BOTH FREE -> HELD!", c: "is-done" }])), note: "Carol's non-overlapping group succeeds cleanly." },
                { stage: stackHTML(rowHTML("Overload Test", [{ t: "3rd concurrent req -> OVERLOADED (fail fast)", c: "is-cmp" }])), note: "<b>Conclusion.</b> Sorted locks eliminate deadlocks while bounded semaphores shed excess load gracefully." },
            ];
        },
    };

    /* ---- 37. lld-circuit-breaker-fsm ---- */
    VIZ["lld-circuit-breaker-fsm"] = {
        title: "Circuit Breaker State Machine (CLOSED -> OPEN -> HALF_OPEN)",
        legend: [["lg-act", "active state"], ["lg-done", "healthy"], ["lg-out", "tripped OPEN"]],
        build() {
            const N = {
                cl: { x: 24, y: 74, w: 125, h: 48, label: "CLOSED", sub: "failures < 2" },
                op: { x: 210, y: 74, w: 130, h: 48, label: "OPEN", sub: "fail-fast (0 calls)" },
                ho: { x: 400, y: 74, w: 125, h: 48, label: "HALF_OPEN", sub: "1 probe call" },
            };
            const E = [
                { a: "cl", b: "op", label: "fails >= 2" },
                { a: "op", b: "ho", label: "cooldown elapsed" },
                { a: "ho", b: "cl", label: "probe OK", off: 30 },
                { a: "ho", b: "op", label: "probe fail", off: -22 },
            ];
            return sceneFrames(545, 195, N, E, [
                [{ n: { cl: "n-done" } }, "Starts <code>CLOSED</code>: requests pass through to the downstream payment port."],
                [{ n: { cl: "n-idle", op: "n-out" }, e: { "cl>op": "e-act" } }, "After 2 consecutive failures, breaker trips <code>OPEN</code> and records <code>opened_at = now</code>."],
                [{ n: { op: "n-idle", ho: "n-act" }, e: { "op>ho": "e-act" } }, "Once <code>now - opened_at &gt;= cooldown</code>, breaker enters <code>HALF_OPEN</code> to send 1 probe."],
                [{ n: { cl: "n-done", op: "n-idle", ho: "n-done" }, e: { "ho>cl": "e-done" } }, "<b>Conclusion.</b> Probe succeeds -&gt; resets to <code>CLOSED</code>; failure trips back to <code>OPEN</code> immediately."],
            ]);
        },
    };

    /* ---- 38. q-circuit-breaker-flow ---- */
    VIZ["q-circuit-breaker-flow"] = {
        title: "Downstream Outage: Blind Retries vs Clock-Injected Circuit Breaker",
        legend: [["lg-act", "request"], ["lg-done", "recovered"], ["lg-out", "short-circuit / storm"]],
        options: [
            { value: "cb", label: "Circuit Breaker Decorator" },
            { value: "blind", label: "Blind Retry Loop" },
        ],
        build(opt = "cb") {
            if (opt === "blind") {
                return [
                    { stage: stackHTML(rowHTML("Req 1", [{ t: "try 1: 503", c: "is-out" }, { t: "try 2: 503", c: "is-out" }, { t: "try 3: 503", c: "is-out" }])), note: "1 request sends 3 doomed calls into an overloaded downstream." },
                    { stage: stackHTML(rowHTML("Req 2", [{ t: "try 4: 503", c: "is-out" }, { t: "try 5: 503", c: "is-out" }, { t: "try 6: 503", c: "is-out" }])), note: "Total downstream hits = 6 for just 2 user calls — classic retry storm!" },
                    { stage: stackHTML(rowHTML("Impact", [{ t: "3× load amplification during outage", c: "is-out" }])), note: "Threads block waiting on timeouts until the caller crashes too." },
                    { stage: stackHTML(rowHTML("Verdict", [{ t: "Wrap retries inside a Circuit Breaker", c: "is-out" }])), note: "<b>Conclusion.</b> Blind retries amplify outages instead of containing blast radius." },
                ];
            }
            return [
                { stage: stackHTML(rowHTML("t=0", [{ t: "fail #1 -> CLOSED (1/2)", c: "is-cmp" }, { t: "fail #2 -> OPEN!", c: "is-out" }])), note: "Two failures hit threshold -> breaker trips <code>OPEN</code> at <code>t=0</code>." },
                { stage: stackHTML(rowHTML("t=10", [{ t: "call() -> CircuitOpenError (0 downstream hits!)", c: "is-out" }])), note: "During 30s cooldown, calls fail fast in microseconds without touching the struggling port." },
                { stage: stackHTML(rowHTML("t=35", [{ t: "35 >= 30 -> HALF_OPEN probe", c: "is-act" }, { t: "returns 200 OK!", c: "is-done" }])), note: "FakeClock advances to <code>t=35</code>; single probe succeeds." },
                { stage: stackHTML(rowHTML("State", [{ t: "CLOSED (failures=0)", c: "is-done" }])), note: "<b>Conclusion.</b> Circuit Breaker protects downstream recovery and heals deterministically." },
            ];
        },
    };

    /* ---- 39. lld-cache-lru-lfu ---- */
    VIZ["lld-cache-lru-lfu"] = {
        title: "O(1) LRU + Lazy TTL Cache Structure",
        legend: [["lg-act", "moved to MRU"], ["lg-done", "hit"], ["lg-out", "evicted / expired"]],
        build() {
            return [
                { stage: stackHTML(rowHTML("Order (LRU->MRU)", [{ t: "a:1 (exp=10)" }, { t: "b:2 (no ttl)" }]), rowHTML("Clock", [{ t: "now = 0" }])), note: "Inserted <code>a</code> then <code>b</code> (capacity = 2); <code>a</code> sits at LRU tail." },
                { stage: stackHTML(rowHTML("get('a')", [{ t: "b:2" }, { t: "a:1 (MRU!)", c: "is-act" }])), note: "Accessing <code>a</code> promotes it to MRU in <code>O(1)</code>; <code>b</code> becomes LRU victim." },
                { stage: stackHTML(rowHTML("put('c', 3)", [{ t: "evict b!", c: "is-out" }, { t: "a:1" }, { t: "c:3 (MRU)", c: "is-done" }])), note: "At capacity, <code>b</code> is popped from LRU tail in <code>O(1)</code>." },
                { stage: stackHTML(rowHTML("now=12 -> get('a')", [{ t: "12 >= 10 EXPIRED -> None", c: "is-out" }, { t: "remaining: [c:3]", c: "is-done" }])), note: "<b>Conclusion.</b> HashMap + Doubly-Linked List gives <code>O(1)</code> LRU while lazy TTL guarantees fresh reads." },
            ];
        },
    };

    /* ---- 40. q-cache-lru-vs-lfu ---- */
    VIZ["q-cache-lru-vs-lfu"] = {
        title: "Pluggable Cache (cap=2): LRU vs O(1) LFU Eviction",
        legend: [["lg-act", "promoted"], ["lg-done", "kept"], ["lg-out", "evicted"]],
        options: [
            { value: "lfu", label: "O(1) LFU Policy (Scan-Resistant)" },
            { value: "lru", label: "O(1) LRU Policy (Recency)" },
        ],
        build(opt = "lfu") {
            if (opt === "lru") {
                return [
                    { stage: stackHTML(rowHTML("Order", [{ t: "k1:10" }, { t: "k2:20" }])), note: "Insert <code>k1</code>, then <code>k2</code> (capacity=2)." },
                    { stage: stackHTML(rowHTML("get('k1')", [{ t: "k2:20 (LRU)" }, { t: "k1:10 (MRU)", c: "is-act" }])), note: "<code>get('k1')</code> moves <code>k1</code> to MRU end." },
                    { stage: stackHTML(rowHTML("put('k3', 30)", [{ t: "evict k2", c: "is-out" }, { t: "k1:10", c: "is-done" }, { t: "k3:30", c: "is-done" }])), note: "<code>k2</code> is evicted as least-recently used." },
                    { stage: stackHTML(rowHTML("Trade-off", [{ t: "Best for temporal locality", c: "is-done" }])), note: "<b>Conclusion.</b> LRU is simple and fast, though a one-time scan can evict hot items." },
                ];
            }
            return [
                { stage: panesHTML([{ title: "freq=3", items: [{ text: "hot:1", cls: "is-done" }] }, { title: "freq=1 (min_freq)", items: [{ text: "cold:2 (recent!)", cls: "is-cmp" }] }]), note: "<code>hot</code> accessed 3× (freq=3); <code>cold</code> inserted more recently (freq=1)." },
                { stage: panesHTML([{ title: "put('new', 3)", items: [{ text: "Evict buckets[min_freq=1]", cls: "is-act" }] }, { title: "Victim", items: [{ text: "cold evicted!", cls: "is-out" }] }]), note: "Unlike LRU, LFU pops from <code>buckets[min_freq=1]</code> -> evicts <code>cold</code> and keeps <code>hot</code>!" },
                { stage: panesHTML([{ title: "freq=3", items: [{ text: "hot:1", cls: "is-done" }] }, { title: "freq=1 (min_freq)", items: [{ text: "new:3", cls: "is-done" }] }]), note: "<code>new</code> enters bucket 1 and resets <code>min_freq = 1</code> in <code>O(1)</code>." },
                { stage: stackHTML(rowHTML("Result", [{ t: "hot=1 (survived!)", c: "is-done" }, { t: "cold=None", c: "is-out" }, { t: "new=3", c: "is-done" }])), note: "<b>Conclusion.</b> Frequency buckets + <code>min_freq</code> achieve scan-resistant <code>O(1)</code> LFU behind the same policy interface." },
            ];
        },
    };

    /* ---- 41. lld-rate-limiter-algos ---- */
    VIZ["lld-rate-limiter-algos"] = {
        title: "Lazy Token Bucket (cap=2, rate=0.5/s, Monotonic Clock)",
        legend: [["lg-act", "request"], ["lg-done", "allowed"], ["lg-out", "throttled + retry_after"]],
        build() {
            return [
                { stage: stackHTML(rowHTML("t=0.0", [{ t: "tokens: 2.0 -> 1.0", c: "is-done" }]), rowHTML("Req 1", [{ t: "ALLOW (rem=1)", c: "is-done" }])), note: "Bucket starts full (2 tokens); Req 1 consumes 1 token immediately." },
                { stage: stackHTML(rowHTML("t=0.0", [{ t: "tokens: 1.0 -> 0.0", c: "is-done" }]), rowHTML("Req 2", [{ t: "ALLOW (rem=0)", c: "is-done" }])), note: "Burst Req 2 consumes the second token cleanly." },
                { stage: stackHTML(rowHTML("t=0.0", [{ t: "tokens: 0.0", c: "is-out" }]), rowHTML("Req 3", [{ t: "DENY (retry_after=2.0s)", c: "is-out" }])), note: "Bucket empty -> rejects and returns exact <code>retry_after = (1 - 0) / 0.5 = 2.0s</code>." },
                { stage: stackHTML(rowHTML("t=2.0", [{ t: "lazy refill: +2.0 * 0.5 = 1.0", c: "is-act" }]), rowHTML("Req 4", [{ t: "ALLOW (rem=0)", c: "is-done" }])), note: "<b>Conclusion.</b> Lazy monotonic refill runs in <code>O(1)</code> time & memory with zero background timers." },
            ];
        },
    };

    /* ---- 42. q-rate-limiter-compare ---- */
    VIZ["q-rate-limiter-compare"] = {
        title: "Rate Limiter Strategies: Token Bucket vs Sliding Window Log",
        legend: [["lg-act", "evaluating"], ["lg-done", "ALLOW"], ["lg-out", "DENY"]],
        options: [
            { value: "tb", label: "Token Bucket O(1) Space" },
            { value: "sw", label: "Sliding Window Log (Exact)" },
        ],
        build(opt = "tb") {
            const ticks = [{ at: 0, label: "0.0s" }, { at: 0.35, label: "0.4s" }, { at: 0.7, label: "0.9s" }, { at: 1, label: "1.2s" }];
            if (opt === "sw") {
                return [
                    { stage: timelineHTML(540, [{ label: "u1 log", marks: [{ at: 0, label: "OK", state: "n-done" }] }], ticks, 0), note: "<code>t=0.0</code>: log <code>[0.0]</code> (size 1 &lt;= 2) -> <code>ALLOW</code>." },
                    { stage: timelineHTML(540, [{ label: "u1 log", marks: [{ at: 0, label: "OK", state: "n-done" }, { at: 0.35, label: "OK", state: "n-done" }] }], ticks, 0.35), note: "<code>t=0.4</code>: log <code>[0.0, 0.4]</code> (size 2 &lt;= 2) -> <code>ALLOW</code>." },
                    { stage: timelineHTML(540, [{ label: "u1 log", marks: [{ at: 0, label: "OK", state: "n-done" }, { at: 0.35, label: "OK", state: "n-done" }, { at: 0.7, label: "NO", state: "n-out" }] }], ticks, 0.7), note: "<code>t=0.9</code>: cutoff <code>-0.1</code> evicts nothing; size 2 == limit -> <code>DENY</code>." },
                    { stage: timelineHTML(540, [{ label: "u1 log", marks: [{ at: 0.35, label: "OK", state: "n-done" }, { at: 0.88, label: "OK", state: "n-done" }] }], ticks, 0.88), note: "<b>Conclusion.</b> At <code>t=1.05</code>, <code>0.0</code> expires from deque -> <code>ALLOW</code> with 100% exact rolling window." },
                ];
            }
            return [
                { stage: timelineHTML(540, [{ label: "u1 bucket", marks: [{ at: 0, label: "OK", state: "n-done" }, { at: 0.08, label: "OK", state: "n-done" }] }], ticks, 0.08), note: "<code>t=0.0, 0.1</code>: two burst tokens consumed immediately -> <code>[True, True]</code>." },
                { stage: timelineHTML(540, [{ label: "u1 bucket", marks: [{ at: 0, label: "OK", state: "n-done" }, { at: 0.08, label: "OK", state: "n-done" }, { at: 0.18, label: "NO", state: "n-out" }] }], ticks, 0.18), note: "<code>t=0.2</code>: only <code>0.1</code> tokens refilled (&lt; 1.0) -> <code>DENY</code>." },
                { stage: timelineHTML(540, [{ label: "u1 bucket", marks: [{ at: 0, label: "OK", state: "n-done" }, { at: 0.08, label: "OK", state: "n-done" }, { at: 0.18, label: "NO", state: "n-out" }, { at: 1, label: "OK", state: "n-done" }] }], ticks, 1), note: "<code>t=1.2</code>: <code>+1.0</code> token refilled lazily -> <code>ALLOW</code>!" },
                { stage: stackHTML(rowHTML("Comparison", [{ t: "Token Bucket: O(1) RAM", c: "is-done" }, { t: "Sliding Log: O(limit) RAM", c: "is-cmp" }])), note: "<b>Conclusion.</b> Token Bucket gives <code>O(1)</code> memory per key with burst control; Sliding Log enforces strict exact windows." },
            ];
        },
    };

    /* ---- 43. lld-async-logger-pipeline ---- */
    VIZ["lld-async-logger-pipeline"] = {
        title: "Asynchronous Structured Logging Pipeline",
        legend: [["lg-act", "flowing record"], ["lg-done", "flushed"], ["lg-out", "filtered"]],
        build() {
            const N = {
                app: { x: 14, y: 74, w: 100, h: 46, label: "App Thread" },
                flt: { x: 148, y: 74, w: 100, h: 46, label: "LevelFilter", sub: "min=INFO" },
                buf: { x: 282, y: 74, w: 108, h: 46, label: "BoundedQueue" },
                s1: { x: 426, y: 24, w: 108, h: 42, label: "ConsoleSink", sub: "INFO+" },
                s2: { x: 426, y: 122, w: 108, h: 42, label: "AlertSink", sub: "ERROR+" },
            };
            const E = [
                { a: "app", b: "flt" }, { a: "flt", b: "buf" }, { a: "buf", b: "s1" }, { a: "buf", b: "s2" },
            ];
            return sceneFrames(548, 195, N, E, [
                [{ n: { app: "n-act", flt: "n-out" }, e: { "app>flt": "e-act" } }, "<code>DEBUG('trace')</code> dropped immediately at <code>LevelFilter</code> before formatting."],
                [{ n: { app: "n-act", flt: "n-done", buf: "n-act" }, e: { "app>flt": "e-done", "flt>buf": "e-act" } }, "<code>ERROR('disk full')</code> enqueues immutable <code>LogRecord</code> in microseconds — app thread returns immediately!"],
                [{ n: { buf: "n-idle", s1: "n-done", s2: "n-done" }, e: { "buf>s1": "e-done", "buf>s2": "e-done" } }, "Background flusher routes to both <code>ConsoleSink</code> and <code>AlertSink</code> with isolated error handling."],
                [{ n: { app: "n-done", flt: "n-done", buf: "n-done", s1: "n-done", s2: "n-done" } }, "<b>Conclusion.</b> Asynchronous buffering decouples request latency from slow disk/network sinks."],
            ]);
        },
    };

    /* ---- 44. q-async-logger-drop ---- */
    VIZ["q-async-logger-drop"] = {
        title: "Bounded Async Logger (cap=2): Error-Preserving Overload Policy",
        legend: [["lg-act", "incoming"], ["lg-done", "flushed"], ["lg-out", "dropped INFO"]],
        options: [
            { value: "async", label: "Priority-Aware Bounded Buffer" },
            { value: "sync", label: "Synchronous Direct Dispatch" },
        ],
        build(opt = "async") {
            if (opt === "sync") {
                return [
                    { stage: stackHTML(rowHTML("Caller Thread", [{ t: "log('INFO','boot') -> waits disk 15ms", c: "is-cmp" }])), note: "Synchronous logger writes directly to every sink on the hot request thread." },
                    { stage: stackHTML(rowHTML("Caller Thread", [{ t: "log('ERROR','boom') -> waits HTTP 200ms", c: "is-out" }])), note: "A slow remote log collector adds 200ms directly to API response latency!" },
                    { stage: stackHTML(rowHTML("Written", [{ t: "INFO:boot", c: "is-done" }, { t: "ERROR:boom", c: "is-done" }])), note: "Zero drops, but severe latency coupling." },
                    { stage: stackHTML(rowHTML("Verdict", [{ t: "Blocks hot path on slowest sink", c: "is-out" }])), note: "<b>Conclusion.</b> Use bounded async queues for latency-sensitive production services." },
                ];
            }
            return [
                { stage: stackHTML(rowHTML("Buffer (cap=2)", [{ t: "INFO:req-1" }, { t: "INFO:req-2" }]), rowHTML("dropped", [{ t: "0" }])), note: "First two <code>INFO</code> logs fill the bounded buffer." },
                { stage: stackHTML(rowHTML("Incoming", [{ t: "INFO:req-3 -> DROPPED", c: "is-out" }]), rowHTML("Buffer", [{ t: "INFO:req-1" }, { t: "INFO:req-2" }]), rowHTML("dropped", [{ t: "1", c: "is-out" }])), note: "Low-severity <code>INFO:req-3</code> drops cleanly when full — RAM stays strictly bounded." },
                { stage: stackHTML(rowHTML("Incoming", [{ t: "ERROR:db-err", c: "is-act" }]), rowHTML("Evict oldest INFO", [{ t: "drop req-1!", c: "is-out" }]), rowHTML("Buffer", [{ t: "INFO:req-2" }, { t: "ERROR:db-err", c: "is-done" }])), note: "Critical <code>ERROR:db-err</code> evicts oldest <code>INFO:req-1</code> so alerts survive log storms!" },
                { stage: stackHTML(rowHTML("flush()", [{ t: "INFO:req-2", c: "is-done" }, { t: "ERROR:db-err", c: "is-done" }]), rowHTML("dropped", [{ t: "2" }])), note: "<b>Conclusion.</b> Priority-aware bounded buffers prevent OOM while preserving critical <code>ERROR</code> visibility." },
            ];
        },
    };

    /* ---- 45. lld-task-scheduler-heap ---- */
    VIZ["lld-task-scheduler-heap"] = {
        title: "Min-Heap Task Scheduler with O(1) Lazy Tombstone Cancellation",
        legend: [["lg-act", "popped / due"], ["lg-done", "executed"], ["lg-out", "cancelled tombstone"]],
        build() {
            return [
                { stage: stackHTML(rowHTML("Min-Heap", [{ t: "(t=5, ping)", c: "is-act" }, { t: "(t=8, cancel-me)" }]), rowHTML("Clock", [{ t: "now = 0" }])), note: "Tasks ordered by earliest <code>run_at</code>; dispatcher sleeps until <code>t=5</code>." },
                { stage: stackHTML(rowHTML("h2.cancel()", [{ t: "(t=5, ping)" }, { t: "(t=8, CANCELLED)", c: "is-out" }])), note: "<code>h2.cancel()</code> flips a boolean flag in <code>O(1)</code> instead of scanning the heap!" },
                { stage: stackHTML(rowHTML("now=16 tick", [{ t: "run ping@5 -> reschedule@15", c: "is-done" }, { t: "skip cancelled@8", c: "is-out" }])), note: "Pop <code>ping@5</code> (reschedules <code>@15</code>), then discard cancelled tombstone <code>@8</code> in <code>O(1)</code>." },
                { stage: stackHTML(rowHTML("now=16 tick", [{ t: "run ping@15 -> reschedule@25", c: "is-done" }]), rowHTML("Output", [{ t: "['ping', 'ping']", c: "is-done" }])), note: "<b>Conclusion.</b> Min-heap + Condition wait + lazy tombstones deliver <code>O(log N)</code> scheduling and <code>O(1)</code> cancel." },
            ];
        },
    };

    /* ---- 46. q-scheduler-heap-recurrence ---- */
    VIZ["q-scheduler-heap-recurrence"] = {
        title: "Fixed-Rate vs Fixed-Delay Scheduling (period=10, duration=3)",
        legend: [["lg-act", "running (3s)"], ["lg-done", "scheduled tick"], ["lg-out", "skipped ghost"]],
        options: [
            { value: "heap", label: "Min-Heap: Rate vs Delay" },
            { value: "linear", label: "Linear Scan Poll O(N)" },
        ],
        build(opt = "heap") {
            if (opt === "linear") {
                return [
                    { stage: stackHTML(rowHTML("Unsorted List", [{ t: "t=10 B", c: "is-cmp" }, { t: "t=5 A", c: "is-act" }, { t: "t=20 C", c: "is-cmp" }])), note: "Even if 0 tasks are due, linear poll scans every registered task." },
                    { stage: stackHTML(rowHTML("run_due(12)", [{ t: "A (5<=12)", c: "is-done" }, { t: "B (10<=12)", c: "is-done" }, { t: "C (skip)", c: "is-ghost" }])), note: "Costs <code>O(N)</code> on every clock tick." },
                    { stage: stackHTML(rowHTML("At 100k jobs", [{ t: "100,000 checks per tick!", c: "is-out" }])), note: "Linear polling collapses under large schedules." },
                    { stage: stackHTML(rowHTML("Verdict", [{ t: "Use Min-Heap for O(log N) scheduling", c: "is-out" }])), note: "<b>Conclusion.</b> Min-heaps check only <code>heap[0]</code> in <code>O(1)</code> when nothing is due." },
                ];
            }
            const ticks = [{ at: 0, label: "t=0" }, { at: 0.5, label: "t=10" }, { at: 0.65, label: "t=13" }, { at: 1, label: "t=20" }];
            return [
                { stage: timelineHTML(540, [{ label: "fixed_rate", marks: [{ at: 0, width: 0.15, label: "0..3", state: "n-act" }] }, { label: "fixed_delay", marks: [{ at: 0, width: 0.15, label: "0..3", state: "n-act" }] }], ticks, 0), note: "Both jobs start at <code>t=0</code> and run for <code>duration=3</code>." },
                { stage: timelineHTML(540, [{ label: "fixed_rate", marks: [{ at: 0, width: 0.15, label: "0", state: "n-done" }, { at: 0.5, width: 0.15, label: "10", state: "n-act" }] }, { label: "fixed_delay", marks: [{ at: 0, width: 0.15, label: "0", state: "n-done" }] }], ticks, 0.5), note: "<code>fixed_rate</code> fires at <code>0 + 10 = 10</code> (steady cadence ignoring 3s runtime)." },
                { stage: timelineHTML(540, [{ label: "fixed_rate", marks: [{ at: 0, width: 0.15, label: "0", state: "n-done" }, { at: 0.5, width: 0.15, label: "10", state: "n-done" }] }, { label: "fixed_delay", marks: [{ at: 0, width: 0.15, label: "0", state: "n-done" }, { at: 0.65, width: 0.15, label: "13", state: "n-act" }] }], ticks, 0.65), note: "<code>fixed_delay</code> fires at <code>finish(3) + 10 = 13</code> (guarantees 10s gap after completion!)." },
                { stage: timelineHTML(540, [{ label: "fixed_rate", marks: [{ at: 0, width: 0.12, label: "0", state: "n-done" }, { at: 0.5, width: 0.12, label: "10", state: "n-done" }, { at: 0.92, width: 0.08, label: "20", state: "n-done" }] }, { label: "fixed_delay", marks: [{ at: 0, width: 0.12, label: "0", state: "n-done" }, { at: 0.65, width: 0.12, label: "13", state: "n-done" }] }], ticks, 1), note: "<b>Conclusion.</b> Fixed-rate preserves wall cadence; fixed-delay prevents slow jobs from overlapping." },
            ];
        },
    };

    /* ---- 47. lld-pubsub-offsets ---- */
    VIZ["lld-pubsub-offsets"] = {
        title: "Append-Only Topic Log with Independent Group Offsets & Replay",
        legend: [["lg-act", "reading cursor"], ["lg-done", "consumed"]],
        build() {
            const log = ["O1", "O2", "O3"];
            return [
                { stage: cellsHTML(log, {}, { 0: "email,bill" }), note: "Topic <code>orders</code> holds immutable append-only log <code>[0:O1, 1:O2, 2:O3]</code>." },
                { stage: cellsHTML(log, { 0: "is-done", 1: "is-done" }, { 2: "email", 0: "bill" }), note: "Group <code>email</code> polls 2 messages -> its offset advances to <code>2</code> while <code>billing</code> stays at <code>0</code>." },
                { stage: cellsHTML(log, { 0: "is-active" }, { 1: "bill", 2: "email" }), note: "Group <code>billing</code> reads <code>O1</code> at its own pace without slowing down <code>email</code> or publishers!" },
                { stage: cellsHTML(log, { 0: "is-active" }, { 0: "email(reset)", 1: "bill" }), note: "<b>Conclusion.</b> <code>reset_offset('email', 0)</code> replays history cleanly because the log is append-only." },
            ];
        },
    };

    /* ---- 48. q-pubsub-dlq-offsets ---- */
    VIZ["q-pubsub-dlq-offsets"] = {
        title: "Pub/Sub Poison Pill: Direct Push vs Offset Broker + DLQ",
        legend: [["lg-act", "processing"], ["lg-done", "delivered"], ["lg-out", "DLQ isolated"]],
        options: [
            { value: "dlq", label: "Offset Broker + Retries + DLQ" },
            { value: "push", label: "Direct Push Observer" },
        ],
        build(opt = "dlq") {
            if (opt === "push") {
                return [
                    { stage: stackHTML(rowHTML("Before Sub", [{ t: "publish('missed-before-sub') -> LOST!", c: "is-out" }])), note: "Events published before subscription vanish forever (no log)." },
                    { stage: stackHTML(rowHTML("Live Sub", [{ t: "publish('live-msg') -> delivered", c: "is-done" }])), note: "Only currently attached listeners see live messages." },
                    { stage: stackHTML(rowHTML("Error", [{ t: "Handler crash aborts loop!", c: "is-out" }])), note: "No retry budget, no DLQ, and no replay on restart." },
                    { stage: stackHTML(rowHTML("Verdict", [{ t: "Good for simple UI events, weak for pipelines", c: "is-cmp" }])), note: "<b>Conclusion.</b> Durable workflows need offset-tracked logs + DLQ isolation." },
                ];
            }
            return [
                { stage: cellsHTML(["OK-1", "POISON", "OK-2"], { 0: "is-done" }, { 0: "pos=0" }), note: "Offset 0 (<code>OK-1</code>) processes cleanly -> delivered." },
                { stage: cellsHTML(["OK-1", "POISON", "OK-2"], { 0: "is-done", 1: "is-out" }, { 1: "retry 2/2" }), note: "Offset 1 (<code>POISON</code>) fails twice (exhausts <code>max_retries=2</code>)." },
                { stage: panesHTML([{ title: "Delivered", items: [{ text: "OK-1", cls: "is-done" }, { text: "OK-2", cls: "is-done" }] }, { title: "Dead-Letter Queue", items: [{ text: "(offset=1, POISON)", cls: "is-out" }] }]), note: "Poison pill routes to <code>DLQ</code>; offset advances to 2 and <code>OK-2</code> succeeds!" },
                { stage: stackHTML(rowHTML("Outcome", [{ t: "Zero pipeline stall + full auditability", c: "is-done" }])), note: "<b>Conclusion.</b> Retries + DLQ isolate corrupt messages so healthy traffic never stalls." },
            ];
        },
    };

    /* ---- 49. lld-rules-spec-pipeline ---- */
    VIZ["lld-rules-spec-pipeline"] = {
        title: "Composable Specification Tree (AND / OR / NOT)",
        legend: [["lg-act", "evaluating node"], ["lg-done", "True"], ["lg-out", "False"]],
        build() {
            const N = {
                and: { x: 205, y: 14, w: 120, h: 40, label: "AND (Root)" },
                min: { x: 28, y: 98, w: 130, h: 42, label: "Subtotal >= 5000" },
                or: { x: 195, y: 98, w: 140, h: 42, label: "VIP | FirstOrder" },
                not: { x: 372, y: 98, w: 140, h: 42, label: "NOT Clearance" },
            };
            const E = [{ a: "and", b: "min" }, { a: "and", b: "or" }, { a: "and", b: "not" }];
            return sceneFrames(535, 168, N, E, [
                [{ n: { min: "n-done" } }, "Cart <code>{subtotal: 6000, vip: True, clearance: False}</code>: <code>MinCart</code> = True."],
                [{ n: { min: "n-done", or: "n-done" } }, "<code>VIP | FirstOrder</code> = True (because <code>vip=True</code>)."],
                [{ n: { min: "n-done", or: "n-done", not: "n-done", and: "n-done" }, e: { "and>min": "e-done", "and>or": "e-done", "and>not": "e-done" } }, "<code>NOT Clearance</code> = True -> root <code>AND</code> evaluates to <code>True</code>!"],
                [{ n: { min: "n-done", or: "n-done", not: "n-out", and: "n-out" }, e: { "and>not": "e-act" } }, "<b>Conclusion.</b> Flipping <code>clearance=True</code> makes <code>NOT</code> False and cleanly rejects without writing custom classes."],
            ]);
        },
    };

    /* ---- 50. q-promo-rules-pipeline ---- */
    VIZ["q-promo-rules-pipeline"] = {
        title: "Promotion Conflict Resolution: Best-Single vs Stackable Pipeline",
        legend: [["lg-act", "applied rule"], ["lg-done", "final total"], ["lg-out", "stopped / skipped"]],
        options: [
            { value: "stack", label: "Priority Stackable Pipeline" },
            { value: "best", label: "Best-Single Rule Selector" },
        ],
        build(opt = "stack") {
            if (opt === "best") {
                return [
                    { stage: stackHTML(rowHTML("Subtotal", [{ t: "5000 cents" }]), rowHTML("Candidates", [{ t: "VIP15 -> -750", c: "is-cmp" }, { t: "FLAT10 -> -1000", c: "is-act" }])), note: "Evaluates each eligible rule against original 5000 subtotal." },
                    { stage: stackHTML(rowHTML("Winner", [{ t: "FLAT10 (-1000)", c: "is-done" }]), rowHTML("Total", [{ t: "4000 cents", c: "is-done" }])), note: "Picks highest single saving (1000 &gt; 750) and ignores stacking." },
                    { stage: stackHTML(rowHTML("Audit", [{ t: "applied: ['FLAT10']", c: "is-done" }])), note: "Simple cap on marketing cost per order." },
                    { stage: stackHTML(rowHTML("Trade-off", [{ t: "Zero stacking risk", c: "is-done" }])), note: "<b>Conclusion.</b> Best-single ensures customers automatically get the top single promo without over-discounting." },
                ];
            }
            return [
                { stage: stackHTML(rowHTML("Start", [{ t: "remaining = 5000" }]), rowHTML("Rule 1 (prio=1)", [{ t: "VIP15 (stackable=True) -> -750", c: "is-act" }])), note: "<code>VIP15</code> applies 15% off: <code>5000 -&gt; 4250</code> and allows chaining." },
                { stage: stackHTML(rowHTML("Rule 2 (prio=2)", [{ t: "FLAT10 (stackable=False) -> -1000", c: "is-act" }]), rowHTML("Remaining", [{ t: "4250 -> 3250", c: "is-done" }])), note: "<code>FLAT10</code> deducts 1000 (<code>4250 -&gt; 3250</code>) and marks <code>stackable=False</code> -> stops chain!" },
                { stage: stackHTML(rowHTML("Rule 3 (prio=3)", [{ t: "EXTRA5 -> SKIPPED (stopped by FLAT10)", c: "is-out" }])), note: "<code>EXTRA5</code> is skipped cleanly because <code>FLAT10</code> is non-stackable." },
                { stage: stackHTML(rowHTML("Breakdown", [{ t: "VIP15: -750", c: "is-done" }, { t: "FLAT10: -1000", c: "is-done" }, { t: "Total: 3250", c: "is-done" }])), note: "<b>Conclusion.</b> Priority pipeline + stackable guard + audit breakdown keeps complex promo math explainable." },
            ];
        },
    };
});

window.COURSE_VIZ_PLUGINS.push((api) => {
    const {
        VIZ,
        cellsHTML,
        gridHTML,
        seqHTML,
        panesHTML,
        timelineHTML,
        scene,
        rowHTML,
        stackHTML,
    } = api;

    const sceneFrames = (W, H, nodes, edges, steps) =>
        steps.map(([st, note]) => ({ stage: scene(W, H, nodes, edges, st), note }));

    /* ---- 51. lld-elevator-look ---- */
    VIZ["lld-elevator-look"] = {
        title: "Elevator LOOK Two-Heap Sweep (Start Floor 4, Stops: 7, 2, 5, 9, 1)",
        legend: [["lg-act", "current floor"], ["lg-done", "served"], ["lg-cmp", "queued"]],
        build() {
            const floors = [1, 2, 4, 5, 7, 9];
            return [
                { stage: stackHTML(cellsHTML(floors, { 2: "is-active", 0: "is-cmp", 1: "is-cmp", 3: "is-cmp", 4: "is-cmp", 5: "is-cmp" }, { 2: "E1(UP)" }), panesHTML([{ title: "up_stops (min-heap)", items: ["5", "7", "9"] }, { title: "down_stops (max-heap)", items: ["2", "1"] }])), note: "Car starts at floor <code>4</code> heading <code>UP</code>; splits stops into ascending min-heap and descending max-heap." },
                { stage: stackHTML(cellsHTML(floors, { 3: "is-done", 4: "is-done", 5: "is-active" }, { 5: "E1(UP)" }), panesHTML([{ title: "up_stops", items: [], empty: "done!" }, { title: "down_stops", items: ["2", "1"] }])), note: "Serves <code>5 -&gt; 7 -&gt; 9</code> in one smooth upward sweep (no ping-pong!)." },
                { stage: stackHTML(cellsHTML(floors, { 3: "is-done", 4: "is-done", 5: "is-done", 1: "is-active" }, { 1: "E1(DOWN)" }), panesHTML([{ title: "up_stops", items: [], empty: "empty" }, { title: "down_stops", items: ["1"] }])), note: "<code>up_stops</code> empty -> reverses at floor <code>9</code> (without wasting a trip to top floor 20) and serves <code>2</code>!" },
                { stage: stackHTML(cellsHTML(floors, { 0: "is-done", 1: "is-done", 3: "is-done", 4: "is-done", 5: "is-done" }, { 0: "E1(IDLE)" }), rowHTML("Order", [{ t: "[5, 7, 9, 2, 1]", c: "is-done" }])), note: "<b>Conclusion.</b> Two-heap LOOK scheduling minimizes travel distance while preventing starvation on both ends." },
            ];
        },
    };

    /* ---- 52. q-elevator-dispatch-cost ---- */
    VIZ["q-elevator-dispatch-cost"] = {
        title: "Hall Call (Floor 5 DOWN): Nearest Floor vs Turnaround-Aware Cost",
        legend: [["lg-act", "chosen car"], ["lg-done", "lowest ETA"], ["lg-out", "wrong direction / offline"]],
        options: [
            { value: "smart", label: "Direction-Aware ETA Cost" },
            { value: "nearest", label: "Naive Nearest Floor" },
        ],
        build(opt = "smart") {
            if (opt === "nearest") {
                return [
                    { stage: stackHTML(rowHTML("Call", [{ t: "Floor 5, DOWN", c: "is-act" }]), rowHTML("E1", [{ t: "floor=6, UP -> 10 (dist=1)", c: "is-act" }]), rowHTML("E2", [{ t: "floor=8, IDLE (dist=3)" }])), note: "Naive nearest picks <code>E1</code> solely because <code>|6 - 5| = 1</code>." },
                    { stage: stackHTML(rowHTML("Reality", [{ t: "E1 travels 6->10 (+4), then 10->5 (+5) = 9 floors!", c: "is-out" }])), note: "<code>E1</code> must finish heading UP to floor 10 before reversing back to 5!" },
                    { stage: stackHTML(rowHTML("Missed", [{ t: "E2 was IDLE only 3 floors away!", c: "is-cmp" }])), note: "Ignoring direction triples passenger wait time." },
                    { stage: stackHTML(rowHTML("Verdict", [{ t: "Suboptimal Turnaround Penalty", c: "is-out" }])), note: "<b>Conclusion.</b> Always include turnaround distance and car status when scoring elevators." },
                ];
            }
            return [
                { stage: stackHTML(rowHTML("Call", [{ t: "Floor 5, DOWN", c: "is-act" }]), rowHTML("E3 (floor=5)", [{ t: "MAINTENANCE -> cost = inf", c: "is-out" }])), note: "Dispatcher skips <code>E3</code> immediately because its status is <code>MAINTENANCE</code>." },
                { stage: stackHTML(rowHTML("E1 (6, UP->10)", [{ t: "|10-6| + |10-5| = 9 floors", c: "is-cmp" }]), rowHTML("E2 (8, IDLE)", [{ t: "|8-5| = 3 floors", c: "is-done" }])), note: "Turnaround formula scores <code>E1 = 9</code> vs <code>E2 = 3</code>." },
                { stage: stackHTML(rowHTML("Dispatch", [{ t: "Assign E2 (3 floors ETA!)", c: "is-done" }])), note: "<code>E2</code> moves directly down <code>8 -&gt; 5</code> in 3 floors." },
                { stage: stackHTML(rowHTML("Result", [{ t: "3× shorter wait + offline car skipped", c: "is-done" }])), note: "<b>Conclusion.</b> Turnaround-aware cost scoring picks the truly fastest eligible elevator." },
            ];
        },
    };

    /* ---- 53. lld-movie-seat-ttl ---- */
    VIZ["lld-movie-seat-ttl"] = {
        title: "ShowSeat Lifecycle with Monotonic TTL Lease",
        legend: [["lg-act", "HELD lease"], ["lg-done", "BOOKED"], ["lg-out", "expired"]],
        build() {
            const ticks = [{ at: 0, label: "t=0" }, { at: 0.5, label: "t=150" }, { at: 0.8, label: "exp=300" }, { at: 1, label: "t=310" }];
            return [
                { stage: timelineHTML(540, [{ label: "Seat A1", marks: [{ at: 0, width: 0.8, label: "HELD: Alice (0..300)", state: "n-act" }] }], ticks, 0), note: "At <code>t=0</code>, Alice acquires a 300s hold lease on <code>ShowSeat A1</code>." },
                { stage: timelineHTML(540, [{ label: "Seat A1", marks: [{ at: 0, width: 0.8, label: "HELD: Alice", state: "n-act" }, { at: 0.5, label: "Bob NO", state: "n-out" }] }], ticks, 0.5), note: "At <code>t=150 &lt; 300</code>, Bob's attempt sees active hold -> rejected immediately." },
                { stage: timelineHTML(540, [{ label: "Seat A1", marks: [{ at: 0, width: 0.8, label: "EXPIRED", state: "n-out" }, { at: 0.85, width: 0.15, label: "Bob OK", state: "n-done" }] }], ticks, 0.85), note: "Once <code>now &gt;= 300</code>, lazy expiry treats the hold as released — Bob grabs <code>A1</code> cleanly!" },
                { stage: stackHTML(rowHTML("Key Rule", [{ t: "Always re-check now < exp inside confirm() too!", c: "is-done" }])), note: "<b>Conclusion.</b> Lazy TTL checks on both hold and confirm eliminate stale locks and race windows." },
            ];
        },
    };

    /* ---- 54. q-movie-booking-ttl-race ---- */
    VIZ["q-movie-booking-ttl-race"] = {
        title: "Late Payment After Hold Expiry: Auto-Refund Compensation",
        legend: [["lg-act", "hold / confirm"], ["lg-done", "booked / refunded"], ["lg-out", "expired / conflict"]],
        options: [
            { value: "ttl", label: "TTL Hold + Late-Pay Refund" },
            { value: "nottl", label: "Non-Expiring Lock (Leak)" },
        ],
        build(opt = "ttl") {
            if (opt === "nottl") {
                return [
                    { stage: stackHTML(rowHTML("Seat A1", [{ t: "HELD by Alice (no TTL)", c: "is-act" }])), note: "Alice starts checkout, then closes her laptop." },
                    { stage: stackHTML(rowHTML("30 min later", [{ t: "Bob tries A1 -> FALSE", c: "is-out" }]), rowHTML("2 hrs later", [{ t: "Carol tries A1 -> FALSE", c: "is-out" }])), note: "Without a TTL, abandoned carts permanently starve real buyers!" },
                    { stage: stackHTML(rowHTML("Theater", [{ t: "Empty seat sold to nobody", c: "is-out" }])), note: "Lost revenue and broken UX until manual admin intervention." },
                    { stage: stackHTML(rowHTML("Verdict", [{ t: "Always attach monotonic TTL to holds", c: "is-out" }])), note: "<b>Conclusion.</b> Temporary checkout locks must always carry a bounded TTL." },
                ];
            }
            const lanes = [{ x: 90, label: "Alice" }, { x: 270, label: "ShowEngine" }, { x: 450, label: "Bob" }];
            return [
                { stage: seqHTML(540, 210, lanes, [{ from: 0, to: 1, y: 96, text: "t=0 hold(A1,A2, ttl=60) -> H-1", state: "e-done" }, { from: 2, to: 1, y: 126, text: "t=30 hold(A1) -> None", state: "e-act" }]), note: "Alice holds <code>[A1, A2]</code> until <code>t=60</code>; Bob is blocked at <code>t=30</code>." },
                { stage: seqHTML(540, 210, lanes, [{ from: 2, to: 1, y: 112, text: "t=65 hold(A1) -> H-2 (H-1 expired!)", state: "e-done" }]), note: "At <code>t=65</code>, Alice's hold expired lazily; Bob acquires <code>H-2</code> on <code>A1</code>." },
                { stage: seqHTML(540, 210, [{ ...lanes[0], state: "n-out" }, { ...lanes[1], state: "n-act" }, { ...lanes[2] }], [{ from: 0, to: 1, y: 146, text: "t=65 confirm(H-1, PAY-1) -> EXPIRED!", state: "e-act" }]), note: "Alice's delayed payment arrives: engine sees <code>65 &gt;= 60</code> -> rejects & triggers compensating refund of <code>PAY-1</code>!" },
                { stage: seqHTML(540, 210, [{ ...lanes[0] }, { ...lanes[1], state: "n-done", sub: "A1=Bob | PAY-1 Refunded" }, { ...lanes[2], state: "n-done" }], [{ from: 2, to: 1, y: 174, text: "confirm(H-2, PAY-2) -> B-H-2 OK", state: "e-done" }]), note: "<b>Conclusion.</b> Confirm-time expiry guards + automatic refunds prevent double-booking under payment delays." },
            ];
        },
    };

    /* ---- 55. lld-interval-booking ---- */
    VIZ["lld-interval-booking"] = {
        title: "Half-Open Intervals [start, end): Back-to-Back vs Overlap",
        legend: [["lg-act", "candidate range"], ["lg-done", "valid booking"], ["lg-out", "conflict"]],
        build() {
            const ticks = [{ at: 0, label: "Day 1" }, { at: 0.4, label: "Day 3" }, { at: 0.6, label: "Day 4" }, { at: 1, label: "Day 6" }];
            return [
                { stage: timelineHTML(540, [{ label: "Room 101", marks: [{ at: 0, width: 0.6, label: "A: [1, 4)", state: "n-done" }] }], ticks), note: "Guest A occupies nights 1, 2, 3 and checks out Day 4 morning: <code>[1, 4)</code>." },
                { stage: timelineHTML(540, [{ label: "Room 101", marks: [{ at: 0, width: 0.6, label: "A: [1, 4)", state: "n-done" }, { at: 0.6, width: 0.4, label: "B: [4, 6)", state: "n-done" }] }], ticks), note: "Guest B checks in Day 4: <code>1 &lt; 6 and 4 &lt; 4</code> is <code>False</code> -> zero conflict!" },
                { stage: timelineHTML(540, [{ label: "Room 101", marks: [{ at: 0, width: 0.6, label: "A: [1, 4)", state: "n-done" }] }, { label: "Candidate", marks: [{ at: 0.4, width: 0.4, label: "C: [3, 5) OVERLAP!", state: "n-out" }] }], ticks), note: "Guest C requests <code>[3, 5)</code>: <code>1 &lt; 5 and 3 &lt; 4</code> is <code>True</code> -> rejected cleanly!" },
                { stage: stackHTML(rowHTML("Formula", [{ t: "a.start < b.end and b.start < a.end", c: "is-done" }])), note: "<b>Conclusion.</b> Half-open <code>[start, end)</code> intervals eliminate check-out/check-in off-by-one bugs." },
            ];
        },
    };

    /* ---- 56. q-interval-bisect-booking ---- */
    VIZ["q-interval-bisect-booking"] = {
        title: "Sorted Interval Schedule: Checking Only Immediate Neighbors O(log N)",
        legend: [["lg-act", "binary search idx"], ["lg-done", "booked"], ["lg-out", "neighbor overlap"]],
        options: [
            { value: "bisect", label: "Sorted Binary Search O(log N)" },
            { value: "linear", label: "Unsorted Linear Scan O(N)" },
        ],
        build(opt = "bisect") {
            if (opt === "linear") {
                return [
                    { stage: cellsHTML(["[1,4)", "[4,7)", "[10,14)"], { 0: "is-cmp", 1: "is-cmp", 2: "is-cmp" }), note: "Unsorted scan inspects every single historical reservation on the room." },
                    { stage: stackHTML(rowHTML("Candidate [3,5)", [{ t: "collides with [1,4) -> False", c: "is-out" }])), note: "Costs <code>O(N)</code> on every non-conflicting booking." },
                    { stage: stackHTML(rowHTML("Scale", [{ t: "10,000 bookings -> 10,000 checks", c: "is-out" }])), note: "Degrades linearly over a room's booking history." },
                    { stage: stackHTML(rowHTML("Verdict", [{ t: "Sort disjoint intervals for O(log N)", c: "is-out" }])), note: "<b>Conclusion.</b> Sorted disjoint intervals cut checks from <code>N</code> down to just 2 neighbors." },
                ];
            }
            return [
                { stage: cellsHTML(["[10,14)", "[14,18)"], { 0: "is-done", 1: "is-done" }), note: "Disjoint bookings <code>R-1:[10,14)</code> and <code>R-2:[14,18)</code> stored sorted by start." },
                { stage: cellsHTML(["[10,14)", "[14,18)"], { 0: "is-out", 1: "is-cmp" }, { 1: "idx=1" }), note: "Book <code>[13,15)</code>: <code>bisect_left(13) = 1</code> -> predecessor <code>[10,14)</code> has <code>end 14 &gt; 13</code> -> CONFLICT!" },
                { stage: cellsHTML(["[14,18)"], { 0: "is-done" }, { 0: "R-1 cancelled" }), note: "<code>cancel('R-1')</code> removes <code>[10,14)</code>." },
                { stage: cellsHTML(["[12,14)", "[14,18)"], { 0: "is-done", 1: "is-done" }, { 0: "R-3 OK" }), note: "<b>Conclusion.</b> Book <code>[12,14)</code>: successor <code>14 &lt; 14</code> is False -> inserts cleanly in <code>O(log N)</code> lookup!" },
            ];
        },
    };

    /* ---- 57. lld-ride-hailing-grid ---- */
    VIZ["lld-ride-hailing-grid"] = {
        title: "2D Spatial Grid Cell Lookup (cell_size=10, 3×3 Local Ring)",
        legend: [["lg-act", "searched 3×3 ring"], ["lg-done", "matched driver"], ["lg-cmp", "skipped distant cell"]],
        build() {
            const g = [
                ["D1(2,3)", "D3(8,9)", "", ""],
                ["Rider(5,5)", "", "", ""],
                ["", "", "", "D2(50,50)"],
            ];
            return [
                { stage: gridHTML(g, { "1,0": "is-head" }), note: "Rider at <code>(5,5)</code> hashes to grid cell <code>(0,0)</code> in <code>O(1)</code>." },
                { stage: gridHTML(g, { "0,0": "is-act", "0,1": "is-act", "1,0": "is-head", "1,1": "is-act", "2,3": "is-cmp" }), note: "Searches ONLY local 3×3 ring; distant <code>D2(50,50)</code> in cell <code>(5,5)</code> is never scanned!" },
                { stage: gridHTML(g, { "0,0": "is-done", "0,1": "is-cmp", "1,0": "is-head" }), note: "Computes exact distance on local candidates: <code>D1=3.6</code> beats <code>D3=5.0</code>." },
                { stage: stackHTML(rowHTML("Atomic Claim", [{ t: "D1: AVAILABLE -> ON_TRIP", c: "is-done" }, { t: "removed from cell (0,0)", c: "is-done" }])), note: "<b>Conclusion.</b> Grid bucketing turns <code>O(D)</code> global driver scans into local <code>O(K_local)</code> lookups." },
            ];
        },
    };

    /* ---- 58. q-ride-dispatch-grid ---- */
    VIZ["q-ride-dispatch-grid"] = {
        title: "Ride Dispatch: Atomic Claim, Surge Fare & Dropoff Re-Indexing",
        legend: [["lg-act", "dispatching"], ["lg-done", "assigned / completed"], ["lg-out", "no local driver"]],
        options: [
            { value: "grid", label: "Spatial Grid + Trip FSM" },
            { value: "linear", label: "Global Linear Scan O(D)" },
        ],
        build(opt = "grid") {
            if (opt === "linear") {
                return [
                    { stage: stackHTML(rowHTML("All Drivers", [{ t: "D1(40,40)", c: "is-cmp" }, { t: "D2(3,4) -> best", c: "is-done" }])), note: "Scans every available driver in the city regardless of distance." },
                    { stage: stackHTML(rowHTML("Req 2", [{ t: "D1(40,40) matched 56km away!", c: "is-out" }])), note: "Without radius rings, matches absurdly distant drivers and scales <code>O(D)</code>." },
                    { stage: stackHTML(rowHTML("100k drivers", [{ t: "100,000 hypot() calls per ride!", c: "is-out" }])), note: "CPU bottleneck under peak rush-hour dispatch." },
                    { stage: stackHTML(rowHTML("Verdict", [{ t: "Use SpatialGrid / Geohash buckets", c: "is-out" }])), note: "<b>Conclusion.</b> Local spatial indexing is essential for real-time dispatch." },
                ];
            }
            return [
                { stage: stackHTML(rowHTML("Cell (0,0)", [{ t: "D1(2,2) AVAIL", c: "is-act" }]), rowHTML("Cell (8,8)", [{ t: "D2(80,80)" }])), note: "Alice requests ride <code>(0,0) -&gt; (3,4)</code> with <code>surge=1.5</code>." },
                { stage: stackHTML(rowHTML("Matched", [{ t: "TRIP-1 -> D1", c: "is-done" }, { t: "fare = (300 + 5*150)*1.5 = 1575", c: "is-done" }]), rowHTML("Cell (0,0)", [{ t: "empty (D1 ON_TRIP)", c: "is-cmp" }])), note: "<code>D1</code> atomically flips <code>ON_TRIP</code> and leaves cell <code>(0,0)</code>." },
                { stage: stackHTML(rowHTML("Bob (1,1)", [{ t: "3×3 ring empty -> None", c: "is-out" }])), note: "Bob cannot double-claim <code>D1</code>, and distant <code>D2</code> is skipped." },
                { stage: stackHTML(rowHTML("complete_trip", [{ t: "TRIP-1 COMPLETED", c: "is-done" }, { t: "D1 re-indexed at dropoff (3,4)", c: "is-done" }])), note: "<b>Conclusion.</b> Atomic cell removal + dropoff re-indexing keeps dispatch consistent and fast." },
            ];
        },
    };

    /* ---- 59. lld-food-delivery-fsm ---- */
    VIZ["lld-food-delivery-fsm"] = {
        title: "Food Delivery Multi-Actor FSM & Price Snapshot Invariant",
        legend: [["lg-act", "active phase"], ["lg-done", "settled"], ["lg-out", "compensated"]],
        build() {
            const N = {
                paid: { x: 18, y: 74, w: 110, h: 46, label: "PAID", sub: "price frozen" },
                prep: { x: 175, y: 24, w: 120, h: 46, label: "PREPARING", sub: "courier matched" },
                deliv: { x: 350, y: 24, w: 125, h: 46, label: "DELIVERED" },
                ref: { x: 255, y: 122, w: 155, h: 46, label: "REFUNDED", sub: "auto-compensation" },
            };
            const E = [
                { a: "paid", b: "prep", label: "accept" },
                { a: "prep", b: "deliv", label: "pickup+drop" },
                { a: "paid", b: "ref", label: "kitchen reject" },
            ];
            return sceneFrames(500, 196, N, E, [
                [{ n: { paid: "n-act" } }, "Checkout freezes immutable <code>OrderLine</code> price snapshots — menu edits never alter placed orders."],
                [{ n: { paid: "n-done", prep: "n-act" }, e: { "paid>prep": "e-act" } }, "Happy path: kitchen accepts -> emits event waking <code>CourierMatcher</code>."],
                [{ n: { paid: "n-idle", ref: "n-out" }, e: { "paid>ref": "e-act" } }, "Failure path: kitchen rejects (out of buns) -> auto-triggers compensating refund!"],
                [{ n: { paid: "n-done", prep: "n-done", deliv: "n-done", ref: "n-done" }, e: { "paid>prep": "e-done", "prep>deliv": "e-done" } }, "<b>Conclusion.</b> Immutable snapshots + explicit compensation paths protect multi-actor order integrity."],
            ]);
        },
    };

    /* ---- 60. q-food-delivery-compensation ---- */
    VIZ["q-food-delivery-compensation"] = {
        title: "Order Fulfillment: Price Drift Bug vs Frozen Snapshot + Auto-Refund",
        legend: [["lg-act", "event"], ["lg-done", "locked / refunded"], ["lg-out", "drifted price"]],
        options: [
            { value: "snap", label: "Immutable Snapshot + Refund" },
            { value: "live", label: "Live Menu Reference (Bug)" },
        ],
        build(opt = "snap") {
            if (opt === "live") {
                return [
                    { stage: stackHTML(rowHTML("Checkout", [{ t: "2× BURGER @ 800 = 1600", c: "is-act" }])), note: "Customer pays <code>1600</code>; order stores only SKU <code>'BURGER'</code>." },
                    { stage: stackHTML(rowHTML("Menu Edit", [{ t: "menu['BURGER']: 800 -> 1000", c: "is-out" }])), note: "Restaurant updates menu price 1 minute later." },
                    { stage: stackHTML(rowHTML("Order Total", [{ t: "Recomputed = 2000 (DRIFT!)", c: "is-out" }])), note: "Historical invoice now disagrees with what the customer actually paid!" },
                    { stage: stackHTML(rowHTML("Verdict", [{ t: "Never link Orders to live prices", c: "is-out" }])), note: "<b>Conclusion.</b> Always snapshot catalog attributes as immutable Value Objects at checkout." },
                ];
            }
            return [
                { stage: stackHTML(rowHTML("O1 & O2 Placed", [{ t: "O1: 2×800 = 1600 (frozen)", c: "is-done" }, { t: "O2: 1×800 = 800 (frozen)", c: "is-done" }])), note: "Both orders lock immutable price snapshots at checkout." },
                { stage: stackHTML(rowHTML("Menu Update", [{ t: "BURGER -> 1000", c: "is-cmp" }]), rowHTML("Orders", [{ t: "O1 still 1600! O2 still 800!", c: "is-done" }])), note: "Live menu change leaves existing orders 100% unaffected." },
                { stage: stackHTML(rowHTML("O1 Accept", [{ t: "PREPARING + Courier C-9", c: "is-done" }]), rowHTML("O2 Reject", [{ t: "REFUNDED: 800 (OUT_OF_BUNS)", c: "is-act" }])), note: "Kitchen accepts O1 and rejects O2 -> automatic compensating refund of 800 issued!" },
                { stage: stackHTML(rowHTML("Domain Events", [{ t: "4 audit events emitted", c: "is-done" }])), note: "<b>Conclusion.</b> Frozen snapshots + guarded compensation keep billing and fulfillment strictly consistent." },
            ];
        },
    };

    /* ---- 61. lld-splitwise-simplify ---- */
    VIZ["lld-splitwise-simplify"] = {
        title: "Penny-Exact Split + Zero-Sum Net Balance Invariant",
        legend: [["lg-act", "allocating penny"], ["lg-done", "sum == 1000"]],
        build() {
            return [
                { stage: stackHTML(rowHTML("Expense", [{ t: "1000 cents / 3 users", c: "is-act" }]), rowHTML("Naive //", [{ t: "333 + 333 + 333 = 999 (LOST 1c!)", c: "is-out" }])), note: "Integer division alone loses <code>1000 % 3 = 1</code> cent." },
                { stage: stackHTML(rowHTML("divmod(1000, 3)", [{ t: "base=333, rem=1", c: "is-act" }]), rowHTML("Shares", [{ t: "Alice: 334 (+1c)", c: "is-done" }, { t: "Bob: 333", c: "is-done" }, { t: "Carol: 333", c: "is-done" }])), note: "Deterministic remainder allocation distributes <code>+1c</code> to the first <code>rem</code> users -> <code>sum == 1000</code>!" },
                { stage: stackHTML(rowHTML("Net Balances (Alice paid)", [{ t: "Alice: +666", c: "is-done" }, { t: "Bob: -333", c: "is-cmp" }, { t: "Carol: -333", c: "is-cmp" }])), note: "Zero-sum invariant holds strictly: <code>+666 - 333 - 333 == 0</code>." },
                { stage: stackHTML(rowHTML("Invariant", [{ t: "sum(shares)==total AND sum(net)==0", c: "is-done" }])), note: "<b>Conclusion.</b> Integer cents + remainder allocation eliminate floating-point rounding drift forever." },
            ];
        },
    };

    /* ---- 62. q-splitwise-greedy-vs-exact ---- */
    VIZ["q-splitwise-greedy-vs-exact"] = {
        title: "Debt Simplification: Greedy Two-Heap vs Exact Backtracking",
        legend: [["lg-act", "matching"], ["lg-done", "settled"], ["lg-cmp", "subset cancel"]],
        options: [
            { value: "greedy", label: "Greedy Two-Heap O(U log U)" },
            { value: "exact", label: "Exact Min-Tx Backtracking" },
        ],
        build(opt = "greedy") {
            if (opt === "exact") {
                return [
                    { stage: stackHTML(rowHTML("Group", [{ t: "A: -600", c: "is-cmp" }, { t: "B: -400", c: "is-cmp" }, { t: "C: +600", c: "is-act" }, { t: "D: +400", c: "is-act" }])), note: "Notice two exact cancelling pairs: <code>(-600, +600)</code> and <code>(-400, +400)</code>!" },
                    { stage: stackHTML(rowHTML("Branch 1", [{ t: "A(-600) + C(+600) == 0 -> prune!", c: "is-done" }])), note: "Exact zero-cancellation immediately prunes sub-optimal splits." },
                    { stage: stackHTML(rowHTML("Branch 2", [{ t: "B(-400) + D(+400) == 0", c: "is-done" }])), note: "Settles 4 people in only <code>2</code> transfers (instead of <code>U - 1 = 3</code>)!" },
                    { stage: stackHTML(rowHTML("Guidance", [{ t: "Exact for U <= 12, Greedy for larger groups", c: "is-done" }])), note: "<b>Conclusion.</b> Pruned backtracking finds the exact minimum transfer count for small friend groups." },
                ];
            }
            return [
                { stage: panesHTML([{ title: "Debtors (max)", items: [{ text: "A: -700", cls: "is-act" }, "B: -300"] }, { title: "Creditors (max)", items: [{ text: "C: +600", cls: "is-act" }, "D: +400"] }]), note: "Pop largest debtor <code>A(-700)</code> and largest creditor <code>C(+600)</code>." },
                { stage: panesHTML([{ title: "Settled", items: [{ text: "A -> C: 600", cls: "is-done" }] }, { title: "Remaining", items: ["A: -100", "B: -300", "D: +400"] }]), note: "<code>C</code> is fully settled; <code>A</code> pushes remaining <code>-100</code> back onto debtors heap." },
                { stage: panesHTML([{ title: "Settled", items: [{ text: "A -> C: 600", cls: "is-done" }, { text: "B -> D: 300", cls: "is-done" }, { text: "A -> D: 100", cls: "is-done" }] }, { title: "Remaining", items: [], empty: "all 0!" }]), note: "<code>B</code> pays <code>D</code> 300, then <code>A</code> pays <code>D</code> 100 -> all balances hit 0." },
                { stage: stackHTML(rowHTML("Complexity", [{ t: "O(U log U) · <= U-1 transfers", c: "is-done" }])), note: "<b>Conclusion.</b> Greedy two-heap runs fast at any group size and guarantees at most <code>U - 1</code> transfers." },
            ];
        },
    };

    /* ---- 63. lld-double-entry-ledger ---- */
    VIZ["lld-double-entry-ledger"] = {
        title: "Immutable Double-Entry Ledger (Sum of All Legs == 0)",
        legend: [["lg-act", "journal entry"], ["lg-done", "balanced sum=0"]],
        build() {
            return [
                { stage: stackHTML(rowHTML("JE-1 (Deposit)", [{ t: "SYS_BANK: -1000", c: "is-cmp" }, { t: "Alice: +1000", c: "is-done" }]), rowHTML("Sum", [{ t: "0", c: "is-done" }])), note: "External deposit balances <code>SYS_BANK (-1000)</code> with <code>Alice (+1000)</code>." },
                { stage: stackHTML(rowHTML("JE-2 (idem=tx-1)", [{ t: "Alice: -350", c: "is-act" }, { t: "Bob: +350", c: "is-act" }]), rowHTML("Balances", [{ t: "Alice=650" }, { t: "Bob=350" }])), note: "Transfer posts two immutable legs summing to 0 and caches balances atomically." },
                { stage: stackHTML(rowHTML("Retry idem=tx-1", [{ t: "Idempotent HIT -> return JE-2", c: "is-done" }])), note: "Retrying <code>tx-1</code> appends zero duplicate rows!" },
                { stage: stackHTML(rowHTML("Audit Check", [{ t: "SYS(-1000) + Alice(650) + Bob(350) == 0", c: "is-done" }])), note: "<b>Conclusion.</b> Append-only double-entry makes every cent auditable and mathematically verifiable." },
            ];
        },
    };

    /* ---- 64. q-atm-greedy-vs-exact ---- */
    VIZ["q-atm-greedy-vs-exact"] = {
        title: "ATM Dispensing $60 from {50: 1, 20: 3}: Greedy vs Exact Solver",
        legend: [["lg-act", "trying bill"], ["lg-done", "exact match"], ["lg-out", "stuck remainder"]],
        options: [
            { value: "exact", label: "Exact Backtracking Dispenser" },
            { value: "greedy", label: "Greedy Chain (Fails $60!)" },
        ],
        build(opt = "exact") {
            if (opt === "greedy") {
                return [
                    { stage: stackHTML(rowHTML("Cassettes", [{ t: "$50 × 1", c: "is-act" }, { t: "$20 × 3" }]), rowHTML("Target", [{ t: "$60" }])), note: "Greedy always takes the largest bill first: picks <code>1 × $50</code>." },
                    { stage: stackHTML(rowHTML("Remainder", [{ t: "$60 - $50 = $10", c: "is-out" }]), rowHTML("Next bill", [{ t: "$20 > $10 (cannot use!)", c: "is-out" }])), note: "Remainder is <code>$10</code>, which no remaining cassette can make!" },
                    { stage: stackHTML(rowHTML("Outcome", [{ t: "Returns None (FALSE REJECTION!)", c: "is-out" }])), note: "Customer is rejected even though <code>3 × $20 = $60</code> sits right in the ATM!" },
                    { stage: stackHTML(rowHTML("Verdict", [{ t: "Greedy fails non-canonical sets", c: "is-out" }])), note: "<b>Conclusion.</b> Real ATMs with limited cassettes need backtracking/DP, not greedy-only chains." },
                ];
            }
            return [
                { stage: stackHTML(rowHTML("Branch 1", [{ t: "try 1×$50 -> rem=$10 -> dead end", c: "is-out" }])), note: "Solver tries largest-bill-first (<code>1×$50</code>) to prefer fewer bills, hits dead end at <code>$10</code>." },
                { stage: stackHTML(rowHTML("Backtrack", [{ t: "try 0×$50 -> rem=$60", c: "is-act" }]), rowHTML("Next bill", [{ t: "try 3×$20 -> rem=$0!", c: "is-done" }])), note: "Backtracks cleanly to <code>0×$50</code> and finds <code>3×$20 = $60</code>!" },
                { stage: stackHTML(rowHTML("Atomic Commit", [{ t: "Dispense: {20: 3}", c: "is-done" }, { t: "Cassettes left: {50: 1, 20: 0}", c: "is-done" }])), note: "Deducts cassettes ONLY after an exact solution is confirmed." },
                { stage: stackHTML(rowHTML("Guarantee", [{ t: "Fewest bills when possible + 0 false rejects", c: "is-done" }])), note: "<b>Conclusion.</b> Bounded backtracking preserves greedy's bill preference without greedy's blind spots." },
            ];
        },
    };

    /* ---- 65. lld-chess-two-stage ---- */
    VIZ["lld-chess-two-stage"] = {
        title: "Two-Stage Chess Validation: Pseudo-Legal -> King-Safety Filter",
        legend: [["lg-act", "simulating move"], ["lg-done", "legal"], ["lg-out", "king exposed"]],
        build() {
            const N = {
                piece: { x: 18, y: 66, w: 135, h: 48, label: "1. Piece Strategy", sub: "ray geometry only" },
                sim: { x: 196, y: 66, w: 145, h: 48, label: "2. Apply + Check?", sub: "is_in_check(color)" },
                undo: { x: 384, y: 66, w: 145, h: 48, label: "3. Undo + Filter", sub: "O(1) rollback" },
            };
            return sceneFrames(545, 165, N, [{ a: "piece", b: "sim" }, { a: "sim", b: "undo" }], [
                [{ n: { piece: "n-act" } }, "Stage 1: <code>Rook</code> generates sliding ray squares without knowing anything about pins."],
                [{ n: { piece: "n-done", sim: "n-act" }, e: { "piece>sim": "e-act" } }, "Stage 2: <code>Board</code> temporarily applies each candidate and tests <code>is_in_check(color)</code>."],
                [{ n: { sim: "n-done", undo: "n-act" }, e: { "sim>undo": "e-act" } }, "<code>undo()</code> restores the exact board in <code>O(1)</code> and keeps only moves leaving the king safe."],
                [{ n: { piece: "n-done", sim: "n-done", undo: "n-done" }, e: { "piece>sim": "e-done", "sim>undo": "e-done" } }, "<b>Conclusion.</b> Two-stage validation keeps every Piece class simple while solving pins, check, and checkmate automatically."],
            ]);
        },
    };

    /* ---- 66. q-chess-pin-filter ---- */
    VIZ["q-chess-pin-filter"] = {
        title: "Pinned White Rook at (0,1): Pseudo-Legal vs Two-Stage Legal Filter",
        legend: [["lg-act", "pinned piece"], ["lg-done", "legal stay-on-ray"], ["lg-out", "illegal pin break"]],
        options: [
            { value: "legal", label: "Two-Stage Pin-Safe Filter" },
            { value: "pseudo", label: "Pseudo-Legal Only (Bug)" },
        ],
        build(opt = "legal") {
            const board = [
                ["WK", "WR", "", "", "BR"],
                ["", "", "", "", ""],
            ];
            if (opt === "pseudo") {
                return [
                    { stage: gridHTML(board, { "0,0": "is-head", "0,1": "is-act", "0,4": "is-cmp" }), note: "White King at <code>(0,0)</code>, White Rook at <code>(0,1)</code>, Black Rook at <code>(0,4)</code>." },
                    { stage: gridHTML(board, { "0,1": "is-act", "0,2": "is-done", "0,3": "is-done", "0,4": "is-done", "1,1": "is-out" }), note: "Pseudo-legal generator includes <code>(1,1)</code> because the square is empty!" },
                    { stage: gridHTML([["WK", "", "", "", "BR"], ["", "WR", "", "", ""]], { "0,0": "is-out", "0,4": "is-out", "1,1": "is-out" }), note: "Moving to <code>(1,1)</code> leaves White King directly attacked by Black Rook!" },
                    { stage: stackHTML(rowHTML("Verdict", [{ t: "Violates King-Safety Invariant", c: "is-out" }])), note: "<b>Conclusion.</b> Never skip the Stage-2 king-safety filter." },
                ];
            }
            return [
                { stage: gridHTML(board, { "0,0": "is-head", "0,1": "is-act", "0,4": "is-cmp" }), note: "Candidate 1: simulate <code>WR (0,1) -&gt; (1,1)</code>." },
                { stage: gridHTML([["WK", "", "", "", "BR"], ["", "WR", "", "", ""]], { "0,0": "is-out", "0,4": "is-out" }), note: "<code>is_in_check('W')</code> returns <code>True</code>! Undo move and discard <code>(1,1)</code>." },
                { stage: gridHTML(board, { "0,0": "is-head", "0,1": "is-act", "0,2": "is-done", "0,3": "is-done", "0,4": "is-done" }), note: "Simulating moves along row 0 (<code>(0,2), (0,3), (0,4)</code>) keeps King shielded -> ALL LEGAL!" },
                { stage: stackHTML(rowHTML("legal_moves((0,1))", [{ t: "[(0,2), (0,3), (0,4)]", c: "is-done" }])), note: "<b>Conclusion.</b> Apply -&gt; Check -&gt; Undo filters horizontal/vertical/diagonal pins with zero special-case geometry." },
            ];
        },
    };

    /* ---- 67. lld-fs-composite-search ---- */
    VIZ["lld-fs-composite-search"] = {
        title: "Composite File System Tree + Uniform size_bytes()",
        legend: [["lg-act", "traversing"], ["lg-done", "matched file"]],
        build() {
            const N = {
                root: { x: 205, y: 12, w: 120, h: 38, label: "/ (Dir)", sub: "3502 B" },
                logs: { x: 65, y: 82, w: 120, h: 38, label: "logs/ (Dir)", sub: "2002 B" },
                docs: { x: 345, y: 82, w: 120, h: 38, label: "docs/ (Dir)", sub: "1500 B" },
                f1: { x: 16, y: 152, w: 108, h: 36, label: "app.log (2000)" },
                f2: { x: 138, y: 152, w: 108, h: 36, label: "tiny.log (2)" },
                f3: { x: 345, y: 152, w: 125, h: 36, label: "readme.md (1500)" },
            };
            const E = [{ a: "root", b: "logs" }, { a: "root", b: "docs" }, { a: "logs", b: "f1" }, { a: "logs", b: "f2" }, { a: "docs", b: "f3" }];
            return sceneFrames(520, 210, N, E, [
                [{ n: { root: "n-act" } }, "Composite tree: both <code>DirNode</code> and <code>FileNode</code> expose <code>size_bytes()</code>."],
                [{ n: { root: "n-idle", logs: "n-act", f1: "n-done", f2: "n-cmp" }, e: { "root>logs": "e-act", "logs>f1": "e-done" } }, "<code>find('/', ext('.log') &amp; min_size(1000))</code> matches <code>/logs/app.log</code> (2000B), skips <code>tiny.log</code> (2B)."],
                [{ n: { docs: "n-act", f3: "n-cmp" }, e: { "root>docs": "e-act" } }, "<code>/docs/readme.md</code> fails <code>ext('.log')</code> even though size &gt;= 1000."],
                [{ n: { root: "n-done", logs: "n-done", f1: "n-done" } }, "<b>Conclusion.</b> Composite + Specification lets one traversal power unlimited file search filters."],
            ]);
        },
    };

    /* ---- 68. q-fs-composite-find ---- */
    VIZ["q-fs-composite-find"] = {
        title: "File Search: Hardcoded Methods vs Composable Specification find()",
        legend: [["lg-act", "predicate"], ["lg-done", "matched"], ["lg-out", "API bloat"]],
        options: [
            { value: "spec", label: "Composite + Specification find()" },
            { value: "hard", label: "Hardcoded Search Methods" },
        ],
        build(opt = "spec") {
            if (opt === "hard") {
                return [
                    { stage: stackHTML(rowHTML("Methods", [{ t: "find_by_ext()", c: "is-cmp" }, { t: "find_by_size()", c: "is-cmp" }, { t: "find_by_ext_and_size()", c: "is-out" }])), note: "Every combination of filters adds a brand-new method to <code>FileSystem</code>." },
                    { stage: stackHTML(rowHTML("Add Owner + Date", [{ t: "2^4 = 16 search methods!", c: "is-out" }])), note: "Exponential API bloat whenever criteria combine." },
                    { stage: stackHTML(rowHTML("Duplication", [{ t: "DFS traversal copy-pasted 16×", c: "is-out" }])), note: "Bug fixes in traversal must be edited in every method." },
                    { stage: stackHTML(rowHTML("Verdict", [{ t: "Extract Specification Predicates", c: "is-out" }])), note: "<b>Conclusion.</b> Separate tree traversal from composable filter predicates." },
                ];
            }
            return [
                { stage: stackHTML(rowHTML("Spec", [{ t: "and_spec(ext('.log'), min_size(1000))", c: "is-act" }]), rowHTML("Stack", [{ t: "/logs/app.log" }, { t: "/logs/tiny.log" }, { t: "/docs/readme.md" }])), note: "Iterative stack DFS visits each file in deterministic sorted order." },
                { stage: stackHTML(rowHTML("Check app.log", [{ t: ".log=True", c: "is-done" }, { t: "2000>=1000=True -> MATCH!", c: "is-done" }])), note: "Both predicates pass -> append <code>/logs/app.log</code>." },
                { stage: stackHTML(rowHTML("Check tiny.log & readme.md", [{ t: "tiny.log: size 2 < 1000", c: "is-out" }, { t: "readme.md: ext != .log", c: "is-out" }])), note: "Both non-matching files skipped cleanly." },
                { stage: stackHTML(rowHTML("Result", [{ t: "['/logs/app.log']", c: "is-done" }, { t: "root.size_bytes() == 3502", c: "is-done" }])), note: "<b>Conclusion.</b> One <code>find(path, predicate)</code> method handles infinite composable filter queries." },
            ];
        },
    };

    /* ---- 69. lld-editor-undo-redo ---- */
    VIZ["lld-editor-undo-redo"] = {
        title: "Q&A Unified Vote Toggle & Flip Delta Math",
        legend: [["lg-act", "vote action"], ["lg-done", "exact score + delta"]],
        build() {
            return [
                { stage: stackHTML(rowHTML("Start", [{ t: "score = 0" }, { t: "votes = {}" }]), rowHTML("Action 1", [{ t: "u1 votes +1", c: "is-act" }])), note: "<code>old=0, new=+1 -&gt; delta = +1</code>; score becomes <code>1</code>." },
                { stage: stackHTML(rowHTML("Action 2", [{ t: "u1 flips to -1", c: "is-act" }]), rowHTML("Delta", [{ t: "new(-1) - old(+1) = -2!", c: "is-done" }])), note: "Flipping upvote to downvote shifts score by <code>-2</code> (<code>1 -&gt; -1</code>) automatically!" },
                { stage: stackHTML(rowHTML("Action 3", [{ t: "u1 clicks -1 again (toggle off)", c: "is-act" }]), rowHTML("Delta", [{ t: "new(0) - old(-1) = +1", c: "is-done" }])), note: "Clicking the same vote cancels it cleanly: <code>score = 0</code> and map entry deleted." },
                { stage: stackHTML(rowHTML("Self-Vote Guard", [{ t: "author-1 votes -> ValueError!", c: "is-out" }])), note: "<b>Conclusion.</b> Storing 1 vote per <code>(user, post)</code> and computing <code>new - old</code> makes score & karma exact." },
            ];
        },
    };

    /* ---- 70. q-editor-command-undo ---- */
    VIZ["q-editor-command-undo"] = {
        title: "TextEditor Undo/Redo: Memento Snapshots vs Reversible Commands",
        legend: [["lg-act", "active cmd"], ["lg-done", "buffer state"], ["lg-out", "redo cleared"]],
        options: [
            { value: "cmd", label: "Reversible Delta Commands" },
            { value: "snap", label: "Full Memento Snapshots" },
        ],
        build(opt = "cmd") {
            if (opt === "snap") {
                return [
                    { stage: panesHTML([{ title: "Buffer", items: ["Hello World"] }, { title: "Undo Snapshots", items: ['""', '"Hello"'] }]), note: "Every edit clones and stores the entire previous string." },
                    { stage: panesHTML([{ title: "undo()", items: [{ text: '"Hello"', cls: "is-act" }] }, { title: "Redo Snapshots", items: ['"Hello World"'] }]), note: "Undo simply swaps full snapshots — trivial, zero inverse math." },
                    { stage: stackHTML(rowHTML("At 5 MB doc × 1,000 edits", [{ t: "~5 GB RAM consumed!", c: "is-out" }])), note: "Full snapshots blow up memory on large documents." },
                    { stage: stackHTML(rowHTML("Verdict", [{ t: "Great for tiny state; use Commands for large docs", c: "is-cmp" }])), note: "<b>Conclusion.</b> Switch to reversible delta Commands whenever state size grows large." },
                ];
            }
            return [
                { stage: panesHTML([{ title: "Buffer", items: [{ text: '"Hello"', cls: "is-act" }] }, { title: "undo_stack", items: ["Ins(0,'Hello World')", "Del(5,6,' World')"] }, { title: "redo_stack", items: [], empty: "empty" }]), note: "<code>DeleteCmd</code> records deleted slice <code>' World'</code> (just 6 chars!) on <code>undo_stack</code>." },
                { stage: panesHTML([{ title: "Buffer", items: [{ text: '"Hello World"', cls: "is-done" }] }, { title: "undo_stack", items: ["Ins(0,'Hello World')"] }, { title: "redo_stack", items: [{ text: "Del(5,6,' World')", cls: "is-act" }] }]), note: "<code>undo()</code> calls <code>Del.revert()</code> restoring <code>'Hello World'</code> and moves command to <code>redo_stack</code>." },
                { stage: panesHTML([{ title: "Buffer", items: [{ text: '"Hello World!"', cls: "is-done" }] }, { title: "undo_stack", items: ["Ins(0,'Hello World')", "Ins(11,'!')"] }, { title: "redo_stack", items: [{ text: "CLEARED!", cls: "is-out" }] }]), note: "New forward edit <code>Ins(11,'!')</code> clears <code>redo_stack</code> so abandoned timeline cannot corrupt offsets!" },
                { stage: stackHTML(rowHTML("Space", [{ t: "O(edited chars) instead of O(edits × doc_size)", c: "is-done" }])), note: "<b>Conclusion.</b> Reversible Commands give tiny memory footprint and safe timeline branching." },
            ];
        },
    };

    /* ---- 71. lld-testability-fakes ---- */
    VIZ["lld-testability-fakes"] = {
        title: "Testability by Design: In-Memory Fakes + Shared LSP Contract Suite",
        legend: [["lg-act", "running contract"], ["lg-done", "verified"]],
        build() {
            const N = {
                suite: { x: 18, y: 68, w: 155, h: 48, label: "Contract Test Suite", sub: "asserts invariants" },
                fake: { x: 225, y: 20, w: 145, h: 44, label: "InMemoryFake", sub: "<1ms unit test" },
                prod: { x: 225, y: 118, w: 145, h: 44, label: "PostgresAdapter", sub: "CI integration" },
                ok: { x: 420, y: 68, w: 108, h: 48, label: "LSP Proven!" },
            };
            const E = [{ a: "suite", b: "fake" }, { a: "suite", b: "prod" }, { a: "fake", b: "ok" }, { a: "prod", b: "ok" }];
            return sceneFrames(545, 195, N, E, [
                [{ n: { suite: "n-act" } }, "Write one shared contract suite testing public port invariants (never internal mock call order)."],
                [{ n: { suite: "n-idle", fake: "n-done" }, e: { "suite>fake": "e-done" } }, "Run against fast <code>InMemoryFake</code> on every local save (&lt;1ms, 0 flakes)."],
                [{ n: { suite: "n-idle", prod: "n-done" }, e: { "suite>prod": "e-done" } }, "Run the EXACT SAME suite against <code>PostgresAdapter</code> in CI so Fake and Prod never drift!"],
                [{ n: { suite: "n-done", fake: "n-done", prod: "n-done", ok: "n-done" }, e: { "fake>ok": "e-done", "prod>ok": "e-done" } }, "<b>Conclusion.</b> Contract tests prove LSP mechanically and keep unit tests fast and refactor-safe."],
            ]);
        },
    };

    /* ---- 72. q-di-deterministic-test ---- */
    VIZ["q-di-deterministic-test"] = {
        title: "CouponRedeemer: Wall-Clock Global State vs Injected Deterministic Ports",
        legend: [["lg-act", "test step"], ["lg-done", "deterministic"], ["lg-out", "flaky / coupled"]],
        options: [
            { value: "di", label: "Injected FakeRepo + Clock + IDGen" },
            { value: "global", label: "Global Dict + time.time()" },
        ],
        build(opt = "di") {
            if (opt === "global") {
                return [
                    { stage: stackHTML(rowHTML("Coupled", [{ t: "GLOBAL_COUPONS", c: "is-out" }, { t: "time.time()", c: "is-out" }])), note: "Global state leaks between tests; wall-clock time cannot simulate exact expiry boundary." },
                    { stage: stackHTML(rowHTML("Test Expiry", [{ t: "sleep(100)?? or monkey-patch!", c: "is-out" }])), note: "Tests become slow, flaky, or coupled to private module imports." },
                    { stage: stackHTML(rowHTML("Order Bug", [{ t: "Test 2 sees used=True from Test 1!", c: "is-out" }])), note: "Shared globals break parallel test execution." },
                    { stage: stackHTML(rowHTML("Verdict", [{ t: "Inject Clock, Repo & IDGen", c: "is-out" }])), note: "<b>Conclusion.</b> Hard-to-test code is a direct symptom of hidden dependencies." },
                ];
            }
            return [
                { stage: stackHTML(rowHTML("Ports", [{ t: "FakeCouponRepo" }, { t: "clock() = 50", c: "is-act" }, { t: "id_gen -> R-1" }])), note: "All three external dependencies injected cleanly at construction." },
                { stage: stackHTML(rowHTML("redeem('SAVE10')", [{ t: "50 < 100 -> (True, 'R-1')", c: "is-done" }]), rowHTML("redeem('SAVE10') #2", [{ t: "(False, 'ALREADY_USED')", c: "is-cmp" }])), note: "Valid redemption and duplicate rejection verified instantaneously." },
                { stage: stackHTML(rowHTML("redeem('OLD')", [{ t: "50 >= 50 -> (False, 'EXPIRED')", c: "is-done" }])), note: "Exact boundary condition (<code>now == expires_at</code>) tested in 0.01ms with zero sleeps!" },
                { stage: stackHTML(rowHTML("Result", [{ t: "100% reproducible · 0 flakes · <1ms", c: "is-done" }])), note: "<b>Conclusion.</b> Constructor injection of Clock, Repo, and IDGen turns flaky tests into instant proofs." },
            ];
        },
    };

    /* ---- 73. lld-expand-contract-api ---- */
    VIZ["lld-expand-contract-api"] = {
        title: "Expand-Contract Safe Public API Evolution Under Hyrum's Law",
        legend: [["lg-act", "active phase"], ["lg-done", "safe state"], ["lg-out", "deprecated"]],
        build() {
            const N = {
                v1: { x: 20, y: 68, w: 135, h: 48, label: "1. Legacy v1", sub: "charge(cents)" },
                v2: { x: 198, y: 68, w: 155, h: 48, label: "2. Expand + Delegate", sub: "charge() -> charge_money()" },
                v3: { x: 396, y: 68, w: 135, h: 48, label: "3. Contract v2", sub: "charge_money(Money)" },
            };
            return sceneFrames(548, 165, N, [{ a: "v1", b: "v2" }, { a: "v2", b: "v3" }], [
                [{ n: { v1: "n-act" } }, "Phase 0: Existing callers depend on <code>charge(cents)</code> (Hyrum's Law forbids sudden breaking deletes)."],
                [{ n: { v1: "n-idle", v2: "n-act" }, e: { "v1>v2": "e-act" } }, "<b>Expand:</b> add <code>charge_money(Money)</code> and make legacy <code>charge(cents)</code> delegate to it + count deprecations."],
                [{ n: { v2: "n-done" } }, "<b>Migrate:</b> callers switch gradually with zero downtime while logic lives in ONE single place."],
                [{ n: { v1: "n-ghost", v2: "n-done", v3: "n-done" }, e: { "v2>v3": "e-done" } }, "<b>Conclusion.</b> <b>Contract:</b> delete legacy <code>charge()</code> safely only once deprecation counter hits zero."],
            ]);
        },
    };

    /* ---- 74. q-refactor-feature-envy ---- */
    VIZ["q-refactor-feature-envy"] = {
        title: "Refactoring Feature Envy & Shotgun Surgery into ShippingPolicy",
        legend: [["lg-act", "single policy"], ["lg-done", "clean"], ["lg-out", "duplicated rule"]],
        options: [
            { value: "clean", label: "Order + Single ShippingPolicy" },
            { value: "envy", label: "Feature Envy + Duplicated Math" },
        ],
        build(opt = "clean") {
            if (opt === "envy") {
                return [
                    { stage: stackHTML(rowHTML("Checkout", [{ t: "order.customer.address.country == 'US' ? 500 : 2000", c: "is-out" }]), rowHTML("Invoice", [{ t: "order.customer.address.country == 'US' ? 500 : 2000", c: "is-out" }])), note: "Train-wreck Law of Demeter violation + duplicated shipping logic across 2 modules!" },
                    { stage: stackHTML(rowHTML("Rate Change", [{ t: "Add CA=1200 -> Shotgun Surgery!", c: "is-out" }])), note: "Editing one place and forgetting the other makes invoice disagree with checkout!" },
                    { stage: stackHTML(rowHTML("Smells", [{ t: "Feature Envy + Shotgun Surgery", c: "is-out" }])), note: "Two classic Fowler smells working together to create silent billing bugs." },
                    { stage: stackHTML(rowHTML("Verdict", [{ t: "Centralize knowledge into one expert", c: "is-out" }])), note: "<b>Conclusion.</b> Move shared domain rules to one authoritative owner." },
                ];
            }
            return [
                { stage: stackHTML(rowHTML("Order", [{ t: "destination_country() -> 'UK'", c: "is-done" }]), rowHTML("ShippingPolicy", [{ t: "RATES = {US:500, CA:1200, default:2000}", c: "is-act" }])), note: "<code>Order</code> hides nested address layout (Law of Demeter); <code>ShippingPolicy</code> owns all rates." },
                { stage: stackHTML(rowHTML("Checkout", [{ t: "3000 + policy.fee_for(order) = 5000", c: "is-done" }]), rowHTML("Invoice", [{ t: "sub=3000, ship=2000", c: "is-done" }])), note: "Both callers ask the exact same authoritative policy." },
                { stage: stackHTML(rowHTML("Add JP=1800", [{ t: "1 line added to ShippingPolicy.RATES", c: "is-done" }])), note: "Checkout and Invoice stay 100% synchronized automatically." },
                { stage: stackHTML(rowHTML("Outcome", [{ t: "Zero Feature Envy · Zero Shotgun Surgery", c: "is-done" }])), note: "<b>Conclusion.</b> Small, behavior-preserving refactors eliminate duplication cleanly." },
            ];
        },
    };

    /* ---- 75. lld-archetype-router ---- */
    VIZ["lld-archetype-router"] = {
        title: "LLD Problem-Solving Router: 7 Archetypes -> Core Blueprint",
        legend: [["lg-act", "signal"], ["lg-done", "blueprint"]],
        build() {
            return [
                { stage: stackHTML(rowHTML("1. Lifecycle / FSM", [{ t: "Vending, Order, Breaker", c: "is-act" }, { t: "-> State Pattern + Atomic Checks", c: "is-done" }]), rowHTML("2. Resource Pools", [{ t: "Parking, Locker", c: "is-act" }, { t: "-> Typed Heaps + Allocation Strategy", c: "is-done" }])), note: "Archetypes 1–2: explicit transition tables and per-size indexed pools." },
                { stage: stackHTML(rowHTML("3. Booking / Intervals", [{ t: "Movie, Hotel, Car", c: "is-act" }, { t: "-> [start,end) + TTL Hold + Canonical Locks", c: "is-done" }]), rowHTML("4. Spatial Dispatch", [{ t: "Uber, Elevator", c: "is-act" }, { t: "-> Grid / LOOK Heaps + Atomic Claim", c: "is-done" }])), note: "Archetypes 3–4: time/space indexes paired with contention-safe leases." },
                { stage: stackHTML(rowHTML("5. Financial / Ledger", [{ t: "Wallet, Splitwise, ATM", c: "is-act" }, { t: "-> Integer Cents + Double-Entry + Idempotency", c: "is-done" }]), rowHTML("6. Infra Libraries", [{ t: "Cache, RateLimit, Log, Sched", c: "is-act" }, { t: "-> O(1)/O(log N) DS + Striping + Backpressure", c: "is-done" }])), note: "Archetypes 5–6: strict accounting invariants and high-throughput concurrency." },
                { stage: stackHTML(rowHTML("7. Rules / Trees / Undo", [{ t: "Chess, FS, Promo, Editor", c: "is-act" }, { t: "-> Composite + Spec + Two-Stage + Command", c: "is-done" }])), note: "<b>Conclusion.</b> Classify any unseen LLD prompt into 1–2 archetypes first, then assemble the proven invariants and seams." },
            ];
        },
    };

    /* ---- 76. lld-mental-models-gallery ---- */
    VIZ["lld-mental-models-gallery"] = {
        title: "6 Scratchpad Visualisations & Their Core Invariants",
        legend: [["lg-act", "visual lens"], ["lg-done", "invariant to watch"]],
        build() {
            return [
                { stage: stackHTML(rowHTML("1. Secret-Box", [{ t: "Tall deep modules", c: "is-act" }, { t: "Invariant: 1 secret = 1 box", c: "is-done" }]), rowHTML("2. Aggregate Vault", [{ t: "Dashed perimeter + 1 door", c: "is-act" }, { t: "Invariant: 0 direct child mutation", c: "is-done" }])), note: "Draw #1 and #2 to check modularity and DDD consistency boundaries." },
                { stage: stackHTML(rowHTML("3. State Interlock", [{ t: "Circles + guarded arrows", c: "is-act" }, { t: "Invariant: missing arrow = illegal", c: "is-done" }]), rowHTML("4. Contention Timeline", [{ t: "2 lifelines + lock brackets", c: "is-act" }, { t: "Invariant: 0 overlapping locks / cycles", c: "is-done" }])), note: "Draw #3 and #4 to catch lifecycle bugs and race conditions before writing code." },
                { stage: stackHTML(rowHTML("5. Pointer / Index Map", [{ t: "Hash -> DLL / Heap / Grid", c: "is-act" }, { t: "Invariant: primary + index updated together", c: "is-done" }]), rowHTML("6. Dependency Compass", [{ t: "Concentric Hexagonal rings", c: "is-act" }, { t: "Invariant: all imports point inward", c: "is-done" }])), note: "Draw #5 and #6 to verify Big-O latency and clean testability boundaries." },
                { stage: stackHTML(rowHTML("Workflow", [{ t: "Stuck? Sketch the matching visual model for 60 seconds!", c: "is-done" }])), note: "<b>Conclusion.</b> Holding the right visual picture and its single invariant makes complex LLD choices obvious." },
            ];
        },
    };
});
