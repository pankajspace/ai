/* ==========================================================================
   TechToday - High Level Design Course Animations
   Registers onto window.COURSE_VIZ_PLUGINS before hld-study.js mounts them.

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

    flow("hld-evolution", "How a design grows: one pressure, one change", "u:Users@0,1 lb:Load_Balancer@1,1 a1:App_1@2,0.4 a2:App_2@2,1.6 c:Cache@3,0 db:Primary_DB@3,1.2 r:Read_Replica@4,1.2 q:Queue@3,2.4 w:Worker@4,2.4", "u>lb lb>a1 lb>a2 a1>c a1>db a2>db db>r:copies a1>q a2>q q>w", [
        "u a1* db* lb~ a2~ c~ r~ q~ w~ lb>a1~ lb>a2~ a1>c~ a1>q~ a2>q~ :: Start: one app server and one database. Every functional requirement already works.",
        "u a1! db lb~ a2~ c~ r~ q~ w~ :: **Pressure:** app CPU reaches 100% at peak, and a deploy means downtime.",
        "u>lb* lb* lb>a1* lb>a2* a1+ a2* db c~ r~ q~ w~ :: **Change:** a second app server behind a load balancer. This only works if the app keeps no state in memory.",
        "lb a1 a2 db! c~ r~ q~ w~ db=90%_reads :: **Pressure:** the database is now the busiest box, and most of its work is the same reads again and again.",
        "c* a1>c* a1 a2 db+ r~ q~ w~ c=hot_items :: **Change:** a cache absorbs repeated reads. The price is that some reads are slightly stale.",
        "r* db>r* db+ c+ q~ w~ :: **Change:** a replica serves reads that miss the cache and stands by if the primary dies.",
        "a1! a2 q~ w~ c+ r+ db+ a1=slow_email_call :: **Pressure:** a slow email provider makes users wait at checkout.",
        "a1>q* a2>q* q* q>w* w* a1+ a2+ db+ c+ r+ :: **Change:** a queue moves that work off the request path.",
        "u+ lb+ a1+ a2+ c+ db+ r+ q+ w+ :: !!Each box was added because of one named pressure. If you cannot name the pressure, do not add the box.",
    ], { legend: "just added / in focus|healthy|bottleneck|waiting" });

    flow("q-critical-path", "Checkout: what does the user really wait for?", "u:User@0,1 api:Checkout@1,1 p:Payment@2,0 q:Queue@2,1 e:Email@3,1 n:Analytics@3,2", "u>api api>p:300_ms api>e:400_ms api>n:150_ms api>q:5_ms q>e q>n", {
        sync: ["All synchronous", [
            "u* api* q~ :: The user clicks Pay. The clock starts.",
            "api>p* p* q~ api=300_ms :: Payment takes `300 ms`. The user needs this answer.",
            "api>e* e* p+ q~ api=700_ms :: Email takes `400 ms` more. The user gets nothing from waiting.",
            "api>n* n* p+ e+ q~ api=850_ms :: Analytics adds `150 ms`.",
            "e! api! u! q~ api=email_down :: If email is down, checkout fails even though payment worked.",
            "u api p e n q~ :: !!Total `850 ms`, and any of three services can block a sale: `0.999^3 = 99.7%`.",
        ]],
        async: ["Critical path only", [
            "u* api* :: The user clicks Pay.",
            "api>p* p* api=300_ms api>e~ api>n~ :: Payment stays synchronous because the response depends on it.",
            "api>q* q* p+ api=305_ms api>e~ api>n~ :: One durable enqueue, about `5 ms`, records the remaining work.",
            "u+ api+ p+ q? api>e~ api>n~ :: The user gets an answer at `305 ms`.",
            "q>e* q>n* e* n* p+ u+ api>e~ api>n~ :: Workers send the email and record analytics afterwards.",
            "e! q? u+ p+ n+ q=retry_later api>e~ api>n~ :: If email is down, the message waits in the queue. Sales continue.",
            "u+ api+ p+ q+ e+ n+ api>e~ api>n~ :: !!Keep a call synchronous only when the response depends on its result.",
        ]],
    });

    bars("q-first-bottleneck", "Requests per second each resource can carry", [
        "CPU=400 DB_connections=4000 Disk_writes=30000 :: Express every resource in the same unit: requests per second.",
        "CPU=400* DB_connections=4000 Disk_writes=30000 :: CPU: `8 cores x 1000 ms / 20 ms = 400 rps`.",
        "CPU=400 DB_connections=4000* Disk_writes=30000 :: Connections: `200 x 1000 / 50 ms = 4,000 rps`.",
        "CPU=400 DB_connections=4000 Disk_writes=30000* :: Disk: `3,000 writes / 0.1 = 30,000 rps`.",
        "CPU=400! DB_connections=4000 Disk_writes=30000 :: The minimum wins. The server stops at `400 rps`, whatever the disk can do.",
        "CPU=4400+ DB_connections=4000! Disk_writes=30000 :: Add ten more app servers and CPU reaches `4,400 rps`. Now connections are the limit.",
        "CPU=4400+ DB_connections=4000! Disk_writes=30000+ :: !!Only the narrowest resource matters. Fix it, recompute, repeat.",
    ], "being computed|has room|bottleneck", " rps");

    rows("hld-req-to-arch", "Each requirement removes options and forces a choice", [
        "Requirement: users_can_view_photos | Forces: ? | Design: one_server :: Start with the functional need. Almost any design satisfies it.",
        "Requirement: 100_reads_per_write* | Forces: cache* replicas* | Design: one_server :: **Read-heavy** traffic means making reads cheap comes first.",
        "Requirement: 2_MB_per_photo* | Forces: blob_storage* CDN* | Design: cache+ replicas+ :: Large files do not belong in database rows.",
        "Requirement: visible_within_5_s* | Forces: queue_fan-out* | Design: cache+ replicas+ blob+ CDN+ :: A few seconds of slack **permits** asynchronous work.",
        "Requirement: never_lose_a_photo* | Forces: ack_after_replication* | Design: cache+ replicas+ blob+ CDN+ queue+ :: Durability decides *when* you may answer OK.",
        "Requirement: must_be_modern! | Forces: nothing! | Design: cache+ replicas+ blob+ CDN+ queue+ :: This forces no decision, so it is not a requirement.",
        "Requirement: all_covered+ | Forces: done+ | Design: cache+ replicas+ blob+ CDN+ queue+ durable_ack+ :: !!The architecture falls out of the numbers. If a requirement changes no decision, drop it.",
    ], "being applied|settled|rejected");

    flow("q-split-requirement", "Browse and buy need different guarantees", "b:Browse@0,0 k:Buy@0,1.6 c:Cached_count@1.3,0 s:Stock_service@2.6,0.8", "b>c c>s:refresh k>s:check_+_decrement", [
        "b k c s c=3 s=3 :: Both paths start in agreement.",
        "k* k>s* s* s=2 c=3 :: A purchase asks the authority directly and decrements it.",
        "b* b>c* c? c=3_(stale) s=2 :: A browser sees `3`, which is stale by one. Harmless: it is a hint.",
        "c>s* c+ c=2 s=2 :: The next refresh brings the hint up to date.",
        "s! s=down c=2 b* b>c* c+ :: Stock service fails. Browsing **keeps working** from the cached hint.",
        "s! k! k>s* s=down c=2 k=refused :: Buying is refused. A clear error is better than selling something you do not have.",
        "b+ c+ k? s! s=down :: !!Do not choose one guarantee for the whole system. Give each operation the weakest guarantee that is still correct.",
    ]);

    rows("hld-estimation-chain", "Users to machines, one multiplication at a time", [
        "Assume: 50M_users* 40_msgs/day* 200_B* | Result: :: Write the assumptions first so someone can correct them.",
        "Assume: 50M_users 40_msgs/day 200_B | Per_day: 2B_messages* :: `50M x 40 = 2 billion` messages per day.",
        "Per_day: 2B_messages | Per_second: 20k_average* :: Divide by `100,000` seconds. Rounding the day up keeps the arithmetic easy.",
        "Per_second: 20k_average | Peak: 60k_msg/s* :: Multiply by a peak factor of `3`.",
        "Per_day: 2B_messages 200_B_each | Storage: 400_GB/day* 150_TB/year* :: Bytes follow from the daily count.",
        "Peak: 60k_msg/s! | One_node: ~10k_writes/s :: Compare with one machine: six times too much.",
        "Storage: 150_TB/year! | One_node: ~10_TB_comfortable :: Storage also passes one machine within a month.",
        "Verdict: partition_from_day_one+ | Key: conversation_id+ :: !!An estimate ends with a decision. Here two numbers both say: more than one node.",
    ], "just computed|decision|over the limit");

    bars("q-photo-estimate", "Photo service: peak load against what one machine can do", [
        "Metadata_reads=17361* Upload_rps=347 Egress_Gbps=28 :: Three different units, three different decisions. Look at each in turn.",
        "One_DB_node=20000 Metadata_reads=17361? :: `17k` metadata reads per second is near one node's limit: **cache and replicas**.",
        "One_app_server=1000 Upload_rps=347+ :: `347` uploads per second is modest. Uploads are not the problem.",
        "One_server_NIC_Gbps=10 Egress_Gbps=28! :: `28 Gbps` out is almost three full network cards. Do not serve images from your servers.",
        "Without_CDN=28! With_CDN_at_95%=1.4+ :: With a CDN hit rate of 95%, your origin serves only `1.4 Gbps`.",
        "Without_CDN=28 With_CDN_at_95%=1.4+ :: !!Estimate every dimension and let the alarming one choose the next component. Here bandwidth chose the CDN.",
    ], "in focus|fine|too much|close to limit");

    bars("q-fleet-size", "Utilisation per server on a good day and a bad day", {
        naive: ["17 servers, no slack", [
            "Zone_A=100* Zone_B=100* Zone_C=100* :: 17 servers run at `100%` of the load-test limit at peak.",
            "Zone_A=0! Zone_B=100 Zone_C=100 :: Zone A fails.",
            "Zone_A=0 Zone_B=150! Zone_C=150! :: The survivors are asked for `150%`. They cannot serve it.",
            "Zone_A=0 Zone_B=0! Zone_C=0! :: Queues grow, health checks fail, and the remaining servers fall too.",
            "Zone_A=0 Zone_B=0 Zone_C=0 :: !!A fleet sized for a perfect day turns one zone failure into a full outage.",
        ]],
        safe: ["45 servers, one zone spare", [
            "Zone_A=38* Zone_B=38* Zone_C=38* :: 45 servers run at `38%` at peak on a normal day.",
            "Zone_A=0! Zone_B=38 Zone_C=38 :: Zone A fails.",
            "Zone_A=0 Zone_B=57+ Zone_C=57+ :: The other two rise to `57%`, still under the `60%` target.",
            "Zone_A=0? Zone_B=57+ Zone_C=57+ :: No scaling action was needed, so nothing else had to work during the outage.",
            "Zone_A=38+ Zone_B=38+ Zone_C=38+ :: !!Size for the bad day. Idle capacity on good days is what you pay for calm failures.",
        ]],
    }, "normal load|survives|failed or overloaded|recovering", "%");

    bars("hld-tail-fanout", "Chance that a page is slow when 1% of backend calls are slow", [
        "1_call=1* :: One backend call. One page in a hundred is slow.",
        "1_call=1 5_calls=5* :: Five calls: `1 - 0.99^5 = 5%`.",
        "1_call=1 5_calls=5 10_calls=10* :: Ten calls: `10%`.",
        "1_call=1 5_calls=5 10_calls=10 50_calls=39? :: Fifty calls: `39%`. The rare case is becoming common.",
        "1_call=1 5_calls=5 10_calls=10 50_calls=39 100_calls=63! :: A hundred calls: `63%`. Most users see the slow path.",
        "1_call=1 5_calls=5 10_calls=10 50_calls=39 100_calls=63! hedged_100=1+ :: Backup requests after the p99 mark bring it back to about `1%`.",
        "1_call=1 100_calls=63! hedged_100=1+ :: !!With fan-out, users live in your backends' tail. Reduce the fan-out, shorten the tail, or hedge.",
    ], "just added|fixed|bad|warning", "%");

    seq("q-hedging", "A hedged read", "Page|Replica A|Replica B", [
        "0>1 read(x) :: The page asks replica A.",
        "@1 garbage collection pause :: Replica A is paused. Normally it answers in `10 ms`.",
        "@0 30 ms: past p99 :: The page has waited longer than 99% of requests take.",
        "0>2 read(x) backup :: It sends **one** backup to replica B. Safe, because a read changes nothing.",
        "2>0 value :: Replica B answers in `10 ms`. The page continues at `40 ms`.",
        "0>1 cancel :: Cancel the first request so replica A does not waste work.",
        "@1 would have taken 1 s :: !!Two slow replicas at once is `0.01 x 0.01`. Hedge only idempotent calls, and cap hedges to a few percent of traffic.",
    ], { gap: 240 });

    flow("q-availability-blocks", "Collapse parallel parts, then multiply the chain", "lb:Balancer@0,1 a1:App@1,0 a2:App@1,1 a3:App@1,2 d1:Database@2,1 d2:Standby_DB@2,2", "lb>a1 lb>a2 lb>a3 a1>d1 a2>d1 a3>d1 d1>d2", [
        "lb=99.99% a1=99% a2=99% a3=99% d1=99.9% d2~ :: Write the availability on each block.",
        "a1* a2* a3* a1=99% a2=99% a3=99% d2~ ^any_one_of_three_is_enough :: The app tier fails only if all three fail: `0.01^3`.",
        "a1+ a2+ a3+ a2=99.9999%_together lb=99.99% d1=99.9% d2~ :: Together they are `99.9999%`, no longer a concern.",
        "lb* a1+ a2+ a3+ d1! d1=99.9% d2~ ^total_99.89% :: Multiply the chain: `99.89%`. The single database caps it, below the `99.95%` target.",
        "a1! a2+ a3+ d1! d2~ ^more_app_servers_change_nothing :: Adding app servers cannot help. The total never beats the weakest serial link.",
        "d2* d1>d2* d1+ d1=99.9% d2=99.9% :: Add a standby with automatic failover: the pair is `99.9999%` if failures are independent.",
        "lb+ a1+ a2+ a3+ d1+ d2+ ^total_99.99% :: !!Now `99.99%`. Find the weakest serial link first; only redundancy there raises the total.",
    ], { py: 74 });

    flow("hld-request-path", "One page load, stop by stop", "u:Browser@0,1 d:DNS@1,0 e:CDN_Edge@1,1.4 l:Load_Balancer@2,1.4 s1:Server_1@3,0.6 s2:Server_2@3,2.2 db:Database@4,1.4", "u>d u>e e>l:miss l>s1 l>s2 s1>db s2>db", [
        "u* u>d* d* :: The browser asks DNS where `shop.example` is.",
        "d+ u u=got_edge_address :: DNS returns a nearby edge. The answer is cached for its TTL.",
        "u>e* e* e=logo.png_HIT :: The logo is already at the edge. The request **stops here** in about 10 ms.",
        "u>e* e? e>l* l* e=/api_MISS :: `/api/cart` is personal, so the edge forwards it.",
        "l* l>s1* s1* l=health_ok :: The balancer picks a healthy server.",
        "s1* s1>db* db* :: The server runs the logic and reads the database.",
        "s1! l>s1~ l=check_failed s2 :: Server 1 dies. After a few failed health checks it leaves the rotation.",
        "l* l>s2* s2+ s2>db* db+ l>s1~ s1! :: New requests go to server 2. Users notice nothing.",
        "u+ e+ l+ s2+ db+ s1! l>s1~ :: !!Each stop shields the next one. Let the earliest stop that can answer do so.",
    ]);

    bars("q-balancing", "Work queued on each server after 20 requests", {
        rr: ["Round robin", [
            "S1=100* S2=1 S3=1 S4=1 :: First round: the heavy request lands on S1.",
            "S1=200! S2=2 S3=2 S4=2 :: Second round: the pattern repeats and S1 gets the heavy one again.",
            "S1=300! S2=3 S3=3 S4=3 :: Every server has the **same number** of requests.",
            "S1=400! S2=4 S3=4 S4=4 :: But not the same amount of work.",
            "S1=500! S2=5 S3=5 S4=5 :: After 20 requests S1 holds `500` units and the others `5`.",
            "S1=500! S2=5 S3=5 S4=5 :: !!Round robin balances counts, not work.",
        ]],
        ll: ["Least loaded", [
            "S1=100* S2=0 S3=0 S4=0 :: The first heavy request goes to S1.",
            "S1=100 S2=1+ S3=1+ S4=1+ :: Light ones go to the emptier servers.",
            "S1=100 S2=101* S3=3 S4=2 :: The next heavy request goes to S2, then light ones fill S3 and S4.",
            "S1=100 S2=101 S3=6 S4=102* :: The third heavy request goes to S4, the least loaded at that moment.",
            "S1=102 S2=102 S3=106* S4=102 :: The fourth goes to S3. All four are nearly even.",
            "S1=202? S2=104 S3=106 S4=103 :: The fifth has to double up somewhere: S1 reaches `202`.",
            "S1=202+ S2=104+ S3=106+ S4=103+ :: !!The busiest server has `202` units instead of `500`, using the same machines.",
        ]],
    }, "just received work|balanced|overloaded|highest");

    bars("q-sydney", "Where 900 ms goes, and what each fix removes", [
        "TCP_handshake=200 TLS_handshake=200 HTML=250 API=250 :: Direct to Virginia: four ocean crossings plus server time, `900 ms`.",
        "TCP_handshake=200! TLS_handshake=200! HTML=250 API=250 :: Handshakes carry no data, yet they cost `400 ms`.",
        "TCP_handshake=10+ TLS_handshake=10+ HTML=260 API=260 :: End the connection at a Sydney edge, `10 ms` away. The edge keeps warm connections to the origin.",
        "TCP_handshake=10+ TLS_handshake=10+ HTML=260! API=260 :: The HTML is the same for everyone, so why cross the ocean?",
        "TCP_handshake=10+ TLS_handshake=10+ HTML=60+ API=260 :: Cache it at the edge, with an allowance for checking freshness.",
        "TCP_handshake=10+ TLS_handshake=10+ HTML=60+ API=260? :: The personal API call still crosses once.",
        "TCP_handshake=10+ TLS_handshake=10+ HTML=60+ API=260? :: !!Count round trips first. `900 ms` became `340 ms` without touching the server code.",
    ], "in focus|shortened|wasted|still remote", " ms");

    flow("hld-stateless", "Can you kill any server?", "u:User_7@0,1 l:Balancer@1,1 a:Server_A@2,0 b:Server_B@2,1 c:Server_C@2,2 s:Session_Store@3.1,1", "u>l l>a l>b l>c a>s b>s c>s", {
        sticky: ["State in server memory", [
            "u* l* l>b* b* s~ b=cart_in_memory :: User 7 is pinned to server B, which holds the cart.",
            "a b* c s~ b=busy a=idle c=idle l>b* :: Popular users can pile up on one server while others idle.",
            "b! l>b~ s~ b=restarted :: Server B restarts for a deploy.",
            "u! l* l>a* a? b! l>b~ s~ a=who_are_you? :: The next request goes to A, which has never seen this user. The cart is gone.",
            "a c b! u! s~ :: !!If one server's memory is the only copy, that server cannot be restarted, replaced or balanced.",
        ]],
        shared: ["State in a shared store", [
            "u* l* l>b* b* b>s* s* s=cart_of_user_7 :: Server B stores the cart in the shared store.",
            "u* l* l>a* a* a>s* s+ s=cart_of_user_7 :: The next request lands on A. It reads the same cart.",
            "b! l>b~ s+ a+ c+ :: Server B dies. Nothing is lost.",
            "u+ l* l>c* c+ c>s* s+ b! l>b~ :: C serves the user without noticing the failure.",
            "b* b=new_copy l>b* s+ a+ c+ :: A replacement joins and is useful at once.",
            "u+ l+ a+ b+ c+ s+ :: !!Servers became interchangeable. The store is now the part to protect and replicate.",
        ]],
    });

    rows("q-sessions", "A rolling deploy with sessions in memory and in a store", {
        memory: ["In server memory", [
            "A: u1 u4 | B: u2 u5 | C: u3 u6 | Logged_out: :: Six sessions spread over three servers.",
            "A: restarting! | B: u2 u5 | C: u3 u6 | Logged_out: u1! u4! :: A restarts. Two users are logged out.",
            "A: | B: restarting! | C: u3 u6 | Logged_out: u1 u4 u2! u5! :: Then B.",
            "A: | B: | C: restarting! | Logged_out: u1 u4 u2 u5 u3! u6! :: Then C.",
            "A: | B: | C: | Logged_out: u1! u2! u3! u4! u5! u6! :: !!A normal deploy logged out everybody.",
        ]],
        store: ["In a shared store", [
            "A: v1 | B: v1 | C: v1 | Store: u1 u2 u3 u4 u5 u6 :: The servers hold nothing about users.",
            "A: v2* | B: v1 | C: v1 | Store: u1+ u2+ u3+ u4+ u5+ u6+ :: A is replaced. Sessions are untouched.",
            "A: v2+ | B: v2* | C: v1 | Store: u1+ u2+ u3+ u4+ u5+ u6+ :: B is replaced.",
            "A: v2+ | B: v2+ | C: v2* | Store: u1+ u2+ u3+ u4+ u5+ u6+ :: C is replaced.",
            "A: v2+ | B: v2+ | C: v2+ | Store: u1+ u2+ u3+ u4+ u5+ u6+ :: !!Nobody noticed. Deploys can now happen at any hour.",
        ]],
    });

    seq("hld-api-idempotency", "A lost response and a safe retry", "Mobile app|API|Database", {
        unsafe: ["Without a key", [
            "0>1 POST /orders :: The app sends the order.",
            "1>2 insert order 1 :: The API saves it.",
            "1>0! 201 (lost) :: The reply is lost in a tunnel. The app sees only a timeout.",
            "0>1 POST /orders again :: The app retries, because it cannot know what happened.",
            "1>2 insert order 2 :: The API has no way to recognise the repeat.",
            "1>0 201 :: !!The customer pays twice. A timeout never tells you whether the work happened.",
        ]],
        safe: ["With an idempotency key", [
            "0>1 POST key=k1 :: The app generates `k1` once, before the first attempt.",
            "1>2 claim k1 + insert order :: One transaction stores the order, the key and the response.",
            "1>0! 201 (lost) :: The reply is lost again.",
            "0>1 POST key=k1 again :: The retry carries the **same** key.",
            "1>2 k1 already exists :: The API finds the saved response instead of inserting.",
            "1>0 201 (saved reply) :: The app gets the original answer.",
            "@2 one order :: !!The key lets the server recognise a repeat, so retrying is always safe.",
        ]],
    }, { gap: 230 });

    rows("q-pagination", "Two new posts arrive between page 1 and page 2", {
        offset: ["Offset", [
            "Feed: 6 5 4 3 2 1 | Page_1: | Page_2: :: Newest first, page size 3.",
            "Feed: 6* 5* 4* 3 2 1 | Page_1: 6 5 4 | Page_2: :: `OFFSET 0` returns 6, 5, 4.",
            "Feed: 8! 7! 6 5 4 3 2 1 | Page_1: 6 5 4 | Page_2: :: Posts 8 and 7 arrive and push everything down two places.",
            "Feed: 8~ 7~ 6~ 5* 4* 3* 2 1 | Page_1: 6 5 4 | Page_2: 5! 4! 3 :: `OFFSET 3` skips 8, 7, 6 and returns 5, 4, 3.",
            "Feed: 8 7 6 5 4 3 2 1 | Page_1: 6 5! 4! | Page_2: 5! 4! 3 :: !!The user sees 5 and 4 twice. An offset counts positions, and positions move.",
        ]],
        cursor: ["Cursor", [
            "Feed: 6 5 4 3 2 1 | Page_1: | Page_2: :: Same feed, same page size.",
            "Feed: 6* 5* 4* 3 2 1 | Page_1: 6 5 4 | Cursor: before_4* :: Page 1 also returns a cursor: the last item seen.",
            "Feed: 8 7 6 5 4 3 2 1 | Page_1: 6 5 4 | Cursor: before_4 :: Two posts arrive. The cursor still means the same thing.",
            "Feed: 8 7 6 5 4~ 3* 2* 1* | Page_1: 6 5 4 | Page_2: 3+ 2+ 1+ :: The index jumps straight to `id < 4`.",
            "Feed: 8 7 6 5 4 3 2 1 | Page_1: 6+ 5+ 4+ | Page_2: 3+ 2+ 1+ :: !!No repeats, no gaps, and page 1,000 costs the same as page 2.",
        ]],
    });

    grid("hld-datastore-choice", "Match the query to the store", [
        "query,rate,store,why; charge an order,50/s,?*,; latest messages,30k/s,?,; search by words,2k/s,?,; sales by month,1/min,?, :: Write the queries first. The store column stays empty until each query is described.",
        "query,rate,store,why; charge an order,50/s,relational+,transactions; latest messages,30k/s,?*,; search by words,2k/s,?,; sales by month,1/min,?, :: Money needs several rows to change together: **relational**.",
        "query,rate,store,why; charge an order,50/s,relational,transactions; latest messages,30k/s,wide-column+,one partition + sorted; search by words,2k/s,?*,; sales by month,1/min,?, :: One key, sorted by time, very high rate: **wide-column**.",
        "query,rate,store,why; charge an order,50/s,relational,transactions; latest messages,30k/s,wide-column,one partition + sorted; search by words,2k/s,search index+,relevance (derived); sales by month,1/min,?*, :: Words and ranking: a **search index**, fed from the source of truth.",
        "query,rate,store,why; charge an order,50/s,relational,transactions; latest messages,30k/s,wide-column,one partition + sorted; search by words,2k/s,search index,relevance (derived); sales by month,1/min,columnar+,few columns x many rows :: Scan many rows, few columns: **columnar**.",
        "query,rate,store,why; charge an order,50/s,relational+,source of truth; latest messages,30k/s,wide-column+,source of truth; search by words,2k/s,search index*,rebuildable; sales by month,1/min,columnar*,rebuildable :: Mark which copies are derived. You must be able to rebuild those.",
        "query,rate,store,why; charge an order,50/s,relational+,source of truth; latest messages,30k/s,relational?,fine below ~10k/s; search by words,2k/s,relational?,fine for a small catalogue; sales by month,1/min,replica?,fine for small data :: !!The table shows where you may end up. Start with one relational database and split only when a row's rate forces it.",
    ]);

    flow("q-message-key", "Reading conversation c1 with two different keys", "a:API@0,1.5 n1:Node_1@1.6,0 n2:Node_2@1.6,1 n3:Node_3@1.6,2 n4:Node_4@1.6,3", "a>n1 a>n2 a>n3 a>n4", {
        id: ["Key = message id", [
            "n1 n2 n3 n4 n1=m1_m7 n2=m3_m9 n3=m2_m8 n4=m5_m6 :: Messages of `c1` are spread over all nodes by random id.",
            "a* a>n1* a>n2* a>n3* a>n4* n1* n2* n3* n4* :: One read must ask **every** node.",
            "a? n1+ n2+ n3+ n4! n4=slow :: The answer waits for the slowest of them.",
            "a* n1 n2 n3 n4 a=merge_+_sort :: Then the API merges and sorts the pieces.",
            "a! n1! n2! n3! n4! :: !!30,000 reads per second become 120,000 node reads, and more nodes make it worse.",
        ]],
        conv: ["Key = conversation + month", [
            "n1 n2 n3 n4 n1=c4 n2=c1_c9 n3=c7 n4=c2 :: Each conversation lives on one node, sorted by time.",
            "a* a>n2* n2* n2=c1_newest_first :: One read asks **one** node.",
            "n2+ a+ n2=read_50_rows :: Seek to the end of the partition and read 50 rows in order.",
            "n1+ n2+ n3+ n4+ :: Other nodes stay free for other conversations.",
            "a+ n1+ n2+ n3+ n4+ :: !!Data that is read together lives together, so adding nodes adds capacity.",
        ]],
    }, { py: 66 });

    flow("hld-cache-aside", "Cache-aside: miss, hit, write, repeat", "a:App@0,1 c:Cache@1.8,0 d:Database@1.8,2", "a>c:1_get c>a a>d:2_read d>a", [
        "a* a>c* c* c=empty d=price_10 :: A read asks the cache first.",
        "c! a=miss c=empty d=price_10 :: **Miss.** Nothing is stored yet.",
        "a>d* d* a* d=price_10 c=empty :: The app reads the database, about `20 ms`.",
        "a>c* c+ c=price_10_ttl_60s a>c=3_store d=price_10 :: It stores the answer with a TTL.",
        "a* a>c* c>a* c+ c=price_10 d=price_10 :: The next thousand reads **hit** the cache, about `1 ms` each. The database is idle.",
        "a>d* d* a>d=write_12 d=price_12 c=price_10 c? :: A price change is written to the **database first**.",
        "a>c* a>c=delete c! c=deleted d=price_12 d+ :: Then the cached key is deleted.",
        "a>d* d>a* a>c* c+ c=price_12_ttl_60s d=price_12 a>c=store :: The next read misses once and loads the new price.",
        "a+ c+ d+ c=price_12 d=price_12 :: !!The database stays the truth. The cache is a disposable copy, refreshed by misses and bounded by a TTL.",
    ], { py: 74 });

    rows("q-lru", "LRU with three slots", [
        "Request: A* | Cache_(old_to_new): A* | Result: miss! :: `A` is loaded from the database.",
        "Request: B* | Cache_(old_to_new): A B* | Result: miss! :: `B` is loaded.",
        "Request: C* | Cache_(old_to_new): A B C* | Result: miss! :: The cache is now full.",
        "Request: A* | Cache_(old_to_new): B C A* | Result: hit+ :: `A` is found and moves to the recent end.",
        "Request: D* | Cache_(old_to_new): C A D* | Evicted: B! :: Full. `B` was untouched the longest, so it goes.",
        "Request: A* | Cache_(old_to_new): C D A* | Result: hit+ :: Popular `A` survives because it keeps being used.",
        "Request: B* | Cache_(old_to_new): D A B* | Evicted: C! :: `B` misses again. Unpopular items take turns.",
        "Cache_(old_to_new): D A+ B :: !!LRU keeps what is used often without counting anything. That is why a small cache can serve most reads.",
    ]);

    seq("q-cache-race", "Which goes first: the commit or the delete?", "Writer|Cache|Reader|Database", {
        wrong: ["Delete, then commit", [
            "0>1 delete price :: The writer clears the cache first.",
            "2>1 get price: miss :: A reader arrives in the gap.",
            "2>3 read price = 10 :: The database still holds the **old** price.",
            "2>1 store price = 10 :: The reader puts the old price back.",
            "0>3 commit price = 12 :: Only now does the writer commit.",
            "@1 10, no expiry :: !!The database says `12`, the cache says `10`, and nothing will ever fix it.",
        ]],
        right: ["Commit, then delete + TTL", [
            "0>3 commit price = 12 :: The writer commits first.",
            "2>1 get price: hit 10 :: A reader in the gap sees the old price for a few milliseconds.",
            "0>1 delete price :: The writer deletes the key.",
            "2>1 get price: miss :: The next reader misses.",
            "2>3 read price = 12 :: It loads the new price.",
            "2>1 store 12, ttl 60 s :: The cache is right again.",
            "@1 at most 60 s stale :: !!Commit, then delete, and let a TTL bound whatever race remains.",
        ]],
    }, { gap: 205 });

    flow("hld-presigned-upload", "Upload straight to storage", "c:Client@0,1 a:API@1.4,0 d:Database@2.8,0 b:Blob_Storage@1.4,2 w:Worker@2.8,2 e:CDN@0,2.6", "c>a:1_start a>d a>c c>b:2_bytes b>w:3_event w>d:4_ready b>e e>c", [
        "c* c>a* a* c>a=may_I_upload? :: The client asks permission. The API checks the user, type and size.",
        "a* a>d* d* d=status_pending :: A row is created with status `pending`.",
        "a>c* c* a>c=presigned_URL d=status_pending :: The API returns a URL that is valid for a few minutes and one key only.",
        "c* c>b* b* a d=status_pending c>b=2_GB :: The bytes go **directly** to storage. The API server is not involved.",
        "b>w* w* b+ d=status_pending w=check,_resize :: Storage emits an event. A worker checks the real type and makes smaller copies.",
        "w+ w>d* d+ d=status_ready b+ :: Only now is the photo visible.",
        "b>e* e* e>c* c+ d=status_ready e=cached :: Viewers read through the CDN.",
        "c! d? d=pending_for_a_day b? :: If the client vanishes mid-upload, a cleanup job removes the leftovers.",
        "c+ a+ d+ b+ w+ e+ :: !!Your servers handle permission and metadata. Storage and CDN handle the bytes.",
    ]);

    rows("q-multipart", "A 5 GB upload that drops once", {
        single: ["Single request", [
            "Sent: 10% | Stored: :: One long request begins.",
            "Sent: 50%* | Stored: :: Halfway. The server has no usable file yet.",
            "Sent: 90%! | Stored: nothing! :: The network drops at 90%.",
            "Sent: 0%? | Stored: :: Start again from the first byte.",
            "Sent: 100% | Stored: file+ | Total_sent: 9.5_GB! :: !!A drop near the end nearly doubles the work: `1,520 s` instead of `800 s`.",
        ]],
        parts: ["100 MB parts", [
            "Parts: 1* 2 3 ... 44 45 ... 50 | Stored: :: The file is cut into 50 numbered parts.",
            "Parts: 1+ 2+ 3+ ... 44+ 45* ... 50 | Stored: 44_parts :: Finished parts are safe in storage.",
            "Parts: 1+ 2+ 3+ ... 44+ 45! ... 50 | Stored: 44_parts :: The network drops during part 45.",
            "Ask: which_parts_exist? | Stored: 44_parts+ :: The client asks storage what already arrived.",
            "Parts: 1+ 2+ 3+ ... 44+ 45* ... 50 | Stored: 44_parts :: It resends only part 45.",
            "Parts: 1+ 2+ 3+ ... 44+ 45+ ... 50+ | Stored: file+ | Total_sent: 5.1_GB+ :: !!A failure costs at most one part, however large the file is.",
        ]],
    });

    bars("hld-queue-burst", "Backlog during and after a 60-second spike (thousands)", [
        "Arriving_per_s=0.6 Workers_per_s=1 Backlog=0+ :: Normal load: `600/s` arrive and workers can do `1,000/s`. The queue is empty.",
        "Arriving_per_s=5* Workers_per_s=1 Backlog=80* :: A spike of `5,000/s`. After 20 s the backlog is `80,000`.",
        "Arriving_per_s=5* Workers_per_s=1 Backlog=160? :: After 40 s: `160,000`. Users still get instant answers from the API.",
        "Arriving_per_s=5* Workers_per_s=1 Backlog=240! :: The spike ends at 60 s with `240,000` waiting.",
        "Arriving_per_s=0.6+ Workers_per_s=1 Backlog=120? :: Workers drain `400/s` more than arrives. After 5 minutes: `120,000`.",
        "Arriving_per_s=0.6+ Workers_per_s=1+ Backlog=0+ :: After 10 minutes the queue is empty again. Nothing was lost.",
        "Arriving_per_s=1.2! Workers_per_s=1 Backlog=240! :: But if arrivals stay **above** worker speed, the backlog never drains.",
        "Arriving_per_s=0.6+ Workers_per_s=1+ Backlog=0+ :: !!A queue turns a burst into a delay. It cannot fix a permanent shortage of workers.",
    ], "spike|healthy|too much|draining", "k");

    seq("q-redelivery", "Crash after the charge, before the confirmation", "Queue|Worker|Payment provider", {
        plain: ["Plain consumer", [
            "0>1 charge order 9 :: The queue delivers the message and hides it for 30 seconds.",
            "1>2 charge $25 :: The worker charges the card.",
            "@1 crash :: It crashes before confirming.",
            "@0 message visible again :: The queue saw no confirmation, so it assumes the work was not done.",
            "0>1 charge order 9 :: A second worker receives the same message.",
            "1>2 charge $25 again :: !!The customer pays `$50`. Redelivery is normal queue behaviour, not a rare bug.",
        ]],
        idem: ["Idempotent consumer", [
            "0>1 charge order 9 :: The same message arrives.",
            "1>2 charge, key=order-9 :: The worker sends the order as an idempotency key.",
            "@1 crash :: It crashes before confirming.",
            "0>1 charge order 9 :: The message is delivered again.",
            "1>2 charge, key=order-9 :: The second worker sends the same key.",
            "2>1 same receipt :: The provider recognises the key and charges nothing.",
            "1>0 confirm :: The message is removed.",
            "@2 charged once :: !!You cannot prevent duplicates, but you can make them harmless.",
        ]],
    }, { gap: 240 });

    rows("q-poison", "Three attempts, then the dead-letter queue", [
        "Queue: m1* m2 BROKEN m4 | Done: | Dead_letters: :: Workers take messages from the front.",
        "Queue: BROKEN* m4 | Done: m1+ m2+ | Dead_letters: :: Two succeed. `BROKEN` is next.",
        "Queue: m4* BROKEN_(try_2)? | Done: m1 m2 | Dead_letters: :: It fails and goes back with its attempt count.",
        "Queue: BROKEN_(try_2)* | Done: m1 m2 m4+ | Dead_letters: :: `m4` is not blocked.",
        "Queue: BROKEN_(try_3)! | Done: m1 m2 m4 | Dead_letters: :: Third and last attempt.",
        "Queue: | Done: m1 m2 m4 | Dead_letters: BROKEN! :: Parked with its error message, and someone is alerted.",
        "Queue: BROKEN_(fixed)* | Done: m1 m2 m4 | Dead_letters: :: After a code fix, dead letters can be sent through again.",
        "Queue: | Done: m1+ m2+ m4+ BROKEN+ :: !!Bound the retries and keep the evidence. One bad message must never stop the good ones.",
    ]);

    flow("hld-replication", "One leader, two followers", "w:Writes@0,0.3 l:Leader@1.3,0.3 f1:Follower_1@2.6,0 f2:Follower_2@2.6,1.2 r:Reads@3.9,0.6", "w>l l>f1:sync l>f2:async r>f1 r>f2", [
        "w l f1 f2 r l=v1 f1=v1 f2=v1 :: All copies agree on `v1`.",
        "w* w>l* l* l=v2 f1=v1 f2=v1 :: A write arrives. Only the leader takes writes.",
        "l* l>f1* f1* l=v2 f1=v2 f2=v1 :: It waits for the **synchronous** follower in another zone.",
        "w+ l+ f1+ f2? l=v2_(ack) f1=v2 f2=v1 :: Two copies exist, so the client gets its OK. Follower 2 is still behind.",
        "r* r>f2* f2? f2=v1 l=v2 f1=v2 :: A reader on follower 2 gets the **old** value. That is replication lag.",
        "l>f2* f2+ f1+ l+ l=v2 f1=v2 f2=v2 :: Milliseconds later it catches up.",
        "l! w? f1+ f2+ l=dead f1=v2 f2=v2 :: The leader dies.",
        "f1* f1=new_leader l! f2=v2 l>f1~ l>f2~ w=redirected :: Follower 1 is promoted. It has every acknowledged write.",
        "f1+ f2+ r+ l! l>f1~ l>f2~ f1=leader :: !!Replication buys read capacity and survival. Every copy still does every write, so it cannot fix a write bottleneck.",
    ]);

    flow("q-read-your-writes", "Route by the position the user last wrote", "u:Writer@0,0 o:Other_users@0,1.6 l:Leader@1.8,0 r:Replica@1.8,1.6", "u>l u>r o>r l>r:copy", [
        "u o l r l=pos_1 r=pos_1 :: Leader and replica are both at position 1.",
        "u* u>l* l* l=pos_2 r=pos_1 u=wrote_2 :: The user saves a change. The leader returns position `2`.",
        "u* u>r* r! r=pos_1_<_2 l=pos_2 u=wrote_2 :: Reloading from the replica would show the old name: it is still at 1.",
        "u* u>l* l+ l=pos_2 r=pos_1 u=wrote_2 :: So this user's read goes to the **leader**.",
        "o* o>r* r+ r=pos_1 l=pos_2 :: Everyone else keeps using the replica. They cannot tell.",
        "l>r* r* r=pos_2 l=pos_2 :: The replica catches up.",
        "u* u>r* r+ r=pos_2_>=_2 l=pos_2 :: Now the writer may use the replica again.",
        "u+ o+ l+ r+ :: !!Give the stronger guarantee only to the user who needs it, and only for as long as needed.",
    ]);

    rows("q-failover", "Leader failure on a timeline", [
        "Time: 0_s | Leader: writing+ | Follower: 200_ms_behind? | Clients: ok+ :: Normal: the follower is `200 ms` behind.",
        "Time: 1_s | Leader: crashed! | Follower: missing_400_writes! | Clients: errors! :: The leader dies. 400 acknowledged writes were never copied.",
        "Time: 6_s | Leader: check_1_failed! | Follower: waiting? | Clients: errors! :: First failed check. It could be a network hiccup.",
        "Time: 16_s | Leader: check_3_failed! | Follower: waiting? | Clients: errors! :: Third failure. Now it is declared dead.",
        "Time: 17_s | Old_leader: fenced_off* | Follower: promoting* | Clients: errors! :: First make sure the old leader cannot accept writes. Then promote.",
        "Time: 26_s | Follower: new_leader+ | Clients: reconnected+ :: Clients are redirected. Down for about `25 s`.",
        "Loss: lag_x_write_rate* | Downtime: detection_+_promotion* :: !!Synchronous copies reduce the loss. Faster detection reduces downtime but causes more false alarms.",
    ]);

    bars("hld-shard-key", "Share of writes per shard under three keys", {
        date: ["Key: order date", [
            "Shard_1=25 Shard_2=25 Shard_3=25 Shard_4=25 :: The goal: four shards with a quarter of the writes each.",
            "Shard_1=100! Shard_2=0 Shard_3=0 Shard_4=0 :: By date, **today** is one value, so one shard takes everything.",
            "Shard_1=0 Shard_2=100! Shard_3=0 Shard_4=0 :: Tomorrow the hot shard moves. It is still one shard.",
            "Shard_1=0 Shard_2=100! Shard_3=0 Shard_4=0 :: Adding shards does not help. Three of four are idle.",
            "Shard_1=0 Shard_2=100! Shard_3=0 Shard_4=0 :: !!A key that always grows sends all new writes to one place.",
        ]],
        country: ["Key: country", [
            "Shard_1=25 Shard_2=25 Shard_3=25 Shard_4=25 :: The goal again.",
            "Shard_1=40! Shard_2=20 Shard_3=20 Shard_4=20 :: One country has 40% of the orders.",
            "Shard_1=57! Shard_2=15 Shard_3=14 Shard_4=14 :: Other countries share its shard too.",
            "Shard_1=57! Shard_2=15 Shard_3=14 Shard_4=14 :: You cannot split a single value across shards.",
            "Shard_1=57! Shard_2=15 Shard_3=14 Shard_4=14 :: !!Too few distinct values and too much skew.",
        ]],
        customer: ["Key: customer id", [
            "Shard_1=25 Shard_2=25 Shard_3=25 Shard_4=25 :: The goal again.",
            "Shard_1=26+ Shard_2=24+ Shard_3=25+ Shard_4=25+ :: Many customers, none dominant: nearly even.",
            "Shard_1=26* Shard_2=24 Shard_3=25 Shard_4=25 :: `My orders` asks one shard.",
            "Shard_1=26* Shard_2=24* Shard_3=25* Shard_4=25* :: `All orders today` asks every shard. Send that question to a warehouse.",
            "Shard_1=26+ Shard_2=24+ Shard_3=25+ Shard_4=25+ :: !!Pick the key your main query already contains, and check that no single value dominates.",
        ]],
    }, "queried|even|hot", "%");

    rows("q-giant-tenant", "Isolating one giant tenant", [
        "Shard_1: giant! co4 | Shard_2: co1 co7 | Shard_3: co2 co9 | Shard_4: co3 co5 :: Every company hashes to one shard. The giant sits on shard 1.",
        "Shard_1: giant! giant! giant! co4 | Shard_2: co1 co7 | Shard_3: co2 co9 | Shard_4: co3 co5 :: It keeps growing. Shard 1 is full while others are half empty.",
        "Lookup: giant_->_4_buckets* | Shard_1: giant! co4 | Shard_2: co1 co7 | Shard_3: co2 co9 | Shard_4: co3 co5 :: Record the exception in a small lookup table.",
        "Shard_1: giant#0* co4 | Shard_2: giant#1* co1 co7 | Shard_3: giant#2* co2 co9 | Shard_4: giant#3* co3 co5 :: Its rows spread over four buckets.",
        "Query_co7: shard_2_only+ | Query_giant: 4_buckets_+_merge? :: Small tenants are unaffected. The giant pays a small merge cost.",
        "Shard_1: giant#0+ co4+ | Shard_2: giant#1+ co1+ co7+ | Shard_3: giant#2+ co2+ co9+ | Shard_4: giant#3+ co3+ co5+ :: !!Keep the simple key for everyone and treat the few outliers as explicit exceptions.",
    ]);

    flow("hld-circuit-breaker", "Circuit breaker states", "c:Caller@0,0.5 b:Breaker@1.4,0.5 s:Service@2.8,0 f:Fallback@2.8,1.4", "c>b b>s b>f", [
        "c* c>b* b+ b>s* s+ b=closed :: **Closed:** calls pass through normally.",
        "c* c>b* b? b>s* s! b=1_failure :: The service starts timing out. The breaker counts.",
        "c* c>b* b? b>s* s! b>f* f+ b=2_failures :: Each failure still costs the caller a full timeout.",
        "b! s! b=open c b>s~ :: Third failure: the breaker **opens**.",
        "c* c>b* b! b>f* f+ s? b=open b>s~ s=can_recover :: Calls now fail instantly and use the fallback. The service gets a rest.",
        "c b* b>s* s* b=half-open,_1_probe :: After the cool-down, **one** test call goes through.",
        "b! s! b=open_again b>f* f+ b>s~ :: If the probe fails, wait again.",
        "b+ s+ b>s* c+ b=closed :: If it succeeds, the breaker closes and traffic returns.",
        "c+ b+ s+ f+ :: !!A breaker turns slow failures into fast ones, which protects both sides.",
    ]);

    bars("q-slow-dependency", "Threads in use out of 200", {
        none: ["No timeout", [
            "Home_page=50+ Free=150 :: Healthy: `1,000 rps x 0.05 s = 50` threads.",
            "Waiting_on_recs=100? Free=100 :: Recommendations slows to 10 s. After 0.1 s, 100 threads are stuck.",
            "Waiting_on_recs=200! Free=0 :: After 0.2 s, all 200 are stuck.",
            "Waiting_on_recs=200! Free=0! :: Login, search and checkout share this pool. They stop too.",
            "Waiting_on_recs=200! Free=0! :: !!An optional feature took the whole site down by being slow.",
        ]],
        safe: ["Timeout + breaker + fallback", [
            "Home_page=50+ Free=150 :: Same healthy start.",
            "Waiting_on_recs=30? Home_page=50 Free=120 :: Slow again, but each call gives up after 100 ms.",
            "Waiting_on_recs=100? Home_page=50 Free=50 :: At worst `1,000 x 0.1 s = 100` threads wait. There is still room.",
            "Waiting_on_recs=0+ Home_page=50 Free=150+ :: After a few failures the breaker opens. Nobody waits any more.",
            "Fallback_served=50+ Free=150+ :: The page shows popular items instead of personal ones.",
            "Home_page=50+ Free=150+ :: !!Users lost one panel, not the page.",
        ]],
    }, "active|healthy|exhausted|waiting");

    bars("q-jitter", "Requests arriving per 100 ms after a shared failure", {
        fixed: ["Fixed 1 s delay", [
            "t=0.0s=1000! t=0.5s=0 t=1.0s=0 t=2.0s=0 capacity=100 :: 1,000 clients fail at the same instant.",
            "t=0.0s=0 t=0.5s=0 t=1.0s=1000! t=2.0s=0 capacity=100 :: One second later, all 1,000 return together.",
            "t=0.0s=0 t=0.5s=0 t=1.0s=100+ t=2.0s=0 capacity=100 :: Only 100 can be served.",
            "t=0.0s=0 t=0.5s=0 t=1.0s=0 t=2.0s=900! capacity=100 :: The other 900 return together a second later.",
            "t=0.0s=0 t=0.5s=0 t=1.0s=0 t=2.0s=900! capacity=100 :: !!A fixed delay postpones the stampede and keeps it synchronised.",
        ]],
        jitter: ["Backoff + full jitter", [
            "t=0.0s=1000! t=0.3s=0 t=0.6s=0 t=0.9s=0 capacity=100 :: The same failure.",
            "t=0.1s=100* t=0.3s=100* t=0.6s=100* t=0.9s=100* capacity=100 :: Each client picks a random moment in the first second: about 100 per 100 ms.",
            "t=0.1s=100+ t=0.3s=100+ t=0.6s=100+ t=0.9s=100+ capacity=100 :: That is close to what the server can take, so most succeed.",
            "t=1.5s=10* t=2.0s=8* t=2.5s=6* t=3.0s=4* capacity=100 :: The few that fail spread over a window twice as long.",
            "t=1.5s=10+ t=2.0s=8+ t=2.5s=6+ t=3.0s=4+ capacity=100 :: !!Randomness breaks the synchronisation, and growing windows lower the pressure.",
        ]],
    }, "arriving|served|too many");

    flow("hld-shortener", "Building the URL shortener in the order you would explain it", "u:User@0,1 lb:Balancer@1,1 s:Link_Service@2,1 c:Cache@3,0 db:Primary_DB@3,1 r:Replica@4,1 g:ID_Ranges@3,2 q:Click_Queue@2,2.2 a:Analytics@1,2.2", "u>lb lb>s s>c s>db db>r s>g s>q q>a s>r", [
        "u* u>lb* lb* lb>s* s* db* s>db* c~ r~ g~ q~ a~ :: The simplest design that works: a stateless service and one table keyed by code.",
        "s* s>g* g* s>db* db+ c~ r~ q~ a~ g=1-1000,_1001-2000 :: **Create:** the service takes the next ID from its leased range and stores the row.",
        "u* s* s>db* db! c~ r~ g q~ a~ db=12k_reads/s :: **Redirect:** 12,000 reads per second is a lot for one node.",
        "s* s>c* c* db+ r~ g q~ a~ c=95%_hits :: Links never change, so they cache perfectly. 95% hits leaves 600 reads per second.",
        "db* db>r* r* c+ g q~ a~ :: A replica gives failover and takes the cache misses if the primary dies.",
        "s* s>q* q* q>a* a* c+ db+ r+ g :: Click counts go through a queue so redirects never wait.",
        "c! s* s>r* r? db? g q a c=down :: Cache dies: the replicas must carry 12,000/s. Size them for it, or accept slower redirects.",
        "a! q? s+ u+ c+ db+ r+ g q=holding_events :: Analytics dies: events wait in the queue and redirects are unaffected.",
        "u+ lb+ s+ c+ db+ r+ g+ q+ a+ :: !!Every box answers a number or a failure from the first five minutes of the design.",
    ]);

    rows("q-code-generation", "Two servers lease ranges", [
        "Counter: next=1 | Server_A: | Server_B: :: One small table holds the next free number.",
        "Counter: next=1001* | Server_A: 1..1000* | Server_B: :: Server A leases `1..1000` in one atomic update.",
        "Counter: next=2001* | Server_A: 1..1000 | Server_B: 1001..2000* :: Server B gets the next block. The ranges cannot overlap.",
        "Counter: next=2001 | Server_A: 1* 2* 3* | Server_B: 1001* 1002* :: Both hand out numbers without talking to anyone.",
        "Raw: 1 2 3 | Scrambled: k9Xq2Zb* 4TfLm0c* Q7a1vRe* :: A one-to-one scramble hides the order (codes shown are illustrative).",
        "Counter: next=2001 | Server_A: crashed_at_412! | Server_B: 1001..2000 :: A crash wastes 588 numbers out of 3.5 trillion.",
        "Counter: next=3001 | Server_A2: 2001..3000+ | Server_B: 1001..2000+ :: !!Coordinate once per thousand IDs, not once per ID.",
    ]);

    flow("hld-recap-map", "Which part of the map answers which pressure?", "u:Users@0,1 e:CDN@1,1 l:Balancer@2,1 s:Services@3,1 c:Cache@4,0 d:Primary_DB@4,1 r:Replicas@5,1 q:Queue@4,2 w:Workers@5,2 b:Blob@1,2.2", "u>e e>l l>s s>c s>d d>r s>q q>w e>b", [
        "u* e l s c d r q w b :: The map from the first sixteen topics. Follow the pressures.",
        "u* u>e* e* e>b* b* :: **Distance and heavy files:** CDN and blob storage.",
        "l* l>s* s* s=x_N :: **App CPU:** more stateless servers behind the balancer.",
        "s* s>c* c* d+ :: **Repeated reads:** the cache.",
        "d* d>r* r* :: **More reads, or a dead primary:** replicas.",
        "d* d=split_by_key :: **Too many writes or too much data:** partition the primary.",
        "s* s>q* q* q>w* w* :: **Slow extra work and bursts:** queue and workers.",
        "u+ e+ l+ s+ c+ d+ r+ q+ w+ b+ :: !!You can point at any box and name the pressure it answers. That is High Level Design at the Basic level.",
    ], { px: 150 });

    flow("hld-cap", "One write, one broken link, two choices", "a:Client_A@0,0.5 n1:Node_1@1.2,0.5 n2:Node_2@2.8,0.5 b:Client_B@4,0.5", "a>n1 n1>n2:replicate b>n2 n2>b", {
        c: ["Choose consistency", [
            "a n1 n2 b n1=x=1 n2=x=1 :: Both nodes agree: `x = 1`.",
            "n1>n2~ n1 n2 n1=x=1 n2=x=1 ^the_link_breaks :: A partition. The nodes cannot tell a broken link from a dead peer.",
            "a* a>n1* n1* n1>n2~ n1=x=2_? n2=x=1 :: Client A wants to write `x = 2`.",
            "a! n1! n1>n2~ n1=refused n2=x=1 :: Node 1 cannot confirm it with node 2, so it refuses.",
            "b! b>n2* n2! n1>n2~ n2=refused n1=x=1 :: Node 2 refuses reads too: it cannot know whether `x` changed.",
            "n1>n2* n1+ n2+ a+ b+ n1=x=2 n2=x=2 :: The link heals, the client retries, and both nodes hold `2`.",
            "a+ n1+ n2+ b+ :: !!Nobody ever saw a wrong value, but some requests got an error.",
        ]],
        a: ["Choose availability", [
            "a n1 n2 b n1=x=1 n2=x=1 :: Both nodes agree: `x = 1`.",
            "n1>n2~ n1 n2 n1=x=1 n2=x=1 ^the_link_breaks :: The same partition.",
            "a* a>n1* n1+ n1>n2~ n1=x=2 n2=x=1 a=ok :: Node 1 accepts the write on its own.",
            "b* b>n2* n2? n1>n2~ n1=x=2 n2=x=1 b=got_1 :: Client B reads the **old** value, and gets an answer.",
            "n1 n2* n1>n2~ n1=x=2 n2=x=3 b=wrote_3 :: Client B writes `3`. The two sides now disagree.",
            "n1>n2* n1? n2? n1=2_or_3? n2=2_or_3? :: The link heals. Someone must decide which value wins, or how to merge.",
            "a+ n1+ n2+ b+ :: !!Every request got an answer. The price is stale reads and a merge rule you must design.",
        ]],
    }, { px: 150 });

    rows("q-cap-merge", "Merging two carts after a partition", [
        "Side_1: book | Side_2: book :: Both sides start with the same cart.",
        "Side_1: book pen* | Side_2: book :: During the split, the phone adds a pen on side 1.",
        "Side_1: book pen | Side_2: book lamp* :: The laptop adds a lamp on side 2.",
        "Last_write_wins: book lamp+ | Lost: pen! :: Side 2 wrote later, so its version replaces the other. The pen vanishes silently.",
        "Union: book+ pen+ lamp+ | Lost: :: A union keeps every addition.",
        "Side_1: book pen removed_lamp? | Union: book pen lamp! :: But a union can bring back removed items. Deletions need their own records (tombstones).",
        "Rule: match_the_merge_to_the_meaning+ :: !!Availability during a partition moves the work to the merge. Design that rule before choosing AP.",
    ], "added|kept|lost|careful");

    seq("hld-fencing", "A paused lease holder and a fencing token", "Client 1|Lock service|Client 2|Storage", [
        "0>1 acquire :: Client 1 asks for the lease.",
        "1>0 ok, token 33 :: It gets the lease for 30 seconds with token `33`.",
        "@0 60 s pause :: Client 1 freezes. Its clock-based checks freeze too.",
        "@1 lease expires :: The lock service hears nothing and frees the lease.",
        "2>1 acquire :: Client 2 asks.",
        "1>2 ok, token 34 :: It gets token `34`.",
        "2>3 write, token 34 :: Storage accepts it and remembers `34`.",
        "0>3! write, token 33 :: Client 1 wakes up and still believes that it holds the lease.",
        "3>0 rejected: 33 < 34 :: !!The lease decides who *should* act. The fencing token at the storage decides who *can*.",
    ], { gap: 200 });

    grid("q-quorum", "Three settings, one dead node", [
        "setting,node 1,node 2,node 3,result; W=3 R=1,v2*,v2*,v2*,write waits for all; W=2 R=2,-,-,-,; W=1 R=1,-,-,-, :: **W=3:** the write goes to every node, so any single node gives a fresh read.",
        "setting,node 1,node 2,node 3,result; W=3 R=1,v2,v2,down!,writes blocked!; W=2 R=2,-,-,-,; W=1 R=1,-,-,-, :: But one dead node blocks all writes.",
        "setting,node 1,node 2,node 3,result; W=3 R=1,v2,v2,down!,writes blocked; W=2 R=2,v2*,v2*,v1,write ok; W=1 R=1,-,-,-, :: **W=2:** two confirmations are enough. Node 3 is behind.",
        "setting,node 1,node 2,node 3,result; W=3 R=1,v2,v2,down!,writes blocked; W=2 R=2,v2,v2*,v1*,read picks v2+; W=1 R=1,-,-,-, :: **R=2:** any two nodes include one with `v2`. The newer version wins.",
        "setting,node 1,node 2,node 3,result; W=3 R=1,v2,v2,down!,writes blocked; W=2 R=2,v2+,v2+,down!,both still work+; W=1 R=1,-,-,-, :: With one node down, both reads and writes continue.",
        "setting,node 1,node 2,node 3,result; W=3 R=1,v2,v2,down!,writes blocked; W=2 R=2,v2+,v2+,down!,both still work+; W=1 R=1,v2*,v1,v1*,may read v1! :: **W=1 R=1:** fast, but the sets may not meet, so a read can miss the write.",
        "setting,fresh,survives 1 down,use for; W=3 R=1,yes+,reads only,config read everywhere; W=2 R=2,yes+,both+,general data; W=1 R=1,no!,both+,metrics and logs :: !!Overlap gives freshness; slack gives availability. Choose per workload.",
    ]);

    flow("q-election", "A split cluster can have only one working leader", "n1:n1_leader@0,0 n2:n2@0,1.4 n3:n3@2,0 n4:n4@3,0.7 n5:n5@2,1.4", "n1>n2 n1>n3 n3>n4 n3>n5 n4>n5", [
        "n1* n2 n3 n4 n5 n1=term_4 :: `n1` leads in term 4. It needs three votes for every decision.",
        "n1>n3~ n1 n2 n3 n4 n5 ^the_network_splits :: The cluster splits into two and three nodes.",
        "n1* n2* n1>n3~ n1>n2* n1=2_of_5 :: `n1` can reach only one other node: two votes out of five.",
        "n1! n2! n1>n3~ n1=cannot_commit :: Two is not a majority, so `n1` cannot confirm any write.",
        "n3* n3>n4* n3>n5* n4 n5 n1>n3~ n3=asks,_term_5 n1! n2! :: `n3` hears no leader and starts an election for term 5.",
        "n3+ n4+ n5+ n1>n3~ n3=leader,_3_of_5 n1! n2! :: Three votes: a majority of the **whole** cluster.",
        "n1>n3* n3+ n4+ n5+ n1? n2? n1=sees_term_5 :: The network heals. `n1` sees a higher term and steps down.",
        "n1+ n2+ n3+ n4+ n5+ n3=leader n1=follower :: !!Two majorities of the same cluster always share a node, so two leaders cannot both make progress.",
    ]);

    grid("hld-hash-ring", "Which keys move when node D joins?", {
        mod: ["hash % N", [
            "key hash,hash % 3,owner; 25,1,B; 48,0,A; 55,1,B; 80,2,C; 91,1,B :: Three nodes. The owner is `hash % 3`.",
            "key hash,hash % 3,owner,hash % 4,new owner; 25,1,B,1*,B+; 48,0,A,0*,A+; 55,1,B,3*,D!; 80,2,C,0*,A!; 91,1,B,3*,D! :: Add node D and every key is recomputed with `% 4`.",
            "key hash,owner,new owner,moved?; 25,B,B+,no; 48,A,A+,no; 55,B,D!,yes; 80,C,A!,yes; 91,B,D!,yes :: Three of five move here. Key 80 even moves between two **old** nodes.",
            "nodes,keys that move; 3 to 4,75%!; 4 to 5,80%!; 9 to 10,90%! :: On average `N / (N + 1)` of the keys move.",
            "nodes,keys that move; 3 to 4,75%!; 4 to 5,80%!; 9 to 10,90%! :: !!Larger clusters move even more. For a cache, this is a flush of nearly everything.",
        ]],
        ring: ["Consistent hashing", [
            "position,what; 10,node A; 25,key; 40,node B; 48,key; 55,key; 75,node C; 80,key; 91,key :: Put nodes and keys on one ring. A key belongs to the next node down the list.",
            "position,what,owner; 10,node A,; 25,key,B+; 40,node B,; 48,key,C+; 55,key,C+; 75,node C,; 80,key,A+; 91,key,A+ :: Key 25 goes to B, 48 and 55 to C. Keys 80 and 91 wrap around to A.",
            "position,what,owner; 10,node A,; 25,key,B; 40,node B,; 48,key,C; 55,key,C; 60,node D*,joins; 75,node C,; 80,key,A; 91,key,A :: Node D joins at position 60.",
            "position,what,owner; 10,node A,; 25,key,B; 40,node B,; 48,key,D!; 55,key,D!; 60,node D*,; 75,node C,; 80,key,A; 91,key,A :: Only keys between B and D move: 48 and 55.",
            "position,what,owner; 10,node A,; 25,key,B+; 40,node B,; 48,key,D; 55,key,D; 60,node D,; 75,node C,; 80,key,A+; 91,key,A+ :: Everything else stays where it was.",
            "position,what; 10,A1; 22,D1; 31,B1; 40,C1; 58,A2; 67,B2; 75,D2; 88,C2 :: With many points per node, the new node takes a little from **everyone**.",
            "nodes,keys that move; 3 to 4,25%+; 4 to 5,20%+; 9 to 10,10%+ :: !!Only about `1 / (N + 1)` of the keys move, all of them to the new node.",
        ]],
    });

    flow("q-hot-key", "100,000 reads per second for one key", "s1:App_1@0,0 s2:App_2@0,1 s3:App_50@0,2 n1:Cache_A@2,0 n2:Cache_B@2,1 n3:Cache_C@2,2", "s1>n2 s2>n2 s3>n2", {
        nodes: ["More cache nodes", [
            "s1* s2* s3* s1>n2* s2>n2* s3>n2* n1 n2* n3 :: Every server asks for `celeb`, and the hash sends all of them to node B.",
            "n2! n2=100k/s n1=5k/s n3=5k/s s1 s2 s3 :: Node B can do 80,000 per second. It falls behind.",
            "s1! s2! s3! n2! n2=timeouts n1 n3 :: Requests for **other** keys on node B suffer too.",
            "n1+ n3+ n2! n2=still_100k/s n1=1k/s n3=1k/s :: Add ninety nodes. Other keys spread out, this one does not.",
            "n1 n2! n3 :: !!Hashing spreads keys, not requests for the same key.",
        ]],
        local: ["Local micro-cache", [
            "s1* s2* s3* n1 n2 n3 s1=1_s_copy s2=1_s_copy s3=1_s_copy :: Give every app server its own copy, valid for one second.",
            "s1* s1>n2* n2* s2 s3 n1 n3 s1=miss :: The first request in each second asks node B.",
            "s1+ s1=2,000_hits n2 s2 s3 n1 n3 :: The other two thousand on this server are answered from its own memory.",
            "s1+ s2+ s3+ s1>n2* s2>n2* s3>n2* n2+ n2=50/s n1 n3 :: 50 servers ask once per second each: 50 reads per second.",
            "s1+ s2+ s3+ n1+ n2+ n3+ n2=50/s :: !!Load on the hot node now depends on the number of servers, not on how famous the key is.",
        ]],
    });

    seq("q-reshard", "Moving partition 7 from node A to node B", "Router|Node A|Node B", [
        "0>1 reads and writes :: All traffic for partition 7 goes to node A.",
        "1>2 snapshot at log 100 :: A sends a copy taken at log position 100. This takes minutes.",
        "0>1 writes 101..180 :: Writes continue on A during the copy.",
        "1>2 replay 101..180 :: B replays what it missed.",
        "1>2 replay 181..182 :: The gap shrinks to a few entries.",
        "@1 pause writes ~50 ms :: Only now are writes held for a moment.",
        "1>2 replay 183, equal :: B has everything.",
        "0>2 map v2: p7 -> B :: The routing map gets a new version. Traffic goes to B.",
        "@1 keep copy, then drop :: !!Long copy, short pause. The routing version tells late routers to refresh.",
    ], { gap: 240 });

    flow("hld-stampede", "A hot key expires", "u:10k_rps@0,1 c:Cache@1.5,1 d:Database@3,1 r:Refresher@2.2,2.2", "u>c c>d c>r r>d", {
        herd: ["Unprotected", [
            "u* u>c* c+ d r~ c=home:_fresh :: 10,000 reads per second, all hits. The database is idle.",
            "u* u>c* c! d r~ c=home:_expired :: The key expires.",
            "u* u>c* c! c>d* d* r~ d=100_queries :: After 10 ms, 100 identical queries are running.",
            "c>d* d! c! r~ d=2,000_queries :: The database slows down, so each rebuild takes longer.",
            "c>d* d! c! u! r~ d=5,000_queries :: A longer rebuild lets in even more misses.",
            "u! c! d! r~ d=overloaded :: !!One expired key can stop a database. The slower it gets, the worse the stampede.",
        ]],
        safe: ["Single flight + stale", [
            "u* u>c* c+ d r c=home:_fresh :: The same traffic.",
            "u* u>c* c? d r c=soft_expired,_still_usable :: The **soft** expiry passes. The value may still be served.",
            "c? c>r* r* u r=got_the_lock d :: One request takes the lock and starts a refresh.",
            "u+ u>c* c? r* r>d* d* d=1_query c=serving_old_value :: Everyone else gets the old value without waiting.",
            "c+ r+ d+ c=home:_new :: 500 ms later the new value is stored.",
            "c? r! d! u+ c=old_value_until_hard_expiry :: If the refresh fails, users still get the old value.",
            "u+ c+ d+ r+ :: !!One query instead of 5,000, and nobody waited.",
        ]],
    });

    bars("q-cold-cache", "Successful requests while an empty cache warms up", {
        open: ["Let everything in", [
            "Success=98+ DB_queries_(k/s)=1 :: Before the restart: 98% hits and `1,000` database queries per second.",
            "Success=0! DB_queries_(k/s)=50! :: The cache restarts empty and all `50,000` go to the database.",
            "Success=0! DB_queries_(k/s)=50! :: It can handle 3,000. Nearly every query times out.",
            "Success=0! DB_queries_(k/s)=50! :: Timed-out queries fill nothing, so the hit rate stays at zero.",
            "Success=0! DB_queries_(k/s)=50! :: !!The system is stuck: the cache cannot fill until load falls, and load cannot fall until the cache fills.",
        ]],
        capped: ["Admit 3,000 misses/s", [
            "Success=6! DB_queries_(k/s)=3* :: Only `3,000` misses per second are admitted. The rest get a fast error.",
            "Success=30? DB_queries_(k/s)=3* :: After 10 s, every admitted miss has filled a key.",
            "Success=65? DB_queries_(k/s)=3* :: After 30 s about two thirds of all requests succeed.",
            "Success=89? DB_queries_(k/s)=3* :: After 60 s, more hits leave more room.",
            "Success=97+ DB_queries_(k/s)=2+ :: Before 2 minutes are over, nearly all traffic is served.",
            "Success=98+ DB_queries_(k/s)=1+ :: !!Limit the misses to what the database can take, and the cache refills by itself.",
        ]],
    }, "limited on purpose|healthy|failing|recovering");

    flow("hld-saga", "Order saga with an orchestrator", "o:Orchestrator@1.3,0 s:Stock@0,1.6 p:Payment@1.3,1.6 c:Courier@2.6,1.6 d:Saga_State@2.9,0", "o>s o>p o>c o>d", {
        ok: ["Everything succeeds", [
            "o* o>d* d* d=started :: The orchestrator stores that a saga has begun.",
            "o* o>s* s* s=reserved d=reserving :: Step 1: reserve stock. Easy to undo.",
            "s+ o* o>p* p* s=reserved p=authorised d=stock_ok :: Step 2: authorise the card, without taking the money yet.",
            "s+ p+ o* o>c* c* s=reserved p=authorised c=booked d=payment_ok :: Step 3: book the courier.",
            "s+ p* c+ o>p* s=reserved p=captured c=booked d=all_ok :: Then capture the payment: the point of no return.",
            "o+ d+ s+ p+ c+ d=completed :: !!Each service committed locally. The stored state always tells you where the order is.",
        ]],
        fail: ["Courier fails", [
            "o* o>s* s* s=reserved d=reserving :: Step 1 succeeds.",
            "s+ o* o>p* p* s=reserved p=authorised d=stock_ok :: Step 2 succeeds.",
            "s+ p+ o* o>c* c! s=reserved p=authorised c=no_driver d=payment_ok :: Step 3 fails for good.",
            "o? o>d* d* s=reserved p=authorised c=no_driver d=compensating :: The orchestrator stores that it now goes backwards.",
            "o* o>p* p? p=voided s=reserved d=compensating c=no_driver :: Undo step 2: void the card authorisation.",
            "o* o>s* s? s=released p=voided d=compensating c=no_driver :: Undo step 1: release the stock.",
            "o+ d+ s+ p+ c! d=cancelled s=released p=voided :: !!Compensate in reverse order. A compensation is a new action, and it is retried until it succeeds.",
        ]],
    });

    seq("q-outbox", "From one commit to one email", "Order service|Database|Relay|Email service", [
        "0>1 tx: order 1 + event 77 :: One transaction writes the order **and** the event.",
        "@0 crash is harmless now :: Whatever happens to the service, the event is stored.",
        "2>1 read unsent events :: The relay finds event 77.",
        "2>3 event 77 :: It publishes the event.",
        "3>1 inbox: insert 77, send email :: The consumer records the ID and sends the email.",
        "@2 crash before marking :: The relay dies before it can mark the row as sent.",
        "2>3 event 77 again :: After restarting, it publishes the same event again.",
        "@3 77 already in inbox: skip :: The consumer recognises the ID and does nothing.",
        "2>1 mark 77 sent :: !!At least once from the outbox, plus deduplication at the consumer, gives one effect.",
    ], { gap: 215 });

    rows("hld-stream-views", "One log, three readers with their own positions", [
        "Log: placed:9 placed:10 | Search_(pos_0): | Sales_(pos_0): 0 | Email_(pos_0): :: Two events are in the log. Nobody has read them yet.",
        "Log: placed:9+ placed:10+ | Search_(pos_2): 9 10* | Sales_(pos_2): 55* | Email_(pos_1): sent:9* :: Each reader moves at its own speed.",
        "Log: placed:9 placed:10 cancelled:9* | Search_(pos_3): 9_cancelled* 10 | Sales_(pos_2): 55? | Email_(pos_2): sent:9 sent:10 :: A new fact is appended. Search already knows it, Sales does not yet: that is **lag**.",
        "Log: placed:9 placed:10 cancelled:9 | Search_(pos_3): 9_cancelled 10 | Sales_(pos_3): 15+ | Email_(pos_3): sent:9 sent:10 cancelled:9+ :: All readers have caught up.",
        "Log: placed:9 placed:10 cancelled:9 | Search_(pos_3): 9_cancelled 10 | Sales_(pos_3): wrong! | Email_(pos_3): sent :: A bug corrupts the sales view.",
        "Log: placed:9* placed:10* cancelled:9* | Sales_(pos_0): 0? | Search_(pos_3): untouched+ :: Fix the code, reset that reader to 0, and replay.",
        "Log: placed:9 placed:10 cancelled:9 | Sales_(pos_3): 15+ | Fraud_(pos_0): new_team* :: A new team can start from the beginning, without asking the producer.",
        "Log: truth+ | Search: view+ | Sales: view+ | Email: view+ | Fraud: view+ :: !!Keep facts once in a log, and treat everything else as a view you can rebuild.",
    ], "just changed|correct|wrong|behind");

    rows("q-partition-order", "Where do the events of order 9 go?", {
        rr: ["Round robin", [
            "P0: placed:9* | P1: placed:10 | P2: | P3: :: Events are dealt out like cards.",
            "P0: placed:9 | P1: placed:10 | P2: shipped:9* | P3: shipped:10 :: `shipped:9` lands on a different partition from `placed:9`.",
            "P0: placed:9? | P1: placed:10? | P2: shipped:9* | P3: shipped:10* | Processed: shipped:9! :: The consumer of P2 is faster.",
            "P0: | P1: | P2: | P3: | Processed: shipped:9! shipped:10! placed:9 placed:10 :: The system ships orders that do not exist yet.",
            "Processed: shipped:9! shipped:10! placed:9 placed:10 :: !!There is no order between partitions.",
        ]],
        key: ["Key = order id", [
            "P0: | P1: placed:9* | P2: placed:10* | P3: :: The partition comes from the order ID.",
            "P0: | P1: placed:9 shipped:9* | P2: placed:10 shipped:10* | P3: :: All events of one order share a partition.",
            "P1: placed:9 shipped:9 | P2: placed:10 shipped:10 | Processed: placed:10+ shipped:10+ :: P2 is faster, and that is fine.",
            "Processed: placed:10+ shipped:10+ placed:9+ shipped:9+ :: Each order is in sequence. Different orders may interleave.",
            "Rule: key_=_what_must_stay_in_order+ :: !!Partition by the entity whose history must stay in order.",
        ]],
    });

    grid("hld-snowflake", "Three machines generate IDs without talking", [
        "machine,time (ms),machine bits,sequence,ID order; M1,5,1,0*,1st :: Machine 1 creates an ID in millisecond 5. Sequence starts at 0.",
        "machine,time (ms),machine bits,sequence,ID order; M1,5,1,0,1st; M1,5,1,1*,2nd :: Another in the same millisecond: the sequence rises.",
        "machine,time (ms),machine bits,sequence,ID order; M1,5,1,0,1st; M1,5,1,1,2nd; M2,5,2*,0,3rd :: Machine 2 in the same millisecond: the machine bits differ, so no clash.",
        "machine,time (ms),machine bits,sequence,ID order; M1,5,1,0,1st; M1,5,1,1,2nd; M2,5,2,0,3rd; M1,6*,1,0,4th+ :: Next millisecond: the time bits are the highest, so this ID is larger than all before.",
        "machine,time (ms),machine bits,sequence,ID order; M1,6,1,0,4th; M3,4*,3,0,before 1st! :: Machine 3 has a slow clock. Its ID is unique but sorts **too early**.",
        "machine,time (ms),what happens; M1,6,last ID issued; M1,2!,clock jumped back :: Machine 1's clock jumps back. It could repeat old IDs.",
        "machine,time (ms),what happens; M1,6,last ID issued; M1,2!,refuse or wait*; M1,7,continue+ :: So the generator refuses until the clock has passed its last value.",
        "property,holds?; unique,yes+; no coordination,yes+; sorted by time,roughly* :: !!Uniqueness is guaranteed. Order is only as good as the clocks.",
    ]);

    flow("q-version-vector", "Newer version or real conflict?", "b:Base_A1_B0@0,1 a:Replica_A@1.6,0 r:Replica_B@1.6,2 m:Result@3.2,1", "b>a b>r a>m r>m a>r:sync", {
        seqd: ["B syncs first", [
            "b* a r m~ a=A1_B0 r=A1_B0 :: Both replicas start from the same version.",
            "b a>r* a r* m~ a=A1_B0 r=A1_B0_synced :: B makes sure that it has everything A has.",
            "r* m~ a=A1_B0 r=A1_B1 :: B edits: its own counter rises.",
            "a>m* r>m* m* a=A1_B0 r=A1_B1 m=compare :: `B` is ahead in B and equal in A.",
            "r+ m+ a r=A1_B1 m=B_is_newer a=A1_B0 :: !!Greater or equal everywhere means newer. Replace without asking.",
        ]],
        conc: ["Independent edits", [
            "b* a r m~ a>r~ a=A1_B0 r=A1_B0 :: The same start, but no contact between them.",
            "a* m~ a>r~ a=A2_B0 r=A1_B0 :: A edits its copy.",
            "r* a m~ a>r~ a=A2_B0 r=A1_B1 :: B edits its copy without knowing about A's edit.",
            "a>m* r>m* m* a>r~ a=A2_B0 r=A1_B1 m=compare :: A is ahead in A. B is ahead in B.",
            "m! a? r? a>r~ a=A2_B0 r=A1_B1 m=conflict :: Neither contains the other: these edits were **concurrent**.",
            "m+ a+ r+ a>r~ m=A2_B1_merged :: !!Detect the conflict, merge, and store the combined vector. A timestamp would have dropped one edit.",
        ]],
    });

    rows("hld-bloom", "A Bloom filter with 10 bits and 3 hashes", [
        "Bits: 0 0 0 0 0 0 0 0 0 0 | Action: empty :: Ten bits, all zero.",
        "Bits: 0 1* 0 0 1* 0 0 1* 0 0 | Action: add_cat_->_1,4,7* :: Adding `cat` sets the three bits its hashes point to.",
        "Bits: 0 1 1* 0 1* 0 0 1 0 1* | Action: add_dog_->_2,4,9* :: `dog` sets 2, 4 and 9. Bit 4 was already set.",
        "Bits: 0 1 1 0 1+ 0 0 1+ 0 1 | Action: cat?_->_1,4,7_all_set+ :: Is `cat` present? All three bits are set: **probably yes**.",
        "Bits: 0 1 1? 0! 1 0 0 1 0 1 | Action: owl?_->_2,3,8! :: Is `owl` present? Bit 3 is zero: **definitely not**. No disk read needed.",
        "Bits: 0 1? 1? 0 1 0 0 1 0 1? | Action: fox?_->_1,2,9_all_set? :: `fox` was never added, but others set its bits: a **false positive**.",
        "Bits: 0 1 1 0 1 0 0 1 0 1 | Action: delete_cat?! :: Clearing bits 1, 4, 7 would also break `dog`. Plain Bloom filters cannot delete.",
        "No: always_right+ | Yes: right_~99%_of_the_time? :: !!Use it where a wrong yes costs a little extra work and nothing more.",
    ], "being set|match|no match|maybe");

    rows("q-hll", "Counting distinct visitors with four registers", [
        "Registers: 0 0 0 0 | Item: :: Real implementations use thousands of registers. Four show the idea.",
        "Registers: 0 0 2* 0 | Item: ana_->_reg_2,_hash_01... :: `ana` hashes to register 2. Her hash has 1 leading zero, so store 2.",
        "Registers: 5* 0 2 0 | Item: bob_->_reg_0,_hash_00001... :: `bob` has 4 leading zeros. That is rare, so it hints at more visitors.",
        "Registers: 5 0 2~ 0 | Item: ana_again+ :: `ana` returns. Same hash, same register, same value: **nothing changes**.",
        "Registers: 5 1* 2 3* | Item: eve_dan :: Others fill the remaining registers.",
        "Monday: 5 1 2 3 | Tuesday: 2 4 2 1 | Merged: 5+ 4+ 2+ 3+ :: To combine days, take the **maximum** of each register.",
        "Memory: 12_KB+ | Error: ~0.8%+ | Exact_set: 80_MB! :: !!A fixed few kilobytes count billions of distinct items, and days merge without double counting.",
    ], "just updated|good|expensive");

    bars("hld-queue-curve", "Time in system for a 10 ms request (ms)", [
        "50%_busy=20+ :: At 50% busy a request spends `20 ms`: 10 waiting, 10 working.",
        "50%_busy=20+ 70%_busy=33+ :: At 70% it is `33 ms`. Still comfortable.",
        "50%_busy=20+ 70%_busy=33+ 80%_busy=50* :: At 80%: `50 ms`. The curve begins to bend.",
        "50%_busy=20+ 70%_busy=33+ 80%_busy=50 90%_busy=100? :: At 90%: `100 ms`, ten times the actual work.",
        "50%_busy=20+ 70%_busy=33+ 80%_busy=50 90%_busy=100? 95%_busy=200! :: Five more points of load, and it doubles.",
        "50%_busy=20+ 70%_busy=33+ 80%_busy=50 90%_busy=100? 95%_busy=200! 97%_busy=333! :: At 97%: `333 ms`. Small changes in load now have huge effects.",
        "50%_busy=20+ 70%_busy=33+ 80%_busy=50 90%_busy=100? 95%_busy=200! 97%_busy=333! :: !!The last 20% of capacity is not free. Plan for 60 to 70% and use the rest for surprises.",
    ], "bending|comfortable|dangerous|warning", " ms");

    bars("q-goodput", "Per second at 150 arriving, 100 possible", {
        open: ["Unbounded queue", [
            "Useful=100+ Wasted=0 Rejected=0 Queue=50? :: First second: 100 done, 50 waiting.",
            "Useful=100+ Wasted=0 Rejected=0 Queue=100? :: The queue already holds one second of work.",
            "Useful=100? Wasted=0 Rejected=0 Queue=150! :: New arrivals will wait longer than their timeout.",
            "Useful=0! Wasted=100! Rejected=0 Queue=200! :: From now on, every finished request was abandoned earlier.",
            "Useful=0! Wasted=100! Rejected=0 Queue=3000! :: After a minute the queue holds 30 seconds of dead work. Even after the peak it takes long to clear.",
            "Useful=0! Wasted=100! Rejected=0 Queue=3000! :: !!The server was busy all the time and helped nobody.",
        ]],
        bounded: ["Bounded queue", [
            "Useful=100+ Wasted=0 Rejected=0 Queue=50? :: First second: the same.",
            "Useful=100+ Wasted=0 Rejected=50* Queue=50? :: The queue is full. 50 requests get an instant `503`.",
            "Useful=100+ Wasted=0 Rejected=50* Queue=50? :: Accepted requests wait at most half a second.",
            "Useful=100+ Wasted=0 Rejected=50* Queue=50? :: This state is stable. It can last for hours.",
            "Useful=100+ Wasted=0 Rejected=0 Queue=0+ :: When the peak ends, the queue empties within a second.",
            "Useful=100+ Wasted=0+ Rejected=50 Queue=50 :: !!A short queue and a fast no keep the server useful at any load.",
        ]],
    }, "refused quickly|useful|useless|waiting");

    flow("hld-metastable", "Stable, vulnerable, metastable", "s:Stable@0,0.4 v:Vulnerable@1.4,0.4 m:Metastable@2.9,0.4 t:Trigger@2.1,1.7 l:Retry_loop@3.6,1.7", "s>v:load_rises v>s:load_falls v>m:trigger t>m l>m m>l m>s", [
        "s* v m t~ l~ m>s~ s=load_40% :: **Stable:** a short problem heals by itself.",
        "s>v* v* s m t~ l~ m>s~ v=load_70% :: Traffic grows. Everything still looks healthy, but there is less slack: **vulnerable**.",
        "v* m t l~ m>s~ v=runs_like_this_for_months :: Many systems run here on purpose, because it is cheaper.",
        "t* t>m* v>m* m? v l~ m>s~ t=10_s_slowdown :: A small trigger arrives.",
        "m! m>l* l* l>m* t? s v m>s~ l=load_x3 :: Failures cause retries, and retries cause failures.",
        "m! l! l>m* m>l* t~ s v m>s~ m=still_down :: The trigger is over. The system **stays down**, because the loop feeds itself.",
        "m! l! s v t~ m>s~ m=restart_does_not_help :: Restarting servers leaves the load unchanged.",
        "m* m>s* s* l~ t~ v m=drop_80%_of_load :: Only a strong push works: remove load until the loop breaks.",
        "s+ v m t~ l~ m>s~ :: !!The trigger starts the outage; the loop keeps it alive. Find the loops before they find you.",
    ], { px: 150 });

    bars("q-retry-loop", "Load on a database with capacity 1,000", {
        none: ["Unlimited retries", [
            "Load=700+ Capacity=1000 Useful=700+ :: Normal: 700 requests, all succeed.",
            "Load=700? Capacity=300! Useful=129! :: Capacity drops to 300. Most requests time out.",
            "Load=2100! Capacity=300! Useful=43! :: Every failure is retried up to twice more: load triples.",
            "Load=2100! Capacity=1000+ Useful=476! :: The slowdown ends after 10 s. Capacity is back, but load is still 2,100.",
            "Load=2100! Capacity=1000 Useful=476! :: Overload causes timeouts, timeouts cause retries.",
            "Load=2100! Capacity=1000 Useful=476! :: !!A 10-second trigger created a permanent outage.",
        ]],
        budget: ["10% retry budget", [
            "Load=700+ Capacity=1000 Useful=700+ :: Normal traffic again.",
            "Load=700? Capacity=300! Useful=129! :: The same slowdown.",
            "Load=770? Capacity=300! Useful=117! :: Retries are capped at 70 per second.",
            "Load=770+ Capacity=1000+ Useful=770+ :: Capacity returns, and load is already below it.",
            "Load=700+ Capacity=1000 Useful=700+ :: One second later everything is normal.",
            "Load=700+ Capacity=1000+ Useful=700+ :: !!If normal load plus all permitted retries fits into capacity, the loop cannot hold.",
        ]],
    }, "active|healthy|failing|raised");

    rows("hld-shuffle-shard", "One poisonous customer, eight workers", {
        fixed: ["Fixed pairs", [
            "Workers: w1 w2 w3 w4 w5 w6 w7 w8 | Pair_1: Rose Lily Iris :: Eight workers in four fixed pairs. Rose, Lily and Iris share pair 1.",
            "Workers: w1* w2* w3 w4 w5 w6 w7 w8 | Pair_1: Rose* Lily Iris :: Rose sends a request that crashes any worker.",
            "Workers: w1! w2* w3 w4 w5 w6 w7 w8 | Pair_1: Rose* Lily? Iris? :: Worker 1 dies. The request is retried on worker 2.",
            "Workers: w1! w2! w3 w4 w5 w6 w7 w8 | Pair_1: Rose! Lily! Iris! :: Both are dead. Everyone on pair 1 is down.",
            "Workers: w1! w2! w3+ w4+ w5+ w6+ w7+ w8+ | Down: 25%_of_customers! :: !!Fixed shards limit the damage to one quarter. That is still a lot.",
        ]],
        shuffle: ["Shuffle shards", [
            "Workers: w1 w2 w3 w4 w5 w6 w7 w8 | Rose: w2 w5 | Lily: w2 w7 | Iris: w5 w8 | Fern: w1 w3 :: Every customer gets a random pair.",
            "Workers: w1 w2* w3 w4 w5* w6 w7 w8 | Rose: w2* w5* | Lily: w2 w7 | Iris: w5 w8 | Fern: w1 w3 :: Rose sends the poison to her two workers.",
            "Workers: w1 w2! w3 w4 w5! w6 w7 w8 | Rose: w2! w5! | Lily: w2! w7+ | Iris: w5! w8+ | Fern: w1+ w3+ :: Workers 2 and 5 die.",
            "Rose: down! | Lily: retries_on_w7+ | Iris: retries_on_w8+ | Fern: untouched+ :: Lily and Iris lose one worker each and continue on the other.",
            "Down: 1_of_28_pairs+ | Degraded: hidden_by_retries? :: Only a customer with exactly the same pair would be down.",
            "8_choose_2: 28+ | 100_choose_5: 75_million+ :: !!The same machines with a different assignment give a far smaller blast radius.",
        ]],
    });

    bars("q-static-stability", "Servers available at peak (90 needed)", {
        react: ["Scale when it happens", [
            "Zone_A=30 Zone_B=30 Zone_C=30 Total=90+ :: 90 servers, exactly what the peak needs.",
            "Zone_A=0! Zone_B=30 Zone_C=30 Total=60! :: Zone A fails. 60 remain.",
            "Zone_A=0! Zone_B=30? Zone_C=30? Total=60! :: Request 30 more. So does everybody else in this region.",
            "Zone_A=0! Zone_B=30! Zone_C=30! Total=60! :: Launches are delayed, and the remaining servers run at 150%.",
            "Zone_A=0! Zone_B=0! Zone_C=0! Total=0! :: Overloaded servers start to fail as well.",
            "Zone_A=0! Zone_B=0! Zone_C=0! Total=0! :: !!The recovery plan needed something to work in the middle of an outage.",
        ]],
        fixed: ["Static stability", [
            "Zone_A=45 Zone_B=45 Zone_C=45 Total=135+ :: 135 servers, each at about two thirds of its limit.",
            "Zone_A=0! Zone_B=45 Zone_C=45 Total=90 :: Zone A fails. 90 remain.",
            "Zone_A=0! Zone_B=45+ Zone_C=45+ Total=90+ :: That is exactly enough. Nothing has to be launched.",
            "Zone_A=0? Zone_B=45+ Zone_C=45+ Total=90+ :: Replacements can arrive in an hour or tomorrow.",
            "Zone_A=45+ Zone_B=45+ Zone_C=45+ Total=135+ :: !!Pay for capacity in advance and the right reaction to a failure is to do nothing.",
        ]],
    });

    flow("hld-dr-strategies", "What exists in the second region before the disaster?", "u:Users@0,1 a:App_A@1.2,0 d:DB_A@2.4,0 a2:App_B@1.2,2 d2:DB_B@2.4,2 k:Backups@3.6,1", "u>a u>a2 a>d a2>d2 d>d2:replicate d>k k>d2:restore", {
        backup: ["Backup & restore", [
            "u* u>a* a* a>d* d* d>k* k* a2~ d2~ :: Only backups exist outside region A.",
            "a! d! u! k+ a2~ d2~ :: Region A is lost.",
            "k* d2* k>d2* a2~ d2=restoring,_hours a! d! u! :: Create a database and load the last backup.",
            "a2* a2>d2* d2+ a! d! u! a2=deploying :: Deploy the application from code.",
            "u+ u>a2* a2+ d2+ a! d! :: Service returns after hours. Data since the last backup is lost.",
            "u+ a2+ d2+ k+ a! d! :: !!Cheapest. RPO is the backup interval, RTO is hours or longer.",
        ]],
        pilot: ["Pilot light", [
            "u* u>a* a* d* d>d2* d2+ a2~ k k>d2~ :: The database is replicated all the time. Application servers in B are off.",
            "a! d! u! d2+ a2~ k k>d2~ :: Region A is lost.",
            "d2* d2=promoted a2~ a! d! u! k k>d2~ :: Promote the replica.",
            "a2* a2>d2* d2+ a2=starting,_minutes a! d! u! k k>d2~ :: Start and scale the application servers.",
            "u+ u>a2* a2+ d2+ a! d! k k>d2~ :: Service returns within tens of minutes.",
            "u+ a2+ d2+ a! d! k k>d2~ :: !!Almost no data loss. The recovery time is the time needed to start servers.",
        ]],
        warm: ["Warm standby", [
            "u* u>a* a* d* d>d2* d2+ a2+ a2=10%_size k k>d2~ :: A small but complete copy runs in region B.",
            "a! d! u! d2+ a2+ k k>d2~ :: Region A is lost.",
            "d2* a2* a2>d2* u>a2* u? a! d! d2=promoted a2=10%_size k k>d2~ :: Promote the replica and send traffic at once, at reduced capacity.",
            "a2* a2=scaling_up u? u>a2* d2+ a! d! k k>d2~ :: Scale up while serving the most important requests.",
            "u+ a2+ d2+ a! d! k k>d2~ :: !!Minutes to recover, because the path is already proven to work.",
        ]],
        active: ["Active-active", [
            "u* u>a* u>a2* a+ a2+ d+ d2+ d>d2* k k>d2~ :: Both regions serve users every day.",
            "a! d! u? a2+ d2+ k k>d2~ :: Region A is lost.",
            "u* u>a2* a2* d2* a! d! a2=full_load k k>d2~ :: Routing moves everyone to B within seconds.",
            "u+ a2+ d2+ a! d! a2=needs_headroom k k>d2~ :: B must have enough spare capacity for all of them.",
            "u+ a2+ d2+ k+ a! d! k>d2~ :: !!Almost no downtime. The price is double capacity, conflict handling, and still separate backups.",
        ]],
    }, { px: 150 });

    flow("q-home-region", "Every account has one home region", "u:User@0,0 s:Support@0,2 us:US_Region@1.5,0 eu:EU_Region@1.5,2 m:Home_Map@3,1", "u>us s>eu us>eu:forward eu>us:replicate us>m eu>m", [
        "u s us eu m m=acct-1_->_EU us=free eu=free :: Account 1 has its home in the EU. Both regions hold a copy.",
        "u* u>us* us* us>m* m* m=acct-1_->_EU us=free eu=free :: The user upgrades through the US region. It looks up the home.",
        "us* us>eu* eu* us=free eu=pro m=acct-1_->_EU :: The write is forwarded to the EU, about 90 ms.",
        "eu* eu>us* us+ us=pro eu=pro m=acct-1_->_EU u+ :: The EU applies it and replicates back.",
        "s* s>eu* eu* us=pro eu=cancelled m=acct-1_->_EU :: Support cancels through the EU: a local write.",
        "eu* eu>us* us+ us=cancelled eu=cancelled m=acct-1_->_EU :: One region decided the order, so both copies agree.",
        "eu! m* us* us=read-only eu=down m=move_home? :: If the EU fails, its accounts are read-only until someone moves their home.",
        "u+ s+ us+ eu+ m+ us=cancelled eu=cancelled :: !!One writer per record means no conflicts, and most writes are still local.",
    ]);

    bars("hld-burn-rate", "Error budget left this month", {
        fast: ["Fast burn: page", [
            "Budget_left=100+ Burn_rate=1 :: A 99.9% target allows 43 minutes of full outage in 30 days.",
            "Budget_left=100 Burn_rate=14.4! :: A bad deploy: 1.44% of requests fail. That burns budget 14.4 times too fast.",
            "Budget_left=98? Burn_rate=14.4! :: After one hour, 2% of the month is gone. Both the 1 h and the 5 min window agree: **page**.",
            "Budget_left=88! Burn_rate=14.4! :: Unanswered for six hours: 12% gone. In about two days nothing would be left.",
            "Budget_left=98+ Burn_rate=0+ :: The on-call engineer rolled back. The 5-minute window clears and the alert ends.",
            "Budget_left=98+ Burn_rate=0+ :: !!Page when the budget disappears quickly **and** the problem is still going on.",
        ]],
        slow: ["Slow leak: ticket", [
            "Budget_left=100+ Burn_rate=1 :: The same target.",
            "Budget_left=93? Burn_rate=2? :: A small bug: 0.2% errors, day after day. Nobody notices on day one.",
            "Budget_left=80? Burn_rate=2? :: After three days, 20% is gone. The 3-day window opens a **ticket**.",
            "Budget_left=33! Burn_rate=2? :: Ignored for ten days, two thirds are gone.",
            "Budget_left=0! Burn_rate=2! :: After 15 days the budget is empty. Feature releases stop.",
            "Budget_left=80+ Burn_rate=0.3+ :: !!A slow leak does not justify waking anybody, but it does need an owner this week.",
        ]],
    }, "active|healthy|serious|watch");

    bars("q-trace", "Where did 940 ms go?", [
        "gateway=940? checkout=920? pricing=820? tax_API=760? db_query=30 cart=40 :: Total durations. Each parent contains its children, so the top ones are always the longest.",
        "gateway=20* checkout=920 pricing=820 tax_API=760 db_query=30 cart=40 :: Subtract the child: the gateway itself used only `20 ms`.",
        "gateway=20 checkout=60* pricing=820 tax_API=760 db_query=30 cart=40 :: Checkout: `920 - 40 - 820 = 60 ms`.",
        "gateway=20 checkout=60 pricing=30* tax_API=760 db_query=30 cart=40 :: Pricing: `820 - 30 - 760 = 30 ms`.",
        "gateway=20+ checkout=60+ pricing=30+ tax_API=760! db_query=30+ cart=40+ :: The tax API has no children: `760 ms` are its own.",
        "gateway=20+ checkout=60+ pricing=30+ tax_API=120* db_query=30+ cart=40+ :: Cache tax rates per region and set a timeout.",
        "gateway=20+ checkout=60+ pricing=30+ tax_API=120+ db_query=30+ cart=40+ :: !!Compare self time, not total time.",
    ], "computing|fine|the cause|misleading", " ms");

    flow("hld-strangler", "Replacing a monolith one route at a time", "u:Users@0,1 r:Router@1.2,1 m:Monolith@2.6,0 p:New_Payments@2.6,2 d:Old_DB@4,0 e:Payments_DB@4,2", "u>r r>m r>p m>d p>e d>e:sync m>p", [
        "u* u>r* r* r>m* m* m>d* d* p~ e~ :: Step 1: put a router in front. All traffic still goes to the monolith.",
        "u r m d p* p>e* e* d>e* r>p~ m>p~ :: Step 2: build the new service with its **own** database and keep the data in sync.",
        "r* r>m* m+ r>p* p? m>p~ p=shadow:_compare_answers :: Step 3: send copies of real requests. Users get the old answer, and you compare both.",
        "r* r>m* m+ r>p* p* m>p~ p=1%_of_users m=99% :: Step 4: 1% of users get the new service.",
        "r* r>p* p! r>m* m+ m>p~ p=errors_->_0% m=100% :: Something is wrong: set it back to 0%. This takes seconds.",
        "r* r>p* p+ m m>p~ p=100% m=no_payments r>m* :: After the fix: 10%, 50%, 100%.",
        "m* m>p* p+ p>e* e+ d>e~ r>m* r>p* m=old_code_removed :: Step 5: other code calls the new API. Delete the old payment code.",
        "u+ r+ m+ p+ d+ e+ d>e~ :: !!Every step was small and reversible. Repeat for the next capability, or stop here.",
    ], { px: 150 });

    grid("hld-tenant-leak", "User of tenant acme lists invoices", {
        trust: ["Filter in each query", [
            "id,tenant,total; 1,acme,50; 2,globex,990; 3,acme,70 :: Two companies share one table.",
            "id,tenant,total; 1,acme+,50; 2,globex,990; 3,acme+,70 :: A correct query: `WHERE tenant = 'acme'`. Rows 1 and 3.",
            "id,tenant,total; 1,acme*,50; 2,globex!,990; 3,acme*,70 :: A new report forgets the filter: `WHERE total > 40`. Row 2 leaks.",
            "query,has filter?; 299 queries,yes+; 1 query,no! :: 299 of 300 correct is still a data breach.",
            "query,has filter?; 299 queries,yes+; 1 query,no! :: !!A rule that every developer must remember will be forgotten once.",
        ]],
        rls: ["Row-level security", [
            "id,tenant,total; 1,acme,50; 2,globex,990; 3,acme,70 :: The same table, plus a policy in the database.",
            "step,value; token,verified+; tenant,acme*; session,app.tenant = acme* :: The request sets the tenant once, from the **verified token**.",
            "id,tenant,total; 1,acme+,50; -,-,-; 3,acme+,70 :: The careless query runs, but row 2 does not exist for this session.",
            "step,value; tenant,not set!; rows returned,0+ :: No tenant set? Zero rows. It fails safely.",
            "query,result; 300 queries,filtered+; next year's queries,filtered+ :: !!Put the rule underneath all queries, so that forgetting is impossible.",
        ]],
    });

    rows("q-fair-queue", "Which job runs next?", {
        fifo: ["Shared FIFO", [
            "Queue: b1 b2 b3 b4 ... b1000 | Done: :: Tenant `big` submits 1,000 jobs.",
            "Queue: b1 b2 b3 b4 ... b1000 s1* s2* | Done: :: Tenant `small` submits two.",
            "Queue: b4 ... b1000 s1? s2? | Done: b1 b2 b3 :: Jobs run in order of arrival.",
            "Queue: s1? s2? | Done: b1 b2 b3 ... b1000 :: Small waits for all 1,000.",
            "Queue: | Done: ... b1000 s1! s2! :: !!Fair to jobs, unfair to customers.",
        ]],
        fair: ["One queue per tenant", [
            "big: b1 b2 b3 ... b1000 | small: s1 s2 | Done: :: Every tenant has a queue.",
            "big: b2 b3 ... b1000 | small: s1 s2 | Done: b1* :: Take one from big.",
            "big: b2 b3 ... b1000 | small: s2 | Done: b1 s1* :: Then one from small.",
            "big: b3 ... b1000 | small: | Done: b1 s1+ b2 s2* :: Small is finished after four jobs.",
            "big: ... b1000 | small: | Done: b1 s1+ b2 s2+ b3 b4 :: With small idle, big uses all capacity again.",
            "Rule: take_turns_between_tenants+ :: !!Big hardly notices the difference. Small notices it very much.",
        ]],
    });

    grid("hld-expand-contract", "Rename a column while two app versions run", [
        "step,name,full_name,app v1,app v2; start,Asha,-,reads name+,not deployed :: The start. Only `name` exists.",
        "step,name,full_name,app v1,app v2; 1 expand,Asha,NULL*,works+,not deployed :: **Expand:** add a nullable column. Old code does not notice.",
        "step,name,full_name,app v1,app v2; 2 write both,Asha,Asha*,works+,writes both* :: v2 writes both and still reads the old column. v1 and v2 run side by side.",
        "step,name,full_name,app v1,app v2; 3 backfill,Bob,Bob*,works+,works+ :: Copy old rows in small batches, so that nothing is locked for long.",
        "step,name,full_name,app v2,app v3; 4 read new,Asha,Asha+,works+,reads full_name* :: v3 reads the new column and still writes both. Going back to v2 is safe.",
        "step,name,full_name,app v3,app v4; 5 stop old,stale?,Asha+,works,writes full_name only* :: v4 stops writing `name`. Wait for weeks.",
        "step,full_name,app v4; 6 contract,Asha+,works+ :: **Contract:** drop `name`. This is the only step that cannot be undone.",
        "rule,why; every step works alone+,a deploy can stop anywhere; one irreversible step+,and it comes last :: !!An unsafe change is a list of safe ones that nobody has written down yet.",
    ]);

    flow("q-live-migration", "Moving a live database", "a:App@0,1 o:Old_DB@1.6,0 n:New_DB@1.6,2 c:Change_log@3,0 b:Backfill@3,2 v:Compare@3.4,1", "a>o a>n o>c c>n o>b b>n o>v n>v n>o:reverse_sync", [
        "a* a>o* o* n c~ b~ v~ n>o~ a>n~ :: All reads and writes use the old database.",
        "a>o* o+ o>c* c* c>n* n* b~ v~ n>o~ a>n~ :: First start capturing changes and send them to the new one.",
        "o>b* b* b>n* n* c>n* c+ o+ v~ n>o~ a>n~ b=2_TB_in_batches :: Then copy the existing rows. Newer rows are never overwritten.",
        "o>v* n>v* v! c+ o+ n b~ n>o~ a>n~ v=0.1%_differ :: Compare both. Differences reveal bugs in the copy.",
        "o>v* n>v* v+ c+ o+ n+ b~ n>o~ a>n~ v=0_differ :: Fix and repeat until nothing differs for days.",
        "a* a>n* n* o+ c b~ v+ n>o~ a=reads:_1%_->_100% :: Move reads step by step.",
        "a* a>n* n+ n>o* o? c~ b~ v~ a>o~ a=writes_moved :: Move writes, and replicate **backwards** so that you can still return.",
        "a+ n+ o~ c~ b~ v~ :: !!Capture before copying, compare before switching, and keep a way back until you are sure.",
    ]);

    bars("hld-purchase-mix", "Cost per day for a load of 40 servers at night and 100 by day ($)", [
        "All_on_demand=1680 :: Pay the full price for every hour: `40 x 12 + 100 x 12 = $1,680`.",
        "All_on_demand=1680 Commit_100=1440? :: Commit to the peak: `100 x 24 x $0.60`. Better, but 60 servers idle every night.",
        "All_on_demand=1680 Commit_100=1440 Commit_70=1368? :: Commit to the middle: some idle at night, some on demand by day.",
        "All_on_demand=1680 Commit_100=1440 Commit_70=1368 Commit_40=1296+ :: Commit to the base that always runs, on demand for the rest: `$1,296`.",
        "Commit_40=1296+ Interruptible_for_batch=1100* :: If part of the daytime work may be interrupted, cheaper machines save more (illustrative).",
        "All_on_demand=1680! Commit_100=1440 Commit_70=1368 Commit_40=1296+ :: !!Commit to the layer that is always busy. The break-even is the price ratio: here 60% usage.",
    ]);

    bars("q-log-tiers", "Monthly cost of one year of logs ($ thousand)", [
        "All_hot=365! :: 3,650 TB in hot storage. Nobody has looked at most of it.",
        "All_hot=365! Hot_7_days=7* :: Searches use the last week. Keep only that hot: `$7,000`.",
        "All_hot=365! Hot_7_days=7+ Cold_358_days_raw=36* :: Move the rest to object storage at a tenth of the price.",
        "All_hot=365! Hot_7_days=7+ Cold_compressed=4+ :: Compress it ten times first.",
        "Before=365! After=11+ :: Same data, same retention, 3% of the cost.",
        "Before=365! After=11+ :: !!Pay for how the data is used and not for how long it exists.",
    ], "changing|cheap|expensive", "k");

    flow("hld-token-batch", "Token batches keep the shared store quiet", "c:Client@0,1 a:Gateway_A@1.4,0 b:Gateway_B@1.4,2 r:Redis@2.9,1.7 s:Service@2.9,0", "c>a c>b a>r:take_100 b>r:take_100 a>s", [
        "c a=0_left b=0_left r* r=1000_tokens s :: The client may use 1,000 tokens per minute. Redis has them all.",
        "c* c>a* a* a>r* r* a=0_left b=0_left r=900_tokens s :: Gateway A has nothing, so it takes a batch of 100.",
        "a+ a>s* s+ c a=99_left b=0_left r=900_tokens :: The next 100 requests need no network call at all.",
        "c* c>b* b* b>r* r* a=60_left b=0_left r=800_tokens s :: Gateway B takes its own batch.",
        "a+ b+ a>s* s+ c a=12_left b=70_left r=800_tokens :: Both spend locally. Redis is idle.",
        "a* a>r* r* b c s a=0_left b=40_left r=0_tokens :: Near the end Redis is empty: A gets nothing.",
        "a! c! b? r s a=reject b=40_left r=0_tokens :: A rejects while B still has 40. **This is the inaccuracy**: small and temporary.",
        "a+ b+ r+ c s a=batches b=batches r=1/100_of_calls :: !!100 times fewer calls. The price is an error of at most gateways x batch size.",
    ], { px: 150, py: 100 });

    seq("q-limiter-race", "Count is 99, the limit is 100", "Gateway A|Redis|Gateway B", {
        race: ["Read, then write", [
            "0>1 GET :: A reads the count.",
            "1>0 99 :: One request is left.",
            "2>1 GET :: B reads before A has written.",
            "1>2 99 :: B also sees one request left.",
            "0>1 SET 100, allow :: A lets its request through.",
            "2>1! SET 100, allow :: B does too. That is request number 101.",
            "@1 stored 100, real 101 :: !!The check and the change must not be separable.",
        ]],
        lua: ["Atomic script", [
            "0>1 run take() :: A sends the whole decision to Redis.",
            "@1 99 < 100: set 100 :: Redis runs it without interruption.",
            "1>0 allowed :: A forwards its request.",
            "2>1 run take() :: B's script had to wait its turn.",
            "@1 100 = 100: reject :: Now it sees the current value.",
            "1>2! 429, retry in 12 s :: !!One round trip, no race. Move the decision to the data.",
        ]],
    }, { gap: 230 });

    flow("hld-feed-fanout", "One post, many feeds", "a:Author@0,1 p:Posts_DB@1.3,1 w:Workers@2.6,0 f:Feed_lists@3.9,0 r:Reader@3.9,2", "a>p p>w w>f f>r p>r", {
        pull: ["Pull (on read)", [
            "a* a>p* p* w~ f~ r :: Writing is trivial: store the post once.",
            "r* p w~ f~ a r=follows_300 :: A reader opens the app. They follow 300 people.",
            "r* p>r* p! w~ f~ a p=300_lookups r=waiting :: The database fetches recent posts of all 300, then merges and sorts.",
            "p! r! w~ f~ a p=21M_lookups/s r=slow :: With 70,000 readers per second that is 21 million lookups per second.",
            "a+ p! r? w~ f~ :: !!Cheap to write, expensive to read. Wrong way round when reads are 100 times more frequent.",
        ]],
        push: ["Push (on write)", [
            "a* a>p* p* w f r :: Store the post.",
            "p>w* w* a p f r w=200_followers :: Workers look up the author's 200 followers.",
            "w>f* f* a p+ w r f=200_inserts :: They insert the post ID into 200 lists.",
            "r* f>r* f+ a p+ w r=one_lookup :: Reading is a single lookup of a ready list.",
            "a* a=50M_followers w! w>f* f! p r w=50M_inserts f=minutes_late :: Now a celebrity posts. 50 million insertions block everybody else.",
            "a? w! f! p r+ :: !!Great for ordinary authors, impossible for the largest.",
        ]],
        hybrid: ["Hybrid", [
            "a* a>p* p* w f r a=200_followers :: An ordinary author posts.",
            "p>w* w* w>f* f* a p+ r f=pushed :: Pushed to 200 lists, as before.",
            "a* a>p* p* w~ f r a=50M_followers p=stored_once :: A celebrity posts. It is stored and cached, not pushed.",
            "r* f>r* f+ p a w r=my_list :: A reader loads the ready list...",
            "r* p>r* p+ f+ a w r=list_+_12_celebrities :: ...plus the latest posts of the few celebrities they follow.",
            "r+ f+ p+ a+ w+ r=merged,_<_200_ms :: !!Do the work at write time for the many small authors, at read time for the few large ones.",
        ]],
    }, { px: 150 });

    rows("q-feed-merge", "Newest 4 posts from three sorted lists", [
        "Pushed: 990* 970 950 | Celeb_A: 985* 940 | Celeb_B: 995* 930 | Result: :: Look only at the head of each list.",
        "Pushed: 990* 970 950 | Celeb_A: 985* 940 | Celeb_B: 995+ 930 | Result: 995+ :: 995 is the largest. Take it and advance that list.",
        "Pushed: 990+ 970 950 | Celeb_A: 985* 940 | Celeb_B: 930* | Result: 995 990+ :: Next: 990 from the pushed list.",
        "Pushed: 970* 950 | Celeb_A: 985+ 940 | Celeb_B: 930* | Result: 995 990 985+ :: Then 985 from celebrity A.",
        "Pushed: 970+ 950 | Celeb_A: 940* | Celeb_B: 930* | Result: 995 990 985 970+ :: Then 970. Four results: stop.",
        "Pushed: 950~ 930~ ... | Celeb_A: 940~ | Celeb_B: 930~ | Result: 995 990 985 970 | Cursor: 970* :: The rest is never read. The next page starts after 970.",
        "Work: results_+_one_per_list+ :: !!Sorted sources can be merged lazily. The cost depends on the page size, not on the list length.",
    ], "head|taken");

    seq("hld-chat-flow", "Ana writes to Bob", "Ana|Chat service|Message store|Sessions|Bob", {
        on: ["Bob is online", [
            "0>1 send(c-81, Hi) :: Ana's message arrives through her WebSocket, with an ID created on her phone.",
            "1>2 append, get seq 42 :: Store it first. The partition assigns number 42.",
            "1>0 ack: sent, seq 42 :: Only now does Ana see one tick.",
            "1>3 where is Bob? :: Look up which connection server holds Bob.",
            "3>1 connection server 7 :: Found.",
            "1>4 message 42 :: Forwarded through server 7.",
            "4>1 delivered 42 :: Bob's phone confirms. Ana gets the second tick.",
            "4>1 read up to 42 :: !!Store, acknowledge, then deliver. Read marks are a single number per person.",
        ]],
        off: ["Bob is offline", [
            "0>1 send(c-82, Are you there?) :: Ana writes again.",
            "1>2 append, get seq 43 :: Stored in the same way.",
            "1>0 ack: sent, seq 43 :: One tick.",
            "1>3 where is Bob? :: No entry: his session has expired.",
            "1>4! push notification :: His phone gets a notification through Apple or Google.",
            "4>1 connected, I have 42 :: Later Bob opens the app and says what he already has.",
            "2>4 everything after 42 :: Message 43 is read from the store.",
            "4>1 delivered 43 :: !!Offline is not a special case. Catching up is a normal read by sequence number.",
        ]],
    }, { gap: 165 });

    rows("q-chat-gap", "Ana's phone detects a lost delivery", [
        "Store: 1 2 3 | Delivered: 1* 2 3 | On_screen: 1+ :: Message 1 arrives and is shown.",
        "Store: 1 2 3 | Delivered: 1 2! 3 | On_screen: 1 :: The delivery of message 2 is lost.",
        "Store: 1 2 3 | Delivered: 1 2! 3* | On_screen: 1 | Expected: 2! :: Message 3 arrives. The phone expected 2: **a gap**.",
        "Store: 1 2* 3* | Request: after_1* | On_screen: 1 :: It asks the store for everything after 1.",
        "Store: 1 2 3 | On_screen: 1 2+ 3+ :: Now it shows 2 and 3 in the right order.",
        "Store: 1 2 3 | On_screen: 1 2 3 | Duplicate: 2~ :: A late copy of 2 arrives and is ignored: it is not larger than 3.",
        "Rule: next_=_last_+_1+ :: !!One number per conversation gives order, gap detection and deduplication.",
    ], "arriving|shown|missing");

    rows("hld-notify-priority", "A login code arrives in the middle of a campaign", {
        one: ["One queue", [
            "Queue: ad ad ad ad ad ad | Sent: :: A campaign puts 20 million messages into the queue.",
            "Queue: ad ad ad ad ad ad code* | Sent: :: A user wants to log in. Their code goes to the end.",
            "Queue: ad ad ad ad code? | Sent: ad ad :: The workers send advertisements in order.",
            "Queue: ad code? | Sent: ad ad ad ad ad :: The user presses *resend*. A second code goes to the end.",
            "Queue: | Sent: ... ad ad code! :: After 30 minutes the code arrives. It expired 25 minutes ago.",
            "Queue: | Result: login_impossible! :: !!Work of different urgency must not share a queue.",
        ]],
        sep: ["Queues by priority", [
            "Critical: | Normal: | Bulk: ad ad ad ad ad :: Three queues, each with its own workers.",
            "Critical: code* | Normal: | Bulk: ad ad ad ad ad :: The code goes into the critical queue.",
            "Critical: | Normal: | Bulk: ad ad ad ad | Sent: code+ ad :: It is sent within a second, while the campaign continues.",
            "Critical: | Normal: receipt* | Bulk: ad ad ad :: Receipts have their own path as well.",
            "Critical: idle~ | Bulk: ad! ad? | Email_provider: down! :: The email provider fails. Only its own queue grows.",
            "Critical: + | Normal: + | Bulk: waits? :: !!Separate by urgency and by receiver. Then neither a campaign nor a provider can block a login.",
        ]],
    });

    rows("q-digest", "Grouping 40 likes", [
        "Events: like_0* | Sent: user0_liked_your_photo+ | Window: open_until_60s :: The first like is sent immediately.",
        "Events: like_1* like_2* | Sent: 1 | Window: 2_collected? :: Further likes go into the window.",
        "Events: ... like_20* | Sent: 1 | Window: 20_collected? :: The phone stays silent.",
        "Events: ... like_39* | Sent: 1 | Window: 39_collected? :: All 40 events have happened.",
        "Window: closed | Sent: user0_liked+ user1_and_38_others+ :: At 60 seconds, one summary is sent.",
        "Events: 40 | Pushes: 2+ :: !!Tell people about the change and not about each event.",
    ], "now|sent|problem|collecting");

    flow("hld-trie", "Typing w, e, b into a trie", "r:root@0,1 w:w@1,1 e:we@2,0.4 o:wo@2,1.9 a:wea@3.2,0 b:web@3.2,0.9 l:world@3.2,1.9", "r>w w>e w>o e>a e>b o>l", {
        scan: ["Collect below", [
            "r* w e o a b l a=weather_900 b=web_500 l=world_800 :: Each path from the root spells a prefix. Counts sit at the end.",
            "r>w* w* e o a b l :: The user types `w`. Walk one step.",
            "w+ w>e* w>o* e* o* a b l :: To find the best completions, visit everything below...",
            "w+ e? o? e>a* e>b* o>l* a* b* l* :: ...all of it. In reality this subtree has millions of nodes.",
            "w! a? b? l? e? o? w=sort_millions :: Then sort by count. For the most common request of all.",
            "w! r e o a b l :: !!The cost depends on the size of the subtree. Short prefixes are the worst.",
        ]],
        topk: ["Top-K in each node", [
            "r w e o a b l w=weather,_world e=weather,_web o=world :: During the build, each node stores its best completions.",
            "r>w* w* e o a b l w=weather,_world :: `w`: one step, read the list, done.",
            "w w>e* e* o a b l e=weather,_web :: `we`: one more step.",
            "e e>b* b* w o a l b=web :: `web`: one more.",
            "w+ e+ b+ r o a l w=1_step e=2_steps b=3_steps :: The cost is the length of the prefix, no matter how many queries exist.",
            "w+ e+ b+ o+ a+ l+ r :: !!Prepare the answers while nobody is waiting. Then serving is a lookup.",
        ]],
    });

    rows("q-inverted-index", "Search for red running", [
        "Doc_1: red running shoes | Doc_2: red wine | Doc_3: blue running shorts :: Three documents. A scan would read all words of all of them.",
        "red: 1* 2* | running: 1* 3* | blue: 3 | shoes: 1 | wine: 2 | shorts: 3 :: Turn it around: for each word, the documents that contain it.",
        "red: 1* 2* | running: 1* 3* :: The query needs only two of the lists.",
        "red: 1+ 2 | running: 1+ 3 | Result: 1+ :: Document 1 is in both lists.",
        "red: 1+ 2~ | running: 1+ 3~ | Result: 1+ :: 2 lacks `running`, 3 lacks `red`.",
        "Result: 1+ | Rank: rare_words_count_more* title_beats_text* :: Then order the matches by relevance.",
        "Cost: length_of_two_lists+ | Not: size_of_the_collection~ :: !!Index by what people ask for. Split large indexes by document, and merge the best results.",
    ], "looking|match");

    rows("hld-abr", "The player picks a quality for each segment", {
        fixed: ["Always 6 Mbit/s", [
            "Network: 8* | Segments: 1080p+ | Buffer: 9_s+ :: 8 Mbit/s available. A 1080p segment loads in 3 seconds and plays for 4.",
            "Network: 8 8* | Segments: 1080p 1080p+ | Buffer: 10_s+ :: The buffer grows.",
            "Network: 8 8 2! | Segments: 1080p 1080p 1080p? | Buffer: 4_s! :: The train enters a tunnel: 2 Mbit/s. This segment needs 12 seconds.",
            "Network: 8 8 2 2! | Segments: 1080p 1080p 1080p 1080p! | Buffer: 0_s! :: The next takes 12 seconds again. The picture **freezes**.",
            "Network: 8 8 2 2 | Segments: 1080p 1080p 1080p stall! :: !!A fixed quality turns a slow network into a broken video.",
        ]],
        abr: ["Adaptive", [
            "Network: 8* | Segments: 1080p+ | Buffer: 9_s+ :: Fast network: the best quality.",
            "Network: 8 8* | Segments: 1080p 1080p+ | Buffer: 10_s+ :: Still fast.",
            "Network: 8 8 2* | Segments: 1080p 1080p 360p* | Buffer: 12_s+ :: The speed drops. The player asks for a 360p segment: 2 seconds.",
            "Network: 8 8 2 2 | Segments: 1080p 1080p 360p 360p* | Buffer: 14_s+ :: The picture is softer, and nothing freezes.",
            "Network: 8 8 2 2 5* | Segments: 1080p 1080p 360p 360p 720p* | Buffer: 15_s+ :: Better again: 720p.",
            "Network: 8 8 2 2 5 8* | Segments: 1080p 1080p 360p 360p 720p 1080p+ | Buffer: 16_s+ :: Back at full quality.",
            "Server: only_files+ | Player: all_decisions+ :: !!Offer every segment in several sizes and let the client choose. The servers remain simple.",
        ]],
    }, "chosen|good|problem|slow");

    rows("q-transcode", "Parallel transcoding with one failure", [
        "Film: 2_hours :: One machine would need six hours.",
        "Split: s1 s2 s3 s4 ... s720 :: Cut into 720 pieces of 10 seconds, at key frames.",
        "W1: s1* | W2: s2* | W3: s3* | W4: s4* | Done: :: Each worker takes one piece from the queue.",
        "W1: s5* | W2: s2! | W3: s6* | W4: s7* | Done: s1+ s3+ s4+ :: Worker 2 dies. Its message becomes visible in the queue again.",
        "W1: s2* | W3: s8* | W4: s9* | Done: s1+ s3+ s4+ s5+ s6+ s7+ :: Another worker repeats piece 2. Only 10 seconds of film were lost.",
        "Done: s1+ s2+ s3+ ... s720+ | Manifest: written* :: When all pieces exist, write the manifest.",
        "Before: 6_hours! | After: ~1_minute+ :: !!Cut the work into independent, repeatable pieces. Speed and fault tolerance come together.",
    ], "working|done|failed");

    seq("hld-chunk-sync", "Saving a 1 GB file after a small edit", "Laptop|Metadata service|Object storage|Phone", [
        "@0 cut and hash chunks :: The laptop splits the file into 250 chunks and computes their hashes.",
        "0>1 commit(base 7, 250 hashes) :: It proposes a new version. Only hashes, a few kilobytes.",
        "1>0 missing: x9 :: 249 chunks are already known. One is new.",
        "0>2 PUT chunk x9 (4 MB) :: Only that chunk is uploaded, directly to storage.",
        "0>1 commit again :: Now every chunk exists.",
        "@1 version 8, journal 1036 :: One small transaction makes the change visible, all at once.",
        "1>3 something changed :: The phone gets a hint without details.",
        "3>1 changes after 1035? :: It asks from its own last position.",
        "3>2 GET chunk x9 :: And downloads the one chunk that it lacks.",
        "@3 file is up to date :: !!Content first, then metadata. 4 MB travelled each way instead of 1 GB.",
    ], { gap: 205 });

    rows("q-chunk-borders", "Insert one character at the front", {
        fixed: ["Fixed size", [
            "Old: AAAA BBBB CCCC DDDD :: Four chunks of four characters.",
            "New: !AAA* ABBB* BCCC* CDDD* D* :: Insert `!` at the front. Every border moves by one.",
            "Known: | Upload: !AAA! ABBB! BCCC! CDDD! D! :: No chunk matches an old one.",
            "Sent: 100%! :: One character costs a complete upload.",
            "Sent: 100%! :: !!Borders at fixed positions are destroyed by insertions.",
        ]],
        cdc: ["Content-defined", [
            "Old: the_cat. sat_on. the_mat. :: Cut after a pattern in the content. Here: after each full stop.",
            "New: !the_cat.* sat_on.+ the_mat.+ :: Insert `!`. The full stops are still the borders.",
            "Known: sat_on.+ the_mat.+ | Upload: !the_cat.* :: Only the first chunk is different.",
            "Real_rule: hash(last_48_bytes)_ends_in_zeros* :: Real data has no full stops, so a rolling hash supplies the pattern.",
            "Sent: one_chunk+ :: !!When the content defines the borders, a change stays local.",
        ]],
    }, "changed|already stored|upload");

    seq("hld-seat-hold", "Seat A7 with two interested people", "Ana|Booking service|Database|Bob", [
        "0>1 hold A7 :: Ana clicks on seat A7.",
        "1>2 set held if free :: One conditional update. The database checks and writes in one step.",
        "2>1 1 row changed :: She has the seat until 10:10.",
        "3>1 hold A7 :: Bob clicks 3 ms later.",
        "1>2 set held if free :: The same statement.",
        "2>1! 0 rows changed :: The seat is no longer free, so nothing changes.",
        "1>3! 409 taken :: Bob sees another suggestion at once.",
        "@0 closes the laptop :: Ana leaves without paying. No message tells us so.",
        "@2 10:10 hold has expired :: No cleaning job runs. The time stamp is simply in the past.",
        "3>1 hold A7 again :: Bob tries again at 10:11.",
        "1>3 held until 10:21 :: !!A hold is data with an expiry time, and the conditional write picks exactly one winner.",
    ], { gap: 215 });

    flow("q-waiting-room", "A waiting room in front of the shop", "u:2M_users@0,1 w:Waiting_room@1.4,1 s:Shop@2.8,1 d:Database@4,1", "u>w w>s s>d u>s", {
        none: ["No control", [
            "u w~ s d :: 10:00:00. The sale starts.",
            "u* u>s* s! w~ d s=2M_at_once :: All users reach the shop at the same time.",
            "s! s>d* d! u w~ d=no_connections :: The database runs out of connections.",
            "u! s! d! w~ u=reload,_reload :: Everybody sees errors and reloads. Load goes up further.",
            "u! s! d! w~ :: !!Nobody can buy, although every seat is still available.",
        ]],
        room: ["Waiting room", [
            "u* u>w* w* s d u>s~ w=static_page_on_CDN :: Everyone gets a numbered ticket. That costs almost nothing.",
            "w* w>s* s* u d u>s~ w=5,000_admitted s=5,000_active :: The first 5,000 are admitted.",
            "s+ s>d* d+ u w? u>s~ s=5,000_active d=normal_load :: The shop works at normal speed.",
            "w* w>s* s+ u d+ u>s~ w=28_per_second :: When people leave, others enter: 28 per second.",
            "w* u? s+ d+ u>s~ w=sold_out_message :: When the seats are gone, everyone is told immediately.",
            "u+ w+ s+ d+ u>s~ :: !!Move the waiting to a place where it is cheap, and keep the shop at a load that it can handle.",
        ]],
    }, { px: 150 });

    flow("hld-payment-states", "The life of a payment", "c:Created@0,1 p:Pending@1.4,1 s:Succeeded@2.9,0 f:Failed@2.9,2 u:Unknown@1.4,2.3 r:Refunded@4.2,0", "c>p p>s p>f p>u u>p:ask_again s>r", {
        ok: ["Normal", [
            "c* p s f u r c=stored_first :: The intention is stored before anything else happens.",
            "c+ c>p* p* s f u r p=calling_provider :: The provider is called with the payment ID as idempotency key.",
            "p>s* s* c p+ f u r s=ledger_entries :: The answer arrives. State and ledger entries are written in one transaction.",
            "s>r* r* c p s+ f u r=new_entries :: A refund is a **new** movement and does not delete anything.",
            "c+ p+ s+ r+ f~ u~ p>f~ p>u~ u>p~ :: !!Only allowed arrows exist. A payment can never go from failed to refunded.",
        ]],
        lost: ["Answer is lost", [
            "c* p s f u r c=stored_first :: The same start.",
            "c>p* p* c+ s f u r p=calling_provider :: The call goes out.",
            "p>u* u* c p s f r u=timeout :: No answer. Neither success nor failure would be true.",
            "u* u>p* p* c s f r p=same_key u=worker :: A worker asks again with the same key.",
            "p>s* s* c u r f s=was_already_charged :: The provider answers: that payment had already succeeded.",
            "c+ p+ s+ u+ f~ r~ p>f~ s>r~ :: !!Unknown is a real state. Resolve it by asking again, never by guessing.",
        ]],
        crash: ["Our server crashes", [
            "c* p s f u r c=stored_first :: The payment is stored.",
            "c>p* p* c+ s f u r p=server_dies! :: Our server dies during the call.",
            "p? c+ s f u r p=pending_for_5_min :: The row remains. Somebody will find it.",
            "p>u* u* c+ s f r u=picked_up :: A worker looks for payments that have been pending too long.",
            "u>p* p>s* s+ c+ f r u+ p+ s=resolved :: It asks the provider with the same key and finishes the job.",
            "c+ p+ s+ u+ f~ r~ p>f~ s>r~ :: !!Write down the intention first. Then any crash leaves a trace that can be completed.",
        ]],
    }, { px: 145 });

    grid("q-ledger", "Two transfers of 80 from an account with 100", [
        "transaction,account,amount,balance A,balance B; start,-,-,100,0 :: Account A has 100.",
        "transaction,account,amount,balance A,balance B; t1,A,-80*,20*,0; t1,B,+80*,20,80* :: Transfer t1 writes **two** entries and both balances in one transaction.",
        "transaction,account,amount,balance A,balance B; t1,A,-80+,20,80; t1,B,+80+,20,80; t2,A,-80!,-60!,80 :: t2 would make A negative.",
        "transaction,account,amount,balance A,balance B; t1,A,-80+,20,80; t1,B,+80+,20,80; t2,rolled back,-,20,80 :: The rule `balance >= 0` fails, so *all* of t2 disappears.",
        "transaction,account,amount,balance A,balance B; t1,A,-80,20,80; t1,B,+80,20,80; t1 again,refused!,-,20,80 :: A retry of t1 meets the unique key and is refused.",
        "check,value; sum of all entries,0+; A + B,100+; balance = sum of entries,yes+ :: !!Money moves and is never created. If a sum is not zero, you know immediately.",
    ]);

    grid("hld-geo-cells", "Passenger P looks for the nearest driver", [
        "A1,A2,A3,A4; -,D1,-,-; -,-,P,D2; D3,-,-,-; -,-,-,D4 :: Drivers D1 to D4 and passenger P on a map with cells.",
        "A1,A2,A3,A4; -,D1,-,-; -,-,P*,D2; D3,-,-,-; -,-,-,D4 :: Ring 0: P's own cell. No driver here.",
        "A1,A2,A3,A4; -,D1*,-*,-*; -,-*,P,D2*; D3,-*,-*,-*; -,-,-,D4 :: Ring 1: the eight neighbours. D1 and D2 appear.",
        "candidate,distance; D1,1.4 km; D2,0.3 km+ :: Now compare real distances. D2 is closest.",
        "A1,A2,A3,A4; -,D1,-,-; -,-,P,D2+; D3~,-,-,-; -,-,-,D4~ :: D3 and D4 were never looked at. With a million drivers, that is the point.",
        "event,work; D2 moves inside its cell,update one position+; D2 crosses a border,remove + add* :: Position updates are cheap: the index changes only when a border is crossed.",
        "map,shard; Mumbai,1; Paris,2; airport cell,hot! :: Shard by region. Very busy cells need smaller cells or replicas.",
        "question,answer; two dimensions?,one cell key+; borders?,read the neighbours+; exact?,compare distances+ :: !!Turn location into a key, read a few cells, then compare exactly.",
    ]);

    seq("q-driver-lease", "One driver, two matchers", "Matcher 1|Driver record|Matcher 2|Driver phone", [
        "0>1 offered to ride 1, 15 s? :: Matcher 1 tries to reserve the driver.",
        "1>0 ok :: The record was `available`, so it wins.",
        "2>1! offered to ride 2? :: A second later matcher 2 wants the same driver.",
        "1>2! busy :: Refused. It immediately tries its next candidate.",
        "0>3! ride 1? :: The offer is sent, but the phone is in a tunnel.",
        "@1 15 s over: lease has ended :: No answer. Nobody has to clean up anything.",
        "2>1 offered to ride 2, 15 s? :: Matcher 2 asks again for another passenger.",
        "2>3 ride 2? :: Now the phone is reachable.",
        "3>1 accept ride 2 :: Accepting checks that the lease is still valid.",
        "@1 on trip with ride 2 :: !!Reserve before you ask. An expiry time handles silent phones and crashed matchers.",
    ], { gap: 215 });

    rows("hld-ot", "Ana types H, Bob types S, both start from CAT", {
        naive: ["Without transformation", [
            "Ana: C A T | Bob: C A T :: Both see the same text.",
            "Ana: C H* A T | Bob: C A T S* :: Both type at the same time. Ana: `H` at 1. Bob: `S` at 3.",
            "Ana: C H A S! T | Bob: C A T S :: Bob's operation arrives at Ana: insert at 3. But her position 3 is another place now.",
            "Ana: C H A S! T | Bob: C H* A T S :: Ana's operation arrives at Bob: insert at 1. That happens to fit.",
            "Ana: CHAST! | Bob: CHATS! :: !!The copies differ for ever. A position is only valid for the version it was meant for.",
        ]],
        ot: ["With OT", [
            "Ana: C A T | Bob: C A T | Server: version_1 :: Both start from version 1.",
            "Ana: C H* A T | Bob: C A T S* | Server: version_1 :: Each sees their own letter immediately.",
            "Ana: C H A T | Bob: C A T S | Server: C H+ A T | Log: v2:_H_at_1 :: The server receives Ana's operation first.",
            "Server: C H A T S+ | Bob's_operation: S_at_3_->_S_at_4* | Log: v2:_H_at_1 v3:_S_at_4 :: Bob's was based on version 1. The server shifts it past Ana's insertion.",
            "Ana: C H A T S+ | Bob: C A T S | Server: version_3 :: Ana receives the shifted operation.",
            "Ana: C H A T S | Bob: C H+ A T S | Server: version_3 :: Bob receives `H` at 1. It is before his `S`, so no shift is needed.",
            "Ana: CHATS+ | Bob: CHATS+ | Server: CHATS+ :: !!The server gives one order, and transformation adapts every position to it.",
        ]],
    }, "just inserted|in place|wrong place");

    flow("q-crdt", "Each character knows its predecessor", "c:C_(1a)@0,1 a:A_(2a)@1.4,1.7 t:T_(3a)@2.8,1.7 h:H_(4a)@1.4,0.2 s:S_(4b)@4.1,1.7", "c>a c>h a>t t>s", [
        "c a t h~ s~ c>h~ t>s~ :: The word CAT as a chain: each character is attached to the one before it.",
        "c c>h* h* a t s~ t>s~ h=after_C :: Ana inserts `H` after the character with ID 1a, not at position 1.",
        "c h t t>s* s* a h=after_C s=after_T :: Bob is offline and inserts `S` after 3a.",
        "c+ c>h* h* c>a* a* t s h=ID_4a:_first a=ID_2a:_second :: `C` has two followers. Rule: the larger ID comes first.",
        "c+ h+ a+ t+ s+ :: Read in order: C, H, A, T, S.",
        "c+ h? a+ t+ s+ h=deleted_(marked) :: Deleting `H` only marks it, because others might still refer to it.",
        "c+ h~ a+ t+ s+ c>h~ :: The visible text is CATS on every device.",
        "c+ h a+ t+ s+ :: !!The document is a set of facts about characters. Any order of arrival gives the same set, and so the same text.",
    ], { px: 140 });

    rows("hld-frontier", "Which URL may be fetched now?", {
        one: ["One shared queue", [
            "Queue: tiny/1 tiny/2 tiny/3 tiny/4 big/1 big/2 :: The page tiny.org had many links to itself.",
            "Queue: big/1 big/2 | In_flight: tiny/1* tiny/2* tiny/3* tiny/4* :: Four workers take the next four URLs.",
            "Queue: big/1 big/2 | In_flight: tiny/1! tiny/2! tiny/3! tiny/4! :: The small server gets everything at once and breaks down.",
            "tiny.org: blocks_our_address! :: The operator blocks us, with good reason.",
            "Result: rude_and_slow! :: !!A plain queue turns links within a site into an attack on it.",
        ]],
        host: ["Queue per host", [
            "tiny.org: 1 2 3 4 | big.com: 1 2 | Ready_at: tiny_0s* big_0s :: One queue per host, and one table with times.",
            "tiny.org: 2 3 4 | big.com: 1 2 | Fetching: tiny/1* | Ready_at: big_0s tiny_1s? :: Take one from tiny. It may be visited again after one second.",
            "tiny.org: 2 3 4 | big.com: 2 | Fetching: big/1* | Ready_at: tiny_1s? big_1s? :: The next worker finds big.com ready.",
            "tiny.org: 2 3 4 | big.com: 2 | Fetching: | Ready_at: tiny_1s? big_1s? :: Nothing is ready. Other hosts would now fill the gap.",
            "tiny.org: 3 4 | big.com: 2 | Fetching: tiny/2* | Ready_at: big_1s tiny_2s? :: One second later tiny may be visited again.",
            "Speed: many_hosts_in_parallel+ | Per_host: 1_per_second+ :: !!Speed comes from many hosts at the same time and never from one host.",
        ]],
    }, "fetching|good|harm|not yet");

    bars("q-recrawl", "Hours between visits, adapting to each page", [
        "News=24 Blog=24 Legal=24 :: Every page starts with one visit per day.",
        "News=12* Blog=12* Legal=36* :: News and blog had changed: halve. The legal notice had not: wait longer.",
        "News=6* Blog=18* Legal=54* :: News changed again. The blog did not.",
        "News=3* Blog=27* Legal=81* :: The intervals drift apart.",
        "News=1+ Blog=20* Legal=273* :: News reaches the lower limit of one hour.",
        "News=1+ Blog=24+ Legal=500+ :: Each page settles near its own rhythm.",
        "News=1+ Blog=24+ Legal=500+ :: !!Let observed changes set the schedule. The budget goes where something happens (values illustrative).",
    ], "adjusted|settled", " h");

    rows("hld-watermark", "One-minute windows with an allowed delay of one minute", [
        "Arriving: 12:00* | 12:00_window: 1* | Watermark: 11:59 :: The first click happened at 12:00.",
        "Arriving: 12:01* | 12:00_window: 1 | 12:01_window: 1* | Watermark: 12:00 :: The watermark follows the newest event, one minute behind.",
        "Arriving: 12:00_(late)* | 12:00_window: 2* | 12:01_window: 1 | Watermark: 12:00 :: A phone sends an old click. Its window is still open: count it.",
        "Arriving: 12:02* | 12:00_window: 2+ | 12:01_window: 1 | 12:02_window: 1* | Watermark: 12:01 :: The watermark passes 12:00. Publish: 2 clicks.",
        "Arriving: 12:03* | 12:01_window: 1+ | 12:02_window: 1 | 12:03_window: 1* | Watermark: 12:02 :: Next window closes.",
        "Arriving: 12:00_(very_late)! | 12:00_window: 2_->_3? | Watermark: 12:02 :: Too late for the first result. Send a correction, or leave it to the recount.",
        "Nightly_recount: 12:00_=_3+ 12:01_=_1+ 12:02_=_1+ | Used_for: invoices+ :: The raw events give the exact numbers.",
        "Small_delay: fast,_more_corrections? | Large_delay: slow,_more_complete? :: !!Count by event time. The watermark decides how long you wait, and the raw data has the last word.",
    ], "arriving|published|too late|trade-off");

    seq("q-stream-commit", "Crash after counting 100 events", "Log|Aggregator|Store", {
        inc: ["Sum, then position", [
            "0>1 offsets 0-99 :: The aggregator reads 100 clicks.",
            "1>2 clicks = clicks + 100 :: It adds them to the stored sum.",
            "@1 crash :: Before it can save its position.",
            "0>1 offsets 0-99 again :: The new instance starts at the old position.",
            "1>2! clicks = clicks + 100 :: The same clicks are added again.",
            "@2 200 instead of 100 :: !!Two separate writes, and a crash fits between them.",
        ]],
        tx: ["Both together", [
            "0>1 offsets 0-99 :: The same start.",
            "@1 crash :: It dies before the transaction. Nothing was stored.",
            "0>1 offsets 0-99 again :: The new instance reads again.",
            "1>2 tx: sum 100, position 100 :: Sum and position are written together.",
            "@1 crash :: This time it dies afterwards.",
            "2>1 position is 100 :: The next instance knows exactly where to go on.",
            "0>1 offsets 100-199 :: !!Store result and progress atomically, and repeated reading does no harm.",
        ]],
    }, { gap: 260 });

    seq("hld-job-lease", "A worker dies in the middle of a job", "Scheduler|Runs table|Worker A|Worker B", [
        "0>1 insert run r7 (09:00) :: The job is due. The scheduler creates a run and plans the next one.",
        "2>1 take r7, lease 60 s :: Worker A takes it. Attempt 1.",
        "2>1 heartbeat: lease + 60 s :: While it works, it extends its lease.",
        "@2 machine fails :: Worker A disappears without a message.",
        "3>1! take r7? :: Worker B asks, but the lease is still valid.",
        "@1 lease has ended :: Nobody renewed it.",
        "3>1 take r7, lease 60 s :: Now B gets it. Attempt 2, with the same run ID.",
        "3>1 done (attempt 2) :: B finishes.",
        "2>1! done (attempt 1) :: Should A still be alive after all, its old attempt number is refused.",
        "@1 r7 done once :: !!A lease finds dead workers without asking them. The attempt number stops those who come back.",
    ], { gap: 215 });

    rows("q-skip-locked", "Three schedulers, six due jobs", {
        plain: ["Plain SELECT", [
            "Due: j1 j2 j3 j4 j5 j6 :: Six jobs are due at 09:00.",
            "Due: j1* j2* j3 j4 j5 j6 | S1: j1* j2* :: Scheduler 1 reads the first two.",
            "Due: j1* j2* j3 j4 j5 j6 | S1: j1 j2 | S2: j1! j2! | S3: j1! j2! :: 2 and 3 read at the same time and see the same rows.",
            "Queue: j1 j2 j1! j2! j1! j2! :: Both jobs run three times.",
            "Queue: j1 j2 j1! j2! j1! j2! :: !!Reading does not reserve anything.",
        ]],
        skip: ["SKIP LOCKED", [
            "Due: j1 j2 j3 j4 j5 j6 :: The same situation.",
            "Due: j1* j2* j3 j4 j5 j6 | S1: j1* j2* :: Scheduler 1 reads **and locks** two rows.",
            "Due: j1~ j2~ j3* j4* j5 j6 | S1: j1 j2 | S2: j3* j4* :: Scheduler 2 skips locked rows without waiting.",
            "Due: j1~ j2~ j3~ j4~ j5* j6* | S1: j1 j2 | S2: j3 j4 | S3: j5* j6* :: Scheduler 3 gets the last two.",
            "Queue: j1+ j2+ j3+ j4+ j5+ j6+ :: Every job is queued once.",
            "S2: crashed! | Due: j3 j4 :: If scheduler 2 dies, its transaction ends and its rows are free again.",
            "Result: parallel+ no_duplicates+ no_waiting+ :: !!A database table can be a safe work queue for several readers.",
        ]],
    });

    rows("hld-continuous-batching", "Four GPU slots, one long request", {
        fixed: ["Static batching", [
            "Slot_1: A* | Slot_2: B* | Slot_3: C* | Slot_4: D* | Waiting: E F G :: Four requests start together. B is long.",
            "Slot_1: A A+ | Slot_2: B B* | Slot_3: C C+ | Slot_4: D D+ | Waiting: E F G :: After 2 steps A, C and D are finished.",
            "Slot_1: A A idle! | Slot_2: B B B* | Slot_3: C C idle! | Slot_4: D D idle! | Waiting: E? F? G? :: Their slots stay empty, because the batch is still running.",
            "Slot_1: A A idle! idle! | Slot_2: B B B B+ | Slot_3: C C idle! idle! | Slot_4: D D idle! idle! | Waiting: E? F? G? :: B is done after 4 steps. Six slot-steps were wasted.",
            "Slot_1: E* | Slot_2: F* | Slot_3: G* | Slot_4: | Waiting: :: Only now may E, F and G start.",
            "Useful: 10_of_16_slot-steps! :: !!The longest request determines everyone's waiting time.",
        ]],
        cont: ["Continuous batching", [
            "Slot_1: A* | Slot_2: B* | Slot_3: C* | Slot_4: D* | Waiting: E F G :: The same start.",
            "Slot_1: A A+ | Slot_2: B B* | Slot_3: C C+ | Slot_4: D D+ | Waiting: E F G :: A, C and D are finished after step 2.",
            "Slot_1: A A E* | Slot_2: B B B* | Slot_3: C C F* | Slot_4: D D G* | Waiting: :: E, F and G take the free slots **at the very next step**.",
            "Slot_1: A A E E+ | Slot_2: B B B B+ | Slot_3: C C F F+ | Slot_4: D D G G+ | Waiting: :: After 4 steps everything is done.",
            "Useful: 16_of_16_slot-steps+ :: Same hardware, no empty slots.",
            "Limit: memory_for_KV_caches? :: How many may run together is limited by GPU memory, so admit by tokens.",
            "Useful: all_slots+ :: !!Schedule per token and not per request.",
        ]],
    }, "generating|finished|wasted|waiting");

    flow("q-rag-permissions", "An engineer asks about salaries", "u:Engineer@0,1 s:Search@1.4,1 i:Index@1.4,2.3 p:Prompt@2.8,1 m:LLM@4.1,1", "u>s i>s s>p p>m", {
        ask: ["Instruction only", [
            "u* u>s* s* i p m :: The question arrives: what does the salary table say?",
            "i* i>s* s* u p m i=best_match:_salaries :: The search finds the best passage. Nobody checks who is asking.",
            "s>p* p! u i s m p=secret_+_\"do_not_tell\" :: The secret passage is now in the prompt.",
            "p>m* m! u i s p! m=can_be_tricked :: A clever wording is enough to get it out.",
            "u! s i p! m! :: !!An instruction to a model is not access control.",
        ]],
        filter: ["Filter in the search", [
            "u* u>s* s* i p m u=groups:_engineering :: The question arrives together with the user's groups.",
            "i* i>s* s* u p m i=HR_chunks_excluded :: Only passages that this person may read take part in the search.",
            "s* s>p* p* u i m p=no_matching_source :: The secret passage never leaves the index.",
            "p>m* m+ u i s p m=no_source_found :: The model says honestly that it has no source.",
            "u+ s+ i+ p+ m+ :: !!Enforce permissions before generation. What the model has not seen, it cannot reveal.",
        ]],
    }, { px: 145 });

    flow("hld-playbook", "From question to design", "q:Question@0,1 n:Numbers@1.3,1 b:Simple_design@2.6,1 x:Bottleneck@3.9,0.2 f:One_fix@3.9,1.8 k:Kill_a_box@2.6,2.4", "q>n n>b b>x x>f f>b f>k", [
        "q* n b x f k q=ticket_sale :: Start: design a ticket shop for large concerts.",
        "q>n* n* q+ b x f k n=2M_users,_10k_seats :: Ask for numbers. 2 million people for 10,000 seats: this is **contention** with a **spike**.",
        "n>b* b* q+ n+ x f k b=app_+_one_DB :: Draw the simplest design that works for one user.",
        "b>x* x* q+ n+ b f k x=two_buyers,_one_seat :: Run the load through it in your head. First problem: two buyers get the same seat.",
        "x>f* f* q+ n+ b x f=conditional_write k :: Fix exactly that, and name the cost.",
        "f>b* b* b>x* x* q+ n+ f k x=400k_rps_seat_map :: Back to the design. What breaks next? The seat map.",
        "x>f* f* q+ n+ b x k f=cache_+_waiting_room :: Fix it. Repeat while time remains.",
        "f>k* k* q+ n+ b+ x f+ k=payment_provider_down :: Then kill a box: payment is down. Holds are extended, the queue pauses.",
        "q+ n+ b+ x+ f+ k+ :: !!Requirements, simple design, bottleneck, one fix, repeat. The order matters more than any single technology.",
    ], { px: 145 });

    flow("hld-pictures", "One design, looked at with five questions", "a:App@0,1 c:Cache@1.5,0 d:Primary_DB@1.5,2 r:Replica@3,2 q:Queue@3,0.4 w:Worker@4.3,0.4", "a>c a>d d>r a>q q>w w>d", [
        "a c d r q w :: A typical box diagram. Everything looks the same, and nothing is explained yet.",
        "a c? d* r? q? w d=TRUTH c=copy r=copy q=in_transit :: **Question 1: where is the truth?** Only one box. The others are copies or work in transit.",
        "a* a>d* d* d>r* r? c q w r=up_to_1_s_late :: **Question 2: what is late?** Write a delay on the arrow to every copy.",
        "a* a>d* d+ a>q! q! c r w q=crash_in_between? :: **Question 3: where can a crash hurt?** Between saving and queueing: use an outbox.",
        "c! a* a>d* d! r q w c=empty d=all_reads_arrive :: **Question 4: what if a box dies?** Without the cache, the full load reaches the database.",
        "q! w? a d c r q=grows,_age_rises w=too_slow :: **Question 5: what grows under load?** The queue. Watch the age of the oldest message.",
        "a+ c+ d+ r+ q+ w+ :: !!One drawing, five questions: truth, delay, crash, loss, load. Ask them about every design.",
    ], { px: 140 });
});
