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
                f(cells([...a, ...Array(cap - a.length).fill("")], range(0, a.length - 1, "o")), row("copies", chips([copies], { 0: "c" })), `Full. Double the capacity to ${cap} and copy ${a.length} element(s). Total copies ${copies}.`);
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

    widget("all-t05-insert", "Insert 9 after node 1", (f) => {
        f(list([1, 2, 3], {}, { 0: "head" }), "Three nodes. We want 9 between 1 and 2.");
        f(list([1, 2, 3], { 0: "a" }, { 0: "prev" }), "Stop at the node **before** the gap. No other node can reach the gap.");
        f(list([1, 9, 2, 3], { 0: "a", 1: "c" }, { 0: "prev", 1: "new" }, { 0: "x" }), "First point the new node at 2, so the rest of the list stays reachable.");
        f(list([1, 9, 2, 3], { 0: "a", 1: "d" }, { 0: "prev", 1: "new" }), "Then point node 1 at the new node.");
        f(list([1, 9, 2, 3], range(0, 3, "d"), { 0: "head" }), "!Two link changes and nothing moved: `O(1)` once you hold the previous node.");
    });
    widget("all-t05-reverse", "Reverse 1 -> 2 -> 3 -> 4", (f) => {
        const v = [1, 2, 3, 4];
        const ar = {};
        f(list(v, {}, { 0: "cur" }), "`prev` is nothing and `cur` is the head.");
        for (let i = 0; i < 4; i += 1) {
            const m = range(0, i - 1, "d");
            f(list(v, { ...m, [i]: "a", ...(i < 3 ? { [i + 1]: "c" } : {}) }, { [i]: "cur", ...(i ? { [i - 1]: "prev" } : {}), ...(i < 3 ? { [i + 1]: "next" } : {}) }, { ...ar }), i < 3 ? `Save node ${v[i + 1]} as \`next\`.` : "There is no next node.");
            if (i) ar[i - 1] = "r";
            if (i < 3) ar[i] = "x";
            f(list(v, { ...m, [i]: "d" }, { [i]: "prev", ...(i < 3 ? { [i + 1]: "cur" } : {}) }, { ...ar }), `Point node ${v[i]} back at ${i ? `node ${v[i - 1]}` : "nothing"} and step forward.`);
        }
        f(list(v, range(0, 3, "d"), { 3: "head" }, { ...ar }), "!`prev` stopped on node 4, which is the new head. One pass, three pointers.");
    });
    widget("all-t05-merge", "Merge two sorted lists", (f) => {
        const a = [1, 3, 5], b = [2, 3, 8];
        const out = [];
        let i = 0, j = 0;
        const st = () => [row("a", chips(a, { ...range(0, i - 1, "m"), [i]: "a" })), row("b", chips(b, { ...range(0, j - 1, "m"), [j]: "a" }))];
        f(...st(), row("merged", chips(out)), "Compare the two front nodes.");
        while (i < 3 && j < 3) {
            const s = st();
            const t = a[i] <= b[j];
            const x = a[i], y = b[j];
            out.push(t ? a[i++] : b[j++]);
            f(...s, row("merged", chips(out, { [out.length - 1]: "d" })), `\`${x} ${t ? "<=" : ">"} ${y}\`: attach ${out[out.length - 1]} from ${t ? "a" : "b"}.`);
        }
        out.push(...a.slice(i), ...b.slice(j));
        f(row("merged", list(out, { [out.length - 1]: "d" })), "List a is empty, so attach the rest of b in one step.");
        f(list(out, range(0, 5, "d")), "!Every node was attached once: `O(N + M)` time and no new nodes.");
    });
    widget("all-t05-partition", "Partition around x = 3", (f) => {
        const v = [1, 4, 3, 2, 5, 2];
        const s = [], l = [];
        f(list(v), row("small", chips(s)), row("large", chips(l)), "Deal each node into one of two chains.");
        v.forEach((x, i) => {
            (x < 3 ? s : l).push(x);
            f(list(v, { ...range(0, i - 1, "w"), [i]: "a" }), row("small", chips(s, x < 3 ? { [s.length - 1]: "d" } : {})), row("large", chips(l, x < 3 ? {} : { [l.length - 1]: "c" })), `${x} is ${x < 3 ? "smaller than 3, so it joins **small**" : "3 or more, so it joins **large**"}.`);
        });
        f(list([...s, ...l], { ...range(0, 2, "d"), ...range(3, 5, "c") }), "Link the end of small to the start of large.");
        f(list([...s, ...l], range(0, 5, "d")), "!One pass, and the order inside each part is unchanged.");
    });
    widget("all-t05-rotate", "Rotate right by 2", (f) => {
        const v = [1, 2, 3, 4, 5];
        f(list(v, {}, { 0: "head", 4: "tail" }), "Walk to the tail and count: the length is 5.");
        f(list(v, { 0: "c", 4: "c" }, { 0: "head", 4: "tail" }), "Link the tail back to the head. The list is now a ring.");
        [0, 1, 2].forEach((i) => f(list(v, { [i]: "a" }, { [i]: "tail" }), `Step ${i + 1} of \`5 - 2 = 3\` around the ring.`));
        f(list(v, { 2: "a", 3: "d" }, { 2: "new tail", 3: "new head" }, { 2: "x" }), "Cut the ring after node 3.");
        f(list([4, 5, 1, 2, 3], range(0, 4, "d"), { 0: "head" }), "!Rotation is only a new starting point on the same ring: `O(N)` time, `O(1)` space.");
    });

    widget("all-t06-basics", "Push and pop", (f) => {
        const s = [];
        f(panes([["stack", s, {}, true]]), "The stack is empty.");
        for (const op of ["a", "b", "c", 0, "d", 0, 0]) {
            if (op) {
                s.push(op);
                f(panes([["stack", s, { [s.length - 1]: "a" }, true]]), `Push ${op}. It becomes the top.`);
            } else {
                const x = s.pop();
                f(panes([["stack", s, s.length ? { [s.length - 1]: "c" } : {}, true]]), `Pop returns ${x}, the most recent item.`);
            }
        }
        f(panes([["stack", s, { 0: "d" }, true]]), "!Items left in the order c, d, b. The last one in is always the first one out, and `a` has waited the longest.");
    });
    widget("all-t06-brackets", "Checking brackets", ["{[()]}", "([)]"].map((s) => ({ value: s, label: s, run: (f) => {
        const p = { ")": "(", "]": "[", "}": "{" };
        const st = [], m = {};
        f(cells(s), panes([["stack", st, {}, true]]), "Read the string from left to right.");
        for (let i = 0; i < s.length; i += 1) {
            const c = s[i];
            if (!p[c]) {
                st.push(c);
                m[i] = "c";
                f(cells(s, { ...m, [i]: "a" }), panes([["stack", st, { [st.length - 1]: "a" }, true]]), `\`${c}\` opens, so push it.`);
            } else {
                const t = st.pop();
                const ok = t === p[c];
                m[i] = ok ? "d" : "o";
                f(cells(s, { ...m }), panes([["stack", st, {}, true]]), `\`${c}\` needs \`${p[c]}\`, and the top was \`${t}\`: ${ok ? "a match" : "a mismatch, so stop"}.`);
                if (!ok) return f(cells(s, m), "!Not valid. The most recent opener was not the partner of this closer.");
            }
        }
        return f(cells(s, range(0, s.length - 1, "d")), panes([["stack", st, {}, true]]), "!The stack is empty at the end, so the string is valid.");
    } })));
    widget("all-t06-linked", "The head is the top", (f) => {
        const L = [];
        f("<div></div>", "The list is empty.");
        [1, 2, 3].forEach((x) => {
            L.unshift(x);
            f(list(L, { 0: "a" }, { 0: "top" }), `Push ${x}: the new node points at the old head.`);
        });
        [3, 2].forEach(() => {
            const x = L.shift();
            f(list(L, { 0: "c" }, { 0: "top" }), `Pop returns ${x}, and the head moves to the next node.`);
        });
        f(list(L, { 0: "d" }, { 0: "top" }), "!Only the head is ever touched, so push and pop are `O(1)` with no resizing.");
    });
    widget("all-t06-min", "Each entry remembers the minimum below it", (f) => {
        const s = [];
        const show = (m) => panes([["value / min", s.map(([v, k]) => `${v} / ${k}`), m, true]]);
        f(show({}), "Every entry stores its value and the smallest value so far.");
        [5, 3, 7, 3].forEach((v) => {
            s.push([v, s.length ? Math.min(v, s.at(-1)[1]) : v]);
            f(show({ [s.length - 1]: "a" }), `Push ${v}. The smallest so far is ${s.at(-1)[1]}.`);
        });
        for (let i = 0; i < 3; i += 1) {
            const [v] = s.pop();
            f(show({ [s.length - 1]: "c" }), `Pop ${v}. The minimum is now ${s.at(-1)[1]}, read from the top entry.`);
        }
        f(show({ 0: "d" }), "!No search was needed. The answer for each height of the pile was saved at push time.");
    });

    widget("all-t07-basics", "First in, first out", (f) => {
        const q = [];
        f(row("front", chips(q)), "The line is empty.");
        for (const op of ["A", "B", "C", 0, "D", 0]) {
            if (op) {
                q.push(op);
                f(row("front", chips(q, { [q.length - 1]: "a" })), `${op} joins at the back.`);
            } else {
                const x = q.shift();
                f(row("front", chips(q, { 0: "c" })), `${x} leaves from the front, because it waited longest.`);
            }
        }
        f(row("front", chips(q, { 0: "d", 1: "d" })), "!Items leave in arrival order. Each operation touches only one end.");
    });
    widget("all-t07-ring", "Circular queue with capacity 4", (f) => {
        const d = ["", "", "", ""];
        let h = 0, n = 0;
        const show = (i, m) => cells(d, { ...Object.fromEntries(Array.from({ length: n }, (_, k) => [(h + k) % 4, "w"])), [i]: m }, { [h]: "head" });
        f(show(-1), "Four empty slots.");
        for (const op of [10, 20, 30, 0, 0, 40, 50, 60]) {
            if (op) {
                const i = (h + n) % 4;
                d[i] = op;
                n += 1;
                f(show(i, "a"), `Enqueue ${op} at \`(${h} + ${n - 1}) % 4 = ${i}\`${h + n - 1 > 3 ? ": it wrapped around" : ""}.`);
            } else {
                const x = d[h];
                d[h] = "";
                h = (h + 1) % 4;
                n -= 1;
                f(show(h, "c"), `Dequeue ${x}. The head moves to index ${h}, and no element shifts.`);
            }
        }
        f(show(-1), `!Size is ${n}, so the ring is full. Freed slots were reused, and every operation was \`O(1)\`.`);
    });
    widget("all-t07-two-stacks", "A queue from two stacks", (f) => {
        const a = [], b = [];
        const s = (x = {}, y = {}) => panes([["inbox", a, x, true], ["outbox", b, y, true]]);
        f(s(), "Push goes to the inbox and pop comes from the outbox.");
        for (const op of [1, 2, 3, 0, 4, 0, 0, 0]) {
            if (op) {
                a.push(op);
                f(s({ [a.length - 1]: "a" }), `Push ${op} to the inbox.`);
            } else {
                if (!b.length) {
                    while (a.length) b.push(a.pop());
                    f(s({}, range(0, b.length - 1, "c")), "The outbox is empty, so pour the inbox into it. The order flips.");
                }
                const x = b.pop();
                f(s({}, b.length ? { [b.length - 1]: "c" } : {}), `Pop returns ${x}, the oldest item.`);
            }
        }
        f(s(), "!Order out: 1, 2, 3, 4. Each item was moved between stacks once, so the cost per operation is `O(1)` amortized.");
    });
    widget("all-t07-recent", "Requests in the last 3000 ms", (f) => {
        const q = [];
        f(row("window", chips(q)), "Keep only the timestamps that still count.");
        for (const t of [1, 100, 3001, 3002, 6500]) {
            q.push(t);
            f(row("window", chips(q, { [q.length - 1]: "a" })), `\`ping(${t})\`: the window starts at \`${t} - 3000 = ${t - 3000}\`.`);
            while (q[0] < t - 3000) {
                const x = q[0];
                f(row("window", chips(q, { 0: "o" })), `${x} is too old, so remove it from the front.`);
                q.shift();
            }
            f(row("window", chips(q, range(0, q.length - 1, "d"))), `Answer: ${q.length}.`);
        }
        f(row("window", chips(q, range(0, q.length - 1, "d"))), "!Every timestamp enters once and leaves once, so the average cost per ping is `O(1)`.");
    });

    widget("all-t08-lookup", "From key to slot", (f) => {
        const slots = Array(7).fill("");
        const hash = (w) => [...w].reduce((s, c) => s + c.charCodeAt(0), 0);
        f(cells(slots), "Seven empty slots. A key's slot is its hash `% 7`.");
        ["cat", "owl", "bee"].forEach((w) => {
            const h = hash(w);
            slots[h % 7] = w;
            f(cells(slots, { [h % 7]: "a" }), `\`hash("${w}") = ${h}\` and \`${h} % 7 = ${h % 7}\`, so store it in slot ${h % 7}.`);
        });
        const i = hash("owl") % 7;
        f(cells(slots, { [i]: "c" }), "Is `owl` here? Compute the same hash and jump to the same slot.");
        f(cells(slots, { [i]: "d" }), "!One calculation and one look, however many keys are stored. That is why look-up is `O(1)` on average.");
    });
    widget("all-t08-two-sum", "Two sum on [3, 11, 2, 7], target 9", (f) => {
        const a = [3, 11, 2, 7];
        const m = new Map();
        f(cells(a), row("index of", kv(m)), "For each value, ask whether its partner has already been seen.");
        for (let i = 0; i < 4; i += 1) {
            const p = 9 - a[i];
            f(cells(a, { [i]: "a" }), row("index of", kv(m)), `Value ${a[i]} needs \`9 - ${a[i]} = ${p}\`. ${m.has(p) ? "It is in the map." : "Not seen yet."}`);
            if (m.has(p)) return f(cells(a, { [i]: "d", [m.get(p)]: "d" }), row("index of", kv(m)), `!The answer is \`[${m.get(p)}, ${i}]\`. One look-up replaced the whole inner loop.`);
            m.set(a[i], i);
            f(cells(a, { [i]: "c" }), row("index of", kv(m, { [m.size - 1]: "c" })), `Store \`${a[i]} -> ${i}\` for later values.`);
        }
        return undefined;
    });
    widget("all-t08-anagrams", "Grouping by sorted letters", (f) => {
        const w = ["eat", "tea", "tan", "ate", "nat", "bat"];
        const g = new Map();
        f(row("words", chips(w)), "Words with the same letters must share a key.");
        w.forEach((x, i) => {
            const k = [...x].sort().join("");
            g.set(k, [...(g.get(k) || []), x]);
            f(row("words", chips(w, { [i]: "a" })), panes([...g].map(([t, v]) => [t, v, t === k ? { [v.length - 1]: "a" } : {}])), `\`${x}\` sorts to \`${k}\`.`);
        });
        f(panes([...g].map(([t, v]) => [t, v, range(0, v.length - 1, "d")])), "!Three keys, three groups. Choosing the right key is the whole solution.");
    });
    widget("all-t08-run", "Longest run in [100, 4, 200, 1, 3, 2]", (f) => {
        const a = [100, 4, 200, 1, 3, 2];
        const s = new Set(a);
        let best = 0;
        f(row("set", chips(a)), "Only a value whose left neighbour is missing can start a run.");
        a.forEach((v, i) => {
            if (s.has(v - 1)) return f(row("set", chips(a, { [i]: "o" })), row("best", chips([best])), `${v - 1} exists, so ${v} is not a start. Skip it.`);
            let n = 1;
            while (s.has(v + n)) n += 1;
            best = Math.max(best, n);
            const m = {};
            a.forEach((x, j) => { if (x >= v && x < v + n) m[j] = "a"; });
            return f(row("set", chips(a, m)), row("best", chips([best], { 0: "c" })), `${v - 1} is missing, so ${v} starts a run of length ${n}.`);
        });
        f(row("set", chips(a, { 1: "d", 3: "d", 4: "d", 5: "d" })), row("best", chips([best], { 0: "d" })), "!The run 1, 2, 3, 4 has length 4. Each value was counted in one run only, so the work is `O(N)`.");
    });

    widget("all-t09-terms", "Reading a tree", (f) => {
        const t = [1, 2, 3, 4, 5, null, 6];
        f(tree(t, { 0: "a" }), "Node 1 is the **root**. It has no parent.");
        f(tree(t, { 1: "c", 2: "c" }), "Nodes 2 and 3 are its children, and siblings of each other.");
        f(tree(t, { 3: "d", 4: "d", 6: "d" }), "Nodes 4, 5 and 6 are **leaves**: they have no children.");
        f(tree(t, { 1: "a", 3: "a", 4: "a" }), "Node 2 with its children is a **subtree**, a tree of its own.");
        f(tree(t, {}, { 0: "depth 0", 1: "depth 1", 2: "depth 1", 3: "depth 2", 4: "depth 2", 6: "depth 2" }), "Depth counts the steps down from the root.");
        f(tree(t, range(0, 6, "d")), "!Six nodes and five edges, with height 3. Every subtree is again a tree, which is why recursion fits so well.");
    });
    widget("all-t09-measure", "Heights travel upward", (f) => {
        const t = [1, 2, 3, 4, 5];
        const m = {}, s = {}, h = {};
        f(tree(t), "Each node waits for both children before it answers.");
        [3, 4, 1, 2, 0].forEach((i) => {
            const l = h[2 * i + 1] || 0, r = h[2 * i + 2] || 0;
            h[i] = 1 + Math.max(l, r);
            s[i] = `h=${h[i]}`;
            f(tree(t, { ...m, [i]: "a" }, { ...s }), `Node ${t[i]}: \`1 + max(${l}, ${r}) = ${h[i]}\`.`);
            m[i] = "d";
        });
        f(tree(t, m, s), "!The root answers last, with height 3. Every node was visited once.");
    });
    widget("all-t09-balanced", "Balanced or not?", [["ok", "Balanced tree", [3, 9, 20, null, null, 15, 7]], ["no", "Left-heavy tree", [1, 2, null, 3, null, null, null, 4]]].map(([value, label, t]) => ({ value, label, run: (f) => {
        const m = {}, s = {};
        f(tree(t), "Return the height upward, or -1 when a node is unbalanced.");
        const go = (i) => {
            if (t[i] === null || t[i] === undefined) return 0;
            const l = go(2 * i + 1), r = go(2 * i + 2);
            const bad = l < 0 || r < 0 || Math.abs(l - r) > 1;
            const h = bad ? -1 : 1 + Math.max(l, r);
            m[i] = bad ? "o" : "d";
            s[i] = `${h}`;
            f(tree(t, { ...m, ...(bad ? {} : { [i]: "a" }) }, { ...s }), bad ? (l < 0 || r < 0 ? `Node ${t[i]} received -1, so it passes -1 up.` : `Node ${t[i]}: heights ${l} and ${r} differ by more than 1. Return -1.`) : `Node ${t[i]}: heights ${l} and ${r} are fine. Return ${h}.`);
            return h;
        };
        const h = go(0);
        f(tree(t, m, s), h < 0 ? "!The root returned -1, so the tree is not balanced. One pass was enough." : "!No node failed, so the tree is balanced. One pass was enough.");
    } })));
    widget("all-t09-folder", "Adding up folder sizes", (f) => {
        const mk = (s) => ({ t: "root", s: s.r, sub: s.R, c: [{ t: "a", s: s.a, sub: "10" }, { t: "src", s: s.s, sub: s.S, c: [{ t: "b", s: s.b, sub: "20" }, { t: "lib", s: s.l, sub: s.L, c: [{ t: "c", s: s.c, sub: "5" }] }] }] });
        const s = {};
        const step = (o, n) => { Object.assign(s, o); f(ntree(mk(s), 520), n); };
        step({}, "Files know their size. Folders must ask their children.");
        step({ a: "d" }, "File `a.txt` returns 10.");
        step({ b: "d" }, "File `b.js` returns 20.");
        step({ c: "d" }, "File `c.js` returns 5.");
        step({ l: "d", L: "5" }, "Folder `lib` returns 5.");
        step({ s: "d", S: "25" }, "Folder `src` returns `20 + 5 = 25`.");
        step({ r: "d", R: "35" }, "!Root returns `10 + 25 = 35`. The same rule works for any number of children.");
    });

    widget("all-t10-kinds", "Kinds of graph", (f) => {
        const at = { A: [80, 50], B: [240, 50], C: [80, 170], D: [240, 170] };
        const E = [["A", "B"], ["A", "C"], ["B", "D"], ["C", "D"]];
        const g = (o) => ({ at, w: 320, h: 220, edges: E, ...o });
        f(graph(g({})), "**Undirected**: each edge works in both directions.");
        f(graph(g({ directed: true })), "**Directed**: each edge has one direction. This one has no cycle, so it is a DAG.");
        f(graph(g({ edges: [["A", "B", 4], ["A", "C", 1], ["B", "D", 3], ["C", "D", 7]] })), "**Weighted**: each edge has a cost.");
        f(graph(g({}), { A: "a", D: "a", B: "c", C: "c" }), "**Bipartite**: every edge joins the first colour to the second.");
        f(graph(g({}), {}, {}, { A: "deg 2", B: "deg 2", C: "deg 2", D: "deg 2" }), "!The points stay the same. Direction, weights and cycles decide which algorithm you may use.");
    });
    widget("all-t10-build", "Edges to list and matrix", (f) => {
        const n = 4;
        const L = [[], [], [], []], M = L.map(() => [0, 0, 0, 0]);
        const lab = [["0", "1", "2", "3"], ["0", "1", "2", "3"]];
        const show = (m, a = {}) => [panes(L.map((x, i) => [`vertex ${i}`, x, i in a ? { [x.length - 1]: "a" } : {}])), grid(M, m, lab)];
        f(...show({}), `Start with ${n} empty lists and a grid of zeros.`);
        [[0, 1], [0, 2], [1, 3]].forEach(([u, v]) => {
            L[u].push(v);
            L[v].push(u);
            M[u][v] = M[v][u] = 1;
            f(...show({ [`${u},${v}`]: "a", [`${v},${u}`]: "a" }, { [u]: 1, [v]: 1 }), `Edge ${u}-${v}: add each end to the other's list, and mark two cells.`);
        });
        f(...show({}), "!The list holds 6 entries and the matrix 16 cells. For large sparse graphs that difference decides everything.");
    });
    widget("all-t10-judge", "Who is the judge?", (f) => {
        const g = { at: { 1: [80, 50], 2: [80, 180], 3: [260, 115], 4: [420, 115] }, w: 480, h: 230, directed: true, edges: [["1", "3"], ["2", "3"], ["4", "3"], ["1", "2"]] };
        const s = { 1: 0, 2: 0, 3: 0, 4: 0 };
        const subs = () => Object.fromEntries(Object.entries(s).map(([k, v]) => [k, `score ${v}`]));
        f(graph(g, {}, {}, subs()), "Four people. An arrow means \"trusts\". The judge needs score 3.");
        const done = {};
        g.edges.forEach(([a, b]) => {
            s[a] -= 1;
            s[b] += 1;
            f(graph(g, { [a]: "c", [b]: "a" }, { ...done, [`${a}-${b}`]: "a" }, subs()), `${a} trusts ${b}: ${a} loses a point and ${b} gains one.`);
            done[`${a}-${b}`] = "d";
        });
        f(graph(g, { 3: "d" }, done, subs()), "!Person 3 has score 3: everyone else trusts them and they trust nobody.");
    });
    widget("all-t10-transpose", "Reversing every edge", (f) => {
        const at = { A: [80, 50], B: [280, 50], C: [180, 170] };
        const E = [["A", "B"], ["A", "C"], ["B", "C"]];
        const out = [];
        const two = (m) => graph({ at, w: 360, h: 220, directed: true, edges: [...E.slice(out.length), ...out] }, {}, m);
        f(two({}), "The original graph.");
        E.forEach(([u, v]) => {
            f(two({ [`${u}-${v}`]: "a" }), `Take edge \`${u} -> ${v}\`.`);
            out.push([v, u]);
            f(two({ [`${v}-${u}`]: "d" }), `Store it as \`${v} -> ${u}\`.`);
        });
        f(two({ "B-A": "d", "C-A": "d", "C-B": "d" }), "!Everything reachable **from** C is now everything that could reach C before. Cost `O(V + E)`.");
    });

    widget("all-t11-build", "Building prefix sums", (f) => {
        const a = [3, 1, 4, 1, 5];
        const p = [0];
        f(row("A", cells(a)), row("P", cells(p, { 0: "d" })), "Start with `P[0] = 0`, the sum of nothing.");
        a.forEach((v, i) => {
            p.push(p[i] + v);
            f(row("A", cells(a, { [i]: "a" })), row("P", cells(p, { [i]: "c", [i + 1]: "a" })), `\`P[${i + 1}] = ${p[i]} + ${v} = ${p[i + 1]}\`.`);
        });
        f(row("A", cells(a, range(1, 3, "w"))), row("P", cells(p, { 1: "o", 4: "d" })), "!The sum of `A[1..3]` is `P[4] - P[1] = 9 - 3 = 6`. One subtraction answers any range.");
    });
    widget("all-t11-query", "Three queries on [2, 4, 1, 6, 3]", (f) => {
        const a = [2, 4, 1, 6, 3], p = [0, 2, 6, 7, 13, 16];
        const ans = [];
        f(row("A", cells(a)), row("P", cells(p)), "The prefix array is ready.");
        [[0, 2], [1, 3], [4, 4]].forEach(([l, r]) => {
            f(row("A", cells(a, range(l, r, "w"))), row("P", cells(p)), `Query (${l}, ${r}): sum this window.`);
            ans.push(p[r + 1] - p[l]);
            f(row("A", cells(a, range(l, r, "w"))), row("P", cells(p, { [r + 1]: "d", [l]: "o" })), row("answers", chips(ans)), `\`P[${r + 1}] - P[${l}] = ${p[r + 1]} - ${p[l]} = ${ans.at(-1)}\`.`);
        });
        f(row("answers", chips(ans, range(0, 2, "d"))), "!Each query touched two cells, no matter how wide the range was.");
    });
    widget("all-t11-equilibrium", "Balance point of [1, 7, 3, 6, 5, 6]", (f) => {
        const a = [1, 7, 3, 6, 5, 6];
        let l = 0;
        f(cells(a), row("total", chips([28])), "The total is 28. Carry the left sum as we scan.");
        for (let i = 0; i < 6; i += 1) {
            const r = 28 - l - a[i];
            f(cells(a, { ...range(0, i - 1, "c"), [i]: "a" }), row("left / right", chips([l, r], l === r ? { 0: "d", 1: "d" } : {})), `Index ${i}: left is ${l} and right is \`28 - ${l} - ${a[i]} = ${r}\`.`);
            if (l === r) return f(cells(a, { [i]: "d", ...range(0, i - 1, "w"), ...range(i + 1, 5, "w") }), row("left / right", chips([l, r], { 0: "d", 1: "d" })), `!Both sides are ${l} at index ${i}. Two numbers were enough, with no extra array.`);
            l += a[i];
        }
        return undefined;
    });
    widget("all-t11-count-k", "Subarrays with sum 3 in [1, 2, 3, -3, 3]", (f) => {
        const a = [1, 2, 3, -3, 3];
        const m = new Map([[0, 1]]);
        let p = 0, c = 0;
        f(cells(a), row("seen", kv(m)), row("count", chips([0])), "The empty prefix 0 has been seen once.");
        a.forEach((v, i) => {
            p += v;
            const n = m.get(p - 3) || 0;
            c += n;
            const keys = [...m.keys()];
            f(cells(a, { [i]: "a" }), row("prefix", chips([p])), row("seen", kv(m, n ? { [keys.indexOf(p - 3)]: "d" } : {})), row("count", chips([c], n ? { 0: "d" } : {})), `Prefix is ${p}. Look for \`${p} - 3 = ${p - 3}\`: seen ${n} time(s).`);
            m.set(p, (m.get(p) || 0) + 1);
        });
        f(cells(a), row("seen", kv(m)), row("count", chips([c], { 0: "d" })), `!There are ${c} such subarrays. The map turned "find a matching start" into one look-up.`);
    });

    widget("all-t12-converge", "Discarding pairs, target 10", (f) => {
        const a = [1, 3, 4, 6, 9];
        const m = {};
        let l = 0, r = 4;
        f(cells(a, {}, { 0: "L", 4: "R" }), "There are 10 possible pairs, but we will not check them all.");
        while (l < r) {
            const s = a[l] + a[r];
            f(cells(a, { ...m, [l]: "a", [r]: "a" }, { [l]: "L", [r]: "R" }), `\`${a[l]} + ${a[r]} = ${s}\`: ${s === 10 ? "a match" : s < 10 ? "too small" : "too large"}.`);
            if (s < 10) { m[l] = "o"; f(cells(a, { ...m }, { [l + 1]: "L", [r]: "R" }), `${a[l]} fails even with the largest value left. Discard it.`); l += 1; } else { m[l] = m[r] = "d"; m[s === 10 ? r : r] = s === 10 ? "d" : "o"; if (s !== 10) delete m[l]; r -= 1; if (s === 10) l += 1; }
        }
        f(cells(a, m), "!Pairs 1 + 9 and 4 + 6 were found. Each step removed at least one element, so the scan is linear.");
    });
    widget("all-t12-pair", "Pair with sum 18", (f) => {
        const a = [2, 7, 11, 15];
        const m = {};
        let l = 0, r = 3;
        f(cells(a, {}, { 0: "L", 3: "R" }), "Start at both ends.");
        for (;;) {
            const s = a[l] + a[r];
            f(cells(a, { ...m, [l]: "a", [r]: "a" }, { [l]: "L", [r]: "R" }), `\`${a[l]} + ${a[r]} = ${s}\`.`);
            if (s === 18) break;
            if (s < 18) { m[l] = "o"; l += 1; f(cells(a, { ...m }, { [l]: "L", [r]: "R" }), `Too small: move L to ${a[l]}.`); } else { m[r] = "o"; r -= 1; f(cells(a, { ...m }, { [l]: "L", [r]: "R" }), `Too large: move R to ${a[r]}.`); }
        }
        f(cells(a, { ...m, [l]: "d", [r]: "d" }), `!Found at positions ${l + 1} and ${r + 1}. Three sums were computed instead of six pairs.`);
    });
    widget("all-t12-zeroes", "Moving zeroes to the end", (f) => {
        const a = [0, 1, 0, 3, 12];
        let w = 0;
        f(cells(a, {}, { 0: "write" }), "Everything before `write` is finished.");
        for (let i = 0; i < 5; i += 1) {
            const tag = i === w ? { [i]: "read=write" } : { [i]: "read", [w]: "write" };
            if (!a[i]) { f(cells(a, { ...range(0, w - 1, "d"), [i]: "m" }, tag), "A zero: `read` moves on and `write` waits."); continue; }
            f(cells(a, { ...range(0, w - 1, "d"), [i]: "a", [w]: "c" }, tag), `${a[i]} is not zero, so swap it to index ${w}.`);
            [a[w], a[i]] = [a[i], a[w]];
            w += 1;
            f(cells(a, range(0, w - 1, "d")), `The finished part now has ${w} element(s).`);
        }
        f(cells(a, { ...range(0, 2, "d"), 3: "m", 4: "m" }), "!The order is kept and no second array was used.");
    });
    widget("all-t12-cycle", "Floyd's cycle detection", (f) => {
        const g = { at: { 1: [50, 110], 2: [150, 110], 3: [250, 110], 4: [370, 50], 5: [370, 170] }, w: 440, h: 230, directed: true, edges: [["1", "2"], ["2", "3"], ["3", "4"], ["4", "5"], ["5", "3"]] };
        const nx = { 1: 2, 2: 3, 3: 4, 4: 5, 5: 3 };
        let s = 1, q = 1;
        const show = (n) => f(graph(g, s === q ? { [s]: "d" } : { [s]: "a", [q]: "c" }, {}, s === q ? { [s]: "both" } : { [s]: "slow", [q]: "fast" }), n);
        show("Both pointers start at the head.");
        do { s = nx[s]; q = nx[nx[q]]; show(`Slow moves one step to ${s}. Fast moves two steps to ${q}.${s === q ? " They meet, so a loop exists." : ""}`); } while (s !== q);
        s = 1;
        show("Move slow back to the head. From now on both move one step.");
        while (s !== q) { s = nx[s]; q = nx[q]; show(`Slow is at ${s} and fast is at ${q}.`); }
        f(graph(g, { [s]: "d" }, {}, { [s]: "start" }), `!They meet at node ${s}, the first node of the loop. No visited set was needed.`);
    });
    widget("all-t12-water", "Most water between two lines", (f) => {
        const a = [1, 8, 6, 2, 5, 4, 8, 3, 7];
        let l = 0, r = 8, best = 0;
        const m = {};
        f(bars(a, { 0: "a", 8: "a" }), row("best", chips([0])), "Start with the widest container.");
        while (l < r) {
            const w = (r - l) * Math.min(a[l], a[r]);
            best = Math.max(best, w);
            const left = a[l] < a[r];
            f(bars(a, { ...m, [l]: "a", [r]: "a" }), row("best", chips([best], w === best ? { 0: "c" } : {})), `Width ${r - l} times height ${Math.min(a[l], a[r])} is ${w}. The ${left ? "left" : "right"} line is ${a[l] === a[r] ? "equal, so it may move" : "shorter, so it moves"}.`);
            if (left) { m[l] = "o"; l += 1; } else { m[r] = "o"; r -= 1; }
        }
        f(bars(a, { 1: "d", 8: "d" }), row("best", chips([best], { 0: "d" })), "!The best is `7 * 7 = 49`. Every move discarded a line that could not do better.");
    });

    widget("all-t13-fixed", "One enters, one leaves", (f) => {
        const a = [4, 2, 7, 1, 5];
        f(cells(a), "Window size 3.");
        f(cells(a, range(0, 2, "w")), row("sum", chips([13])), "Add the first three: `4 + 2 + 7 = 13`.");
        f(cells(a, { ...range(1, 2, "w"), 3: "a", 0: "o" }), row("sum", chips([10], { 0: "c" })), "Slide: 1 enters and 4 leaves. `13 + 1 - 4 = 10`.");
        f(cells(a, { ...range(2, 3, "w"), 4: "a", 1: "o" }), row("sum", chips([13], { 0: "c" })), "Slide: 5 enters and 2 leaves. `10 + 5 - 2 = 13`.");
        f(cells(a, range(2, 4, "w")), "!The middle of the window was never added again. Each slide costs two operations, for any window size.");
    });
    widget("all-t13-max-k", "Largest sum of 3 neighbours", (f) => {
        const a = [2, 1, 5, 1, 3, 2];
        let w = 8, best = 8, at = 0;
        f(cells(a, range(0, 2, "w")), row("sum / best", chips([w, best])), "The first window sums to `2 + 1 + 5 = 8`.");
        for (let r = 3; r < 6; r += 1) {
            w += a[r] - a[r - 3];
            const up = w > best;
            if (up) { best = w; at = r - 2; }
            f(cells(a, { ...range(r - 2, r - 1, "w"), [r]: "a", [r - 3]: "o" }), row("sum / best", chips([w, best], up ? { 1: "d" } : {})), `Add ${a[r]} and drop ${a[r - 3]}: the sum is ${w}.${up ? " A new best." : ""}`);
        }
        f(cells(a, range(at, at + 2, "d")), row("best", chips([best], { 0: "d" })), "!The best window is `5 + 1 + 3 = 9`, found in one pass.");
    });
    widget("all-t13-unique", "Longest part of abcabcbb without repeats", (f) => {
        const s = "abcabcbb";
        const S = new Set();
        let l = 0, best = 0;
        f(cells(s), row("inside", chips([])), "The window grows on the right and shrinks on the left.");
        for (let r = 0; r < s.length; r += 1) {
            const from = l;
            while (S.has(s[r])) { S.delete(s[l]); l += 1; }
            S.add(s[r]);
            const up = r - l + 1 > best;
            best = Math.max(best, r - l + 1);
            f(cells(s, { ...range(0, l - 1, "m"), ...range(l, r, "w"), [r]: "a" }, l === r ? { [l]: "L=R" } : { [l]: "L", [r]: "R" }), row("inside", chips(S)), row("best", chips([best], up ? { 0: "d" } : {})), from === l ? `\`${s[r]}\` is new, so the window grows to ${r - l + 1}.` : `\`${s[r]}\` was already inside, so L moves to ${l}.`);
        }
        f(cells(s, range(0, 2, "d")), row("best", chips([best], { 0: "d" })), "!The longest window is `abc`, length 3. Every letter entered once and left at most once.");
    });
    widget("all-t13-shortest", "Shortest subarray with sum at least 7", (f) => {
        const a = [2, 3, 1, 2, 4, 3];
        let l = 0, t = 0, best = 99;
        f(cells(a), "Grow until the sum reaches 7, then shrink.");
        for (let r = 0; r < 6; r += 1) {
            t += a[r];
            f(cells(a, { ...range(0, l - 1, "m"), ...range(l, r, "w"), [r]: "a" }), row("sum", chips([t], t >= 7 ? { 0: "d" } : {})), `Add ${a[r]}: the sum is ${t}${t >= 7 ? ", which is enough" : ""}.`);
            while (t >= 7) {
                best = Math.min(best, r - l + 1);
                t -= a[l];
                f(cells(a, { ...range(0, l - 1, "m"), [l]: "o", ...range(l + 1, r, "w") }), row("sum / best", chips([t, best], { 1: "c" })), `Length ${r - l + 1} works. Drop ${a[l]}: the sum falls to ${t}.`);
                l += 1;
            }
        }
        f(cells(a, { 4: "d", 5: "d" }), row("best", chips([best], { 0: "d" })), "!The shortest is `4 + 3`, length 2. Both edges only moved right, so this is `O(N)`.");
    });

    widget("all-t14-halve", "How fast a range shrinks", (f) => {
        let n = 1000, k = 0;
        const seen = [];
        while (n >= 1) {
            seen.push(n);
            f(row("still possible", chips(seen, { [k]: "a" })), k ? `After ${k} check(s), at most ${n} candidate(s) remain.` : "1000 candidates before the first check.");
            n = Math.floor(n / 2);
            k += 1;
        }
        f(row("still possible", chips(seen, range(0, k - 1, "d"))), `!${k} checks settle 1000 elements. Linear search may need all 1000.`);
    });
    widget("all-t14-search", "Binary search", [23, 9].map((t) => ({ value: `${t}`, label: `target ${t}`, run: (f) => {
        const a = [2, 5, 8, 12, 16, 23, 38];
        let lo = 0, hi = 6;
        const st = (m = {}) => cells(a, { ...range(0, lo - 1, "m"), ...range(hi + 1, 6, "m"), ...m }, lo > hi ? {} : lo === hi ? { [lo]: "lo=hi" } : { [lo]: "lo", [hi]: "hi" });
        f(st(), `Look for ${t} in the whole array.`);
        while (lo <= hi) {
            const mid = (lo + hi) >> 1;
            f(st({ [mid]: "a" }), `\`mid = (${lo} + ${hi}) // 2 = ${mid}\`, value ${a[mid]}.`);
            if (a[mid] === t) return f(st({ [mid]: "d" }), `!Found ${t} at index ${mid}. A linear scan would have needed ${mid + 1} checks.`);
            const r = a[mid] < t;
            if (r) lo = mid + 1; else hi = mid - 1;
            f(st(), `${a[mid]} is too ${r ? "small, so the left part is gone" : "large, so the right part is gone"}.`);
        }
        return f(st(), "!`lo` passed `hi`. The range is empty, so the target is missing.");
    } })));
    widget("all-t14-bounds", "First and last 8", (f) => {
        const a = [5, 7, 7, 8, 8, 10];
        const res = [];
        [8, 9].forEach((t) => {
            let lo = 0, hi = 6;
            f(cells(a, {}, { 0: "lo", 5: "hi →" }), row("found", chips(res)), `Search for the first value \`>= ${t}\`.`);
            while (lo < hi) {
                const m = (lo + hi) >> 1;
                const s = a[m] < t;
                f(cells(a, { ...range(0, lo - 1, "m"), ...range(hi, 5, "c"), [m]: "a" }, { [m]: "mid" }), row("found", chips(res)), `\`${a[m]} ${s ? "<" : ">="} ${t}\`: ${s ? "move past it" : "keep it as a candidate"}.`);
                if (s) lo = m + 1; else hi = m;
            }
            res.push(`>=${t}: index ${lo}`);
            f(cells(a, { [lo]: "d" }), row("found", chips(res, { [res.length - 1]: "d" })), `The first value \`>= ${t}\` is at index ${lo}.`);
        });
        f(cells(a, { 3: "d", 4: "d" }), "!The answer is `[3, 5 - 1] = [3, 4]`. Two searches of `O(log N)`, even if all values were equal.");
    });
    widget("all-t14-sqrt", "Square root of 40, rounded down", (f) => {
        let lo = 0, hi = 40, best = 0;
        f(row("lo / hi / best", chips([lo, hi, best])), "Ask \"is `x * x <= 40`?\" The answer is yes up to some `x`, then always no.");
        while (lo <= hi) {
            const m = (lo + hi) >> 1;
            const ok = m * m <= 40;
            if (ok) { best = m; lo = m + 1; } else hi = m - 1;
            f(row("try", chips([`${m} * ${m} = ${m * m}`], { 0: ok ? "d" : "o" })), row("lo / hi / best", chips([lo, hi, best], { 2: ok ? "d" : "" })), ok ? `${m} fits. Save it and try larger.` : `${m} is too large. Try smaller.`);
        }
        f(row("best", chips([best], { 0: "d" })), "!The answer is 6, because `6 * 6 = 36` fits and `7 * 7 = 49` does not. Binary search needs a yes/no switch, not an array.");
    });

    widget("all-t15-three", "What is finished after each pass?", (f) => {
        const A = [5, 2, 4, 1, 3];
        const b = [...A], s = [...A], n = [...A];
        f(row("bubble", cells(b)), row("selection", cells(s)), row("insertion", cells(n)), "The same input for all three. Green means the sort is sure about that part.");
        for (let p = 1; p < 5; p += 1) {
            for (let i = 0; i < 5 - p; i += 1) if (b[i] > b[i + 1]) [b[i], b[i + 1]] = [b[i + 1], b[i]];
            const k = s.indexOf(Math.min(...s.slice(p - 1)), p - 1);
            [s[p - 1], s[k]] = [s[k], s[p - 1]];
            const v = n.splice(p, 1)[0];
            let j = p;
            while (j > 0 && n[j - 1] > v) j -= 1;
            n.splice(j, 0, v);
            f(row("bubble", cells(b, range(5 - p, 4, "d"))), row("selection", cells(s, range(0, p - 1, "d"))), row("insertion", cells(n, range(0, p, "c"))), `Pass ${p}: bubble fixed the largest ${p}, selection fixed the smallest ${p}, insertion has the first ${p + 1} in order.`);
        }
        f(row("bubble", cells(b, range(0, 4, "d"))), row("selection", cells(s, range(0, 4, "d"))), row("insertion", cells(n, range(0, 4, "d"))), "!Same result, three invariants: largest at the end, smallest at the front, or a sorted part on the left.");
    });
    widget("all-t15-bubble", "Bubble sort on [5, 1, 4, 2, 8]", (f) => {
        const a = [5, 1, 4, 2, 8];
        f(bars(a), "Compare neighbours and swap when the left one is larger.");
        for (let e = 4; e > 0; e -= 1) {
            let sw = false;
            for (let i = 0; i < e; i += 1) {
                const x = a[i] > a[i + 1];
                f(bars(a, { ...range(e + 1, 4, "d"), [i]: x ? "a" : "c", [i + 1]: x ? "a" : "c" }), `\`${a[i]} ${x ? ">" : "<="} ${a[i + 1]}\`: ${x ? "swap" : "leave them"}.`);
                if (x) { [a[i], a[i + 1]] = [a[i + 1], a[i]]; sw = true; }
            }
            if (!sw) { f(bars(a, range(0, 4, "d")), "A whole pass without swaps: the array is sorted, so stop."); break; }
        }
        f(bars(a, range(0, 4, "d")), "!Large values bubble to the end. The early exit saves the remaining passes.");
    });
    widget("all-t15-selection", "Selection sort on [64, 25, 12, 22, 11]", (f) => {
        const a = [64, 25, 12, 22, 11];
        f(bars(a), "Find the smallest remaining value and put it next.");
        for (let i = 0; i < 4; i += 1) {
            let k = i;
            for (let j = i + 1; j < 5; j += 1) if (a[j] < a[k]) k = j;
            f(bars(a, { ...range(0, i - 1, "d"), ...range(i, 4, "c"), [k]: "a" }), `Scan indexes ${i} to 4: the smallest is ${a[k]}.`);
            [a[i], a[k]] = [a[k], a[i]];
            f(bars(a, range(0, i, "d")), k === i ? "It is already in place." : `Swap it to index ${i}.`);
        }
        f(bars(a, range(0, 4, "d")), "!At most `N - 1` swaps, but always `N(N - 1) / 2 = 10` comparisons, even for sorted input.");
    });
    widget("all-t15-insertion", "Insertion sort on [7, 3, 5, 2]", (f) => {
        const a = [7, 3, 5, 2];
        f(cells(a, { 0: "d" }), "A single element is already sorted.");
        for (let i = 1; i < 4; i += 1) {
            const v = a[i];
            let j = i - 1;
            f(cells(a, { ...range(0, i - 1, "d"), [i]: "a" }), `Take ${v} out.`);
            while (j >= 0 && a[j] > v) {
                a[j + 1] = a[j];
                f(cells(a.map((x, k) => (k === j ? "" : x)), { ...range(0, i, "d"), [j + 1]: "c", [j]: "w" }), row("held", chips([v], { 0: "a" })), `${a[j + 1]} is larger than ${v}, so shift it right.`);
                j -= 1;
            }
            a[j + 1] = v;
            f(cells(a, { ...range(0, i, "d"), [j + 1]: "a" }), `Drop ${v} into the gap at index ${j + 1}.`);
        }
        f(cells(a, range(0, 3, "d")), "!Each shift repaired one inversion. Nearly sorted input has few inversions, so it runs close to `O(N)`.");
    });

    widget("all-t16-stack", "Frames for sum(3)", (f) => {
        const s = [];
        const show = (m, n) => f(panes([["call stack", s, m, true]]), n);
        show({}, "`sum(n)` returns `n + sum(n - 1)`, and `sum(0) = 0`.");
        for (let n = 3; n >= 0; n -= 1) {
            s.push(`sum(${n})${n ? ` = ${n} + ?` : " = 0"}`);
            show({ [s.length - 1]: n ? "a" : "d" }, n ? `Call \`sum(${n})\`. It waits for \`sum(${n - 1})\`.` : "`sum(0)` is the base case and answers at once.");
        }
        let v = 0;
        for (let n = 1; n <= 3; n += 1) {
            s.pop();
            s[s.length - 1] = `sum(${n}) = ${n} + ${v} = ${n + v}`;
            v += n;
            show({ [s.length - 1]: "d" }, `\`sum(${n})\` receives its answer and returns ${v}.`);
        }
        show({ 0: "d" }, "!Four frames were open at the deepest point. Depth decides the memory: `O(N)`.");
    });
    widget("all-t16-factorial", "factorial(4)", (f) => {
        const c = (o) => row("frames", chips([4, 3, 2, 1, 0].map((n) => (n in o ? `${n}! = ${o[n]}` : `${n}! = ?`)), Object.fromEntries([4, 3, 2, 1, 0].map((n, i) => [i, n in o ? "d" : ""]))));
        f(c({}), "Each call waits for the one on its right.");
        const o = {};
        let v = 1;
        [0, 1, 2, 3, 4].forEach((n) => {
            const w = v;
            if (n) v *= n;
            o[n] = v;
            f(c(o), n ? `\`${n} * ${w} = ${v}\`.` : "The base case returns 1.");
        });
        f(c(o), "!The multiplications happen while the calls return, from the smallest to the largest.");
    });
    widget("all-t16-fib", "Calls made by fib(5)", [
        { value: "plain", label: "Plain recursion", run: (f) => {
            let calls = 0;
            const cnt = {};
            const mk = (n, p) => ({ t: n, p, c: n < 2 ? [] : [mk(n - 1, `${p}l`), mk(n - 2, `${p}r`)] });
            const T = mk(5, "");
            const on = {};
            const paint = (n) => ({ t: n.t, s: on[n.p], c: n.c.map(paint) });
            f(ntree(paint(T), 700, 52, 15), "The full call tree of `fib(5)`.");
            const go = (n) => {
                calls += 1;
                cnt[n.t] = (cnt[n.t] || 0) + 1;
                on[n.p] = cnt[n.t] > 1 && n.t > 1 ? "o" : "d";
                f(ntree(paint(T), 700, 52, 15), row("calls", chips([calls])), `\`fib(${n.t})\`${cnt[n.t] > 1 ? `: call number ${cnt[n.t]} for the same input` : ": first time"}.`);
                n.c.forEach(go);
            };
            go(T);
            f(ntree(paint(T), 700, 52, 15), row("calls", chips([calls], { 0: "c" })), `!${calls} calls for \`fib(5)\`. Red nodes repeat work that was already done.`);
        } },
        { value: "memo", label: "With memoization", run: (f) => {
            const m = {};
            f(row("memo", kv(m)), "Store each answer once.");
            [[2, 1, 0], [3, 2, 1], [4, 3, 2], [5, 4, 3]].forEach(([n, a, b]) => {
                const g = (k) => (k < 2 ? k : m[k]);
                m[n] = g(a) + g(b);
                f(row("memo", kv(m, { [Object.keys(m).length - 1]: "a" })), `\`fib(${n}) = ${g(a)} + ${g(b)} = ${m[n]}\`. Both parts are known.`);
            });
            f(row("memo", kv(m, range(0, 3, "d"))), "!Four additions instead of 15 calls. The work is now `O(N)`.");
        } },
    ]);
    widget("all-t16-hanoi", "Three disks", (f) => {
        const p = { A: [3, 2, 1], B: [], C: [] };
        const show = (t, n) => f(panes(["A", "B", "C"].map((k) => [`peg ${k}`, p[k].map((d) => "=".repeat(d * 2 + 1)), t === k ? { [p[k].length - 1]: "a" } : {}, true])), n);
        show("", "Move all disks from A to C.");
        let i = 0;
        const go = (n, a, b, c) => {
            if (!n) return;
            go(n - 1, a, c, b);
            p[c].push(p[a].pop());
            i += 1;
            show(c, `Move ${i}: disk ${n} goes ${a} -> ${c}.${n === 3 ? " The largest disk is home." : ""}`);
            go(n - 1, b, a, c);
        };
        go(3, "A", "B", "C");
        show("C", "!`2^3 - 1 = 7` moves. Every tower is the same plan applied to a smaller tower.");
    });

    widget("all-t17-orders", "Four orders on one tree", ["Preorder", "Inorder", "Postorder", "Level order"].map((k, q) => ({ value: `o${q}`, label: k, run: (f) => {
        const t = [1, 2, 3, 4, 5];
        const o = [];
        const go = (i) => { if (i > 4) return; if (q === 0) o.push(i); go(2 * i + 1); if (q === 1) o.push(i); go(2 * i + 2); if (q === 2) o.push(i); };
        if (q < 3) go(0); else o.push(0, 1, 2, 3, 4);
        const m = {}, out = [];
        f(tree(t), row("visited", chips(out)), ["Visit the node, then left, then right.", "Visit left, then the node, then right.", "Visit left, then right, then the node.", "Visit each level from left to right."][q]);
        o.forEach((i, n) => { out.push(t[i]); f(tree(t, { ...m, [i]: "a" }), row("visited", chips(out, { [n]: "a" })), `Visit ${t[i]}.`); m[i] = "d"; });
        f(tree(t, m), row("visited", chips(out, range(0, 4, "d"))), `!${k}: ${out.join(", ")}. ${["Parents always come before their children.", "On a search tree this order is sorted.", "Children always come before their parent.", "Order of distance from the root."][q]}`);
    } })));
    widget("all-t17-inorder", "Inorder with an explicit stack", (f) => {
        const t = [1, 2, 3, 4, 5];
        const st = [], out = [], m = {};
        const show = (i, n) => f(tree(t, i === undefined ? m : { ...m, [i]: "a" }), panes([["stack", st.map((x) => t[x]), {}, true], ["output", out]]), n);
        show(undefined, "Slide left while pushing, then pop, visit and turn right.");
        let i = 0;
        while (i < 5 || st.length) {
            while (i < 5) { st.push(i); m[i] = "c"; show(i, `Push ${t[i]} and go left.`); i = 2 * i + 1; }
            i = st.pop();
            out.push(t[i]);
            m[i] = "d";
            show(undefined, `Pop ${t[i]}, visit it, then go to its right side.`);
            i = 2 * i + 2;
        }
        f(tree(t, m), row("output", chips(out, range(0, 4, "d"))), "!The stack did the job of the call stack: `O(H)` memory and no recursion limit.");
    });
    widget("all-t17-levels", "Level by level", (f) => {
        const t = [3, 9, 20, null, null, 15, 7];
        let q = [0];
        const out = [], m = {};
        f(tree(t), row("queue", chips([3])), "The queue starts with the root.");
        while (q.length) {
            q.forEach((i) => { m[i] = "a"; });
            f(tree(t, m), row("queue", chips(q.map((i) => t[i]))), `This round takes exactly ${q.length} node(s).`);
            out.push(`[${q.map((i) => t[i]).join(", ")}]`);
            const nx = [];
            q.forEach((i) => { m[i] = "d"; [2 * i + 1, 2 * i + 2].forEach((c) => { if (t[c]) nx.push(c); }); });
            f(tree(t, { ...m, ...Object.fromEntries(nx.map((i) => [i, "c"])) }), row("queue", chips(nx.map((i) => t[i]))), row("levels", chips(out)), nx.length ? "Their children now fill the queue." : "No children are left.");
            q = nx;
        }
        f(tree(t, m), row("levels", chips(out, range(0, 2, "d"))), "!Three levels. The right side view is the last value of each: 3, 20, 7.");
    });
    widget("all-t17-graph", "Traversal from A", [["bfs", "BFS with a queue"], ["dfs", "DFS with recursion"]].map(([value, label]) => ({ value, label, run: (f) => {
        const g = { at: { A: [60, 120], B: [180, 45], C: [180, 195], D: [310, 120], E: [440, 120] }, w: 500, h: 240, edges: [["A", "B"], ["A", "C"], ["B", "D"], ["C", "D"], ["D", "E"]] };
        const N = { A: "BC", B: "AD", C: "AD", D: "BCE", E: "D" };
        const m = {}, e = {}, out = [];
        if (value === "bfs") {
            const q = ["A"], seen = new Set("A");
            f(graph(g, { A: "c" }), row("queue", chips(q)), "Put A in the queue and mark it.");
            while (q.length) {
                const u = q.shift();
                out.push(u);
                for (const v of N[u]) if (!seen.has(v)) { seen.add(v); q.push(v); m[v] = "c"; e[`${u}-${v}`] = "d"; }
                f(graph(g, { ...m, [u]: "a" }, e), row("queue", chips(q)), row("order", chips(out)), `Take ${u} and add its new neighbours.`);
                m[u] = "d";
            }
        } else {
            f(graph(g), row("order", chips(out)), "Go to the first unvisited neighbour, again and again.");
            const go = (u, from) => {
                out.push(u);
                if (from) e[`${from}-${u}`] = "d";
                f(graph(g, { ...m, [u]: "a" }, e), row("order", chips(out)), `Visit ${u}.`);
                m[u] = "c";
                for (const v of N[u]) if (!out.includes(v)) go(v, u);
                m[u] = "d";
                f(graph(g, m, e), row("order", chips(out)), `${u} has no unvisited neighbour left, so go back.`);
            };
            go("A");
        }
        f(graph(g, m, e), row("order", chips(out, range(0, 4, "d"))), value === "bfs" ? "!BFS visits by distance: A, then B and C, then D, then E." : "!DFS reached D through B before it looked at C.");
    } })));

    widget("all-t18-choose", "Which structure fits?", (f) => {
        const t = ["array", "hash map", "stack", "queue", "tree", "graph"];
        f(row("tools", chips(t)), "Read the need first, then pick the tool.");
        [["Give me element 500.", 0, "An index is one calculation."], ["Have I seen this name before?", 1, "Look-up by key in `O(1)`."], ["Undo the last action.", 2, "The most recent item leaves first."], ["Serve customers in arrival order.", 3, "The oldest item leaves first."], ["Add up sizes of nested folders.", 4, "One parent each and no loops."], ["Fewest flights between two cities.", 5, "Many paths and possible loops."]].forEach(([q, i, w]) => f(row("tools", chips(t, { [i]: "d" })), `${q} Use a **${t[i]}**. ${w}`));
        f(row("tools", chips(t, range(0, 5, "d"))), "!Name the operation that must be fast, and the structure follows from it.");
    });
    widget("all-t18-odd", "Unpaired letters in carerac", (f) => {
        const s = "carerac", o = new Set();
        f(cells(s), row("odd", chips(o)), "Keep the letters that have appeared an odd number of times.");
        [...s].forEach((c, i) => {
            const h = o.delete(c);
            if (!h) o.add(c);
            f(cells(s, { ...range(0, i - 1, "m"), [i]: "a" }), row("odd", chips(o)), h ? `\`${c}\` now has a partner, so remove it.` : `\`${c}\` has no partner yet, so add it.`);
        });
        f(cells(s), row("odd", chips(o, { 0: "d" })), "!Only one letter is unpaired. It can sit in the middle, so a palindrome is possible.");
    });
    widget("all-t18-three-sum", "Triplets that sum to zero", (f) => {
        const a = [-4, -1, -1, 0, 1, 2];
        const out = [];
        f(cells(a), row("found", chips(out)), "The sorted array. Fix one number, then converge on the rest.");
        for (let i = 0; i < 4; i += 1) {
            if (i && a[i] === a[i - 1]) { f(cells(a, { [i]: "o" }), row("found", chips(out)), `${a[i]} was already used as the first number, so skip it.`); continue; }
            let l = i + 1, r = 5;
            while (l < r) {
                const t = a[i] + a[l] + a[r];
                if (!t) out.push(`${a[i]}, ${a[l]}, ${a[r]}`);
                f(cells(a, { [i]: "a", [l]: t ? "c" : "d", [r]: t ? "c" : "d" }, { [i]: "fixed", [l]: "L", [r]: "R" }), row("found", chips(out)), `\`${a[i]} + ${a[l]} + ${a[r]} = ${t}\`: ${t ? (t < 0 ? "too small, move L" : "too large, move R") : "a triplet"}.`);
                if (!t) while (l < r && a[l] === a[l + 1]) l += 1;
                if (t <= 0) l += 1; else r -= 1;
            }
        }
        f(cells(a), row("found", chips(out, { 0: "d", 1: "d" })), "!Two triplets in `O(N^2)`. Sorting made two pointers and duplicate skipping possible.");
    });
    widget("all-t18-maze", "BFS through a maze", (f) => {
        const z = [[0, 0, 1], [1, 0, 0], [1, 1, 0]];
        const d = z.map((r) => r.map((x) => (x ? "#" : "")));
        const m = {};
        let q = [[0, 0]], s = 0;
        d[0][0] = 0;
        f(grid(d, { "0,0": "a" }), "Numbers show the distance from the start. `#` is a wall.");
        while (q.length) {
            const nx = [];
            q.forEach(([r, c]) => { m[`${r},${c}`] = "d"; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([x, y]) => { if (d[r + x]?.[c + y] === "") { d[r + x][c + y] = s + 1; nx.push([r + x, c + y]); } }); });
            s += 1;
            if (!nx.length) break;
            f(grid(d, { ...m, ...Object.fromEntries(nx.map((p) => [p.join(","), "a"])) }), `All cells at distance ${s} are reached together.`);
            q = nx;
        }
        f(grid(d, { ...m, "2,2": "a" }), "!The exit is reached at distance 4. BFS explores by distance, so the first arrival is the shortest.");
    });

    widget("all-t19-dll", "Removing B from a doubly linked list", (f) => {
        const b = { 0: "b", 1: "b", 2: "b", 3: "b" };
        f(list(["H", "A", "B", "C", "T"], {}, { 0: "dummy", 4: "dummy" }, b), "Every node knows both neighbours.");
        f(list(["H", "A", "B", "C", "T"], { 2: "a" }, { 2: "remove" }, b), "We hold only node B. That is enough.");
        f(list(["H", "A", "B", "C", "T"], { 1: "c", 2: "a", 3: "c" }, { 1: "B.prev", 3: "B.next" }, b), "B tells us its two neighbours.");
        f(list(["H", "A", "C", "T"], { 1: "d", 2: "d" }, {}, { 0: "b", 1: "", 2: "b" }), "`A.next = C`. The forward direction is repaired.");
        f(list(["H", "A", "C", "T"], { 1: "d", 2: "d" }, {}, b), "`C.prev = A`. The backward direction is repaired.");
        f(list(["H", "A", "C", "T"], range(0, 3, "d"), {}, b), "!Two links changed and nothing was searched: `O(1)`.");
    });
    widget("all-t19-flatten", "Flattening child lists", (f) => {
        const st = [], out = [];
        const nx = { 1: 2, 2: 3, 3: 4, 7: 8 }, ch = { 2: 7, 8: 9 };
        const show = (n) => f(row("flat", list(out.length ? out : [""], { [out.length - 1]: "a" })), panes([["saved for later", st, {}, true]]), n);
        show("Walk the list. A child list comes before the rest of the current list.");
        let u = 1;
        while (u) {
            out.push(u);
            if (ch[u]) {
                if (nx[u]) st.push(nx[u]);
                show(`Node ${u} has a child, so go to ${ch[u]}${nx[u] ? ` and save ${nx[u]}` : ""}.`);
                u = ch[u];
            } else if (nx[u]) { show(`Node ${u}: continue with ${nx[u]}.`); u = nx[u]; } else if (st.length) { show(`Node ${u} ends its list. Return to ${st.at(-1)}.`); u = st.pop(); } else { show(`Node ${u} ends the whole list.`); u = 0; }
        }
        f(list(out, range(0, 6, "d")), "!The order is 1 2 7 8 9 3 4. The stack is only as deep as the nesting.");
    });
    widget("all-t19-random", "Copying random pointers", [
        { value: "weave", label: "Weave the copies in", run: (f) => {
            f(list(["A", "B", "C"], {}, { 0: "", 1: "rnd A", 2: "rnd C" }), "B points at A, and C points at itself. A has no random link.");
            f(list(["A", "A'", "B", "C"], { 1: "a" }), "Place the copy of A directly behind A.");
            f(list(["A", "A'", "B", "B'", "C", "C'"], { 1: "a", 3: "a", 5: "a" }), "Do the same for B and C. A node's copy is always `node.next`.");
            f(list(["A", "A'", "B", "B'", "C", "C'"], { 0: "c", 2: "c", 1: "a", 3: "a" }, { 2: "rnd A", 3: "rnd A'" }), "B's random is A, so the copy B' gets `A.next`, which is A'.");
            f(list(["A", "A'", "B", "B'", "C", "C'"], { 4: "c", 5: "a" }, { 4: "rnd C", 5: "rnd C'" }), "C's random is C, so C' gets C'.");
            f(row("original", list(["A", "B", "C"])), row("copy", list(["A'", "B'", "C'"], range(0, 2, "d"))), "!Pull the two lists apart. No map was needed: `O(1)` extra space.");
        } },
        { value: "map", label: "Hash map", run: (f) => {
            const m = {};
            f(list(["A", "B", "C"], {}, { 1: "rnd A", 2: "rnd C" }), row("map", kv(m)), "First pass: create every copy.");
            ["A", "B", "C"].forEach((x, i) => { m[x] = `${x}'`; f(list(["A", "B", "C"], { [i]: "a" }), row("map", kv(m, { [i]: "a" })), `Create ${x}' and store \`${x} -> ${x}'\`.`); });
            f(list(["A", "B", "C"], { 1: "a" }, { 1: "rnd A" }), row("map", kv(m, { 0: "c", 1: "c" })), "Second pass: B's random is A, so B' points at `map[A] = A'`.");
            f(row("copy", list(["A'", "B'", "C'"], range(0, 2, "d"))), "!Simple and safe, at the price of `O(N)` memory.");
        } },
    ]);
    widget("all-t19-josephus", "Five people, remove every second", (f) => {
        const at = {};
        for (let i = 0; i < 5; i += 1) at[i + 1] = [140 + 85 * Math.sin((i * 2 * Math.PI) / 5), 120 - 85 * Math.cos((i * 2 * Math.PI) / 5)];
        const edges = (p) => p.map((x, i) => [`${x}`, `${p[(i + 1) % p.length]}`]).filter(([a, b]) => a !== b);
        let p = [1, 2, 3, 4, 5], i = 0;
        const m = {};
        const show = (x, n) => f(graph({ at, w: 280, h: 240, directed: true, edges: edges(p) }, { ...m, ...x }), n);
        show({ 1: "a" }, "Start counting at person 1.");
        while (p.length > 1) {
            i = (i + 1) % p.length;
            const x = p[i];
            show({ [x]: "c" }, `Count two people: person ${x} must leave.`);
            p = p.filter((v) => v !== x);
            m[x] = "o";
            i %= p.length;
            if (p.length > 1) show({ [p[i]]: "a" }, `Person ${x} is out. Continue from ${p[i]}.`);
        }
        show({ [p[0]]: "d" }, `!Person ${p[0]} remains. The recurrence \`(f + k) % size\` gives the same answer without a ring.`);
    });

    widget("all-t20-next", "A decreasing stack at work", (f) => {
        const a = [6, 3, 1, 4, 7];
        const st = [];
        f(bars(a), panes([["waiting", st, {}, true]]), "Everyone waits for a taller bar on the right.");
        a.forEach((v, i) => {
            while (st.length && st.at(-1) < v) {
                const x = st.pop();
                f(bars(a, { [i]: "a", [a.indexOf(x)]: "d" }), panes([["waiting", st, {}, true]]), `${v} is taller than ${x}, so ${x} has its answer: ${v}.`);
            }
            st.push(v);
            f(bars(a, { [i]: "a" }), panes([["waiting", st, { [st.length - 1]: "a" }, true]]), `${v} starts waiting. The stack is still decreasing.`);
        });
        f(bars(a, { 4: "c" }), panes([["waiting", st, {}, true]]), "!7 never finds a taller bar, so its answer is -1. Five pushes and four pops in total.");
    });
    widget("all-t20-greater", "Next greater for [4, 5, 2, 10, 8]", (f) => {
        const a = [4, 5, 2, 10, 8], o = Array(5).fill("?"), st = [];
        const s = (m) => [row("A", cells(a, m)), row("answer", cells(o, Object.fromEntries(o.map((x, i) => [i, x === "?" ? "" : "d"])))), row("stack", chips(st.map((i) => `${i}:${a[i]}`)))];
        f(...s({}), "The stack holds `index:value` pairs that still wait.");
        a.forEach((v, i) => {
            const p = [];
            while (st.length && a[st.at(-1)] < v) { const j = st.pop(); o[j] = v; p.push(a[j]); }
            st.push(i);
            f(...s({ [i]: "a" }), p.length ? `${v} answers ${p.join(" and ")}, then waits itself.` : `${v} is not larger than the top, so it waits.`);
        });
        st.forEach((j) => { o[j] = -1; });
        st.length = 0;
        f(...s({}), "!Indexes that are still waiting get -1. The result is `[5, 10, 10, -1, -1]` in `O(N)`.");
    });
    widget("all-t20-histogram", "Largest rectangle in [2, 1, 5, 6, 2, 3]", (f) => {
        const a = [2, 1, 5, 6, 2, 3], st = [];
        let best = 0;
        f(bars(a), row("stack", chips([])), row("best", chips([0])), "Each popped bar is the height of one candidate rectangle.");
        [...a, 0].forEach((h, i) => {
            while (st.length && a[st.at(-1)] >= h) {
                const t = a[st.pop()], l = st.length ? st.at(-1) : -1;
                const area = t * (i - l - 1);
                best = Math.max(best, area);
                f(bars(a, range(l + 1, i - 1, "a", i < 6 ? { [i]: "c" } : {})), row("stack", chips(st.map((j) => a[j]))), row("best", chips([best], area === best ? { 0: "d" } : {})), `Height ${t} reaches from index ${l + 1} to ${i - 1}: \`${t} * ${i - l - 1} = ${area}\`.`);
            }
            st.push(i);
            if (i < 6) f(bars(a, { [i]: "c" }), row("stack", chips(st.map((j) => a[j]))), row("best", chips([best])), `Push ${h}. The stack stays increasing.`);
        });
        f(bars(a, { 2: "d", 3: "d" }), row("best", chips([best], { 0: "d" })), "!The best area is `5 * 2 = 10`. Every bar was pushed and popped once.");
    });
    widget("all-t20-rain", "Water in [4, 2, 0, 3, 2, 5]", (f) => {
        const a = [4, 2, 0, 3, 2, 5];
        let l = 0, r = 5, L = 0, R = 0, w = 0;
        const m = {};
        f(bars(a, { 0: "a", 5: "a" }), row("water", chips([0])), "Two pointers. Remember the tallest bar seen from each side.");
        while (l < r) {
            L = Math.max(L, a[l]);
            R = Math.max(R, a[r]);
            const left = L < R, i = left ? l : r, lim = left ? L : R;
            w += lim - a[i];
            f(bars(a, { ...m, [l]: "a", [r]: "a" }), row("left max / right max", chips([L, R], { [left ? 0 : 1]: "c" })), row("water", chips([w])), `The ${left ? "left" : "right"} limit is lower. Index ${i} holds \`${lim} - ${a[i]} = ${lim - a[i]}\`.`);
            m[i] = "d";
            if (left) l += 1; else r -= 1;
        }
        f(bars(a, range(0, 5, "d")), row("water", chips([w], { 0: "d" })), "!The total is 9. The lower side's limit is final, so each step settles one bar.");
    });

    widget("all-t21-postfix", "Evaluating 3 4 2 * +", (f) => {
        const t = ["3", "4", "2", "*", "+"], s = [];
        const show = (i, m, n) => f(row("tokens", chips(t, { [i]: "a" })), panes([["values", s, m, true]]), n);
        show(-1, {}, "Read tokens from left to right.");
        t.forEach((x, i) => {
            if (/\d/.test(x)) { s.push(+x); show(i, { [s.length - 1]: "a" }, `Push ${x}.`); return; }
            const b = s.pop(), a = s.pop();
            s.push(x === "*" ? a * b : a + b);
            show(i, { [s.length - 1]: "d" }, `Pop ${b} and ${a}, then push \`${a} ${x} ${b} = ${s.at(-1)}\`.`);
        });
        show(-1, { 0: "d" }, "!The result is 11. The order of the tokens already contains the precedence.");
    });
    widget("all-t21-eval", "4 + 13 / 5 in postfix", (f) => {
        const t = ["4", "13", "5", "/", "+"], s = [];
        const show = (i, m, n) => f(row("tokens", chips(t, { [i]: "a" })), row("stack", chips(s, m)), n);
        show(-1, {}, "The stack holds values that no operator has used yet.");
        t.forEach((x, i) => {
            if (/\d/.test(x)) { s.push(+x); show(i, { [s.length - 1]: "a" }, `Push ${x}.`); return; }
            const r = s.pop(), l = s.pop();
            show(i, {}, `\`right = ${r}\` comes off first, then \`left = ${l}\`.`);
            s.push(x === "/" ? Math.trunc(l / r) : l + r);
            show(i, { [s.length - 1]: "d" }, `Push \`${l} ${x} ${r} = ${s.at(-1)}\`${x === "/" ? ", rounded toward zero" : ""}.`);
        });
        show(-1, { 0: "d" }, "!One value is left: the answer, 6.");
    });
    widget("all-t21-shunting", "a+b*(c-d) to postfix", (f) => {
        const e = "a+b*(c-d)", k = { "+": 1, "-": 1, "*": 2 }, o = [], s = [];
        const show = (i, n) => f(cells(e, { [i]: "a" }), row("operators", chips(s)), row("output", chips(o)), n);
        show(-1, "Operands go to the output. Operators wait on the stack.");
        [...e].forEach((c, i) => {
            if (c === "(") { s.push(c); show(i, "`(` is a wall. Nothing below it can be popped now."); } else if (c === ")") {
                while (s.at(-1) !== "(") o.push(s.pop());
                s.pop();
                show(i, "`)` pops everything down to the wall.");
            } else if (k[c]) {
                const p = [];
                while (s.length && (k[s.at(-1)] || 0) >= k[c]) { p.push(s.at(-1)); o.push(s.pop()); }
                const top = s.at(-1);
                s.push(c);
                show(i, p.length ? `Pop ${p.join(" ")} first, then push \`${c}\`.` : top ? `\`${top}\` ${top === "(" ? "is a wall" : `is weaker than \`${c}\``}, so just push \`${c}\`.` : `Push \`${c}\`.`);
            } else { o.push(c); show(i, `Send \`${c}\` to the output.`); }
        });
        while (s.length) o.push(s.pop());
        f(row("output", chips(o, range(0, o.length - 1, "d"))), "!Pop what remains: `abcd-*+`. The bracket disappeared, because the order now carries its meaning.");
    });
    widget("all-t21-calculator", "9-(2+(5-3))", (f) => {
        const e = "9-(2+(5-3))", st = [];
        let t = 0, g = 1, n = 0;
        const show = (i, m) => f(cells(e, { [i]: "a" }), row("total / sign / number", chips([t, g > 0 ? "+" : "-", n])), row("paused", chips(st.map(([a, b]) => `${a} ${b > 0 ? "+" : "-"}`))), m);
        show(-1, "Keep a total, a sign and the number being read.");
        [...e].forEach((c, i) => {
            if (/\d/.test(c)) { n = n * 10 + +c; show(i, `Read the number ${n}.`); } else if (c === "(") { st.push([t, g]); show(i, "Pause the outer calculation and start a new one."); t = 0; g = 1; } else if (c === ")") { const x = t + g * n; [t, g] = st.pop(); n = x; show(i, `The bracket is worth ${x}. Resume the outer calculation with it as the number.`); } else { t += g * n; n = 0; g = c === "+" ? 1 : -1; show(i, `Add the finished number. The total is ${t} and the next sign is \`${c}\`.`); }
        });
        t += g * n;
        f(row("total", chips([t], { 0: "d" })), "!`9 - (2 + 2) = 5`. Each open bracket cost one stack entry.");
    });

    widget("all-t22-ends", "Working at both ends", (f) => {
        const d = [];
        const s = (m, n) => f(row("front", chips(d, m)), n);
        s({}, "An empty deque.");
        [["pb", 5], ["pb", 6], ["pf", 4], ["pf", 3], ["ob"], ["of"]].forEach(([o, v]) => {
            if (o === "pb") { d.push(v); s({ [d.length - 1]: "a" }, `Push ${v} at the back.`); }
            if (o === "pf") { d.unshift(v); s({ 0: "a" }, `Push ${v} at the front.`); }
            if (o === "ob") { const x = d.pop(); s({ [d.length - 1]: "c" }, `Pop ${x} from the back, like a stack.`); }
            if (o === "of") { const x = d.shift(); s({ 0: "c" }, `Pop ${x} from the front, like a queue.`); }
        });
        s({ 0: "d", 1: "d" }, "!Use only the back and it is a stack. Use opposite ends and it is a queue.");
    });
    widget("all-t22-ring", "Circular deque with capacity 4", (f) => {
        const a = ["", "", "", ""];
        let h = 0, n = 0;
        const s = (i, m, t) => f(cells(a, { ...Object.fromEntries(Array.from({ length: n }, (_, k) => [(h + k) % 4, "w"])), [i]: m }, { [h]: "head" }), t);
        s(-1, "", "`head` marks the front, and `size` tells how many items follow.");
        [["b", 1], ["b", 2], ["f", 0], ["f", 9], ["x"], ["f", 8]].forEach(([o, v]) => {
            if (o === "b") { const i = (h + n) % 4; a[i] = v; n += 1; s(i, "a", `Push ${v} at the back: index ${i}.`); }
            if (o === "f") { const p = h; h = (h + 3) % 4; a[h] = v; n += 1; s(h, "a", `Push ${v} at the front: \`(${p} - 1) % 4 = ${h}\`.`); }
            if (o === "x") { n -= 1; const i = (h + n) % 4; const x = a[i]; a[i] = ""; s(i, "c", `Pop ${x} from the back. Only the size changes.`); }
        });
        s(-1, "", "!Reading from `head` with wrap-around gives 8, 9, 0, 1. No element was ever moved.");
    });
    widget("all-t22-window", "Window maximum, k = 3", (f) => {
        const a = [1, 3, -1, -3, 5, 3], d = [], out = [];
        const s = (l, r, m, n) => f(cells(a, { ...range(Math.max(l, 0), r, "w"), ...m }), row("deque", chips(d.map((i) => `${i}:${a[i]}`), d.length ? { 0: "d" } : {})), row("maximum", chips(out)), n);
        s(0, -1, {}, "The deque keeps `index:value` in decreasing order of value.");
        a.forEach((v, i) => {
            const p = [];
            while (d.length && a[d.at(-1)] <= v) p.push(a[d.pop()]);
            d.push(i);
            let e = "";
            if (d[0] === i - 3) e = ` ${a[d.shift()]} left the window.`;
            if (i >= 2) out.push(a[d[0]]);
            s(i - 2, i, { [i]: "a" }, `${v} arrives.${p.length ? ` Remove ${p.join(", ")}: older and smaller.` : ""}${e}${i >= 2 ? ` The maximum is ${a[d[0]]}.` : ""}`);
        });
        f(cells(a), row("maximum", chips(out, range(0, 3, "d"))), "!Maximums 3, 3, 5, 5. Each index entered and left once, so the window size does not matter.");
    });
    widget("all-t22-range", "Longest subarray with range at most 5", (f) => {
        const a = [10, 1, 2, 4, 7, 2];
        let l = 0, best = 0;
        f(cells(a), "The window is valid while its maximum minus its minimum is at most 5.");
        for (let r = 0; r < 6; r += 1) {
            const w = () => a.slice(l, r + 1);
            const p = l;
            while (Math.max(...w()) - Math.min(...w()) > 5) l += 1;
            best = Math.max(best, r - l + 1);
            const hi = Math.max(...w()), lo = Math.min(...w());
            f(cells(a, { ...range(0, l - 1, "m"), ...range(l, r, "w"), [r]: "a" }), row("max / min", chips([hi, lo])), row("best", chips([best])), `${a[r]} arrives.${l > p ? ` The range was too large, so L moves to ${l}.` : ""} Range \`${hi} - ${lo} = ${hi - lo}\`, length ${r - l + 1}.`);
        }
        f(cells(a, range(2, 5, "d")), row("best", chips([best], { 0: "d" })), "!The longest is `[2, 4, 7, 2]`, length 4. Two deques give the maximum and the minimum in `O(1)`.");
    });

    widget("all-t23-chain", "Chaining and probing with the same keys", [
        { value: "chain", label: "Separate chaining", run: (f) => {
            const b = Array.from({ length: 7 }, () => []);
            const s = (i, n) => f(panes(b.map((x, k) => [`slot ${k}`, x, k === i ? { [x.length - 1]: "a" } : {}])), n);
            s(-1, "Seven slots. Each slot holds a small list.");
            [10, 5, 17, 24].forEach((k) => { const h = k % 7; b[h].push(k); s(h, `\`${k} % 7 = ${h}\`${b[h].length > 1 ? `: a collision, so ${k} joins the list` : ""}.`); });
            s(-1, "!Slot 3 has three entries, so finding 24 takes three comparisons. The other slots are unaffected.");
        } },
        { value: "probe", label: "Linear probing", run: (f) => {
            const a = Array(7).fill("");
            f(cells(a), "Seven slots. All keys live in the array itself.");
            [10, 5, 17, 24].forEach((k) => {
                let i = k % 7;
                while (a[i] !== "") { f(cells(a, { [i]: "o" }), `${k} wants slot ${i}, but it is taken by ${a[i]}. Try the next slot.`); i = (i + 1) % 7; }
                a[i] = k;
                f(cells(a, { [i]: "a" }), `Store ${k} in slot ${i}.`);
            });
            f(cells(a), "!24 ended up three slots from home. Full areas grow together, which is why the load factor must stay low.");
        } },
    ]);
    widget("all-t23-grow", "Growing at load factor 0.75", (f) => {
        let b = [[], [], [], []], n = 0;
        const s = (i, t) => f(panes(b.map((x, k) => [`slot ${k}`, x, k === i ? { [x.length - 1]: "a" } : {}])), row("load", chips([`${n} / ${b.length} = ${(n / b.length).toFixed(2)}`], { 0: n / b.length > 0.75 ? "a" : "" })), t);
        s(-1, "Four slots and no entries.");
        [1, 5, 9, 2].forEach((k) => { b[k % b.length].push(k); n += 1; s(k % b.length, `\`${k} % 4 = ${k % 4}\`.`); });
        const all = b.flat();
        b = Array.from({ length: 8 }, () => []);
        s(-1, "The load is above 0.75. Create eight slots and place every key again.");
        all.forEach((k) => { b[k % 8].push(k); s(k % 8, `\`${k} % 8 = ${k % 8}\`.`); });
        s(-1, "!The chain 1, 5, 9 became shorter. One rehash costs `O(N)`, but it happens rarely enough to be `O(1)` amortized.");
    });
    widget("all-t23-probe", "Why deletion needs a tombstone", (f) => {
        const a = ["", "", "", 10, 17, 24, ""];
        f(cells(a), "10, 17 and 24 all have home slot 3.");
        f(cells(a, { 4: "a" }), "Remove 17 from slot 4.");
        f(cells(["", "", "", 10, "", 24, ""], { 3: "c", 4: "o" }), "If slot 4 became empty, a search for 24 would stop there and wrongly report \"missing\".");
        a[4] = "x";
        f(cells(a, { 4: "m" }), "So leave a tombstone `x` instead.");
        f(cells(a, { 3: "c", 4: "c", 5: "d" }), "Now the search for 24 walks over the tombstone and finds it.");
        a[4] = 31;
        f(cells(a, { 4: "a" }), "Adding 31 (`31 % 7 = 3`) may reuse the tombstone slot.");
        f(cells(a, range(3, 5, "d")), "!An empty slot means \"never used, stop here\". A tombstone means \"used before, keep going\".");
    });
    widget("all-t23-ordered", "Map plus linked list, access order", (f) => {
        let o = [];
        const b = { 0: "b", 1: "b", 2: "b" };
        const s = (i, n) => f(row("list", list(o.length ? o : ["-"], { [i]: "a" }, { 0: "oldest", ...(o.length > 1 ? { [o.length - 1]: "newest" } : {}) }, b)), row("map", chips(o.map((k) => `${k} -> node`).sort())), n);
        s(-1, "The map finds nodes, and the list keeps the order.");
        ["a", "b", "c"].forEach((k) => { o.push(k); s(o.length - 1, `Put ${k}: append a node and store it in the map.`); });
        s(0, "Get a: the map leads directly to the node. No scan of the list is needed.");
        o = ["b", "c", "a"];
        s(2, "Unlink the node and append it at the end, because it was used just now.");
        f(row("list", list(o, { 0: "o" }, { 0: "oldest", 2: "newest" }, b)), "!b is now the least recently used key. Evicting it is `O(1)`, which gives an LRU cache.");
    });

    widget("all-t24-search", "Search 6, then insert 7", (f) => {
        const t = [5, 3, 8, 2, 4, 6, 9];
        f(tree(t), "Smaller values are on the left and larger ones on the right.");
        f(tree(t, { 0: "a", 1: "m", 3: "m", 4: "m" }), "`6 > 5`: go right. The left half can be ignored.");
        f(tree(t, { 0: "c", 2: "a" }), "`6 < 8`: go left.");
        f(tree(t, { 0: "c", 2: "c", 5: "d" }), "Found 6 after three comparisons.");
        f(tree(t, { 0: "c", 2: "c", 5: "a" }), "To insert 7, follow the same path. `7 > 6`, and 6 has no right child.");
        const u = [...t, null, null, null, null, null, 7];
        f(tree(u, { 12: "d" }), "Attach 7 there. Nothing else moves.");
        f(tree(u), "!Both operations follow one path, so they cost the height of the tree: `O(H)`.");
    });
    widget("all-t24-validate", "Limits travel down", (f) => {
        const t = [5, 1, 7, null, null, 4, 8];
        f(tree(t, { 0: "a" }, { 0: "any" }), "The root may hold any value.");
        f(tree(t, { 0: "d", 1: "a" }, { 1: "< 5" }), "Left of 5 every value must be below 5. `1` is fine.");
        f(tree(t, { 0: "d", 1: "d", 2: "a" }, { 2: "> 5" }), "Right of 5 every value must be above 5. `7` is fine.");
        f(tree(t, { 0: "c", 1: "d", 2: "c", 5: "a" }, { 5: "5 < x < 7" }), "Node 4 is left of 7 and inside the right side of 5, so it needs `5 < x < 7`.");
        f(tree(t, { 0: "c", 1: "d", 2: "c", 5: "o" }, { 5: "5 < x < 7" }), "`4` breaks the rule of the root, although it is a correct child of 7.");
        f(tree(t, { 0: "c", 5: "o" }), "!Not a BST. Comparing only parent and child would have missed this.");
    });
    widget("all-t24-delete", "Delete 5, which has two children", (f) => {
        f(tree([5, 3, 8, null, null, 6, 9], { 0: "o" }), "Node 5 has two children, so it cannot simply be removed.");
        f(tree([5, 3, 8, null, null, 6, 9], { 0: "o", 2: "a" }), "Step into the right subtree.");
        f(tree([5, 3, 8, null, null, 6, 9], { 0: "o", 2: "c", 5: "a" }), "Go left as far as possible: 6 is the next larger value, the successor.");
        f(tree([6, 3, 8, null, null, 6, 9], { 0: "d", 5: "o" }), "Copy 6 into the root. Now 6 appears twice.");
        f(tree([6, 3, 8, null, null, null, 9], { 0: "d" }), "Delete the old 6. It never has a left child, so this case is easy.");
        f(tree([6, 3, 8, null, null, null, 9], { 0: "d", 1: "d", 2: "d", 6: "d" }), "!Inorder is 3, 6, 8, 9: still sorted. The work followed one path, `O(H)`.");
    });
    widget("all-t24-kth", "Third smallest", (f) => {
        const t = [5, 3, 6, 2, 4, null, null, 1];
        const st = [], m = {};
        let i = 0, k = 0;
        const s = (n) => f(tree(t, m), row("stack", chips(st.map((x) => t[x]))), row("visited", chips([k])), n);
        s("Inorder visits the values in sorted order. Stop at the third one.");
        for (;;) {
            while (i < t.length && t[i] !== null) { st.push(i); m[i] = "c"; i = 2 * i + 1; }
            s("Slide left and push the path.");
            i = st.pop();
            k += 1;
            m[i] = k === 3 ? "a" : "d";
            s(`Pop ${t[i]}: number ${k} in sorted order.`);
            if (k === 3) break;
            i = 2 * i + 2;
        }
        f(tree(t, m), "!The third smallest is 3. Nodes 4, 5 and 6 were never visited, so the cost is `O(H + K)`.");
    });
    widget("all-t24-dll", "Linking nodes in inorder", (f) => {
        const t = [4, 2, 5, 1, 3], o = [3, 1, 4, 0, 2], out = [], m = {};
        const b = { 0: "b", 1: "b", 2: "b", 3: "b" };
        f(tree(t), "Visit the nodes in the order 1, 2, 3, 4, 5.");
        o.forEach((i, k) => {
            out.push(t[i]);
            f(tree(t, { ...m, [i]: "a" }), list(out, { [k]: "a" }, {}, b), k ? `Link ${out[k - 1]} and ${out[k]} in both directions.` : "1 is the first node, so it becomes the head.");
            m[i] = "d";
        });
        f(list(out, range(0, 4, "d"), { 0: "head" }, b), "!The same five nodes, now a sorted list. Only links changed.");
    });

    widget("all-t25-rotate", "Rotate right around 5", (f) => {
        f(tree([5, 3, 8, 2, 4], { 0: "o" }), "The left side is heavier. We want 3 at the top.");
        f(tree([5, 3, 8, 2, 4], { 0: "c", 1: "a" }), "3 will move up, and 5 will become its right child.");
        f(tree([5, 3, 8, 2, 4], { 0: "c", 1: "a", 4: "c" }), "4 sits between 3 and 5. It must stay between them, so it moves to the left of 5.");
        f(tree([3, 2, 5, null, null, 4, 8], { 0: "a", 2: "c", 5: "c" }), "After the rotation 3 is the root, and 4 hangs under 5.");
        f(tree([3, 2, 5, null, null, 4, 8], range(0, 6, "d")), "!Inorder before and after: 2, 3, 4, 5, 8. Three links changed, so a rotation is `O(1)`.");
    });
    widget("all-t25-avl", "Inserting 1 to 7 in order", (f) => {
        const H = (n) => (n ? n.h : 0);
        const U = (n) => { n.h = 1 + Math.max(H(n.l), H(n.r)); return n; };
        const arr = (r) => { const o = []; const go = (n, i) => { if (n) { o[i] = n.v; go(n.l, 2 * i + 1); go(n.r, 2 * i + 2); } }; go(r, 0); return Array.from(o, (x) => x ?? null); };
        let msg = "";
        const ins = (n, v) => {
            if (!n) return { v, h: 1 };
            n.r = ins(n.r, v);
            U(n);
            if (H(n.l) - H(n.r) < -1) { msg = `Node ${n.v} leans to the right by 2, so rotate it left. ${n.r.v} moves up.`; const y = n.r; n.r = y.l; y.l = n; U(n); return U(y); }
            return n;
        };
        let r = null;
        for (let v = 1; v <= 7; v += 1) {
            msg = "Every node is still balanced.";
            r = ins(r, v);
            const a = arr(r);
            f(tree(a, { [a.indexOf(v)]: "a" }), `Insert ${v}. ${msg}`);
        }
        f(tree(arr(r), range(0, 6, "d")), "!Seven sorted inserts give height 3. A plain BST would be a chain of height 7.");
    });
    widget("all-t25-btree", "Inserting 10, 20, 5, 6, 12, 30, 7", (f) => {
        const n = (t, c, s) => ({ t, c, s });
        const s = (x, m) => f(ntree(x, 520, 74, 26), m);
        s(n("10"), "A node holds at most 2 keys.");
        s(n("10 20", [], "a"), "Insert 20 into the same node.");
        s(n("5 10 20", [], "o"), "Insert 5: three keys are too many.");
        s(n("10", [n("5"), n("20")], "a"), "Split. The middle key 10 moves up and becomes the new root.");
        s(n("10", [n("5 6", [], "a"), n("12 20", [], "a")]), "6 goes to the left leaf and 12 to the right leaf. Both fit.");
        s(n("10", [n("5 6"), n("12 20 30", [], "o")]), "30 makes the right leaf too full.");
        s(n("10 20", [n("5 6"), n("12"), n("30")], "a"), "Split it, and 20 moves up into the root.");
        s(n("10 20", [n("5 6 7", [], "o"), n("12"), n("30")]), "7 makes the left leaf too full, so 6 must move up.");
        s(n("6 10 20", [n("5"), n("7"), n("12"), n("30")], "o"), "Now the root is too full as well.");
        s(n("10", [n("6", [n("5"), n("7")], "d"), n("20", [n("12"), n("30")], "d")], "d"), "!The root split, and the tree grew by one level at the top. All leaves stay on the same level.");
    });
    widget("all-t25-ordered", "Floor and ceiling of 25", (f) => {
        const a = [];
        f(row("items", cells(a.length ? a : [""])), "Keep the items sorted at all times.");
        [30, 10, 20].forEach((x) => { a.push(x); a.sort((p, q) => p - q); f(cells(a, { [a.indexOf(x)]: "a" }), `Add ${x} at its sorted position.`); });
        f(cells(a, { 1: "d" }), "`floor(25)`: the last item that is `<= 25` is 20.");
        f(cells(a, { 2: "d" }), "`ceiling(25)`: the first item that is `>= 25` is 30.");
        f(cells(a, { 0: "d", 1: "d" }), "!`count(10, 20)` is the difference of two positions: 2. Every query is one or two binary searches.");
    });

    widget("all-t26-ops", "Push 1, then pop", (f) => {
        const a = [2, 4, 3, 9, 5];
        const s = (m, n) => f(tree(a, m), cells(a, m), n);
        s({}, "A min-heap as a tree and as its array.");
        a.push(1);
        let i = 5;
        s({ 5: "a" }, "Push 1 at the end, so the tree stays complete.");
        while (i > 0 && a[i] < a[(i - 1) >> 1]) { const p = (i - 1) >> 1; const x = a[p]; [a[i], a[p]] = [a[p], a[i]]; i = p; s({ [i]: "a" }, `1 is smaller than its parent ${x}: swap them.`); }
        s({ 0: "o" }, "Pop: the smallest value 1 leaves from the top.");
        a[0] = a.pop();
        s({ 0: "a" }, `Move the last value ${a[0]} to the top.`);
        i = 0;
        for (;;) { let b = i; [2 * i + 1, 2 * i + 2].forEach((c) => { if (c < a.length && a[c] < a[b]) b = c; }); if (b === i) break; const x = a[b]; [a[i], a[b]] = [a[b], a[i]]; i = b; s({ [i]: "a" }, `Swap with the smaller child ${x}.`); }
        s(range(0, 4, "d"), "!Both operations follow a single path between top and bottom: `O(log N)`.");
    });
    widget("all-t26-build", "Bottom-up build of [5, 3, 8, 1, 4]", (f) => {
        const a = [5, 3, 8, 1, 4], m = { 2: "d", 3: "d", 4: "d" };
        f(tree(a), cells(a), "The values in their original order. This is not a heap yet.");
        f(tree(a, m), cells(a, m), "Leaves are already heaps of size one, so skip them.");
        for (let p = 1; p >= 0; p -= 1) {
            f(tree(a, { ...m, [p]: "a" }), cells(a, { ...m, [p]: "a" }), `Sift down index ${p}, value ${a[p]}.`);
            let i = p;
            for (;;) { let b = i; [2 * i + 1, 2 * i + 2].forEach((c) => { if (c < 5 && a[c] < a[b]) b = c; }); if (b === i) break; const x = a[b]; [a[i], a[b]] = [a[b], a[i]]; f(tree(a, { ...m, [i]: "c", [b]: "a" }), cells(a, { ...m, [i]: "c", [b]: "a" }), `Its smaller child is ${x}: swap.`); i = b; }
            m[p] = "d";
        }
        f(tree(a, m), cells(a, m), "!Two parents were processed for five values. Most nodes are near the bottom and hardly move, so the build is `O(N)`.");
    });
    widget("all-t26-ropes", "Joining ropes 4, 3, 2, 6", (f) => {
        let h = [2, 3, 4, 6], c = 0;
        f(row("lengths", chips(h)), row("cost", chips([0])), "Always join the two shortest ropes.");
        while (h.length > 1) {
            const [x, y] = h;
            f(row("lengths", chips(h, { 0: "a", 1: "a" })), row("cost", chips([c])), `Take ${x} and ${y} from the heap.`);
            c += x + y;
            h = [...h.slice(2), x + y].sort((p, q) => p - q);
            f(row("lengths", chips(h, { [h.indexOf(x + y)]: "d" })), row("cost", chips([c], { 0: "c" })), `Put ${x + y} back. The total cost is ${c}.`);
        }
        f(row("cost", chips([c], { 0: "d" })), "!`5 + 9 + 15 = 29`. Short ropes are paid for most often, so they must be joined first.");
    });
    widget("all-t26-merge", "Merging three sorted lists", (f) => {
        const L = [[1, 4, 5], [1, 3, 4], [2, 6]], p = [0, 0, 0], out = [];
        const s = (k, n) => f(...L.map((l, i) => row(`list ${i}`, chips(l, { ...range(0, p[i] - 1, "m"), [p[i]]: k === i ? "a" : "c" }))), row("output", chips(out)), n);
        s(-1, "Blue marks the front of each list. These are the only candidates.");
        for (;;) {
            let b = -1;
            L.forEach((l, i) => { if (p[i] < l.length && (b < 0 || l[p[i]] < L[b][p[b]])) b = i; });
            if (b < 0) break;
            out.push(L[b][p[b]]);
            s(b, `The heap returns ${out.at(-1)} from list ${b}. Its follower enters the heap.`);
            p[b] += 1;
        }
        s(-1, "!Eight values, and the heap never held more than three: `O(N log K)`.");
    });

    const trieOf = (words, marks = {}, subs = {}) => {
        const root = { t: "", p: "", c: [] };
        words.forEach((w) => {
            let n = root;
            [...w].forEach((ch) => {
                let k = n.c.find((x) => x.t[0] === ch);
                if (!k) { k = { t: ch, p: n.p + ch, c: [] }; n.c.push(k); }
                n = k;
            });
            n.end = true;
        });
        const paint = (n) => { n.s = marks[n.p]; n.sub = subs[n.p] ?? (n.end ? "end" : ""); n.c.forEach(paint); };
        paint(root);
        if (!root.t) root.t = "*";
        return root;
    };
    widget("all-t27-words", "Shared prefixes", (f) => {
        f(ntree(trieOf(["car"], { c: "a", ca: "a", car: "a" }), 360), "Insert `car`: three new nodes, and an end mark on `r`.");
        f(ntree(trieOf(["car", "card"], { c: "c", ca: "c", car: "c", card: "a" }), 360), "Insert `card`: the path `car` exists, so only one node is new.");
        f(ntree(trieOf(["car", "card", "cat"], { c: "c", ca: "c", cat: "a" }), 360), "Insert `cat`: it branches off after `ca`.");
        f(ntree(trieOf(["car", "card", "cat"], { c: "a", ca: "o" }), 360), "Is `ca` a word? The node exists, but it has no end mark. No.");
        f(ntree(trieOf(["car", "card", "cat"], { c: "d", ca: "d", car: "d", card: "d", cat: "d" }), 360), "!Everything below `ca` starts with \"ca\". Prefix search is only a walk to one node.");
    });
    widget("all-t27-insert", "Counting words per prefix", (f) => {
        const ws = [], c = {};
        f(ntree(trieOf([]), 360), "Each node counts the words that pass through it.");
        ["car", "card", "cat"].forEach((w) => {
            ws.push(w);
            const m = {};
            for (let i = 1; i <= w.length; i += 1) { c[w.slice(0, i)] = (c[w.slice(0, i)] || 0) + 1; m[w.slice(0, i)] = "a"; }
            f(ntree(trieOf(ws, m, c), 360), `Insert \`${w}\` and add one along its path.`);
        });
        f(ntree(trieOf(ws, { c: "c", ca: "c", car: "d" }, c), 360), "`count_prefix(\"car\")`: walk three letters and read the counter, 2.");
        f(ntree(trieOf(ws, {}, c), 360), "!The answer needed three steps. It would be the same with a million stored words.");
    });
    widget("all-t27-suggest", "Typing m, o, u", (f) => {
        const w = ["mobile", "moneypot", "monitor", "mouse", "mousepad"];
        f(row("sorted", chips(w)), "Sort once. Each node keeps the first three words that pass through it.");
        ["m", "mo", "mou", "mous"].forEach((p) => {
            const h = w.filter((x) => x.startsWith(p));
            f(row("sorted", chips(w, Object.fromEntries(w.map((x, i) => [i, h.includes(x) ? "c" : "m"])))), row(`"${p}"`, chips(h.slice(0, 3), range(0, 2, "d"))), `${h.length} word(s) start with \`${p}\`. The node already stores the first ${Math.min(3, h.length)}.`);
        });
        f(row("answer", chips(["mouse", "mousepad"], { 0: "d", 1: "d" })), "!No searching while the user types. The work was done when the words were inserted.");
    });
    widget("all-t27-xor", "Best partner for 5 among 3, 10, 25", (f) => {
        const b = (x) => x.toString(2).padStart(5, "0");
        const N = [3, 10, 25].map(b);
        const g = (m) => ntree(trieOf(N, m, Object.fromEntries([3, 10, 25].map((x) => [b(x), `${x}`]))), 420, 52, 15);
        f(g({}), "Each number is a path of 5 bits, highest bit first.");
        const x = b(5);
        let p = "", v = "";
        const m = {};
        for (let i = 0; i < 5; i += 1) {
            const w = x[i] === "0" ? "1" : "0";
            const ok = N.some((n) => n.startsWith(p + w));
            p += ok ? w : x[i];
            v += ok ? "1" : "0";
            m[p] = "a";
            f(g({ ...m }), row("5", cells(x, { [i]: "a" })), row("xor", chips([v])), `Bit ${x[i]} of 5: we want ${w}. ${ok ? "It exists, so the result gets a 1." : "It does not exist, so take the same bit and get a 0."}`);
        }
        f(g(m), "!The path leads to 25, and `5 XOR 25 = 28`. Five steps found the best partner.");
    });

    widget("all-t28-blocks", "Which blocks cover 1 to 7?", (f) => {
        const L = [1, 2, 3, 4, 5, 6, 7, 8];
        const iv = L.map((i) => [i - (i & -i), i, `t${i}`]);
        f(spans(iv, {}, 8), "Entry `i` covers the last `i & -i` positions up to `i`.");
        let i = 7;
        const m = {};
        while (i > 0) {
            m[i - 1] = "a";
            f(spans(iv, { ...m }, 8), `Take \`tree[${i}]\`. In binary ${i} is ${i.toString(2).padStart(4, "0")}, so its block has length ${i & -i}.`);
            m[i - 1] = "d";
            i -= i & -i;
        }
        f(spans(iv, { ...m, 2: "", ...{ 2: "a", 3: "c" } }, 8), "An update goes the other way: position 3 lies inside blocks 3, 4 and 8.");
        f(spans(iv, { 3: "d", 5: "d", 6: "d" }, 8), "!Three blocks cover seven positions. There are never more than `log2 N + 1` jumps.");
    });
    widget("all-t28-update", "Updating position 3 by +4", (f) => {
        const a = [3, 2, 5, 1, 4, 2], t = [0, 0, 0, 0, 0, 0, 0];
        a.forEach((v, k) => { for (let i = k + 1; i < 7; i += i & -i) t[i] += v; });
        f(row("array", cells(["-", ...a])), row("tree", cells(t)), "Positions start at 1. Index 0 is not used.");
        a[2] += 4;
        for (let i = 3; i < 7; i += i & -i) { t[i] += 4; f(row("array", cells(["-", ...a], { 3: "c" })), row("tree", cells(t, { [i]: "a" })), `Add 4 to \`tree[${i}]\`. The next index is \`${i} + ${i & -i} = ${i + (i & -i)}\`.`); }
        let s = 0;
        for (let i = 5; i > 0; i -= i & -i) { s += t[i]; f(row("tree", cells(t, { [i]: "c" })), row("sum", chips([s])), `Query 1 to 5: add \`tree[${i}] = ${t[i]}\`. The next index is ${i - (i & -i)}.`); }
        f(row("sum", chips([s], { 0: "d" })), "!`3 + 2 + 9 + 1 + 4 = 19`. The update changed two entries and the query read two.");
    });
    widget("all-t28-smaller", "Smaller numbers to the right in [5, 2, 6, 1]", (f) => {
        const a = [5, 2, 6, 1], o = ["", "", "", ""], c = [0, 0, 0, 0], v = [1, 2, 5, 6];
        f(row("A", cells(a)), row("seen (1, 2, 5, 6)", cells(c)), "Scan from the right and count which values have been seen.");
        for (let i = 3; i >= 0; i -= 1) {
            const r = v.indexOf(a[i]);
            o[i] = c.slice(0, r).reduce((x, y) => x + y, 0);
            f(row("A", cells(a, { [i]: "a" })), row("seen (1, 2, 5, 6)", cells(c, range(0, r - 1, "c"))), row("answer", cells(o, { [i]: "d" })), `${a[i]}: add the counters of all smaller values, which gives ${o[i]}.`);
            c[r] += 1;
        }
        f(row("answer", cells(o, range(0, 3, "d"))), "!The answer is `[2, 1, 1, 0]`. The tree adds the counters in `O(log N)` instead of one by one.");
    });
    widget("all-t28-range-add", "Add to a range by changing two differences", (f) => {
        const d = [0, 0, 0, 0, 0, 0];
        const v = () => { let s = 0; return d.map((x) => (s += x)).slice(0, 5); };
        f(row("differences", cells(d)), row("values", cells(v())), "Values are prefix sums of the differences. Index 0 is position 1.");
        [[2, 4, 4], [1, 3, 1]].forEach(([l, r, x]) => {
            d[l - 1] += x;
            f(row("differences", cells(d, { [l - 1]: "a" })), row("values", cells(v(), range(l - 1, 4, "c"))), `Add ${x} at position ${l}. Everything from there on rises.`);
            d[r] -= x;
            f(row("differences", cells(d, { [r]: "a" })), row("values", cells(v(), range(l - 1, r - 1, "d"))), `Subtract ${x} at position ${r + 1}. Now only ${l} to ${r} changed.`);
        });
        f(row("values", cells(v(), range(0, 4, "d"))), "!The values are `1 5 5 4 0`. Each range update touched two entries, however wide the range.");
    });

    widget("all-t29-structure", "Building the sum tree of [2, 4, 1, 3]", (f) => {
        const seg = { 0: "0-3", 1: "0-1", 2: "2-3", 3: "0", 4: "1", 5: "2", 6: "3" };
        f(tree(["?", "?", "?", 2, 4, 1, 3], { 3: "a", 4: "a", 5: "a", 6: "a" }, seg), "The leaves are the array. The small text shows which segment a node covers.");
        f(tree(["?", 6, "?", 2, 4, 1, 3], { 1: "a", 3: "c", 4: "c" }, seg), "`2 + 4 = 6` for segment 0-1.");
        f(tree(["?", 6, 4, 2, 4, 1, 3], { 2: "a", 5: "c", 6: "c" }, seg), "`1 + 3 = 4` for segment 2-3.");
        f(tree([10, 6, 4, 2, 4, 1, 3], { 0: "a", 1: "c", 2: "c" }, seg), "`6 + 4 = 10` for the whole array.");
        f(tree([10, 6, 4, 2, 4, 1, 3], range(0, 6, "d"), seg), "!Seven nodes for four elements. A change to one leaf affects only the nodes above it.");
    });
    widget("all-t29-query", "sum(1, 3), then set index 2 to 6", (f) => {
        const t = [10, 6, 4, 2, 4, 1, 3], S = [[0, 3], [0, 1], [2, 3], [0, 0], [1, 1], [2, 2], [3, 3]];
        const sub = Object.fromEntries(S.map(([a, b], i) => [i, a === b ? `${a}` : `${a}-${b}`]));
        const m = {};
        let tot = 0;
        f(tree(t, {}, sub), "Which nodes make up the range 1 to 3?");
        const go = (i) => {
            const [a, b] = S[i];
            if (b < 1 || a > 3) { m[i] = "o"; f(tree(t, m, sub), row("sum", chips([tot])), `Segment ${sub[i]} is outside: return 0.`); return; }
            if (a >= 1 && b <= 3) { m[i] = "d"; tot += t[i]; f(tree(t, m, sub), row("sum", chips([tot])), `Segment ${sub[i]} is completely inside: take ${t[i]}.`); return; }
            m[i] = "c";
            f(tree(t, m, sub), row("sum", chips([tot])), `Segment ${sub[i]} overlaps partly: ask both children.`);
            go(2 * i + 1);
            go(2 * i + 2);
        };
        go(0);
        t[5] = 6;
        f(tree(t, { 5: "a" }, sub), "Update index 2 to 6.");
        t[2] = 9;
        f(tree(t, { 5: "d", 2: "a" }, sub), "Recompute its parent: `6 + 3 = 9`.");
        t[0] = 15;
        f(tree(t, { 5: "d", 2: "d", 0: "a" }, sub), "Recompute the root: `6 + 9 = 15`.");
        f(tree(t, {}, sub), "!Two complete segments answered the query, and the update touched one path: `O(log N)` each.");
    });
    widget("all-t29-min", "Bottom-up minimum of 1 to 3", (f) => {
        const a = [5, 2, 6, 3], t = [0, 0, 0, 0, ...a];
        for (let i = 3; i; i -= 1) t[i] = Math.min(t[2 * i], t[2 * i + 1]);
        const tr = t.slice(1);
        const S = Object.fromEntries(tr.map((_, i) => [i, `t${i + 1}`]));
        let l = 5, r = 8, best = "inf";
        const s = (m, n) => f(tree(tr, m, S), row("l / r / best", chips([l, r, best])), n);
        s({ 3: "c", 4: "c", 5: "c", 6: "c" }, "Leaves are at t4 to t7. The query starts at `l = 5` and `r = 8` (r is not included).");
        if (l % 2) { best = t[l]; s({ [l - 1]: "a" }, "l = 5 is a right child. Its parent would also cover index 0, so take t5 alone."); l += 1; }
        l >>= 1; r >>= 1;
        s({}, "Both ends move up: `l = 3` and `r = 4`.");
        if (l % 2) { best = Math.min(best, t[l]); s({ [l - 1]: "a" }, `l = 3 is a right child: take t3, which is ${t[3]}.`); l += 1; }
        l >>= 1; r >>= 1;
        s({}, "`l = 2` and `r = 2`: the range is empty, so stop.");
        f(tree(tr, { 4: "d", 2: "d" }, S), "!The minimum of 2, 6, 3 is 2. Two nodes covered three elements, without recursion.");
    });
    widget("all-t29-lazy", "Add 10 to 0-2 on [1, 2, 3, 4]", (f) => {
        const t = [10, 3, 7, 1, 2, 3, 4];
        const S = { 0: "0-3", 1: "0-1", 2: "2-3", 3: "0", 4: "1", 5: "2", 6: "3" };
        const s = (m, n, x = {}) => f(tree(t, m, { ...S, ...x }), n);
        s({}, "A sum tree with its segments.");
        s({ 0: "c" }, "The root overlaps 0-2 only partly, so go down.");
        t[1] = 23;
        s({ 0: "c", 1: "a" }, "Segment 0-1 is completely inside: `3 + 10 * 2 = 23`. Leave a note and do not visit its children.", { 1: "note +10" });
        t[5] = 13;
        s({ 0: "c", 1: "d", 2: "c", 5: "a" }, "In the right half only index 2 is inside: `3 + 10 = 13`.", { 1: "note +10" });
        t[2] = 17;
        t[0] = 40;
        s({ 0: "a", 1: "d", 2: "a" }, "Recompute the parents: 17 and 40.", { 1: "note +10" });
        s({ 0: "c", 1: "c" }, "Now ask for the sum of 1 to 3. We must enter segment 0-1, so its note has to be delivered first.", { 1: "note +10" });
        t[3] = 11;
        t[4] = 12;
        s({ 1: "c", 3: "a", 4: "a" }, "Push the note down: the leaves become 11 and 12.");
        s({ 4: "d", 2: "d" }, "!`12 + 17 = 29`. Work on index 0 and 1 was postponed until somebody needed it.");
    });

    const forest = (p, m = {}, W = 460) => {
        const kids = p.map(() => []);
        p.forEach((x, i) => { if (x !== i) kids[x].push(i); });
        const mk = (i) => ({ t: i, s: m[i], c: kids[i].map(mk) });
        return panes([]).replace("</div>", "") + p.map((x, i) => (x === i ? `<div>${ntree(mk(i), Math.max(80, W / p.filter((v, k) => v === k).length), 56, 17)}</div>` : "")).join("") + "</div>";
    };
    widget("all-t30-union", "Six elements, step by step", (f) => {
        const p = [0, 1, 2, 3, 4, 5], z = [1, 1, 1, 1, 1, 1];
        const find = (x) => { while (p[x] !== x) x = p[x]; return x; };
        f(forest(p), row("parent", cells(p)), "Every element starts as its own root.");
        [[0, 1], [2, 3], [0, 2], [4, 5], [5, 3]].forEach(([a, b]) => {
            let x = find(a), y = find(b);
            f(forest(p, { [x]: "a", [y]: "c" }), row("parent", cells(p)), `\`union(${a}, ${b})\`: the roots are ${x} and ${y}.`);
            if (z[x] < z[y]) [x, y] = [y, x];
            p[y] = x;
            z[x] += z[y];
            f(forest(p, { [x]: "d", [y]: "a" }), row("parent", cells(p, { [y]: "a" })), `${y} now points to ${x}. The group has size ${z[x]}.`);
        });
        f(forest(p, { 3: "c", 2: "c", 0: "d" }), row("parent", cells(p)), "`find(3)` walks 3, 2, 0.");
        p[3] = 0;
        f(forest(p, { 3: "a", 0: "d" }), row("parent", cells(p, { 3: "a" })), "Path compression: 3 points directly to the root from now on.");
        f(forest(p, range(0, 5, "d")), "!One group. Small trees go under large ones and paths get shorter, so the trees stay almost flat.");
    });
    widget("all-t30-groups", "Counting provinces", (f) => {
        const g = { at: { 0: [60, 60], 1: [180, 60], 2: [120, 170], 3: [300, 60], 4: [300, 170] }, w: 360, h: 220, edges: [["0", "1"], ["1", "2"], ["0", "2"], ["3", "4"]] };
        const e = {}, c = [0, 1, 2, 3, 4];
        let n = 5;
        const col = () => Object.fromEntries(c.map((x, i) => [i, `group ${x}`]));
        f(graph(g, {}, {}, col()), row("groups", chips([n])), "Five cities, five groups.");
        g.edges.forEach(([a, b]) => {
            const x = c[a], y = c[b];
            if (x !== y) { c.forEach((v, i) => { if (v === y) c[i] = x; }); n -= 1; }
            f(graph(g, { [a]: "a", [b]: "a" }, { ...e, [`${a}-${b}`]: "a" }, col()), row("groups", chips([n], { 0: "c" })), x !== y ? `Road ${a}-${b} joins two groups: ${n} are left.` : `Road ${a}-${b} is inside one group, so nothing changes.`);
            e[`${a}-${b}`] = "d";
        });
        f(graph(g, { 0: "d", 1: "d", 2: "d", 3: "c", 4: "c" }, e, col()), row("groups", chips([n], { 0: "d" })), "!Two provinces remain. Each road cost one almost constant union.");
    });
    widget("all-t30-redundant", "Which edge closes the cycle?", (f) => {
        const g = { at: { 1: [60, 60], 2: [200, 60], 3: [200, 180], 4: [60, 180], 5: [320, 60] }, w: 380, h: 230, edges: [["1", "2"], ["2", "3"], ["3", "4"], ["1", "4"], ["1", "5"]] };
        g.at[5] = [130, 120];
        const e = {}, c = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5 };
        f(graph(g), "Add the edges in input order.");
        for (const [a, b] of g.edges) {
            if (c[a] === c[b]) {
                f(graph(g, { [a]: "o", [b]: "o" }, { ...e, [`${a}-${b}`]: "a" }), `Edge ${a}-${b}: both ends already have the same root.`);
                break;
            }
            const x = c[a], y = c[b];
            Object.keys(c).forEach((k) => { if (c[k] === y) c[k] = x; });
            e[`${a}-${b}`] = "d";
            f(graph(g, { [a]: "a", [b]: "a" }, { ...e }), `Edge ${a}-${b} joins two groups.`);
        }
        f(graph(g, { 1: "o", 4: "o" }, e), "!Edge 1-4 is redundant. A path between its ends existed before, so it only closes a loop.");
    });
    widget("all-t30-accounts", "Merging through shared addresses", (f) => {
        const A = [["Ann", "a", "b"], ["Ann", "b", "c"], ["Bob", "d"]];
        const o = {}, p = [0, 1, 2];
        const s = (i, k, n) => f(panes(A.map((x, j) => [`account ${j}`, x, j === i ? { [k]: "a" } : {}])), row("owner", kv(o)), row("parent", cells(p)), n);
        s(-1, 0, "The map stores which account showed an address first.");
        A.forEach((x, i) => x.slice(1).forEach((m, k) => {
            if (m in o) { p[i] = p[o[m]]; s(i, k + 1, `Address ${m} already belongs to account ${o[m]}: union accounts ${o[m]} and ${i}.`); } else { o[m] = i; s(i, k + 1, `Address ${m} is new: its owner is account ${i}.`); }
        }));
        f(panes([["Ann", ["a", "b", "c"], range(0, 2, "d")], ["Bob", ["d"], { 0: "d" }]]), "!Accounts 0 and 1 share a root, so their addresses belong together. No pair of accounts was ever compared.");
    });

    const cacheRun = (f, cap, ops, end) => {
        let q = [];
        const b = Object.fromEntries(range(0, 9, "b") ? Array.from({ length: 9 }, (_, i) => [i, "b"]) : []);
        const s = (k, m, n) => f(row("list", list(q.length ? q : ["-"], q.length ? { [q.indexOf(k)]: m } : {}, q.length > 1 ? { 0: "newest", [q.length - 1]: "oldest" } : {}, b)), row("map", chips([...q].sort().map((x) => `${x} -> node`))), n);
        s("", "", `Capacity ${cap}. The front of the list is the most recent item.`);
        ops.forEach(([o, k]) => {
            if (o === "get") {
                if (!q.includes(k)) { s("", "", `\`get(${k})\`: not in the map, so it is a miss.`); return; }
                q = [k, ...q.filter((x) => x !== k)];
                s(k, "d", `\`get(${k})\`: a hit. Move the node to the front.`);
            } else {
                q = [k, ...q.filter((x) => x !== k)];
                s(k, "a", `\`put(${k})\`: insert at the front.`);
                if (q.length > cap) {
                    const v = q.at(-1);
                    s(v, "o", `Too many items. ${v} is the oldest.`);
                    q.pop();
                    s("", "", `Remove ${v} from the list and from the map.`);
                }
            }
        });
        f(row("list", list(q, range(0, 9, "d"), {}, b)), `!${end}`);
    };
    widget("all-t31-lru", "LRU with capacity 3", (f) => cacheRun(f, 3, [["put", "A"], ["put", "B"], ["put", "C"], ["get", "A"], ["put", "D"], ["get", "B"]], "A survived because it was used just before D arrived. The oldest item was always next to the tail."));
    widget("all-t31-lru-ops", "put 1, put 2, get 1, put 3", (f) => cacheRun(f, 2, [["put", 1], ["put", 2], ["get", 1], ["put", 3], ["get", 2]], "Key 2 was evicted. Every step was a map look-up and a few link changes: `O(1)`."));
    widget("all-t31-lfu", "LFU with capacity 2", (f) => {
        const c = new Map();
        let t = 0;
        const s = (k, m, n) => { const B = {}; [...c].sort((a, b) => a[1][1] - b[1][1]).forEach(([x, [u]]) => { (B[u] ??= []).push(x); }); f(panes(Object.entries(B).map(([u, v]) => [`used ${u}x`, v, { [v.indexOf(k)]: m }])), n); };
        f(panes([["used 1x", []]]), "One bucket per number of uses, oldest key first.");
        [["put", 1], ["put", 2], ["get", 1], ["put", 3], ["get", 3], ["put", 4]].forEach(([o, k]) => {
            t += 1;
            if (o === "get") { c.get(k)[0] += 1; c.get(k)[1] = t; s(k, "d", `\`get(${k})\`: key ${k} moves up to the next bucket.`); return; }
            if (c.size === 2) {
                const [v, [u]] = [...c].reduce((a, b) => (b[1][0] - a[1][0] || b[1][1] - a[1][1]) < 0 ? b : a);
                s(v, "o", `\`put(${k})\`: the cache is full. The lowest bucket is ${u}x, and its oldest key is ${v}.`);
                c.delete(v);
            }
            c.set(k, [1, t]);
            s(k, "a", `Insert ${k} with one use.`);
        });
        s(4, "d", "!Keys 3 and 4 remain. When 1 and 3 were both used twice, the older one had to leave.");
    });
    widget("all-t31-compare", "Same requests, two policies", ["LRU", "LFU"].map((p) => ({ value: p, label: p, run: (f) => {
        const r = [..."AAABCADEAFGA"], c = new Map();
        let h = 0;
        f(row("requests", chips(r)), row("cache", chips([])), row("hits", chips([0])), "Capacity 2. A is the stable favourite.");
        r.forEach((k, t) => {
            let n;
            if (c.has(k)) { h += 1; n = `${k} is cached: a hit.`; } else {
                n = `${k} is missing.`;
                if (c.size === 2) { const v = [...c].reduce((a, b) => ((p === "LRU" ? b[1][1] - a[1][1] : b[1][0] - a[1][0] || b[1][1] - a[1][1]) < 0 ? b : a))[0]; c.delete(v); n += ` Evict ${v}.`; }
            }
            c.set(k, [(c.get(k)?.[0] || 0) + 1, t]);
            f(row("requests", chips(r, { [t]: "a" })), row("cache", chips([...c].map(([x, [u]]) => (p === "LFU" ? `${x} (${u}x)` : x)))), row("hits", chips([h], { 0: "c" })), n);
        });
        f(row("hits", chips([h], { 0: "d" })), p === "LRU" ? "!LRU lost A every time two other keys came in between: only 2 hits." : "!LFU kept A the whole time: 5 hits. If the favourite changes, LFU is the slower one to adapt.");
    } })));

    widget("all-t32-combine", "Matching operations to structures", (f) => {
        const s = ["hash map", "linked list", "heap", "sorted history"];
        f(row("blocks", chips(s)), "Ask each required operation which block makes it cheap.");
        [["Find the item with this key.", 0], ["Move this item to the front.", 1], ["Give me the newest of many lists.", 2], ["What was the value at time 7?", 3], ["Find by key **and** keep the order: an LRU cache.", 0, 1], ["Find a user **and** merge their feeds: Twitter.", 0, 2]].forEach(([q, ...i]) => f(row("blocks", chips(s, Object.fromEntries(i.map((x) => [x, "d"])))), q));
        f(row("blocks", chips(s, range(0, 3, "d"))), "!Most design questions are two of these blocks kept in sync.");
    });
    widget("all-t32-snapshot", "History of one index", (f) => {
        const h = [[0, 0]];
        let c = 0;
        const s = (m, n) => f(row("snapshot now", chips([c])), row("changes of index 0", chips(h.map(([a, b]) => `snap ${a}: ${b}`), m)), n);
        s({}, "Every index starts with value 0 at snapshot 0.");
        h[0][1] = 5;
        s({ 0: "a" }, "`set(0, 5)` in the same snapshot overwrites the entry.");
        c = 1;
        s({}, "`snap()` returns 0. Only a counter changes and nothing is copied.");
        h.push([1, 6]);
        s({ 1: "a" }, "`set(0, 6)` adds a change for snapshot 1.");
        c = 4;
        s({}, "Three more snapshots without a write cost nothing.");
        h.push([4, 9]);
        s({ 2: "a" }, "`set(0, 9)` adds a change for snapshot 4.");
        s({ 1: "d" }, "`get(0, 3)`: the last change at or before snapshot 3 is `snap 1: 6`.");
        s({ 1: "d" }, "!The answer is 6. Memory grows with the writes, not with snapshots times array size.");
    });
    widget("all-t32-iterator", "Pausing an inorder walk", (f) => {
        const t = [7, 3, 15, null, null, 9, 20], st = [], out = [], m = {};
        const sl = (i) => { while (i < 7 && t[i] !== null) { st.push(i); m[i] = "c"; i = 2 * i + 1; } };
        const s = (n) => f(tree(t, m), row("stack", chips(st.map((i) => t[i]))), row("returned", chips(out)), n);
        sl(0);
        s("The constructor pushes the left side: 7 and 3.");
        while (st.length) { const i = st.pop(); out.push(t[i]); m[i] = "d"; sl(2 * i + 2); s(`\`next()\` returns ${t[i]}${t[2 * i + 2] ? ` and prepares the left side of ${t[2 * i + 2]}` : ""}.`); }
        f(tree(t, m), row("returned", chips(out, range(0, 4, "d"))), "!Sorted output on demand, with never more than one path in memory.");
    });
    widget("all-t32-feed", "Merging three users' tweets", (f) => {
        const T = { ann: [[1, "a1"], [4, "a2"]], bob: [[2, "b1"], [6, "b2"]], cat: [[5, "c1"]] };
        const p = { ann: 1, bob: 1, cat: 0 }, out = [];
        const s = (u, n) => f(panes(Object.entries(T).map(([k, l]) => [k, l.map(([t, x]) => `${t}: ${x}`), { ...range(p[k] + 1, 5, "m"), [p[k]]: k === u ? "a" : "c" }])), row("feed", chips(out)), n);
        s("", "Blue tweets are in the heap: the newest unread one of each user.");
        for (;;) {
            const u = Object.keys(T).filter((k) => p[k] >= 0).sort((a, b) => T[b][p[b]][0] - T[a][p[a]][0])[0];
            if (!u) break;
            out.push(T[u][p[u]][1]);
            s(u, `Newest is ${T[u][p[u]][1]} by ${u}. ${p[u] ? "Their next older tweet enters the heap." : "They have no older tweets."}`);
            p[u] -= 1;
        }
        f(row("feed", chips(out, range(0, 4, "d"))), "!Newest first, and we could have stopped after any number of tweets.");
    });

    widget("all-t33-tree", "Work per level for N = 8", [["merge", "2T(N/2) + N", 2, (n) => n], ["one", "1T(N/2) + N", 1, (n) => n], ["visit", "2T(N/2) + 1", 2, () => 1]].map(([value, label, a, w]) => ({ value, label, run: (f) => {
        const mk = (n, d, D) => ({ t: w(n), s: d === D ? "a" : d < D ? "d" : "", c: n > 1 ? Array.from({ length: a }, () => mk(n / 2, d + 1, D)) : [] });
        const L = [];
        f(ntree(mk(8, 0, -1), 600, 58), "Each node shows the work it does itself, without its calls.");
        for (let d = 0; d < 4; d += 1) {
            const c = a ** d, x = w(8 / 2 ** d);
            L.push(c * x);
            f(ntree(mk(8, 0, d), 600, 58), row("per level", chips(L, { [d]: "a" })), `Level ${d}: ${c} call(s) with work ${x} each, ${c * x} in total.`);
        }
        const t = L.reduce((p, q) => p + q, 0);
        f(ntree(mk(8, 0, 9), 600, 58), row("total", chips([t], { 0: "d" })), { merge: "!Every level costs 8. Four levels give 32, which is `N log N + N`.", one: "!The work halves on each level: 15 in total, less than `2N`. The root dominates, so `O(N)`.", visit: "!The work doubles on each level: 15 in total. The leaves dominate, so `O(N)`." }[value]);
    } })));
    widget("all-t33-master", "Three cases of the Master Theorem", (f) => {
        f(row("compare", chips(["a", "b^d"])), "`T(N) = a T(N/b) + N^d`. Does the work grow or shrink from level to level?");
        [["Binary search", 1, 2, 0], ["Merge sort", 2, 2, 1], ["Karatsuba", 3, 2, 1], ["Quickselect", 1, 2, 1], ["Tree traversal", 2, 2, 0]].forEach(([n, a, b, d]) => {
            const r = a / b ** d;
            f(bars([0, 1, 2, 3].map((k) => Math.round(100 * r ** k) / 100), range(0, 3, r === 1 ? "d" : r > 1 ? "a" : "c")), row("a / b^d", chips([r])), `${n}: \`a = ${a}\` and \`b^d = ${b ** d}\`. ${r === 1 ? "Every level costs the same: multiply by `log N`." : r > 1 ? "Each level costs more than the last: the leaves win." : "Each level costs less: the root wins."}`);
        });
        f(row("rule", chips(["a < b^d: root", "a = b^d: all levels", "a > b^d: leaves"], range(0, 2, "d"))), "!Bars show the relative work per level. The one question is whether they rise, stay flat or fall.");
    });
    widget("all-t33-measure", "cost(N) = 2 cost(N/2) + N", (f) => {
        const c = {};
        f(row("cost", kv(c)), "`cost(1) = 1`. Build the larger values from the smaller ones.");
        c[1] = 1;
        for (let n = 2; n <= 64; n *= 2) { c[n] = 2 * c[n / 2] + n; f(row("cost", kv(c, { [Math.log2(n)]: "a" })), `\`cost(${n}) = 2 * ${c[n / 2]} + ${n} = ${c[n]}\`, and \`N log2 N + N = ${n * Math.log2(n) + n}\`.`); }
        f(row("cost", kv(c, range(0, 6, "d"))), "!The counted cost equals `N log2 N + N` exactly. Measuring small cases is a quick way to check a formula.");
    });
    widget("all-t33-depth", "Chain or balanced tree", [
        { value: "half", label: "Split in the middle", run: (f) => {
            const mk = (n, D, d = 1) => ({ t: n, s: d === D ? "a" : d < D ? "d" : "", c: n > 1 ? [mk(Math.floor(n / 2), D, d + 1), mk(Math.ceil(n / 2), D, d + 1)] : [] });
            f(ntree(mk(8, 0), 560, 56), "Eight elements. Each node shows how many elements it sums.");
            for (let D = 1; D <= 4; D += 1) f(ntree(mk(8, D), 560, 56), `${D} frame(s) deep.`);
            f(ntree(mk(8, 9), 560, 56), "!Depth 4 for 8 elements, and only 21 for a million. The stack is safe.");
        } },
        { value: "chain", label: "First plus rest", run: (f) => {
            const s = [];
            f(panes([["call stack", s, {}, true]]), "Each call handles one element and waits for the rest.");
            for (let n = 8; n > 0; n -= 1) { s.push(`sum of ${n}`); f(panes([["call stack", s, { [s.length - 1]: "a" }, true]]), `${s.length} frame(s) are waiting.`); }
            f(panes([["call stack", s, range(0, 7, "o"), true]]), "!Depth 8 for 8 elements. A million elements would need a million frames and overflow the stack.");
        } },
    ]);

    widget("all-t34-gcd", "gcd(252, 105)", (f) => {
        let a = 252, b = 105;
        const h = [];
        f(row("a, b", chips([a, b])), "Replace `(a, b)` by `(b, a % b)` until the second number is 0.");
        while (b) {
            const q = Math.floor(a / b), r = a % b;
            h.push(`${a} = ${q} * ${b} + ${r}`);
            f(row("a, b", chips([a, b], { 0: "a", 1: "c" })), row("steps", chips(h, { [h.length - 1]: "a" })), `${a} divided by ${b} leaves ${r}.`);
            [a, b] = [b, r];
        }
        f(row("a, b", chips([a, b], { 0: "d" })), "The remainder is 0, so the last divisor is the answer.");
        f(row("gcd", chips([a], { 0: "d" })), "!`gcd = 21` after three divisions. Every step keeps the set of common divisors unchanged.");
    });
    widget("all-t34-tiles", "Tiling a 48 x 18 rectangle", (f) => {
        const K = 9;
        let x = 0, y = 0, w = 48, h = 18, body = "";
        const s = (n) => f(svgHTML(460, 180, boxHTML(6, 6, 48 * K, 18 * K, "", "n-idle") + body), n);
        s("Fill the rectangle with squares that are as large as possible.");
        const st = ["n-act", "n-cmp", "n-done"];
        let k = 0;
        while (w && h) {
            const e = Math.min(w, h), n = Math.floor(Math.max(w, h) / e);
            for (let i = 0; i < n; i += 1) { body += boxHTML(6 + x * K, 6 + y * K, e * K, e * K, e, st[k]); if (w >= h) { x += e; w -= e; } else { y += e; h -= e; } }
            s(`${n} square(s) with side ${e}. ${w && h ? `A strip of ${w} x ${h} is left.` : "Nothing is left over."}`);
            k += 1;
        }
        s("!The last square has side 6. Squares of side 6 can tile the whole rectangle, so `gcd(48, 18) = 6`.");
    });
    widget("all-t34-power", "3^13 mod 7", (f) => {
        let r = 1, x = 3, n = 13, e = 1;
        f(row("exponent", bitRow("1101")), "13 is `1101` in binary: `3^13 = 3^8 * 3^4 * 3^1`.");
        for (let i = 3; i >= 0; i -= 1) {
            const b = n & 1, p = r;
            if (b) r = (r * x) % 7;
            f(row("exponent", bitRow("1101", { [i]: "a" })), row("square", chips([`3^${e} = ${x}`])), row("result", chips([r], b ? { 0: "d" } : {})), b ? `The bit is 1: \`${p} * ${x} % 7 = ${r}\`.` : "The bit is 0, so the result stays the same.");
            x = (x * x) % 7;
            e *= 2;
            n >>= 1;
        }
        f(row("result", chips([r], { 0: "d" })), "!`3^13 % 7 = 3` in four steps. For an exponent of `10^18` it takes about 60 steps.");
    });
    widget("all-t34-remainders", "Remainders of prefix sums, k = 5", (f) => {
        const a = [4, 5, 0, -2, -3, 1], s = [1, 0, 0, 0, 0];
        let p = 0, c = 0;
        f(cells(a), row("seen by remainder", cells(s)), row("count", chips([0])), "The empty prefix has remainder 0.");
        a.forEach((v, i) => {
            p = (((p + v) % 5) + 5) % 5;
            c += s[p];
            const o = s[p];
            s[p] += 1;
            f(cells(a, { [i]: "a" }), row("seen by remainder", cells(s, { [p]: "a" })), row("count", chips([c], o ? { 0: "c" } : {})), `The prefix now has remainder ${p}. It appeared ${o} time(s) before, so add ${o}.`);
        });
        f(row("count", chips([c], { 0: "d" })), "!7 subarrays. Equal remainders cancel out, which leaves a multiple of 5 in between.");
    });

    const sieveGrid = (n, m) => { const r = []; for (let i = 0; i < n; i += 10) r.push(Array.from({ length: 10 }, (_, j) => i + j)); const k = {}; Object.entries(m).forEach(([x, v]) => { k[`${Math.floor(x / 10)},${x % 10}`] = v; }); return grid(r, k); };
    widget("all-t35-sieve", "Crossing out multiples up to 29", (f) => {
        const m = { 0: "m", 1: "m" };
        f(sieveGrid(30, m), "0 and 1 are not primes. All others might be.");
        [2, 3, 5].forEach((p) => {
            m[p] = "d";
            const h = [];
            for (let x = p * p; x < 30; x += p) if (!m[x]) h.push(x);
            f(sieveGrid(30, { ...m, [p]: "a", ...Object.fromEntries(h.map((x) => [x, "c"])) }), `${p} is still there, so it is prime. Cross out its multiples from \`${p} * ${p} = ${p * p}\`.`);
            h.forEach((x) => { m[x] = "m"; });
        });
        for (let x = 2; x < 30; x += 1) if (!m[x]) m[x] = "d";
        f(sieveGrid(30, m), "`7 * 7 = 49` is beyond the table, so we are finished.");
        f(sieveGrid(30, m), "!Ten primes remain. Only 2, 3 and 5 had to do any work.");
    });
    widget("all-t35-sieve-marks", "Two ways to find primes below 20", [
        { value: "sieve", label: "Sieve", run: (f) => {
            const m = { 0: "m", 1: "m" };
            let w = 0;
            f(sieveGrid(20, m), row("steps", chips([0])), "Count every crossing-out as one step.");
            [2, 3].forEach((p) => { for (let x = p * p; x < 20; x += p) { w += 1; const a = m[x]; m[x] = "m"; if (x % (p * 2) === 0 || p === 3) f(sieveGrid(20, { ...m, [p]: "a", [x]: "c" }), row("steps", chips([w])), a ? `${x} was crossed out before.` : `Cross out ${x}, a multiple of ${p}.`); } });
            for (let x = 2; x < 20; x += 1) if (!m[x]) m[x] = "d";
            f(sieveGrid(20, m), row("steps", chips([w], { 0: "d" })), `!Only ${w} steps. The number of steps grows almost like N.`);
        } },
        { value: "trial", label: "Trial division", run: (f) => {
            const m = { 0: "m", 1: "m" };
            let w = 0;
            f(sieveGrid(20, m), row("steps", chips([0])), "Every division counts as one step.");
            for (let x = 2; x < 20; x += 1) { let ok = true; for (let d = 2; d * d <= x; d += 1) { w += 1; if (x % d === 0) { ok = false; break; } } m[x] = ok ? "d" : "m"; if (x > 8) f(sieveGrid(20, { ...m, [x]: ok ? "d" : "o" }), row("steps", chips([w])), `${x} is ${ok ? "prime: every divisor up to its square root failed" : "not prime"}.`); }
            f(sieveGrid(20, m), row("steps", chips([w], { 0: "c" })), `!${w} steps. Primes are the expensive ones, because all divisors must be tried.`);
        } },
    ]);
    widget("all-t35-spf", "Factorising 60 with the table", (f) => {
        let x = 60;
        const S = { 60: 2, 30: 2, 15: 3, 5: 5 }, o = [];
        f(row("smallest prime factor", kv(S)), "The table stores one prime factor for each number.");
        while (x > 1) { const p = S[x]; o.push(p); f(row("smallest prime factor", kv(S, { [Object.keys(S).indexOf(String(x))]: "a" })), row("factors", chips(o, { [o.length - 1]: "d" })), `\`spf[${x}] = ${p}\`, so divide: \`${x} / ${p} = ${x / p}\`.`); x /= p; }
        f(row("divisors", chips(["2: 0 to 2", "3: 0 to 1", "5: 0 to 1"])), "`60 = 2^2 * 3 * 5`. A divisor picks one exponent for each prime.");
        f(row("divisors", chips(["3 * 2 * 2 = 12"], { 0: "d" })), "!Four look-ups gave the factors, and the exponents gave the 12 divisors without listing them.");
    });
    widget("all-t35-pascal", "Pascal's triangle", (f) => {
        const R = [[1]];
        const g = (m) => { const w = 5; return grid(R.map((r) => [...r, ...Array(w - r.length).fill("")]), m, [R.map((_, i) => `n=${i}`), [0, 1, 2, 3, 4].map((i) => `r=${i}`)]); };
        f(g({ "0,0": "a" }), "There is one way to choose nothing from nothing.");
        for (let n = 1; n < 5; n += 1) {
            R.push(Array.from({ length: n + 1 }, (_, j) => (R[n - 1][j - 1] || 0) + (R[n - 1][j] || 0)));
            const j = n > 1 ? 1 : 0;
            f(g({ ...Object.fromEntries(R[n].map((_, k) => [`${n},${k}`, "d"])), [`${n},${j}`]: "a", [`${n - 1},${j}`]: "c", ...(j ? { [`${n - 1},${j - 1}`]: "c" } : {}) }), j ? `\`${n}C1 = ${R[n - 1][0]} + ${R[n - 1][1]} = ${R[n][1]}\`: the last item is chosen or it is not.` : "Row 1: choose the single item, or not.");
        }
        f(g({ "4,2": "d" }), "!`4C2 = 3 + 3 = 6`. Every value is the sum of the two above it, so no division is needed.");
    });

    const bitsOf = (x, n = 4) => (x >>> 0).toString(2).padStart(n, "0").slice(-n);
    const bitRow = (s, m = {}) => grid([Array.from(s)], Object.fromEntries(Object.entries(m).map(([k, v]) => [`0,${k}`, v])));
    widget("all-t36-ops", "Basic operations on 10 = 1010", (f) => {
        const x = 10;
        f(row("x", bitRow(bitsOf(x))), "Bits are numbered from the right: bit 0 is the last one.");
        [["Set bit 0", "|", 1, x | 1], ["Clear bit 1", "& ~", 2, x & ~2], ["Toggle bit 3", "^", 8, x ^ 8], ["Lowest set bit", "& -x", 0, x & -x], ["Drop the lowest set bit", "& (x - 1)", 0, x & (x - 1)]].forEach(([n, o, m, r]) => {
            const a = bitsOf(x), b = bitsOf(r), d = {};
            for (let i = 0; i < 4; i += 1) if (a[i] !== b[i]) d[i] = "a";
            f(row("x", bitRow(a)), ...(m ? [row(`mask`, bitRow(bitsOf(m)))] : []), row("result", bitRow(b, d)), `${n}: \`x ${o}${m ? ` ${m}` : ""}\` gives ${r}.`);
        });
        f(row("x", bitRow(bitsOf(x), range(0, 3, "d"))), "!Each operation touches all bits in one step. A mask chooses which ones matter.");
    });
    widget("all-t36-xor", "XOR of [4, 1, 2, 1, 2]", (f) => {
        const a = [4, 1, 2, 1, 2];
        let x = 0;
        f(cells(a), row("xor", bitRow(bitsOf(0, 3))), "Start with 0.");
        a.forEach((v, i) => {
            const p = x;
            x ^= v;
            f(cells(a, { ...range(0, i - 1, "m"), [i]: "a" }), row("value", bitRow(bitsOf(v, 3))), row("xor", bitRow(bitsOf(x, 3))), `\`${p} ^ ${v} = ${x}\`${i > 2 ? `. The pair of ${v}s has cancelled` : ""}.`);
        });
        f(cells(a, { 0: "d" }), row("xor", chips([x], { 0: "d" })), "!Only 4 has no partner. The order of the elements does not matter.");
    });
    widget("all-t36-two", "Two single numbers in [1, 2, 1, 3, 2, 5]", (f) => {
        const a = [1, 2, 1, 3, 2, 5];
        f(cells(a), "XOR of all elements: pairs cancel and `3 ^ 5` remains.");
        f(cells(a), row("3 ^ 5", bitRow(bitsOf(6, 3))), "`011 ^ 101 = 110`. The two numbers differ in bits 1 and 2.");
        f(cells(a), row("3 ^ 5", bitRow(bitsOf(6, 3), { 1: "a" })), "Take the lowest set bit: bit 1.");
        f(cells(a, { 1: "a", 3: "a", 4: "a", 0: "c", 2: "c", 5: "c" }), "Split: 2, 3, 2 have bit 1 set, and 1, 1, 5 do not. Pairs always stay together.");
        f(row("bit set", chips([2, 3, 2], { 1: "d" })), row("bit clear", chips([1, 1, 5], { 2: "d" })), "XOR each group separately: `2 ^ 3 ^ 2 = 3` and `1 ^ 1 ^ 5 = 5`.");
        f(row("answer", chips([3, 5], { 0: "d", 1: "d" })), "!One differing bit turned the problem into two copies of the easy one.");
    });
    widget("all-t36-kernighan", "Counting the ones in 44", (f) => {
        let x = 44, c = 0;
        f(row("x", bitRow(bitsOf(x, 6))), row("count", chips([0])), "44 is `101100`.");
        while (x) {
            const y = x & (x - 1);
            const a = bitsOf(x, 6), b = bitsOf(y, 6);
            c += 1;
            f(row("x", bitRow(a, { [[...a].findIndex((q, i) => q !== b[i])]: "a" })), row("x - 1", bitRow(bitsOf(x - 1, 6))), row("x & (x - 1)", bitRow(b)), row("count", chips([c])), `The lowest 1 of ${x} disappears, which leaves ${y}.`);
            x = y;
        }
        f(row("count", chips([c], { 0: "d" })), "Now x is 0, so stop.");
        f(row("count", chips([c], { 0: "d" })), "!Three rounds for three set bits. The zeros cost nothing.");
    });
    widget("all-t36-masks", "Counting through the subsets of {a, b, c}", (f) => {
        const o = [];
        f(row("mask c b a", bitRow("000")), "Three elements, so count from 0 to 7.");
        for (let m = 0; m < 8; m += 1) {
            const s = ["a", "b", "c"].filter((_, i) => (m >> i) & 1).join("") || "{}";
            o.push(s);
            const b = bitsOf(m, 3);
            f(row("mask c b a", bitRow(b, Object.fromEntries([...b].map((x, i) => [i, x === "1" ? "a" : ""])))), row("subsets", chips(o, { [m]: "a" })), `${m} is \`${b}\`: ${s === "{}" ? "the empty set" : `the subset ${s}`}.`);
        }
        f(row("subsets", chips(o, range(0, 7, "d"))), "!All 8 subsets, each exactly once. The mask can also be used as an array index.");
    });

    const kadane = (f, a, end) => {
        let c = a[0], b = a[0], s = 0, L = 0, R = 0;
        f(cells(a, { 0: "a" }), row("current / best", chips([c, b])), "Start with the first element.");
        for (let i = 1; i < a.length; i += 1) {
            const p = c, r = c < 0;
            if (r) { c = a[i]; s = i; } else c += a[i];
            const u = c > b;
            if (u) { b = c; L = s; R = i; }
            f(cells(a, { ...range(s, i, "w"), [i]: "a" }), row("current / best", chips([c, b], u ? { 1: "d" } : {})), `${r ? `The sum ${p} is negative, so drop it and restart at ${a[i]}` : `Extend: \`${p} ${a[i] < 0 ? "-" : "+"} ${Math.abs(a[i])} = ${c}\``}.${u ? " A new best." : ""}`);
        }
        f(cells(a, range(L, R, "d")), row("best", chips([b], { 0: "d" })), `!${end}`);
    };
    widget("all-t37-classic", "Extend or restart", (f) => kadane(f, [3, -5, 4, -1, 2], "The best subarray is `[4, -1, 2]` with sum 5. After -5 the old sum was a burden, so it was dropped."));
    widget("all-t37-max", "Kadane on nine numbers", (f) => kadane(f, [-2, 1, -3, 4, -1, 2, 1, -5, 4], "The best sum is 6, from index 3 to 6. Every element was looked at once."));
    widget("all-t37-flip", "Flip one segment of 1001011", (f) => {
        const s = "1001011", v = [...s].map((c) => (c === "0" ? 1 : -1));
        let c = 0, g = 0, st = 0, L = 0, R = -1;
        f(row("bits", cells(s)), row("gain", cells(v)), "Flipping a 0 gains 1, and flipping a 1 loses 1. There are 4 ones now.");
        v.forEach((x, i) => {
            c += x;
            const z = c < 0;
            if (z) c = 0;
            if (c > g) { g = c; L = st; R = i; }
            f(row("bits", cells(s, z ? { [i]: "o" } : range(st, i, "w", { [i]: "a" }))), row("current / best gain", chips([c, g])), z ? "The gain fell below 0, so start again after this bit." : `The gain of this segment is ${c}.`);
            if (z) st = i + 1;
        });
        f(row("bits", cells([...s].map((b, i) => (i >= L && i <= R ? 1 - b : b)), range(L, R, "d"))), row("ones", chips([4 + g], { 0: "d" })), "!Flipping index 1 to 2 gains 2: `4 + 2 = 6` ones.");
    });
    widget("all-t37-run", "Longest increasing run", (f) => {
        const a = [5, 3, 4, 7, 6, 8];
        let c = 1, b = 1;
        f(cells(a, { 0: "a" }), row("current / best", chips([1, 1])), "A single element is a run of length 1.");
        for (let i = 1; i < 6; i += 1) {
            const k = a[i] > a[i - 1];
            c = k ? c + 1 : 1;
            b = Math.max(b, c);
            f(cells(a, { ...range(i - c + 1, i, "w"), [i]: k ? "a" : "o" }), row("current / best", chips([c, b])), k ? `\`${a[i]} > ${a[i - 1]}\`: extend to length ${c}.` : `\`${a[i]} < ${a[i - 1]}\`: the run breaks, so restart with length 1.`);
        }
        f(cells(a, range(1, 3, "d")), row("best", chips([b], { 0: "d" })), "!The longest run is `[3, 4, 7]`. Change the comparison and the same loop answers another question.");
    });
    widget("all-t37-product", "Largest and smallest product", (f) => {
        const a = [2, 3, -2, 4, -1];
        let h = 2, l = 2, b = 2;
        f(cells(a, { 0: "a" }), row("high / low / best", chips([2, 2, 2])), "Keep the largest and the smallest product that end here.");
        for (let i = 1; i < 5; i += 1) {
            const o = [a[i], h * a[i], l * a[i]];
            h = Math.max(...o);
            l = Math.min(...o);
            const u = h > b;
            b = Math.max(b, h);
            f(cells(a, { [i]: "a" }), row("alone / high * x / low * x", chips(o)), row("high / low / best", chips([h, l, b], u ? { 2: "d" } : {})), `${a[i] < 0 ? "A negative value swaps the extremes. " : ""}High is ${h} and low is ${l}.`);
        }
        f(cells(a, range(0, 4, "d")), row("best", chips([b], { 0: "d" })), "!The product is 48. Without the low value -48 we would have missed it at the last step.");
    });

    widget("all-t38-contribution", "In how many subarrays is each element?", (f) => {
        const a = ["A", "B", "C", "D"];
        f(cells(a), "Four elements and 10 subarrays. Count per element, not per subarray.");
        a.forEach((x, i) => f(cells(a, { ...range(0, i - 1, "c"), ...range(i + 1, 3, "w"), [i]: "a" }), row("starts * ends", chips([`${i + 1} * ${4 - i} = ${(i + 1) * (4 - i)}`])), `${x} is included when the start is in \`0..${i}\` and the end is in \`${i}..3\`.`));
        f(row("appearances", chips([4, 6, 6, 4], range(0, 3, "d"))), "!Middle elements appear most often. Multiplying replaces listing all subarrays.");
    });
    widget("all-t38-total", "Sum of all subarray sums of [5, -2, 4, 1]", (f) => {
        const a = [5, -2, 4, 1];
        let t = 0;
        f(cells(a), row("total", chips([0])), "Each element adds its value times its number of appearances.");
        a.forEach((v, i) => { const k = (i + 1) * (4 - i); t += v * k; f(cells(a, { [i]: "a" }), row("appearances", chips([`${i + 1} * ${4 - i} = ${k}`])), row("total", chips([t], { 0: "c" })), `\`${v} * ${k} = ${v * k}\`, and the total is ${t}.`); });
        f(cells(a, range(0, 3, "d")), row("total", chips([t], { 0: "d" })), "!Four multiplications instead of ten subarrays.");
    });
    widget("all-t38-diff", "Three updates on five zeros", (f) => {
        const d = [0, 0, 0, 0, 0, 0];
        f(row("marks", cells(d)), "Six slots: one more than the array.");
        [[1, 3, 2], [2, 4, 3], [0, 2, -2]].forEach(([l, r, v]) => { d[l] += v; d[r + 1] -= v; f(row("marks", cells(d, { [l]: "a", [r + 1]: "o" })), `Add ${v} to ${l}..${r}: \`${v}\` at index ${l} and \`${-v}\` at index ${r + 1}.`); });
        const o = [];
        let s = 0;
        for (let i = 0; i < 5; i += 1) { s += d[i]; o.push(s); f(row("marks", cells(d, { [i]: "a" })), row("array", cells([...o, ...Array(5 - o.length).fill("")], { [i]: "d" })), `The running sum is ${s}.`); }
        f(row("array", cells(o, range(0, 4, "d"))), "!The result is `[-2, 0, 3, 5, 3]`. Each update cost two marks, no matter how wide it was.");
    });
    widget("all-t38-rectangle", "Rectangle (1,1) to (2,2)", (f) => {
        const g = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
        const R = (a, b, c, d, m) => { const o = {}; for (let i = a; i <= c; i += 1) for (let j = b; j <= d; j += 1) o[`${i},${j}`] = m; return o; };
        f(grid(g, R(1, 1, 2, 2, "a")), "We want the sum of the four marked cells.");
        f(grid(g, R(0, 0, 2, 2, "c")), row("sum", chips([45])), "Start with the whole rectangle: 45.");
        f(grid(g, { ...R(1, 0, 2, 2, "c"), ...R(0, 0, 0, 2, "o") }), row("sum", chips([39])), "Remove the part above: `45 - 6 = 39`.");
        f(grid(g, { ...R(1, 1, 2, 2, "c"), ...R(0, 0, 0, 2, "m"), ...R(0, 0, 2, 0, "o") }), row("sum", chips([27])), "Remove the part on the left: `39 - 12 = 27`.");
        f(grid(g, { ...R(1, 1, 2, 2, "c"), "0,0": "a" }), row("sum", chips([28])), "Cell (0,0) was removed twice, so add it back: `27 + 1 = 28`.");
        f(grid(g, R(1, 1, 2, 2, "d")), row("sum", chips([28], { 0: "d" })), "!`5 + 6 + 8 + 9 = 28`. Four look-ups answer a rectangle of any size.");
    });
    widget("all-t38-minimums", "Where is each element the minimum?", (f) => {
        const a = [3, 1, 2, 4];
        let t = 0;
        f(cells(a), row("total", chips([0])), "Each element reaches left and right until it meets a smaller one.");
        a.forEach((v, i) => { let l = i, r = i; while (l > 0 && a[l - 1] > v) l -= 1; while (r < 3 && a[r + 1] >= v) r += 1; const k = (i - l + 1) * (r - i + 1); t += v * k; f(cells(a, range(l, r, "w", { [i]: "a" })), row("total", chips([t], { 0: "c" })), `${v} is the minimum in \`${i - l + 1} * ${r - i + 1} = ${k}\` subarray(s), which adds ${v * k}.`); });
        f(row("total", chips([t], { 0: "d" })), "!The total is 17. The stack finds all borders in one pass.");
    });

    const voting = (f, a, end) => {
        let c = "-", n = 0;
        f(cells(a), row("candidate / count", chips([c, n])), "No candidate yet.");
        a.forEach((v, i) => {
            const nw = !n;
            if (nw) c = v;
            const s = v === c;
            n += s ? 1 : -1;
            f(cells(a, { ...range(0, i - 1, "m"), [i]: s ? "a" : "o" }), row("candidate / count", chips([c, n], { 0: "c" })), nw ? `The count was 0, so ${v} becomes the candidate.` : s ? `${v} supports the candidate: ${n}.` : `${v} cancels one vote: ${n}.`);
        });
        f(row("majority", chips([c], { 0: "d" })), `!${end}`);
    };
    widget("all-t39-vote", "Votes cancel in pairs", (f) => voting(f, ["A", "B", "A", "C", "A"], "A survives. Two other votes can cancel only two of its three votes."));
    widget("all-t39-majority", "Majority of [2, 2, 1, 1, 1, 2, 2]", (f) => voting(f, [2, 2, 1, 1, 1, 2, 2], "2 is the majority. The candidate changed twice, but the element with more than half of the votes always wins."));
    widget("all-t39-marking", "Signs as a visited list", (f) => {
        const a = [4, 3, 2, 7, 8, 2, 3, 1], d = [];
        f(cells(a), "Value `v` marks index `v - 1` by making it negative.");
        for (let k = 0; k < 8; k += 1) {
            const i = Math.abs(a[k]) - 1;
            const s = a[i] < 0;
            if (s) d.push(i + 1); else a[i] = -a[i];
            f(cells(a, { [k]: "c", [i]: s ? "o" : "a" }), row("duplicates", chips(d)), s ? `Value ${i + 1}: index ${i} is already negative, so ${i + 1} is a duplicate.` : `Value ${i + 1}: mark index ${i}.`);
        }
        f(cells(a, { 4: "d", 5: "d" }), row("missing", chips([5, 6], { 0: "d", 1: "d" })), "Indexes 4 and 5 are still positive: nobody pointed to them.");
        f(cells(a.map(Math.abs)), row("duplicates", chips(d)), row("missing", chips([5, 6])), "!Duplicates 2 and 3, missing 5 and 6. The signs replaced a visited set.");
    });
    widget("all-t39-shuffle", "Fisher-Yates with example picks 1, 0, 2, 0", (f) => {
        const a = ["A", "B", "C", "D", "E"], p = { 4: 1, 3: 0, 2: 2, 1: 0 };
        f(cells(a), "Draw one of the remaining elements and place it at the end.");
        for (let i = 4; i > 0; i -= 1) {
            const j = p[i];
            f(cells(a, { ...range(0, i, "w"), ...range(i + 1, 4, "d"), [j]: "a" }), `Pick a random index from 0 to ${i}. In this example it is ${j}.`);
            [a[i], a[j]] = [a[j], a[i]];
            f(cells(a, range(i, 4, "d")), `Swap it to index ${i}. That position is final.`);
        }
        f(cells(a, range(0, 4, "d")), "!`5 * 4 * 3 * 2 = 120` equally likely sequences of picks, one for each of the 120 orders.");
    });

    widget("all-t40-transpose", "Rows become columns", (f) => {
        const m = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
        f(grid(m, { "0,0": "d", "1,1": "d", "2,2": "d" }), "The diagonal stays where it is.");
        [[0, 1], [0, 2], [1, 2]].forEach(([r, c]) => {
            f(grid(m, { [`${r},${c}`]: "a", [`${c},${r}`]: "a" }), `Swap \`(${r}, ${c})\` with \`(${c}, ${r})\`.`);
            [m[r][c], m[c][r]] = [m[c][r], m[r][c]];
        });
        f(grid(m), "!Three swaps, one for each cell above the diagonal. Visiting all cells would swap everything back.");
    });
    widget("all-t40-rotate", "A quarter turn", [
        { value: "two", label: "Transpose, then reverse rows", run: (f) => {
            const m = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
            f(grid(m, { "0,0": "a", "0,1": "a", "0,2": "a" }), "The top row must end up as the right column.");
            const t = m[0].map((_, c) => m.map((r) => r[c]));
            f(grid(t, { "0,0": "a", "1,0": "a", "2,0": "a" }), "After the transpose it is the left column.");
            t.forEach((r, i) => { r.reverse(); f(grid(t, { [`${i},0`]: "c", [`${i},1`]: "c", [`${i},2`]: "a" }), `Reverse row ${i}.`); });
            f(grid(t, { "0,2": "d", "1,2": "d", "2,2": "d" }), "!1, 2, 3 is now the right column. Two easy steps replaced one tricky formula.");
        } },
        { value: "four", label: "Four cells at a time", run: (f) => {
            const m = [[1, 2, 3], [4, 5, 6], [7, 8, 9]], d = {};
            f(grid(m), "Cells move in cycles of four.");
            [0, 1].forEach((c) => {
                const p = [[0, c], [c, 2], [2, 2 - c], [2 - c, 0]];
                f(grid(m, { ...d, ...Object.fromEntries(p.map((x) => [x.join(","), "a"])) }), `Cycle ${c + 1}: ${p.map(([r, k]) => m[r][k]).join(" -> ")} -> back.`);
                const v = p.map(([r, k]) => m[r][k]);
                p.forEach(([r, k], i) => { m[r][k] = v[(i + 3) % 4]; d[`${r},${k}`] = "d"; });
                f(grid(m, d), "Each value moved one place along the cycle.");
            });
            f(grid(m, { ...d, "1,1": "d" }), "!Two cycles moved eight cells, and the centre stays. Every cell was written once.");
        } },
    ]);
    widget("all-t40-spiral", "Spiral order", (f) => {
        const m = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]], d = {}, o = [];
        let t = 0, b = 2, l = 0, r = 3;
        f(grid(m), "Four borders: top, right, bottom and left.");
        const w = (p, n) => { const a = {}; p.forEach(([i, j]) => { o.push(m[i][j]); a[`${i},${j}`] = "a"; }); f(grid(m, { ...d, ...a }), row("read", chips(o)), n); p.forEach((x) => { d[x.join(",")] = "m"; }); };
        const R = (x, y) => Array.from({ length: Math.abs(y - x) + 1 }, (_, i) => (x < y ? x + i : x - i));
        while (t <= b && l <= r) {
            w(R(l, r).map((j) => [t, j]), "Read the top row, then move the top border down."); t += 1;
            if (t <= b) w(R(t, b).map((i) => [i, r]), "Read the right column, then move the right border left."); r -= 1;
            if (t <= b && l <= r) { w(R(r, l).map((j) => [b, j]), "Read the bottom row backward, then move the bottom border up."); b -= 1; }
            if (l <= r && t <= b) { w(R(b, t).map((i) => [i, l]), "Read the left column upward, then move the left border right."); l += 1; }
        }
        f(grid(m, d), row("read", chips(o, range(0, 11, "d"))), "!The borders crossed, so all 12 cells were read exactly once.");
    });
    widget("all-t40-zeroes", "Notes in the first row and column", (f) => {
        const m = [[1, 2, 3], [4, 0, 6], [7, 8, 9]];
        f(grid(m, { "1,1": "a" }), "Cell (1, 1) is zero. Its row and column must become zero.");
        f(grid([["", 0, ""], [0, 0, ""], ["", "", ""]], { "1,1": "o", "0,1": "o", "1,0": "o" }), "Writing zeros at once is dangerous: they would look like original zeros later.");
        m[1][0] = 0;
        m[0][1] = 0;
        f(grid(m, { "1,1": "a", "1,0": "c", "0,1": "c" }), "Instead write two notes: `(1, 0)` for the row and `(0, 1)` for the column.");
        m[2][1] = 0;
        f(grid(m, { "2,1": "a", "0,1": "c" }), "Second pass from the bottom right: column 1 has a note, so (2, 1) becomes zero.");
        m[1][2] = 0;
        f(grid(m, { "1,2": "a", "1,0": "c" }), "Row 1 has a note, so (1, 2) becomes zero.");
        f(grid(m, { "0,1": "d", "1,0": "d", "1,1": "d", "1,2": "d", "2,1": "d" }), "!Row 1 and column 1 are zero. The matrix stored its own notes: `O(1)` extra memory.");
    });

    widget("all-t41-overlap", "When do two intervals overlap?", (f) => {
        const A = [3, 6];
        [[[0, 2], "ends before A starts: **no overlap**"], [[1, 4], "covers the start of A: they overlap in `[3, 4]`"], [[4, 5], "lies inside A: they overlap in `[4, 5]`"], [[5, 9], "covers the end of A: they overlap in `[5, 6]`"], [[6, 8], "touches A at 6. The problem statement decides"], [[7, 9], "starts after A ends: **no overlap**"]].forEach(([b, t]) => {
            const s = Math.max(3, b[0]), e = Math.min(6, b[1]), k = s < e;
            f(spans([[...A, "A"], [...b, "B"], ...(k ? [[s, e, "both"]] : [])], { 0: "c", 1: k ? "a" : "o", 2: "d" }, 10), `B is \`[${b}]\`: it ${t}.`);
        });
        f(spans([[3, 6, "A"], [1, 4, "B"], [3, 4, "both"]], { 2: "d" }, 10), "!They overlap when each one starts before the other ends. The common part is `[max(starts), min(ends)]`.");
    });
    widget("all-t41-merge", "Merging four intervals", (f) => {
        const v = [[1, 3], [2, 6], [8, 10], [9, 14]], o = [];
        f(spans(v, {}, 16), "Sorted by start. Compare each one only with the last merged interval.");
        v.forEach(([s, e], i) => {
            const l = o.at(-1), k = l && s <= l[1];
            if (k) l[1] = Math.max(l[1], e); else o.push([s, e]);
            f(spans(v, { ...range(0, i - 1, "d"), [i]: "a" }, 16), row("merged", chips(o.map((x) => `[${x}]`), { [o.length - 1]: k ? "c" : "d" })), k ? `\`${s} <= ${l[1] === e ? v[i - 1][1] : l[1]}\`: overlap, so the end becomes ${l[1]}.` : "No overlap with the last one, so start a new group.");
        });
        f(spans(o, range(0, 1, "d"), 16), "!Two intervals remain. After sorting, one comparison per interval is enough.");
    });
    widget("all-t41-insert", "Insert [4, 8]", (f) => {
        const v = [[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]];
        let s = 4, e = 8;
        const m = {};
        f(spans([...v, [s, e, "new"]], { 5: "a" }, 16), "The list is sorted and has no overlaps.");
        v.forEach((x, i) => {
            let t;
            if (x[1] < s) { m[i] = "d"; t = `\`[${x}]\` ends before ${s}: keep it.`; } else if (x[0] <= e) { s = Math.min(s, x[0]); e = Math.max(e, x[1]); m[i] = "o"; t = `\`[${x}]\` overlaps: the new interval grows to \`[${s},${e}]\`.`; } else { m[i] = "d"; t = `\`[${x}]\` starts after ${e}: keep it.`; }
            f(spans([...v, [s, e, "new"]], { ...m, 5: "a" }, 16), t);
        });
        f(spans([[1, 2], [3, 10], [12, 16]], { 0: "d", 1: "a", 2: "d" }, 16), "!Three phases in one pass: before, absorbed, after.");
    });
    widget("all-t41-rooms", "Meeting rooms", [
        { value: "sweep", label: "Sweep line", run: (f) => {
            const v = [[0, 12], [2, 5], [4, 8], [8, 10]];
            const ev = v.flatMap(([s, e], i) => [[s, 1, i], [e, -1, i]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
            let c = 0, p = 0;
            const m = {};
            f(spans(v, {}, 12, 0), row("running / peak", chips([0, 0])), "A vertical line moves through time.");
            ev.forEach(([t, d, i]) => { c += d; p = Math.max(p, c); m[i] = d > 0 ? "a" : "d"; f(spans(v, { ...m }, 12, t), row("running / peak", chips([c, p], { [d > 0 && c === p ? 1 : 0]: "c" })), `Time ${t}: a meeting ${d > 0 ? "starts" : "ends"}. ${c} running.`); });
            f(spans(v, range(0, 3, "d"), 12), row("rooms", chips([p], { 0: "d" })), "!The peak is 3 rooms. At time 8 a meeting ended before the next one started, so no fourth room was needed.");
        } },
        { value: "heap", label: "Heap of end times", run: (f) => {
            const v = [[0, 12], [2, 5], [4, 8], [8, 10]];
            let h = [];
            f(spans(v, {}, 12), row("end times", chips(h)), "Handle the meetings in order of start.");
            v.forEach(([s, e], i) => { const r = h.length && h[0] <= s, o = h[0]; if (r) h.shift(); h = [...h, e].sort((a, b) => a - b); f(spans(v, { ...range(0, i - 1, "d"), [i]: "a" }, 12, s), row("end times", chips(h, { [h.indexOf(e)]: "a" })), r ? `The earliest room is free at ${o}, so reuse it.` : i ? `The earliest room is busy until ${o}. Open a new one.` : "Open the first room."); });
            f(spans(v, range(0, 3, "d"), 12), row("rooms", chips([h.length], { 0: "d" })), "!Three rooms. Only the earliest end time ever matters, and the heap has it on top.");
        } },
    ]);
    widget("all-t41-intersect", "When are both free?", (f) => {
        const a = [[0, 2], [5, 10], [13, 23]], b = [[1, 5], [8, 12], [15, 24]], o = [];
        let i = 0, j = 0;
        f(spans([...a, ...b], {}, 24), "The first three bars belong to A and the last three to B.");
        while (i < 3 && j < 3) {
            const s = Math.max(a[i][0], b[j][0]), e = Math.min(a[i][1], b[j][1]);
            if (s <= e) o.push(`[${s},${e}]`);
            const x = a[i][1] < b[j][1];
            f(spans([...a, ...b], { [i]: "a", [3 + j]: "c" }, 24), row("both free", chips(o)), `\`[${a[i]}]\` and \`[${b[j]}]\`: ${s <= e ? `common part \`[${s},${e}]\`` : "no common part"}. ${x ? "A" : "B"} ends first, so move ${x ? "A" : "B"}.`);
            if (x) i += 1; else j += 1;
        }
        f(row("both free", chips(o, range(0, 3, "d"))), "!Each step finished one interval for good, so the time is `O(N + M)`.");
    });

    widget("all-t42-halves", "One half is always sorted", (f) => {
        const A = [1, 2, 3, 4, 5, 6, 7];
        f(bars(A), "A sorted array. Now rotate it and cut it in the middle each time.");
        [2, 3, 5, 6].forEach((k) => {
            const a = [...A.slice(k), ...A.slice(0, k)];
            const l = a[0] <= a[3];
            f(bars(a, { ...range(0, 3, l ? "d" : "o"), ...range(l ? 4 : 3, 6, l ? "o" : "d") }), `Rotated by ${k}: \`${a[0]} ${l ? "<=" : ">"} ${a[3]}\`, so the ${l ? "left" : "right"} half is sorted.`);
        });
        f(bars([4, 5, 6, 7, 1, 2, 3], range(0, 3, "d")), "!The break can only be in one half. The other half is sorted, and there a range check decides everything.");
    });
    widget("all-t42-rotated", "Search in [4, 5, 6, 7, 0, 1, 2]", [0, 5].map((t) => ({ value: `${t}`, label: `target ${t}`, run: (f) => {
        const a = [4, 5, 6, 7, 0, 1, 2];
        let lo = 0, hi = 6;
        const st = (m = {}) => cells(a, { ...range(0, lo - 1, "m"), ...range(hi + 1, 6, "m"), ...m }, lo === hi ? { [lo]: "lo=hi" } : { [lo]: "lo", [hi]: "hi" });
        f(st(), `Look for ${t}.`);
        while (lo <= hi) {
            const m = (lo + hi) >> 1;
            if (a[m] === t) { f(st({ [m]: "d" }), `\`mid = ${m}\` holds ${t}.`); return f(st({ [m]: "d" }), `!Found at index ${m}. Every step kept the only half that could contain the target.`); }
            const L = a[lo] <= a[m];
            const [x, y] = L ? [lo, m] : [m, hi];
            const inn = L ? a[lo] <= t && t < a[m] : a[m] < t && t <= a[hi];
            f(st({ ...range(x, y, "c"), [m]: "a" }), `\`mid = ${m}\`, value ${a[m]}. The ${L ? "left" : "right"} half \`${a[x]}..${a[y]}\` is sorted, and ${t} is ${inn ? "inside" : "not inside"}.`);
            if (L === inn) hi = m - 1; else lo = m + 1;
            f(st(), `Continue in the ${L === inn ? "left" : "right"} half.`);
        }
        return undefined;
    } })));
    widget("all-t42-minimum", "Finding the smallest element", (f) => {
        const a = [4, 5, 6, 7, 0, 1, 2];
        let lo = 0, hi = 6;
        f(bars(a, { 6: "c" }), "Compare the middle with the last element of the range.");
        while (lo < hi) {
            const m = (lo + hi) >> 1, g = a[m] > a[hi];
            f(bars(a, { ...range(0, lo - 1, "o"), ...range(hi + 1, 6, "o"), [m]: "a", [hi]: "c" }), `\`${a[m]} ${g ? ">" : "<="} ${a[hi]}\`: ${g ? "the middle belongs to the front part, so the smallest is to the right" : "the smallest is here or to the left"}.`);
            if (g) lo = m + 1; else hi = m;
        }
        f(bars(a, { [lo]: "d" }), `\`lo\` and \`hi\` meet at index ${lo}.`);
        f(bars(a, { [lo]: "d" }), `!The smallest element is at index ${lo}, so the array was rotated ${lo} places.`);
    });
    widget("all-t42-peak", "Walking uphill", (f) => {
        const a = [1, 2, 1, 3, 5, 6, 4];
        let lo = 0, hi = 6;
        f(bars(a), "The array is not sorted, but its slope still guides us.");
        while (lo < hi) {
            const m = (lo + hi) >> 1, u = a[m] < a[m + 1];
            f(bars(a, { ...range(0, lo - 1, "o"), ...range(hi + 1, 6, "o"), [m]: "a", [m + 1]: "c" }), `\`${a[m]} ${u ? "<" : ">"} ${a[m + 1]}\`: ${u ? "uphill to the right, so a peak must be there" : "downhill, so a peak is here or to the left"}.`);
            if (u) lo = m + 1; else hi = m;
        }
        f(bars(a, { [lo]: "d" }), "One element is left.");
        f(bars(a, { [lo]: "d" }), `!Index ${lo} is a peak. We did not need the highest one, and no other half had to be checked.`);
    });
    widget("all-t42-jump", "Looking for 55 in 5, 10, ..., 80", [
        { value: "jump", label: "Jump search", run: (f) => {
            const a = Array.from({ length: 16 }, (_, i) => (i + 1) * 5);
            f(row("A", chips(a)), "16 elements, so jump in blocks of 4.");
            let lo = 0;
            while (a[lo + 3] < 55) { f(row("A", chips(a, { [lo + 3]: "a" })), `The block ends with ${a[lo + 3]}, which is too small. Jump on.`); lo += 4; }
            f(row("A", chips(a, { ...range(lo, lo + 3, "c"), [lo + 3]: "a" })), `This block ends with ${a[lo + 3]}. The target can only be here.`);
            for (let i = lo; a[i - 1] !== 55; i += 1) f(row("A", chips(a, { ...range(lo, lo + 3, "c"), [i]: a[i] === 55 ? "d" : "a" })), a[i] === 55 ? "Found." : `${a[i]} is not the target.`);
            f(row("A", chips(a, { 10: "d" })), "!Three block checks and three single steps. The cost is `O(sqrt N)`, with only one move backward.");
        } },
        { value: "inter", label: "Interpolation search", run: (f) => {
            const a = Array.from({ length: 16 }, (_, i) => (i + 1) * 5);
            f(row("A", chips(a)), "The values rise evenly from 5 to 80.");
            f(row("A", chips(a, { 0: "c", 15: "c" })), "55 lies `(55 - 5) / (80 - 5) = 2/3` of the way from the first to the last value.");
            f(row("A", chips(a, { 10: "a" })), "So look 2/3 of the way along the indexes: `0 + 15 * 2/3 = 10`.");
            f(row("A", chips(a, { 10: "d" })), "!Found with the first check. On uneven data the guess can be bad, and the worst case is `O(N)`.");
        } },
    ]);

    const answerSearch = (f, lo, hi, works, say, first, end) => {
        const A = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i), L0 = lo;
        const m = {};
        f(row("answers", chips(A)), first);
        while (lo < hi) {
            const x = (lo + hi) >> 1, w = works(x);
            A.forEach((v, i) => { if (w ? v >= x : v <= x) m[i] = w ? "d" : "o"; });
            f(row("answers", chips(A, { ...m, [x - L0]: "a" })), ...(say(x).stage || []), `Try ${x}: ${say(x).text} ${w ? "It works, so every larger answer works too." : "It fails, so every smaller answer fails too."}`);
            if (w) hi = x; else lo = x + 1;
        }
        f(row("answers", chips(A, { ...m, [lo - L0]: "d" })), `!${end}`);
    };
    widget("all-t43-border", "Finding the first yes", (f) => {
        const n = 15, b = 10;
        let lo = 1, hi = n;
        const m = {};
        const g = (k = {}) => row("works?", chips(Array.from({ length: n }, (_, i) => i + 1), { ...m, ...k }));
        f(g(), "Hidden rule: some limit works, and everything above it works as well.");
        while (lo < hi) { const x = (lo + hi) >> 1, w = x >= b; for (let i = 1; i <= n; i += 1) if (w ? i >= x : i <= x) m[i - 1] = w ? "d" : "o"; f(g({ [x - 1]: "a" }), `Check ${x}: ${w ? "yes. All larger values are yes" : "no. All smaller values are no"}.`); if (w) hi = x; else lo = x + 1; }
        f(g({ [lo - 1]: "d" }), `!The first yes is ${lo}. Four checks were enough for 15 possible answers.`);
    });
    widget("all-t43-ship", "Parcels 3, 2, 2, 4, 1, 4 in 3 days", (f) => {
        const w = [3, 2, 2, 4, 1, 4];
        const plan = (c) => { const d = [[]]; let l = 0; w.forEach((x) => { if (l + x > c) { d.push([]); l = 0; } d.at(-1).push(x); l += x; }); return d; };
        answerSearch(f, 4, 16, (c) => plan(c).length <= 3, (c) => ({ stage: [panes(plan(c).map((d, i) => [`day ${i + 1}`, d]))], text: `${plan(c).length} day(s) needed.` }), "The capacity is between 4 (heaviest parcel) and 16 (all at once).", "The smallest capacity is 6. Four greedy checks replaced trying all 13 capacities.");
    });
    widget("all-t43-cows", "Three cows in stalls 1, 2, 4, 8, 9", (f) => {
        const s = [1, 2, 4, 8, 9];
        let lo = 1, hi = 8;
        f(cells(s), row("lo / hi", chips([lo, hi])), "A small distance is easy and a large one is hard. Find the largest that works.");
        while (lo < hi) {
            const g = (lo + hi + 1) >> 1;
            const p = [0];
            s.forEach((x, i) => { if (x - s[p.at(-1)] >= g) p.push(i); });
            const w = p.length >= 3;
            if (w) lo = g; else hi = g - 1;
            f(cells(s, Object.fromEntries(p.map((i) => [i, w ? "d" : "o"])), Object.fromEntries(p.map((i) => [i, "cow"]))), row("lo / hi", chips([lo, hi])), `Distance ${g}: ${p.length} cow(s) fit. ${w ? "It works, so try a larger one." : "Too few, so try a smaller one."}`);
        }
        f(cells(s, { 0: "d", 2: "d", 3: "d" }, { 0: "cow", 2: "cow", 3: "cow" }), "!The largest smallest distance is 3, with cows at 1, 4 and 8.");
    });
    widget("all-t43-bananas", "Piles 3, 6, 7, 11 in 8 hours", (f) => {
        const p = [3, 6, 7, 11];
        answerSearch(f, 1, 11, (k) => p.reduce((s, x) => s + Math.ceil(x / k), 0) <= 8, (k) => { const h = p.map((x) => Math.ceil(x / k)); return { stage: [row("hours per pile", chips(h))], text: `${h.join(" + ")} = ${h.reduce((a, b) => a + b)} hours.` }; }, "The speed is between 1 and the largest pile, 11.", "The smallest speed is 4. With speed 3 she would need 10 hours.");
    });
    widget("all-t43-kth", "Eighth smallest value", (f) => {
        const m = [[1, 5, 9], [10, 11, 13], [12, 13, 15]];
        let lo = 1, hi = 15;
        f(grid(m), row("lo / hi", chips([lo, hi])), "Guess a value and count how many cells are not larger.");
        while (lo < hi) {
            const x = (lo + hi) >> 1, k = {};
            let c = 0;
            m.forEach((r, i) => r.forEach((v, j) => { if (v <= x) { k[`${i},${j}`] = "c"; c += 1; } }));
            if (c >= 8) hi = x; else lo = x + 1;
            f(grid(m, k), row("lo / hi", chips([lo, hi])), `Guess ${x}: ${c} cells. ${c >= 8 ? "At least 8, so the answer is this or smaller." : "Fewer than 8, so the answer is larger."}`);
        }
        f(grid(m, { "1,2": "d", "2,1": "d" }), "!The answer is 13. The count only rises at values that exist, so the search ends on a real cell value.");
    });

    widget("all-t44-sort", "Splitting and merging [5, 2, 4, 1]", (f) => {
        const mk = (a) => ({ a, t: a.join(" "), c: a.length > 1 ? [mk(a.slice(0, a.length / 2)), mk(a.slice(a.length / 2))] : [] });
        const T = mk([5, 2, 4, 1]);
        const lv = (d, n = T, k = 0) => (k === d ? [n] : n.c.flatMap((x) => lv(d, x, k + 1)));
        const s = (D, m) => { const cut = (n, k) => ({ t: n.t, s: n.s, c: k < D ? n.c.map((x) => cut(x, k + 1)) : [] }); f(ntree(cut(T, 0), 460, 70, 25), m); };
        s(0, "Four unsorted elements.");
        s(1, "Split in half.");
        s(2, "Split again. Single elements are already sorted.");
        lv(2).forEach((n) => { n.s = "d"; });
        lv(1).forEach((n) => { n.t = [...n.a].sort().join(" "); n.s = "a"; });
        s(2, "Merge the pairs: `2 5` and `1 4`.");
        lv(1).forEach((n) => { n.s = "d"; });
        T.t = "1 2 4 5";
        T.s = "a";
        s(2, "Merge both halves: compare 2 with 1, 2 with 4, 5 with 4.");
        T.s = "d";
        s(2, "!Two levels of merging with four steps each: `N log N = 8`.");
    });
    widget("all-t44-merge", "Merging [2, 4, 5] and [1, 3, 7]", (f) => {
        const a = [2, 4, 5], b = [1, 3, 7], o = [];
        let i = 0, j = 0;
        const s = (n, x) => f(row("left", cells(a, { ...range(0, i - 1, "m"), ...(i < 3 ? { [i]: "a" } : {}) })), row("right", cells(b, { ...range(0, j - 1, "m"), ...(j < 3 ? { [j]: "a" } : {}) })), row("merged", chips(o, x)), n);
        s("Both halves are sorted. Compare only the two front elements.");
        while (i < 3 && j < 3) { const l = a[i] <= b[j], p = a[i], q = b[j]; o.push(l ? a[i++] : b[j++]); s(`\`${p} ${l ? "<=" : ">"} ${q}\`: take ${o.at(-1)} from the ${l ? "left" : "right"}.`, { [o.length - 1]: "d" }); }
        o.push(...a.slice(i), ...b.slice(j));
        i = j = 3;
        s("One half is empty, so append the rest of the other.");
        f(row("merged", chips(o, range(0, 5, "d"))), "!Six elements were placed with five comparisons. A merge is always linear.");
    });
    widget("all-t44-inversions", "Counting while merging [2, 4, 8] and [1, 3, 5]", (f) => {
        const a = [2, 4, 8], b = [1, 3, 5], o = [];
        let i = 0, j = 0, c = 0;
        const s = (n, m = {}) => f(row("left", cells(a, { ...range(0, i - 1, "m"), ...m })), row("right", cells(b, range(0, j - 1, "m"))), row("inversions", chips([c], Object.keys(m).length ? { 0: "c" } : {})), n);
        s("Every left element stands before every right element in the original array.");
        while (i < 3 && j < 3) {
            if (a[i] <= b[j]) { o.push(a[i]); i += 1; s(`Take ${o.at(-1)} from the left. No new inversion.`); } else { o.push(b[j]); j += 1; c += 3 - i; s(`Take ${o.at(-1)} from the right. All ${3 - i} remaining left elements are larger: add ${3 - i}.`, range(i, 2, "o")); }
        }
        s("The rest of the left half causes no further inversions.");
        f(row("inversions", chips([c], { 0: "d" })), `!${c} inversions between the halves, counted in blocks instead of one pair at a time.`);
    });
    widget("all-t44-list", "Sorting 4 -> 2 -> 1 -> 3", (f) => {
        f(list([4, 2, 1, 3], { 0: "a", 1: "c" }, { 0: "slow", 1: "fast" }), "`fast` starts one node ahead of `slow`.");
        f(list([4, 2, 1, 3], { 1: "a", 3: "c" }, { 1: "slow", 3: "fast" }), "`slow` moved one step and `fast` two. `fast` is at the end.");
        f(list([4, 2, 1, 3], {}, {}, { 1: "x" }), "Cut the list after `slow`.");
        f(list([4, 2, 1, 3], {}, {}, { 0: "x", 1: "x", 2: "x" }), "Cut both parts again: four single nodes.");
        f(list([2, 4, 1, 3], range(0, 3, "c"), {}, { 1: "x" }), "Merge the pairs by relinking: `2 -> 4` and `1 -> 3`.");
        f(list([1, 2, 3, 4], range(0, 3, "a")), "Merge the two halves.");
        f(list([1, 2, 3, 4], range(0, 3, "d")), "!No index and no buffer were needed. For linked lists merge sort is the natural choice.");
    });

    const lomuto = (f, a, lo, hi, done, more = "") => {
        let b = lo;
        f(bars(a, { ...done, [hi]: "w" }), `The pivot is ${a[hi]} (violet). Collect smaller values on the left.${more}`);
        for (let i = lo; i < hi; i += 1) {
            const s = a[i] < a[hi];
            if (s) { [a[i], a[b]] = [a[b], a[i]]; b += 1; }
            f(bars(a, { ...done, ...range(lo, b - 1, "c"), [hi]: "w", [s ? b - 1 : i]: "a" }), s ? `${a[b - 1]} is smaller, so it joins the small part.` : `${a[i]} is not smaller, so it stays.`);
        }
        [a[b], a[hi]] = [a[hi], a[b]];
        done[b] = "d";
        f(bars(a, done), `Put the pivot ${a[b]} on the border. It is in its final place.`);
        return b;
    };
    widget("all-t45-partition", "One partition step", (f) => {
        const a = [7, 2, 9, 4, 3, 5];
        lomuto(f, a, 0, 5, {});
        f(bars(a, { 0: "c", 1: "c", 2: "c", 3: "d", 4: "o", 5: "o" }), "!Everything on the left is smaller and everything on the right is larger. Both sides can now be sorted separately.");
    });
    widget("all-t45-schemes", "Lomuto and Hoare on [7, 2, 9, 4, 3]", [
        { value: "lomuto", label: "Lomuto, full sort", run: (f) => {
            const a = [7, 2, 9, 4, 3], d = {};
            const go = (l, h) => { if (l > h) return; if (l === h) { d[l] = "d"; f(bars(a, d), `${a[l]} is alone, so it is in place.`); return; } const p = lomuto(f, a, l, h, d); go(l, p - 1); go(p + 1, h); };
            go(0, 4);
            f(bars(a, range(0, 4, "d")), "!Every partition fixed one pivot for good. Nothing had to be merged.");
        } },
        { value: "hoare", label: "Hoare, one partition", run: (f) => {
            const a = [7, 2, 5, 4, 3];
            const v = 5;
            let i = 0, j = 4;
            f(cells(a, { 2: "w" }, { 2: "pivot" }), "Take the middle element 5 as pivot (the example uses 5 instead of 9).");
            for (;;) {
                while (a[i] < v) i += 1;
                while (a[j] > v) j -= 1;
                f(cells(a, { [i]: "a", [j]: "c" }, i === j ? { [i]: "i=j" } : { [i]: "i", [j]: "j" }), i < j ? `\`i\` stops at ${a[i]} (not smaller) and \`j\` at ${a[j]} (not larger). Swap them.` : "The pointers met or crossed, so stop.");
                if (i >= j) break;
                [a[i], a[j]] = [a[j], a[i]];
                i += 1;
                j -= 1;
            }
            f(cells(a, { ...range(0, j, "d"), ...range(j + 1, 4, "o") }), `!Left part up to index ${j}: values \`<= ${v}\`. Right part: values \`>= ${v}\`. Few swaps, but the pivot need not be on the border.`);
        } },
    ]);
    widget("all-t45-colours", "Three-way partition", (f) => {
        const a = [2, 0, 2, 1, 1, 0];
        let l = 0, m = 0, h = 5;
        const s = (n) => { const t = {}; [[l, "low"], [m, "mid"], [h, "high"]].forEach(([i, x]) => { t[i] = t[i] ? `${t[i]},${x}` : x; }); f(cells(a, { ...range(0, l - 1, "d"), ...range(l, m - 1, "c"), ...range(h + 1, 5, "o"), ...(m <= h ? { [m]: "a" } : {}) }, t), n); };
        s("Green: zeros. Blue: ones. Red: twos. The rest is unknown.");
        while (m <= h) {
            if (a[m] === 0) { [a[l], a[m]] = [a[m], a[l]]; l += 1; m += 1; s("A 0: swap it to the front, and move `low` and `mid`."); } else if (a[m] === 1) { m += 1; s("A 1 is already in the right zone. Move `mid`."); } else { [a[m], a[h]] = [a[h], a[m]]; h -= 1; s("A 2: swap it to the back. `mid` stays, because the new element is unknown."); }
        }
        f(cells(a, { 0: "d", 1: "d", 2: "c", 3: "c", 4: "o", 5: "o" }), "!One pass sorted three values. The unknown zone shrank with every step.");
    });
    widget("all-t45-select", "Second largest of [3, 2, 1, 5, 6, 4]", (f) => {
        const a = [3, 2, 1, 5, 6, 4], out = {};
        let lo = 0, hi = 5;
        f(bars(a), "In sorted order the second largest is at index `6 - 2 = 4`.");
        for (;;) {
            const v = a[hi];
            let b = lo;
            f(bars(a, { ...out, ...range(lo, hi, "c"), [hi]: "w" }), `Search indexes ${lo} to ${hi} with pivot ${v}.`);
            for (let i = lo; i < hi; i += 1) if (a[i] < v) { [a[i], a[b]] = [a[b], a[i]]; b += 1; }
            [a[b], a[hi]] = [a[hi], a[b]];
            f(bars(a, { ...out, [b]: "a" }), `After the partition ${v} is at index ${b}. ${b === 4 ? "That is the index we want." : b < 4 ? "Too far left, so ignore everything up to here." : "Too far right, so ignore everything from here on."}`);
            if (b === 4) { f(bars(a, { ...out, 4: "d" }), `!The answer is ${a[4]}. Only one side was followed each time, so the expected cost is \`O(N)\`.`); break; }
            if (b < 4) { for (let i = lo; i <= b; i += 1) out[i] = "o"; lo = b + 1; } else { for (let i = b; i <= hi; i += 1) out[i] = "o"; hi = b - 1; }
        }
    });

    const shell = (f, a, end) => {
        f(bars(a), "Large values at the front would take many small steps to reach the end.");
        for (let g = a.length >> 1; g; g >>= 1) {
            const p = [...a];
            for (let i = g; i < a.length; i += 1) for (let j = i; j >= g && a[j - g] > a[j]; j -= g) [a[j], a[j - g]] = [a[j - g], a[j]];
            const c = ["a", "c", "w", "o"];
            f(bars(p, g > 1 ? Object.fromEntries(p.map((_, i) => [i, c[i % g]])) : range(0, a.length - 1, "c")), g > 1 ? `Gap ${g}: bars of the same colour form one list, and each list is sorted separately.` : "Gap 1: a normal insertion sort, but the array is almost sorted by now.");
            f(bars(a), `After the round with gap ${g}: ${p.filter((x, i) => x !== a[i]).length} value(s) moved.`);
        }
        f(bars(a, range(0, a.length - 1, "d")), `!${end}`);
    };
    widget("all-t46-shell", "Gaps 4, 2 and 1", (f) => shell(f, [8, 7, 6, 5, 4, 3, 2, 1], "Even reversed input is sorted in three rounds, because the first round moved every value by four places at once."));
    widget("all-t46-shell-gaps", "Shell sort on [9, 8, 3, 7, 5, 6, 4, 1]", (f) => shell(f, [9, 8, 3, 7, 5, 6, 4, 1], "Each round leaves less work for the next. The last round needs only a few short shifts."));
    widget("all-t46-heap", "Heap sort on [4, 10, 3, 5, 1]", (f) => {
        const a = [4, 10, 3, 5, 1], d = {};
        const sd = (i, n) => { for (;;) { let b = i; [2 * i + 1, 2 * i + 2].forEach((c) => { if (c < n && a[c] > a[b]) b = c; }); if (b === i) return; [a[i], a[b]] = [a[b], a[i]]; i = b; } };
        f(tree(a), cells(a), "The array read as a tree.");
        sd(1, 5);
        sd(0, 5);
        f(tree(a, { 0: "a" }), cells(a, { 0: "a" }), "Build a max-heap. The largest value 10 is at the top.");
        for (let e = 4; e > 0; e -= 1) {
            [a[0], a[e]] = [a[e], a[0]];
            d[e] = "d";
            f(tree(a, { ...d, 0: "c" }), cells(a, { ...d, 0: "c" }), `Swap the top with index ${e}: ${a[e]} is in its final place.`);
            sd(0, e);
            if (e > 1) f(tree(a, { ...d, 0: "a" }), cells(a, { ...d, 0: "a" }), `Sift down. The largest remaining value is ${a[0]}.`);
        }
        f(cells(a, range(0, 4, "d")), "!Sorted in place. Heap and sorted part shared one array, so no extra memory was needed.");
    });
    widget("all-t46-largest", "Ordering 3, 30, 34, 5, 9", (f) => {
        const a = ["3", "30", "34", "5", "9"];
        f(row("numbers", chips(a)), "Compare two numbers by joining them both ways.");
        [["3", "30"], ["3", "34"], ["30", "34"], ["34", "5"], ["5", "9"]].forEach(([x, y]) => { const k = +(x + y) > +(y + x); f(row("compare", chips([x + y, y + x], { [k ? 0 : 1]: "d" })), `\`${x + y}\` or \`${y + x}\`? ${k ? x : y} goes first.`); });
        const s = [...a].sort((x, y) => +(y + x) - +(x + y));
        f(row("order", chips(s)), "Any sorting algorithm can use this comparison.");
        f(row("result", chips([s.join("")], { 0: "d" })), "!The result is 9534330. The comparator states the goal directly, which is safer than inventing a rule.");
    });
    widget("all-t46-timsort", "Runs in [1, 2, 5, 9, 3, 4, 8, 7]", (f) => {
        const a = [1, 2, 5, 9, 3, 4, 8, 7];
        f(cells(a), "Look for pieces that are already ascending.");
        f(cells(a, { ...range(0, 3, "a"), ...range(4, 6, "c"), 7: "d" }), "Three runs: `1 2 5 9`, `3 4 8` and `7`.");
        f(row("runs", chips(["1 2 5 9", "3 4 8", "7"], { 0: "a", 1: "a" })), "Merge the first two runs.");
        f(row("runs", chips(["1 2 3 4 5 8 9", "7"], { 0: "a", 1: "a" })), "Merge the result with the last run.");
        f(cells([1, 2, 3, 4, 5, 7, 8, 9], range(0, 7, "d")), "!Two merges instead of the seven that plain merge sort makes. Sorted input would need none.");
    });

    widget("all-t47-counting", "Counting values from 0 to 4", (f) => {
        const a = [3, 1, 0, 3, 4, 1], c = [0, 0, 0, 0, 0];
        f(row("input", cells(a)), row("count", cells(c)), "One counter per possible value. The index is the value.");
        a.forEach((v, i) => { c[v] += 1; f(row("input", cells(a, { [i]: "a" })), row("count", cells(c, { [v]: "a" })), `Value ${v}: raise counter ${v} to ${c[v]}.`); });
        const o = [];
        c.forEach((n, v) => { for (let k = 0; k < n; k += 1) o.push(v); });
        f(row("count", cells(c)), row("output", cells(o, range(0, 5, "d"))), "Write each value as often as it was counted.");
        f(row("output", cells(o, range(0, 5, "d"))), "!Sorted without comparing two elements: `O(N + K)`.");
    });
    widget("all-t47-place", "Stable placement", (f) => {
        const a = ["2a", "0", "2b", "1", "0'"], v = [2, 0, 2, 1, 0], e = [2, 3, 5], o = ["", "", "", "", ""];
        f(row("input", cells(a)), row("block ends", cells(e)), "Two zeros, one 1 and two 2s: the blocks end at 2, 3 and 5.");
        for (let i = 4; i >= 0; i -= 1) { e[v[i]] -= 1; o[e[v[i]]] = a[i]; f(row("input", cells(a, { [i]: "a" })), row("block ends", cells(e, { [v[i]]: "c" })), row("output", cells(o, { [e[v[i]]]: "d" })), `\`${a[i]}\` goes to index ${e[v[i]]}, the last free place in its block.`); }
        f(row("output", cells(o, range(0, 4, "d"))), "!`2a` still stands before `2b`. Going from right to left kept equal values in order.");
    });
    widget("all-t47-radix", "Three rounds of radix sort", (f) => {
        let a = [170, 45, 75, 90, 802, 24, 2, 66];
        f(row("start", chips(a)), "Sort by the last digit first.");
        ["ones", "tens", "hundreds"].forEach((n, k) => {
            const p = 10 ** k, b = {};
            a.forEach((x) => { (b[Math.floor(x / p) % 10] ??= []).push(x); });
            f(row("numbers", chips(a)), panes(Object.entries(b).map(([d, l]) => [`digit ${d}`, l])), `Drop each number into the bucket of its ${n} digit.`);
            a = Object.values(b).flat();
            f(row("collected", chips(a, range(0, 7, "c"))), `Collect the buckets in order. The numbers are now sorted by their last ${k + 1} digit(s).`);
        });
        f(row("sorted", chips(a, range(0, 7, "d"))), "!Three rounds for three digits. Each round kept the order of the previous one, because buckets are stable.");
    });
    widget("all-t47-bucket", "Five values, five buckets", (f) => {
        const a = [0.42, 0.32, 0.77, 0.52, 0.12, 0.48], b = [[], [], [], [], []];
        const s = (i, n) => f(panes(b.map((l, k) => [`${k * 20}-${k * 20 + 19}%`, l, k === i ? { [l.length - 1]: "a" } : {}])), n);
        s(-1, "Each bucket covers one fifth of the range from 0 to 1.");
        a.forEach((x) => { const k = Math.floor(x * 5); b[k].push(x); s(k, `\`${x} * 5\`, rounded down, is ${k}.`); });
        b.forEach((l) => l.sort((x, y) => x - y));
        s(-1, "Sort inside the buckets. They are tiny, so this is almost free.");
        f(row("sorted", chips(b.flat(), range(0, 5, "d"))), "!Join the buckets. With evenly spread values the total cost is `O(N)`.");
    });
    widget("all-t47-cyclic", "Cyclic sort", [
        { value: "sort", label: "Sort 1..N", run: (f) => {
            const a = [3, 1, 5, 4, 2], d = {};
            f(cells(a), "Value `v` belongs at index `v - 1`.");
            for (let i = 0; i < 5; i += 1) { while (a[i] !== i + 1) { const h = a[i] - 1, v = a[i]; f(cells(a, { ...d, [i]: "a", [h]: "c" }), `${v} belongs at index ${h}, so swap it there.`); [a[i], a[h]] = [a[h], a[i]]; d[h] = "d"; } d[i] = "d"; f(cells(a, d), `Index ${i} holds ${i + 1}. Move on.`); }
            f(cells(a, range(0, 4, "d")), "!Every swap brought one value home, so there are at most N swaps.");
        } },
        { value: "missing", label: "First missing positive", run: (f) => {
            const a = [3, 4, -1, 1];
            f(cells(a), "Only values from 1 to 4 have a home.");
            for (let i = 0; i < 4; i += 1) { while (a[i] >= 1 && a[i] <= 4 && a[a[i] - 1] !== a[i]) { const h = a[i] - 1; f(cells(a, { [i]: "a", [h]: "c" }), `${a[i]} belongs at index ${h}: swap.`); [a[i], a[h]] = [a[h], a[i]]; } f(cells(a, { [i]: a[i] === i + 1 ? "d" : "o" }), a[i] === i + 1 ? `Index ${i} is correct.` : `${a[i]} has no home here, so move on.`); }
            f(cells(a, { 0: "d", 1: "o", 2: "d", 3: "d" }), "!Index 1 does not hold 2, so the first missing positive is 2.");
        } },
    ]);

    const grow = (f, s, l, r, onHit) => {
        const m = {};
        while (l >= 0 && r < s.length && s[l] === s[r]) { m[l] = m[r] = "d"; onHit(l, r, { ...m }); l -= 1; r += 1; }
        return [l, r, m];
    };
    widget("all-t48-centres", "Odd and even centres", (f) => {
        [["racecar", 3, 3], ["abba", 1, 2]].forEach(([s, l, r]) => {
            f(cells(s, { [l]: "a", [r]: "a" }), l === r ? "`racecar`: the centre is a letter." : "`abba`: the centre lies between two letters.");
            grow(f, s, l, r, (a, b, m) => { if (b > a) f(cells(s, m), `\`${s[a]} == ${s[b]}\`: a palindrome from index ${a} to ${b}.`); });
        });
        f(cells("abba", range(0, 3, "d")), "!A string of length N has N letter centres and `N - 1` gaps: `2N - 1` in total.");
    });
    widget("all-t48-longest", "Longest palindrome in abaab", [
        { value: "expand", label: "Expand around centres", run: (f) => {
            const s = "abaab";
            let B = [0, 0];
            f(cells(s), "Try every centre, odd and even.");
            for (let c = 1; c < 8; c += 1) {
                const l = c >> 1, r = (c + 1) >> 1;
                let hit = null, mm = {};
                const [L, R] = grow(f, s, l, r, (a, b, m) => { hit = [a, b]; mm = m; });
                if (hit && hit[1] - hit[0] > B[1] - B[0]) B = hit;
                const o = L >= 0 && R < 5 ? { [L]: "o", [R]: "o" } : {};
                f(cells(s, { ...mm, ...o }), row("best", chips([s.slice(B[0], B[1] + 1)], { 0: "c" })), hit ? `Centre ${l === r ? `on index ${l}` : `between ${l} and ${r}`}: it grows to \`${s.slice(hit[0], hit[1] + 1)}\`.` : `Centre between ${l} and ${r}: the letters differ at once.`);
            }
            f(cells(s, range(B[0], B[1], "d")), `!The longest is \`${s.slice(B[0], B[1] + 1)}\`. Every centre started from zero again.`);
        } },
        { value: "manacher", label: "Manacher", run: (f) => {
            const t = "#a#b#a#a#b#", P = [];
            let C = 0, R = 0;
            f(cells(t), "Separators give every palindrome one centre.");
            for (let i = 0; i < t.length; i += 1) {
                const mir = i < R ? Math.min(R - i, P[2 * C - i]) : 0;
                let r = mir + 1;
                while (i - r >= 0 && i + r < t.length && t[i - r] === t[i + r]) r += 1;
                P[i] = r - 1;
                const j = 2 * C - i, ins = i < R;
                if (i) f(cells(t, { ...range(i - P[i], i + P[i], "w"), [i]: "a", ...(ins && mir ? { [j]: "c" } : {}) }), row("radius", cells(P, { [i]: "a" })), ins ? `Position ${i}: the mirror ${j} offers ${mir}${P[i] > mir ? `, then it grows to ${P[i]}` : " and it cannot grow"}.` : `Position ${i} is outside the known palindrome. Expand to radius ${P[i]}.`);
                if (i + P[i] > R) { C = i; R = i + P[i]; }
            }
            const k = P.indexOf(Math.max(...P));
            f(cells(t, range(k - P[k], k + P[k], "d")), `!The largest radius is ${P[k]}, so the longest palindrome has length ${P[k]}: \`baab\`. Mirrors saved most comparisons.`);
        } },
    ]);
    widget("all-t48-count", "Palindromes in aaa", (f) => {
        let c = 0;
        f(cells("aaa"), row("count", chips([0])), "Five centres. Every successful step outward is one more palindrome.");
        for (let k = 0; k < 5; k += 1) grow(f, "aaa", k >> 1, (k + 1) >> 1, (a, b, m) => { c += 1; f(cells("aaa", m), row("count", chips([c], { 0: "c" })), `Centre ${k + 1} of 5: \`${"aaa".slice(a, b + 1)}\` from ${a} to ${b}.`); });
        f(row("count", chips([c], { 0: "d" })), "!Six palindromes. Counting the steps is enough, and no substring was ever copied.");
    });
    widget("all-t48-almost", "One deletion allowed", ["abxcba", "abcda"].map((s) => ({ value: s, label: s, run: (f) => {
        let l = 0, r = s.length - 1;
        const m = {};
        f(cells(s, {}, { [l]: "L", [r]: "R" }), "Compare from both ends.");
        while (l < r && s[l] === s[r]) { m[l] = m[r] = "d"; f(cells(s, m, { [l]: "L", [r]: "R" }), `\`${s[l]} == ${s[r]}\`: move inward.`); l += 1; r -= 1; }
        f(cells(s, { ...m, [l]: "o", [r]: "o" }, { [l]: "L", [r]: "R" }), `\`${s[l]}\` and \`${s[r]}\` differ. One of them must go.`);
        const t = (a, b) => s.slice(a, b + 1), ok = (x) => x === [...x].reverse().join("");
        const A = t(l + 1, r), B = t(l, r - 1);
        f(cells(s, { ...m, [l]: "m", ...range(l + 1, r, ok(A) ? "d" : "c") }), `Without the left letter \`${A}\` remains: ${ok(A) ? "a palindrome" : "not a palindrome"}.`);
        f(cells(s, { ...m, [r]: "m", ...range(l, r - 1, ok(B) ? "d" : "c") }), `Without the right letter \`${B}\` remains: ${ok(B) ? "a palindrome" : "not a palindrome"}.`);
        f(cells(s, ok(A) || ok(B) ? range(0, s.length - 1, "d") : {}), ok(A) || ok(B) ? "!Yes. After the first mismatch only two checks are needed." : "!No. Neither removal helps, so one deletion is not enough.");
    } })));

    const under = (t, p, at, m, pm) => grid([[...t], Array.from(t, (_, i) => p[i - at] ?? "")], { ...Object.fromEntries(Object.entries(m).map(([k, v]) => [`0,${k}`, v])), ...Object.fromEntries(Object.entries(pm).map(([k, v]) => [`1,${+k + at}`, v])) });
    widget("all-t49-naive", "The simple search repeats itself", (f) => {
        const t = "aaaaab", p = "aab";
        let c = 0;
        f(under(t, p, 0, {}, {}), row("comparisons", chips([0])), "Text above, pattern below. Compare at every position.");
        for (let s = 0; s <= 3; s += 1) {
            const m = {}, q = {};
            let j = 0;
            for (; j < 3; j += 1) { c += 1; const ok = t[s + j] === p[j]; m[s + j] = q[j] = ok ? "d" : "a"; if (!ok) break; }
            f(under(t, p, s, m, q), row("comparisons", chips([c])), j === 3 ? `Position ${s}: all letters match.` : `Position ${s}: two letters match, then a mismatch. Move by one and forget everything.`);
        }
        f(row("comparisons", chips([c], { 0: "c" })), "!12 comparisons for 6 letters. Most of them checked an `a` that had been read before.");
    });
    widget("all-t49-rolling", "Rolling hash with letter values", (f) => {
        const t = "abcabcab", v = (x) => x.charCodeAt(0) - 96, h = (s) => [...s].reduce((a, x) => a * 10 + v(x), 0);
        let w = h(t.slice(0, 3));
        const o = [];
        f(cells(t, range(0, 2, "w")), row("window / pattern", chips([w, 312])), "To keep the numbers readable: a = 1, b = 2, c = 3 and base 10. The pattern `cab` is 312.");
        for (let i = 0; i <= 5; i += 1) {
            const k = w === 312;
            if (k) o.push(i);
            f(cells(t, range(i, i + 2, k ? "d" : "w")), row("window / pattern", chips([w, 312], k ? { 0: "d", 1: "d" } : {})), row("matches", chips(o)), k ? `${w} equals 312. Compare the letters to be sure: a match at index ${i}.` : `${w} differs from 312, so no letter has to be compared.`);
            if (i < 5) w = (w - v(t[i]) * 100) * 10 + v(t[i + 3]);
        }
        f(row("matches", chips(o, { 0: "d", 1: "d" })), "!Each slide was one subtraction, one multiplication and one addition, for any pattern length.");
    });
    widget("all-t49-kmp", "KMP: ababc in abababc", (f) => {
        const t = "abababc", p = "ababc", L = [0, 0, 1, 2, 0];
        f(row("pattern", chips([...p])), row("lps", chips(L)), "`abab` ends with `ab`, which is also its beginning. That is why its entry is 2.");
        let j = 0;
        for (let i = 0; i < t.length; i += 1) {
            while (j && t[i] !== p[j]) {
                f(under(t, p, i - j, { ...range(i - j, i - 1, "d"), [i]: "a" }, { ...range(0, j - 1, "d"), [j]: "a" }), row("lps", chips(L, { [j - 1]: "a" })), `\`${t[i]}\` does not match \`${p[j]}\`. Fall back from ${j} to \`lps[${j - 1}] = ${L[j - 1]}\` matched letters.`);
                j = L[j - 1];
            }
            if (t[i] === p[j]) j += 1;
            f(under(t, p, i - j + 1, range(i - j + 1, i, "d"), range(0, j - 1, "d")), `Text index ${i}: ${j} letter(s) match.`);
        }
        f(under(t, p, 2, range(2, 6, "d"), range(0, 4, "d")), "!A match at index 2. The text pointer never moved back, so every text letter was read once.");
    });
    widget("all-t49-period", "The border of abcabcabc", (f) => {
        const s = "abcabcabc", L = [0, 0, 0, 1, 2, 3, 4, 5, 6];
        f(cells(s), row("lps", chips(L)), "The last entry is 6: the first six letters equal the last six.");
        f(row("prefix", cells(s, range(0, 5, "c"))), row("suffix", cells(s, range(3, 8, "c"))), "Prefix and suffix overlap. Shifted by 3, the string matches itself.");
        f(cells(s, { ...range(0, 2, "a") }), "The period is `9 - 6 = 3`, so the unit is `abc`.");
        f(cells(s, { ...range(0, 2, "a"), ...range(3, 5, "c"), ...range(6, 8, "d") }), "3 divides 9, so the unit repeats exactly.");
        f(cells(s, range(0, 8, "d")), "!`abc` three times. For `aba` the period is 2, but 2 does not divide 3, so there is no repetition.");
    });

    widget("all-t50-flow", "Summing [3, 1, 4] in two directions", [
        { value: "down", label: "Top-down: pass the total along", run: (f) => {
            const s = [], a = [3, 1, 4];
            let t = 0;
            f(panes([["call stack", s, {}, true]]), "The total travels down as a parameter.");
            for (let i = 0; i <= 3; i += 1) { s.push(`go(i = ${i}, total = ${t})`); f(panes([["call stack", s, { [i]: i === 3 ? "d" : "a" }, true]]), i < 3 ? `Add ${a[i]} **before** the call: the next total is ${t + a[i]}.` : `The end is reached. The answer ${t} is already complete.`); t += a[i] || 0; }
            f(panes([["call stack", s, range(0, 3, "d"), true]]), "!Nothing is left to do on the way back. Such a recursion turns into a loop easily.");
        } },
        { value: "up", label: "Bottom-up: combine the results", run: (f) => {
            const a = [3, 1, 4], s = [];
            f(panes([["call stack", s, {}, true]]), "The total is built from the return values.");
            for (let i = 0; i <= 3; i += 1) { s.push(i < 3 ? `${a[i]} + ?` : "0"); f(panes([["call stack", s, { [i]: i === 3 ? "d" : "a" }, true]]), i < 3 ? `${a[i]} must wait for the sum of the rest.` : "The empty rest has sum 0."); }
            let t = 0;
            for (let i = 2; i >= 0; i -= 1) { s.pop(); s[i] = `${a[i]} + ${t} = ${a[i] + t}`; t += a[i]; f(panes([["call stack", s, { [i]: "d" }, true]]), `Return ${t}.`); }
            f(panes([["call stack", s, { 0: "d" }, true]]), "!The work happens **after** the call. This is the natural form for trees, because two results can be combined.");
        } },
    ]);
    widget("all-t50-diameter", "Height and best diameter", (f) => {
        const t = [1, 2, 3, 4, 5, null, null, 6], s = {}, m = {};
        f(tree(t), "Every node returns two numbers: its height and the best path below it.");
        const go = (i) => { if (t[i] === null || t[i] === undefined) return [0, 0]; const [a, x] = go(2 * i + 1), [b, y] = go(2 * i + 2); const r = [1 + Math.max(a, b), Math.max(x, y, a + b)]; s[i] = `h${r[0]} b${r[1]}`; f(tree(t, { ...m, [i]: "a" }, { ...s }), `Node ${t[i]}: height \`1 + max(${a}, ${b}) = ${r[0]}\`. The path through it has \`${a} + ${b} = ${a + b}\` edges, and the best is ${r[1]}.`); m[i] = "d"; return r; };
        const r = go(0);
        f(tree(t, { 7: "d", 3: "d", 1: "d", 0: "d", 2: "d" }, s), `!The diameter is ${r[1]}: 6 - 4 - 2 - 1 - 3. One pass was enough, because each node returned everything its parent needed.`);
    });
    widget("all-t50-reroot", "Moving the root", (f) => {
        const g = { at: { 0: [180, 50], 1: [80, 130], 2: [280, 130], 3: [200, 220], 4: [280, 220], 5: [360, 220] }, w: 440, h: 270, edges: [["0", "1"], ["0", "2"], ["2", "3"], ["2", "4"], ["2", "5"]] };
        const z = { 0: 6, 1: 1, 2: 4, 3: 1, 4: 1, 5: 1 }, A = {};
        f(graph(g, {}, {}, Object.fromEntries(Object.entries(z).map(([k, v]) => [k, `size ${v}`]))), "First pass, bottom-up: count the nodes in each subtree.");
        A[0] = 8;
        f(graph(g, { 0: "a" }, {}, { 0: "8" }), "Distances from node 0: `1 + 1 + 2 + 2 + 2 = 8`.");
        [[0, 1], [0, 2], [2, 3], [2, 4], [2, 5]].forEach(([p, c]) => { A[c] = A[p] - z[c] + 6 - z[c]; f(graph(g, { [p]: "c", [c]: "a" }, { [`${p}-${c}`]: "a" }, { ...A }), `From ${p} to ${c}: ${z[c]} node(s) come closer and ${6 - z[c]} move away: \`${A[p]} - ${z[c]} + ${6 - z[c]} = ${A[c]}\`.`); });
        f(graph(g, { 2: "d" }, {}, A), "!All six answers from two passes. Node 2 is the most central one, with sum 6.");
    });
    widget("all-t50-parse", "Parsing 2+3*(4-1)", (f) => {
        const s = [..."2+3*(4-1)"], st = [];
        const show = (i, n, m = "a") => f(cells(s, { [i]: "a" }), panes([["open calls", st, { [st.length - 1]: m }, true]]), n);
        show(-1, "One function per grammar rule: expression, term, factor.");
        st.push("expression: 2 + ?");
        show(1, "`expression` reads the term 2 and sees `+`.");
        st.push("term: 3 * ?");
        show(3, "`term` reads 3 and sees `*`. It must finish before the addition.");
        st.push("factor: ( ... )");
        show(4, "`factor` sees a bracket and calls `expression` again. This is mutual recursion.");
        st.push("expression: 4 - 1");
        show(6, "The inner `expression` reads `4 - 1`.");
        st.pop();
        st.pop();
        st[1] = "term: 3 * (4 - 1)";
        show(8, "The bracket closes. `term` gets its right side.", "d");
        st.pop();
        st[0] = "expression: 2 + (3 * (4 - 1))";
        show(-1, "`expression` gets its right side.", "d");
        f(ntree({ t: "+", s: "d", c: [{ t: "2" }, { t: "*", s: "d", c: [{ t: "3" }, { t: "-", s: "d", c: [{ t: "4" }, { t: "1" }] }] }] }, 420), "!The tree holds the precedence: lower nodes are computed first. The value is 11.");
    });

    widget("all-t51-tail", "Frames for sum(4)", [
        { value: "normal", label: "Normal recursion", run: (f) => {
            const s = [];
            f(panes([["call stack", s, {}, true]]), "`return n + sum(n - 1)`: the addition has to wait.");
            for (let n = 4; n >= 0; n -= 1) { s.push(n ? `sum(${n}): ${n} + ?` : "sum(0): 0"); f(panes([["call stack", s, { [s.length - 1]: "a" }, true]]), n ? `Frame ${s.length} must stay, because an addition is pending.` : "The base case. Five frames are open."); }
            f(panes([["call stack", s, range(0, 4, "o"), true]]), "!The depth equals n. For 100,000 the stack overflows.");
        } },
        { value: "tail", label: "Tail call with frame reuse", run: (f) => {
            let t = 0;
            f(panes([["call stack", ["sum(4, total 0)"], { 0: "a" }, true]]), "`return sum(n - 1, total + n)`: nothing is pending.");
            for (let n = 4; n > 0; n -= 1) { t += n; f(panes([["call stack", [`sum(${n - 1}, total ${t})`], { 0: "a" }, true]]), `Overwrite the frame: \`n = ${n - 1}\`, \`total = ${t}\`.`); }
            f(panes([["call stack", ["sum(0, total 10)"], { 0: "d" }, true]]), "!One frame from start to end. That is what a `while` loop does, and Python and most JavaScript engines leave this conversion to you.");
        } },
    ]);
    widget("all-t51-trampoline", "Bouncing through sum(4)", (f) => {
        let a = 0;
        const h = [];
        f(panes([["call stack", ["trampoline"], {}, true], ["returned steps", h]]), "The trampoline is an ordinary loop.");
        for (let n = 4; n >= 0; n -= 1) {
            f(panes([["call stack", ["trampoline", `total(${n}, ${a})`], { 1: "a" }, true], ["returned steps", h]]), `Run one step: \`total(${n}, ${a})\`.`);
            h.push(n ? `() => total(${n - 1}, ${a + n})` : `value ${a}`);
            f(panes([["call stack", ["trampoline"], {}, true], ["returned steps", h, { [h.length - 1]: n ? "c" : "d" }]]), n ? "It returns the next step and its frame disappears." : "It returns a value, so the loop stops.");
            a += n;
        }
        f(panes([["call stack", ["trampoline"], { 0: "d" }, true], ["returned steps", h]]), "!The stack never held more than two frames. The price is one small function per step.");
    });
    widget("all-t51-cps", "Building and using continuations for 4!", (f) => {
        const k = ["return the result"];
        f(panes([["continuation chain", k, {}, true]]), "`k` says what to do with the result.");
        for (let n = 4; n > 0; n -= 1) { k.push(`multiply by ${n}`); f(panes([["continuation chain", k, { [k.length - 1]: "a" }, true]]), `\`factorial(${n})\`: wrap \`k\` with "multiply by ${n}" and continue with ${n - 1}.`); }
        let r = 1;
        f(panes([["continuation chain", k, {}, true]]), row("result", chips([1])), "`factorial(0)` hands 1 to the chain.");
        for (let n = 1; n <= 4; n += 1) { k.pop(); r *= n; f(panes([["continuation chain", k, {}, true]]), row("result", chips([r], { 0: "c" })), `Multiply by ${n}: ${r}.`); }
        f(row("result", chips([r], { 0: "d" })), "!The chain is a call stack, but it lives on the heap. Its size is limited only by memory.");
    });
    widget("all-t51-frames", "Heights with an explicit stack", (f) => {
        const t = ["a", "b", "c", null, null, "d"], ch = { 0: [1, 2], 2: [5] }, st = [[0, 0]], h = {}, m = {};
        const s = (n) => f(tree(t, m, Object.fromEntries(Object.entries(h).map(([k, v]) => [k, `h=${v}`]))), panes([["stack", st.map(([i, d]) => `${t[i]} ${d ? "(done)" : ""}`.trim()), {}, true]]), n);
        s("Start with the root.");
        while (st.length) {
            const [i, d] = st.pop(), k = ch[i] || [];
            if (d) { h[i] = 1 + Math.max(0, ...k.map((x) => h[x])); m[i] = "d"; s(`\`${t[i]}\` is marked done, so its children have their heights: ${h[i]}.`); } else { st.push([i, 1]); k.forEach((x) => st.push([x, 0])); m[i] = "c"; s(`First visit to \`${t[i]}\`: push it as done${k.length ? `, then its children ${k.map((x) => t[x]).join(" and ")}` : ""}.`); }
        }
        s("!Height 3. The mark \"done\" plays the role of the return address.");
    });

    /* draws a decision tree while a depth-first search walks through it */
    const walkTree = (f, root, W, gap, r, notes) => {
        const all = [];
        const cp = (n) => { const o = { t: n.t, s: n.s, sub: n.sub, c: n.c.map(cp) }; return o; };
        const vis = (n) => ({ ...n, c: n.c.filter((x) => x.on).map(vis) });
        const show = (t, ...ex) => f(ntree(cp(vis(root)), W, gap, r), ...ex, t);
        const go = (n) => { n.on = true; n.s = "a"; const [text, extra = []] = notes(n, all); show(text, ...extra); n.s = n.bad ? "o" : n.leaf ? "d" : "c"; if (n.leaf) all.push(n.v); n.c.forEach(go); if (!n.bad && !n.leaf) n.s = "d"; };
        go(root);
        return { all, show };
    };
    widget("all-t52-pattern", "Choose, explore, unchoose", (f) => {
        const path = [], o = [];
        const s = (n, m = {}) => f(row("path", chips(path, m)), row("results", chips(o, { [o.length - 1]: "d" })), n);
        s("Choose 2 of the letters A, B, C. The path starts empty.");
        const go = (st) => {
            if (path.length === 2) { o.push(path.join("")); s(`The path is complete: store a copy of \`${path.join("")}\`.`); return; }
            for (let i = st; i < 3; i += 1) { path.push("ABC"[i]); s(`**Choose** ${"ABC"[i]}.`, { [path.length - 1]: "a" }); go(i + 1); const x = path.pop(); s(`**Unchoose** ${x}. The path is as it was before.`); }
        };
        go(0);
        f(row("results", chips(o, range(0, 2, "d"))), "!AB, AC and BC. One path was reused for everything, so the memory stayed `O(N)`.");
    });
    widget("all-t52-subsets", "Subsets of [1, 2, 2]", (f) => {
        const a = [1, 2, 2];
        const mk = (p, st) => ({ t: p.length ? p.join("") : "{}", v: p.join("") || "{}", c: a.flatMap((x, i) => (i < st ? [] : i > st && a[i] === a[i - 1] ? [{ t: [...p, x].join(""), bad: true, c: [] }] : [mk([...p, x], i + 1)])) });
        const o = [];
        const { show } = walkTree(f, mk([], 0), 480, 66, 21, (n) => { if (n.bad) return [`A second 2 on the same level would only repeat \`${n.t}\`. Skip it.`, [row("subsets", chips(o))]]; if (!o.includes(n.v)) o.push(n.v); return [`Record \`${n.v}\`.`, [row("subsets", chips(o, { [o.length - 1]: "d" }))]]; });
        show("!Six different subsets. Skipping happens per level, so `22` is still allowed.", row("subsets", chips(o, range(0, 5, "d"))));
    });
    widget("all-t52-combination", "Target 7 from 2, 3, 6, 7", (f) => {
        const a = [2, 3, 6, 7];
        const mk = (t, st, l) => ({ bad: l > 0 && !a.some((x, i) => i >= st && x <= l), t: t || "7", sub: t ? `left ${l}` : "target", leaf: !l, v: "", l, c: l ? a.flatMap((x, i) => (i < st || x > l ? [] : [mk(`+${x}`, i, l - x)])) : [] });
        const { show } = walkTree(f, mk("", 0, 7), 560, 68, 18, (n) => [!n.l ? "Nothing is left: a solution." : n.c.length ? `${n.l} is left. Try candidates that are not smaller than the last one.` : `${n.l} is left, but every allowed candidate is too large. Go back.`]);
        show("!Two solutions: `2 + 2 + 3` and `7`. Branches stopped as soon as a candidate was larger than the rest.");
    });
    widget("all-t52-permutations", "Permutations of 1, 2, 3", [
        { value: "used", label: "Used marks", run: (f) => {
            const mk = (p) => ({ t: p.length ? p[p.length - 1] : "", v: p.join(""), leaf: p.length === 3, c: p.length === 3 ? [] : [1, 2, 3].filter((x) => !p.includes(x)).map((x) => mk([...p, x])) });
            const o = [];
            const { show } = walkTree(f, mk([]), 480, 62, 16, (n) => { if (n.leaf) o.push(n.v); return [n.leaf ? `Complete: \`${n.v}\`.` : n.v ? `\`${n.v}\` is fixed. Try every unused number next.` : "Three choices for the first position.", [row("orders", chips(o))]]; });
            show("!`3 * 2 * 1 = 6` leaves. Each level has one choice fewer.", row("orders", chips(o, range(0, 5, "d"))));
        } },
        { value: "swap", label: "Swap in place", run: (f) => {
            const a = [1, 2, 3], o = [];
            f(cells(a), "Everything before `k` is fixed.");
            const go = (k) => { if (k === 2) { o.push(a.join("")); f(cells(a, range(0, 2, "d")), row("orders", chips(o)), `Only one element is left: \`${a.join("")}\`.`); return; } for (let i = k; i < 3; i += 1) { [a[k], a[i]] = [a[i], a[k]]; f(cells(a, { ...range(0, k - 1, "d"), [k]: "a", ...(i !== k ? { [i]: "c" } : {}) }), row("orders", chips(o)), i === k ? `Keep ${a[k]} at position ${k}.` : `Swap ${a[k]} into position ${k}.`); go(k + 1); [a[k], a[i]] = [a[i], a[k]]; } };
            go(0);
            f(row("orders", chips(o, range(0, 5, "d"))), "!The same six orders without marks or a separate path. Swapping back restored the array each time.");
        } },
    ]);
    widget("all-t52-partitions", "Cutting aab into palindromes", (f) => {
        const s = "aab";
        const mk = (t, st, p) => { const ok = t === [...t].reverse().join(""); return { t: t || "aab", v: p.join("|"), bad: !ok, leaf: ok && st === 3, c: ok && st < 3 || !t ? Array.from({ length: 3 - st }, (_, i) => mk(s.slice(st, st + i + 1), st + i + 1, [...p, s.slice(st, st + i + 1)])) : [] }; };
        const o = [];
        const root = mk("", 0, []);
        root.bad = false;
        root.leaf = false;
        const { show } = walkTree(f, root, 420, 66, 21, (n) => { if (n.leaf) o.push(n.v); return [n === root ? "Choose where the first part ends." : n.bad ? `\`${n.t}\` is not a palindrome. Prune this branch.` : n.leaf ? `The end is reached: \`${n.v}\`.` : `\`${n.t}\` is a palindrome. Continue with the rest.`, [row("results", chips(o))]]; });
        show("!Two ways. Checking each part immediately removed the useless branches.", row("results", chips(o, { 0: "d", 1: "d" })));
    });

    widget("all-t53-prune", "How much does an early check save?", (f) => {
        const n = 4;
        const full = [1, 4, 16, 64, 256], cut = [1, 0, 0, 0, 0];
        const go = (r, p) => { if (r === n) return; for (let c = 0; c < n; c += 1) if (p.every((q, i) => q !== c && Math.abs(q - c) !== r - i)) { cut[r + 1] += 1; go(r + 1, [...p, c]); } };
        go(0, []);
        f(row("level", chips(["0", "1", "2", "3", "4"])), "Four queens on a 4 x 4 board, one per row. How many partial boards are visited?");
        for (let i = 1; i < 5; i += 1) f(row("no checks", chips(full.slice(0, i + 1), { [i]: "a" })), row("with checks", chips(cut.slice(0, i + 1), { [i]: "d" })), `Row ${i}: ${full[i]} boards without checks, ${cut[i]} when attacked cells are skipped.`);
        f(row("total", chips([full.reduce((a, b) => a + b), cut.reduce((a, b) => a + b)], { 0: "a", 1: "d" })), `!${cut.reduce((a, b) => a + b)} boards instead of ${full.reduce((a, b) => a + b)}. A branch cut near the top removes everything below it.`);
    });
    widget("all-t53-queens", "Four queens", (f) => {
        const g = Array.from({ length: 4 }, () => ["", "", "", ""]);
        const p = [];
        let done = false;
        const q = () => Object.fromEntries(p.map((c, r) => [`${r},${c}`, "d"]));
        f(grid(g), "Place one queen per row.");
        const go = (r) => {
            if (r === 4) { done = true; return; }
            const free = [0, 1, 2, 3].filter((c) => p.every((x, i) => x !== c && Math.abs(x - c) !== r - i));
            if (!free.length) { f(grid(g, { ...q(), ...Object.fromEntries([0, 1, 2, 3].map((c) => [`${r},${c}`, "c"])) }), `Every cell of row ${r} is attacked. Take back the queen in row ${r - 1}.`); return; }
            for (const c of free) { if (done) return; p.push(c); g[r][c] = "Q"; f(grid(g, { ...q(), [`${r},${c}`]: "a" }), `Row ${r}: column ${c} is safe.`); go(r + 1); if (done) return; p.pop(); g[r][c] = ""; }
        };
        go(0);
        f(grid(g, q()), "!A solution: columns 1, 3, 0, 2. Three sets answered every \"is it attacked?\" question in constant time.");
    });
    widget("all-t53-sudoku", "Most constrained cell first (4 x 4)", (f) => {
        const b = [["1", "", "", "4"], ["", "4", "1", ""], ["2", "1", "", ""], ["", "", "2", "1"]];
        const C = (r, c) => ["1", "2", "3", "4"].filter((d) => !b[r].includes(d) && b.every((x) => x[c] !== d) && ![0, 1].some((i) => [0, 1].some((j) => b[(r >> 1) * 2 + i][(c >> 1) * 2 + j] === d)));
        f(grid(b), "A small Sudoku: digits 1 to 4 in every row, column and 2 x 2 box.");
        for (;;) {
            let k = null;
            b.forEach((x, r) => x.forEach((v, c) => { if (!v) { const o = C(r, c); if (!k || o.length < k[0].length) k = [o, r, c]; } }));
            if (!k) break;
            const [o, r, c] = k;
            b[r][c] = o[0];
            f(grid(b, { [`${r},${c}`]: "a" }), `Cell (${r}, ${c}) has ${o.length} candidate(s): ${o.join(", ")}. Write ${o[0]}.`);
        }
        f(grid(b, Object.fromEntries(b.flatMap((x, r) => x.map((_, c) => [`${r},${c}`, "d"])))), "!Solved without a wrong guess. Choosing the cell with the fewest candidates keeps the tree narrow.");
    });
    widget("all-t53-word", "Finding SEE", (f) => {
        const g = [[..."ABCE"], [..."SFCS"], [..."ADEE"]], w = "SEE";
        const m = {};
        let done = false;
        f(grid(g), row("word", cells(w)), "Try every cell as the start.");
        const go = (r, c, k) => {
            if (k === 3) { done = true; return; }
            if (g[r]?.[c] !== w[k] || m[`${r},${c}`]) return;
            m[`${r},${c}`] = "c";
            f(grid(g, { ...m, [`${r},${c}`]: "a" }), row("word", cells(w, range(0, k, "d"))), `(${r}, ${c}) matches \`${w[k]}\`. Mark it and look at its neighbours.`);
            for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { go(r + x, c + y, k + 1); if (done) return; }
            delete m[`${r},${c}`];
            f(grid(g, { ...m, [`${r},${c}`]: "m" }), row("word", cells(w, range(0, k - 1, "d"))), `No neighbour continues with \`${w[k + 1]}\`. Remove the mark at (${r}, ${c}) and go back.`);
        };
        for (let r = 0; r < 3 && !done; r += 1) for (let c = 0; c < 4 && !done; c += 1) go(r, c, 0);
        f(grid(g, Object.fromEntries(Object.keys(m).map((k) => [k, "d"]))), row("word", cells(w, range(0, 2, "d"))), "!Found. Marks were removed on every way back, so other paths could use those cells.");
    });

    const pickIv = (f, v, max, intro, end) => {
        const m = {};
        let free = -1, n = 0;
        f(spans(v, {}, max), intro);
        v.forEach(([s, e], i) => { const k = s >= free; if (k) { free = e; n += 1; } m[i] = k ? "d" : "o"; f(spans(v, { ...m, [i]: k ? "a" : "o" }, max, k ? e : free), row("chosen", chips([n])), k ? `\`[${s},${e}]\` starts in free time. Take it; free again from ${e}.` : `\`[${s},${e}]\` starts before ${free}. Skip it.`); });
        f(spans(v, m, max), row("chosen", chips([n], { 0: "d" })), `!${end}`);
    };
    widget("all-t54-activity", "Which rule is right?", [
        { value: "end", label: "Earliest end", run: (f) => pickIv(f, [[4, 6], [0, 5], [5, 10]].sort((a, b) => a[1] - b[1]), 10, "Sorted by end: `[0,5]`, `[4,6]`, `[5,10]`.", "Two activities. Ending early leaves the most room for the rest.") },
        { value: "short", label: "Shortest first", run: (f) => { const v = [[4, 6], [0, 5], [5, 10]]; f(spans(v, {}, 10), "Sorted by length: `[4,6]` comes first."); f(spans(v, { 0: "a" }, 10), "Take the shortest activity."); f(spans(v, { 0: "a", 1: "o" }, 10), "`[0,5]` overlaps with it."); f(spans(v, { 0: "a", 1: "o", 2: "o" }, 10), "`[5,10]` overlaps as well."); f(spans(v, { 0: "o", 1: "d", 2: "d" }, 10), "!Only one activity instead of two. One counterexample is enough to reject a greedy rule."); } },
    ]);
    widget("all-t54-activities", "Six activities", (f) => pickIv(f, [[1, 4], [3, 5], [0, 6], [5, 7], [8, 9], [5, 9]], 10, "They are sorted by their end.", "Three activities. Each choice ended as early as possible."));
    widget("all-t54-jump", "Fewest jumps in [2, 3, 1, 1, 4]", (f) => {
        const a = [2, 3, 1, 1, 4];
        let r = 0, e = 0, j = 0;
        f(cells(a, { 0: "a" }), row("reach / edge / jumps", chips([0, 0, 0])), "`edge` is how far the current number of jumps can take us.");
        for (let i = 0; i < 4; i += 1) {
            r = Math.max(r, i + a[i]);
            f(cells(a, { ...range(0, Math.min(r, 4), "w"), [i]: "a" }), row("reach / edge / jumps", chips([r, e, j], { 0: "c" })), `Index ${i}: we could get as far as \`${i} + ${a[i]} = ${i + a[i]}\`. The best reach is ${r}.`);
            if (i === e) { j += 1; e = r; f(cells(a, { ...range(0, Math.min(e, 4), "w"), [i]: "a" }), row("reach / edge / jumps", chips([r, e, j], { 1: "c", 2: "c" })), `The edge is reached, so one more jump is needed. The new edge is ${e}.`); }
        }
        f(cells(a, { 0: "d", 1: "d", 4: "d" }), row("jumps", chips([j], { 0: "d" })), "!Two jumps: index 0 to 1 to 4. We never had to decide where to land.");
    });
    widget("all-t54-gas", "Finding the start station", (f) => {
        const d = [-2, -2, -2, 3, 3];
        let t = 0, s = 0;
        const m = {};
        f(row("gas - cost", cells(d)), "Only the difference at each station matters. The total is 0, so a solution exists.");
        d.forEach((x, i) => {
            t += x;
            f(row("gas - cost", cells(d, { ...m, [s]: "c", [i]: "a" }, { [s]: "start" })), row("tank", chips([t], t < 0 ? { 0: "a" } : { 0: "d" })), t < 0 ? `The tank would be ${t}. No start up to station ${i} can work.` : `The tank holds ${t}. Go on.`);
            if (t < 0) { for (let k = s; k <= i; k += 1) m[k] = "o"; s = i + 1; t = 0; }
        });
        f(row("gas - cost", cells(d, { ...m, 3: "d" }, { 3: "start" })), "!Station 3. Every failed attempt ruled out all stations it had passed, so one pass was enough.");
    });
    widget("all-t54-knapsack", "Capacity 50", (f) => {
        const it = [[60, 10], [100, 20], [120, 30]];
        let c = 50, v = 0;
        f(row("value / weight", chips(it.map(([a, b]) => `${a} / ${b} = ${a / b}`))), row("free / value", chips([c, v])), "Sort by value per kilo: 6, 5 and 4.");
        it.forEach(([a, b], i) => { const k = Math.min(b, c); c -= k; v += (a * k) / b; f(row("value / weight", chips(it.map(([p, q]) => `${p} / ${q} = ${p / q}`), { ...range(0, i - 1, "d"), [i]: "a" })), row("free / value", chips([c, v], { 1: "c" })), k === b ? `Take the whole item: ${k} kilos worth ${a}.` : `Only ${k} of ${b} kilos fit: take that part, worth ${(a * k) / b}.`); });
        f(row("value", chips([v], { 0: "d" })), "!The best value is 240. If items could not be cut, this method would give only 160, while 220 is possible.");
    });
    widget("all-t54-huffman", "Codes for a: 5, b: 2, c: 1, d: 1", (f) => {
        let h = [["a", 5], ["b", 2], ["c", 1], ["d", 1]].map(([t, n]) => ({ t, n, sub: `${n}`, c: [] }));
        const s = (n) => f(ntree({ t: "", c: h }, 460, 58, 17), n);
        s("Every letter is a small tree. The empty node on top only holds the picture together.");
        while (h.length > 1) {
            h.sort((x, y) => x.n - y.n);
            h[0].s = h[1].s = "a";
            s(`The two rarest have ${h[0].n} and ${h[1].n} occurrences.`);
            h[0].s = h[1].s = "";
            const [x, y, ...r] = h;
            h = [{ t: x.n + y.n, n: x.n + y.n, c: [x, y], s: "c" }, ...r];
            s(`Join them into one tree with ${x.n + y.n}.`);
            h[0].s = "";
        }
        const lab = (n, c) => { if (!n.c.length) { n.sub = c; n.s = "d"; } n.c.forEach((k, i) => lab(k, c + i)); };
        lab(h[0], "");
        f(ntree(h[0], 460, 58, 17), "Left adds a 0 and right adds a 1.");
        f(ntree(h[0], 460, 58, 17), "!`a` needs 1 bit, `b` 2 bits, and `c` and `d` 3 bits: `5 + 4 + 3 + 3 = 15` bits instead of 18 with two bits each.");
    });

    widget("all-t55-topk", "The three largest of a stream", (f) => {
        const a = [5, 9, 2, 7, 8, 1, 10];
        let h = [];
        f(cells(a), row("heap", chips(h)), "Keep a min-heap of size 3.");
        a.forEach((x, i) => { h = [...h, x].sort((p, q) => p - q); const n = h.length > 3; const d = n ? h.shift() : 0; f(cells(a, { ...range(0, i - 1, "m"), [i]: "a" }), row("heap", chips(h, { 0: "c" })), n ? (d === x ? `${x} is not larger than the weakest member, so it leaves at once.` : `${x} enters, and the weakest member ${d} leaves.`) : `${x} enters. There is still room.`); });
        f(row("heap", chips(h, range(0, 2, "d"))), "!The three largest are 8, 9 and 10. The heap never held more than K + 1 values.");
    });
    widget("all-t55-frequent", "Two most frequent in [1,1,1,2,2,3,3,3,3]", (f) => {
        const c = { 1: 3, 2: 2, 3: 4 };
        let h = [];
        f(row("counts", kv(c)), "Count first.");
        Object.entries(c).forEach(([v, n], i) => { h = [...h, [v, n]].sort((a, b) => a[1] - b[1]); f(row("counts", kv(c, { [i]: "a" })), row("heap", chips(h.map(([x, k]) => `${x} (${k}x)`), { 0: "c" })), `Push ${v} with ${n} occurrences.`); if (h.length > 2) { const d = h.shift(); f(row("heap", chips(h.map(([x, k]) => `${x} (${k}x)`))), `Three entries are too many. Drop the weakest: ${d[0]} with ${d[1]}.`); } });
        f(row("answer", chips(h.map(([x]) => x).sort(), { 0: "d", 1: "d" })), "!1 and 3. With buckets per frequency the same answer needs no heap at all.");
    });
    widget("all-t55-median", "Median after each number", (f) => {
        let l = [], h = [];
        const s = (m, n, x, y) => f(panes([["lower half", l, x || (l.length ? { [l.length - 1]: "c" } : {})], ["upper half", h, y || (h.length ? { 0: "c" } : {})]]), ...(m === "" ? [] : [row("median", chips([m], { 0: "d" }))]), n);
        s("", "Blue marks the tops: the largest of the lower half and the smallest of the upper half.");
        [5, 2, 9, 4, 7].forEach((x) => {
            l = [...l, x].sort((a, b) => a - b);
            h = [l.pop(), ...h].sort((a, b) => a - b);
            if (h.length > l.length) l = [...l, h.shift()];
            const m = l.length > h.length ? l.at(-1) : (l.at(-1) + h[0]) / 2;
            s(m, `Add ${x}. ${l.length > h.length ? "The lower half has one more, so its top is the median" : "Both halves are equal in size, so average the tops"}: ${m}.`);
        });
        s(5, "!The median was always at the tops. Neither half was ever sorted completely.", range(0, 2, "d"), {});
    });
    widget("all-t55-fuel", "Refuel only when needed", (f) => {
        const st = [[10, 60], [20, 30], [30, 30], [60, 40]];
        let r = 10, i = 0, n = 0, h = [];
        const m = {};
        const s = (t) => f(row("stations", chips(st.map(([p, l]) => `km ${p}: ${l} l`), { ...m })), row("passed, unused", chips(h)), row("reach / stops", chips([r, n])), t);
        s("Target is km 100. With 10 litres we reach km 10.");
        while (r < 100) {
            while (i < 4 && st[i][0] <= r) { h.push(st[i][1]); m[i] = "c"; i += 1; }
            h.sort((a, b) => b - a);
            s(`We can drive up to km ${r}. Remember every station on the way.`);
            const b = h.shift();
            const k = st.findIndex(([, l], q) => l === b && m[q] === "c");
            m[k] = "d";
            r += b;
            n += 1;
            s(`The tank is empty. Use the best station passed so far: ${b} litres. The reach is now km ${r}.`);
        }
        s("!Two stops. The decision was postponed until it was clear which station helps most.");
    });
    widget("all-t55-schedule", "AAABBC with cooling time 2", (f) => {
        const c = { A: 3, B: 2, C: 1 }, out = [], cool = {};
        f(row("remaining", kv(c)), row("time line", chips(out)), "Always run the available task with the most copies left.");
        for (let t = 1; Object.values(c).some((x) => x); t += 1) {
            const a = Object.keys(c).filter((k) => c[k] && (cool[k] || 0) < t).sort((x, y) => c[y] - c[x])[0];
            if (a) { c[a] -= 1; cool[a] = t + 2; out.push(a); } else out.push("idle");
            f(row("remaining", kv(c)), row("time line", chips(out, { [t - 1]: a ? "a" : "o" })), a ? `Time ${t}: run ${a}. It may run again at time ${t + 3}.` : `Time ${t}: everything left is cooling, so wait.`);
        }
        f(row("time line", chips(out, Object.fromEntries(out.map((x, i) => [i, x === "A" ? "d" : x === "idle" ? "o" : "c"])))), "!Seven units. A forms the frame: `(3 - 1) * 3 + 1 = 7`.");
    });

    widget("all-t56-bend", "What is returned, what is recorded", (f) => {
        const t = [2, 3, 1, 4, 5];
        f(tree(t), "Look for the path with the largest sum.");
        f(tree(t, { 3: "d", 4: "d" }, { 3: "returns 4", 4: "returns 5" }), "Leaves return their own value.");
        f(tree(t, { 1: "a", 3: "c", 4: "c" }), "At node 3 the path 4 - 3 - 5 bends. Its sum is 12: **record** it.");
        f(tree(t, { 1: "a", 4: "c", 3: "m" }, { 1: "returns 8" }), "But a path that goes on to the parent can use only one side: **return** `3 + 5 = 8`.");
        f(tree(t, { 0: "a", 1: "c", 4: "c", 2: "c" }), "At the root: `8 + 2 + 1 = 11`, which is less than 12.");
        f(tree(t, { 3: "d", 1: "d", 4: "d" }), "!The best path is 4 - 3 - 5 with sum 12. Recording and returning are two different things.");
    });
    widget("all-t56-morris", "Threads instead of a stack", (f) => {
        const at = { 4: [240, 40], 2: [130, 115], 5: [350, 115], 1: [60, 195], 3: [200, 195] };
        const E = [["4", "2"], ["4", "5"], ["2", "1"], ["2", "3"]];
        let T = [];
        const o = [], m = {};
        const s = (k, n) => f(graph({ at, w: 420, h: 240, directed: true, edges: [...E, ...T] }, { ...m, [k]: "a" }, Object.fromEntries(T.map((e) => [e.join("-"), "a"]))), row("visited", chips(o)), n);
        s(4, "Start at the root 4.");
        T.push(["3", "4"]);
        s(4, "4 has a left side. Its predecessor is 3: tie a thread `3 -> 4` and go left.");
        T.push(["1", "2"]);
        s(2, "2 has a left side. Its predecessor is 1: tie a thread `1 -> 2` and go left.");
        o.push(1); m[1] = "d";
        s(1, "1 has no left side. Visit it, then follow the thread back to 2.");
        T = [["3", "4"]]; o.push(2); m[2] = "d";
        s(2, "The thread to 2 exists already, so its left side is finished. Remove it, visit 2, go right.");
        o.push(3); m[3] = "d";
        s(3, "Visit 3 and follow the thread to 4.");
        T = []; o.push(4); m[4] = "d";
        s(4, "Remove the thread, visit 4, go right.");
        o.push(5); m[5] = "d";
        s(5, "Visit 5. Nothing is left.");
        f(graph({ at, w: 420, h: 240, directed: true, edges: E }, m), row("visited", chips(o, range(0, 4, "d"))), "!Sorted output with two pointers and no stack. All threads are gone, so the tree is unchanged.");
    });
    widget("all-t56-width", "Positions as in a heap", (f) => {
        const t = [1, 3, 2, 5, 3, null, 9];
        let L = [[0, 0]], b = 0;
        f(tree(t), "Children of position `i` get the positions `2i` and `2i + 1`.");
        while (L.length) {
            const a = L[0][1], z = L.at(-1)[1];
            b = Math.max(b, z - a + 1);
            f(tree(t, Object.fromEntries(L.map(([i]) => [i, "a"])), Object.fromEntries(L.map(([i, p]) => [i, `pos ${p}`]))), row("width / best", chips([z - a + 1, b])), `This level reaches from ${a} to ${z}: width \`${z} - ${a} + 1 = ${z - a + 1}\`.`);
            L = L.flatMap(([i, p]) => [0, 1].filter((k) => t[2 * i + 1 + k]).map((k) => [2 * i + 1 + k, 2 * (p - a) + k]));
        }
        f(tree(t, { 3: "d", 6: "d", 4: "c" }), row("best", chips([b], { 0: "d" })), "!Width 4. The gap below node 2 counts, and the positions include it automatically.");
    });
    widget("all-t56-paths", "Paths with sum 22", (f) => {
        const t = [5, 4, 8, 11, null, 13, 4, 7, 2], p = [], o = [], m = {};
        f(tree(t), row("path", chips(p)), "Subtract values on the way down.");
        const go = (i, l) => {
            if (i >= t.length || t[i] === null) return;
            p.push(t[i]);
            m[i] = "c";
            const r = l - t[i], leaf = !(t[2 * i + 1] || t[2 * i + 2]);
            if (leaf && !r) o.push(p.join("-"));
            f(tree(t, { ...m, [i]: leaf ? (r ? "o" : "d") : "a" }), row("path / left", chips([...p, `left ${r}`], { [p.length]: r ? "" : "d" })), leaf ? (r ? `Leaf ${t[i]}: ${r} is left, so this path fails.` : `Leaf ${t[i]}: nothing is left. Store the path.`) : `Node ${t[i]}: ${r} is left.`);
            go(2 * i + 1, r);
            go(2 * i + 2, r);
            p.pop();
            delete m[i];
        };
        go(0, 22);
        f(tree(t, { 0: "d", 1: "d", 3: "d", 8: "d" }), row("result", chips(o, { 0: "d" })), "!One path. Removing the last value on the way back keeps a single list for all paths.");
    });
    widget("all-t56-maxpath", "Gains in [-10, 9, 20, _, _, 15, 7]", (f) => {
        const t = [-10, 9, 20, null, null, 15, 7], s = {}, m = {};
        let b = -99;
        f(tree(t), "Each node returns its best one-sided gain.");
        const go = (i) => { if (i > 6 || t[i] === null) return 0; const l = Math.max(0, go(2 * i + 1)), r = Math.max(0, go(2 * i + 2)); const c = l + t[i] + r, u = c > b; b = Math.max(b, c); const g = t[i] + Math.max(l, r); s[i] = `gain ${g}`; f(tree(t, { ...m, [i]: "a" }, { ...s }), row("best", chips([b], u ? { 0: "d" } : {})), `Node ${t[i]}: bending here gives \`${l} + ${t[i]} + ${r} = ${c}\`. Return ${g}.`); m[i] = "c"; return g; };
        go(0);
        f(tree(t, { 5: "d", 2: "d", 6: "d" }, s), row("best", chips([b], { 0: "d" })), "!The best path is 15 - 20 - 7 with sum 42. The root made it worse, so it is not part of it.");
    });

    const rebuild = (f, post) => {
        const pre = [3, 9, 20, 15, 7], ino = [9, 3, 15, 20, 7], po = [9, 15, 7, 20, 3];
        const S = post ? po : pre, T = [null, null, null, null, null, null, null], m = {};
        let k = post ? 4 : 0;
        f(row(post ? "postorder" : "preorder", cells(S)), row("inorder", cells(ino)), post ? "The root is the **last** value of the postorder." : "The root is the **first** value of the preorder.");
        const go = (lo, hi, at) => {
            if (lo > hi) return;
            const v = S[k], q = ino.indexOf(v), kk = k;
            k += post ? -1 : 1;
            T[at] = v;
            const L = q - lo, R = hi - q;
            f(row(post ? "postorder" : "preorder", cells(S, { [kk]: "a" })), row("inorder", cells(ino, { ...range(lo, q - 1, "c"), ...range(q + 1, hi, "w"), [q]: "a" })), tree(T, { ...m, [at]: "a" }), `Root ${v}: ${L} node(s) on its left and ${R} on its right.`);
            m[at] = "d";
            if (post) { go(q + 1, hi, 2 * at + 2); go(lo, q - 1, 2 * at + 1); } else { go(lo, q - 1, 2 * at + 1); go(q + 1, hi, 2 * at + 2); }
        };
        go(0, 4, 0);
        f(tree(T, m), post ? "!The same tree. Reading backward means the right side has to be built first." : "!The tree is complete. Every value was used once, with one look-up in the inorder map.");
    };
    widget("all-t57-build", "Which part belongs where?", (f) => {
        const p = [1, 2, 4, 5, 3], o = [4, 2, 5, 1, 3];
        f(row("preorder", cells(p)), row("inorder", cells(o)), "Two traversals of the same unknown tree.");
        f(row("preorder", cells(p, { 0: "a" })), row("inorder", cells(o, { 3: "a" })), "The first preorder value, 1, is the root. Find it in the inorder list.");
        f(row("preorder", cells(p, { 0: "a" })), row("inorder", cells(o, { ...range(0, 2, "c"), 3: "a", 4: "w" })), "In the inorder list 4, 2, 5 stand before it (left side), and 3 after it (right side).");
        f(row("preorder", cells(p, { 0: "a", ...range(1, 3, "c"), 4: "w" })), row("inorder", cells(o, { ...range(0, 2, "c"), 3: "a", 4: "w" })), "The left side has 3 nodes, so the next 3 preorder values belong to it.");
        f(tree([1, 2, 3, 4, 5], { 0: "a", 1: "c", 3: "c", 4: "c", 2: "w" }), "!Both sides are smaller versions of the same problem. Recursion finishes the job.");
    });
    widget("all-t57-rebuild", "Preorder and inorder", (f) => rebuild(f, false));
    widget("all-t57-postorder", "Inorder and postorder", (f) => rebuild(f, true));
    widget("all-t57-bst", "The middle becomes the root", (f) => {
        const a = [1, 2, 3, 4, 5, 6, 7], T = Array(7).fill(null), m = {}, u = {};
        f(cells(a), "A sorted array.");
        const go = (l, h, at) => { if (l > h) return; const q = (l + h) >> 1; T[at] = a[q]; f(cells(a, { ...u, ...range(l, h, "w"), [q]: "a" }), tree(T, { ...m, [at]: "a" }), `Range ${l}..${h}: the middle is ${a[q]}.`); m[at] = u[q] = "d"; go(l, q - 1, 2 * at + 1); go(q + 1, h, 2 * at + 2); };
        go(0, 6, 0);
        f(tree(T, m), "!Height 3 for 7 values. Both sides always differ by at most one node.");
    });
    widget("all-t57-serialize", "Reading 1,2,#,#,3,4,#,#,5,#,#", (f) => {
        const k = "1,2,#,#,3,4,#,#,5,#,#".split(","), T = Array(7).fill(null), m = {};
        let i = 0;
        f(row("tokens", chips(k)), "`#` marks a missing child.");
        const go = (at) => { const t = k[i], j = i; i += 1; if (t !== "#") T[at] = +t; if (t !== "#" || at < 7) f(row("tokens", chips(k, { ...range(0, j - 1, "m"), [j]: "a" })), tree(T[0] ? T : [""], t === "#" ? m : { ...m, [at]: "a" }), t === "#" ? "Nothing here. This side is finished." : `Create node ${t}. Its left side comes next.`); if (t === "#") return; m[at] = "d"; go(2 * at + 1); go(2 * at + 2); };
        go(0);
        f(tree(T, m), "!The tree is back. The markers made one traversal sufficient.");
    });
    widget("all-t57-lca", "Lowest common ancestor", [
        { value: "any", label: "Any binary tree: 0 and 4", run: (f) => {
            const t = [6, 2, 8, 0, 4, 7, 9], m = {}, s = {};
            f(tree(t, { 3: "c", 4: "c" }), "Look for 0 and 4 (blue).");
            const go = (i) => { if (i > 6) return 0; if (i === 3 || i === 4) { m[i] = "d"; s[i] = `found ${t[i]}`; f(tree(t, { ...m, [i]: "a" }, { ...s }), `${t[i]} is one of the two. Return it.`); return t[i] || "zero"; } const l = go(2 * i + 1), r = go(2 * i + 2); const x = l && r ? t[i] : l || r; s[i] = x ? `returns ${x === "zero" ? 0 : x}` : "nothing"; m[i] = x ? "c" : "m"; f(tree(t, { ...m, [i]: "a" }, { ...s }), l && r ? `Node ${t[i]}: both sides found something, so this is the LCA.` : `Node ${t[i]}: ${x ? "only one side found something. Pass it up" : "neither side found anything"}.`); return x; };
            go(0);
            f(tree(t, { 1: "d" }, { 1: "LCA" }), "!The LCA is 2. Each node was asked once.");
        } },
        { value: "bst", label: "BST: 4 and 7, then 7 and 9", run: (f) => {
            const t = [6, 2, 8, 0, 4, 7, 9];
            f(tree(t, { 4: "c", 5: "c" }), "In a BST the order shows the way. First 4 and 7.");
            f(tree(t, { 0: "d", 4: "c", 5: "c" }), "`4 < 6 < 7`: they are on different sides of the root. The LCA is 6.");
            f(tree(t, { 0: "a", 5: "c", 6: "c" }), "Now 7 and 9: both are larger than 6, so go right.");
            f(tree(t, { 2: "d", 5: "c", 6: "c" }), "`7 < 8 < 9`: the paths separate at 8.");
            f(tree(t, { 2: "d" }), "!One path down and no recursion: `O(H)` time and `O(1)` memory.");
        } },
    ]);

    const wave = (f, open, src, intro, end, say) => {
        const d = open.map((r) => r.map((x) => (x ? "" : "#"))), m = {};
        let q = src, s = 0;
        q.forEach(([r, c]) => { d[r][c] = 0; m[`${r},${c}`] = "a"; });
        f(grid(d, m), intro);
        while (q.length) {
            const n = [];
            q.forEach(([r, c]) => { m[`${r},${c}`] = "d"; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([x, y]) => { if (d[r + x]?.[c + y] === "") { d[r + x][c + y] = s + 1; n.push([r + x, c + y]); } }); });
            s += 1;
            if (!n.length) break;
            n.forEach((p) => { m[p.join(",")] = "a"; });
            f(grid(d, m), say(s, n.length));
            q = n;
        }
        f(grid(d, m), `!${end}`);
    };
    widget("all-t58-waves", "One source or two", [
        { value: "one", label: "Single source", run: (f) => wave(f, Array.from({ length: 3 }, () => Array(7).fill(1)), [[1, 0]], "The wave starts at one cell.", "The far side is 7 steps away. For the distance to the **nearest** of several sources, one search per source would be needed.", (s, n) => `Distance ${s}: ${n} new cell(s).`) },
        { value: "two", label: "Multi-source", run: (f) => wave(f, Array.from({ length: 3 }, () => Array(7).fill(1)), [[1, 0], [1, 6]], "Both sources are in the queue from the beginning.", "Every cell has the distance to its nearest source, after a single BFS.", (s, n) => `Distance ${s}: both waves grow at the same speed, with ${n} new cell(s).`) },
    ]);
    widget("all-t58-islands", "Sinking islands", (f) => {
        const g = ["1100", "1001", "0010"].map((r) => [...r]), m = {};
        let n = 0;
        f(grid(g), row("islands", chips([0])), "Look for the next `1`.");
        g.forEach((R, r) => R.forEach((v, c) => {
            if (g[r][c] !== "1" || m[`${r},${c}`]) return;
            n += 1;
            const st = [[r, c]];
            m[`${r},${c}`] = "a";
            f(grid(g, m), row("islands", chips([n], { 0: "c" })), `Cell (${r}, ${c}) is new land: island ${n}.`);
            while (st.length) { const [x, y] = st.pop(); m[`${x},${y}`] = "d"; let k = 0; [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]].forEach(([a, b]) => { if (g[a]?.[b] === "1" && !m[`${a},${b}`]) { m[`${a},${b}`] = "a"; st.push([a, b]); k += 1; } }); if (k) f(grid(g, m), row("islands", chips([n])), `Spread to ${k} neighbouring land cell(s).`); }
        }));
        f(grid(g, m), row("islands", chips([n], { 0: "d" })), "!Three islands. Every cell was visited once, so the cost is `O(R * C)`.");
    });
    widget("all-t58-rot", "Minutes until everything is rotten", (f) => wave(f, [[1, 1, 1], [1, 1, 0], [0, 1, 1]], [[0, 0]], "Numbers show the minute in which an orange rots. `#` is empty.", "The last orange rots in minute 4. If one had stayed empty, the answer would be -1.", (s, n) => `Minute ${s}: ${n} orange(s) rot.`));
    widget("all-t58-walls", "0-1 BFS on a grid", (f) => {
        const g = [[0, 1, 0], [1, 1, 0], [0, 0, 0]], C = g.map((r) => r.map(() => "")), m = {};
        C[0][0] = 0;
        let d = [[0, 0]];
        f(row("walls", grid(g)), row("cost", grid(C, { "0,0": "a" })), "1 is a wall. Free moves go to the front of the deque, broken walls to the back.");
        while (d.length) {
            const [r, c] = d.shift();
            let k = 0;
            [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]].forEach(([x, y]) => { const w = g[x]?.[y]; if (w === undefined || (C[x][y] !== "" && C[r][c] + w >= C[x][y])) return; C[x][y] = C[r][c] + w; if (w) d.push([x, y]); else d.unshift([x, y]); k += 1; });
            if (k) f(row("cost", grid(C, { ...m, [`${r},${c}`]: "a" })), row("deque", chips(d.map(([x, y]) => `(${x},${y}) ${C[x][y]}`))), `Take (${r}, ${c}) with cost ${C[r][c]} and improve ${k} neighbour(s).`);
            m[`${r},${c}`] = "d";
        }
        f(row("cost", grid(C, { "0,0": "d", "1,0": "d", "2,0": "d", "2,1": "d", "2,2": "d" })), "!One broken wall is enough. The deque stayed sorted by cost without a heap.");
    });
    widget("all-t58-ladder", "From hit to cog, from both sides", (f) => {
        const g = { at: { hit: [40, 110], hot: [130, 110], dot: [230, 50], lot: [230, 170], dog: [340, 50], log: [340, 170], cog: [440, 110] }, w: 490, h: 230, edges: [["hit", "hot"], ["hot", "dot"], ["hot", "lot"], ["dot", "lot"], ["dot", "dog"], ["lot", "log"], ["dog", "log"], ["dog", "cog"], ["log", "cog"]] };
        f(graph(g, { hit: "a", cog: "c" }), "Two words are connected when they differ in one letter. Both ends start a wave.");
        f(graph(g, { hit: "a", hot: "a", cog: "c" }, { "hit-hot": "a" }), "Expand the left wave: `hot`.");
        f(graph(g, { hit: "a", hot: "a", cog: "c", dog: "c", log: "c" }, { "hit-hot": "a", "dog-cog": "d", "log-cog": "d" }), "Expand the right wave: `dog` and `log`.");
        f(graph(g, { hit: "a", hot: "a", dot: "a", lot: "a", cog: "c", dog: "c", log: "c" }, { "hit-hot": "a", "hot-dot": "a", "hot-lot": "a", "dog-cog": "d", "log-cog": "d" }), "The left wave is smaller, so expand it: `dot` and `lot`.");
        f(graph(g, { hit: "d", hot: "d", dot: "d", dog: "d", cog: "d" }, { "hit-hot": "d", "hot-dot": "d", "dot-dog": "d", "dog-cog": "d" }), "`dot` has the neighbour `dog`, which belongs to the other wave. They meet.");
        f(graph(g, { hit: "d", hot: "d", dot: "d", dog: "d", cog: "d" }, { "hit-hot": "d", "hot-dot": "d", "dot-dog": "d", "dog-cog": "d" }), "!A chain of 5 words. Two short waves visit far fewer words than one long wave.");
    });

    const dfsCycle = (f, g, start, intro, yes, no) => {
        const N = {}, m = {}, e = {}, sub = () => Object.fromEntries(Object.entries(m).map(([k, v]) => [k, v === "a" ? "grey" : v === "d" ? "black" : ""]));
        g.edges.forEach(([a, b]) => (N[a] ??= []).push(b));
        let hit = null;
        f(graph(g), intro);
        const go = (u) => {
            m[u] = "a";
            f(graph(g, m, e, sub()), `Enter ${u}: it is on the current path (grey).`);
            for (const v of N[u] || []) {
                if (m[v] === "a") { e[`${u}-${v}`] = "a"; hit = [u, v]; f(graph(g, { ...m, [u]: "o", [v]: "o" }, e), `\`${u} -> ${v}\`, and ${v} is grey. The path has returned to itself.`); return true; }
                if (m[v] === "d") { f(graph(g, { ...m, [v]: "c" }, { ...e, [`${u}-${v}`]: "a" }), `\`${u} -> ${v}\`, but ${v} is black: finished. That is no cycle.`); continue; }
                e[`${u}-${v}`] = "d";
                if (go(v)) return true;
            }
            m[u] = "d";
            f(graph(g, m, e, sub()), `${u} is finished (black).`);
            return false;
        };
        go(start);
        f(graph(g, m, e), hit ? `!${yes}` : `!${no}`);
    };
    widget("all-t59-colours", "Grey and black in a directed graph", (f) => dfsCycle(f, { at: { A: [60, 110], B: [180, 45], C: [180, 175], D: [310, 110] }, w: 370, h: 230, directed: true, edges: [["A", "B"], ["A", "C"], ["B", "D"], ["C", "D"]] }, "A", "Two paths lead from A to D. Is that a cycle?", "", "No cycle. D was reached twice, but the second time it was already finished."));
    widget("all-t59-cycle", "A cycle in a directed graph", (f) => dfsCycle(f, { at: { A: [60, 60], B: [190, 60], C: [320, 60], D: [255, 180] }, w: 380, h: 235, directed: true, edges: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "B"]] }, "A", "Follow the edges and colour the vertices.", "The cycle is B, C, D. Only an edge to a **grey** vertex proves a cycle.", ""));
    widget("all-t59-bipartite", "Two colours", [["even", "Cycle of length 4", ["A", "B", "C", "D"]], ["odd", "Cycle of length 3", ["A", "B", "C"]]].map(([value, label, V]) => ({ value, label, run: (f) => {
        const at = {};
        V.forEach((v, i) => { at[v] = [150 + 90 * Math.sin((i * 2 * Math.PI) / V.length), 115 - 85 * Math.cos((i * 2 * Math.PI) / V.length)]; });
        const g = { at, w: 300, h: 230, edges: V.map((v, i) => [v, V[(i + 1) % V.length]]) };
        const m = {}, q = ["A"];
        m.A = "a";
        f(graph(g, m), "A gets the first colour. Neighbours must get the other one.");
        let bad = false;
        while (q.length && !bad) {
            const u = q.shift();
            for (const [a, b] of g.edges) {
                const v = a === u ? b : b === u ? a : null;
                if (!v) continue;
                if (!m[v]) { m[v] = m[u] === "a" ? "c" : "a"; q.push(v); f(graph(g, m, { [`${a}-${b}`]: "d" }), `${v} is a neighbour of ${u}, so it gets the other colour.`); } else if (m[v] === m[u]) { f(graph(g, { ...m, [u]: "o", [v]: "o" }, { [`${a}-${b}`]: "a" }), `${u} and ${v} are neighbours with the same colour: a conflict.`); bad = true; break; }
            }
        }
        f(graph(g, m), bad ? "!Not bipartite. An odd cycle can never be coloured with two colours." : "!Bipartite: A and C on one side, B and D on the other.");
    } })));
    widget("all-t59-courses", "Ordering four courses", [
        { value: "kahn", label: "Kahn (in-degree)", run: (f) => {
            const g = { at: { 0: [50, 110], 1: [170, 45], 2: [170, 175], 3: [290, 110] }, w: 340, h: 230, directed: true, edges: [["0", "1"], ["0", "2"], ["1", "3"], ["2", "3"]] };
            const D = { 0: 0, 1: 1, 2: 1, 3: 2 }, m = { 0: "c" }, e = {}, o = [], q = [0];
            const s = (n) => f(graph(g, m, e, Object.fromEntries(Object.entries(D).map(([k, v]) => [k, `in ${v}`]))), row("order", chips(o)), n);
            s("Only course 0 has no open prerequisite.");
            while (q.length) { const u = q.shift(); m[u] = "a"; o.push(u); s(`Take course ${u}.`); g.edges.filter(([a]) => a === String(u)).forEach(([a, b]) => { D[b] -= 1; e[`${a}-${b}`] = "d"; if (!D[b]) { q.push(+b); m[b] = "c"; } }); m[u] = "d"; if (u !== 3) s(`Lower the in-degree of the courses after ${u}.`); }
            f(graph(g, m, e), row("order", chips(o, range(0, 3, "d"))), "!All four courses are in the order, so there is no cycle.");
        } },
        { value: "dfs", label: "DFS finishing order", run: (f) => {
            const g = { at: { 0: [50, 110], 1: [170, 45], 2: [170, 175], 3: [290, 110] }, w: 340, h: 230, directed: true, edges: [["0", "1"], ["0", "2"], ["1", "3"], ["2", "3"]] };
            const N = { 0: [1, 2], 1: [3], 2: [3], 3: [] }, m = {}, o = [];
            f(graph(g), row("finished", chips(o)), "Write down each course when it is **finished**.");
            const go = (u) => { m[u] = "a"; f(graph(g, m), row("finished", chips(o)), `Enter ${u}.`); N[u].forEach((v) => { if (!m[v]) go(v); }); m[u] = "d"; o.push(u); f(graph(g, m), row("finished", chips(o, { [o.length - 1]: "a" })), `${u} is finished, because everything after it is finished.`); };
            go(0);
            f(row("reversed", chips([...o].reverse(), range(0, 3, "d"))), "!Read the list backward: 0, 2, 1, 3. This is another valid order.");
        } },
    ]);
    widget("all-t59-mcolour", "A wheel with three colours", (f) => {
        const g = { at: { A: [150, 30], B: [250, 115], C: [150, 200], D: [50, 115], E: [150, 115] }, w: 300, h: 235, edges: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["E", "A"], ["E", "B"], ["E", "C"], ["E", "D"]] };
        const N = {}, K = ["a", "c", "d"], m = {};
        g.edges.forEach(([a, b]) => { (N[a] ??= []).push(b); (N[b] ??= []).push(a); });
        f(graph(g), "E touches every other vertex, so colour it first.");
        ["E", "A", "B", "C", "D"].forEach((u) => { const t = N[u].map((v) => m[v]); const c = K.find((k) => !t.includes(k)); const n = K.indexOf(c); m[u] = c; f(graph(g, m), n ? `${u}: ${n} colour(s) are used by its neighbours. Take colour ${n + 1}.` : `${u}: the first colour is free.`); });
        f(graph(g, m), "!Three colours are enough. Two are not, because A, B and E form a triangle.");
    });

    const INF = "∞";
    widget("all-t60-relax", "Relaxing one edge", (f) => {
        const g = { at: { S: [50, 110], U: [200, 45], V: [350, 110] }, w: 400, h: 200, directed: true, edges: [["S", "V", 9], ["S", "U", 3], ["U", "V", 4]] };
        f(graph(g, { S: "d" }, {}, { S: "0", U: INF, V: INF }), "Only the start has a known distance.");
        f(graph(g, { S: "d", V: "c" }, { "S-V": "a" }, { S: "0", U: INF, V: "9" }), "Relax `S -> V`: 9 is better than infinity.");
        f(graph(g, { S: "d", U: "c" }, { "S-U": "a", "S-V": "d" }, { S: "0", U: "3", V: "9" }), "Relax `S -> U`: 3.");
        f(graph(g, { S: "d", U: "a", V: "c" }, { "U-V": "a", "S-U": "d" }, { S: "0", U: "3", V: "7" }), "Relax `U -> V`: `3 + 4 = 7` is better than 9.");
        f(graph(g, { S: "d", U: "d", V: "d" }, { "U-V": "d", "S-U": "d" }, { S: "0", U: "3", V: "7" }), "!A direct edge is not always the shortest way. All shortest path algorithms only differ in **which edge they relax when**.");
    });
    const PG = { at: { A: [50, 110], B: [190, 40], C: [190, 180], D: [340, 110] }, w: 400, h: 235, directed: true, edges: [["A", "B", 4], ["A", "C", 1], ["C", "B", 2], ["B", "D", 5], ["C", "D", 8]] };
    widget("all-t60-dijkstra", "From A to D", (f) => {
        const d = { A: 0 }, m = {}, e = {}, from = {};
        let h = [[0, "A"]];
        const s = (n, x = {}) => f(graph(PG, { ...m, ...x }, e, Object.fromEntries(Object.keys(PG.at).map((k) => [k, `${d[k] ?? INF}`]))), row("heap", chips(h.map(([a, b]) => `${b} ${a}`))), n);
        s("The heap holds open vertices with their distances.");
        while (h.length) {
            const [x, u] = h.shift();
            if (x > d[u]) { s(`The entry \`${u} ${x}\` is outdated, because ${u} already has ${d[u]}. Ignore it.`); continue; }
            m[u] = "d";
            const im = [];
            PG.edges.filter(([a]) => a === u).forEach(([, b, w]) => { if (x + w < (d[b] ?? Infinity)) { d[b] = x + w; if (from[b]) delete e[`${from[b]}-${b}`]; from[b] = u; e[`${u}-${b}`] = "d"; h.push([d[b], b]); im.push(`${b} to ${d[b]}`); } });
            h.sort((p, q) => p[0] - q[0]);
            s(`${u} is the closest open vertex, so its distance ${x} is final.${im.length ? ` Improve ${im.join(" and ")}.` : ""}`, { [u]: "a" });
        }
        f(graph(PG, { A: "d", C: "d", B: "d", D: "d" }, e, Object.fromEntries(Object.entries(d).map(([k, v]) => [k, `${v}`]))), "!The distance is 8, along A - C - B - D. The green edges form the tree of shortest paths.");
    });
    widget("all-t60-bellman", "Rounds of Bellman-Ford", (f) => {
        const g = { at: { 0: [50, 110], 1: [200, 45], 2: [200, 175], 3: [350, 45] }, w: 400, h: 230, directed: true, edges: [["1", "3", 2], ["0", "1", 4], ["0", "2", 5], ["2", "1", -3]] };
        const d = [0, Infinity, Infinity, Infinity], sh = () => Object.fromEntries(d.map((x, i) => [i, x === Infinity ? INF : `${x}`]));
        f(graph(g, { 0: "d" }, {}, sh()), "Edges are relaxed in a fixed order: 1-3, 0-1, 0-2, 2-1.");
        for (let r = 1; r < 5; r += 1) {
            let ch = 0;
            g.edges.forEach(([a, b, w]) => { if (d[a] + w < d[b]) { d[b] = d[a] + w; ch += 1; f(graph(g, { [a]: "c", [b]: "a" }, { [`${a}-${b}`]: "a" }, sh()), `Round ${r}: \`${a} -> ${b}\` improves ${b} to ${d[b]}.`); } });
            if (!ch) { f(graph(g, {}, {}, sh()), `Round ${r}: nothing changed, so stop.`); break; }
        }
        f(graph(g, { 0: "d", 1: "d", 2: "d", 3: "d" }, { "0-2": "d", "2-1": "d", "1-3": "d" }, sh()), "!The distances are 0, 2, 5, 4. The negative edge was no problem, but the improvement needed several rounds to reach vertex 3.");
    });
    widget("all-t60-stops", "Best prices by number of flights", (f) => {
        const E = [[0, 1, 100], [1, 2, 100], [2, 3, 100], [0, 3, 500]], T = [[0, INF, INF, INF]];
        let d = [0, Infinity, Infinity, Infinity];
        const g = (m) => grid(T, m, [T.map((_, i) => `${i} flights`), ["0", "1", "2", "3"]]);
        f(g({}), "Row `r` holds the best prices with at most `r` flights.");
        for (let r = 1; r < 4; r += 1) { const n = [...d]; E.forEach(([u, v, p]) => { n[v] = Math.min(n[v], d[u] + p); }); const m = {}; n.forEach((x, i) => { if (x !== d[i]) m[`${r},${i}`] = "a"; }); d = n; T.push(d.map((x) => (x === Infinity ? INF : x))); f(g(m), `Round ${r}: extend every route of the row above by one flight.`); }
        f(g({ "2,3": "c", "3,3": "d" }), "!With one stop (2 flights) city 3 costs 500, with two stops 300. The copy of the previous row keeps the rounds apart.");
    });
    widget("all-t60-floyd", "Allowing one more stop at a time", (f) => {
        const d = [[0, 3, 5], [Infinity, 0, -2], [4, Infinity, 0]];
        const g = (m = {}) => grid(d.map((r) => r.map((x) => (x === Infinity ? INF : x))), m, [["0", "1", "2"], ["0", "1", "2"]]);
        f(g(), "Direct edges only. Row = from, column = to.");
        for (let k = 0; k < 3; k += 1) { let n = 0; for (let i = 0; i < 3; i += 1) for (let j = 0; j < 3; j += 1) if (d[i][k] + d[k][j] < d[i][j]) { const o = d[i][j]; d[i][j] = d[i][k] + d[k][j]; n += 1; f(g({ [`${i},${j}`]: "a", [`${i},${k}`]: "c", [`${k},${j}`]: "c" }), `Stop ${k} allowed: \`${i} -> ${k} -> ${j}\` costs ${d[i][j]}, better than ${o === Infinity ? "no route" : o}.`); } if (!n) f(g(), `Stop ${k} improves nothing.`); }
        f(g({ "0,2": "d", "1,0": "d", "2,1": "d" }), "!All pairs are ready after three rounds. The diagonal is still 0, so there is no negative cycle.");
    });

    const MG = { at: { 0: [50, 110], 1: [190, 40], 2: [190, 180], 3: [340, 40], 4: [340, 180] }, w: 400, h: 230, edges: [["0", "1", 4], ["0", "2", 1], ["1", "2", 2], ["1", "3", 5], ["2", "4", 8], ["3", "4", 3], ["2", "3", 7]] };
    widget("all-t61-cut", "The cut property", (f) => {
        f(graph(MG), "Any division of the vertices into two groups is called a **cut**.");
        f(graph(MG, { 0: "a", 2: "a", 1: "c", 3: "c", 4: "c" }), "Group 1: 0 and 2. Group 2: 1, 3 and 4.");
        f(graph(MG, { 0: "a", 2: "a", 1: "c", 3: "c", 4: "c" }, { "0-1": "a", "1-2": "a", "2-3": "a", "2-4": "a" }), "Four edges cross the cut: 4, 2, 7 and 8. A spanning tree needs at least one of them.");
        f(graph(MG, { 0: "a", 2: "a", 1: "c", 3: "c", 4: "c" }, { "1-2": "d" }), "Taking the cheapest one, 2, is always safe: any other choice could be replaced by it at no extra cost.");
        f(graph(MG, {}, { "0-2": "d", "1-2": "d", "1-3": "d", "3-4": "d" }), "!Kruskal and Prim only differ in which cut they look at next.");
    });
    widget("all-t61-kruskal", "Cheapest edges first", (f) => {
        const c = [0, 1, 2, 3, 4], e = {}, S = [...MG.edges].sort((a, b) => a[2] - b[2]);
        let t = 0, n = 0;
        const m = {};
        f(graph(MG), row("sorted edges", chips(S.map(([a, b, w]) => `${a}-${b}: ${w}`))), row("total", chips([0])), "Every vertex is its own group.");
        for (let i = 0; i < S.length && n < 4; i += 1) {
            const [a, b, w] = S[i], ok = c[a] !== c[b];
            if (ok) { const x = c[a], y = c[b]; c.forEach((v, k) => { if (v === y) c[k] = x; }); t += w; n += 1; e[`${a}-${b}`] = "d"; }
            m[i] = ok ? "d" : "o";
            f(graph(MG, { [a]: ok ? "a" : "o", [b]: ok ? "a" : "o" }, e), row("sorted edges", chips(S.map(([p, q, v]) => `${p}-${q}: ${v}`), m)), row("total", chips([t])), ok ? `Edge ${a}-${b} joins two groups. Take it.` : `Edge ${a}-${b} would close a cycle. Skip it.`);
        }
        f(graph(MG, { 0: "d", 1: "d", 2: "d", 3: "d", 4: "d" }, e), row("total", chips([t], { 0: "d" })), "!Four edges with total weight 11. The remaining edges need not be looked at.");
    });
    widget("all-t61-prim", "One growing tree", (f) => {
        const m = { 0: "d" }, e = {};
        let t = 0;
        f(graph(MG, m), row("total", chips([0])), "Start at vertex 0.");
        for (let k = 0; k < 4; k += 1) {
            const out = MG.edges.filter(([a, b]) => !!m[a] !== !!m[b]).sort((a, b) => a[2] - b[2]);
            const [a, b, w] = out[0], v = m[a] ? b : a;
            f(graph(MG, m, { ...e, ...Object.fromEntries(out.map(([x, y]) => [`${x}-${y}`, "a"])) }), row("leading out", chips(out.map(([x, y, z]) => `${x}-${y}: ${z}`), { 0: "c" })), row("total", chips([t])), `These edges lead out of the tree. The cheapest is ${a}-${b} with ${w}.`);
            t += w;
            m[v] = "d";
            e[`${a}-${b}`] = "d";
            f(graph(MG, { ...m, [v]: "a" }, e), row("total", chips([t], { 0: "c" })), `Add vertex ${v}.`);
        }
        f(graph(MG, m, e), row("total", chips([t], { 0: "d" })), "!The total is 11, the same as with Kruskal.");
    });
    widget("all-t61-points", "Connecting five points", (f) => {
        const P = [[0, 0], [2, 2], [3, 10], [5, 2], [7, 0]], at = Object.fromEntries(P.map(([x, y], i) => [i, [50 + x * 42, 230 - y * 19]]));
        const b = [0, Infinity, Infinity, Infinity, Infinity], fr = [0, 0, 0, 0, 0], m = {}, E = [];
        let t = 0;
        f(graph({ at, w: 400, h: 265, edges: [] }), "Every pair of points could be connected, so there are 10 possible edges.");
        for (let k = 0; k < 5; k += 1) {
            const u = [0, 1, 2, 3, 4].filter((i) => !m[i]).sort((x, y) => b[x] - b[y])[0];
            t += b[u];
            if (k) E.push([`${fr[u]}`, `${u}`, b[u]]);
            m[u] = "d";
            P.forEach(([x, y], i) => { const d = Math.abs(x - P[u][0]) + Math.abs(y - P[u][1]); if (!m[i] && d < b[i]) { b[i] = d; fr[i] = u; } });
            f(graph({ at, w: 400, h: 265, edges: [...E] }, { ...m, [u]: "a" }, Object.fromEntries(E.map(([x, y]) => [`${x}-${y}`, "d"])), Object.fromEntries([0, 1, 2, 3, 4].filter((i) => !m[i]).map((i) => [i, `${b[i]}`]))), row("total", chips([t])), k ? `Point ${u} is the closest, at cost ${E.at(-1)[2]}. Update the distances of the others.` : "Start with point 0. The small numbers are the distances to the tree.");
        }
        f(graph({ at, w: 400, h: 265, edges: E }, m, Object.fromEntries(E.map(([x, y]) => [`${x}-${y}`, "d"]))), row("total", chips([t], { 0: "d" })), "!The total is 20. One array of distances replaced a sorted list of all edges.");
    });

    const FN = (E, F) => ({ at: { s: [50, 110], a: [190, 40], b: [190, 180], t: [330, 110] }, w: 390, h: 230, directed: true, edges: E.map(([u, v, c]) => [u, v, `${F[u + v] || 0}/${c}`]) });
    const flowRun = (f, E, paths, intro, end) => {
        const F = {};
        f(graph(FN(E, F)), row("flow", chips([0])), intro);
        let t = 0;
        paths.forEach(([p, k, note]) => {
            const m = {}, e = {};
            for (let i = 0; i < p.length - 1; i += 1) { const q = p[i] + p[i + 1], r = p[i + 1] + p[i]; const fw = E.some(([u, v]) => u + v === q); if (fw) F[q] = (F[q] || 0) + k; else F[r] -= k; e[fw ? `${p[i]}-${p[i + 1]}` : `${p[i + 1]}-${p[i]}`] = "a"; }
            [...p].forEach((x) => { m[x] = "a"; });
            t += k;
            f(graph(FN(E, F), m, e), row("flow", chips([t], { 0: "c" })), note);
        });
        return { F, t, end: (m = {}, e = {}) => f(graph(FN(E, F), m, e), row("flow", chips([t], { 0: "d" })), `!${end}`), show: (n, m, e) => f(graph(FN(E, F), m, e), row("flow", chips([t])), n) };
    };
    widget("all-t62-residual", "What can still change on one edge", (f) => {
        const g = (a, b) => ({ at: { u: [70, 70], v: [330, 70] }, w: 400, h: 140, directed: true, edges: [["u", "v", `${a}/10`]] });
        [[0, "Capacity 10 and no flow yet: 10 can be added, and nothing can be taken back."], [4, "Push 4: now 6 can be added and 4 can be taken back."], [7, "Push 3 more: 3 left forward and 7 backward."], [5, "Take 2 back over the backward edge: 5 forward and 5 backward."]].forEach(([x, n]) => f(graph(g(x), { u: "c", v: "c" }), row("can add / can take back", chips([10 - x, x], { 0: "d", 1: "a" })), n));
        f(graph(g(10), { u: "d", v: "d" }, { "u-v": "d" }), row("can add / can take back", chips([0, 10])), "!A full edge cannot carry more, but its flow can still be redirected. That is what makes the method correct.");
    });
    widget("all-t62-edmonds", "Shortest augmenting paths", (f) => {
        const E = [["s", "a", 10], ["s", "b", 5], ["a", "b", 15], ["a", "t", 5], ["b", "t", 10]];
        const r = flowRun(f, E, [["sat", 5, "Path s - a - t. The narrowest edge allows 5."], ["sbt", 5, "Path s - b - t. The narrowest edge allows 5."], ["sabt", 5, "Path s - a - b - t. `s-a` has 5 left and `b-t` has 5 left: push 5."]], "Labels show flow / capacity.", "The maximum flow is 15, equal to the cut `10 + 5` around the source. No algorithm can do better.");
        r.show("Both edges leaving s are full. BFS cannot get away from s, so stop.", { s: "c" }, { "s-a": "a", "s-b": "a" });
        r.end({ s: "d" }, { "s-a": "d", "s-b": "d" });
    });
    widget("all-t62-cancel", "Undoing a bad first choice", (f) => {
        const E = [["s", "a", 1], ["s", "b", 1], ["a", "b", 1], ["a", "t", 1], ["b", "t", 1]];
        const r = flowRun(f, E, [["sabt", 1, "DFS happens to find s - a - b - t. This blocks both short ways."]], "Every edge has capacity 1. The best result is 2.", "Flow 2. The two units use the outer edges, and the middle edge is empty again.");
        r.show("Without backward edges we would be stuck with flow 1.", { s: "c" }, {});
        r.F.sb = 1; r.F.ab = 0; r.F.at = 1;
        f(graph(FN(E, r.F), { s: "a", b: "a", a: "a", t: "a" }, { "s-b": "a", "a-b": "a", "a-t": "a" }), row("flow", chips([2], { 0: "c" })), "Path s - b, then **backward** over a - b, then a - t. Going backward cancels the unit on a - b.");
        r.t = 2;
        f(graph(FN(E, r.F), { s: "d", a: "d", b: "d", t: "d" }, { "s-a": "d", "s-b": "d", "a-t": "d", "b-t": "d" }), row("flow", chips([2], { 0: "d" })), "!Flow 2. The units use the outer edges, and the middle edge is empty again. Backward edges repaired the first choice.");
    });
    widget("all-t62-matching", "Workers and jobs", (f) => {
        const g = { at: { Ann: [80, 40], Bob: [80, 120], Cid: [80, 200], j0: [300, 40], j1: [300, 120], j2: [300, 200] }, w: 380, h: 245, edges: [["Ann", "j0"], ["Ann", "j1"], ["Bob", "j0"], ["Cid", "j1"], ["Cid", "j2"]] };
        f(graph(g), "A line means: this worker can do this job.");
        f(graph(g, { Ann: "a", j0: "d" }, { "Ann-j0": "d" }), "Ann takes job 0.");
        f(graph(g, { Bob: "a", j0: "c", Ann: "c" }, { "Ann-j0": "d", "Bob-j0": "a" }), "Bob can only do job 0, which belongs to Ann. Can Ann move?");
        f(graph(g, { Bob: "a", Ann: "c", j0: "d", j1: "d" }, { "Bob-j0": "d", "Ann-j1": "d" }), "Yes: Ann moves to job 1, and Bob gets job 0.");
        f(graph(g, { Cid: "a", j1: "c" }, { "Bob-j0": "d", "Ann-j1": "d", "Cid-j1": "a" }), "Cid asks for job 1. Ann would need job 0, Bob would need another job, but there is none.");
        f(graph(g, { Cid: "a", j2: "d" }, { "Bob-j0": "d", "Ann-j1": "d", "Cid-j2": "d" }), "Cid takes job 2 instead.");
        f(graph(g, { Ann: "d", Bob: "d", Cid: "d", j0: "d", j1: "d", j2: "d" }, { "Bob-j0": "d", "Ann-j1": "d", "Cid-j2": "d" }), "!All three jobs are filled. A simple \"first come, first served\" would have left Bob without a job.");
    });

    widget("all-t63-ways", "ways(5) in three styles", [
        { value: "memo", label: "Memoization", run: (f) => {
            const m = {}, all = {};
            const mk = (n, p) => ({ t: n, p, c: [] });
            const T = mk(5, "");
            const pt = (n) => ({ t: n.t, s: n.s, sub: n.sub, c: n.c.map(pt) });
            const s = (x) => f(ntree(pt(T), 480, 56, 16), row("memo", kv(m)), x);
            const go = (n) => {
                n.s = "a";
                if (n.t < 2) { n.s = "d"; n.sub = "1"; s(`\`ways(${n.t}) = 1\`: a base case.`); return 1; }
                if (m[n.t]) { n.s = "c"; n.sub = `${m[n.t]}`; s(`\`ways(${n.t})\` is in the memo: ${m[n.t]}. No further calls.`); return m[n.t]; }
                let r = 0;
                for (const k of [1, 2]) { const c = mk(n.t - k); n.c.push(c); r += go(c); }
                m[n.t] = r; n.s = "d"; n.sub = `${r}`; all[n.t] = 1;
                s(`Store \`ways(${n.t}) = ${r}\`.`);
                return r;
            };
            s("Top-down: ask for the large answer and remember every result.");
            go(T);
            f(ntree(pt(T), 480, 56, 16), row("memo", kv(m)), "!9 calls instead of 15. For `n = 40` it is 79 instead of 331 million.");
        } },
        { value: "table", label: "Table", run: (f) => {
            const t = [1, 1, "", "", "", ""];
            f(cells(t, { 0: "d", 1: "d" }), "Bottom-up: begin with the base cases.");
            for (let i = 2; i < 6; i += 1) { t[i] = t[i - 1] + t[i - 2]; f(cells(t, { [i]: "a", [i - 1]: "c", [i - 2]: "c" }), `\`${t[i - 1]} + ${t[i - 2]} = ${t[i]}\`.`); }
            f(cells(t, range(0, 5, "d")), "!Every state once, from small to large, without recursion.");
        } },
        { value: "two", label: "Two variables", run: (f) => {
            let a = 1, b = 1;
            f(row("before / current", chips([a, b])), "Only the last two entries are ever needed.");
            for (let i = 2; i < 6; i += 1) { [a, b] = [b, a + b]; f(row("before / current", chips([a, b], { 1: "a" })), `Step ${i}: ${b}.`); }
            f(row("answer", chips([b], { 0: "d" })), "!The same result, 8, with `O(1)` memory.");
        } },
    ]);
    widget("all-t63-stairs", "Ways to reach each step", (f) => {
        const w = [1, 1];
        f(bars(w), "One way to stand at the bottom (step 0), and one way to reach step 1.");
        for (let i = 2; i < 8; i += 1) { w.push(w[i - 1] + w[i - 2]); f(bars(w, { [i]: "a", [i - 1]: "c", [i - 2]: "c" }), `Step ${i}: from step ${i - 1} (${w[i - 1]} ways) or from step ${i - 2} (${w[i - 2]} ways). Together ${w[i]}.`); }
        f(bars(w, range(0, 7, "d")), "!These are the Fibonacci numbers. Asking \"what was the last move?\" gave the formula.");
    });
    widget("all-t63-robber", "Take or skip", (f) => {
        const a = [2, 7, 9, 3, 1], B = [];
        f(row("money", cells(a)), row("best", cells(["", "", "", "", ""])), "`best[i]` is the largest amount using houses 0 to i.");
        a.forEach((x, i) => { const p = B[i - 1] || 0, q = B[i - 2] || 0, t = q + x; B.push(Math.max(p, t)); f(row("money", cells(a, { [i]: "a" })), row("best", cells([...B, ...Array(4 - i).fill("")], { [i]: "d", [t > p ? i - 2 : i - 1]: "c" })), `House ${i}: skip gives ${p}, take gives \`${q} + ${x} = ${t}\`. ${t > p ? "Take" : "Skip"}.`); });
        f(row("money", cells(a, { 0: "d", 2: "d", 4: "d" })), "!The best is `2 + 9 + 1 = 12`. Every decision needed only the last two results.");
    });
    widget("all-t63-coins", "Fewest coins for 6 with 1, 3, 4", (f) => {
        const t = [0, "", "", "", "", "", ""], from = [];
        f(row("fewest", cells(t, { 0: "d" })), "Amount 0 needs no coins. The index is the amount.");
        for (let a = 1; a < 7; a += 1) { const o = [1, 3, 4].filter((c) => c <= a).map((c) => [t[a - c] + 1, c]); const b = o.reduce((x, y) => (y[0] < x[0] ? y : x)); t[a] = b[0]; from[a] = b[1]; f(row("fewest", cells(t, { ...Object.fromEntries(o.map(([, c]) => [a - c, "c"])), [a]: "a" })), `Amount ${a}: ${o.map(([n, c]) => `last coin ${c} gives ${n}`).join(", ")}. The best is ${b[0]}.`); }
        f(row("fewest", cells(t, { 6: "d", 3: "d", 0: "d" })), "!Two coins, 3 + 3. Greedy would take the 4 first and need three coins.");
    });

    const patience = (f, a, intro, end) => {
        const t = [];
        f(cells(a), row("tails", chips(t)), intro);
        a.forEach((v, i) => { let k = t.findIndex((x) => x >= v); const o = t[k]; const n = k < 0; if (n) k = t.length; t[k] = v; f(cells(a, { ...range(0, i - 1, "m"), [i]: "a" }), row("tails", chips(t, { [k]: n ? "d" : "a" })), n ? `${v} is larger than all tails: the longest subsequence grows to ${t.length}.` : `${v} replaces ${o}: length ${k + 1} can now end with a smaller value.`); });
        f(cells(a), row("tails", chips(t, range(0, 9, "d"))), `!${end}`);
    };
    widget("all-t64-tails", "Keeping the smallest tails", (f) => patience(f, [4, 6, 3, 5, 8], "`tails[k]` is the smallest last value of an increasing subsequence with length `k + 1`.", "Length 3. The list 3, 5, 8 happens to be a real subsequence here, but that is not guaranteed."));
    widget("all-t64-lis", "LIS of [10, 9, 2, 5, 3, 7, 101, 18]", [
        { value: "dp", label: "Best chain ending here", run: (f) => {
            const a = [10, 9, 2, 5, 3, 7, 101, 18], L = [];
            f(row("A", cells(a)), "`length[i]` is the longest increasing subsequence that ends at index i.");
            a.forEach((v, i) => { const j = L.map((x, k) => [x, k]).filter(([, k]) => a[k] < v).sort((p, q) => q[0] - p[0])[0]; L.push(j ? j[0] + 1 : 1); f(row("A", cells(a, { [i]: "a", ...(j ? { [j[1]]: "c" } : {}) })), row("length", cells([...L, ...Array(7 - i).fill("")], { [i]: "d" })), j ? `Extend the best chain that ends with a smaller value: ${a[j[1]]}. Length ${L[i]}.` : `No earlier value is smaller than ${v}. Length 1.`); });
            f(row("A", cells(a)), row("length", cells(L, { 6: "d", 7: "d" })), "!The maximum is 4. Every element was compared with all earlier ones: `O(N^2)`.");
        } },
        { value: "patience", label: "Patience sorting", run: (f) => patience(f, [10, 9, 2, 5, 3, 7, 101, 18], "One binary search per value.", "The list has 4 entries, so the LIS has length 4: `O(N log N)`.") },
    ]);
    widget("all-t64-restore", "Following the links backward", (f) => {
        const a = [10, 9, 2, 5, 3, 7, 101, 18], at = [], b = [];
        a.forEach((v, i) => { let k = at.findIndex((x) => a[x] >= v); if (k < 0) k = at.length; at[k] = i; b.push(k ? at[k - 1] : -1); });
        f(row("A", cells(a)), row("before", cells(b)), "`before[i]` is the index of the element in front of i in its chain; -1 means none.");
        f(row("A", cells(a, { 7: "a" })), row("before", cells(b)), "Start with the last entry of `tails`: index 7, value 18.");
        const o = [], m = {};
        let i = at.at(-1);
        while (i >= 0) { o.unshift(a[i]); m[i] = "d"; f(row("A", cells(a, m)), row("before", cells(b, { [i]: "a" })), row("LIS", chips(o)), b[i] >= 0 ? `Take ${a[i]} and go on to index ${b[i]}.` : `Take ${a[i]}. It has no predecessor.`); i = b[i]; }
        f(row("LIS", chips(o, range(0, 3, "d"))), "!The subsequence is 2, 3, 7, 18. The links are needed because `tails` alone may mix different chains.");
    });
    widget("all-t64-dolls", "Four envelopes", (f) => {
        const e = [[2, 3], [5, 4], [6, 7], [6, 4]];
        f(row("sorted", chips(e.map((x) => x.join(" x ")))), "Sorted by width. For equal width 6 the taller one comes first.");
        const t = [];
        e.forEach(([w, h], i) => { let k = t.findIndex((x) => x >= h); const n = k < 0; if (n) k = t.length; t[k] = h; f(row("sorted", chips(e.map((x) => x.join(" x ")), { [i]: "a" })), row("tails (heights)", chips(t, { [k]: n ? "d" : "a" })), n ? `Height ${h} extends the chain to ${t.length}.` : `Height ${h} does not extend the chain. This is why \`6 x 7\` and \`6 x 4\` are not nested.`); });
        f(row("nested", chips(["2 x 3", "5 x 4", "6 x 7"], range(0, 2, "d"))), "!Three envelopes. Sorting reduced a two-dimensional question to the ordinary LIS.");
    });

    const blank = (R, C) => Array.from({ length: R }, () => Array(C).fill(""));
    widget("all-t65-grid", "Paths in an empty 3 x 4 grid", (f) => {
        const t = blank(3, 4);
        for (let i = 0; i < 4; i += 1) t[0][i] = 1;
        for (let i = 0; i < 3; i += 1) t[i][0] = 1;
        f(grid(t, { "0,0": "d" }), "First row and first column: only one way, straight ahead.");
        for (let r = 1; r < 3; r += 1) for (let c = 1; c < 4; c += 1) { t[r][c] = t[r - 1][c] + t[r][c - 1]; f(grid(t, { [`${r},${c}`]: "a", [`${r - 1},${c}`]: "c", [`${r},${c - 1}`]: "c" }), `From above ${t[r - 1][c]}, from the left ${t[r][c - 1]}: ${t[r][c]}.`); }
        f(grid(t, { "2,3": "d" }), "!10 paths. Each cell needed one addition, although nobody listed the paths.");
    });
    widget("all-t65-paths", "Around an obstacle", (f) => {
        const g = [[0, 0, 0], [0, 1, 0], [0, 0, 0]], w = [1, 0, 0], T = blank(3, 3);
        f(row("grid", grid(g)), row("ways", cells(w)), "One row of counters is enough.");
        g.forEach((R, r) => R.forEach((b, c) => { if (b) w[c] = 0; else if (c) w[c] += w[c - 1]; T[r][c] = w[c]; if (r + c) f(row("table so far", grid(T, { [`${r},${c}`]: b ? "c" : "a" })), row("ways", cells(w, { [c]: "a", ...(c && !b ? { [c - 1]: "c" } : {}) })), b ? "The cell is blocked: 0 ways." : c ? `Old value from above plus the left value: ${w[c]}.` : `First column: only from above, ${w[c]}.`); }));
        f(row("table", grid(T, { "2,2": "d" })), "!Two paths lead around the obstacle. The counter row was overwritten once per grid row.");
    });
    widget("all-t65-minpath", "Minimum path sum", (f) => {
        const g = [[1, 3, 1], [1, 5, 1], [4, 2, 1]], t = blank(3, 3);
        f(row("costs", grid(g)), "Each cell adds its cost to the cheaper way into it.");
        g.forEach((R, r) => R.forEach((v, c) => { const a = r ? t[r - 1][c] : Infinity, b = c ? t[r][c - 1] : Infinity; t[r][c] = v + (r + c ? Math.min(a, b) : 0); f(row("best", grid(t, { [`${r},${c}`]: "a", ...(r + c ? { [a <= b ? `${r - 1},${c}` : `${r},${c - 1}`]: "c" } : {}) })), r + c ? `Cost ${v} plus ${Math.min(a, b)} from ${a <= b ? "above" : "the left"}: ${t[r][c]}.` : "The start costs 1."); }));
        f(row("best", grid(t, { "0,0": "d", "0,1": "d", "0,2": "d", "1,2": "d", "2,2": "d" })), "!The best sum is 7: `1 + 3 + 1 + 1 + 1`. Following the smaller neighbours backward gives the path.");
    });
    widget("all-t65-dungeon", "Health needed on entering each cell", (f) => {
        const g = [[-2, -3, 3], [-5, -10, 1], [10, 30, -5]], n = blank(3, 3);
        f(row("dungeon", grid(g)), "Start at the exit and ask: how much health do I need here?");
        for (let r = 2; r >= 0; r -= 1) for (let c = 2; c >= 0; c -= 1) { const d = r < 2 ? n[r + 1][c] : Infinity, e = c < 2 ? n[r][c + 1] : Infinity; const x = r === 2 && c === 2 ? 1 : Math.min(d, e); n[r][c] = Math.max(1, x - g[r][c]); f(row("needed", grid(n, { [`${r},${c}`]: "a", ...(r + c < 4 ? { [d <= e ? `${r + 1},${c}` : `${r},${c + 1}`]: "c" } : {}) })), `Cell (${r}, ${c}) with ${g[r][c]}: \`max(1, ${x} - (${g[r][c]})) = ${n[r][c]}\`.`); }
        f(row("needed", grid(n, { "0,0": "d", "0,1": "d", "0,2": "d", "1,2": "d", "2,2": "d" })), "!7 is enough. The best way goes right, right, down, down.");
    });
    widget("all-t65-cherry", "Two walkers on the same diagonal", (f) => {
        const g = [[0, 1, "#"], [1, 0, "#"], [1, 1, 1]];
        const P = [[[0, 0], [0, 0]], [[0, 1], [1, 0]], [[1, 1], [2, 0]], [[2, 1], [2, 1]], [[2, 2], [2, 2]]];
        const seen = {};
        let t = 0;
        f(grid(g), "Instead of there and back, send two people forward together. `#` is blocked.");
        P.forEach(([a, b], d) => { let k = 0; [a, b].forEach(([r, c]) => { if (g[r][c] === 1 && !seen[`${r},${c}`]) k += 1; seen[`${r},${c}`] = "m"; }); t += k; const same = a.join() === b.join(); f(grid(g, { ...seen, [a.join(",")]: "a", [b.join(",")]: same ? "d" : "c" }), row("cherries", chips([t], k ? { 0: "d" } : {})), `Step ${d}: ${same ? `both stand on (${a}), so its cherry counts once` : `(${a}) and (${b}) lie on the same diagonal`}. ${k} new.`); });
        f(grid(g, { "0,1": "d", "1,0": "d", "2,0": "d", "2,1": "d", "2,2": "d" }), row("cherries", chips([t], { 0: "d" })), "!All 5 cherries. Finding the best single path first and then a second one can miss the optimum.");
    });
    widget("all-t65-catalan", "Trees with n keys", (f) => {
        const C = [1];
        f(row("C", cells([1])), "One way to build an empty tree.");
        for (let n = 1; n < 6; n += 1) { const p = Array.from({ length: n }, (_, i) => `${C[i]}*${C[n - 1 - i]}`); C.push(Array.from({ length: n }, (_, i) => C[i] * C[n - 1 - i]).reduce((a, b) => a + b)); f(row("left * right", chips(p)), row("C", cells(C, { [n]: "a" })), `n = ${n}: one product for each choice of the root. The sum is ${C[n]}.`); }
        f(row("C", cells(C, range(0, 5, "d"))), "!1, 1, 2, 5, 14, 42: the Catalan numbers. They count every structure that splits into a left and a right part.");
    });

    widget("all-t66-table", "Take it or leave it", (f) => {
        const it = [[2, 3], [3, 4], [4, 6]], W = 5, T = [[0, 0, 0, 0, 0, 0]];
        const L = ["none", "2kg/3", "3kg/4", "4kg/6"], g = (m) => grid([...T, ...Array(4 - T.length).fill(Array(6).fill(""))], m, [L, [0, 1, 2, 3, 4, 5]]);
        f(g({}), "Rows are items, columns are capacities. Without items every value is 0.");
        it.forEach(([w, v], i) => {
            const a = T[i], n = a.map((x, c) => (c >= w ? Math.max(x, a[c - w] + v) : x));
            T.push(n);
            const c = 5, t = a[c - w] + v;
            f(g(Object.fromEntries(n.map((_, k) => [`${i + 1},${k}`, "c"]))), `Item ${w} kg, value ${v}: compare "leave" (cell above) with "take" for every capacity.`);
            f(g({ [`${i + 1},${c}`]: "a", [`${i},${c}`]: "c", [`${i},${c - w}`]: "c" }), `Capacity 5: leave gives ${a[c]}, take gives \`${a[c - w]} + ${v} = ${t}\`. Keep ${n[c]}.`);
        });
        f(g({ "3,5": "d" }), "!The best value is 7, from the items with 2 kg and 3 kg. `N * W` cells, each with one comparison.");
    });
    const oneRow = (f, it, W, up, intro, end) => {
        const b = Array(W + 1).fill(0);
        f(row("best", cells(b)), intro);
        it.forEach(([w, v]) => {
            const ch = {}, p = [...b];
            if (up) for (let c = w; c <= W; c += 1) { if (b[c - w] + v > b[c]) { b[c] = b[c - w] + v; ch[c] = "a"; } } else for (let c = W; c >= w; c -= 1) if (b[c - w] + v > b[c]) { b[c] = b[c - w] + v; ch[c] = "a"; }
            f(row("before", cells(p)), row("best", cells(b, ch)), `Weight ${w}, value ${v}: go ${up ? "upward" : "downward"} through the capacities. ${Object.keys(ch).length} cell(s) improve.`);
        });
        f(row("best", cells(b, { [W]: "d" })), `!${end}`);
    };
    widget("all-t66-zero-one", "Capacity 7, each item once", (f) => oneRow(f, [[1, 1], [3, 4], [4, 5], [5, 7]], 7, false, "One row. High to low, so no item is counted twice.", "The best value is 9: the items with 3 kg and 4 kg."));
    widget("all-t66-rod", "Rod of length 4", (f) => oneRow(f, [[1, 1], [2, 5], [3, 8], [4, 9]], 4, true, "Pieces may be repeated, so go from low to high.", "The best income is 10 with two pieces of length 2. They were found inside the same pass."));
    widget("all-t66-subset", "Can [1, 5, 11, 5] be split equally?", (f) => {
        const a = [1, 5, 11, 5], p = Array(12).fill(0);
        p[0] = 1;
        const s = (n, m = {}) => f(row("sums", cells(p.map((x, i) => (x ? i : "")), { ...Object.fromEntries(p.map((x, i) => [i, x ? "d" : ""])), ...m })), n);
        s("The total is 22, so we look for a subset with sum 11. At first only sum 0 is possible.");
        a.forEach((x) => { const m = {}; for (let i = 11; i >= x; i -= 1) if (!p[i] && p[i - x]) { p[i] = 1; m[i] = "a"; } s(`With ${x}: ${Object.keys(m).length ? `new sum(s) ${Object.keys(m).join(", ")}` : "no new sum"}.`, m); });
        s("!Sum 11 is possible, so the other half is 11 as well. The answer is yes.", { 11: "a" });
    });

    /* fills a two-string table row by row; cell(i, j, T) returns [value, sources, note] */
    const strTable = (f, a, b, base, cell, intro, finish, each) => {
        const T = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => (i && j ? "" : base(i, j))));
        const g = (m) => grid(T, m, [["", ...a], ["", ...b]]);
        f(g({}), intro);
        for (let i = 1; i <= a.length; i += 1) {
            const m = {};
            for (let j = 1; j <= b.length; j += 1) {
                const [v, src, note] = cell(i, j, T);
                T[i][j] = v;
                if (each) f(g({ [`${i},${j}`]: "a", ...Object.fromEntries(src.map((x) => [x.join(","), "c"])) }), note);
                else if (a[i - 1] === b[j - 1] || b[j - 1] === "?") m[`${i},${j}`] = "a";
            }
            if (!each) f(g({ ...Object.fromEntries(T[i].map((_, j) => [`${i},${j}`, "c"])), ...m }), `Row \`${a[i - 1]}\`: yellow cells have equal letters.`);
        }
        finish(g, T);
    };
    const lcsCell = (a, b) => (i, j, T) => (a[i - 1] === b[j - 1] ? [T[i - 1][j - 1] + 1, [[i - 1, j - 1]], `\`${a[i - 1]} == ${b[j - 1]}\`: diagonal plus one, ${T[i - 1][j - 1] + 1}.`] : [Math.max(T[i - 1][j], T[i][j - 1]), [[i - 1, j], [i, j - 1]], `\`${a[i - 1]}\` and \`${b[j - 1]}\` differ: the larger of ${T[i - 1][j]} (up) and ${T[i][j - 1]} (left).`]);
    widget("all-t67-lcs-table", "LCS of cab and ab, cell by cell", (f) => strTable(f, "cab", "ab", () => 0, lcsCell("cab", "ab"), "The first row and column stand for the empty string: LCS length 0.", (g) => f(g({ "3,2": "d", "2,1": "d" }), "!The answer is in the last cell: 2, for `ab`. The green cells are where letters were equal."), true));
    widget("all-t67-lcs", "abcde and ace", (f) => strTable(f, "abcde", "ace", () => 0, lcsCell("abcde", "ace"), "Rows: `abcde`. Columns: `ace`.", (g, T) => {
        let i = 5, j = 3, o = "";
        const m = {};
        while (i && j) { if ("abcde"[i - 1] === "ace"[j - 1]) { o = "abcde"[i - 1] + o; m[`${i},${j}`] = "d"; f(g(m), row("letters", chips([...o])), `Walk back: \`${o[0]}\` is equal here. Take it and go diagonally.`); i -= 1; j -= 1; } else if (T[i - 1][j] >= T[i][j - 1]) i -= 1; else j -= 1; }
        f(g(m), row("LCS", chips([...o], range(0, 2, "d"))), "!The LCS is `ace`. The table gives the length, and the way back gives the letters.");
    }));
    widget("all-t67-edit", "horse to ros", (f) => {
        const a = "horse", b = "ros";
        strTable(f, a, b, (i, j) => i + j, (i, j, T) => (a[i - 1] === b[j - 1] ? [T[i - 1][j - 1], [[i - 1, j - 1]], `\`${a[i - 1]}\` is equal: no cost, ${T[i - 1][j - 1]}.`] : (() => { const o = [[T[i - 1][j - 1], "replace", [i - 1, j - 1]], [T[i - 1][j], "delete", [i - 1, j]], [T[i][j - 1], "insert", [i, j - 1]]]; const m = o.reduce((x, y) => (y[0] < x[0] ? y : x)); return [m[0] + 1, [m[2]], `\`${a[i - 1]}\` and \`${b[j - 1]}\`: ${m[1]} is cheapest, \`${m[0]} + 1 = ${m[0] + 1}\`.`]; })()), "Borders: turning i letters into nothing takes i deletions.", (g) => f(g({ "5,3": "d" }), "!Three operations: replace `h` by `r`, delete `r`, delete `e`."), true);
    });
    widget("all-t67-distinct", "Ways to get bag from babgbag", (f) => {
        const s = "babgbag", t = "bag", w = [1, 0, 0, 0];
        f(cells(s), row("\"\", b, ba, bag", cells(w)), "One way to get the empty string: delete everything.");
        [...s].forEach((c, i) => { const m = {}; for (let j = 3; j; j -= 1) if (c === t[j - 1]) { w[j] += w[j - 1]; m[j] = "a"; } f(cells(s, { ...range(0, i - 1, "m"), [i]: "a" }), row("\"\", b, ba, bag", cells(w, m)), `Letter \`${c}\` can end \`${t.slice(0, +Object.keys(m)[0])}\`: add the count before it, which gives ${w[Object.keys(m)[0]]}.`); });
        f(row("\"\", b, ba, bag", cells(w, { 3: "d" })), "!Five ways. The counts grow from left to right, one letter of `s` at a time.");
    });
    widget("all-t67-words", "Splitting catsand", (f) => {
        const s = "catsand", W = ["cat", "cats", "and", "sand"], ok = [1];
        f(cells(s), row("dictionary", chips(W)), row("ok", cells([1, 0, 0, 0, 0, 0, 0, 0])), "`ok[i]` is 1 if the first i letters can be split. `ok[0] = 1`.");
        for (let i = 1; i <= 7; i += 1) { const j = Array.from({ length: i }, (_, k) => k).find((k) => ok[k] && W.includes(s.slice(k, i))); ok[i] = j === undefined ? 0 : 1; f(cells(s, j === undefined ? range(0, i - 1, "w") : { ...range(0, j - 1, "m"), ...range(j, i - 1, "d") }), row("ok", cells([...ok, ...Array(7 - i).fill("")], { [i]: ok[i] ? "d" : "o", ...(j === undefined ? {} : { [j]: "c" }) })), j === undefined ? `No word ends at position ${i} after a valid start.` : `\`${s.slice(j, i)}\` is a word and \`ok[${j}]\` is 1.`); }
        f(row("ok", cells(ok, { 7: "d" })), "!Yes: `cat` + `sand` or `cats` + `and`. Each prefix was decided once.");
    });
    widget("all-t67-wildcard", "adceb and *a*b", (f) => {
        const a = "adceb", b = "*a*b", Y = (x) => (x ? "T" : "."), is = (x) => x === "T";
        strTable(f, a, b, (i, j) => Y(!i && [...b.slice(0, j)].every((c) => c === "*")), (i, j, T) => { const p = b[j - 1]; if (p === "*") return [Y(is(T[i][j - 1]) || is(T[i - 1][j])), [], ""]; return [Y(is(T[i - 1][j - 1]) && (p === "?" || p === a[i - 1])), [], ""]; }, "`T` means that the parts match. A star at the beginning matches the empty string.", (g) => { f(g({ "0,0": "d", "0,1": "d", "1,2": "d", "2,3": "d", "3,3": "d", "4,3": "d", "5,4": "d" }), "One successful way: the first star matches nothing, `a` matches `a`, the second star matches `dce`, `b` matches `b`."); f(g({ "5,4": "d" }), "!The last cell is true. A star can go left (match nothing) or up (match one more letter)."); });
    });

    /* triangular table of intervals between positions; val(i, k, j) is the cost of choosing k */
    const ivTable = (f, at, val, best, names, intro, end) => {
        const n = at.length, T = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (j === i + 1 ? 0 : "")));
        const g = (m) => grid(T, m, [names, names]);
        f(g(Object.fromEntries(at.slice(1).map((_, i) => [`${i},${i + 1}`, "d"]))), intro);
        for (let L = 2; L < n; L += 1) for (let i = 0; i + L < n; i += 1) {
            const j = i + L, o = [];
            for (let k = i + 1; k < j; k += 1) o.push([T[i][k] + T[k][j] + val(i, k, j), k]);
            const b = o.reduce((x, y) => (best(y[0], x[0]) ? y : x));
            T[i][j] = b[0];
            f(g({ [`${i},${j}`]: "a", [`${i},${b[1]}`]: "c", [`${b[1]},${j}`]: "c" }), `From ${names[i]} to ${names[j]}: best at ${names[b[1]]}, \`${T[i][b[1]]} + ${T[b[1]][j]} + ${val(i, b[1], j)} = ${b[0]}\`${o.length > 1 ? ` (${o.length} choices compared)` : ""}.`);
        }
        f(g({ [`0,${n - 1}`]: "d" }), `!${end}`);
    };
    widget("all-t68-merge", "From short pieces to long ones", (f) => {
        const g = (m) => spans([[0, 1, "0-1"], [1, 2, "1-2"], [2, 3, "2-3"], [3, 4, "3-4"], [0, 2, "0-2"], [1, 3, "1-3"], [2, 4, "2-4"], [0, 3, "0-3"], [1, 4, "1-4"], [0, 4, "0-4"]], m, 4);
        f(g(range(0, 3, "d")), "Pieces of length 1 need no split. They are the base cases.");
        f(g({ ...range(0, 3, "d"), ...range(4, 6, "a") }), "Length 2: one possible split each, into two known pieces.");
        f(g({ ...range(0, 6, "d"), 7: "a", 8: "a" }), "Length 3: two possible splits each.");
        f(g({ ...range(0, 6, "d"), 7: "a", 1: "c", 0: "c", 5: "c", 4: "c", 2: "c" }), "For example `0-3` is `0-1` with `1-3`, or `0-2` with `2-3`.");
        f(g({ ...range(0, 8, "d"), 9: "a" }), "Length 4: three possible splits.");
        f(g(range(0, 9, "d")), "!When a long piece is computed, all shorter ones are ready. That is why the outer loop runs over the length.");
    });
    widget("all-t68-stick", "Cuts at 1, 3, 4, 5 on a stick of length 7", (f) => { const a = [0, 1, 3, 4, 5, 7]; ivTable(f, a, (i, k, j) => a[j] - a[i], (x, y) => x < y, a.map(String), "Row = left end, column = right end. Between neighbouring positions nothing has to be cut.", "The best total is 16. The order of the cuts follows from the stored choices."); });
    widget("all-t68-balloons", "Balloons 3, 1, 5, 8", (f) => { const v = [1, 3, 1, 5, 8, 1]; ivTable(f, v, (i, k, j) => v[i] * v[k] * v[j], (x, y) => x > y, ["1'", "3", "1", "5", "8", "1''"], "Rows and columns are the walls. `1'` and `1''` are the added ends. In each interval we choose the balloon that bursts **last**.", "The best total is 167. Thinking about the last balloon made both sides independent."); });
    widget("all-t68-cuts", "Fewest cuts for aabba", (f) => {
        const s = "aabba", c = [-1, 0, 1, 2, 3, 4];
        f(cells(s), row("cuts", cells(c)), "`cuts[j]` belongs to the first j letters. Worst case: a cut after every letter.");
        for (let m = 0; m < 5; m += 1) [[m, m], [m, m + 1]].forEach(([l, r]) => { while (l >= 0 && r < 5 && s[l] === s[r]) { const o = c[r + 1]; c[r + 1] = Math.min(o, c[l] + 1); if (r > l || c[r + 1] < o) f(cells(s, range(l, r, "d")), row("cuts", cells(c, { [r + 1]: c[r + 1] < o ? "a" : "w", [l]: "c" })), `\`${s.slice(l, r + 1)}\` is a palindrome: \`cuts[${l}] + 1 = ${c[l] + 1}\`${c[r + 1] < o ? `, better than ${o}` : `, not better than ${o}`}.`); l -= 1; r += 1; } });
        f(cells(s, { 0: "d", ...range(1, 4, "c") }), row("cuts", cells(c, { 5: "d" })), "!One cut is enough: `a | abba`. Every palindrome was used once as a possible last part.");
    });
    widget("all-t68-chain", "Multiplying four matrices", (f) => { const s = [40, 20, 30, 10, 30]; ivTable(f, s, (i, k, j) => s[i] * s[k] * s[j], (x, y) => x < y, ["40", "20", "30", "10", "30'"], "The names are the sizes. The cell (40, 30) is the first two matrices together. A single matrix costs nothing.", "26000 multiplications for `((A(BC))D)`. The worst order would need far more."); });

    const robTree = (f, t, intro, end) => {
        const s = {}, m = {};
        f(tree(t), intro);
        const go = (i) => { if (i >= t.length || t[i] === null) return [0, 0]; const l = go(2 * i + 1), r = go(2 * i + 2); const x = [t[i] + l[1] + r[1], Math.max(...l) + Math.max(...r)]; s[i] = `${x[0]} | ${x[1]}`; f(tree(t, { ...m, [i]: "a" }, { ...s }), `Node ${t[i]}: robbed \`${t[i]} + ${l[1]} + ${r[1]} = ${x[0]}\`, skipped \`${Math.max(...l)} + ${Math.max(...r)} = ${x[1]}\`.`); m[i] = "d"; return x; };
        go(0);
        f(tree(t, m, s), `!${end}`);
    };
    widget("all-t69-tree", "Two numbers per node", (f) => robTree(f, [4, 1, 5, 6, 2], "Below each node: value if taken | value if skipped. Children come first.", "The larger number at the root is 13: skip 4 and 1, take 5, 6 and 2."));
    widget("all-t69-rob", "House Robber III", (f) => robTree(f, [3, 2, 3, null, 3, null, 1], "No two directly connected houses.", "The best is 7: the root and the two lowest houses. One postorder pass was enough."));
    widget("all-t69-critical", "Finish times", (f) => {
        const g = { at: { "A": [50, 110], "B": [180, 45], "C": [180, 175], "D": [320, 110] }, w: 380, h: 230, directed: true, edges: [["A", "B"], ["A", "C"], ["B", "D"], ["C", "D"]] }, T = { A: 3, B: 2, C: 4, D: 1 }, F = {};
        const s = (m, e, n) => f(graph(g, m, e, Object.fromEntries(Object.keys(T).map((k) => [k, k in F ? `ends ${F[k]}` : `takes ${T[k]}`]))), n);
        s({}, {}, "Each task has a duration. An arrow means \"must be finished before\".");
        F.A = 3;
        s({ A: "a" }, {}, "A depends on nothing. It ends at 3.");
        F.B = 5;
        s({ A: "d", B: "a" }, { "A-B": "a" }, "B starts after A: `3 + 2 = 5`.");
        F.C = 7;
        s({ A: "d", B: "d", C: "a" }, { "A-C": "a" }, "C starts after A: `3 + 4 = 7`.");
        F.D = 8;
        s({ A: "d", B: "d", C: "d", D: "a" }, { "B-D": "a", "C-D": "a" }, "D waits for the later of B and C: `max(5, 7) + 1 = 8`.");
        s({ A: "d", C: "d", D: "d" }, { "A-C": "d", "C-D": "d" }, "!8 units. A, C and D form the critical path: a delay in any of them delays everything.");
    });
    widget("all-t69-matrix", "Longest increasing path", (f) => {
        const g = [[9, 9, 4], [6, 6, 8], [2, 1, 1]], M = g.map((r) => r.map(() => ""));
        const N = (r, c) => [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]].filter(([x, y]) => g[x]?.[y] > g[r][c]);
        f(row("values", grid(g)), "The answer of a cell depends only on larger neighbours, so start with the largest values.");
        [9, 8, 6, 4, 2, 1].forEach((v) => { const m = {}; g.forEach((R, r) => R.forEach((x, c) => { if (x === v) { M[r][c] = 1 + Math.max(0, ...N(r, c).map(([a, b]) => M[a][b])); m[`${r},${c}`] = "a"; } })); f(row("values", grid(g, m)), row("longest from here", grid(M, m)), `Cells with ${v}: one more than the best larger neighbour.`); });
        f(row("values", grid(g, { "2,1": "d", "2,0": "d", "1,0": "d", "0,0": "d" })), "!Length 4: 1, 2, 6, 9. The code computes the same values in DFS order and stores each one once.");
    });
    widget("all-t69-walks", "Walks from A, step by step", (f) => {
        const E = [["A", "B"], ["B", "C"], ["C", "A"], ["A", "C"]], g = { at: { A: [70, 60], B: [250, 60], C: [160, 180] }, w: 320, h: 235, directed: true, edges: E };
        let w = { A: 1, B: 0, C: 0 };
        const s = (n, m = {}) => f(graph(g, m, {}, Object.fromEntries(Object.entries(w).map(([k, v]) => [k, `${v}`]))), n);
        s("Number of walks from A that end at each vertex. After 0 steps we are at A.", { A: "a" });
        for (let k = 1; k <= 5; k += 1) { const n = { A: 0, B: 0, C: 0 }; E.forEach(([u, v]) => { n[v] += w[u]; }); w = n; s(`After ${k} step(s): every vertex sums up the values of its predecessors. C has ${w.C}.`, Object.fromEntries(Object.entries(w).filter(([, v]) => v).map(([x]) => [x, "c"]))); }
        s("!The graph has cycles, but the step counter always goes forward, so the DP has a clear order.");
    });

    widget("all-t70-tight", "Counting numbers from 0 to 347", (f) => {
        const N = [..."347"];
        const s = (m, n, x) => f(row("limit", cells(N, m)), row("counted", chips(x)), n);
        s({}, "Decide digit by digit. As long as we follow the limit exactly, we are **tight**.", []);
        s({ 0: "a" }, "First digit 0, 1 or 2: smaller than 3, so the other two digits are free. `3 * 100 = 300` numbers.", ["300"]);
        s({ 0: "d", 1: "a" }, "First digit 3: still tight. Second digit 0 to 3: then the last digit is free. `4 * 10 = 40` numbers.", ["300", "40"]);
        s({ 0: "d", 1: "d", 2: "a" }, "First digits 34: still tight. Last digit 0 to 7: 8 numbers.", ["300", "40", "8"]);
        s({ 0: "d", 1: "d", 2: "d" }, "!`300 + 40 + 8 = 348` numbers, 0 to 347. Only one branch per position stays tight; all others can be reused.", ["348"]);
    });
    widget("all-t70-digits", "Digit sum 2, from 0 to 20", (f) => {
        const mk = (t, l, bad, c = []) => ({ t, sub: `left ${l}`, s: bad ? "o" : "", c });
        const T = { t: "", sub: "sum 2", c: [mk("0", 2, false, [mk("2", 0)]), mk("1", 1, false, [mk("1", 0)]), mk("2", 0, false, [mk("0", 0)])] };
        const g = (n) => f(ntree(T, 460, 74, 18), n);
        g("The limit is 20, so the first digit is 0, 1 or 2.");
        T.c[0].s = "a";
        g("First digit 0 (leading zero): the rest is free and needs a sum of 2. Only the digit 2 works: the number 2.");
        T.c[0].s = "d"; T.c[0].c[0].s = "d"; T.c[1].s = "a";
        g("First digit 1: the rest is free and needs a sum of 1: the number 11.");
        T.c[1].s = "d"; T.c[1].c[0].s = "d"; T.c[2].s = "a";
        g("First digit 2: still tight, so the next digit is at most 0. The sum is reached: the number 20.");
        T.c[2].s = "d"; T.c[2].c[0].s = "d";
        g("!Three numbers. For 15 digits the tree is not much wider, because equal states are computed only once.");
    });
    widget("all-t70-smooth", "Two-digit numbers without equal neighbours", (f) => {
        const g = Array.from({ length: 10 }, (_, a) => Array.from({ length: 10 }, (_, b) => `${a || ""}${b}`));
        const m = {};
        f(grid(g), "Rows: first digit. Columns: second digit. Row 0 holds the one-digit numbers.");
        for (let i = 0; i < 10; i += 1) m[`0,${i}`] = i ? "d" : "m";
        f(grid(g, m), "First digit 0 means \"not started yet\". The numbers 1 to 9 are all fine; 0 itself is not counted.");
        for (let b = 0; b < 10; b += 1) m[`1,${b}`] = b === 1 ? "o" : "d";
        f(grid(g, { ...m, "1,1": "c" }), "First digit 1: the second digit may be anything except 1. That is 9 numbers.");
        for (let a = 1; a < 10; a += 1) for (let b = 0; b < 10; b += 1) m[`${a},${b}`] = a === b ? "m" : "d";
        f(grid(g, m), "The same holds for every other first digit: `9 * 9 = 81`.");
        f(grid(g, m), "!`9 + 81 = 90` numbers up to 99, and 100 drops out because of its two zeros. The last digit is all the DP has to remember.");
    });
    widget("all-t70-assign", "Masks from 000 to 111", (f) => {
        const c = [[9, 2, 7], [6, 4, 3], [4, 8, 1]], b = [0, ...Array(7).fill(Infinity)], q = (x) => x.toString(2).padStart(3, "0");
        const s = (m, n) => f(row("cost", grid(c)), row("best per mask", chips(b.map((x, i) => `${q(i)}: ${x === Infinity ? "-" : x}`), m)), n);
        s({ 0: "d" }, "Rows are workers and columns are tasks. Bit i of the mask (from the right) means that task i is taken.");
        for (let k = 0; k < 7; k += 1) { const w = [...q(k)].filter((x) => x === "1").length, u = {}; for (let t = 0; t < 3; t += 1) if (!((k >> t) & 1)) { const n = k | (1 << t); if (b[k] + c[w][t] < b[n]) { b[n] = b[k] + c[w][t]; u[n] = "a"; } } s({ [k]: "c", ...u }, `Mask ${q(k)}: ${w} worker(s) are done. Give worker ${w} each free task and update the larger masks.`); }
        s({ 7: "d" }, "!The answer is 9. 8 masks instead of 6 orders look like more work here, but for 15 workers it is 32,768 instead of 1.3 trillion.");
    });
    widget("all-t70-tour", "Extending partial tours", (f) => {
        const D = [[0, 10, 15, 20], [10, 0, 35, 25], [15, 35, 0, 30], [20, 25, 30, 0]];
        const g = { at: { 0: [60, 50], 1: [300, 50], 2: [60, 210], 3: [300, 210] }, w: 360, h: 260, edges: [["0", "1", 10], ["0", "2", 15], ["0", "3", 20], ["1", "2", 35], ["1", "3", 25], ["2", "3", 30]] };
        const B = { "1,0": 0 };
        f(graph(g, { 0: "a" }), "Start in city 0. A state is the set of visited cities plus the last city.");
        for (let z = 1; z < 4; z += 1) {
            const L = Object.entries(B).filter(([k]) => (+k.split(",")[0]).toString(2).replace(/0/g, "").length === z);
            L.forEach(([k, v]) => { const [m, l] = k.split(",").map(Number); for (let c = 0; c < 4; c += 1) if (!((m >> c) & 1)) { const n = `${m | (1 << c)},${c}`; B[n] = Math.min(B[n] ?? Infinity, v + D[l][c]); } });
            const N = Object.entries(B).filter(([k]) => (+k.split(",")[0]).toString(2).replace(/0/g, "").length === z + 1);
            f(graph(g, { 0: "d" }), row("states", chips(N.map(([k, v]) => { const [m, l] = k.split(",").map(Number); return `{${[0, 1, 2, 3].filter((i) => (m >> i) & 1).join("")}} at ${l}: ${v}`; }))), `${z + 1} cities visited: ${N.length} states. For each set and last city only the cheapest way is kept.`);
        }
        f(graph(g, { 0: "a", 1: "c", 2: "c", 3: "c" }), row("with the way home", chips([1, 2, 3].map((l) => `${B[`15,${l}`]} + ${D[l][0]} = ${B[`15,${l}`] + D[l][0]}`))), "All cities are visited. Add the distance back to city 0.");
        f(graph(g, { 0: "d", 1: "d", 2: "d", 3: "d" }, { "0-1": "d", "1-3": "d", "2-3": "d", "0-2": "d" }), "!The shortest tour is 80: 0, 1, 3, 2, 0. `2^N` sets replaced `N!` orders.");
    });

    const mmTree = () => ({ t: "MAX", c: [{ t: "MIN", c: [{ t: 3, c: [] }, { t: 5, c: [] }] }, { t: "MIN", c: [{ t: 2, c: [] }, { t: 9, c: [] }] }, { t: "MIN", c: [{ t: 4, c: [] }, { t: 6, c: [] }] }] });
    widget("all-t71-minimax", "Values travel upward", [
        { value: "mm", label: "Minimax", run: (f) => {
            const T = mmTree(), s = (n) => f(ntree(T, 520, 72, 21), n);
            s("The leaves are results. MAX moves first, then MIN answers.");
            T.c.forEach((m, i) => { m.s = "a"; m.c.forEach((x) => { x.s = "c"; }); const v = Math.min(m.c[0].t, m.c[1].t); m.sub = `${v}`; s(`MIN node ${i + 1}: MIN chooses the smaller value, ${v}.`); m.s = "d"; });
            T.s = "a";
            T.sub = "4";
            s("MAX chooses the largest of 3, 2 and 4.");
            T.s = "d";
            s("!The value is 4. MAX does not choose the branch with the 9, because MIN would answer with 2.");
        } },
        { value: "ab", label: "With alpha-beta", run: (f) => {
            const T = mmTree(), s = (a, n) => f(ntree(T, 520, 72, 21), row("alpha (MAX has)", chips([a])), n);
            s("-", "Alpha is what MAX already has for certain.");
            T.c[0].c[0].s = T.c[0].c[1].s = "c"; T.c[0].s = "d"; T.c[0].sub = "3";
            s(3, "First branch: 3. MAX can get at least 3 from now on.");
            T.c[1].s = "a"; T.c[1].c[0].s = "c"; T.c[1].sub = "at most 2";
            s(3, "Second branch: the first leaf is 2, so MIN will allow at most 2 here.");
            T.c[1].c[1].s = "o"; T.c[1].s = "o";
            s(3, "2 is less than 3, so MAX will never come here. The last leaf is **skipped**.");
            T.c[2].c[0].s = T.c[2].c[1].s = "c"; T.c[2].s = "d"; T.c[2].sub = "4";
            s(4, "Third branch: 4. MAX improves.");
            T.s = "d"; T.sub = "4";
            s(4, "!The same result, 4, with one leaf fewer. In deep trees whole subtrees disappear.");
        } },
    ]);
    widget("all-t71-coins", "Coins [1, 5, 2]", (f) => {
        const c = [1, 5, 2], T = [[1, "", ""], ["", 5, ""], ["", "", 2]];
        const g = (m) => grid(T, m, [["i=0", "i=1", "i=2"], ["j=0", "j=1", "j=2"]]);
        f(cells(c), g({ "0,0": "d", "1,1": "d", "2,2": "d" }), "`lead(i, j)`: lead of the player to move on the coins i to j. A single coin: take it.");
        [[0, 1], [1, 2], [0, 2]].forEach(([i, j]) => { const a = c[i] - T[i + 1][j], b = c[j] - T[i][j - 1]; T[i][j] = Math.max(a, b); f(cells(c, range(i, j, "w")), g({ [`${i},${j}`]: "a", [`${i + 1},${j}`]: "c", [`${i},${j - 1}`]: "c" }), `Take the left coin: \`${c[i]} - ${T[i + 1][j]} = ${a}\`. Take the right coin: \`${c[j]} - ${T[i][j - 1]} = ${b}\`. Best ${T[i][j]}.`); });
        f(cells(c), g({ "0,2": "d" }), "!The first player ends 2 behind. Whatever they take, the opponent gets the 5.");
    });
    widget("all-t71-alphabeta", "X to move and win", (f) => {
        const b = [..."XX.OO...."], g = (m) => grid([0, 3, 6].map((i) => b.slice(i, i + 3).map((x) => (x === "." ? "" : x))), Object.fromEntries(Object.entries(m).map(([k, v]) => [`${Math.floor(k / 3)},${k % 3}`, v])));
        f(g({}), "Both sides threaten to complete a row. It is X's turn.");
        b[2] = "X";
        f(g({ 0: "c", 1: "c", 2: "a" }), "Try cell 2: X completes the top row. Value 1, the best possible result.");
        b[2] = ".";
        f(g({ 5: "o", 6: "o", 7: "o", 8: "o" }), "Nothing can be better than a win, so the four other moves are pruned.");
        b[5] = "X";
        f(g({ 5: "a" }), "For comparison: with cell 5 X only blocks O.");
        b[5] = "."; b[6] = "X"; b[5] = "O";
        f(g({ 6: "a", 3: "c", 4: "c", 5: "c" }), "With cell 6 O would complete the middle row and win: value -1 for X.");
        b[5] = "."; b[6] = "."; b[2] = "X";
        f(g({ 0: "d", 1: "d", 2: "d" }), "!X plays cell 2 and wins. From the empty board perfect play always ends in a draw.");
    });
    widget("all-t71-nim", "Heaps 3, 4, 5", (f) => {
        const s = (h, m, n) => { const x = h.reduce((a, b) => a ^ b); f(grid(h.map((v) => [...v.toString(2).padStart(3, "0"), `= ${v}`]), m), row("xor", chips([x.toString(2).padStart(3, "0")], { 0: x ? "a" : "d" })), n); };
        s([3, 4, 5], {}, "Write the heaps in binary. The XOR is 010, not zero, so the player to move can win.");
        s([3, 4, 5], { "0,1": "a" }, "The highest 1 of the XOR is in the second column. Heap 1 has a 1 there.");
        s([1, 4, 5], { "0,3": "d" }, "Reduce it to `3 ^ 2 = 1`: take 2 stones. The XOR is now 0.");
        s([1, 4, 2], { "2,3": "c" }, "The opponent must move, and any move makes the XOR non-zero. For example 5 becomes 2.");
        s([1, 3, 2], { "1,3": "d" }, "Answer by restoring 0: reduce 4 to `4 ^ 7 = 3`.");
        s([0, 0, 0], { "0,3": "d", "1,3": "d", "2,3": "d" }, "!Whoever always leaves XOR 0 behind also takes the last stone.");
    });

    widget("all-t72-decide", "One question, four conditions", (f) => {
        const m = ["fixed window", "variable window", "Kadane", "prefix + ordered set"];
        f(row("methods", chips(m)), "\"Find the largest subarray sum.\" Which method? It depends on the rest of the sentence.");
        [["... of exactly K elements.", 0, "The size is given, so the sign of the numbers does not matter."], ["... with sum at most K, and all numbers are positive.", 1, "A longer window always has a larger sum, so shrinking helps."], ["... without any condition.", 2, "Extend or restart."], ["... with sum at most K, and negative numbers are possible.", 3, "The sum is not monotonic. The window would be **wrong**, not slow."]].forEach(([q, i, w]) => f(row("methods", chips(m, { [i]: "d", ...(i === 3 ? { 1: "o" } : {}) })), `${q} ${w}`));
        f(row("methods", chips(m, range(0, 3, "d"))), "!Four sentences, four methods. The property of the input decides, not the title of the problem.");
    });
    widget("all-t72-subarray", "Sum at most 1 in [3, -2, 4, -3]", [
        { value: "window", label: "Variable window (wrong here)", run: (f) => {
            const a = [3, -2, 4, -3];
            let l = 0, t = 0, b = null;
            f(cells(a), "What happens when the window is used in spite of negative numbers?");
            a.forEach((v, r) => { t += v; while (t > 1) { t -= a[l]; l += 1; } if (l <= r) b = Math.max(b ?? -99, t); f(cells(a, { ...range(0, l - 1, "o"), ...range(l, r, "w") }), row("sum / best", chips([t, b ?? "-"])), l > r ? `Adding ${v} makes the sum too large, so the window drops everything.` : `Add ${v}: the sum is ${t}. Elements on the left are gone forever.`); });
            f(cells(a, { 0: "o", 1: "o" }), row("best", chips([b])), `!The window reports ${b}, but \`[3, -2]\` has sum 1. The 3 was dropped before the -2 could repair the sum.`);
        } },
        { value: "prefix", label: "Ordered prefix sums", run: (f) => {
            const a = [3, -2, 4, -3], S = [0];
            let p = 0, b = "-";
            f(cells(a), row("earlier prefixes", chips(S)), "Search for the smallest earlier prefix that is at least `prefix - 1`.");
            a.forEach((v, i) => { p += v; const q = S.find((x) => x >= p - 1); if (q !== undefined) b = b === "-" ? p - q : Math.max(b, p - q); f(cells(a, { [i]: "a" }), row("earlier prefixes", chips(S, q === undefined ? {} : { [S.indexOf(q)]: "d" })), row("best", chips([b])), q === undefined ? `Prefix ${p}: no earlier prefix is at least ${p - 1}.` : `Prefix ${p}: the smallest prefix \`>= ${p - 1}\` is ${q}. The sum is \`${p} - (${q}) = ${p - q}\`.`); S.push(p); S.sort((x, y) => x - y); });
            f(cells(a, { 0: "d", 1: "d" }), row("best", chips([b], { 0: "d" })), "!The best sum is 1. The ordered set finds the right start although the sums go up and down.");
        } },
    ]);
    widget("all-t72-pair", "Sum 13 in [1, 3, 4, 5, 8]", [
        { value: "brute", label: "Brute force", run: (f) => { const a = [1, 3, 4, 5, 8]; let n = 0; f(cells(a), "Try every pair. Target 13."); for (let i = 0; i < 5; i += 1) for (let j = i + 1; j < 5; j += 1) { n += 1; const h = a[i] + a[j] === 13; f(cells(a, { [i]: h ? "d" : "a", [j]: h ? "d" : "c" }), row("checks", chips([n])), `\`${a[i]} + ${a[j]} = ${a[i] + a[j]}\``); } f(row("checks", chips([n], { 0: "c" })), "!All 10 pairs were tried. The order of the array was not used at all."); } },
        { value: "bin", label: "Binary search", run: (f) => { const a = [1, 3, 4, 5, 8]; let n = 0; f(cells(a), "Fix one value and search for its partner on the right. Target 13."); for (let i = 0; i < 4; i += 1) { let l = i + 1, h = 4; const w = 13 - a[i]; let ok = false; while (l <= h && !ok) { const m = (l + h) >> 1; n += 1; ok = a[m] === w; f(cells(a, { [i]: "a", ...range(l, h, "w"), [m]: ok ? "d" : "c" }), row("checks", chips([n])), `${a[i]} needs ${w}. The middle is ${a[m]}${ok ? ": found" : ""}.`); if (a[m] < w) l = m + 1; else h = m - 1; } if (ok) break; } f(row("checks", chips([n], { 0: "c" })), `!${n} checks. Better for large arrays, but each search starts from the beginning again.`); } },
        { value: "hash", label: "Hash set", run: (f) => { const a = [1, 3, 4, 5, 8], s = []; f(cells(a), row("seen", chips(s)), "Remember every value. Target 13."); a.forEach((v, i) => { const h = s.includes(13 - v); f(cells(a, { [i]: h ? "d" : "a" }), row("seen", chips(s, h ? { [s.indexOf(13 - v)]: "d" } : {})), `${v} needs ${13 - v}: ${h ? "it is in the set" : "not seen"}.`); s.push(v); }); f(row("seen", chips(s)), "!5 look-ups and 5 stored values. The best choice when the array is **not** sorted."); } },
        { value: "two", label: "Two pointers", run: (f) => { const a = [1, 3, 4, 5, 8], m = {}; let l = 0, r = 4, n = 0; f(cells(a, {}, { 0: "L", 4: "R" }), "Start at both ends. Target 13."); while (l < r) { const s = a[l] + a[r]; n += 1; f(cells(a, { ...m, [l]: s === 13 ? "d" : "a", [r]: s === 13 ? "d" : "a" }, { [l]: "L", [r]: "R" }), row("checks", chips([n])), `\`${a[l]} + ${a[r]} = ${s}\`${s < 13 ? `: too small, so ${a[l]} can go` : ": found"}.`); if (s === 13) break; m[l] = "o"; l += 1; } f(row("checks", chips([n], { 0: "d" })), "!4 checks and no extra memory. The best choice for sorted data."); } },
    ]);
    widget("all-t72-brackets", "Bracket strings with n = 2", [["pro", "Proactive"], ["re", "Reactive"]].map(([value, label]) => ({ value, label, run: (f) => {
        const mk = (t, o, c) => { const bad = o > 2 || c > o, leaf = !bad && t.length === 4; const k = []; if (!bad && !leaf) { if (value === "re" || o < 2) k.push(mk(`${t}(`, o + 1, c)); if (value === "re" || c < o) k.push(mk(`${t})`, o, c + 1)); } return { t: t || " ", bad, leaf, c: k }; };
        let n = 0;
        const root = mk("", 0, 0);
        const { show } = walkTree(f, root, 640, 58, 20, (x) => { n += 1; return [x.bad ? `\`${x.t}\` is invalid. Return at once.` : x.leaf ? `\`${x.t}\` is complete.` : x.t === " " ? "Start with the empty string." : `\`${x.t}\`: add another bracket.`, [row("calls", chips([n]))]]; });
        show(value === "pro" ? `!${n} calls, and none of them failed: every move was checked before it was made.` : `!${n} calls for the same two results. The red ones were only discovered as invalid after the call.`, row("calls", chips([n], { 0: "d" })));
    } })));
    widget("all-t72-operations", "[5, 1, 4, 2] with 5 operations", [
        { value: "heap", label: "Min-heap", run: (f) => {
            const o = [5, 1, 4, 2], c = [...o];
            let L = 5;
            f(row("values", cells(c)), row("after next step", chips(c.map((x, i) => x + o[i]))), "Always choose the element whose **next** value is smallest.");
            for (let k = 1; k <= 5; k += 1) { const n = c.map((x, i) => x + o[i]), i = n.indexOf(Math.min(...n)); c[i] = n[i]; L = Math.max(L, c[i]); f(row("values", cells(c, { [i]: "a" })), row("after next step", chips(c.map((x, j) => x + o[j]))), row("maximum", chips([L])), `Operation ${k}: add ${o[i]} to index ${i}, which gives ${c[i]}.`); }
            f(row("values", cells(c)), row("maximum", chips([L], { 0: "d" })), "!The maximum stays 5. The cost depends on the number of operations.");
        } },
        { value: "bs", label: "Binary search on the answer", run: (f) => {
            const a = [5, 1, 4, 2];
            let lo = 5, hi = 10;
            f(row("lo / hi", chips([lo, hi])), "With limit m, element x allows `m // x - 1` operations.");
            while (lo < hi) { const m = (lo + hi) >> 1, k = a.map((x) => Math.floor(m / x) - 1), s = k.reduce((p, q) => p + q); if (s >= 5) hi = m; else lo = m + 1; f(row("operations per element", chips(k)), row("lo / hi", chips([lo, hi])), `Limit ${m}: \`${k.join(" + ")} = ${s}\` operations are possible. ${s >= 5 ? "Enough, so try a smaller limit." : "Too few."}`); }
            f(row("lo / hi", chips([lo, hi], { 0: "d", 1: "d" })), "!The answer is 5. The number of operations never enters the loop, so a billion operations would be no problem.");
        } },
    ]);

    widget("all-t73-workflow", "The workflow on \"longest substring without repeats\"", (f) => {
        const s = ["restate", "constraints", "brute force", "waste", "improve", "invariant", "code + trace", "cost"];
        const g = (i, n) => f(row("step", chips(s, { ...range(0, i - 1, "d"), [i]: "a" })), n);
        g(0, "\"Find the longest contiguous part of a string in which every letter is different.\" Example: `abcabcbb` gives 3.");
        g(1, "Up to 100,000 letters, so `N^2` is too slow. The string may be empty.");
        g(2, "Check every substring: `O(N^3)`, or `O(N^2)` with a running set.");
        g(3, "Neighbouring substrings are almost equal, and the set is rebuilt every time. That is the waste.");
        g(4, "Contiguous, longest, a rule that breaks when growing: a variable sliding window.");
        g(5, "\"The set contains exactly the letters between left and right, and none of them twice.\"");
        g(6, "Write the loop, then trace `abba`, the empty string and `aaaa`.");
        g(7, "`O(N)` time, because each letter enters and leaves once. `O(K)` memory for K different letters.");
        f(row("step", chips(s, range(0, 7, "d"))), "!Eight small steps, and none of them was a flash of genius. The waste in step 4 led to the pattern in step 5.");
    });
    widget("all-t73-route", "From wording to technique", (f) => {
        const t = ["window", "prefix + map", "binary search", "heap", "BFS", "DP", "backtracking", "Union-Find"];
        f(row("technique", chips(t)), "Read the sentence and pick a technique before you go on.");
        [["Longest part of the array with at most two different values.", 0, "Contiguous, with a rule that breaks as the window grows."], ["Number of subarrays with sum 0, negative numbers allowed.", 1, "A window would fail because of the negative numbers."], ["Smallest speed with which the work is finished in 8 hours.", 2, "Checking a speed is easy, and faster is never worse."], ["The 10 cheapest offers of a running stream.", 3, "Only 10 have to be remembered."], ["Fewest moves of a knight on a chessboard.", 4, "Equal steps in an implicit graph."], ["In how many ways can 50 euros be paid?", 5, "Counting with choices and repeated subproblems."], ["Print all ways to place 6 queens.", 6, "**All** solutions, not only their number."], ["Are these two computers connected? New cables are added all the time.", 7, "Groups that only ever merge."]].forEach(([q, i, w]) => f(row("technique", chips(t, { [i]: "d" })), `${q} **${t[i]}**. ${w}`));
        f(row("technique", chips(t, range(0, 7, "d"))), "!Look for the signal words: contiguous, count, smallest that works, top K, fewest steps, ways, all, connected.");
    });

    widget("all-t74-window", "One change breaks the picture", (f) => {
        const a = [2, 3, 1, 4], b = [5, -4, 3, 1];
        f(cells(a), "Only positive numbers. Look for a part with sum 5.");
        f(cells(a, range(0, 1, "w")), row("sum", chips([5])), "Growing the frame always raises the sum, and shrinking always lowers it.");
        f(cells(a, range(0, 2, "w")), row("sum", chips([6])), "Too large? Then it can only help to drop something on the left.");
        f(cells(b, { 1: "o" }), "Now a negative number. The same question: a part with sum 5.");
        f(cells(b, range(0, 1, "w")), row("sum", chips([1])), "The frame grew and the sum **fell** from 5 to 1. The rule \"longer means larger\" is broken.");
        f(cells(b, range(0, 3, "w")), row("prefix sums", chips([0, 5, 1, 4, 5], { 0: "d", 1: "d", 4: "d" })), "Another picture is needed: prefix sums. Two of them must differ by 5.");
        f(row("prefix sums", chips([0, 5, 1, 4, 5], { 0: "d", 1: "d", 4: "d" })), "!`5 - 0 = 5` occurs twice: `[5]` and `[5, -4, 3, 1]`. When a constraint changes, check whether your picture is still true.");
    });
    widget("all-t74-table", "The arrows show the loop order", (f) => {
        const g = (m) => grid(Array.from({ length: 4 }, (_, r) => Array.from({ length: 4 }, (_, c) => `${r}${c}`)), m);
        f(g({ "2,2": "a" }), "Mark one cell in the middle and ask which cells it needs.");
        f(g({ "2,2": "a", "1,2": "c", "2,1": "c" }), "**Up and left**: go row by row, from left to right. One row of memory is enough.");
        f(g({ "2,2": "a", "1,2": "c", "2,1": "c", "1,1": "c" }), "**With the diagonal** (LCS, edit distance): the same order, but keep one more value.");
        f(g({ "1,2": "a", "1,1": "c", "2,2": "c" }), "**Left and below** (intervals): fill by length, along the diagonals.");
        f(g({ "2,2": "a", "3,2": "c", "2,3": "c" }), "**Down and right** (dungeon game): start in the last cell.");
        f(g({ "2,2": "a", "1,2": "c", "1,0": "c" }), "**Up and further left in the same row** (0/1 knapsack): with one row, go from right to left.");
        f(g({ "2,2": "d" }), "!First draw the arrows, then write the loops. The wrong order is the most common DP bug.");
    });
    widget("all-t74-border", "The same stain, three borders", [["queue", "Queue: BFS"], ["stack", "Stack: DFS"], ["heap", "Heap: Dijkstra"]].map(([value, label]) => ({ value, label, run: (f) => {
        const g = { at: { A: [50, 110], B: [170, 40], C: [170, 180], D: [300, 40], E: [300, 180] }, w: 360, h: 230, edges: [["A", "B", 5], ["A", "C", 1], ["B", "D", 1], ["C", "E", 2], ["D", "E", 7]] };
        const N = {}, d = { A: 0 }, m = {}, o = [];
        g.edges.forEach(([a, b, w]) => { (N[a] ??= []).push([b, w]); (N[b] ??= []).push([a, w]); });
        let q = ["A"];
        f(graph(g, { A: "c" }), row("border", chips(q)), "Green: finished. Blue: border. The rest is untouched.");
        while (q.length) {
            if (value === "heap") q.sort((a, b) => d[a] - d[b]);
            const u = value === "stack" ? q.pop() : q.shift();
            if (m[u] === "d") continue;
            m[u] = "d";
            o.push(u);
            N[u].forEach(([v, w]) => { if (m[v] === "d") return; if (value === "heap") { if (d[u] + w < (d[v] ?? 99)) { d[v] = d[u] + w; if (!q.includes(v)) q.push(v); } } else if (!m[v]) q.push(v); m[v] = "c"; });
            f(graph(g, { ...m, [u]: "a" }, {}, value === "heap" ? Object.fromEntries(Object.entries(d).map(([k, v]) => [k, `${v}`])) : {}), row("border", chips(q)), row("finished", chips(o)), value === "queue" ? `Take the **oldest** vertex of the border: ${u}.` : value === "stack" ? `Take the **newest** vertex of the border: ${u}.` : `Take the **closest** vertex of the border: ${u}, distance ${d[u]}.`);
        }
        f(graph(g, m), row("order", chips(o, range(0, 4, "d"))), `!Order ${o.join(", ")}. Only the container of the border changed; the rest of the code stays the same.`);
    } })));

    widget("all-t75-growth", "How large may N be in one second?", (f) => {
        const t = [["O(N!)", 11], ["O(2^N)", 26], ["O(N^3)", 460], ["O(N^2)", 10000], ["O(N log N)", 4500000], ["O(N)", 100000000]];
        const g = (i) => row("cost", chips(t.map(([n]) => n), { [i]: "a" }));
        f(g(-1), "Assume 100 million simple steps per second.");
        t.forEach(([n, x], i) => f(g(i), row("largest N", chips([x.toLocaleString("en-US")], { 0: "d" })), `${n}: up to about ${x.toLocaleString("en-US")}.`));
        f(row("cost", chips(t.map(([n, x]) => `${n}: ${x.toLocaleString("en-US")}`), range(0, 5, "d"))), "!Read the table backward: the size in the problem statement tells you which cost is expected.");
    });
    widget("all-t75-bugs", "Three classic bugs in action", [
        { value: "remove", label: "Removing while looping", run: (f) => {
            const a = [2, 2, 3];
            f(cells(a), "Goal: remove all 2s, with a forward loop over the index.");
            f(cells(a, { 0: "a" }), "Index 0 holds a 2: remove it.");
            f(cells([2, 3], { 0: "o" }), "The second 2 slides to index 0, but the loop goes on to index 1.");
            f(cells([2, 3], { 0: "o", 1: "a" }), "Index 1 holds 3. The loop ends, and one 2 is left.");
            f(cells([3], { 0: "d" }), "!Loop backward, or copy the kept elements with a write pointer.");
        } },
        { value: "search", label: "Endless binary search", run: (f) => {
            f(row("lo / hi", chips([4, 5])), "Two values are left. The code uses `mid = (lo + hi) // 2` and, on success, `lo = mid`.");
            f(row("lo / hi / mid", chips([4, 5, 4], { 2: "a" })), "`(4 + 5) // 2 = 4`. The test succeeds, so `lo = 4`.");
            f(row("lo / hi / mid", chips([4, 5, 4], { 2: "o" })), "Nothing has changed. The same step is repeated forever.");
            f(row("lo / hi / mid", chips([4, 5, 5], { 2: "d" })), "With `mid = (lo + hi + 1) // 2 = 5` the range shrinks in both cases.");
            f(row("rule", chips(["lo = mid needs rounding up"], { 0: "d" })), "!Check every template with a range of two values. If it does not shrink, it never ends.");
        } },
        { value: "copy", label: "Storing the path without a copy", run: (f) => {
            f(row("path", chips([1, 2])), row("results", chips(["-> path"], { 0: "a" })), "The path `[1, 2]` is complete. The code stores `path` itself.");
            f(row("path", chips([1])), row("results", chips(["-> path"], { 0: "o" })), "Backtracking removes the 2. The stored result changes with it.");
            f(row("path", chips([1, 3])), row("results", chips(["-> path", "-> path"], { 0: "o", 1: "o" })), "`[1, 3]` is stored, but both entries point to the same list.");
            f(row("path", chips([])), row("results", chips(["[]", "[]"], { 0: "o", 1: "o" })), "At the end the path is empty, and so are all results.");
            f(row("results", chips(["[1, 2]", "[1, 3]"], { 0: "d", 1: "d" })), "!Store a copy: `path[:]` in Python and `[...path]` in JavaScript.");
        } },
    ]);

    widget("all-t76-tour", "The course in one minute", (f) => {
        const u = ["arrays & strings", "lists & stacks", "hashing", "trees & graphs", "heaps & tries", "sorting & search", "recursion", "greedy", "graph algorithms", "DP"];
        const q = ["Contiguous data: window, prefix sums, two pointers, Kadane.", "Order of arrival and nesting: stack, queue, deque, monotonic variants.", "Have I seen this? How often? Where? Constant time on average.", "Hierarchy and connections. DFS for depth, BFS for distance.", "Best element first, shared prefixes, ranges that change.", "Order makes data searchable. Binary search needs only a yes/no switch.", "Base case, smaller problem, combine. Backtracking undoes choices.", "Take the locally best choice, but only with a proof.", "Shortest paths, spanning trees, order, flow.", "State, transition, base case, order, answer."];
        f(row("areas", chips(u)), "Ten areas. For each one, one sentence to take with you.");
        u.forEach((x, i) => f(row("areas", chips(u, { ...range(0, i - 1, "d"), [i]: "a" })), `**${x}**: ${q[i]}`));
        f(row("areas", chips(u, range(0, 9, "d"))), "!Most problems are one or two of these ideas together. Recognise the pattern, say the invariant, check the result.");
    });
});
