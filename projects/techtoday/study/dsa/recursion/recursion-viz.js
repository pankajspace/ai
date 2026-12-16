/* ==========================================================================
   TechToday - Recursion Course Interactive Animations (89 widgets)
   Registered via window.COURSE_VIZ_PLUGINS before recursion-study.js mounts.
   ========================================================================== */

(window.COURSE_VIZ_PLUGINS = window.COURSE_VIZ_PLUGINS || []).push((api) => {
    const {
        VIZ,
        esc,
        clone,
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
        codeHTML,
        panesHTML,
        scene,
        rowHTML,
        stackHTML,
    } = api;

    /* ---- Recursion-specific layout helpers ---- */

    const treeSVG = (W, H, nodes, edges, nStates = {}, eStates = {}, subs = {}, r = 20) => {
        let s = "";
        edges.forEach(([a, b, key]) => {
            const A = nodes[a], B = nodes[b];
            const st = eStates[key || `${a}>${b}`] || "e-idle";
            if (st === "hide") return;
            s += edgeHTML(A.x, A.y, B.x, B.y, st);
        });
        Object.entries(nodes).forEach(([id, n]) => {
            const st = nStates[id] || "n-idle";
            if (st === "hide") return;
            s += nodeHTML(n.x, n.y, n.label, st, n.r || r, subs[id] ?? n.sub ?? "");
        });
        return svgHTML(W, H, s);
    };

    const makeStackPanes = (framesList, sideTitle, sideItems, sideEmpty = "waiting...") =>
        panesHTML([
            {
                title: "Call Stack (top = active)",
                stack: true,
                items: framesList,
                empty: "(stack empty)",
            },
            {
                title: sideTitle,
                items: sideItems,
                empty: sideEmpty,
            },
        ]);

    /* ======================================================================
       UNIT 1: Mental Models & How Recursion Works (Widgets 1-15)
       ====================================================================== */

    /* 1. rec-self-similarity */
    VIZ["rec-self-similarity"] = {
        title: "Self-similarity: peeling nested boxes [[[[]]]]",
        legend: [["lg-act", "opening box"], ["lg-cmp", "waiting outer box"], ["lg-done", "returned count"]],
        build() {
            const frames = [];
            const W = 540, H = 180;
            const draw = (openDepth, retDepth, note) => {
                let s = "";
                const rects = [
                    [30, 18, 480, 144, "Box 1"],
                    [78, 36, 384, 108, "Box 2"],
                    [126, 54, 288, 72, "Box 3"],
                    [174, 72, 192, 36, "Base [] -> 1"],
                ];
                rects.forEach(([x, y, w, h, lbl], i) => {
                    let cls = "n-idle";
                    if (retDepth !== null && i >= retDepth) cls = "n-done";
                    else if (i === openDepth) cls = "n-act";
                    else if (i < openDepth) cls = "n-cmp";
                    s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" class="${cls}" stroke-width="2"/>`;
                    const txt = retDepth !== null && i >= retDepth ? `${lbl} => ${4 - i}` : lbl;
                    const dark = cls !== "n-idle" ? " n-label-dark" : "";
                    s += `<text x="${x + w / 2}" y="${y + (i === 3 ? 19 : 13)}" class="n-label${dark}" style="font-size:11px">${esc(txt)}</text>`;
                });
                frames.push({ stage: svgHTML(W, H, s), note });
            };
            draw(0, null, "Start at outer <b>Box 1</b>. It is not empty, so count = <code>1 + count(Box 2)</code>.");
            draw(1, null, "Open <b>Box 2</b>. Still nested -> delegate <code>1 + count(Box 3)</code>.");
            draw(2, null, "Open <b>Box 3</b>. Still nested -> delegate <code>1 + count(Base)</code>.");
            draw(3, 3, "Hit <b>Base Case</b> <code>[]</code>! Innermost box immediately returns <code>1</code>.");
            draw(2, 2, "Unwind to <b>Box 3</b>: computes <code>1 + 1 = 2</code> and returns <code>2</code>.");
            draw(1, 1, "Unwind to <b>Box 2</b>: computes <code>1 + 2 = 3</code> and returns <code>3</code>.");
            draw(0, 0, "<b>Conclusion.</b> Outer Box 1 computes <code>1 + 3 = 4</code>. One self-similar rule solved arbitrary nesting without knowing depth upfront.");
            return frames;
        },
    };

    /* 2. q-factorial-compare */
    VIZ["q-factorial-compare"] = {
        title: "Factorial(4): Recursive Call Stack vs Iterative Loop",
        legend: [["lg-act", "active step"], ["lg-cmp", "paused frame"], ["lg-done", "computed"]],
        options: [
            { value: "rec", label: "Recursive O(N) stack" },
            { value: "iter", label: "Iterative O(1) space" },
        ],
        build(opt = "rec") {
            const frames = [];
            if (opt === "iter") {
                let res = 1;
                frames.push({
                    stage: makeStackPanes([{ text: "main(): result = 1", cls: "is-act" }], "Loop State", ["k = -", "result = 1"]),
                    note: "Iterative start: initialize <code>result = 1</code>. Only one stack frame exists.",
                });
                for (let k = 2; k <= 4; k++) {
                    const prev = res;
                    res *= k;
                    frames.push({
                        stage: makeStackPanes(
                            [{ text: `main(): k=${k}, result=${res}`, cls: "is-act" }],
                            "Loop Multiplication",
                            [{ text: `${prev} * ${k} = ${res}`, cls: "is-done" }]
                        ),
                        note: `Iteration <code>k = ${k}</code>: multiply <code>${prev} * ${k} = ${res}</code> in place.`,
                    });
                }
                frames.push({
                    stage: makeStackPanes([{ text: "main() -> returns 24", cls: "is-done" }], "Final Answer", [{ text: "4! = 24", cls: "is-done" }]),
                    note: "<b>Conclusion.</b> Iterative factorial runs in <code>O(N)</code> time and <code>O(1)</code> space with zero extra call frames.",
                });
                return frames;
            }
            frames.push({ stage: makeStackPanes([{ text: "fact(4): 4 * ?", cls: "is-act" }], "Return Flow", []), note: "Push <code>fact(4)</code>. Needs <code>fact(3)</code> first." });
            frames.push({ stage: makeStackPanes([{ text: "fact(4): 4 * ?", cls: "is-cmp" }, { text: "fact(3): 3 * ?", cls: "is-act" }], "Return Flow", []), note: "Push <code>fact(3)</code>. Needs <code>fact(2)</code>." });
            frames.push({ stage: makeStackPanes([{ text: "fact(4): 4 * ?", cls: "is-cmp" }, { text: "fact(3): 3 * ?", cls: "is-cmp" }, { text: "fact(2): 2 * ?", cls: "is-act" }], "Return Flow", []), note: "Push <code>fact(2)</code>. Needs <code>fact(1)</code>." });
            frames.push({ stage: makeStackPanes([{ text: "fact(4): 4 * ?", cls: "is-cmp" }, { text: "fact(3): 3 * ?", cls: "is-cmp" }, { text: "fact(2): 2 * ?", cls: "is-cmp" }, { text: "fact(1) -> base 1", cls: "is-done" }], "Return Flow", [{ text: "fact(1) = 1", cls: "is-done" }]), note: "Base case reached at <code>n = 1</code>! Returns <code>1</code>." });
            frames.push({ stage: makeStackPanes([{ text: "fact(4): 4 * ?", cls: "is-cmp" }, { text: "fact(3): 3 * ?", cls: "is-cmp" }, { text: "fact(2): 2 * 1 = 2", cls: "is-done" }], "Return Flow", [{ text: "fact(1) = 1", cls: "is-done" }, { text: "fact(2) = 2", cls: "is-done" }]), note: "Unwind <code>fact(2)</code>: computes <code>2 * 1 = 2</code> and pops." });
            frames.push({ stage: makeStackPanes([{ text: "fact(4): 4 * ?", cls: "is-cmp" }, { text: "fact(3): 3 * 2 = 6", cls: "is-done" }], "Return Flow", [{ text: "fact(2) = 2", cls: "is-done" }, { text: "fact(3) = 6", cls: "is-done" }]), note: "Unwind <code>fact(3)</code>: computes <code>3 * 2 = 6</code> and pops." });
            frames.push({ stage: makeStackPanes([{ text: "fact(4): 4 * 6 = 24", cls: "is-done" }], "Return Flow", [{ text: "4! = 24", cls: "is-done" }]), note: "<b>Conclusion.</b> Recursive factorial mirrors math directly in <code>O(N)</code> time and <code>O(N)</code> stack space." });
            return frames;
        },
    };

    /* 3. q-sum-digits */
    VIZ["q-sum-digits"] = {
        title: "Sum Digits of 4729 via n % 10 and n // 10",
        legend: [["lg-act", "active frame"], ["lg-cmp", "waiting digit"], ["lg-done", "summed"]],
        build() {
            const frames = [];
            frames.push({ stage: makeStackPanes([{ text: "sum(4729): 9 + ?", cls: "is-act" }], "Peeled Digits", ["9"]), note: "<code>4729 % 10 = 9</code>, shrink to <code>4729 // 10 = 472</code>." });
            frames.push({ stage: makeStackPanes([{ text: "sum(4729): 9 + ?", cls: "is-cmp" }, { text: "sum(472): 2 + ?", cls: "is-act" }], "Peeled Digits", ["9", "2"]), note: "<code>472 % 10 = 2</code>, shrink to <code>47</code>." });
            frames.push({ stage: makeStackPanes([{ text: "sum(4729): 9 + ?", cls: "is-cmp" }, { text: "sum(472): 2 + ?", cls: "is-cmp" }, { text: "sum(47): 7 + ?", cls: "is-act" }], "Peeled Digits", ["9", "2", "7"]), note: "<code>47 % 10 = 7</code>, shrink to <code>4</code>." });
            frames.push({ stage: makeStackPanes([{ text: "sum(4729): 9 + ?", cls: "is-cmp" }, { text: "sum(472): 2 + ?", cls: "is-cmp" }, { text: "sum(47): 7 + ?", cls: "is-cmp" }, { text: "sum(4) -> base 4", cls: "is-done" }], "Return Sum", [{ text: "4", cls: "is-done" }]), note: "Base case <code>4 &lt; 10</code>! Immediately returns <code>4</code>." });
            frames.push({ stage: makeStackPanes([{ text: "sum(4729): 9 + ?", cls: "is-cmp" }, { text: "sum(472): 2 + ?", cls: "is-cmp" }, { text: "sum(47): 7 + 4 = 11", cls: "is-done" }], "Return Sum", [{ text: "11", cls: "is-done" }]), note: "Unwind: <code>7 + 4 = 11</code>." });
            frames.push({ stage: makeStackPanes([{ text: "sum(4729): 9 + ?", cls: "is-cmp" }, { text: "sum(472): 2 + 11 = 13", cls: "is-done" }], "Return Sum", [{ text: "13", cls: "is-done" }]), note: "Unwind: <code>2 + 11 = 13</code>." });
            frames.push({ stage: makeStackPanes([{ text: "sum(4729): 9 + 13 = 22", cls: "is-done" }], "Return Sum", [{ text: "22", cls: "is-done" }]), note: "<b>Conclusion.</b> Peeling one base-10 digit per call completes in <code>O(log10 N)</code> time and stack depth." });
            return frames;
        },
    };

    /* 4. rec-call-stack */
    VIZ["rec-call-stack"] = {
        title: "Call Stack Winding (Push) & Unwinding (Pop) for sum(1..3)",
        legend: [["lg-act", "top executing frame"], ["lg-cmp", "paused caller"], ["lg-done", "returned"]],
        build() {
            const frames = [];
            const src = [
                "def trace_stack(n):",
                "    if n == 1: return 1",
                "    sub = trace_stack(n - 1)",
                "    return n + sub",
            ];
            const add = (line, stk, note) =>
                frames.push({ stage: stackHTML(codeHTML(src, { [line]: "is-act" }), makeStackPanes(stk, "Phase", [{ text: line === 3 ? "UNWINDING (Pop)" : "WINDING (Push)", cls: line === 3 ? "is-done" : "is-act" }])), note });
            add(0, [{ text: "n=3 | line 1", cls: "is-act" }], "Call <code>trace_stack(3)</code>: frame pushed with private local <code>n = 3</code>.");
            add(2, [{ text: "n=3 | paused @ line 3", cls: "is-cmp" }, { text: "n=2 | line 1", cls: "is-act" }], "<code>n=3</code> pauses at line 3 and pushes frame <code>n=2</code> on top.");
            add(2, [{ text: "n=3 | paused @ line 3", cls: "is-cmp" }, { text: "n=2 | paused @ line 3", cls: "is-cmp" }, { text: "n=1 | line 1", cls: "is-act" }], "<code>n=2</code> pauses at line 3 and pushes frame <code>n=1</code>.");
            add(1, [{ text: "n=3 | paused @ line 3", cls: "is-cmp" }, { text: "n=2 | paused @ line 3", cls: "is-cmp" }, { text: "n=1 -> returns 1", cls: "is-done" }], "Base case <code>n == 1</code> triggers! Frame <code>n=1</code> returns <code>1</code> and pops.");
            add(3, [{ text: "n=3 | paused @ line 3", cls: "is-cmp" }, { text: "n=2 | sub=1 -> ret 3", cls: "is-done" }], "Frame <code>n=2</code> resumes at line 4 with <code>sub = 1</code>, returns <code>2 + 1 = 3</code>.");
            add(3, [{ text: "n=3 | sub=3 -> ret 6", cls: "is-done" }], "<b>Conclusion.</b> Frame <code>n=3</code> resumes with <code>sub = 3</code>, returns <code>6</code>, and empties the stack (LIFO order).");
            return frames;
        },
    };

    /* 5. q-call-order-mirror */
    VIZ["q-call-order-mirror"] = {
        title: "Pre-Call vs Post-Call Mirror Order (n = 3)",
        legend: [["lg-act", "pre-call (down)"], ["lg-done", "post-call (up)"], ["lg-cmp", "base"]],
        build() {
            const frames = [];
            const seq = [
                { stk: ["n=3"], log: [{ t: "down:3", c: "is-act" }], note: "Enter <code>n=3</code>: append <code>down:3</code> before recursing." },
                { stk: ["n=3", "n=2"], log: [{ t: "down:3" }, { t: "down:2", c: "is-act" }], note: "Enter <code>n=2</code>: append <code>down:2</code>." },
                { stk: ["n=3", "n=2", "n=1"], log: [{ t: "down:3" }, { t: "down:2" }, { t: "down:1", c: "is-act" }], note: "Enter <code>n=1</code>: append <code>down:1</code>." },
                { stk: ["n=3", "n=2", "n=1", "n=0"], log: [{ t: "down:3" }, { t: "down:2" }, { t: "down:1" }, { t: "base:0", c: "is-cmp" }], note: "Base case <code>n=0</code>: append <code>base:0</code> and begin unwinding." },
                { stk: ["n=3", "n=2", "n=1"], log: [{ t: "down:3" }, { t: "down:2" }, { t: "down:1" }, { t: "base:0" }, { t: "up:1", c: "is-done" }], note: "Resume <code>n=1</code> after call: append <code>up:1</code>." },
                { stk: ["n=3", "n=2"], log: [{ t: "down:3" }, { t: "down:2" }, { t: "down:1" }, { t: "base:0" }, { t: "up:1" }, { t: "up:2", c: "is-done" }], note: "Resume <code>n=2</code> after call: append <code>up:2</code>." },
                { stk: ["n=3"], log: [{ t: "down:3" }, { t: "down:2" }, { t: "down:1" }, { t: "base:0" }, { t: "up:1" }, { t: "up:2" }, { t: "up:3", c: "is-done" }], note: "<b>Conclusion.</b> Code before recursion runs top-down (<code>3,2,1</code>); code after recursion runs in exact mirror LIFO order (<code>1,2,3</code>)." },
            ];
            seq.forEach((s) => {
                frames.push({
                    stage: stackHTML(
                        rowHTML("Active Stack", s.stk.map((x, i) => ({ t: x, c: i === s.stk.length - 1 ? "is-act" : "" }))),
                        rowHTML("Output Log", s.log)
                    ),
                    note: s.note,
                });
            });
            return frames;
        },
    };

    /* 6. q-nested-depth */
    VIZ["q-nested-depth"] = {
        title: "Measuring Max Nesting Depth on [1, [2, [3]], 4]",
        legend: [["lg-act", "active container"], ["lg-done", "computed depth"]],
        build() {
            const nodes = {
                L0: { x: 260, y: 34, label: "[1,[2,[3]],4]" },
                L1: { x: 260, y: 102, label: "[2, [3]]" },
                L2: { x: 260, y: 170, label: "[3]" },
            };
            const edges = [["L0", "L1"], ["L1", "L2"]];
            return [
                { stage: treeSVG(520, 210, nodes, edges, { L0: "n-act" }, {}, { L0: "depth?" }, 28), note: "Start at outer list. Sees integer <code>1</code> (ignore), then encounters sublist <code>[2, [3]]</code>." },
                { stage: treeSVG(520, 210, nodes, edges, { L0: "n-cmp", L1: "n-act" }, { "L0>L1": "e-act" }, { L1: "depth?" }, 28), note: "Recurse into <code>[2, [3]]</code>. Skips <code>2</code>, finds inner sublist <code>[3]</code>." },
                { stage: treeSVG(520, 210, nodes, edges, { L0: "n-cmp", L1: "n-cmp", L2: "n-done" }, { "L0>L1": "e-act", "L1>L2": "e-done" }, { L2: "ret 1" }, 28), note: "<code>[3]</code> contains no sublists -> <code>best_child = 0</code> -> returns <code>1 + 0 = 1</code>." },
                { stage: treeSVG(520, 210, nodes, edges, { L0: "n-cmp", L1: "n-done", L2: "n-done" }, { "L0>L1": "e-done", "L1>L2": "e-done" }, { L1: "ret 2", L2: "1" }, 28), note: "Unwind to <code>[2, [3]]</code>: returns <code>1 + 1 = 2</code>." },
                { stage: treeSVG(520, 210, nodes, edges, { L0: "n-done", L1: "n-done", L2: "n-done" }, { "L0>L1": "e-done", "L1>L2": "e-done" }, { L0: "ret 3", L1: "2", L2: "1" }, 28), note: "<b>Conclusion.</b> Outer list returns <code>1 + 2 = 3</code>. Maximum stack depth equals the nesting depth <code>D = 3</code>." },
            ];
        },
    };

    /* 7. rec-leap-of-faith */
    VIZ["rec-leap-of-faith"] = {
        title: "Leap of Faith: Delegating n-1 Disks as a Black Box",
        legend: [["lg-cmp", "trusted black-box call"], ["lg-act", "your ONE manual move"], ["lg-done", "goal reached"]],
        build() {
            const nodes = {
                src: { x: 24, y: 50, w: 130, h: 66, label: "Peg A (src)" },
                aux: { x: 205, y: 50, w: 130, h: 66, label: "Peg B (aux)" },
                dst: { x: 386, y: 50, w: 130, h: 66, label: "Peg C (dst)" },
            };
            const edges = [
                { a: "src", b: "aux", id: "e1", label: "hanoi(n-1)" },
                { a: "src", b: "dst", id: "e2", label: "Disk n", off: -18 },
                { a: "aux", b: "dst", id: "e3", label: "hanoi(n-1)" },
            ];
            return [
                { stage: scene(540, 160, nodes, edges, { n: { src: "n-act" }, sub: { src: "[1..n-1] + Disk n", aux: "empty", dst: "empty" }, e: { e1: "hide", e2: "hide", e3: "hide" } }), note: "Start: <code>n</code> disks on Peg A. Do NOT trace individual sub-moves — think only in 3 steps." },
                { stage: scene(540, 160, nodes, edges, { n: { src: "n-idle", aux: "n-cmp" }, sub: { src: "Disk n only", aux: "[1..n-1] (trusted!)", dst: "empty" }, e: { e1: "e-act", e2: "hide", e3: "hide" } }), note: "<b>Step 1 (Leap of Faith):</b> Trust <code>hanoi(n-1, A, C, B)</code> to move top <code>n-1</code> disks onto Peg B." },
                { stage: scene(540, 160, nodes, edges, { n: { aux: "n-cmp", dst: "n-act" }, sub: { src: "empty", aux: "[1..n-1]", dst: "Disk n" }, e: { e1: "e-idle", e2: "e-act", e3: "hide" } }), note: "<b>Step 2 (Your only real work):</b> Move the single largest <code>Disk n</code> directly from A -> C." },
                { stage: scene(540, 160, nodes, edges, { n: { dst: "n-done" }, sub: { src: "empty", aux: "empty", dst: "[1..n-1] + Disk n" }, e: { e1: "e-done", e2: "e-done", e3: "e-done" } }), note: "<b>Conclusion.</b> <b>Step 3 (Leap of Faith):</b> Trust <code>hanoi(n-1, B, A, C)</code> to stack <code>n-1</code> disks onto Disk n. All <code>2^n - 1</code> moves emerge automatically!" },
            ];
        },
    };

    /* 8. q-tower-of-hanoi */
    VIZ["q-tower-of-hanoi"] = {
        title: "Tower of Hanoi (n = 3): All 7 Moves",
        legend: [["lg-act", "moving disk"], ["lg-done", "placed on C"]],
        build() {
            const frames = [];
            const pegs = { A: [3, 2, 1], B: [], C: [] };
            const snap = (moved, note, done = false) => {
                frames.push({
                    stage: panesHTML(["A", "B", "C"].map((p) => ({
                        title: `Peg ${p}`,
                        stack: true,
                        items: pegs[p].map((d) => ({
                            text: `Disk ${d} (${"=".repeat(d * 2)})`,
                            cls: done ? "is-done" : d === moved ? "is-act" : "",
                        })),
                        empty: "(empty)",
                    }))),
                    note,
                });
            };
            snap(null, "Initial state: 3 disks stacked largest-to-smallest on Peg A.");
            const moves = [];
            const rec = (k, s, a, d) => {
                if (k === 0) return;
                rec(k - 1, s, d, a);
                moves.push([k, s, d]);
                rec(k - 1, a, s, d);
            };
            rec(3, "A", "B", "C");
            moves.forEach(([disk, s, d], idx) => {
                pegs[d].push(pegs[s].pop());
                const last = idx === moves.length - 1;
                snap(disk, last
                    ? `<b>Conclusion.</b> Move ${idx + 1}/7: <code>Disk ${disk}: ${s} -&gt; ${d}</code>. All 3 disks transferred legally in <code>2^3 - 1 = 7</code> moves.`
                    : `Move ${idx + 1}/7: <code>Disk ${disk}: ${s} -&gt; ${d}</code>.`, last);
            });
            return frames;
        },
    };

    /* 9. q-reverse-stack */
    VIZ["q-reverse-stack"] = {
        title: "Reverse Stack [1, 2, 3] Using Only Recursion",
        legend: [["lg-act", "popped & held in call frame"], ["lg-done", "reversed order"]],
        build() {
            const frames = [];
            const push = (stk, held, note) => frames.push({
                stage: panesHTML([
                    { title: "Data Stack", stack: true, items: stk, empty: "(empty)" },
                    { title: "Paused Call Frames", stack: true, items: held, empty: "(none)" },
                ]),
                note,
            });
            push(["1", "2", "3"], [], "Start with stack <code>[1, 2, 3]</code> (3 on top).");
            push(["1", "2"], [{ text: "rev holds top=3", cls: "is-act" }], "Pop <code>3</code> into frame 1, recurse on <code>[1, 2]</code>.");
            push(["1"], [{ text: "rev holds top=3", cls: "is-cmp" }, { text: "rev holds top=2", cls: "is-act" }], "Pop <code>2</code> into frame 2, recurse on <code>[1]</code> (base case!).");
            push(["2", "1"], [{ text: "rev holds top=3", cls: "is-cmp" }, { text: "insert_bottom(2) done", cls: "is-done" }], "Unwind frame 2: <code>insert_at_bottom([1], 2)</code> places <code>2</code> under <code>1</code> -> <code>[2, 1]</code>.");
            push([{ text: "3", cls: "is-done" }, { text: "2", cls: "is-done" }, { text: "1", cls: "is-done" }], [{ text: "insert_bottom(3) done", cls: "is-done" }], "<b>Conclusion.</b> Unwind frame 1: <code>insert_at_bottom([2, 1], 3)</code> slides <code>3</code> to index 0 -> <code>[3, 2, 1]</code> in <code>O(N^2)</code> time, <code>O(N)</code> stack.");
            return frames;
        },
    };

    /* 10. rec-four-visualizations */
    VIZ["rec-four-visualizations"] = {
        title: "The 4 Ways to Visualize Any Recursion Problem",
        legend: [["lg-act", "focus lens"], ["lg-done", "best match"]],
        build() {
            const lenses = [
                {
                    name: "1. Call Stack Boxes",
                    stage: makeStackPanes([{ text: "f(3): 3 * ?", cls: "is-cmp" }, { text: "f(2): 2 * ?", cls: "is-cmp" }, { text: "f(1) -> 1", cls: "is-act" }], "When to draw", [{ text: "Linear recursion", cls: "is-done" }, { text: "Pre vs Post order", cls: "is-done" }, { text: "Debugging bugs", cls: "is-done" }]),
                    note: "<b>Lens 1 — Call Stack Boxes:</b> Shows paused frames & return order. Draw this for linear chains, pre/post work, and stack-space debugging.",
                },
                {
                    name: "2. Recursion Tree",
                    stage: treeSVG(520, 170, { r: { x: 260, y: 28, label: "f(4)" }, a: { x: 160, y: 88, label: "f(3)" }, b: { x: 360, y: 88, label: "f(2)" }, c: { x: 110, y: 145, label: "f(2)" }, d: { x: 210, y: 145, label: "f(1)" } }, [["r", "a"], ["r", "b"], ["a", "c"], ["a", "d"]], { r: "n-act", b: "n-cmp", c: "n-cmp" }, { "r>a": "e-act", "r>b": "e-act" }),
                    note: "<b>Lens 2 — Recursion Tree:</b> Nodes are subproblems. Draw this to count Time/Space complexity and spot duplicate nodes (<code>f(2)</code> appears twice -> Memoize!).",
                },
                {
                    name: "3. Decision Tree",
                    stage: treeSVG(520, 170, { r: { x: 260, y: 28, label: '""' }, a: { x: 160, y: 92, label: '"0"' }, b: { x: 360, y: 92, label: '"1"' }, c: { x: 110, y: 148, label: '"00"' }, d: { x: 210, y: 148, label: '"01"' } }, [["r", "a"], ["r", "b"], ["a", "c"], ["a", "d"]], { r: "n-idle", a: "n-act", c: "n-done", d: "n-done" }, { "r>a": "e-act", "a>c": "e-done", "a>d": "e-done" }),
                    note: "<b>Lens 3 — Decision Tree:</b> Edges are choices (<code>pick/skip</code>, <code>0/1</code>). Draw this for Backtracking, Subsets, Permutations, and Combinations.",
                },
                {
                    name: "4. Box Reduction",
                    stage: scene(520, 140, { h: { x: 40, y: 40, w: 110, h: 52, label: "head (1)" }, t: { x: 195, y: 40, w: 145, h: 52, label: "tail (N-1) [trust!]" }, out: { x: 385, y: 40, w: 110, h: 52, label: "Combine" } }, [{ a: "h", b: "out", id: "e1", off: -16 }, { a: "t", b: "out", id: "e2" }], { n: { h: "n-act", t: "n-cmp", out: "n-done" }, e: { e1: "e-act", e2: "e-done" } }),
                    note: "<b>Conclusion.</b> <b>Lens 4 — Box Reduction:</b> Peel 1 element and trust the N-1 black box. Draw this to design clean Linked List, Tree, and Induction recurrences!",
                },
            ];
            return lenses.map((l) => ({ stage: l.stage, note: l.note }));
        },
    };

    /* 11. q-binary-strings-tree */
    VIZ["q-binary-strings-tree"] = {
        title: "Decision Tree for Binary Strings of Length 2",
        legend: [["lg-act", "exploring prefix"], ["lg-done", "collected leaf"]],
        build() {
            const nodes = {
                r: { x: 260, y: 28, label: '""' },
                n0: { x: 150, y: 90, label: '"0"' },
                n1: { x: 370, y: 90, label: '"1"' },
                n00: { x: 95, y: 155, label: '"00"' },
                n01: { x: 205, y: 155, label: '"01"' },
                n10: { x: 315, y: 155, label: '"10"' },
                n11: { x: 425, y: 155, label: '"11"' },
            };
            const edges = [["r", "n0"], ["r", "n1"], ["n0", "n00"], ["n0", "n01"], ["n1", "n10"], ["n1", "n11"]];
            return [
                { stage: treeSVG(520, 195, nodes, edges, { r: "n-act" }), note: "Start at root <code>\"\"</code>. Branch left on <code>'0'</code>, right on <code>'1'</code>." },
                { stage: treeSVG(520, 195, nodes, edges, { r: "n-cmp", n0: "n-act" }, { "r>n0": "e-act" }), note: "Choose <code>'0'</code> -> prefix <code>\"0\"</code> (length 1 &lt; 2)." },
                { stage: treeSVG(520, 195, nodes, edges, { r: "n-cmp", n0: "n-cmp", n00: "n-done" }, { "r>n0": "e-act", "n0>n00": "e-done" }), note: "Choose <code>'0'</code> -> leaf <code>\"00\"</code>! Record <code>\"00\"</code> and backtrack." },
                { stage: treeSVG(520, 195, nodes, edges, { r: "n-cmp", n0: "n-done", n00: "n-done", n01: "n-done" }, { "r>n0": "e-done", "n0>n00": "e-done", "n0>n01": "e-done" }), note: "Choose <code>'1'</code> -> leaf <code>\"01\"</code>! Left subtree complete." },
                { stage: treeSVG(520, 195, nodes, edges, { r: "n-cmp", n0: "n-done", n00: "n-done", n01: "n-done", n1: "n-act", n10: "n-done" }, { "r>n0": "e-done", "r>n1": "e-act", "n1>n10": "e-done" }), note: "Explore right branch <code>\"1\"</code> -> record leaf <code>\"10\"</code>." },
                { stage: treeSVG(520, 195, nodes, edges, { r: "n-done", n0: "n-done", n1: "n-done", n00: "n-done", n01: "n-done", n10: "n-done", n11: "n-done" }, { "r>n0": "e-done", "r>n1": "e-done", "n0>n00": "e-done", "n0>n01": "e-done", "n1>n10": "e-done", "n1>n11": "e-done" }), note: "<b>Conclusion.</b> Record <code>\"11\"</code>. All <code>2^2 = 4</code> strings collected in lexicographic order with stack depth <code>N = 2</code>." },
            ];
        },
    };

    /* 12. q-climb-stairs */
    VIZ["q-climb-stairs"] = {
        title: "Climbing Stairs (n = 4): Pure Tree vs Memoized Cache",
        legend: [["lg-act", "computing"], ["lg-cmp", "duplicate / cache hit"], ["lg-done", "solved"]],
        options: [
            { value: "memo", label: "Memoized O(N)" },
            { value: "pure", label: "Pure Tree O(2^N)" },
        ],
        build(opt = "memo") {
            const nodes = {
                n4: { x: 260, y: 26, label: "w(4)" },
                n3: { x: 160, y: 80, label: "w(3)" },
                n2r: { x: 360, y: 80, label: "w(2)" },
                n2l: { x: 105, y: 136, label: "w(2)" },
                n1a: { x: 215, y: 136, label: "w(1)" },
                n1b: { x: 70, y: 190, label: "w(1)" },
                n0b: { x: 140, y: 190, label: "w(0)" },
            };
            const edges = [["n4", "n3"], ["n4", "n2r"], ["n3", "n2l"], ["n3", "n1a"], ["n2l", "n1b"], ["n2l", "n0b"]];
            const frames = [
                { stage: treeSVG(520, 222, nodes, edges, { n4: "n-act" }), note: "Compute <code>ways(4) = ways(3) + ways(2)</code>." },
                { stage: treeSVG(520, 222, nodes, edges, { n4: "n-cmp", n3: "n-act", n2l: "n-act" }, { "n4>n3": "e-act", "n3>n2l": "e-act" }), note: "Left spine descends: <code>w(4) -&gt; w(3) -&gt; w(2)</code>." },
                { stage: treeSVG(520, 222, nodes, edges, { n4: "n-cmp", n3: "n-cmp", n2l: "n-done", n1b: "n-done", n0b: "n-done" }, { "n2l>n1b": "e-done", "n2l>n0b": "e-done" }, { n2l: "=2" }), note: "<code>w(2) = w(1) + w(0) = 1 + 1 = 2</code>." + (opt === "memo" ? " Stored in <code>memo[2] = 2</code>!" : "") },
                { stage: treeSVG(520, 222, nodes, edges, { n4: "n-cmp", n3: "n-done", n2l: "n-done", n1a: "n-done", n1b: "n-done", n0b: "n-done" }, { "n3>n2l": "e-done", "n3>n1a": "e-done" }, { n3: "=3", n2l: "=2", n1a: "=1" }), note: "<code>w(3) = 2 + 1 = 3</code>." + (opt === "memo" ? " Stored in <code>memo[3] = 3</code>." : "") },
                { stage: treeSVG(520, 222, nodes, edges, { n4: "n-act", n3: "n-done", n2r: "n-cmp", n2l: "n-done", n1a: "n-done", n1b: "n-done", n0b: "n-done" }, { "n4>n3": "e-done", "n4>n2r": "e-act" }, { n3: "=3", n2r: opt === "memo" ? "HIT=2" : "recompute!" }), note: opt === "memo" ? "Right child <code>w(2)</code> hits <code>memo[2] = 2</code> in <code>O(1)</code> — zero re-expansion!" : "Without memoization, right child <code>w(2)</code> re-runs its entire subtree from scratch!" },
                { stage: treeSVG(520, 222, nodes, edges, { n4: "n-done", n3: "n-done", n2r: "n-done", n2l: "n-done", n1a: "n-done", n1b: "n-done", n0b: "n-done" }, { "n4>n3": "e-done", "n4>n2r": "e-done" }, { n4: "=5", n3: "=3", n2r: "=2" }), note: opt === "memo" ? "<b>Conclusion.</b> Memoization returns <code>5</code> in <code>O(N)</code> time by solving each stair count once." : "<b>Conclusion.</b> Pure recursion returns <code>5</code> but duplicates subtrees exponentially in <code>O(2^N)</code> time." },
            ];
            return frames;
        },
    };

    /* 13. rec-five-step-blueprint */
    VIZ["rec-five-step-blueprint"] = {
        title: "The 5-Step Blueprint Applied to is_sorted([2, 5, 7, 9])",
        legend: [["lg-act", "current step"], ["lg-done", "verified"]],
        build() {
            const steps = [
                { i: 0, title: "Step 1: Contract", desc: "is_sorted(arr, i) -> True iff arr[i:] is non-decreasing." },
                { i: 1, title: "Step 2: Draw N=3", desc: "[2, 5, 7] => check (2 <= 5) AND is_sorted([5, 7])." },
                { i: 2, title: "Step 3: Base Case", desc: "i >= len(arr) - 1 -> 0 or 1 item is always sorted -> True." },
                { i: 3, title: "Step 4: Recurrence", desc: "if arr[i] > arr[i+1]: return False; return is_sorted(arr, i+1)." },
                { i: 4, title: "Step 5: Verify", desc: "i increases by +1 each call -> terminates in O(N) time, O(N) stack." },
            ];
            return steps.map((st, idx) => ({
                stage: stackHTML(
                    panesHTML([{
                        title: "5-Step Recursion Blueprint",
                        items: steps.map((x, j) => ({
                            text: `${x.title}: ${x.desc}`,
                            cls: j < idx ? "is-done" : j === idx ? "is-act" : "",
                        })),
                    }])
                ),
                note: idx === 4
                    ? "<b>Conclusion.</b> Running all 5 steps takes under 60 seconds and locks down contract, base cases, recurrence, and complexity before writing line 1."
                    : `<b>${st.title}.</b> ${esc(st.desc)}`,
            }));
        },
    };

    /* 14. q-fast-pow */
    VIZ["q-fast-pow"] = {
        title: "Binary Exponentiation fast_pow(2, 10) vs Linear Power",
        legend: [["lg-act", "active step"], ["lg-done", "computed"]],
        options: [
            { value: "fast", label: "Binary Halving O(log N)" },
            { value: "linear", label: "Linear O(N)" },
        ],
        build(opt = "fast") {
            const frames = [];
            if (opt === "linear") {
                for (let k = 10; k >= 5; k--) {
                    frames.push({
                        stage: cellsHTML([10, 9, 8, 7, 6, 5, "...", 0], { [10 - k]: "is-active" }, { [10 - k]: `n=${k}` }),
                        note: `Linear recursion shrinks <code>n</code> by only 1 (<code>2 * pow(2, ${k - 1})</code>) — requires all <code>10</code> frames.`,
                    });
                }
                frames.push({
                    stage: cellsHTML([10, 9, 8, 7, 6, 5, "...", 0], { 7: "is-done" }, { 7: "1024" }),
                    note: "<b>Conclusion.</b> Linear power takes <code>O(N)</code> multiplications and overflows the stack on large exponents like <code>n = 10^9</code>.",
                });
                return frames;
            }
            const chain = [10, 5, 2, 1, 0];
            chain.forEach((v, idx) => {
                frames.push({
                    stage: cellsHTML(chain, { [idx]: "is-active" }, { [idx]: `n=${v}` }),
                    note: v === 0 ? "Base case <code>n = 0</code> returns <code>1</code> after just 4 halvings!" : `Halve exponent: <code>n = ${v}</code> -&gt; recurse once on <code>n // 2 = ${Math.floor(v / 2)}</code>.`,
                });
            });
            const unwind = [
                [3, "1", "half=1, odd -> 1*1*2 = 2"],
                [2, "2", "half=2, even -> 2*2 = 4"],
                [1, "5", "half=4, odd -> 4*4*2 = 32"],
                [0, "10", "<b>Conclusion.</b> half=32, even -> <code>32 * 32 = 1024</code>! Halving computes <code>2^10</code> in <code>O(log N)</code> time and stack depth."],
            ];
            unwind.forEach(([idx, lbl, note]) => {
                const marks = {};
                for (let j = idx; j < chain.length; j++) marks[j] = "is-done";
                frames.push({ stage: cellsHTML([1024, 32, 4, 2, 1], marks, { [idx]: `2^${lbl}` }), note });
            });
            return frames;
        },
    };

    /* 15. q-josephus */
    VIZ["q-josephus"] = {
        title: "Josephus Index-Shift Recurrence (n = 5, k = 2)",
        legend: [["lg-act", "survivor index in sub-circle"], ["lg-done", "mapped back +k mod n"]],
        build() {
            const frames = [];
            let surv = 0;
            frames.push({
                stage: cellsHTML([0], { 0: "is-done" }, { 0: "base" }),
                note: "Base case <code>n = 1</code>: the single person at index <code>0</code> survives.",
            });
            for (let n = 2; n <= 5; n++) {
                const prev = surv;
                surv = (prev + 2) % n;
                const arr = Array.from({ length: n }, (_, i) => i);
                frames.push({
                    stage: cellsHTML(arr, { [surv]: n === 5 ? "is-done" : "is-active" }, { [surv]: `surv=${surv}` }),
                    note: n === 5
                        ? `<b>Conclusion.</b> Unwind to <code>n = 5</code>: <code>(${prev} + 2) % 5 = ${surv}</code>! Shifting survivor indices solves Josephus in <code>O(N)</code> without simulating deletions.`
                        : `Unwind to circle of size <code>n = ${n}</code>: <code>(${prev} + 2) % ${n} = ${surv}</code>.`,
                });
            }
            return frames;
        },
    };

    /* ======================================================================
       UNIT 2: Core Recursion Shapes & Mechanics (Widgets 16-30)
       ====================================================================== */

    /* 16. rec-pre-vs-post */
    VIZ["rec-pre-vs-post"] = {
        title: "Moving One Line: Pre-Work (4..1) vs Post-Work (1..4)",
        legend: [["lg-act", "emitted now"], ["lg-done", "collected"]],
        options: [
            { value: "pre", label: "Pre-Work (Before call -> 4,3,2,1)" },
            { value: "post", label: "Post-Work (After call -> 1,2,3,4)" },
        ],
        build(opt = "pre") {
            const frames = [];
            if (opt === "pre") {
                const out = [];
                for (let n = 4; n >= 1; n--) {
                    out.push(n);
                    frames.push({
                        stage: makeStackPanes(
                            Array.from({ length: 5 - n }, (_, i) => ({ text: `down(${4 - i})`, cls: i === 4 - n ? "is-act" : "is-cmp" })),
                            "Output (emitted on descent)",
                            out.map((x, i) => ({ text: String(x), cls: i === out.length - 1 ? "is-done" : "" }))
                        ),
                        note: `Frame <code>n=${n}</code> emits <code>${n}</code> <b>before</b> calling <code>down(${n - 1})</code>.`,
                    });
                }
                frames.push({
                    stage: makeStackPanes([], "Output", out.map((x) => ({ text: String(x), cls: "is-done" }))),
                    note: "<b>Conclusion.</b> Pre-work runs during winding, producing descending order <code>[4, 3, 2, 1]</code>.",
                });
                return frames;
            }
            for (let n = 4; n >= 1; n--) {
                frames.push({
                    stage: makeStackPanes(
                        Array.from({ length: 5 - n }, (_, i) => ({ text: `up(${4 - i}) waiting`, cls: i === 4 - n ? "is-act" : "is-cmp" })),
                        "Output (waiting for unwind)",
                        []
                    ),
                    note: `Frame <code>n=${n}</code> dives straight into <code>up(${n - 1})</code> before emitting anything.`,
                });
            }
            const out = [];
            for (let n = 1; n <= 4; n++) {
                out.push(n);
                frames.push({
                    stage: makeStackPanes(
                        Array.from({ length: 5 - n }, (_, i) => ({ text: `up(${4 - i})`, cls: i === 4 - n ? "is-done" : "is-cmp" })),
                        "Output (emitted on unwind)",
                        out.map((x, i) => ({ text: String(x), cls: i === out.length - 1 ? "is-done" : "" }))
                    ),
                    note: n === 4
                        ? "<b>Conclusion.</b> Post-work runs during unwinding (LIFO), reversing order to <code>[1, 2, 3, 4]</code>."
                        : `Unwind <code>n=${n}</code>: child returned, so now emit <code>${n}</code>.`,
                });
            }
            return frames;
        },
    };

    /* 17. q-first-last-index */
    VIZ["q-first-last-index"] = {
        title: "Target 2 in [4, 2, 7, 2, 9, 2]: First (Pre-Work) vs Last (Post-Work)",
        legend: [["lg-act", "active index"], ["lg-done", "match found"], ["lg-idle", "skipped / waiting"]],
        options: [
            { value: "first", label: "First Index (Pre-Work)" },
            { value: "last", label: "Last Index (Post-Work)" },
        ],
        build(opt = "first") {
            const arr = [4, 2, 7, 2, 9, 2];
            const frames = [];
            if (opt === "first") {
                frames.push({ stage: cellsHTML(arr, {}, { 0: "start" }), note: "Start <code>first_index(arr, 2, i=0)</code>. Pre-work checks current element BEFORE recursing." });
                frames.push({ stage: cellsHTML(arr, { 0: "is-active" }, { 0: "i=0" }), note: "Pre-work at <code>i=0</code>: <code>4 != 2</code> -> advance to <code>i=1</code>." });
                frames.push({ stage: cellsHTML(arr, { 0: "is-dim", 1: "is-active" }, { 1: "i=1" }), note: "Pre-work at <code>i=1</code>: compares <code>arr[1] == 2</code> -> match!" });
                frames.push({ stage: cellsHTML(arr, { 0: "is-dim", 1: "is-done" }, { 1: "HIT=1" }), note: "<b>Conclusion.</b> Pre-work at <code>i=1</code> matches <code>2</code> immediately and short-circuits — never inspecting indices 2..5!" });
                return frames;
            }
            for (let i = 0; i < arr.length; i++) {
                const marks = {};
                for (let j = 0; j < i; j++) marks[j] = "is-cmp";
                marks[i] = "is-active";
                frames.push({ stage: cellsHTML(arr, marks, { [i]: `dive ${i}` }), note: `Dive to end first: frame <code>i=${i}</code> waits for deeper result.` });
            }
            frames.push({ stage: cellsHTML(arr, { 5: "is-done" }, { 5: "HIT!" }), note: "<b>Conclusion.</b> Unwinding starts from the right! At <code>i=5</code>, <code>deeper == -1</code> and <code>arr[5] == 2</code> -> returns <code>5</code> all the way up." });
            return frames;
        },
    };

    /* 18. q-to-binary */
    VIZ["q-to-binary"] = {
        title: "Decimal 13 to Binary via Post-Work Remainders",
        legend: [["lg-act", "dividing by 2"], ["lg-done", "bit appended on unwind"]],
        build() {
            const steps = [
                { stk: ["13 // 2 -> rem 1"], bits: [], note: "<code>13 // 2 = 6</code>, save bit <code>1</code> for unwind." },
                { stk: ["13 (rem 1)", "6 // 2 -> rem 0"], bits: [], note: "<code>6 // 2 = 3</code>, save bit <code>0</code> for unwind." },
                { stk: ["13 (rem 1)", "6 (rem 0)", "3 // 2 -> rem 1"], bits: [], note: "<code>3 // 2 = 1</code>, save bit <code>1</code> for unwind." },
                { stk: ["13 (rem 1)", "6 (rem 0)", "3 (rem 1)", "base 1 -> '1'"], bits: ["1"], note: "Base case <code>n = 1 &lt; 2</code> returns MSB <code>\"1\"</code>." },
                { stk: ["13 (rem 1)", "6 (rem 0)", "3 -> '11'"], bits: ["1", "1"], note: "Unwind <code>n = 3</code>: <code>\"1\" + \"1\" = \"11\"</code>." },
                { stk: ["13 (rem 1)", "6 -> '110'"], bits: ["1", "1", "0"], note: "Unwind <code>n = 6</code>: <code>\"11\" + \"0\" = \"110\"</code>." },
                { stk: ["13 -> '1101'"], bits: ["1", "1", "0", "1"], note: "<b>Conclusion.</b> Unwind <code>n = 13</code>: <code>\"110\" + \"1\" = \"1101\"</code>. Post-work prints remainders MSB-first automatically!" },
            ];
            return steps.map((s) => ({
                stage: makeStackPanes(s.stk.map((t, i) => ({ text: t, cls: i === s.stk.length - 1 ? "is-act" : "is-cmp" })), "Binary String", s.bits.map((b) => ({ text: b, cls: "is-done" }))),
                note: s.note,
            }));
        },
    };

    /* 19. rec-param-vs-func */
    VIZ["rec-param-vs-func"] = {
        title: "Parameterized (Top-Down) vs Functional (Bottom-Up) Sum(1..4)",
        legend: [["lg-act", "active call"], ["lg-done", "computed answer"]],
        options: [
            { value: "param", label: "Parameterized (flows DOWN)" },
            { value: "func", label: "Functional (flows UP)" },
        ],
        build(opt = "param") {
            if (opt === "param") {
                return [
                    { stage: cellsHTML(["(4, 0)", "(3, 4)", "(2, 7)", "(1, 9)", "(0, 10)"], { 0: "is-active" }, { 0: "start" }), note: "Start <code>sum_param(n=4, acc=0)</code>. Running total travels <b>downward</b>." },
                    { stage: cellsHTML(["(4, 0)", "(3, 4)", "(2, 7)", "(1, 9)", "(0, 10)"], { 0: "is-dim", 1: "is-active" }, { 1: "acc=4" }), note: "Add 4 before calling: <code>sum_param(3, acc=4)</code>." },
                    { stage: cellsHTML(["(4, 0)", "(3, 4)", "(2, 7)", "(1, 9)", "(0, 10)"], { 0: "is-dim", 1: "is-dim", 2: "is-active" }, { 2: "acc=7" }), note: "Add 3: <code>sum_param(2, acc=7)</code>." },
                    { stage: cellsHTML(["(4, 0)", "(3, 4)", "(2, 7)", "(1, 9)", "(0, 10)"], { 0: "is-dim", 1: "is-dim", 2: "is-dim", 3: "is-active" }, { 3: "acc=9" }), note: "Add 2: <code>sum_param(1, acc=9)</code>." },
                    { stage: cellsHTML(["(4, 0)", "(3, 4)", "(2, 7)", "(1, 9)", "(0, 10)"], { 4: "is-done" }, { 4: "ret 10" }), note: "<b>Conclusion.</b> Base case <code>n = 0</code> already holds final answer <code>acc = 10</code>! Ideal for tail recursion and path collection." },
                ];
            }
            return [
                { stage: cellsHTML(["f(4)", "f(3)", "f(2)", "f(1)", "f(0)"], { 0: "is-active" }, { 0: "4 + ?" }), note: "Functional start: pass <b>only</b> <code>n = 4</code> (no accumulator)." },
                { stage: cellsHTML(["f(4)", "f(3)", "f(2)", "f(1)", "f(0)"], { 0: "is-cmp", 1: "is-cmp", 2: "is-cmp", 3: "is-cmp", 4: "is-done" }, { 4: "ret 0" }), note: "Dive to base <code>f(0) = 0</code>." },
                { stage: cellsHTML(["4+?", "3+?", "2+?", "1+0=1", "0"], { 3: "is-done", 4: "is-done" }, { 3: "ret 1" }), note: "Unwind: <code>f(1) = 1 + 0 = 1</code> flows upward." },
                { stage: cellsHTML(["4+?", "3+3=6", "2+1=3", "1", "0"], { 1: "is-done", 2: "is-done", 3: "is-done", 4: "is-done" }, { 1: "ret 6" }), note: "Unwind: <code>f(2)=3</code>, then <code>f(3)=6</code>." },
                { stage: cellsHTML(["4+6=10", "6", "3", "1", "0"], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done", 4: "is-done" }, { 0: "ret 10" }), note: "<b>Conclusion.</b> Functional recursion returns <code>10</code> bottom-up. Because <code>f(n)</code> depends only on <code>n</code>, it memoizes trivially!" },
            ];
        },
    };

    /* 20. q-max-two-styles */
    VIZ["q-max-two-styles"] = {
        title: "Array Max on [3, 9, 2, 14, 6]: Top-Down vs Bottom-Up",
        legend: [["lg-act", "active index"], ["lg-done", "running / returned max"]],
        options: [
            { value: "td", label: "Top-Down Accumulator" },
            { value: "bu", label: "Bottom-Up Return" },
        ],
        build(opt = "td") {
            const arr = [3, 9, 2, 14, 6];
            const frames = [];
            if (opt === "td") {
                let best = 3;
                arr.forEach((v, i) => {
                    best = Math.max(best, v);
                    frames.push({
                        stage: cellsHTML(arr, { [i]: i === 4 ? "is-done" : "is-active" }, { [i]: `best=${best}` }),
                        note: i === 4
                            ? `<b>Conclusion.</b> Reached end with carried <code>best = ${best}</code> — returns <code>14</code> directly.`
                            : `Index <code>${i}</code> (val <code>${v}</code>): update carried <code>best = ${best}</code> and pass downward.`,
                    });
                });
                return frames;
            }
            const sufMax = [14, 14, 14, 14, 6];
            frames.push({ stage: cellsHTML(arr, { 4: "is-done" }, { 4: "base=6" }), note: "Dive to last element: base case <code>max([6]) = 6</code>." });
            for (let i = 3; i >= 0; i--) {
                const marks = {};
                for (let j = i; j < 5; j++) marks[j] = "is-done";
                frames.push({
                    stage: cellsHTML(arr, marks, { [i]: `ret ${sufMax[i]}` }),
                    note: i === 0
                        ? "<b>Conclusion.</b> Root computes <code>max(3, 14) = 14</code> bottom-up from suffix return values."
                        : `Unwind to <code>i=${i}</code>: <code>max(${arr[i]}, ${sufMax[i + 1]}) = ${sufMax[i]}</code>.`,
                });
            }
            return frames;
        },
    };

    /* 21. q-reverse-int */
    VIZ["q-reverse-int"] = {
        title: "Reverse Integer 1234 via Parameterized Accumulator",
        legend: [["lg-act", "peeling n % 10"], ["lg-done", "acc * 10 + digit"]],
        build() {
            const steps = [
                [1234, 0, "Start: <code>n = 1234</code>, <code>acc = 0</code>."],
                [123, 4, "Peel <code>4</code>: <code>acc = 0 * 10 + 4 = 4</code>, recurse on <code>123</code>."],
                [12, 43, "Peel <code>3</code>: <code>acc = 4 * 10 + 3 = 43</code>, recurse on <code>12</code>."],
                [1, 432, "Peel <code>2</code>: <code>acc = 43 * 10 + 2 = 432</code>, recurse on <code>1</code>."],
                [0, 4321, "<b>Conclusion.</b> Peel <code>1</code> -> <code>n = 0</code> base case returns <code>acc = 4321</code> in <code>O(log10 N)</code>!"],
            ];
            return steps.map(([n, acc, note], idx) => ({
                stage: panesHTML([
                    { title: "Remaining n", items: [{ text: String(n), cls: n === 0 ? "is-done" : "is-act" }] },
                    { title: "Accumulator acc", items: [{ text: String(acc), cls: idx === 4 ? "is-done" : "is-cmp" }] },
                ]),
                note,
            }));
        },
    };

    /* 22. rec-array-pointers */
    VIZ["rec-array-pointers"] = {
        title: "Two-Pointer Index Recursion on 'racecar' (Zero Slicing)",
        legend: [["lg-act", "comparing L & R"], ["lg-done", "matched pair"], ["lg-idle", "already checked"]],
        build() {
            const s = ["r", "a", "c", "e", "c", "a", "r"];
            return [
                { stage: cellsHTML(s, { 0: "is-active", 6: "is-active" }, { 0: "L=0", 6: "R=6" }), note: "Compare <code>s[0]='r'</code> and <code>s[6]='r'</code> — match! Recurse with <code>(1, 5)</code> (zero string copy)." },
                { stage: cellsHTML(s, { 0: "is-done", 6: "is-done", 1: "is-active", 5: "is-active" }, { 1: "L=1", 5: "R=5" }), note: "Compare <code>s[1]='a'</code> and <code>s[5]='a'</code> — match! Recurse with <code>(2, 4)</code>." },
                { stage: cellsHTML(s, { 0: "is-done", 6: "is-done", 1: "is-done", 5: "is-done", 2: "is-active", 4: "is-active" }, { 2: "L=2", 4: "R=4" }), note: "Compare <code>s[2]='c'</code> and <code>s[4]='c'</code> — match! Recurse with <code>(3, 3)</code>." },
                { stage: cellsHTML(s, { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done", 4: "is-done", 5: "is-done", 6: "is-done" }, { 3: "L=R" }), note: "<b>Conclusion.</b> Base case <code>L &gt;= R</code> returns <code>True</code>! Passing indices runs in strict <code>O(N)</code> instead of <code>O(N^2)</code> slicing." },
            ];
        },
    };

    /* 23. q-palindrome-compare */
    VIZ["q-palindrome-compare"] = {
        title: "Palindrome Check on 'madam': Two-Pointer O(N) vs Slicing O(N^2)",
        legend: [["lg-act", "active work"], ["lg-out", "wasted copy bytes"], ["lg-done", "verified"]],
        options: [
            { value: "idx", label: "Two-Pointer Indices O(N)" },
            { value: "slice", label: "Naive Slicing O(N^2)" },
        ],
        build(opt = "idx") {
            const s = ["m", "a", "d", "a", "m"];
            if (opt === "idx") {
                return [
                    { stage: cellsHTML(s, {}, { 0: "L=0", 4: "R=4" }), note: "Initialize two index pointers <code>L=0</code> and <code>R=4</code> on the original string." },
                    { stage: cellsHTML(s, { 0: "is-active", 4: "is-active" }, { 0: "L", 4: "R" }), note: "Frame 1: <code>s[0]==s[4]=='m'</code>. Pass integers <code>(1, 3)</code> — 0 bytes copied." },
                    { stage: cellsHTML(s, { 0: "is-done", 4: "is-done", 1: "is-active", 3: "is-active" }, { 1: "L", 3: "R" }), note: "Frame 2: <code>s[1]==s[3]=='a'</code>. Pass integers <code>(2, 2)</code> — 0 bytes copied." },
                    { stage: cellsHTML(s, { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done", 4: "is-done" }, { 2: "L=R" }), note: "<b>Conclusion.</b> Base case <code>L &gt;= R</code> returns <code>True</code> in <code>O(N)</code> time with zero allocations!" },
                ];
            }
            return [
                { stage: panesHTML([{ title: "Heap String Copies Live on Stack", items: [{ text: 'Input: "madam" (5 chars)', cls: "is-cmp" }] }]), note: "Start naive slicing on <code>\"madam\"</code> — every recursive call allocates a fresh substring." },
                { stage: panesHTML([{ title: "Heap String Copies Live on Stack", items: [{ text: '"madam" (len 5)', cls: "is-act" }] }]), note: "Frame 1 checks <code>'m' == 'm'</code>, then allocates a NEW string copy <code>s[1:-1] = \"ada\"</code>!" },
                { stage: panesHTML([{ title: "Heap String Copies Live on Stack", items: [{ text: '"madam" (5)', cls: "is-out" }, { text: '"ada" (3 copied)', cls: "is-act" }] }]), note: "Frame 2 checks <code>'a' == 'a'</code>, then allocates ANOTHER copy <code>\"d\"</code>." },
                { stage: panesHTML([{ title: "Heap String Copies Live on Stack", items: [{ text: '"madam" (5)', cls: "is-out" }, { text: '"ada" (3)', cls: "is-out" }, { text: '"d" (1) -> True', cls: "is-done" }] }]), note: "<b>Conclusion.</b> Returns <code>True</code>, but copying <code>N + (N-2) + ... = O(N^2)</code> characters wastes quadratic time and memory!" },
            ];
        },
    };

    /* 24. q-dedup-runs */
    VIZ["q-dedup-runs"] = {
        title: "Deduplicating Runs in 'aaabbc' Using Index + Output Buffer",
        legend: [["lg-act", "reading s[i]"], ["lg-done", "kept"], ["lg-idle", "duplicate skipped"]],
        build() {
            const s = ["a", "a", "a", "b", "b", "c"];
            const frames = [];
            const out = [];
            s.forEach((ch, i) => {
                const keep = out.length === 0 || out[out.length - 1] !== ch;
                if (keep) out.push(ch);
                const marks = {};
                marks[i] = keep ? "is-done" : "is-dim";
                frames.push({
                    stage: stackHTML(cellsHTML(s, marks, { [i]: `i=${i}` }), rowHTML("Output Buffer", out.map((x) => ({ t: x, c: "is-done" })))),
                    note: i === s.length - 1
                        ? `<b>Conclusion.</b> Append <code>'c'</code> -> join buffer to <code>\"abc\"</code> in <code>O(N)</code> time with zero string slicing!`
                        : keep
                            ? `<code>s[${i}] = '${ch}'</code> differs from buffer tail -> append <code>'${ch}'</code>.`
                            : `<code>s[${i}] = '${ch}'</code> duplicates buffer tail -> skip and recurse to <code>i=${i + 1}</code>.`,
                });
            });
            return frames;
        },
    };

    /* 25. rec-binary-tree-calls */
    VIZ["rec-binary-tree-calls"] = {
        title: "Depth-First Execution Order & Stack Reuse on fib(4)",
        legend: [["lg-act", "on stack now"], ["lg-done", "finished & popped"], ["lg-idle", "not visited yet"]],
        build() {
            const nodes = {
                f4: { x: 260, y: 26, label: "f(4)" },
                f3: { x: 165, y: 80, label: "f(3)" },
                f2r: { x: 355, y: 80, label: "f(2)" },
                f2l: { x: 110, y: 136, label: "f(2)" },
                f1a: { x: 220, y: 136, label: "f(1)" },
                f1b: { x: 75, y: 190, label: "f(1)" },
                f0b: { x: 145, y: 190, label: "f(0)" },
                f1r: { x: 315, y: 136, label: "f(1)" },
                f0r: { x: 395, y: 136, label: "f(0)" },
            };
            const edges = [["f4", "f3"], ["f4", "f2r"], ["f3", "f2l"], ["f3", "f1a"], ["f2l", "f1b"], ["f2l", "f0b"], ["f2r", "f1r"], ["f2r", "f0r"]];
            return [
                { stage: treeSVG(520, 222, nodes, edges, { f4: "n-act" }), note: "Stack: <code>[f(4)]</code> (depth 1). Always explores LEFT child completely before touching right child." },
                { stage: treeSVG(520, 222, nodes, edges, { f4: "n-act", f3: "n-act", f2l: "n-act", f1b: "n-act" }, { "f4>f3": "e-act", "f3>f2l": "e-act", "f2l>f1b": "e-act" }), note: "Peak depth reached! Stack: <code>[f(4), f(3), f(2), f(1)]</code> (depth 4 = <code>O(N)</code>)." },
                { stage: treeSVG(520, 222, nodes, edges, { f4: "n-act", f3: "n-act", f2l: "n-done", f1b: "n-done", f0b: "n-done", f1a: "n-done" }, { "f3>f2l": "e-done", "f3>f1a": "e-done" }), note: "Left subtree <code>f(3)</code> finishes (returns <code>2</code>). ALL its frames are POPPED & reclaimed!" },
                { stage: treeSVG(520, 222, nodes, edges, { f4: "n-act", f3: "n-done", f2l: "n-done", f1b: "n-done", f0b: "n-done", f1a: "n-done", f2r: "n-act", f1r: "n-act" }, { "f4>f2r": "e-act", "f2r>f1r": "e-act" }), note: "Now right subtree <code>f(2)</code> reuses the freed stack memory! Active stack depth is only 3." },
                { stage: treeSVG(520, 222, nodes, edges, { f4: "n-done", f3: "n-done", f2r: "n-done", f2l: "n-done", f1a: "n-done", f1b: "n-done", f0b: "n-done", f1r: "n-done", f0r: "n-done" }, { "f4>f3": "e-done", "f4>f2r": "e-done" }, { f4: "=3" }), note: "<b>Conclusion.</b> Total calls = <code>9</code> (Time <code>O(2^N)</code>), yet max simultaneous frames = <code>4</code> (Space <code>O(N)</code>) because sibling branches reuse stack memory!" },
            ];
        },
    };

    /* 26. q-fib-branch-vs-linear */
    VIZ["q-fib-branch-vs-linear"] = {
        title: "Fibonacci(5): Binary Branching vs Single-Branch Pair Return",
        legend: [["lg-act", "active call"], ["lg-done", "returned tuple / value"]],
        options: [
            { value: "pair", label: "Linear Pair Return O(N)" },
            { value: "naive", label: "Naive Binary Tree O(2^N)" },
        ],
        build(opt = "pair") {
            if (opt === "pair") {
                const chain = [
                    ["pair(5)", "pair(4)", "pair(3)", "pair(2)", "pair(1)"],
                    ["(5,3)", "(3,2)", "(2,1)", "(1,1)", "(1,0)"],
                ];
                return [
                    { stage: cellsHTML(chain[0], { 4: "is-done" }, { 4: "base (1,0)" }), note: "Single linear dive to <code>pair(1)</code> -> returns <code>(F(1), F(0)) = (1, 0)</code>." },
                    { stage: cellsHTML(["pair(5)", "pair(4)", "pair(3)", "(1,1)", "(1,0)"], { 3: "is-done", 4: "is-done" }, { 3: "1+0=1" }), note: "Unwind <code>pair(2)</code>: computes <code>(1+0, 1) = (1, 1)</code>." },
                    { stage: cellsHTML(["pair(5)", "pair(4)", "(2,1)", "(1,1)", "(1,0)"], { 2: "is-done", 3: "is-done", 4: "is-done" }, { 2: "1+1=2" }), note: "Unwind <code>pair(3)</code>: computes <code>(1+1, 1) = (2, 1)</code>." },
                    { stage: cellsHTML(["pair(5)", "(3,2)", "(2,1)", "(1,1)", "(1,0)"], { 1: "is-done", 2: "is-done", 3: "is-done", 4: "is-done" }, { 1: "2+1=3" }), note: "Unwind <code>pair(4)</code>: computes <code>(2+1, 2) = (3, 2)</code>." },
                    { stage: cellsHTML(chain[1], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done", 4: "is-done" }, { 0: "F(5)=5" }), note: "<b>Conclusion.</b> Returning a 2-value tuple turns 15 exponential calls into just <b>5 linear calls</b> (<code>O(N)</code>)!" },
                ];
            }
            return [
                { stage: barsHTML([1, 1, 3, 5], { 3: "is-act" }), note: "Small inputs <code>n = 0..3</code>: call counts look tame (<code>1, 1, 3, 5</code>)." },
                { stage: barsHTML([1, 1, 3, 5, 9, 15], { 5: "is-act" }), note: "Naive <code>fib(n)</code> call counts for <code>n = 0..5</code>: <code>1, 1, 3, 5, 9, 15</code>." },
                { stage: barsHTML([1, 3, 9, 25, 67, 177], { 5: "is-out" }), note: "For <code>n = 0, 2, 4, 6, 8, 10</code>: call count explodes from <code>1</code> to <code>177</code>!" },
                { stage: barsHTML([1, 3, 9, 25, 67, 177], { 4: "is-out", 5: "is-out" }), note: "<b>Conclusion.</b> Binary branching without sharing state grows as <code>~1.618^N</code>; passing/returning pairs collapses it to <code>O(N)</code>." },
            ];
        },
    };

    /* 27. q-grid-paths-tree */
    VIZ["q-grid-paths-tree"] = {
        title: "Unique Grid Paths (3x3): Right & Down Branching",
        legend: [["lg-act", "current cell"], ["lg-done", "path count returned"]],
        build() {
            const frames = [];
            const g = [
                ["?", "?", "1"],
                ["?", "?", "1"],
                ["1", "1", "1"],
            ];
            frames.push({ stage: gridHTML([["S", "", ""], ["", "", ""], ["", "", "E"]], { "0,0": "is-act", "2,2": "is-done" }), note: "Start at <code>(0,0)</code>, goal at <code>(2,2)</code>. Every interior cell branches Right + Down." });
            frames.push({ stage: gridHTML(g, { "2,0": "is-done", "2,1": "is-done", "2,2": "is-done", "0,2": "is-done", "1,2": "is-done" }), note: "Bottom row and right column have only <code>1</code> straight path to the goal." });
            frames.push({ stage: gridHTML([["?", "?", "1"], ["?", "2", "1"], ["1", "1", "1"]], { "1,1": "is-act", "1,2": "is-done", "2,1": "is-done" }), note: "Cell <code>(1,1) = down(1) + right(1) = 2</code> ways." });
            frames.push({ stage: gridHTML([["?", "3", "1"], ["3", "2", "1"], ["1", "1", "1"]], { "0,1": "is-act", "1,0": "is-act", "1,1": "is-done" }), note: "Notice <code>(1,1)</code> is needed by BOTH <code>(0,1)</code> and <code>(1,0)</code> -> <code>3</code> ways each!" });
            frames.push({ stage: gridHTML([["6", "3", "1"], ["3", "2", "1"], ["1", "1", "1"]], { "0,0": "is-done", "0,1": "is-done", "1,0": "is-done" }), note: "<b>Conclusion.</b> <code>dfs(0,0) = 3 + 3 = 6</code> unique paths. Pure branching is <code>O(2^(M+N))</code>; memoizing <code>(r,c)</code> cuts it to <code>O(M*N)</code>!" });
            return frames;
        },
    };

    /* 28. rec-complexity-tree */
    VIZ["rec-complexity-tree"] = {
        title: "Reading O(N log N) Directly From a Merge Sort Tree (N = 8)",
        legend: [["lg-act", "active level"], ["lg-done", "level work = N"]],
        build() {
            const rows = [
                ["Level 0", "1 node x 8", "= 8"],
                ["Level 1", "2 nodes x 4", "= 8"],
                ["Level 2", "4 nodes x 2", "= 8"],
                ["Level 3", "8 leaves x 1", "= 8"],
            ];
            return [
                { stage: dataGridHTML(rows, { "0,0": "is-act", "0,1": "is-act", "0,2": "is-act" }), note: "Root level does <code>1 * 8 = 8</code> merge work." },
                { stage: dataGridHTML(rows, { "0,2": "is-done", "1,0": "is-act", "1,1": "is-act", "1,2": "is-act" }), note: "Level 1 splits into 2 halves of size 4 -> total work is still <code>2 * 4 = 8</code>." },
                { stage: dataGridHTML(rows, { "0,2": "is-done", "1,2": "is-done", "2,0": "is-act", "2,1": "is-act", "2,2": "is-act" }), note: "Level 2 splits into 4 quarters -> total work is still <code>4 * 2 = 8</code>." },
                { stage: dataGridHTML(rows, { "0,2": "is-done", "1,2": "is-done", "2,2": "is-done", "3,0": "is-done", "3,1": "is-done", "3,2": "is-done" }), note: "<b>Conclusion.</b> <code>log2(N) + 1</code> levels × <code>N</code> work per level = <code>O(N log N)</code> Time, with tree height <code>O(log N)</code> stack depth!" },
            ];
        },
    };

    /* 29. q-complexity-dnc-max */
    VIZ["q-complexity-dnc-max"] = {
        title: "Divide-and-Conquer Max: 2N-1 Calls (O(N)), Depth log N",
        legend: [["lg-act", "splitting"], ["lg-done", "max returned"]],
        build() {
            const nodes = {
                r: { x: 260, y: 28, label: "[5,1,9,3]" },
                l: { x: 150, y: 92, label: "[5,1]" },
                ri: { x: 370, y: 92, label: "[9,3]" },
                a: { x: 95, y: 158, label: "5" },
                b: { x: 205, y: 158, label: "1" },
                c: { x: 315, y: 158, label: "9" },
                d: { x: 425, y: 158, label: "3" },
            };
            const edges = [["r", "l"], ["r", "ri"], ["l", "a"], ["l", "b"], ["ri", "c"], ["ri", "d"]];
            return [
                { stage: treeSVG(520, 198, nodes, edges, { r: "n-act" }), note: "Split <code>[5, 1, 9, 3]</code> at <code>mid = 1</code> into two halves." },
                { stage: treeSVG(520, 198, nodes, edges, { r: "n-cmp", l: "n-act", a: "n-done", b: "n-done" }, { "r>l": "e-act", "l>a": "e-done", "l>b": "e-done" }, { l: "max=5" }), note: "Left half returns <code>max(5, 1) = 5</code>. Peak stack height is only 3." },
                { stage: treeSVG(520, 198, nodes, edges, { r: "n-cmp", l: "n-done", ri: "n-act", c: "n-done", d: "n-done" }, { "r>ri": "e-act", "ri>c": "e-done", "ri>d": "e-done" }, { l: "5", ri: "max=9" }), note: "Right half returns <code>max(9, 3) = 9</code>." },
                { stage: treeSVG(520, 198, nodes, edges, { r: "n-done", l: "n-done", ri: "n-done", a: "n-done", b: "n-done", c: "n-done", d: "n-done" }, { "r>l": "e-done", "r>ri": "e-done" }, { r: "ans=9", l: "5", ri: "9" }), note: "<b>Conclusion.</b> Total nodes = <code>2N - 1 = 7</code> (<code>O(N)</code> Time), while stack height is only <code>O(log N)</code> — safe even for huge arrays!" },
            ];
        },
    };

    /* 30. q-measure-calls-depth */
    VIZ["q-measure-calls-depth"] = {
        title: "Total Calls (Time) vs Max Stack Depth (Space) as N Grows",
        legend: [["lg-out", "total calls (exponential)"], ["lg-done", "max stack depth (linear)"]],
        build() {
            const data = [
                ["N = 3", "calls = 5", "max_depth = 3"],
                ["N = 5", "calls = 15", "max_depth = 5"],
                ["N = 8", "calls = 67", "max_depth = 8"],
                ["N = 10", "calls = 177", "max_depth = 10"],
            ];
            return [
                { stage: dataGridHTML(data, { "0,1": "is-act", "0,2": "is-done" }), note: "At <code>N = 3</code>: <code>5</code> calls vs depth <code>3</code> — barely noticeable." },
                { stage: dataGridHTML(data, { "1,1": "is-act", "1,2": "is-done" }), note: "At <code>N = 5</code>: <code>15</code> calls vs depth <code>5</code>." },
                { stage: dataGridHTML(data, { "2,1": "is-act", "2,2": "is-done" }), note: "At <code>N = 8</code>: calls jump to <code>67</code> while peak stack depth stays strictly <code>8</code>." },
                { stage: dataGridHTML(data, { "3,1": "is-act", "3,2": "is-done" }), note: "<b>Conclusion.</b> Time scales with total calls (<code>O(1.618^N)</code>) while Space scales strictly with max depth (<code>O(N)</code>)." },
            ];
        },
    };

    /* ======================================================================
       UNIT 3: Linked Lists, Trees, D&C & Debugging (Widgets 31-42)
       ====================================================================== */

    /* 31. rec-linked-list-reverse */
    VIZ["rec-linked-list-reverse"] = {
        title: "Linked List Pointer Rewiring on Unwind (1 -> 2 -> 3)",
        legend: [["lg-act", "active frame"], ["lg-done", "reversed pointer"]],
        build() {
            const nodes = {
                n1: { x: 40, y: 55, w: 96, h: 46, label: "Node 1" },
                n2: { x: 210, y: 55, w: 96, h: 46, label: "Node 2" },
                n3: { x: 380, y: 55, w: 96, h: 46, label: "Node 3" },
            };
            const fwd = [{ a: "n1", b: "n2", id: "12" }, { a: "n2", b: "n3", id: "23" }];
            const rev = [{ a: "n2", b: "n1", id: "21" }, { a: "n3", b: "n2", id: "32" }];
            return [
                { stage: scene(520, 145, nodes, fwd, { n: { n1: "n-act" }, e: { "12": "e-act", "23": "e-idle" } }), note: "Dive down: <code>reverse(1) -&gt; reverse(2) -&gt; reverse(3)</code>." },
                { stage: scene(520, 145, nodes, fwd, { n: { n1: "n-cmp", n2: "n-cmp", n3: "n-done" }, sub: { n3: "new_head!" } }), note: "Base case at <code>Node 3</code> (<code>next == None</code>). Returns <code>new_head = 3</code>." },
                { stage: scene(520, 145, nodes, [fwd[0], rev[1]], { n: { n1: "n-cmp", n2: "n-act", n3: "n-done" }, e: { "32": "e-done" }, sub: { n2: "2.next=None", n3: "3->2" } }), note: "Unwind at <code>Node 2</code>: set <code>2.next.next = 2</code> (3-&gt;2) and <code>2.next = None</code>." },
                { stage: scene(520, 145, nodes, rev, { n: { n1: "n-done", n2: "n-done", n3: "n-done" }, e: { "32": "e-done", "21": "e-done" }, sub: { n1: "1->None", n3: "new_head" } }), note: "<b>Conclusion.</b> Unwind at <code>Node 1</code>: set <code>2-&gt;1</code> and <code>1-&gt;None</code>! Returns <code>new_head = 3</code> in <code>O(N)</code> time." },
            ];
        },
    };

    /* 32. q-reverse-linked-list */
    VIZ["q-reverse-linked-list"] = {
        title: "Reverse Linked List 1 -> 2 -> 3 -> 4",
        legend: [["lg-act", "rewiring node"], ["lg-done", "reversed tail"]],
        build() {
            const arr = ["1", "2", "3", "4"];
            return [
                { stage: cellsHTML(arr, { 0: "is-active" }, { 0: "head" }), note: "Winding: <code>reverse(1)</code> calls <code>reverse(2) -&gt; reverse(3) -&gt; reverse(4)</code>." },
                { stage: cellsHTML(arr, { 3: "is-done" }, { 3: "newHead" }), note: "Base case reached at <code>4</code>. <code>newHead = 4</code> travels upward unchanged." },
                { stage: cellsHTML(["1", "2", "4->3", "None"], { 2: "is-done" }, { 2: "3.next=None" }), note: "Unwind at <code>3</code>: flip <code>4 -&gt; 3 -&gt; None</code>." },
                { stage: cellsHTML(["1", "4->3->2", "None"], { 1: "is-done" }, { 1: "2.next=None" }), note: "Unwind at <code>2</code>: flip <code>3 -&gt; 2 -&gt; None</code>." },
                { stage: cellsHTML(["4", "3", "2", "1"], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done" }, { 0: "newHead", 3: "->None" }), note: "<b>Conclusion.</b> Unwind at <code>1</code>: <code>4 -&gt; 3 -&gt; 2 -&gt; 1 -&gt; None</code>. Setting <code>head.next = None</code> prevents a cycle!" },
            ];
        },
    };

    /* 33. q-merge-sorted-lists */
    VIZ["q-merge-sorted-lists"] = {
        title: "Recursive Merge of [1, 3, 5] and [2, 4, 6]",
        legend: [["lg-act", "smaller head chosen"], ["lg-done", "spliced chain"]],
        build() {
            const steps = [
                { l1: [1, 3, 5], l2: [2, 4, 6], out: [], note: "Compare heads <code>1 &lt;= 2</code>: choose <code>1</code>, assign <code>1.next = merge([3,5], [2,4,6])</code>." },
                { l1: [3, 5], l2: [2, 4, 6], out: [1], note: "Compare heads <code>2 &lt; 3</code>: choose <code>2</code>, assign <code>2.next = merge([3,5], [4,6])</code>." },
                { l1: [3, 5], l2: [4, 6], out: [1, 2], note: "Compare heads <code>3 &lt;= 4</code>: choose <code>3</code>, recurse on <code>([5], [4,6])</code>." },
                { l1: [5], l2: [4, 6], out: [1, 2, 3], note: "Compare heads <code>4 &lt; 5</code>: choose <code>4</code>, recurse on <code>([5], [6])</code>." },
                { l1: [], l2: [6], out: [1, 2, 3, 4, 5], note: "Choose <code>5</code>; now <code>l1 == None</code> -> base case immediately splices remainder <code>[6]</code>!" },
                { l1: [], l2: [], out: [1, 2, 3, 4, 5, 6], note: "<b>Conclusion.</b> Returning the smaller head and setting <code>head.next = merge(...)</code> splices both lists in <code>O(M + N)</code>." },
            ];
            return steps.map((s) => ({
                stage: stackHTML(
                    rowHTML("List 1", s.l1.length ? s.l1.map((x, i) => ({ t: String(x), c: i === 0 ? "is-act" : "" })) : [{ t: "None", c: "is-ghost" }]),
                    rowHTML("List 2", s.l2.length ? s.l2.map((x, i) => ({ t: String(x), c: i === 0 ? "is-cmp" : "" })) : [{ t: "None", c: "is-ghost" }]),
                    rowHTML("Merged", s.out.length ? s.out.map((x) => ({ t: String(x), c: "is-done" })) : [{ t: "(building...)", c: "is-ghost" }])
                ),
                note: s.note,
            }));
        },
    };

    /* 34. rec-tree-traversals */
    VIZ["rec-tree-traversals"] = {
        title: "DFS Visit Slots on BST [4, 2, 6, 1, 3]",
        legend: [["lg-act", "visiting / emitting"], ["lg-done", "already emitted"]],
        options: [
            { value: "pre", label: "Pre-Order (Root, L, R)" },
            { value: "in", label: "In-Order (L, Root, R -> Sorted!)" },
            { value: "post", label: "Post-Order (L, R, Root)" },
        ],
        build(opt = "pre") {
            const nodes = {
                n4: { x: 260, y: 30, label: "4" },
                n2: { x: 165, y: 92, label: "2" },
                n6: { x: 355, y: 92, label: "6" },
                n1: { x: 115, y: 155, label: "1" },
                n3: { x: 215, y: 155, label: "3" },
            };
            const edges = [["n4", "n2"], ["n4", "n6"], ["n2", "n1"], ["n2", "n3"]];
            const orders = {
                pre: ["n4", "n2", "n1", "n3", "n6"],
                in: ["n1", "n2", "n3", "n4", "n6"],
                post: ["n1", "n3", "n2", "n6", "n4"],
            };
            const seq = orders[opt] || orders.pre;
            const frames = [];
            const done = [];
            seq.forEach((id, idx) => {
                const st = {};
                done.forEach((d) => (st[d] = "n-done"));
                st[id] = idx === seq.length - 1 ? "n-done" : "n-act";
                done.push(id);
                const vals = done.map((k) => nodes[k].label);
                frames.push({
                    stage: stackHTML(treeSVG(520, 192, nodes, edges, st), rowHTML("Emitted Order", vals.map((v) => ({ t: v, c: "is-done" })))),
                    note: idx === seq.length - 1
                        ? `<b>Conclusion.</b> Final ${opt}-order: <code>[${vals.join(", ")}]</code>. Same recursion, only the emit line moved!`
                        : `Emit <code>${nodes[id].label}</code> at step ${idx + 1} -> <code>[${vals.join(", ")}]</code>.`,
                });
            });
            return frames;
        },
    };

    /* 35. q-tree-max-depth */
    VIZ["q-tree-max-depth"] = {
        title: "Binary Tree Max Depth: Bottom-Up vs Top-Down",
        legend: [["lg-act", "active node"], ["lg-done", "computed height / depth"]],
        options: [
            { value: "bu", label: "Bottom-Up Return" },
            { value: "td", label: "Top-Down Parameter" },
        ],
        build(opt = "bu") {
            const nodes = {
                n3: { x: 260, y: 30, label: "3" },
                n9: { x: 165, y: 92, label: "9" },
                n20: { x: 355, y: 92, label: "20" },
                n15: { x: 305, y: 155, label: "15" },
                n7: { x: 405, y: 155, label: "7" },
            };
            const edges = [["n3", "n9"], ["n3", "n20"], ["n20", "n15"], ["n20", "n7"]];
            if (opt === "td") {
                return [
                    { stage: treeSVG(520, 192, nodes, edges, { n3: "n-act" }, {}, { n3: "d=1" }), note: "Pass <code>depth=1</code> into root <code>3</code> (<code>best=1</code>)." },
                    { stage: treeSVG(520, 192, nodes, edges, { n3: "n-done", n9: "n-act" }, { "n3>n9": "e-act" }, { n3: "d=1", n9: "d=2" }), note: "Pass <code>depth=2</code> to left child <code>9</code> (<code>best=2</code>)." },
                    { stage: treeSVG(520, 192, nodes, edges, { n3: "n-done", n9: "n-done", n20: "n-act" }, { "n3>n20": "e-act" }, { n3: "d=1", n9: "d=2", n20: "d=2" }), note: "Pass <code>depth=2</code> to right child <code>20</code>." },
                    { stage: treeSVG(520, 192, nodes, edges, { n3: "n-done", n9: "n-done", n20: "n-done", n15: "n-done", n7: "n-done" }, { "n20>n15": "e-done", "n20>n7": "e-done" }, { n15: "d=3", n7: "d=3" }), note: "<b>Conclusion.</b> Leaves <code>15</code> and <code>7</code> reach <code>depth = 3</code> -> top-down updates <code>best = 3</code> in <code>O(N)</code>." },
                ];
            }
            return [
                { stage: treeSVG(520, 192, nodes, edges, { n9: "n-done" }, {}, { n9: "ret 1" }), note: "Leaf <code>9</code> has two null children (height 0) -> returns <code>1 + max(0, 0) = 1</code>." },
                { stage: treeSVG(520, 192, nodes, edges, { n9: "n-done", n15: "n-done", n7: "n-done" }, {}, { n9: "1", n15: "ret 1", n7: "ret 1" }), note: "Leaves <code>15</code> and <code>7</code> each return <code>1</code> to parent <code>20</code>." },
                { stage: treeSVG(520, 192, nodes, edges, { n9: "n-done", n20: "n-done", n15: "n-done", n7: "n-done" }, { "n20>n15": "e-done", "n20>n7": "e-done" }, { n9: "1", n20: "ret 2" }), note: "Node <code>20</code> computes <code>1 + max(1, 1) = 2</code> and returns <code>2</code>." },
                { stage: treeSVG(520, 192, nodes, edges, { n3: "n-done", n9: "n-done", n20: "n-done", n15: "n-done", n7: "n-done" }, { "n3>n9": "e-done", "n3>n20": "e-done" }, { n3: "ret 3", n9: "1", n20: "2" }), note: "<b>Conclusion.</b> Root <code>3</code> computes <code>1 + max(1, 2) = 3</code> bottom-up in <code>O(N)</code> time, <code>O(H)</code> stack." },
            ];
        },
    };

    /* 36. q-tree-path-sum */
    VIZ["q-tree-path-sum"] = {
        title: "Root-to-Leaf Path Sum (Target = 20) Subtracting Top-Down",
        legend: [["lg-act", "subtracting val"], ["lg-done", "valid leaf hit!"], ["lg-out", "dead end"]],
        build() {
            const nodes = {
                n5: { x: 260, y: 30, label: "5" },
                n4: { x: 165, y: 92, label: "4" },
                n8: { x: 355, y: 92, label: "8" },
                n11: { x: 115, y: 155, label: "11" },
                n13: { x: 305, y: 155, label: "13" },
                n4r: { x: 405, y: 155, label: "4" },
            };
            const edges = [["n5", "n4"], ["n5", "n8"], ["n4", "n11"], ["n8", "n13"], ["n8", "n4r"]];
            return [
                { stage: treeSVG(520, 192, nodes, edges, {}, {}, { n5: "target=20" }), note: "Start top-down search at root <code>5</code> with remaining target <code>20</code>." },
                { stage: treeSVG(520, 192, nodes, edges, { n5: "n-act" }, {}, { n5: "rem=15" }), note: "Enter root <code>5</code>: <code>rem = 20 - 5 = 15</code>. Not a leaf, pass <code>15</code> down." },
                { stage: treeSVG(520, 192, nodes, edges, { n5: "n-cmp", n4: "n-act" }, { "n5>n4": "e-act" }, { n5: "15", n4: "rem=11" }), note: "Enter <code>4</code>: <code>rem = 15 - 4 = 11</code>. Still has child <code>11</code> (not a leaf!)." },
                { stage: treeSVG(520, 192, nodes, edges, { n5: "n-done", n4: "n-done", n11: "n-done" }, { "n5>n4": "e-done", "n4>n11": "e-done" }, { n5: "15", n4: "11", n11: "rem=0 LEAF!" }), note: "<b>Conclusion.</b> Enter leaf <code>11</code>: <code>rem = 11 - 11 = 0</code> AND both children are <code>None</code> -> short-circuit <code>True</code>!" },
            ];
        },
    };

    /* 37. rec-divide-and-conquer */
    VIZ["rec-divide-and-conquer"] = {
        title: "Divide & Conquer: Recursive Binary Search for 35",
        legend: [["lg-cmp", "active range"], ["lg-act", "mid"], ["lg-done", "found"]],
        build() {
            const arr = [3, 9, 14, 21, 35, 48, 62];
            return [
                { stage: cellsHTML(arr, { 0: "is-cmp", 1: "is-cmp", 2: "is-cmp", 3: "is-cmp", 4: "is-cmp", 5: "is-cmp", 6: "is-cmp" }, { 0: "lo=0", 6: "hi=6" }), note: "Search sorted array for <code>target = 35</code> across initial interval <code>[0..6]</code>." },
                { stage: cellsHTML(arr, { 0: "is-cmp", 1: "is-cmp", 2: "is-cmp", 3: "is-active", 4: "is-cmp", 5: "is-cmp", 6: "is-cmp" }, { 0: "lo", 3: "mid=21", 6: "hi" }), note: "Call <code>bs(0, 6)</code>: <code>arr[3] = 21 &lt; 35</code> -> discard left half completely!" },
                { stage: cellsHTML(arr, { 0: "is-dim", 1: "is-dim", 2: "is-dim", 3: "is-dim", 4: "is-cmp", 5: "is-active", 6: "is-cmp" }, { 4: "lo", 5: "mid=48", 6: "hi" }), note: "Call <code>bs(4, 6)</code>: <code>arr[5] = 48 &gt; 35</code> -> discard right half!" },
                { stage: cellsHTML(arr, { 0: "is-dim", 1: "is-dim", 2: "is-dim", 3: "is-dim", 4: "is-done", 5: "is-dim", 6: "is-dim" }, { 4: "FOUND" }), note: "<b>Conclusion.</b> Call <code>bs(4, 4)</code> hits <code>35</code> at index <code>4</code> in 3 calls (<code>O(log N)</code>)." },
            ];
        },
    };

    /* 38. q-merge-sort-dnc */
    VIZ["q-merge-sort-dnc"] = {
        title: "Merge Sort Split -> Solve -> Merge on [38, 27, 43, 10]",
        legend: [["lg-act", "splitting / merging"], ["lg-done", "sorted subarray"]],
        build() {
            const nodes = {
                r: { x: 260, y: 26, label: "38,27,43,10" },
                l: { x: 150, y: 92, label: "38,27" },
                ri: { x: 370, y: 92, label: "43,10" },
                a: { x: 95, y: 158, label: "38" },
                b: { x: 205, y: 158, label: "27" },
                c: { x: 315, y: 158, label: "43" },
                d: { x: 425, y: 158, label: "10" },
            };
            const edges = [["r", "l"], ["r", "ri"], ["l", "a"], ["l", "b"], ["ri", "c"], ["ri", "d"]];
            return [
                { stage: treeSVG(520, 198, nodes, edges, { r: "n-act" }), note: "<b>Divide:</b> Split <code>[38, 27, 43, 10]</code> into left <code>[38, 27]</code> and right <code>[43, 10]</code>." },
                { stage: treeSVG(520, 198, nodes, edges, { a: "n-done", b: "n-done", c: "n-done", d: "n-done" }), note: "<b>Conquer (Base):</b> All length-1 leaves are trivially sorted." },
                { stage: treeSVG(520, 198, { ...nodes, l: { x: 150, y: 92, label: "27,38" }, ri: { x: 370, y: 92, label: "10,43" } }, edges, { l: "n-done", ri: "n-done", a: "n-done", b: "n-done", c: "n-done", d: "n-done" }, { "l>a": "e-done", "l>b": "e-done", "ri>c": "e-done", "ri>d": "e-done" }), note: "<b>Combine Level 1:</b> Merge <code>[38]</code>+<code>[27]</code>-&gt;<code>[27,38]</code> and <code>[43]</code>+<code>[10]</code>-&gt;<code>[10,43]</code>." },
                { stage: treeSVG(520, 198, { ...nodes, r: { x: 260, y: 26, label: "10,27,38,43" }, l: { x: 150, y: 92, label: "27,38" }, ri: { x: 370, y: 92, label: "10,43" } }, edges, { r: "n-done", l: "n-done", ri: "n-done", a: "n-done", b: "n-done", c: "n-done", d: "n-done" }, { "r>l": "e-done", "r>ri": "e-done" }), note: "<b>Conclusion.</b> Final linear merge produces <code>[10, 27, 38, 43]</code> in guaranteed <code>O(N log N)</code> time!" },
            ];
        },
    };

    /* 39. q-first-pos-bsearch */
    VIZ["q-first-pos-bsearch"] = {
        title: "Left-Biased Recursive Binary Search for 2 in [1, 2, 2, 2, 3, 4]",
        legend: [["lg-act", "mid"], ["lg-done", "best candidate saved"], ["lg-idle", "discarded"]],
        build() {
            const arr = [1, 2, 2, 2, 3, 4];
            return [
                { stage: cellsHTML(arr, { 2: "is-active" }, { 0: "lo", 2: "mid=2", 5: "hi" }), note: "Hit <code>arr[2] == 2</code>! Save <code>best = 2</code>, but keep searching LEFT <code>[0..1]</code>." },
                { stage: cellsHTML(arr, { 0: "is-active", 1: "is-cmp", 2: "is-done", 3: "is-dim", 4: "is-dim", 5: "is-dim" }, { 0: "mid=1", 2: "best=2" }), note: "<code>arr[0] = 1 &lt; 2</code> -> recurse right into <code>[1..1]</code>." },
                { stage: cellsHTML(arr, { 0: "is-dim", 1: "is-done", 2: "is-dim", 3: "is-dim", 4: "is-dim", 5: "is-dim" }, { 1: "best=1" }), note: "Hit <code>arr[1] == 2</code>! Update <code>best = 1</code>, recurse left into <code>[1..0]</code>." },
                { stage: cellsHTML(arr, { 1: "is-done" }, { 1: "FIRST=1" }), note: "<b>Conclusion.</b> Base case <code>lo &gt; hi</code> returns leftmost index <code>best = 1</code> in <code>O(log N)</code>!" },
            ];
        },
    };

    /* 40. rec-debug-bugs */
    VIZ["rec-debug-bugs"] = {
        title: "Indented Trace Logger on gcd(48, 18)",
        legend: [["lg-act", "winding arrow ->"], ["lg-done", "unwinding arrow <-"]],
        build() {
            const lines = [
                "-> gcd(48, 18)",
                "| -> gcd(18, 12)",
                "| | -> gcd(12, 6)",
                "| | | -> gcd(6, 0)",
                "| | | <- 6",
                "| | <- 6",
                "| <- 6",
                "<- 6",
            ];
            return [
                { stage: codeHTML(lines.slice(0, 2), { 1: "is-act" }), note: "Depth 0 -&gt; 1: <code>48 % 18 = 12</code>." },
                { stage: codeHTML(lines.slice(0, 4), { 3: "is-act" }), note: "Depth 2 -&gt; 3: hits base case <code>b == 0</code> at <code>gcd(6, 0)</code>!" },
                { stage: codeHTML(lines.slice(0, 6), { 4: "is-done", 5: "is-done" }), note: "Unwind arrows <code>&lt;- 6</code> confirm every frame passes the return value upward cleanly." },
                { stage: codeHTML(lines, { 7: "is-done" }), note: "<b>Conclusion.</b> Two indented print statements reveal missing <code>return</code>s, skipped base cases, and duplicate calls in seconds." },
            ];
        },
    };

    /* 41. q-bug-aliasing-fix */
    VIZ["q-bug-aliasing-fix"] = {
        title: "Shared Reference Bug (res.append(path)) vs Snapshot (path[:])",
        legend: [["lg-out", "corrupted alias"], ["lg-done", "independent snapshot"]],
        options: [
            { value: "fixed", label: "Fixed: res.append(path[:])" },
            { value: "buggy", label: "Buggy: res.append(path)" },
        ],
        build(opt = "fixed") {
            if (opt === "buggy") {
                return [
                    { stage: panesHTML([{ title: "Shared path", items: [{ text: "[]", cls: "is-cmp" }] }, { title: "res[]", items: [] }]), note: "Start DFS with ONE shared mutable list <code>path = []</code> and empty <code>res = []</code>." },
                    { stage: panesHTML([{ title: "Shared path", items: [{ text: "[1, 2]", cls: "is-act" }] }, { title: "res[] (stores pointer!)", items: [{ text: "ptr -> [1, 2]", cls: "is-out" }] }]), note: "At leaf <code>[1, 2]</code>, <code>res.append(path)</code> saves a <b>reference</b> to <code>path</code>." },
                    { stage: panesHTML([{ title: "Shared path after pop()", items: [{ text: "[1]", cls: "is-act" }] }, { title: "res[] mutated silently!", items: [{ text: "ptr -> [1] (!)", cls: "is-out" }, { text: "ptr -> [1] (!)", cls: "is-out" }] }]), note: "When <code>path.pop()</code> runs, EVERY earlier entry in <code>res</code> shrinks too!" },
                    { stage: panesHTML([{ title: "Shared path at end", items: [{ text: "[]", cls: "is-out" }] }, { title: "Corrupted res[]", items: [{ text: "[[], [], [], []]", cls: "is-out" }] }]), note: "<b>Conclusion.</b> Because all entries pointed to the same mutated list, <code>res</code> ends up full of empty <code>[]</code>!" },
                ];
            }
            return [
                { stage: panesHTML([{ title: "Shared path", items: [{ text: "[]", cls: "is-cmp" }] }, { title: "res[]", items: [] }]), note: "Start DFS with shared <code>path = []</code> — this time cloning on every leaf." },
                { stage: panesHTML([{ title: "Shared path", items: [{ text: "[1, 2]", cls: "is-act" }] }, { title: "res[] (fresh copy)", items: [{ text: "copy([1, 2])", cls: "is-done" }] }]), note: "<code>res.append(path[:])</code> clones an independent list snapshot." },
                { stage: panesHTML([{ title: "Shared path after pop()", items: [{ text: "[1]", cls: "is-act" }] }, { title: "res[] safe!", items: [{ text: "[1, 2]", cls: "is-done" }, { text: "[1]", cls: "is-done" }] }]), note: "<code>path.pop()</code> only modifies <code>path</code> — saved snapshots remain untouched!" },
                { stage: panesHTML([{ title: "Shared path at end", items: [{ text: "[]", cls: "is-ghost" }] }, { title: "Correct res[]", items: [{ text: "[[], [2], [1], [1, 2]]", cls: "is-done" }] }]), note: "<b>Conclusion.</b> Always snapshot mutable containers with <code>path[:]</code> / <code>[...path]</code> when recording backtracking leaves!" },
            ];
        },
    };

    /* 42. q-bug-base-guard */
    VIZ["q-bug-base-guard"] = {
        title: "Step-2 Countdown on Odd n = 5: n == 0 Crash vs n <= 0 Guard",
        legend: [["lg-act", "active call"], ["lg-out", "jumped past 0!"], ["lg-done", "safely halted"]],
        options: [
            { value: "safe", label: "Safe: if n <= 0: return 0" },
            { value: "bug", label: "Buggy: if n == 0: return 0" },
        ],
        build(opt = "safe") {
            if (opt === "bug") {
                return [
                    { stage: cellsHTML(["5", "3", "1", "-1", "-3", "..."], { 0: "is-active" }, { 0: "n=5" }), note: "Call <code>step2(5)</code> with buggy exact guard <code>if n == 0: return 0</code>." },
                    { stage: cellsHTML(["5", "3", "1", "-1", "-3", "..."], { 0: "is-cmp", 1: "is-active" }, { 1: "n=3" }), note: "Steps by <code>-2</code> to <code>n = 3</code> (not 0), then to <code>n = 1</code> (not 0)." },
                    { stage: cellsHTML(["5", "3", "1", "-1", "-3", "..."], { 2: "is-cmp", 3: "is-out" }, { 3: "n=-1 != 0!" }), note: "<code>1 - 2 = -1</code> steps straight past <code>0</code> without matching <code>n == 0</code>!" },
                    { stage: cellsHTML(["5", "3", "1", "-1", "-3", "..."], { 3: "is-out", 4: "is-out", 5: "is-out" }, { 5: "CRASH!" }), note: "<b>Conclusion.</b> Continues to <code>-3, -5, -7...</code> forever until <code>RecursionError</code>!" },
                ];
            }
            return [
                { stage: cellsHTML(["5", "3", "1", "-1"], { 0: "is-active" }, { 0: "n=5" }), note: "Call <code>step2(5)</code> with safe inequality guard <code>if n &lt;= 0: return 0</code>." },
                { stage: cellsHTML(["5", "3", "1", "-1"], { 0: "is-cmp", 1: "is-active", 2: "is-cmp" }, { 1: "n=3", 2: "n=1" }), note: "Winds down <code>5 -&gt; 3 -&gt; 1</code>, then calls <code>step2(-1)</code>." },
                { stage: cellsHTML(["5", "3", "1", "-1"], { 3: "is-done" }, { 3: "-1 <= 0!" }), note: "<code>n = -1</code> hits inequality guard <code>n &lt;= 0</code> immediately and returns <code>0</code>!" },
                { stage: cellsHTML(["9", "4", "1", "0"], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done" }, { 0: "5+3+1=9" }), note: "<b>Conclusion.</b> Inequality guards (<code>&lt;=</code> / <code>&gt;=</code>) prevent skipped-base-case infinite recursion across all step sizes." },
            ];
        },
    };

    /* ======================================================================
       UNIT 4: Backtracking Mastery (Widgets 43-56)
       ====================================================================== */

    /* 43. rec-backtracking-cycle */
    VIZ["rec-backtracking-cycle"] = {
        title: "Choose -> Explore -> Unchoose Cycle on ['a', 'b'], k = 2",
        legend: [["lg-act", "1. Choose"], ["lg-cmp", "2. Explore"], ["lg-out", "3. Unchoose"], ["lg-done", "recorded leaf"]],
        build() {
            const steps = [
                { path: ["a"], out: [], cls: "is-act", note: "<b>Choose</b> <code>'a'</code> -> <code>path = ['a']</code>. Now Explore depth 1." },
                { path: ["a", "a"], out: ["aa"], cls: "is-done", note: "<b>Choose</b> <code>'a'</code> -> leaf <code>\"aa\"</code> recorded!" },
                { path: ["a"], out: ["aa"], cls: "is-out", note: "<b>Unchoose</b> <code>'a'</code> -> <code>path.pop()</code> restores <code>['a']</code> for next sibling." },
                { path: ["a", "b"], out: ["aa", "ab"], cls: "is-done", note: "<b>Choose</b> <code>'b'</code> -> leaf <code>\"ab\"</code> recorded!" },
                { path: [], out: ["aa", "ab"], cls: "is-out", note: "<b>Unchoose</b> <code>'b'</code> then <code>'a'</code> -> <code>path</code> returns to clean <code>[]</code> before trying <code>'b'</code> root!" },
                { path: [], out: ["aa", "ab", "ba", "bb"], cls: "is-done", note: "<b>Conclusion.</b> Symmetric Choose/Unchoose lets ONE mutable <code>path</code> list explore every branch cleanly in <code>O(k)</code> auxiliary space." },
            ];
            return steps.map((s) => ({
                stage: stackHTML(
                    rowHTML("Shared path", s.path.length ? s.path.map((x) => ({ t: x, c: s.cls })) : [{ t: "(empty [])", c: "is-ghost" }]),
                    rowHTML("Collected", s.out.length ? s.out.map((x) => ({ t: x, c: "is-done" })) : [{ t: "(none yet)", c: "is-ghost" }])
                ),
                note: s.note,
            }));
        },
    };

    /* 44. q-proactive-vs-reactive */
    VIZ["q-proactive-vs-reactive"] = {
        title: "No Consecutive Ones (n = 3): Proactive vs Reactive Pruning",
        legend: [["lg-done", "valid path"], ["lg-out", "pruned / rejected"]],
        options: [
            { value: "pro", label: "Proactive (Never pushes '11')" },
            { value: "react", label: "Reactive (Pushes then rejects '11')" },
        ],
        build(opt = "pro") {
            const nodes = {
                r: { x: 260, y: 26, label: '""' },
                n0: { x: 155, y: 88, label: '"0"' },
                n1: { x: 365, y: 88, label: '"1"' },
                n00: { x: 100, y: 152, label: '"00"' },
                n01: { x: 210, y: 152, label: '"01"' },
                n10: { x: 310, y: 152, label: '"10"' },
                n11: { x: 420, y: 152, label: '"11"' },
            };
            const edges = [["r", "n0"], ["r", "n1"], ["n0", "n00"], ["n0", "n01"], ["n1", "n10"], ["n1", "n11"]];
            if (opt === "pro") {
                return [
                    { stage: treeSVG(520, 192, nodes, edges, { r: "n-act", n11: "hide" }, { "n1>n11": "hide" }), note: "Proactive pruning checks <code>if not prev_one</code> BEFORE recursing." },
                    { stage: treeSVG(520, 192, nodes, edges, { r: "n-done", n0: "n-act", n00: "n-done", n01: "n-done", n11: "hide" }, { "r>n0": "e-done", "n0>n00": "e-done", "n0>n01": "e-done", "n1>n11": "hide" }), note: "Left subtree <code>\"0\"</code> freely branches to both <code>\"00\"</code> and <code>\"01\"</code>." },
                    { stage: treeSVG(520, 192, nodes, edges, { r: "n-done", n0: "n-done", n1: "n-act", n00: "n-done", n01: "n-done", n10: "n-done", n11: "hide" }, { "n1>n11": "hide", "n1>n10": "e-done" }), note: "At <code>\"1\"</code>, <code>prev_one == True</code> -> skips calling <code>\"11\"</code> completely! Zero wasted frame!" },
                    { stage: treeSVG(520, 192, nodes, edges, { r: "n-done", n0: "n-done", n1: "n-done", n00: "n-done", n01: "n-done", n10: "n-done", n11: "hide" }, { "r>n0": "e-done", "r>n1": "e-done", "n1>n11": "hide" }), note: "<b>Conclusion.</b> Proactive pruning never even allocates invalid frames, shrinking backtracking overhead dramatically." },
                ];
            }
            return [
                { stage: treeSVG(520, 192, nodes, edges, { r: "n-act" }), note: "Reactive pruning unconditionally loops over both <code>'0'</code> and <code>'1'</code> at every node." },
                { stage: treeSVG(520, 192, nodes, edges, { r: "n-done", n0: "n-done", n00: "n-done", n01: "n-done", n1: "n-act" }, { "r>n0": "e-done", "r>n1": "e-act" }), note: "Left subtree completes validly; now enters <code>\"1\"</code> and tries both children." },
                { stage: treeSVG(520, 192, nodes, edges, { r: "n-done", n0: "n-done", n1: "n-act", n10: "n-done", n11: "n-out" }, { "n1>n11": "e-act" }, { n11: "REJECT" }), note: "Reactive pruning STILL pushes frame <code>\"11\"</code>, detects invalid pair inside child, and returns." },
                { stage: treeSVG(520, 192, nodes, edges, { r: "n-done", n0: "n-done", n1: "n-done", n00: "n-done", n01: "n-done", n10: "n-done", n11: "n-out" }, { "n1>n11": "e-idle" }, { n11: "wasted" }), note: "<b>Conclusion.</b> Same valid answers, but reactive pruning pays extra frame-push overhead on every invalid branch." },
            ];
        },
    };

    /* 45. rec-subsets-two-trees */
    VIZ["rec-subsets-two-trees"] = {
        title: "Subsets II on [1, 2, 2]: Skipping Same-Level Duplicates",
        legend: [["lg-act", "exploring"], ["lg-done", "unique subset"], ["lg-out", "duplicate branch skipped"]],
        build() {
            const nodes = {
                r: { x: 260, y: 26, label: "[]" },
                a: { x: 120, y: 92, label: "[1]" },
                b: { x: 270, y: 92, label: "[2]" },
                c: { x: 420, y: 92, label: "[2] dup!" },
                a1: { x: 75, y: 158, label: "[1,2]" },
                a2: { x: 165, y: 158, label: "[1,2] dup" },
                b1: { x: 270, y: 158, label: "[2,2]" },
            };
            const edges = [["r", "a"], ["r", "b"], ["r", "c"], ["a", "a1"], ["a", "a2"], ["b", "b1"]];
            return [
                { stage: treeSVG(520, 196, nodes, edges, { r: "n-act" }), note: "First sort input to <code>[1, 2, 2]</code> so duplicate values sit adjacent. Record root <code>[]</code>." },
                { stage: treeSVG(520, 196, nodes, edges, { r: "n-done", a: "n-act" }, { "r>a": "e-act" }), note: "At root (<code>start=0</code>), pick <code>j=0 ('1')</code> -> <code>[1]</code>." },
                { stage: treeSVG(520, 196, nodes, edges, { r: "n-done", a: "n-done", a1: "n-done", a2: "n-out" }, { "a>a1": "e-done", "a>a2": "e-idle" }, { a2: "j>start!" }), note: "Inside <code>[1]</code>: pick first <code>2</code> -> <code>[1,2]</code> (and deeper <code>[1,2,2]</code>). Skip sibling second <code>2</code> because <code>j &gt; start</code>!" },
                { stage: treeSVG(520, 196, nodes, edges, { r: "n-done", a: "n-done", b: "n-done", b1: "n-done", a1: "n-done", a2: "n-out", c: "n-out" }, { "r>b": "e-done", "b>b1": "e-done" }, { b1: "j==start OK!", c: "j>start SKIP" }), note: "<b>Conclusion.</b> Going deeper to <code>[2,2]</code> is allowed (<code>j == start</code>), while sibling <code>[2]</code> at root is skipped (<code>j &gt; start</code>) -> all 6 unique subsets!" },
            ];
        },
    };

    /* 46. q-subsets-compare */
    VIZ["q-subsets-compare"] = {
        title: "Subsets of [1, 2]: Pick/Skip Tree vs Start-Index Loop",
        legend: [["lg-act", "active node"], ["lg-done", "subset recorded"]],
        options: [
            { value: "loop", label: "Start-Index Loop (4 nodes)" },
            { value: "pick", label: "Pick / Skip Binary Tree (7 nodes)" },
        ],
        build(opt = "loop") {
            if (opt === "loop") {
                const nodes = { r: { x: 260, y: 30, label: "[]" }, a: { x: 160, y: 100, label: "[1]" }, b: { x: 360, y: 100, label: "[2]" }, ab: { x: 160, y: 168, label: "[1,2]" } };
                const edges = [["r", "a"], ["r", "b"], ["a", "ab"]];
                return [
                    { stage: treeSVG(520, 204, nodes, edges, { r: "n-done" }), note: "Record <code>[]</code> immediately at root, loop <code>j = 0..1</code>." },
                    { stage: treeSVG(520, 204, nodes, edges, { r: "n-done", a: "n-done" }, { "r>a": "e-done" }), note: "<code>j=0</code>: record <code>[1]</code>, recurse with <code>start=1</code>." },
                    { stage: treeSVG(520, 204, nodes, edges, { r: "n-done", a: "n-done", ab: "n-done" }, { "r>a": "e-done", "a>ab": "e-done" }), note: "<code>j=1</code>: record <code>[1,2]</code>, backtrack to root." },
                    { stage: treeSVG(520, 204, nodes, edges, { r: "n-done", a: "n-done", ab: "n-done", b: "n-done" }, { "r>a": "e-done", "a>ab": "e-done", "r>b": "e-done" }), note: "<b>Conclusion.</b> <code>j=1</code> at root records <code>[2]</code>. Every node is an answer (only <code>2^N = 4</code> calls total)!" },
                ];
            }
            const nodes = { r: { x: 260, y: 26, label: "i=0 []" }, a: { x: 155, y: 90, label: "i=1 [1]" }, b: { x: 365, y: 90, label: "i=1 []" }, l1: { x: 100, y: 156, label: "[1,2]" }, l2: { x: 210, y: 156, label: "[1]" }, l3: { x: 310, y: 156, label: "[2]" }, l4: { x: 420, y: 156, label: "[]" } };
            const edges = [["r", "a"], ["r", "b"], ["a", "l1"], ["a", "l2"], ["b", "l3"], ["b", "l4"]];
            return [
                { stage: treeSVG(520, 196, nodes, edges, { r: "n-act" }), note: "At <code>i=0</code>, branch on Pick <code>1</code> vs Skip <code>1</code>." },
                { stage: treeSVG(520, 196, nodes, edges, { r: "n-cmp", a: "n-act" }, { "r>a": "e-act" }), note: "Include <code>1</code> -> move to <code>i=1</code> with <code>path=[1]</code>." },
                { stage: treeSVG(520, 196, nodes, edges, { r: "n-cmp", a: "n-act", l1: "n-done", l2: "n-done" }, { "a>l1": "e-done", "a>l2": "e-done" }), note: "Pick-1 subtree reaches leaves <code>[1,2]</code> and <code>[1]</code>." },
                { stage: treeSVG(520, 196, nodes, edges, { r: "n-done", a: "n-done", b: "n-done", l1: "n-done", l2: "n-done", l3: "n-done", l4: "n-done" }, { "b>l3": "e-done", "b>l4": "e-done" }), note: "<b>Conclusion.</b> Skip-1 subtree reaches leaves <code>[2]</code> and <code>[]</code>. Answers appear strictly at the <code>2^N</code> leaves." },
            ];
        },
    };

    /* 47. rec-combination-sum-prune */
    VIZ["rec-combination-sum-prune"] = {
        title: "Sorted Break Pruning on candidates = [2, 3, 6, 7], target = 7",
        legend: [["lg-act", "exploring rem"], ["lg-done", "hit rem == 0"], ["lg-out", "break: val > rem"]],
        build() {
            const nodes = {
                r: { x: 260, y: 26, label: "rem=7" },
                a: { x: 115, y: 88, label: "[2] r=5" },
                b: { x: 255, y: 88, label: "[3] r=4" },
                c: { x: 375, y: 88, label: "[6] r=1" },
                d: { x: 470, y: 88, label: "[7] r=0" },
                a1: { x: 65, y: 154, label: "[2,2] r=3" },
                a2: { x: 165, y: 154, label: "[2,3] r=2" },
                c1: { x: 375, y: 154, label: "6>1 BRK" },
            };
            const edges = [["r", "a"], ["r", "b"], ["r", "c"], ["r", "d"], ["a", "a1"], ["a", "a2"], ["c", "c1"]];
            return [
                { stage: treeSVG(520, 194, nodes, edges, { r: "n-act" }), note: "Sort candidates <code>[2, 3, 6, 7]</code>. Start with <code>rem = 7</code>." },
                { stage: treeSVG(520, 194, nodes, edges, { r: "n-cmp", a: "n-act", a1: "n-done" }, { "r>a": "e-act", "a>a1": "e-done" }, { a1: "+3 -> [2,2,3]!" }), note: "Reuse <code>2</code> twice -> <code>[2, 2]</code> leaves <code>rem = 3</code> -> picks <code>3</code> -> HIT <code>[2, 2, 3]</code>!" },
                { stage: treeSVG(520, 194, nodes, edges, { r: "n-cmp", a: "n-done", b: "n-done", c: "n-act", c1: "n-out" }, { "c>c1": "e-idle" }), note: "At <code>[6]</code> (<code>rem = 1</code>): next candidate <code>6 &gt; 1</code> -> <b>BREAK</b> immediately without checking <code>7</code>!" },
                { stage: treeSVG(520, 194, nodes, edges, { r: "n-done", a: "n-done", a1: "n-done", b: "n-done", c: "n-out", d: "n-done" }, { "r>d": "e-done" }, { d: "HIT [7]!" }), note: "<b>Conclusion.</b> Branch <code>[7]</code> hits <code>rem = 0</code>! Sorting + <code>if val &gt; rem: break</code> prunes entire suffixes instantly." },
            ];
        },
    };

    /* 48. q-comb-sum-dials */
    VIZ["q-comb-sum-dials"] = {
        title: "Combination Sum Dials: Unlimited Reuse (dfs(j)) vs Single Use (dfs(j+1))",
        legend: [["lg-act", "next recursion index"], ["lg-done", "valid combination"]],
        options: [
            { value: "unlim", label: "Unlimited Reuse: dfs(j, rem - val)" },
            { value: "single", label: "Single Use + Dedup: dfs(j + 1, rem - val)" },
        ],
        build(opt = "unlim") {
            if (opt === "unlim") {
                return [
                    { stage: cellsHTML([2, 3, 6, 7], { 0: "is-active" }, { 0: "j=0, r=7" }), note: "Pick <code>2</code>, stay at <code>j = 0</code> so <code>2</code> can be reused!" },
                    { stage: cellsHTML([2, 3, 6, 7], { 0: "is-active" }, { 0: "j=0, r=5" }), note: "Pick <code>2</code> AGAIN (<code>path=[2,2]</code>, <code>rem=3</code>)." },
                    { stage: cellsHTML([2, 3, 6, 7], { 1: "is-done" }, { 1: "j=1, r=0" }), note: "Pick <code>3</code> -> <code>rem == 0</code>! Record <code>[2, 2, 3]</code>." },
                    { stage: cellsHTML([2, 3, 6, 7], { 3: "is-done" }, { 3: "HIT [7]" }), note: "<b>Conclusion.</b> Passing <code>j</code> allows unlimited reuse while forbidding backwards jumps (no duplicate <code>[3,2,2]</code>)." },
                ];
            }
            const arr = [1, 1, 2, 5, 6, 7, 10];
            return [
                { stage: cellsHTML(arr, { 0: "is-active" }, { 0: "start=0" }), note: "Sorted <code>[1,1,2,5,6,7,10]</code>, <code>target=8</code>. Pick index 0 (<code>1</code>), advance to <code>j+1=1</code>." },
                { stage: cellsHTML(arr, { 0: "is-done", 1: "is-done", 4: "is-done" }, { 4: "HIT [1,1,6]" }), note: "Second <code>1</code> IS allowed deeper (<code>j == start</code>) -> finds <code>[1, 1, 6]</code>!" },
                { stage: cellsHTML(arr, { 1: "is-out" }, { 1: "j>start SKIP" }), note: "Back at root (<code>start=0</code>): skip <code>j=1 ('1')</code> because <code>nums[1] == nums[0]</code>." },
                { stage: cellsHTML(arr, { 2: "is-done", 4: "is-done" }, { 2: "[2,6]" }), note: "<b>Conclusion.</b> Advancing <code>j + 1</code> + skipping <code>j &gt; start</code> duplicates yields all 4 unique combinations!" },
            ];
        },
    };

    /* 49. rec-permutations-tree */
    VIZ["rec-permutations-tree"] = {
        title: "Permutations Slot-Filling Tree on [1, 2, 3] (3! = 6 Leaves)",
        legend: [["lg-act", "filling slot"], ["lg-done", "complete permutation"]],
        build() {
            const nodes = {
                r: { x: 260, y: 26, label: "[]" },
                a: { x: 105, y: 88, label: "[1]" },
                b: { x: 260, y: 88, label: "[2]" },
                c: { x: 415, y: 88, label: "[3]" },
                a1: { x: 65, y: 154, label: "1,2,3" },
                a2: { x: 145, y: 154, label: "1,3,2" },
                b1: { x: 220, y: 154, label: "2,1,3" },
                b2: { x: 300, y: 154, label: "2,3,1" },
                c1: { x: 375, y: 154, label: "3,1,2" },
                c2: { x: 455, y: 154, label: "3,2,1" },
            };
            const edges = [["r", "a"], ["r", "b"], ["r", "c"], ["a", "a1"], ["a", "a2"], ["b", "b1"], ["b", "b2"], ["c", "c1"], ["c", "c2"]];
            return [
                { stage: treeSVG(520, 194, nodes, edges, { r: "n-act" }), note: "Slot 0 loops <code>0..2</code> (3 unused choices: <code>1</code>, <code>2</code>, <code>3</code>)." },
                { stage: treeSVG(520, 194, nodes, edges, { r: "n-cmp", a: "n-act", a1: "n-done", a2: "n-done" }, { "r>a": "e-done", "a>a1": "e-done", "a>a2": "e-done" }), note: "With <code>1</code> locked, remaining unused pool <code>{2, 3}</code> produces <code>[1,2,3]</code> and <code>[1,3,2]</code>." },
                { stage: treeSVG(520, 194, nodes, edges, { r: "n-cmp", a: "n-done", a1: "n-done", a2: "n-done", b: "n-act", b1: "n-done", b2: "n-done" }, { "r>b": "e-done", "b>b1": "e-done", "b>b2": "e-done" }), note: "Unmark <code>1</code>, lock <code>2</code> -> produces <code>[2,1,3]</code> and <code>[2,3,1]</code>." },
                { stage: treeSVG(520, 194, nodes, edges, { r: "n-done", a: "n-done", b: "n-done", c: "n-done", a1: "n-done", a2: "n-done", b1: "n-done", b2: "n-done", c1: "n-done", c2: "n-done" }, { "r>c": "e-done", "c>c1": "e-done", "c>c2": "e-done" }), note: "<b>Conclusion.</b> Branching shrinks <code>N -&gt; N-1 -&gt; ... -&gt; 1</code>, yielding exactly <code>N! = 6</code> permutations." },
            ];
        },
    };

    /* 50. q-permute-compare */
    VIZ["q-permute-compare"] = {
        title: "Permutations of [1, 2, 3]: used[] Array vs In-Place Swapping",
        legend: [["lg-act", "chosen / swapped"], ["lg-done", "locked prefix / recorded"]],
        options: [
            { value: "used", label: "used[] Boolean Array" },
            { value: "swap", label: "In-Place Swapping" },
        ],
        build(opt = "used") {
            if (opt === "swap") {
                return [
                    { stage: cellsHTML([1, 2, 3], { 0: "is-active" }, { 0: "idx=0" }), note: "Pool <code>[0..2]</code>: swap <code>j=0</code> with <code>idx=0</code> -> locks <code>1</code>." },
                    { stage: cellsHTML([1, 3, 2], { 0: "is-done", 1: "is-active", 2: "is-active" }, { 1: "swap(1,2)" }), note: "At <code>idx=1</code>, swap <code>j=2</code> into slot 1 -> <code>[1, 3, 2]</code> recorded, then swap back!" },
                    { stage: cellsHTML([2, 1, 3], { 0: "is-active", 1: "is-active" }, { 0: "swap(0,1)" }), note: "Back at <code>idx=0</code>: swap <code>j=1</code> into slot 0 -> explores all permutations starting with <code>2</code>." },
                    { stage: cellsHTML([3, 2, 1], { 0: "is-done", 1: "is-done", 2: "is-done" }, { 0: "6 total" }), note: "<b>Conclusion.</b> In-place swapping eliminates <code>used[]</code> and <code>path[]</code>, using only the <code>O(N)</code> call stack." },
                ];
            }
            return [
                { stage: stackHTML(cellsHTML([1, 2, 3], { 0: "is-active" }, { 0: "used=T" }), rowHTML("path", [{ t: "1", c: "is-act" }])), note: "Mark <code>used[0]=True</code>, append <code>1</code>, loop <code>0..2</code> skipping <code>0</code>." },
                { stage: stackHTML(cellsHTML([1, 2, 3], { 0: "is-done", 1: "is-done", 2: "is-done" }, { 0: "T", 1: "T", 2: "T" }), rowHTML("path", [{ t: "1", c: "is-done" }, { t: "2", c: "is-done" }, { t: "3", c: "is-done" }])), note: "All 3 slots filled -> snapshot <code>[1, 2, 3]</code> and pop!" },
                { stage: stackHTML(cellsHTML([1, 2, 3], { 0: "is-done", 2: "is-active" }, { 0: "T", 1: "F", 2: "T" }), rowHTML("path", [{ t: "1", c: "is-done" }, { t: "3", c: "is-act" }])), note: "Unmark <code>2</code>, pick <code>3</code> -> yields <code>[1, 3, 2]</code> in clean lexicographic order." },
                { stage: stackHTML(cellsHTML([1, 2, 3], {}, { 0: "F", 1: "F", 2: "F" }), rowHTML("Result", ["[1,2,3]", "[1,3,2]", "[2,1,3]", "[2,3,1]", "[3,1,2]", "[3,2,1]"].map((x) => ({ t: x, c: "is-done" })))), note: "<b>Conclusion.</b> <code>used[]</code> preserves sorted output order and generalizes effortlessly to duplicate inputs." },
            ];
        },
    };

    /* 51. rec-generate-parens */
    VIZ["rec-generate-parens"] = {
        title: "Generate Parentheses (n = 2) via open < n & close < open Invariant",
        legend: [["lg-act", "exploring prefix"], ["lg-done", "valid Catalan leaf"], ["lg-out", "blocked by invariant"]],
        build() {
            const nodes = {
                r: { x: 260, y: 24, label: '"" (0,0)' },
                o: { x: 175, y: 80, label: '"(" (1,0)' },
                bad: { x: 375, y: 80, label: '")" X' },
                oo: { x: 105, y: 136, label: '"((" (2,0)' },
                oc: { x: 245, y: 136, label: '"()" (1,1)' },
                l1: { x: 105, y: 192, label: '"(())"' },
                l2: { x: 245, y: 192, label: '"()()"' },
            };
            const edges = [["r", "o"], ["r", "bad"], ["o", "oo"], ["o", "oc"], ["oo", "l1"], ["oc", "l2"]];
            return [
                { stage: treeSVG(520, 224, nodes, edges, { r: "n-act", bad: "n-out" }, { "r>bad": "e-idle" }, { bad: "close<open false" }), note: "At root <code>(0,0)</code>: <code>close &lt; open</code> is False, so <code>')'</code> is blocked immediately!" },
                { stage: treeSVG(520, 224, nodes, edges, { r: "n-done", o: "n-act", bad: "n-out" }, { "r>o": "e-act" }), note: "At <code>\"(\" (1,0)</code>: BOTH <code>open &lt; 2</code> and <code>close &lt; 1</code> hold -> branch both ways." },
                { stage: treeSVG(520, 224, nodes, edges, { r: "n-done", o: "n-done", oo: "n-done", l1: "n-done", bad: "n-out" }, { "o>oo": "e-done", "oo>l1": "e-done" }), note: "At <code>\"((\" (2,0)</code>: <code>open == 2</code>, so only <code>')'</code> allowed -> finishes <code>\"(())\"</code>!" },
                { stage: treeSVG(520, 224, nodes, edges, { r: "n-done", o: "n-done", oo: "n-done", oc: "n-done", l1: "n-done", l2: "n-done", bad: "n-out" }, { "o>oc": "e-done", "oc>l2": "e-done" }), note: "<b>Conclusion.</b> Right branch finishes <code>\"()()\"</code>. 100% of reached leaves are valid — zero unbalanced strings ever constructed!" },
            ];
        },
    };

    /* 52. q-palindrome-partition */
    VIZ["q-palindrome-partition"] = {
        title: "Prefix-Cut Palindrome Partitioning on 'aab'",
        legend: [["lg-act", "testing cut"], ["lg-done", "palindrome cut"], ["lg-out", "non-palindrome pruned"]],
        build() {
            const chars = ["a", "a", "b"];
            return [
                { stage: stackHTML(cellsHTML(chars, { 0: "is-done" }, { 0: "cut 'a'" }), rowHTML("path", [{ t: '"a"', c: "is-done" }])), note: "<code>start=0, end=0</code>: <code>\"a\"</code> is a palindrome! Cut here and recurse on <code>start=1</code>." },
                { stage: stackHTML(cellsHTML(chars, { 0: "is-done", 1: "is-done", 2: "is-done" }, { 2: "cut 'b'" }), rowHTML("Recorded", [{ t: '["a","a","b"]', c: "is-done" }])), note: "Cuts <code>\"a\"</code> and <code>\"b\"</code> reach <code>start == 3</code> -> record <code>[\"a\", \"a\", \"b\"]</code>!" },
                { stage: stackHTML(cellsHTML(chars, { 1: "is-out", 2: "is-out" }, { 1: '"ab" X' }), rowHTML("Recorded", [{ t: '["a","a","b"]', c: "is-done" }])), note: "Back at <code>start=1</code>: cut <code>\"ab\"</code> is NOT a palindrome -> pruned!" },
                { stage: stackHTML(cellsHTML(chars, { 0: "is-done", 1: "is-done", 2: "is-done" }, { 0: '"aa"', 2: '"b"' }), rowHTML("Recorded", [{ t: '["a","a","b"]', c: "is-done" }, { t: '["aa","b"]', c: "is-done" }])), note: "<b>Conclusion.</b> Back at <code>start=0</code>: cut <code>\"aa\"</code> (palindrome!) + <code>\"b\"</code> -> record <code>[\"aa\", \"b\"]</code>. Cut <code>\"aab\"</code> pruned." },
            ];
        },
    };

    /* 53. rec-n-queens */
    VIZ["rec-n-queens"] = {
        title: "O(1) Diagonal & Column Sets for N-Queens (4x4)",
        legend: [["lg-done", "queen placed"], ["lg-out", "attacked (O(1) hit)"], ["lg-act", "trying cell"]],
        build() {
            const empty = () => Array.from({ length: 4 }, () => ["", "", "", ""]);
            const g1 = empty(); g1[0][1] = "Q";
            const g2 = empty(); g2[0][1] = "Q"; g2[1][3] = "Q";
            const g3 = empty(); g3[0][1] = "Q"; g3[1][3] = "Q"; g3[2][0] = "Q";
            const g4 = empty(); g4[0][1] = "Q"; g4[1][3] = "Q"; g4[2][0] = "Q"; g4[3][2] = "Q";
            return [
                { stage: gridHTML(g1, { "0,1": "is-done", "1,0": "is-cmp", "1,1": "is-cmp", "1,2": "is-cmp" }), note: "Row 0: place Q at <code>(0,1)</code>. Adds <code>col=1, d1=-1, d2=1</code> to sets -> instantly blocks (1,0), (1,1), (1,2)!" },
                { stage: gridHTML(g2, { "0,1": "is-done", "1,3": "is-done", "2,1": "is-cmp", "2,2": "is-cmp", "2,3": "is-cmp" }), note: "Row 1: only <code>(1,3)</code> passes O(1) set checks! Place Q at <code>(1,3)</code>." },
                { stage: gridHTML(g3, { "0,1": "is-done", "1,3": "is-done", "2,0": "is-done" }), note: "Row 2: <code>(2,0)</code> is safe! Place Q and recurse to row 3." },
                { stage: gridHTML(g4, { "0,1": "is-done", "1,3": "is-done", "2,0": "is-done", "3,2": "is-done" }), note: "<b>Conclusion.</b> Row 3 places Q at <code>(3,2)</code> -> valid 4-Queens board found with <code>O(1)</code> attack checks!" },
            ];
        },
    };

    /* 54. q-n-queens-4x4 */
    VIZ["q-n-queens-4x4"] = {
        title: "4-Queens Backtracking: Dead End at (0,0) -> Backtrack -> Solution",
        legend: [["lg-act", "placed queen"], ["lg-cmp", "dead end row"], ["lg-done", "valid board"]],
        build() {
            const b1 = [["Q", "", "", ""], ["", "", "Q", ""], ["", "", "", ""], ["", "", "", ""]];
            const b2 = [["", "Q", "", ""], ["", "", "", "Q"], ["Q", "", "", ""], ["", "", "Q", ""]];
            const b3 = [["", "", "Q", ""], ["Q", "", "", ""], ["", "", "", "Q"], ["", "Q", "", ""]];
            return [
                { stage: gridHTML([["Q", "", "", ""], ["", "", "", ""], ["", "", "", ""], ["", "", "", ""]], { "0,0": "is-act" }), note: "Row 0: try placing first queen at <code>(0, 0)</code> and recurse to row 1." },
                { stage: gridHTML(b1, { "0,0": "is-act", "1,2": "is-act", "2,0": "is-cmp", "2,1": "is-cmp", "2,2": "is-cmp", "2,3": "is-cmp" }), note: "Trying <code>(0,0)</code> then <code>(1,2)</code> blocks EVERY column in row 2 -> dead end! Backtrack!" },
                { stage: gridHTML(b2, { "0,1": "is-done", "1,3": "is-done", "2,0": "is-done", "3,2": "is-done" }), note: "Shift row 0 queen to <code>(0,1)</code> -> reaches <b>Solution #1</b>: columns <code>[1, 3, 0, 2]</code>." },
                { stage: gridHTML(b3, { "0,2": "is-done", "1,0": "is-done", "2,3": "is-done", "3,1": "is-done" }), note: "<b>Conclusion.</b> Shift row 0 queen to <code>(0,2)</code> -> reaches mirror <b>Solution #2</b>: columns <code>[2, 0, 3, 1]</code> (all 2 solutions found!)." },
            ];
        },
    };

    /* 55. rec-grid-word-search */
    VIZ["rec-grid-word-search"] = {
        title: "Permanent Mark (Count Islands) vs Temporary Mark (Word Search)",
        legend: [["lg-act", "exploring cell"], ["lg-done", "permanently sunk / matched"]],
        build() {
            const g0 = [["1", "1", "0", "0"], ["1", "0", "0", "1"], ["0", "0", "1", "1"]];
            const g1 = [["#", "#", "0", "0"], ["#", "0", "0", "1"], ["0", "0", "1", "1"]];
            const g2 = [["#", "#", "0", "0"], ["#", "0", "0", "#"], ["0", "0", "#", "#"]];
            return [
                { stage: gridHTML(g0, { "0,0": "is-act" }), note: "Scan hits land at <code>(0,0)</code> -> <code>islands = 1</code>, launch Flood Fill DFS." },
                { stage: gridHTML(g1, { "0,0": "is-done", "0,1": "is-done", "1,0": "is-done" }), note: "Entire Island #1 permanently marked <code>#</code> (NEVER unmarked!) so outer loop skips it." },
                { stage: gridHTML(g1, { "0,0": "is-done", "0,1": "is-done", "1,0": "is-done", "1,3": "is-act" }), note: "Outer scan finds unvisited land at <code>(1,3)</code> -> <code>islands = 2</code>." },
                { stage: gridHTML(g2, { "0,0": "is-done", "0,1": "is-done", "1,0": "is-done", "1,3": "is-done", "2,2": "is-done", "2,3": "is-done" }), note: "<b>Conclusion.</b> Permanent marking guarantees every cell is visited at most once: strict <code>O(R * C)</code> time!" },
            ];
        },
    };

    /* 56. q-word-search-grid */
    VIZ["q-word-search-grid"] = {
        title: "Word Search for 'ABCCED' with In-Place '#' Mark & Restore",
        legend: [["lg-act", "current char"], ["lg-done", "matched path ('#')"]],
        build() {
            const base = [["A", "B", "C", "E"], ["S", "F", "C", "S"], ["A", "D", "E", "E"]];
            return [
                { stage: gridHTML(base, { "0,0": "is-act" }), note: "Match <code>'A'</code> at <code>(0,0)</code> -> lock with <code>'#'</code>, explore 4 neighbors for <code>'B'</code>." },
                { stage: gridHTML(base, { "0,0": "is-done", "0,1": "is-done", "0,2": "is-act" }), note: "Match <code>'B'</code> at <code>(0,1)</code> -> match <code>'C'</code> at <code>(0,2)</code>." },
                { stage: gridHTML(base, { "0,0": "is-done", "0,1": "is-done", "0,2": "is-done", "1,2": "is-act" }), note: "Move Down to <code>(1,2)</code> -> matches second <code>'C'</code>! (Cannot step back to locked <code>(0,2)</code>)." },
                { stage: gridHTML(base, { "0,0": "is-done", "0,1": "is-done", "0,2": "is-done", "1,2": "is-done", "2,2": "is-done", "2,1": "is-done" }), note: "<b>Conclusion.</b> Step Down <code>'E'</code> (2,2) -&gt; Left <code>'D'</code> (2,1) -> <code>idx == 6</code> returns <code>True</code> and restores board!" },
            ];
        },
    };

    /* ======================================================================
       UNIT 5a: Tree DP, 3-Color Graph DFS, Advanced D&C (Widgets 57-62)
       ====================================================================== */

    /* 57. rec-tree-dp-robber */
    VIZ["rec-tree-dp-robber"] = {
        title: "House Robber III: Returning (rob, skip) Tuples Bottom-Up",
        legend: [["lg-act", "combining child tuples"], ["lg-done", "returned (rob, skip)"]],
        build() {
            const nodes = {
                r: { x: 260, y: 28, label: "3" },
                l: { x: 165, y: 90, label: "2" },
                ri: { x: 355, y: 90, label: "3" },
                lr: { x: 205, y: 156, label: "3" },
                rr: { x: 395, y: 156, label: "1" },
            };
            const edges = [["r", "l"], ["r", "ri"], ["l", "lr"], ["ri", "rr"]];
            return [
                { stage: treeSVG(520, 194, nodes, edges, { r: "n-act" }), note: "Start post-order Tree DP at root <code>3</code>: each node will return <code>(rob_me, skip_me)</code>." },
                { stage: treeSVG(520, 194, nodes, edges, { lr: "n-done", rr: "n-done" }, {}, { lr: "(3,0)", rr: "(1,0)" }), note: "Leaves return <code>(val, 0)</code>: leaf <code>3 -&gt; (3, 0)</code>, leaf <code>1 -&gt; (1, 0)</code>." },
                { stage: treeSVG(520, 194, nodes, edges, { l: "n-done", ri: "n-done", lr: "n-done", rr: "n-done" }, { "l>lr": "e-done", "ri>rr": "e-done" }, { l: "(2,3)", ri: "(3,1)", lr: "(3,0)", rr: "(1,0)" }), note: "Node 2: <code>rob=2+0=2, skip=max(3,0)=3</code> -> <code>(2,3)</code>. Node 3: <code>(3,1)</code>." },
                { stage: treeSVG(520, 194, nodes, edges, { r: "n-done", l: "n-done", ri: "n-done", lr: "n-done", rr: "n-done" }, { "r>l": "e-done", "r>ri": "e-done" }, { r: "(7,6)", l: "(2,3)", ri: "(3,1)" }), note: "<b>Conclusion.</b> Root 3: <code>rob = 3 + 3 + 1 = 7</code>, <code>skip = 3 + 3 = 6</code> -> returns <code>max(7, 6) = 7</code> in ONE <code>O(N)</code> pass!" },
            ];
        },
    };

    /* 58. q-tree-diameter */
    VIZ["q-tree-diameter"] = {
        title: "Tree Diameter: Single-Pass (height, best_diam) vs O(N^2) Naive",
        legend: [["lg-act", "combining arms"], ["lg-done", "returned (h, d)"]],
        build() {
            const nodes = {
                n1: { x: 260, y: 28, label: "1" },
                n2: { x: 165, y: 90, label: "2" },
                n3: { x: 355, y: 90, label: "3" },
                n4: { x: 115, y: 156, label: "4" },
                n5: { x: 215, y: 156, label: "5" },
            };
            const edges = [["n1", "n2"], ["n1", "n3"], ["n2", "n4"], ["n2", "n5"]];
            return [
                { stage: treeSVG(520, 194, nodes, edges, { n1: "n-act" }), note: "Single-pass DFS dives to leaves so each subtree can return <code>(height, best_diam)</code>." },
                { stage: treeSVG(520, 194, nodes, edges, { n4: "n-done", n5: "n-done", n3: "n-done" }, {}, { n4: "(1,0)", n5: "(1,0)", n3: "(1,0)" }), note: "Every leaf returns <code>(height=1, diam=0)</code>." },
                { stage: treeSVG(520, 194, nodes, edges, { n2: "n-act", n4: "n-done", n5: "n-done", n3: "n-done" }, { "n2>n4": "e-done", "n2>n5": "e-done" }, { n2: "h=2, d=2" }), note: "Node <code>2</code>: bent path = <code>1 + 1 = 2</code>, return height = <code>1 + max(1,1) = 2</code> -> <code>(2, 2)</code>." },
                { stage: treeSVG(520, 194, nodes, edges, { n1: "n-done", n2: "n-done", n3: "n-done", n4: "n-done", n5: "n-done" }, { "n1>n2": "e-done", "n1>n3": "e-done" }, { n1: "h=3, d=3", n2: "(2,2)", n3: "(1,0)" }), note: "<b>Conclusion.</b> Root <code>1</code>: bent path = <code>2 + 1 = 3</code> -> returns <code>(3, 3)</code>. Single-pass Tree DP finishes in <code>O(N)</code>!" },
            ];
        },
    };

    /* 59. rec-graph-3color-dfs */
    VIZ["rec-graph-3color-dfs"] = {
        title: "3-Color DFS: Distinguishing a Diamond DAG From a True Cycle",
        legend: [["lg-idle", "0: White (unvisited)"], ["lg-act", "1: Gray (ON STACK)"], ["lg-done", "2: Black (finished)"], ["lg-out", "Cycle back-edge!"]],
        options: [
            { value: "dag", label: "Diamond DAG (No Cycle)" },
            { value: "cycle", label: "Directed Cycle (Gray Hit!)" },
        ],
        build(opt = "dag") {
            if (opt === "cycle") {
                const nodes = { A: { x: 110, y: 80, w: 72, h: 40, label: "A" }, B: { x: 245, y: 80, w: 72, h: 40, label: "B" }, C: { x: 380, y: 80, w: 72, h: 40, label: "C" } };
                const edges = [{ a: "A", b: "B", id: "ab" }, { a: "B", b: "C", id: "bc" }, { a: "C", b: "A", id: "ca", off: 26 }];
                return [
                    { stage: scene(520, 165, nodes, edges, { sub: { A: "WHITE(0)", B: "WHITE(0)", C: "WHITE(0)" } }), note: "All nodes start <code>WHITE (0 = unvisited)</code>." },
                    { stage: scene(520, 165, nodes, edges, { n: { A: "n-act" }, sub: { A: "GRAY(1)" } }), note: "Enter <code>A</code>: mark <code>GRAY (on stack)</code>." },
                    { stage: scene(520, 165, nodes, edges, { n: { A: "n-act", B: "n-act", C: "n-act" }, e: { ab: "e-act", bc: "e-act" }, sub: { A: "GRAY", B: "GRAY", C: "GRAY" } }), note: "Explore <code>A -&gt; B -&gt; C</code>. All three sit active on the call stack." },
                    { stage: scene(520, 165, nodes, edges, { n: { A: "n-out", B: "n-act", C: "n-out" }, e: { ca: "e-act" }, sub: { A: "GRAY HIT!", C: "BACK-EDGE" } }), note: "<b>Conclusion.</b> From <code>C</code>, edge <code>C -&gt; A</code> hits a <code>GRAY (1)</code> node currently on the stack -> <b>CYCLE DETECTED!</b>" },
                ];
            }
            const nodes = { A: { x: 60, y: 65, w: 68, h: 38, label: "A" }, B: { x: 220, y: 20, w: 68, h: 38, label: "B" }, C: { x: 220, y: 110, w: 68, h: 38, label: "C" }, D: { x: 385, y: 65, w: 68, h: 38, label: "D" } };
            const edges = [{ a: "A", b: "B", id: "ab" }, { a: "A", b: "C", id: "ac" }, { a: "B", b: "D", id: "bd" }, { a: "C", b: "D", id: "cd" }];
            return [
                { stage: scene(520, 175, nodes, edges, { n: { A: "n-act" }, sub: { A: "GRAY(1)" } }), note: "Start DFS at <code>A</code> (mark GRAY) on a diamond DAG with two paths to <code>D</code>." },
                { stage: scene(520, 175, nodes, edges, { n: { A: "n-act", B: "n-act", D: "n-done" }, e: { ab: "e-act", bd: "e-done" }, sub: { A: "GRAY", B: "GRAY", D: "BLACK(2)" } }), note: "<code>A -&gt; B -&gt; D</code> finishes <code>D</code> first and marks <code>D = BLACK (2)</code>." },
                { stage: scene(520, 175, nodes, edges, { n: { A: "n-act", B: "n-done", C: "n-act", D: "n-done" }, e: { ac: "e-act", cd: "e-done" }, sub: { B: "BLACK", C: "GRAY", D: "BLACK (safe!)" } }), note: "Now <code>A -&gt; C</code> sees <code>D</code> again, but <code>state[D] == 2 (BLACK)</code> -> NOT on stack, so NO cycle!" },
                { stage: scene(520, 175, nodes, edges, { n: { A: "n-done", B: "n-done", C: "n-done", D: "n-done" }, e: { ab: "e-done", ac: "e-done", bd: "e-done", cd: "e-done" }, sub: { A: "topo:[A,C,B,D]" } }), note: "<b>Conclusion.</b> Reversing post-order unwind <code>[D, B, C, A]</code> yields valid topological sort <code>[A, C, B, D]</code> in <code>O(V + E)</code>!" },
            ];
        },
    };

    /* 60. q-course-schedule-cycle */
    VIZ["q-course-schedule-cycle"] = {
        title: "Course Schedule: 3-Color DFS on [[1,0], [2,1]]",
        legend: [["lg-act", "GRAY (visiting)"], ["lg-done", "BLACK (safe)"]],
        build() {
            const nodes = { c0: { x: 70, y: 55, w: 80, h: 42, label: "Course 0" }, c1: { x: 220, y: 55, w: 80, h: 42, label: "Course 1" }, c2: { x: 370, y: 55, w: 80, h: 42, label: "Course 2" } };
            const edges = [{ a: "c0", b: "c1", id: "e01" }, { a: "c1", b: "c2", id: "e12" }];
            return [
                { stage: scene(520, 145, nodes, edges, { sub: { c0: "0", c1: "0", c2: "0" } }), note: "Build prerequisite graph <code>0 -&gt; 1 -&gt; 2</code>; all colors initialized to <code>0 (WHITE)</code>." },
                { stage: scene(520, 145, nodes, edges, { n: { c0: "n-act" }, sub: { c0: "color=1" } }), note: "Start DFS at <code>0</code>: mark <code>color[0] = 1 (GRAY)</code>." },
                { stage: scene(520, 145, nodes, edges, { n: { c0: "n-act", c1: "n-act", c2: "n-act" }, e: { e01: "e-act", e12: "e-act" }, sub: { c0: "1", c1: "1", c2: "1" } }), note: "Traverse <code>0 -&gt; 1 -&gt; 2</code>. Course 2 has no outgoing edges." },
                { stage: scene(520, 145, nodes, edges, { n: { c0: "n-done", c1: "n-done", c2: "n-done" }, e: { e01: "e-done", e12: "e-done" }, sub: { c0: "2", c1: "2", c2: "2" } }), note: "<b>Conclusion.</b> Unwind marks <code>2, 1, 0</code> as <code>BLACK (2)</code> with zero GRAY back-edges -> returns <code>True</code>!" },
            ];
        },
    };

    /* ======================================================================
       UNIT 5b: Advanced D&C, Parsing, Mutual, Master Theorem (Widgets 61-68)
       ====================================================================== */

    /* 61. rec-count-inversions */
    VIZ["rec-count-inversions"] = {
        title: "Cross-Boundary Inversion Counting During Merge ([2, 5, 8] + [1, 6])",
        legend: [["lg-act", "right[j] < left[i]"], ["lg-done", "bulk +len(left)-i inversions!"]],
        build() {
            return [
                { stage: stackHTML(cellsHTML([2, 5, 8], {}, { 0: "i=0" }), cellsHTML([1, 6], {}, { 0: "j=0" })), note: "Two sorted halves arrive at merge: <code>left=[2, 5, 8]</code> and <code>right=[1, 6]</code>." },
                { stage: stackHTML(cellsHTML([2, 5, 8], { 0: "is-cmp", 1: "is-cmp", 2: "is-cmp" }, { 0: "i=0" }), cellsHTML([1, 6], { 0: "is-active" }, { 0: "j=0" })), note: "Compare <code>right[0]=1 &lt; left[0]=2</code>. Since left is sorted, <code>1</code> beats ALL <code>3</code> remaining left elements -> <code>+3</code> inversions!" },
                { stage: stackHTML(cellsHTML([2, 5, 8], { 0: "is-done", 1: "is-done", 2: "is-active" }, { 2: "i=2" }), cellsHTML([1, 6], { 0: "is-done", 1: "is-active" }, { 1: "j=1" })), note: "<code>2 &lt; 6</code> and <code>5 &lt; 6</code> emit normally. Now <code>right[1]=6 &lt; left[2]=8</code> -> <code>+1</code> inversion <code>(8, 6)</code>!" },
                { stage: cellsHTML([1, 2, 5, 6, 8], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done", 4: "is-done" }, { 0: "4 inv!" }), note: "<b>Conclusion.</b> Counting <code>len(left) - i</code> in <code>O(1)</code> on each right pick finds all cross-mid inversions in <code>O(N log N)</code> total!" },
            ];
        },
    };

    /* 62. q-count-inversions-compare */
    VIZ["q-count-inversions-compare"] = {
        title: "Counting Inversions in [2, 4, 1, 3, 5]: Merge D&C vs Brute Force",
        legend: [["lg-act", "inversion pair"], ["lg-done", "sorted & counted"]],
        options: [
            { value: "dnc", label: "Merge Sort D&C O(N log N)" },
            { value: "brute", label: "Brute-Force Pairs O(N^2)" },
        ],
        build(opt = "dnc") {
            const arr = [2, 4, 1, 3, 5];
            if (opt === "brute") {
                return [
                    { stage: cellsHTML(arr, {}, { 0: "scan all (i,j)" }), note: "Brute force checks every index pair <code>(i, j)</code> with <code>i &lt; j</code>." },
                    { stage: cellsHTML(arr, { 0: "is-active", 2: "is-active" }, { 0: "i=0", 2: "j=2" }), note: "Pair <code>(2, 1)</code>: <code>2 &gt; 1</code> -> <code>inv = 1</code>." },
                    { stage: cellsHTML(arr, { 1: "is-active", 2: "is-active" }, { 1: "i=1", 2: "j=2" }), note: "Pair <code>(4, 1)</code>: <code>4 &gt; 1</code> -> <code>inv = 2</code>." },
                    { stage: cellsHTML(arr, { 1: "is-done", 3: "is-done" }, { 1: "i=1", 3: "j=3" }), note: "<b>Conclusion.</b> Pair <code>(4, 3)</code> -> <code>inv = 3</code>. Scanning all pairs requires <code>N(N-1)/2 = O(N^2)</code> comparisons." },
                ];
            }
            return [
                { stage: cellsHTML(arr, { 0: "is-cmp", 1: "is-cmp", 2: "is-active", 3: "is-active", 4: "is-active" }, { 1: "mid" }), note: "Divide <code>[2, 4, 1, 3, 5]</code> at <code>mid</code> into two disjoint halves." },
                { stage: stackHTML(rowHTML("Left Half", ["2", "4"]), rowHTML("Right Half", ["1", "3", "5"])), note: "Recursive calls return sorted left <code>[2, 4]</code> (0 inv) and sorted right <code>[1, 3, 5]</code> (0 inv)." },
                { stage: stackHTML(rowHTML("Merge step 1", [{ t: "1 < 2 -> +2 inv: (2,1),(4,1)", c: "is-act" }]), rowHTML("Merged", [{ t: "1", c: "is-done" }])), note: "<code>1 &lt; 2</code> adds <code>len(left) - 0 = 2</code> inversions in <code>O(1)</code>." },
                { stage: stackHTML(rowHTML("Merge step 2", [{ t: "3 < 4 -> +1 inv: (4,3)", c: "is-act" }]), rowHTML("Merged", ["1", "2", "3", "4", "5"].map((x) => ({ t: x, c: "is-done" })))), note: "<b>Conclusion.</b> <code>3 &lt; 4</code> adds <code>+1</code> inversion -> total <code>3</code> inversions in <code>O(N log N)</code>!" },
            ];
        },
    };

    /* 63. rec-recursive-descent */
    VIZ["rec-recursive-descent"] = {
        title: "Recursive Descent Precedence Ladder on '2 + 3 * (4 + 5)'",
        legend: [["lg-act", "active grammar rule"], ["lg-done", "evaluated value"]],
        build() {
            const nodes = {
                e1: { x: 260, y: 26, label: "expr: 2 + ?" },
                t1: { x: 145, y: 88, label: "term: 2" },
                t2: { x: 375, y: 88, label: "term: 3 * ?" },
                f1: { x: 315, y: 152, label: "fac: 3" },
                e2: { x: 435, y: 152, label: "expr(4+5)" },
            };
            const edges = [["e1", "t1"], ["e1", "t2"], ["t2", "f1"], ["t2", "e2"]];
            return [
                { stage: treeSVG(520, 192, nodes, edges, { e1: "n-act", t1: "n-done" }, { "e1>t1": "e-done" }, { t1: "=2" }), note: "<code>parse_expr()</code> parses left term <code>2</code>, sees <code>'+'</code>, delegates RHS to <code>parse_term()</code>." },
                { stage: treeSVG(520, 192, nodes, edges, { e1: "n-cmp", t1: "n-done", t2: "n-act", f1: "n-done", e2: "n-act" }, { "t2>f1": "e-done", "t2>e2": "e-act" }, { f1: "=3", e2: "recursing!" }), note: "<code>parse_term()</code> parses <code>3</code>, sees <code>'*'</code>, then <code>parse_factor()</code> sees <code>'('</code> -> calls <code>parse_expr()</code> recursively!" },
                { stage: treeSVG(520, 192, nodes, edges, { e1: "n-cmp", t1: "n-done", t2: "n-done", f1: "n-done", e2: "n-done" }, { "t2>f1": "e-done", "t2>e2": "e-done" }, { e2: "=9", t2: "3*9=27" }), note: "Inner <code>(4 + 5)</code> returns <code>9</code>; <code>parse_term()</code> multiplies <code>3 * 9 = 27</code> BEFORE outer addition!" },
                { stage: treeSVG(520, 192, nodes, edges, { e1: "n-done", t1: "n-done", t2: "n-done", f1: "n-done", e2: "n-done" }, { "e1>t1": "e-done", "e1>t2": "e-done" }, { e1: "2+27=29" }), note: "<b>Conclusion.</b> Outer <code>parse_expr()</code> computes <code>2 + 27 = 29</code>. Deeper grammar functions automatically enforce higher operator precedence!" },
            ];
        },
    };

    /* 64. q-decode-string-descent */
    VIZ["q-decode-string-descent"] = {
        title: "Single-Cursor Recursive Descent Decoding '3[a2[c]]'",
        legend: [["lg-act", "cursor pos"], ["lg-done", "expanded block"]],
        build() {
            const s = ["3", "[", "a", "2", "[", "c", "]", "]"];
            return [
                { stage: stackHTML(cellsHTML(s, { 0: "is-active", 1: "is-active" }, { 1: "enter [" }), makeStackPanes([{ text: "outer: num=3", cls: "is-act" }], "Decoded", [])), note: "Read <code>num=3</code>, consume <code>'['</code> -> push inner <code>decode_block()</code> frame." },
                { stage: stackHTML(cellsHTML(s, { 2: "is-done", 3: "is-active", 4: "is-active" }, { 4: "enter [" }), makeStackPanes([{ text: "outer: 3 * ?", cls: "is-cmp" }, { text: "lvl1: 'a' + 2 * ?", cls: "is-act" }], "Decoded", ["a"])), note: "Inside lvl1: append <code>'a'</code>, read <code>num=2</code>, consume <code>'['</code> -> push lvl2." },
                { stage: stackHTML(cellsHTML(s, { 5: "is-done", 6: "is-done" }, { 6: "close ]" }), makeStackPanes([{ text: "outer: 3 * ?", cls: "is-cmp" }, { text: "lvl1: 'a' + 'cc'", cls: "is-done" }], "Decoded", ["a", "cc"])), note: "lvl2 reads <code>'c'</code>, hits <code>']'</code>, returns <code>\"c\"</code> -> lvl1 appends <code>\"c\" * 2 = \"cc\"</code> -> <code>\"acc\"</code>!" },
                { stage: stackHTML(cellsHTML(s, { 7: "is-done" }, { 7: "close ]" }), makeStackPanes([{ text: "outer: 'acc' * 3", cls: "is-done" }], "Final Output", [{ text: "accaccacc", cls: "is-done" }])), note: "<b>Conclusion.</b> lvl1 hits <code>']'</code> and returns <code>\"acc\"</code> -> outer repeats 3x -> <code>\"accaccacc\"</code> in one single cursor scan!" },
            ];
        },
    };

    /* 65. rec-mutual-structural */
    VIZ["rec-mutual-structural"] = {
        title: "Structural Recursion Flattening Nested JSON",
        legend: [["lg-act", "dispatching by type"], ["lg-done", "leaf emitted"]],
        build() {
            return [
                { stage: panesHTML([{ title: "Current Dispatch", items: [{ text: "dict -> keys ['user', 'active']", cls: "is-act" }] }, { title: "Flattened Output", items: [] }]), note: "Root is a <code>dict</code>: iterate keys and pass prefix down." },
                { stage: panesHTML([{ title: "Current Dispatch", items: [{ text: "dict 'user' -> 'name': 'Ada' (LEAF)", cls: "is-done" }] }, { title: "Flattened Output", items: [{ text: "user.name = 'Ada'", cls: "is-done" }] }]), note: "Descend into <code>user</code> dict -> primitive leaf <code>'Ada'</code> emitted." },
                { stage: panesHTML([{ title: "Current Dispatch", items: [{ text: "list 'user.tags' -> ['ai', 'math']", cls: "is-act" }] }, { title: "Flattened Output", items: ["user.name = 'Ada'", { text: "user.tags[0] = 'ai'", cls: "is-done" }, { text: "user.tags[1] = 'math'", cls: "is-done" }] }]), note: "Type switches to <code>list</code> -> formats bracket indices <code>[0]</code>, <code>[1]</code>." },
                { stage: panesHTML([{ title: "Current Dispatch", items: [{ text: "primitive 'active': True (LEAF)", cls: "is-done" }] }, { title: "Flattened Output", items: ["user.name = 'Ada'", "user.tags[0] = 'ai'", "user.tags[1] = 'math'", { text: "active = True", cls: "is-done" }] }]), note: "<b>Conclusion.</b> Structural recursion mirrors the JSON schema directly — finite acyclic data guarantees termination automatically!" },
            ];
        },
    };

    /* 66. q-deep-equal-structural */
    VIZ["q-deep-equal-structural"] = {
        title: "Structural deep_equal on {x: [1, {y: 2}]} vs {x: [1, {y: 3}]}",
        legend: [["lg-done", "matched node"], ["lg-out", "mismatch short-circuit"]],
        build() {
            const nodes = {
                r: { x: 260, y: 28, label: "dict {x}" },
                arr: { x: 260, y: 90, label: "list len=2" },
                i0: { x: 165, y: 154, label: "1 == 1" },
                i1: { x: 355, y: 154, label: "{y:2} vs {y:3}" },
            };
            const edges = [["r", "arr"], ["arr", "i0"], ["arr", "i1"]];
            return [
                { stage: treeSVG(520, 192, nodes, edges, {}), note: "Compare two nested JSON objects structurally from root down to primitives." },
                { stage: treeSVG(520, 192, nodes, edges, { r: "n-act" }), note: "Both are dicts with identical key set <code>{'x'}</code> -> recurse on key <code>'x'</code>." },
                { stage: treeSVG(520, 192, nodes, edges, { r: "n-done", arr: "n-act", i0: "n-done" }, { "r>arr": "e-done", "arr>i0": "e-done" }), note: "Both are lists of length 2. Index <code>0</code>: <code>1 == 1</code> matches (True)." },
                { stage: treeSVG(520, 192, nodes, edges, { r: "n-done", arr: "n-out", i0: "n-done", i1: "n-out" }, { "arr>i1": "e-act" }, { i1: "2 != 3 FALSE!" }), note: "<b>Conclusion.</b> Index <code>1</code> recurses into inner dict: <code>2 != 3</code> short-circuits <code>False</code> all the way back to root!" },
            ];
        },
    };

    /* 67. rec-master-theorem */
    VIZ["rec-master-theorem"] = {
        title: "Master Theorem Tug-of-War: Root Work (n^d) vs Leaves (n^(log_b a))",
        legend: [["lg-act", "winner"], ["lg-done", "asymptotic bound"]],
        build() {
            const rows = [
                ["Case 1 (Leaves win)", "d < log_b(a)", "3T(n/2) + O(n)", "O(n^1.585)"],
                ["Case 2 (Tie!)", "d == log_b(a)", "2T(n/2) + O(n)", "O(n log n)"],
                ["Case 3 (Root wins)", "d > log_b(a)", "1T(n/2) + O(n)", "O(n)"],
            ];
            return [
                { stage: dataGridHTML(rows, {}), note: "For <code>T(n) = a*T(n/b) + O(n^d)</code>, compare root work exponent <code>d</code> vs leaf exponent <code>log_b(a)</code>." },
                { stage: dataGridHTML(rows, { "0,0": "is-act", "0,3": "is-done" }), note: "<b>Case 1:</b> Work grows down the tree -> leaves dominate -> <code>O(n^(log_b a))</code>." },
                { stage: dataGridHTML(rows, { "1,0": "is-act", "1,3": "is-done" }), note: "<b>Case 2:</b> Every level does equal work across <code>log n</code> levels -> <code>O(n^d log n)</code>." },
                { stage: dataGridHTML(rows, { "2,0": "is-act", "2,3": "is-done" }), note: "<b>Conclusion.</b> <b>Case 3:</b> Work shrinks geometrically (<code>N + N/2 + N/4...</code>) -> root dominates -> <code>O(n^d)</code>!" },
            ];
        },
    };

    /* 68. q-master-theorem-leaves */
    VIZ["q-master-theorem-leaves"] = {
        title: "Master Theorem Case 1: 4-Way (N^2) vs 3-Way Karatsuba (N^1.585)",
        legend: [["lg-out", "4-way leaves (N^2)"], ["lg-done", "3-way leaves (N^1.585)"]],
        build() {
            return [
                { stage: barsHTML([16, 9], { 0: "is-out", 1: "is-done" }), note: "At <code>N = 4</code>: 4-way = <code>16</code> leaves vs 3-way = <code>9</code> leaves." },
                { stage: barsHTML([64, 27], { 0: "is-out", 1: "is-done" }), note: "At <code>N = 8</code>: 4-way = <code>64</code> leaves vs 3-way = <code>27</code> leaves (2.4x fewer)." },
                { stage: barsHTML([256, 81], { 0: "is-out", 1: "is-done" }), note: "At <code>N = 16</code>: 4-way = <code>256</code> vs 3-way = <code>81</code> (3.2x fewer)." },
                { stage: barsHTML([4096, 729], { 0: "is-out", 1: "is-done" }), note: "<b>Conclusion.</b> At <code>N = 64</code>: <code>4096</code> vs <code>729</code> (5.6x fewer!). Dropping 1 recursive branch shrinks the exponent from <code>2</code> to <code>1.585</code>!" },
            ];
        },
    };

    /* ======================================================================
       UNIT 6: Memoization & Dynamic Programming (Widgets 69-78)
       ====================================================================== */

    /* 69. rec-tree-to-dag-memo */
    VIZ["rec-tree-to-dag-memo"] = {
        title: "Coin Change([1, 3, 4], rem = 6): Pruning Repeated States via Cache",
        legend: [["lg-act", "solving rem"], ["lg-cmp", "cache hit O(1)"], ["lg-done", "cached optimum"]],
        build() {
            const cells = ["0", "1", "2", "3", "4", "5", "6"];
            return [
                { stage: cellsHTML(cells, { 0: "is-done", 6: "is-active" }, { 0: "0", 6: "dfs(6)" }), note: "Solve <code>dfs(6)</code>: tries coins <code>1, 3, 4</code> -> needs <code>dfs(5), dfs(3), dfs(2)</code>." },
                { stage: cellsHTML(["0", "1", "2", "1", "?", "?", "?"], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done" }, { 3: "1 coin" }), note: "Cached base states: <code>memo[0]=0, memo[1]=1, memo[2]=2, memo[3]=1</code>." },
                { stage: cellsHTML(["0", "1", "2", "1", "1", "2", "?"], { 4: "is-done", 5: "is-done", 6: "is-active" }, { 4: "1 coin", 5: "2 coins" }), note: "<code>memo[4]=1</code> (coin 4), <code>memo[5]=2</code> (4+1). When <code>dfs(6)</code> calls <code>dfs(3)</code>, cache hit returns <code>1</code> in <code>O(1)</code>!" },
                { stage: cellsHTML(["0", "1", "2", "1", "1", "2", "2"], { 6: "is-done", 3: "is-cmp" }, { 6: "ans=2 (3+3)" }), note: "<b>Conclusion.</b> <code>dfs(6) = 1 + min(dfs(5)=2, dfs(3)=1, dfs(2)=2) = 2</code> (3+3 beats greedy 4+1+1!). Complexity drops to <code>O(Amount * Coins)</code>." },
            ];
        },
    };

    /* 70. q-house-robber-memo */
    VIZ["q-house-robber-memo"] = {
        title: "House Robber on [2, 7, 9, 3, 1]: Filling memo[i] Right-to-Left",
        legend: [["lg-act", "computing dfs(i)"], ["lg-done", "cached memo[i]"]],
        build() {
            const houses = [2, 7, 9, 3, 1];
            return [
                { stage: stackHTML(cellsHTML(houses, { 0: "is-active" }, { 0: "dfs(0)" }), cellsHTML(["?", "?", "?", "?", "?"], {})), note: "Start <code>dfs(0) = max(2 + dfs(2), dfs(1))</code>. Recurses down to base cases." },
                { stage: stackHTML(cellsHTML(houses, { 3: "is-done", 4: "is-done" }), cellsHTML(["?", "?", "?", "3", "1"], { 3: "is-done", 4: "is-done" })), note: "<code>memo[4] = 1</code>, <code>memo[3] = max(3 + 0, 1) = 3</code>." },
                { stage: stackHTML(cellsHTML(houses, { 2: "is-done" }), cellsHTML(["?", "?", "10", "3", "1"], { 2: "is-done", 3: "is-done", 4: "is-done" })), note: "<code>memo[2] = max(9 + memo[4], memo[3]) = max(10, 3) = 10</code>." },
                { stage: stackHTML(cellsHTML(houses, { 1: "is-done" }), cellsHTML(["?", "10", "10", "3", "1"], { 1: "is-done", 2: "is-done", 3: "is-done", 4: "is-done" })), note: "<code>memo[1] = max(7 + memo[3], memo[2]) = max(10, 10) = 10</code> (both hits O(1)!)." },
                { stage: stackHTML(cellsHTML(houses, { 0: "is-done", 2: "is-done", 4: "is-done" }), cellsHTML(["12", "10", "10", "3", "1"], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done", 4: "is-done" })), note: "<b>Conclusion.</b> <code>memo[0] = max(2 + 10, 10) = 12</code>! Caching turns <code>O(2^N)</code> into <code>O(N)</code>." },
            ];
        },
    };

    /* 71. rec-state-compression */
    VIZ["rec-state-compression"] = {
        title: "Bitmask State Compression: Deriving Worker Index From popcount(mask)",
        legend: [["lg-act", "bit flipped 0->1"], ["lg-done", "assigned task"]],
        build() {
            const rows = [
                ["mask = 000 (0)", "popcount = 0 -> worker 0", "try tasks 0, 1, 2"],
                ["mask = 010 (2)", "popcount = 1 -> worker 1", "task 1 taken (cost 2)"],
                ["mask = 011 (3)", "popcount = 2 -> worker 2", "task 0 taken (cost 6)"],
                ["mask = 111 (7)", "popcount = 3 -> BASE!", "total min cost = 9"],
            ];
            return [
                { stage: dataGridHTML(rows, { "0,0": "is-act", "0,1": "is-act" }), note: "Start <code>mask = 000</code>: <code>bit_count() == 0</code> tells us it is Worker 0's turn automatically!" },
                { stage: dataGridHTML(rows, { "0,0": "is-done", "1,0": "is-act", "1,2": "is-act" }), note: "Assign Worker 0 -> Task 1 (cost 2): set bit 1 -> <code>mask = 010</code>." },
                { stage: dataGridHTML(rows, { "0,0": "is-done", "1,0": "is-done", "2,0": "is-act", "2,2": "is-act" }), note: "Assign Worker 1 -> Task 0 (cost 6): set bit 0 -> <code>mask = 011</code>." },
                { stage: dataGridHTML(rows, { "0,0": "is-done", "1,0": "is-done", "2,0": "is-done", "3,0": "is-done", "3,2": "is-done" }), note: "<b>Conclusion.</b> Assign Worker 2 -> Task 2 (cost 1) -> <code>mask = 111</code> (cost 9). Dropping redundant <code>worker</code> cuts states from <code>N*2^N</code> to <code>2^N</code>!" },
            ];
        },
    };

    /* 72. q-lcs-state-grid */
    VIZ["q-lcs-state-grid"] = {
        title: "LCS Minimal 2-Index State Grid ('abcde' vs 'ace')",
        legend: [["lg-done", "char match (+1 diagonal)"], ["lg-act", "max(down, right)"]],
        build() {
            const g1 = [["", "a", "c", "e"], ["a", "?", "?", "?"], ["b", "?", "?", "?"], ["c", "?", "?", "?"], ["e", "?", "?", "?"]];
            const g2 = [["", "a", "c", "e"], ["a", "?", "?", "?"], ["b", "?", "?", "?"], ["c", "?", "2", "1"], ["e", "1", "1", "1"]];
            const g3 = [["", "a", "c", "e"], ["a", "3", "2", "1"], ["b", "2", "2", "1"], ["c", "2", "2", "1"], ["e", "1", "1", "1"]];
            return [
                { stage: gridHTML(g1, {}), note: "LCS state space has only <code>M x N</code> cells indexed by suffix pointers <code>(i, j)</code>." },
                { stage: gridHTML(g1, { "1,1": "is-act" }), note: "Call <code>dfs(0, 0)</code>: only two indices <code>(i, j)</code> are passed — zero path history!" },
                { stage: gridHTML(g2, { "4,3": "is-done", "3,2": "is-done" }), note: "Matches at <code>'e'=='e'</code> (1) and <code>'c'=='c'</code> (1 + 1 = 2) propagate diagonally upward." },
                { stage: gridHTML(g3, { "1,1": "is-done", "3,2": "is-done", "4,3": "is-done" }), note: "<b>Conclusion.</b> <code>'a'=='a'</code> gives <code>1 + dfs(1,1) = 3</code>! Minimal <code>(i, j)</code> state keeps total work at <code>O(M * N)</code>." },
            ];
        },
    };

    /* 73. rec-knapsack-interval */
    VIZ["rec-knapsack-interval"] = {
        title: "Interval Split Recursion: Matrix Chain [10x30, 30x5, 5x60]",
        legend: [["lg-act", "testing split k"], ["lg-done", "optimal split"]],
        build() {
            return [
                { stage: cellsHTML(["A (10x30)", "B (30x5)", "C (5x60)"], { 0: "is-cmp", 1: "is-cmp", 2: "is-cmp" }), note: "Parenthesize <code>A * B * C</code> by trying every split point <code>k in [l..r-1]</code>." },
                { stage: panesHTML([{ title: "Split k = 0: A * (B * C)", items: [{ text: "B*C = 30*5*60 = 9,000", cls: "is-cmp" }, { text: "A*(BC) = 10*30*60 = 18,000", cls: "is-cmp" }, { text: "Total = 27,000", cls: "is-out" }] }]), note: "Try split <code>k = 0</code>: <code>A * (B * C)</code> costs <code>27,000</code> scalar multiplications." },
                { stage: panesHTML([{ title: "Split k = 1: (A * B) * C", items: [{ text: "A*B = 10*30*5 = 1,500", cls: "is-act" }, { text: "(AB)*C = 10*5*60 = 3,000", cls: "is-act" }, { text: "Total = 4,500 (6x cheaper!)", cls: "is-done" }] }]), note: "Try split <code>k = 1</code>: <code>(A * B) * C</code> costs only <code>4,500</code>!" },
                { stage: panesHTML([{ title: "Optimal Choice for dfs(0, 2)", items: [{ text: "min(27000, 4500) = 4,500", cls: "is-done" }] }]), note: "<b>Conclusion.</b> Interval recursion tries every split <code>k in [l..r-1]</code> and caches <code>(l, r)</code> -> <code>O(N^3)</code> time, <code>O(N^2)</code> space." },
            ];
        },
    };

    /* 74. q-knapsack-01 */
    VIZ["q-knapsack-01"] = {
        title: "0/1 Knapsack dfs(i, cap) on wt=[1,3,4,5], val=[1,4,5,7], W=7",
        legend: [["lg-act", "take vs skip decision"], ["lg-done", "optimal items chosen"]],
        build() {
            const items = ["(w=1,v=1)", "(w=3,v=4)", "(w=4,v=5)", "(w=5,v=7)"];
            return [
                { stage: cellsHTML(items, { 0: "is-active" }, { 0: "cap=7" }), note: "At item 0 <code>(w=1,v=1)</code>: branch Skip <code>dfs(1, 7)</code> vs Take <code>1 + dfs(1, 6)</code>." },
                { stage: cellsHTML(items, { 0: "is-dim", 1: "is-active" }, { 1: "cap=7" }), note: "Inside <code>dfs(1, 7)</code>: Take item 1 (<code>w=3, v=4</code>) -> leaves <code>cap = 4</code>." },
                { stage: cellsHTML(items, { 0: "is-dim", 1: "is-done", 2: "is-done", 3: "is-dim" }, { 1: "+4", 2: "+5" }), note: "At <code>dfs(2, 4)</code>: Take item 2 (<code>w=4, v=5</code>) -> <code>cap = 0</code> -> total value <code>4 + 5 = 9</code>!" },
                { stage: cellsHTML(items, { 1: "is-done", 2: "is-done" }, { 1: "TAKE", 2: "TAKE (9)" }), note: "<b>Conclusion.</b> Optimal value is <code>9</code> (beating greedy item 3's value 7!). Memoizing <code>(i, cap)</code> runs in <code>O(N * W)</code>." },
            ];
        },
    };

    /* 75. rec-minimax-alphabeta */
    VIZ["rec-minimax-alphabeta"] = {
        title: "Zero-Sum Negamax on Stones [1, 5, 2]: diff(l, r) = max(take - diff(rest))",
        legend: [["lg-act", "evaluating range"], ["lg-done", "computed score diff"]],
        build() {
            const arr = [1, 5, 2];
            return [
                { stage: cellsHTML(arr, { 0: "is-active", 2: "is-active" }, { 0: "L=0", 2: "R=2" }), note: "Player 1 faces <code>[1, 5, 2]</code>: either take left <code>1</code> or right <code>2</code>." },
                { stage: cellsHTML(arr, { 0: "is-dim", 1: "is-done", 2: "is-done" }, { 1: "diff=3" }), note: "If P1 takes <code>1</code>, P2 faces <code>[5, 2]</code> -> P2 takes <code>5</code> and wins subgame by <code>5 - 2 = +3</code> -> P1 net = <code>1 - 3 = -2</code>." },
                { stage: cellsHTML(arr, { 0: "is-done", 1: "is-done", 2: "is-dim" }, { 1: "diff=4" }), note: "If P1 takes <code>2</code>, P2 faces <code>[1, 5]</code> -> P2 takes <code>5</code> and wins subgame by <code>5 - 1 = +4</code> -> P1 net = <code>2 - 4 = -2</code>." },
                { stage: cellsHTML(arr, { 0: "is-out", 1: "is-out", 2: "is-out" }, { 1: "best=-2" }), note: "<b>Conclusion.</b> <code>diff(0, 2) = max(-2, -2) = -2 &lt; 0</code> -> Player 1 cannot force a win! Negamax needs zero <code>turn</code> flag." },
            ];
        },
    };

    /* 76. q-minimax-vs-alphabeta */
    VIZ["q-minimax-vs-alphabeta"] = {
        title: "Game Tree [3, 5, 6, 9, 1, 2, 0, -1]: Alpha-Beta Cuts 3 of 8 Leaves!",
        legend: [["lg-done", "evaluated"], ["lg-out", "PRUNED (never visited!)"], ["lg-act", "cutoff"]],
        options: [
            { value: "ab", label: "Alpha-Beta Pruning (5 leaves)" },
            { value: "mm", label: "Plain Minimax (8 leaves)" },
        ],
        build(opt = "ab") {
            const leaves = [3, 5, 6, 9, 1, 2, 0, -1];
            if (opt === "mm") {
                return [
                    { stage: cellsHTML(leaves, {}, { 0: "8 leaves" }), note: "Plain Minimax must inspect every single leaf of the game tree." },
                    { stage: cellsHTML(leaves, { 0: "is-done", 1: "is-done" }, { 1: "max=5" }), note: "First MAX pair <code>[3, 5]</code> returns <code>5</code>." },
                    { stage: cellsHTML(leaves, { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done" }, { 1: "max=5", 3: "max=9" }), note: "Left MIN evaluates ALL 4 left leaves -> <code>min(5, 9) = 5</code>." },
                    { stage: cellsHTML(leaves, { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done", 4: "is-done", 5: "is-done", 6: "is-done", 7: "is-done" }, { 5: "max=2", 6: "max=0" }), note: "<b>Conclusion.</b> Right MIN evaluates ALL 4 remaining leaves -> <code>min(2, 0) = 0</code> -> root <code>max(5, 0) = 5</code> (8/8 leaves visited)." },
                ];
            }
            return [
                { stage: cellsHTML(leaves, {}, { 0: "a=-inf,b=+inf" }), note: "Alpha-Beta starts with <code>alpha = -inf, beta = +inf</code> at root MAX." },
                { stage: cellsHTML(leaves, { 0: "is-done", 1: "is-done" }, { 1: "beta=5" }), note: "Left-left MAX returns <code>5</code> -> Left MIN sets <code>beta = 5</code>." },
                { stage: cellsHTML(leaves, { 0: "is-done", 1: "is-done", 2: "is-active", 3: "is-out" }, { 2: "6>=5!", 3: "PRUNED" }), note: "Leaf <code>6 &gt;= beta(5)</code> -> <b>Beta cutoff!</b> Leaf <code>9</code> is pruned! Root MAX sets <code>alpha = 5</code>." },
                { stage: cellsHTML(leaves, { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-out", 4: "is-done", 5: "is-done", 6: "is-out", 7: "is-out" }, { 5: "2<=5!", 6: "PRUNED", 7: "PRUNED" }), note: "<b>Conclusion.</b> Right MIN gets <code>2 &lt;= alpha(5)</code> -> <b>Alpha cutoff!</b> Prunes <code>[0, -1]</code> completely! Exact same answer <code>5</code> in only 5 leaves." },
            ];
        },
    };

    /* 77. rec-topdown-to-bottomup */
    VIZ["rec-topdown-to-bottomup"] = {
        title: "4-Step Mechanical Translation: Memo -> Table -> O(1) Rolling",
        legend: [["lg-act", "active stage"], ["lg-done", "optimized"]],
        build() {
            const stages = [
                ["1. Memo Recursion", "dfs(k) = dfs(k-1) + dfs(k-2)", "O(N) stack + O(N) cache"],
                ["2. Allocate Table", "dp[0..N], seed dp[0]=dp[1]=1", "Zero recursion stack!"],
                ["3. Reverse Loop", "for k in 2..N: dp[k] = dp[k-1]+dp[k-2]", "O(N) time, O(N) array"],
                ["4. Rolling Vars", "prev2, prev1 = prev1, prev1+prev2", "O(N) time, O(1) space!"],
            ];
            return stages.map((st, i) => ({
                stage: dataGridHTML(stages, { [`${i},0`]: "is-act", [`${i},2`]: i === 3 ? "is-done" : "is-act" }),
                note: i === 3
                    ? "<b>Conclusion.</b> Because <code>dp[k]</code> reads only <code>k-1</code> and <code>k-2</code>, collapsing the array to 2 variables achieves <code>O(1)</code> space!"
                    : `<b>${st[0]}:</b> <code>${esc(st[1])}</code> (${esc(st[2])}).`,
            }));
        },
    };

    /* 78. q-edit-distance-bridge */
    VIZ["q-edit-distance-bridge"] = {
        title: "Edit Distance ('horse' -> 'ros'): Rolling Row DP Translation",
        legend: [["lg-done", "base / solved row"], ["lg-act", "cur_row reads next_row only"]],
        build() {
            const r1 = [["", "r", "o", "s", "$"], ["e", "3", "2", "1", "1"], ["$", "3", "2", "1", "0"]];
            const r2 = [["", "r", "o", "s", "$"], ["s", "2", "2", "1", "2"], ["e", "3", "2", "1", "1"]];
            const r3 = [["", "r", "o", "s", "$"], ["h", "3", "4", "4", "5"], ["o", "3", "3", "3", "4"]];
            return [
                { stage: gridHTML([["", "r", "o", "s", "$"], ["$", "3", "2", "1", "0"]], { "1,1": "is-done", "1,2": "is-done", "1,3": "is-done", "1,4": "is-done" }), note: "Step 1: Initialize bottom base row <code>next_row = [3, 2, 1, 0]</code> matching base case <code>i == m</code>." },
                { stage: gridHTML(r1, { "2,1": "is-done", "2,2": "is-done", "2,3": "is-done", "2,4": "is-done", "1,3": "is-act" }), note: "Step 2: Compute row <code>'e'</code> right-to-left reading only <code>next_row</code>." },
                { stage: gridHTML(r2, { "1,3": "is-done", "1,1": "is-act" }), note: "Roll row <code>'e'</code> into <code>next_row</code> and compute row <code>'s'</code> (<code>'s'=='s'</code> copies diagonal <code>1</code>)." },
                { stage: gridHTML(r3, { "1,1": "is-done" }), note: "<b>Conclusion.</b> Top-left cell <code>dp[0][0] = 3</code>! Keeping only two 1D rows slashes space from <code>O(M*N)</code> to <code>O(N)</code> with zero call stack." },
            ];
        },
    };

    /* ======================================================================
       UNIT 7: Runtime Internals, TCO, CPS & Iteration (Widgets 79-88)
       ====================================================================== */

    /* 79. rec-tail-call-reuse */
    VIZ["rec-tail-call-reuse"] = {
        title: "Stack Frame Anatomy: Non-Tail Growth vs TCO In-Place Reuse",
        legend: [["lg-out", "growing stack O(N)"], ["lg-done", "single reused frame O(1)"]],
        options: [
            { value: "tco", label: "Tail Call Reuse (TCO: O(1) stack)" },
            { value: "nontail", label: "Non-Tail Recursion (O(N) stack)" },
        ],
        build(opt = "tco") {
            if (opt === "nontail") {
                return [
                    { stage: makeStackPanes([{ text: "f(3): 3 * ?", cls: "is-act" }], "Stack Depth", ["1 frame"]), note: "<code>return 3 * f(2)</code> must stay alive for the pending multiplication." },
                    { stage: makeStackPanes([{ text: "f(3): 3 * ?", cls: "is-out" }, { text: "f(2): 2 * ?", cls: "is-act" }], "Stack Depth", ["2 frames"]), note: "<code>f(2)</code> also waits for <code>2 * f(1)</code> -> stack grows to 2 frames." },
                    { stage: makeStackPanes([{ text: "f(3): 3 * ?", cls: "is-out" }, { text: "f(2): 2 * ?", cls: "is-out" }, { text: "f(1) -> 1", cls: "is-done" }], "Stack Depth", [{ text: "3 frames (peak!)", cls: "is-out" }]), note: "Peak depth 3 reached at base case before unwinding begins." },
                    { stage: makeStackPanes([{ text: "f(3) -> 6", cls: "is-done" }], "Stack Depth", [{ text: "O(N) peak", cls: "is-out" }]), note: "<b>Conclusion.</b> Pending post-work forces all <code>N</code> frames to remain allocated simultaneously." },
                ];
            }
            return [
                { stage: makeStackPanes([{ text: "Call f_tail(3, acc=1)", cls: "is-cmp" }], "Stack Depth", [{ text: "1 frame", cls: "is-done" }]), note: "Allocate ONE single frame for <code>(n=3, acc=1)</code>." },
                { stage: makeStackPanes([{ text: "FRAME 0: (n=3, acc=1)", cls: "is-act" }], "Stack Depth", [{ text: "1 frame", cls: "is-done" }]), note: "Tail call <code>return f(2, 3)</code> has zero pending work -> compiler emits JMP overwriting Frame 0!" },
                { stage: makeStackPanes([{ text: "FRAME 0: (n=2, acc=3)", cls: "is-act" }], "Stack Depth", [{ text: "STILL 1 frame!", cls: "is-done" }]), note: "Overwrite in place: <code>(n=2, acc=3)</code> -> next tail jump <code>(n=1, acc=6)</code>." },
                { stage: makeStackPanes([{ text: "FRAME 0: (n=1, acc=6) -> 6", cls: "is-done" }], "Stack Depth", [{ text: "O(1) stack!", cls: "is-done" }]), note: "<b>Conclusion.</b> TCO keeps depth at 1 frame (in Scheme/Erlang/Kotlin/C -O2). Remember: Python & V8 do NOT do TCO automatically!" },
            ];
        },
    };

    /* 80. q-tail-fib-to-loop */
    VIZ["q-tail-fib-to-loop"] = {
        title: "Tail Fibonacci (n=5, a=0, b=1) -> Exact O(1) While Loop",
        legend: [["lg-act", "updating (n, a, b)"], ["lg-done", "returned a"]],
        build() {
            const steps = [
                [5, 0, 1],
                [4, 1, 1],
                [3, 1, 2],
                [2, 2, 3],
                [1, 3, 5],
                [0, 5, 8],
            ];
            return steps.map(([n, a, b], i) => ({
                stage: cellsHTML([`n=${n}`, `a=${a}`, `b=${b}`], { 0: i === 5 ? "is-done" : "is-active", 1: i === 5 ? "is-done" : "is-cmp" }, { 1: i === 5 ? "RETURN 5" : "F(k)" }),
                note: i === 5
                    ? "<b>Conclusion.</b> <code>n == 0</code> returns <code>a = 5</code>! Tail form translates 1-to-1 into <code>while n &gt; 0: n, a, b = n-1, b, a+b</code> (<code>O(1)</code> space everywhere)."
                    : `Step ${i + 1}: reassign <code>(n, a, b) = (${n - 1}, ${b}, ${a + b})</code> in tail position.`,
            }));
        },
    };

    /* 81. rec-trampoline-cps */
    VIZ["rec-trampoline-cps"] = {
        title: "Trampoline Driver Bouncing Thunks at Constant Depth = 1",
        legend: [["lg-act", "active thunk bounce"], ["lg-done", "stack depth stays O(1)"]],
        build() {
            return [
                { stage: makeStackPanes([{ text: "trampoline(sum_t, 5000)", cls: "is-act" }], "Depth", [{ text: "1", cls: "is-done" }]), note: "Start trampoline driver loop at stack depth 1." },
                { stage: makeStackPanes([{ text: "trampoline()", cls: "is-cmp" }, { text: "sum_t(5000, 0) -> thunk", cls: "is-act" }], "Depth", [{ text: "2 (constant!)", cls: "is-done" }]), note: "<code>sum_t(5000, 0)</code> returns a lambda thunk immediately and POPS off the call stack!" },
                { stage: makeStackPanes([{ text: "trampoline() calls thunk()", cls: "is-cmp" }, { text: "sum_t(4999, 5000) -> thunk", cls: "is-act" }], "Depth", [{ text: "2 (constant!)", cls: "is-done" }]), note: "Loop invokes the thunk -> depth briefly hits 2, returns next thunk, and drops back to 1." },
                { stage: makeStackPanes([{ text: "trampoline() -> 12502500", cls: "is-done" }], "Depth", [{ text: "0 RecursionErrors!", cls: "is-done" }]), note: "<b>Conclusion.</b> Trampolines run 5,000+ steps past Python's 1,000-frame ceiling safely at <code>O(1)</code> call-stack depth!" },
            ];
        },
    };

    /* 82. q-trampoline-mutual */
    VIZ["q-trampoline-mutual"] = {
        title: "Trampolined Mutual Recursion: even_step <-> odd_step",
        legend: [["lg-act", "active thunk"], ["lg-done", "final boolean"]],
        build() {
            const nodes = {
                driver: { x: 20, y: 55, w: 120, h: 48, label: "trampoline()" },
                ev: { x: 205, y: 20, w: 130, h: 46, label: "even_step(n)" },
                od: { x: 205, y: 95, w: 130, h: 46, label: "odd_step(n)" },
                res: { x: 390, y: 55, w: 110, h: 48, label: "True / False" },
            };
            const edges = [{ a: "driver", b: "ev", id: "de" }, { a: "driver", b: "od", id: "do" }, { a: "ev", b: "res", id: "er" }];
            return [
                { stage: scene(520, 160, nodes, edges, { n: { driver: "n-act" }, sub: { driver: "while callable(res)" } }), note: "Trampoline driver prepares to bounce mutually recursive thunks at constant stack depth." },
                { stage: scene(520, 160, nodes, edges, { n: { driver: "n-cmp", ev: "n-act" }, e: { de: "e-act" }, sub: { ev: "n=5000 -> ()=>odd(4999)" } }), note: "Driver calls <code>even_step(5000)</code> -> returns thunk for <code>odd_step(4999)</code> and pops." },
                { stage: scene(520, 160, nodes, edges, { n: { driver: "n-cmp", od: "n-act" }, e: { do: "e-act" }, sub: { od: "n=4999 -> ()=>even(4998)" } }), note: "Driver calls <code>odd_step(4999)</code> -> returns thunk for <code>even_step(4998)</code> and pops." },
                { stage: scene(520, 160, nodes, edges, { n: { driver: "n-done", ev: "n-done", res: "n-done" }, e: { de: "e-done", er: "e-done" }, sub: { ev: "n=0!", res: "True" } }), note: "<b>Conclusion.</b> After 5,000 bounces at stack depth 2, <code>even_step(0)</code> returns non-callable <code>True</code> and halts!" },
            ];
        },
    };

    /* 83. rec-explicit-stack-convert */
    VIZ["rec-explicit-stack-convert"] = {
        title: "Universal (node, expanded) Heap Stack for Iterative Post-Order",
        legend: [["lg-act", "expanding (node, False)"], ["lg-done", "emitting (node, True)"]],
        build() {
            return [
                { stage: makeStackPanes([{ text: "(4, False)", cls: "is-act" }], "Post-Order Output", []), note: "Pop <code>(4, False)</code>: push in REVERSE of (L, R, Node) -> <code>(4,T), (6,F), (2,F)</code>." },
                { stage: makeStackPanes([{ text: "(4, True)", cls: "is-cmp" }, { text: "(6, False)", cls: "is-cmp" }, { text: "(2, False)", cls: "is-act" }], "Post-Order Output", []), note: "Pop <code>(2, False)</code>: push <code>(2,T), (3,F), (1,F)</code>." },
                { stage: makeStackPanes([{ text: "(4, True)", cls: "is-cmp" }, { text: "(6, False)", cls: "is-cmp" }, { text: "(2, True)", cls: "is-done" }], "Post-Order Output", ["1", "3", { text: "2", cls: "is-done" }]), note: "Leaves <code>1</code>, <code>3</code> emit, then <code>(2, True)</code> pops -> emits <code>2</code>!" },
                { stage: makeStackPanes([], "Post-Order Output", ["1", "3", "2", "6", "4"].map((x) => ({ text: x, cls: "is-done" }))), note: "<b>Conclusion.</b> Finally <code>6</code> and <code>(4, True)</code> emit -> <code>[1, 3, 2, 6, 4]</code> with zero recursion calls!" },
            ];
        },
    };

    /* 84. q-inorder-explicit-stack */
    VIZ["q-inorder-explicit-stack"] = {
        title: "Iterative In-Order on [4, 2, 6, 1, 3]: Left-Spine vs Phase Stack",
        legend: [["lg-act", "top of explicit stack"], ["lg-done", "emitted value"]],
        options: [
            { value: "phase", label: "(node, expanded) Phase Stack" },
            { value: "spine", label: "Left-Spine Pointer Stack" },
        ],
        build(opt = "phase") {
            if (opt === "spine") {
                return [
                    { stage: makeStackPanes([{ text: "cur = Node 4", cls: "is-act" }], "In-Order Output", []), note: "Start at root <code>4</code> with empty heap stack." },
                    { stage: makeStackPanes([{ text: "Node 4" }, { text: "Node 2" }, { text: "Node 1", cls: "is-act" }], "In-Order Output", []), note: "Drive <code>cur</code> down left spine pushing <code>4, 2, 1</code>." },
                    { stage: makeStackPanes([{ text: "Node 4" }, { text: "Node 2", cls: "is-act" }], "In-Order Output", [{ text: "1", cls: "is-done" }]), note: "Pop <code>1</code> (emit), then pop <code>2</code> (emit) and move <code>cur = 2.right (3)</code>." },
                    { stage: makeStackPanes([], "In-Order Output", ["1", "2", "3", "4", "6"].map((x) => ({ text: x, cls: "is-done" }))), note: "<b>Conclusion.</b> Emit <code>3</code>, pop <code>4</code>, visit right <code>6</code> -> sorted <code>[1, 2, 3, 4, 6]</code> in <code>O(H)</code> heap stack!" },
                ];
            }
            return [
                { stage: makeStackPanes([{ text: "(4, False)", cls: "is-act" }], "In-Order Output", []), note: "Push initial root frame <code>(4, False)</code> onto explicit heap stack." },
                { stage: makeStackPanes([{ text: "(6, F)" }, { text: "(4, T)" }, { text: "(2, F)", cls: "is-act" }], "In-Order Output", []), note: "Expand <code>4</code> in reverse of (L, Node, R): push <code>(6,F), (4,T), (2,F)</code>." },
                { stage: makeStackPanes([{ text: "(6, F)" }, { text: "(4, T)" }, { text: "(3, F)" }, { text: "(2, T)" }, { text: "(1, F)", cls: "is-act" }], "In-Order Output", []), note: "Expand <code>2</code>: push <code>(3,F), (2,T), (1,F)</code>." },
                { stage: makeStackPanes([], "In-Order Output", ["1", "2", "3", "4", "6"].map((x) => ({ text: x, cls: "is-done" }))), note: "<b>Conclusion.</b> Popping <code>(node, True)</code> frames emits <code>[1, 2, 3, 4, 6]</code> cleanly using the exact same template as Pre/Post-order!" },
            ];
        },
    };

    /* 85. rec-stack-anatomy */
    VIZ["rec-stack-anatomy"] = {
        title: "Runtime Stack Ceilings & Frame Memory Budget",
        legend: [["lg-out", "low limit (watch out!)"], ["lg-done", "generous / heap-backed"]],
        build() {
            const rows = [
                ["Python (CPython)", "1,000 frames", "~250-400 B/frame", "RecursionError (SIGSEGV if raised too far!)"],
                ["Node.js / V8", "~10,000 frames", "~1 MB total stack", "RangeError (depends on local var count)"],
                ["JVM / Java", "~7,000 frames", "-Xss512k..1m", "StackOverflowError"],
                ["Explicit Heap Stack", "Millions", "GBs of Heap RAM", "Safe for N = 100,000+ linear chains!"],
            ];
            return [
                { stage: dataGridHTML(rows, {}), note: "Every runtime enforces a strict call-stack ceiling before throwing stack overflow." },
                { stage: dataGridHTML(rows, { "0,1": "is-act", "0,3": "is-act" }), note: "<b>Python:</b> default 1,000-frame ceiling trips easily on skewed linked lists or grids." },
                { stage: dataGridHTML(rows, { "1,1": "is-act", "2,1": "is-act" }), note: "<b>V8 & JVM:</b> ~7k–10k frames; still vulnerable to `N = 100,000` skewed inputs." },
                { stage: dataGridHTML(rows, { "3,0": "is-done", "3,1": "is-done", "3,3": "is-done" }), note: "<b>Conclusion.</b> Keep recursion for bounded depths (`O(log N)` D&C, trees/backtracking); use heap stacks or bottom-up loops for unbounded linear chains!" },
            ];
        },
    };

    /* 86. q-linear-vs-log-stack */
    VIZ["q-linear-vs-log-stack"] = {
        title: "Summing 5,000 Numbers: Linear 5,000 Frames (Crash) vs Halving 13 Frames (Safe!)",
        legend: [["lg-out", "5,000 frames -> RecursionError"], ["lg-done", "13 frames -> O(log N) safe"]],
        build() {
            return [
                { stage: cellsHTML(["N=5000", "Linear: 5000", "Halving: 13"], { 1: "is-out", 2: "is-done" }), note: "Compare peak stack depth when recursively summing 5,000 integers in Python." },
                { stage: panesHTML([{ title: "Linear sum(arr, i + 1)", items: [{ text: "Depth = 5,000 frames", cls: "is-out" }, { text: "Exceeds Python limit (1,000) -> CRASH!", cls: "is-out" }] }, { title: "Halving sum_dnc(lo, mid) + (mid+1, hi)", items: [{ text: "Depth = ceil(log2(5000)) = 13 frames!", cls: "is-done" }, { text: "Total work = 2N - 1 = O(N)", cls: "is-done" }] }]), note: "Linear shrinking uses 5,000 simultaneous frames and crashes Python immediately." },
                { stage: barsHTML([5000, 13], { 0: "is-out", 1: "is-done" }), note: "Visual contrast: <code>5,000</code> live frames vs just <code>13</code> live frames for the exact same <code>O(N)</code> sum!" },
                { stage: panesHTML([{ title: "Scale to N = 1,000,000,000", items: [{ text: "Linear stack: 1,000,000,000 frames (impossible)", cls: "is-out" }, { text: "Balanced D&C stack: ONLY 30 frames!", cls: "is-done" }] }]), note: "<b>Conclusion.</b> Balanced splitting keeps call-stack depth logarithmic (<code>O(log N)</code>), making stack overflow virtually impossible." },
            ];
        },
    };

    /* 87. rec-fold-unfold-gen */
    VIZ["rec-fold-unfold-gen"] = {
        title: "Duality of Functional Recursion: Fold (Collapse) vs Unfold (Generate)",
        legend: [["lg-act", "combining / expanding"], ["lg-done", "result"]],
        build() {
            return [
                { stage: panesHTML([{ title: "Fold (Tear Down)", items: ["Structure -> Value"] }, { title: "Unfold (Build Up)", items: ["Seed -> Lazy Structure"] }]), note: "Almost all structural recursion splits cleanly into two dual higher-order patterns: Fold and Unfold." },
                { stage: stackHTML(rowHTML("FOLD Input", ["1", "2", "3", "4"]), rowHTML("Step", [{ t: "((0 + 1) + 2) + 3 + 4", c: "is-act" }]), rowHTML("Output", [{ t: "10 (single value)", c: "is-done" }])), note: "<b>Fold (Catamorphism):</b> Tears down a recursive structure into one summary value (<code>reduce</code>)." },
                { stage: stackHTML(rowHTML("UNFOLD Seed", [{ t: "n = 4", c: "is-act" }]), rowHTML("Step", [{ t: "emit n, next = n - 1", c: "is-act" }]), rowHTML("Lazy Stream", ["4", "3", "2", "1"].map((x) => ({ t: x, c: "is-done" })))), note: "<b>Unfold (Anamorphism):</b> Expands a single seed lazily into a stream/structure (<code>yield / yield from</code>)." },
                { stage: panesHTML([{ title: "Anonymous Z-Combinator", items: [{ text: "Z(f) passes self to self -> zero named recursion!", cls: "is-done" }, { text: "fact_anon(5) = 120", cls: "is-done" }] }]), note: "<b>Conclusion.</b> Folds, unfolds, and fixed-point combinators capture the essence of recursion as composable higher-order functions." },
            ];
        },
    };

    /* 88. q-lazy-flatten-gen */
    VIZ["q-lazy-flatten-gen"] = {
        title: "Lazy yield-from Generator Stopping After First 3 Leaves",
        legend: [["lg-done", "yielded to caller"], ["lg-idle", "NEVER visited (saved work!)"]],
        build() {
            const leaves = ["1", "2", "3", "4", "5", "6"];
            return [
                { stage: cellsHTML(leaves, {}, { 0: "gen ready" }), note: "Create lazy generator <code>gen = flatten_gen([1, [2, [3, 4], 5], [6]])</code> — zero work done yet!" },
                { stage: cellsHTML(leaves, { 0: "is-done" }, { 0: "next() #1" }), note: "Caller asks <code>next(gen)</code> #1: yields <code>1</code> and freezes generator frame!" },
                { stage: cellsHTML(leaves, { 0: "is-done", 1: "is-done" }, { 1: "next() #2" }), note: "Caller asks <code>next(gen)</code> #2: descends into <code>[2, ...]</code>, yields <code>2</code> and freezes." },
                { stage: cellsHTML(leaves, { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-dim", 4: "is-dim", 5: "is-dim" }, { 2: "next() #3", 4: "unvisited!" }), note: "<b>Conclusion.</b> Caller stops after 3 items (<code>[1, 2, 3]</code>). Subtrees containing <code>4, 5, 6</code> are NEVER even entered!" },
            ];
        },
    };

    /* ======================================================================
       UNIT 8: Visual Mental Model Gallery (Widget 89)
       ====================================================================== */

    /* 89. rec-mental-model-gallery */
    VIZ["rec-mental-model-gallery"] = {
        title: "Visual Mental Model Picker: Match Problem Family -> Diagram",
        legend: [["lg-act", "problem cue"], ["lg-done", "exact diagram to draw"]],
        build() {
            const rows = [
                ["Linear / Pre vs Post", "Call Stack Boxes", "See push/pop order & stack depth"],
                ["Linked List / Tree", "Box Reduction (TD vs BU)", "Isolate node + trusted child answer"],
                ["Divide & Conquer", "Split-and-Merge Diamond", "Master Theorem & cross-mid combine"],
                ["Backtracking / CSP", "Decision Tree (Edges=Choices)", "Choose -> Explore -> Unchoose + prune"],
                ["Counting / Opt DP", "Recursion Tree -> Memo DAG", "Circle duplicates & compress state"],
            ];
            return rows.map((r, i) => ({
                stage: dataGridHTML(rows, { [`${i},0`]: "is-act", [`${i},1`]: "is-done" }),
                note: i === rows.length - 1
                    ? "<b>Conclusion.</b> Draw 2-3 levels of the matching mental model BEFORE typing code — it reveals base cases, parameters, and complexity immediately!"
                    : `<b>${r[0]}</b> -&gt; draw <b>${r[1]}</b>: ${r[2]}.`,
            }));
        },
    };
});
