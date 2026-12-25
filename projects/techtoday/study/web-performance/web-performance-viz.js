/* ==========================================================================
   TechToday - Web Performance Course Animations
   Registers onto window.COURSE_VIZ_PLUGINS before web-performance-study.js mounts them.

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
            const minY = Math.min(...Object.values(N).map((n) => n.y));
            Object.values(N).forEach((n) => { n.x += 14 - minX; n.y += 30 - minY; });
            H += 30 - minY;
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

    /* Time lanes on one shared scale. "Net: html=0-200* css=200-350+ | CPU: js=350-500! | ^LCP=520 :: note" */
    const time = (name, title, steps, legend, unit = " ms") =>
        register(name, title, steps, (list) => {
            const parse = (s) => {
                const lanes = [];
                const marks = [];
                split(s)[0].split("|").map((t) => t.trim()).filter(Boolean).forEach((part) => {
                    if (part[0] === "^") {
                        part.split(/\s+/).forEach((t) => {
                            const i = t.indexOf("=");
                            marks.push({ label: sp(t.slice(t[0] === "^" ? 1 : 0, i)), at: Number(t.slice(i + 1)) });
                        });
                        return;
                    }
                    const i = part.indexOf(":");
                    const segs = part.slice(i + 1).trim().split(/\s+/).filter(Boolean).map((t) => {
                        const [body, st] = mark(t);
                        const m = body.match(/^(.*)=([\d.]+)-([\d.]+)$/);
                        if (!m) throw new Error(`${name}: bad segment ${t}`);
                        return { label: sp(m[1]), from: Number(m[2]), to: Number(m[3]), st };
                    });
                    lanes.push({ label: sp(part.slice(0, i)), segs });
                });
                return { lanes, marks };
            };
            const all = list.map(parse);
            const max = Math.max(...all.flatMap((f) => [...f.lanes.flatMap((l) => l.segs.map((s) => s.to)), ...f.marks.map((m) => m.at)]), 1);
            const rowsMax = Math.max(...all.map((f) => f.lanes.length));
            const left = Math.max(...all.flatMap((f) => f.lanes.map((l) => l.label.length))) * 7.4 + 24;
            const W = left + 670;
            const x = (t) => left + (t / max) * 560;
            const step = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 5000].find((s) => max / s <= 8) || max;
            return (_, i) => {
                const { lanes, marks } = all[i];
                const bottom = 34 + rowsMax * 36;
                let s = "";
                for (let t = 0; t <= max; t += step) {
                    s += `<line x1="${x(t).toFixed(1)}" y1="28" x2="${x(t).toFixed(1)}" y2="${bottom}" class="e-idle" stroke-width="1" stroke-dasharray="2 6"/>`;
                    s += capHTML(x(t), bottom + 14, `${t}${t === 0 ? unit : ""}`);
                }
                lanes.forEach((lane, r) => {
                    const y = 34 + r * 36;
                    s += capHTML(left - 10, y + 13, lane.label, "end");
                    lane.segs.forEach((g, k) => {
                        const w = Math.max(3, x(g.to) - x(g.from));
                        const ghost = g.st === "ghost";
                        s += `<rect x="${x(g.from).toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="26" rx="5" class="n-${ghost ? "idle" : g.st || "idle"}" stroke-width="2"${ghost ? ' opacity="0.35"' : ""}/>`;
                        if (!g.label) return;
                        const next = lane.segs[k + 1];
                        const fits = g.label.length * 7.2 + 8 <= w;
                        if (fits) s += `<text x="${(x(g.from) + w / 2).toFixed(1)}" y="${y + 13}" class="n-label${g.st && !ghost ? " n-label-dark" : ""}">${esc(g.label)}</text>`;
                        else if (!next || x(next.from) - x(g.to) > g.label.length * 7.2 + 10) s += capHTML(x(g.to) + 6, y + 13, g.label, "start");
                    });
                });
                marks.forEach((m) => {
                    s += `<line x1="${x(m.at).toFixed(1)}" y1="24" x2="${x(m.at).toFixed(1)}" y2="${bottom}" class="e-act"/>`;
                    s += capHTML(Math.min(x(m.at), W - 60), 13, m.label);
                });
                return svgHTML(W, bottom + 26, s);
            };
        }, legend);

    time("wp-two-pages", "Two pages, both finished after 3 seconds", [
        "Page_A: white=0-3000! | Page_B: white=0-600! :: Both visitors tap on a link at the same moment.",
        "Page_A: white=0-3000! | Page_B: white=0-600! header=600-1200* | ^now=600 :: After 0.6 s page B shows its header. The visitor knows: it works.",
        "Page_A: white=0-3000! | Page_B: white=0-600! header=600-1200+ photo+price=1200-2200* | ^now=1200 :: After 1.2 s page B shows photo and price. That is what the visitor came for.",
        "Page_A: white=0-3000! | Page_B: white=0-600! header=600-1200+ photo+price=1200-2200+ reviews=2200-3000* | ^now=2200 :: The rest fills in below, while the visitor is already reading.",
        "Page_A: white=0-3000! all=3000-3200* | Page_B: white=0-600! header=600-1200+ photo+price=1200-2200+ reviews=2200-3000+ ads=3000-3200* | ^now=3000 :: At 3 s both are finished. Many visitors of page A have already left.",
        "Page_A: white=0-3000! all=3000-3200+ | Page_B: white=0-600! header=600-1200+ photo+price=1200-2200+ reviews=2200-3000+ ads=3000-3200+ :: !!The end time is equal, the feeling is not. Show the important part first.",
    ], "appears now|visible|waiting");

    bars("q-speed-index", "Missing part of the screen, added up (ms)", [
        "A=500* B=500* :: 0 to 0.5 s: both screens are empty. Each collects 500 ms of missing screen.",
        "A=1000* B=800* :: 0.5 to 1 s: B shows 40%, so only 60% of 500 ms is added.",
        "A=1500* B=950* :: 1 to 1.5 s: B shows 70% and adds 150 ms. A adds the full 500 ms.",
        "A=2000* B=1025* :: B shows 85% and adds only 75 ms.",
        "A=3000! B=1100+ :: At 3 s both are complete.",
        "A=3000! B=1100+ :: !!Speed Index 3000 against 1100. A low value means that much of the screen was there early.",
    ], "adding up|early|late", " ms");

    bars("q-average-hides", "Ten visits: where is the average?", [
        "v1=0.6 v2=0.7 v3=0.7 v4=0.8 v5=0.8 v6=0.9 v7=0.9 v8=1 v9=5.6 v10=6 :: Ten visits, already sorted.",
        "v1=0.6 v2=0.7 v3=0.7 v4=0.8 v5=0.8 v6=0.9 v7=0.9 v8=1 v9=5.6 v10=6 average=1.8* :: The average is 1.8 s. Nobody had 1.8 s.",
        "v1=0.6 v2=0.7 v3=0.7 v4=0.8 v5=0.8* v6=0.9 v7=0.9 v8=1 v9=5.6 v10=6 :: p50 is the fifth visit: 0.8 s. Half of the people are at least this fast.",
        "v1=0.6 v2=0.7 v3=0.7 v4=0.8 v5=0.8 v6=0.9 v7=0.9 v8=1* v9=5.6 v10=6 :: p75 is the eighth visit: 1 s. Looks great.",
        "v1=0.6 v2=0.7 v3=0.7 v4=0.8 v5=0.8 v6=0.9 v7=0.9 v8=1 v9=5.6! v10=6! :: p90 is the ninth visit: 5.6 s. Here are the unhappy ones.",
        "fast_group=0.8+ slow_group=5.8! :: !!There are two groups, and the average describes neither. Look at percentiles and find out who is in the slow group.",
    ], "picked|fast|slow", " s");

    time("wp-journey", "First visit, RTT 100 ms", [
        "Network: DNS=0-100* :: The browser asks: which address belongs to this name?",
        "Network: DNS=0-100+ TCP=100-200* :: One round trip to open the connection.",
        "Network: DNS=0-100+ TCP=100-200+ TLS=200-300* :: One more round trip to agree on encryption.",
        "Network: DNS=0-100+ TCP=100-200+ TLS=200-300+ ask=300-350* | Server: work=350-500* :: Now the request can go out. The server builds the page.",
        "Network: DNS=0-100+ TCP=100-200+ TLS=200-300+ ask=300-350+ HTML=550-600* | Server: work=350-500+ | ^TTFB=550 :: The first byte arrives after 550 ms. Nothing is visible yet.",
        "Network: DNS=0-100+ TCP=100-200+ TLS=200-300+ ask=300-350+ HTML=550-600+ CSS,_photo=600-800* | Server: work=350-500+ | Browser: parse=560-620* | ^TTFB=550 :: While reading the HTML the browser finds CSS and a photo and asks for them.",
        "Network: DNS=0-100+ TCP=100-200+ TLS=200-300+ ask=300-350+ HTML=550-600+ CSS,_photo=600-800+ | Server: work=350-500+ | Browser: parse=560-620+ layout+paint=800-880* | ^TTFB=550 first_paint=880 :: With the styles it can calculate positions and draw.",
        "Network: DNS=0-100+ TCP=100-200+ TLS=200-300+ ask=300-350+ HTML=550-600+ CSS,_photo=600-800+ | Server: work=350-500+ | Browser: parse=560-620+ layout+paint=800-880+ | ^TTFB=550 first_paint=880 :: !!More than half of the time passed before the first byte. Find the longest step first.",
    ], "running|done");

    time("q-sydney", "Time to first byte from Frankfurt", {
        far: ["Sydney, server in Frankfurt", [
            "Sydney: DNS=0-30* :: DNS is answered by a server nearby: 30 ms.",
            "Sydney: DNS=0-30+ TCP=30-310* :: One round trip to Frankfurt: 280 ms.",
            "Sydney: DNS=0-30+ TCP=30-310+ TLS=310-590* :: Another one for the encryption.",
            "Sydney: DNS=0-30+ TCP=30-310+ TLS=310-590+ request=590-870* server=870-990* | ^TTFB=990 :: A third one for the request, plus 120 ms of work.",
            "Sydney: DNS=0-30+ TCP=30-310! TLS=310-590! request=590-870! server=870-990+ | ^TTFB=990 :: !!840 of 990 ms are distance. A faster server cannot fix that.",
        ]],
        near: ["Sydney, copy nearby", [
            "Sydney: DNS=0-30* | before:_TTFB=0-990~ :: The same visitor, but a copy of the page is in Sydney.",
            "Sydney: DNS=0-30+ TCP=30-45* TLS=45-60* | before:_TTFB=0-990~ :: Each round trip now takes 15 ms.",
            "Sydney: DNS=0-30+ TCP=30-45+ TLS=45-60+ req=60-75* server=75-195* | before:_TTFB=0-990~ :: Request and work.",
            "Sydney: DNS=0-30+ TCP=30-45+ TLS=45-60+ req=60-75+ server=75-195+ | before:_TTFB=0-990~ | ^TTFB=195 :: !!195 instead of 990 ms, with the same server speed. Topic 12 shows how a CDN does this.",
        ]],
    }, "running|short|caused by distance");

    time("wp-waterfall-shapes", "Four shapes in a waterfall", {
        stairs: ["Stairs", [
            "index.html: =0-200* :: The browser reads the HTML.",
            "index.html: =0-200+ | app.css: =200-350* :: The HTML names `app.css`. Only now can it be requested.",
            "index.html: =0-200+ | app.css: =200-350+ | theme.css: =350-470* :: `app.css` contains an `@import`. Next step.",
            "index.html: =0-200+ | app.css: =200-350+ | theme.css: =350-470+ | font: =470-650* :: `theme.css` names the font. Another step.",
            "index.html: =0-200! | app.css: =200-350! | theme.css: =350-470! | font: =470-650! :: !!Each file is a surprise that hides in the previous one. Name them all in the HTML.",
        ]],
        flat: ["Flat", [
            "index.html: =0-200* :: This time the HTML names all three files.",
            "index.html: =0-200+ | app.css: =200-350* | theme.css: =200-320* | font: =200-380* :: They start together.",
            "index.html: =0-200+ | app.css: =200-350+ | theme.css: =200-320+ | font: =200-380* | ^now=350 :: Now only the slowest one counts.",
            "index.html: =0-200+ | app.css: =200-350+ | theme.css: =200-320+ | font: =200-380+ | ^done=380 :: !!380 instead of 650 ms with the same files. Shorter chains beat smaller files.",
        ]],
        wait: ["Long wait or long download", [
            "page: wait=0-600* :: A long first part: the server is thinking.",
            "page: wait=0-600! load=600-640+ | photo: wait=640-680* :: The download itself is short. Fix the server or cache the answer.",
            "page: wait=0-600! load=600-640+ | photo: wait=640-680+ load=680-1300* :: Here it is the other way round: a short wait and a long download.",
            "page: wait=0-600! load=600-640+ | photo: wait=640-680+ load=680-1300! :: !!Waiting points to the server and to distance. Downloading points to the file size.",
        ]],
        gap: ["Gap", [
            "index.html: =0-200+ | app.js: =200-400* :: A page that is built by JavaScript.",
            "index.html: =0-200+ | app.js: =200-400+ | network: nothing=400-800~ :: Then the network is quiet. Why?",
            "index.html: =0-200+ | app.js: =200-400+ | main_thread: script_runs=400-800! :: The main thread is busy with `app.js`.",
            "index.html: =0-200+ | app.js: =200-400+ | main_thread: script_runs=400-800! | data: =800-1000* :: Only at the end does it ask for the data.",
            "index.html: =0-200+ | app.js: =200-400+ | main_thread: script_runs=400-800! | data: =800-1000+ :: !!A gap in the network is work on the CPU. Look at the main thread too.",
        ]],
    }, "loading|done|the problem");

    time("q-flatten-chain", "From HTML to the product photo", {
        before: ["Built by JavaScript", [
            "html: =0-300* :: The HTML contains only an empty box and a script.",
            "html: =0-300+ | app.js: load=300-900* :: The browser loads the script.",
            "html: =0-300+ | app.js: load=300-900+ run=900-1100* :: It runs and finds out which product this is.",
            "html: =0-300+ | app.js: load=300-900+ run=900-1100+ | api: =1100-1500* :: It asks the API.",
            "html: =0-300+ | app.js: load=300-900+ run=900-1100+ | api: =1100-1500+ | photo: =1500-2100* :: The answer contains the URL of the photo. Now it can load.",
            "html: =0-300+ | app.js: load=300-900! run=900-1100! | api: =1100-1500! | photo: =1500-2100+ | ^photo_visible=2100 :: !!1200 ms pass between the HTML and the start of the photo. That is the part to remove.",
        ]],
        after: ["img in the HTML", [
            "html: =0-300* :: The server already knows the product and writes the `<img>` into the HTML.",
            "html: =0-300+ | app.js: load=300-900* | photo: =300-900* :: Photo and script load at the same time.",
            "html: =0-300+ | app.js: load=300-900+ | photo: =300-900+ | ^photo_visible=900 :: The photo is there at 900 ms.",
            "html: =0-300+ | app.js: load=300-900+ run=900-1100* | photo: =300-900+ | ^photo_visible=900 :: The script still runs, but the visitor is already looking.",
            "html: =0-300+ | app.js: load=300-900+ run=900-1100+ | photo: =300-900+ | ^photo_visible=900 :: !!900 instead of 2100 ms. No file became smaller.",
        ]],
    }, "loading|done|avoidable wait");

    time("q-rank-waterfall", "Which bar first?", [
        "index.html: wait=0-900 load=900-940 | style.css: =940-1030 | hero.jpg: wait=940-1000 load=1000-2400 | chat.js: =2400-3180 :: Four files. Which one would you fix first?",
        "index.html: wait=0-900 load=900-940 | style.css: =940-1030 | hero.jpg: wait=940-1000 load=1000-2400 | chat.js: =2400-3180 | ^LCP=2400 :: Mark the moment that matters: the hero image is visible.",
        "index.html: wait=0-900 load=900-940 | style.css: =940-1030 | hero.jpg: wait=940-1000 load=1000-2400 | chat.js: =2400-3180~ | ^LCP=2400 :: `chat.js` starts afterwards, so ignore it.",
        "index.html: wait=0-900 load=900-940 | style.css: =940-1030~ | hero.jpg: wait=940-1000* load=1000-2400! | chat.js: =2400-3180~ | ^LCP=2400 :: Largest part of the chain: 1400 ms download for 2.8 MB.",
        "index.html: wait=0-900! load=900-940 | style.css: =940-1030~ | hero.jpg: wait=940-1000* load=1000-1150+ | chat.js: =2400-3180~ | ^LCP=1150 :: Resized and as AVIF: 150 ms. Now the server is the longest part.",
        "index.html: wait=0-200+ load=200-240 | style.css: =240-330~ | hero.jpg: wait=240-300* load=300-450+ | chat.js: =450-1230~ | ^LCP=450 :: !!Fix the longest part, look again, repeat. The order comes from the picture, not from a checklist.",
    ], "look here|fixed|longest part");

    time("wp-vitals-page", "One visit and its three numbers", [
        "Screen: white=0-800! :: The visitor opens the page.",
        "Screen: white=0-800! headline=800-1900* | ^FCP=800 :: The first text appears: FCP. This is a helper metric.",
        "Screen: white=0-800! headline=800-1900+ photo=1900-6000* | ^FCP=800 LCP=1900 :: The largest element is painted: LCP 1.9 s. Good.",
        "Screen: white=0-800! headline=800-1900+ photo=1900-6000+ | Layout: banner_pushes_text=2600-2900! | ^FCP=800 LCP=1900 :: A banner arrives late and moves the text down. CLS grows to 0.18. Not good.",
        "Screen: white=0-800! headline=800-1900+ photo=1900-6000+ | Layout: shift=2600-2900! | Input: tap=4000-4120* | ^LCP=1900 :: The visitor taps, and 120 ms later the screen changes.",
        "Screen: white=0-800! headline=800-1900+ photo=1900-6000+ | Layout: shift=2600-2900! | Input: tap=4000-4120+ tap=5000-5450! | ^LCP=1900 :: A second tap takes 450 ms. INP reports the slow one.",
        "Loading: LCP_1.9_s=0-1900+ | Reacting: INP_450_ms=5000-5450! | Stability: CLS_0.18=2600-2900! :: !!Fast loading, but it jumps and reacts late. One number could never tell you that.",
    ], "now|good|not good");

    bars("q-lcp-element", "Visible area of each element (square pixels)", [
        "headline=28800* :: The headline: 360 x 80, completely visible.",
        "headline=28800 product_photo=160000* :: The photo: 400 x 400, completely visible.",
        "headline=28800 product_photo=160000 video=0! :: The video covers the whole screen, but its opacity is 0. It does not count.",
        "headline=28800 product_photo=160000 video=0! price=4800* :: The price is small.",
        "headline=28800 product_photo=160000 video=0! price=4800 second_photo=40000* :: The second photo is bigger, but only its top 100 px are on the screen.",
        "headline=28800 product_photo=160000+ video=0! price=4800 second_photo=40000 :: !!The product photo is the LCP element. Make this one fast, not the others.",
    ], "measuring|winner|ignored");

    rows("q-p75", "Eight visits, sorted. Number six decides", [
        "LCP: 1.4 1.6 1.9 2.0 2.2 2.4 3.9 5.0 :: Sort the visits from fast to slow.",
        "LCP: 1.4 1.6 1.9 2.0 2.2 2.4* 3.9 5.0 :: 75% of eight is six. Visit number six had 2.4 s.",
        "LCP: 1.4 1.6 1.9 2.0 2.2 2.4+ 3.9 5.0 | INP: 40 60 80 90 120 150* 240 700 :: 2.4 is below 2.5: good. INP next: 150 ms.",
        "LCP: 1.4 1.6 1.9 2.0 2.2 2.4+ 3.9 5.0 | INP: 40 60 80 90 120 150+ 240 700 | CLS: 0 0 .01 .02 .05 .12* .18 .30 :: INP is good. CLS at position six is 0.12.",
        "LCP: 1.4 1.6 1.9 2.0 2.2 2.4+ 3.9 5.0 | INP: 40 60 80 90 120 150+ 240 700 | CLS: 0 0 .01 .02 .05 .12! .18 .30 :: 0.12 is above 0.1. Not good.",
        "result: LCP_ok+ INP_ok+ CLS_not_ok! page_fails! :: !!All three must be good. Here a reserved space for one banner is probably enough.",
    ], "position 75%|good|not good");

    flow("wp-lab-field", "Field and lab take turns", "f:Field@0,0.6 l:Lab@1.5,0.6 c:Fix@3,0.6 r:Release@3,1.9", "f>l l>c c>r r>f c>l", [
        "f* f=p75_LCP_3.6_s l c r :: Start in the field: real visitors of the product page wait 3.6 s.",
        "f* f=phones_in_India l c r :: Split the data. One group is much slower.",
        "f+ f>l* l* l=slow_CPU,_slow_4G c r :: Copy the conditions of this group in the lab, until you see the same problem.",
        "l* l=photo_found_late f+ c r :: The recording shows the reason.",
        "l+ l>c* c* c=img_in_HTML f+ r :: Change one thing.",
        "c+ c>l* l* l=LCP_1.7_s f+ r :: Measure again under the same conditions. Better.",
        "c+ l+ c>r* r* f :: Release it.",
        "r+ r>f* f* f=p75_LCP_2.2_s l+ c+ :: Weeks later the field confirms it.",
        "f+ l+ c+ r+ f=what_and_for_whom l=why :: !!The field finds the problem, the lab explains it, and the field has the last word.",
    ], { px: 185, legend: "now|done" });

    bars("q-lighthouse-score", "Points out of 100", [
        "FCP=9.5* :: FCP: 0.95 of 10 points.",
        "FCP=9.5+ Speed_Index=9* :: Speed Index: 0.90 of 10 points.",
        "FCP=9.5+ Speed_Index=9+ LCP=15* :: LCP: 0.60 of 25 points. Ten points are lost.",
        "FCP=9.5+ Speed_Index=9+ LCP=15? TBT=12* :: TBT: 0.40 of 30 points. Eighteen points are lost.",
        "FCP=9.5+ Speed_Index=9+ LCP=15? TBT=12! CLS=25* :: CLS: all 25 points.",
        "FCP=9.5+ Speed_Index=9+ LCP=15? TBT=12! CLS=25+ total=70.5 :: !!70.5 points. TBT costs the most, so long JavaScript tasks come first.",
    ], "adding|good|most points lost|some points lost");

    bars("q-lab-vs-field", "LCP at p75, split step by step", [
        "lab=1.8+ field=3.6! :: Two numbers for one page. Both are correct.",
        "phone=3.75* desktop=2.2* :: Split by device: phones are slower.",
        "India=4.05* Germany=1.9* :: Split by country: India is much slower.",
        "phone/IN=5.2! phone/DE=2.3 desktop/IN=2.9 desktop/DE=1.5 :: Split by both: phones in India stand out.",
        "lab:_fast_CPU,_near=1.8+ lab:_4x_slower,_far=5* :: The lab with the same conditions now shows the same problem.",
        "phone/IN=5.2! phone/DE=2.3 desktop/IN=2.9 desktop/DE=1.5 :: !!Do not ask who is right. Ask which visitors your lab forgot.",
    ], "split|good|the slow group", " s");

    time("wp-script-loading", "Four ways to load one script", {
        plain: ["<script>", [
            "HTML: parse=0-200* :: The parser reads the HTML from the top.",
            "HTML: parse=0-200+ blocked=200-600! | Script: load=200-500* :: It finds `<script src>` and stops.",
            "HTML: parse=0-200+ blocked=200-600! | Script: load=200-500+ run=500-600* :: The script arrives and runs at once.",
            "HTML: parse=0-200+ blocked=200-600! parse=600-900* | Script: load=200-500+ run=500-600+ | ^DOM_ready=900 :: Only now does the parser go on.",
            "HTML: parse=0-200+ blocked=200-600! parse=600-900+ | Script: load=200-500+ run=500-600+ | ^DOM_ready=900 :: !!Everything below the script waits 400 ms.",
        ]],
        async: ["async", [
            "HTML: parse=0-200* :: The same start.",
            "HTML: parse=0-500* | Script: load=200-500* :: `async` loads next to the parser. Nobody waits.",
            "HTML: parse=0-500+ blocked=500-600! | Script: load=200-500+ run=500-600* :: As soon as the file is there it runs, in the middle of the HTML.",
            "HTML: parse=0-500+ blocked=500-600! parse=600-700+ | Script: load=200-500+ run=500-600+ | ^DOM_ready=700 :: !!Good for independent scripts. You do not know when it runs or in which order.",
        ]],
        defer: ["defer", [
            "HTML: parse=0-200* :: The same start.",
            "HTML: parse=0-500* | Script: load=200-500* :: `defer` also loads next to the parser.",
            "HTML: parse=0-600* | Script: load=200-500+ waits=500-600? :: The file is there, but it waits politely for the end of the HTML.",
            "HTML: parse=0-600+ | Script: load=200-500+ waits=500-600? run=600-700* | ^DOM_ready=700 :: Now it runs, and all elements exist.",
            "HTML: parse=0-600+ | Script: load=200-500+ waits=500-600? run=600-700+ | ^DOM_ready=700 :: !!No blocking, and the order is kept. The best default for your own code.",
        ]],
    }, "now|done|blocked|waiting");

    time("q-defer", "Two scripts in the head", {
        before: ["script in the head", [
            "html: =0-200* :: The HTML arrives. The preload scanner finds all three files.",
            "html: =0-200+ | app.css: =200-350* | vendor.js: load=200-600* | app.js: load=200-400* :: They load at the same time.",
            "html: =0-200+ | app.css: =200-350+ | vendor.js: load=200-600+ run=600-700* | app.js: load=200-400+ waits=400-700? :: `vendor.js` is first in the HTML, so it has to run first.",
            "html: =0-200+ | app.css: =200-350+ | vendor.js: load=200-600+ run=600-700+ | app.js: load=200-400+ waits=400-700? run=700-750* :: Then `app.js` runs.",
            "html: =0-200+ | app.css: =200-350+ | vendor.js: load=200-600! run=600-700! | app.js: load=200-400+ waits=400-700? run=700-750! | ^paint=750 :: !!The body comes after both scripts, so the first paint is at 750 ms.",
        ]],
        after: ["with defer", [
            "html: =0-200* :: The same page with `defer`.",
            "html: =0-200+ | app.css: =200-350* | vendor.js: load=200-600* | app.js: load=200-400* :: The same downloads.",
            "html: =0-200+ | app.css: =200-350+ | vendor.js: load=200-600* | app.js: load=200-400* | ^paint=350 :: The CSS is there, and nothing else blocks: paint at 350 ms.",
            "html: =0-200+ | app.css: =200-350+ | vendor.js: load=200-600+ run=600-700* | app.js: load=200-400+ waits=400-700? | ^paint=350 :: The scripts run later, in the same order as before.",
            "html: =0-200+ | app.css: =200-350+ | vendor.js: load=200-600+ run=600-700+ | app.js: load=200-400+ waits=400-700? run=700-750+ | ^paint=350 :: !!400 ms earlier on the screen, and no file changed.",
        ]],
    }, "now|done|delays the paint|waiting");

    time("q-async-race", "Which async script arrives first?", {
        cached: ["library in the cache", [
            "library.js: =0-5+ | app.js: load=0-60* :: Second visit: the library comes from the cache.",
            "library.js: =0-5+ run=5-25* | app.js: load=0-60* :: It runs first.",
            "library.js: =0-5+ run=5-25+ | app.js: load=0-60+ run=60-80* :: Then the app runs and finds the library.",
            "library.js: =0-5+ run=5-25+ | app.js: load=0-60+ run=60-80+ :: !!Works. On your computer it always works, because your cache is full.",
        ]],
        fresh: ["first visit", [
            "library.js: load=0-400* | app.js: load=0-90* :: First visit: both files come from the network.",
            "library.js: load=0-400* | app.js: load=0-90+ run=90-110* :: The small file wins the race and runs.",
            "library.js: load=0-400* | app.js: load=0-90+ error=90-110! :: The library does not exist yet: error.",
            "library.js: load=0-400+ run=400-440+ | app.js: load=0-90+ error=90-110! :: The library arrives too late.",
            "library.js: load=0-400+ run=400-440+ | app.js: load=0-90+ error=90-110! :: !!A race. With `defer` the order in the HTML decides, not the network.",
        ]],
    }, "now|done|error");

    bars("wp-compress-steps", "One script on its way to the browser (KB)", [
        "source=900* :: The code as you wrote it: comments, spaces, long names.",
        "source=900 minified=420* :: Minified: everything that only people need is gone.",
        "source=900 minified=420 gzip=130* :: gzip replaces repetitions with short references.",
        "source=900 minified=420 gzip=130 Brotli=112* :: Brotli knows common pieces of web code and does a little better.",
        "on_the_wire=112+ after_unpacking=420! :: In the browser the file is unpacked. The processor has to read all 420 KB.",
        "source=900 minified=420 gzip=130 Brotli=112+ :: !!Compression shortens the way, not the work. For less work you need less code.",
    ], "this step|result|work for the browser", " KB");

    rows("q-compress-jpeg", "What compression looks for", {
        text: ["Text", [
            "input: <li>Shoe</li> <li>Sock</li> <li>Hat</li> :: Text for the web repeats the same pieces.",
            "input: <li>Shoe</li>* <li>Sock</li> <li>Hat</li> | output: <li>Shoe</li>* :: The first piece is written down in full.",
            "input: <li>Shoe</li> <li>Sock</li>* <li>Hat</li> | output: <li>Shoe</li> (copy)Sock(copy)* :: The second one becomes \"the same frame, other word\".",
            "input: <li>Shoe</li> <li>Sock</li> <li>Hat</li>* | output: <li>Shoe</li> (copy)Sock(copy) (copy)Hat(copy)* :: And so on.",
            "output: short+ :: !!Much repetition, much saving.",
        ]],
        jpeg: ["JPEG", [
            "input: 9f 03 e1 7a c4 5b :: The bytes of a JPEG.",
            "input: 9f* 03 e1 7a c4 5b | seen_before?: no! :: Is there anything that occurred before? No.",
            "input: 9f 03* e1* 7a* c4 5b | seen_before?: no! no! no! :: Still nothing. The JPEG format has already removed the repetitions.",
            "input: 9f 03 e1 7a c4 5b | output: header! 9f 03 e1 7a c4 5b :: The output is the input plus a header.",
            "output: larger! :: !!No repetition, no saving. Only processor time is lost.",
        ]],
    }, "looking|short|no gain");

    bars("q-bytes-to-seconds", "Seconds on slow 4G (200 KB per second)", [
        "source=4.5! :: 900 KB: four and a half seconds for one script.",
        "source=4.5! minified=2.1* :: Minified: saves 2.4 s.",
        "source=4.5! minified=2.1 gzip=0.65* :: Compressed: saves another 1.45 s.",
        "source=4.5! minified=2.1 gzip=0.65 Brotli=0.56* :: Brotli instead of gzip: 0.09 s.",
        "source=4.5! minified=2.1 gzip=0.65+ Brotli=0.56+ :: !!Convert bytes to seconds, and it becomes clear which steps matter.",
    ], "this step|good|slow", " s");

    flow("wp-cache-flow", "What the browser does with its copy", "r:Request@0,1 c:Copy?@1.35,1 f:Fresh?@2.7,1 u:Use_copy@4.1,0 a:Ask_server@4.1,1 l:Download@1.35,2.1", "r>c c>f c>l f>u f>a a>u a>l", [
        "r* c f u a l r=app.js :: The page needs a file.",
        "r+ r>c* c* f u a l c=empty :: First visit: is there a copy? No.",
        "r+ c+ c>l* l* f u a l=200_+_ETag :: Download it, and store it with its `Cache-Control` and ETag.",
        "r* c* r>c* f u a l+ c=yes :: Next visit: there is a copy.",
        "r+ c+ c>f* f* u a l f=younger_than_max-age? :: Is it still fresh?",
        "r+ c+ f+ f>u* u* a l u=0_ms :: Yes: use it. No request at all.",
        "r+ c+ f! f>a* a* u l f=too_old a=If-None-Match :: Too old: ask the server \"is this version still good?\".",
        "r+ c+ f a+ a>u* u* l a=304 :: `304 Not Modified`: the copy is good again. Cost: one round trip.",
        "r+ c+ f a+ a>l* l* u a=200_new_file :: Or it has changed: download the new version.",
        "r+ c+ f+ u+ a+ l+ :: !!Fresh costs nothing, stale costs a round trip, missing costs everything.",
    ], { px: 158, legend: "now|yes / done|too old" });

    rows("q-second-visit", "Second visit, file by file", [
        "index.html: 20_KB | app.js: 200_KB | photo.jpg: 300_KB | api/cart: 2_KB :: First visit: 522 KB. What is left for the second one?",
        "index.html: ask* 304+ | app.js: 200_KB | photo.jpg: 300_KB | api/cart: 2_KB :: `no-cache`: ask first. Unchanged, so only headers travel.",
        "index.html: 304+ | app.js: fresh,_no_request+ | photo.jpg: 300_KB | api/cart: 2_KB :: A name with a hash and one year: no request.",
        "index.html: 304+ | app.js: fresh,_no_request+ | photo.jpg: ask* 304? | api/cart: 2_KB :: Without `Cache-Control` the browser asks. A round trip for nothing.",
        "index.html: 304+ | app.js: fresh,_no_request+ | photo.jpg: 304? | api/cart: full_download! :: `no-store`: loaded every time. Right for a cart.",
        "requests: html photo? cart | bytes: 2.6_KB+ :: !!2.6 KB instead of 522 KB. The photo could even save its request.",
    ], "asking|good|always loaded|could be better");

    rows("q-broken-release", "Release on Tuesday", {
        old: ["max-age on HTML", [
            "server: index.html_v1 app.js_v1 | browser: empty~ :: Monday. The server has version 1.",
            "server: index.html_v1 app.js_v1 | browser: index.html_v1+ app.js_v1+ :: A visitor loads both. The HTML may be used for a day without asking.",
            "server: index.html_v2* app.js_v2* | browser: index.html_v1 app.js_v1 :: Tuesday: release. The old files are deleted.",
            "server: index.html_v2 app.js_v2 | browser: index.html_v1? app.js_v2! :: The old HTML comes from the cache, the script comes new from the server.",
            "page: buttons_from_v1! code_from_v2! :: Two releases in one page. The buttons are dead.",
            "page: broken! :: !!The HTML decides which release a visitor gets, so never let it get old unnoticed.",
        ]],
        good: ["hash names + no-cache", [
            "server: index.html app.a1.js | browser: empty~ :: Monday. The script has its hash in the name.",
            "server: index.html app.a1.js | browser: index.html+ app.a1.js+ :: A visitor loads both.",
            "server: index.html* app.a1.js app.b2.js* :: Tuesday: a new file next to the old one, and a new HTML that points to it.",
            "server: index.html app.a1.js app.b2.js | browser: ask_for_html* app.a1.js :: The visitor comes back. The browser asks for the HTML, because of `no-cache`.",
            "server: index.html app.a1.js app.b2.js | browser: index.html_new+ app.b2.js+ :: It gets the new HTML and, through it, the new script.",
            "page: one_release+ :: !!Old page with old script, or new page with new script. Never a mixture.",
        ]],
    }, "changes|fine|broken|old copy");

    flow("wp-image-choice", "How the browser picks an image", "p:picture@0,1 t:Type?@1.25,1 w:Width?@2.5,1 a:400w@3.8,0 b:800w@3.8,1 c:1600w@3.8,2", "p>t t>w w>a w>b w>c", [
        "p* t w a b c :: A photo in two formats and three widths. The browser chooses.",
        "p+ p>t* t* w a b c t=AVIF? :: Can I show AVIF? All current browsers can.",
        "t+ p+ t>w* w* a b c w=sizes:_100vw :: How wide will it be? `sizes` says: the full width of the window.",
        "t+ p+ w* a b c w=390_px_x_2 :: The phone is 390 px wide and has a density of 2: 780 pixels are needed.",
        "t+ p+ w+ w>a! a! b c a=too_small :: 400 pixels would look blurred.",
        "t+ p+ w+ a~ w>b+ b+ c b=big_enough :: 800 pixels are enough.",
        "t+ p+ w+ a~ b+ c~ c=too_much :: 1600 would look the same and cost four times the pixels.",
        "p+ t+ w+ b+ a~ c~ :: !!You offer and describe, the browser decides. It knows the screen, you do not.",
    ], { px: 165, legend: "deciding|chosen|blurred" });

    bars("q-srcset", "Pixels needed and file chosen", [
        "phone:_window=390* :: The phone is 390 CSS pixels wide. `sizes` says 100vw: the image takes all of it.",
        "phone:_window=390 phone:_x_3=1170* :: Three device pixels per CSS pixel: 1170 pixels.",
        "phone:_x_3=1170 chosen:_s-1600=1600+ :: 800 is too small, so the 1600 file.",
        "laptop:_window=1440* :: The laptop: 1440 CSS pixels.",
        "laptop:_window=1440 laptop:_half=720* :: From 900 px on, the image takes only half: 720 pixels, density 1.",
        "laptop:_half=720 chosen:_s-800=800+ :: The 800 file is enough.",
        "phone_needs=1170 laptop_needs=720 :: !!The small device needs the bigger image. Window width alone would have led to the wrong answer.",
    ], "calculating|chosen", " px");

    bars("q-gallery", "Data for the gallery (KB)", [
        "all=18000! :: 60 images with 300 KB each: 18 MB.",
        "all=18000! lazy=5400* :: `loading=\"lazy\"`: only the 18 images that are seen.",
        "all=18000! lazy=5400 right_size=486* :: 600 instead of 2000 px wide: 9% of the pixels.",
        "all=18000! lazy=5400 right_size=486 AVIF=243* :: A modern format: about half of that.",
        "all=18000! AVIF=243+ :: !!From 18 MB to about 0.25 MB. The three savings multiply.",
    ], "this step|result|before", " KB");

    time("wp-font-display", "Text while the font is loading (arrives at 1.2 s)", {
        block: ["block", [
            "Text: invisible=0-400! | Font: load=0-1200* :: The page is laid out, but the text is not drawn.",
            "Text: invisible=0-1200! | Font: load=0-1200+ :: The visitor sees gaps. After 3 s at the latest a replacement would appear.",
            "Text: invisible=0-1200! brand_font=1200-2000+ | Font: load=0-1200+ :: The font arrives, and the text appears.",
            "Text: invisible=0-1200! brand_font=1200-2000+ | Font: load=0-1200+ :: !!No swap to see, but nobody can read for 1.2 s.",
        ]],
        swap: ["swap", [
            "Text: Arial=0-400* | Font: load=0-1200* :: A replacement is drawn at once. People can read.",
            "Text: Arial=0-1200+ | Font: load=0-1200+ :: The font arrives.",
            "Text: Arial=0-1200+ brand_font=1200-2000* | Font: load=0-1200+ | ^may_jump=1200 :: The text is exchanged. If the widths differ, lines break differently.",
            "Text: Arial=0-1200+ brand_font=1200-2000+ | Font: load=0-1200+ | ^may_jump=1200 :: !!Readable immediately. Use `size-adjust` so that the swap does not move anything.",
        ]],
        optional: ["optional", [
            "Text: -=0-100! | Font: load=0-1200* :: A very short wait of about 0.1 s.",
            "Text: -=0-100! Arial=100-1200+ | Font: load=0-1200* :: The font is not there, so this page view stays with the replacement.",
            "Text: -=0-100! Arial=100-2000+ | Font: load=0-1200+ cached=1200-2000~ :: The font arrives and goes into the cache.",
            "Text: -=0-100! Arial=100-2000+ | Font: load=0-1200+ cached=1200-2000~ :: !!No jump, ever. The brand font appears from the next page on.",
        ]],
    }, "now|readable|invisible");

    grid("q-font-values", "The font arrives after 1.2 s", [
        "value,text visible at,swap later?; block,?,?; swap,?,?; fallback,?,?; optional,?,? :: Two questions for each value.",
        "value,text visible at,swap later?; block,1.2 s!,no+; swap,?,?; fallback,?,?; optional,?,? :: `block` hides the text until the font is there.",
        "value,text visible at,swap later?; block,1.2 s!,no+; swap,0 s+,yes!; fallback,?,?; optional,?,? :: `swap` shows it at once and exchanges it later.",
        "value,text visible at,swap later?; block,1.2 s!,no+; swap,0 s+,yes!; fallback,0.1 s+,yes!; optional,?,? :: `fallback` is a mixture. 1.2 s is within its limit of about 3 s.",
        "value,text visible at,swap later?; block,1.2 s!,no+; swap,0 s+,yes!; fallback,0.1 s+,yes!; optional,0.1 s+,no+ :: `optional` shows it early and never exchanges it.",
        "value,text visible at,swap later?; block,1.2 s!,no+; swap,0 s+,yes!; fallback,0.1 s+,yes!; optional,0.1 s+,no+ :: !!`optional` is best for all numbers, but the first visit may not see the brand font.",
    ], "now|good|not good");

    bars("q-font-diet", "Font files in KB", [
        "regular=48 italic=50 medium=49 bold=49 black=51~ :: Five files are defined. `black` is never used, so the browser does not load it.",
        "regular=48+ italic=50 medium=49 bold=49 :: `regular` carries 92% of the text. It stays.",
        "regular=48+ italic=50! medium=49 bold=49 :: `italic`: 50 KB for 0.5% of the text.",
        "regular=48+ italic=50! medium=49! bold=49 :: `medium`: 49 KB, and hardly anybody sees the difference to `bold`.",
        "regular=48+ bold=49+ :: 97 instead of 196 KB.",
        "regular=48+ bold=49+ or:_variable=70* :: !!Ask for each file: how much text does it carry? From three weights on, a variable font is the better deal.",
    ], "alternative|keep|drop", " KB");

    time("wp-js-cost", "What happens to a script on a cheap phone", [
        "Network: download=0-1500* :: 300 KB on slow 4G. So far a script costs the same as an image.",
        "Network: download=0-1500+ | Main_thread: compile=1500-1900* :: The browser reads and compiles 1 MB of unpacked code.",
        "Network: download=0-1500+ | Main_thread: compile=1500-1900+ run=1900-3300* :: Then the code runs. This is the largest part.",
        "Network: download=0-1500+ | Main_thread: compile=1500-1900+ run=1900-3300+ | Visitor: tap=2200-2300* no_answer=2300-3300! :: A tap during this time has to wait.",
        "Network: download=0-1500+ | Main_thread: compile=1500-1900! run=1900-3300! | Visitor: tap=2200-2300* no_answer=2300-3300! answer=3300-3400+ :: The answer comes one second later.",
        "Network: download=0-600+ | Main_thread: run=600-1000+ | Visitor: tap=2200-2300+ :: !!Send a third of the code, and all three parts shrink: loading, compiling, running.",
    ], "now|done|blocks the visitor");

    bars("q-image-vs-script", "300 KB on a cheap phone (ms)", [
        "image:_network=1500* :: The image needs 1.5 s on the network.",
        "image:_network=1500 script:_network=1500* :: The script too. Same size, same time.",
        "image:_network=1500 image:_main_thread=0+ script:_network=1500 :: The image is decoded in the background. The main thread stays free.",
        "image:_main_thread=0+ script:_laptop=450* :: The script blocks a laptop for 450 ms.",
        "image:_main_thread=0+ script:_laptop=450 script:_phone=1800! :: On the phone it is 1800 ms.",
        "image:_main_thread=0+ script:_phone=1800! :: !!Bytes are not equal. Count the kilobytes of JavaScript separately.",
    ], "counting|free|blocked", " ms");

    rows("q-what-to-split", "Now or later?", [
        "parts: router_25 charts_180 date_picker_60 product_list_40 editor_290 icons_12 :: 607 KB in one file. Which parts does the first screen need?",
        "first: router_25+ | open: charts_180 date_picker_60 product_list_40 editor_290 icons_12 :: The router is needed on every page.",
        "first: router_25+ product_list_40+ icons_12+ | open: charts_180 date_picker_60 editor_290 :: Product list and icons are visible at once.",
        "first: router_25+ product_list_40+ icons_12+ | later: charts_180* | open: date_picker_60 editor_290 :: Charts are only on `/reports`: split by page.",
        "first: router_25+ product_list_40+ icons_12+ | later: charts_180 editor_290* | open: date_picker_60 :: The editor is only for staff: load it on click.",
        "first: router_25+ product_list_40+ icons_12+ | later: charts_180 editor_290 date_picker_60* :: The date picker: load it when the field gets the focus.",
        "first: 77_KB+ | later: 530_KB~ :: !!77 instead of 607 KB for the first screen. Split by page first, then by click.",
    ], "moved|needed now");

    seq("wp-cdn", "A CDN between visitor and server", "Visitor A|Edge (Sydney)|Origin (Frankfurt)|Visitor B", [
        "0>1 GET / (10 ms away) :: Visitor A in Sydney talks to the edge server in Sydney.",
        "@1 no copy: miss :: The edge has never seen this page.",
        "1>2 GET / (280 ms) :: It asks your server, over a connection that is already open.",
        "2>1 HTML, s-maxage=60 :: The origin answers and allows shared caches to keep it for 60 seconds.",
        "@1 copy stored :: The edge keeps a copy ...",
        "1>0 HTML :: ... and passes the answer on. Visitor A waited about 430 ms.",
        "3>1 GET / :: Visitor B, a few seconds later.",
        "1>3 HTML (hit, 30 ms) :: The copy is there. Frankfurt does not notice anything.",
        "@2 no work :: !!The first one pays, all others profit. That is why the hit rate is so important.",
    ], { gap: 220 });

    bars("q-hit-rate", "Requests per second that reach the origin", [
        "limit=200* :: The origin can handle 200 requests per second. 1500 arrive at the CDN.",
        "limit=200 80%=300! :: With 80% hits, 300 still come through. Too many.",
        "limit=200 80%=300! 90%=150+ :: 90%: 150. It works, with little reserve.",
        "limit=200 80%=300! 90%=150+ 95%=75+ :: 95%: half of that.",
        "limit=200 80%=300! 90%=150+ 95%=75+ 99%=15+ :: 99%: hardly anything.",
        "limit=200 90%=150+ 95%=75+ 99%=15+ :: !!Look at the misses. From 90% to 95% the load on your server is halved.",
    ], "limit|ok|too much", "/s");

    bars("q-ttfb-parts", "What can be saved? (ms)", [
        "redirects=380 DNS=40 connection=200 waiting=780 :: 1400 ms before the first byte.",
        "redirects=380 DNS=40 connection=200 waiting=780! :: Waiting is the largest part. 150 ms would be realistic.",
        "save:_waiting=630* save:_redirects=380* :: Redirects can disappear completely.",
        "save:_waiting=630* save:_redirects=380* save:_connection=160* save:_DNS=10~ :: A nearby edge shortens the connection. DNS is fine.",
        "after:_waiting=150+ after:_connection=40+ after:_DNS=30+ :: 220 ms are left.",
        "before=1400! after=220+ :: !!Not the largest part comes first, but the largest **avoidable** part.",
    ], "can be saved|after|too slow", " ms");

    time("wp-long-task", "A tap while the page is working", {
        long: ["One long task", [
            "Main_thread: list=0-300* :: The main thread works through a long list: 300 ms in one piece.",
            "Main_thread: list=0-300* | Visitor: tap=60-70? :: After 60 ms the visitor taps. Nobody can interrupt the task.",
            "Main_thread: list=0-300* | Visitor: waits=60-300! :: The tap waits in the queue.",
            "Main_thread: list=0-300+ handler=300-320* paint=320-335* | Visitor: waits=60-335! :: Now the click handler runs, and then the screen is painted.",
            "Main_thread: list=0-300! handler=300-320+ paint=320-335+ | Visitor: waits_275_ms=60-335! :: !!275 ms for a handler of 20 ms. The input delay was the problem, not your handler.",
        ]],
        cut: ["Cut into pieces", [
            "Main_thread: list=0-50* :: The same list, in pieces of 50 ms.",
            "Main_thread: list=0-50+ list=52-102* | Visitor: tap=60-70? :: The tap arrives during the second piece.",
            "Main_thread: list=0-50+ list=52-102+ handler=102-122* paint=122-137* | Visitor: waits=60-137? :: At the next pause the click has its turn.",
            "Main_thread: list=0-50+ list=52-102+ handler=102-122+ paint=122-137+ list=139-189* | Visitor: waits=60-137+ :: Then the list goes on.",
            "Main_thread: list=0-50+ list=52-102+ handler=102-122+ paint=122-137+ rest_of_the_list=139-347+ | Visitor: 77_ms=60-137+ :: !!77 ms instead of 275. The list takes a little longer, but nobody notices.",
        ]],
    }, "running|done|blocked|waiting");

    time("q-paint-first", "One click, two orders", {
        one: ["Everything in one task", [
            "Main_thread: sort=0-180* :: Click! The handler starts to sort.",
            "Main_thread: sort=0-180+ show=180-200* :: It writes the result into the page. Not visible yet.",
            "Main_thread: sort=0-180+ show=180-200+ statistics=200-320* :: It prepares the statistics.",
            "Main_thread: sort=0-180+ show=180-200+ statistics=200-320+ | ^visible=320 :: Only after the handler does the browser paint.",
            "Main_thread: sort=0-180! show=180-200+ statistics=200-320! | ^visible=320 :: !!The visitor waits for statistics that nobody sees.",
        ]],
        split: ["Paint first", [
            "Main_thread: hint=0-10* :: Click! First a short text: \"sorting...\".",
            "Main_thread: hint=0-10+ | ^first_reaction=10 :: A pause. The browser paints. The visitor knows that the click has worked.",
            "Main_thread: hint=0-10+ sort=10-190* | ^first_reaction=10 :: Now the sorting.",
            "Main_thread: hint=0-10+ sort=10-190+ show=190-210* | ^first_reaction=10 result=210 :: The result appears after about 210 ms.",
            "Main_thread: hint=0-10+ sort=10-190+ show=190-210+ statistics=210-330~ | ^first_reaction=10 result=210 :: The statistics come last, when nobody waits.",
            "Main_thread: hint=0-10+ sort=10-190+ show=190-210+ statistics=210-330~ | ^first_reaction=10 result=210 :: !!The same work in another order. The first reaction comes after 10 instead of 320 ms.",
        ]],
    }, "running|done|not needed for the picture");

    rows("q-tbt", "Which part of each task blocks?", [
        "tasks: 30 120 45 260 70 | blocking: ? :: Five tasks while the page is loading.",
        "tasks: 30+ 120 45 260 70 | blocking: 0 :: 30 ms: below 50. Free.",
        "tasks: 30+ 120* 45 260 70 | blocking: 0 70* :: 120 ms: 70 above the limit.",
        "tasks: 30+ 120 45+ 260 70 | blocking: 0 70 0 :: 45 ms: free.",
        "tasks: 30+ 120 45+ 260! 70 | blocking: 0 70 0 210! :: 260 ms: 210 above. The worst one.",
        "tasks: 30+ 120 45+ 260! 70* | blocking: 0 70 0 210! 20* :: 70 ms: 20 above.",
        "TBT: 0 + 70 + 0 + 210 + 20 = 300_ms! :: !!TBT 300 ms. Cut the task of 260 ms first: it causes 70% of the result.",
    ], "counting|free|worst");

    grid("wp-shift", "A page while its image is loading", {
        bad: ["img without size", [
            "Shop :: The HTML is there. The image has no size, so its height is 0.",
            "Shop; Headline; Price 49 EUR; [Cancel] [Buy] :: Text and buttons stand directly below the menu. The visitor aims for \"Cancel\".",
            "Shop; (photo)*; (photo)*; Headline!; Price 49 EUR!; [Cancel] [Buy]! :: The photo arrives and needs space. Everything below jumps down.",
            "Shop; (photo); (photo); Headline; Price 49 EUR; [Cancel] [Buy]! :: The finger was already on its way and hits something else.",
            "Shop; (photo); (photo); Headline; Price 49 EUR; [Cancel] [Buy]! :: !!The photo came late, and nobody had kept a place for it.",
        ]],
        good: ["img with width + height", [
            "Shop; (reserved); (reserved) :: `width=\"800\" height=\"600\"`: the browser knows the ratio and keeps the space.",
            "Shop; (reserved); (reserved); Headline; Price 49 EUR; [Cancel] [Buy] :: The text already stands in its final place.",
            "Shop; (photo)+; (photo)+; Headline; Price 49 EUR; [Cancel] [Buy] :: The photo arrives and fills its frame.",
            "Shop; (photo)+; (photo)+; Headline+; Price 49 EUR+; [Cancel] [Buy]+ :: !!Nothing moved. Two attributes, CLS 0.",
        ]],
    }, "arrives|in place|jumped");

    bars("q-banner-shift", "Score of the banner", [
        "article_before=700* :: The article is visible from y = 100 to 800: 700 px.",
        "article_before=700 moves_by=120* :: The banner pushes it down by 120 px.",
        "touched=700* moves_by=120 screen=800 :: Old and new position together, cut off at the edge: still 100 to 800.",
        "impact_%=87.5* distance_%=15* :: Impact 700 / 800 = 0.875. Distance 120 / 800 = 0.15.",
        "score_x1000=131! limit_x1000=100 :: 0.875 x 0.15 = 0.131. The limit is 0.1.",
        "fixed_at_the_bottom=0+ limit_x1000=100 :: !!A banner that lies on top moves nothing: score 0.",
    ], "calculating|good|too high");

    grid("q-which-shifts", "Does it count?", [
        "shift,click before?,layout?,counts?; A list grows,?,?,?; B comments,?,?,?; C chat button,?,?,?; D image,?,?,? :: Two questions for each shift.",
        "shift,click before?,layout?,counts?; A list grows,200 ms*,yes,no+; B comments,?,?,?; C chat button,?,?,?; D image,?,?,? :: A: 200 ms after a click. Expected, so it does not count.",
        "shift,click before?,layout?,counts?; A list grows,200 ms,yes,no+; B comments,900 ms*,yes,YES!; C chat button,?,?,?; D image,?,?,? :: B: 900 ms is more than 500 ms. It counts, although the visitor clicked.",
        "shift,click before?,layout?,counts?; A list grows,200 ms,yes,no+; B comments,900 ms,yes,YES!; C chat button,none,no*,no+; D image,?,?,? :: C: only a `transform`. The layout stays the same.",
        "shift,click before?,layout?,counts?; A list grows,200 ms,yes,no+; B comments,900 ms,yes,YES!; C chat button,none,no,no+; D image,none*,yes,YES! :: D: scrolling is no click. It counts.",
        "shift,click before?,layout?,counts?; A list grows,200 ms,yes,no+; B comments,900 ms,yes,YES!; C chat button,none,no,no+; D image,none,yes,YES! :: !!Slow answers turn expected changes into shifts. React within 500 ms, or reserve the space at the click.",
    ], "look here|does not count|counts");

    time("wp-frames", "Three frames of an animation at 60 Hz", {
        left: ["Animate left", [
            "Main_thread: JS=0-3* | ^frame_1=16.7 frame_2=33.3 frame_3=50 :: Each frame has 16.7 ms.",
            "Main_thread: JS=0-3+ layout=3-12* | ^frame_1=16.7 frame_2=33.3 frame_3=50 :: `left` has changed, so the layout must be calculated again.",
            "Main_thread: JS=0-3+ layout=3-12+ paint=12-20! | ^frame_1=16.7 frame_2=33.3 frame_3=50 :: Then painting. 20 ms are too long: frame 1 is missed.",
            "Main_thread: JS=0-3+ layout=3-12+ paint=12-20! wait=20-33~ | ^missed=16.7 frame_2=33.3 frame_3=50 :: The picture appears only with frame 2.",
            "Main_thread: JS=0-3+ layout=3-12+ paint=12-20! JS=33-36* layout=36-45* paint=45-53! | ^missed=16.7 shown=33.3 missed=50 :: And so on: every second frame is missing.",
            "Main_thread: JS=0-3 layout=3-12! paint=12-20! JS=33-36 layout=36-45! paint=45-53! | ^missed=16.7 shown=33.3 missed=50 :: !!30 instead of 60 pictures per second. The visitor sees stutter.",
        ]],
        transform: ["Animate transform", [
            "Main_thread: start=0-2* | ^frame_1=16.7 frame_2=33.3 frame_3=50 :: The main thread only starts the animation.",
            "Main_thread: start=0-2+ | Compositor: move=2-4* | ^frame_1=16.7 frame_2=33.3 frame_3=50 :: Another thread moves the finished picture.",
            "Main_thread: start=0-2+ other_work=5-45? | Compositor: move=2-4+ move=17-19* | ^shown=16.7 frame_2=33.3 frame_3=50 :: Even while the main thread is busy ...",
            "Main_thread: start=0-2+ other_work=5-45? | Compositor: move=2-4+ move=17-19+ move=34-36* | ^shown=16.7 shown=33.3 frame_3=50 :: ... the movement goes on.",
            "Main_thread: start=0-2+ other_work=5-45? | Compositor: move=2-4+ move=17-19+ move=34-36+ | ^shown=16.7 shown=33.3 shown=50 :: !!No layout, no paint, no missed frame.",
        ]],
    }, "now|done|too late|busy");

    bars("q-frame-budget", "Pictures per second", [
        "10_ms=60+ :: 10 ms of work fit into one frame of 16.7 ms: 60 pictures per second.",
        "10_ms=60+ 20_ms=30! :: 20 ms do not fit. The picture waits for the second beat: 30.",
        "10_ms=60+ 20_ms=30! 40_ms=20! :: 40 ms need three beats: 20.",
        "10_ms=60+ 17_ms=30! 20_ms=30! 40_ms=20! :: Even 17 ms are too long. There is nothing between 60 and 30.",
        "120_Hz,_8_ms=120+ 120_Hz,_10_ms=60! :: On a 120 Hz screen only 8.3 ms are left.",
        "10_ms=60+ 20_ms=30! 40_ms=20! :: !!The screen has a fixed beat. A little too late means a whole frame too late.",
    ], "now|smooth|stutters");

    flow("q-progress-bar", "What does one update start?", "j:Set_value@0,0.8 l:Layout@1.3,0.8 p:Paint@2.6,0.8 c:Composite@3.9,0.8", "j>l l>p p>c j>c", {
        width: ["width", [
            "j* l p c j>c~ j=width:_42% :: JavaScript sets a new width.",
            "j+ j>l* l* p c j>c~ l=4_ms :: A new width means a new layout, also for the neighbours.",
            "j+ l+ l>p* p* c j>c~ p=3_ms :: Then the area is painted again.",
            "j+ l+ p+ p>c* c* j>c~ :: Then the layers are put together.",
            "j! l! p! c+ j>c~ j=50_x_per_second :: 50 times per second, on the thread that also reads the data.",
            "j! l! p! c+ j>c~ :: !!A tiny bar causes 350 ms of extra work per second.",
        ]],
        scale: ["transform: scaleX", [
            "j* l~ p~ c j>l~ l>p~ p>c~ j=scaleX(0.42) :: JavaScript sets a new scale.",
            "j+ j>c* c* l~ p~ j>l~ l>p~ p>c~ :: Layout and paint are skipped.",
            "j+ c+ j>c+ l~ p~ j>l~ l>p~ p>c~ c=stretch_a_picture :: The finished picture is only stretched.",
            "j+ c+ j>c+ l~ p~ j>l~ l>p~ p>c~ j=10_x_per_second :: Ten updates per second are enough. The transition fills the gaps.",
            "j+ c+ l~ p~ j>l~ l>p~ p>c~ :: !!The same look, almost no work.",
        ]],
    }, { px: 160, legend: "now|done|expensive" });

    time("wp-basic-map", "Basic on one time line", [
        "Network: connect=0-300* :: CDN: shorten the distance.",
        "Network: connect=0-300+ HTML=300-450* :: Server time and compression.",
        "Network: connect=0-300+ HTML=300-450+ CSS+font=450-600* | Browser: first_paint=600-680* :: Critical path: only necessary CSS, scripts with `defer`.",
        "Network: connect=0-300+ HTML=300-450+ CSS+font=450-600+ photo=600-850* | Browser: first_paint=600-680+ LCP=850-900* :: Images: in the HTML, right size, high priority.",
        "Network: connect=0-300+ HTML=300-450+ CSS+font=450-600+ photo=600-850+ | Browser: first_paint=600-680+ LCP=850-900+ | JavaScript: run=900-1000* :: JavaScript: little, late, and cut into pieces.",
        "Network: connect=0-300+ HTML=300-450+ CSS+font=450-600+ photo=600-850+ | Browser: first_paint=600-680+ LCP=850-900+ | JavaScript: run=900-1000+ | Visitor: tap=1150-1220* :: The tap is answered immediately, and nothing jumps.",
        "Second_visit: HTML_check=0-150+ paint=150-230+ LCP=230-280+ :: Next time most files come from the cache.",
        "Network: connect=0-300+ HTML=300-450+ CSS+font=450-600+ photo=600-850+ | Browser: first_paint=600-680+ LCP=850-900+ | JavaScript: run=900-1000+ | Visitor: tap=1150-1220+ :: !!Every topic of Basic makes one of these bars shorter, or lets it start earlier.",
    ], "now|done");

    bars("wp-slow-start", "KB per round trip on a new connection", [
        "trip_1=14* :: The server does not know the line yet. It sends 10 packets, about 14 KB, and waits.",
        "trip_1=14+ trip_2=28* :: Everything was confirmed. The window doubles: 28 KB.",
        "trip_1=14+ trip_2=28+ trip_3=56* :: Doubled again: 56 KB.",
        "trip_1=14+ trip_2=28+ trip_3=56+ trip_4=112* :: Fourth round: 112 KB. In total 210 KB are there.",
        "trip_1=14+ trip_2=28+ trip_3=56+ trip_4=112+ trip_5=112! :: A packet is lost. The window does not grow, or even becomes smaller.",
        "new_connection=14 warm_connection=112+ :: A connection that is reused keeps its large window.",
        "trip_1=14+ trip_2=28+ trip_3=56+ trip_4=112+ :: !!The first round trip is the narrowest. Put the most important bytes there, and keep connections open.",
    ], "on the way|confirmed|loss", " KB");

    bars("q-bandwidth-latency", "10 round trips and 600 KB (ms)", [
        "waiting=1000 transfer=480 :: Today: 10 x 100 ms of waiting plus 480 ms of transfer.",
        "waiting=1000! transfer=240* :: Offer A doubles the bandwidth. Only the smaller part is halved.",
        "today=1480 A=1240* :: A: 1240 ms.",
        "waiting=500* transfer=480 :: Offer B halves the latency. The larger part is halved.",
        "today=1480 A=1240 B=980+ :: B: 980 ms.",
        "today=1480 A=1240 B=980+ :: !!Web pages wait more than they transfer. So bring the server closer and remove round trips.",
    ], "changes|better|unchanged", " ms");

    bars("q-window-edge", "Time until the HTML is complete (RTT 200 ms)", [
        "13_KB=200+ :: 13 KB fit into the first window of 14 KB: one round trip.",
        "13_KB=200+ 16_KB=400! :: 16 KB: the last two KB have to wait for the second round trip.",
        "13_KB=200+ 16_KB=400! 40_KB=400+ :: 40 KB: still two round trips, because 14 + 28 = 42.",
        "13_KB=200+ 16_KB=400! 40_KB=400+ 44_KB=600! :: 44 KB: again one more.",
        "useful_after=200+ complete_after=400 :: But the browser already works with the first 14 KB.",
        "13_KB=200+ 16_KB=400! 40_KB=400+ 44_KB=600! :: !!It is a staircase, not a slope. Put the head and the first content before the first step.",
    ], "now|below the edge|just above", " ms");

    time("wp-multiplexing", "Four files on three versions of HTTP", {
        h1: ["HTTP/1.1", [
            "conn_1: A=0-100* | conn_2: B=0-60* :: Two connections in this picture (real browsers use up to six).",
            "conn_1: A=0-100* | conn_2: B=0-60+ C=60-160* :: C has to wait until B is finished.",
            "conn_1: A=0-100+ D=100-160* | conn_2: B=0-60+ C=60-160* :: D waits for A.",
            "conn_1: A=0-100+ D=100-160+ | conn_2: B=0-60+ C=60-160+ :: !!One answer at a time per connection. File number seven is always waiting.",
        ]],
        h2: ["HTTP/2", [
            "TCP: A=0-20* B=20-40* C=40-60* D=60-80* :: One connection. The answers are cut into frames and mixed.",
            "TCP: A=0-20+ B=20-40+ C=40-60+ D=60-80+ A=80-100* B=100-120* :: All files make progress at the same time.",
            "TCP: A=0-20+ B=20-40+ C=40-60+ D=60-80+ lost=80-100! B=100-120? C=120-140? :: A packet is lost. TCP keeps everything after it back ...",
            "TCP: A=0-20+ B=20-40+ C=40-60+ D=60-80+ all_wait=80-180! A=180-200+ B,C=200-240+ :: ... although B and C have already arrived.",
            "TCP: A=0-20+ B=20-40+ C=40-60+ D=60-80+ all_wait=80-180! A=180-200+ B,C=200-240+ :: !!Many files on one line, but one lost packet stops them all.",
        ]],
        h3: ["HTTP/3", [
            "A: A1=0-20* | B: B1=20-40* | C: C1=40-60* :: QUIC knows the streams. Each file has its own order.",
            "A: A1=0-20+ lost=80-100! | B: B1=20-40+ B2=100-120* | C: C1=40-60+ C2=120-140* :: The packet of A is lost.",
            "A: A1=0-20+ waits=80-180! | B: B1=20-40+ B2=100-120+ | C: C1=40-60+ C2=120-140+ :: B and C are used immediately.",
            "A: A1=0-20+ waits=80-180! A2=180-200+ | B: B1=20-40+ B2=100-120+ | C: C1=40-60+ C2=120-140+ :: !!Only the stream that lost something has to wait.",
        ]],
    }, "on the way|complete|blocked|arrived, but held back");

    rows("q-thirty-icons", "30 icons with 80 ms per round trip", {
        h1: ["HTTP/1.1", [
            "on_the_way: 6* | waiting: 24? | time: 0_ms :: Six connections, so six requests.",
            "done: 6+ | on_the_way: 6* | waiting: 18? | time: 80_ms :: After one round trip the next six.",
            "done: 12+ | on_the_way: 6* | waiting: 12? | time: 160_ms :: And the next ones.",
            "done: 24+ | on_the_way: 6* | waiting: 0 | time: 320_ms :: Round five.",
            "done: 30+ | time: 400_ms! :: !!Five rounds. The files are tiny, the queue is long.",
        ]],
        h2: ["HTTP/2", [
            "on_the_way: 0 | waiting: 30? | time: 0_ms :: One connection, but with room for a hundred streams.",
            "on_the_way: 30* | waiting: 0 | time: 0_ms :: All requests leave at once.",
            "done: 30+ | time: 80_ms+ :: After one round trip everything is there.",
            "done: 30+ | time: 80_ms+ :: !!One round instead of five. The number of files matters much less.",
        ]],
    }, "loading|done|slow|waiting");

    rows("q-lost-packet", "A2 is lost. Who may be delivered?", {
        tcp: ["TCP: one line", [
            "line: A1+ B1+ C1+ A2! B2 C2 | time: 50_ms :: All packets have arrived except A2.",
            "line: A1+ B1+ C1+ A2! B2? C2? | time: 50_ms :: TCP delivers strictly in order. B2 and C2 stand behind A2.",
            "line: A1+ B1+ C1+ A2! B2? C2? | page: B_incomplete! C_incomplete! :: The browser cannot use B and C, although all their bytes are in the computer.",
            "line: A1+ B1+ C1+ A2+ B2+ C2+ | time: 150_ms :: A2 is sent again and arrives. Everything moves up.",
            "page: A=150 B=150 C=150 :: !!All three files wait for one packet.",
        ]],
        quic: ["QUIC: one line per file", [
            "A: A1+ A2! | B: B1+ B2+ | C: C1+ C2+ | time: 50_ms :: The same packets, sorted by stream.",
            "A: A1+ A2! | B: complete+ | C: complete+ | time: 50_ms :: B and C miss nothing and are delivered.",
            "A: A1+ A2* | B: complete+ | C: complete+ | time: 150_ms :: Only A waits for its packet.",
            "page: A=150 B=50+ C=50+ :: !!The damage stays where it happened.",
        ]],
    }, "again|delivered|lost / blocked|held back");

    time("q-hero-priority", "One line, 200 KB per 100 ms", {
        low: ["Image: Low", [
            "line: s0,s1=0-100* :: Six scripts have a high priority. They go first.",
            "line: s0,s1=0-100+ s2,s3=100-200* :: The image was requested at the same time, but it has to wait.",
            "line: s0,s1=0-100+ s2,s3=100-200+ s4,s5=200-300* :: Still scripts.",
            "line: s0,s1=0-100+ s2,s3=100-200+ s4,s5=200-300+ hero=300-400* | ^LCP=400 :: Now the image has its turn.",
            "line: s0,s1=0-100! s2,s3=100-200! s4,s5=200-300! hero=300-400+ | ^LCP=400 :: !!Requested first, delivered last. Look at the Priority column.",
        ]],
        high: ["Image: High", [
            "line: hero=0-100* | ^LCP=100 :: `fetchpriority=\"high\"`: the image goes first.",
            "line: hero=0-100+ s0,s1=100-200* | ^LCP=100 :: Then the scripts.",
            "line: hero=0-100+ s0,s1=100-200+ s2,s3=200-300* | ^LCP=100 :: They arrive 100 ms later than before.",
            "line: hero=0-100+ s0,s1=100-200+ s2,s3=200-300+ s4,s5=300-400+ | ^LCP=100 :: !!The total time is the same. The order decides when the visitor sees something.",
        ]],
    }, "sending|done|before the image");

    time("wp-hints", "What each hint starts earlier", {
        none: ["no hint", [
            "html: =0-200* :: The normal way.",
            "html: =0-200+ | app.css: =200-350* :: The HTML names the CSS.",
            "html: =0-200+ | app.css: =200-350+ | font: connect=350-470* :: The CSS names a font on another domain. First a connection ...",
            "html: =0-200+ | app.css: =200-350+ | font: connect=350-470+ load=470-600* :: ... then the file.",
            "html: =0-200+ | app.css: =200-350+ | font: connect=350-470! load=470-600+ | ^ready=600 :: !!Three steps in a row: 600 ms.",
        ]],
        preconnect: ["preconnect", [
            "html: =0-200* :: The head contains `preconnect` for the font domain.",
            "html: =0-200+ | app.css: =200-350* | font: connect=200-320* :: The connection opens while the CSS is loading.",
            "html: =0-200+ | app.css: =200-350+ | font: connect=200-320+ load=350-480* :: When the font is found, the line is ready.",
            "html: =0-200+ | app.css: =200-350+ | font: connect=200-320+ load=350-480+ | ^ready=480 :: !!120 ms saved, without knowing the file.",
        ]],
        preload: ["preload, own domain", [
            "html: =0-200* :: The font is on your own domain, and the head contains `preload`.",
            "html: =0-200+ | app.css: =200-350* | font: load=200-330* :: Both load at the same time.",
            "html: =0-200+ | app.css: =200-350+ | font: load=200-330+ :: The font is there before the CSS asks for it.",
            "html: =0-200+ | app.css: =200-350+ | font: load=200-330+ | ^ready=350 :: !!350 instead of 600 ms: no connection and no step in the staircase.",
        ]],
    }, "running|done|avoidable");

    flow("q-which-hint", "The way to the right hint", "s:File@0,1 p:Next_page?@1.3,1 f:Found_early?@2.7,1 u:URL_known?@4.1,1 a:prefetch@1.3,2.2 b:no_hint@2.7,2.2 c:preload@4.1,2.2 d:preconnect@5.4,1", "s>p p>f f>u p>a f>b u>c u>d", [
        "s* p f u a b c d s=logo :: The logo in the HTML.",
        "s+ s>p+ p+ p>f* f* f>b* b+ s=logo f=yes u a c d :: For this page, and found early: no hint.",
        "s* p f u a b c d s=font_in_CSS :: The font inside the CSS.",
        "s+ s>p+ p+ p>f+ f+ f>u* u* u>c* c+ s=font_in_CSS f=no u=yes a b d :: Found late, URL known: `preload`.",
        "s+ s>p+ p+ p>f+ f+ f>u+ u! u>d* d+ s=API_call f=no u=no a b c :: The API call: the exact URL depends on the visitor. Only open the connection.",
        "s+ s>p* p! p>a* a+ s=checkout.js p=yes f u b c d :: JavaScript for the checkout: next page, so `prefetch`.",
        "s+ p+ f+ u+ a+ b+ c+ d+ :: !!Three questions are enough. And \"no hint\" is the most frequent answer.",
    ], { px: 142, legend: "deciding|answer|no" });

    time("q-too-many-preloads", "120 KB critical, 900 KB other files", {
        few: ["Only what is critical", [
            "line: CSS,_fonts=0-60* :: CSS and fonts use the whole line.",
            "line: CSS,_fonts=0-60+ | screen: paint=60-90* | ^paint=60 :: After 60 ms the browser can paint.",
            "line: CSS,_fonts=0-60+ others=60-510* | screen: visible=60-510+ | ^paint=60 :: The other files follow while the visitor is already reading.",
            "line: CSS,_fonts=0-60+ others=60-510+ | screen: visible=60-510+ | ^paint=60 :: !!The important files first. Nothing else is needed.",
        ]],
        many: ["12 preloads", [
            "line: 12_files_share_the_line=0-300* :: Twelve files are \"most important\". They share the line.",
            "line: 12_files_share_the_line=0-510* | screen: white=0-510! :: Each one is slow. The CSS is hidden somewhere among them.",
            "line: 12_files_share_the_line=0-510+ | screen: white=0-510! | ^paint=510 :: In the worst case the CSS is complete only at the end.",
            "line: 12_files_share_the_line=0-510! | screen: white=0-510! | ^paint=510 :: !!Hints create no bandwidth. If everything is important, nothing is.",
        ]],
    }, "sending|done|delayed");

    time("q-early-hints", "Server needs 500 ms, CSS 200 ms", {
        without: ["without", [
            "server: builds_the_page=0-500* | browser: waits=0-500~ :: The browser can do nothing.",
            "server: builds_the_page=0-500+ | browser: waits=0-500~ CSS=500-700* :: The HTML arrives. Only now does the CSS start.",
            "server: builds_the_page=0-500+ | browser: waits=0-500~ CSS=500-700+ paint=700-750* | ^paint=750 :: Paint after 750 ms.",
            "server: builds_the_page=0-500+ | browser: waits=0-500! CSS=500-700+ paint=700-750+ | ^paint=750 :: !!Two waits, one after the other.",
        ]],
        with: ["103 Early Hints", [
            "server: 103=0-30* :: The server immediately sends: \"You will need app.css\".",
            "server: 103=0-30+ builds_the_page=30-500* | browser: CSS=30-230* :: The CSS loads while the page is being built.",
            "server: 103=0-30+ builds_the_page=30-500* | browser: CSS=30-230+ :: It is ready long before the HTML.",
            "server: 103=0-30+ builds_the_page=30-500+ | browser: CSS=30-230+ paint=500-550* | ^paint=550 :: The HTML arrives and is painted at once.",
            "server: 103=0-30+ builds_the_page=30-500+ | browser: CSS=30-230+ paint=500-550+ | ^paint=550 :: !!The saving is never more than the shorter one of the two waits: here 200 ms.",
        ]],
    }, "running|done|lost time");

    time("wp-swr", "max-age=60, stale-while-revalidate=600", [
        "copy: fresh=0-60+ usable=60-660? | ^now=0 :: A copy is stored. For 60 s it is fresh.",
        "copy: fresh=0-60+ usable=60-660? | ^now=30 :: A visitor at 30 s: the copy is used, no request to the server.",
        "copy: fresh=0-60+ usable=60-660? | server: refresh=200-230* | ^now=200 :: A visitor at 200 s gets the old copy immediately. In the background a new one is loaded.",
        "copy: old=0-230~ fresh=230-290+ usable=290-890? | ^now=240 :: The next visitor already gets the new copy.",
        "copy: old=0-230~ fresh=230-290+ usable=290-890? too_old=890-1000! | ^now=950 :: Nobody comes for a long time. After 660 s the copy is too old, and the next visitor has to wait.",
        "copy: old=0-230~ fresh=230-290+ usable=290-890? too_old=890-1000! :: !!Only the first visitor after a long break waits. Everybody else gets an answer at once.",
    ], "loading|fresh|too old|old, but usable", " s");

    rows("q-stampede", "1000 visitors, no copy", {
        naive: ["Everybody builds", [
            "arrived: 1* | builds: 1* | cache: empty~ :: The first visitor finds no copy and starts to build. That takes 2 s.",
            "arrived: 200* | builds: 200! | cache: empty~ :: The next ones also find nothing, and also start.",
            "arrived: 1000* | builds: 1000! | cache: empty~ :: 1000 builds at the same time.",
            "server: overloaded! | builds: 1000! | each_one: 20_s! :: The server is now so slow that no build gets finished.",
            "builds: 1000! :: !!The cache is useless at the very moment when it matters most.",
        ]],
        single: ["One builds", [
            "arrived: 1* | builds: 1* | running: \"/\"* :: The first one starts to build and leaves a note: \"in progress\".",
            "arrived: 200* | builds: 1 | wait_for_it: 199? :: The others see the note and attach themselves.",
            "arrived: 1000* | builds: 1 | wait_for_it: 999? :: Still one build.",
            "builds: 1+ | answers: 1000+ | cache: \"/\"+ :: The result goes to all of them at once.",
            "builds: 1+ :: !!Store the promise, not only the result.",
        ]],
    }, "now|done|too much|waiting");

    rows("q-swr-phases", "One cache, five visits", [
        "t=0: no_copy* load* | visitor: waits! :: First visit. There is nothing yet, so this visitor waits.",
        "t=30: age_30+ | visitor: price_from_0+ :: 30 s old: fresh.",
        "t=100: age_100? refresh* | visitor: price_from_0+ :: 100 s old: the old price comes immediately, and a refresh starts.",
        "t=110: age_10+ | visitor: price_from_100+ :: The next one gets the new price.",
        "t=2000: age_1900! load* | visitor: waits! :: 1900 s old: too old. This visitor waits.",
        "waited: t=0 t=2000 | immediately: t=30+ t=100+ t=110+ :: !!Age decides: use, use and refresh, or wait.",
    ], "loading|good|waits|old, but usable");

    rows("q-cache-keys", "How many copies of one article?", [
        "requests: /a/42* | keys: /a/42 | hits: 0 :: The first request fills the cache.",
        "requests: ?utm_source=x* | keys: /a/42 ?utm_source=x! | hits: 0 :: The same article, but another URL: a miss.",
        "requests: ?utm_source=y* | keys: /a/42 ?utm_source=x! ?utm_source=y! | hits: 0 :: The next newsletter, the next copy.",
        "requests: /a/42/* ?ref=1* | keys: /a/42 ?utm_source=x! ?utm_source=y! /a/42/! ?ref=1! | hits: 0 :: A slash and a parameter: two more copies.",
        "requests: /a/42* | keys: /a/42 ?utm_source=x! ?utm_source=y! /a/42/! ?ref=1! | hits: 1 :: Six requests, one hit.",
        "requests: 6 | keys: /a/42+ | hits: 5+ :: Clean the key first: one copy, five hits.",
        "keys: 1+ | hits: 83%+ :: !!A bad hit rate is often a problem of the key, not of the lifetime.",
    ], "arrives|good|unnecessary copy");

    seq("wp-dictionary", "An update with a shared dictionary", "Browser|Server", [
        "0>1 GET /app.v1.js :: First visit.",
        "1>0 300 KB + Use-As-Dictionary: /app.*.js :: The server says: keep this file as a dictionary for later versions.",
        "@0 v1 is stored :: The browser remembers v1 and its hash.",
        "0>1 GET /app.v2.js + Available-Dictionary: hash(v1) :: After the release: \"I need v2, and I still have v1.\"",
        "@1 compares v2 with v1 :: 97% are the same.",
        "1>0 6 KB, Content-Encoding: dcz :: Only the difference travels.",
        "@0 v1 + difference = v2 :: The browser puts v2 together.",
        "@0 6 KB instead of 300 KB :: !!Both know the old version, so only the news has to be sent.",
    ], { gap: 520 });

    bars("q-best-level", "Compress + send (ms)", [
        "1:_compress=2* 1:_send=120* :: Level 1: hardly any work, but 24 KB to send.",
        "level_1=122 5:_compress=8* 5:_send=90* :: Level 5: a little more work, 18 KB.",
        "level_1=122 level_5=98+ 11:_compress=180! 11:_send=80* :: Level 11: 16 KB, but 180 ms of work.",
        "level_1=122 level_5=98+ level_11=260! :: Add up both parts: the middle wins.",
        "from_the_cache:_level_11=80+ level_5=90 :: If the result comes from a cache, the work has already been done. Then 11 is best.",
        "level_1=122 level_5=98+ level_11=260! :: !!Per request: a middle level. Once in the build: the highest one.",
    ], "calculating|best|too much work", " ms");

    bars("q-delta", "Bytes for a release with one changed line", [
        "v2=23492 :: The new version has 23 KB.",
        "v2=23492 compressed_alone=8737* :: Compressed without help: 8.7 KB. The hash values are hard to compress.",
        "v2=23492 compressed_alone=8737 with_v1=212+ :: With version 1 as a dictionary: 212 bytes.",
        "with_v1=212+ :: The result says: \"copy everything up to here, then these letters, then copy the rest\".",
        "v2=23492 compressed_alone=8737 with_v1=212+ :: !!40 times smaller, because the other side already knows almost everything.",
    ], "measured|difference only", " bytes");

    time("q-flush", "Header after 100 ms, content after 900 ms", {
        buffer: ["compressor collects", [
            "app: header=0-100* :: Your code writes the header.",
            "app: header=0-100+ database=100-900* | compressor: collects=100-900? :: The compressor waits for more data, to compress better.",
            "app: header=0-100+ database=100-900+ | compressor: collects=100-900? | screen: white=0-900! :: The visitor sees nothing.",
            "app: header=0-100+ database=100-900+ | compressor: collects=100-900? | screen: white=0-900! all=900-1000+ :: At the end everything comes at once.",
            "app: header=0-100+ database=100-900+ | compressor: collects=100-900! | screen: white=0-900! all=900-1000+ :: !!The stream was correct. Something in between held it back.",
        ]],
        flush: ["flush()", [
            "app: header=0-100* | compressor: flush=100-120* :: After the header your code calls `flush()`.",
            "app: header=0-100+ database=100-900* | compressor: flush=100-120+ | screen: white=0-120! header=120-900* :: The header goes out at once.",
            "app: header=0-100+ database=100-900+ | compressor: flush=100-120+ | screen: white=0-120! header=120-900+ content=900-1000* :: The content follows.",
            "app: header=0-100+ database=100-900+ | compressor: flush=100-120+ | screen: white=0-120! header=120-900+ content=900-1000+ :: !!One flush per meaningful part, and the stream really streams.",
        ]],
    }, "now|done|blocked|held back");

    flow("wp-sw-strategies", "Who is asked first?", "p:Page@0,1 w:Service_Worker@1.45,1 c:Cache@3.1,0.2 n:Network@3.1,1.8", "p>w w>c w>n n>c w>p", {
        cf: ["cache first", [
            "p* p>w* w* c n n>c~ w>p~ :: The page asks for `app.3f9a1c.js`.",
            "p w+ w>c* c* n n>c~ w>p~ :: The worker looks into the cache first.",
            "p+ w+ w>c+ c+ w>p+ n~ n>c~ w>n~ :: Found: answer at once, the network is not used.",
            "w+ c! w>c w>n* n* n>c* p w>p~ :: Not found: load it, and store it.",
            "p+ w+ c+ n+ w>p+ n>c+ :: !!For files that never change under their name.",
        ]],
        nf: ["network first", [
            "p* p>w* w* c n n>c~ w>p~ :: The page asks for the account.",
            "p w+ w>n* n* c n>c~ w>p~ :: The worker asks the network first.",
            "p+ w+ w>n+ n+ n>c+ c w>p+ :: New data arrives. A copy goes into the cache.",
            "w+ n! w>n n=offline w>c* c* p n>c~ w>p~ :: Offline: take the copy.",
            "p+ w+ c+ w>p+ n~ w>n~ n>c~ :: !!Fresh if possible, old if necessary. Slow networks still hurt, so add a time limit.",
        ]],
        swr: ["stale-while-revalidate", [
            "p* p>w* w* c n n>c~ w>p~ :: The page asks for a list.",
            "w+ w>c* c* w>n* n* p n>c~ w>p~ :: The worker asks both at the same time.",
            "p+ w>p+ w+ c+ w>c+ n* w>n* n>c~ :: The old copy is shown immediately.",
            "p+ w+ c* n+ n>c* w>n+ :: The new answer replaces the copy for next time.",
            "p+ w+ c+ n+ :: !!Always fast, always one version behind.",
        ]],
    }, { px: 175, legend: "now|done|missing" });

    grid("q-sw-offline", "What does each strategy answer?", [
        "strategy,online,offline,cache afterwards; cache first,?,?,?; network first,?,?,?; stale while reval.,?,?,?; network only,?,?,? :: The cache contains \"old\", the network would answer \"new\".",
        "strategy,online,offline,cache afterwards; cache first,old*,old+,old; network first,?,?,?; stale while reval.,?,?,?; network only,?,?,? :: Cache first: always the copy. The network is not even asked.",
        "strategy,online,offline,cache afterwards; cache first,old,old+,old; network first,new+,old+,old; stale while reval.,?,?,?; network only,?,?,? :: Network first: new if possible, and the copy when offline.",
        "strategy,online,offline,cache afterwards; cache first,old,old+,old; network first,new+,old+,old; stale while reval.,old*,old+,new+; network only,?,?,? :: Stale while revalidate: old now, new next time.",
        "strategy,online,offline,cache afterwards; cache first,old,old+,old; network first,new+,old+,old; stale while reval.,old,old+,new+; network only,new+,error!,old :: Network only: without a network there is an error. Right for a payment.",
        "strategy,online,offline,cache afterwards; cache first,old,old+,old; network first,new+,old+,old; stale while reval.,old,old+,new+; network only,new+,error!,old :: !!There is no best strategy. Ask what is worse for this data: old or missing.",
    ], "speed before freshness|good|error");

    rows("q-sw-stuck", "Which version does the visitor see?", {
        stuck: ["cache first, waiting", [
            "server: v1 | worker: v1+ | visitor: v1+ :: Version 1 everywhere.",
            "server: v2* | worker: v1 v2_waits? | visitor: v1! :: Release. The browser finds the new worker, but it waits.",
            "server: v2 | worker: v1 v2_waits? | visitor: v1! :: The visitor reloads. The tab was never closed, so the old worker still answers.",
            "server: v2 | worker: v1 v2_waits? | visitor: v1! :: Next day: the same.",
            "visitor: v1! v1! v1! :: !!HTML from the cache plus a waiting worker: stuck.",
        ]],
        fixed: ["network first for HTML", [
            "server: v1 | worker: v1+ | visitor: v1+ :: Version 1 everywhere.",
            "server: v2* | worker: v1 v2_waits? | visitor: v2+ :: Release. The worker asks the network for HTML, so the visitor gets v2.",
            "server: v2 | worker: v1 v2_waits? | files: app.v2.js+ :: The HTML names the new files, and they come from the network.",
            "server: v2 | worker: v2+ | visitor: v2+ :: Later the new worker takes over. Nobody notices.",
            "visitor: v2+ :: !!The HTML decides about the version. So ask the server for it, whenever that is possible.",
        ]],
    }, "changes|up to date|old|waiting");

    time("wp-speculation", "From the pointer to the new page", {
        none: ["without", [
            "visitor: moves,_reads=0-600* :: The pointer comes to rest on a link.",
            "visitor: moves,_reads=0-600+ | network: HTML=600-900* | ^click=600 :: Click. Only now does the browser start.",
            "visitor: moves,_reads=0-600+ | network: HTML=600-900+ files=900-1500* | ^click=600 :: CSS, scripts, images.",
            "visitor: moves,_reads=0-600+ | network: HTML=600-900+ files=900-1500+ | page: LCP=1500-1600+ | ^click=600 :: !!900 ms after the click the content is there.",
        ]],
        prefetch: ["prefetch", [
            "visitor: moves,_reads=0-600* | network: HTML=200-500* | ^rests=0 :: After 200 ms on the link the browser loads the HTML in advance.",
            "visitor: moves,_reads=0-600+ | network: HTML=200-500+ | ^click=600 :: Click: the HTML is already there.",
            "visitor: moves,_reads=0-600+ | network: HTML=200-500+ files=600-1200* | ^click=600 :: The other files still have to come.",
            "visitor: moves,_reads=0-600+ | network: HTML=200-500+ files=600-1200+ | page: LCP=1200-1300+ | ^click=600 :: !!300 ms earlier, for a few KB.",
        ]],
        prerender: ["prerender", [
            "visitor: moves,_reads=0-600* | hidden_tab: HTML=200-500* | ^rests=0 :: The browser opens the page in an invisible tab.",
            "visitor: moves,_reads=0-600* | hidden_tab: HTML=200-500+ files=500-600* :: Files, scripts, images: everything runs already.",
            "visitor: moves,_reads=0-600+ | hidden_tab: HTML=200-500+ files=500-1100* | ^click=600 :: Click. The page is activated and shows what it has.",
            "visitor: moves,_reads=0-600+ | hidden_tab: HTML=200-500+ files=500-1100+ | page: LCP=1100-1200+ | ^click=600 :: With a quick click there is still something missing: LCP 500 ms.",
            "visitor: moves,_reads=0-1300+ | hidden_tab: HTML=200-500+ files=500-1100+ | page: LCP=1300-1400+ | ^click=1300 :: !!If the visitor needs a little longer, the page is complete before the click: LCP close to 0.",
        ]],
    }, "now|done");

    bars("q-prerender-waste", "Megabytes loaded for nothing, per instant page", [
        "moderate:_prepared=100* :: `moderate`: 100 pages are prepared, because somebody rested on the link.",
        "moderate:_prepared=100 moderate:_opened=55+ :: 55 of them are opened.",
        "moderate:_MB_wasted=0.7+ :: 45 x 0.9 MB divided by 55 instant pages: 0.7 MB each.",
        "moderate:_MB_wasted=0.7+ immediate:_MB_wasted=29.1! :: `immediate`: 40 pages prepared, 1.2 opened. 29 MB per instant page.",
        "moderate:_MB_wasted=0.7+ immediate:_MB_wasted=29.1! :: !!Later guesses are better guesses. Start with `moderate`.",
    ], "counting|useful|waste");

    flow("q-bfcache-blockers", "May the page be frozen?", "p:Leave_page@0,1 u:unload?@1.35,1 n:no-store?@2.7,1 s:Socket?@4.05,1 f:Frozen@5.4,0.2 x:Thrown_away@5.4,1.8", "p>u u>n n>s s>f u>x n>x s>x", [
        "p* u n s f x u>x~ n>x~ s>x~ :: The visitor leaves the page. May it be kept?",
        "p+ p>u* u! u>x* x! n s f n>x~ s>x~ u=yes :: There is an `unload` handler. The page is thrown away.",
        "p+ p>u+ u+ u>n* n! n>x* x! s f u>x~ s>x~ u=pagehide n=yes :: Fixed. The next reason: `no-store`.",
        "p+ p>u+ u+ u>n+ n+ n>s* s! s>x* x! f u>x~ n>x~ u=pagehide n=no-cache s=open :: Fixed. Still not kept: the WebSocket is open.",
        "p+ p>u+ u+ u>n+ n+ n>s+ s+ s>f* f+ x~ u>x~ n>x~ s>x~ u=pagehide n=no-cache s=closed :: Closed in `pagehide`: now the page may be frozen.",
        "p+ u+ n+ s+ f+ x~ u>x~ n>x~ s>x~ f=back_button:_0_ms :: !!One reason is enough to lose the page. Go through the list to the end.",
    ], { px: 145, legend: "checking|ok|blocks" });

    rows("q-bfcache-cart", "Back to page A", [
        "server: cart=0 | page_A: cart=0+ :: Page A shows an empty cart.",
        "server: cart=0 | page_A: frozen~ | page_B: open* :: The visitor goes to B. Page A is frozen exactly as it is.",
        "server: cart=2* | page_A: frozen,_cart=0~ | page_B: +2_items* :: On B two items are added.",
        "server: cart=2 | page_A: cart=0! :: Back: A appears after 0 ms, but with the old number.",
        "server: cart=2 | page_A: pageshow_persisted* refresh_cart* :: `pageshow` says: this page was frozen. Ask for the cart again.",
        "server: cart=2 | page_A: cart=2+ :: !!Keep the instant page and refresh only what may be old.",
    ], "changes|right|old");

    time("wp-streaming", "600 ms of work in the database", {
        once: ["At once", [
            "server: database=0-600* | screen: white=0-600! :: The server waits for the database.",
            "server: database=0-600+ | network: HTML=600-640* | screen: white=0-640! :: Then it sends the complete page.",
            "server: database=0-600+ | network: HTML=600-640+ CSS=640-790* | screen: white=0-790! :: Only now does the browser find the CSS.",
            "server: database=0-600+ | network: HTML=600-640+ CSS=640-790+ | screen: white=0-790! everything=790-1000+ :: !!Header and content appear together after 790 ms.",
        ]],
        stream: ["Streaming", [
            "server: database=0-600* | network: head=10-30* :: The head is always the same, so it goes out immediately.",
            "server: database=0-600* | network: head=10-30+ CSS=30-180* | screen: white=0-180! :: The browser loads the CSS during the wait.",
            "server: database=0-600* | network: head=10-30+ CSS=30-180+ | screen: white=0-180! header=180-640* :: The header is visible after 180 ms.",
            "server: database=0-600+ | network: head=10-30+ CSS=30-180+ rest=600-640* | screen: white=0-180! header=180-640+ :: The database is ready, and the rest follows.",
            "server: database=0-600+ | network: head=10-30+ CSS=30-180+ rest=600-640+ | screen: white=0-180! header=180-640+ everything=640-1000+ :: !!The first picture is 610 ms earlier, the content 150 ms, with the same database.",
        ]],
    }, "running|done|nothing to see");

    time("q-parallel-queries", "Four queries for one page", {
        seq: ["one after the other", [
            "queries: user=0-80* :: First the user.",
            "queries: user=0-80+ products=80-300* :: Then the products.",
            "queries: user=0-80+ products=80-300+ prices=300-450* :: Then the prices.",
            "queries: user=0-80+ products=80-300+ prices=300-450+ reviews=450-620* :: Then the reviews.",
            "queries: user=0-80+ products=80-300+ prices=300-450+ reviews=450-620+ | ^ready=620 :: !!620 ms: the sum of everything.",
        ]],
        par: ["start what can start", [
            "user: =0-80* | products: =0-220* | reviews: =0-170* :: Three queries need nobody. They start together.",
            "user: =0-80+ | products: =0-220* | reviews: =0-170* | prices: waits=0-220~ :: `prices` needs the products.",
            "user: =0-80+ | products: =0-220+ | reviews: =0-170+ | prices: waits=0-220~ load=220-370* :: As soon as they are there, it starts.",
            "user: =0-80+ | products: =0-220+ | reviews: =0-170+ | prices: waits=0-220~ load=220-370+ | ^ready=370 :: !!370 ms: the longest path. To get faster, shorten this path and nothing else.",
        ]],
    }, "running|done");

    bars("q-n-plus-one", "Time for the queries (1.5 ms each)", [
        "10_orders=16.5+ :: 1 query for the list, 10 for the customers. Nobody notices.",
        "10_orders=16.5+ 200_orders=301.5! :: The customer grows: 201 queries.",
        "10_orders=16.5+ 200_orders=301.5! 2000_orders=3001.5! :: A large customer: 3 seconds.",
        "collected:_10=3+ collected:_200=3+ collected:_2000=3+ :: With collected IDs there are always two queries (the second one is a little slower for long lists).",
        "loop:_2000=3001.5! collected:_2000=3+ :: !!A query inside a loop is a bug that waits for growth.",
    ], "now|fine|too slow", " ms");

    time("q-time-limit", "Page with recommendations", {
        no: ["without a limit", [
            "page: basics=0-150* | tips: =0-60* :: A normal day: the tips come after 60 ms.",
            "page: basics=0-150+ | tips: =0-60+ | ^done=150 :: The page is ready after 150 ms.",
            "page: basics=0-150+ waits=150-1000! | tips: hangs=0-1000! :: A bad day: the service hangs.",
            "page: basics=0-150+ waits=150-1000! | tips: hangs=0-1000! :: The whole page waits for up to 5 s, for something nobody came for.",
            "page: basics=0-150+ waits=150-1000! | tips: hangs=0-1000! :: !!Your page is as slow as its slowest guest.",
        ]],
        yes: ["limit 100 ms", [
            "page: basics=0-150* | tips: hangs=0-100? :: The same bad day.",
            "page: basics=0-150* | tips: hangs=0-100? stop=100-120! :: After 100 ms the limit is reached.",
            "page: basics=0-150+ | tips: hangs=0-100? bestsellers=100-160+ :: Plan B: show the bestsellers.",
            "page: basics=0-150+ | tips: hangs=0-100? bestsellers=100-160+ | ^done=160 :: !!A limit and a plan B turn a failure into a detail.",
        ]],
    }, "running|done|blocked|uncertain");

    flow("wp-pipeline", "Three changes on their way to the screen", "j:JS/CSS@0,0.8 s:Style@1.15,0.8 l:Layout@2.3,0.8 p:Paint@3.45,0.8 c:Composite@4.6,0.8", "j>s s>l l>p p>c", {
        width: ["width", [
            "j* s l p c j=width:_400px :: Your code changes the width.",
            "j+ j>s* s* l p c :: Which rules apply to this element now?",
            "j+ s+ s>l* l* p c l=box_and_neighbours :: The size is different, so the positions of the neighbours are too.",
            "j+ s+ l+ l>p* p* c p=write_drawing_list :: What has moved must be drawn again.",
            "j+ s+ l+ p+ p>c* c* c=GPU :: The layers are turned into pixels and put together.",
            "j+ s+ l! p! c+ :: !!A change of size goes through all steps. Avoid it in every frame.",
        ]],
        color: ["color", [
            "j* s l p c j=color:_red :: Your code changes the colour.",
            "j+ j>s* s* l p c :: The style is calculated.",
            "j+ s+ s>l~ l~ p c l=nothing_moves :: Nobody changes the position. Layout is skipped.",
            "j+ s+ l~ s>l~ l>p~ p* c :: The element is painted again.",
            "j+ s+ l~ s>l~ l>p~ p+ p>c* c* :: Then compositing.",
            "j+ s+ l~ p+ c+ s>l~ l>p~ :: !!Cheaper, but a large area with a shadow can still be expensive.",
        ]],
        transform: ["transform", [
            "j* s l p c j=translateX(200px) :: Your code moves the element with `transform`.",
            "j+ j>s* s* l p c :: The style is calculated.",
            "j+ s+ l~ p~ s>l~ l>p~ p>c~ c :: No neighbour moves, no pixel of the element changes.",
            "j+ s+ l~ p~ s>l~ l>p~ p>c~ c* c=move_the_layer :: The finished layer is only moved.",
            "j+ s+ l~ p~ s>l~ l>p~ p>c~ c+ :: !!The later a change enters, the cheaper it is.",
        ]],
    }, { px: 140, legend: "now|done|expensive" });

    grid("q-which-steps", "Which steps does a change need?", [
        "change,moves others?,new pixels?,entry; font-size,?,?,?; background,?,?,?; opacity,?,?,?; box-shadow,?,?,? :: Two questions for each property.",
        "change,moves others?,new pixels?,entry; font-size,yes*,yes,layout!; background,?,?,?; opacity,?,?,?; box-shadow,?,?,? :: Larger text needs more space: layout.",
        "change,moves others?,new pixels?,entry; font-size,yes,yes,layout!; background,no,yes*,paint; opacity,?,?,?; box-shadow,?,?,? :: A new background moves nobody, but the pixels are different.",
        "change,moves others?,new pixels?,entry; font-size,yes,yes,layout!; background,no,yes,paint; opacity,no*,no*,composite+; box-shadow,?,?,? :: Opacity only mixes finished pictures.",
        "change,moves others?,new pixels?,entry; font-size,yes,yes,layout!; background,no,yes,paint; opacity,no,no,composite+; box-shadow,no,yes*,paint :: A shadow takes no space, but it has to be drawn.",
        "change,moves others?,new pixels?,entry; font-size,yes,yes,layout!; background,no,yes,paint; opacity,no,no,composite+; box-shadow,no,yes,paint :: !!Two questions replace a long table.",
    ], "answer|cheap|expensive");

    bars("q-layer-memory", "Memory for the layers (MB)", [
        "1_card,_density_1=0.6 :: 360 x 420 pixels with 4 bytes: 0.6 MB.",
        "1_card,_density_1=0.6 1_card,_density_3=5.4* :: On the phone each CSS pixel has nine real ones: 5.4 MB.",
        "1_card,_density_3=5.4 20_cards=109! :: Twenty cards near the screen: 109 MB.",
        "1_card,_density_3=5.4 20_cards=109! 120_cards=653! :: All 120: 653 MB. The browser throws layers away and paints them again and again.",
        "only_the_moving_one=5.4+ 120_cards=653! :: Better: `will-change` only for the card that moves right now.",
        "only_the_moving_one=5.4+ 120_cards=653! :: !!A layer is a photo in the memory. Take few of them.",
    ], "calculating|good|too much", " MB");

    time("q-shadow-fade", "Hover effect, frame by frame", {
        shadow: ["animate box-shadow", [
            "main: paint=0-9* :: Frame 1: the shadow becomes a little darker and has to be drawn.",
            "main: paint=0-9+ paint=17-26* :: Frame 2: draw it again, with all its soft edges.",
            "main: paint=0-9+ paint=17-26+ paint=33-42* :: Frame 3: again.",
            "main: paint=0-9! paint=17-26! paint=33-42! paint=50-59! paint=67-76! :: 18 times in 0.3 s. Every other piece of work now makes it stutter.",
            "main: paint=0-9! paint=17-26! paint=33-42! paint=50-59! paint=67-76! :: !!The expensive picture is drawn in every frame.",
        ]],
        opacity: ["fade a finished one", [
            "main: paint_once=0-9* | compositor: ready=9-12~ :: The strong shadow is painted once and stays invisible.",
            "main: paint_once=0-9+ | compositor: mix=17-19* :: Frame 1: only the opacity changes.",
            "main: paint_once=0-9+ | compositor: mix=17-19+ mix=33-35* :: Frame 2: mixing two finished pictures.",
            "main: paint_once=0-9+ | compositor: mix=17-19+ mix=33-35+ mix=50-52+ mix=67-69+ :: !!One paint instead of 18. Prepare the picture, then fade it.",
        ]],
    }, "now|done|expensive");

    rows("wp-thrashing", "Three cards: read the height, write the height", {
        mixed: ["mixed", [
            "code: read_1* | layout: valid+ | forced: 0 :: The layout is valid, so reading is free.",
            "code: read_1 write_1* | layout: dirty! | forced: 0 :: Writing makes the layout dirty. Still free.",
            "code: read_1 write_1 read_2* | layout: calculate_everything! | forced: 1! :: Reading needs a valid layout: the browser must calculate now.",
            "code: read_1 write_1 read_2 write_2* | layout: dirty! | forced: 1! :: Dirty again.",
            "code: read_1 write_1 read_2 write_2 read_3* | layout: calculate_everything! | forced: 2! :: And calculate again.",
            "code: read_1 write_1 read_2 write_2 read_3 write_3 | forced: 2! | with_500_cards: 499! :: !!Each write destroys what the next read needs.",
        ]],
        batched: ["separate phases", [
            "code: read_1* | layout: valid+ | forced: 0 :: First phase: only reading.",
            "code: read_1 read_2* read_3* | layout: valid+ | forced: 0 :: The layout stays valid.",
            "code: read_1 read_2 read_3 write_1* | layout: dirty? | forced: 0 :: Second phase: only writing.",
            "code: read_1 read_2 read_3 write_1 write_2* write_3* | layout: dirty? | forced: 0 :: It is dirty, but nobody asks.",
            "code: read_1 read_2 read_3 write_1 write_2 write_3 | layout: once,_before_the_paint+ | forced: 0+ :: !!One layout at the end, no matter how many cards there are.",
        ]],
    }, "now|good|forced|dirty");

    bars("q-equal-heights", "Layouts for 500 cards", [
        "mixed=100* :: After 100 cards: about 100 forced layouts.",
        "mixed=300* :: After 300 cards: 300.",
        "mixed=500! :: At the end about 500, and each one calculates the whole list.",
        "mixed=500! two_phases=2+ :: In two phases: one layout before the reading and one after the writing.",
        "mixed=500! two_phases=2+ CSS_grid=1+ :: With CSS Grid there is only the normal one.",
        "mixed=500! two_phases=2+ CSS_grid=1+ :: !!The best measurement is the one that you do not need.",
    ], "counting|good|thrashing");

    rows("q-read-write-queue", "Three widgets and one scheduler", [
        "calls: A* B C | reads: read_A* | writes: empty~ :: Widget A registers its read.",
        "calls: A B* C* | reads: read_A read_B* read_C* | writes: empty~ :: B and C do the same. Nothing has run yet.",
        "phase: 1_reads* | reads: read_A+ read_B? read_C? | writes: write_A* :: Phase 1: A measures, and registers its write.",
        "phase: 1_reads* | reads: read_A+ read_B+ read_C+ | writes: write_A write_B* write_C* :: B and C measure. The layout is still valid.",
        "phase: 2_writes* | reads: done+ | writes: write_A+ write_B+ write_C+ :: Phase 2: all writes.",
        "order: RA RB RC WA WB WC | forced: 0+ :: !!The widgets do not know each other, and still nobody disturbs anybody.",
    ], "now|done|problem|waiting");

    rows("wp-virtual-list", "10 000 rows, a window for 5", [
        "created: 0+ 1+ 2+ 3+ 4+ 5? 6? | not_created: 7~ 8~ ...~ 9999~ :: Start: five visible rows and two spare ones. The rest does not exist.",
        "scroll: 1_row* | created: 0? 1+ 2+ 3+ 4+ 5+ 6? | not_created: 7~ 8~ ...~ :: Scroll one row: row 5 is already there.",
        "scroll: 3_rows* | created: 1? 2? 3+ 4+ 5+ 6+ 7+ 8? 9? | removed: 0! :: Row 0 is far enough away and is removed, 8 and 9 are new.",
        "scroll: 2000_rows* | created: 1998? 1999? 2000+ 2001+ 2002+ 2003+ 2004+ 2005? 2006? :: Jump to the middle: again only a handful of rows.",
        "elements: 9+ | box_height: 400_000_px | shifted_by: 1998_x_40_px :: The box has the full height, so the scroll bar is right. The rows are moved to their place.",
        "elements: 9+ | instead_of: 10_000! :: !!The work depends on the size of the window, not on the length of the list.",
    ], "scrolling|visible|removed / avoided|spare rows");

    rows("q-visible-range", "From scrollTop to row numbers", [
        "scrollTop: 80_000* | row_height: 40 | window: 600 :: The visitor has scrolled down 80 000 px.",
        "first_visible: 80_000_/_40_=_2000* :: Dividing gives the row at the upper edge.",
        "first_visible: 2000+ | last_visible: 80_600_/_40_=_2015* :: The same for the lower edge.",
        "first: 2000_-_5_=_1995* | last: 2015_+_5_=_2020* :: Add five rows of margin above and below.",
        "first: 1995+ | last: 2020+ | limits: 0_..._10_000+ :: Check the limits, important at the start and at the end.",
        "rows: 25+ | shift: 1995_x_40_=_79_800_px+ :: !!Two divisions per scroll event. That is why it stays smooth.",
    ], "calculating|done");

    rows("q-variable-rows", "Which row is at 300 px?", [
        "heights: 40 120 60 40 200 40 80 40 :: The heights are different, so you cannot divide.",
        "starts: 0 40* 160* 220* 260* 460* 500* 580* :: Add them up once: now you know where each row starts.",
        "starts: 0 40 160 220 260* 460 500 580 | question: 260_<=_300?+ :: Look in the middle: row 4 starts at 260. That fits, so go on to the right.",
        "starts: 0~ 40~ 160~ 220~ 260 460 500* 580 | question: 500_<=_300?! :: Middle of the rest: 500 is too far.",
        "starts: 0~ 40~ 160~ 220~ 260 460* 500~ 580~ | question: 460_<=_300?! :: 460 is also too far.",
        "starts: 260+ | row: 4+ :: Row 4 starts at 260 and goes to 460. So 300 is inside.",
        "row: 4+ | steps: 3 :: !!Three steps for 8 rows, 14 steps for 10 000.",
    ], "looking|fits|too far");

    rows("q-which-containment", "Three pages, three tools", [
        "A:_handbook: ? | B:_log: ? | C:_dashboard: ? :: Ask for each page: what causes the work?",
        "A:_handbook: much_content* must_be_searchable* | B:_log: ? | C:_dashboard: ? :: A: everything must exist, but not everything must be rendered.",
        "A:_handbook: content-visibility:_auto+ | B:_log: 200_000_lines* | C:_dashboard: ? :: So let the browser skip it. B has more lines than any page can hold.",
        "A:_handbook: content-visibility:_auto+ | B:_log: virtual_list+ | C:_dashboard: clock_moves_everything* :: B: create only what is visible. C: a small change with a large effect.",
        "A:_handbook: content-visibility:_auto+ | B:_log: virtual_list+ | C:_dashboard: contain:_content+ :: C: a fence around the clock.",
        "tools: skip+ do_not_create+ limit+ :: !!Name the cause first. The tool then follows by itself.",
    ], "looking|solution");

    rows("wp-event-loop", "One turn after the other", [
        "tasks: script* timer click | microtasks: empty~ | screen: old :: The loop takes one task: the script.",
        "tasks: timer click | microtasks: then_1* then_2* | screen: old :: The script has ended and leaves two microtasks.",
        "tasks: timer click | microtasks: then_2* then_3* | screen: old :: The first one runs and creates another one. This one also runs now.",
        "tasks: timer click | microtasks: empty+ | screen: old :: Only when the queue is empty does it go on.",
        "tasks: timer click | microtasks: empty+ | screen: rAF* layout* paint* :: A frame is due: `requestAnimationFrame`, layout, paint.",
        "tasks: click* timer? | microtasks: empty~ | screen: new+ :: Next turn: one task. The browser may prefer the click.",
        "tasks: timer | microtasks: empty~ | screen: new+ :: !!One task, all microtasks, perhaps a paint. Pauses exist only between tasks.",
    ], "now|done|blocked|waiting");

    rows("q-micro-vs-yield", "A click waits during a loop of four steps", {
        micro: ["await Promise.resolve()", [
            "loop: 1* 2 3 4 | click: waits? :: The loop starts. A click arrives.",
            "loop: 1+ 2* 3 4 | click: waits? :: `await` creates a microtask. It runs before everything else.",
            "loop: 1+ 2+ 3* 4 | click: waits? :: Again a microtask.",
            "loop: 1+ 2+ 3+ 4* | click: waits? :: And again.",
            "loop: 1+ 2+ 3+ 4+ | click: now! :: The click gets its turn only after the whole loop.",
            "order: 1 2 3 4 CLICK! :: !!Microtasks are part of the same turn. This is no pause.",
        ]],
        yield: ["scheduler.yield()", [
            "loop: 1* 2 3 4 | click: waits? :: The same start.",
            "loop: 1+ pause* 2 3 4 | click: waits? :: A real pause: the turn ends.",
            "loop: 1+ 2 3 4 | click: now+ :: The browser takes the click first.",
            "loop: 1+ 2* 3 4 | click: done+ :: Then the loop goes on.",
            "loop: 1+ 2+ 3+ 4+ | click: done+ :: All steps are finished.",
            "order: 1 CLICK 2 3 4 :: !!The click waits for one step, not for four.",
        ]],
    }, "running|done|too late|waiting");

    time("q-cancel-search", "Three searches, only the last one counts", {
        all: ["finish everything", [
            "main: s=0-300* | typing: s=0-10+ :: The first letter starts a search of 300 ms.",
            "main: s=0-300* | typing: s=0-10+ h=100-110? o=200-210? :: The next letters wait, because the main thread is busy.",
            "main: s=0-300! sh=300-600* | typing: s=0-10+ h=100-110? o=200-210? :: Then the search for \"sh\", which nobody needs any more.",
            "main: s=0-300! sh=300-600! sho=600-900+ | ^result=900 :: Finally the right one.",
            "main: s=0-300! sh=300-600! sho=600-900+ | ^result=900 :: !!600 of 900 ms were wasted, and typing was blocked.",
        ]],
        cancel: ["pieces + cancel", [
            "main: s=0-50* :: The first search works in pieces of 50 ms.",
            "main: s=0-50+ s=52-102* | typing: h=100-110* :: The next letter arrives during the second piece.",
            "main: s=0-102+ sh=110-160* | typing: h=100-110+ :: At the pause the old search sees: cancelled. It stops.",
            "main: s=0-102! sh=110-210! | typing: h=100-110+ o=200-210* :: The same with \"sh\".",
            "main: s=0-102! sh=110-210! sho=212-512+ | typing: h=100-110+ o=200-210+ | ^result=512 :: Only the last one runs to the end.",
            "main: s=0-102! sh=110-210! sho=212-512+ | typing: h=100-110+ o=200-210+ | ^result=512 :: !!Every pause is also a chance to stop. 512 instead of 900 ms, and typing stays fluid.",
        ]],
    }, "running|useful|wasted|waits");

    rows("q-priority-queue", "Choose again after each job", [
        "background: statistics* | visible: empty~ | blocking: empty~ | done: empty~ :: \"statistics\" arrives first. The turn has not started yet.",
        "background: statistics | visible: preview* | blocking: empty~ | done: empty~ :: \"preview\" arrives.",
        "background: statistics log* | visible: preview | blocking: answer_click* | done: empty~ :: The answer to a click, and a log entry.",
        "background: statistics log | visible: preview | blocking: empty~ | done: answer_click+ :: First turn: the most important level that is not empty.",
        "background: statistics log | visible: empty~ | blocking: empty~ | done: answer_click+ preview+ :: Second turn: visible.",
        "background: empty~ | done: answer_click+ preview+ statistics+ log+ :: Now the background, in the order of arrival.",
        "done: answer_click+ preview+ statistics+ log+ :: !!Not who comes first, but who is most important. A new choice after every job.",
    ], "arrives|done");

    flow("wp-v8-tiers", "The career of a function", "p:Source@0,1.2 i:Ignition@1.25,1.2 s:Sparkplug@2.5,0 m:Maglev@3.75,0 t:TurboFan@5,1.2", "p>i i>s s>m m>t t>i", [
        "p* i s m t t>i~ p=function_add(a,b) :: The code arrives. Functions are first only skimmed.",
        "p+ p>i* i* s m t t>i~ i=1st_call :: First call: read completely, translate to bytecode, run at once. Slow, but immediate.",
        "p+ i* s m t t>i~ i=note:_integers :: Ignition takes notes: `a` and `b` have always been integers.",
        "p+ i+ i>s* s* m t t>i~ s=many_calls :: After many calls: simple machine code, produced quickly.",
        "p+ i+ s+ s>m* m* t t>i~ m=uses_the_notes :: Maglev uses the notes and is clearly faster.",
        "p+ i+ s+ m+ m>t* t* t>i~ t=bet:_always_integers :: Hot function: TurboFan builds the fastest code and bets on integers.",
        "p+ i* s m t! t>i* t=add(\"a\",_1) i=start_again :: A string arrives. The bet is lost: throw the code away, back to the bytecode.",
        "p+ i+ s+ m+ t+ t>i~ :: !!Keep the types stable, and hot functions stay at the top.",
    ], { px: 145, legend: "now|done|bet lost" });

    rows("q-count-shapes", "Shapes that one line of code sees", [
        "objects: {name}* | plans: P1* :: `u.name`: the first object. The engine remembers plan P1.",
        "objects: {name} {name,age}* | plans: P1 P2* :: Another plan. Two entries on the list.",
        "objects: {name,age} {age,name}* | plans: P1 P2 P3* :: The same fields in another order: a third plan.",
        "objects: {name,city}* {city,name}* | plans: P1 P2 P3 P4 P5! :: Five plans. The list is full, and the engine switches to the slow search.",
        "createUser(): always_{name,age,city}* | plans: P1* :: One function creates all users, always with all fields.",
        "plans: P1+ | u.name: one_step+ :: !!Repair it where the objects are born, not in the loop.",
    ], "new|fast|too many");

    bars("q-includes-vs-set", "Steps for 20 000 orders", [
        "array:_1000=500500* :: `includes` for the first 1000 orders: half a million comparisons.",
        "array:_1000=500500 array:_5000=12502500* :: 5000 orders: 12.5 million. Five times the data, 25 times the work.",
        "array:_1000=500500 array:_5000=12502500 array:_20000=200010000! :: 20 000: 200 million.",
        "array:_20000=200010000! set:_20000=40000+ :: With a `Set`: 20 000 to build it, 20 000 to look things up.",
        "array:_20000=200010000! set:_20000=40000+ :: !!First the right algorithm, and only then the details of the engine.",
    ], "counting|good|too much");

    flow("wp-reachable", "What can the garbage collector reach?", "r:window@0,1 l:listener@1.4,0.2 c:Dialog@2.8,0.2 d:DOM_tree@4.2,0.2 a:app@1.4,1.8 u:user@2.8,1.8", "r>l l>c c>d r>a a>u a>c", [
        "r+ a+ r>a+ u+ a>u+ l c d r>l~ l>c~ a>c~ :: The collector starts at `window` and follows every arrow.",
        "r+ a+ u+ r>a+ a>u+ a>c* c* c>d* d* l r>l~ l>c~ :: A dialog is opened. `app` knows it.",
        "r+ a+ u+ r>a+ a>u+ a>c+ c+ c>d+ d+ r>l* l* l>c* l=resize :: The dialog registers a listener on `window`.",
        "r+ a+ u+ r>a+ a>u+ a>c~ c? d? c>d r>l l l>c :: The dialog is closed. `app` forgets it.",
        "r+ a+ u+ r>a+ a>u+ a>c~ r>l! l! l>c! c! c>d! d! l=still_holds_it :: But `window` still knows the listener, and the listener knows the dialog. Everything stays.",
        "r+ a+ u+ r>a+ a>u+ a>c~ r>l~ l~ l>c~ c~ c>d~ d~ :: Remove the listener: no arrow leads to the dialog any more. It is freed.",
        "r+ a+ u+ r>a+ a>u+ a>c~ r>l~ l~ l>c~ c~ c>d~ d~ :: !!Not \"do I need it?\" but \"can it be reached?\" decides. Find the last arrow.",
    ], { px: 165, legend: "new|reachable|leak|no longer needed" });

    rows("q-weakmap", "Who holds the user object?", {
        map: ["Map", [
            "variable: user* | cache: user->result | object: alive+ :: Two references to the object: the variable and the key in the `Map`.",
            "variable: null* | cache: user->result | object: alive+ :: The variable is gone.",
            "variable: null | cache: user->result! | GC: looks* | object: alive! :: The collector comes. The `Map` still holds the key.",
            "variable: null | cache: 10_000_entries! | object: alive! :: With each user there is one more entry.",
            "cache: grows_for_ever! :: !!A `Map` as a cache without a limit is a leak.",
        ]],
        weak: ["WeakMap", [
            "variable: user* | cache: (user)->result? | object: alive+ :: A `WeakMap` knows the key, but does not hold it.",
            "variable: null* | cache: (user)->result? | object: alive? :: The variable is gone. Nobody holds the object any more.",
            "variable: null | cache: (user)->result? | GC: looks* | object: free+ :: The collector comes and removes it.",
            "variable: null | cache: empty+ | object: free+ :: The entry goes with it.",
            "cache: as_large_as_necessary+ :: !!Right for extra information about an object that belongs to somebody else.",
        ]],
    }, "now|fine|held|weak");

    rows("q-lru", "A cache with room for three", [
        "cache: shoes* :: The left side is the oldest, the right side the newest entry.",
        "cache: shoes socks* hats* :: Three entries. Full.",
        "cache: shoes? socks hats | get: shoes* :: `get(\"shoes\")`: it is needed again.",
        "cache: socks hats shoes+ :: Remove it and insert it again. Now it is the newest.",
        "cache: socks! hats shoes bags* :: `set(\"bags\")`: one too many. The oldest one is \"socks\".",
        "cache: hats shoes bags+ :: \"socks\" has to go.",
        "cache: hats shoes bags | size: 3+ :: !!Use moves an entry to the back, and the front is thrown away. The memory is limited.",
    ], "now|kept|removed|used");

    time("q-gc-frames", "Frames of an animation with 5000 particles", {
        objects: ["new objects", [
            "main: frame=0-9* :: Each frame creates 5000 small objects.",
            "main: frame=0-9+ frame=17-26* frame=33-42* :: The memory for new objects fills up.",
            "main: frame=0-9+ frame=17-26+ frame=33-42+ GC=50-54! frame=54-63* :: It is full: the collector has to clean up first.",
            "main: frame=0-9+ frame=17-26+ frame=33-42+ GC=50-54! frame=54-63+ frame=67-76+ frame=83-92+ GC=100-104! frame=104-113+ :: After a few frames again.",
            "main: frame=0-9+ frame=17-26+ frame=33-42+ GC=50-54! frame=54-63+ frame=67-76+ frame=83-92+ GC=100-104! frame=104-113+ :: !!Regular small breaks. If the frame was already tight, it is lost.",
        ]],
        typed: ["typed array", [
            "main: create_once=0-3* :: One array for all positions, created once.",
            "main: create_once=0-3+ frame=17-22* frame=33-38* :: Each frame only changes numbers.",
            "main: create_once=0-3+ frame=17-22+ frame=33-38+ frame=50-55+ frame=67-72+ :: No new objects, nothing to clean up.",
            "main: create_once=0-3+ frame=17-22+ frame=33-38+ frame=50-55+ frame=67-72+ frame=83-88+ frame=100-105+ :: !!Produce no garbage in code that runs in every frame.",
        ]],
    }, "now|done|break");

    time("wp-worker", "400 ms of work on a photo", {
        main: ["on the main thread", [
            "main: filter=0-400* :: The filter starts.",
            "main: filter=0-400* | visitor: click=100-110? :: A click after 100 ms.",
            "main: filter=0-400+ click=400-410* | visitor: waits=100-410! :: It has to wait for the filter.",
            "main: filter=0-400! click=400-410+ | visitor: waits=100-410! :: !!310 ms without an answer.",
        ]],
        worker: ["in a worker", [
            "main: send=0-2* :: The main thread hands the pixels over (transfer, no copy).",
            "main: send=0-2+ | worker: filter=2-402* :: The worker calculates on another thread.",
            "main: send=0-2+ click=100-110* | worker: filter=2-402* | visitor: click=100-112+ :: The click is answered at once.",
            "main: send=0-2+ click=100-110+ show=404-410* | worker: filter=2-402+ | visitor: click=100-112+ :: The result comes back and is shown.",
            "main: send=0-2+ click=100-110+ show=404-410+ | worker: filter=2-402+ | visitor: click=100-112+ :: !!Not faster, but nobody is blocked.",
        ]],
    }, "running|done|blocked|clicks");

    bars("q-worker-worth", "Blocked main thread (ms)", [
        "A_before=400! A_worker=0.1+ :: A: the photo filter. The pixels are transferred, almost no block is left.",
        "B_before=0.1+ B_worker=0.2! :: B: sorting 100 numbers. The message costs more than the work.",
        "C_before=120! C_worker=90! :: C: copying the tree takes 45 ms in each direction. Hardly any gain.",
        "C_before=120! C,_loads_it_itself=2+ :: If the worker loads the data itself and sends only the result, C becomes useful too.",
        "A_worker=0.1+ B_before=0.1+ C,_loads_it_itself=2+ :: !!Compare work with copying. What is large should never cross the border.",
    ], "calculating|good|blocked", " ms");

    seq("q-worker-rpc", "Two calls, answers in any order", "Page|Worker", [
        "0>1 { id: 1, name: \"square\", input: 7 } :: The first call gets number 1. The promise waits in the Map.",
        "0>1 { id: 2, name: \"sum\", input: [1,2,3] } :: The second call gets number 2, without waiting for the first.",
        "@0 waiting: 1, 2 :: The Map contains two entries.",
        "1>0 { id: 2, result: 6 } :: The second one is finished first.",
        "@0 resolve promise 2 :: The number shows which promise is meant.",
        "1>0 { id: 1, result: 49 } :: Then the first one.",
        "@0 waiting: nobody :: !!A number per question turns a stream of messages into normal function calls.",
    ], { gap: 480 });

    time("wp-lcp-subparts", "An LCP of 3.8 s, cut into four parts", [
        "LCP: TTFB=0-700* | ^HTML=700 :: Part 1: until the first byte of the HTML.",
        "LCP: TTFB=0-700+ load_delay=700-2300! | ^HTML=700 image_starts=2300 :: Part 2: 1600 ms pass before the browser even **starts** to load the image.",
        "LCP: TTFB=0-700+ load_delay=700-2300! load=2300-2800* | ^HTML=700 image_there=2800 :: Part 3: the download. Only 500 ms.",
        "LCP: TTFB=0-700+ load_delay=700-2300! load=2300-2800+ render_delay=2800-3800! | ^LCP=3800 :: Part 4: the image is there, but a script still blocks the page.",
        "LCP: TTFB=0-700+ load=700-1200+ render_delay=1200-3800! | ^LCP=3800 :: The image now stands in the HTML and starts at once. But the LCP stays: the script is still the last one.",
        "LCP: TTFB=0-700+ load=700-1200+ paint=1200-1300+ | ^LCP=1300 :: With `defer` for the script the render delay disappears too.",
        "before: TTFB=0-700+ load_delay=700-2300! load=2300-2800+ render_delay=2800-3800! | after: TTFB=0-700+ load=700-1200+ paint=1200-1300+ :: !!2.6 of 3.8 seconds were pure waiting. No file became smaller.",
    ], "now|necessary|waste");

    time("q-lcp-parts", "From four time stamps to four parts", [
        "stamps: =0-620 | ^TTFB=620 request=2150 LCP=2640 :: Four time stamps on one line (the response ends at 2560).",
        "parts: TTFB=0-620* | ^TTFB=620 request=2150 :: Part 1: 620.",
        "parts: TTFB=0-620+ load_delay=620-2150* | ^request=2150 :: Part 2: 2150 - 620 = 1530.",
        "parts: TTFB=0-620+ load_delay=620-2150! load=2150-2560* | ^response=2560 :: Part 3: 2560 - 2150 = 410.",
        "parts: TTFB=0-620+ load_delay=620-2150! load=2150-2560+ render=2560-2640* | ^LCP=2640 :: Part 4: 2640 - 2560 = 80.",
        "parts: TTFB=0-620+ load_delay=620-2150! load=2150-2560+ render=2560-2640+ | ^LCP=2640 :: !!620 + 1530 + 410 + 80 = 2640. The sum fits, and the culprit is easy to see.",
    ], "calculating|fine|largest part");

    time("q-three-lcps", "Three pages, each with 3.5 s", [
        "A: TTFB=0-2400 load=2500-3300 render=3300-3500 | B: TTFB=0-500 delay=500-2600 load=2600-3300 render=3300-3500 | C: TTFB=0-500 load=600-1000 render_delay=1000-3500 :: The same LCP, three pictures.",
        "A: TTFB=0-2400! load=2500-3300+ render=3300-3500+ | B: TTFB=0-500 delay=500-2600 load=2600-3300 render=3300-3500 | C: TTFB=0-500 load=600-1000 render_delay=1000-3500 :: A: the server needs 2.4 s. Images are not the problem here.",
        "A: TTFB=0-2400! load=2500-3300+ render=3300-3500+ | B: TTFB=0-500+ delay=500-2600! load=2600-3300+ render=3300-3500+ | C: TTFB=0-500 load=600-1000 render_delay=1000-3500 :: B: the image is discovered 2.1 s too late.",
        "A: TTFB=0-2400! load=2500-3300+ render=3300-3500+ | B: TTFB=0-500+ delay=500-2600! load=2600-3300+ render=3300-3500+ | C: TTFB=0-500+ load=600-1000+ render_delay=1000-3500! :: C: the image is there after 1 s, but nobody may see it.",
        "A: TTFB=0-300+ load=400-1200+ | B: TTFB=0-500+ load=500-1200+ | C: TTFB=0-500+ load=600-1000+ :: Each cure hits its own part: cache, HTML, no blocking.",
        "A: cache=0-1200+ | B: img_in_HTML=0-1200+ | C: defer=0-1000+ :: !!\"The LCP is bad\" is no diagnosis. The largest part is.",
    ], "now|fine|the cause");

    time("q-last-lock", "Three conditions for the LCP", {
        before: ["Before", [
            "CSS: =0-700+ | image: =0-2400* | hidden_until: =0-3100* :: Three things must be finished before anybody sees the image.",
            "CSS: =0-700+ | image: =0-2400+ | hidden_until: =0-3100* :: After 2.4 s the image is there.",
            "CSS: =0-700+ | image: =0-2400+ | hidden_until: =0-3100! | ^LCP=3100 :: But the page stays hidden until 3.1 s.",
            "CSS: =0-700+ | image: =0-2400+ | hidden_until: =0-3100! | ^LCP=3100 :: !!The last condition decides: 3.1 s.",
        ]],
        small: ["Smaller image", [
            "CSS: =0-700+ | image: =0-1600* | hidden_until: =0-3100* :: The image is now three times smaller and is ready after 1.6 s.",
            "CSS: =0-700+ | image: =0-1600+ | hidden_until: =0-3100* :: It waits even longer than before.",
            "CSS: =0-700+ | image: =0-1600+ | hidden_until: =0-3100! | ^LCP=3100 :: The LCP is the same.",
            "CSS: =0-700+ | image: =0-1600+ | hidden_until: =0-3100! | ^LCP=3100 :: !!The work was not wrong, but it was not the lock that was still closed.",
        ]],
        open: ["No hiding", [
            "CSS: =0-700+ | image: =0-1600* | hidden_until: =0-0 :: The A/B test is decided on the server. Nothing is hidden.",
            "CSS: =0-700+ | image: =0-1600* | ^text_visible=700 :: The text is visible after 0.7 s.",
            "CSS: =0-700+ | image: =0-1600+ | ^LCP=1600 :: As soon as the image is there, it appears.",
            "CSS: =0-700+ | image: =0-1600+ | ^LCP=1600 :: !!1.6 s. Now the smaller image pays off too.",
        ]],
    }, "running|ready|the last lock");

    time("wp-inp-parts", "A click with an INP of 420 ms", [
        "main: timer_in_tagmanager.js=0-240* :: A foreign script is working.",
        "main: timer_in_tagmanager.js=0-240* | visitor: click=60-70* :: After 60 ms the visitor clicks on \"Filter\".",
        "main: timer_in_tagmanager.js=0-240! | click: input_delay=60-240! :: 180 ms input delay: the click waits for somebody else.",
        "main: timer_in_tagmanager.js=0-240! applyFilter=240-430* | click: input_delay=60-240! processing=240-430* :: 190 ms processing. 120 of them are forced layouts.",
        "main: timer_in_tagmanager.js=0-240! applyFilter=240-430! layout=430-480* | click: input_delay=60-240! processing=240-430! show=430-480* | ^paint=480 :: 50 ms presentation: 900 rows are drawn.",
        "click: input_delay_180=60-240! processing_190=240-430! 50=430-480+ :: LoAF names file, function and trigger for each part.",
        "click: input_delay_180=60-240! processing_190=240-430! 50=430-480+ :: !!Three parts, three owners: the tag manager, your filter, the size of the list.",
    ], "running|small|too long");

    time("q-filter-inp", "One key press in the filter field", {
        all: ["all at once", [
            "main: filter=0-26* :: The key arrives: read the text and filter.",
            "main: filter=0-26+ build_3000_rows=26-206* :: Create 3000 rows.",
            "main: filter=0-26+ build_3000_rows=26-206+ layout,_paint=206-296* :: Layout and paint for all of them.",
            "main: filter=0-26+ build_3000_rows=26-206! layout,_paint=206-296! | ^letter_visible=296 :: Only now does the letter appear in the field.",
            "main: filter=0-26+ build_3000_rows=26-206! layout,_paint=206-296! | ^letter_visible=296 :: !!The visitor types faster than that. It feels like glue.",
        ]],
        split: ["letter first, 30 rows", [
            "main: =0-9* | ^letter_visible=9 :: Only the letter is processed and painted.",
            "main: =0-9+ filter=9-34* | ^letter_visible=9 :: Then a pause. After it the filter runs.",
            "main: =0-9+ filter=9-34+ rows=34-37* | ^letter_visible=9 :: Only 30 rows are created: those in the window.",
            "main: =0-9+ filter=9-34+ rows=34-37+ | ^letter_visible=9 list_ready=70 :: A next key press could interrupt here at any pause.",
            "main: =0-9+ filter=9-34+ rows=34-37+ | before:_letter_after=0-296~ :: !!9 instead of 296 ms, by ordering and by leaving things out.",
        ]],
    }, "running|done|too long");

    bars("q-loaf-ranking", "Time by script and trigger (ms)", [
        "tags.js_onload=400* :: The first entry looks terrible: 400 ms in one frame.",
        "tags.js_onload=400 filter_onclick=210* :: The filter: 210.",
        "tags.js_onload=400 filter_onclick=460* :: Again the filter: together 460.",
        "tags.js_onload=400 filter_onclick=460 chat_timer=270* :: The chat timer: three times about 90.",
        "filter_onclick=460! tags.js_onload=400 chat_timer=270 :: Sorted by total.",
        "filter_onclick=460! tags.js_onload=400 chat_timer=270+ :: !!Not the worst single frame counts, but what hits most people. And the chat timer is the cheapest to fix.",
    ], "adding|easy to fix|first", " ms");

    time("wp-session-window", "Shifts of one visit", [
        "shifts: .02=0.4-0.6* :: The first shift opens a window.",
        "shifts: .02=0.4-0.6+ .05=0.9-1.1* .03=1.5-1.7* | windows: 0.10=0.4-1.7* :: The next ones follow within one second: the same window. Sum 0.10.",
        "shifts: .02=0.4-0.6+ .05=0.9-1.1+ .03=1.5-1.7+ | windows: 0.10=0.4-1.7+ | ^closed=2.7 :: One second without a shift: the window is closed.",
        "shifts: .02=0.4-0.6+ .05=0.9-1.1+ .03=1.5-1.7+ .04=7-7.2* | windows: 0.10=0.4-1.7+ 0.04=7-7.2* :: A new shift, a new window: 0.04.",
        "shifts: .02=0.4-0.6+ .05=0.9-1.1+ .03=1.5-1.7+ .04=7-7.2+ click=9-9.2~ :: A large shift right after a click. It is expected and does not count.",
        "shifts: .02=0.4-0.6+ .05=0.9-1.1+ .03=1.5-1.7+ .04=7-7.2+ .06=12-12.2* .02=12.6-12.8* | windows: 0.10=0.4-1.7! 0.04=7-7.2+ 0.08=12-12.8* :: Window 3: 0.08.",
        "windows: 0.10=0.4-1.7! 0.04=7-7.2+ 0.08=12-12.8+ :: !!CLS = the worst window = 0.10. Long visits are no longer punished.",
    ], "now|counted|worst window", " s");

    grid("q-cls-algorithm", "One pass through the list", [
        "time,score,same window?,sum,worst; 400,0.02,new*,0.02,0.02 :: The first shift opens a window.",
        "time,score,same window?,sum,worst; 400,0.02,new,0.02,0.02; 900,0.05,yes*,0.07,0.07 :: 500 ms later: the same window. The sum grows.",
        "time,score,same window?,sum,worst; 900,0.05,yes,0.07,0.07; 1500,0.03,yes*,0.10,0.10 :: 600 ms later: again.",
        "time,score,same window?,sum,worst; 1500,0.03,yes,0.10,0.10+; 7000,0.04,no*,0.04,0.10+ :: 5.5 s later: a new window. The worst one stays 0.10.",
        "time,score,same window?,sum,worst; 7000,0.04,no,0.04,0.10+; 9000,0.50,click: skip*,0.04,0.10+ :: A click just before it: skip.",
        "time,score,same window?,sum,worst; 20000,0.06,no*,0.06,0.10+; 20600,0.02,yes*,0.08,0.10+ :: Another window with 0.08.",
        "result,value; CLS,0.10+; simply added up,0.72! :: !!Two rules about time and one maximum. More is not behind it.",
    ], "now|worst so far|wrong way");

    bars("q-font-fallback", "Width of the same line of text (px)", [
        "Arial=500 web_font=520 :: The same words. The web font is 4% wider.",
        "Arial=500! web_font=520 :: When the font is exchanged, some lines break one word earlier. The text below jumps.",
        "size-adjust_104%=520* web_font=520 :: `size-adjust: 104%` scales Arial until the width fits.",
        "size-adjust_104%=520+ web_font=520+ :: Now the lines break at the same places.",
        "height_scaled_too=99* height_wanted=95 :: But the scaling has also made the line higher.",
        "ascent-override_91.3%=95+ height_wanted=95+ :: So divide the height by the same factor: 95% / 1.04 = 91.3%.",
        "Arial_adjusted=520+ web_font=520+ :: !!Two fonts, one space. The exchange is visible but moves nothing.",
    ], "adjusting|fits|does not fit", "");

    seq("wp-rum-flow", "One visit in your own monitoring", "Browser|web-vitals|Your server", [
        "0>1 LCP candidate: H1, 900 ms :: The library listens to the browser.",
        "0>1 LCP candidate: IMG.hero, 2100 ms :: A larger element appears. The value is replaced.",
        "0>1 click on #filter: 340 ms :: A slow click.",
        "@1 queue: LCP 2100, INP 340 :: Nothing has been sent yet.",
        "0>1 visibilitychange: hidden :: The visitor switches to another app. This may be the last chance.",
        "1>2 sendBeacon: values + reasons :: One small message. It does not block and survives the closing of the page.",
        "@2 group by page, device, release :: The server sorts it in.",
        "2>1 204 No Content :: !!Collect during the visit, send when hidden, and always include the reason.",
    ], { gap: 270 });

    rows("q-beacon-timing", "When is the value sent?", {
        now: ["immediately", [
            "event: LCP_900* | sent: LCP_900* :: The first candidate is sent at once.",
            "event: LCP_2100* | sent: LCP_900 LCP_2100* :: A larger one: another message.",
            "event: INP_80* INP_340* | sent: LCP_900 LCP_2100 INP_80 INP_340 :: Each click: one more message.",
            "event: INP_520* | sent: LCP_900 LCP_2100 INP_80 INP_340 INP_520 :: Five messages for one visit.",
            "report: LCP_900! INP_80! :: !!Many messages, and whoever uses the first value reports a dream world.",
        ]],
        hidden: ["when hidden", [
            "event: LCP_900* | queue: LCP_900 | server: empty~ :: The value goes into the queue.",
            "event: LCP_2100* INP_80* INP_340* | queue: LCP_2100 INP_340 | server: empty~ :: Newer values replace the older ones.",
            "event: hidden* | queue: empty~ | server: LCP_2100* INP_340* :: The visitor goes away: send.",
            "event: visible INP_520* | queue: INP_520 | server: LCP_2100 INP_340 :: They come back and click again.",
            "event: hidden* | queue: empty~ | server: LCP_2100+ INP_520+ :: Gone again: send only what is new. The server replaces the old INP.",
            "beacons: 2+ | server: LCP_2100+ INP_520+ :: !!Two messages with the final values.",
        ]],
    }, "now|right|misleading");

    rows("q-sampling", "5% of the visits", {
        random: ["random per message", [
            "visit_7: LCP INP CLS | dice: ? :: Each message throws its own dice.",
            "visit_7: LCP+ INP CLS | dice: 3_<_5 :: The LCP is sent.",
            "visit_7: LCP+ INP! CLS! | dice: 61 88 :: INP and CLS of the same visit are not.",
            "visit_7: LCP+ | visit_9: INP+ | visit_12: CLS+ :: The report contains pieces of different visits.",
            "question: slow_LCP_and_slow_INP? | answer: impossible! :: !!Pieces cannot be connected afterwards.",
        ]],
        stable: ["by visit ID", [
            "visit_7: LCP INP CLS | hash(visit_7)_%_100: ?* :: Calculate a number from the ID.",
            "visit_7: LCP INP CLS | hash(visit_7)_%_100: 3+ :: 3 is less than 5: this visit takes part.",
            "visit_7: LCP+ INP+ CLS+ :: All its messages are sent.",
            "visit_8: LCP~ INP~ CLS~ | hash(visit_8)_%_100: 71 :: Visit 8 does not take part, with nothing at all.",
            "report: complete_visits+ :: !!All or nothing. The same ID always gets the same answer.",
        ]],
    }, "calculating|sent|not sent");

    bars("q-by-release", "LCP at p75 (ms)", [
        "all_visits=3000! :: The total has become worse. Why?",
        "release_41=2200 release_42=3300! :: Split by release: 42 is slower.",
        "desktop_41=1000+ desktop_42=1010+ :: Desktop: no difference.",
        "phone_41=2300 phone_42=3500! :: Phones: 1.2 s more.",
        "phone_41=2300 phone_42=3500! desktop_41=1000+ desktop_42=1010+ :: The change concerns phones only.",
        "phone_42=3500! :: !!Each split removes suspects. The next one is the LCP element on phones.",
    ], "looking|fine|slower", " ms");

    bars("wp-histogram", "Number of visits per bucket", [
        "0-1_s=180* :: Do not store single numbers but counters. 180 visits took less than one second.",
        "0-1_s=180 1-2_s=420* 2-3_s=230* :: Most visits are quick.",
        "0-1_s=180 1-2_s=420 2-3_s=230 3-4_s=90* 4-6_s=50* 6+_s=30* :: Then comes the long tail.",
        "0-1_s=180+ 1-2_s=420* 2-3_s=230 3-4_s=90 4-6_s=50 6+_s=30 :: p50: visit number 500 of 1000. It is in the bucket 1 to 2 s.",
        "0-1_s=180+ 1-2_s=420+ 2-3_s=230* 3-4_s=90 4-6_s=50 6+_s=30 :: p75: visit number 750 is in 2 to 3 s.",
        "0-1_s=180+ 1-2_s=420+ 2-3_s=230+ 3-4_s=90+ 4-6_s=50! 6+_s=30! :: p95: number 950 is in 4 to 6 s. These people have another website.",
        "0-1_s=180 1-2_s=420 2-3_s=230 3-4_s=90 4-6_s=50 6+_s=30 :: !!Six counters are enough for every percentile, and counters can be added.",
    ], "looking|passed|the tail");

    grid("q-merge-histograms", "Two servers, one p75", {
        wrong: ["average the p75", [
            "up to,100,200,500,1000,5000; A,60,25,10,4,1; B,5,10,30,40,15 :: Two servers with 100 visits each.",
            "up to,100,200,500,1000,5000; A,60,25*,10,4,1; B,5,10,30,40,15 :: A: 60 + 25 = 85. The p75 is in the bucket up to 200.",
            "up to,100,200,500,1000,5000; A,60,25,10,4,1; B,5,10,30,40*,15 :: B: 5 + 10 + 30 + 40 = 85. The p75 is in the bucket up to 1000.",
            "p75 of A,p75 of B,average; 200,1000,600! :: The average: 600.",
            "p75 of A,p75 of B,average; 200,1000,600! :: !!600 is the p75 of nobody.",
        ]],
        right: ["add the buckets", [
            "up to,100,200,500,1000,5000; A,60,25,10,4,1; B,5,10,30,40,15 :: The same numbers.",
            "up to,100,200,500,1000,5000; A,60,25,10,4,1; B,5,10,30,40,15; sum,65*,35*,40*,44*,16* :: Add bucket by bucket.",
            "up to,100,200,500,1000,5000; sum,65+,35+,40+,44,16 :: 65 + 35 + 40 = 140. We are looking for number 150 of 200.",
            "up to,100,200,500,1000,5000; sum,65+,35+,40+,44*,16 :: It is in the bucket up to 1000.",
            "together,p75; 200 visits,up to 1000+ :: !!First add, then calculate. This also works for days, countries and releases.",
        ]],
    }, "now|counted / right|wrong");

    bars("q-is-it-noise", "Differences by pure chance (number of shuffles)", [
        "real=88* :: Eight runs before, eight after. The difference is 88 ms.",
        "shuffle_1=12* :: Shuffle all 16 numbers and divide them again. Now the difference is 12 ms, by chance.",
        "shuffle_1=12 shuffle_2=95! :: Next shuffle: 95 ms. Chance can do that too.",
        "shuffles_below_88=18400+ shuffles_88_or_more=1600! :: 20 000 times: about 8% reach 88 ms or more.",
        "allowed_%=5 found_%=8! :: The usual limit is 5%.",
        "allowed_%=5 found_%=8! :: !!Perhaps it is faster, perhaps not. More runs decide, not more hope.",
    ], "looking|normal|as large as the real one");

    bars("q-simpson", "Average time (seconds)", [
        "desktop_before=1 desktop_after=0.9+ :: Desktop became faster.",
        "phone_before=4 phone_after=3.6+ :: Phones became faster too.",
        "total_before=1.3 total_after=2.25! :: But the total is slower!",
        "share_of_phones_before_%=10 share_of_phones_after_%=50* :: The reason: half of the visitors now come with a phone.",
        "total_before=1.3 old_mixture=1.17+ :: Calculated with the old mixture: 1.17 s. Really faster.",
        "total_before=1.3 total_after=2.25! old_mixture=1.17+ :: !!The mixture changed, not the site. Compare within groups.",
    ], "the reason|faster|slower");

    time("wp-flame-chart", "Zoom into a slow click", [
        "Interactions: click=0-320! :: Start at the top: one interaction with 320 ms.",
        "Interactions: click=0-320! | Main: task=20-300* :: Go straight down: one long task.",
        "Interactions: click=0-320! | Main: onClick=20-300* :: What is in it? Your handler.",
        "Interactions: click=0-320! | Main: onClick=20-300 | level_2: filter=25-60* render=60-290* :: Below it are the functions it called. `render` is the wide one.",
        "Interactions: click=0-320! | Main: onClick=20-300 | level_2: filter=25-60+ render=60-290* | level_3: createRow=70-120* layout=120-280! :: Below `render`: a small part creates rows, and a large part is layout.",
        "Main: onClick=20-300 | level_2: filter=25-60+ render=60-290 | level_3: createRow=70-120+ layout_(forced)=120-280! :: Found: a forced layout. DevTools names the line that caused it.",
        "level_3: createRow=70-120+ layout_(forced)=120-280! :: !!Always follow the widest bar downwards until nothing is below it.",
    ], "looking|fine|the cause");

    time("q-self-time", "Self time = the part without anything below it", [
        "level_1: onClick=0-100* | level_2: filter=2-32 render=33-98 | level_3: createRow=40-80 :: Four bars. Which function does the work?",
        "level_1: onClick=0-100* | level_2: filter=2-32? render=33-98? | level_3: createRow=40-80 :: `onClick`: 100 minus 30 minus 65 = 5. It only calls others.",
        "level_1: onClick=0-100 | level_2: filter=2-32+ render=33-98 | level_3: createRow=40-80 :: `filter`: nothing below it. Self 30.",
        "level_1: onClick=0-100 | level_2: filter=2-32+ render=33-98* | level_3: createRow=40-80? :: `render`: 65 - 40 = 25.",
        "level_1: onClick=0-100 | level_2: filter=2-32+ render=33-98 | level_3: createRow=40-80! :: `createRow`: self 40. The most work.",
        "self: createRow_40=0-40! filter_30=40-70+ render_25=70-95+ 5=95-100+ :: !!All self times together are exactly the length of the recording. Start with the largest one.",
    ], "calculating|counted|most work|subtract");

    bars("q-many-small-calls", "Self time by function (ms)", [
        "sortProducts=60* :: In the flame chart `sortProducts` is easy to see: one wide bar.",
        "sortProducts=60 layout=45* :: The layout too.",
        "sortProducts=60 layout=45 formatPrice_x_1=0.05* :: One call of `formatPrice` is as thin as a hair.",
        "sortProducts=60 layout=45 formatPrice_x_1000=50* :: But there are many.",
        "sortProducts=60 layout=45 formatPrice_x_4000=200! :: 4000 calls: 200 ms. Only the Bottom-up view shows this.",
        "sortProducts=60 layout=45 formatPrice_x_4000=4+ :: Create the formatter once: nearly gone.",
        "sortProducts=60 layout=45 formatPrice_x_4000=4+ :: !!Look at the chart **and** at the sum by name.",
    ], "looking|fixed|hidden giant", " ms");

    time("wp-soft-nav", "One visit in a single-page app", {
        classic: ["classic", [
            "app: /home=0-3000* | ^LCP=1200 :: The first page is loaded. LCP 1.2 s.",
            "app: /home=0-3000+ /search=3000-7000* | measured: /home=0-7000* | ^LCP=1200 :: A click: the app shows `/search`. For the browser it is the same document.",
            "app: /home=0-3000+ /search=3000-7000+ /item=7000-12000* | measured: /home=0-12000* | ^LCP=1200 :: `/item` needs 4 s until the photo is there. Nobody measures that.",
            "app: /home=0-3000+ /search=3000-7000+ slow_photo=7000-11000! | measured: /home=0-12000! | ^LCP=1200 :: And the slow filter on `/search` is counted for `/home`.",
            "measured: /home=0-12000! :: !!One value for three pages: too good for loading, and at the wrong address for INP.",
        ]],
        soft: ["Chrome 151+", [
            "app: /home=0-3000* | measured: /home=0-3000* :: The first page as before.",
            "app: /home=0-3000+ /search=3000-7000* | measured: /home=0-3000+ /search=3000-7000* :: Click, new URL, new content: a soft navigation. A new measurement begins.",
            "app: /home=0-3000+ /search=3000-7000+ /item=7000-12000* | measured: /home=0-3000+ /search=3000-7000+ /item=7000-12000* :: The next page, the next measurement.",
            "measured: /home=0-3000+ /search=3000-7000+ LCP_4_s=7000-11000! :: Now the slow photo on `/item` becomes visible in the numbers.",
            "measured: /home=0-3000+ /search=3000-7000+ /item=7000-12000! :: !!Each page gets its own values, at the right address.",
        ]],
    }, "now|done|problem");

    grid("q-is-soft-nav", "All three conditions?", [
        "event,interaction,new URL,paint,soft nav?; A product,?,?,?,?; B menu,?,?,?,?; C slide show,?,?,?,?; D search,?,?,?,? :: Three questions for each event.",
        "event,interaction,new URL,paint,soft nav?; A product,yes*,yes*,yes*,yes+; B menu,?,?,?,?; C slide show,?,?,?,?; D search,?,?,?,? :: A: click, new URL, new content.",
        "event,interaction,new URL,paint,soft nav?; A product,yes,yes,yes,yes+; B menu,yes,no!,yes,no; C slide show,?,?,?,?; D search,?,?,?,? :: B: the URL stays the same.",
        "event,interaction,new URL,paint,soft nav?; A product,yes,yes,yes,yes+; B menu,yes,no!,yes,no; C slide show,no!,yes,yes,no; D search,?,?,?,? :: C: a timer, not a person.",
        "event,interaction,new URL,paint,soft nav?; A product,yes,yes,yes,yes+; B menu,yes,no!,yes,no; C slide show,no!,yes,yes,no; D search,yes,yes,yes,yes* :: D: formally yes, with every key.",
        "event,interaction,new URL,paint,soft nav?; A product,yes,yes,yes,yes+; B menu,yes,no!,yes,no; C slide show,no!,yes,yes,no; D search,yes,yes,yes,yes* :: !!The rule looks at signals, not at meaning. Change the URL only when it really is a new page.",
    ], "check|counts|missing");

    bars("q-inp-per-route", "INP by route (ms)", [
        "/home=80* :: On `/home` the slowest click takes 80 ms.",
        "/home=410! :: Then a slow key on `/search`. With the classic way it is added to `/home`.",
        "/home=410! :: The team looks for hours at `/home` and finds nothing.",
        "/home=80+ /search=410! :: With one value per route the slow one is easy to see.",
        "/home=80+ /search=410! /item=120+ :: `/item` is fine too.",
        "/home=80+ /search=410! /item=120+ :: !!A number is only useful if it stands next to the right address.",
    ], "now|good|slow", " ms");

    bars("q-spa-mpa", "Waiting time for the whole visit (s)", [
        "SPA,_1_page=3.2! MPA,_1_page=1.6+ :: One page: the SPA pays its entrance fee.",
        "SPA,_3_pages=4.6 MPA,_3_pages=3.8+ :: Three pages: the MPA is still ahead.",
        "SPA,_5_pages=6 MPA,_5_pages=6 :: Five pages: a draw.",
        "SPA,_8_pages=8.1+ MPA,_8_pages=9.3 :: Eight pages: now the SPA wins.",
        "SPA,_5_pages=6 MPA,_prerendered=4+ :: But if half of the clicks are prerendered, the MPA is clearly ahead again.",
        "SPA,_8_pages=8.1 MPA,_prerendered=5.8+ :: !!Ask how many pages a visit really has. The architecture follows from this number.",
    ], "now|better|worse", " s");

    flow("wp-tree-shaking", "What ends up in the bundle?", "e:entry.js@0,1 a:add()@1.5,0 t:bigTable()@1.5,1 r:registry.js@1.5,2 u:unused@3,2 b:bundle.js@3,0.5", "e>a e>t e>r r>u a>b t>b r>b", [
        "e* a t r u b e>t~ e>r~ r>u a>b~ t>b~ r>b~ :: The bundler starts at the entry file.",
        "e+ e>a* a* t r u b e>t~ e>r~ r>u a>b~ t>b~ r>b~ a=imported :: It finds `import { add }`: this function is needed.",
        "e+ e>a+ a+ a>b* t! b* r u e>t~ e>r~ r>u t>b~ r>b~ t=nobody_imports_it :: `bigTable` is in the same file, but nobody asks for it. It is left out.",
        "e+ e>r* r* a+ e>a+ a>b+ t~ u b r>u e>t~ t>b~ r>b~ r=sets_a_global :: `registry.js` does something while loading: it sets a global object.",
        "e+ e>r+ r? r>b* u! a+ e>a+ a>b+ t~ b* r>u e>t~ t>b~ r=side_effect :: Nobody uses its export, but the side effect must stay.",
        "e+ e>r+ r+ r>b+ u~ r>u~ a+ e>a+ a>b+ t~ b+ e>t~ t>b~ :: The bundle contains `add` and the one line with the side effect.",
        "e+ e>r+ r+ r>b+ u~ r>u~ a+ e>a+ a>b+ t~ b+ e>t~ t>b~ :: !!Write modules that do nothing while loading. Then the bundler can leave out what is not needed.",
    ], { px: 185, legend: "looking|included|left out|must stay" });

    rows("q-lodash", "How much of the library is loaded?", {
        all: ["from \"lodash\"", [
            "import: { debounce } | file: lodash.js* :: The import names one function.",
            "import: { debounce } | file: one_large_object? :: But the file is CommonJS: one object with 300 functions, put together at runtime.",
            "import: { debounce } | bundler: cannot_look_inside! :: The bundler cannot be sure what is needed.",
            "bundle: debounce+ map! chunk! template! ...! | size: ~70_KB! :: So it takes everything.",
            "size: ~70_KB! :: !!The curly braces look economical, but here they save nothing.",
        ]],
        one: ["from \"lodash-es\"", [
            "import: { debounce } | file: lodash-es* :: The same functions as ES modules.",
            "import: { debounce } | file: export_debounce* export_map export_... :: Each function is an export of its own.",
            "import: { debounce } | bundler: sees_the_borders+ :: The bundler sees where one function ends.",
            "bundle: debounce+ isObject+ now+ :: It takes `debounce` and its helpers.",
            "size: ~1-2_KB+ :: !!Not the import syntax decides, but how the package was built.",
        ]],
    }, "looking|included|too much|unclear");

    rows("q-chunks", "Five modules, four pages", [
        "modules: react chart payment date_helper design_system :: Where should each module go?",
        "chart: only_on_/list* | with_its_page: chart+ :: `chart` is needed on one page only: load it there.",
        "payment: only_on_/checkout* | with_its_page: chart+ payment+ :: The same for `payment`.",
        "react: all_pages,_changes_rarely* | vendor_chunk: react+ :: `react` is needed everywhere and hardly ever changes. Its own chunk stays in the cache.",
        "design_system: all_pages,_changes_weekly* | shared_chunk: design_system+ :: Changes more often, so it is separate from `react`.",
        "date_helper: 2_pages,_4_KB* | duplicate: date_helper+ :: 4 KB are not worth a request of their own.",
        "/list: vendor+ shared+ list+ chart+ | /checkout: vendor+ shared+ checkout+ payment+ :: !!Who needs it, and how often does it change? These two questions sort every module.",
    ], "deciding|its place");

    time("wp-render-strategies", "Visible and usable", {
        csr: ["CSR", [
            "page: empty=0-90~ :: The CDN delivers an empty HTML page.",
            "page: empty=0-90~ load_JS=90-690* | screen: white=0-690! :: The browser loads the JavaScript.",
            "page: empty=0-90~ load_JS=90-690+ run=690-990* | screen: white=0-990! :: It runs ...",
            "page: empty=0-90~ load_JS=90-690+ run=690-990+ API=990-1240* | screen: white=0-1240! | ^visible+usable=1240 :: ... and asks for the data.",
            "page: empty=0-90~ load_JS=90-690+ run=690-990+ API=990-1240+ | screen: white=0-1240! works=1240-1400+ :: !!Late, but everything at once. Good behind a login, bad for a first impression.",
        ]],
        ssr: ["SSR", [
            "page: server=0-250* :: The server loads the data and builds the HTML.",
            "page: server=0-250+ HTML=250-300* | screen: white=0-300! visible=300-600* | ^visible=300 :: After 300 ms the content is visible.",
            "page: server=0-250+ HTML=250-300+ load_JS=300-900* | screen: white=0-300! dead=300-900? :: But the buttons do not react yet.",
            "page: server=0-250+ HTML=250-300+ load_JS=300-900+ hydrate=900-1200* | screen: white=0-300! dead=300-1200? | ^usable=1200 :: Hydration: the components run once more.",
            "page: server=0-250+ HTML=250-300+ load_JS=300-900+ hydrate=900-1200+ | screen: white=0-300! dead=300-1200? works=1200-1400+ :: !!Early to see, late to use. The gap is the price.",
        ]],
        islands: ["SSG + islands", [
            "page: HTML=0-90* :: The finished page comes from the CDN.",
            "page: HTML=0-90+ | screen: white=0-90! visible=90-400* | ^visible=90 :: Visible after 90 ms.",
            "page: HTML=0-90+ JS=90-150* | screen: white=0-90! text=90-150+ :: Only the interactive parts load JavaScript.",
            "page: HTML=0-90+ JS=90-150+ hydrate=150-180* | screen: white=0-90! text=90-180+ | ^usable=180 :: And only they are hydrated.",
            "page: HTML=0-90+ JS=90-150+ hydrate=150-180+ | screen: white=0-90! works=180-1400+ :: !!Whatever does not react needs no JavaScript.",
        ]],
    }, "running|done|nothing to see|visible, but dead");

    bars("q-visible-usable", "Milliseconds until visible / usable", [
        "CSR_visible=1240! CSR_usable=1240 :: CSR: both at the same time, and both late.",
        "CSR_visible=1240! SSR_visible=300+ SSR_usable=1200 :: SSR: visible after 300 ms, usable after 1200.",
        "SSR_gap=900! SSG_visible=90+ SSG_usable=990 :: SSG: even earlier, with the same gap of 900 ms.",
        "SSR_gap=900! SSG_gap=900! islands_visible=90+ islands_usable=180+ :: Islands: a tenth of the JavaScript, a tenth of the gap.",
        "CSR_gap=0 SSR_gap=900! SSG_gap=900! islands_gap=90+ :: The gap is the time in which clicks are lost.",
        "SSR_gap=900! islands_gap=90+ :: !!The place where HTML is made decides about \"visible\". The amount of JavaScript decides about \"usable\".",
    ], "now|good|bad", " ms");

    flow("q-static-hole", "A static page with one personal number", "v:Visitor@0,1 c:CDN@1.6,0.2 o:Origin@3.2,0.2 p:Price_API@1.6,1.8", "v>c c>o v>p c>v", {
        ssr: ["everything personal", [
            "v* v>c* c o p v>p~ c>v~ :: The visitor asks for the product page.",
            "v c! c>o* o* p v>p~ c>v~ c=cannot_store_it :: The CDN must not keep the page, because it contains a personal price.",
            "v c o* c>o+ p v>p~ c>v~ o=builds_all_of_it :: The origin builds the whole page.",
            "v+ c o! c>o+ c>v* p v>p~ o=1_000_000_x :: For every single request.",
            "v c! o! p~ v>p~ :: !!One number makes 100% of the page expensive.",
        ]],
        hole: ["static + hole", [
            "v* v>c* c* o p v>p~ c>v~ c=has_a_copy :: The page without the price is in the CDN.",
            "v+ c+ c>v* o~ c>o~ p v>p~ v=sees_the_page :: It comes after a few milliseconds, with a reserved place for the price.",
            "v* v>p* p* c+ o~ c>o~ c>v~ p=tiny_answer :: Only the price is asked for separately.",
            "v+ p+ v>p+ c+ o~ c>o~ c>v~ v=price_appears :: It fills the hole. Nothing jumps.",
            "v+ p+ c+ o~ c>o~ c>v~ v>p+ v>c+ :: !!Separate what is the same for everybody from what is personal.",
        ]],
    }, { px: 180, legend: "now|good|expensive" });

    rows("q-hydration-gap", "Which parts need JavaScript?", [
        "all: menu_25! article_110! like_20! comments_170! form_40! footer_15! :: Everything is hydrated: 380 ms.",
        "text: article~ comments~ footer~ | reacts: menu_25 like_20 form_40 :: Text never reacts. 295 ms were for nothing.",
        "now: menu_25* like_20* | later: form_40? :: The form is far below. Nobody can touch it yet.",
        "now: menu_25+ like_20+ | later: form_40? | start: 45_ms+ :: At the start 45 ms are left.",
        "now: menu_25+ like_20+ | visible: form_40* :: The visitor scrolls down: now the form is hydrated.",
        "start: 45_ms+ | instead_of: 380_ms! :: !!Two questions for each part: does it react at all, and does it have to react now?",
    ], "now|works|unnecessary|waits");

    flow("wp-react-rerender", "Who renders after a click on the menu?", "p:Page@1.5,0 m:Menu@0.6,1.1 l:SlowList@2.4,1.1 a:Row@1.8,2.2 b:Row@3,2.2", "p>m p>l l>a l>b", {
        up: ["state in Page", [
            "p* m l a b p=open :: The state `open` lives in the page.",
            "p* m* p>m l a b p=setOpen m=click! :: A click on the menu changes it.",
            "p! m p>m* l p>l* a b p=renders :: The page renders, and with it all its children.",
            "p! m! l! p>m p>l l>a* l>b* a b l=renders_too :: The slow list too, although nothing has changed for it.",
            "p! m! l! a! b! p>m p>l l>a l>b :: And all its rows.",
            "p! m! l! a! b! :: !!The state lives too high. One click renders everything.",
        ]],
        down: ["state in Menu", [
            "p m* l a b m=open :: Now the state lives in `Menu`, the only place that needs it.",
            "p m* l a b m=click! :: The same click.",
            "p+ m* l+ a+ b+ m=renders :: Only `Menu` renders.",
            "p+ m+ l+ a+ b+ l=untouched :: The page and the list do not notice anything.",
            "p+ m+ l+ a+ b+ :: !!No `memo` necessary. Put the state where it is used.",
        ]],
    }, { px: 165, legend: "now|quiet|unnecessary" });

    rows("q-memo-props", "Does memo recognise the props?", {
        bad: ["new function each time", [
            "render_1: item=A onSelect=fn_1 | Row_A: renders* :: First render: the row is created.",
            "render_2: item=A onSelect=fn_2* | Row_A: compares? :: The parent renders. The arrow function is created again: `fn_2`.",
            "render_2: item=A+ onSelect=fn_2! | Row_A: fn_1_===_fn_2?_no! :: `item` is the same, `onSelect` is not.",
            "render_2: item=A onSelect=fn_2 | Row_A: renders! :: So `memo` has to render.",
            "rows: 3 | clicks: 2 | renders: 9! :: !!A single prop that is always new makes `memo` useless.",
        ]],
        good: ["stable function", [
            "render_1: item=A onSelect=select | Row_A: renders* :: First render: the same.",
            "render_2: item=A onSelect=select* | Row_A: compares? :: `useCallback` returns the same function as before.",
            "render_2: item=A+ onSelect=select+ | Row_A: everything_the_same+ :: Both props are the same.",
            "render_2: item=A onSelect=select | Row_A: skipped+ :: React skips the row.",
            "rows: 3 | clicks: 2 | renders: 3+ :: !!Same props, no work. The React Compiler does this for you.",
        ]],
    }, "now|the same|different|comparing");

    rows("q-context-split", "The cart changes four times", {
        one: ["one context", [
            "context: theme_cart=0 | ThemeButton: render_1* :: Theme and cart live together in one object.",
            "context: theme_cart=1* | ThemeButton: render_2! :: The cart changes, so there is a new object. Everybody who reads it renders.",
            "context: theme_cart=2* | ThemeButton: render_3! :: Again.",
            "context: theme_cart=4* | ThemeButton: render_5! :: After four changes: five renders for a colour that never changed.",
            "ThemeButton: 5! | with_200_buttons: 1000! :: !!One fast value drags all the others along.",
        ]],
        two: ["two contexts", [
            "Theme: dark | Cart: 0 | ThemeButton: render_1* :: Two contexts, separated by how fast they change.",
            "Theme: dark | Cart: 1* | ThemeButton: quiet+ :: The cart changes. The button does not read it.",
            "Theme: dark | Cart: 4* | ThemeButton: quiet+ :: After four changes: still one render.",
            "Theme: light* | Cart: 4 | ThemeButton: render_2* :: Only a new theme reaches it.",
            "ThemeButton: 1+ :: !!Do not share by topic, share by speed of change.",
        ]],
    }, "changes|quiet|unnecessary");

    time("q-deferred", "One new letter, slow list (120 ms)", {
        plain: ["without", [
            "React: field+list=0-125* :: The letter arrives. React renders the field and the list in one go.",
            "React: field+list=0-125+ | screen: old=0-125! new=125-250+ :: The letter appears after 125 ms.",
            "React: field+list=0-125+ | typing: next_letter=60-125! | screen: old=0-125! new=125-250+ :: A letter in between has to wait.",
            "React: field+list=0-125! | typing: next_letter=60-125! | screen: old=0-125! new=125-250+ :: !!The slow part holds back the urgent one.",
        ]],
        deferred: ["useDeferredValue", [
            "React: =0-5* | screen: letter=5-250+ :: First only the field. The letter is there after 5 ms. The list still gets the old text.",
            "React: =0-5+ list=5-60* | screen: letter=5-250+ :: Then React starts with the list, interruptible.",
            "React: =0-5+ list=5-60! | typing: =60-65* | screen: letter=5-250+ :: The next letter arrives. The unfinished list is thrown away.",
            "React: =0-5+ list=5-60! =60-65+ list=65-185* | typing: =60-65+ | screen: letter=5-250+ :: The field first again, then the list with the newest text.",
            "React: =0-5+ list=5-60! =60-65+ list=65-185+ | typing: =60-65+ | screen: letter=5-250+ :: !!The list is not faster, but it no longer stands in the way.",
        ]],
    }, "rendering|done|blocked / thrown away");

    time("wp-third-party", "Four moments to load foreign scripts", [
        "own: HTML+CSS=0-300* | third_party: tags=0-500! chat=500-900! | screen: white=0-900! :: Everything in the head: your page waits for strangers.",
        "own: HTML+CSS=0-300+ | third_party: tags=100-600? chat=600-1000? | screen: white=0-300 content=300-1500+ :: With `async` nobody waits any more. The content is there after 300 ms.",
        "own: HTML+CSS=0-300+ | main_thread: tags=600-700! chat=1000-1340! | screen: white=0-300 content=300-1500+ :: But the scripts still run, when the first clicks arrive.",
        "own: HTML+CSS=0-300+ | main_thread: tags=600-660+ | on_click: chat=1200-1500* | screen: white=0-300 content=300-1500+ :: The chat now starts only when somebody clicks on it.",
        "own: HTML+CSS=0-300+ | main_thread: tags=600-660+ | on_click: chat=1200-1500~ | screen: white=0-300 content=300-1500+ :: 98% of the visitors never load it.",
        "own: HTML+CSS=0-300+ | main_thread: tags=600-660+ | screen: white=0-300 content=300-1500+ :: !!Remove, delay, facade. Only what is left may load with `async`.",
    ], "now|good|blocks|in the background");

    time("q-spof", "The chat server does not answer", {
        blocking: ["in the head", [
            "parser: head=0-1* | chat: asks=1-4? :: The parser reaches the script and waits.",
            "parser: head=0-1+ blocked=1-10! | chat: asks=1-10? :: The server does not answer.",
            "parser: head=0-1+ blocked=1-30! | chat: asks=1-30? | screen: white=0-30! :: 30 seconds of white page.",
            "parser: head=0-1+ blocked=1-30! | chat: gives_up=30-31! | screen: white=0-30.8! page=30.8-33+ :: Then the browser gives up, and the page appears.",
            "screen: white=0-30.8! page=30.8-33+ :: !!A company that you do not know has switched off your shop.",
        ]],
        async: ["async", [
            "parser: head=0-1+ | chat: asks=1-4? :: The script is requested next to it.",
            "parser: head=0-1+ | chat: asks=1-10? | screen: page=1-33+ :: The page is complete after 0.8 s.",
            "chat: asks=1-30? | screen: page=1-33+ :: The chat server is still silent. Nobody notices.",
            "chat: gives_up=30-31! | screen: page=1-33+ :: !!The same failure, but only the chat button is missing.",
        ]],
    }, "now|works|blocked|waiting", " s");

    rows("q-chat-facade", "1000 visitors, 20 want the chat", {
        all: ["load for everybody", [
            "loaded: 100_x_400_KB* | used: 2 :: After 100 visitors.",
            "loaded: 500_x_400_KB* | used: 10 :: After 500.",
            "loaded: 1000_x_400_KB! | used: 20 :: After 1000: 400 MB.",
            "wasted: 392_MB! 333_s_of_main_thread! :: 980 people paid for something they did not want.",
            "useful: 2%! :: !!Most of the performance budget goes to a button that nobody presses.",
        ]],
        facade: ["own button first", [
            "page: small_button+ | loaded: nothing~ :: Everybody gets a button of a few hundred bytes.",
            "pointer: comes_close* | loaded: script* :: Somebody moves to the button: start loading.",
            "pointer: comes_close_again* | loaded: script+ :: Once more: the promise is already there, so there is no second request.",
            "click: open* | loaded: script+ | chat: is_open+ :: With the click the chat opens.",
            "loaded: 20_x_400_KB+ | used: 20+ :: !!8 instead of 400 MB. Who wants it pays, all others do not.",
        ]],
    }, "now|good|waste");

    time("wp-data-waterfall", "Three requests for one page", {
        stairs: ["waterfall", [
            "user: =0-100* :: The page component loads the user and shows a spinner.",
            "user: =0-100+ | orders: =100-200* :: Only now does the orders component appear. It loads its data.",
            "user: =0-100+ | orders: =100-200+ | details: =200-300* :: Then the details component.",
            "user: =0-100+ | orders: =100-200+ | details: =200-300+ | ^ready=300 :: Three spinners one after the other.",
            "user: =0-100! | orders: =100-200! | details: =200-300! | ^ready=300 :: !!Nobody planned this. It arises because each component loads for itself.",
        ]],
        parallel: ["start in the router", [
            "user: =0-100* | orders: =0-100* | details: =0-100* :: The router knows the page and starts all three before the first component is rendered.",
            "user: =0-100+ | orders: =0-100+ | details: =0-100+ | ^ready=100 :: One round trip.",
            "user: =0-100+ | orders: =0-100+ | details: =0-100+ | screen: complete=100-300+ :: No flickering cascade of spinners.",
            "user: =0-100+ | orders: =0-100+ | details: =0-100+ | screen: complete=100-300+ :: !!Load by page, not by component.",
        ]],
        server: ["in the HTML", [
            "server: 3_queries=0-15* :: The server asks the database. The distance there is 1 ms, not 100.",
            "server: 3_queries=0-15+ | HTML: with_data=15-65* :: It puts the result into the HTML.",
            "server: 3_queries=0-15+ | HTML: with_data=15-65+ | screen: complete=65-300+ :: The page arrives finished.",
            "server: 3_queries=0-15+ | HTML: with_data=15-65+ | screen: complete=65-300+ :: !!Zero extra round trips for the visitor. Dependencies are cheap where the distance is short.",
        ]],
    }, "loading|done|avoidable");

    flow("q-remove-dependency", "Why does the order wait for the user?", "b:Browser@0,1 u:/user@1.6,0.2 o:/orders?user=7@3.3,0.2 m:/my/orders@1.6,1.8 n:/news@3.3,1.8", "b>u u>o b>m b>n", [
        "b* b>u* u* o m~ n b>m~ b>n~ u>o :: The browser asks for the user.",
        "b+ b>u+ u+ u>o* o* m~ n b>m~ b>n~ u=id:_7 o=needs_the_id :: It gets the ID, and only with it can it ask for the orders.",
        "b b>u u u>o! o! m~ n* b>n* b>m~ o=2nd_round_trip :: `/news` can start in parallel. But the chain user, orders remains.",
        "b* u o? m~ n+ b>n b>m~ b>u u>o o=who_needs_the_id? :: Question: why does the **browser** need the ID?",
        "b* b>m* m* u~ o~ b>u~ u>o~ n+ b>n+ m=session_knows_it :: The server knows from the session who is asking.",
        "b+ b>m+ m+ u~ o~ b>u~ u>o~ n+ b>n+ :: !!Do not only parallelise. Ask whether the dependency has to exist at all.",
    ], { px: 175, legend: "now|good|chain|question" });

    bars("q-slim-payload", "Size of the answer (KB)", [
        "everything=1274! :: 500 products with 60 fields: 1.3 MB of JSON.",
        "shown_fields=5+ sent_fields=60! :: Five fields are visible, 60 are sent.",
        "everything=1274! 5_fields=41* :: Only these five: 41 KB.",
        "shown_rows=20+ sent_rows=500! :: 20 products are visible, 500 are sent.",
        "everything=1274! 5_fields=41 +_20_rows=1.6+ :: Only the first page: 1.6 KB.",
        "everything=1274! +_20_rows=1.6+ :: !!Let the screen decide what the API sends, not the database table.",
    ], "this step|needed|too much", "");

    rows("q-offset-cursor", "Page 2, after a new entry arrived", {
        offset: ["OFFSET 2", [
            "list: 10* 9* 8 7 6 5 | page_1: 10 9 :: Page 1 shows 10 and 9.",
            "list: 11* 10 9 8 7 6 5 | page_1: 10 9 :: Somebody adds entry 11. Everything moves by one place.",
            "list: 11~ 10~ 9* 8* 7 6 5 | rule: skip_2 :: `OFFSET 2`: skip two, take two.",
            "page_1: 10 9 | page_2: 9! 8 :: Entry 9 appears twice.",
            "page_5000: read_100_000_rows! :: And for late pages the database reads everything before them.",
            "page_2: 9! 8 :: !!An offset counts places, and places move.",
        ]],
        cursor: ["id < 9", [
            "list: 10* 9* 8 7 6 5 | page_1: 10 9 :: Page 1 as before. Remember the last entry: 9.",
            "list: 11* 10 9 8 7 6 5 | cursor: 9 :: Entry 11 arrives. The cursor is still 9.",
            "list: 11 10 9 8* 7* 6 5 | rule: id_<_9 :: Take what comes after 9.",
            "page_1: 10 9 | page_2: 8+ 7+ :: Nothing twice, nothing lost.",
            "page_5000: read_20_rows+ :: With an index the database goes straight there.",
            "page_2: 8+ 7+ :: !!A cursor names an entry, and an entry does not move.",
        ]],
    }, "now|right|wrong");

    grid("wp-abr", "A player on the train", [
        "piece,network,buffer,quality; 1,4 Mbit/s,0 s*,480p :: The start: the buffer is empty. Begin low, then something is visible quickly.",
        "piece,network,buffer,quality; 1,4 Mbit/s,0 s,480p; 2,8 Mbit/s*,8 s+,1080p+ :: Good network, buffer full enough: 80% of 8 are 6.4 Mbit/s. 1080p fits.",
        "piece,network,buffer,quality; 2,8 Mbit/s,8 s+,1080p+; 3,8 Mbit/s,14 s+,1080p+ :: It stays like this, and the buffer grows.",
        "piece,network,buffer,quality; 3,8 Mbit/s,14 s+,1080p+; 4,2 Mbit/s!,10 s+,480p* :: A tunnel: 2 Mbit/s. Only 480p fits. The buffer bridges the change.",
        "piece,network,buffer,quality; 4,2 Mbit/s!,10 s+,480p; 5,2 Mbit/s!,3 s!,480p* :: The buffer is nearly empty: safety first.",
        "piece,network,buffer,quality; 1,4,0,480p; 2,8,8,1080p+; 3,8,14,1080p+; 4,2!,10,480p; 5,2!,3!,480p :: !!Small pieces make the change possible. A blurred minute is better than a pause.",
    ], "decision|good|bad");

    bars("q-quality-knee", "Visible gain per extra KB", [
        "40_to_50=2.1+ :: From quality 40 to 50: 10 KB more, and 21 points fewer people see flaws.",
        "40_to_50=2.1+ 50_to_60=0.5+ :: To 60: 14 KB more, 7 points. Still worth it.",
        "40_to_50=2.1+ 50_to_60=0.5+ 60_to_70=0.05! :: To 70: 22 KB for one point.",
        "40_to_50=2.1+ 50_to_60=0.5+ 60_to_70=0.05! 70_to_80=0.01! :: To 80: 44 KB for nothing.",
        "quality_60=52+ quality_90=210! :: 52 KB against 210 KB. Nobody sees the difference.",
        "40_to_50=2.1+ 50_to_60=0.5+ 60_to_70=0.05! :: !!Every curve has a knee. Stop there.",
    ], "now|worth it|wasted", "");

    bars("q-decode-memory", "120 photos (MB)", [
        "files=9.6+ :: The files look harmless: 120 x 80 KB.",
        "files=9.6+ one_photo_decoded=24* :: One photo has 3000 x 2000 pixels. In memory: 24 MB.",
        "files=9.6+ 120_decoded=2880! :: All 120: 2.9 GB. No phone can do that.",
        "360_px,_one=0.35+ :: At the size that is needed: 0.35 MB.",
        "360_px,_all=41+ 120_decoded=2880! :: All of them: 41 MB.",
        "360_px,_all=41+ 120_decoded=2880! :: !!Compression helps the network. Only fewer pixels help the memory.",
    ], "calculating|good|too much", " MB");

    time("wp-slow-device", "The same page on two devices", [
        "laptop: load=0-400* | phone: load=0-1500* :: The same page. The laptop on Wi-Fi, the phone in a train.",
        "laptop: load=0-400+ JS=400-700* | phone: load=0-1500* :: The laptop is already running the JavaScript.",
        "laptop: load=0-400+ JS=400-700+ ready=700-5200+ | phone: load=0-1500+ JS=1500-3300* :: The phone needs six times as long for the same code.",
        "laptop: ready=700-5200+ | phone: load=0-1500+ JS=1500-3300! data=3300-3900* render=3900-4900! :: Then the data, then rendering.",
        "laptop: ready=700-5200+ | phone: load=0-1500! JS=1500-3300! data=3300-3900! render=3900-4900! ready=4900-5200+ :: 0.7 s against 4.9 s.",
        "phone,_HTML_first: HTML=0-900+ readable=900-5200+ :: With HTML from the server the phone has something to read after 0.9 s, even if the JavaScript never comes.",
        "laptop: ready=700-5200+ | phone,_HTML_first: HTML=0-900+ readable=900-5200+ :: !!Build for the slow device. The fast one will be fine anyway.",
    ], "running|good|slow");

    bars("q-js-budget", "From 5000 ms backwards", [
        "goal=5000* :: The goal: usable after 5 seconds.",
        "goal=5000 connection=600* :: DNS, TCP, TLS and the request: 4 x 150 ms.",
        "goal=5000 connection=600 HTML,_CSS,_font=425* :: 85 KB at 0.2 KB per ms.",
        "goal=5000 rest=3975+ :: 3975 ms are left for JavaScript.",
        "loading_1_KB=5 running_1_KB=2* :: Each KB costs 5 ms to load and 2 ms to run.",
        "budget_KB=567+ :: 3975 / 7 = 567 KB, if there were no images and no foreign scripts.",
        "goal=5000 budget_KB=567+ :: !!A budget is no matter of taste. It follows from the goal and the device.",
    ], "subtract|left", "");

    time("q-backoff", "The network is gone for 3 seconds", {
        wild: ["at once, again and again", [
            "network: gone=0-3! :: The network disappears.",
            "network: gone=0-3! | attempts: 10_per_second=0-3! :: The app tries again every 100 ms: 30 attempts for nothing.",
            "network: gone=0-3! back=3-5+ | attempts: 10_per_second=0-3! wave=3-3.6! :: It comes back, and all visitors rush in at the same moment.",
            "server: overloaded=3-5! | attempts: 10_per_second=0-3! wave=3-3.6! :: The server falls over.",
            "server: overloaded=3-5! :: !!Impatience makes a small failure large.",
        ]],
        calm: ["growing pauses", [
            "network: gone=0-3! | attempts: 1=0-0.1* :: Attempt 1 fails. Wait 0.5 s.",
            "network: gone=0-3! | attempts: =0-0.1! 2=0.6-0.7* :: Attempt 2. Wait 1 s.",
            "network: gone=0-3! | attempts: =0-0.1! =0.6-0.7! 3=1.7-1.8* :: Attempt 3. Wait 2 s, a little shifted by chance.",
            "network: gone=0-3! back=3-5+ | attempts: =0-0.1! =0.6-0.7! =1.7-1.8! 4=3.8-3.9+ :: Attempt 4 succeeds.",
            "order: same_key_each_time=0-3.9+ :: Perhaps an earlier attempt did arrive. Because of the same key there is still only one order.",
            "network: gone=0-3! back=3-5+ | attempts: =0-0.1! =0.6-0.7! =1.7-1.8! 4=3.8-3.9+ :: !!Four calm attempts instead of thirty. Limit, pause, chance, key.",
        ]],
    }, "now|works|fails", " s");

    flow("wp-budget-nets", "Three nets for one change", "c:Change@0,0.8 s:Size_check@1.3,0.8 l:Lighthouse@2.65,0.8 p:Production@4,0.8 f:Field_alarm@5.35,0.8", "c>s s>l l>p p>f", [
        "c* s l p f c=new_library :: Somebody adds a library.",
        "c+ c>s* s* l p f s=131_KB_>_120 :: Net 1: the size is exact and known after seconds.",
        "c! c>s s! l p f s=build_fails :: 11 KB too many. The build stops, and the discussion happens **now**.",
        "c* c>s* s+ s>l* l* p f c=loaded_on_demand s=ok :: The library is loaded on demand. Net 2: Lighthouse, median of five runs.",
        "c+ s+ l+ l>p* p* f l=ok :: Good enough. The release goes out.",
        "c+ s+ l+ p+ p>f* f* f=p75_+20% :: Net 3: real visitors in one country are 20% slower. No test had this case.",
        "c+ s+ l+ p? p>f f! f=ALARM p=switched_off_again :: Three hours in a row above normal: somebody looks, and the feature is switched off.",
        "c+ s+ l+ p+ f+ :: !!The first net is quick and coarse, the last one slow and true. Together little gets through.",
    ], { px: 150, legend: "checking|ok|stopped" });

    rows("q-flaky-check", "The same page, checked again and again", {
        single: ["one run", [
            "limit: 2500 | run: 2390+ :: Real value about 2420 ms. First build: green.",
            "limit: 2500 | run: 2390+ 2530! :: Second build, nothing changed: red.",
            "limit: 2500 | run: 2390+ 2530! 2450+ 2310+ 2560! :: Green, green, red.",
            "team: \"just_restart_it\"! :: After a week nobody takes the check seriously.",
            "red_for_no_reason: 29%! :: !!A value close to the limit plus noise is a coin toss.",
        ]],
        median: ["median against main", [
            "main: 9_runs* | branch: 9_runs* :: Measure both on the same machine.",
            "main: median_2415 | branch: median_2440* | difference: 25+ :: The question is no longer \"below 2500?\" but \"slower than before?\".",
            "main: median_2420 | branch: median_2730* | difference: 310! :: A real slowdown of 300 ms is found in 99% of the cases.",
            "main: median_2420 | branch: median_2510? | difference: 90? :: Small ones can slip through. Size budget and field data catch them.",
            "false_alarms: 6%+ | found_at_300_ms: 99%+ :: !!Compare with main, and give the noise some room.",
        ]],
    }, "measuring|green|red|uncertain");

    bars("q-alarm", "p75 LCP, hour by hour (ms)", [
        "h0=2100 h1=2150 h2=2080 :: Three normal hours. The normal value is about 2100.",
        "h2=2080 h3=2900? :: Hour 3: a spike. Watch it, but do not wake anybody.",
        "h3=2900? h4=2120+ h5=2110+ :: Everything normal again. It was chance.",
        "h4=2120+ h5=2110+ h6=2600? :: Hour 6: again above the limit of +15%.",
        "h5=2110+ h6=2600? h7=2650? h8=2700! :: The third hour in a row: this is a step and not a spike. Alarm!",
        "h6=2600! h7=2650! h8=2700! h9=2720! h10=2690! :: It stays up. Which release was at hour 6?",
        "h3=2900? h8=2700! :: !!One spike is weather, a step has a reason. Wait for three in a row.",
    ], "now|normal|alarm|watch", "");

    flow("wp-experiment", "What are 200 ms worth?", "v:Visitors@0,1 c:Chance@1.35,1 a:Normal@2.8,0.2 b:+200_ms@2.8,1.8 r:Compare@4.3,1", "v>c c>a c>b a>r b>r", [
        "v* c a b r v=400_000 :: You want to know what speed is worth, before you invest months.",
        "v+ v>c* c* a b r c=by_visit_ID :: Chance divides the visitors. Not the device, not the country.",
        "v+ c+ c>a* c>b* a* b* r :: Both groups are equal on average, in everything.",
        "v+ c+ a+ b* b=waits_200_ms_more r :: One group gets the page 200 ms later. That is the only difference.",
        "v+ c+ a+ a>r* b+ b>r* r* a=2.40% b=2.31% :: After two full weeks: compare the orders.",
        "v+ c+ a+ b! r+ r=0.095_points a=2.40% b=2.31% :: 0.095 points. With 24 million visits a year that is 22 800 orders.",
        "v+ c+ a+ b+ r+ :: !!Now you know the price of 100 ms, and you can calculate every project.",
    ], { px: 165, legend: "now|done|slower" });

    bars("q-confounder", "Buy rate (%)", [
        "fast_visits=2.6+ slow_visits=1.4! :: Fast visits buy nearly twice as often. A strong argument?",
        "desktop,_fast=3* desktop,_slow=3* :: Look at desktop alone: no difference.",
        "phone,_fast=1* phone,_slow=1* :: Phones alone: no difference either.",
        "desktop_among_fast=80* desktop_among_slow=20* :: The reason: 80% of the fast visits come from a desktop.",
        "desktop=3+ phone=1! :: And desktop visitors buy more often, for many reasons.",
        "fast_visits=2.6 slow_visits=1.4 :: !!The device makes a visit fast **and** leads to more orders. Only an experiment separates the two.",
    ], "looking|higher|lower", "%");

    bars("q-z-test", "Difference compared with noise", [
        "normal=4800 slower=4610* :: 200 000 visits each. The difference: 190 orders.",
        "difference=190* noise=96 :: Two equal groups would also differ, typically by about 96 orders.",
        "z_x_100=198+ needed_x_100=196 :: 190 / 96 = 1.98. The limit is 1.96: just convincing.",
        "small_test:_difference=19* small_test:_noise=30! :: With 20 000 visits: a difference of 19 and noise of 30.",
        "small:_z_x_100=63! needed_x_100=196 :: 0.63: nobody can say anything.",
        "z_x_100=198+ small:_z_x_100=63! :: !!The same rates, two different answers. The number of visits decides.",
    ], "calculating|convincing|noise", "");

    time("wp-case-timeline", "The product page after each step", [
        "LCP: TTFB=0-1400 load_delay=1400-4100! photo=4100-5100 =5100-5200 | ^LCP=5200 :: Start: 5.2 s. The largest avoidable part is the load delay.",
        "LCP: TTFB=0-1400 =1400-1700* photo=1700-2700 =2700-2800 | ^LCP=2800 :: Step 1: the photo stands in the HTML. Minus 2.4 s, without making anything smaller.",
        "LCP: TTFB=0-1400! =1400-1450+ photo=1450-2450 =2450-2550 | ^LCP=2550 :: Step 2: tag manager with `async`, vendor.js with `defer`.",
        "LCP: TTFB=0-1400! =1400-1450+ =1450-1700* =1700-1800 | ^LCP=1800 :: Step 3: AVIF in the right size. 250 instead of 1000 ms.",
        "LCP: TTFB=0-500* =500-550+ =550-800+ =800-900+ | ^LCP=900 :: Step 4: HTML from the CDN and parallel queries. 500 instead of 1400 ms for the first byte.",
        "field: before=0-5200! | now: after=0-1900+ | ^goal=2500 :: In the field: 1.9 s at p75. Not as good as the lab, but clearly green.",
        "before: INP_480=0-480! | after: INP_140=0-140+ | CLS_x_1000: 0.31=1000-1310! 0.03=2000-2030+ :: INP and CLS followed, with their own causes and cures.",
        "field: before=0-5200! | now: after=0-1900+ :: !!Four steps, no new framework. The order came from the picture.",
    ], "changed|good|largest part");

    bars("q-order-matters", "Saved time, added up over four periods", [
        "image_first=750* html_first=2400* :: Period 1: one team starts with the image, the other one with the HTML.",
        "image_first=1750* html_first=5700* :: Period 2: the savings of the first step go on, the second one is added.",
        "image_first=3650* html_first=9750* :: Period 3.",
        "image_first=7950* html_first=14050* :: Period 4: now both have done all four steps.",
        "today:_image_first=4300 today:_html_first=4300 :: From here on both pages are equally fast.",
        "image_first=7950! html_first=14050+ :: !!The same end result, but nearly twice as much for the visitors. Large steps first.",
    ], "adding|better|worse", "");

    bars("q-regression", "What has changed in three months? (ms)", [
        "LCP_then=1900+ LCP_now=2800! :: 900 ms slower, and no large change in sight.",
        "JavaScript=5+ :: The bundle: 1 KB more. It has a budget, so it did not grow.",
        "JavaScript=5+ tags=90* :: Three more foreign scripts.",
        "JavaScript=5+ tags=90 hit_rate=284! :: The hit rate fell from 91% to 62%. More visitors wait for the origin.",
        "JavaScript=5+ tags=90 hit_rate=284! HTML_size=290! :: The HTML has more than doubled.",
        "HTML_size=290! hit_rate=284! tags=90 JavaScript=5+ :: !!What had a guard stayed the same. What had none has moved.",
    ], "checking|fine|cause", " ms");

    flow("wp-problem-types", "The questions in their order", "a:TTFB@0,0 b:FCP@1.25,0 c:LCP@2.5,0 d:INP@3.75,0 e:CLS@5,0 x:distance_or_work?@0,1.2 y:what_blocks?@1.25,1.2 z:found_when?@2.5,1.2 w:which_part?@3.75,1.2 v:what_is_above?@5,1.2", "a>b b>c c>d d>e a>x b>y c>z d>w e>v", [
        "a* b c d e x y z w v :: Start on the left, because every late step suffers from the earlier ones.",
        "a! a>x* x* b c d e y z w v :: TTFB bad? Then ask: is it the distance or the work?",
        "a+ a>b* b! b>y* y* c d e x z w v :: TTFB good, FCP bad: what blocks the first paint?",
        "a+ b+ a>b+ b>c* c! c>z* z* d e x y w v :: FCP good, LCP bad: when did the browser learn about the main image?",
        "a+ b+ c+ a>b+ b>c+ c>d* d! d>w* w* e x y z v :: Loading good, INP bad: which of the three parts is long?",
        "a+ b+ c+ d+ a>b+ b>c+ c>d+ d>e* e! e>v* v* x y z w :: Only CLS bad: what appeared above the thing that moved?",
        "a+ b+ c+ d+ e+ a>b+ b>c+ c>d+ d>e+ x y z w v :: Everything good? Then look at p95, and at what grows over time.",
        "a+ b+ c+ d+ e+ :: !!One question per metric, from left to right. That is the whole method.",
    ], { px: 150, legend: "asking|good|bad" });

    bars("q-dashboard", "After 3 hours, compared with a reload (factor)", [
        "INP=6.7! :: INP: 90 ms after a reload, 600 ms after three hours. Something grows. What?",
        "DOM_nodes=1.02+ :: The page itself? No, the number of elements is the same.",
        "DOM_nodes=1.02+ memory=6.8* :: The memory? Almost seven times as much.",
        "DOM_nodes=1.02+ memory=6.8 listeners=27.5! :: Listeners: from 340 to 9340. Found.",
        "per_live_update=3* :: Three new listeners with every live update, and none is ever removed.",
        "after_the_fix:_listeners=1+ after_the_fix:_INP=1+ :: One `AbortController` per update cleans them up.",
        "listeners=27.5! after_the_fix:_listeners=1+ :: !!\"Slow after hours\" means: count things twice and compare.",
    ], "checking|normal|grows", "x");

    flow("q-news-design", "A news page for 50 million readers", "r:Readers@0,1 e:CDN_edge@1.4,1 o:Origin@2.9,1 c:Editors@4.4,1 k:Comments@1.4,2.2 a:Ads@0,2.2", "r>e e>o c>o o>e r>k r>a", [
        "r* e o c k a r=same_for_everybody :: The most important fact: the article is the same for everybody.",
        "r+ r>e* e* o c k a e=s-maxage=30 :: So it lies as finished HTML at the CDN.",
        "r+ r>e+ e+ e>o* o* c k a o=1_request_per_article :: Peak: a million readers, but the edge collapses the requests to the origin.",
        "r+ r>e+ e+ o+ c* c>o* o>e* c=correction e=purge_article_42 k a :: An editor corrects something. A purge by tag brings it to everybody within seconds.",
        "r+ r>e+ e+ o! e>o e=old_copy c k a :: The origin fails? `stale-if-error`: the readers get the old copy and notice nothing.",
        "r+ r>e+ e+ o+ c+ r>k* k* r>a* a* k=island a=reserved_slots :: Comments as an island, advertising in reserved places and after the text.",
        "r+ e+ o+ c+ k+ a+ :: !!Each decision follows from one fact. Say the fact first, then the decision, then its price.",
    ], { px: 165, legend: "now|good|failure" });

    rows("wp-pictures", "Which picture fits this sentence?", [
        "heard: \"the_image_comes_late\"* | draw: staircase+ | ask: who_named_the_file? :: Loading: one bar per file, with arrows.",
        "heard: \"LCP_is_4_s\"* | draw: line_of_four_parts+ | ask: which_part_is_waste? :: Metrics: one line without gaps.",
        "heard: \"nothing_happens_when_I_click\"* | draw: single_lane+ | ask: what_is_in_front_of_me? :: Main thread: blocks on one track.",
        "heard: \"it_stutters\"* | draw: assembly_line+ | ask: where_does_the_change_enter? :: Rendering: style, layout, paint, composite.",
        "heard: \"still_the_old_version\"* | draw: warehouses+ | ask: which_copy_is_this? :: Caches: a chain with key and lifetime.",
        "heard: \"slow_after_an_hour\"* | draw: balloons+ | ask: who_holds_the_string? :: Memory: objects and references.",
        "heard: \"only_some_people\"* | draw: long_tail+ | ask: what_do_they_have_in_common? :: Statistics: a histogram.",
        "heard: a_sentence* | draw: a_picture+ | ask: its_question :: !!The sentence chooses the picture, and the picture brings the right question.",
    ], "heard|draw");

    time("q-single-lane", "A click during task A", {
        now: ["await fetchedData (microtask)", [
            "lane: task_A=0-120* :: Task A is running.",
            "lane: task_A=0-120* | click: waits=30-120? :: The click arrives at 30 ms. It has to wait.",
            "lane: task_A=0-120+ handler=120-160* | click: waits=30-160? :: At 120 ms the handler starts.",
            "lane: task_A=0-120+ handler=120-160+ microtask=160-220! | click: waits=30-220! :: The code after `await` is a microtask. It runs **before** the paint.",
            "lane: task_A=0-120+ handler=120-160+ microtask=160-220! =220-245* | click: 215_ms=30-245! :: Layout and paint. INP = 245 - 30 = 215 ms.",
            "lane: task_A=0-120+ handler=120-160+ microtask=160-220! =220-245+ | click: 215_ms=30-245! :: !!Draw every block, also those that hide behind an `await`.",
        ]],
        pause: ["real pause in between", [
            "lane: task_A=0-120+ handler=120-160* | click: waits=30-160? :: The same start.",
            "lane: task_A=0-120+ handler=120-160+ =160-185* | click: 155_ms=30-185+ :: After the handler `scheduler.yield()`: the browser paints first.",
            "lane: task_A=0-120+ handler=120-160+ =160-185+ rest=185-245* | click: 155_ms=30-185+ :: The remaining 60 ms follow afterwards.",
            "lane: task_A=0-120+ handler=120-160+ =160-185+ rest=185-245+ | click: 155_ms=30-185+ :: !!155 instead of 215 ms. The next step would be task A.",
        ]],
    }, "now|done|delays the paint|waiting");

    bars("wp-less-later-faster", "One feature, three questions (KB in the first load)", [
        "first_load=600! :: 600 KB of JavaScript. In which order do you go on?",
        "first_load=430* removed=170~ :: First **less**: an old library and two unused tools are removed.",
        "first_load=190* later=240 removed=170~ :: Then **later**: editor and charts come on demand.",
        "first_load=150* later=240 removed=170~ :: Then **faster**: better compression, modern syntax.",
        "other_way_round=480! :: Whoever starts with compression works on code that will be thrown away.",
        "first_load=150+ later=240 removed=170~ :: !!Less, later, faster. In this order every step makes the next one smaller.",
    ], "this step|result|too much", " KB");

    rows("wp-final-map", "The whole course in one picture", [
        "measure: field* lab* | network: later~ | browser: later~ | keep: later~ :: Find out what is slow, for whom, and why (topics 1 to 5, 32 to 38).",
        "measure: field+ lab+ | network: CDN* cache* HTTP* :: Shorten the way: fewer round trips, copies near the visitor (8, 12, 17 to 24).",
        "measure: field+ lab+ | network: CDN+ cache+ HTTP+ | load: images* fonts* CSS* JS* :: Send less and in the right order (6 to 11, 39, 44).",
        "network: CDN+ cache+ HTTP+ | load: images+ fonts+ CSS+ JS+ | browser: main_thread* layout* memory* :: Give the main thread air to breathe (13 to 15, 25 to 31).",
        "load: images+ fonts+ CSS+ JS+ | browser: main_thread+ layout+ memory+ | app: rendering* data* tags* :: Decide on the architecture page by page (40 to 45).",
        "browser: main_thread+ layout+ memory+ | app: rendering+ data+ tags+ | keep: budget* alarm* test* :: Protect the result and prove its value (46 to 48).",
        "measure: again* | network: ok+ | load: ok+ | browser: ok+ | app: ok+ | keep: ok+ :: And then from the beginning, with the next page.",
        "method: measure+ find_the_largest_avoidable_part+ change_one_thing+ measure_again+ :: !!Four steps. Everything else in this course is a detail of one of them.",
    ], "now|done");

});
