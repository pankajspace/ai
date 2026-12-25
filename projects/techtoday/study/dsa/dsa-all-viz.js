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
});
