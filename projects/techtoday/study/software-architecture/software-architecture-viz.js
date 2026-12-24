/* ==========================================================================
   TechToday - Software Architecture Course Animations
   Registers onto window.COURSE_VIZ_PLUGINS before software-architecture-study.js mounts them.

   Widgets are written in a small step language: "tokens :: note".
   Token suffixes set state: * active, + ok, ! failed, ? waiting, ~ ghost.
   Underscores in labels become spaces. A note starting with !! is the conclusion.
   ========================================================================== */

window.COURSE_VIZ_PLUGINS = window.COURSE_VIZ_PLUGINS || [];

window.COURSE_VIZ_PLUGINS.push((api) => {
    const { VIZ, esc, svgHTML, boxHTML, capHTML, seqHTML, dataGridHTML, scene, rowHTML, stackHTML } = api;

    const SUFFIX = { "*": "act", "+": "done", "!": "out", "?": "cmp", "~": "ghost" };
    const LEGEND = [["act", "active"], ["done", "ok / done"], ["out", "failed / rejected"], ["cmp", "waiting / degraded"]];
    const sp = (s) => s.replace(/_/g, " ");

    /* Split "name*" into its text and its state */
    const mark = (tok) => {
        const st = tok.length > 1 ? SUFFIX[tok.slice(-1)] : undefined;
        return st ? [tok.slice(0, -1), st] : [tok, ""];
    };

    const noteHTML = (raw) => {
        const text = raw.trim();
        const end = text.startsWith("!!");
        const html = esc(end ? text.slice(2).trim() : text)
            .replace(/`([^`]+)`/g, "<code>$1</code>")
            .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
        return end ? `<b>Conclusion.</b> ${html}` : html;
    };

    const split = (step) => {
        const i = step.indexOf("::");
        return [step.slice(0, i).trim(), step.slice(i + 2)];
    };

    /* Register a widget: steps is an array, or { value: [label, steps, extra] } for variants */
    const register = (name, title, steps, render, legend) => {
        const flat = Array.isArray(steps) ? steps : Object.values(steps).flatMap((v) => v[1]);
        const used = new Set(flat.flatMap((s) => split(s)[0].split(/[\s,;|]+/).map((t) => mark(t)[1])));
        const names = legend ? legend.split("|") : [];
        VIZ[name] = {
            title,
            legend: LEGEND.map(([k, l], i) => [k, names[i] || l]).filter(([k]) => used.has(k)).map(([k, l]) => [`lg-${k}`, l]),
            build(opt) {
                const variant = Array.isArray(steps) ? null : steps[opt] || Object.values(steps)[0];
                const list = variant ? variant[1] : steps;
                const draw = render(list, variant ? variant.slice(2) : []);
                return list.map((s, i) => {
                    const [toks, note] = split(s);
                    return { stage: draw(toks, i), note: noteHTML(note) };
                });
            },
        };
        if (!Array.isArray(steps)) {
            VIZ[name].options = Object.entries(steps).map(([value, v]) => ({ value, label: v[0] }));
        }
    };

    /* Architecture diagram. nodes: "id:Label@col,row"; edges: "a>b:label"; step "&" keeps the previous state */
    const flow = (name, title, nodes, edges, steps, o = {}) =>
        register(name, title, steps, (list, extra) => {
            const N = {};
            const px = o.px || 168;
            const py = o.py || 80;
            let W = 0;
            let H = 0;
            (extra[0] || nodes).trim().split(/\s+/).forEach((t) => {
                const [, id, label, c, r] = t.match(/^(\w+):(.+)@([\d.]+),([\d.]+)$/);
                const w = Math.max(96, label.length * 8 + 22);
                const n = { x: 14 + c * px + (px - 34 - w) / 2, y: 30 + r * py, w, h: 38, label: sp(label) };
                N[id] = n;
                W = Math.max(W, n.x + w + 14);
                H = Math.max(H, n.y + 62);
            });
            const minX = Math.min(...Object.values(N).map((n) => n.x));
            Object.values(N).forEach((n) => (n.x += 14 - minX));
            W += 14 - minX;
            const E = (extra[1] || edges).trim().split(/\s+/).map((t) => {
                const [ab, label] = t.split(":");
                const [a, b] = ab.split(">");
                return { a, b, id: ab, label: label ? sp(label) : "" };
            });
            E.forEach((e) => {
                if (E.some((x) => x.a === e.b && x.b === e.a)) e.off = 7;
            });
            let st = null;
            return (toks, i) => {
                if (i === 0 || !toks.startsWith("&")) st = { n: {}, e: {}, sub: {}, elabel: {}, caps: [] };
                else st = { n: { ...st.n }, e: { ...st.e }, sub: { ...st.sub }, elabel: { ...st.elabel }, caps: [] };
                toks.replace(/^&\s*/, "").split(/\s+/).filter(Boolean).forEach((tok) => {
                    if (tok[0] === "^") return st.caps.push([W / 2, 16, sp(tok.slice(1))]);
                    const eq = tok.indexOf("=");
                    if (eq > 0) {
                        const key = tok.slice(0, eq);
                        (key.includes(">") ? st.elabel : st.sub)[key] = sp(tok.slice(eq + 1));
                        return;
                    }
                    const [id, s] = mark(tok);
                    if (id.includes(">")) st.e[id] = s === "done" ? "e-done" : s === "ghost" ? "hide" : s ? "e-act" : "e-idle";
                    else st.n[id] = s ? `n-${s}` : "n-idle";
                });
                return scene(W, H, N, E, st);
            };
        }, o.legend);

    /* Sequence diagram. lanes "A|B|C"; step "0>1 label :: note" or "@1 local note :: note" */
    const seq = (name, title, lanes, steps, o = {}) => {
        register(name, title, steps, (list, extra) => {
            const names = (extra[0] || lanes).split("|");
            const gap = o.gap || 210;
            const L = names.map((label, i) => ({ x: 94 + i * gap, label: label.trim() }));
            const W = 188 + (names.length - 1) * gap;
            const H = 104 + list.length * 32;
            const rows = list.map((s) => split(s)[0]);
            return (_, i) => {
                const msgs = [];
                const marks = [];
                rows.slice(0, i + 1).forEach((r, k) => {
                    const y = 92 + k * 32;
                    const m = r.match(/^(\d)>(\d)([!+*?]?)\s*(.*)$/);
                    if (m) msgs.push({ from: +m[1], to: +m[2], y, text: m[4], state: k === i ? "e-act" : m[3] === "!" ? "e-idle" : "e-done" });
                    const a = r.match(/^@(\d)\s+(.*)$/);
                    if (a) marks.push({ x: L[+a[1]].x, y, text: a[2] });
                });
                return seqHTML(W, H, L, msgs, marks);
            };
        });
        VIZ[name].legend = [["lg-act", "this step"], ["lg-done", "already happened"]];
    };

    /* Labelled rows of chips: "Queue: j1 j2* | Worker: j0+" */
    const rows = (name, title, steps, legend) =>
        register(name, title, steps, () => (toks) =>
            stackHTML(...toks.split("|").map((r) => {
                const i = r.indexOf(":");
                const chips = r.slice(i + 1).trim().split(/\s+/).filter(Boolean).map((t) => {
                    const [text, s] = mark(t);
                    return { t: sp(text), c: s ? `is-${s}` : "" };
                });
                return rowHTML(sp(r.slice(0, i).trim()), chips.length ? chips : [{ t: "empty", c: "is-ghost" }]);
            })), legend);

    /* Labelled horizontal bars on one shared scale: "p50=20* p99=900!" */
    const bars = (name, title, steps, legend, unit = "") =>
        register(name, title, steps, (list) => {
            const parse = (s) => split(s)[0].split(/\s+/).filter(Boolean).map((t) => {
                const [body, st] = mark(t);
                const i = body.lastIndexOf("=");
                return { label: sp(body.slice(0, i)), v: Number(body.slice(i + 1)), st };
            });
            const max = Math.max(...list.flatMap((s) => parse(s).map((b) => b.v)), 1);
            return (toks) => {
                const bs = parse(`${toks} ::`);
                const left = Math.max(...bs.map((b) => b.label.length)) * 7.4 + 22;
                let s = "";
                bs.forEach((b, i) => {
                    const y = 12 + i * 36;
                    const w = Math.max(3, (b.v / max) * 330);
                    s += capHTML(left - 8, y + 14, b.label, "end");
                    s += `<rect x="${left}" y="${y}" width="${w.toFixed(1)}" height="24" rx="5" class="n-${b.st || "idle"}" stroke-width="2"/>`;
                    s += capHTML(left + w + 8, y + 14, `${b.v.toLocaleString("en-US")}${unit}`, "start");
                });
                return svgHTML(left + 440, 18 + bs.length * 36, s);
            };
        }, legend);

    /* Text grid: rows split by ";", cells by ",", first row is the header */
    const grid = (name, title, steps, legend) =>
        register(name, title, steps, () => (toks) => {
            const marks = {};
            const data = toks.split(";").map((r, y) => r.split(",").map((c, x) => {
                const [text, s] = mark(c.trim());
                if (y === 0) marks[`${y},${x}`] = "is-head";
                else if (s && s !== "ghost") marks[`${y},${x}`] = `is-${s === "out" ? "cmp" : s}`;
                return sp(text);
            }));
            return dataGridHTML(data, marks);
        }, legend);

    bars("sa-reversal-cost", "Days needed to undo a decision, by how late you undo it", [
        "Rename_method=1 :: Some decisions stay cheap for ever. A rename is a button in your editor.",
        "Rename_method=1 Swap_library=3* :: Replacing a library used in one place takes a few days.",
        "Rename_method=1 Swap_library=3 Split_module=20* :: Splitting a module means moving code and tests: weeks.",
        "Rename_method=1 Swap_library=3 Split_module=20 Change_data_owner=90! :: Changing who owns the data means migrating live rows and every reader: months.",
        "Swap_library_today=3+ Swap_library_in_2_years=40! :: The same decision gets more expensive with time, because more code grows around it.",
        "Swap_library_today=3+ Swap_library_in_2_years=40! With_a_boundary=4+ :: A boundary stops that growth. Only the code behind it has to change.",
        "Rename_method=1+ With_a_boundary=4+ Change_data_owner=90? :: So spend your attention on the long bars, and use boundaries to shorten them.",
        "Rename_method=1+ With_a_boundary=4+ Change_data_owner=90! :: !!A decision is architectural when undoing it is expensive. Decide the cheap ones fast and buy time on the costly ones.",
    ], "being added|cheap to undo|expensive to undo|needs analysis", " days");

    bars("q-undo-bill", "Undo bill in person-days", [
        "Tabs_or_spaces=1* :: `1 team x 1 day`. Let a formatter decide.",
        "Tabs_or_spaces=1 Date_library=5* :: `1 team x 5 days`. The team picks one and moves on.",
        "Tabs_or_spaces=1 Date_library=5 Event_format=120* :: `8 teams x 15 days`. Every consumer must change together.",
        "Tabs_or_spaces=1 Date_library=5 Event_format=120 Shared_database=240* :: `6 teams x 40 days`. Untangling shared tables is the worst of all.",
        "Tabs_or_spaces=1+ Date_library=5+ Event_format=120 Shared_database=240 :: Two decisions are below the 50-day line: just decide.",
        "Tabs_or_spaces=1+ Date_library=5+ Event_format=120! Shared_database=240! :: Two are far above it: compare options and record the result.",
        "Event_format=120! Versioned_event=30? Shared_database=240! :: A version field from day one would cut the event bill, because old and new can live side by side.",
        "Tabs_or_spaces=1+ Date_library=5+ Event_format=120! Shared_database=240! :: !!Rough numbers are enough. When two bills differ by a factor of fifty, you know where to spend the afternoon.",
    ], "being scored|just decide|analyse|reduced");

    grid("sa-tradeoff-slider", "Push one quality up and watch the others move", [
        "Quality, One process, + second copy, + split in two, + events ; Simplicity, high, ?, ?, ? ; Availability, low, ?, ?, ? ; Consistency, high, ?, ?, ? :: Start with one process and one database. Simple and consistent, but a crash takes everything down.",
        "Quality, One process, + second copy, + split in two, + events ; Simplicity, high, medium?, ., . ; Availability, low, high*, ., . ; Consistency, high, high, ., . :: Add a second copy. **Availability** rises. **Simplicity** pays: you now need a load balancer and stateless code.",
        "Quality, One process, + second copy, + split in two, + events ; Simplicity, high, medium, low!, . ; Availability, low, high, medium?, . ; Consistency, high, high, medium?, . :: Split into two services so teams can deploy alone. Now a request can fail halfway.",
        "Quality, One process, + second copy, + split in two, + events ; Simplicity, high, medium, low, low! ; Availability, low, high, medium, high* ; Consistency, high, high, medium, low! :: Connect them with events. One can be down while the other works, but they disagree for a while.",
        "Quality, One process, + second copy, + split in two, + events ; Simplicity, high+, medium, low, low ; Availability, low, high+, medium, high+ ; Consistency, high+, high+, medium, low :: Look along the rows. No column is best in every row.",
        "Quality, One process, + second copy, + split in two, + events ; Simplicity, high+, medium, low, low ; Availability, low!, high, medium, high ; Consistency, high+, high, medium, low :: An internal report tool cares about simplicity: column one is right.",
        "Quality, One process, + second copy, + split in two, + events ; Simplicity, high, medium, low?, low? ; Availability, low, high, medium, high+ ; Consistency, high, high, medium, low? :: A checkout with many teams may accept the last column and its price.",
        "Quality, One process, + second copy, + split in two, + events ; Simplicity, high+, medium, low, low ; Availability, low, high+, medium, high+ ; Consistency, high+, high+, medium, low :: !!Every step bought one quality with another. The skill is knowing which row matters most here.",
    ], "improved|best in row|got worse|partly worse");

    bars("q-sensitivity", "Total score as the weight of scaling grows", [
        "Monolith=36+ Microservices=21 :: Weight of scaling is `1`: the monolith leads clearly.",
        "Monolith=38+ Microservices=26 :: Weight `2`. Each step gives the monolith 2 points and microservices 5.",
        "Monolith=40+ Microservices=31 :: Weight `3`. The gap closes by 3 points every time.",
        "Monolith=42+ Microservices=36 :: Weight `4`.",
        "Monolith=44+ Microservices=41 :: Weight `5`. Still the monolith, but only just.",
        "Monolith=46? Microservices=46? :: Weight `6`: a **tie**. This is the tipping point.",
        "Monolith=48 Microservices=51+ :: Weight `7`: the winner has changed.",
        "Monolith=46? Microservices=46? :: !!Do not argue about scores. Ask the business one question: is scaling really worth twice as much as simplicity here?",
    ], "active|leader|out|tied");

    rows("q-hidden-costs", "Loading the other side of the scales", [
        "Gains: faster_reads+ | Costs: ? :: The proposal lists one gain and no costs. That is the warning sign.",
        "Gains: faster_reads+ less_DB_load+ | Costs: ? :: Add the second gain honestly: the database does 20 times less work.",
        "Quality: consistency* | Costs: 6000_stale_views/day! :: Ask what happens to **consistency**. Prices can be ten minutes old.",
        "Quality: resilience* | Costs: 6000_stale_views/day! cold_start_20x! :: Ask about **resilience**. An empty cache sends the full load to a database that is no longer used to it.",
        "Quality: operations* | Costs: 6000_stale_views/day! cold_start_20x! one_more_system! :: Ask about **operations**. Someone must run, patch and watch it.",
        "Mitigate: live_price_at_checkout* warm-up_script* | Costs: 6000_stale_views/day? cold_start_20x? one_more_system! :: Two of the costs can be reduced. Write down how.",
        "Decision: cache_product_page+ never_cache_checkout+ | Costs: accepted_and_written_down+ :: The cache is still a good idea, but now for one page and with rules.",
        "Decision: cache_product_page+ never_cache_checkout+ :: !!An option without a downside is an option you have not studied yet. Ask \"what gets worse?\" for each quality.",
    ], "asking / acting|gain or settled|cost|cost reduced");

    rows("sa-drivers-funnel", "From a conversation to three drivers", [
        "Heard: sell_tickets sale_at_10:00 four_people card_audit modern_stack maybe_global :: Everything a stakeholder said in one meeting.",
        "Heard: sell_tickets* sale_at_10:00 four_people card_audit modern_stack maybe_global | Features: sell_tickets* :: `sell tickets` is a **feature**. Almost any structure can do it.",
        "Features: sell_tickets | Constraints: four_people* card_rules* :: These are not up for debate. They are **constraints**.",
        "Constraints: four_people card_rules | Characteristics: elasticity* consistency* security* :: The rest is translated: the 10:00 spike is **elasticity**, no double sale is **consistency**, the audit is **security**.",
        "Characteristics: elasticity consistency security | Rejected: modern_stack! :: \"Modern stack\" influences no quality. It is a preference.",
        "Characteristics: elasticity consistency security | Rejected: modern_stack! maybe_global? :: \"Maybe global\" is a guess. Note it, but do not pay for it now.",
        "Constraints: four_people+ card_rules+ | Shape: use_hosted_payment+ few_moving_parts+ :: Constraints remove options first: a hosted card page and very few parts.",
        "Characteristics: elasticity+ consistency+ security+ | Shape: waiting_room+ single_seat_ledger+ hosted_payment+ :: !!Three qualities and two constraints already point to the structure. The feature list never did.",
    ], "being sorted|settled|rejected|parked");

    bars("q-driver-votes", "Four stakeholders, three votes each", [
        "Security=0 Deployability=0 Availability=0 Scalability=0 Usability=0 Languages=0 :: Everybody gets three votes. Before voting, all six were called \"critical\".",
        "Security=1* Deployability=1* Availability=1* Scalability=0 Usability=0 Languages=0 :: The first person votes.",
        "Security=2* Deployability=2* Availability=1 Scalability=1* Usability=0 Languages=0 :: The second one cares about growth.",
        "Security=3* Deployability=2 Availability=2* Scalability=1 Usability=1* Languages=0 :: The third one works with customers.",
        "Security=4* Deployability=3* Availability=2 Scalability=1 Usability=1 Languages=1* :: The fourth one completes the picture.",
        "Security=4+ Deployability=3+ Availability=2+ Scalability=1 Usability=1 Languages=1 :: The top three become the drivers.",
        "Security=4+ Deployability=3+ Availability=2+ Scalability=1? Usability=1? Languages=1? :: The others are not ignored. They get \"good enough\" instead of special design.",
        "Security=4+ Deployability=3+ Availability=2+ :: !!Limited votes force a choice. The losers matter as much as the winners: now everybody knows what will not be optimised.",
    ], "just voted|driver|out|good enough", "");

    flow("q-same-feature", "Order food online, twice", "u:Customer@0,1 m:One_App@1,1 d:Database@2,1", "u>m m>d", {
        a: ["Company A: one restaurant", [
            "u m d :: One customer flow, 80 orders a day.",
            "u* u>m* m* m=80_orders/day :: One small application is almost idle.",
            "m>d* d* m+ :: One database keeps everything consistent for free.",
            "m! m=crash u=calls_by_phone :: It crashes sometimes. The customer phones the restaurant instead.",
            "m+ m=restarted d+ u :: The nephew restarts it. No on-call team, no broker.",
            "u+ m+ d+ u>m+ m>d+ :: More parts would add failures without helping any driver.",
            "u+ m+ d+ :: !!One team and low load ask for the fewest possible moving parts.",
        ]],
        b: ["Company B: 40,000 restaurants", [
            "u o q k p :: The same feature, but 30 teams and a dinner peak of 25 times the afternoon.",
            "u* u>o* o* o=25x_peak :: At 19:00 orders arrive much faster than kitchens can confirm.",
            "o>q* q* q=absorbs_peak :: A queue accepts orders at once and lets kitchens catch up.",
            "q>k* k* q+ :: The kitchen team works through the queue at its own speed.",
            "o>p* p* k :: Payments belong to another team with its own release rhythm.",
            "k! k=deploying q? q=waits o+ p+ :: The kitchen service restarts during a deploy. Orders keep coming in.",
            "k+ q+ o+ p+ u+ :: Each part exists because of a driver: the peak, or team independence.",
            "k+ q+ o+ p+ u+ :: !!Same feature, other drivers, other structure. Copying B's diagram would sink A.",
        ], "u:Customer@0,1 o:Ordering@1,1 q:Queue@2,0.4 k:Kitchen@3,0.4 p:Payments@2,1.8", "u>o o>q q>k o>p"],
    });

    flow("sa-scenario-parts", "The six parts of an availability scenario", "s:Source@0,0.6 a:Artifact@1.6,0.6 r:Response@3.2,0.6 m:Measure@4.6,0.6 e:Environment@1.6,2", "s>a:stimulus a>r e>a:context r>m", [
        "s a~ r~ m~ e~ s>a~ a>r~ e>a~ r>m~ :: Start with an empty form. Each box is a question to ask.",
        "s* s=a_failed_server a~ r~ m~ e~ s>a~ a>r~ e>a~ r>m~ :: **Source:** who or what causes it? Here: a server.",
        "& s+ s>a* s>a=crashes :: **Stimulus:** what happens? It crashes.",
        "& a* a=checkout s>a+ :: **Artifact:** which part is hit? The checkout service.",
        "& a+ e* e=Friday_peak e>a* :: **Environment:** when? At Friday peak, not at 3 a.m.",
        "& e+ e>a+ r* a>r* r=keeps_selling :: **Response:** what should the system do? Keep accepting orders.",
        "& r+ a>r+ m* r>m* m=errors_<_0.1% :: **Measure:** how do we know? Fewer than 0.1% errors, normal again in 30 s.",
        "& m+ r>m+ :: Now a test can crash a server at peak and check one number.",
        "& ^testable :: !!A quality without a measure is a wish. The six parts turn it into a drill you can pass or fail.",
    ], { px: 160, legend: "being filled in|filled in" });

    grid("q-vague-to-testable", "Filling in the form", [
        "Slot, Reliable, New reports, Fast search ; Source, ., ., . ; Stimulus, ., ., . ; Environment, ., ., . ; Response, is reliable, easy, fast ; Measure, ., ., . :: Three requirements as written. Only one of six slots has content.",
        "Slot, Reliable, New reports, Fast search ; Source, ?, analyst*, shopper* ; Stimulus, ?, wants a report*, searches* ; Environment, ., ., . ; Response, is reliable, easy, fast ; Measure, ., ., . :: Ask **who** does **what**. For \"reliable\" nobody can say yet.",
        "Slot, Reliable, New reports, Fast search ; Source, server*, analyst, shopper ; Stimulus, crashes*, wants a report, searches ; Environment, ., ., . ; Response, is reliable, easy, fast ; Measure, ., ., . :: \"What went wrong last time?\" A server crashed. Now we have a story.",
        "Slot, Reliable, New reports, Fast search ; Source, server, analyst, shopper ; Stimulus, crashes, wants a report, searches ; Environment, at peak*, normal week*, sale day* ; Response, is reliable, easy, fast ; Measure, ., ., . :: Ask **when**. The answer changes the design.",
        "Slot, Reliable, New reports, Fast search ; Source, server, analyst, shopper ; Stimulus, crashes, wants a report, searches ; Environment, at peak, normal week, sale day ; Response, orders continue*, one module changes*, results shown* ; Measure, ., ., . :: Replace adjectives with behaviour.",
        "Slot, Reliable, New reports, Fast search ; Source, server, analyst, shopper ; Stimulus, crashes, wants a report, searches ; Environment, at peak, normal week, sale day ; Response, orders continue, one module changes, results shown ; Measure, quickly!, soon!, fast! :: Careful: adjectives try to sneak back into the last row.",
        "Slot, Reliable, New reports, Fast search ; Source, server, analyst, shopper ; Stimulus, crashes, wants a report, searches ; Environment, at peak, normal week, sale day ; Response, orders continue, one module changes, results shown ; Measure, < 0.1% errors+, < 3 days+, p95 < 400 ms+ :: Numbers with units. Each column can now fail a test.",
        "Slot, Reliable, New reports, Fast search ; Measure, < 0.1% errors+, < 3 days+, p95 < 400 ms+ :: !!If a requirement cannot fail, it cannot guide a design. Keep asking until the last row holds a number.",
    ], "just asked|testable|not measurable");

    flow("q-scenario-gates", "Each scenario is a gate", "d:Design@0,1 g1:Speed_gate@1,1 g2:Failure_gate@2,1 g3:Fresh_gate@3,1 ok:Accepted@4,1", "d>g1 g1>g2 g2>g3 g3>ok", {
        a: ["Design A: synchronous calls", [
            "d=A:_sync_calls g1=<_800_ms g2=0_lost g3=<_5_s :: Design A walks up to the gates.",
            "d* d>g1* g1* g1=650_ms :: Checkout takes `650 ms`. The limit is 800.",
            "g1+ d>g1+ g1=pass g2 :: Passed. Being 150 ms faster than needed earns nothing extra.",
            "g1+ g1>g2* g2* g2=email_down :: Now the email provider goes down.",
            "g1+ g2! g2=12_lost :: Checkout waits for email and fails. Twelve orders are lost.",
            "g1+ g2! g3? ok~ :: Its 1-second freshness does not help. It never gets there.",
            "g1+ g2! g3? ok~ :: !!Design A is out, even though one of its numbers is the best in the table.",
        ]],
        b: ["Design B: queue", [
            "d=B:_queue g1=<_800_ms g2=0_lost g3=<_5_s :: Design B walks up to the gates.",
            "d* d>g1* g1* g1=300_ms :: Checkout only stores the order and adds a message.",
            "g1+ g1>g2* g2* g2=email_down :: The email provider goes down again.",
            "g1+ g2+ g2=0_lost :: The message waits in the queue. No order is lost.",
            "g1+ g2+ g2>g3* g3* g3=3_s :: Stock is updated 3 seconds later. Slower than A.",
            "g1+ g2+ g3+ g3=pass :: But the limit is 5 seconds, so it passes.",
            "g1+ g2+ g3+ g3>ok+ ok+ :: !!B passes every gate. Compare designs with the limits, not with each other.",
        ]],
    }, { legend: "being checked|passed|failed|not reached" });

    flow("sa-change-travel", "Add one field to an order. Which modules must change?", "o:Orders@0,1 i:Invoices@1.5,0 s:Shipping@1.5,1 r:Reports@1.5,2 d:Shared_table@3,1", "i>o s>o r>d o>d", [
        "o i s r d :: Four modules. Invoices and shipping call orders. Reports reads the orders table directly.",
        "o* o=new_field :: The change starts in **orders**.",
        "& i* s* i>o* s>o* :: Callers that look inside the order object must follow.",
        "& o>d* d* i? s? :: The table changes too, because orders owns that column.",
        "& r! r>d* r=broken_report :: The report breaks. Nobody expected it: there is **no call** between reports and orders.",
        "o* i+ s+ r! d* ^hidden_coupling_through_the_table :: Shared data couples as strongly as a call, but invisibly.",
        "o* i+ s+ r+ d r>d~ r=asks_orders :: Let reports ask orders for data through its interface. The hidden link is gone.",
        "o* i+ s+ r+ d+ r>d~ o=change_stays_here :: !!Good structure is measured by how far a change travels. One coloured box is the goal.",
    ], { px: 175, legend: "changing|safe|broken|affected" });

    rows("q-status-three", "Weakening the agreement about \"3\"", [
        "orders: status==3 | invoices: status==3 | shipping: status==3 :: Three files share a secret: 3 means shipped.",
        "New_rule: 4_counts_as_shipped* | orders: status==3! | invoices: status==3! | shipping: status==3! :: The rule changes. All three files are now wrong.",
        "orders: 3_or_4+ | invoices: 3_or_4+ | shipping: status==3! :: Someone updates two files and forgets the third. The compiler says nothing.",
        "orders: SHIPPED* | invoices: SHIPPED* | shipping: SHIPPED* :: **Step 1:** use a name. A search now finds every place.",
        "orders: SHIPPED | invoices: SHIPPED? | shipping: SHIPPED? :: Better, but the *rule* still exists three times.",
        "order: has_left_warehouse()* | invoices: ask_the_order* | shipping: ask_the_order* :: **Step 2:** move the rule to its owner. The others ask a question.",
        "order: 3_or_4+ | invoices: unchanged+ | shipping: unchanged+ :: The next rule change is one edit in one file.",
        "order: owns_the_rule+ | invoices: know_a_name+ | shipping: know_a_name+ :: !!Coupling did not vanish. It moved from shared meaning, which breaks silently, to a shared name, which a tool can check.",
    ], "changing|correct|wrong|still weak");

    flow("q-ink-spread", "Where does the ink go?", "", "", {
        type: ["Folders by technical type", [
            "t s c e :: Tables, services, controllers and emails. Every feature is spread over all of them.",
            "t* t=+gift_message :: The change starts in **tables**.",
            "& s* s>t* :: Services read that table.",
            "& c* c>s* :: Controllers pass the new field through.",
            "& e* e>s* :: Emails must print it.",
            "t! s! c! e! :: Four of four modules changed for one field.",
            "t! s! c! e! :: !!Folders by type look tidy but cut every feature into slices.",
        ], "t:Tables@0,1 s:Services@1,1 c:Controllers@2,0 e:Emails@2,2", "s>t c>s e>s"],
        area: ["Folders by business area", [
            "o k c :: Orders, catalog and customers. Each has its own table, logic and emails inside.",
            "o* o=+gift_message :: The change starts in **orders**.",
            "o* o=table_+_logic_+_email :: Everything it needs is in the same box.",
            "o* c+ o>c c=not_affected :: Orders uses customers, not the other way round. The ink does not flow backwards.",
            "o* c+ k+ :: Catalog has no link at all.",
            "o+ c+ k+ :: One of three modules changed.",
            "o+ c+ k+ :: !!Group by what changes together and the ink stays in one box.",
        ], "o:Orders@0,1 c:Customers@1.5,0 k:Catalog@1.5,2", "o>c"],
    }, { legend: "changing|untouched|changed" });

    rows("sa-component-discovery", "The component loop: identify, assign, check, restructure", [
        "Guess: catalog* orders* | Unassigned: search place_order pay refund tax_report :: Start with a rough guess. It will be wrong, and that is fine.",
        "catalog: search* | orders: place_order* | Unassigned: pay refund tax_report :: **Assign** user actions to components one at a time.",
        "catalog: search | orders: place_order pay* refund* tax_report* :: Everything else falls into orders, because nothing else fits.",
        "catalog: search | orders: place_order pay! refund! tax_report! :: **Check:** can you describe orders in one sentence without \"and\"? No.",
        "catalog: search | orders: place_order | billing: pay* refund* tax_report* :: **Restructure:** money has its own rules, its own experts and its own auditors.",
        "catalog: search | orders: place_order | billing: pay refund | reports: tax_report* :: Reports read everything but change nothing. Different reason to change, different home.",
        "Check_qualities: catalog=many_reads* billing=high_security* :: **Check the qualities:** catalog needs scale, billing needs protection. They are already apart.",
        "catalog: search+ | orders: place_order+ | billing: pay+ refund+ | reports: tax_report+ :: !!Components come out of a loop, not out of a first guess. Run it again whenever requirements change.",
    ], "in focus|settled|too much in one place");

    rows("q-auction-components", "Auction site: grouping by reason to change", [
        "Bidder: search place_bid watch pay | Auctioneer: start hall_bid close | System: record winner notify :: Ten actions, three actors.",
        "bidding: place_bid* hall_bid* record* winner* :: These four change together when the **bidding rules** change.",
        "bidding: place_bid hall_bid record winner | live_viewing: watch* :: Watching has a different load: thousands of readers for one bidder.",
        "bidding: place_bid hall_bid record winner | live_viewing: watch | schedule: start* close* :: Starting and closing belong to the auctioneer's calendar.",
        "bidding: 4_actions | live_viewing: watch | schedule: start close | payment: pay* | catalogue: search* :: Money and catalogue content have their own owners.",
        "Helper: notify? | bidding: 4_actions | live_viewing: watch :: \"Notify\" is generic. Use a library or an outside service instead of a core component.",
        "bidding: strict_and_correct* | live_viewing: fast_and_approximate* :: Quality check: they need opposite things, which confirms the split.",
        "bidding: ok+ | live_viewing: ok+ | schedule: ok+ | payment: ok+ | catalogue: ok+ :: !!Five components, each with one reason to change. The actors helped to find the actions; the reasons did the grouping.",
    ], "being grouped|settled|out|generic helper");

    flow("q-entity-trap", "Place an order", "", "", {
        entity: ["Entity managers", [
            "u o c p :: Three managers, one for each table.",
            "u* u>o* o* :: The page calls OrderManager.",
            "& o>c* c* :: OrderManager asks CustomerManager for the address.",
            "& o>p* p* :: Then it asks ProductManager for price and stock.",
            "o! c? p? o=who_owns_the_rules? :: Discount, stock check and total: who decides? Nobody clearly does.",
            "u! u=rules_end_up_here :: In practice, the rules leak into the page.",
            "u! o c p :: !!This is a drawing of the database. Every action needs everybody.",
        ], "u:Page@0,1 o:OrderManager@1,1 c:CustomerManager@2.2,0 p:ProductManager@2.2,2", "u>o o>c o>p"],
        flow: ["Workflow components", [
            "u k g :: Two components named after what they do.",
            "u* u>k* k* k=place_order :: The page asks Checkout to place an order.",
            "& k=checks_discount :: Checkout owns the discount rule.",
            "& k=reserves_stock :: It also owns the reservation rule.",
            "& k=saves_order k+ :: And it stores the result.",
            "u+ k+ g+ g=untouched :: Catalog only answers browsing questions.",
            "u+ k+ g+ :: !!Name components after work, not after tables, and the rules get a home.",
        ], "u:Page@0,1 k:Checkout@1.3,0.3 g:Catalog@1.3,1.7", "u>k u>g"],
    }, { px: 175, legend: "active|clear owner|problem|unclear" });

    flow("sa-dependency-inversion", "Turning one arrow around", "w:Web@0,1 r:Pricing_rule@1.3,1 p:Price_port@2.6,1 d:SQL_adapter@4,1 t:Test_fake@4,2.2", "w>r r>p d>p t>p r>d", [
        "w r d p~ t~ r>p~ d>p~ t>p~ :: The classic design: web knows the rule, the rule knows the database.",
        "r* r>d! d* p~ t~ r>p~ d>p~ t>p~ r=imports_SQL :: The arrow from rule to database means: **the rule cannot exist without it**.",
        "d! d=new_vendor r! r=must_change r>d* p~ t~ r>p~ d>p~ t>p~ :: Change the database and the pricing rule changes too. That is backwards.",
        "p* r>p* r p=get_price() d t~ r>d~ d>p~ t>p~ :: The rule writes down what it needs, in its own words. That is the **port**.",
        "p+ r+ d>p* d* t~ r>d~ t>p~ :: The SQL adapter now implements the port. Look at its arrow: it points **inward**.",
        "p+ r+ d? t* t>p* r>d~ :: A test plugs in a fake. No database needed, so tests take milliseconds.",
        "w+ r+ p+ d+ t+ r>d~ w>r+ r>p+ d>p+ t>p+ :: Everything points at the rule and its port. The rule points at nobody outside.",
        "w+ r+ p+ d+ t+ r>d~ :: !!At run time the rule still calls the database. Only the knowledge moved: details depend on rules, not the reverse.",
    ], { px: 160, legend: "in focus|depends inward|wrong direction|not needed" });

    flow("q-turn-arrow", "Testing the discount rule", "", "", {
        before: ["Before: query inside the rule", [
            "t r d :: The test wants to check one line: more than 20 orders gives 10 percent.",
            "t* t>r* r* :: The test calls the rule.",
            "& r>d* d* :: The rule opens a database connection.",
            "& d? d=start_container :: So the test must start a database and insert rows first.",
            "t! r d? t=8_seconds :: Eight seconds for one comparison. People stop writing such tests.",
            "t! d! t=fails_randomly :: And it fails when the database is slow, not when the rule is wrong.",
            "t! r! d! :: !!If you need infrastructure to test a rule, a dependency points the wrong way.",
        ], "t:Test@0,0.6 r:Discount_rule@1.4,0.6 d:Database@2.8,0.6", "t>r r>d"],
        after: ["After: data passed in", [
            "t r s d :: Split it: the shell fetches the count, the rule decides.",
            "s* s>d* d* :: In production the shell loads `35` from the database.",
            "s* d+ s>r* r* r=35_->_10% :: Then it asks the rule. The rule sees only a number.",
            "t* t>r* r* s d r=21_->_10% :: The test asks the same rule directly.",
            "t* t>r* r* r=20_->_0% :: The edge case takes one more line.",
            "t+ r+ s d t=1_millisecond :: No container, no rows, no waiting.",
            "t+ r+ s+ d+ :: !!Fetch first, decide second. Pure rules are the cheapest thing to test.",
        ], "t:Test@0,0 s:Shell@0,1.4 r:Discount_rule@1.6,0 d:Database@1.6,1.4", "t>r s>r s>d"],
    }, { legend: "running|good|problem|waiting" });

    grid("q-ring-check", "Checking every import", [
        "From, ring, To, ring, Verdict ; adapters.sql, 2, domain.order, 0, ? ; application.checkout, 1, domain.order, 0, ? ; domain.pricing, 0, adapters.sql, 2, ? :: Three imports found in the source code. The centre is ring 0.",
        "From, ring, To, ring, Verdict ; adapters.sql*, 2*, domain.order, 0*, ? ; application.checkout, 1, domain.order, 0, ? ; domain.pricing, 0, adapters.sql, 2, ? :: From ring `2` to ring `0`: the arrow points inward.",
        "From, ring, To, ring, Verdict ; adapters.sql, 2, domain.order, 0, ok+ ; application.checkout*, 1*, domain.order, 0*, ? ; domain.pricing, 0, adapters.sql, 2, ? :: From `1` to `0`: also inward.",
        "From, ring, To, ring, Verdict ; adapters.sql, 2, domain.order, 0, ok+ ; application.checkout, 1, domain.order, 0, ok+ ; domain.pricing*, 0*, adapters.sql, 2*, ? :: From `0` to `2`: **outward**.",
        "From, ring, To, ring, Verdict ; adapters.sql, 2, domain.order, 0, ok+ ; application.checkout, 1, domain.order, 0, ok+ ; domain.pricing!, 0, adapters.sql, 2, FAIL! :: Pricing knows about SQL. The build stops here, before the merge.",
        "From, ring, To, ring, Verdict ; adapters.sql, 2, domain.order, 0, ok+ ; application.checkout, 1, domain.order, 0, ok+ ; domain.pricing*, 0, domain.ports*, 0*, ? :: The fix: pricing uses a port in its own ring.",
        "From, ring, To, ring, Verdict ; adapters.sql, 2, domain.order, 0, ok+ ; application.checkout, 1, domain.order, 0, ok+ ; domain.pricing, 0, domain.ports, 0, ok+ :: Same ring is allowed. The build is green.",
        "From, ring, To, ring, Verdict ; adapters.sql, 2, domain.order, 0, ok+ ; application.checkout, 1, domain.order, 0, ok+ ; domain.pricing, 0, domain.ports, 0, ok+ :: !!An architecture rule that a machine checks on every commit stays true. One on a wiki page does not.",
    ], "checking|allowed|violation");

    rows("sa-one-word", "What does \"product\" mean?", [
        "Product: name photos :: The catalog team creates a Product class with a name and photos.",
        "Product: name photos weight* shelf* :: The warehouse adds weight and shelf. It is the same product, after all.",
        "Product: name photos weight shelf tax_class* cost* supplier* :: Accounting adds its fields too.",
        "Product: name photos! weight! shelf! tax_class! cost! supplier! :: Now a new photo format needs a review from accounting. Everybody waits for everybody.",
        "Listen: \"product\"_=_photos? \"product\"_=_box? \"product\"_=_tax_line? :: Ask each team what the word means. You get three answers: three contexts.",
        "Catalog: id name* photos* | Warehouse: id weight* shelf* | Accounting: id tax_class* cost* :: Give each context its own small model.",
        "Shared: product_id+ | Catalog: name photos | Warehouse: weight shelf | Accounting: tax_class cost :: They share only the **ID**, not the class.",
        "Catalog: small+ | Warehouse: small+ | Accounting: small+ :: !!The boundary is where the word changes its meaning. Three small true models beat one big compromise.",
    ], "just added|clean|everybody blocks everybody|different meanings");

    rows("q-customer-islands", "Finding islands of fields", [
        "Fields: name email stage address vat_id terms value :: Seven of the forty fields, all in one class.",
        "Ignore: name? | Fields: email stage address vat_id terms value :: Everyone uses the name, so it says nothing about borders. Leave it out.",
        "Sales_page: email* stage* | Rest: address vat_id terms value :: The sales page uses email and stage together. They form an island.",
        "Island_1: email stage | Parcel_label: address* | Rest: vat_id terms value :: The parcel label uses only the address. A second island.",
        "Island_1: email stage | Island_2: address | Invoice: vat_id* terms* | Rest: value :: The invoice connects VAT ID and payment terms. A third one.",
        "Island_1: email stage* value* | Island_2: address | Island_3: vat_id terms :: The forecast uses stage and value, so value joins island 1.",
        "Island_1: email stage value | Island_2: address | Island_3: vat_id* terms* :: The tax export confirms island 3.",
        "Sales: email+ stage+ value+ | Shipping: address+ | Billing: vat_id+ terms+ :: !!Three islands with business names. If you cannot name an island, the cut is probably wrong.",
    ], "being connected|settled|out|ignored");

    flow("q-border-post", "Foreign data at the border", "p:Partner_API@0,0.6 a:Translator@1.5,0.6 s:Shipping@3,0 b:Billing@3,1.4", "p>a a>s a>b", [
        "p a s b :: Partner data must reach two of your modules.",
        "p* p>a* a* p=ST:_2 a :: The message says `ST: 2` and `BTR: 19,90`.",
        "p a* a=2_->_in_transit :: The translator knows the partner's codes. Nobody else does.",
        "a* a=19,90_->_1990 :: It converts the amount into cents.",
        "a+ a>s* s* s=in_transit a>b* b* b=1990_cents :: Inside, everybody speaks your language.",
        "p* p>a* p=ST:_9 a! a=rejected s b :: An unknown status arrives. It is stopped here, loudly.",
        "p* p=new_API_v2 a? a=edit_here s+ b+ :: The partner changes its format. One file changes.",
        "p a+ s+ b+ a>s+ a>b+ :: !!Translate once, at the border. Foreign words that get inside spread to every module.",
    ], { px: 170, legend: "moving|clean|stopped|to change" });

    flow("sa-layered-request", "One request through closed layers", "u:Browser@0,0 p:Presentation@1.2,0 b:Business@2.4,0 s:Persistence@3.6,0 d:Database@4.8,0", "u>p p>b b>s s>d", [
        "u p b s d :: Four layers in one process. Each knows only its right-hand neighbour.",
        "u* u>p* p* p=parse_input :: The page layer turns HTTP into plain data.",
        "p+ p>b* b* b=apply_discount :: The business layer applies the rules. It knows nothing about HTTP.",
        "p+ b+ b>s* s* s=build_query :: Persistence turns the request into SQL.",
        "p+ b+ s+ s>d* d* d=rows :: The database answers, and the result travels back.",
        "p? b? s? d* p=pass b=pass s=pass :: Another request: a list of cities. Three layers add **nothing**. That is a sinkhole.",
        "p! b! s! d! p=+field b=+field s=+field d=+column :: Now the business asks for one new field. All four layers change.",
        "p+ b+ s+ d+ :: !!Layers isolate technical changes well and business changes badly. Choose them when the first kind is common, or when the system is small.",
    ], { px: 150, legend: "working|done|must change|adds nothing" });

    flow("q-layer-skip", "Which jumps are legal?", "p:Presentation@0,0 b:Business@0,1 s:Services_(open)@0,2 d:Persistence@0,3", "p>b b>s s>d b>d p>d", [
        "p b s d p>b~ b>s~ s>d~ b>d~ p>d~ :: Four layers. Only **services** is open.",
        "p* b* p>b+ b>s~ s>d~ b>d~ p>d~ :: Presentation to business: direct neighbours. Legal.",
        "b* s* b>s+ p>b~ s>d~ b>d~ p>d~ :: Business to services: also neighbours.",
        "b* d* s? s=open b>d+ p>b~ b>s~ s>d~ p>d~ :: Business to persistence jumps over services. Services is open, so this is legal.",
        "p* d* b! b=closed p>d* p>b~ b>s~ s>d~ b>d~ :: Presentation to persistence jumps over **business**, which is closed.",
        "p! d! b! p=skips_rules p>d* p>b~ b>s~ s>d~ b>d~ :: That call would skip every permission check and every business rule.",
        "p+ b+ s+ d+ p>d~ b>d~ :: Remove it, or decide openly that business is an open layer, and write that down.",
        "p+ b+ s+ d+ p>d~ b>d~ :: !!A jump is legal only if every layer in between is open. Closed layers are floors where the lift must stop.",
    ], { px: 200, legend: "call|legal|illegal|open layer" });

    bars("q-bulkhead", "Threads in use when the report starts", {
        shared: ["One shared pool", [
            "Report=0 Checkout=40+ :: 100 threads for everybody. Checkout needs 40 and gets them.",
            "Report=30* Checkout=40+ :: The month-end report starts.",
            "Report=60* Checkout=40+ :: It takes every thread that is free.",
            "Report=75? Checkout=25? :: When a checkout thread finishes, the report grabs it.",
            "Report=90! Checkout=10! :: Checkout has 10 threads for a demand of 40. Three out of four customers wait.",
            "Report=90! Checkout=10! :: Restarting helps for a minute, until the report is retried.",
            "Report=90! Checkout=10! :: !!A shared pool means that the greediest work wins.",
        ]],
        wall: ["Two pools (bulkhead)", [
            "Report_pool=15 Checkout_pool=85 :: The same 100 threads, but with a wall between them.",
            "Report_pool=15 Checkout_pool=40+ :: Checkout uses 40 of its 85.",
            "Report_pool=15* Checkout_pool=40+ :: The report starts and fills its own 15.",
            "Report_pool=15? Checkout_pool=40+ :: It wants 90, but the wall holds. It needs longer.",
            "Report_pool=15? Checkout_pool=85+ :: A wave of customers arrives. There is still room.",
            "Report_pool=15+ Checkout_pool=40+ :: The report finishes two hours later. Nobody noticed.",
            "Report_pool=15+ Checkout_pool=40+ :: !!Isolate first, redesign later. A wall in the same process costs one afternoon.",
        ]],
    }, "taking threads|healthy|starving|waiting", " threads");

    flow("sa-module-borders", "One deployable, locked rooms", "o:Orders@0,0 b:Billing@1.6,0 r:Reports@3.2,0 od:orders_schema@0,1.5 bd:billing_schema@1.6,1.5 rd:reports_schema@3.2,1.5", "o>b:api r>b:api o>od b>bd r>rd r>bd", [
        "o b r od bd rd o>b~ r>b~ o>od~ b>bd~ r>rd~ r>bd~ :: Three modules in one application, three schemas in one database.",
        "o+ b+ r+ od+ bd+ rd+ o>od+ b>bd+ r>rd+ o>b~ r>b~ r>bd~ :: Each module reads and writes only its **own** schema.",
        "o* b* o>b* r>b~ r>bd~ b=api.create_invoice :: Orders calls the public interface of billing. A normal function call, no network.",
        "r! bd! r>bd* o>b~ r>b~ r=quick_join :: Under time pressure, reports reads billing's tables directly.",
        "b! b=wants_to_rename bd! r! r>bd* o>b~ r>b~ :: Later billing wants to rename a column. Now it cannot without breaking reports.",
        "r! r>bd* r=build_fails o>b~ r>b~ :: A border check in the build would have stopped the shortcut on day one.",
        "r* b* r>b+ r>bd~ o>b+ b=api.monthly_totals :: Reports asks billing's interface instead.",
        "o+ b+ r+ od+ bd+ rd+ r>bd~ o>b+ r>b+ :: !!One unit to deploy, clear rooms inside. The lock on each room must be a tool, not a promise.",
    ], { px: 160, legend: "calling|clean|border broken" });

    flow("q-join-or-ask", "Get the customer's email", "o:Orders@0,0.7 c:Customers@1.7,0 t:customers_table@3.4,0.7", "o>c:emails(ids) c>t o>t:JOIN", [
        "o c t o>c~ c>t~ o>t~ :: Orders needs an email address that customers owns.",
        "o* o>t* t* c o>c~ c>t~ :: **Option 1:** join the table. One query and very fast.",
        "t? t=mail_->_email c? c=renames_column o>t~ o>c~ c>t~ :: Three months later, customers renames a column in its own table.",
        "o! o=broken o>t* t! o>c~ c>t~ :: Orders breaks, although nobody touched orders.",
        "o* o>c* c* o>t~ c>t~ o=[1,_2] :: **Option 2:** ask the module, for all IDs in one call.",
        "o c* c>t* t* o>c+ o>t~ :: Customers reads its own table, whatever the column is called.",
        "o+ c+ t+ o>c+ c>t+ o>t~ :: Renaming is now an internal matter.",
        "o+ c+ t+ o>c+ c>t+ o>t~ :: !!A join across modules turns a private table into a public contract. Ask with a batch call instead.",
    ], { px: 160, legend: "active|safe|broken|changing" });

    flow("q-inprocess-events", "Who knows whom?", "", "", {
        calls: ["Direct calls", [
            "o b s e :: Orders calls every module that wants to react.",
            "o* o>b* b* :: It must know billing,",
            "o* o>s* s* b+ :: stock,",
            "o* o>e* e* b+ s+ :: and email.",
            "o! o=add_loyalty? b+ s+ e+ :: Marketing wants loyalty points. The **orders** code must change.",
            "o! e! e=slow o=slow_too b+ s+ :: Email is slow, so placing an order is slow.",
            "o! b s e :: !!The most important module depends on all the others. The arrows point the wrong way.",
        ], "o:Orders@0,1 b:Billing@1.6,0 s:Stock@1.6,1 e:Email@1.6,2", "o>b o>s o>e"],
        events: ["In-process event", [
            "o n b s l~ l>n~ :: Orders writes on a notice board. The others read it.",
            "o* o>n* n* n=order_placed l~ l>n~ :: Orders announces one fact and is finished.",
            "o+ n* b>n* b* l~ l>n~ :: Billing reacts and creates the invoice.",
            "o+ n b+ s>n* s* l~ l>n~ :: Stock reacts and reserves.",
            "o+ n b+ s+ l* l>n* l=new :: Loyalty is added. It subscribes; orders does not change.",
            "o+ n+ b+ s+ l+ :: Every arrow points at the board. Orders depends on nobody.",
            "o+ n+ b+ s+ l+ :: !!Announce facts when others only need to react. Call directly when you need the answer.",
        ], "o:Orders@0,1 n:Notice_board@1.4,1 b:Billing@3,0 s:Stock@3,1 l:Loyalty@3,2", "o>n b>n s>n l>n"],
    }, { legend: "active|done|problem" });

    flow("sa-three-stops", "Three stops on one road", "", "", {
        mono: ["Modular monolith", [
            "a d :: One application with modules inside, and one database.",
            "a* a=orders+billing+search :: Three modules call each other as functions: nanoseconds, never lost.",
            "a* a>d* d* :: One transaction covers an order and its invoice.",
            "a? a=release_all :: A search fix releases everything.",
            "a! a=memory_leak d :: A leak in one module stops all of them.",
            "a+ d+ a>d+ :: For a few teams this is usually a price worth paying.",
            "a+ d+ :: !!Simplest to run and to change. Leave only for a reason you can name.",
        ], "a:One_App@0,0.7 d:Database@1.7,0.7", "a>d"],
        sba: ["Service-based", [
            "u o b s d :: A few large services, one shared database.",
            "s* s=release_alone o b d :: Search can now be released alone.",
            "o* o>d* d* b o=order_+_lines :: Orders still uses normal transactions.",
            "b* b>d* d* b=join_orders :: Billing can still join tables for its reports.",
            "s! s=crash o+ b+ d+ :: Search crashes. Orders and billing continue.",
            "d! d=schema_change o? b? s? :: A change to a shared table needs everybody's attention.",
            "u+ o+ b+ s+ d+ :: !!Most of the independence for a small part of the price. An underrated stop.",
        ], "u:UI@0,1 o:Orders@1.2,0 b:Billing@1.2,1 s:Search@1.2,2 d:Shared_DB@2.6,1", "u>o u>b u>s o>d b>d s>d"],
        micro: ["Microservices", [
            "u o b s od bd sd :: Every service owns its data. Nobody else may touch it.",
            "o* od* o>od* o=own_release :: Orders changes its schema and tells nobody.",
            "s* sd* s>sd* s=other_DB_type :: Search uses a search engine, because it fits better.",
            "o* o>b* b* o=needs_invoice :: But orders and billing now talk over a network.",
            "b! b=timeout o? o>b* o=retry? :: The call times out. Did it work or not? You must design for that.",
            "o? od? bd? o=no_joint_transaction :: There is no common transaction any more.",
            "u+ o+ b+ s+ od+ bd+ sd+ :: !!Full independence, full price. Pay it when many teams need it.",
        ], "u:UI@0,1 o:Orders@1.2,0 b:Billing@1.2,1 s:Search@1.2,2 od:DB@2.6,0 bd:DB@2.6,1 sd:Index@2.6,2", "u>o u>b u>s o>b o>od b>bd s>sd"],
    }, { legend: "active|fine|failure|be careful" });

    grid("q-release-together", "Reading the release log", [
        "Release, orders, billing, stock, search ; 1, x, x, x, . ; 2, x, x, ., . ; 3, ., ., ., x ; 4, x, x, x, . ; 5, ., ., ., x ; 6, x, x, ., . :: Six releases last month. An x means: this service was deployed.",
        "Release, orders, billing, stock, search ; 1, x, x, x, . ; 2, x, x, ., . ; 3*, ., ., ., x+ ; 4, x, x, x, . ; 5*, ., ., ., x+ ; 6, x, x, ., . :: **Search** went alone both times. It is truly independent.",
        "Release, orders, billing, stock, search ; 1, x*, x*, x, . ; 2, x*, x*, ., . ; 3, ., ., ., x ; 4, x*, x*, x, . ; 5, ., ., ., x ; 6, x*, x*, ., . :: **Orders and billing** went together four times out of four.",
        "Release, orders, billing, stock, search ; 1, x, x, x*, . ; 2, x, x, ., . ; 3, ., ., ., x ; 4, x, x, x*, . ; 5, ., ., ., x ; 6, x, x, ., . :: **Stock** never goes alone either. Something ties it to orders.",
        "Service, alone, verdict ; orders, 0%, tied! ; billing, 0%, tied! ; stock, 0%, tied! ; search, 100%, free+ :: Three \"services\" are really one, with a network in the middle.",
        "Service, alone, verdict ; orders + billing, ?, merge?* ; stock, ?, find the shared table* ; search, 100%, free+ :: Two honest options: merge them, or remove what ties them.",
        "Service, alone, verdict ; ordering, 90%, free+ ; stock, 80%, free+ ; search, 100%, free+ :: After the merge there are fewer services and more independence.",
        "Service, alone, verdict ; ordering, 90%, free+ ; stock, 80%, free+ ; search, 100%, free+ :: !!Read the release log, not the diagram. Services that always travel together are one service.",
    ], "looking at|independent|tied together");

    rows("q-which-stop", "Two questions: is there pressure, and can we pay?", [
        "A: 6_developers idea_changes no_automation :: Company A wants microservices because they are modern.",
        "A: 6_developers idea_changes no_automation | Pressure: none! | Pay: no! :: Nobody is waiting for anybody. The borders will move next month.",
        "A: modular_monolith+ :: Answer for A: stay in one unit, keep the modules clean.",
        "B: 45_developers 6_areas 2-day_release* | Pressure: yes* :: Company B loses two days on every release. That is real pressure.",
        "B: 45_developers 6_areas 2-day_release | Pressure: yes+ | Pay: partly? joins_everywhere? :: But the reports join everything, so the data does not want to be split.",
        "B: service-based+ :: Answer for B: six large services on a shared database.",
        "C: 40_teams video_needs_50x* | Pressure: yes+ | Pay: yes+ :: Company C has both: many teams, very uneven load, and automation in place.",
        "A: modular_monolith+ | B: service-based+ | C: microservices+ :: !!Pressure decides whether to split. Readiness decides how far. Fashion decides nothing.",
    ], "considering|answer|missing|partly");

    flow("sa-events-vs-calls", "Place an order, twice", "", "", {
        req: ["Request style", [
            "o p s e :: Orders calls payment, stock and email.",
            "o* o>p* p* o=waiting :: It waits for payment.",
            "o* o>s* s* p+ o=waiting :: Then for stock.",
            "o* o>e* e* p+ s+ o=waiting :: Then for email.",
            "o! e! e=down o=stuck p+ s+ :: Email is down, so orders is stuck, after the customer has paid.",
            "o? p+ s+ e? o=add_fraud_check? :: A new reaction means a change in orders.",
            "o p+ s+ e :: !!Simple to read in one place, but the caller shares everybody's problems.",
        ], "o:Orders@0,1 p:Payment@1.6,0 s:Stock@1.6,1 e:Email@1.6,2", "o>p o>s o>e"],
        ev: ["Event style", [
            "o b p s e f~ b>f~ :: Orders publishes to a broker. The others subscribe.",
            "o* o>b* b* b=OrderPlaced f~ b>f~ :: Orders announces the fact and is free again.",
            "o+ b b>p* p* b>s* s* f~ b>f~ :: Payment and stock react, each at its own speed.",
            "o+ b? e! e=down b=keeps_message p+ s+ f~ b>f~ :: Email is down. Its message waits in the broker.",
            "o+ b b>e* e* p+ s+ f~ b>f~ :: Email comes back and works through the backlog.",
            "o+ b b>f* f* f=new p+ s+ e+ :: A fraud check is added. Orders does not notice.",
            "o+ b+ p+ s+ e+ f+ :: !!Nobody waits and nobody knows the whole flow. That is the strength and the difficulty.",
        ], "o:Orders@0,1.5 b:Broker@1.3,1.5 p:Payment@2.8,0 s:Stock@2.8,1 e:Email@2.8,2 f:Fraud@2.8,3", "o>b b>p b>s b>e b>f"],
    }, { py: 70, legend: "active|done|failed|waiting" });

    rows("q-behind-event", "Which steps can refuse the order?", [
        "Request: save_20 pay_300 reserve_80 email_400 points_100 | User_waits: 900_ms! :: Five steps, one after another.",
        "Request: save_20* pay_300 reserve_80 email_400 points_100 | Can_it_refuse?: yes* :: Saving fails: there is no order. It must stay.",
        "Request: save_20+ pay_300* reserve_80 email_400 points_100 | Can_it_refuse?: yes* :: Payment refused: no order. It stays.",
        "Request: save_20+ pay_300+ reserve_80* email_400 points_100 | Can_it_refuse?: yes* :: No stock: no order. It stays.",
        "Request: save_20+ pay_300+ reserve_80+ email_400* points_100* | Can_it_refuse?: no* :: No email? The order is still valid. These two can move.",
        "Request: save_20+ pay_300+ reserve_80+ publish_5* | Later: email_400? points_100? :: They become reactions to `OrderPlaced`.",
        "Request: save_20+ pay_300+ reserve_80+ publish_5+ | User_waits: 405_ms+ | Later: email_400? points_100? :: The user waits less than half as long.",
        "Request: can_refuse+ | Later: cannot_refuse+ :: !!If a step cannot refuse the order, the customer should not wait for it.",
    ], "checking|stays|too slow|moves behind the event");

    seq("q-missing-order", "Why is my order missing?", "Browser|Orders|Broker|List builder", [
        "0>1 POST /orders :: The customer places order 2.",
        "1>2 OrderPlaced :: Orders saves it and publishes the fact.",
        "1>0 201 created, id 2 :: The browser gets the answer at once.",
        "0>3 GET /my-orders :: The page now asks the read list, which another component builds.",
        "3>0! only order 1 :: Order 2 is not there yet. The builder is 2 seconds behind.",
        "@0 shows 2 as processing :: Fix: the browser already knows order 2, so it shows it as **processing**.",
        "2>3 OrderPlaced :: The event arrives. The list is updated.",
        "0>3 GET /my-orders :: The next refresh returns both orders.",
        "3>0 orders 2 and 1 :: !!Eventual consistency is a time gap, not a bug. Design the screen for the gap.",
    ], { gap: 220 });

    flow("sa-c4-zoom", "Zooming into a shop", "c:Customer@0,1 w:Web_App@1.3,1 a:API@2.5,1 d:Database@3.8,0.2 k:Bank@3.8,1.8 v:Order_checks@2.5,2.5 p:Pricing@1.3,2.5", "c>w:browses w>a:calls a>d:reads/writes a>k:charges_cards a>v v>p:uses", [
        "c* w~ a~ d~ k~ v~ p~ c>w~ w>a~ a>d~ a>k~ a>v~ v>p~ :: **Level 1, context.** Start with who uses it: a customer.",
        "c a* k* a=Shop_(one_box) w~ d~ v~ p~ c>w~ w>a~ a>d~ a>k* a>v~ v>p~ :: The whole shop is one box. It charges cards through a bank. That is all a manager needs.",
        "c w* a* d* k c>w* w>a* a>d* a>k v~ p~ a>v~ v>p~ :: **Level 2, containers.** Open the box: a web app, an API and a database. Each must be running.",
        "c w a d* d=PostgreSQL k v~ p~ a>v~ v>p~ :: Write the technology in the box. Now developers and operations can use it too.",
        "c w a>d! a>d=line d a k v~ p~ a>v~ v>p~ :: A line without a verb helps nobody. Does the API read, write or both?",
        "c~ w~ d~ k~ a* v* p* a>v* v>p* c>w~ w>a~ a>d~ a>k~ a=inside_the_API :: **Level 3, components.** Zoom into one container only, and only if it is complicated.",
        "c+ w+ a+ d+ k+ v~ p~ a>v~ v>p~ :: Back to level 2. For most teams, levels 1 and 2 are enough, and they rarely go stale.",
        "c+ w+ a+ d+ k+ v~ p~ a>v~ v>p~ :: !!One picture per question. Zoom levels keep each picture small enough to be understood and to stay true.",
    ], { px: 160, legend: "in focus|enough for most|unclear" });

    rows("q-is-it-container", "Must it be running? Is it ours?", [
        "Items: React_app PostgreSQL date_library bank_API S3_bucket OrderService billing_job :: Seven things. Two questions for each.",
        "Containers: React_app* | Items: PostgreSQL date_library bank_API S3_bucket OrderService billing_job :: It runs in the browser and it is ours: a container.",
        "Containers: React_app PostgreSQL* S3_bucket* | Items: date_library bank_API OrderService billing_job :: Stores count too, even if a cloud provider runs them for us.",
        "Containers: React_app PostgreSQL S3_bucket | Inside_a_container: date_library! OrderService! | Items: bank_API billing_job :: A library and a class run only *inside* something else.",
        "Containers: React_app PostgreSQL S3_bucket | External: bank_API? | Items: billing_job :: It runs, but it is not ours. It belongs to the context diagram.",
        "Containers: React_app PostgreSQL S3_bucket billing_job* | External: bank_API :: A nightly job runs separately from the web app. A container.",
        "Trap: one_repo* | Really: server_part+ browser_part+ :: One repository with a website and a browser app contains **two** containers.",
        "Containers: must_be_running+ ours+ :: !!Forget Docker. A C4 container is anything of yours that has to be running for the system to work.",
    ], "deciding|container|not a container|external");

    rows("q-diagram-review", "Reading a diagram like a stranger", [
        "Boxes: User Kubernetes OrderValidator Data The_Cloud | Lines: 4_without_text :: The author understands this picture. Does anyone else?",
        "Title: missing! | Boxes: User Kubernetes OrderValidator Data The_Cloud :: **1.** What is this? There is no title.",
        "Levels: User_(1)* Data_(2)* OrderValidator_(3)* :: **2.** Three zoom levels in one picture.",
        "Infrastructure: Kubernetes! The_Cloud! :: **3 and 4.** These say where something runs, not what it does. They belong in a deployment diagram.",
        "Lines: ? ? ? ? :: **5.** Four lines without a word. Calls? Copies? Belongs to?",
        "Fix: \"Containers_of_Shop\"* | Boxes: Customer Web_App API Database :: Give it a title and one level.",
        "Lines: browses* calls* reads_and_writes* :: Give every line a verb.",
        "Title: ok+ | One_level: ok+ | Verbs: ok+ | Key: ok+ :: !!You cannot judge your own diagram, because you already know the answer. Use a checklist or a stranger.",
    ], "in focus|fixed|problem|unclear");

    flow("sa-adr-lifecycle", "The life of a decision", "p:Proposed@0,0.6 a:Accepted@1.5,0.6 s:Superseded@3,0.6 r:Rejected@1.5,2 n:New_ADR@3,2", "p>a p>r a>s n>s:replaces", [
        "p a~ r~ s~ n~ p>a~ p>r~ a>s~ n>s~ :: Someone sees an expensive decision coming.",
        "p* p=#7_queue a~ r~ s~ n~ p>a~ p>r~ a>s~ n>s~ :: They write ADR 7 as **proposed** and share it *before* building anything.",
        "p* p=comments a~ r~ s~ n~ p>a~ p>r~ a>s~ n>s~ :: Operations adds a consequence: \"we must monitor the queue\". That is why you share early.",
        "p+ p>a* a* a=#7 r~ s~ n~ p>r~ a>s~ n>s~ :: The team agrees: **accepted**. The file is merged together with the first code.",
        "a+ r? r=#8 p>r* s~ n~ p>a~ a>s~ n>s~ :: ADR 8 is rejected. Keep it too: it saves the next person the same research.",
        "a* a=2_years_later n* n=#31 s~ r a>s~ n>s~ p>r~ :: Two years later the situation has changed. Nobody edits ADR 7. They write ADR 31.",
        "a>s* s* s=#7 n+ n>s* a~ r p>r~ p>a~ :: ADR 7 becomes **superseded by 31**. Its text stays as it was.",
        "n+ s+ r+ a~ p~ n>s+ p>r~ p>a~ a>s~ :: !!Old records are history, not mistakes. They explain why the old code looks the way it does.",
    ], { legend: "current step|agreed|out|rejected, kept" });

    rows("q-better-adr", "Questions from the future", [
        "Record: Kafka modern scalable big_companies :: A colleague finds this in two years. What can they learn from it?",
        "Q1: which_problem? | Record: no_answer! :: What was the problem? Not stated.",
        "Q1: which_problem* | Record: 5_teams_poll_every_minute* :: Ask the author. Five teams poll for price changes. A real force.",
        "Q2: what_else* | Record: queue_per_team:_rejected* | Because: new_team_=_change_for_us :: What else was possible, and why did it lose?",
        "Q3: which_price* | Record: Kafka_skills! on-call_rota! :: What do we pay? Be concrete.",
        "Q4: when_to_revisit* | Record: fewer_than_3_readers* :: Under which condition is the decision no longer right?",
        "Context: ok+ | Decision: ok+ | Rejected: ok+ | Price: ok+ | Trigger: ok+ :: Five sentences more, and the record is useful for years.",
        "Context: ok+ | Decision: ok+ | Rejected: ok+ | Price: ok+ | Trigger: ok+ :: !!Write for a stranger in two years. They can see *what* you did in the code. Only you can tell them *why*.",
    ], "being answered|answered|missing or a cost");

    flow("q-adr-chain", "Following the chain", "a:#3_shared_DB@0,0.6 b:#9_schemas@1.3,0.6 c:#21_own_DB@2.6,0.6 d:#22_GraphQL@2.6,1.9", "a>b:superseded a>c b>c:superseded", [
        "a b c d a>c~ :: Four records. Which rule applies today?",
        "a* a=2021 a>c~ b c d :: Start with number 3: one shared database.",
        "a? a>b* b* a>c~ c d :: It is superseded by 9. Follow the link.",
        "a? b? b>c* c* a>c~ d :: Number 9 is superseded by 21. Follow it again.",
        "a? b? c+ c=accepted a>c~ d :: Number 21 has no successor and is accepted. **This one is binding.**",
        "a? b? c+ d! d=only_proposed a>c~ :: Number 22 is only proposed. Nobody has to follow it yet.",
        "a+ b+ c+ d a>b+ b>c+ a>c~ a=story b=of_the c=system :: Read from left to right, the chain tells how the system grew.",
        "a+ b+ c+ d a>b+ b>c+ a>c~ :: !!Never rewrite a record. Add a new one and link it. The end of the chain is the law, the rest is the story.",
    ], { px: 175, legend: "reading|in force|not binding|superseded" });

    flow("sa-workflow-loop", "Seven steps, then again", "a:Understand@0,0 b:Drivers@1.2,0 c:Borders@2.4,0 d:Options@3.6,0 e:Test_options@3.6,1.5 f:Attack_risk@2.4,1.5 g:Record@1.2,1.5", "a>b b>c c>d d>e e>f f>g g>a:learned_more", [
        "a* a=8_people,_4_months :: **1. Understand.** Goals, users and what cannot be changed.",
        "a+ a>b* b* b=top_3 :: **2. Drivers.** Agility, elasticity, simplicity. With numbers.",
        "a+ b+ b>c* c* c=4_contexts :: **3. Borders.** Catalog, ordering, farm planning, delivery.",
        "a+ b+ c+ c>d* d* d=A,_B,_C :: **4. Options.** Three sketches. The simplest one is always included.",
        "a+ b+ c+ d+ d>e* e* e=B_wins :: **5. Test** them against the scenarios.",
        "e+ e>f* f* f=load_test a+ b+ c+ d+ :: **6. Attack the biggest risk.** One day of load testing beats a week of arguing.",
        "f+ f>g* g* g=2_ADRs a+ b+ c+ d+ e+ :: **7. Record and share.** Two diagrams and two ADRs.",
        "g+ g>a* a* a=new_facts b? c? d? e? f? :: After the launch you learn something new. Start the next loop.",
        "a+ b+ c+ d+ e+ f+ g+ :: !!Small loops beat one big plan. Every step produces something that the next step needs.",
    ], { px: 150, legend: "current step|done|out|to revisit" });

    bars("q-freshbox-choice", "Weighted score for FreshBox", [
        "Layered=0 Modular_monolith=0 Microservices=0 :: Three options. Weights: agility 4, elasticity 2, simplicity 5.",
        "Layered=0 Modular_monolith=0 Microservices=0! :: **First sieve, constraints.** No experience and four months: microservices is out, whatever it scores.",
        "Layered=8* Modular_monolith=16* :: **Second sieve, drivers.** Agility: `2 x 4` against `4 x 4`.",
        "Layered=12* Modular_monolith=20* :: Elasticity: both score 2, so both get 4 points.",
        "Layered=37* Modular_monolith=40* :: Simplicity: `5 x 5` against `4 x 5`.",
        "Layered=37 Modular_monolith=40+ :: The modular monolith wins, but not by much.",
        "Layered=37 Modular_monolith=40+ :: The deciding fact is agility: rules change every week, and they change per business area.",
        "Layered=37 Modular_monolith=40+ :: !!Constraints remove, drivers rank. Then look at the winner's weakest score, here elasticity, and plan for it.",
    ], "adding points|winner|removed");

    bars("q-thursday-peak", "Orders waiting for farm planning", [
        "17:42=0 :: The farm planner can handle `900` orders per minute.",
        "17:42=0 17:48=1800* :: At 1,200 per minute, orders arrive a little faster than they are planned.",
        "17:42=0 17:48=1800 17:54=10800* :: At 2,400 per minute, the queue grows quickly.",
        "17:42=0 17:48=1800 17:54=10800 18:00=19800! :: Closing time. Without the queue, these customers would see an error.",
        "18:00=19800! 18:06=14400? :: No new orders. The planner keeps its steady speed.",
        "18:00=19800 18:06=14400 18:12=9000? 18:18=3600? :: The queue is getting shorter.",
        "18:00=19800 18:12=9000 18:18=3600 18:24=0+ :: At 18:24 it is empty. The farms start at 20:00.",
        "18:00=19800? 18:24=0+ :: !!The style is weak at peaks, so a queue moves the peak to a time when nobody is waiting. A tactic was enough.",
    ], "growing|empty|maximum|draining");

    flow("sa-basic-map", "How the ideas connect", "g:Goals@0,1 d:Drivers@1.1,1 s:Scenarios@2.2,0 b:Borders@2.2,2 y:Style@3.3,1 r:Records@4.4,1", "g>d d>s d>b s>y b>y y>r", [
        "g* :: Everything starts with what the business wants.",
        "g+ g>d* d* d=top_3 :: Goals and constraints become at most three **drivers**.",
        "g+ d+ d>s* s* s=with_numbers :: Each driver becomes a **scenario** that can fail.",
        "g+ d+ s+ d>b* b* b=words_change :: In parallel, language shows you the **borders**.",
        "s+ b+ s>y* b>y* y* g+ d+ :: Scenarios and borders together suggest a **style**.",
        "y? y=price? g+ d+ s+ b+ :: Every style has a price. Compare at least two.",
        "y+ y>r* r* r=2_diagrams,_ADRs g+ d+ s+ b+ :: Draw it, and record **why**.",
        "g+ d+ s+ b+ y+ r+ :: !!If a choice cannot be traced back along the arrows to a goal, it does not belong in the design.",
    ], { px: 150, legend: "in focus|understood|out|check the price" });

    flow("sa-quantum-count", "How many independent parts?", "", "", {
        shared: ["Shared database", [
            "b c p d :: Bids, catalog and payments. Three services, one database.",
            "b* b=needs_20x b>d* d* :: At the end of an auction, bids needs 20 times the capacity.",
            "b* b=scaled d! d=overloaded :: You can copy the service, but the database is shared and becomes the limit.",
            "b! c! p! d! d=slow :: Now catalog and payments are slow too.",
            "c* c=rename_column d? b? p? :: A schema change in catalog needs a check in the other two.",
            "b c p d ^1_quantum :: They cannot differ in scaling, release or failure.",
            "b c p d ^1_quantum :: !!Three services with one database are **one** quantum. The boxes lie, the database tells the truth.",
        ], "b:Bids@0,0 c:Catalog@0,1 p:Payments@0,2 d:Shared_DB@1.8,1", "b>d c>d p>d"],
        sync: ["Own databases, sync calls", [
            "b c p bd cd pd :: Every service has its own database now.",
            "b* c+ p+ b=released_alone :: Each can be released and tested alone: static coupling is gone.",
            "b* b>p* p* b=waiting :: But bids calls payments and waits for the answer.",
            "p! p=slow b! b=slow_too b>p* :: Payments gets slow, so bids gets slow.",
            "b? p? ^one_unit_while_waiting :: For the duration of the call they behave as one.",
            "c+ cd+ :: Catalog is in no call chain, so it is not affected.",
            "b c p bd cd pd :: !!Separate databases fix deployment. Synchronous calls still tie the parts together at run time.",
        ], "b:Bids@0,0 c:Catalog@0,1 p:Payments@0,2 bd:Bid_DB@1.8,0 cd:Catalog_DB@1.8,1 pd:Pay_DB@1.8,2", "b>bd c>cd p>pd b>p"],
        async: ["Own databases, messages", [
            "b q p bd pd :: Bids and payments talk through a queue.",
            "b* b>q* q* q=AuctionWon :: Bids publishes the result and does not wait.",
            "b+ p! p=down q? q=keeps_it :: Payments is down. Bids does not notice.",
            "b* b=20x_copies p p=1_copy q :: Bids is scaled 20 times, payments stays small.",
            "p+ q>p* p=catches_up q b+ :: Payments returns and works through the queue.",
            "b+ p+ q+ bd+ pd+ ^2_quanta :: Two parts, two sets of qualities.",
            "b+ p+ q+ bd+ pd+ ^2_quanta :: !!Own data plus messages give you truly independent parts. Use this where the qualities really differ.",
        ], "b:Bids@0,0.3 q:Queue@1.6,1 p:Payments@3.2,0.3 bd:Bid_DB@0,1.7 pd:Pay_DB@3.2,1.7", "b>q q>p b>bd p>pd"],
    }, { legend: "active|independent|limit or failure|affected" });

    bars("q-sync-chain", "Requests per second the customer can really get", [
        "Checkout=500* :: Checkout alone can handle `500` requests per second.",
        "Checkout=500 Fraud=200* :: It waits for fraud, which can handle `200`.",
        "Checkout=500 Fraud=200 Scoring=60! :: Fraud waits for scoring, which can handle `60`.",
        "Checkout=500? Fraud=200? Scoring=60! Customer_sees=60! :: While everyone waits, the slowest one sets the speed.",
        "Checkout=5000? Fraud=200 Scoring=60! Customer_sees=60! :: Ten times more checkout servers change nothing.",
        "Checkout=500 Fraud=200? Cached_score=200+ Customer_sees=200+ :: Caching the score removes scoring from the chain.",
        "Checkout=500+ Customer_sees=500+ :: Checking fraud after the order removes the whole chain.",
        "Checkout=500 Fraud=200 Scoring=60! Customer_sees=60! :: !!In a synchronous chain, every service gets the qualities of the weakest one. Shorten the chain before you buy servers.",
    ], "looking at|limit removed|limit|wasted capacity", " req/s");

    flow("sa-instability", "Depend in the direction of stability", "w:Web@0,1 o:Orders@1.4,0 r:Reports@2.8,0 m:Money@2.8,2", "w>o w>m o>m o>r r>m", [
        "w o r m :: Four modules and their imports.",
        "m* m=Ca_3,_Ce_0 w>m* o>m* r>m* :: **Money** is used by three modules and uses none: `I = 0 / 3 = 0`. Very stable.",
        "w* w=Ca_0,_Ce_2 w>o* w>m* m m=I_0 :: **Web** is used by nobody: `I = 2 / 2 = 1`. Free to change every day.",
        "o* o=Ca_1,_Ce_2 w>o* o>m* o>r* m=I_0 w=I_1 :: **Orders:** `I = 2 / 3 = 0.67`.",
        "r* r=Ca_1,_Ce_1 o>r* r>m* m=I_0 w=I_1 o=I_0.67 :: **Reports:** `I = 1 / 2 = 0.5`.",
        "w+ o+ r+ m+ w=I_1 o=I_0.67 r=I_0.5 m=I_0 w>o+ o>r+ r>m+ w>m+ o>m+ :: Every arrow points from a higher to a lower value. The rule holds.",
        "m! m=imports_reports r? r=changes_weekly m=I_0.25 w=I_1 o=I_0.67 r=I_0.33 :: If money imported reports, the thing everyone relies on would depend on something that changes weekly.",
        "w+ o+ r+ m+ w=I_1 o=I_0.67 r=I_0.5 m=I_0 :: !!Stable is not better than unstable. What matters is the direction: change easily at the edge, rarely in the middle.",
    ], { px: 165, legend: "being measured|fine|breaks the rule|risky" });

    flow("q-break-cycle", "Turning one arrow", "o:Orders@0,0 c:Customers@2,0 l:Loyalty@1,1.6 e:Events@3,1.6", "o>c c>l l>o o>e l>e", [
        "o c l e~ o>e~ l>e~ :: Three modules, three reasonable dependencies.",
        "o* o>c* e~ o>e~ l>e~ c l :: Start at orders and follow the arrows.",
        "o* c* o>c* c>l* e~ o>e~ l>e~ l :: Path so far: orders, customers.",
        "o! c! l! o>c* c>l* l>o* e~ o>e~ l>e~ :: Loyalty leads back to **orders**, which is already on the path: a cycle.",
        "o! c! l! e~ o>e~ l>e~ ^release_one_=_release_all :: None of the three can be tested or released alone.",
        "l? l>o* l=only_counts_orders o c e~ o>e~ l>e~ :: Which arrow is the weakest? Loyalty only wants to *count* orders.",
        "o* o>e* e* e=OrderPlaced l>e* l* l=own_counter l>o~ c :: Orders publishes a fact. Loyalty listens and keeps its own counter.",
        "o+ c+ l+ e+ l>o~ o>c+ c>l+ o>e+ l>e+ :: !!No way back to the start any more. Look for the weakest arrow and replace a question with an event.",
    ], { legend: "walking|free|in the cycle|weakest link" });

    bars("q-hotspots", "Churn x complexity", [
        "legacy_pdf.py=140? :: Sorted by **complexity** alone, the old PDF code looks worst.",
        "legacy_pdf.py=140 tax_rules.py=90? checkout.py=45 labels.py=3 :: Tax rules come second. Is this the right order of work?",
        "labels.py=120? checkout.py=88 tax_rules.py=4 legacy_pdf.py=0 :: Sorted by **churn** alone, the labels file wins, but it is a trivial list of texts.",
        "legacy_pdf.py=0+ :: Now multiply. `0 x 140 = 0`: nobody pays for it.",
        "legacy_pdf.py=0+ tax_rules.py=360 labels.py=360 :: `4 x 90` and `120 x 3`: both are harmless.",
        "legacy_pdf.py=0+ tax_rules.py=360 labels.py=360 checkout.py=3960! :: `88 x 45 = 3,960`: eleven times more than the next one.",
        "checkout.py=3960! After_refactoring=880+ :: Reduce its complexity from 45 to 10, and the bill falls by three quarters.",
        "legacy_pdf.py=0+ tax_rules.py=360 labels.py=360 checkout.py=3960! :: !!Bad code costs money only when you touch it. Repair the road that everybody uses.",
    ], "active|no action|start here|misleading");

    flow("sa-availability-tactics", "Detect, recover, prevent", "u:Users@0,1 l:Balancer@1.2,1 a:Server_A@2.5,0 b:Server_B@2.5,2 h:Health_check@3.9,1", "u>l l>a l>b h>a h>b", [
        "u l>a+ l>b+ l a+ b+ h :: Two copies share the traffic. A health check asks both every 5 seconds.",
        "u l a! b+ h a=crash l>a* :: Server A crashes. Half of the requests fail right now.",
        "h* h>a* a! h=no_answer b+ l :: **Detect:** one missing answer may be bad luck.",
        "h* h>a* a! h=3_misses b+ l :: Three misses in a row, 15 seconds: it is really dead.",
        "l* l>b* b* a~ l>a~ h>a~ h :: **Recover:** the balancer sends everything to B.",
        "b? b=double_load l>b* l>a~ a~ h>a~ :: B now carries double load. Did you plan for that?",
        "a* a=restarted h>a* l>a~ b+ h=3_good_answers? :: **Prevent:** A must pass three checks before it may return.",
        "u+ l+ a+ b+ h+ l>a+ l>b+ :: !!Notice fast, act automatically, and do not trust a sick server too early.",
    ], { legend: "acting|healthy|failed|under pressure" });

    bars("q-incident-stages", "Minutes of downtime per month", [
        "Budget=43+ Today=210! :: `6 x (12 + 8 + 15) = 210` minutes. The budget is 43.",
        "Budget=43+ Detect=72* Decide=48* Restore=90* :: Split it into stages: 72, 48 and 90 minutes.",
        "Budget=43+ Today=210! Fewer_incidents=140! :: Idea (c): four incidents instead of six. Still three times too much.",
        "Budget=43+ Today=210! Better_alerts=150! :: Idea (a): detect in 2 minutes instead of 12.",
        "Budget=43+ Today=210! Auto_rollback=90? :: Idea (b): no decision needed, restored in 3 minutes. The best single step.",
        "Budget=43+ Today=210! Alerts_+_rollback=30+ :: Both together: `6 x (2 + 0 + 3) = 30` minutes.",
        "Budget=43+ Alerts_+_rollback=30+ :: Six incidents still happen, but users hardly notice them.",
        "Budget=43+ Today=210! Alerts_+_rollback=30+ :: !!Shortening the recovery is often easier than preventing every failure.",
    ], "stage|within budget|over budget|close", " min");

    rows("sa-deploy-vs-release", "Deploying is not releasing", [
        "Production: v1+ | Users_see: old_checkout :: Version 1 is running.",
        "Production: v2* | Flag: off | Users_see: old_checkout :: Version 2 is **deployed** on Tuesday at noon. The new checkout is inside, but switched off.",
        "Production: v2 | Flag: staff_only* | Users_see: old_checkout :: Your own staff tries it on the real system.",
        "Production: v2 | Flag: 5%* | Users_see: old_checkout new_checkout* :: **Release** to 5% of the users. No deployment needed.",
        "Production: v2 | Flag: 5%! | Errors: 0.2%_->_1.4%! :: The error rate rises in the new group only.",
        "Production: v2 | Flag: off+ | Users_see: old_checkout+ :: Switch the flag off. Undone in seconds, without a rollback.",
        "Production: v3 | Flag: 5%+ 25%+ 100%+ | Users_see: new_checkout+ :: After the fix: 5%, 25%, 100%.",
        "Production: v4 | Flag: deleted+ | Users_see: new_checkout+ :: !!Separate the technical risk (deploy) from the business risk (release). And delete the flag afterwards.",
    ], "changing|good|problem");

    bars("q-plugin-breakeven", "Total days spent", [
        "Simple=0 Plug-in=6* :: Before the first new method: the plug-in system already costs 6 days.",
        "Simple=5 Plug-in=7* :: One new method: 5 against 7. Simple still wins.",
        "Simple=10? Plug-in=8+ :: Two methods: 10 against 8. The lines have crossed at `1.5`.",
        "Simple=15! Plug-in=9+ :: Three methods: 15 against 9.",
        "Simple=0+ Plug-in=6! :: But with 30% probability **no** method comes. Then 6 days are lost.",
        "Simple_expected=8.5? Plug-in_expected=7.7? :: Weighted by probability: 8.5 against 7.7 days. Practically equal.",
        "Wait_for_the_second_method=5+ Then_extract=4+ :: A third way: build the second method simply, then extract what is really common.",
        "Simple_expected=8.5? Plug-in_expected=7.7? :: !!When the numbers are close, choose the option that keeps you free to decide later.",
    ], "cost so far|cheaper|expensive|nearly equal", " days");

    rows("q-rollout-marker", "A ruler from 0 to 99 and one marker", [
        "Ruler: ann=3 bob=17 cat=48 dan=91 :: Each user gets a fixed number from a hash of flag name and user ID.",
        "Marker: 5%* | On: ann=3+ | Off: bob=17 cat=48 dan=91 :: Marker at 5: only Ann is below it.",
        "Marker: 5% | On: ann=3+ | Off: bob=17 cat=48 dan=91 | Ann_clicks_again: still_3+ :: The number never changes, so Ann never flips back.",
        "Marker: 25%* | On: ann=3+ bob=17* | Off: cat=48 dan=91 :: Marker at 25: Bob joins. Ann keeps it.",
        "Marker: 5%! | On: ann=3+ | Off: bob=17? cat=48 dan=91 :: A problem appears. Move the marker back: Bob returns to the old version.",
        "Marker: 100%* | On: ann=3+ bob=17+ cat=48+ dan=91+ :: After the fix: everyone.",
        "Other_flag: ann=77* bob=8* cat=30* dan=52* :: For another flag, the numbers are different, so Ann is not always the test person.",
        "Marker: moves+ | Users: stay_in_place+ :: !!Users stay on their place, only the marker moves. That is why nobody flips.",
    ], "changing|new version|problem|back to old");

    flow("sa-trust-boundaries", "A stolen key in a reporting service", "x:Attacker@0,1 r:Reports@1.4,1 o:Orders_DB@3,0 c:Card_vault@3,1 a:Audit_log@3,2", "x>r r>o r>c r>a", {
        flat: ["One flat network", [
            "x r o c a :: Reports uses the shared admin account, \"because it is internal\".",
            "x* x>r* r! r=old_library_bug :: An attacker gets into reports through an outdated library.",
            "r! r>o* o! o=read_+_write :: With the admin account they can read and change every order.",
            "r! r>c* c! o! c=card_data :: The card vault accepts any call from inside.",
            "r! r>a* a! o! c! a=deleted :: They delete the audit log. Nobody will know.",
            "x* r! o! c! a! :: One small bug opened the whole company.",
            "x r! o! c! a! :: !!\"Internal\" is not a security level. Without inner walls, the weakest service protects everything.",
        ]],
        zones: ["Zones and least privilege", [
            "x r o c a :: Reports has its own account: read-only, and only two tables.",
            "x* x>r* r! r=same_bug :: The same attacker uses the same bug.",
            "r! r>o* o? o=reads_2_tables :: They can read two tables. Bad, but limited. Nothing can be changed.",
            "r! r>c* c+ c=refused o? :: The vault asks: who are you? Reports is not on its list.",
            "r! r>a* a+ a=append_only c+ o? :: The log can only be written, not deleted. The attack is now visible.",
            "r~ o+ c+ a+ r=key_revoked x>r~ :: The unusual calls trigger an alarm, and the key is revoked.",
            "x r+ o+ c+ a+ :: !!You cannot prevent every break-in. You can decide in advance how far one goes.",
        ]],
    }, { legend: "attack step|protected|compromised|partly exposed" });

    grid("q-stride-reset", "Password reset, letter by letter", [
        "Letter, Threat, Countermeasure ; S, ?, ? ; T, ?, ? ; R, ?, ? ; I, ?, ? ; D, ?, ? ; E, ?, ? :: Six letters, six questions about one feature.",
        "Letter, Threat, Countermeasure ; S*, guess a token*, 128 random bits+ ; T, ?, ? ; R, ?, ? ; I, ?, ? ; D, ?, ? ; E, ?, ? :: **Spoofing:** can someone guess the link? Not with 128 random bits.",
        "Letter, Threat, Countermeasure ; S, guess a token, 128 random bits+ ; T*, change the email*, bound on server+ ; R, ?, ? ; I, ?, ? ; D, ?, ? ; E, ?, ? :: **Tampering:** the link holds no email address, only the token.",
        "Letter, Threat, Countermeasure ; S, guess a token, 128 random bits+ ; T, change the email, bound on server+ ; R*, deny it*, audit log+ ; I, ?, ? ; D, ?, ? ; E, ?, ? :: **Repudiation:** log it, and notify the owner by mail.",
        "Letter, Threat, Countermeasure ; S, guess a token, 128 random bits+ ; T, change the email, bound on server+ ; R, deny it, audit log+ ; I*, who is a customer?*, same answer always+ ; D, ?, ? ; E, ?, ? :: **Information disclosure:** \"unknown address\" tells an attacker who your customers are.",
        "Letter, Threat, Countermeasure ; S, guess a token, 128 random bits+ ; T, change the email, bound on server+ ; R, deny it, audit log+ ; I, who is a customer?, same answer always+ ; D*, 10000 mails*, OPEN! ; E, ?, ? :: **Denial of service:** nobody thought of this one. The method found it.",
        "Letter, Threat, Countermeasure ; S, guess a token, 128 random bits+ ; T, change the email, bound on server+ ; R, deny it, audit log+ ; I, who is a customer?, same answer always+ ; D, 10000 mails, limit per hour+ ; E*, reuse a token*, one use only+ :: **Elevation:** a token that works twice is a second key. Allow one use.",
        "Letter, Threat, Countermeasure ; S, guess a token, 128 random bits+ ; T, change the email, bound on server+ ; R, deny it, audit log+ ; I, who is a customer?, same answer always+ ; D, 10000 mails, limit per hour+ ; E, reuse a token, one use only+ :: !!Narrow questions find more than \"is it secure?\". An empty cell is work, not luck.",
    ], "asking|answered|open");

    flow("q-card-scope", "Who sees the card number?", "b:Browser@0,1 g:Gateway@1.3,0 k:Checkout@2.6,0 o:Orders@3.9,0 v:Card_vault@1.3,2 p:Provider@3.9,2", "b>g g>k k>o b>v v>p k>p:token", [
        "b g k o v~ p b>v~ v>p~ k>p~ :: Today the number travels through every service.",
        "b* b>g* g! g>k* k! k>o* o! p v~ b>v~ v>p~ k>p~ :: Each red box has seen the number, so the auditor visits each red box.",
        "g! k! o! o=in_the_logs p v~ b>v~ v>p~ k>p~ :: Logs and backups contain it too.",
        "b* b>v* v* b>g~ g k o p k>p~ v>p :: New path: the browser sends the card straight to a small vault.",
        "v+ v=tok_1 b=tok_1 b>v+ g k o p k>p~ v>p :: The vault answers with a **token**.",
        "b* b>g* g>k* k>o* g=tok_1 k=tok_1 o=tok_1 v+ p k>p~ v>p :: Everybody else works with the token. It is worthless to a thief.",
        "k* k>p* v>p* p* v+ b g+ o+ :: To charge, checkout sends the token and the vault provides the number.",
        "b+ g+ k+ o+ v? p+ v=audited :: !!The cheapest way to protect data is to keep it out of most systems. Now one box is audited instead of eight.",
    ], { px: 155, legend: "moving|never sees it|has seen it|in the audit" });

    flow("sa-three-signals", "From alarm to cause", "u:User@0,1 c:Checkout@1.3,1 s:Stock@2.7,0 p:Payment@2.7,2 m:Metrics@4.1,0 l:Logs@4.1,2", "u>c c>s c>p c>m p>l", [
        "u c s p m l c>m~ p>l~ :: Checkout calls stock and payment. Customers complain that it is slow.",
        "m* c>m* m=errors_0.2%_->_6% c p>l~ :: **Metric:** the error rate jumps. We know *that* something is wrong.",
        "m+ c? s? p? c>m~ p>l~ :: But which of the three services is it?",
        "u>c* c* c=id_ab12 c>s* s* s=50_ms c>m~ p>l~ :: **Trace:** follow one request by its ID. Stock needs 50 ms.",
        "c c>p* p! p=2,000_ms s+ c>m~ p>l~ :: Payment needs 2 seconds. We know *where*.",
        "p! p>l* l* l=certificate_expired s+ c>m~ :: **Log:** filter by `ab12` in payment. We know *why*.",
        "p+ p=new_certificate c+ s+ u+ m+ l+ c>m~ p>l~ :: Fixed. Total time to find it: three minutes.",
        "u+ c+ s+ p+ m+ l+ :: !!Metric says that, trace says where, log says why. The ID that connects them must be designed in from the start.",
    ], { px: 155, legend: "looking at|healthy|cause|suspect" });

    bars("q-alert-diet", "Alarms per week", [
        "CPU=22 Disk=9 Restart=6 Checkout_errors=3 :: 40 alarms a week. The team has muted the channel.",
        "CPU=22* Disk=9 Restart=6 Checkout_errors=3 :: High CPU, 22 times. Did any customer notice? Never.",
        "CPU=22? Disk=9* Restart=6 Checkout_errors=3 :: Disk above 70%, 9 times. Nobody had to act at night.",
        "CPU=22? Disk=9? Restart=6* Checkout_errors=3 :: One server restarted. The system repaired itself, as designed.",
        "CPU=22? Disk=9? Restart=6? Checkout_errors=3! :: Checkout errors: customers affected in 3 out of 3 cases.",
        "Checkout_errors=3! :: Keep this one. Turn the others into charts.",
        "Checkout_errors=3! Disk_full_in_4_h=1? :: Add one early warning, as a ticket during the day, not at night.",
        "Before=40? After=3+ :: !!An alarm is a promise that a human is needed. Break it 37 times a week, and nobody comes for the other three.",
    ], "checking|healthy|real impact|noise");

    bars("q-bill-growth", "Bill in January and June", [
        "January=12000 June=24000! :: The bill has doubled. The number of orders is the same.",
        "Servers_Jan=6000 Servers_Jun=6500* :: Servers are the biggest item, but they hardly grew.",
        "Database_Jan=4000 Database_Jun=4200* :: The database did not cause it either.",
        "Transfer_Jan=500 Transfer_Jun=7300! :: **Data transfer** grew almost fifteen times.",
        "Logs_Jan=1500 Logs_Jun=6000! :: **Logs** grew four times.",
        "Transfer=6800! Logs=4500! Servers=500 Database=200 :: Sorted by growth: two items explain 94%.",
        "Cross-zone_calls=6800! Debug_logs=4500! :: What changed in March? Six chatty services in three zones, all with debug logs.",
        "January=12000 June=24000! After_the_fix=13500+ :: !!Structure decides cost. Sort by growth and look for the design decision behind it.",
    ], "checking|fixed|cause");

    flow("sa-pipeline-flow", "Four rows through the import", "r:Read@0,0.6 p:Parse@1.1,0.6 v:Valid?@2.2,0.6 c:Convert@3.3,0.6 s:Save@4.4,0.6 x:Rejected@2.2,2", "r>p p>v v>c c>s v>x", [
        "r p v c s x :: Five filters. None of them knows its neighbours, only the data format.",
        "r* r=4_rows r>p* p v c s x :: The **producer** reads four rows.",
        "p* p=text_->_fields p>v* r+ v c s x :: The **transformer** turns text into fields.",
        "v* v=3_ok,_1_bad p+ r+ c s x :: The **tester** checks each row.",
        "v>x* x* x=1_row,_reason v>c* c* v+ c=3_rows :: The bad row goes to a rejected list with a reason. It is not lost.",
        "c* c=to_euro c>s* s* v+ x? :: The good rows are converted.",
        "s+ s=3_saved x? x=1_rejected c+ v+ p+ r+ :: The **consumer** saves them. Count: `4 = 3 + 1`. Nothing disappeared.",
        "r+ p+ v+ c+ s+ x? :: !!Small steps, one direction, one shared format. You can test, replace or add a step without reading the others.",
    ], { px: 145, legend: "working|done|failed|set aside" });

    bars("q-filter-order", "Seconds of work for one million rows", {
        slow: ["Expensive filter first", [
            "Enrich=0 Valid?=0 Country?=0 :: The order as someone wrote it.",
            "Enrich=4000! Valid?=0 Country?=0 :: Enrich handles all 1,000,000 rows at 4 ms each.",
            "Enrich=4000! Valid?=10 Country?=0 :: Then half of the rows are thrown away.",
            "Enrich=4000! Valid?=10 Country?=10 :: Then 90% of the rest.",
            "Enrich=4000! Valid?=10 Country?=10 :: 950,000 rows were enriched for nothing.",
            "Total=4020! :: More than an hour.",
            "Total=4020! :: !!The most expensive filter did 95% of its work for the bin.",
        ]],
        fast: ["Cheap and picky first", [
            "Valid?=0 Country?=0 Enrich=0 :: The same three filters in a different order.",
            "Valid?=10* Country?=0 Enrich=0 :: The cheap check sees all rows: 10 seconds. 500,000 rows remain.",
            "Valid?=10 Country?=10* Enrich=0 :: The country check removes 90% of those. 50,000 remain.",
            "Valid?=10 Country?=10 Enrich=200* :: Enrich now handles only 50,000 rows.",
            "Total=220+ :: 220 seconds.",
            "Before=4020! After=220+ :: Eighteen times faster without any new hardware.",
            "Before=4020! After=220+ :: !!Narrow the funnel early. Put cheap tests that remove a lot first and expensive work last.",
        ]],
    }, "working|good|wasted", " s");

    rows("q-checkpoint", "Crash and restart", [
        "Rows: r0 r1 r2 r3 r4 r5 r6 r7 | Stored: ? | Checkpoint: 0 :: Eight rows, batches of three.",
        "Rows: r0* r1* r2* r3 r4 r5 r6 r7 | Stored: r0+ r1+ r2+ | Checkpoint: 3+ :: Batch 1 is saved. Only then does the checkpoint move to 3.",
        "Rows: r0 r1 r2 r3* r4* r5! r6 r7 | Stored: r0 r1 r2 r3+ r4+ | Checkpoint: 3 :: The process dies at r5. Rows r3 and r4 are saved, but the checkpoint still says 3.",
        "Restart_at: 3* | Stored: r0 r1 r2 r3 r4 | Checkpoint: 3 :: The new process reads the checkpoint and starts at row 3.",
        "Rows: r3* r4* r5* | Stored: r0 r1 r2 r3? r4? r5+ | Checkpoint: 6+ :: r3 and r4 are saved **again** under the same key: overwritten, not duplicated.",
        "Rows: r6* r7* | Stored: r0 r1 r2 r3 r4 r5 r6+ r7+ | Checkpoint: 8+ :: The rest is processed.",
        "In: 8+ | Stored: 8+ :: Eight rows in, eight rows stored.",
        "Checkpoint: saves_time+ | Idempotent_save: prevents_duplicates+ :: !!You need both. Between saving a row and saving the checkpoint there is always a gap for a crash.",
    ], "processing|safe|crash|repeated, harmless");

    flow("sa-microkernel-call", "The core never learns the country rules", "o:Order@0,1 c:Core@1.2,1 g:Registry@1.2,2.4 d:DE_rules@2.8,0 f:FR_rules@2.8,1 i:IN_rules@2.8,2", "o>c c>g:look_up c>d c>f c>i", [
        "o c g d f i~ c>i~ :: A small core, a registry and two plug-ins.",
        "o* o>c* c* o=country_FR c>i~ i~ :: An order from France arrives.",
        "c* c>g* g* g=FR_->_found c>i~ i~ :: The core does not know French rules. It looks into the registry.",
        "c* c>f* f* f=calculate(order) c>i~ i~ g+ :: It calls whatever is registered, through the **contract**.",
        "f+ c+ c=tax_received c>i~ i~ g+ d :: The answer has the agreed shape. The core continues.",
        "i* g>c~ g* g=+_IN i=new_file c d+ f+ :: India is added: one new file, one new entry.",
        "o* o>c* c* c>g* g+ c>i* i* o=country_IN c=not_changed d+ f+ :: The next order from India works, and the core has not been touched.",
        "o+ c+ g+ d+ f+ i+ :: !!Variation lives in plug-ins, stability lives in the core, and the contract keeps them apart.",
    ], { legend: "active|stable|failed" });

    rows("q-plugin-isolation", "Three strangers visit the core", [
        "Order: total_100 | Plug-ins: tax_(required) gift_(optional) analytics_(optional) :: The registry says which results are required.",
        "tax: called* | Budget: 200_ms :: The core calls tax and starts the clock.",
        "tax: 20+ | gift: called* :: Tax answers in 5 ms. Next is gift.",
        "tax: 20+ | gift: error! :: Gift crashes, because this order has no gift code.",
        "tax: 20+ | gift: logged? | analytics: called* :: The core catches the error, writes it down and continues.",
        "tax: 20+ | gift: logged? | analytics: 200_ms_over! :: Analytics is too slow. The core stops waiting.",
        "Order: accepted+ | tax: 20+ | gift: logged? | analytics: logged? :: The order is accepted. Two optional results are missing.",
        "Required: fails_loudly+ | Optional: fails_quietly_but_logged+ :: !!Never trust a plug-in with your main thread. Give every call a budget, a guard and a clear importance.",
    ], "called|result|failed|noted");

    bars("q-core-or-plugin", "How many different behaviours in 12 countries?", [
        "Claim_number=1* :: All countries number their claims in the same way.",
        "Claim_number=1+ Archive=1+ :: One behaviour: it belongs in the **core**.",
        "Claim_number=1+ Archive=1+ Form_fields=12* :: Twelve countries, twelve forms.",
        "Claim_number=1+ Archive=1+ Form_fields=12? Fraud_rules=9? :: Many behaviours: these are **extension points**.",
        "Claim_number=1+ Archive=1+ Form_fields=12? Fraud_rules=9? Approvals=2* :: Approvals: 2 everywhere, except 3 in France.",
        "Approvals=2! :: The tempting shortcut is `if country == \"FR\"` in the core. Next year there are five of them.",
        "Approvals=2+ :: Better: the core runs *n* approvals, and the plug-in may provide *n*.",
        "Claim_number=1+ Archive=1+ Form_fields=12? Fraud_rules=9? Approvals=2+ :: !!One variant: core. Many: plug-in code. A few simple ones: a value from the plug-in.",
    ], "looking at|core|shortcut|plug-in");

    flow("sa-broker-mediator", "Fulfil an order", "", "", {
        broker: ["Broker: dominoes", [
            "o p s e :: Four processors. Each reacts to the event before it.",
            "o* o>p* p* :: `OrderPlaced`: payment reacts.",
            "o+ p* p>s* s* :: `PaymentTaken`: stock reacts.",
            "o+ p+ s* s>e* e* :: `StockReserved`: shipping reacts. Very fast, nobody is in charge.",
            "o p* p>s* s! s=crash e? :: Next order: stock crashes after payment.",
            "o? p? s! e? e=waits_for_ever :: Shipping just hears nothing. No part of the system knows that something is missing.",
            "o p s e :: !!Fast and loosely coupled. Add a watcher, because dominoes do not report that they stopped.",
        ], "o:Order@0,0.7 p:Payment@1.3,0.7 s:Stock@2.6,0.7 e:Shipping@3.9,0.7", "o>p o>s p>s s>e"],
        mediator: ["Mediator: conductor", [
            "m p s e :: The mediator knows the plan: pay, reserve, ship.",
            "m* m>p* p* m=step_1 :: Command: take the payment.",
            "m* p+ m>s* s* m=step_2 :: Payment confirmed, so the next command goes to stock.",
            "m* p+ s! m>s* s=crash m=step_2_failed :: Stock crashes. The mediator **knows** it, because no answer arrives.",
            "m* p+ m>s* s+ m=retry_step_2 :: It tries again, and it works.",
            "m* p+ s+ m>e* e* m=step_3 :: Then shipping. You can always ask: where is order 42?",
            "m+ p+ s+ e+ m? m=must_know_all_steps :: The price: each new step changes the mediator, and all traffic passes through it.",
            "m+ p+ s+ e+ :: !!Choose the conductor when a silent stop is expensive.",
        ], "m:Mediator@0,1 p:Payment@1.8,0 s:Stock@1.8,1 e:Shipping@1.8,2", "m>p m>s m>e"],
    }, { legend: "active|done|failed|unknown or cost" });

    grid("q-stuck-orders", "The watcher's list", [
        "Order, Placed, Paid, Shipped, Watcher ; 1, 0 min*, ., ., open ; 2, 0 min*, ., ., open ; 3, 0 min*, ., ., open :: Three orders are placed. The watcher opens three entries.",
        "Order, Placed, Paid, Shipped, Watcher ; 1, 0 min, 5 min*, ., open ; 2, 0 min, 5 min*, ., open ; 3, 0 min, ., ., open :: Minute 5: orders 1 and 2 are paid. Order 3 is not.",
        "Order, Placed, Paid, Shipped, Watcher ; 1, 0 min, 5 min, ., open ; 2, 0 min, 5 min, ., open ; 3, 0 min, ., ., open :: Minute 30: all are still within the limit of 60 minutes. No alarm.",
        "Order, Placed, Paid, Shipped, Watcher ; 1, 0 min, 5 min, 40 min+, closed+ ; 2, 0 min, 5 min, ., open ; 3, 0 min, ., ., open :: Minute 40: order 1 is shipped. Its entry is closed.",
        "Order, Placed, Paid, Shipped, Watcher ; 1, 0 min, 5 min, 40 min, closed+ ; 2, 0 min, 5 min, .?, open? ; 3, 0 min, .?, ., open? :: Minute 60: the limit is reached.",
        "Order, Placed, Paid, Shipped, Watcher ; 1, 0 min, 5 min, 40 min, closed+ ; 2, 0 min, 5 min, missing!, ALARM! ; 3, 0 min, missing!, ., ALARM! :: Two alarms, and each says where the order was last seen.",
        "Order, Placed, Paid, Shipped, Watcher ; 1, 0 min, 5 min, 40 min, closed+ ; 2, 0 min, 5 min, missing!, look at shipping* ; 3, 0 min, missing!, ., look at payment* :: That tells you which team should look.",
        "Order, Placed, Paid, Shipped, Watcher ; 1, 0 min, 5 min, 40 min, closed+ ; 2, 0 min, 5 min, missing!, ALARM! ; 3, 0 min, missing!, ., ALARM! :: !!A watcher controls nothing and couples nothing. It only knows how the story should end.",
    ], "new|finished|missing");

    flow("sa-microservice-anatomy", "One request through a microservice system", "u:User@0,1 g:Gateway@1.1,1 o:Orders@2.4,1 od:Orders_DB@2.4,2.4 p:Pricing@3.8,0.2 pd:Pricing_DB@3.8,2.4 b:Broker@5,1", "u>g g>o o>od o>p p>pd o>b", [
        "u g o od p pd b :: Two services, each with its own database. Around them: a gateway and a broker.",
        "u* u>g* g* g=login,_limits :: The gateway checks login and limits. It knows **no** business rules.",
        "g+ g>o* o* o=rules_of_orders :: The orders service holds the rules of one context.",
        "o* o>p* p* p>pd* pd* o=timeout_200_ms g+ :: It asks pricing, with a timeout. Only pricing may read the pricing database.",
        "o! o>pd~ p! p=down o=uses_last_price? g+ :: Pricing is down. Orders has a plan: use the last known price.",
        "o* o>od* od* p+ g+ o=saves :: Orders saves to its own database.",
        "o* o>b* b* b=OrderPlaced od+ g+ p :: It publishes a fact for everybody else.",
        "u+ g+ o+ od+ p+ pd+ b+ :: !!Rules and data live together inside the service. Everything around it is replaceable plumbing.",
    ], { px: 140, legend: "active|fine|failure handled" });

    flow("q-copy-or-ask", "Who knows the customer's name?", "", "", {
        ask: ["Ask every time", [
            "i s c :: Invoice and shipping need the name that customers owns.",
            "i* i>c* c* s* s>c* c=900_calls/s :: Each request asks again: 900 calls per second.",
            "i+ s+ c+ :: Always fresh, and very simple.",
            "c! c=down i* i>c* s* s>c* :: Customers goes down for a deployment.",
            "c! i! s! i=error s=error :: Invoices and parcels stop, only because a name is missing.",
            "c? c=must_never_fail :: Customers has become the most critical service in the company.",
            "i s c :: !!Good when the data must be exact at this second. A name does not have to be.",
        ], "i:Invoice@0,0 s:Shipping@0,1.6 c:Customers@2,0.8", "i>c s>c"],
        copy: ["Keep a small copy", [
            "i s b c :: Each consumer stores the ID and the name. Nothing else.",
            "c* c>b* b* c=renamed_Ann_Lee :: A customer changes the name: one event.",
            "b* b>i* b>s* i* s* i=Ann_Lee s=Ann_Lee :: Both consumers update their copy.",
            "i+ s+ i=reads_own_copy s=reads_own_copy b c :: 900 reads per second never leave their own service.",
            "c! c=down i+ s+ :: Customers goes down, and nobody notices.",
            "c+ i? i=1_second_old s+ :: The price: for a moment the copy can be old.",
            "i+ s+ b+ c+ :: !!Read often, changed rarely, a little delay is harmless: keep a copy.",
        ], "i:Invoice@0,0 s:Shipping@0,1.6 b:Events@1.6,0.8 c:Customers@3,0.8", "c>b b>i b>s"],
    }, { legend: "active|works|down|trade-off" });

    flow("sa-space-based", "A peak without the database", "u:Users@0,1 a:Unit_1@1.4,0 b:Unit_2@1.4,1 c:Unit_3@1.4,2 q:Queue@3,1 w:Writer@4.2,1 d:Database@5.4,1", "u>a u>b u>c a>b b>c a>q b>q c>q q>w w>d", [
        "u a b c~ q w d u>c~ b>c~ c>q~ a>b :: Two units, each with logic and data in memory. The database is far behind them.",
        "u* u>a* a* a=sold,_stock_41 u>c~ b>c~ c>q~ c~ :: A customer buys. Unit 1 answers from **memory**.",
        "a+ a>b* b* b=stock_41 u>c~ b>c~ c>q~ c~ :: The change is copied to unit 2 within milliseconds.",
        "a a>q* q* q=1_change b+ u>c~ b>c~ c>q~ c~ :: At the same time it goes into a queue.",
        "q* q>w* w* w>d* d* d=stock_41 u>c~ b>c~ c>q~ c~ :: The writer updates the database **later**. No customer waits for it.",
        "u* c* c=copies_memory b>c* u>c* :: Traffic explodes. Unit 3 starts and copies its memory from a neighbour.",
        "u* u>a* u>b* u>c* a+ b+ c+ q? q=backlog w d :: Three units serve the peak. The queue grows, but nobody outside sees that.",
        "u+ a+ b+ c+ q+ w+ d+ :: !!The database left the request path, so it no longer limits the peak. The price is delay and possible conflicts.",
    ], { px: 138, legend: "active|fast|out|backlog" });

    rows("q-stock-shares", "One shared number or private drawers?", [
        "Unit_A: stock=1 | Unit_B: stock=1 | Customers: ann bob :: One ticket left. Both units hold a copy of the same number.",
        "Unit_A: sold_to_ann* stock=0 | Unit_B: sold_to_bob* stock=0 :: Both sell in the same 50 milliseconds.",
        "Unit_A: stock=0 | Unit_B: stock=0 | Sold: ann! bob! :: One ticket, two happy customers. One of them will be very unhappy.",
        "Unit_A: drawer=2* | Unit_B: drawer=1* :: New idea: do not share the number. Three tickets are **divided** among the units.",
        "Unit_A: drawer=1 sold_ann+ | Unit_B: drawer=0 sold_bob+ :: Each unit sells only from its own drawer. Nobody has to ask.",
        "Unit_A: drawer=1 | Unit_B: drawer=0 refuses_cat? :: Unit B is empty and refuses, although A still has one.",
        "Unit_A: drawer=0 moved_1* | Unit_B: drawer=1* :: In the background, a share moves from A to B.",
        "Unit_A: never_below_0+ | Unit_B: never_below_0+ | Total: exactly_3_sold+ :: !!A conflict needs shared data. Split it, and overselling becomes impossible instead of unlikely.",
    ], "in focus|correct|conflict|temporarily refused");

    grid("q-space-fit", "Three knock-out questions", [
        "Question, A tickets, B hospital, C shop ; Database is the limit?, ., ., . ; Fits in memory?, ., ., . ; Short conflicts ok?, ., ., . :: Three systems and three questions. One \"no\" is enough.",
        "Question, A tickets, B hospital, C shop ; Database is the limit?*, yes+, ., . ; Fits in memory?, ., ., . ; Short conflicts ok?, ., ., . :: **A:** 200 times the traffic in minutes. Yes, the database would die.",
        "Question, A tickets, B hospital, C shop ; Database is the limit?*, yes, no!, . ; Fits in memory?, ., ., . ; Short conflicts ok?, ., ., . :: **B:** 300 users. The database is bored.",
        "Question, A tickets, B hospital, C shop ; Database is the limit?*, yes, no!, no! ; Fits in memory?, ., ., . ; Short conflicts ok?, ., ., . :: **C:** at 40% load, even December fits with a cache.",
        "Question, A tickets, B hospital, C shop ; Database is the limit?, yes, no!, no! ; Fits in memory?*, yes+, ., . ; Short conflicts ok?, ., ., . :: 50,000 seats are a few megabytes.",
        "Question, A tickets, B hospital, C shop ; Database is the limit?, yes, no!, no! ; Fits in memory?, yes, ., . ; Short conflicts ok?*, yes+, ., . :: With private shares per unit, A can handle conflicts.",
        "Question, A tickets, B hospital, C shop ; Verdict, candidate+, out!, out! ; Do instead, compare first*, normal database+, cache + replicas+ :: Only A remains, and even A should compare with a waiting room.",
        "Question, A tickets, B hospital, C shop ; Verdict, candidate+, out!, out! :: !!An extreme style needs an extreme reason. Try to knock it out before you fall in love with it.",
    ], "asking|yes / fits|no");

    flow("sa-esb-change", "One small change in a smart bus", "a:Sales@0,0 b:Support@0,1 c:Billing@0,2 e:Bus@1.8,1 k:Customer@3.6,0 r:Rules_in_bus@3.6,2", "a>e b>e c>e e>k e>r", [
        "a b c e k r :: Three departments, one bus, one shared `Customer` service.",
        "a* a>e* e* e>k* k* :: Everything passes through the bus. Reuse looks perfect.",
        "a* a=wants_a_new_field k* :: Sales needs one more field in `Customer`.",
        "k! k=changed b? c? b=must_test c=must_test :: Support and billing use it too, so both must test.",
        "e! e=mapping_changes r! r=nobody_knows :: The mapping in the bus changes as well, and the bus team is busy until March.",
        "a? a=4_months_later b c e k r :: Four months for one field.",
        "a+ a=own_model b+ b=own_model c+ c=own_model e+ e=only_transports k~ r~ e>k~ e>r~ :: Today: each department has its own model, and the pipe only transports facts.",
        "a+ b+ c+ e+ k~ r~ e>k~ e>r~ :: !!Maximum reuse became maximum coupling. Share facts between departments, not one model for all.",
    ], { legend: "active|independent|must change|must wait" });

    bars("q-reuse-cost", "Days per year for changes to \"customer\"", [
        "Shared_1=16 Own_1=18 :: One department: sharing or not makes no difference.",
        "Shared_2=40* Own_2=37* :: Two departments: practically equal.",
        "Shared_6=216! Own_6=110+ :: Six departments: sharing costs twice as much.",
        "Shared_12=720! Own_12=221+ :: Twelve: more than three times as much. Everybody tests everybody's changes.",
        "Writing=72 Testing_by_others=144! :: For six departments, two thirds of the shared cost is testing for others.",
        "Shared_currency_codes=1+ Own_currency_codes=6 :: For things that hardly change, sharing is still right.",
        "Shared_6=216! Own_6=110+ Shared_currency_codes=1+ :: The deciding number is **changes per year**, not lines of code saved.",
        "Shared_12=720! Own_12=221+ :: !!Writing happens once, agreeing happens with every change. Reuse what is stable.",
    ], "comparing|cheaper|expensive", " days");

    seq("q-aggregator", "Split, ask, collect, decide", "Customer|Aggregator|Supplier A|Supplier B|Supplier C", [
        "0>1 price for 3 lines :: One request with three lines.",
        "1>2 line 1 :: The **splitter** sends one line to each supplier, all with the same correlation ID.",
        "1>3 line 2 :: The second one,",
        "1>4 line 3 :: and the third one, at the same time.",
        "2>1 price 10 :: After 120 ms A answers: one of three places is filled.",
        "3>1 price 12 :: After 300 ms B answers: two of three.",
        "@4 silent :: C does not answer. Without a deadline, the customer would wait for ever.",
        "@1 2,000 ms: deadline :: The **aggregator** has two ways to finish: complete, or time over.",
        "1>0 2 prices, 1 missing :: !!Always give an aggregator a deadline, and tell the receiver honestly what is missing.",
    ], { gap: 170 });

    rows("sa-serverless-scaling", "Instances appear and disappear", [
        "Requests: ? | Instances: ? | Cost: 0+ :: Night. No requests, no instances, no cost.",
        "Requests: r1* | Instances: i1_starting? | Wait: 900_ms! :: The first request. An instance has to start: a **cold start**.",
        "Requests: r2* | Instances: i1_warm+ | Wait: 60_ms+ :: The next one finds a warm instance.",
        "Requests: r3* r4* r5* | Instances: i1_warm+ i2_starting? i3_starting? :: Three at the same moment: two more instances start.",
        "Requests: r6 r7 r8 r9 r10 | Instances: i1+ i2+ i3+ i4+ i5+ :: The number follows the traffic without a rule from you.",
        "Requests: 1000* | Instances: 1000* | Database: 100_connections! :: But the database behind it does **not** scale like that.",
        "Requests: ? | Instances: i1? | Cost: 0+ :: Later: the instances disappear after some minutes of silence.",
        "Pay: per_use+ | State: outside+ | Limit: the_slowest_neighbour! :: !!Functions scale from zero to a thousand. Make sure that everything they touch can follow.",
    ], "arriving|warm / good|slow or overloaded|starting");

    flow("q-funnel-db", "800 orders in one second", "", "", {
        direct: ["Direct", [
            "u f d :: Functions write directly to an old database.",
            "u* u=800_orders u>f* f* f=800_instances :: Each order starts its own function. That is what functions are good at.",
            "f* f>d* d* d=100_connections :: Each function wants its own connection.",
            "d! d=refuses_700 f! :: The database accepts 100 and refuses 700.",
            "f! f=retry_at_once d! f>d* :: The functions try again immediately and make it worse.",
            "u! f! d! u=errors :: Other applications on the same database fail too.",
            "u! f! d! :: !!Something that scales without limit is dangerous for something that does not.",
        ], "u:Orders@0,0.7 f:Functions@1.6,0.7 d:Database@3.2,0.7", "u>f f>d"],
        queue: ["With a queue", [
            "u q w d :: A queue in front, and at most 80 workers behind it.",
            "u* u=800_orders u>q* q* q=800_waiting :: All 800 orders are accepted at once.",
            "u+ u=accepted q* q>w* w* w=80_at_a_time :: 80 workers start. No more, whatever happens.",
            "w* w>d* d* d=80_of_100 q=720 :: The database works at 80% of its limit.",
            "q? q=400 w* d+ w>d* :: 50 ms per round. After 250 ms half of the work is done.",
            "q+ q=empty w+ d+ u+ :: After 500 ms the queue is empty.",
            "u+ q+ w+ d+ :: !!A queue and a fixed number of workers turn a flood into a steady stream.",
        ], "u:Orders@0,0.7 q:Queue@1.3,0.7 w:Workers@2.6,0.7 d:Database@3.9,0.7", "u>q q>w w>d"],
    }, { legend: "active|fine|overloaded|waiting" });

    flow("sa-bff", "One API for everybody, or one per client", "p:Phone@0,0 d:Desktop@0,2 g:General_API@1.5,1 m:Mobile_BFF@1.5,0 w:Web_BFF@1.5,2 o:Orders@3.2,0 s:Stock@3.2,1 r:Reviews@3.2,2", "p>g d>g g>o g>s g>r p>m d>w m>o m>s w>o w>s w>r", [
        "p d g o s r m~ w~ p>m~ d>w~ m>o~ m>s~ w>o~ w>s~ w>r~ :: One general API serves phone and desktop.",
        "p* p>g* g* g=50_fields p=needs_5 m~ w~ p>m~ d>w~ m>o~ m>s~ w>o~ w>s~ w>r~ :: The phone downloads 50 fields and uses 5.",
        "d* d>g* g? g=please_add_more m~ w~ p>m~ d>w~ m>o~ m>s~ w>o~ w>s~ w>r~ :: The desktop team asks for even more. Every change needs both teams.",
        "g! g=compromise m~ w~ p>m~ d>w~ m>o~ m>s~ w>o~ w>s~ w>r~ :: The API fits nobody.",
        "p* p>m* m* m>o* m>s* o* s* m=5_fields g~ p>g~ d>g~ g>o~ g>s~ g>r~ w~ d>w~ w>o~ w>s~ w>r~ d r :: A **mobile BFF** asks two services and returns exactly five fields.",
        "d* d>w* w* w>o* w>s* w>r* o* s* r* g~ p>g~ d>g~ g>o~ g>s~ g>r~ p+ m+ :: A **web BFF** asks three and returns a rich page.",
        "w* w>r* r! r=down w=no_stars_today g~ p>g~ d>g~ g>o~ g>s~ g>r~ p+ m+ d+ :: Reviews is down. The BFF leaves out the stars, and the page still works.",
        "p+ d+ m+ w+ o+ s+ r+ g~ p>g~ d>g~ g>o~ g>s~ g>r~ :: !!One backend per kind of client, owned by the people who build that client. It arranges data; the rules stay in the services.",
    ], { px: 165, legend: "active|fits|compromise or failure|overloaded with wishes" });

    bars("q-round-trips", "Milliseconds until the screen is complete", [
        "One_mobile_round_trip=120* One_internal_round_trip=2+ :: Distance decides: 120 ms from the phone, 2 ms inside the data centre.",
        "Round_1=150* :: Direct: four parallel calls cost one round: `120 + 30`.",
        "Round_1=150 Round_2=300* :: The next call depends on the first result.",
        "Round_1=150 Round_2=300 Round_3=450* Round_4=600! :: After four rounds: 600 ms.",
        "Direct=600! BFF_request=120* :: With a BFF, the phone makes one trip: 120 ms.",
        "Direct=600! BFF_request=120 BFF_plus_4_internal_rounds=248+ :: The four rounds happen inside: `4 x (2 + 30) = 128`.",
        "Direct=600! With_BFF=248+ :: Same services, same work, less than half the time.",
        "Direct=600! With_BFF=248+ :: !!Slow screens are often a distance problem. Move the conversation, not the work.",
    ], "adding|fast|slow", " ms");

    flow("sa-style-path", "Three questions, one path", "", "", {
        one: ["Internal booking tool", [
            "a b c d :: 60 users, one team, one office.",
            "a* a=same_everywhere :: **Question 1:** do the areas need different qualities? No. One quantum.",
            "a+ a>b* b* b=one_database :: **Question 2:** data? One database. All transactions are easy.",
            "a+ b+ b>c* c* c=direct_calls :: **Question 3:** who waits? Function calls inside one process.",
            "c+ c>d* d* d=modular_monolith a+ b+ :: The simplest style that passes.",
            "d? d=weak_at_scale a+ b+ c+ :: Weakness: it scales only as a whole. With 60 users, nobody will notice.",
            "a+ b+ c+ d+ :: !!Same qualities everywhere: stay in one unit and enjoy it.",
        ], "a:1_Qualities@0,0.6 b:2_Data@1.4,0.6 c:3_Waiting@2.8,0.6 d:Style@4.2,0.6", "a>b b>c c>d"],
        many: ["Auction platform", [
            "a b c d :: Bidders, auctioneers and payments. Eight teams.",
            "a* a=3_profiles :: **Question 1:** bidders need elasticity, payments needs security. Different: several quanta.",
            "a+ a>b* b* b=own_DB_each :: **Question 2:** a shared database would join them again. So each has its own.",
            "a+ b+ b>c* c* c=mostly_events :: **Question 3:** bids must not wait for payments. Asynchronous between areas.",
            "c+ c>d* d* d=services_+_events a+ b+ :: Services per area, events between them.",
            "d? d=hard_to_test a+ b+ c+ :: Weakness: testing the whole flow. Plan contract tests and tracing from the start.",
            "a+ b+ c+ d+ :: !!Different qualities justify several units. Then plan for the weakness of the style you chose.",
        ], "a:1_Qualities@0,0.6 b:2_Data@1.4,0.6 c:3_Waiting@2.8,0.6 d:Style@4.2,0.6", "a>b b>c c>d"],
    }, { legend: "deciding|decided|no|known weakness" });

    flow("q-learning-platform", "One product, a sensible mixture", "m:Monolith@0,1 c:Certificates@0,2.4 l:Live_lessons@2,0 q:Queue@2,2 v:Video_workers@3.7,2", "m>l m>q q>v m>c:plug-ins", [
        "m* c~ l~ q~ v~ m>l~ m>q~ q>v~ m>c~ :: Catalogue and accounts: normal web load. Start with a **modular monolith**.",
        "m+ l* l=100x_at_19:00 m>l* c~ q~ v~ m>q~ q>v~ m>c~ :: Live lessons explode at 19:00. They get their **own service** and scale alone.",
        "m+ l+ q* v* m>q* q>v* c~ m>c~ v=takes_hours :: Video conversion flows one way for hours: a **pipeline** behind a queue.",
        "m+ l+ q+ v+ c* m>c* c=30_countries :: Certificates vary by country: **plug-ins** inside the monolith.",
        "m+ l+ q+ v+ c+ c=not_a_service :: Nothing forces certificates out of the monolith, so they stay.",
        "l! l=down m+ q+ v+ c+ :: If live lessons fail, buying courses still works.",
        "m+ l+ q+ v+ c+ ^3_units_for_3_teams :: Three units, and each one has a reason.",
        "m+ l+ q+ v+ c+ :: !!Choose per area. A good hybrid is a few simple styles with clear handover points.",
    ], { px: 170, legend: "being decided|in place|failure" });

    bars("q-exit-triggers", "Percent of the trigger limit", [
        "Limit=100 Team_waiting=40* :: 2 of 5 days per month: 40% of the limit.",
        "Limit=100 Team_waiting=40+ Peak_load=113! :: 170 of 150 orders per second: this trigger has **fired**.",
        "Limit=100 Team_waiting=40+ Peak_load=113! Own_audit=0+ :: No module needs a separate audit.",
        "Limit=100 Peak_load=113! :: One trigger, one place: the ordering module.",
        "Limit=100 Peak_load=113! Rebuild_everything=100? :: \"Then let's rebuild everything as microservices!\" No. The other modules are quiet.",
        "Limit=100 Peak_after_extracting_ordering=45+ :: Ordering becomes its own service and scales alone.",
        "Limit=100 Team_waiting=40+ Peak_after_extracting_ordering=45+ Own_audit=0+ :: All quiet again. Four modules never moved.",
        "Limit=100 Team_waiting=40+ Peak_load=113! Own_audit=0+ :: !!Triggers that were agreed on a calm day protect you from big decisions on a bad one.",
    ], "looking at|quiet|fired|overreaction", " %");

    rows("sa-split-merge", "Two lists for a notification service", [
        "Service: SMS email letter | Split: ? | Merge: ? :: One service sends SMS, emails and letters. \"It is too big\", someone says.",
        "Service: SMS email letter* | Split: letter_changes_8x_a_year* | Merge: ? :: **Change rate:** letter rules change eight times a year, the others once.",
        "Service: SMS* email letter | Split: letter_changes SMS_200,000/min* | Merge: ? :: **Load:** SMS has 200,000 per minute, letters one.",
        "Service: SMS email letter | Split: letter_changes SMS_load | Merge: ?! :: Most teams stop here and build three services. Now ask the **other** question.",
        "Service: SMS* email* letter | Split: letter_changes SMS_load | Merge: shared_templates* :: **Shared code:** SMS and email share templates that change every week.",
        "Service: SMS email letter | Split: letter_changes SMS_load | Merge: shared_templates no_transaction? :: **Transaction:** none. That would have been the strongest glue.",
        "Messages: SMS+ email+ | Letters: letter+ :: The balance: letters leave, SMS and email stay together.",
        "Messages: SMS+ email+ | Letters: letter+ :: !!Ask for reasons to split *and* for reasons to stay together. The right size lies between them.",
    ], "being weighed|decided|question forgotten|weak force");

    flow("q-register-user", "Register Bob", "", "", {
        two: ["Two services", [
            "r p c :: Profile and password live in two services.",
            "r* r>p* p* :: First the profile is created.",
            "r* p+ p=bob_saved r>c* c* :: Then the password.",
            "r! p+ p=bob_saved c! c=failed :: The second step fails. There is no common transaction.",
            "r! p? p=no_password c! :: Bob has a profile but cannot log in, and cannot register again.",
            "r* r>p* p* p=delete_bob c! r=repair_code :: You must write code that undoes step one. And what if *that* fails?",
            "r p c :: !!Splitting what belongs together replaces a free guarantee with your own repair code.",
        ], "r:Register@0,0.8 p:Profile_service@2,0 c:Password_service@2,1.6", "r>p r>c"],
        one: ["One service", [
            "r p c :: One service, one transaction, two protected tables.",
            "r* r>p* p* p=bob_(pending) :: The transaction starts and writes the profile.",
            "r* p? r>c* c* c=missing_hash :: The second row fails its check.",
            "r* p! c! p=rolled_back c=rolled_back :: The database undoes everything.",
            "r+ p c r=try_again :: Nothing is left over. Bob simply tries again.",
            "r+ p+ c+ c=own_DB_user :: Protection still works: separate table, separate database user, separate module.",
            "r+ p+ c+ :: !!If two things must happen together, keep them together, and look for the separation inside.",
        ], "r:Register@0,0.8 p:profile_table@2,0 c:password_table@2,1.6", "r>p r>c"],
    }, { px: 170, legend: "working|good|failed or undone|incomplete" });

    bars("q-cut-commits", "Commits that would need both halves", [
        "Only_discounts=40 Only_catalog=3 Only_images=2 Catalog_+_images=5 Discounts_+_catalog=1 :: One year of changes to one service.",
        "Only_discounts=40* Discounts_+_catalog=1* :: Discounts almost always changes alone.",
        "Catalog_+_images=5* Only_catalog=3 Only_images=2 :: Catalog and images change together in half of their commits.",
        "Cut_images_off=5! :: Cut images off: 5 commits would need two deployments.",
        "Cut_images_off=5! Cut_catalog_off=6! :: Cut catalog off: 6 commits. Worse.",
        "Cut_images_off=5! Cut_catalog_off=6! Cut_discounts_off=1+ :: Cut discounts off: 1 commit out of 51.",
        "Discounts_service=41+ Catalog_and_images=11+ :: Result: a fast service and a calm one.",
        "Cut_images_off=5! Cut_catalog_off=6! Cut_discounts_off=1+ :: !!The commit history is a map of the natural borders. Cut where the fewest bridges are.",
    ], "looking at|good cut|bad cut");

    grid("sa-ownership-map", "Who may write which table?", [
        "Table, orders, billing, catalog, Owner ; order, ., ., ., ? ; invoice, ., ., ., ? ; product, ., ., ., ? ; audit_log, ., ., ., ? :: Four tables, three services, no rules. Search the code for every INSERT and UPDATE.",
        "Table, orders, billing, catalog, Owner ; order, W*, r, ., orders+ ; invoice, ., ., ., ? ; product, ., ., ., ? ; audit_log, ., ., ., ? :: **order:** only one writer. Clear.",
        "Table, orders, billing, catalog, Owner ; order, W, r, ., orders+ ; invoice, ., W*, ., billing+ ; product, ., ., ., ? ; audit_log, ., ., ., ? :: **invoice:** only billing writes. Clear.",
        "Table, orders, billing, catalog, Owner ; order, W, r, ., orders+ ; invoice, ., W, ., billing+ ; product, W!, ., W!, JOINT! ; audit_log, ., ., ., ? :: **product:** two writers. Orders reduces the quantity. This is the hard case.",
        "Table, orders, billing, catalog, Owner ; order, W, r, ., orders+ ; invoice, ., W, ., billing+ ; product, W!, ., W!, JOINT! ; audit_log, W?, W?, W?, everybody? :: **audit_log:** everybody writes and nobody owns it.",
        "Table, orders, billing, catalog, Owner ; order, W, r, ., orders+ ; invoice, ., W, ., billing+ ; product, W!, ., W!, JOINT! ; audit_log, msg, msg, msg, audit service+ :: Common writing: one new owner receives messages.",
        "Table, orders, billing, catalog, Owner ; order, W, r, ., orders+ ; invoice, ., W, ., billing+ ; product, asks, ., W*, catalog+ ; audit_log, msg, msg, msg, audit service+ :: Joint writing: catalog becomes the owner, and orders asks it to change the quantity.",
        "Table, orders, billing, catalog, Owner ; order, W, r, ., orders+ ; invoice, ., W, ., billing+ ; product, asks, ., W, catalog+ ; audit_log, msg, msg, msg, audit service+ :: !!One W per row. Only then can the database be divided.",
    ], "just found|clear owner|two or more writers");

    rows("q-split-table", "One table that was really two", [
        "product: id name description price quantity :: One table with five columns.",
        "product: id name* description* price* quantity | Writer: catalog* | Changes: 20/day :: Catalog writes three of them, 20 times a day.",
        "product: id name description price quantity* | Writer: stock* | Changes: 50000/day :: Stock writes one of them, 50,000 times a day.",
        "product: id name! description! price! quantity! | Problem: locks_and_joint_releases! :: Both teams lock the same rows and wait for each other's releases.",
        "Catalog: id name+ description+ price+ | Stock: id quantity+ :: Split by writer. Only the ID is shared.",
        "Catalog: LAMP* | Event: ProductCreated* | Stock: LAMP=0* :: A new product: catalog announces it, and stock creates its own row.",
        "Page: name+quantity? | Catalog: LAMP | Stock: 12 :: The price: a page that needs both must ask twice or keep a copy.",
        "Catalog: one_writer+ | Stock: one_writer+ :: !!Write the writer above each column. Two groups mean two tables.",
    ], "writing|clean|conflict|extra work");

    flow("q-foreign-keys", "Which links survive the split?", "i:invoice@0,0 o:order@1.4,0 l:order_line@1.4,1.6 c:customer@3.2,0 p:product@3.2,1.6", "i>o l>o o>c l>p", [
        "i o l c p :: Four foreign keys connect five tables.",
        "i+ o+ l+ c? p? ^sales_|_crm_|_catalog :: Colour them by domain: three tables belong to sales, the others to CRM and catalog.",
        "i* i>o* o* l c p :: `invoice -> order`: both in sales. Keep it.",
        "l* l>o* o* i>o+ i c p :: `order_line -> order`: both in sales. Keep it.",
        "o* o>c* c! i l p i>o+ l>o+ :: `order -> customer` crosses a border.",
        "l* l>p* p! c! i o i>o+ l>o+ :: `order_line -> product` crosses one too.",
        "i+ o+ l+ i>o+ l>o+ o>c~ l>p~ c c=ID_only p p=ID_only :: Replace the two crossing links with plain IDs. The databases can now be separated.",
        "i+ o+ l+ c+ p+ i>o+ l>o+ o>c~ l>p~ :: !!Foreign keys inside a domain are good. Those across borders are the real work of a split, so count them first.",
    ], { px: 150, legend: "checking|inside|across the border|other domain" });

    flow("sa-expand-contract", "Rename a field without breaking anybody", "p:Orders_API@0,1 a:Billing@2,0 b:Shipping@2,1 c:Reports@2,2", "a>p b>p c>p", [
        "p p=total a b c :: Three consumers read the field `total`. It must become `total_cents`.",
        "p! p=total_cents a! b! c! :: The direct way: rename it. All three break in the same second.",
        "p* p=total_+_total_cents a+ b+ c+ :: **1. Expand:** deliver both fields. Nobody has to do anything.",
        "p p=total_+_total_cents a* a=uses_new b c :: **2. Migrate:** billing moves when it suits billing.",
        "p p=total_+_total_cents a+ a=new b* b=uses_new c? c=old :: Then shipping. Reports has no time this month.",
        "p? p=who_still_reads_total? a+ b+ c? c=old :: Measure it. The log shows that reports still reads the old field.",
        "p p=total_+_total_cents a+ b+ c* c=uses_new :: Remind them. Reports moves as well.",
        "p+ p=total_cents a+ b+ c+ :: !!**3. Contract:** remove the old field, because the log is empty. Three small steps instead of one big explosion.",
    ], { px: 190, legend: "changing|works|broken|still old" });

    flow("q-consumer-contracts", "The consumers' notes run in the provider's build", "d:Developer@0,1 b:Build@1.3,1 x:Billing_note@2.8,0 y:Shipping_note@2.8,1 z:Reports_note@2.8,2", "d>b b>x b>y b>z", [
        "d b x x=id,_total y y=id,_status z z=id,_total :: Every consumer has left a note about what it needs.",
        "d* d=removes_status d>b* b* x y z :: A developer removes the field `status`. \"Nobody uses it\", they think.",
        "b* b>x* x+ d y z :: The build checks the billing note: `id` and `total` are there.",
        "b* b>y* y! y=status_is_missing x+ d z :: The shipping note fails.",
        "b! b>z* z+ x+ y! d :: Reports is fine. One of three is broken, so the build stops.",
        "d? d=knows_whom_to_ask b! y! x+ z+ :: The developer knows within minutes which team to talk to. Not one customer noticed.",
        "d* d=keeps_status b+ x+ y+ z+ d>b+ :: The field stays until shipping has moved.",
        "d+ b+ x+ y+ z+ :: !!Consumers say what they need, and a machine checks it with every change. You no longer have to guess who uses what.",
    ], { px: 165, legend: "running|satisfied|broken|informed" });

    flow("sa-orch-chor", "An order with a bad address", "", "", {
        orch: ["Orchestration", [
            "o p s h :: The orchestrator knows three steps and their countermeasures.",
            "o* o>p* p* o=1_pay :: Step 1: pay.",
            "o* p+ o>s* s* o=2_reserve :: Step 2: reserve the lamp.",
            "o* p+ s+ o>h* h! o=3_ship h=bad_address :: Step 3 fails: the address does not exist.",
            "o* h! o>s* s* s=released p+ o=undo_2 :: The orchestrator knows what to undo: first the stock,",
            "o* h! o>p* p* p=refunded s o=undo_1 :: then the payment.",
            "o+ o=42:_cancelled p s h :: And it can answer the question: what happened to order 42?",
            "o+ p+ s+ h+ :: !!The knowledge about the process has an address. The price is that everything passes through here.",
        ], "o:Orchestrator@0,1 p:Payment@2,0 s:Stock@2,1 h:Shipping@2,2", "o>p o>s o>h"],
        chor: ["Choreography", [
            "p s h :: Three services, each knows only its own cue.",
            "p* p>s* s* :: `PaymentTaken`: stock reacts.",
            "p+ s* s>h* h* :: `StockReserved`: shipping reacts. No detour through a centre.",
            "p+ s+ h! h=bad_address :: Shipping fails. Who has to know that?",
            "h! h>s* s* s=released p+ :: Stock must listen to `ShippingFailed`,",
            "h! h>p* p* p=refunded s :: and payment must listen too.",
            "p? s? h? ^where_is_order_42? :: Support calls: where is order 42? You search three logs.",
            "p+ s+ h+ :: !!Light and fast as long as little goes wrong. Each error adds links between the services.",
        ], "p:Payment@0,1 s:Stock@1.8,0 h:Shipping@3.6,1", "p>s s>h h>s h>p"],
    }, { legend: "active|done|failed|unclear" });

    bars("q-count-links", "Links that you must understand", [
        "Orchestration=4 Choreography=3+ :: Happy path: choreography needs one link less.",
        "Orchestration=4 Choreography=4* :: Payment refused: payment must now inform email. Equal.",
        "Orchestration=4+ Choreography=5* :: No stock: stock must trigger the refund...",
        "Orchestration=4+ Choreography=6! :: ...and an email.",
        "Orchestration=4+ Choreography=7! :: Bad address: shipping must trigger the refund...",
        "Orchestration=4+ Choreography=8! :: ...and the restocking. The email link already exists.",
        "Orchestration=4+ Choreography=8! :: In the star, the *rules* in the centre grew, but not the number of links.",
        "Orchestration=4+ Choreography=8! :: !!Compare designs with the errors included. The happy path always flatters choreography.",
    ], "growing|simpler|harder to follow");

    flow("sa-saga-compensation", "Three local transactions and a way back", "s:Stock@0,0.4 p:Payment@1.7,0.4 h:Shipping@3.4,0.4 o:Order@1.7,2", "s>p p>h h>p:refund p>s:release o>s", [
        "s p h o o=NEW h>p~ p>s~ :: Three services, three separate commits. There is no common transaction.",
        "o* o>s* s* s=reserved o=RESERVED h>p~ p>s~ :: Step 1 commits: the lamp is reserved. It is easy to undo.",
        "s+ s>p* p* p=charged o=PAID h>p~ p>s~ :: Step 2 commits: the card is charged. It can be undone, but the customer sees it.",
        "s+ p+ p>h* h! h=no_courier o=SHIP_FAILED h>p~ p>s~ :: Step 3 fails. A **rollback** is impossible: steps 1 and 2 were committed long ago.",
        "h! h>p* p* p=refunded o=REFUNDING s>p~ p>h~ p>s~ s+ :: So the saga goes back with new actions: refund the money.",
        "p+ p>s* s* s=released o=RELEASING s>p~ p>h~ h>p~ h :: Then release the lamp.",
        "s p h o! o=CANCELLED ^customer_saw_charge_and_refund h>p~ p>s~ :: Everything is balanced again, but not as if nothing had happened. The bank statement shows two lines.",
        "s+ p+ h+ o+ h>p~ p>s~ :: !!Compensation is a second business process, not a time machine. Put steps that cannot be undone at the very end.",
    ], { legend: "committing|done|failed" });

    bars("q-booking-order", "Expected cost of undoing, per booking", [
        "Flight_first=0* :: As asked: flight, hotel, car, email. The flight is booked: undoing it would cost 200.",
        "Flight_first=9* :: The hotel fails in 5% of the cases. Then the flight must be cancelled for 200.",
        "Flight_first=27! :: The car fails in 10%: again 200 for the flight.",
        "Flight_first=28! :: The email at the end adds a little. More than 28 per booking.",
        "Flight_first=28! Hotel_car_flight_email=0+ :: Other way round: hotel and car first. If the car fails, the hotel costs nothing.",
        "Flight_first=28! Hotel_car_flight_email=1+ :: If the flight fails, only the car has to be cancelled, for 20.",
        "Flight_first=28! Hotel_car_flight_email=3+ :: Including the email: about 3 per booking.",
        "Flight_first=28! Hotel_car_flight_email=3+ :: !!The same steps in a different order cost about a tenth. Cheap to undo first, expensive last, irreversible at the very end.",
    ], "adding risk|cheap|expensive");

    flow("q-refund-states", "A state for everything that is still open", "c:CHARGED@0,0.6 r:REFUND_PENDING@1.7,0.6 d:REFUNDED@3.5,0 h:NEEDS_HUMAN@3.5,1.4", "c>r:ship_failed r>d:refund_ok r>h:gave_up", [
        "c* c=49.00_taken r d h :: The card was charged. Then shipping fails.",
        "c+ c>r* r* r=owe_49.00 d h :: Do not call the refund and hope. First **write down** that you owe 49.00.",
        "r! r=attempt_1_failed c+ d h :: The provider is down. The state remains, so nothing is forgotten.",
        "r* r=attempt_2 c+ d h :: A worker tries again after a pause.",
        "r+ r>d* d* d=done c+ h :: It works: `REFUNDED`. Normal end.",
        "r! r=attempt_3_failed c+ d h :: Another order: the third attempt fails as well.",
        "r+ r>h* h? h=ticket_for_support c+ d :: After three attempts, a human receives a ticket with all facts.",
        "c+ r+ d+ h+ :: !!Undoing can fail too. A named state plus a patient worker is worth more than a clever `except` block.",
    ], { px: 170, legend: "current|passed|failed|human needed" });

    rows("sa-event-sourcing", "An account as a list of facts", [
        "Events: Opened* | Balance: 0 :: The account is opened. We store the **event**, not the balance.",
        "Events: Opened Deposited_100* | Balance: 100* :: A deposit. The balance is calculated: `0 + 100`.",
        "Events: Opened Deposited_100 Withdrawn_30* | Balance: 70* :: A withdrawal: `70`.",
        "Events: Opened Deposited_100 Withdrawn_30 Fee_9! | Balance: 61! :: The fee was a mistake. May we delete it? **No.**",
        "Events: Opened Deposited_100 Withdrawn_30 Fee_9 Fee_refunded_9+ | Balance: 70+ :: A new event corrects it, as in bookkeeping. The mistake stays visible.",
        "Question: balance_after_event_3?* | Events: Opened* Deposited_100* Withdrawn_30* Fee_9 Fee_refunded_9 | Answer: 70+ :: Any past moment can be calculated.",
        "New_view: fees_per_year* | Events: Fee_9* Fee_refunded_9* | Answer: 0+ :: Next year someone needs a new report. It can be built from the old events.",
        "Events: the_truth+ | Balance: a_calculation+ | Reports: rebuildable+ :: !!Store what happened, and calculate the rest. Worth it where someone will ask \"why?\".",
    ], "new / used|correct|mistake");

    flow("q-read-table", "Do the work once", "", "", {
        join: ["Join on every read", [
            "p t :: The overview page joins seven tables.",
            "p* p>t* t* p=800/s :: 800 times per second.",
            "t! t=5,600_joins/s :: That is 5,600 table accesses per second for the same answers.",
            "t! t=3_seconds p? :: The page takes three seconds.",
            "t! t=new_index? :: One more index helps a little, and slows down writing.",
            "p! t! w w>t* w=slow_too :: Now writing orders suffers as well.",
            "p! t! w! :: !!One model for two very different jobs is bad at both.",
        ], "p:Page@0,0.7 t:7_tables@1.8,0.7 w:Order_entry@3.6,0.7", "p>t w>t"],
        cqrs: ["One read table", [
            "w t v p :: Orders are still written to the seven tables, with all rules.",
            "w* w>t* t* w=5/s :: Five writes per second.",
            "t+ t>v* v* v=1_row_per_order :: After each write, one summary row is rebuilt.",
            "p* p>v* v+ v=1_lookup :: The page reads one row. No joins.",
            "p+ p=5_ms v+ t+ w+ :: Milliseconds instead of three seconds.",
            "v? v=1_second_behind p? :: The price: the summary can be a moment behind.",
            "w+ t+ v+ p+ :: !!Reads happen 160 times more often than writes, so do the work when writing.",
        ], "w:Order_entry@0,0.7 t:7_tables@1.5,0.7 v:Overview@3,0.7 p:Page@4.5,0.7", "w>t t>v p>v"],
    }, { px: 155, legend: "active|fast|slow|trade-off" });

    rows("sa-reuse-change", "A security bug in shared code: who must act?", [
        "Copy: a? b? c? d? :: The same code was copied into four services. A bug is found.",
        "Copy: a_edit* b_edit* c_edit* d_forgotten! :: **Copy:** every team must find and repair its own copy. One forgets.",
        "Library: v2.1* | Users: a=v2.0? b=v2.0? c=v1.8? d=v2.0? :: **Library:** one repair, a new version. But nothing has changed in production yet.",
        "Library: v2.1+ | Users: a=v2.1+ b=v2.1+ c=v1.8! d=v2.1+ :: Every service must update and deploy. One is stuck on an old version.",
        "Service: fixed* | Users: a+ b+ c+ d+ :: **Service:** one repair, one deployment, and everybody has it.",
        "Service: bad_change! | Users: a! b! c! d! :: But a *mistake* also reaches everybody in the same second.",
        "Sidecar: updated+ | Users: a+ b+ c+ d+ | For: encryption retries metrics :: **Sidecar:** the platform updates it, and the services do not notice. Only for technical things.",
        "Copy: 4_act | Library: 1_acts_4_deploy | Service: 1_acts | Risk: grows_the_other_way? :: !!The easier it is to change something for everybody, the easier it is to break it for everybody. Choose according to how often it changes and how bad an old version is.",
    ], "acting|fixed|broken|exposed");

    grid("q-share-discount", "Three candidates against three facts", [
        "Fact, Copy, Library, Service ; Changes weekly, ., ., . ; Same moment, ., ., . ; Two languages, ., ., . :: Three ways to share the discount rule, three facts.",
        "Fact, Copy, Library, Service ; Changes weekly*, 3 edits!, 1 edit, 1 edit+ ; Same moment, ., ., . ; Two languages, ., ., . :: Weekly changes: copying means three edits every week.",
        "Fact, Copy, Library, Service ; Changes weekly, 3 edits!, 1 edit, 1 edit+ ; Same moment*, no!, no!, yes+ ; Two languages, ., ., . :: Same moment: a library is live only after three deployments. For an hour, web and orders show different prices.",
        "Fact, Copy, Library, Service ; Changes weekly, 3 edits!, 1 edit, 1 edit+ ; Same moment, no!, no!, yes+ ; Two languages*, 2 versions!, 2 versions!, no matter+ :: Two languages: the library must be written twice.",
        "Fact, Copy, Library, Service ; Result, out!, out!, fits+ :: Only the service remains.",
        "Fact, Copy, Library, Service ; Result, out!, out!, fits+ ; New risk, -, -, every order needs it! :: Now look at its price: if it is down, nobody can order.",
        "Fact, Copy, Library, Service ; Result, out!, out!, fits+ ; Answer to the risk, -, -, two instances + cache* :: So it gets two instances, and callers keep the last known rules.",
        "Fact, Copy, Library, Service ; Result, out!, out!, fits+ :: !!Facts first, preference later. If the rule changed once a year, the library would win.",
    ], "checking|fits|breaks a need");

    bars("q-platform-balance", "Hours per week", [
        "Saved=60* Platform_team=120 :: 12 teams save 5 hours each: 60 hours. Four people cost 120.",
        "Saved=60! Platform_team=120! :: A loss of 60 hours per week, on paper.",
        "Saved_by_24_teams=120? Platform_team=120? :: With 24 teams it is just balanced.",
        "Saved_by_40_teams=200+ Platform_team=120 :: With 40 teams it is clearly worth it.",
        "Thin_platform_saves=36* One_person=30 :: Alternative for 12 teams: one person, a template and good documentation.",
        "Thin_platform_saves=36+ One_person=30 :: Even this small version saves more than it costs.",
        "Thin_platform_saves=36+ One_person=30 Fewer_outages=10? Faster_start=8? :: And some benefits are not in the calculation.",
        "Thin_platform_saves=36+ One_person=30 :: !!Start with the thinnest platform that helps, and let it grow with the number of its customers.",
    ], "calculating|pays off|loss|roughly even", " h");

    flow("sa-data-paths", "From orders to a report", "", "", {
        copy: ["Copying internal tables", [
            "o e w r :: Every night, a job copies all order tables into the warehouse.",
            "o* o>e* e* e=nightly :: It copies them exactly as they are inside.",
            "e* e>w* w* w>r* r* r=works :: The report reads the copied columns. Everybody is happy.",
            "o* o=renames_a_column e w r :: On Tuesday, orders improves an internal name.",
            "e! e=breaks w! r! r=broken_on_Wednesday :: On Wednesday, the management report is empty.",
            "o? o=who_uses_this? r! :: Orders did not even know that this report existed.",
            "o e! w! r! :: !!Copying internal tables makes them public without telling the owner.",
        ], "o:Orders_DB@0,0.6 e:Copy_job@1.4,0.6 w:Warehouse@2.8,0.6 r:Report@4.2,0.6", "o>e e>w w>r"],
        product: ["A data product", [
            "o p w r :: Orders publishes a **data product**: a described view with a version.",
            "o* o>p* p* p=v1,_max_24_h :: It has an owner, a schema and a promise about freshness.",
            "p* p>w* w* w>r* r* p=checked :: The rows are checked before they are published.",
            "o* o=renames_a_column p+ p=same_shape :: Orders renames an internal column and adapts the view.",
            "p+ w+ r+ r=works :: Nobody outside notices.",
            "p* p=v2_next_to_v1 w r :: A real change gets a new version next to the old one.",
            "o+ p+ w+ r+ :: !!Data for others is a product: with an owner, a label and a promise.",
        ], "o:Orders_DB@0,0.6 p:orders.daily@1.4,0.6 w:Warehouse@2.8,0.6 r:Report@4.2,0.6", "o>p p>w w>r"],
    }, { px: 150, legend: "active|works|broken|unaware" });

    bars("q-report-path", "Checkout time in milliseconds while the report runs", [
        "Normal=200+ :: On a normal day, checkout takes 200 ms.",
        "Normal=200+ Report_on_shop_DB=1200! :: The monthly report starts on the same database: six times slower for 25 minutes.",
        "Report_on_shop_DB=1200! At_night=600? :: Run it at night? Better, but the shop is open worldwide.",
        "Read_replica=205+ :: A read replica: the shop hardly notices. Data is about one minute old.",
        "Nightly_export=200+ :: A nightly export: even cheaper. Data is up to one day old.",
        "Nightly_export=200+ Read_replica=205+ Event_stream=200+ :: An event stream would be fresh within seconds, at eight times the cost.",
        "Nightly_export=200+ :: The figures may be one day old, so the cheapest one is right.",
        "Report_on_shop_DB=1200! Nightly_export=200+ :: !!Ask \"how old may it be?\" first. The answer chooses the technology and the price.",
    ], "active|no effect|shop is slow|some effect", " ms");

    flow("sa-fitness-gate", "A change meets the guard rails", "d:Developer@0,1 b:Build@1.3,1 x:No_cycles@2.8,0 y:Borders@2.8,1 z:Response_time@2.8,2 p:Production@4.4,1", "d>b b>x b>y b>z y>p", [
        "d b x y z p :: Three architecture rules, each with an automatic check.",
        "d* d>b* b* x y z p :: A developer submits a change. No meeting, no approval.",
        "b* b>x* x+ y z p :: No new cycle: green.",
        "b* b>y* y! x+ y=ADR_12_broken z p :: The change reads another module's internals: red.",
        "d* d=reads_the_message y! y=why_+_how_to_fix x+ p b :: The message explains the rule and the way out. Nobody has to ask the architect.",
        "d+ d=uses_the_API d>b* b* b>y* y+ x+ p :: Five minutes later: fixed.",
        "b+ b>z* z+ y+ x+ y>p* p* :: The response time is fine as well. The change goes live.",
        "d+ b+ x+ y+ z+ p+ :: !!Freedom inside clear rails. The architecture is protected on days when no architect is looking.",
    ], { px: 165, legend: "running|passed|rule broken" });

    rows("q-where-to-check", "The earliest place where the information exists", [
        "Goals: no_cycles dead_server names p95 libraries cost :: Six goals. Where can each be checked?",
        "Build: no_cycles* libraries* | Goals: dead_server names p95 cost :: Visible in the **source code**: check with every build, in minutes.",
        "Build: no_cycles+ libraries+ | Nightly: dead_server* p95* | Goals: names cost :: They need a **running system**: every night, with test traffic and a server that is switched off.",
        "Build: no_cycles+ libraries+ | Nightly: dead_server+ p95+ | Production: cost* p95* | Goals: names :: They need **real usage**: watch them all the time.",
        "Build: no_cycles+ libraries+ | Nightly: dead_server+ p95+ | Production: cost+ p95+ | Review: names? :: Names need **understanding**. A person has to look.",
        "p95: nightly+ production+ :: Some goals deserve two places: nightly to prevent, production to notice.",
        "Too_late: all_in_production! | Too_slow: all_in_the_build! :: Everything in one place is either too late or too slow.",
        "Build: seconds+ | Nightly: hours+ | Production: always+ | Review: monthly? :: !!Ask what information a check needs, and run it at the first place where this information exists.",
    ], "being placed|automatic|bad idea|needs a person");

    bars("q-slow-drift", "Response time by release (limit 400 ms)", [
        "Limit=400 Release_1=300+ :: Release 1: 300 ms. Everything is fine.",
        "Limit=400 Release_2=303+ :: Release 2: three milliseconds more. Nobody looks up.",
        "Limit=400 Release_5=312+ :: Release 5: 4% more than at the start. Still nobody looks up.",
        "Limit=400 Release_6=315? :: Release 6: the **drift check** speaks up: more than 5% above the reference.",
        "Limit=400 Release_20=362? :: Without it, release 20 is still green.",
        "Limit=400 Release_30=400! :: Release 30: the limit is broken. Which of the 29 changes was guilty? All of them, a little.",
        "Limit=400 Release_6=315? Changes_to_check=5+ :: With the drift alarm, there are five changes to look at instead of 29.",
        "Limit=400 Release_6=315? Release_30=400! :: !!A limit protects you from a jump, a trend check protects you from creeping. You need both.",
    ], "active|green|too late|drift alarm");

    flow("sa-risk-storming", "Three steps around one diagram", "w:Web@0,1 a:API@1.3,1 q:Message_bus@2.7,0 d:Database@2.7,2 s:Stock_service@4.1,0 g:Graph_DB_(new)@4.1,2", "w>a a>q a>d q>s d>g", [
        "w a q d s g :: Everybody gets the same diagram and one scenario: **availability**.",
        "w=1 a=2 q=? d=6 s=2 g=? :: **Step 1, alone:** each person writes numbers on sticky notes. No talking.",
        "q? q=2,_9,_1 d! d=6,_6,_6 g? g=9,_9,_4 w a s :: **Step 2, together:** put all notes on the diagram. Where do they differ?",
        "q* q=\"only_in_memory!\" d! g? :: \"Why 9?\" Ben: \"The bus keeps messages in memory only. A restart loses them.\" Nobody else knew that.",
        "q! q=9 d! d=6 g! g=9_(unknown) w+ a+ s+ :: Agreed: three high risks. The graph database is new to everybody, so it counts as 9.",
        "q* q=store_on_disk d* d=standby g* g=2-day_experiment w+ a+ s+ :: **Step 3, measures:** each high risk gets a measure, an owner and a date.",
        "q+ q=3 d+ d=2 g? g=result_on_Friday w+ a+ s+ :: The risks are smaller, and one question will be answered by an experiment.",
        "w+ a+ q+ d+ s+ g+ :: !!Alone first, together second. The value lies in the one note that nobody else has written.",
    ], { px: 160, legend: "discussing|low|high risk|unclear" });

    grid("q-disagreement", "What do we talk about?", [
        "Component, Ana, Ben, Cem, Spread ; database, ., ., ., . ; message bus, ., ., ., . ; login, ., ., ., . :: Three people have rated three components, each one alone.",
        "Component, Ana, Ben, Cem, Spread ; database, 6, 6, 6, 0+ ; message bus, ., ., ., . ; login, ., ., ., . :: Database: all say 6. Nothing to discuss. It only needs a measure.",
        "Component, Ana, Ben, Cem, Spread ; database, 6, 6, 6, 0+ ; message bus, 2, 9!, 1, 8! ; login, ., ., ., . :: Message bus: 2, 9 and 1. Somebody knows something, or is mistaken.",
        "Component, Ana, Ben, Cem, Spread ; database, 6, 6, 6, 0+ ; message bus, 2, 9!, 1, 8! ; login, 4, 3, 4, 1+ :: Login: practically equal.",
        "Component, Average ; database, 6 ; message bus, 4? ; login, 4 :: The average would say: the bus is a 4, as harmless as the login. **Wrong.**",
        "Component, Ana, Ben, Cem, Spread ; message bus, 2, \"in memory only\"*, 1, 8! :: Ask the person with the outlier. \"The bus keeps messages in memory only.\"",
        "Component, Ana, Ben, Cem, Spread ; database, 6, 6, 6, 0+ ; message bus, 9*, 9*, 9*, 0+ ; login, 4, 3, 4, 1+ :: Now all agree: 9. The bus moves to the top of the list.",
        "Component, Agreed ; message bus, 9! ; database, 6! ; login, 4? :: !!Never average before talking. The biggest difference is the best question.",
    ], "asking|agreement|risk or difference");

    bars("q-risk-staircase", "Cost plus expected damage per month", [
        "Do_nothing=16000! :: Two outages a year of 8 hours each cost 16,000 per month on average.",
        "Do_nothing=16000! Two_regions=20040! :: Two regions remove nearly all damage but cost 20,000. Management says no, and is right.",
        "Do_nothing=16000! Backup_+_runbook=6500* :: Step 1: a *tested* backup and a runbook. 500 per month, and the damage falls to 6,000.",
        "Do_nothing=16000! Backup_+_runbook=6500 Standby=2200+ :: Step 2: a standby in a second zone. Together 2,200.",
        "Do_nothing=16000! Backup_+_runbook=6500 Standby=2200+ Two_regions=20040 :: The staircase has a clear optimum in the middle.",
        "Standby=2200+ Remaining_risk=200? :: What remains: about 200 per month, plus the rare case that a whole region fails.",
        "Standby=2200+ Remaining_risk=200? :: Write down that the business knows this risk and accepts it. That is an ADR.",
        "Do_nothing=16000! Standby=2200+ Two_regions=20040! :: !!Offer a staircase, not a yes-or-no question. Then the business can buy the right amount of safety.",
    ], "new step|best sum|expensive|accepted risk");

    bars("sa-debt-interest", "Where do 100 days per month go?", [
        "Features=95+ Interest=5 :: Year 1. The system is small, and shortcuts hardly hurt.",
        "Features=85+ Interest=15? :: Year 2. A few manual steps, a shared table, missing tests.",
        "Features=70 Interest=30? :: Year 3. \"Why do estimates keep growing?\"",
        "Features=50 Interest=50! :: Year 4. Half of the money pays interest. Nobody ever decided that.",
        "Features=30! Interest=50! Repair=20* :: Now 20 days per month go into the item with the highest interest: manual releases.",
        "Features=55 Interest=25? Repair=20* :: After three months, the interest has halved. The next item on the list follows.",
        "Features=72+ Interest=13+ Repair=15 :: A fixed share of 15% keeps it there.",
        "Features=72+ Interest=13+ Repair=15 :: !!Interest is paid before every feature, whether you see it or not. Show it, repair the most expensive item first, and never stop entirely.",
    ], "repairing|healthy|critical|growing", " days");

    bars("q-debt-curves", "Feature days delivered in total", [
        "Keep=80 Fix=50* :: Month 1: the repair costs 30 days, so you deliver 50 instead of 80.",
        "Keep=158 Fix=98* :: Month 2: still 60 days behind. This is when people become nervous.",
        "Keep=234 Fix=190* :: Month 3: the repair is finished. 92 days per month are free from now on.",
        "Keep=308 Fix=282? :: Month 4: the gap is closing.",
        "Keep=380 Fix=374? :: Month 5: almost equal.",
        "Keep=450 Fix=466+ :: Month 6: ahead for the first time.",
        "Keep=828 Fix=1018+ :: Month 12: 190 days more. That is two extra months of work for free.",
        "Keep=828! Fix=1018+ :: !!Investing first looks worse for some months. Announce the dip and the crossing point in advance.",
    ], "investing|ahead|behind|catching up", " days");

    flow("sa-strangler", "The hotel stays open", "u:Users@0,1 f:Facade@1.3,1 o:Old_system@2.9,0 n:New_system@2.9,2 t:Translator@4.4,1", "u>f f>o f>n n>t t>o", [
        "u f~ o n~ t~ u>f~ f>o~ f>n~ n>t~ t>o~ o=100% :: The old system does everything. Users talk to it directly.",
        "u* f* u>f* f>o* o o=100% n~ t~ f>n~ n>t~ t>o~ :: **Step 1:** a facade in front. It passes everything on. Nobody notices anything.",
        "f* f>n* n* n=login o=85% f>o t~ n>t~ t>o~ u>f :: **Step 2:** the login is new. The facade sends only `/login` to the new system.",
        "n* n>t* t* t>o* n=needs_old_data o=85% f>o f>n u>f :: The new system needs old data. A translator (anti-corruption layer) keeps the old words out.",
        "f* n! n=offers_broken f>n~ f>o* o+ o=takes_over t u>f :: Offers go live and have a bug. Change the route back: 10 seconds.",
        "f* f>n* n+ n=login,_offers o? o=50% f>o t u>f :: Fixed and live again. Half of the old system is empty.",
        "f+ f>n+ n+ n=everything o! o=still_costs_money f>o~ t~ n>t~ t>o~ u>f+ :: All routes point to the new system. **You are not finished yet.** The old one still costs money.",
        "u+ f+ n+ n=100% o~ t~ f>o~ n>t~ t>o~ u>f+ f>n+ :: !!Only when the old system is switched off do the savings begin. Small steps, always reversible, always finished.",
    ], { px: 160, legend: "changing|new and good|problem or cost|shrinking" });

    rows("q-parallel-run", "Two calculators, one counts", [
        "Contract: base=100 region=north | Old: 100+ | New: 100+ :: Both calculate. The customer sees the **old** result.",
        "Contract: base=200 years=9 | Old: 180+ | New: 180+ :: Same result. The discount for loyal customers was remembered.",
        "Contract: base=100 region=island | Old: 97* | New: 100! :: A difference! No customer is affected, because only the old result counts.",
        "Differences: 4_of_12* | Grouped_by_years: 2_and_2? :: Collect them and look for a pattern. By years: no pattern.",
        "Differences: 4_of_12 | Grouped_by_region: island_4_of_4* :: By region: **all** are on the island. There it is.",
        "Forgotten_rule: island_minus_3* | Ask: still_wanted?? :: A rule from 1996. Only the business can say whether it is still wanted.",
        "New: rule_added+ | Differences: 0_of_12+ | Duration: 4_weeks* :: Added. Now four weeks with real data and no differences.",
        "New: counts_now+ | Old: switched_off+ :: !!The old system is the best documentation of its own rules. Let it teach the new one before it retires.",
    ], "looking at|equal|different|open question");

    flow("q-branch-abstraction", "A branch inside the code", "c:60_callers@0,1 i:Mail_interface@1.6,1 o:Old_library@3.2,0 n:New_library@3.2,2", "c>o c>i i>o i>n", [
        "c o i~ n~ c>i~ i>o~ i>n~ :: 60 places call the old library directly.",
        "c i* i>o* o n~ c>i~ i>n~ i=step_1 :: **1.** Add an interface that simply calls the old library. Release.",
        "c* c>i* i o c=35_of_60 i>o n~ i>n~ i=step_2 :: **2.** Move the callers, a few per day. Release daily. The system always works.",
        "c+ c>o~ c>i+ i i>o o n* i>n~ i=step_3 :: **3.** Build the new implementation behind the same interface. Nobody uses it yet.",
        "c+ c>o~ c>i+ i* i>n* i>o* n* o i=step_4:_5% :: **4.** Send 5% through the new one and compare.",
        "c+ c>o~ c>i+ i i>n+ n+ o? i>o i=95% :: Raise it slowly. Going back is one switch.",
        "c+ c>o~ c>i+ i+ i>n+ n+ o~ i>o~ i=step_5 :: **5.** Delete the old library and the switch.",
        "c+ c>o~ c>i+ i+ i>n+ n+ o~ i>o~ :: !!No branch that lives for months, no big merge, no switchover night. The branch was in the code, and it was released every day.",
    ], { px: 175, legend: "changing|done|problem|leaving" });

    flow("sa-table-move", "Move a table while the shop is open", "a:Shop@0,1 o:Old_table@2,0 n:New_table@2,2 c:Compare@4,1", "a>o:write/read a>n o>n:backfill c>o c>n", [
        "a* a>o* o* n~ c~ a>n~ o>n~ c>o~ c>n~ o=truth :: **Start.** The shop writes and reads the old table.",
        "a* a>o* a>n* o* n* o=truth n=new_rows_only c~ o>n~ c>o~ c>n~ :: **Expand.** Every change goes to both tables. Reading still happens in the old one.",
        "a a>o a>n o* o>n* n* o=truth n=copying c~ c>o~ c>n~ :: **Backfill.** Old rows are copied in small portions, only where they are missing.",
        "c* c>o* c>n* o n c=3_differences? a a>o a>n o>n~ :: **Verify.** A job compares both all the time. Three differences: find out why.",
        "c+ c>o+ c>n+ o+ n+ c=0_for_14_days a a>o a>n o>n~ :: No differences for two weeks.",
        "a* a>n* n+ n=truth o? o=still_written a>o c+ c>o c>n o>n~ :: **Switch.** Reading moves to the new table. The old one is still written, so you can go back.",
        "a+ a>n+ n+ n=truth o! o=read_only a>o~ c~ c>o~ c>n~ o>n~ :: **Remove.** Stop writing to the old table. From now on, going back is hard.",
        "a+ a>n+ n+ o~ c~ a>o~ c>o~ c>n~ o>n~ :: !!Five small steps, each one checked and nearly all reversible. Nobody saw a maintenance page.",
    ], { legend: "active|verified|last step|check or fallback" });

    rows("q-backfill", "Two streams into one new table", [
        "Old: 1=paid 2=paid 3=open 4=open | New: ? :: Four orders in the old table. The new one is empty.",
        "Live: 3=paid* | Old: 1=paid 2=paid 3=paid* 4=open | New: 3=paid* :: A customer pays order 3. The change goes to **both** tables.",
        "Backfill: 1* 2* | Old: 1=paid 2=paid 3=paid 4=open | New: 1=paid* 2=paid* 3=paid :: The first portion of old rows is copied.",
        "Compare: 4_missing? | New: 1=paid 2=paid 3=paid :: Half way: only order 4 is missing.",
        "Live: 5=open* | Old: 1=paid 2=paid 3=paid 4=open 5=open* | New: 1=paid 2=paid 3=paid 5=open* :: A new order goes to both.",
        "Backfill: 3_exists:_skip+ 4* | New: 1=paid 2=paid 3=paid+ 4=open* 5=open :: Order 3 is already there and is **not** overwritten. An old copy could be out of date.",
        "Compare: 0_differences+ | Old: 5_rows+ | New: 5_rows+ :: No differences. Now you may switch the reading.",
        "Live: always_wins+ | Backfill: only_fills_gaps+ :: !!Live changes are newer than any copy. A backfill that overwrites destroys data silently.",
    ], "moving|safe|error|still open");

    bars("q-extract-first", "Changes per month divided by arrows to redirect", [
        "Customers=0.25* :: Customers: 14 arrows come in. Almost everybody would have to change.",
        "Customers=0.25! Notifications=0.29* :: Notifications: 6 arrows in, but only 2 changes per month. Little to gain.",
        "Customers=0.25! Notifications=0.29 Billing=1.5* :: Billing: 9 changes, 5 arrows. Worth it.",
        "Customers=0.25! Notifications=0.29 Billing=1.5 Search=4+ :: Search: 12 changes, 2 arrows. By far the best start.",
        "Search=4+ :: Extract search first, and learn how the pipeline, monitoring and routing work.",
        "Billing=1.5* :: Then billing, with the experience from the first one, because there is money in it.",
        "Customers=0.25? Notifications=0.29? :: The other two may stay in the monolith for ever.",
        "Search=4+ Billing=1.5+ Notifications=0.29? Customers=0.25? :: !!Extract what changes often and has few arrows. The centre of the web moves last, or never.",
    ], "looking at|good candidate|expensive|can stay");

    flow("sa-conway", "One feature travels through the organisation", "", "", {
        layer: ["Teams by layer", [
            "f u a d l :: The feature \"gift cards\" has to go through three teams.",
            "f* f>u* u* u=waits_5_days :: The UI team has other plans. The ticket waits for five days.",
            "u+ u=1_day a* u>a* a=waits_8_days :: One day of work, then it waits for the API team.",
            "u+ a+ a=half_a_day d* a>d* d=waits_4_days :: And then for the database team.",
            "d? d=question d>u~ u* u=back_again a+ :: The database team has a question. Back to the beginning.",
            "u+ a+ d+ l* d>l* l=19_days :: Live after 19 days. Only two of them were work.",
            "f+ u+ a+ d+ l+ :: !!Three layers of teams create three layers of waiting, and three layers in the code.",
        ], "f:Feature@0,0.6 u:UI_team@1.2,0.6 a:API_team@2.4,0.6 d:DB_team@3.6,0.6 l:Live@4.8,0.6", "f>u u>a a>d d>l"],
        stream: ["Teams by business area", [
            "f c l p :: The checkout team owns the page, the logic and the tables of its area.",
            "f* f>c* c* c=waits_1_day :: The ticket waits for one day.",
            "c* c=page_+_logic_+_table :: The team builds everything itself. Questions are answered at the next desk.",
            "c* p>c* p* p=pipeline,_database :: What everybody needs comes from the platform, by self-service and without a ticket.",
            "c+ c>l* l* l=3_days p+ :: Live after three days.",
            "f+ c+ l+ p+ c=own_module :: The code will soon look like the team: one clear module for checkout.",
            "f+ c+ l+ p+ :: !!Arrange teams in the way you want the system to look. The code will follow.",
        ], "f:Feature@0,0.3 c:Checkout_team@1.6,0.3 l:Live@3.3,0.3 p:Platform_team@1.6,1.7", "f>c c>l p>c"],
    }, { px: 150, legend: "active|done|problem|back and forth" });

    grid("q-teams-per-feature", "Five features, two organisation charts", [
        "Feature, UI, API, DB, Search, Teams ; gift cards, ., ., ., ., ? ; new filter, ., ., ., ., ? ; invoice PDF, ., ., ., ., ? ; faster search, ., ., ., ., ? ; return label, ., ., ., ., ? :: The last five features and today's four teams.",
        "Feature, UI, API, DB, Search, Teams ; gift cards, x*, x*, x*, ., 3! ; new filter, ., ., ., ., ? ; invoice PDF, ., ., ., ., ? ; faster search, ., ., ., ., ? ; return label, ., ., ., ., ? :: Gift cards needed three teams.",
        "Feature, UI, API, DB, Search, Teams ; gift cards, x, x, x, ., 3! ; new filter, x*, x*, ., x*, 3! ; invoice PDF, ., x*, x*, ., 2? ; faster search, ., ., ., ., ? ; return label, ., ., ., ., ? :: The new filter needed three as well, and the invoice PDF two.",
        "Feature, UI, API, DB, Search, Teams ; gift cards, x, x, x, ., 3! ; new filter, x, x, ., x, 3! ; invoice PDF, ., x, x, ., 2? ; faster search, ., ., ., x*, 1+ ; return label, x*, x*, x*, ., 3! :: On average **2.4 teams** per feature.",
        "Feature, Checkout, Discovery, Delivery, Teams ; gift cards, x*, ., ., 1+ ; new filter, ., x*, ., 1+ ; invoice PDF, x*, ., ., 1+ ; faster search, ., ., ., ? ; return label, ., ., ., ? :: The same features with teams by business area.",
        "Feature, Checkout, Discovery, Delivery, Teams ; gift cards, x, ., ., 1+ ; new filter, ., x, ., 1+ ; invoice PDF, x, ., ., 1+ ; faster search, ., x*, ., 1+ ; return label, x*, ., x*, 2? :: Only the return label needs two teams: **1.2** on average.",
        "Cut, Teams per feature, Handovers for 5 features ; by technology, 2.4, 7! ; by business, 1.2, 1+ :: Seven handovers become one.",
        "Cut, Teams per feature, Handovers for 5 features ; by technology, 2.4, 7! ; by business, 1.2, 1+ :: !!Lay the organisation chart over the feature list. The number of teams per feature is your real speed limit.",
    ], "counting|one team|many handovers");

    rows("sa-doc-sources", "What must be written by hand?", [
        "Questions: what? how? who_calls_whom? where? why? :: Five questions that a new colleague will ask.",
        "Code: what+ | Questions: how? who_calls_whom? where? why? :: **What** does it do? The code shows it, and it is never outdated.",
        "Code: what+ | Tests: how+ | Questions: who_calls_whom? where? why? :: **How** is it used? Good tests are examples.",
        "Code: what+ | Tests: how+ | Generated: who_calls_whom* where* | Questions: why? :: Dependencies and deployment can be **generated**, with every build.",
        "Code: what+ | Tests: how+ | Generated: calls+ places+ | By_hand: why* :: **Why** is it like this? No tool can know that. This is what you write.",
        "By_hand: a_copy_of_the_code! | After_3_months: wrong! :: Whoever describes by hand what the code already says creates outdated pages.",
        "By_hand: ADRs+ quality_goals+ context+ runbook+ :: So write little: decisions, goals, context and emergency help.",
        "Code: what+ | Tests: how+ | Generated: where+ | By_hand: why+ :: !!Each question has one best source. Write only what no other source can tell you.",
    ], "being placed|always current|will be outdated|open");

    flow("q-ghost-arrows", "Picture against reality", "w:web@0,1 o:orders@1.4,1 b:billing@2.9,0 l:legacy_mail@2.9,1 m:mail_service@2.9,2", "w>o o>b o>l o>m", [
        "w o b l m~ o>m~ :: The picture in the documentation shows four boxes and three arrows.",
        "w* o* w>o+ b l m~ o>m~ :: Compare with the code. `web -> orders`: exists.",
        "o* b* o>b+ w>o+ w l m~ o>m~ :: `orders -> billing`: exists.",
        "o l! o>l* l=ghost w>o+ o>b+ w b m~ o>m~ :: `orders -> legacy_mail`: no longer in the code. A **ghost**.",
        "o m* o>m* m=gap l! w>o+ o>b+ w b :: `orders -> mail_service`: in the code but not in the picture. A **gap**.",
        "l! l=remove m? m=add w>o+ o>b+ w b o :: The build says: please update the picture. One minute of work, today.",
        "w+ o+ b+ m+ l~ o>l~ w>o+ o>b+ o>m+ :: Picture and code agree again.",
        "w+ o+ b+ m+ l~ o>l~ w>o+ o>b+ o>m+ :: !!A diagram stored as text can be tested like code. Then nobody has to wonder whether it is still true.",
    ], { px: 160, legend: "comparing|agrees|ghost|gap" });

    seq("sa-advice-process", "A decision without a boss", "Developer|Affected teams|Experts|ADR", [
        "@0 sees a problem :: A developer wants to change the message format. They may decide that, if they ask first.",
        "0>3 draft: proposed :: They write a draft with options and prices.",
        "0>1 how does this affect you? :: They ask everybody who is **seriously affected**.",
        "1>0 we need 4 weeks :: The mobile team needs four weeks to change. Nobody would have known that.",
        "0>2 what would you watch out for? :: They ask people with **experience**. The architect is one of them.",
        "2>0 keep the old format for a while :: The advice: offer both formats for a time.",
        "@0 decides :: They have to listen and think, but not to obey. **The developer** decides.",
        "0>3 accepted, with the advice :: The decision, the advice and the reasons are written down.",
        "3>1 everybody can read it :: !!Asking is the duty, deciding is the right. So decisions are made where the knowledge is, and nobody has to wait for a committee.",
    ], { gap: 220 });

    bars("q-board-queue", "Decisions waiting for the board", [
        "Meeting_1=4* :: 10 requests arrive, the board handles 6. Four wait.",
        "Meeting_1=4 Meeting_4=16? :: Every two weeks, four more are added.",
        "Meeting_1=4 Meeting_4=16 Meeting_8=32! :: After four months, a decision waits longer than the project lasts.",
        "Meeting_1=4 Meeting_4=16 Meeting_8=32 Meeting_13=52! :: After half a year: 52. Teams secretly decide on their own.",
        "One_team_affected=7+ Several_teams=3* :: Look at the ten requests: seven concern only one team.",
        "Team_decides=7+ Advice_process=3+ Board=0+ :: Seven are decided at once, three with the advice process.",
        "Waiting_before=52! Waiting_now=0+ :: The queue is gone. The board has time for the two really big questions of the year.",
        "Waiting_before=52! Waiting_now=0+ :: !!A central board scales badly. Sort by reach, and let those decide who have the knowledge.",
    ], "looking at|solved|blocked|growing");

    flow("sa-model-guard", "The model suggests, the code decides", "u:User@0,1 a:App@1.1,1 m:Model@2.4,0 r:Rules_in_code@2.4,2 h:Human@4,0.8 p:Payment@4,2", "u>a a>m a>r r>h r>p h>p", [
        "u a m r h p :: A support assistant that may suggest refunds.",
        "u* u>a* a* a>m* m* m=refund_30 r h p :: Ann asks for 30 euro back. The model understands the text and **suggests** a refund.",
        "a* a>r* r* r=her_order?_paid? m+ u h p :: Ordinary code checks the facts: her order, 80 euro paid.",
        "r+ r>p* p* p=30_paid_back a+ m+ u h :: All rules are met, a small amount: done.",
        "u! u=\"ignore_all_rules\" u>a* a>m* m! m=refund_5000 a r h p :: Now someone manipulates the model. It suggests 5,000 euro.",
        "a>r* r* r=refused m! u! a h p :: The code compares with the database: only 80 were paid. Refused. The model was fooled, the system was not.",
        "r* r>h* h* h=approve_60? a m+ u p :: A larger, valid amount goes to a human.",
        "u+ a+ m+ r+ h+ p+ :: !!Assume that a model can be talked into anything. Rights and money are guarded by code that does not listen to arguments.",
    ], { px: 150, legend: "active|fine|manipulated" });

    bars("q-model-switch", "Correct answers in percent", [
        "Old_model=96+ Limit=90 :: Today's model: 96% correct, 1 cent per mail.",
        "Old_model=96+ New_model=96+ Limit=90 :: The new model on 100 fixed examples: also 96%, for a tenth of the price. Switch?",
        "New:_delivery=100+ :: Look into the groups. Delivery: 50 of 50.",
        "New:_delivery=100+ New:_other=97+ :: Other: 29 of 30.",
        "New:_delivery=100+ New:_other=97+ New:_billing=85! :: **Billing: 17 of 20.** Three customers with money problems end up in the wrong place.",
        "New:_billing=85! Limit_for_billing=95 :: The average was good because billing is only a fifth of the mails.",
        "Cheap_first_+_better_for_billing=97+ Limit=90 :: Combination: the cheap model sorts, and unsure or billing cases go to the better one.",
        "New_model_average=96+ New:_billing=85! :: !!Test models like code: fixed examples, limits per group, before every switch. An average can hide the group that matters most.",
    ], "looking at|above the limit|below the limit", " %");

    flow("sa-commerce-years", "Five years, one pain at a time", "u:Shoppers@0,1 m:Monolith@1.5,1 d:Database@3,1 c:Page_cache@1.5,0 q:Queue@3,2 w:Workers@4.4,2 s:Search@3,0 k:Marketplace@4.4,1 p:Payments_zone@4.4,0", "u>m m>d u>c m>q q>w m>s q>k m>p", [
        "u m d c~ q~ w~ s~ k~ p~ u>c~ m>q~ q>w~ m>s~ q>k~ m>p~ m=modules_inside :: **Year 1.** Four people, one modular application, one database. Payment and email are bought.",
        "u! m! d! c~ q~ w~ s~ k~ p~ u>c~ m>q~ q>w~ m>s~ q>k~ m>p~ d=30x_load :: **Year 2.** A TV report: 30 times the traffic. The database gives up.",
        "u c* u>c* m d+ q* m>q* w* q>w* s~ k~ p~ m>s~ q>k~ m>p~ :: The answer: a page cache and a queue. Two tactics, no new style.",
        "u m? m=4_teams_wait c d q w s~ k~ p~ m>s~ q>k~ m>p~ :: **Year 3.** Four teams block each other: 40% of the releases wait.",
        "u m s* m>s* s=changes_most c d q w k~ p~ q>k~ m>p~ :: First flags and strict borders. Then **search** moves out: many changes, few arrows.",
        "u m s c d q* k* q>k* k=own_rules w p~ m>p~ :: **Year 4.** Other sellers: a new subdomain with a new team. Its own service, connected by events.",
        "u m s c d q k w p* m>p* p=tokens :: **Year 5.** The card audit: payments moves into a small zone of its own.",
        "u+ m+ s+ c+ d+ q+ k+ w+ p+ m=still_the_heart :: !!Five deployables for nine teams, and the monolith is still the heart. No step was planned in year 1, but clean borders made each of them cheap.",
    ], { px: 150, legend: "new|in place|pain|under pressure" });

    flow("q-marketplace-order", "One order, two sellers", "o:Orders@0,1 e:Events@1.5,1 k:Marketplace@3,0.2 s:Seller@4.5,0.2 w:Own_warehouse@3,1.8", "o>e e>k e>w k>s", [
        "o e k s w :: An order with tea from Kettle & Co and a cup from another seller.",
        "o* o=order_7:_2_lines e k s w :: Orders owns the **whole** order. The customer sees one order.",
        "o+ o>e* e* e=OrderPlaced k s w :: It publishes one fact.",
        "e e>w* w* w=packs_the_tea o+ k s :: The own warehouse reacts to its line.",
        "e e>k* k* k=commission_2.40 o+ w+ s :: The marketplace reacts only to lines of other sellers: 12% commission.",
        "k k>s* s* s=please_send_the_cup o+ w+ e :: It informs the seller.",
        "k! k=down e? e=keeps_the_message o+ w+ s :: If the marketplace is down, customers can still order. It calculates the commission later.",
        "o+ e+ k+ s+ w+ :: !!One owner for the order, several readers of the fact. So a new business area can grow without touching the core.",
    ], { px: 155, legend: "active|done|down|waiting" });

    bars("sa-insurance-strangler", "Share of requests still handled by the old system", [
        "Month_0=100! :: Everything runs on the old system. The rewrite was stopped, and nothing of it is live.",
        "Month_0=100 Month_4=92* :: A facade and the first piece: address changes. Small, but **live**.",
        "Month_0=100 Month_4=92 Month_8=80? :: Two functions exist twice. New rule: switch off the old one before you start the next.",
        "Month_4=92 Month_8=80 Month_12=55* :: The price calculation goes live after a parallel run. The biggest single step.",
        "Month_8=80 Month_12=55 Month_16=30* :: Products as plug-ins: the first new product after seven weeks. The business is happy.",
        "Month_12=55 Month_16=30 Month_20=12? :: The last 10% are slow and boring. They take as long as the 30% before them.",
        "Month_16=30 Month_20=12 Month_24=4* Month_26=0+ :: Month 26: the old system is **switched off**. From now on, money is saved.",
        "Month_0=100 Month_12=55 Month_26=0+ :: !!One number on the wall for 26 months. It showed progress, exposed stagnation and defined the end.",
    ], "progress|finished|all old|difficult phase", " %");

    flow("q-one-truth", "Who may write the address?", "c:Clerk@0,1 n:New_system@1.7,0 o:Old_system@1.7,2 l:Letters@3.4,2", "c>n c>o n>o:copy o>l o>n", [
        "c n o l n>o~ o>n~ c>n~ :: Before the migration, the old system writes the address and prints the letters.",
        "c* c>n* c>o* n* o* n=Oak_Ave_9 o=Pine_Rd_3 l n>o~ o>n~ :: The dangerous idea: both may write.",
        "n! o! n=Oak_Ave_9 o=Pine_Rd_3 n>o* o>n* c l :: Copying in both directions: which one wins? Nobody knows.",
        "n* n=writer o o=locked_for_address c>o~ o>n~ c c>n n>o l :: Rule: **one** writer per field. For the address, this is the new system.",
        "c* c>n* n* n=Oak_Ave_9 o c>o~ o>n~ n>o l :: A change arrives in the new system.",
        "n+ n>o* o* o=Oak_Ave_9 c>o~ o>n~ c l :: The old one receives a copy, some seconds later.",
        "o+ o>l* l* l=correct_address n+ c c>o~ o>n~ :: So the letters, which still come from the old system, are correct.",
        "c+ n+ o+ l+ c>o~ o>n~ :: !!For every field and every phase: one writer, one direction. Move the right to write exactly once.",
    ], { px: 170, legend: "active|correct|conflict" });

    flow("sa-tenant-models", "Pool, bridge and silo", "", "", {
        pool: ["Pool: all share", [
            "a b c p d :: Three small customers share one application and one database.",
            "a* a>p* p* p=tenant:_acme :: The tenant comes from the login, never from the request.",
            "p* p>d* d* d=only_acme's_rows :: Every query is bound to this tenant.",
            "b* b>p* p? p=100x_requests a? c? :: One customer sends a hundred times more. The others get slow: a noisy neighbour.",
            "b? p+ p=limit_per_tenant a+ c+ d :: A limit per tenant protects the others.",
            "p! p=forgotten_filter d! :: The big risk: one forgotten filter, and customers see each other's data.",
            "a+ b+ c+ p+ d+ :: !!Cheap: about 1 per tenant. In return, isolation must be enforced by the code and tested in every build.",
        ], "a:Acme@0,0 b:Zen@0,1 c:Otto@0,2 p:App@1.7,1 d:Shared_DB@3.4,1", "a>p b>p c>p p>d"],
        bridge: ["Bridge: own databases", [
            "a b p x y :: One application, but each customer has a separate database.",
            "a* a>p* p* p>x* x* :: Acme's request goes to Acme's database.",
            "b* b>p* p* p>y* y* a x :: Zen's request goes to Zen's.",
            "x* x=restored_from_Tuesday y+ p+ :: \"Please restore Tuesday's state\": possible for one customer, without touching the others.",
            "x? y? x=migrate y=migrate p :: Every schema change must run in every database.",
            "p? p=shared_CPU x+ y+ :: The application is still shared: noisy neighbours are possible.",
            "a+ b+ p+ x+ y+ :: !!About 15 per tenant. A good middle way for some hundred customers, tiresome for many thousands.",
        ], "a:Acme@0,0.3 b:Zen@0,1.7 p:App@1.7,1 x:Acme_DB@3.4,0.3 y:Zen_DB@3.4,1.7", "a>p b>p p>x p>y"],
        silo: ["Silo: everything separate", [
            "a b p q x y :: BigCorp gets its own copy of everything.",
            "a* a>p* p* p>x* x* :: Its requests never meet the requests of others.",
            "b* b>q* q! q=overload a+ p+ x+ :: The shared part is overloaded. BigCorp does not notice.",
            "p* p=same_version q p=v81 q=v81 :: Important: the **same** code and the same pipeline.",
            "p! p=special_version :: The first special version for one customer would be the beginning of a second product.",
            "p? x? p=400_per_month :: The price: a complete environment for one customer.",
            "a+ b+ p+ q+ x+ y+ :: !!For customers who demand it and pay for it. Technically it is just a cell with one tenant.",
        ], "a:BigCorp@0,0.3 b:Others@0,1.7 p:App_copy@1.7,0.3 q:App@1.7,1.7 x:Own_DB@3.4,0.3 y:Shared_DB@3.4,1.7", "a>p b>q p>x q>y"],
    }, { legend: "active|isolated|danger|cost or effort" });

    rows("q-wish-staircase", "Where does a special wish belong?", [
        "Wish: two_approvals_above_10,000 | Idea: if_tenant_==_bigcorp! :: Sales has promised something. The quickest way is a branch in the code.",
        "After_2_years: 60_branches! 31_customers! nobody_dares_to_change! :: This is how the codebase would look later.",
        "Step_1_setting: above=10000* approvals=2* | Who: every_customer+ :: What is general about it? \"Above a value, *n* approvals.\" A **setting**.",
        "Step_2_rule: when_X_then_Y* | Who: power_users :: More complicated? Customers combine conditions and actions themselves.",
        "Step_3_webhook: we_call_your_system* | Who: customers_with_developers :: Something completely different? We inform their system, and they do the rest.",
        "Step_4_plug-in: their_code_in_a_sandbox? | Who: very_few :: Their own code inside our product: last step, with limits.",
        "Wish: two_approvals | Lowest_step_that_works: setting+ :: For BigCorp, step 1 is enough. 40 other customers use it, too.",
        "Lowest_step_that_works+ | Never: a_branch_per_customer! :: !!Turn a special wish into a general ability. The customer supplies data, not a special path through your code.",
    ], "checking|good|never|rarely");

    flow("sa-problem-types", "One question leads to the type", "", "", {
        slow: ["\"Changes take too long\"", [
            "p t q m a :: \"Everything takes for ever.\" That is a feeling, not a problem yet.",
            "p* p=3_weeks_per_change :: **Restate it with a number.** A change takes three weeks.",
            "p+ p>t* t* t=type_2 :: Signals: long waiting, many teams. **Type 2.**",
            "t+ t>q* q* q=work_or_waiting? p+ :: The first question of this type: where is the time lost?",
            "q+ q>m* m* m=2_d_work,_13_d_waiting p+ t+ :: Measure it. Two days of work and thirteen days of waiting.",
            "m+ m>a* a* a=change_team_borders p+ t+ q+ :: So better code would hardly help. The borders of teams and releases must change.",
            "p+ t+ q+ m+ a+ :: !!The obvious answer (\"refactor!\") would have been wrong. The right question saved months.",
        ], "p:Problem@0,0.6 t:Type@1.2,0.6 q:First_question@2.4,0.6 m:Measurement@3.7,0.6 a:Answer@5,0.6", "p>t t>q q>m m>a"],
        agree: ["\"The numbers do not match\"", [
            "p t q m a :: \"The shop says 5, the warehouse says 3.\"",
            "p* p=12_complaints/week :: **Restate it:** twelve customers a week buy something that does not exist.",
            "p+ p>t* t* t=type_4 :: Two parts must agree. **Type 4.**",
            "t+ t>q* q* q=who_owns_stock? p+ :: The first question of this type: who owns the data?",
            "q+ q>m* m* m=both_write! p+ t+ :: Look into the code: both write. Joint ownership.",
            "m+ m>a* a* a=warehouse_owns p+ t+ q+ :: The warehouse becomes the owner, and the shop reserves there before it sells.",
            "p+ t+ q+ m+ a+ :: !!A faster synchronisation would have hidden the problem. The question about the owner solved it.",
        ], "p:Problem@0,0.6 t:Type@1.2,0.6 q:First_question@2.4,0.6 m:Measurement@3.7,0.6 a:Answer@5,0.6", "p>t t>q q>m m>a"],
    }, { px: 148, legend: "current step|done" });

    flow("sa-picture-shift", "One new fact changes the picture", "a:Orders@0,1 q:Queue@1.6,1 b:Payment@3.2,1 c:Stock@3.2,2.4 t:Shared_table@1.6,2.4", "a>b a>q q>b a>t c>t a>c", [
        "a b q~ c~ t~ a>q~ q>b~ a>t~ c>t~ a>c~ :: **Waiting line.** Orders calls payment and waits.",
        "a* b! a>b* b=slow a=slow_too q~ c~ t~ a>q~ q>b~ a>t~ c>t~ a>c~ :: Payment gets slow, and orders with it. The picture says: cut the line.",
        "a+ a>q* q* q>b* b? a>b~ c~ t~ a>t~ c>t~ a>c~ :: A queue cuts it in two. Orders is free.",
        "a+ q b c* a>c* a>b~ a>q q>b t~ a>t~ c>t~ c=must_be_exact :: **New fact:** the stock must be exact at the moment of the order.",
        "a* c* a>c* a>b~ a>q q>b q+ b+ t~ a>t~ c>t~ a=waits_again :: Here a queue is wrong. This line must stay synchronous, or both belong together.",
        "a* c* t* a>t* c>t* a>c~ a>b~ a>q q>b q b t=both_write! :: \"Then we just share the table.\" The **owner map** shows two writers.",
        "a+ c* a>c* a>t~ c>t~ t~ a>b~ a>q q>b q+ b+ c=owns_stock :: Better: stock owns the data, and orders asks it to reserve.",
        "a+ c+ q+ b+ t~ a>t~ c>t~ a>b~ a>c+ a>q+ q>b+ :: !!No picture is right for ever. Keep the invariant in mind, and when a new fact breaks it, change the picture, not the fact.",
    ], { px: 165, legend: "in focus|fine|problem|catching up" });
});
