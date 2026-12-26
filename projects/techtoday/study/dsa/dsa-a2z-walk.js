/* ==========================================================================
   TechToday - DSA A2Z Course Code Walkthroughs
   Plays recorded runs of the published solutions: the current line on one
   side, the live data on the other. The recordings live in dsa-a2z-steps/ and
   are loaded when a walkthrough is opened for the first time.
   Loaded before dsa-study.js, which supplies the render helpers.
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
            const list = Array.from(items, (t, i) => ({ text: String(t), cls: cls[i] }));
            return { title, stack, items: stack ? list.reverse() : list }; // the top of a stack is drawn on top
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
        const text = esc(s.replace(/^!/, "")).split(/(`[^`]+`)/).map((t) => (t[0] === "`" && t.length > 2 ? `<code>${t.slice(1, -1)}</code>` : t.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"))).join("");
        return s[0] === "!" ? `<b>Conclusion.</b> ${text}` : text;
    };
    const K = { ...api, range, cells, bars, grid, chips, kv, row, panes, tree, ntree, graph, list, fmt };
    const LANG = "tt-dsa-a2z-walk-lang";
    const NAMES = { js: "JavaScript", py: "Python" };
    const store = { get: () => { try { return localStorage.getItem(LANG); } catch { return null; } }, set: (v) => { try { localStorage.setItem(LANG, v); } catch { /* private mode */ } } };

    /* ---- values: null, bool, number and string are plain; {S} set, {M} map, {R} object ---- */
    const plain = (v) => v === null || typeof v !== "object";
    const key = (v) => JSON.stringify(v);
    const eq = (a, b) => key(a) === key(b);
    const objText = (v, h) => {
        const o = h[v.R];
        if (!o) return "object";
        const f = o[1];
        if ("val" in f) return text(f.val, h, 1);
        if ("key" in f) return f.key === null ? "dummy" : text(f.key, h, 1);
        return o[0];
    };
    function text(v, h, d = 0) {
        if (v === null) return "null";
        if (typeof v === "string") return d ? v : v;
        if (typeof v !== "object") return String(v);
        if (Array.isArray(v)) return `[${v.map((x) => text(x, h, d + 1)).join(", ")}]`;
        if (v.S) return `{${v.S.map((x) => text(x, h, d + 1)).join(", ")}}`;
        if (v.M) return `{${v.M.map(([k, x]) => `${text(k, h, 1)}: ${text(x, h, d + 1)}`).join(", ")}}`;
        return v.R ? objText(v, h) : "?";
    }
    const cut = (s, n = 26) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);

    /* marks the entries that differ from the previous step */
    const diff = (now, old) => {
        const m = {};
        if (Array.isArray(old)) now.forEach((x, i) => { if (!eq(x, old[i])) m[i] = "d"; });
        return m;
    };
    /* index variables become labels above the cells they point to */
    const pointers = (name, len, step, rel, v) => {
        const tags = {};
        const marks = {};
        const add = (i, t) => {
            if (!Number.isInteger(i) || i < 0 || i >= len) return;
            tags[i] = tags[i] ? `${tags[i]},${t}` : t;
            marks[i] = "a";
        };
        (rel[name] || []).forEach((k) => add(v[k], k));
        const it = step.it[name];
        if (it !== undefined && !Object.keys(tags).length) add(it, "now");
        return [marks, tags];
    };

    /* linked nodes: rows of boxes that follow `next`; variables label the nodes */
    const drawLists = (h, names) => {
        const all = Object.keys(h).filter((i) => "next" in h[i][1]);
        const into = new Set(all.map((i) => h[i][1].next?.R).filter(Boolean).map(String));
        const seen = new Set();
        const rows = [];
        const walk = (i) => {
            const vals = [], marks = {}, tags = {}, arrows = {};
            let end = "";
            for (let c = i; c && h[c]; c = h[c][1].next?.R) {
                if (seen.has(String(c))) { end = objText({ R: c }, h); break; }
                seen.add(String(c));
                const f = h[c][1];
                const t = names[c];
                if (t) { tags[vals.length] = cut(t.join(","), 13); marks[vals.length] = "a"; }
                const nx = f.next?.R;
                if (nx && h[nx]?.[1].prev?.R === Number(c)) arrows[vals.length] = "b";
                vals.push(cut(objText({ R: c }, h), 7));
                if (vals.length > 14) break;
            }
            if (end) { arrows[vals.length - 1] = ""; tags[vals.length] = "back to"; vals.push(end); marks[vals.length - 1] = "c"; }
            rows.push(K.list(vals, marks, tags, arrows));
        };
        all.filter((i) => !into.has(i)).forEach(walk);
        all.filter((i) => !seen.has(i)).forEach((i) => { if (!seen.has(i)) walk(i); });
        return rows.slice(0, 6).join("");
    };
    /* binary trees: every root that is not a child of another node */
    const drawTrees = (h, names) => {
        const all = Object.keys(h).filter((i) => "left" in h[i][1]);
        const kid = new Set(all.flatMap((i) => [h[i][1].left?.R, h[i][1].right?.R]).filter(Boolean).map(String));
        const roots = all.filter((i) => !kid.has(i));
        return (roots.length ? roots : all.slice(0, 1)).slice(0, 3).map((r) => {
            const seen = new Set();
            let deep = 0;
            const arr = [], marks = {}, subs = {};
            const fill = (i, at, d) => {
                if (!i || !h[i] || seen.has(i) || d > 5) return;
                seen.add(i);
                deep = Math.max(deep, d);
                arr[at] = cut(objText({ R: i }, h), 4);
                if (names[i]) { marks[at] = "a"; subs[at] = cut(names[i].join(","), 12); }
                fill(h[i][1].left?.R, 2 * at + 1, d + 1);
                fill(h[i][1].right?.R, 2 * at + 2, d + 1);
            };
            fill(Number(r), 0, 0);
            return K.tree(Array.from(arr, (x) => x ?? null), marks, subs, deep > 3 ? 640 : 460);
        }).join("");
    };
    /* nodes with a children map or list: tries, B-trees, folders */
    const drawKids = (h, names) => {
        const all = Object.keys(h).filter((i) => "children" in h[i][1]);
        const kids = (i) => { const c = h[i][1].children; return c?.M ? c.M.map(([k, v]) => [k, v?.R]) : (c || []).map((v) => [null, v?.R]); };
        const sub = new Set(all.flatMap((i) => kids(i).map((x) => String(x[1]))));
        const mk = (i, t, d) => { const f = h[i][1]; return { t: t ?? (f.keys ? f.keys.join(" ") : "·"), s: names[i] ? "a" : f.end ? "d" : "", sub: names[i] ? cut(names[i].join(","), 10) : f.passing ? String(f.passing) : "", c: d > 7 ? [] : kids(i).filter((x) => h[x[1]]).map(([k, c]) => mk(c, k, d + 1)) }; };
        return all.filter((i) => !sub.has(i)).slice(0, 2).map((i) => K.ntree(mk(i, null, 0), 420, 54, h[i][1].keys ? 22 : 15)).join("");
    };
    /* adjacency structures become a picture of the graph */
    const GRAPH = /^(graph|neighbours|after|adj|left)$/;
    const adjacency = (name, v) => {
        if (!GRAPH.test(name)) return null;
        const G = v?.M ? v.M.map(([k, x]) => [String(k), x]) : Array.isArray(v) ? v.map((x, i) => [String(i), x]) : null;
        if (!G || G.length < 2 || G.length > 9) return null;
        const ids = new Set(G.map((x) => x[0]));
        const E = [];
        for (const [u, x] of G) {
            const out = x?.M ? x.M.map(([k, w]) => [k, w]) : Array.isArray(x) ? (name === "left" ? x.map((w, i) => [i, w]).filter((p) => p[1]) : x.map((y) => (Array.isArray(y) ? [y[0], y[1]] : [y]))) : null;
            if (!out) return null;
            for (const [t, w] of out) { if (!plain(t) || !ids.has(String(t)) || String(t) === u) return null; E.push([u, String(t), w]); }
        }
        return [[...ids], E];
    };
    const VISIT = /^(seen|visited|inside|state|colour|distance|dist|came_?[fF]rom|finish|finished|order|path|ways|cost)$/;
    const drawGraph = ([ids, E], v, h) => {
        const at = {};
        const n = ids.length;
        ids.forEach((id, i) => { at[id] = [170 + 125 * Math.sin((2 * Math.PI * i) / n), 118 - 88 * Math.cos((2 * Math.PI * i) / n)]; });
        const two = (a, b) => E.some((e) => e[0] === b && e[1] === a);
        const directed = E.some(([a, b]) => !two(a, b));
        const edges = directed ? E : E.filter(([a, b]) => a < b || !two(a, b));
        const marks = {}, subs = {};
        for (const [k, x] of Object.entries(v)) {
            if (VISIT.test(k)) {
                const L = x?.S || (x?.M ? x.M.map((p) => p[0]) : Array.isArray(x) && x.every(plain) && /order|path|finished/.test(k) ? x : []);
                L.forEach((id) => { if (at[id]) marks[id] = "d"; });
                if (/^(dist|distance|colour|state|finish|ways)$/.test(k)) (x?.M || (Array.isArray(x) ? x.map((y, i) => [i, y]) : [])).forEach(([id, y]) => { if (at[id] && plain(y) && y !== null) subs[id] = String(y); });
            }
        }
        for (const [k, x] of Object.entries(v)) if (plain(x) && x !== null && at[x] && /^(u|v|node|start|parent|course|following|city|last|target|s|t|word)$/.test(k)) marks[x] = k === "u" || k === "node" || k === "course" ? "a" : marks[x] === "a" ? "a" : "c";
        return K.graph({ at, edges: edges.map(([a, b, w]) => [a, b, w]), directed, w: 340, h: 240 }, marks, {}, subs);
    };

    const rect = (v) => Array.isArray(v) && v.length > 0 && v.every((r) => (Array.isArray(r) ? r.every(plain) : typeof r === "string") && r.length === v[0].length && r.length > 0);

    /* cells that are read or written close to the running line; all known pairs if there are none */
    const nearby = (rec, name, l) => {
        const pairs = rec.g[name] || [];
        const lines = rec.c.split("\n").slice(Math.max(0, l - 2), l + 2).join("\n");
        const near = pairs.filter((p) => { const [a, b] = p.split(","); return lines.includes(`[${a}][${b}]`); });
        return near.length ? near : pairs;
    };

    /* one step of the recording as HTML */
    const stage = (step, prev, rec) => {
        const { v, h } = step;
        const old = prev && prev.depth === step.depth ? prev.v : {};
        const out = [];
        const small = [];
        const names = {};
        for (const [k, x] of Object.entries(v)) if (x && x.R) (names[x.R] ??= []).push(k.replace(/^(self|this)\./, ""));
        const fields = (x) => h[x.R]?.[1] || {};
        const kinds = { next: false, left: false, children: false };
        Object.values(h).forEach((o) => { for (const k of Object.keys(kinds)) if (k in o[1]) kinds[k] = true; });
        if (kinds.left) out.push(drawTrees(h, names));
        else if (kinds.next) out.push(drawLists(h, names));
        if (kinds.children) out.push(drawKids(h, names));
        const show = (name, x, o, label = name) => {
            const base = name.replace(/^(self|this)\./, "");
            if (x === null || typeof x === "number" || typeof x === "boolean") { small.push([label, x === null ? "null" : String(x), o !== undefined && !eq(x, o)]); return; }
            if (typeof x === "string") {
                if ((rec.r[name] || step.it[name] !== undefined) && x.length > 1 && x.length <= 24) {
                    const [m, t] = pointers(name, x.length, step, rec.r, v);
                    out.push(K.row(esc(label), K.cells(x, m, t)));
                } else small.push([label, x === "" ? '""' : cut(x, 34), o !== undefined && !eq(x, o)]);
                return;
            }
            if (base === "printed") { out.push(`<div class="walk-out"><b>printed so far</b><pre>${esc(x.join("\n"))}</pre></div>`); return; }
            const g = adjacency(base, x);
            if (g) { out.push(drawGraph(g, v, h)); return; }
            if (Array.isArray(x)) {
                if (!x.length) { out.push(K.row(esc(label), K.chips([]))); return; }
                if (rect(x) && x.length <= 12 && x[0].length <= 14 && (rec.g[name] || (x.length > 2 && x[0].length > 3))) {
                    const m = {};
                    if (rect(o)) x.forEach((r, i) => Array.from(r).forEach((c, j) => { if (!eq(c, Array.from(o[i] || [])[j])) m[`${i},${j}`] = "d"; }));
                    nearby(rec, name, step.l).forEach((p) => { const [a, b] = p.split(","); if (Number.isInteger(v[a]) && Number.isInteger(v[b])) m[`${v[a]},${v[b]}`] = "a"; });
                    out.push(K.row(esc(label), K.grid(x.map((r) => Array.from(r, (c) => (c === null ? "" : c === true ? "T" : c === false ? "." : cut(String(c), 6)))), m)));
                    return;
                }
                const [m, t] = pointers(name, x.length, step, rec.r, v);
                const items = x.map((y) => cut(text(y, h, 1), 14));
                const wide = items.reduce((s, y) => s + Math.max(34, y.length * 8 + 10) + 4, 0);
                if (x.every(plain) && x.length <= 30) {
                    const marks = { ...diff(x, o), ...m };
                    if (wide < 540) out.push(K.row(esc(label), K.cells(items, marks, t)));
                    else out.push(K.row(esc(label), K.chips(items.map((y, i) => (t[i] ? `${t[i]}: ${y}` : y)), marks)));
                } else out.push(K.row(esc(label), K.chips(items.map((y, i) => (t[i] ? `${t[i]}: ${y}` : y)), { ...diff(x, o), ...m })));
                return;
            }
            if (x.S) { out.push(K.row(esc(label), K.chips(x.S.map((y) => cut(text(y, h, 1), 18)), Object.fromEntries(x.S.map((y, i) => [i, o?.S && !o.S.some((z) => eq(z, y)) ? "d" : ""]))))); return; }
            if (x.M) { const was = new Map((o?.M || []).map(([a, b]) => [key(a), b])); out.push(K.row(esc(label), K.chips(x.M.map(([a, b]) => `${cut(text(a, h, 1), 12)}: ${cut(text(b, h, 1), 24)}`), Object.fromEntries(x.M.map(([a, b], i) => [i, o?.M && !eq(was.get(key(a)), b) ? "d" : ""]))))); return; }
            if (x.R) {
                const f = fields(x);
                if ("next" in f || "left" in f || "children" in f) return;
                const p = prev?.h[x.R]?.[1] || {};
                Object.entries(f).forEach(([a, b]) => { if (b && !b.X) show(a, b, p[a], `${label}.${a}`); else if (b === null || typeof b !== "object") show(a, b, p[a], `${label}.${a}`); });
            }
        };
        Object.entries(v).forEach(([k, x]) => show(k, x, old[k]));
        if (small.length) out.push(`<div class="walk-vars">${small.map(([k, x, c]) => `<span class="walk-var${c ? " is-new" : ""}"><b>${esc(k)}</b>${esc(x)}</span>`).join("")}</div>`);
        const calls = step.stack.slice(1);
        const top = calls.length > 1 ? `<div class="walk-calls">${calls.slice(-5).map((c, i, a) => `<span class="${i === a.length - 1 ? "is-top" : ""}">${esc(cut(c, 30))}</span>`).join("<i>›</i>")}${calls.length > 5 ? `<small>depth ${calls.length}</small>` : ""}</div>` : "";
        return top + (out.length ? `<div class="vstack">${out.join("")}</div>` : '<p class="walk-empty">Nothing is stored yet.</p>');
    };

    const unpack = (rec) => rec.s.map(([l, st, vars, hp, n, it]) => {
        const v = {};
        for (let i = 0; i < vars.length; i += 2) v[rec.N[vars[i]]] = rec.V[vars[i + 1]];
        const h = {};
        if (hp >= 0) for (const [i, o] of Object.entries(rec.H[hp])) h[i] = rec.V[o];
        return { l, stack: rec.K[st], depth: rec.K[st].join(">"), v, h, n, it: it || {} };
    });

    const loading = {};
    const load = (topic) => (loading[topic] ??= new Promise((res, rej) => {
        if (window.A2Z_STEPS?.[topic]) return res(window.A2Z_STEPS[topic]);
        const s = document.createElement("script");
        s.src = `dsa-a2z-steps/${String(topic).padStart(2, "0")}.js`;
        s.onload = () => res(window.A2Z_STEPS[topic]);
        s.onerror = () => { delete loading[topic]; rej(new Error("not loaded")); };
        document.head.append(s);
        return undefined;
    }));

    const lineHTML = (line, lang) => {
        const L = { py: "python", js: "javascript" }[lang];
        // `highlight` belongs to dsa-study.js, which has run by the time a walkthrough opens
        return typeof highlight === "function" ? highlight(line, L) : esc(line);
    };

    const mount = (root) => {
        const [topic, id] = root.dataset.walk.split("-");
        const concept = VIZ[root.dataset.concept];
        const make = (tag, cls, html = "") => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e; };
        const head = make("div", "viz-head", `<span class="viz-title">${esc(root.dataset.title || "Step through the code")}</span>`);
        const counter = make("span", "viz-step");
        head.append(counter);
        const bar = make("div", "walk-bar");
        const controls = make("div", "viz-controls");
        const button = (label, title, cls = "") => { const b = make("button", `viz-btn ${cls}`.trim(), label); b.type = "button"; b.title = title; controls.append(b); return b; };
        const reset = button("&#x21BA;", "Restart");
        const back = button("&#x2039;", "Previous step");
        const playBtn = button("Play", "Play", "is-primary");
        const fwd = button("&#x203A;", "Next step");
        const scrub = make("input", "viz-scrub");
        Object.assign(scrub, { type: "range", min: "0", value: "0" });
        scrub.setAttribute("aria-label", "Step");
        const speed = make("select", "viz-select", [[2400, "0.5×"], [1200, "1×"], [600, "2×"], [250, "4×"]].map(([v, t]) => `<option value="${v}"${v === 1200 ? " selected" : ""}>${t}</option>`).join(""));
        speed.setAttribute("aria-label", "Speed");
        controls.append(scrub, speed);
        const note = make("div", "viz-note");
        const stageBox = make("div", "viz-stage walk-stage");
        const split = make("div", "viz-split walk-split");
        const view = make("div", "viz-visual-col walk-visual");
        const codeCol = make("div", "viz-code-col walk-code-col");
        const codePanel = make("div", "viz-code-panel walk-code-panel");
        const codeHead = make("div", "viz-code-head");
        const codeLangLabel = make("span", "", "JavaScript");
        codeHead.append(codeLangLabel);
        const code = make("div", "walk-code");
        code.setAttribute("tabindex", "0");
        code.setAttribute("aria-label", "Code");
        codePanel.append(codeHead, code);
        codeCol.append(codePanel);
        split.append(view, codeCol);
        stageBox.append(split);
        const legend = make("div", "viz-legend", '<span class="lg-act">current</span><span class="lg-done">changed or settled</span><span class="lg-cmp">considered</span>');
        root.append(head, bar, controls, note, stageBox, legend);

        let data = null, views = [], cur = null, lang = store.get() || "js", frames = [], index = 0, timer = null, tall = 0;

        const paintCode = (rec) => {
            codeLangLabel.textContent = NAMES[lang] || "Code";
            code.innerHTML = rec ? `<ol>${rec.c.split("\n").map((x) => `<li><span>${lineHTML(x, lang) || " "}</span></li>`).join("")}</ol>` : "";
        };
        const draw = () => {
            const s = frames[index];
            if (!s) return;
            view.innerHTML = s.html ?? stage(s, frames[index - 1], cur.rec);
            note.innerHTML = s.note ?? K.fmt(s.n);
            counter.textContent = `step ${index + 1} / ${frames.length}`;
            scrub.value = String(index);
            back.disabled = index === 0;
            fwd.disabled = index === frames.length - 1;
            tall = Math.max(tall, view.offsetHeight);
            view.style.minHeight = `${Math.min(tall, 620)}px`;
            code.querySelector("li.is-on")?.classList.remove("is-on");
            const li = s.l ? code.querySelectorAll("li")[s.l - 1] : null;
            if (li) {
                li.classList.add("is-on");
                const y = li.offsetTop;
                if (y < code.scrollTop + 24 || y > code.scrollTop + code.clientHeight - 60) code.scrollTop = Math.max(0, y - code.clientHeight / 2);
            }
        };
        const stop = () => { clearInterval(timer); timer = null; playBtn.textContent = "Play"; };
        const play = () => {
            if (timer) { stop(); return; }
            if (index === frames.length - 1) index = 0;
            playBtn.textContent = "Pause";
            timer = setInterval(() => { if (index >= frames.length - 1) { stop(); return; } index += 1; draw(); }, Number(speed.value));
        };
        const go = (i) => { stop(); index = Math.min(frames.length - 1, Math.max(0, i)); draw(); };

        const open = (v) => {
            stop();
            cur = v;
            const runs = data[id][v.a];
            if (!runs[lang]) lang = runs.py ? "py" : "js";
            v.rec = runs[lang];
            head.querySelector(".viz-title").textContent = v.concept === undefined ? root.dataset.title || "Step through the code" : concept.title;
            paintCode(v.rec);
            if (v.concept === undefined) frames = v.rec.steps ??= unpack(v.rec);
            else frames = concept.build(v.concept).map((f) => ({ html: f.stage, note: f.note }));
            index = 0;
            tall = 0;
            view.style.minHeight = "";
            scrub.max = String(frames.length - 1);
            bar.innerHTML = "";
            const group = (items, on, label, pick) => {
                const g = make("div", "walk-tabs");
                g.setAttribute("role", "group");
                g.setAttribute("aria-label", label);
                items.forEach(([t, x]) => { const b = make("button", x === on ? "is-on" : "", esc(t)); b.type = "button"; b.setAttribute("aria-pressed", String(x === on)); b.addEventListener("click", () => pick(x)); g.append(b); });
                bar.append(g);
            };
            if (views.length > 1) group(views.map((x) => [x.t, x]), v, "View", open);
            group(Object.keys(NAMES).filter((l) => runs[l]).map((l) => [NAMES[l], l]), lang, "Language", (l) => { lang = l; store.set(l); open(cur); });
            draw();
        };
        const start = () => load(topic).then((d) => {
            data = d;
            const runs = data[id];
            const many = runs.length > 1;
            views = runs.map((r, a) => ({ t: r.t || "Step through the code", a }));
            if (concept) {
                const opts = concept.options || [{ value: undefined, label: "" }];
                opts.forEach((o, i) => views.push({ t: opts.length > 1 ? `Idea: ${o.label}` : "The idea", a: Math.min(opts.length > 1 ? i : runs.length - 1, runs.length - 1), concept: o.value ?? null }));
            }
            open(views[0]);
        }).catch(() => { note.textContent = "The recording could not be loaded. Check the connection and open the animation again."; });

        reset.addEventListener("click", () => go(0));
        back.addEventListener("click", () => go(index - 1));
        fwd.addEventListener("click", () => go(index + 1));
        playBtn.addEventListener("click", play);
        scrub.addEventListener("input", () => go(Number(scrub.value)));
        speed.addEventListener("change", () => { if (timer) { stop(); play(); } });
        root.addEventListener("keydown", (e) => { if (e.target === scrub || e.target.tagName === "SELECT") return; if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1); } });
        // the body is hidden until the reader opens the animation, so visibility means "opened"
        new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting && !data) start(); else if (!e.isIntersecting && timer) stop(); })).observe(stageBox);
    };

    document.querySelectorAll("[data-walk]").forEach(mount);
});
