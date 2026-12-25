/* ==========================================================================
   TechToday - DSA All Course Animations
   Each widget runs the real algorithm once and records a frame per step.
   Loaded before dsa-study.js, which supplies the render helpers and player.
   ========================================================================== */

window.DSA_VIZ_PLUGINS = window.DSA_VIZ_PLUGINS || [];

window.DSA_VIZ_PLUGINS.push((api) => {
    const { VIZ, esc, svgHTML, nodeHTML, edgeHTML, boxHTML, capHTML, arrowHTML } = api;

    /* Marks are single letters: a active, c compared/frontier, d done, o out,
       w window, m dim. Each renderer maps them to its own state classes. */
    const map = (table) => (marks) =>
        Object.fromEntries(Object.entries(marks || {}).filter(([, v]) => v).map(([k, v]) => [k, table[v] || ""]));
    const cellMarks = map({ a: "is-active", c: "is-cmp", d: "is-done", o: "is-out", w: "is-window", m: "is-dim" });
    const barMarks = map({ a: "is-act", c: "is-cmp", d: "is-done", o: "is-out", w: "is-aux" });
    const gridMarks = map({ a: "is-act", c: "is-cmp", d: "is-done", w: "is-cmp", h: "is-head", o: "is-empty", m: "is-empty" });
    const chipMarks = map({ a: "is-act", c: "is-cmp", d: "is-done", o: "is-out", w: "is-cmp", m: "is-ghost" });
    const NODE = { a: "n-act", c: "n-cmp", d: "n-done", o: "n-out", w: "n-cmp" };
    const EDGE = { a: "e-act", c: "e-act", d: "e-done" };
    const LEGEND = { a: ["lg-act", "current"], c: ["lg-cmp", "considered"], d: ["lg-done", "settled"], o: ["lg-out", "ruled out"] };

    /* mark every index from i to j inclusive, with later marks winning */
    const range = (i, j, mark, more = {}) => {
        const out = {};
        for (let k = i; k <= j; k += 1) out[k] = mark;
        return { ...out, ...more };
    };
    const cells = (arr, marks, tags = {}) => api.cellsHTML(Array.from(arr), cellMarks(marks), tags);
    const bars = (arr, marks) => api.barsHTML(arr, barMarks(marks));
    /* rows: 2D array; labels = [rowLabels, colLabels] adds header cells */
    const grid = (rows, marks, labels) => {
        if (!labels) return api.dataGridHTML(rows, gridMarks(marks));
        const [rl, cl] = labels;
        const full = [["", ...cl], ...rows.map((r, i) => [rl[i], ...r])];
        const m = {};
        Object.entries(marks || {}).forEach(([k, v]) => {
            const [r, c] = k.split(",").map(Number);
            m[`${r + 1},${c + 1}`] = v;
        });
        cl.forEach((_, c) => (m[`0,${c + 1}`] = "h"));
        rl.forEach((_, r) => (m[`${r + 1},0`] = "h"));
        return api.dataGridHTML(full, gridMarks(m));
    };
    const chips = (items, marks) => api.chipsHTML(Array.from(items, String), chipMarks(marks));
    const kv = (entries, marks) =>
        chips((entries instanceof Map ? [...entries] : Array.isArray(entries) ? entries : Object.entries(entries)).map(([k, v]) => `${k}: ${v}`), marks);
    const row = (label, inner) => api.rowHTML(label, inner);
    const panes = (list) =>
        api.panesHTML(list.map(([title, items, marks = {}, stack = false]) => {
            const cls = chipMarks(marks);
            return { title, stack, items: Array.from(items, (t, i) => ({ text: String(t), cls: cls[i] })) };
        }));

    /* binary tree from a level-order array with null gaps; marks keyed by index */
    const tree = (arr, marks = {}, subs = {}, W = 560) => {
        const depth = Math.floor(Math.log2(arr.length)) + 1;
        const at = (i) => {
            const d = Math.floor(Math.log2(i + 1));
            return [((i + 1 - 2 ** d + 0.5) * W) / 2 ** d, 30 + d * 66];
        };
        let edges = "";
        let nodes = "";
        const r = depth > 4 ? 15 : 19;
        arr.forEach((v, i) => {
            if (v === null || v === undefined) return;
            const [x, y] = at(i);
            if (i) edges += edgeHTML(...at((i - 1) >> 1), x, y, marks[i] === "d" ? "e-done" : "e-idle");
            nodes += nodeHTML(x, y, v, NODE[marks[i]] || "n-idle", r, subs[i] ?? "");
        });
        return svgHTML(W, 30 + (depth - 1) * 66 + 44, edges + nodes);
    };
    /* n-ary tree: node = { t: label, s: mark, sub, c: [children] } */
    const ntree = (root, W = 640, gap = 62, r = 19) => {
        const leaves = (n) => (n.c && n.c.length ? n.c.reduce((s, x) => s + leaves(x), 0) : 1);
        const total = leaves(root);
        let next = 0;
        let deepest = 0;
        const place = (n, d) => {
            deepest = Math.max(deepest, d);
            const kids = (n.c || []).map((k) => place(k, d + 1));
            const x = kids.length ? (kids[0].x + kids[kids.length - 1].x) / 2 : ((next++ + 0.5) * W) / total;
            return { n, x, y: 28 + d * gap, kids };
        };
        const top = place(root, 0);
        let edges = "";
        let nodes = "";
        const draw = (p) => {
            p.kids.forEach((k) => {
                edges += edgeHTML(p.x, p.y, k.x, k.y, EDGE[k.n.s] || "e-idle");
                draw(k);
            });
            nodes += nodeHTML(p.x, p.y, p.n.t, NODE[p.n.s] || "n-idle", r, p.n.sub ?? "");
        };
        draw(top);
        return svgHTML(W, 28 + deepest * gap + 42, edges + nodes);
    };
    /* g = { at: {A: [x, y]}, edges: [["A","B",w]], directed, w, h } ; edge marks keyed "A-B" */
    const graph = (g, marks = {}, edgeMarks = {}, subs = {}) => {
        let body = "";
        g.edges.forEach(([a, b, w]) => {
            const [x1, y1] = g.at[a];
            const [x2, y2] = g.at[b];
            const st = EDGE[edgeMarks[`${a}-${b}`] || (!g.directed && edgeMarks[`${b}-${a}`])] || "e-idle";
            if (g.directed) {
                const len = Math.hypot(x2 - x1, y2 - y1);
                const ux = ((x2 - x1) / len) * 21;
                const uy = ((y2 - y1) / len) * 21;
                body += arrowHTML(x1 + ux, y1 + uy, x2 - ux, y2 - uy, st);
            } else body += edgeHTML(x1, y1, x2, y2, st);
            if (w !== undefined) {
                const mx = x1 + (x2 - x1) * 0.45;
                const my = y1 + (y2 - y1) * 0.45;
                body += `<circle cx="${mx}" cy="${my}" r="11" fill="#11151a"/>`;
                body += `<text x="${mx}" y="${my}" class="n-sub" dominant-baseline="central">${esc(w)}</text>`;
            }
        });
        Object.entries(g.at).forEach(([id, [x, y]]) => {
            body += nodeHTML(x, y, id, NODE[marks[id]] || "n-idle", 19, subs[id] ?? "");
        });
        return svgHTML(g.w || 560, g.h || 260, body);
    };
    /* linked list; arrows[i] describes link i -> i+1: "" forward, "r" reversed, "x" cut, "b" both ways */
    const list = (vals, marks = {}, tags = {}, arrows = {}) => {
        const step = 84;
        const W = Math.max(vals.length * step + 40, 200);
        let body = "";
        vals.forEach((v, i) => {
            const x = 12 + i * step;
            body += boxHTML(x, 34, 48, 36, v, NODE[marks[i]] || "n-idle");
            if (tags[i]) body += capHTML(x + 24, 20, tags[i]);
            if (i < vals.length - 1) {
                const k = arrows[i] || "";
                if (k === "r") body += arrowHTML(x + step - 2, 52, x + 50, 52, "e-done");
                else if (k === "b") body += arrowHTML(x + 50, 46, x + step - 2, 46) + arrowHTML(x + step - 2, 59, x + 50, 59);
                else if (k !== "x") body += arrowHTML(x + 50, 52, x + step - 2, 52);
            }
        });
        return svgHTML(W, 84, body);
    };
    /* intervals [[start, end, label?]] on a shared axis 0..max; line = sweep position */
    const spans = (ivs, marks = {}, max = 10, line = null) => {
        const k = 500 / max;
        let body = "";
        ivs.forEach(([s, e, label], i) => {
            body += boxHTML(30 + s * k, 10 + i * 34, Math.max((e - s) * k, 6), 24, label ?? `${s}-${e}`, NODE[marks[i]] || "n-idle");
        });
        const y = 16 + ivs.length * 34;
        body += edgeHTML(30, y, 530, y);
        for (let t = 0; t <= max; t += Math.ceil(max / 10)) body += capHTML(30 + t * k, y + 16, t);
        if (line !== null) body += edgeHTML(30 + line * k, 4, 30 + line * k, y, "e-act");
        return svgHTML(560, y + 26, body);
    };

    /* notes: `code`, **bold**, and a leading "!" marks the conclusion */
    const fmt = (s) => {
        const text = esc(s.replace(/^!/, "")).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
        return s[0] === "!" ? `<b>Conclusion.</b> ${text}` : text;
    };
    const record = (run) => {
        const frames = [];
        run((...parts) => {
            const note = fmt(parts.pop());
            frames.push({ stage: parts.length > 1 ? api.stackHTML(...parts) : parts[0], note });
        });
        return frames;
    };
    const widget = (name, title, spec) => {
        const legend = Object.values(LEGEND);
        VIZ[name] = Array.isArray(spec)
            ? {
                title,
                legend,
                options: spec.map(({ value, label }) => ({ value, label })),
                build: (opt) => record((spec.find((s) => s.value === opt) || spec[0]).run),
            }
            : { title, legend, build: () => record(spec) };
    };

    widget("all-t01-growth", "How work grows as N doubles", (f) => {
        const names = ["log N", "N", "N log N", "N^2"];
        const calc = (n) => [Math.log2(n), n, n * Math.log2(n), n * n].map(Math.round);
        for (const n of [2, 4, 8, 16, 32]) {
            const v = calc(n);
            f(bars(v, { 0: "d", 1: "d", 2: "c", 3: "o" }), row("order", chips(names)), `N = ${n}: about ${v[0]} steps for \`log N\`, ${v[1]} for \`N\`, ${v[2]} for \`N log N\` and ${v[3]} for \`N^2\`.`);
        }
        f(bars(calc(64), { 0: "d", 1: "d", 2: "c", 3: "o" }), row("order", chips(names)), "!Doubling N adds one step to `log N`, doubles `N`, and quadruples `N^2`. The shape of growth decides which solution survives large inputs.");
    });

    widget("all-t01-halving", "Counting inner steps for N = 8", (f) => {
        let total = 0;
        for (let i = 1; i <= 3; i += 1) {
            const seen = [];
            for (let j = 8; j > 0; j = Math.floor(j / 2)) {
                total += 1;
                seen.push(j);
                f(row("j", chips(seen, { [seen.length - 1]: "a" })), row("total", chips([total], { 0: "c" })), `Outer pass \`i = ${i}\`: \`j = ${j}\`, so the total is ${total}.`);
            }
        }
        f(row("one pass", chips([8, 4, 2, 1], { 0: "d", 1: "d", 2: "d", 3: "d" })), row("total", chips(["8 passes x 4 = 32"], { 0: "d" })), "!Every pass costs the same `log2(8) + 1 = 4` steps, so 8 passes cost 32: `O(N log N)`.");
    });

    widget("all-t01-pairing", "Pairing the ends of 1..8", (f) => {
        const a = [1, 2, 3, 4, 5, 6, 7, 8];
        const done = {};
        let sum = 0;
        f(cells(a), row("sum", chips([0])), "Write the numbers in a row. A loop would add them one at a time.");
        for (let i = 0; i < 4; i += 1) {
            sum += 9;
            f(cells(a, { ...done, [i]: "a", [7 - i]: "a" }), row("sum", chips([sum], { 0: "c" })), `Pair the ends: \`${a[i]} + ${a[7 - i]} = 9\`. Running sum ${sum}.`);
            done[i] = "d";
            done[7 - i] = "d";
        }
        f(cells(a, done), row("sum", chips(["8 * 9 / 2 = 36"], { 0: "d" })), "!Four pairs of 9 make 36. The formula replaces `N` additions with three operations.");
    });

    widget("all-t01-amortized", "Copies during nine appends", (f) => {
        let cap = 1, copies = 0;
        const a = [];
        for (let i = 1; i <= 9; i += 1) {
            if (a.length === cap) {
                copies += a.length;
                cap *= 2;
                f(cells([...a, ...Array(cap - a.length).fill("")], range(0, a.length - 1, "o")), row("copies", chips([copies], { 0: "o" })), `Full. Double the capacity to ${cap} and copy ${a.length} element(s). Total copies ${copies}.`);
            }
            a.push(i);
            f(cells([...a, ...Array(cap - a.length).fill("")], { [i - 1]: "a" }), row("copies", chips([copies])), `Append ${i} into a free slot: one write.`);
        }
        f(cells(a, range(0, 8, "d")), row("copies", chips([copies], { 0: "d" })), "!Nine appends caused 15 copies, fewer than `2N = 18`. Expensive steps get rarer as fast as they get bigger, so each append averages `O(1)`.");
    });
});
