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

    widget("all-t02-insert", "Insert 15 at index 1", (f) => {
        const a = [10, 20, 30, 40, ""];
        f(cells(a), "There is one free slot at the end. We want 15 at index 1.");
        for (let i = 4; i > 1; i -= 1) {
            a[i] = a[i - 1];
            f(cells(a, { [i]: "a", [i - 1]: "c" }), `Shift ${a[i]} from index ${i - 1} to index ${i}.`);
        }
        a[1] = 15;
        f(cells(a, { 1: "d" }), "Index 1 is free now, so write 15.");
        f(cells(a, { 1: "d" }), "!Three elements had to move. Inserting at the front would move all `N`, which is why middle inserts cost `O(N)`.");
    });
    widget("all-t02-reverse", "Reverse [1, 2, 3, 4, 5]", (f) => {
        const a = [1, 2, 3, 4, 5];
        const done = {};
        let l = 0, r = 4;
        f(cells(a, {}, { 0: "L", 4: "R" }), "Start with one pointer on each end.");
        while (l < r) {
            f(cells(a, { ...done, [l]: "a", [r]: "a" }, { [l]: "L", [r]: "R" }), `Swap ${a[l]} and ${a[r]}.`);
            [a[l], a[r]] = [a[r], a[l]];
            done[l] = done[r] = "d";
            l += 1;
            r -= 1;
        }
        f(cells(a, done, { [l]: "L=R" }), "The pointers met. The middle element is already in place.");
        f(cells(a, range(0, 4, "d")), "!Two swaps reversed five elements: `O(N)` time and `O(1)` space.");
    });
    widget("all-t02-rotate", "Rotate right by 3", [
        { value: "flip", label: "Three reversals", run: (f) => {
            let a = [1, 2, 3, 4, 5, 6, 7];
            const flip = (l, r) => { a = [...a.slice(0, l), ...a.slice(l, r + 1).reverse(), ...a.slice(r + 1)]; };
            f(cells(a, range(4, 6, "c")), "The last three elements must come to the front.");
            flip(0, 6);
            f(cells(a, range(0, 6, "a")), "Reverse everything. The right elements are in front, but backwards.");
            flip(0, 2);
            f(cells(a, range(0, 2, "d")), "Reverse the first `k = 3`. That part is finished.");
            flip(3, 6);
            f(cells(a, range(0, 6, "d")), "Reverse the remaining four.");
            f(cells(a, range(0, 6, "d")), "!Three reversals rotate the array in `O(N)` time with no second array.");
        } },
        { value: "copy", label: "Copy to a new array", run: (f) => {
            const a = [1, 2, 3, 4, 5, 6, 7];
            const o = Array(7).fill("");
            f(row("in", cells(a)), row("out", cells(o)), "Index `i` goes to `(i + 3) % 7`.");
            a.forEach((v, i) => {
                const j = (i + 3) % 7;
                o[j] = v;
                f(row("in", cells(a, { [i]: "a" })), row("out", cells(o, { [j]: "d" })), `\`(${i} + 3) % 7 = ${j}\`, so ${v} goes to index ${j}.`);
            });
            f(row("in", cells(a)), row("out", cells(o, range(0, 6, "d"))), "!Simple and `O(N)`, but it uses a second array of size `N`.");
        } },
    ]);
    widget("all-t02-subarrays", "All subarrays of [3, 1, 4]", (f) => {
        const a = [3, 1, 4];
        const out = [];
        f(cells(a), row("found", chips([])), "Fix a start, then extend the end one step at a time.");
        for (let s = 0; s < 3; s += 1) for (let e = s; e < 3; e += 1) {
            out.push(`[${a.slice(s, e + 1)}]`);
            f(cells(a, range(s, e, "w", { [e]: "a" }), { [s]: "start" }), row("found", chips(out, { [out.length - 1]: "a" })), `\`start = ${s}\`, \`end = ${e}\`: length \`${e} - ${s} + 1 = ${e - s + 1}\`.`);
        }
        f(cells(a), row("found", chips(out, range(0, 5, "d"))), "!3 + 2 + 1 = 6 subarrays, which matches `N(N + 1) / 2`.");
    });

    widget("all-t03-flat", "A 2 x 3 grid in one row of memory", (f) => {
        const g = [["A", "B", "C"], ["D", "E", "F"]];
        const flat = g.flat();
        f(grid(g), cells(flat), "The grid is stored row by row.");
        for (let i = 0; i < 6; i += 1) {
            const r = Math.floor(i / 3), c = i % 3;
            f(grid(g, { [`${r},${c}`]: "a" }), cells(flat, { [i]: "a" }), `Cell \`(${r}, ${c})\` is at \`${r} * 3 + ${c} = ${i}\`.`);
        }
        f(grid(g), cells(flat, range(0, 5, "d")), "!`r * C + c` turns any cell into one index, and `//` with `%` turns it back.");
    });
    widget("all-t03-sums", "One pass, three kinds of total", (f) => {
        const g = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
        const R = [0, 0, 0], C = [0, 0, 0];
        let d = 0;
        g.forEach((l, r) => l.forEach((v, c) => {
            R[r] += v;
            C[c] += v;
            if (r === c) d += v;
            f(grid(g, { [`${r},${c}`]: "a" }), row("rows", chips(R, { [r]: "c" })), row("columns", chips(C, { [c]: "c" })), row("diagonal", chips([d], r === c ? { 0: "c" } : {})), `Cell \`(${r}, ${c}) = ${v}\` joins row ${r} and column ${c}${r === c ? ", and it is on the diagonal" : ""}.`);
        }));
        f(grid(g, { "0,0": "d", "1,1": "d", "2,2": "d" }), row("rows", chips(R, range(0, 2, "d"))), row("columns", chips(C, range(0, 2, "d"))), row("diagonal", chips([d], { 0: "d" })), "!Nine visits filled all the totals: `O(R * C)`.");
    });
    widget("all-t03-staircase", "Search from the top-right corner", [6, 13].map((t) => ({ value: String(t), label: `target ${t}`, run: (f) => {
        const g = [[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16]];
        const m = {};
        let r = 0, c = 3;
        f(grid(g, { "0,3": "a" }), `Look for ${t}. Start at the top-right corner.`);
        while (r < 3 && c >= 0) {
            const v = g[r][c];
            if (v === t) {
                f(grid(g, { ...m, [`${r},${c}`]: "d" }), `\`${v} == ${t}\`: found.`);
                break;
            }
            const left = v > t;
            f(grid(g, { ...m, [`${r},${c}`]: "a" }), `\`${v} ${left ? ">" : "<"} ${t}\`: ${left ? "discard this column and move left" : "discard this row and move down"}.`);
            if (left) { for (let i = 0; i < 3; i += 1) m[`${i},${c}`] = "m"; c -= 1; } else { for (let j = 0; j < 4; j += 1) m[`${r},${j}`] = "m"; r += 1; }
        }
        f(grid(g, r < 3 && c >= 0 ? { ...m, [`${r},${c}`]: "d" } : m), `!${r < 3 && c >= 0 ? "Found" : "We left the grid, so the target is missing"}. Each comparison removed a row or a column, so at most \`R + C\` steps are needed.`);
    } })));
    widget("all-t03-sparse", "Adding entries into one map", (f) => {
        const list = [[0, 0, 5], [2, 1, 3], [0, 0, -5], [1, 2, 4]];
        const m = new Map();
        f(row("entries", chips(list.map((x) => x.join(",")))), row("map", kv(m)), "Entries from A come first, then those from B.");
        list.forEach(([r, c, v], i) => {
            const k = `(${r},${c})`;
            const had = m.has(k);
            m.set(k, (m.get(k) || 0) + v);
            f(row("entries", chips(list.map((x) => x.join(",")), { [i]: "a" })), row("map", kv(m, { [[...m.keys()].indexOf(k)]: "c" })), had ? `${k} exists: \`5 + (-5) = 0\`.` : `${k} is new, so store ${v}.`);
        });
        m.delete("(0,0)");
        f(row("map", kv(m, { 0: "d", 1: "d" })), "Drop the entry whose value became zero.");
        f(row("map", kv(m, { 0: "d", 1: "d" })), "!Four entries were read. The size of the grid never mattered.");
    });

    widget("all-t04-concat", "Building \"hello\" two ways", [
        { value: "plus", label: "s = s + ch in a loop", run: (f) => {
            let s = "", work = 0;
            f(row("s", chips([])), row("characters copied", chips([0])), "Start with an empty string.");
            for (const ch of "hello") {
                s += ch;
                work += s.length;
                f(row("s", cells(s, range(0, s.length - 1, "o", { [s.length - 1]: "a" }))), row("characters copied", chips([work], { 0: "o" })), `A new string of length ${s.length} is created, and the old characters are copied again.`);
            }
            f(row("s", cells(s, range(0, 4, "d"))), row("characters copied", chips([work], { 0: "o" })), "!`1 + 2 + 3 + 4 + 5 = 15` copies for 5 letters. In general this is `O(N^2)`.");
        } },
        { value: "join", label: "Collect in a list, join once", run: (f) => {
            const p = [];
            f(row("parts", chips([])), "Start with an empty list.");
            for (const ch of "hello") {
                p.push(ch);
                f(row("parts", chips(p, { [p.length - 1]: "a" })), `Append \`${ch}\`. Nothing is copied.`);
            }
            f(row("parts", chips(p)), row("result", chips(["hello"], { 0: "d" })), "!One join copies each letter once: 5 copies, `O(N)`.");
        } },
    ]);
    widget("all-t04-palindrome", "Is \"No, on!\" a palindrome?", (f) => {
        const s = "No, on!";
        const m = {};
        let l = 0, r = s.length - 1;
        f(cells(s, {}, { 0: "L", 6: "R" }), "Compare from both ends and ignore punctuation and spaces.");
        while (l < r) {
            const ok = (c) => /[a-z]/i.test(c);
            if (!ok(s[l])) { m[l] = "m"; f(cells(s, { ...m }, { [l]: "L", [r]: "R" }), "The left pointer is not on a letter, so skip it."); l += 1; } else if (!ok(s[r])) { m[r] = "m"; f(cells(s, { ...m }, { [l]: "L", [r]: "R" }), "The right pointer is not on a letter, so skip it."); r -= 1; } else { m[l] = m[r] = "d"; f(cells(s, { ...m }, { [l]: "L", [r]: "R" }), `\`${s[l].toLowerCase()} == ${s[r].toLowerCase()}\`: the pair matches.`); l += 1; r -= 1; }
        }
        f(cells(s, m), "!Every mirrored pair matched, so it is a palindrome. Each character was read once.");
    });
    widget("all-t04-anagram", "Balance counters for listen and silent", (f) => {
        const a = "listen", b = "silent";
        const bal = {};
        f(row("a", cells(a)), row("b", cells(b)), row("balance", kv(bal)), "Add one for each letter of `a` and subtract one for each letter of `b`.");
        for (let i = 0; i < 6; i += 1) {
            bal[a[i]] = (bal[a[i]] || 0) + 1;
            bal[b[i]] = (bal[b[i]] || 0) - 1;
            f(row("a", cells(a, { [i]: "a" })), row("b", cells(b, { [i]: "c" })), row("balance", kv(bal)), `\`+1\` for ${a[i]} and \`-1\` for ${b[i]}.`);
        }
        f(row("balance", kv(bal, range(0, 5, "d"))), "!Every balance is back to zero, so the strings are anagrams. `O(N)` time with 26 counters.");
    });
    widget("all-t04-compress", "Compress aaabbc", (f) => {
        const s = "aaabbc";
        const out = [];
        let st = 0;
        f(cells(s, {}, { 0: "start" }), row("parts", chips(out)), "The first run starts at index 0.");
        while (st < s.length) {
            let e = st;
            while (s[e] === s[st]) e += 1;
            f(cells(s, range(st, e - 1, "a"), { [st]: "start" }), row("parts", chips(out)), `The run of \`${s[st]}\` has length \`${e} - ${st} = ${e - st}\`.`);
            out.push(s[st] + (e - st > 1 ? e - st : ""));
            f(cells(s, range(0, e - 1, "d")), row("parts", chips(out, { [out.length - 1]: "c" })), `Add \`${out[out.length - 1]}\` and start the next run at index ${e}.`);
            st = e;
        }
        f(cells(s, range(0, 5, "d")), row("result", chips([out.join("")], { 0: "d" })), "!The answer is `a3b2c`. Both pointers only moved forward, so this is `O(N)`.");
    });
});
