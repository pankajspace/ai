/* ==========================================================================
   TechToday - Recursion Course Interactive Animations (188 widgets)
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

    const pillTreeSVG = (W, H, nodes, edges, nStates = {}, eStates = {}, subs = {}, defW = 86, defH = 32) => {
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
            const w = n.w || defW;
            const h = n.h || defH;
            const dark = st !== "n-idle" ? " n-label-dark" : "";
            const sub = subs[id] ?? n.sub ?? "";
            s += `<rect x="${n.x - w / 2}" y="${n.y - h / 2}" width="${w}" height="${h}" rx="${Math.min(12, h / 2)}" class="${st}" stroke-width="2"/>`;
            s += `<text x="${n.x}" y="${n.y}" class="n-label${dark}" style="font-size:11.5px">${esc(n.label)}</text>`;
            if (sub) {
                const sw = Math.max(26, sub.length * 6.4 + 10);
                const sy = n.y + h / 2 + 13;
                s += `<rect x="${n.x - sw / 2}" y="${sy - 9.5}" width="${sw}" height="14" rx="4" fill="#0d1116" opacity="0.92"/>`;
                s += `<text x="${n.x}" y="${sy}" class="n-sub">${esc(sub)}</text>`;
            }
        });
        return svgHTML(W, H, s);
    };

    const memoTreeSVG = (W, H, nodes, edges, nStates = {}, eStates = {}, subs = {}, prunedNodes = new Set(), prunedEdges = new Set(), hitNodes = new Set(), r = 18) => {
        const F = 'font-family="ui-monospace,SFMono-Regular,Consolas,monospace"';
        let s = "";
        edges.forEach(([a, b, key]) => {
            const k = key || `${a}>${b}`;
            const A = nodes[a], B = nodes[b];
            if (prunedEdges.has(k)) {
                const isCut = hitNodes.has(a);
                s += `<line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke="${isCut ? "#f7768e" : "#525d6b"}" stroke-width="1.6" stroke-dasharray="4 4" opacity="${isCut ? "0.65" : "0.45"}"/>`;
                if (isCut) {
                    const mx = A.x + (B.x - A.x) * 0.62;
                    const my = A.y + (B.y - A.y) * 0.62;
                    s += `<circle cx="${mx}" cy="${my}" r="6.5" fill="#0d1116" stroke="#f7768e" stroke-width="1.3"/>`;
                    s += `<text x="${mx}" y="${my + 3}" fill="#f7768e" ${F} font-size="8.5" font-weight="700" text-anchor="middle">✕</text>`;
                }
                return;
            }
            const st = eStates[k] || "e-idle";
            if (st === "hide") return;
            s += edgeHTML(A.x, A.y, B.x, B.y, st);
        });
        Object.entries(nodes).forEach(([id, n]) => {
            if (prunedNodes.has(id)) {
                s += `<circle cx="${n.x}" cy="${n.y}" r="${r}" fill="rgba(148,160,173,0.06)" stroke="#6d7986" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.65"/>`;
                s += `<line x1="${n.x - 11}" y1="${n.y + 11}" x2="${n.x + 11}" y2="${n.y - 11}" stroke="#f7768e" stroke-width="1.2" opacity="0.45"/>`;
                s += `<text x="${n.x}" y="${n.y}" fill="#7f8c9a" ${F} font-size="10.5" text-anchor="middle" dominant-baseline="central" opacity="0.78">${esc(n.label)}</text>`;
                if (subs[id]) {
                    s += `<text x="${n.x}" y="${n.y + r + 12}" fill="#7f8c9a" ${F} font-size="9" font-weight="700" text-anchor="middle" opacity="0.85">${esc(subs[id])}</text>`;
                }
                return;
            }
            const st = nStates[id] || "n-idle";
            if (st === "hide") return;
            const nr = n.r || r;
            const dark = st !== "n-idle" ? " n-label-dark" : "";
            const isHit = hitNodes.has(id);
            if (isHit) {
                s += `<circle cx="${n.x}" cy="${n.y}" r="${nr + 4}" fill="none" stroke="#c586c0" stroke-width="1.8" stroke-dasharray="3 2"/>`;
            }
            s += `<circle cx="${n.x}" cy="${n.y}" r="${nr}" class="${st}" stroke-width="2"/>`;
            s += `<text x="${n.x}" y="${n.y}" class="n-label${dark}" style="font-size:11px">${esc(n.label)}</text>`;
            const sub = subs[id] ?? n.sub ?? "";
            if (sub) {
                const sw = Math.max(28, sub.length * 6.2 + 8);
                const sy = n.y + nr + 12;
                s += `<rect x="${n.x - sw / 2}" y="${sy - 9}" width="${sw}" height="13" rx="4" fill="#0d1116" opacity="0.92"/>`;
                s += `<text x="${n.x}" y="${sy}" class="n-sub" style="fill:${isHit ? "#c586c0" : ""}">${esc(sub)}</text>`;
            }
        });
        // Inline legend badge in bottom-right empty space
        s += `<rect x="196" y="${H - 28}" width="334" height="22" rx="6" fill="#0d1116" stroke="#3a4554" stroke-width="1.2"/>`;
        s += `<circle cx="212" cy="${H - 17}" r="6" fill="none" stroke="#c586c0" stroke-width="1.5" stroke-dasharray="2 2"/>`;
        s += `<text x="223" y="${H - 14}" fill="#c586c0" ${F} font-size="9.5" font-weight="700">⚡ cache hit</text>`;
        s += `<circle cx="316" cy="${H - 17}" r="6" fill="rgba(148,160,173,0.08)" stroke="#6d7986" stroke-width="1.3" stroke-dasharray="3 2"/>`;
        s += `<line x1="312" y1="${H - 13}" x2="320" y2="${H - 21}" stroke="#f7768e" stroke-width="1.2"/>`;
        s += `<text x="328" y="${H - 14}" fill="#94a0ad" ${F} font-size="9.5" font-weight="700">pruned / skipped (not computed)</text>`;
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
        title: "Leap of Faith: 1-Layer Black-Box Trust on array_sum([4, 2, 7, 1])",
        legend: [["lg-act", "your 1-layer job"], ["lg-cmp", "sealed black box (trust!)"], ["lg-done", "final answer"]],
        build() {
            const nodes = {
                inp: { x: 160, y: 12, w: 220, h: 42, label: "Input: [4, 2, 7, 1] (i = 0)" },
                peel: { x: 24, y: 84, w: 185, h: 46, label: "Peel current: arr[0] = 4" },
                box: { x: 270, y: 84, w: 245, h: 46, label: "BLACK BOX: array_sum(i = 1)" },
                ans: { x: 150, y: 158, w: 240, h: 44, label: "Bridge: 4 + 10 = 14" },
            };
            const edges = [
                { a: "inp", b: "peel", id: "ip" },
                { a: "inp", b: "box", id: "ib" },
                { a: "peel", b: "ans", id: "pa" },
                { a: "box", b: "ans", id: "ba" },
            ];
            return [
                { stage: scene(540, 216, nodes, edges, { n: { inp: "n-act", peel: "hide", box: "hide", ans: "hide" } }), note: "<b>Step 1 (Contract):</b> <code>array_sum(arr, i)</code> promises to return the sum of <code>arr[i:]</code>, with empty suffix <code>-&gt; 0</code>." },
                { stage: scene(540, 216, nodes, edges, { n: { inp: "n-idle", peel: "n-act", box: "n-cmp", ans: "hide" }, e: { ip: "e-act", ib: "e-act" }, sub: { peel: "only look at arr[0]", box: "strictly smaller suffix [2, 7, 1]" } }), note: "<b>Step 2 (Black-Box Trust):</b> Peel <code>arr[0] = 4</code> and hand the strictly smaller suffix <code>i = 1</code> to the black box — do NOT unroll <code>i = 2, 3...</code>!" },
                { stage: scene(540, 216, nodes, edges, { n: { inp: "n-idle", peel: "n-act", box: "n-cmp", ans: "hide" }, e: { ip: "e-idle", ib: "e-idle" }, sub: { peel: "4", box: "TRUSTED RETURN -> 10" } }), note: "<b>Read the promised output:</b> Trust that <code>array_sum(arr, 1)</code> returns <code>2 + 7 + 1 = 10</code> without peeking inside." },
                { stage: scene(540, 216, nodes, edges, { n: { inp: "n-idle", peel: "n-done", box: "n-done", ans: "n-done" }, e: { pa: "e-done", ba: "e-done" }, sub: { peel: "4", box: "10", ans: "returns 14!" } }), note: "<b>Conclusion.</b> <b>Step 3 (1-Layer Bridge):</b> Combine <code>arr[0] + rest_sum = 4 + 10 = 14</code>. Your brain only ever holds 1 layer!" },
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
                    stage: treeSVG(520, 180, { r: { x: 260, y: 28, label: "f(4)" }, a: { x: 160, y: 88, label: "f(3)" }, b: { x: 360, y: 88, label: "f(2)" }, c: { x: 110, y: 148, label: "f(2)" }, d: { x: 210, y: 148, label: "f(1)" } }, [["r", "a"], ["r", "b"], ["a", "c"], ["a", "d"]], { r: "n-act", b: "n-cmp", c: "n-cmp" }, { "r>a": "e-act", "r>b": "e-act" }),
                    note: "<b>Lens 2 — Recursion Tree:</b> Nodes are subproblems. Draw this to count Time/Space complexity and spot duplicate nodes (<code>f(2)</code> appears twice -> Memoize!).",
                },
                {
                    name: "3. Decision Tree",
                    stage: treeSVG(520, 180, { r: { x: 260, y: 28, label: '""' }, a: { x: 160, y: 88, label: '"0"' }, b: { x: 360, y: 88, label: '"1"' }, c: { x: 110, y: 148, label: '"00"' }, d: { x: 210, y: 148, label: '"01"' } }, [["r", "a"], ["r", "b"], ["a", "c"], ["a", "d"]], { r: "n-idle", a: "n-act", c: "n-done", d: "n-done" }, { "r>a": "e-act", "a>c": "e-done", "a>d": "e-done" }),
                    note: "<b>Lens 3 — Decision Tree:</b> Edges are choices (<code>pick/skip</code>, <code>0/1</code>). Draw this for Backtracking, Subsets, Permutations, and Combinations.",
                },
                {
                    name: "4. Box Reduction",
                    stage: scene(560, 144, { h: { x: 24, y: 46, w: 112, h: 52, label: "head (1)" }, t: { x: 176, y: 46, w: 196, h: 52, label: "tail (N-1) [trust!]" }, out: { x: 416, y: 46, w: 120, h: 52, label: "Combine" } }, [{ a: "h", b: "out", id: "e1", off: -28 }, { a: "t", b: "out", id: "e2" }], { n: { h: "n-act", t: "n-cmp", out: "n-done" }, e: { e1: "e-act", e2: "e-done" } }),
                    note: "<b>Conclusion.</b> <b>Lens 4 — Box Reduction:</b> Peel 1 element and trust the N-1 black box. Draw this to design clean Linked List, Tree, and Induction recurrences!",
                },
            ];
            return lenses.map((l) => ({ stage: l.stage, note: l.note }));
        },
    };

    /* Helper: Backtracking (Choose -> Explore -> Unchoose) 8-node tree animation for Q6 ("abc") & Q7 ([1,2,3]) */
    const buildBacktrackingTreeFrames = (cfg) => {
        const { items, fmtNode, fmtPath, kind, codeLines } = cfg;
        const [a, b, c] = items;
        const nodes = {
            r:   { x: 310, y: 26,  label: fmtNode([]) },
            na:  { x: 145, y: 92,  label: fmtNode([a]) },
            nb:  { x: 345, y: 92,  label: fmtNode([b]) },
            nc:  { x: 505, y: 92,  label: fmtNode([c]) },
            nab: { x: 85,  y: 158, label: fmtNode([a, b]) },
            nac: { x: 215, y: 158, label: fmtNode([a, c]) },
            nbc: { x: 345, y: 158, label: fmtNode([b, c]) },
            nabc:{ x: 85,  y: 222, label: fmtNode([a, b, c]) },
        };
        const edges = [
            ["r", "na"], ["r", "nb"], ["r", "nc"],
            ["na", "nab"], ["na", "nac"],
            ["nb", "nbc"],
            ["nab", "nabc"],
        ];
        const subs = {
            nc: `+${c} / pop`,
            nac: `+${c} / pop`,
            nbc: `+${c} / pop`,
            nabc: `+${c} / pop`,
        };
        const pane = (pathArr, action, actionCls, res) => panesHTML([
            {
                title: "Mutable path & Action",
                items: [
                    { text: `path = ${fmtPath(pathArr)}`, cls: "is-act" },
                    { text: action, cls: actionCls },
                ],
            },
            {
                title: `Collected (${res.length}/8)`,
                empty: "[]",
                items: res.map((x, i) => ({ text: x, cls: i === res.length - 1 ? "is-act" : "is-done" })),
            },
        ]);

        const frames = [];
        const doneN = {};
        const doneE = {};
        const res = [];

        const push = (actId, pathN, pathE, pathArr, action, actionCls, marks, note) => {
            const ns = { ...doneN };
            pathN.forEach((id) => { ns[id] = "n-cmp"; });
            if (actId) ns[actId] = "n-act";
            const es = { ...doneE };
            pathE.forEach((k) => { es[k] = "e-act"; });
            frames.push({
                stage: stackHTML(
                    codeHTML(codeLines, marks),
                    treeSVG(620, 256, nodes, edges, ns, es, subs, 19),
                    pane(pathArr, action, actionCls, res)
                ),
                note,
            });
        };

        // 1. Root "" / []
        res.push(fmtNode([]));
        doneN.r = "n-done";
        push("r", [], [], [], `RECORD ${fmtNode([])}`, "is-done", { 1: "is-cmp" },
            `<b>Enter <code>dfs(0)</code>:</b> Snapshot current <code>path = ${fmtPath([])}</code> immediately → collected #1 <code>${fmtNode([])}</code>. Every node in a backtracking tree is a valid answer!`);

        // 2. Choose a -> [a]
        res.push(fmtNode([a]));
        doneN.na = "n-done"; doneE["r>na"] = "e-done";
        push("na", ["r"], ["r>na"], [a], `CHOOSE: path.push(${a})`, "is-act", { 3: "is-act", 4: "is-act", 1: "is-cmp" },
            `<b>Choose <code>${a}</code> (i = 0):</b> <code>path.push(${a})</code> → <code>path = ${fmtPath([a])}</code>, record #2 <code>${fmtNode([a])}</code>, then explore <code>dfs(1)</code>.`);

        // 3. Choose b -> [a, b]
        res.push(fmtNode([a, b]));
        doneN.nab = "n-done"; doneE["na>nab"] = "e-done";
        push("nab", ["r", "na"], ["r>na", "na>nab"], [a, b], `CHOOSE: path.push(${b})`, "is-act", { 3: "is-act", 4: "is-act", 1: "is-cmp" },
            `<b>Choose <code>${b}</code> (i = 1):</b> <code>path.push(${b})</code> → <code>path = ${fmtPath([a, b])}</code>, record #3 <code>${fmtNode([a, b])}</code>, explore <code>dfs(2)</code>.`);

        // 4. Choose c -> [a, b, c]
        res.push(fmtNode([a, b, c]));
        doneN.nabc = "n-done"; doneE["nab>nabc"] = "e-done";
        push("nabc", ["r", "na", "nab"], ["r>na", "na>nab", "nab>nabc"], [a, b, c], `CHOOSE: path.push(${c})`, "is-act", { 3: "is-act", 4: "is-act", 1: "is-cmp" },
            `<b>Choose <code>${c}</code> (i = 2):</b> <code>path.push(${c})</code> → <code>path = ${fmtPath([a, b, c])}</code>, record #4 <code>${fmtNode([a, b, c])}</code>! Loop ends at <code>start = 3</code>.`);

        // 5. Unchoose c & b -> back to [a], then choose c -> [a, c]
        push("na", ["r"], ["r>na"], [a], `UNCHOOSE: path.pop() (${c}, ${b})`, "is-out", { 5: "is-out" },
            `<b>Backtrack (Unchoose):</b> <code>path.pop()</code> removes <code>${c}</code>, then <code>path.pop()</code> removes <code>${b}</code> → <code>path</code> is cleanly restored to <code>${fmtPath([a])}</code>!`);

        res.push(fmtNode([a, c]));
        doneN.nac = "n-done"; doneE["na>nac"] = "e-done";
        push("nac", ["r", "na"], ["r>na", "na>nac"], [a, c], `CHOOSE: path.push(${c})`, "is-act", { 3: "is-act", 4: "is-act", 1: "is-cmp" },
            `<b>Choose <code>${c}</code> (i = 2):</b> From <code>${fmtPath([a])}</code>, <code>path.push(${c})</code> → record #5 <code>${fmtNode([a, c])}</code>, then <code>path.pop()</code> for <code>${c}</code> and <code>${a}</code>.`);

        // 6. Unchoose back to root, choose b -> [b]
        res.push(fmtNode([b]));
        doneN.nb = "n-done"; doneE["r>nb"] = "e-done";
        push("nb", ["r"], ["r>nb"], [b], `pop ${a} → path.push(${b})`, "is-act", { 5: "is-out", 3: "is-act", 1: "is-cmp" },
            `<b>Back at root <code>${fmtPath([])}</code>:</b> Loop advances to <code>i = 1</code>, <code>path.push(${b})</code> → record #6 <code>${fmtNode([b])}</code>, explore <code>dfs(2)</code>.`);

        // 7. Choose c -> [b, c]
        res.push(fmtNode([b, c]));
        doneN.nbc = "n-done"; doneE["nb>nbc"] = "e-done";
        push("nbc", ["r", "nb"], ["r>nb", "nb>nbc"], [b, c], `CHOOSE: path.push(${c})`, "is-act", { 3: "is-act", 4: "is-act", 1: "is-cmp" },
            `<b>Choose <code>${c}</code> (i = 2):</b> <code>path.push(${c})</code> → record #7 <code>${fmtNode([b, c])}</code>, then <code>path.pop()</code> back to root.`);

        // 8. Choose c -> [c] & final conclusion
        res.push(fmtNode([c]));
        doneN.nc = "n-done"; doneE["r>nc"] = "e-done";
        push(null, [], [], [], `DONE (8/8) — restored`, "is-done", { 1: "is-cmp", 5: "is-cmp" },
            `<b>Conclusion.</b> Choose <code>${c}</code> → record #8 <code>${fmtNode([c])}</code>, then <code>path.pop()</code>! One shared mutable <code>path</code> generated all <code>2³ = 8</code> ${kind.toLowerCase()} in <code>O(N)</code> stack space without slicing copies.`);
        return frames;
    };

    /* 11. q-subsequences-decision-tree (Q6: "abc" -> I/O Decision Tree vs Backtracking) */
    VIZ["q-subsequences-decision-tree"] = {
        title: 'Subsequences of "abc" (8 Results): I/O Decision Tree vs Backtracking',
        legend: [["lg-act", "active node / choose"], ["lg-cmp", "active path"], ["lg-done", "collected"], ["lg-out", "unchoose (pop)"]],
        options: [
            { value: "io", label: "1. Input / Output Decision Tree (Exclude vs Include)" },
            { value: "bt", label: "2. Backtracking (Choose -> Explore -> Unchoose)" },
        ],
        build(opt = "io") {
            if (opt === "bt") {
                return buildBacktrackingTreeFrames({
                    items: ["a", "b", "c"],
                    fmtNode: (arr) => `"${arr.join("")}"`,
                    fmtPath: (arr) => `[${arr.map((x) => `'${x}'`).join(", ")}]`,
                    kind: "Subsequences",
                    codeLines: [
                        'function dfs(start, path, res) { // s = "abc"',
                        '  res.push(path.join(""));       // record node',
                        "  for (let i = start; i < s.length; i++) {",
                        "    path.push(s[i]);             // 1. Choose",
                        "    dfs(i + 1, path, res);       // 2. Explore",
                        "    path.pop();                  // 3. Unchoose",
                        "  }",
                        "}",
                    ],
                });
            }
            const ioSrc = [
                'function solve(inp, out, res) { // s = "abc"',
                "  if (inp.length === 0) { res.push(out); return; }",
                "  solve(inp.slice(1), out, res);          // exclude",
                "  solve(inp.slice(1), out + inp[0], res); // include",
                "}",
            ];
            const nodes = {
                r:   { x: 310, y: 24,  label: '""' },
                n0:  { x: 155, y: 80,  label: '""' },
                n1:  { x: 465, y: 80,  label: '"a"' },
                n00: { x: 80,  y: 140, label: '""' },
                n01: { x: 230, y: 140, label: '"b"' },
                n10: { x: 390, y: 140, label: '"a"' },
                n11: { x: 540, y: 140, label: '"ab"' },
                l0:  { x: 42,  y: 204, label: '""' },
                l1:  { x: 118, y: 204, label: '"c"' },
                l2:  { x: 194, y: 204, label: '"b"' },
                l3:  { x: 270, y: 204, label: '"bc"' },
                l4:  { x: 350, y: 204, label: '"a"' },
                l5:  { x: 426, y: 204, label: '"ac"' },
                l6:  { x: 502, y: 204, label: '"ab"' },
                l7:  { x: 578, y: 204, label: '"abc"' },
            };
            const edges = [
                ["r", "n0"], ["r", "n1"],
                ["n0", "n00"], ["n0", "n01"],
                ["n1", "n10"], ["n1", "n11"],
                ["n00", "l0"], ["n00", "l1"],
                ["n01", "l2"], ["n01", "l3"],
                ["n10", "l4"], ["n10", "l5"],
                ["n11", "l6"], ["n11", "l7"],
            ];
            const subs = { r: "a?", n0: "skip a", n1: "+a", n00: "skip b", n01: "+b", n10: "skip b", n11: "+b" };
            const pane = (inp, out, res) => panesHTML([
                { title: "Active Call (inp, out)", items: [{ text: `inp = "${inp}"`, cls: inp ? "is-act" : "is-done" }, { text: `out = "${out}"`, cls: inp ? "is-cmp" : "is-done" }] },
                { title: "Collected Leaves", empty: "[]", items: res.map((x, i) => ({ text: `"${x}"`, cls: i === res.length - 1 ? "is-act" : "is-done" })) },
            ]);
            const frames = [];
            const doneN = {};
            const doneE = {};
            const res = [];

            const pushFrame = (actId, pathN, pathE, inp, out, marks, note) => {
                const ns = { ...doneN };
                pathN.forEach((id) => { ns[id] = "n-cmp"; });
                if (actId) ns[actId] = "n-act";
                const es = { ...doneE };
                pathE.forEach((k) => { es[k] = "e-act"; });
                frames.push({
                    stage: stackHTML(
                        codeHTML(ioSrc, marks),
                        treeSVG(620, 240, nodes, edges, ns, es, subs, 17),
                        pane(inp, out, res)
                    ),
                    note,
                });
            };

            pushFrame("r", [], [], "abc", "", { 0: "is-act" }, 'Root <code>solve("abc", "")</code>: left edge <b>excludes</b> <code>inp[0]</code>, right edge <b>includes</b> <code>inp[0]</code> → <code>2³ = 8</code> leaves!');
            pushFrame("n0", ["r"], ["r>n0"], "bc", "", { 2: "is-act" }, 'Branch 1 (Exclude <code>\'a\'</code>): move left to <code>solve("bc", "")</code>.');
            pushFrame("n00", ["r", "n0"], ["r>n0", "n0>n00"], "c", "", { 2: "is-act" }, 'Exclude <code>\'b\'</code>: move left to <code>solve("c", "")</code>.');

            const leaves = [
                { id: "l0", p: ["r", "n0", "n00"], e: ["r>n0", "n0>n00", "n00>l0"], val: "", m: { 2: "is-act", 1: "is-cmp" }, desc: 'Exclude <code>\'c\'</code> → leaf #1 <code>""</code>!' },
                { id: "l1", p: ["r", "n0", "n00"], e: ["r>n0", "n0>n00", "n00>l1"], val: "c", m: { 3: "is-act", 1: "is-cmp" }, desc: 'Include <code>\'c\'</code> → leaf #2 <code>"c"</code>! Subtree <code>("c","")</code> done.' },
                { id: "l2", p: ["r", "n0", "n01"], e: ["r>n0", "n0>n01", "n01>l2"], val: "b", m: { 2: "is-act", 1: "is-cmp" }, desc: 'Include <code>\'b\'</code> then exclude <code>\'c\'</code> → leaf #3 <code>"b"</code>!' },
                { id: "l3", p: ["r", "n0", "n01"], e: ["r>n0", "n0>n01", "n01>l3"], val: "bc", m: { 3: "is-act", 1: "is-cmp" }, desc: 'Include <code>\'b\'</code> and <code>\'c\'</code> → leaf #4 <code>"bc"</code>! Entire left half (without <code>\'a\'</code>) complete.' },
                { id: "l4", p: ["r", "n1", "n10"], e: ["r>n1", "n1>n10", "n10>l4"], val: "a", m: { 2: "is-act", 1: "is-cmp" }, desc: 'Right half (Include <code>\'a\'</code>): exclude <code>\'b\'</code>, exclude <code>\'c\'</code> → leaf #5 <code>"a"</code>!' },
                { id: "l5", p: ["r", "n1", "n10"], e: ["r>n1", "n1>n10", "n10>l5"], val: "ac", m: { 3: "is-act", 1: "is-cmp" }, desc: 'Include <code>\'a\'</code>, exclude <code>\'b\'</code>, include <code>\'c\'</code> → leaf #6 <code>"ac"</code>!' },
                { id: "l6", p: ["r", "n1", "n11"], e: ["r>n1", "n1>n11", "n11>l6"], val: "ab", m: { 2: "is-act", 1: "is-cmp" }, desc: 'Include <code>\'a\'</code> and <code>\'b\'</code>, exclude <code>\'c\'</code> → leaf #7 <code>"ab"</code>!' },
                { id: "l7", p: ["r", "n1", "n11"], e: ["r>n1", "n1>n11", "n11>l7"], val: "abc", m: { 1: "is-cmp" }, desc: '<b>Conclusion.</b> Include <code>\'a\'</code>, <code>\'b\'</code>, and <code>\'c\'</code> → leaf #8 <code>"abc"</code>! Every root-to-leaf path in this Decision Tree encodes one of the <code>2³ = 8</code> subsequences.' },
            ];
            leaves.forEach((lf, idx) => {
                res.push(lf.val);
                doneN[lf.id] = "n-done";
                doneE[lf.e[lf.e.length - 1]] = "e-done";
                if (idx === 1) { doneN.n00 = "n-done"; doneE["n0>n00"] = "e-done"; }
                if (idx === 3) { doneN.n01 = "n-done"; doneN.n0 = "n-done"; doneE["n0>n01"] = "e-done"; doneE["r>n0"] = "e-done"; }
                if (idx === 5) { doneN.n10 = "n-done"; doneE["n1>n10"] = "e-done"; }
                if (idx === 7) { doneN.n11 = "n-done"; doneN.n1 = "n-done"; doneN.r = "n-done"; doneE["n1>n11"] = "e-done"; doneE["r>n1"] = "e-done"; }
                pushFrame(idx === 7 ? null : lf.id, idx === 7 ? [] : lf.p, idx === 7 ? [] : lf.e, "", lf.val, lf.m, lf.desc);
            });
            return frames;
        },
    };

    /* 11b. q-subsets-decision-tree (Q7: [1, 2, 3] -> I/O Decision Tree vs Backtracking) */
    VIZ["q-subsets-decision-tree"] = {
        title: "Subsets of [1, 2, 3] (8 Results): I/O Decision Tree vs Backtracking",
        legend: [["lg-act", "active node / choose"], ["lg-cmp", "active path"], ["lg-done", "collected"], ["lg-out", "unchoose (pop)"]],
        options: [
            { value: "io", label: "1. Input / Output Decision Tree (Exclude vs Include)" },
            { value: "bt", label: "2. Backtracking (Choose -> Explore -> Unchoose)" },
        ],
        build(opt = "io") {
            if (opt === "bt") {
                return buildBacktrackingTreeFrames({
                    items: ["1", "2", "3"],
                    fmtNode: (arr) => `[${arr.join(",")}]`,
                    fmtPath: (arr) => `[${arr.join(", ")}]`,
                    kind: "Subsets",
                    codeLines: [
                        "function dfs(start, path, res) { // nums = [1,2,3]",
                        "  res.push([...path]);           // snapshot node",
                        "  for (let i = start; i < nums.length; i++) {",
                        "    path.push(nums[i]);          // 1. Choose",
                        "    dfs(i + 1, path, res);       // 2. Explore",
                        "    path.pop();                  // 3. Unchoose",
                        "  }",
                        "}",
                    ],
                });
            }
            const ioSrc = [
                "function solve(inp, out, res) { // nums = [1,2,3]",
                "  if (inp.length === 0) { res.push(out); return; }",
                "  solve(inp.slice(1), out, res);              // exclude",
                "  solve(inp.slice(1), [...out, inp[0]], res); // include",
                "}",
            ];
            const nodes = {
                r:   { x: 310, y: 24,  label: "[]" },
                n0:  { x: 155, y: 80,  label: "[]" },
                n1:  { x: 465, y: 80,  label: "[1]" },
                n00: { x: 80,  y: 140, label: "[]" },
                n01: { x: 230, y: 140, label: "[2]" },
                n10: { x: 390, y: 140, label: "[1]" },
                n11: { x: 540, y: 140, label: "[1,2]" },
                l0:  { x: 42,  y: 204, label: "[]" },
                l1:  { x: 118, y: 204, label: "[3]" },
                l2:  { x: 194, y: 204, label: "[2]" },
                l3:  { x: 270, y: 204, label: "[2,3]" },
                l4:  { x: 350, y: 204, label: "[1]" },
                l5:  { x: 426, y: 204, label: "[1,3]" },
                l6:  { x: 502, y: 204, label: "[1,2]" },
                l7:  { x: 578, y: 204, label: "[1,2,3]" },
            };
            const edges = [
                ["r", "n0"], ["r", "n1"],
                ["n0", "n00"], ["n0", "n01"],
                ["n1", "n10"], ["n1", "n11"],
                ["n00", "l0"], ["n00", "l1"],
                ["n01", "l2"], ["n01", "l3"],
                ["n10", "l4"], ["n10", "l5"],
                ["n11", "l6"], ["n11", "l7"],
            ];
            const subs = { r: "1?", n0: "skip 1", n1: "+1", n00: "skip 2", n01: "+2", n10: "skip 2", n11: "+2" };
            const pane = (inp, out, res) => panesHTML([
                { title: "Active Call (inp, out)", items: [{ text: `inp = [${inp}]`, cls: inp ? "is-act" : "is-done" }, { text: `out = ${out}`, cls: inp ? "is-cmp" : "is-done" }] },
                { title: "Recorded Subsets", empty: "[]", items: res.map((x, i) => ({ text: x, cls: i === res.length - 1 ? "is-act" : "is-done" })) },
            ]);
            const frames = [];
            const doneN = {};
            const doneE = {};
            const res = [];

            const pushFrame = (actId, pathN, pathE, inp, out, marks, note) => {
                const ns = { ...doneN };
                pathN.forEach((id) => { ns[id] = "n-cmp"; });
                if (actId) ns[actId] = "n-act";
                const es = { ...doneE };
                pathE.forEach((k) => { es[k] = "e-act"; });
                frames.push({
                    stage: stackHTML(
                        codeHTML(ioSrc, marks),
                        treeSVG(620, 240, nodes, edges, ns, es, subs, 17),
                        pane(inp, out, res)
                    ),
                    note,
                });
            };

            pushFrame("r", [], [], "1,2,3", "[]", { 0: "is-act" }, "Root <code>solve([1,2,3], [])</code>: left branch <b>excludes</b> <code>inp[0]</code>, right branch <b>includes</b> <code>inp[0]</code>.");
            pushFrame("n0", ["r"], ["r>n0"], "2,3", "[]", { 2: "is-act" }, "Exclude <code>1</code> → <code>solve([2,3], [])</code>.");
            pushFrame("n00", ["r", "n0"], ["r>n0", "n0>n00"], "3", "[]", { 2: "is-act" }, "Exclude <code>2</code> → <code>solve([3], [])</code>.");

            const leaves = [
                { id: "l0", p: ["r", "n0", "n00"], e: ["r>n0", "n0>n00", "n00>l0"], val: "[]", m: { 2: "is-act", 1: "is-cmp" }, desc: "Exclude <code>3</code> → leaf #1 <code>[]</code>!" },
                { id: "l1", p: ["r", "n0", "n00"], e: ["r>n0", "n0>n00", "n00>l1"], val: "[3]", m: { 3: "is-act", 1: "is-cmp" }, desc: "Include <code>3</code> → leaf #2 <code>[3]</code>!" },
                { id: "l2", p: ["r", "n0", "n01"], e: ["r>n0", "n0>n01", "n01>l2"], val: "[2]", m: { 2: "is-act", 1: "is-cmp" }, desc: "Include <code>2</code>, exclude <code>3</code> → leaf #3 <code>[2]</code>!" },
                { id: "l3", p: ["r", "n0", "n01"], e: ["r>n0", "n0>n01", "n01>l3"], val: "[2,3]", m: { 3: "is-act", 1: "is-cmp" }, desc: "Include <code>2</code> and <code>3</code> → leaf #4 <code>[2,3]</code>! Left half (without <code>1</code>) done." },
                { id: "l4", p: ["r", "n1", "n10"], e: ["r>n1", "n1>n10", "n10>l4"], val: "[1]", m: { 2: "is-act", 1: "is-cmp" }, desc: "Right half (Include <code>1</code>): exclude <code>2</code>, exclude <code>3</code> → leaf #5 <code>[1]</code>!" },
                { id: "l5", p: ["r", "n1", "n10"], e: ["r>n1", "n1>n10", "n10>l5"], val: "[1,3]", m: { 3: "is-act", 1: "is-cmp" }, desc: "Include <code>1</code>, exclude <code>2</code>, include <code>3</code> → leaf #6 <code>[1,3]</code>!" },
                { id: "l6", p: ["r", "n1", "n11"], e: ["r>n1", "n1>n11", "n11>l6"], val: "[1,2]", m: { 2: "is-act", 1: "is-cmp" }, desc: "Include <code>1</code> and <code>2</code>, exclude <code>3</code> → leaf #7 <code>[1,2]</code>!" },
                { id: "l7", p: ["r", "n1", "n11"], e: ["r>n1", "n1>n11", "n11>l7"], val: "[1,2,3]", m: { 1: "is-cmp" }, desc: "<b>Conclusion.</b> Include <code>1, 2, 3</code> → leaf #8 <code>[1,2,3]</code>! All <code>2³ = 8</code> subsets appear cleanly as the 8 leaves of this binary Decision Tree." },
            ];
            leaves.forEach((lf, idx) => {
                res.push(lf.val);
                doneN[lf.id] = "n-done";
                doneE[lf.e[lf.e.length - 1]] = "e-done";
                if (idx === 1) { doneN.n00 = "n-done"; doneE["n0>n00"] = "e-done"; }
                if (idx === 3) { doneN.n01 = "n-done"; doneN.n0 = "n-done"; doneE["n0>n01"] = "e-done"; doneE["r>n0"] = "e-done"; }
                if (idx === 5) { doneN.n10 = "n-done"; doneE["n1>n10"] = "e-done"; }
                if (idx === 7) { doneN.n11 = "n-done"; doneN.n1 = "n-done"; doneN.r = "n-done"; doneE["n1>n11"] = "e-done"; doneE["r>n1"] = "e-done"; }
                pushFrame(idx === 7 ? null : lf.id, idx === 7 ? [] : lf.p, idx === 7 ? [] : lf.e, "", lf.val, lf.m, lf.desc);
            });
            return frames;
        },
    };

    /* 12. q-climb-stairs (Q4: n = 5 -> 8 ways, Pure 15 calls vs Memoized 9 calls) */
    VIZ["q-climb-stairs"] = {
        title: "Climbing Stairs (n = 5 -> 8 Ways): Pure Tree (15 Calls) vs Memoized (9 Calls)",
        legend: [["lg-act", "computing"], ["lg-cmp", "cache hit / ancestor"], ["lg-done", "solved"], ["lg-out", "duplicate recomputation"]],
        options: [
            { value: "pure", label: "1. Pure Tree O(2^N) — 15 Calls" },
            { value: "memo", label: "2. Memoized Cache O(N) — 9 Calls" },
        ],
        build(opt = "pure") {
            if (opt === "memo") {
                const memoSrc = [
                    "function climbMemo(n, memo = {}) {",
                    "  if (n <= 1) return 1;",
                    "  if (n in memo) return memo[n]; // O(1) cache hit",
                    "  memo[n] = climbMemo(n - 1, memo) + climbMemo(n - 2, memo);",
                    "  return memo[n];",
                    "}",
                ];
                const nodes = {
                    n5:  { x: 270, y: 22,  label: "w(5)" },
                    n4:  { x: 150, y: 68,  label: "w(4)" },
                    n3r: { x: 395, y: 68,  label: "w(3)" },
                    n3l: { x: 88,  y: 118, label: "w(3)" },
                    n2a: { x: 220, y: 118, label: "w(2)" },
                    n2r: { x: 342, y: 118, label: "w(2)" },
                    n1r: { x: 452, y: 118, label: "w(1)" },
                    n2l: { x: 48,  y: 170, label: "w(2)" },
                    n1a: { x: 124, y: 170, label: "w(1)" },
                    n1c: { x: 188, y: 170, label: "w(1)" },
                    n0c: { x: 252, y: 170, label: "w(0)" },
                    n1d: { x: 312, y: 170, label: "w(1)" },
                    n0d: { x: 374, y: 170, label: "w(0)" },
                    n1b: { x: 26,  y: 220, label: "w(1)" },
                    n0b: { x: 74,  y: 220, label: "w(0)" },
                };
                const edges = [
                    ["n5", "n4"], ["n5", "n3r"],
                    ["n4", "n3l"], ["n4", "n2a"],
                    ["n3r", "n2r"], ["n3r", "n1r"],
                    ["n3l", "n2l"], ["n3l", "n1a"],
                    ["n2a", "n1c"], ["n2a", "n0c"],
                    ["n2r", "n1d"], ["n2r", "n0d"],
                    ["n2l", "n1b"], ["n2l", "n0b"],
                ];
                const prunedNodes = new Set(["n1c", "n0c", "n2r", "n1r", "n1d", "n0d"]);
                const prunedEdges = new Set(["n2a>n1c", "n2a>n0c", "n3r>n2r", "n3r>n1r", "n2r>n1d", "n2r>n0d"]);
                const mTree = (nSt, eSt = {}, subs = {}, hits = []) =>
                    memoTreeSVG(540, 252, nodes, edges, nSt, eSt, subs, prunedNodes, prunedEdges, new Set(hits));
                const memoPane = (entries, hitKey) => panesHTML([
                    {
                        title: "memo Cache (O(1) lookup)",
                        empty: "{}",
                        items: entries.map(([k, v]) => ({ text: `memo[${k}] = ${v}`, cls: k === hitKey ? "is-act" : "is-done" })),
                    },
                ]);
                return [
                    { stage: stackHTML(codeHTML(memoSrc, { 0: "is-act" }), mTree({ n5: "n-act" }), memoPane([])), note: "Start <code>climbMemo(5)</code> with empty <code>memo = {}</code>. Dashed crossed-out nodes on the right show the <b>6 calls memoization will skip</b>!" },
                    { stage: stackHTML(codeHTML(memoSrc, { 3: "is-act" }), mTree({ n5: "n-cmp", n4: "n-cmp", n3l: "n-cmp", n2l: "n-act" }, { "n5>n4": "e-act", "n4>n3l": "e-act", "n3l>n2l": "e-act" }), memoPane([])), note: "Left spine descends all the way down: <code>w(5) → w(4) → w(3) → w(2)</code>." },
                    { stage: stackHTML(codeHTML(memoSrc, { 1: "is-cmp", 3: "is-act", 4: "is-cmp" }), mTree({ n5: "n-cmp", n4: "n-cmp", n3l: "n-cmp", n2l: "n-done", n1b: "n-done", n0b: "n-done" }, { "n2l>n1b": "e-done", "n2l>n0b": "e-done" }, { n2l: "=2" }), memoPane([[2, 2]], 2)), note: "<code>w(2) = w(1) + w(0) = 1 + 1 = 2</code> → store <code>memo[2] = 2</code>!" },
                    { stage: stackHTML(codeHTML(memoSrc, { 3: "is-act", 4: "is-cmp" }), mTree({ n5: "n-cmp", n4: "n-cmp", n3l: "n-done", n2l: "n-done", n1a: "n-done", n1b: "n-done", n0b: "n-done" }, { "n3l>n2l": "e-done", "n3l>n1a": "e-done" }, { n3l: "=3", n2l: "=2" }), memoPane([[2, 2], [3, 3]], 3)), note: "<code>w(3) = w(2) + w(1) = 2 + 1 = 3</code> → store <code>memo[3] = 3</code>!" },
                    { stage: stackHTML(codeHTML(memoSrc, { 2: "is-cmp", 3: "is-act" }), mTree({ n5: "n-cmp", n4: "n-done", n3l: "n-done", n2a: "n-cmp", n2l: "n-done", n1a: "n-done", n1b: "n-done", n0b: "n-done" }, { "n4>n3l": "e-done", "n4>n2a": "e-act" }, { n4: "=5", n3l: "=3", n2a: "⚡ HIT=2", n1c: "skipped", n0c: "skipped" }, ["n2a"]), memoPane([[2, 2], [3, 3], [4, 5]], 2)), note: "<b>CACHE HIT #1!</b> <code>w(2)</code> returns <code>memo[2] = 2</code> in <code>O(1)</code> — its 2 dashed children (<code>w(1)</code>, <code>w(0)</code>) are <b>pruned (✕) and never calculated</b>! <code>w(4) = 3 + 2 = 5</code>." },
                    { stage: stackHTML(codeHTML(memoSrc, { 2: "is-cmp" }), mTree({ n5: "n-act", n4: "n-done", n3r: "n-cmp", n3l: "n-done", n2a: "n-done", n2l: "n-done", n1a: "n-done", n1b: "n-done", n0b: "n-done" }, { "n5>n4": "e-done", "n5>n3r": "e-act" }, { n4: "=5", n2a: "⚡ HIT=2", n3r: "⚡ HIT=3", n2r: "skipped", n1r: "skipped" }, ["n2a", "n3r"]), memoPane([[2, 2], [3, 3], [4, 5]], 3)), note: "<b>CACHE HIT #2!</b> <code>w(3)</code> returns <code>memo[3] = 3</code> in <code>O(1)</code> — all 4 dashed nodes underneath it are <b>pruned (✕) and never calculated</b>!" },
                    { stage: stackHTML(codeHTML(memoSrc, { 4: "is-cmp" }), mTree({ n5: "n-done", n4: "n-done", n3r: "n-done", n3l: "n-done", n2a: "n-done", n2l: "n-done", n1a: "n-done", n1b: "n-done", n0b: "n-done" }, { "n5>n4": "e-done", "n5>n3r": "e-done" }, { n5: "=8", n4: "=5", n2a: "⚡ HIT=2", n3r: "⚡ HIT=3" }, ["n2a", "n3r"]), memoPane([[2, 2], [3, 3], [4, 5], [5, 8]], 5)), note: "<b>Conclusion.</b> <code>w(5) = 5 + 3 = 8</code> in just <b>9 computed calls</b> (2 ⚡ cache hits, 6 dashed nodes pruned/skipped) → <code>O(N)</code> time and <code>O(N)</code> space!" },
                ];
            }

            // Pure Tree for n = 5 (full 15-node unpruned tree!)
            const pureSrc = [
                "function climbPure(n) {",
                "  if (n <= 1) return 1;",
                "  return climbPure(n - 1) + climbPure(n - 2);",
                "}",
            ];
            const nodes = {
                n5: { x: 260, y: 20, label: "w(5)" },
                n4: { x: 145, y: 64, label: "w(4)" },
                n3r: { x: 385, y: 64, label: "w(3)" },
                n3l: { x: 85, y: 112, label: "w(3)" },
                n2a: { x: 215, y: 112, label: "w(2)" },
                n2r: { x: 335, y: 112, label: "w(2)" },
                n1r: { x: 440, y: 112, label: "w(1)" },
                n2l: { x: 48, y: 162, label: "w(2)" },
                n1a: { x: 122, y: 162, label: "w(1)" },
                n1c: { x: 185, y: 162, label: "w(1)" },
                n0c: { x: 245, y: 162, label: "w(0)" },
                n1d: { x: 305, y: 162, label: "w(1)" },
                n0d: { x: 365, y: 162, label: "w(0)" },
                n1b: { x: 26, y: 210, label: "w(1)" },
                n0b: { x: 74, y: 210, label: "w(0)" },
            };
            const edges = [
                ["n5", "n4"], ["n5", "n3r"],
                ["n4", "n3l"], ["n4", "n2a"],
                ["n3r", "n2r"], ["n3r", "n1r"],
                ["n3l", "n2l"], ["n3l", "n1a"],
                ["n2a", "n1c"], ["n2a", "n0c"],
                ["n2r", "n1d"], ["n2r", "n0d"],
                ["n2l", "n1b"], ["n2l", "n0b"],
            ];
            const statPane = (calls, dups) => panesHTML([
                {
                    title: "Pure Recursion Stats (No Cache)",
                    items: [
                        { text: `Total calls: ${calls} / 15`, cls: "is-act" },
                        { text: `Wasted duplicate calls: ${dups}`, cls: dups > 0 ? "is-out" : "is-cmp" },
                    ],
                },
            ]);
            return [
                { stage: stackHTML(codeHTML(pureSrc, { 0: "is-act" }), treeSVG(520, 232, nodes, edges, { n5: "n-act" }), statPane(1, 0)), note: "Start <code>climbPure(5)</code> with <b>no cache</b> — watch how duplicate subtrees explode to <b>15 calls</b>!" },
                { stage: stackHTML(codeHTML(pureSrc, { 1: "is-cmp", 2: "is-act" }), treeSVG(520, 232, nodes, edges, { n5: "n-cmp", n4: "n-cmp", n3l: "n-done", n2l: "n-done", n1a: "n-done", n1b: "n-done", n0b: "n-done" }, { "n3l>n2l": "e-done", "n3l>n1a": "e-done", "n2l>n1b": "e-done", "n2l>n0b": "e-done" }, { n3l: "=3", n2l: "=2" }), statPane(7, 0)), note: "Left subtree solves <code>w(2) = 2</code> and <code>w(3) = 3</code> (7 calls so far), then forgets both!" },
                { stage: stackHTML(codeHTML(pureSrc, { 2: "is-out" }), treeSVG(520, 232, nodes, edges, { n5: "n-cmp", n4: "n-done", n3l: "n-done", n2l: "n-done", n1a: "n-done", n1b: "n-done", n0b: "n-done", n2a: "n-out", n1c: "n-out", n0c: "n-out" }, { "n4>n3l": "e-done", "n4>n2a": "e-act", "n2a>n1c": "e-act", "n2a>n0c": "e-act" }, { n4: "=5", n2a: "DUP #1!" }), statPane(10, 3)), note: "<b>Duplicate Subtree #1!</b> Right child of <code>w(4)</code> recomputes <code>w(2) → w(1), w(0)</code> from scratch (+3 wasted calls)!" },
                { stage: stackHTML(codeHTML(pureSrc, { 2: "is-out" }), treeSVG(520, 232, nodes, edges, { n5: "n-act", n4: "n-done", n3l: "n-done", n2l: "n-done", n1a: "n-done", n1b: "n-done", n0b: "n-done", n2a: "n-out", n1c: "n-out", n0c: "n-out", n3r: "n-out", n2r: "n-out", n1r: "n-out", n1d: "n-out", n0d: "n-out" }, { "n5>n3r": "e-act", "n3r>n2r": "e-act", "n3r>n1r": "e-act", "n2r>n1d": "e-act", "n2r>n0d": "e-act" }, { n3r: "DUP #2!", n2r: "3rd w(2)!" }), statPane(15, 8)), note: "<b>Duplicate Subtree #2!</b> Right child of <code>w(5)</code> recomputes the ENTIRE 5-node <code>w(3)</code> subtree (including a <b>3rd</b> copy of <code>w(2)</code>)!" },
                { stage: stackHTML(codeHTML(pureSrc, { 2: "is-cmp" }), treeSVG(520, 232, nodes, edges, { n5: "n-done", n4: "n-done", n3l: "n-done", n2l: "n-done", n1a: "n-done", n1b: "n-done", n0b: "n-done", n2a: "n-out", n1c: "n-out", n0c: "n-out", n3r: "n-out", n2r: "n-out", n1r: "n-out", n1d: "n-out", n0d: "n-out" }, { "n5>n4": "e-done", "n5>n3r": "e-done" }, { n5: "=8", n4: "=5", n3r: "=3 (dup)" }), statPane(15, 8)), note: "<b>Conclusion.</b> Pure recursion returns <code>8</code> in <b>15 calls</b> (8 red duplicate calls!). Switch to <b>2. Memoized Cache O(N)</b> to see all red nodes disappear." },
            ];
        },
    };

    /* 12b. q-fib-recursion-tree (Q5: fib(5) -> 5, Pure 15 calls vs Memoized 9 calls) */
    VIZ["q-fib-recursion-tree"] = {
        title: "Fibonacci fib(5) -> 5: Pure Tree (15 Calls) vs Memoized Cache (9 Calls)",
        legend: [["lg-act", "computing"], ["lg-cmp", "cache hit / ancestor"], ["lg-done", "solved"], ["lg-out", "duplicate recomputation"]],
        options: [
            { value: "pure", label: "1. Pure Tree O(2^N) — 15 Calls" },
            { value: "memo", label: "2. Memoized Cache O(N) — 9 Calls" },
        ],
        build(opt = "pure") {
            if (opt === "memo") {
                const memoSrc = [
                    "function fibMemo(n, memo = {}) {",
                    "  if (n <= 1) return n;",
                    "  if (n in memo) return memo[n]; // O(1) cache hit",
                    "  memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);",
                    "  return memo[n];",
                    "}",
                ];
                const nodes = {
                    f5:  { x: 270, y: 22,  label: "F(5)" },
                    f4:  { x: 150, y: 68,  label: "F(4)" },
                    f3r: { x: 395, y: 68,  label: "F(3)" },
                    f3l: { x: 88,  y: 118, label: "F(3)" },
                    f2a: { x: 220, y: 118, label: "F(2)" },
                    f2r: { x: 342, y: 118, label: "F(2)" },
                    f1r: { x: 452, y: 118, label: "F(1)" },
                    f2l: { x: 48,  y: 170, label: "F(2)" },
                    f1a: { x: 124, y: 170, label: "F(1)" },
                    f1c: { x: 188, y: 170, label: "F(1)" },
                    f0c: { x: 252, y: 170, label: "F(0)" },
                    f1d: { x: 312, y: 170, label: "F(1)" },
                    f0d: { x: 374, y: 170, label: "F(0)" },
                    f1b: { x: 26,  y: 220, label: "F(1)" },
                    f0b: { x: 74,  y: 220, label: "F(0)" },
                };
                const edges = [
                    ["f5", "f4"], ["f5", "f3r"],
                    ["f4", "f3l"], ["f4", "f2a"],
                    ["f3r", "f2r"], ["f3r", "f1r"],
                    ["f3l", "f2l"], ["f3l", "f1a"],
                    ["f2a", "f1c"], ["f2a", "f0c"],
                    ["f2r", "f1d"], ["f2r", "f0d"],
                    ["f2l", "f1b"], ["f2l", "f0b"],
                ];
                const prunedNodes = new Set(["f1c", "f0c", "f2r", "f1r", "f1d", "f0d"]);
                const prunedEdges = new Set(["f2a>f1c", "f2a>f0c", "f3r>f2r", "f3r>f1r", "f2r>f1d", "f2r>f0d"]);
                const mTree = (nSt, eSt = {}, subs = {}, hits = []) =>
                    memoTreeSVG(540, 252, nodes, edges, nSt, eSt, subs, prunedNodes, prunedEdges, new Set(hits));
                const memoPane = (entries, hitKey) => panesHTML([
                    {
                        title: "memo Cache (O(1) lookup)",
                        empty: "{}",
                        items: entries.map(([k, v]) => ({ text: `memo[${k}] = ${v}`, cls: k === hitKey ? "is-act" : "is-done" })),
                    },
                ]);
                return [
                    { stage: stackHTML(codeHTML(memoSrc, { 0: "is-act" }), mTree({ f5: "n-act" }), memoPane([])), note: "Compute <code>fibMemo(5)</code> with <code>memo = {}</code>. Dashed crossed-out nodes on the right show the <b>6 calls memoization will skip</b>!" },
                    { stage: stackHTML(codeHTML(memoSrc, { 1: "is-cmp", 3: "is-act" }), mTree({ f5: "n-cmp", f4: "n-cmp", f3l: "n-cmp", f2l: "n-done", f1b: "n-done", f0b: "n-done" }, { "f2l>f1b": "e-done", "f2l>f0b": "e-done" }, { f2l: "=1" }), memoPane([[2, 1]], 2)), note: "<code>F(2) = F(1) + F(0) = 1 + 0 = 1</code> → cache <code>memo[2] = 1</code>." },
                    { stage: stackHTML(codeHTML(memoSrc, { 3: "is-act", 4: "is-cmp" }), mTree({ f5: "n-cmp", f4: "n-cmp", f3l: "n-done", f2l: "n-done", f1a: "n-done", f1b: "n-done", f0b: "n-done" }, { "f3l>f2l": "e-done", "f3l>f1a": "e-done" }, { f3l: "=2", f2l: "=1" }), memoPane([[2, 1], [3, 2]], 3)), note: "<code>F(3) = 1 + 1 = 2</code> → cache <code>memo[3] = 2</code>." },
                    { stage: stackHTML(codeHTML(memoSrc, { 2: "is-cmp", 3: "is-act" }), mTree({ f5: "n-cmp", f4: "n-done", f3l: "n-done", f2a: "n-cmp", f2l: "n-done", f1a: "n-done", f1b: "n-done", f0b: "n-done" }, { "f4>f3l": "e-done", "f4>f2a": "e-act" }, { f4: "=3", f2a: "⚡ HIT=1", f1c: "skipped", f0c: "skipped" }, ["f2a"]), memoPane([[2, 1], [3, 2], [4, 3]], 2)), note: "<b>CACHE HIT #1:</b> <code>F(2)</code> returns <code>memo[2] = 1</code> in <code>O(1)</code> — its 2 dashed children are <b>pruned (✕) and never calculated</b>! <code>F(4) = 2 + 1 = 3</code>." },
                    { stage: stackHTML(codeHTML(memoSrc, { 2: "is-cmp", 4: "is-cmp" }), mTree({ f5: "n-done", f4: "n-done", f3r: "n-done", f3l: "n-done", f2a: "n-done", f2l: "n-done", f1a: "n-done", f1b: "n-done", f0b: "n-done" }, { "f5>f4": "e-done", "f5>f3r": "e-done" }, { f5: "=5", f4: "=3", f2a: "⚡ HIT=1", f3r: "⚡ HIT=2" }, ["f2a", "f3r"]), memoPane([[2, 1], [3, 2], [4, 3], [5, 5]], 3)), note: "<b>Conclusion.</b> <b>CACHE HIT #2</b> on <code>F(3) = 2</code> prunes all 4 dashed nodes underneath it — <code>F(5) = 3 + 2 = 5</code> in just <b>9 computed calls</b> → <code>O(N)</code> time!" },
                ];
            }

            const pureSrc = [
                "function fibPure(n) {",
                "  if (n <= 1) return n;",
                "  return fibPure(n - 1) + fibPure(n - 2);",
                "}",
            ];
            const nodes = {
                f5: { x: 260, y: 20, label: "F(5)" },
                f4: { x: 145, y: 64, label: "F(4)" },
                f3r: { x: 385, y: 64, label: "F(3)" },
                f3l: { x: 85, y: 112, label: "F(3)" },
                f2a: { x: 215, y: 112, label: "F(2)" },
                f2r: { x: 335, y: 112, label: "F(2)" },
                f1r: { x: 440, y: 112, label: "F(1)" },
                f2l: { x: 48, y: 162, label: "F(2)" },
                f1a: { x: 122, y: 162, label: "F(1)" },
                f1c: { x: 185, y: 162, label: "F(1)" },
                f0c: { x: 245, y: 162, label: "F(0)" },
                f1d: { x: 305, y: 162, label: "F(1)" },
                f0d: { x: 365, y: 162, label: "F(0)" },
                f1b: { x: 26, y: 210, label: "F(1)" },
                f0b: { x: 74, y: 210, label: "F(0)" },
            };
            const edges = [
                ["f5", "f4"], ["f5", "f3r"],
                ["f4", "f3l"], ["f4", "f2a"],
                ["f3r", "f2r"], ["f3r", "f1r"],
                ["f3l", "f2l"], ["f3l", "f1a"],
                ["f2a", "f1c"], ["f2a", "f0c"],
                ["f2r", "f1d"], ["f2r", "f0d"],
                ["f2l", "f1b"], ["f2l", "f0b"],
            ];
            const statPane = (calls, dups) => panesHTML([
                {
                    title: "Pure Fibonacci Stats (No Cache)",
                    items: [
                        { text: `Total calls: ${calls} / 15`, cls: "is-act" },
                        { text: `Duplicate recomputed calls: ${dups}`, cls: dups > 0 ? "is-out" : "is-cmp" },
                    ],
                },
            ]);
            return [
                { stage: stackHTML(codeHTML(pureSrc, { 0: "is-act" }), treeSVG(520, 232, nodes, edges, { f5: "n-act" }), statPane(1, 0)), note: "Pure <code>fibPure(5)</code> with <b>no cache</b>: watch <code>F(3)</code> run 2× and <code>F(2)</code> run 3×!" },
                { stage: stackHTML(codeHTML(pureSrc, { 1: "is-cmp", 2: "is-act" }), treeSVG(520, 232, nodes, edges, { f5: "n-cmp", f4: "n-cmp", f3l: "n-done", f2l: "n-done", f1a: "n-done", f1b: "n-done", f0b: "n-done" }, { "f3l>f2l": "e-done", "f3l>f1a": "e-done", "f2l>f1b": "e-done", "f2l>f0b": "e-done" }, { f3l: "=2", f2l: "=1" }), statPane(7, 0)), note: "Left spine finishes <code>F(2) = 1</code> and <code>F(3) = 2</code> (7 calls)." },
                { stage: stackHTML(codeHTML(pureSrc, { 2: "is-out" }), treeSVG(520, 232, nodes, edges, { f5: "n-cmp", f4: "n-done", f3l: "n-done", f2l: "n-done", f1a: "n-done", f1b: "n-done", f0b: "n-done", f2a: "n-out", f1c: "n-out", f0c: "n-out" }, { "f4>f2a": "e-act", "f2a>f1c": "e-act", "f2a>f0c": "e-act" }, { f4: "=3", f2a: "DUP!" }), statPane(10, 3)), note: "<b>Duplicate #1:</b> <code>F(4)</code>'s right child recomputes <code>F(2)</code> from scratch!" },
                { stage: stackHTML(codeHTML(pureSrc, { 2: "is-out" }), treeSVG(520, 232, nodes, edges, { f5: "n-done", f4: "n-done", f3l: "n-done", f2l: "n-done", f1a: "n-done", f1b: "n-done", f0b: "n-done", f2a: "n-out", f1c: "n-out", f0c: "n-out", f3r: "n-out", f2r: "n-out", f1r: "n-out", f1d: "n-out", f0d: "n-out" }, { "f5>f4": "e-done", "f5>f3r": "e-done", "f3r>f2r": "e-done", "f3r>f1r": "e-done", "f2r>f1d": "e-done", "f2r>f0d": "e-done" }, { f5: "=5", f4: "=3", f3r: "DUP=2" }), statPane(15, 8)), note: "<b>Conclusion.</b> <code>F(5)</code>'s right child recomputes the entire <code>F(3)</code> subtree (15 total calls, 8 wasted!). That's why the Recursion Tree immediately tells you to add memoization." },
            ];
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

    /* ======================================================================
       CONCEPT-MAPPED QUESTION ANIMATIONS — BATCH 1 (Basic + Backtracking)
       ====================================================================== */

    /* N1. q-count-nested */
    VIZ["q-count-nested"] = {
        title: "Count Occurrences of 1 in [1, [2, [1, 3], 1], 4]",
        legend: [["lg-act", "exploring container"], ["lg-done", "matched target 1"]],
        build() {
            const nodes = {
                L0: { x: 260, y: 28, label: "[1, [...], 4]" },
                L1: { x: 260, y: 92, label: "[2, [1,3], 1]" },
                L2: { x: 260, y: 158, label: "[1, 3]" },
            };
            const edges = [["L0", "L1"], ["L1", "L2"]];
            return [
                { stage: treeSVG(520, 198, nodes, edges, { L0: "n-act" }, {}, { L0: "1 match (+1)" }, 26), note: "Outer list matches scalar <code>1</code> (<code>total=1</code>), then recurses into sublist <code>L1</code>." },
                { stage: treeSVG(520, 198, nodes, edges, { L0: "n-cmp", L1: "n-act" }, { "L0>L1": "e-act" }, { L1: "skip 2 -> dive" }, 26), note: "Inside <code>L1</code>: skips <code>2</code>, dives into inner sublist <code>[1, 3]</code>." },
                { stage: treeSVG(520, 198, nodes, edges, { L0: "n-cmp", L1: "n-cmp", L2: "n-done" }, { "L1>L2": "e-done" }, { L2: "ret 1" }, 26), note: "<code>[1, 3]</code> matches <code>1</code> -> returns <code>1</code> back to <code>L1</code>." },
                { stage: treeSVG(520, 198, nodes, edges, { L0: "n-done", L1: "n-done", L2: "n-done" }, { "L0>L1": "e-done", "L1>L2": "e-done" }, { L0: "ret 3", L1: "ret 2", L2: "1" }, 26), note: "<b>Conclusion.</b> <code>L1</code> adds its own <code>1</code> (returns <code>2</code>); outer <code>L0</code> sums <code>1 + 2 = 3</code>!" },
            ];
        },
    };

    /* N2. q-euclidean-gcd */
    VIZ["q-euclidean-gcd"] = {
        title: "Euclidean GCD(48, 18): Strict Shrinkage via Modulo",
        legend: [["lg-act", "a % b step"], ["lg-done", "base b == 0"]],
        build() {
            const chain = ["(48, 18)", "(18, 12)", "(12, 6)", "(6, 0)"];
            return [
                { stage: cellsHTML(chain, { 0: "is-active" }, { 0: "48%18=12" }), note: "Start <code>gcd(48, 18)</code>: <code>48 % 18 = 12 &lt; 18</code> (strictly smaller!)." },
                { stage: cellsHTML(chain, { 0: "is-dim", 1: "is-active" }, { 1: "18%12=6" }), note: "Call <code>gcd(18, 12)</code>: <code>18 % 12 = 6 &lt; 12</code>." },
                { stage: cellsHTML(chain, { 0: "is-dim", 1: "is-dim", 2: "is-active" }, { 2: "12%6=0" }), note: "Call <code>gcd(12, 6)</code>: <code>12 % 6 = 0</code>." },
                { stage: cellsHTML(chain, { 3: "is-done" }, { 3: "ret 6" }), note: "<b>Conclusion.</b> Base case <code>b == 0</code> returns <code>6</code> in <code>O(log min(a, b))</code> steps!" },
            ];
        },
    };

    /* N3. q-frame-isolation */
    VIZ["q-frame-isolation"] = {
        title: "Private Local Variable Isolation Across 3 Stacked Frames",
        legend: [["lg-act", "active frame local"], ["lg-cmp", "preserved paused local"], ["lg-done", "resumed intact"]],
        build() {
            return [
                { stage: makeStackPanes([{ text: "Frame 3: localVal = 30", cls: "is-act" }], "Log", ["enter:30"]), note: "Frame 3 binds private <code>localVal = 30</code> and calls <code>isolate(2)</code>." },
                { stage: makeStackPanes([{ text: "Frame 3: localVal = 30", cls: "is-cmp" }, { text: "Frame 2: localVal = 20", cls: "is-act" }], "Log", ["enter:30", "enter:20"]), note: "Frame 2 binds its OWN <code>localVal = 20</code> — Frame 3's <code>30</code> is untouched!" },
                { stage: makeStackPanes([{ text: "Frame 3: localVal = 30", cls: "is-cmp" }, { text: "Frame 2: localVal = 20", cls: "is-cmp" }, { text: "Frame 1: localVal = 10", cls: "is-done" }], "Log", ["enter:30", "enter:20", "enter:10", "exit:10"]), note: "Frame 1 logs <code>enter:10</code> and <code>exit:10</code>, then pops." },
                { stage: makeStackPanes([{ text: "Frame 3: localVal = 30 -> exit:30", cls: "is-done" }], "Log", ["enter:30", "enter:20", "enter:10", "exit:10", "exit:20", "exit:30"]), note: "<b>Conclusion.</b> Frame 2 resumes with <code>20</code> and Frame 3 resumes with <code>30</code> — every stack frame owns private local memory." },
            ];
        },
    };

    /* N4. q-depth-guard-overflow */
    VIZ["q-depth-guard-overflow"] = {
        title: "Depth-Bounded Recursion Guarding Against Stack Overflow",
        legend: [["lg-act", "checking depth <= max"], ["lg-done", "safe sum"], ["lg-out", "blocked by max_depth"]],
        build() {
            return [
                { stage: cellsHTML(["d=0 root", "d=1 src", "d=2 util", "d=3 math"], { 0: "is-active" }, { 0: "limit=1" }), note: "Start at root <code>depth=0</code> with tight guard <code>max_depth=1</code>." },
                { stage: cellsHTML(["d=0 root", "d=1 src", "d=2 util", "d=3 math"], { 0: "is-done", 1: "is-active" }, { 1: "1 <= 1 OK" }), note: "Descend to <code>src</code> (<code>depth=1 &lt;= 1</code>) — still within safe depth." },
                { stage: cellsHTML(["d=0 root", "d=1 src", "d=2 util", "d=3 math"], { 0: "is-done", 1: "is-done", 2: "is-out" }, { 2: "2 > 1 STOP!" }), note: "Enter <code>util</code> at <code>depth=2 &gt; max_depth(1)</code> -> raises clean <code>ValueError</code> immediately!" },
                { stage: cellsHTML(["d=0 root", "d=1 src", "d=2 util", "d=3 math"], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done" }, { 3: "limit=4 -> 50" }), note: "<b>Conclusion.</b> With <code>max_depth=4</code>, sums safely to <code>50</code>. Explicit depth guards stop stack-overflow crashes cleanly." },
            ];
        },
    };

    /* N5. q-sort-stack-leap */
    VIZ["q-sort-stack-leap"] = {
        title: "Sorting Stack [3, 1, 4, 2] Recursively via Two Contracts",
        legend: [["lg-act", "held in frame"], ["lg-done", "sorted prefix"]],
        build() {
            return [
                { stage: panesHTML([{ title: "Stack", stack: true, items: ["3", "1", "4", "2"] }, { title: "Held Frames", stack: true, items: [] }]), note: "Unsorted stack <code>[3, 1, 4, 2]</code>. Pop elements down to base size 1." },
                { stage: panesHTML([{ title: "Stack", stack: true, items: [{ text: "3", cls: "is-done" }] }, { title: "Held Frames", stack: true, items: ["top=2", "top=4", { text: "top=1", cls: "is-act" }] }]), note: "Base <code>[3]</code> is sorted! Unwind: <code>insert_sorted([3], 1)</code> slides <code>1</code> below <code>3</code> -> <code>[1, 3]</code>." },
                { stage: panesHTML([{ title: "Stack", stack: true, items: [{ text: "1", cls: "is-done" }, { text: "3", cls: "is-done" }, { text: "4", cls: "is-done" }] }, { title: "Held Frames", stack: true, items: [{ text: "top=2", cls: "is-act" }] }]), note: "<code>insert_sorted([1, 3], 4)</code> pushes <code>4</code> on top -> <code>[1, 3, 4]</code>." },
                { stage: panesHTML([{ title: "Stack", stack: true, items: [{ text: "1", cls: "is-done" }, { text: "2", cls: "is-done" }, { text: "3", cls: "is-done" }, { text: "4", cls: "is-done" }] }, { title: "Held Frames", stack: true, items: [] }]), note: "<b>Conclusion.</b> <code>insert_sorted([1, 3, 4], 2)</code> places <code>2</code> between <code>1</code> and <code>3</code> -> sorted <code>[1, 2, 3, 4]</code>!" },
            ];
        },
    };

    /* Helper: whiteboard-style 3-step code + vertical Call Stack SVG (used by Q1 sum & Q3 fact) */
    const detailedCallStackSVG = (cfg, state) => {
        const { fnName, varName, N, baseRet, opSym, callColor, dividerColor, codeLines } = cfg;
        const { activeStep, pushedUpTo, activeFrame, completedSteps = {}, varVals = {}, retVals = {}, wiped = {}, mainRet = null } = state;
        const W = 760;
        const topPad = 24;
        const frameH = 54;
        const mainH = 46;
        const numRec = N + 1; // n = N down to n = 0
        const stackX = 376;
        const stackW = 236;
        const stackTop = topPad;
        const mainY = stackTop + numRec * frameH;
        const stackBottom = mainY + mainH;
        const H = stackBottom + 34;

        // y coordinate of frame for given n (n=0 is at top, n=N is just above main)
        const frameY = (n) => stackTop + n * frameH;

        let s = "";

        // ---- Left side: 3-step code card ----
        const codeY = Math.max(24, Math.round((H - 252) / 2));
        s += `<rect x="14" y="${codeY}" width="256" height="248" rx="10" fill="#0d1116" stroke="#28303a" stroke-width="1.5"/>`;
        s += `<text x="28" y="${codeY + 20}" fill="#94a0ad" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="10.5" font-weight="700" letter-spacing="0.06em">3-STEP RECURSIVE TRACE (JS)</text>`;
        codeLines.forEach((ln, idx) => {
            const ly = codeY + 42 + idx * 20;
            const isAct = activeStep !== null && ln.step === activeStep;
            if (isAct) {
                s += `<rect x="18" y="${ly - 13}" width="248" height="19" rx="4" fill="rgba(224,175,104,0.18)" stroke="#e0af68" stroke-width="1"/>`;
            }
            if (ln.badge) {
                const badgeColor = ln.badge === "1." ? "#4ec9b0" : ln.badge === "2." ? "#8cc8ff" : "#e0af68";
                s += `<text x="24" y="${ly}" fill="${badgeColor}" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="11.5" font-weight="700">${esc(ln.badge)}</text>`;
            }
            s += `<text x="${ln.badge ? 44 : 24}" y="${ly}" fill="${isAct ? "#f3f8fc" : (ln.color || "#dce4ec")}" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="11.5">${esc(ln.text)}</text>`;
        });

        // ---- Right side: Call Stack outer U-shaped container (open at top) ----
        s += `<path d="M ${stackX} ${stackTop - 6} L ${stackX} ${stackBottom} L ${stackX + stackW} ${stackBottom} L ${stackX + stackW} ${stackTop - 6}" fill="#0c1015" stroke="#8ea0b5" stroke-width="2"/>`;
        s += `<text x="${stackX + stackW / 2}" y="${stackBottom + 20}" fill="#94a0ad" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="11.5" font-weight="700" text-anchor="middle">Call Stack (LIFO)</text>`;

        // ---- Bottom frame: main() ----
        const mainAct = activeFrame === "main";
        if (mainAct) {
            s += `<rect x="${stackX + 2}" y="${mainY + 2}" width="${stackW - 4}" height="${mainH - 4}" rx="4" fill="rgba(224,175,104,0.14)"/>`;
        }
        s += `<line x1="${stackX + 1}" y1="${mainY}" x2="${stackX + stackW - 1}" y2="${mainY}" stroke="#8ea0b5" stroke-width="1.5"/>`;
        s += `<text x="${stackX - 18}" y="${mainY + 26}" fill="#dce4ec" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="12" font-weight="700" text-anchor="end">main</text>`;
        s += `<path d="M ${stackX - 14} ${mainY + 22} L ${stackX + 6} ${mainY + 22} M ${stackX + 1} ${mainY + 18} L ${stackX + 6} ${mainY + 22} L ${stackX + 1} ${mainY + 26}" fill="none" stroke="#dce4ec" stroke-width="1.6"/>`;
        const mainCallTxt = mainRet !== null ? `${fnName}(${N})  →  ${mainRet}` : `${fnName}(${N})`;
        s += `<text x="${stackX + 22}" y="${mainY + 27}" fill="${mainRet !== null ? "#73c991" : "#f3f8fc"}" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="12.5" font-weight="700">${esc(mainCallTxt)}</text>`;
        if (mainRet !== null) {
            s += `<rect x="${stackX + stackW + 18}" y="${mainY + 9}" width="72" height="26" rx="13" fill="rgba(115,201,145,0.16)" stroke="#73c991" stroke-width="1.6"/>`;
            s += `<text x="${stackX + stackW + 54}" y="${mainY + 26}" fill="#73c991" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="12" font-weight="700" text-anchor="middle">op: ${mainRet}</text>`;
        }

        // ---- Recursive frames: n = N down to pushedUpTo ----
        // pushedUpTo is the smallest n pushed so far (e.g. N -> N-1 -> ... -> 0; null means only main)
        if (pushedUpTo !== null) {
            for (let n = N; n >= pushedUpTo; n--) {
                const y = frameY(n);
                const isWiped = Boolean(wiped[n]);
                const isAct = activeFrame === n && !isWiped;
                const steps = completedSteps[n] || 0; // 1, 2, or 3
                const hasVar = varVals[n] !== undefined;
                const hasRet = retVals[n] !== undefined;

                // Highlight active frame
                if (isAct) {
                    s += `<rect x="${stackX + 2}" y="${y + 2}" width="${stackW - 4}" height="${frameH - 4}" rx="4" fill="rgba(224,175,104,0.15)"/>`;
                }
                // Top divider of frame
                s += `<line x1="${stackX + 1}" y1="${y}" x2="${stackX + stackW - 1}" y2="${y}" stroke="${dividerColor}" stroke-width="1.3" opacity="${isWiped ? 0.45 : 0.9}"/>`;

                // Curved upward call arrow on the left from caller (n+1 or main) to this frame
                const fromY = n === N ? mainY + 14 : frameY(n + 1) + 26;
                const toY = y + 24;
                const midY = (fromY + toY) / 2;
                const arcX = stackX - 42;
                s += `<path d="M ${stackX - 2} ${fromY} C ${arcX} ${fromY}, ${arcX} ${toY}, ${stackX - 4} ${toY}" fill="none" stroke="${callColor}" stroke-width="1.7" opacity="${isWiped ? 0.4 : 0.9}"/>`;
                s += `<path d="M ${stackX - 10} ${toY - 4} L ${stackX - 4} ${toY} L ${stackX - 10} ${toY + 4}" fill="none" stroke="${callColor}" stroke-width="1.7" opacity="${isWiped ? 0.4 : 0.9}"/>`;
                s += `<text x="${arcX - 4}" y="${midY + 4}" fill="${callColor}" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="11" font-weight="700" text-anchor="end" opacity="${isWiped ? 0.45 : 0.95}">${esc(fnName)}</text>`;

                // Frame content
                const contentOpacity = isWiped ? 0.78 : 1;
                s += `<g opacity="${contentOpacity}">`;
                if (n === 0) {
                    s += `<text x="${stackX + 14}" y="${y + 20}" fill="#f3f8fc" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="12.5" font-weight="700">n = 0</text>`;
                    if (steps >= 1) {
                        s += `<text x="${stackX + 14}" y="${y + 40}" fill="#73c991" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="11.5" font-weight="700">1. ✓ → Yes  (return ${baseRet})</text>`;
                    }
                } else {
                    const varText = hasVar ? `${varName} = ${varVals[n]}` : (steps >= 2 ? `${varName} = ?` : "");
                    s += `<text x="${stackX + 14}" y="${y + 20}" fill="#f3f8fc" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="12.5" font-weight="700">n = ${n}</text>`;
                    if (varText) {
                        s += `<text x="${stackX + 86}" y="${y + 20}" fill="${hasVar ? "#f2c98a" : "#8cc8ff"}" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="12" font-weight="700">${esc(varText)}</text>`;
                    }
                    let stepStr = "";
                    if (steps >= 1) stepStr += "1. ✓  ";
                    if (steps >= 2) stepStr += hasVar ? "2. ✓  " : "2. waiting…";
                    if (steps >= 3 && hasRet) {
                        stepStr += `3. ${varVals[n]}${opSym}${n} = ${retVals[n]}`;
                    }
                    if (stepStr) {
                        s += `<text x="${stackX + 14}" y="${y + 41}" fill="${steps >= 3 ? "#73c991" : "#8cc8ff"}" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="11.5">${esc(stepStr)}</text>`;
                    }
                }
                s += `</g>`;

                // Return arrow & circled value on the right once this frame returns
                if (hasRet) {
                    const rv = retVals[n];
                    const cx = stackX + stackW + 26;
                    const cy = y + 34;
                    const targetY = n === N ? mainY + 24 : frameY(n + 1) + 18;
                    s += `<circle cx="${cx}" cy="${cy}" r="13" fill="rgba(115,201,145,0.16)" stroke="#73c991" stroke-width="1.6"/>`;
                    s += `<text x="${cx}" y="${cy + 4}" fill="#73c991" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="11.5" font-weight="700" text-anchor="middle">${rv}</text>`;
                    s += `<path d="M ${cx} ${cy + 13} Q ${cx + 4} ${targetY}, ${stackX + stackW + 4} ${targetY}" fill="none" stroke="#73c991" stroke-width="1.6"/>`;
                    s += `<path d="M ${stackX + stackW + 10} ${targetY - 4} L ${stackX + stackW + 4} ${targetY} L ${stackX + stackW + 10} ${targetY + 4}" fill="none" stroke="#73c991" stroke-width="1.6"/>`;
                }

                // Diagonal magenta strike-through + "wiped out" label when popped
                if (isWiped) {
                    s += `<line x1="${stackX + 6}" y1="${y + frameH - 8}" x2="${stackX + stackW + 56}" y2="${y + 10}" stroke="#e06c9f" stroke-width="2" stroke-linecap="round"/>`;
                    s += `<text x="${stackX + stackW + 62}" y="${y + 14}" fill="#e06c9f" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="10.5" font-weight="700">wiped out</text>`;
                }
            }
        }

        return svgHTML(W, H, s);
    };

    /* N6. q-sum-n-boxes (Q1: sum(5) -> 15 with 3-step code & wiped-out call stack) */
    VIZ["q-sum-n-boxes"] = {
        title: "Call Stack Trace: sum(5) — 3-Step Winding, Return Flow & Wiped-Out Frames",
        legend: [["lg-act", "active frame / step"], ["lg-done", "returned value"], ["lg-out", "wiped out (popped)"]],
        build() {
            const cfg = {
                fnName: "sum",
                varName: "val",
                N: 5,
                baseRet: 0,
                opSym: "+",
                callColor: "#e0af68",
                dividerColor: "#e0af68",
                codeLines: [
                    { text: "function sum(n) {", color: "#8cc8ff" },
                    { badge: "1.", text: "if (n === 0) {", step: 1 },
                    { text: "      return 0;", step: 1, color: "#73c991" },
                    { text: "  }", step: 1 },
                    { badge: "2.", text: "const val = sum(n - 1);", step: 2 },
                    { badge: "3.", text: "return val + n;", step: 3 },
                    { text: "}", color: "#8cc8ff" },
                    { text: "" },
                    { text: "// caller (main)", color: "#6d7986", step: "main" },
                    { text: "console.log(sum(5)); // 15", step: "main", color: "#f2c98a" },
                ],
            };
            const frames = [];
            const snap = (state, note) => frames.push({ stage: detailedCallStackSVG(cfg, state), note });

            // 0: main calls sum(5)
            snap({ activeStep: "main", pushedUpTo: null, activeFrame: "main" },
                "<b>Start in <code>main()</code>:</b> Calls <code>sum(5)</code>. A new stack frame for <code>n = 5</code> is about to be pushed onto the Call Stack.");

            // Winding: n = 5 down to 1
            const cs = {};
            for (let n = 5; n >= 1; n--) {
                cs[n] = 2;
                snap({ activeStep: 2, pushedUpTo: n, activeFrame: n, completedSteps: { ...cs } },
                    `<b>Push <code>sum(${n})</code>:</b> Step <code>1.</code> checks <code>${n} == 0</code> (No ✓). Step <code>2.</code> pauses at <code>val = sum(${n - 1})</code> and pushes <code>n = ${n - 1}</code>.`);
            }

            // Base case: n = 0
            cs[0] = 1;
            const retVals = { 0: 0 };
            snap({ activeStep: 1, pushedUpTo: 0, activeFrame: 0, completedSteps: { ...cs }, retVals: { ...retVals } },
                "<b>Peak Depth (6 frames) — Base Case!</b> Frame <code>n = 0</code> hits Step <code>1. if (n == 0)</code> → <b>Yes</b>! Returns <code>0</code> down to <code>n = 1</code>'s <code>val</code>.");

            // Unwinding: n = 0 wiped out, then n = 1..5 compute & wipe out
            const wiped = { 0: true };
            const varVals = {};
            let acc = 0;
            for (let n = 1; n <= 5; n++) {
                varVals[n] = acc;
                const nextAcc = acc + n;
                cs[n] = 3;
                retVals[n] = nextAcc;
                snap({ activeStep: 3, pushedUpTo: 0, activeFrame: n, completedSteps: { ...cs }, varVals: { ...varVals }, retVals: { ...retVals }, wiped: { ...wiped } },
                    `<b>Unwind <code>n = ${n}</code> (<code>n = ${n - 1}</code> wiped out):</b> Receives <code>val = ${acc}</code> (Step <code>2. ✓</code>), computes Step <code>3. val + n = ${acc} + ${n} = ${nextAcc}</code>, and returns <code>${nextAcc}</code>.`);
                wiped[n] = true;
                acc = nextAcc;
            }

            // Final: all sum frames wiped out, main prints 15
            snap({ activeStep: "main", pushedUpTo: 0, activeFrame: "main", completedSteps: { ...cs }, varVals: { ...varVals }, retVals: { ...retVals }, wiped: { ...wiped }, mainRet: 15 },
                "<b>Conclusion.</b> Frame <code>n = 5</code> is wiped out and returns <code>15</code> to <code>main()</code> → prints <b><code>op: 15</code></b>! All 6 frames pushed and popped cleanly in LIFO order (<code>O(N)</code> time &amp; <code>O(N)</code> stack space).");
            return frames;
        },
    };

    /* N6c. q-fact-n-boxes (Q3: fact(4) -> 24 with 3-step code & wiped-out call stack) */
    VIZ["q-fact-n-boxes"] = {
        title: "Call Stack Trace: fact(4) — 3-Step Winding, Return Flow & Wiped-Out Frames",
        legend: [["lg-act", "active frame / step"], ["lg-done", "returned value"], ["lg-out", "wiped out (popped)"]],
        build() {
            const cfg = {
                fnName: "fact",
                varName: "a",
                N: 4,
                baseRet: 1,
                opSym: "*",
                callColor: "#4ec9b0",
                dividerColor: "#4ec9b0",
                codeLines: [
                    { text: "function fact(n) {", color: "#8cc8ff" },
                    { badge: "1.", text: "if (n === 0) {", step: 1 },
                    { text: "      return 1;", step: 1, color: "#73c991" },
                    { text: "  }", step: 1 },
                    { badge: "2.", text: "const a = fact(n - 1);", step: 2 },
                    { badge: "3.", text: "return a * n;", step: 3 },
                    { text: "}", color: "#8cc8ff" },
                    { text: "" },
                    { text: "// caller (main)", color: "#6d7986", step: "main" },
                    { text: "console.log(fact(4)); // 24", step: "main", color: "#f2c98a" },
                ],
            };
            const frames = [];
            const snap = (state, note) => frames.push({ stage: detailedCallStackSVG(cfg, state), note });

            // 0: main calls fact(4)
            snap({ activeStep: "main", pushedUpTo: null, activeFrame: "main" },
                "<b>Start in <code>main()</code>:</b> Calls <code>fact(4)</code>. A new stack frame for <code>n = 4</code> is pushed onto the Call Stack.");

            // Winding: n = 4 down to 1
            const cs = {};
            for (let n = 4; n >= 1; n--) {
                cs[n] = 2;
                snap({ activeStep: 2, pushedUpTo: n, activeFrame: n, completedSteps: { ...cs } },
                    `<b>Push <code>fact(${n})</code>:</b> Step <code>1.</code> checks <code>${n} == 0</code> (No ✓). Step <code>2.</code> pauses at <code>a = fact(${n - 1})</code> and pushes <code>n = ${n - 1}</code>.`);
            }

            // Base case: n = 0
            cs[0] = 1;
            const retVals = { 0: 1 };
            snap({ activeStep: 1, pushedUpTo: 0, activeFrame: 0, completedSteps: { ...cs }, retVals: { ...retVals } },
                "<b>Peak Depth (5 frames) — Base Case!</b> Frame <code>n = 0</code> hits Step <code>1. if (n == 0)</code> → <b>Yes</b>! Returns <code>1</code> (since <code>0! = 1</code>) down to <code>n = 1</code>'s <code>a</code>.");

            // Unwinding: n = 0 wiped out, then n = 1..4 compute & wipe out
            const wiped = { 0: true };
            const varVals = {};
            let acc = 1;
            for (let n = 1; n <= 4; n++) {
                varVals[n] = acc;
                const nextAcc = acc * n;
                cs[n] = 3;
                retVals[n] = nextAcc;
                snap({ activeStep: 3, pushedUpTo: 0, activeFrame: n, completedSteps: { ...cs }, varVals: { ...varVals }, retVals: { ...retVals }, wiped: { ...wiped } },
                    `<b>Unwind <code>n = ${n}</code> (<code>n = ${n - 1}</code> wiped out):</b> Receives <code>a = ${acc}</code> (Step <code>2. ✓</code>), computes Step <code>3. a * n = ${acc} * ${n} = ${nextAcc}</code>, and returns <code>${nextAcc}</code>.`);
                wiped[n] = true;
                acc = nextAcc;
            }

            // Final: all fact frames wiped out, main prints 24
            snap({ activeStep: "main", pushedUpTo: 0, activeFrame: "main", completedSteps: { ...cs }, varVals: { ...varVals }, retVals: { ...retVals }, wiped: { ...wiped }, mainRet: 24 },
                "<b>Conclusion.</b> Frame <code>n = 4</code> is wiped out and returns <code>24</code> to <code>main()</code> → prints <b><code>op: 24</code></b>! Every frame holds its own private <code>n</code> and <code>a</code> in <code>O(N)</code> time and <code>O(N)</code> stack space.");
            return frames;
        },
    };

    /* Helper: whiteboard-style 3-step code + shared `out` + vertical Call Stack SVG (Q2: N to 1 vs 1 to N) */
    const orderCallStackSVG = (cfg, state) => {
        const { fnName, mode, N, callColor, dividerColor, emitColor, codeLines } = cfg;
        const {
            activeStep,
            pushedUpTo,
            activeFrame,
            completedSteps = {},
            emitted = {},
            wiped = {},
            out = [],
            lastAdded = null,
            mainDone = false,
            phase = "start",
            phaseText = "",
        } = state;
        const W = 804;
        const topPad = 56;
        const frameH = 56;
        const mainH = 46;
        const numRec = N + 1;
        const stackX = 424;
        const stackW = 224;
        const stackTop = topPad;
        const mainY = stackTop + numRec * frameH;
        const stackBottom = mainY + mainH;
        const H = stackBottom + 32;

        const frameY = (n) => stackTop + n * frameH;
        let s = "";

        // ---- Top Phase Banner (immediately distinguishes Winding work vs Unwinding work) ----
        const phaseStyles = {
            start: { fill: "rgba(140,200,255,0.10)", stroke: "#8cc8ff", text: "#8cc8ff" },
            wind_work: { fill: "rgba(224,175,104,0.16)", stroke: "#e0af68", text: "#f2c98a" },
            wind_wait: { fill: "rgba(140,200,255,0.13)", stroke: "#58a6ff", text: "#8cc8ff" },
            base: { fill: "rgba(115,201,145,0.16)", stroke: "#73c991", text: "#73c991" },
            unwind_work: { fill: "rgba(115,201,145,0.18)", stroke: "#73c991", text: "#73c991" },
            unwind_noop: { fill: "rgba(224,108,159,0.12)", stroke: "#e06c9f", text: "#f0a0c2" },
            done: { fill: "rgba(115,201,145,0.16)", stroke: "#73c991", text: "#73c991" },
        };
        const ps = phaseStyles[phase] || phaseStyles.start;
        if (phaseText) {
            s += `<rect x="14" y="8" width="${W - 28}" height="26" rx="13" fill="${ps.fill}" stroke="${ps.stroke}" stroke-width="1.3"/>`;
            s += `<text x="${W / 2}" y="25" fill="${ps.text}" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="11.2" font-weight="700" text-anchor="middle">${esc(phaseText)}</text>`;
        }

        // ---- Left Top: 3-step code card ----
        const codeY = 50;
        s += `<rect x="14" y="${codeY}" width="260" height="262" rx="10" fill="#0d1116" stroke="#28303a" stroke-width="1.5"/>`;
        s += `<text x="26" y="${codeY + 20}" fill="${mode === "dec" ? "#e0af68" : "#73c991"}" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="10.5" font-weight="700" letter-spacing="0.06em">${mode === "dec" ? "PRE-WORK (N → 1 ON PUSH ↑)" : "POST-WORK (1 → N ON POP ↓)"}</text>`;
        codeLines.forEach((ln, idx) => {
            const ly = codeY + 41 + idx * 19.2;
            const isAct = activeStep !== null && ln.step === activeStep;
            if (isAct) {
                const hlFill = activeStep === "ret" ? "rgba(224,108,159,0.16)" : (mode === "inc" && activeStep === 3 ? "rgba(115,201,145,0.18)" : "rgba(224,175,104,0.18)");
                const hlStroke = activeStep === "ret" ? "#e06c9f" : (mode === "inc" && activeStep === 3 ? "#73c991" : "#e0af68");
                s += `<rect x="18" y="${ly - 13}" width="252" height="18.2" rx="4" fill="${hlFill}" stroke="${hlStroke}" stroke-width="1"/>`;
            }
            if (ln.badge) {
                const badgeColor = ln.badge === "1." ? "#4ec9b0" : ln.badge === "2." ? "#8cc8ff" : "#e0af68";
                s += `<text x="24" y="${ly}" fill="${badgeColor}" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="11.3" font-weight="700">${esc(ln.badge)}</text>`;
            }
            s += `<text x="${ln.badge ? 44 : 24}" y="${ly}" fill="${isAct ? "#f3f8fc" : (ln.color || "#dce4ec")}" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="11">${esc(ln.text)}</text>`;
        });

        // ---- Left Bottom: Shared `out` list tracker ----
        const outY = codeY + 272;
        s += `<rect x="14" y="${outY}" width="260" height="94" rx="10" fill="#0d1116" stroke="#28303a" stroke-width="1.5"/>`;
        s += `<text x="26" y="${outY + 19}" fill="#94a0ad" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="10.2" font-weight="700" letter-spacing="0.06em">SHARED VARIABLE: out</text>`;
        s += `<text x="26" y="${outY + 33}" fill="${mode === "dec" ? "#e0af68" : "#73c991"}" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="9.8" font-weight="700">${mode === "dec" ? "Filled on PUSH ↑ (winding: 5 → 1)" : "Filled on POP ↓ (unwinding: 1 → 5)"}</text>`;
        if (out.length === 0) {
            const emptyHint = mode === "inc" && pushedUpTo !== null ? "out = [ ]  (waiting for unwind…)" : "out = [ ]  (empty)";
            s += `<text x="26" y="${outY + 67}" fill="${mode === "inc" && pushedUpTo !== null ? "#8cc8ff" : "#6d7986"}" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="11.8" font-weight="700">${emptyHint}</text>`;
        } else {
            s += `<text x="24" y="${outY + 71}" fill="#94a0ad" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="12.5" font-weight="700">[</text>`;
            out.forEach((v, i) => {
                const bx = 38 + i * 43;
                const isNew = v === lastAdded;
                s += `<text x="${bx + 17}" y="${outY + 49}" fill="${isNew ? "#73c991" : "#6d7986"}" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="9.2" font-weight="700" text-anchor="middle">#${i + 1}</text>`;
                s += `<rect x="${bx}" y="${outY + 53}" width="34" height="27" rx="6" fill="${isNew ? "rgba(115,201,145,0.22)" : "#171c22"}" stroke="${isNew ? "#73c991" : emitColor}" stroke-width="1.5"/>`;
                s += `<text x="${bx + 17}" y="${outY + 71}" fill="${isNew ? "#73c991" : "#f3f8fc"}" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="12.5" font-weight="700" text-anchor="middle">${v}</text>`;
            });
            s += `<text x="${38 + out.length * 43 + 2}" y="${outY + 71}" fill="#94a0ad" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="12.5" font-weight="700">]</text>`;
        }

        // ---- Column labels for LEFT (Push/Winding) vs RIGHT (Pop/Unwinding) ----
        s += `<text x="336" y="${stackTop - 7}" fill="${mode === "dec" ? "#e0af68" : "#6d7986"}" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="9.6" font-weight="700" text-anchor="middle">${mode === "dec" ? "↑ WORK ON PUSH" : "↑ PUSH (NO WORK)"}</text>`;
        s += `<text x="${stackX + stackW + 74}" y="${stackTop - 7}" fill="${mode === "inc" ? "#73c991" : "#6d7986"}" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="9.6" font-weight="700" text-anchor="middle">${mode === "inc" ? "↓ WORK ON POP" : "↓ POP (NO WORK)"}</text>`;

        // ---- Right side: Call Stack outer U-shaped container ----
        s += `<path d="M ${stackX} ${stackTop - 4} L ${stackX} ${stackBottom} L ${stackX + stackW} ${stackBottom} L ${stackX + stackW} ${stackTop - 4}" fill="#0c1015" stroke="#8ea0b5" stroke-width="2"/>`;
        s += `<text x="${stackX + stackW / 2}" y="${stackBottom + 20}" fill="#94a0ad" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="11.5" font-weight="700" text-anchor="middle">Call Stack (LIFO)</text>`;

        // ---- Bottom frame: main() ----
        const mainAct = activeFrame === "main";
        if (mainAct) {
            s += `<rect x="${stackX + 2}" y="${mainY + 2}" width="${stackW - 4}" height="${mainH - 4}" rx="4" fill="rgba(224,175,104,0.14)"/>`;
        }
        s += `<line x1="${stackX + 1}" y1="${mainY}" x2="${stackX + stackW - 1}" y2="${mainY}" stroke="#8ea0b5" stroke-width="1.5"/>`;
        s += `<text x="${stackX - 18}" y="${mainY + 26}" fill="#dce4ec" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="11.8" font-weight="700" text-anchor="end">main</text>`;
        s += `<path d="M ${stackX - 14} ${mainY + 22} L ${stackX + 6} ${mainY + 22} M ${stackX + 1} ${mainY + 18} L ${stackX + 6} ${mainY + 22} L ${stackX + 1} ${mainY + 26}" fill="none" stroke="#dce4ec" stroke-width="1.6"/>`;
        const mainCallTxt = mainDone ? `${fnName}(${N}, out) → done` : `${fnName}(${N}, out)`;
        s += `<text x="${stackX + 16}" y="${mainY + 27}" fill="${mainDone ? "#73c991" : "#f3f8fc"}" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="11.8" font-weight="700">${esc(mainCallTxt)}</text>`;
        if (mainDone) {
            const opTxt = `[${out.join(",")}]`;
            s += `<rect x="${stackX + stackW + 10}" y="${mainY + 9}" width="134" height="26" rx="13" fill="rgba(115,201,145,0.16)" stroke="#73c991" stroke-width="1.6"/>`;
            s += `<text x="${stackX + stackW + 77}" y="${mainY + 26}" fill="#73c991" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="11" font-weight="700" text-anchor="middle">op: ${esc(opTxt)}</text>`;
        }

        // ---- Recursive frames: n = N down to pushedUpTo ----
        if (pushedUpTo !== null) {
            for (let n = N; n >= pushedUpTo; n--) {
                const y = frameY(n);
                const isWiped = Boolean(wiped[n]);
                const isAct = activeFrame === n && !isWiped;
                const steps = completedSteps[n] || 0;
                const didEmit = Boolean(emitted[n]);
                const isJustAdded = lastAdded === n;

                if (isAct) {
                    const actFill = mode === "dec" && steps >= 4
                        ? "rgba(224,108,159,0.14)"
                        : (mode === "inc" && didEmit ? "rgba(115,201,145,0.16)" : "rgba(224,175,104,0.15)");
                    s += `<rect x="${stackX + 2}" y="${y + 2}" width="${stackW - 4}" height="${frameH - 4}" rx="4" fill="${actFill}"/>`;
                }
                s += `<line x1="${stackX + 1}" y1="${y}" x2="${stackX + stackW - 1}" y2="${y}" stroke="${dividerColor}" stroke-width="1.3" opacity="${isWiped ? 0.45 : 0.9}"/>`;

                // Curved upward call arrow on left
                const fromY = n === N ? mainY + 14 : frameY(n + 1) + 26;
                const toY = y + 24;
                const midY = (fromY + toY) / 2;
                const arcX = stackX - 30;
                s += `<path d="M ${stackX - 2} ${fromY} C ${arcX} ${fromY}, ${arcX} ${toY}, ${stackX - 4} ${toY}" fill="none" stroke="${callColor}" stroke-width="1.6" opacity="${isWiped ? 0.35 : 0.9}"/>`;
                s += `<path d="M ${stackX - 10} ${toY - 4} L ${stackX - 4} ${toY} L ${stackX - 10} ${toY + 4}" fill="none" stroke="${callColor}" stroke-width="1.6" opacity="${isWiped ? 0.35 : 0.9}"/>`;
                s += `<text x="${arcX - 3}" y="${midY + 4}" fill="${callColor}" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="10.2" font-weight="700" text-anchor="end" opacity="${isWiped ? 0.4 : 0.95}">${esc(fnName)}</text>`;

                const contentOpacity = isWiped ? 0.72 : 1;
                s += `<g opacity="${contentOpacity}">`;
                if (n === 0) {
                    s += `<text x="${stackX + 12}" y="${y + 20}" fill="#f3f8fc" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="12.2" font-weight="700">n = 0</text>`;
                    if (steps >= 1) {
                        s += `<text x="${stackX + 12}" y="${y + 40}" fill="#73c991" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="11.2" font-weight="700">1. ✓ → Yes  (return)</text>`;
                    }
                } else if (mode === "dec") {
                    s += `<text x="${stackX + 12}" y="${y + 20}" fill="#f3f8fc" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="12.2" font-weight="700">n = ${n}</text>`;
                    if (didEmit) {
                        s += `<text x="${stackX + 76}" y="${y + 20}" fill="${emitColor}" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="11.2" font-weight="700">out.push(${n}) ✓</text>`;
                    }
                    let stepStr = "";
                    let stepCol = "#8cc8ff";
                    if (steps === 2) {
                        stepStr = `1. ✓  2. push(${n}) ✓ → dec(${n - 1})`;
                        stepCol = "#f2c98a";
                    } else if (steps === 3) {
                        stepStr = `1. ✓  2. ✓  3. dec(${n - 1})…`;
                        stepCol = "#8cc8ff";
                    } else if (steps >= 4) {
                        stepStr = `3. dec(${n - 1}) ✓  (no post-work)`;
                        stepCol = "#f0a0c2";
                    }
                    if (stepStr) {
                        s += `<text x="${stackX + 12}" y="${y + 42}" fill="${stepCol}" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="10.6">${esc(stepStr)}</text>`;
                    }
                } else {
                    s += `<text x="${stackX + 12}" y="${y + 20}" fill="#f3f8fc" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="12.2" font-weight="700">n = ${n}</text>`;
                    if (didEmit) {
                        s += `<text x="${stackX + 76}" y="${y + 20}" fill="#73c991" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="11.2" font-weight="700">out.push(${n}) ✓</text>`;
                    } else if (steps >= 2) {
                        s += `<text x="${stackX + 76}" y="${y + 20}" fill="#8cc8ff" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="10.8">paused @ 2.</text>`;
                    }
                    let stepStr = "";
                    if (steps >= 1) stepStr += "1. ✓  ";
                    if (steps >= 2) stepStr += steps >= 3 ? `2. ✓  3. push(${n}) ✓` : `2. inc(${n - 1})…  3. wait`;
                    if (stepStr) {
                        s += `<text x="${stackX + 12}" y="${y + 42}" fill="${steps >= 3 ? "#73c991" : "#8cc8ff"}" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="10.6">${esc(stepStr)}</text>`;
                    }
                }
                s += `</g>`;

                // Emitted value badge:
                // - dec (PRE-WORK / N to 1): placed on the LEFT (Winding/Push side) in order #1:+5 ↑ #2:+4 ↑ ... ↑ #5:+1
                // - inc (POST-WORK / 1 to N): placed on the RIGHT (Unwinding/Pop side) in order #1:+1 ↓ #2:+2 ↓ ... ↓ #5:+5
                if (didEmit) {
                    const ord = mode === "dec" ? (N - n + 1) : n;
                    const badgeLabel = `#${ord}  +${n}`;
                    const bw = 64, bh = 23;
                    if (mode === "dec") {
                        const bx = 290;
                        const by = y + 16;
                        const fill = isJustAdded ? "rgba(224,175,104,0.32)" : "rgba(224,175,104,0.14)";
                        s += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="11.5" fill="${fill}" stroke="#e0af68" stroke-width="${isJustAdded ? 2 : 1.4}"/>`;
                        s += `<text x="${bx + bw / 2}" y="${by + 15.5}" fill="#f2c98a" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="10.8" font-weight="700" text-anchor="middle">${badgeLabel}</text>`;
                        if (n < N && emitted[n + 1]) {
                            const ax = bx + bw / 2;
                            const ay1 = frameY(n + 1) + 15;
                            const ay2 = by + bh + 2;
                            s += `<path d="M ${ax} ${ay1} L ${ax} ${ay2} M ${ax - 3.5} ${ay2 + 4.5} L ${ax} ${ay2} L ${ax + 3.5} ${ay2 + 4.5}" fill="none" stroke="#e0af68" stroke-width="1.4" opacity="0.8"/>`;
                        }
                    } else {
                        const bx = stackX + stackW + 14;
                        const by = y + 26;
                        const fill = isJustAdded ? "rgba(115,201,145,0.32)" : "rgba(115,201,145,0.14)";
                        s += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="11.5" fill="${fill}" stroke="#73c991" stroke-width="${isJustAdded ? 2 : 1.4}"/>`;
                        s += `<text x="${bx + bw / 2}" y="${by + 15.5}" fill="#73c991" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="10.8" font-weight="700" text-anchor="middle">${badgeLabel}</text>`;
                        if (n > 1 && emitted[n - 1]) {
                            const ax = bx + bw + 2;
                            const ay1 = frameY(n - 1) + 37;
                            const ay2 = by + 11.5;
                            const ctrlX = bx + bw + 18;
                            s += `<path d="M ${ax} ${ay1} C ${ctrlX} ${ay1}, ${ctrlX} ${ay2}, ${ax + 1} ${ay2}" fill="none" stroke="#73c991" stroke-width="1.5" opacity="0.85"/>`;
                            s += `<path d="M ${ax + 6} ${ay2 - 3.5} L ${ax + 1} ${ay2} L ${ax + 6} ${ay2 + 3.5}" fill="none" stroke="#73c991" stroke-width="1.5" opacity="0.85"/>`;
                        }
                    }
                }

                // Diagonal magenta strike-through + "wiped out" label when popped
                if (isWiped) {
                    s += `<line x1="${stackX + 6}" y1="${y + frameH - 8}" x2="${stackX + stackW + 12}" y2="${y + 11}" stroke="#e06c9f" stroke-width="2" stroke-linecap="round"/>`;
                    s += `<text x="${stackX + stackW + 16}" y="${y + 15}" fill="#e06c9f" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="10.2" font-weight="700">wiped out</text>`;
                    if (mode === "dec" && n > 0) {
                        s += `<text x="${stackX + stackW + 16}" y="${y + 34}" fill="#6d7986" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="9.8">(no work on pop)</text>`;
                    }
                }
            }
        }

        return svgHTML(W, H, s);
    };

    /* N6b. q-print-1-to-n-boxes (Q2: N to 1 Winding vs 1 to N Unwinding on n = 5) */
    VIZ["q-print-1-to-n-boxes"] = {
        title: "Call Stack Trace (n = 5): N to 1 (Pre-Work / Winding) vs 1 to N (Post-Work / Unwinding)",
        legend: [["lg-act", "active frame / pre-work"], ["lg-done", "post-work / appended"], ["lg-out", "wiped out (popped)"]],
        options: [
            { value: "n_to_1", label: "1. Decreasing N to 1 (Work While Pushing)" },
            { value: "1_to_n", label: "2. Increasing 1 to N (Work While Popping)" },
        ],
        build(opt = "n_to_1") {
            const frames = [];
            if (opt === "1_to_n") {
                const cfg = {
                    fnName: "inc",
                    mode: "inc",
                    N: 5,
                    callColor: "#4ec9b0",
                    dividerColor: "#4ec9b0",
                    emitColor: "#73c991",
                    codeLines: [
                        { text: "function inc(n, out) {", color: "#8cc8ff" },
                        { badge: "1.", text: "if (n === 0) {", step: 1 },
                        { text: "      return;", step: 1, color: "#73c991" },
                        { text: "  }", step: 1 },
                        { badge: "2.", text: "inc(n - 1, out); // call", step: 2 },
                        { badge: "3.", text: "out.push(n);     // post", step: 3 },
                        { text: "}", color: "#8cc8ff" },
                        { text: "" },
                        { text: "// caller (main)", color: "#6d7986", step: "main" },
                        { text: "const out = [];", step: "main", color: "#dce4ec" },
                        { text: "inc(5, out); // [1..5]", step: "main", color: "#73c991" },
                    ],
                };
                const snap = (state, note) => frames.push({ stage: orderCallStackSVG(cfg, state), note });
                snap({ activeStep: "main", pushedUpTo: null, activeFrame: "main", out: [], phase: "start", phaseText: "START: inc(5, out) — out.push(n) is AFTER the recursive call (Post-Work)" },
                    "<b>Start in <code>main</code>:</b> Initializes <code>const out = []</code> and calls <code>inc(5, out)</code>. Watch: nothing is pushed to <code>out</code> while winding!");

                const cs = {};
                for (let n = 5; n >= 1; n--) {
                    cs[n] = 2;
                    snap({ activeStep: 2, pushedUpTo: n, activeFrame: n, completedSteps: { ...cs }, out: [], phase: "wind_wait", phaseText: `↑ PHASE 1 (PUSHING n = ${n}): Recursing first — out is STILL EMPTY [ ]!` },
                        `<b>Push <code>inc(${n})</code>:</b> Step <code>1.</code> checks <code>${n} === 0</code> (No ✓). Step <code>2.</code> calls <code>inc(${n - 1})</code> <b>before</b> Step <code>3. out.push(${n})</code> — frame pauses and <code>out</code> stays <code>[]</code>!`);
                }

                cs[0] = 1;
                snap({ activeStep: 1, pushedUpTo: 0, activeFrame: 0, completedSteps: { ...cs }, out: [], phase: "base", phaseText: "◆ BASE CASE (n = 0): Peak depth reached — out is STILL [ ]! Now unwind ↓" },
                    "<b>Peak Depth (6 frames) — Base Case!</b> Frame <code>n = 0</code> hits Step <code>1. if (n === 0)</code> → <b>Yes</b>! Notice <code>out</code> is <b>still empty <code>[]</code></b>. Now LIFO unwinding begins!");

                const wiped = { 0: true };
                const emitted = {};
                const out = [];
                for (let n = 1; n <= 5; n++) {
                    cs[n] = 3;
                    emitted[n] = true;
                    out.push(n);
                    snap({ activeStep: 3, pushedUpTo: 0, activeFrame: n, completedSteps: { ...cs }, emitted: { ...emitted }, wiped: { ...wiped }, out: out.slice(), lastAdded: n, phase: "unwind_work", phaseText: `↓ PHASE 2 (POPPING n = ${n}): Resumes Step 3 → out.push(${n}) (#${n} emitted on RIGHT!)` },
                        `<b>Unwind <code>n = ${n}</code> (<code>n = ${n - 1}</code> wiped out):</b> Resumes after Step <code>2.</code> and runs Step <code>3. out.push(${n})</code> → <code>out = [${out.join(", ")}]</code>!`);
                    wiped[n] = true;
                }

                snap({ activeStep: "main", pushedUpTo: 0, activeFrame: "main", completedSteps: { ...cs }, emitted: { ...emitted }, wiped: { ...wiped }, out: out.slice(), mainDone: true, phase: "done", phaseText: "✓ DONE (POST-WORK): All 5 items pushed on the RIGHT while POPPING ↓ → [1, 2, 3, 4, 5]" },
                    "<b>Conclusion.</b> Work ran on the <b>RIGHT (Pop/Unwind)</b> side in LIFO order: <code>#1:+1 ↓ #2:+2 ↓ #3:+3 ↓ #4:+4 ↓ #5:+5</code> → <b><code>out = [1, 2, 3, 4, 5]</code></b>!");
                return frames;
            }

            // Default: n_to_1 (Decreasing — Pre-Work / Winding)
            const cfg = {
                fnName: "dec",
                mode: "dec",
                N: 5,
                callColor: "#e0af68",
                dividerColor: "#e0af68",
                emitColor: "#e0af68",
                codeLines: [
                    { text: "function dec(n, out) {", color: "#8cc8ff" },
                    { badge: "1.", text: "if (n === 0) {", step: 1 },
                    { text: "      return;", step: 1, color: "#73c991" },
                    { text: "  }", step: 1 },
                    { badge: "2.", text: "out.push(n);     // pre", step: 2 },
                    { badge: "3.", text: "dec(n - 1, out); // call", step: 3 },
                    { text: "} // return (no post-work)", color: "#8cc8ff", step: "ret" },
                    { text: "" },
                    { text: "// caller (main)", color: "#6d7986", step: "main" },
                    { text: "const out = [];", step: "main", color: "#dce4ec" },
                    { text: "dec(5, out); // [5..1]", step: "main", color: "#f2c98a" },
                ],
            };
            const snap = (state, note) => frames.push({ stage: orderCallStackSVG(cfg, state), note });
            snap({ activeStep: "main", pushedUpTo: null, activeFrame: "main", out: [], phase: "start", phaseText: "START: dec(5, out) — out.push(n) is BEFORE the recursive call (Pre-Work)" },
                "<b>Start in <code>main</code>:</b> Initializes <code>const out = []</code> and calls <code>dec(5, out)</code>. Watch: every value is pushed to <code>out</code> immediately while winding!");

            const cs = {};
            const emitted = {};
            const out = [];
            for (let n = 5; n >= 1; n--) {
                if (n < 5) cs[n + 1] = 3; // previous frame is now paused at Step 3 waiting for dec(n)
                cs[n] = 2; // current frame is executing Step 2 out.push(n) right now
                emitted[n] = true;
                out.push(n);
                const ord = 5 - n + 1;
                snap({ activeStep: 2, pushedUpTo: n, activeFrame: n, completedSteps: { ...cs }, emitted: { ...emitted }, out: out.slice(), lastAdded: n, phase: "wind_work", phaseText: `↑ PHASE 1 (PUSHING n = ${n}): Runs Step 2 → out.push(${n}) (#${ord} emitted on LEFT!)` },
                    `<b>Push <code>dec(${n})</code>:</b> Step <code>1.</code> checks <code>${n} === 0</code> (No ✓). Step <code>2.</code> <b>immediately</b> runs <code>out.push(${n})</code> → <code>out = [${out.join(", ")}]</code>, before calling Step <code>3. dec(${n - 1})</code>.`);
            }

            cs[1] = 3;
            cs[0] = 1;
            snap({ activeStep: 1, pushedUpTo: 0, activeFrame: 0, completedSteps: { ...cs }, emitted: { ...emitted }, out: out.slice(), phase: "base", phaseText: "◆ BASE CASE (n = 0): out = [5,4,3,2,1] ALREADY COMPLETE before unwinding starts!" },
                "<b>Peak Depth (6 frames) — Base Case!</b> Frame <code>n = 0</code> hits Step <code>1. if (n === 0)</code> → <b>Yes</b>! Notice <code>out = [5, 4, 3, 2, 1]</code> is <b>already finished</b> before a single frame pops!");

            const wiped = { 0: true };
            for (let n = 1; n <= 5; n++) {
                cs[n] = 4; // Step 3 returned; frame reaches closing `}` with zero post-work
                snap({ activeStep: "ret", pushedUpTo: 0, activeFrame: n, completedSteps: { ...cs }, emitted: { ...emitted }, wiped: { ...wiped }, out: out.slice(), phase: "unwind_noop", phaseText: `↓ PHASE 2 (POPPING n = ${n}): Nothing left after Step 3 — just wipes out (out unchanged)` },
                    `<b>Unwind <code>n = ${n}</code> (<code>n = ${n - 1}</code> wiped out):</b> Step <code>3. dec(${n - 1})</code> finished — there is <b>no code left</b> after the call, so frame <code>n = ${n}</code> pops with zero work.`);
                wiped[n] = true;
            }

            snap({ activeStep: "main", pushedUpTo: 0, activeFrame: "main", completedSteps: { ...cs }, emitted: { ...emitted }, wiped: { ...wiped }, out: out.slice(), mainDone: true, phase: "done", phaseText: "✓ DONE (PRE-WORK): All 5 items pushed on the LEFT while PUSHING ↑ → [5, 4, 3, 2, 1]" },
                "<b>Conclusion.</b> Work ran on the <b>LEFT (Push/Wind)</b> side: <code>#1:+5 ↑ #2:+4 ↑ #3:+3 ↑ #4:+2 ↑ #5:+1</code> → <b><code>out = [5, 4, 3, 2, 1]</code></b>! Switch the dropdown to <b>2. Increasing 1 to N</b> to see work shift to the RIGHT (Pop/Unwind) side.");
            return frames;
        },
    };

    /* Helper: Static Box-Reduction (IBH) 2-Box SVG Diagram for Q8 (Max) & Q9 (Reverse) */
    const ibhBoxDiagramSVG = (cfg) => {
        const { bigLabel, headText, tailText, hypCall, hypRet, combineExpr, finalAns, baseText } = cfg;
        const W = 700, H = 258;
        let s = "";

        // Top Big Box (size N)
        s += `<rect x="130" y="14" width="440" height="48" rx="10" fill="#0d1116" stroke="#8ea0b5" stroke-width="1.8"/>`;
        s += `<text x="148" y="33" fill="#94a0ad" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="10.5" font-weight="700">BIG INPUT (SIZE N)</text>`;
        s += `<text x="148" y="51" fill="#f3f8fc" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="13" font-weight="700">${esc(bigLabel)}</text>`;

        // Split arrows from Big Box -> Peeled Head (left) & Hypothesis Box (right)
        s += `<path d="M 220 62 L 165 96" fill="none" stroke="#e0af68" stroke-width="2"/>`;
        s += `<path d="M 164 89 L 165 96 L 172 94" fill="none" stroke="#e0af68" stroke-width="2"/>`;
        s += `<text x="172" y="82" fill="#e0af68" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="10.5" font-weight="700" text-anchor="end">peel 1</text>`;

        s += `<path d="M 430 62 L 485 96" fill="none" stroke="#8cc8ff" stroke-width="2"/>`;
        s += `<path d="M 478 94 L 485 96 L 486 89" fill="none" stroke="#8cc8ff" stroke-width="2"/>`;
        s += `<text x="480" y="82" fill="#8cc8ff" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="10.5" font-weight="700">H: Hypothesis (trust!)</text>`;

        // Left Box: Peeled Head
        s += `<rect x="44" y="100" width="210" height="58" rx="10" fill="rgba(224,175,104,0.12)" stroke="#e0af68" stroke-width="1.8"/>`;
        s += `<text x="149" y="121" fill="#e0af68" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="10.5" font-weight="700" text-anchor="middle">PEELED HEAD (1 PIECE)</text>`;
        s += `<text x="149" y="143" fill="#f3f8fc" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="13.5" font-weight="700" text-anchor="middle">${esc(headText)}</text>`;

        // Right Box: Trusted N-1 Black Box
        s += `<rect x="308" y="100" width="348" height="58" rx="10" fill="rgba(140,200,255,0.12)" stroke="#8cc8ff" stroke-width="1.8"/>`;
        s += `<text x="482" y="120" fill="#8cc8ff" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="10.5" font-weight="700" text-anchor="middle">SMALLER BLACK BOX (SIZE N - 1): ${esc(tailText)}</text>`;
        s += `<text x="482" y="143" fill="#f3f8fc" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="13" font-weight="700" text-anchor="middle">${esc(hypCall)}  →  ${esc(hypRet)}</text>`;

        // Merge arrows into Induction Combine Box
        s += `<path d="M 149 158 L 149 180 L 285 180 L 285 194" fill="none" stroke="#73c991" stroke-width="2"/>`;
        s += `<path d="M 482 158 L 482 180 L 365 180 L 365 194" fill="none" stroke="#73c991" stroke-width="2"/>`;
        s += `<path d="M 280 189 L 285 195 L 290 189 M 360 189 L 365 195 L 370 189" fill="none" stroke="#73c991" stroke-width="2"/>`;

        // Bottom Combine Box (Induction)
        s += `<rect x="130" y="196" width="390" height="46" rx="10" fill="rgba(115,201,145,0.14)" stroke="#73c991" stroke-width="1.8"/>`;
        s += `<text x="325" y="214" fill="#73c991" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="10.5" font-weight="700" text-anchor="middle">I: INDUCTION (COMBINE)</text>`;
        s += `<text x="325" y="233" fill="#f3f8fc" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="13" font-weight="700" text-anchor="middle">${esc(combineExpr)}  =  ${esc(finalAns)}</text>`;

        // Base Case pill on bottom-right
        s += `<rect x="536" y="196" width="148" height="46" rx="10" fill="#0d1116" stroke="#c586c0" stroke-width="1.5"/>`;
        s += `<text x="610" y="214" fill="#c586c0" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="10" font-weight="700" text-anchor="middle">B: BASE CASE</text>`;
        s += `<text x="610" y="232" fill="#dce4ec" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="11" font-weight="700" text-anchor="middle">${esc(baseText)}</text>`;

        return svgHTML(W, H, s);
    };

    /* Topic 2 Theory Static Colorful SVG Diagrams */
    const lens1CallStackDiagramSVG = () => {
        const W = 700, H = 266;
        const F = 'font-family="ui-monospace,SFMono-Regular,Consolas,monospace"';
        let s = "";

        // Column headers
        s += `<text x="180" y="22" fill="#e0af68" ${F} font-size="11" font-weight="700" text-anchor="middle">↑ WINDING (PUSH UPWARD)</text>`;
        s += `<text x="530" y="22" fill="#73c991" ${F} font-size="11" font-weight="700" text-anchor="middle">↓ UNWINDING (SUBSTITUTE &amp; POP)</text>`;

        // Left upward arrow
        s += `<path d="M 18 202 L 18 44" fill="none" stroke="#e0af68" stroke-width="2"/>`;
        s += `<path d="M 13 51 L 18 43 L 23 51" fill="none" stroke="#e0af68" stroke-width="2"/>`;

        // Right downward arrow
        s += `<path d="M 684 44 L 684 202" fill="none" stroke="#73c991" stroke-width="2"/>`;
        s += `<path d="M 679 195 L 684 203 L 689 195" fill="none" stroke="#73c991" stroke-width="2"/>`;

        const rows = [
            {
                y: 38,
                lStroke: "#c586c0", lFill: "rgba(197,134,192,0.14)", lTag: "TOP FRAME — BASE CASE", lMain: "sum_odds(1)  →  ret 1",
                rStroke: "#c586c0", rFill: "rgba(197,134,192,0.10)", rTag: "POPPED #1", rMain: "returns 1  (popped!)",
            },
            {
                y: 98,
                lStroke: "#8cc8ff", lFill: "rgba(140,200,255,0.12)", lTag: "FRAME 2 — PAUSED", lMain: "sum_odds(3):  3 + [waiting]",
                rStroke: "#73c991", rFill: "rgba(115,201,145,0.12)", rTag: "POPPED #2", rMain: "3 + 1 = 4  (popped!)",
            },
            {
                y: 158,
                lStroke: "#e0af68", lFill: "rgba(224,175,104,0.12)", lTag: "FRAME 1 — BOTTOM CALLER", lMain: "sum_odds(5):  5 + [waiting]",
                rStroke: "#73c991", rFill: "rgba(115,201,145,0.18)", rTag: "FINAL RESULT", rMain: "5 + 4 = 9  (final answer!)",
            },
        ];

        rows.forEach((r) => {
            const cy = r.y + 24;
            // Left stack box
            s += `<rect x="34" y="${r.y}" width="292" height="48" rx="9" fill="${r.lFill}" stroke="${r.lStroke}" stroke-width="1.8"/>`;
            s += `<text x="180" y="${r.y + 17}" fill="${r.lStroke}" ${F} font-size="9.5" font-weight="700" text-anchor="middle">${esc(r.lTag)}</text>`;
            s += `<text x="180" y="${r.y + 36}" fill="#f3f8fc" ${F} font-size="12.5" font-weight="700" text-anchor="middle">${esc(r.lMain)}</text>`;

            // Connecting arrow
            s += `<path d="M 332 ${cy} L 386 ${cy}" fill="none" stroke="#73c991" stroke-width="2" stroke-dasharray="4 3"/>`;
            s += `<path d="M 380 ${cy - 5} L 388 ${cy} L 380 ${cy + 5}" fill="none" stroke="#73c991" stroke-width="2"/>`;

            // Right unwind box
            s += `<rect x="394" y="${r.y}" width="274" height="48" rx="9" fill="${r.rFill}" stroke="${r.rStroke}" stroke-width="1.8"/>`;
            s += `<text x="531" y="${r.y + 17}" fill="${r.rStroke}" ${F} font-size="9.5" font-weight="700" text-anchor="middle">${esc(r.rTag)}</text>`;
            s += `<text x="531" y="${r.y + 36}" fill="#f3f8fc" ${F} font-size="12.5" font-weight="700" text-anchor="middle">${esc(r.rMain)}</text>`;
        });

        // Bottom metric pill
        s += `<rect x="34" y="222" width="634" height="30" rx="8" fill="#0d1116" stroke="#8ea0b5" stroke-width="1.4"/>`;
        s += `<text x="351" y="241" fill="#dce4ec" ${F} font-size="11.5" font-weight="700" text-anchor="middle">Peak stack height = 3 frames  ⇒  Space Complexity = O(N)</text>`;

        return svgHTML(W, H, s);
    };

    const lens2RecursionTreeDiagramSVG = () => {
        const W = 720, H = 318;
        const F = 'font-family="ui-monospace,SFMono-Regular,Consolas,monospace"';
        let s = "";

        const nodes = {
            n1: { x: 360, y: 34, w: 122, h: 36, lbl: "#1 fib(4)", sub: "ret 2+1=3", stroke: "#8cc8ff", fill: "rgba(140,200,255,0.14)", subC: "#73c991" },
            n2: { x: 205, y: 106, w: 116, h: 36, lbl: "#2 fib(3)", sub: "ret 2", stroke: "#8cc8ff", fill: "rgba(140,200,255,0.12)", subC: "#8cc8ff" },
            n7: { x: 535, y: 106, w: 132, h: 36, lbl: "#7 fib(2) ★", sub: "ret 1  (DUP!)", stroke: "#e0af68", fill: "rgba(224,175,104,0.16)", subC: "#e0af68" },
            n3: { x: 120, y: 178, w: 128, h: 36, lbl: "#3 fib(2) ★", sub: "ret 1  (DUP!)", stroke: "#e0af68", fill: "rgba(224,175,104,0.16)", subC: "#e0af68" },
            n6: { x: 290, y: 178, w: 104, h: 36, lbl: "#6 fib(1)", sub: "base = 1", stroke: "#73c991", fill: "rgba(115,201,145,0.14)", subC: "#73c991" },
            n8: { x: 472, y: 178, w: 104, h: 36, lbl: "#8 fib(1)", sub: "base = 1", stroke: "#73c991", fill: "rgba(115,201,145,0.14)", subC: "#73c991" },
            n9: { x: 604, y: 178, w: 104, h: 36, lbl: "#9 fib(0)", sub: "base = 0", stroke: "#73c991", fill: "rgba(115,201,145,0.14)", subC: "#73c991" },
            n4: { x: 66, y: 244, w: 102, h: 34, lbl: "#4 fib(1)", sub: "base = 1", stroke: "#73c991", fill: "rgba(115,201,145,0.14)", subC: "#73c991" },
            n5: { x: 180, y: 244, w: 102, h: 34, lbl: "#5 fib(0)", sub: "base = 0", stroke: "#73c991", fill: "rgba(115,201,145,0.14)", subC: "#73c991" },
        };

        const edges = [
            ["n1", "n2", "#8cc8ff"], ["n1", "n7", "#e0af68"],
            ["n2", "n3", "#e0af68"], ["n2", "n6", "#8cc8ff"],
            ["n3", "n4", "#73c991"], ["n3", "n5", "#73c991"],
            ["n7", "n8", "#e0af68"], ["n7", "n9", "#e0af68"],
        ];

        edges.forEach(([a, b, col]) => {
            const A = nodes[a], B = nodes[b];
            s += `<line x1="${A.x}" y1="${A.y + A.h / 2}" x2="${B.x}" y2="${B.y - B.h / 2}" stroke="${col}" stroke-width="1.8" opacity="0.85"/>`;
        });

        // Duplicate callout badge next to n7
        s += `<text x="608" y="96" fill="#e0af68" ${F} font-size="9.5" font-weight="700" text-anchor="start">← DUPLICATE</text>`;
        s += `<text x="608" y="109" fill="#e0af68" ${F} font-size="9.5" font-weight="700" text-anchor="start">   SUBTREE!</text>`;

        // Root return callout
        s += `<text x="434" y="38" fill="#73c991" ${F} font-size="11" font-weight="700" text-anchor="start">→ returns 2 + 1 = 3</text>`;

        Object.values(nodes).forEach((n) => {
            s += `<rect x="${n.x - n.w / 2}" y="${n.y - n.h / 2}" width="${n.w}" height="${n.h}" rx="9" fill="${n.fill}" stroke="${n.stroke}" stroke-width="1.8"/>`;
            s += `<text x="${n.x}" y="${n.y - 3}" fill="#f3f8fc" ${F} font-size="11.5" font-weight="700" text-anchor="middle">${esc(n.lbl)}</text>`;
            s += `<text x="${n.x}" y="${n.y + 11}" fill="${n.subC}" ${F} font-size="9.5" font-weight="700" text-anchor="middle">${esc(n.sub)}</text>`;
        });

        // Bottom 3 insight pills
        const pills = [
            { x: 14, w: 218, stroke: "#8cc8ff", fill: "rgba(140,200,255,0.08)", txt: "Time: 9 nodes → O(1.618^N)" },
            { x: 244, w: 204, stroke: "#c586c0", fill: "rgba(197,134,192,0.08)", txt: "Space: height 4 → O(N)" },
            { x: 460, w: 246, stroke: "#e0af68", fill: "rgba(224,175,104,0.10)", txt: "★ Dup fib(2) → Memoize O(N)!" },
        ];
        pills.forEach((p) => {
            s += `<rect x="${p.x}" y="278" width="${p.w}" height="28" rx="7" fill="${p.fill}" stroke="${p.stroke}" stroke-width="1.4"/>`;
            s += `<text x="${p.x + p.w / 2}" y="296" fill="${p.stroke}" ${F} font-size="10.5" font-weight="700" text-anchor="middle">${esc(p.txt)}</text>`;
        });

        return svgHTML(W, H, s);
    };

    const lens3DecisionTreeDiagramSVG = () => {
        const W = 700, H = 294;
        const F = 'font-family="ui-monospace,SFMono-Regular,Consolas,monospace"';
        let s = "";

        const nodes = {
            r:  { x: 350, y: 34, w: 174, h: 38, lbl: 'out="" | in="ab"', tag: "ROOT STATE", stroke: "#8ea0b5", fill: "#0d1116", tagC: "#94a0ad" },
            l:  { x: 178, y: 116, w: 164, h: 38, lbl: 'out="a" | in="b"', tag: "CHOSE 'a'", stroke: "#8cc8ff", fill: "rgba(140,200,255,0.12)", tagC: "#8cc8ff" },
            ri: { x: 522, y: 116, w: 164, h: 38, lbl: 'out="" | in="b"', tag: "SKIPPED 'a'", stroke: "#8cc8ff", fill: "rgba(140,200,255,0.12)", tagC: "#8cc8ff" },
            l1: { x: 92,  y: 204, w: 138, h: 42, lbl: 'out="ab" | ""', tag: "LEAF!", stroke: "#73c991", fill: "rgba(115,201,145,0.15)", tagC: "#73c991" },
            l2: { x: 264, y: 204, w: 138, h: 42, lbl: 'out="a" | ""', tag: "LEAF!", stroke: "#73c991", fill: "rgba(115,201,145,0.15)", tagC: "#73c991" },
            r1: { x: 436, y: 204, w: 138, h: 42, lbl: 'out="b" | ""', tag: "LEAF!", stroke: "#73c991", fill: "rgba(115,201,145,0.15)", tagC: "#73c991" },
            r2: { x: 608, y: 204, w: 138, h: 42, lbl: 'out="" | ""', tag: "LEAF!", stroke: "#73c991", fill: "rgba(115,201,145,0.15)", tagC: "#73c991" },
        };

        const edges = [
            { a: "r",  b: "l",  lbl: "pick 'a'", col: "#e0af68", dx: -36, dy: -4 },
            { a: "r",  b: "ri", lbl: "skip 'a'", col: "#c586c0", dx: 36,  dy: -4 },
            { a: "l",  b: "l1", lbl: "pick 'b'", col: "#e0af68", dx: -32, dy: 0 },
            { a: "l",  b: "l2", lbl: "skip 'b'", col: "#c586c0", dx: 32,  dy: 0 },
            { a: "ri", b: "r1", lbl: "pick 'b'", col: "#e0af68", dx: -32, dy: 0 },
            { a: "ri", b: "r2", lbl: "skip 'b'", col: "#c586c0", dx: 32,  dy: 0 },
        ];

        edges.forEach((e) => {
            const A = nodes[e.a], B = nodes[e.b];
            const x1 = A.x, y1 = A.y + A.h / 2;
            const x2 = B.x, y2 = B.y - B.h / 2;
            s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${e.col}" stroke-width="2"/>`;
            const mx = (x1 + x2) / 2 + e.dx;
            const my = (y1 + y2) / 2 + e.dy;
            s += `<text x="${mx}" y="${my}" fill="${e.col}" ${F} font-size="10.5" font-weight="700" text-anchor="middle">${esc(e.lbl)}</text>`;
        });

        Object.values(nodes).forEach((n) => {
            s += `<rect x="${n.x - n.w / 2}" y="${n.y - n.h / 2}" width="${n.w}" height="${n.h}" rx="9" fill="${n.fill}" stroke="${n.stroke}" stroke-width="1.8"/>`;
            s += `<text x="${n.x}" y="${n.y - 4}" fill="${n.tagC}" ${F} font-size="9" font-weight="700" text-anchor="middle">${esc(n.tag)}</text>`;
            s += `<text x="${n.x}" y="${n.y + 11}" fill="#f3f8fc" ${F} font-size="11.5" font-weight="700" text-anchor="middle">${esc(n.lbl)}</text>`;
        });

        // Bottom caption bar
        s += `<rect x="23" y="254" width="654" height="28" rx="8" fill="#0d1116" stroke="#8ea0b5" stroke-width="1.4"/>`;
        s += `<text x="350" y="272" fill="#dce4ec" ${F} font-size="10.8" font-weight="700" text-anchor="middle">Every edge = 1 choice in code (Choose ↓ / Unchoose ↑)  •  Every leaf (in == "") = 1 answer</text>`;

        return svgHTML(W, H, s);
    };

    const fourLensesCompareSVG = () => {
        const W = 720, H = 228;
        const F = 'font-family="ui-monospace,SFMono-Regular,Consolas,monospace"';
        let s = "";

        const cards = [
            { x: 10,  col: "#e0af68", fill: "rgba(224,175,104,0.08)", title: "1. CALL STACK", foot1: "Linear recursion,", foot2: "order & debugging" },
            { x: 188, col: "#8cc8ff", fill: "rgba(140,200,255,0.08)", title: "2. RECURSION TREE", foot1: "Time/Space &", foot2: "Memoization DAGs" },
            { x: 366, col: "#73c991", fill: "rgba(115,201,145,0.08)", title: "3. DECISION TREE", foot1: "Backtracking", foot2: "(edges = choices)" },
            { x: 544, col: "#c586c0", fill: "rgba(197,134,192,0.08)", title: "4. BOX REDUCTION", foot1: "Designing clean", foot2: "recurrences (IBH)" },
        ];

        cards.forEach((c) => {
            s += `<rect x="${c.x}" y="10" width="166" height="208" rx="10" fill="${c.fill}" stroke="${c.col}" stroke-width="1.6"/>`;
            s += `<text x="${c.x + 83}" y="30" fill="${c.col}" ${F} font-size="10.5" font-weight="700" text-anchor="middle">${esc(c.title)}</text>`;
            s += `<line x1="${c.x + 12}" y1="39" x2="${c.x + 154}" y2="39" stroke="${c.col}" stroke-opacity="0.35" stroke-width="1"/>`;
            s += `<line x1="${c.x + 12}" y1="172" x2="${c.x + 154}" y2="172" stroke="${c.col}" stroke-opacity="0.35" stroke-width="1"/>`;
            s += `<text x="${c.x + 83}" y="191" fill="#dce4ec" ${F} font-size="10" font-weight="700" text-anchor="middle">${esc(c.foot1)}</text>`;
            s += `<text x="${c.x + 83}" y="206" fill="#94a0ad" ${F} font-size="10" font-weight="700" text-anchor="middle">${esc(c.foot2)}</text>`;
        });

        // Card 1 mini-diagram: vertical call stack boxes
        [
            { y: 50, txt: "f(1) → 1", st: "#73c991" },
            { y: 90, txt: "f(2) = 2 * ?", st: "#e0af68" },
            { y: 130, txt: "f(3) = 3 * ?", st: "#e0af68" },
        ].forEach((b) => {
            s += `<rect x="26" y="${b.y}" width="134" height="28" rx="6" fill="#0d1116" stroke="${b.st}" stroke-width="1.4"/>`;
            s += `<text x="93" y="${b.y + 18}" fill="#f3f8fc" ${F} font-size="10.5" font-weight="700" text-anchor="middle">${esc(b.txt)}</text>`;
        });

        // Card 2 mini-diagram: recursion tree with duplicate highlight
        s += `<line x1="271" y1="68" x2="236" y2="96" stroke="#8cc8ff" stroke-width="1.5"/>`;
        s += `<line x1="271" y1="68" x2="306" y2="96" stroke="#e0af68" stroke-width="1.5"/>`;
        s += `<line x1="236" y1="118" x2="216" y2="142" stroke="#e0af68" stroke-width="1.5"/>`;
        s += `<line x1="236" y1="118" x2="256" y2="142" stroke="#73c991" stroke-width="1.5"/>`;
        [
            { x: 271, y: 58, w: 48, txt: "f(4)", st: "#8cc8ff" },
            { x: 236, y: 106, w: 48, txt: "f(3)", st: "#8cc8ff" },
            { x: 306, y: 106, w: 56, txt: "f(2)★", st: "#e0af68" },
            { x: 216, y: 152, w: 54, txt: "f(2)★", st: "#e0af68" },
            { x: 266, y: 152, w: 42, txt: "f(1)", st: "#73c991" },
        ].forEach((n) => {
            s += `<rect x="${n.x - n.w / 2}" y="${n.y - 11}" width="${n.w}" height="22" rx="6" fill="#0d1116" stroke="${n.st}" stroke-width="1.4"/>`;
            s += `<text x="${n.x}" y="${n.y + 3}" fill="#f3f8fc" ${F} font-size="9.5" font-weight="700" text-anchor="middle">${esc(n.txt)}</text>`;
        });

        // Card 3 mini-diagram: decision tree
        s += `<line x1="449" y1="68" x2="412" y2="96" stroke="#e0af68" stroke-width="1.5"/>`;
        s += `<line x1="449" y1="68" x2="486" y2="96" stroke="#c586c0" stroke-width="1.5"/>`;
        s += `<line x1="412" y1="118" x2="390" y2="142" stroke="#e0af68" stroke-width="1.5"/>`;
        s += `<line x1="412" y1="118" x2="432" y2="142" stroke="#c586c0" stroke-width="1.5"/>`;
        s += `<line x1="486" y1="118" x2="468" y2="142" stroke="#e0af68" stroke-width="1.5"/>`;
        s += `<line x1="486" y1="118" x2="508" y2="142" stroke="#c586c0" stroke-width="1.5"/>`;
        [
            { x: 449, y: 58, w: 72, txt: '""|"ab"', st: "#8ea0b5" },
            { x: 412, y: 106, w: 62, txt: '"a"|"b"', st: "#8cc8ff" },
            { x: 486, y: 106, w: 60, txt: '""|"b"', st: "#8cc8ff" },
            { x: 390, y: 152, w: 34, txt: '"ab"', st: "#73c991" },
            { x: 430, y: 152, w: 30, txt: '"a"', st: "#73c991" },
            { x: 468, y: 152, w: 30, txt: '"b"', st: "#73c991" },
            { x: 506, y: 152, w: 30, txt: '""', st: "#73c991" },
        ].forEach((n) => {
            s += `<rect x="${n.x - n.w / 2}" y="${n.y - 11}" width="${n.w}" height="22" rx="6" fill="#0d1116" stroke="${n.st}" stroke-width="1.4"/>`;
            s += `<text x="${n.x}" y="${n.y + 3}" fill="#f3f8fc" ${F} font-size="9" font-weight="700" text-anchor="middle">${esc(n.txt)}</text>`;
        });

        // Card 4 mini-diagram: box reduction IBH
        s += `<rect x="558" y="48" width="138" height="26" rx="6" fill="#0d1116" stroke="#8ea0b5" stroke-width="1.4"/>`;
        s += `<text x="627" y="65" fill="#f3f8fc" ${F} font-size="9.5" font-weight="700" text-anchor="middle">[ head | tail(N-1) ]</text>`;
        s += `<line x1="590" y1="74" x2="584" y2="94" stroke="#e0af68" stroke-width="1.5"/>`;
        s += `<line x1="654" y1="74" x2="660" y2="94" stroke="#8cc8ff" stroke-width="1.5"/>`;
        s += `<rect x="556" y="94" width="56" height="24" rx="6" fill="#0d1116" stroke="#e0af68" stroke-width="1.4"/>`;
        s += `<text x="584" y="110" fill="#e0af68" ${F} font-size="9" font-weight="700" text-anchor="middle">head</text>`;
        s += `<rect x="620" y="94" width="78" height="24" rx="6" fill="#0d1116" stroke="#8cc8ff" stroke-width="1.4"/>`;
        s += `<text x="659" y="110" fill="#8cc8ff" ${F} font-size="9" font-weight="700" text-anchor="middle">trust ans</text>`;
        s += `<line x1="584" y1="118" x2="612" y2="138" stroke="#73c991" stroke-width="1.5"/>`;
        s += `<line x1="659" y1="118" x2="642" y2="138" stroke="#73c991" stroke-width="1.5"/>`;
        s += `<rect x="558" y="138" width="138" height="24" rx="6" fill="rgba(115,201,145,0.14)" stroke="#73c991" stroke-width="1.4"/>`;
        s += `<text x="627" y="154" fill="#f3f8fc" ${F} font-size="9.5" font-weight="700" text-anchor="middle">combine(head, ans)</text>`;

        return svgHTML(W, H, s);
    };

    /* Hydrate static whiteboard-style Diagrams for Topic 2 Theory & IBH questions (Q8-Q9) */
    const hydrateStaticCallStackDiagrams = () => {
        const map = {
            "t2-lens1-call-stack": {
                title: "Lens 1 Example — Call Stack Boxes for sum_odds(5) = 5 + 3 + 1",
                render: lens1CallStackDiagramSVG,
            },
            "t2-lens2-recursion-tree": {
                title: "Lens 2 Example — Recursion Tree for fib(4) (DFS Order #1..#9, Duplicates Marked ★)",
                render: lens2RecursionTreeDiagramSVG,
            },
            "t2-lens3-decision-tree": {
                title: 'Lens 3 Example — Input-Output Decision Tree for Subsets of "ab"',
                render: lens3DecisionTreeDiagramSVG,
            },
            "t2-lens4-box-reduction": {
                title: 'Lens 4 Example — Box-Reduction (IBH) Diagram for Reversing "cat" → "tac"',
                render: () => ibhBoxDiagramSVG({
                    bigLabel: '[ "c"  |  "at" (size N - 1) ]',
                    headText: 's[0] = "c"',
                    tailText: '"at"',
                    hypCall: 'reverse("at")',
                    hypRet: '"ta"',
                    combineExpr: '"ta" + "c"',
                    finalAns: '"tac"',
                    baseText: 'len(s) <= 1 → s',
                }),
            },
            "t2-four-lenses-compare": {
                title: "Side-by-Side Comparison of All 4 Visual Lenses",
                render: fourLensesCompareSVG,
            },
            "ibh-max": {
                title: "Complete Box-Reduction (IBH) Diagram — find_max([3, 9, 2, 7, 5]) → 9",
                render: () => ibhBoxDiagramSVG({
                    bigLabel: "[ 3  |  9, 2, 7, 5 ]",
                    headText: "arr[0] = 3",
                    tailText: "[9, 2, 7, 5]",
                    hypCall: "find_max([9, 2, 7, 5])",
                    hypRet: "9",
                    combineExpr: "max(3, 9)",
                    finalAns: "9",
                    baseText: "[5] → 5",
                }),
            },
            "ibh-rev": {
                title: 'Complete Box-Reduction (IBH) Diagram — reverse("hello") → "olleh"',
                render: () => ibhBoxDiagramSVG({
                    bigLabel: '[ "h"  |  "ello" ]',
                    headText: "s[0] = 'h'",
                    tailText: '"ello"',
                    hypCall: 'reverse("ello")',
                    hypRet: '"olle"',
                    combineExpr: '"olle" + "h"',
                    finalAns: '"olleh"',
                    baseText: '"o" → "o"',
                }),
            },
        };
        document.querySelectorAll(".cs-diagram[data-cs-diagram]").forEach((el) => {
            const spec = map[el.dataset.csDiagram];
            if (!spec) return;
            let stageHTML = "";
            if (spec.render) {
                stageHTML = spec.render();
            } else if (VIZ[spec.vizKey]) {
                const frames = VIZ[spec.vizKey].build(spec.opt);
                stageHTML = frames[frames.length - 1].stage;
            }
            if (!stageHTML) return;
            el.innerHTML =
                `<div class="cs-diagram-title">${esc(spec.title)}</div>` +
                `<div class="cs-diagram-stage">${stageHTML}</div>`;
        });
    };
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", hydrateStaticCallStackDiagrams);
    } else {
        hydrateStaticCallStackDiagrams();
    }

    /* N7. q-box-reduction-max (Q8: [3, 9, 2, 7, 5] -> 9) */
    VIZ["q-box-reduction-max"] = {
        title: "Box Reduction (IBH): Find Maximum of [3, 9, 2, 7, 5] -> 9",
        legend: [["lg-act", "peeled head element"], ["lg-cmp", "trusted smaller box"], ["lg-done", "bubbled maximum"]],
        build() {
            const src = [
                "function findMax(arr, idx = 0) {",
                "  if (idx === arr.length - 1) return arr[idx]; // Base (B)",
                "  const restMax = findMax(arr, idx + 1);       // Hypothesis (H)",
                "  return Math.max(arr[idx], restMax);          // Induction (I)",
                "}",
            ];
            return [
                { stage: stackHTML(codeHTML(src, { 2: "is-act" }), cellsHTML(["3", "9", "2", "7", "5"], { 0: "is-active", 1: "is-cmp", 2: "is-cmp", 3: "is-cmp", 4: "is-cmp" }, { 0: "head=3", 2: "trust suffix box" })), note: "<b>Hypothesis:</b> Peel head <code>3</code>; trust <code>findMax(arr, 1)</code> on <code>[9, 2, 7, 5]</code> to return <code>9</code>." },
                { stage: stackHTML(codeHTML(src, { 2: "is-act" }), cellsHTML(["3", "9", "2", "7", "5"], { 0: "is-dim", 1: "is-active", 2: "is-cmp", 3: "is-cmp", 4: "is-cmp" }, { 1: "head=9", 3: "smaller box" })), note: "Shrink box: peel <code>9</code>; recurse <code>findMax(arr, 2)</code> on <code>[2, 7, 5]</code>." },
                { stage: stackHTML(codeHTML(src, { 2: "is-act" }), cellsHTML(["3", "9", "2", "7", "5"], { 0: "is-dim", 1: "is-dim", 2: "is-active", 3: "is-cmp", 4: "is-cmp" }, { 2: "head=2", 4: "smaller box" })), note: "Shrink box: peel <code>2</code>; recurse <code>findMax(arr, 3)</code> on <code>[7, 5]</code>." },
                { stage: stackHTML(codeHTML(src, { 1: "is-cmp" }), cellsHTML(["3", "9", "2", "7", "5"], { 0: "is-dim", 1: "is-dim", 2: "is-dim", 3: "is-dim", 4: "is-done" }, { 4: "BASE -> 5" })), note: "<b>Base Case (B):</b> 1-element box <code>[5]</code> at <code>idx === 4</code> returns <code>5</code> immediately!" },
                { stage: stackHTML(codeHTML(src, { 3: "is-cmp" }), cellsHTML(["3", "9", "2", "7", "5"], { 3: "is-done", 4: "is-done" }, { 3: "max(7,5)=7" })), note: "<b>Induction (I):</b> Unwind <code>idx = 3</code> → <code>Math.max(7, 5) = 7</code>." },
                { stage: stackHTML(codeHTML(src, { 3: "is-cmp" }), cellsHTML(["3", "9", "7", "7", "5"], { 2: "is-done", 3: "is-done", 4: "is-done" }, { 2: "max(2,7)=7" })), note: "Unwind <code>idx = 2</code> → <code>Math.max(2, 7) = 7</code>." },
                { stage: stackHTML(codeHTML(src, { 3: "is-cmp" }), cellsHTML(["3", "9", "7", "7", "5"], { 1: "is-done", 2: "is-done", 3: "is-done", 4: "is-done" }, { 1: "max(9,7)=9" })), note: "Unwind <code>idx = 1</code> → <code>Math.max(9, 7) = 9</code>." },
                { stage: stackHTML(codeHTML(src, { 3: "is-cmp" }), cellsHTML(["9", "9", "7", "7", "5"], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done", 4: "is-done" }, { 0: "max(3,9)=9" })), note: "<b>Conclusion.</b> Root combines <code>Math.max(3, 9) = 9</code>! Box-Reduction solves array max in <code>O(N)</code> time and <code>O(N)</code> stack depth." },
            ];
        },
    };

    /* N7b. q-box-reduction-reverse (Q9: "hello" -> "olleh") */
    VIZ["q-box-reduction-reverse"] = {
        title: 'Box Reduction (IBH): Reverse "hello" -> "olleh"',
        legend: [["lg-act", "peeled first char"], ["lg-cmp", "smaller suffix box"], ["lg-done", "reversed result"]],
        build() {
            const src = [
                "function reverseStrIBH(s) {",
                "  if (s.length <= 1) return s;               // Base (B)",
                "  const restRev = reverseStrIBH(s.slice(1)); // Hypothesis (H)",
                "  return restRev + s[0];                     // Induction (I)",
                "}",
            ];
            const view = (boxStr, head, resStr, marks) => stackHTML(
                codeHTML(src, marks),
                panesHTML([
                    { title: "Current Box", items: [{ text: `"${boxStr}"`, cls: boxStr.length <= 1 ? "is-done" : "is-cmp" }] },
                    { title: "Peeled Head", empty: "—", items: head ? [{ text: `'${head}'`, cls: "is-act" }] : [] },
                    { title: "Returned Reverse", empty: "waiting...", items: resStr ? [{ text: `"${resStr}"`, cls: "is-done" }] : [] },
                ])
            );
            return [
                { stage: view("hello", "h", "", { 2: "is-act" }), note: '<b>Hypothesis:</b> Peel <code>\'h\'</code> from <code>"hello"</code>; trust <code>reverseStrIBH("ello")</code> to return <code>"olle"</code>.' },
                { stage: view("ello", "e", "", { 2: "is-act" }), note: 'Shrink box: peel <code>\'e\'</code> from <code>"ello"</code>; recurse on <code>"llo"</code>.' },
                { stage: view("llo", "l", "", { 2: "is-act" }), note: 'Shrink box: peel <code>\'l\'</code> from <code>"llo"</code>; recurse on <code>"lo"</code>.' },
                { stage: view("lo", "l", "", { 2: "is-act" }), note: 'Shrink box: peel <code>\'l\'</code> from <code>"lo"</code>; recurse on <code>"o"</code>.' },
                { stage: view("o", "", "o", { 1: "is-cmp" }), note: '<b>Base Case (B):</b> 1-char box <code>"o"</code> is already reversed → returns <code>"o"</code>!' },
                { stage: view("lo", "l", "ol", { 3: "is-cmp" }), note: '<b>Induction (I):</b> Glue peeled <code>\'l\'</code> to back of <code>"o"</code> → <code>"ol"</code>.' },
                { stage: view("llo", "l", "oll", { 3: "is-cmp" }), note: 'Glue peeled <code>\'l\'</code> to back of <code>"ol"</code> → <code>"oll"</code>.' },
                { stage: view("ello", "e", "olle", { 3: "is-cmp" }), note: 'Glue peeled <code>\'e\'</code> to back of <code>"oll"</code> → <code>"olle"</code>.' },
                { stage: view("hello", "h", "olleh", { 3: "is-cmp" }), note: '<b>Conclusion.</b> Root glues <code>\'h\'</code> onto <code>"olle"</code> → <code>"olleh"</code>! Use Solution 2 (index pointer + array join) to avoid <code>O(N²)</code> string slicing.' },
            ];
        },
    };

    /* N8. q-count-zeros-edge */
    VIZ["q-count-zeros-edge"] = {
        title: "Count Zeros in 10205 & Edge Case n = 0 (Single-Digit Base Guard)",
        legend: [["lg-done", "zero digit (+1)"], ["lg-act", "peeling n % 10"]],
        build() {
            return [
                { stage: cellsHTML(["1", "0", "2", "0", "5"], { 4: "is-active" }, { 4: "5!=0 (+0)" }), note: "<code>10205 % 10 = 5</code> -> <code>+0</code>, shrink to <code>1020</code>." },
                { stage: cellsHTML(["1", "0", "2", "0", "5"], { 3: "is-done" }, { 3: "0==0 (+1)" }), note: "<code>1020 % 10 = 0</code> -> <code>+1</code>, shrink to <code>102</code> -> skips <code>2</code> -> shrink to <code>10</code>." },
                { stage: cellsHTML(["1", "0", "2", "0", "5"], { 1: "is-done", 3: "is-done", 0: "is-cmp" }, { 0: "base 1<10 -> 0" }), note: "<code>10 % 10 = 0</code> -> <code>+1</code>, then base <code>1 &lt; 10</code> returns <code>0</code> (stops before 0!)." },
                { stage: panesHTML([{ title: "count_zeros(10205)", items: [{ text: "2 zeros", cls: "is-done" }] }, { title: "Edge: count_zeros(0)", items: [{ text: "0 < 10 && 0 == 0 -> 1!", cls: "is-done" }] }]), note: "<b>Conclusion.</b> Stopping at <code>n &lt; 10</code> handles BOTH multi-digit numbers AND the tricky top-level <code>n = 0</code> edge case cleanly!" },
            ];
        },
    };

    /* N9. q-sandwich-mirror */
    VIZ["q-sandwich-mirror"] = {
        title: "Sandwich Work (Pre + Post) Building [3, 2, 1, 1, 2, 3]",
        legend: [["lg-act", "pre-work emit"], ["lg-done", "post-work emit"]],
        build() {
            return [
                { stage: rowHTML("Output", [{ t: "3", c: "is-act" }]), note: "Enter <code>n=3</code>: Pre-Work appends <code>3</code>, then dives to <code>n=2</code>." },
                { stage: rowHTML("Output", ["3", { t: "2", c: "is-act" }, { t: "1", c: "is-act" }]), note: "Pre-Work appends <code>2</code> and <code>1</code>; hits base <code>n=0</code> and turns around." },
                { stage: rowHTML("Output", ["3", "2", "1", { t: "1", c: "is-done" }, { t: "2", c: "is-done" }]), note: "Unwind <code>n=1</code> and <code>n=2</code>: Post-Work appends <code>1</code> and <code>2</code>." },
                { stage: rowHTML("Output", ["3", "2", "1", "1", "2", "3"].map((x) => ({ t: x, c: "is-done" }))), note: "<b>Conclusion.</b> Unwind <code>n=3</code> appends final <code>3</code> -> exact mirror <code>[3, 2, 1, 1, 2, 3]</code> in one pass!" },
            ];
        },
    };

    /* N10. q-read-list-reverse */
    VIZ["q-read-list-reverse"] = {
        title: "Non-Mutating Reverse Read of 10 -> 20 -> 30 via Post-Work",
        legend: [["lg-act", "diving to tail"], ["lg-done", "appended on unwind"]],
        build() {
            return [
                { stage: stackHTML(cellsHTML(["10", "20", "30"], { 0: "is-active" }, { 0: "dive" }), rowHTML("out[]", [{ t: "(empty)", c: "is-ghost" }])), note: "Dive past <code>10 -&gt; 20 -&gt; 30 -&gt; None</code> without altering any <code>.next</code> pointer." },
                { stage: stackHTML(cellsHTML(["10", "20", "30"], { 2: "is-done" }, { 2: "unwind!" }), rowHTML("out[]", [{ t: "30", c: "is-done" }])), note: "Base <code>None</code> returns; frame <code>30</code> resumes and appends <code>30</code>." },
                { stage: stackHTML(cellsHTML(["10", "20", "30"], { 1: "is-done", 2: "is-done" }, { 1: "unwind!" }), rowHTML("out[]", [{ t: "30", c: "is-done" }, { t: "20", c: "is-done" }])), note: "Frame <code>20</code> appends <code>20</code>." },
                { stage: stackHTML(cellsHTML(["10", "20", "30"], { 0: "is-done", 1: "is-done", 2: "is-done" }), rowHTML("out[]", [{ t: "30", c: "is-done" }, { t: "20", c: "is-done" }, { t: "10", c: "is-done" }])), note: "<b>Conclusion.</b> Frame <code>10</code> appends <code>10</code> -> <code>[30, 20, 10]</code> while keeping original list pointers 100% intact!" },
            ];
        },
    };

    /* N11. q-all-indices-styles */
    VIZ["q-all-indices-styles"] = {
        title: "Collect All Indices of 2 in [5, 2, 7, 2, 9, 2]",
        legend: [["lg-act", "scanning index"], ["lg-done", "matched index recorded"]],
        options: [
            { value: "param", label: "Parameterized Shared acc[] O(N)" },
            { value: "func", label: "Functional [i] + rest Copies" },
        ],
        build(opt = "param") {
            const arr = [5, 2, 7, 2, 9, 2];
            if (opt === "func") {
                return [
                    { stage: cellsHTML(arr, { 5: "is-done" }, { 5: "[5]" }), note: "Dive to end first; unwind at <code>i=5</code> returns <code>[5]</code>." },
                    { stage: cellsHTML(arr, { 3: "is-done", 5: "is-done" }, { 3: "[3,5]" }), note: "Unwind at <code>i=3</code> allocates fresh list <code>[3] + [5] = [3, 5]</code>." },
                    { stage: cellsHTML(arr, { 1: "is-done", 3: "is-done", 5: "is-done" }, { 1: "[1,3,5]" }), note: "Unwind at <code>i=1</code> allocates fresh list <code>[1] + [3, 5] = [1, 3, 5]</code>." },
                    { stage: cellsHTML(arr, { 1: "is-done", 3: "is-done", 5: "is-done" }, { 0: "ret [1,3,5]" }), note: "<b>Conclusion.</b> Functional return is pure, but repeated list prepends cost <code>O(N^2)</code> when matches are dense!" },
                ];
            }
            return [
                { stage: stackHTML(cellsHTML(arr, { 0: "is-active" }, { 0: "5!=2" }), rowHTML("acc", [{ t: "[]", c: "is-ghost" }])), note: "<code>i=0</code>: no match, recurse with shared <code>acc</code>." },
                { stage: stackHTML(cellsHTML(arr, { 1: "is-done" }, { 1: "match!" }), rowHTML("acc", [{ t: "1", c: "is-done" }])), note: "<code>i=1</code>: O(1) push <code>1</code> into shared <code>acc</code>." },
                { stage: stackHTML(cellsHTML(arr, { 1: "is-done", 3: "is-done" }, { 3: "match!" }), rowHTML("acc", [{ t: "1", c: "is-done" }, { t: "3", c: "is-done" }])), note: "<code>i=3</code>: O(1) push <code>3</code> into shared <code>acc</code>." },
                { stage: stackHTML(cellsHTML(arr, { 1: "is-done", 3: "is-done", 5: "is-done" }), rowHTML("acc", ["1", "3", "5"].map((x) => ({ t: x, c: "is-done" })))), note: "<b>Conclusion.</b> Parameterized shared accumulator collects <code>[1, 3, 5]</code> in guaranteed <code>O(N)</code> time!" },
            ];
        },
    };

    /* N12. q-min-cost-functional */
    VIZ["q-min-cost-functional"] = {
        title: "Min Cost Climbing Stairs [10, 15, 20]: Pure Functional Memo",
        legend: [["lg-act", "solving dfs(i)"], ["lg-done", "cached memo[i]"]],
        build() {
            const c = [10, 15, 20];
            return [
                { stage: cellsHTML(c, { 2: "is-done" }, { 2: "memo[2]=20" }), note: "Step 2: <code>20 + min(dfs(3)=0, dfs(4)=0) = 20</code>." },
                { stage: cellsHTML(c, { 1: "is-done", 2: "is-done" }, { 1: "memo[1]=15" }), note: "Step 1: <code>15 + min(dfs(2)=20, dfs(3)=0) = 15</code>." },
                { stage: cellsHTML(c, { 0: "is-active", 1: "is-done", 2: "is-done" }, { 0: "10+min(15,20)" }), note: "Step 0 reads cached <code>memo[1]=15</code> and <code>memo[2]=20</code> in O(1) -> <code>25</code>." },
                { stage: cellsHTML(["25", "15", "20"], { 1: "is-done" }, { 1: "min(25,15)=15" }), note: "<b>Conclusion.</b> Answer = <code>min(dfs(0), dfs(1)) = 15</code>. Functional return (no running sum param) makes memoization a 1-liner!" },
            ];
        },
    };

    /* N13. q-reverse-array-2ptr */
    VIZ["q-reverse-array-2ptr"] = {
        title: "In-Place Two-Pointer Array Reversal on [1, 2, 3, 4, 5]",
        legend: [["lg-act", "swapping L <-> R"], ["lg-done", "finalized position"]],
        build() {
            return [
                { stage: cellsHTML([1, 2, 3, 4, 5], { 0: "is-active", 4: "is-active" }, { 0: "L=0", 4: "R=4" }), note: "Swap <code>arr[0]=1</code> and <code>arr[4]=5</code>, then recurse on <code>(1, 3)</code>." },
                { stage: cellsHTML([5, 2, 3, 4, 1], { 0: "is-done", 4: "is-done", 1: "is-active", 3: "is-active" }, { 1: "L=1", 3: "R=3" }), note: "Swap <code>arr[1]=2</code> and <code>arr[3]=4</code>, then recurse on <code>(2, 2)</code>." },
                { stage: cellsHTML([5, 4, 3, 2, 1], { 0: "is-done", 1: "is-done", 2: "is-active", 3: "is-done", 4: "is-done" }, { 2: "L=R=2" }), note: "Base case <code>L &gt;= R</code> reached at middle element <code>3</code>." },
                { stage: cellsHTML([5, 4, 3, 2, 1], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done", 4: "is-done" }), note: "<b>Conclusion.</b> Reversed in-place to <code>[5, 4, 3, 2, 1]</code> with zero array allocations in <code>O(N)</code> time." },
            ];
        },
    };

    /* N14. q-replace-pi-index */
    VIZ["q-replace-pi-index"] = {
        title: "Zero-Slicing Replace 'pi' -> '3.14' on 'xpipix'",
        legend: [["lg-act", "inspecting index"], ["lg-done", "matched 'pi' (+2 jump)"]],
        build() {
            const s = ["x", "p", "i", "p", "i", "x"];
            return [
                { stage: stackHTML(cellsHTML(s, { 0: "is-active" }, { 0: "i=0" }), rowHTML("out", [{ t: "x", c: "is-cmp" }])), note: "<code>i=0 ('x')</code>: not 'pi' -> push <code>'x'</code>, advance <code>i + 1 = 1</code>." },
                { stage: stackHTML(cellsHTML(s, { 1: "is-done", 2: "is-done" }, { 1: "pi -> +2" }), rowHTML("out", ["x", { t: "3.14", c: "is-done" }])), note: "<code>s[1..2] == 'pi'</code> -> push <code>'3.14'</code> and jump straight to <code>i + 2 = 3</code>!" },
                { stage: stackHTML(cellsHTML(s, { 3: "is-done", 4: "is-done" }, { 3: "pi -> +2" }), rowHTML("out", ["x", "3.14", { t: "3.14", c: "is-done" }])), note: "<code>s[3..4] == 'pi'</code> -> push <code>'3.14'</code> and jump to <code>i + 2 = 5</code>." },
                { stage: stackHTML(cellsHTML(s, { 5: "is-done" }), rowHTML("Joined", [{ t: "x3.143.14x", c: "is-done" }])), note: "<b>Conclusion.</b> Push <code>'x'</code> and join buffer once -> <code>\"x3.143.14x\"</code> in strict <code>O(N)</code> time!" },
            ];
        },
    };

    /* N15. q-tribonacci-3way */
    VIZ["q-tribonacci-3way"] = {
        title: "Tribonacci(5): 3-Way Tree O(3^N) vs Memo DAG O(N)",
        legend: [["lg-act", "3-way sum"], ["lg-done", "cached state"]],
        options: [
            { value: "memo", label: "Memoized DAG O(N)" },
            { value: "naive", label: "Pure 3-Way Tree O(3^N)" },
        ],
        build(opt = "memo") {
            if (opt === "naive") {
                return [
                    { stage: barsHTML([1, 1, 1, 4], { 3: "is-act" }), note: "<code>T(3)</code> spawns 3 calls -> 4 total nodes." },
                    { stage: barsHTML([1, 4, 7, 13], { 3: "is-act" }), note: "<code>T(5)</code> spawns 13 calls; <code>T(6)</code> hits 25." },
                    { stage: barsHTML([4, 13, 49, 175], { 3: "is-out" }), note: "Call counts triple rapidly as <code>N</code> grows (<code>~1.84^N</code> bounded by <code>3^N</code>)." },
                    { stage: barsHTML([4, 13, 49, 175], { 2: "is-out", 3: "is-out" }), note: "<b>Conclusion.</b> Uncached 3-way branching explodes exponentially while stack height remains only <code>O(N)</code>." },
                ];
            }
            return [
                { stage: cellsHTML(["0", "1", "1", "?", "?", "?"], { 0: "is-done", 1: "is-done", 2: "is-done" }), note: "Seed base cases <code>memo = {0: 0, 1: 1, 2: 1}</code>." },
                { stage: cellsHTML(["0", "1", "1", "2", "?", "?"], { 3: "is-done" }, { 3: "0+1+1" }), note: "<code>T(3) = 0 + 1 + 1 = 2</code> cached." },
                { stage: cellsHTML(["0", "1", "1", "2", "4", "?"], { 4: "is-done" }, { 4: "1+1+2" }), note: "<code>T(4) = 1 + 1 + 2 = 4</code> cached." },
                { stage: cellsHTML(["0", "1", "1", "2", "4", "7"], { 5: "is-done" }, { 5: "1+2+4=7" }), note: "<b>Conclusion.</b> <code>T(5) = 7</code> (and <code>T(7) = 24</code>) solved in strict <code>O(N)</code> via memoization!" },
            ];
        },
    };

    /* N16. q-leaf-copy-cost */
    VIZ["q-leaf-copy-cost"] = {
        title: "Hidden Leaf-Copy Cost in Subsets: O(N * 2^N) vs O(2^N)",
        legend: [["lg-cmp", "tree nodes (~2*2^N)"], ["lg-out", "copied elements (N*2^(N-1))"]],
        build() {
            const rows = [
                ["N = 3", "15 nodes", "12 copied elems"],
                ["N = 4", "31 nodes", "32 copied elems (passes nodes!)"],
                ["N = 5", "63 nodes", "80 copied elems"],
                ["N = 10", "2,047 nodes", "5,120 copied elems = O(N * 2^N)"],
            ];
            return rows.map((r, i) => ({
                stage: dataGridHTML(rows, { [`${i},1`]: "is-cmp", [`${i},2`]: i >= 1 ? "is-act" : "is-done" }),
                note: i === 3
                    ? "<b>Conclusion.</b> Copying <code>path[:]</code> at every leaf adds an extra factor of <code>N</code> -> true Time Complexity is <code>O(N * 2^N)</code> while auxiliary stack stays <code>O(N)</code>!"
                    : `At <code>${r[0]}</code>: <code>${r[1]}</code> vs <code>${r[2]}</code>.`,
            }));
        },
    };

    /* N17. q-swap-list-pairs */
    VIZ["q-swap-list-pairs"] = {
        title: "Swap Adjacent List Pairs: 1->2->3->4 ==> 2->1->4->3",
        legend: [["lg-act", "swapping pair"], ["lg-done", "new head returned"]],
        build() {
            return [
                { stage: cellsHTML(["1", "2", "3", "4"], { 0: "is-active", 1: "is-active" }, { 0: "first", 1: "second" }), note: "Isolate pair <code>(1, 2)</code> and delegate <code>swap_pairs(3 -> 4)</code>." },
                { stage: cellsHTML(["1", "2", "4->3", "None"], { 2: "is-done" }, { 2: "returns 4" }), note: "Inner call swaps <code>(3, 4)</code> into <code>4 -&gt; 3 -&gt; None</code> and returns new head <code>4</code>." },
                { stage: cellsHTML(["2->1", "4->3"], { 0: "is-active", 1: "is-done" }, { 0: "1.next=4, 2.next=1" }), note: "Outer frame rewires <code>1.next = 4</code> and <code>2.next = 1</code>." },
                { stage: cellsHTML(["2", "1", "4", "3"], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done" }, { 0: "newHead=2" }), note: "<b>Conclusion.</b> Returns <code>2</code> -> <code>2 -&gt; 1 -&gt; 4 -&gt; 3</code> in <code>O(N)</code> time!" },
            ];
        },
    };

    /* N18. q-remove-list-val */
    VIZ["q-remove-list-val"] = {
        title: "Post-Work Linked-List Filtering: Remove 6 From 6->1->6->3->6",
        legend: [["lg-out", "deleted (return head.next)"], ["lg-done", "kept node"]],
        build() {
            return [
                { stage: cellsHTML(["6", "1", "6", "3", "6"], { 4: "is-out" }, { 4: "drop -> None" }), note: "Dive to tail first: <code>6</code> matches target -> returns <code>None</code>." },
                { stage: cellsHTML(["6", "1", "6", "3"], { 3: "is-done", 2: "is-out" }, { 2: "drop -> 3" }), note: "Node <code>3</code> kept (<code>3-&gt;None</code>); node <code>6</code> dropped -> returns <code>3</code>." },
                { stage: cellsHTML(["6", "1", "3"], { 1: "is-done", 2: "is-done", 0: "is-out" }, { 0: "drop head -> 1" }), note: "Node <code>1</code> connects <code>1-&gt;3</code>; original head <code>6</code> dropped -> returns <code>1</code>!" },
                { stage: cellsHTML(["1", "3"], { 0: "is-done", 1: "is-done" }, { 0: "newHead=1" }), note: "<b>Conclusion.</b> Assigning <code>head.next = remove(head.next)</code> handles even head deletion cleanly with zero dummy node!" },
            ];
        },
    };

    /* N19. q-invert-binary-tree */
    VIZ["q-invert-binary-tree"] = {
        title: "Inverting Binary Tree [4, 2, 7, 1, 3, 6, 9] Bottom-Up",
        legend: [["lg-act", "swapping children"], ["lg-done", "mirrored subtree"]],
        build() {
            const n0 = { r: { x: 260, y: 26, label: "4" }, l: { x: 155, y: 88, label: "2" }, ri: { x: 365, y: 88, label: "7" }, a: { x: 100, y: 154, label: "1" }, b: { x: 210, y: 154, label: "3" }, c: { x: 310, y: 154, label: "6" }, d: { x: 420, y: 154, label: "9" } };
            const n1 = { ...n0, a: { x: 100, y: 154, label: "3" }, b: { x: 210, y: 154, label: "1" }, c: { x: 310, y: 154, label: "9" }, d: { x: 420, y: 154, label: "6" } };
            const n2 = { r: { x: 260, y: 26, label: "4" }, l: { x: 155, y: 88, label: "7" }, ri: { x: 365, y: 88, label: "2" }, a: { x: 100, y: 154, label: "9" }, b: { x: 210, y: 154, label: "6" }, c: { x: 310, y: 154, label: "3" }, d: { x: 420, y: 154, label: "1" } };
            const edges = [["r", "l"], ["r", "ri"], ["l", "a"], ["l", "b"], ["ri", "c"], ["ri", "d"]];
            return [
                { stage: treeSVG(520, 194, n0, edges, { r: "n-act" }), note: "Original BST with in-order <code>[1, 2, 3, 4, 6, 7, 9]</code>." },
                { stage: treeSVG(520, 194, n1, edges, { l: "n-done", ri: "n-done", a: "n-done", b: "n-done", c: "n-done", d: "n-done" }), note: "Children of <code>2</code> swap (<code>3, 1</code>) and children of <code>7</code> swap (<code>9, 6</code>)." },
                { stage: treeSVG(520, 194, n2, edges, { r: "n-act", l: "n-done", ri: "n-done" }, { "r>l": "e-act", "r>ri": "e-act" }), note: "Now root <code>4</code> swaps its entire left (<code>2</code>) and right (<code>7</code>) subtrees!" },
                { stage: treeSVG(520, 194, n2, edges, { r: "n-done", l: "n-done", ri: "n-done", a: "n-done", b: "n-done", c: "n-done", d: "n-done" }), note: "<b>Conclusion.</b> In-order is now exact mirror <code>[9, 7, 6, 4, 3, 2, 1]</code> in <code>O(N)</code> time!" },
            ];
        },
    };

    /* N20. q-validate-bst-bounds */
    VIZ["q-validate-bst-bounds"] = {
        title: "Top-Down BST Validation Catching Hidden Violation (4 in Right of 5)",
        legend: [["lg-done", "within (low, high)"], ["lg-out", "violates ancestor bound!"]],
        build() {
            const nodes = { n5: { x: 260, y: 26, label: "5" }, n1: { x: 160, y: 90, label: "1" }, n7: { x: 360, y: 90, label: "7" }, n4: { x: 310, y: 156, label: "4" }, n8: { x: 410, y: 156, label: "8" } };
            const edges = [["n5", "n1"], ["n5", "n7"], ["n7", "n4"], ["n7", "n8"]];
            return [
                { stage: treeSVG(520, 196, nodes, edges, { n5: "n-done" }, {}, { n5: "(-inf,+inf)" }), note: "Root <code>5</code> passes <code>(-inf, +inf)</code> -> sends <code>(5, +inf)</code> down to right child <code>7</code>." },
                { stage: treeSVG(520, 196, nodes, edges, { n5: "n-done", n1: "n-done" }, { "n5>n1": "e-done" }, { n1: "(-inf,5) OK" }), note: "Left child <code>1</code> satisfies <code>-inf &lt; 1 &lt; 5</code> -> True." },
                { stage: treeSVG(520, 196, nodes, edges, { n5: "n-done", n1: "n-done", n7: "n-done" }, { "n5>n7": "e-done" }, { n7: "(5,+inf) OK" }), note: "Right child <code>7</code> satisfies <code>5 &lt; 7 &lt; +inf</code> -> narrows left-child bound to <code>(5, 7)</code>!" },
                { stage: treeSVG(520, 196, nodes, edges, { n5: "n-done", n7: "n-done", n4: "n-out" }, { "n7>n4": "e-act" }, { n4: "4 not in (5,7)!" }), note: "<b>Conclusion.</b> Even though <code>4 &lt; 7</code> locally, top-down bound <code>(5, 7)</code> catches <code>4 &lt;= 5</code> immediately -> returns <code>False</code>!" },
            ];
        },
    };

    /* N21. q-quicksort-divide */
    VIZ["q-quicksort-divide"] = {
        title: "QuickSort Pre-Work Partition on [10, 7, 8, 9, 1, 5]",
        legend: [["lg-act", "pivot placed"], ["lg-cmp", "subproblem partition"], ["lg-done", "locked final slot"]],
        build() {
            return [
                { stage: cellsHTML([10, 7, 8, 9, 1, 5], { 2: "is-active" }, { 2: "pivot=8" }), note: "Pick middle pivot <code>8</code> and partition BEFORE recursing (Pre-Work)." },
                { stage: cellsHTML([7, 1, 5, 8, 10, 9], { 3: "is-done", 0: "is-cmp", 1: "is-cmp", 2: "is-cmp" }, { 3: "pivot 8 locked" }), note: "Elements <code>&lt;= 8</code> sit left <code>[7, 1, 5]</code>; <code>&gt; 8</code> sit right <code>[10, 9]</code>." },
                { stage: cellsHTML([1, 5, 7, 8, 9, 10], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done", 4: "is-active", 5: "is-active" }, { 1: "left sorted" }), note: "Left half partitions to <code>[1, 5, 7]</code>; right half partitions <code>[10, 9] -&gt; [9, 10]</code>." },
                { stage: cellsHTML([1, 5, 7, 8, 9, 10], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done", 4: "is-done", 5: "is-done" }), note: "<b>Conclusion.</b> Zero combine work needed! QuickSort does <code>O(N)</code> work in Divide and <code>O(1)</code> in Combine." },
            ];
        },
    };

    /* N22. q-find-peak-dnc */
    VIZ["q-find-peak-dnc"] = {
        title: "Finding Peak Element in [1, 2, 1, 3, 5, 6, 4] via Slope Halving",
        legend: [["lg-act", "comparing mid & mid+1"], ["lg-done", "peak found"], ["lg-idle", "discarded half"]],
        build() {
            const arr = [1, 2, 1, 3, 5, 6, 4];
            return [
                { stage: cellsHTML(arr, { 3: "is-active", 4: "is-cmp" }, { 0: "lo", 3: "mid=3<5", 6: "hi" }), note: "<code>arr[3]=3 &lt; arr[4]=5</code> (rising slope) -> a peak MUST exist in right half <code>[4..6]</code>!" },
                { stage: cellsHTML(arr, { 0: "is-dim", 1: "is-dim", 2: "is-dim", 3: "is-dim", 5: "is-active", 6: "is-cmp" }, { 4: "lo", 5: "mid=6>4", 6: "hi" }), note: "<code>arr[5]=6 &gt; arr[6]=4</code> (falling slope) -> recurse left into <code>[4..5]</code>." },
                { stage: cellsHTML(arr, { 0: "is-dim", 1: "is-dim", 2: "is-dim", 3: "is-dim", 4: "is-active", 5: "is-cmp", 6: "is-dim" }, { 4: "mid=5<6", 5: "hi" }), note: "<code>arr[4]=5 &lt; arr[5]=6</code> -> recurse right into <code>[5..5]</code>." },
                { stage: cellsHTML(arr, { 5: "is-done" }, { 5: "PEAK=6!" }), note: "<b>Conclusion.</b> Base <code>lo == hi == 5</code> returns peak index <code>5</code> in <code>O(log N)</code>!" },
            ];
        },
    };

    /* N23. q-bug-missing-return */
    VIZ["q-bug-missing-return"] = {
        title: "Missing 'return' Bug: Dropping Child Result vs Propagating Up",
        legend: [["lg-out", "dropped -> returns None"], ["lg-done", "returned all the way up"]],
        options: [
            { value: "fixed", label: "Fixed: return search(...)" },
            { value: "bug", label: "Buggy: search(...) without return" },
        ],
        build(opt = "fixed") {
            if (opt === "bug") {
                return [
                    { stage: makeStackPanes([{ text: "search(0,4): calls search(3,4)", cls: "is-act" }], "Returned", []), note: "Parent calls <code>search(3, 4)</code> WITHOUT writing <code>return</code>!" },
                    { stage: makeStackPanes([{ text: "search(0,4) [no return!]", cls: "is-out" }, { text: "search(3,4) -> returns 3!", cls: "is-done" }], "Returned", ["3"]), note: "Child finds target at index <code>3</code> and returns <code>3</code>." },
                    { stage: makeStackPanes([{ text: "search(0,4) discards 3!", cls: "is-out" }], "Returned", [{ text: "None (dropped!)", cls: "is-out" }]), note: "Parent ignores the returned <code>3</code>, falls off function end, and returns <code>None</code>!" },
                    { stage: panesHTML([{ title: "Final Caller Receives", items: [{ text: "None (BUG!)", cls: "is-out" }] }]), note: "<b>Conclusion.</b> Always write <code>return</code> before every recursive call whose value you need to pass upward!" },
                ];
            }
            return [
                { stage: makeStackPanes([{ text: "search(0,4): return search(3,4)", cls: "is-act" }], "Returned", []), note: "Parent explicitly writes <code>return search(mid + 1, hi)</code>." },
                { stage: makeStackPanes([{ text: "search(0,4)", cls: "is-cmp" }, { text: "search(3,4) -> returns 3", cls: "is-done" }], "Returned", ["3"]), note: "Child hits <code>arr[3] == 12</code> and returns <code>3</code>." },
                { stage: makeStackPanes([{ text: "search(0,4) -> returns 3", cls: "is-done" }], "Returned", [{ text: "3", cls: "is-done" }]), note: "Parent immediately forwards <code>3</code> upward." },
                { stage: panesHTML([{ title: "Final Caller Receives", items: [{ text: "3 (exact index!)", cls: "is-done" }] }]), note: "<b>Conclusion.</b> Explicit <code>return</code> propagation preserves the base-case answer all the way back to the caller." },
            ];
        },
    };

    /* N24. q-bug-mutable-default */
    VIZ["q-bug-mutable-default"] = {
        title: "Python Mutable Default Argument Bug (out=[]) vs Safe (out=None)",
        legend: [["lg-out", "leaked state across calls"], ["lg-done", "fresh list per call"]],
        options: [
            { value: "safe", label: "Safe: out=None" },
            { value: "bug", label: "Buggy: out=[]" },
        ],
        build(opt = "safe") {
            if (opt === "bug") {
                return [
                    { stage: panesHTML([{ title: "Shared Default Object #0x1", items: [{ text: "[]", cls: "is-cmp" }] }]), note: "Python creates ONE default list object when <code>def</code> executes." },
                    { stage: panesHTML([{ title: "Call 1: [1, 2, 4]", items: [{ text: "[2, 4]", cls: "is-act" }] }]), note: "Call 1 mutates default list #0x1 to <code>[2, 4]</code>." },
                    { stage: panesHTML([{ title: "Call 2: [3, 6]", items: [{ text: "[2, 4, 6] (LEAK!)", cls: "is-out" }] }]), note: "Call 2 reuses THE SAME list #0x1, silently keeping <code>[2, 4]</code> from Call 1!" },
                    { stage: panesHTML([{ title: "Bug Result", items: [{ text: "Expected [6], got [2, 4, 6]!", cls: "is-out" }] }]), note: "<b>Conclusion.</b> Never put mutable defaults like <code>=[]</code> or <code>={}</code> in Python function signatures!" },
                ];
            }
            return [
                { stage: panesHTML([{ title: "Call 1: [1, 2, 4]", items: [{ text: "out=None -> fresh []", cls: "is-act" }] }]), note: "Call 1 sees <code>out is None</code> and allocates fresh list A." },
                { stage: panesHTML([{ title: "Call 1 Result", items: [{ text: "[2, 4]", cls: "is-done" }] }]), note: "Call 1 returns <code>[2, 4]</code> cleanly." },
                { stage: panesHTML([{ title: "Call 2: [3, 6]", items: [{ text: "out=None -> fresh []", cls: "is-act" }] }]), note: "Call 2 allocates brand-new list B with zero leftover elements." },
                { stage: panesHTML([{ title: "Call 2 Result", items: [{ text: "[6] (100% isolated!)", cls: "is-done" }] }]), note: "<b>Conclusion.</b> Using <code>out=None</code> (or an inner helper) guarantees complete isolation between top-level calls." },
            ];
        },
    };

    /* N25. q-mutable-vs-immutable-path */
    VIZ["q-mutable-vs-immutable-path"] = {
        title: "Mutable Shared path[] (append/pop) vs Immutable String Copies",
        legend: [["lg-done", "1 shared buffer O(k)"], ["lg-out", "intermediate copies O(k^2)"]],
        build() {
            return [
                { stage: panesHTML([{ title: "Mutable path[]", items: [{ text: "['a']", cls: "is-done" }] }, { title: "Immutable prefixes", items: [{ text: '"" -> "a" (new str)', cls: "is-cmp" }] }]), note: "Depth 1: mutable pushes <code>'a'</code> in place; immutable allocates <code>\"a\"</code>." },
                { stage: panesHTML([{ title: "Mutable path[]", items: [{ text: "['a','a'] -> join!", cls: "is-done" }] }, { title: "Immutable prefixes", items: [{ text: '""', cls: "is-out" }, { text: '"a"', cls: "is-out" }, { text: '"aa" (3 live copies)', cls: "is-act" }] }]), note: "Depth 2: mutable holds ONE list; immutable holds <code>k</code> live prefix strings on the stack." },
                { stage: panesHTML([{ title: "Mutable Unchoose", items: [{ text: "path.pop() -> ['a']", cls: "is-act" }] }, { title: "Immutable Unwind", items: [{ text: "No undo line needed!", cls: "is-cmp" }] }]), note: "Trade-off: mutable needs symmetric <code>pop()</code>; immutable avoids undo bugs at higher allocation cost." },
                { stage: panesHTML([{ title: "Output (Identical)", items: [{ text: "['aa', 'ab', 'ba', 'bb']", cls: "is-done" }] }]), note: "<b>Conclusion.</b> Prefer mutable <code>append/pop</code> for performance on deeper trees; immutable passing is fine for tiny depths." },
            ];
        },
    };

    /* N26. q-letter-case-branch */
    VIZ["q-letter-case-branch"] = {
        title: "Letter Case Permutation on 'a1b': Branch on Letters, Pass Digits",
        legend: [["lg-act", "2-way letter branch"], ["lg-cmp", "1-way digit pass"], ["lg-done", "leaf result"]],
        build() {
            const nodes = { r: { x: 260, y: 24, label: '""' }, a: { x: 155, y: 80, label: '"a1"' }, A: { x: 365, y: 80, label: '"A1"' }, ab: { x: 100, y: 146, label: '"a1b"' }, aB: { x: 210, y: 146, label: '"a1B"' }, Ab: { x: 310, y: 146, label: '"A1b"' }, AB: { x: 420, y: 146, label: '"A1B"' } };
            const edges = [["r", "a"], ["r", "A"], ["a", "ab"], ["a", "aB"], ["A", "Ab"], ["A", "AB"]];
            return [
                { stage: treeSVG(520, 186, nodes, edges, { r: "n-act" }), note: "Index 0 is letter <code>'a'</code> -> branches 2 ways (<code>'a'</code>, <code>'A'</code>)." },
                { stage: treeSVG(520, 186, nodes, edges, { a: "n-cmp", A: "n-cmp" }, { "r>a": "e-act", "r>A": "e-act" }, { a: "digit '1' no split", A: "digit '1' no split" }), note: "Index 1 is digit <code>'1'</code> -> passes straight through with ZERO extra branching!" },
                { stage: treeSVG(520, 186, nodes, edges, { a: "n-done", ab: "n-done", aB: "n-done" }, { "a>ab": "e-done", "a>aB": "e-done" }), note: "Index 2 is letter <code>'b'</code> -> left subtree records <code>\"a1b\"</code> and <code>\"a1B\"</code>." },
                { stage: treeSVG(520, 186, nodes, edges, { r: "n-done", a: "n-done", A: "n-done", ab: "n-done", aB: "n-done", Ab: "n-done", AB: "n-done" }, { "A>Ab": "e-done", "A>AB": "e-done" }), note: "<b>Conclusion.</b> Total leaves = <code>2^L = 4</code> (only branching on the <code>L = 2</code> letters, not digits)!" },
            ];
        },
    };

    /* N27. q-subsets-ii-dedup */
    VIZ["q-subsets-ii-dedup"] = {
        title: "Subsets II on [1, 2, 2]: j == start Allowed vs j > start Skipped",
        legend: [["lg-done", "unique subset"], ["lg-out", "duplicate sibling skipped"]],
        build() {
            return [
                { stage: cellsHTML([1, 2, 2], { 0: "is-active" }, { 0: "sorted!" }), note: "Sort input to <code>[1, 2, 2]</code>. Record <code>[]</code>, pick <code>1</code> -> <code>[1]</code>." },
                { stage: cellsHTML([1, 2, 2], { 0: "is-done", 1: "is-done", 2: "is-done" }, { 2: "j==start OK" }), note: "Inside <code>[1, 2]</code>, <code>start=2</code> -> <code>j=2</code> has <code>j == start</code> so <code>[1, 2, 2]</code> IS allowed!" },
                { stage: cellsHTML([1, 2, 2], { 1: "is-done", 2: "is-out" }, { 2: "j>start SKIP!" }), note: "At root (<code>start=0</code>): <code>j=2 ('2')</code> equals <code>nums[1]</code> with <code>j &gt; start</code> -> skipped!" },
                { stage: rowHTML("6 Unique Subsets", ["[]", "[1]", "[1,2]", "[1,2,2]", "[2]", "[2,2]"].map((x) => ({ t: x, c: "is-done" }))), note: "<b>Conclusion.</b> Sorting + <code>if j &gt; start and arr[j] == arr[j-1]: continue</code> deduplicates cleanly with zero hash sets!" },
            ];
        },
    };

    /* N28. q-subsets-k-sum */
    VIZ["q-subsets-k-sum"] = {
        title: "Size-3 Subsets of [1,2,3,4,5] Summing to 9 (Dual Pruning)",
        legend: [["lg-act", "exploring"], ["lg-done", "valid hit"], ["lg-out", "pruned early"]],
        build() {
            const arr = [1, 2, 3, 4, 5];
            return [
                { stage: cellsHTML(arr, { 0: "is-active", 1: "is-active", 2: "is-active" }, { 2: "sum=6 != 9" }), note: "Path <code>[1, 2, 3]</code> has <code>k=3</code> but sum 6 (not 9); <code>[1, 2, 5]</code> sums to 8." },
                { stage: cellsHTML(arr, { 0: "is-done", 2: "is-done", 4: "is-done" }, { 4: "HIT [1,3,5]!" }), note: "Path <code>[1, 3, 5]</code> hits <code>need == 0</code> and <code>rem == 0</code> -> recorded!" },
                { stage: cellsHTML(arr, { 1: "is-done", 2: "is-done", 3: "is-done" }, { 3: "HIT [2,3,4]!" }), note: "Path <code>[2, 3, 4]</code> hits exact sum <code>9</code> -> recorded!" },
                { stage: cellsHTML(arr, { 3: "is-out", 4: "is-out" }, { 3: "only 2 left < 3!" }), note: "<b>Conclusion.</b> At <code>start=3</code>, fewer than <code>k=3</code> items remain -> pruned immediately! Returns <code>[[1,3,5], [2,3,4]]</code>." },
            ];
        },
    };

    /* N29. q-combinations-k-prune */
    VIZ["q-combinations-k-prune"] = {
        title: "k-Combinations (n=4, k=2): Upper-Bound Pruning j <= n - need + 1",
        legend: [["lg-done", "valid combination"], ["lg-out", "impossible start pruned"]],
        build() {
            const nums = [1, 2, 3, 4];
            return [
                { stage: cellsHTML(nums, { 0: "is-active" }, { 0: "need=2, limit=3" }), note: "At root (<code>need=2</code>): loop runs ONLY <code>j = 1..3</code> (starting at 4 can never pick 2 numbers!)." },
                { stage: cellsHTML(nums, { 0: "is-done", 1: "is-done" }, { 1: "[1,2],[1,3],[1,4]" }), note: "<code>j=1</code> pairs with <code>2, 3, 4</code> -> 3 valid combinations." },
                { stage: cellsHTML(nums, { 1: "is-done", 2: "is-done", 3: "is-out" }, { 3: "4 pruned!" }), note: "<code>j=2</code> yields <code>[2,3], [2,4]</code>; <code>j=3</code> yields <code>[3,4]</code>; <code>j=4</code> NEVER entered!" },
                { stage: rowHTML("All 6 Combinations", ["[1,2]", "[1,3]", "[1,4]", "[2,3]", "[2,4]", "[3,4]"].map((x) => ({ t: x, c: "is-done" }))), note: "<b>Conclusion.</b> Upper-bound pruning <code>n - need + 1</code> eliminates 100% of dead-end tail calls!" },
            ];
        },
    };

    /* N30. q-comb-sum-iii */
    VIZ["q-comb-sum-iii"] = {
        title: "Combination Sum III (k=3, n=9 from 1..9)",
        legend: [["lg-done", "valid triple"], ["lg-out", "j > rem break"]],
        build() {
            const d = [1, 2, 3, 4, 5, 6, 7, 8, 9];
            return [
                { stage: cellsHTML(d, { 0: "is-done", 1: "is-done", 5: "is-done" }, { 5: "[1,2,6]=9" }), note: "Path <code>[1, 2]</code> leaves <code>rem=6</code> -> picks <code>6</code> -> HIT <code>[1, 2, 6]</code>!" },
                { stage: cellsHTML(d, { 0: "is-done", 2: "is-done", 4: "is-done" }, { 4: "[1,3,5]=9" }), note: "Path <code>[1, 3]</code> leaves <code>rem=5</code> -> picks <code>5</code> -> HIT <code>[1, 3, 5]</code>!" },
                { stage: cellsHTML(d, { 1: "is-done", 2: "is-done", 3: "is-done" }, { 3: "[2,3,4]=9" }), note: "Path <code>[2, 3]</code> leaves <code>rem=4</code> -> picks <code>4</code> -> HIT <code>[2, 3, 4]</code>!" },
                { stage: cellsHTML(d, { 3: "is-out", 4: "is-out", 5: "is-out" }, { 3: "3+4+5=12>9" }), note: "<b>Conclusion.</b> Starting at <code>j &gt;= 3</code> exceeds <code>rem=9</code> and breaks immediately -> 3 exact solutions!" },
            ];
        },
    };

    /* N31. q-permute-ii-dedup */
    VIZ["q-permute-ii-dedup"] = {
        title: "Permutations II on [1, 1, 2]: Enforcing Left-to-Right Duplicate Order",
        legend: [["lg-done", "unique perm"], ["lg-out", "blocked: !used[i-1]"]],
        build() {
            return [
                { stage: cellsHTML(["1a", "1b", "2"], { 0: "is-active" }, { 0: "used[0]=T" }), note: "Sort to <code>[1a, 1b, 2]</code>. Lock <code>1a</code> first -> allows <code>1b</code> deeper because <code>used[0] == True</code>." },
                { stage: rowHTML("Branch 1a", [{ t: "[1, 1, 2]", c: "is-done" }, { t: "[1, 2, 1]", c: "is-done" }]), note: "Subtree starting at <code>1a</code> yields <code>[1, 1, 2]</code> and <code>[1, 2, 1]</code>." },
                { stage: cellsHTML(["1a", "1b", "2"], { 1: "is-out" }, { 1: "!used[0] SKIP!" }), note: "Back at root: <code>i=1 (1b)</code> sees <code>arr[1]==arr[0]</code> AND <code>not used[0]</code> -> skips entire duplicate subtree!" },
                { stage: rowHTML("All 3 Unique", ["[1, 1, 2]", "[1, 2, 1]", "[2, 1, 1]"].map((x) => ({ t: x, c: "is-done" }))), note: "<b>Conclusion.</b> Branch <code>2</code> adds <code>[2, 1, 1]</code> -> all 3 unique permutations with zero duplicate work!" },
            ];
        },
    };

    /* N32. q-k-permutations */
    VIZ["q-k-permutations"] = {
        title: "k-Permutations of [1, 2, 3] with k = 2 (P(3, 2) = 6)",
        legend: [["lg-act", "filling depth 0..1"], ["lg-done", "stopped early at k=2"]],
        build() {
            return [
                { stage: rowHTML("Slot 0 = 1", [{ t: "[1, 2]", c: "is-done" }, { t: "[1, 3]", c: "is-done" }]), note: "Lock <code>1</code> -> pick any unused second element -> stop immediately at <code>len(path) == 2</code>!" },
                { stage: rowHTML("Slot 0 = 2", [{ t: "[2, 1]", c: "is-done" }, { t: "[2, 3]", c: "is-done" }]), note: "Lock <code>2</code> -> yields ordered pairs <code>[2, 1]</code> and <code>[2, 3]</code>." },
                { stage: rowHTML("Slot 0 = 3", [{ t: "[3, 1]", c: "is-done" }, { t: "[3, 2]", c: "is-done" }]), note: "Lock <code>3</code> -> yields ordered pairs <code>[3, 1]</code> and <code>[3, 2]</code>." },
                { stage: rowHTML("All 6 Pairs", ["[1,2]", "[1,3]", "[2,1]", "[2,3]", "[3,1]", "[3,2]"].map((x) => ({ t: x, c: "is-done" }))), note: "<b>Conclusion.</b> Depth cap <code>len(path) == k</code> generates all <code>P(n, k) = 6</code> ordered arrangements cleanly!" },
            ];
        },
    };

    /* N33. q-gen-parentheses */
    VIZ["q-gen-parentheses"] = {
        title: "Generate Parentheses (n = 3): 5 Valid Catalan Strings",
        legend: [["lg-act", "enforcing close < open"], ["lg-done", "valid balanced string"]],
        build() {
            return [
                { stage: rowHTML("Prefix '('", [{ t: "open=1, close=0", c: "is-act" }]), note: "Always starts with <code>'('</code> because <code>close &lt; open</code> blocks <code>')'</code> at <code>(0,0)</code>." },
                { stage: rowHTML("Deepest Nest", [{ t: "((()))", c: "is-done" }]), note: "Opening 3 times then closing 3 times yields <code>\"((()))\"</code>." },
                { stage: rowHTML("Mid Branches", [{ t: "(()())", c: "is-done" }, { t: "(())()", c: "is-done" }, { t: "()(())", c: "is-done" }]), note: "Alternating valid closes when <code>close &lt; open</code> yields the middle 3 strings." },
                { stage: rowHTML("All 5 Catalan Strings", ["((()))", "(()())", "(())()", "()(())", "()()()"].map((x) => ({ t: x, c: "is-done" }))), note: "<b>Conclusion.</b> Two simple guards (<code>open &lt; n</code>, <code>close &lt; open</code>) guarantee 100% valid leaves!" },
            ];
        },
    };

    /* N34. q-restore-ip-cuts */
    VIZ["q-restore-ip-cuts"] = {
        title: "Restore IPv4 Cuts on '25525511135'",
        legend: [["lg-done", "valid octet 0..255"], ["lg-out", "pruned (>255 or bad len)"]],
        build() {
            return [
                { stage: rowHTML("Octet 1", [{ t: "255 (valid)", c: "is-done" }, { t: "2 / 25 -> rem too long!", c: "is-out" }]), note: "1-digit <code>\"2\"</code> leaves 10 digits for 3 octets (max 9) -> length guard prunes instantly!" },
                { stage: rowHTML("Octet 2", [{ t: "255.255", c: "is-done" }]), note: "Second octet must also be <code>\"255\"</code> to keep remaining 5 digits within <code>[2..6]</code>." },
                { stage: rowHTML("Octet 3 & 4 Split A", [{ t: "255.255.11.135", c: "is-done" }]), note: "Cut 2 digits <code>\"11\"</code> + 3 digits <code>\"135\"</code> -> valid IPv4 #1!" },
                { stage: rowHTML("Both Valid IPs", [{ t: "255.255.11.135", c: "is-done" }, { t: "255.255.111.35", c: "is-done" }]), note: "<b>Conclusion.</b> Cut 3 digits <code>\"111\"</code> + 2 digits <code>\"35\"</code> -> valid IPv4 #2! At most <code>3^4 = 81</code> paths checked." },
            ];
        },
    };

    /* N35. q-sudoku-4x4-csp */
    VIZ["q-sudoku-4x4-csp"] = {
        title: "4x4 Sudoku Solver With O(1) Row/Col/Box Sets",
        legend: [["lg-act", "trying digit 1..4"], ["lg-done", "locked & verified"]],
        build() {
            const g0 = [["1", "", "", "4"], ["", "4", "1", ""], ["", "1", "", "3"], ["4", "", "", "1"]];
            const g1 = [["1", "2", "3", "4"], ["", "4", "1", ""], ["", "1", "", "3"], ["4", "", "", "1"]];
            const g2 = [["1", "2", "3", "4"], ["3", "4", "1", "2"], ["2", "1", "4", "3"], ["4", "", "", "1"]];
            const g3 = [["1", "2", "3", "4"], ["3", "4", "1", "2"], ["2", "1", "4", "3"], ["4", "3", "2", "1"]];
            return [
                { stage: gridHTML(g0, { "0,1": "is-act" }), note: "Start at first empty cell <code>(0,1)</code>: sets block 1 and 4 -> try <code>2</code>!" },
                { stage: gridHTML(g1, { "0,1": "is-done", "0,2": "is-done", "1,0": "is-act" }), note: "Row 0 filled cleanly <code>[1, 2, 3, 4]</code>; advance to row 1 empty cell <code>(1,0)</code>." },
                { stage: gridHTML(g2, { "1,0": "is-done", "1,3": "is-done", "2,0": "is-done", "2,2": "is-done", "3,1": "is-act" }), note: "Rows 1 and 2 lock cleanly via O(1) row/col/box sets!" },
                { stage: gridHTML(g3, { "3,1": "is-done", "3,2": "is-done", "0,1": "is-done", "0,2": "is-done" }), note: "<b>Conclusion.</b> Final cells <code>(3,1)=3, (3,2)=2</code> hit base case and short-circuit <code>return True</code> without undoing!" },
            ];
        },
    };

    /* N36. q-graph-m-coloring */
    VIZ["q-graph-m-coloring"] = {
        title: "Graph M-Coloring (m = 3) on 4-Node Graph With Triangle",
        legend: [["lg-act", "trying color"], ["lg-done", "valid assignment"]],
        build() {
            const nodes = { v0: { x: 110, y: 45, w: 68, h: 36, label: "v0" }, v1: { x: 250, y: 45, w: 68, h: 36, label: "v1" }, v2: { x: 180, y: 120, w: 68, h: 36, label: "v2" }, v3: { x: 360, y: 120, w: 68, h: 36, label: "v3" } };
            const edges = [{ a: "v0", b: "v1" }, { a: "v1", b: "v2" }, { a: "v0", b: "v2" }, { a: "v2", b: "v3" }];
            return [
                { stage: scene(520, 175, nodes, edges, { n: { v0: "n-act" }, sub: { v0: "color=1" } }), note: "Assign <code>v0 = color 1</code> (no colored neighbors)." },
                { stage: scene(520, 175, nodes, edges, { n: { v0: "n-done", v1: "n-act" }, sub: { v0: "c=1", v1: "skip 1 -> c=2" } }), note: "<code>v1</code> touches <code>v0(1)</code> -> proactively skips 1, assigns <code>color 2</code>." },
                { stage: scene(520, 175, nodes, edges, { n: { v0: "n-done", v1: "n-done", v2: "n-act" }, sub: { v0: "c=1", v1: "c=2", v2: "c=3" } }), note: "<code>v2</code> touches <code>1</code> and <code>2</code> -> assigns <code>color 3</code> (with <code>m=2</code> this fails!)." },
                { stage: scene(520, 175, nodes, edges, { n: { v0: "n-done", v1: "n-done", v2: "n-done", v3: "n-done" }, sub: { v0: "c=1", v1: "c=2", v2: "c=3", v3: "c=1" } }), note: "<b>Conclusion.</b> <code>v3</code> only touches <code>v2(3)</code> -> reuses <code>color 1</code> -> valid coloring <code>[1, 2, 3, 1]</code>!" },
            ];
        },
    };


    /* ======================================================================
       CONCEPT-MAPPED QUESTION ANIMATIONS — BATCH 2 (Grids, Trees, DP, Internals)
       ====================================================================== */

    /* N37. q-max-island-area */
    VIZ["q-max-island-area"] = {
        title: "Max Island Area: Permanent Flood-Fill Return (1 + 4 Neighbors)",
        legend: [["lg-act", "expanding flood"], ["lg-done", "permanently sunk (counted)"]],
        build() {
            const g0 = [["1", "1", "0", "0"], ["1", "0", "0", "1"], ["0", "0", "1", "1"]];
            const g1 = [["0", "0", "0", "0"], ["0", "0", "0", "1"], ["0", "0", "1", "1"]];
            const g2 = [["0", "0", "0", "0"], ["0", "0", "0", "0"], ["0", "0", "0", "0"]];
            return [
                { stage: gridHTML(g0, { "0,0": "is-act" }), note: "Start Flood Fill at <code>(0,0)</code>: sinks <code>(0,0)</code> permanently to <code>0</code>." },
                { stage: gridHTML(g1, { "0,0": "is-done", "0,1": "is-done", "1,0": "is-done" }), note: "Island #1 returns <code>1 + 1 + 1 = 3</code> (best = 3). Never unmarked!" },
                { stage: gridHTML(g1, { "1,3": "is-act", "2,2": "is-cmp", "2,3": "is-cmp" }), note: "Scan hits Island #2 at <code>(1,3)</code> -> expands Down to <code>(2,3)</code> and Left to <code>(2,2)</code>." },
                { stage: gridHTML(g2, { "1,3": "is-done", "2,2": "is-done", "2,3": "is-done" }), note: "<b>Conclusion.</b> Island #2 also has area <code>3</code> -> max area = <code>3</code> in guaranteed <code>O(R * C)</code> time!" },
            ];
        },
    };

    /* N38. q-rat-in-maze */
    VIZ["q-rat-in-maze"] = {
        title: "Rat in a Maze: Temporary Lock & Restore Finding ['DRDR', 'RDDR']",
        legend: [["lg-done", "path cells"], ["lg-act", "restored cell reused by Path 2!"]],
        build() {
            const g = [["1", "1", "0"], ["1", "1", "0"], ["0", "1", "1"]];
            return [
                { stage: gridHTML(g, { "0,0": "is-act" }), note: "Start at <code>(0,0)</code>, goal at <code>(2,2)</code>. Lock <code>(0,0) = 0</code> on current path." },
                { stage: gridHTML(g, { "0,0": "is-done", "1,0": "is-done", "1,1": "is-done", "2,1": "is-done", "2,2": "is-done" }), note: "Path #1 (<code>DRDR</code>) reaches goal <code>(2,2)</code>! Record <code>\"DRDR\"</code>." },
                { stage: gridHTML(g, { "0,0": "is-done", "1,1": "is-act", "2,1": "is-act" }), note: "Backtracking RESTORES <code>(1,1)</code> and <code>(2,1)</code> back to <code>1</code> so another route can walk through them!" },
                { stage: gridHTML(g, { "0,0": "is-done", "0,1": "is-done", "1,1": "is-done", "2,1": "is-done", "2,2": "is-done" }), note: "<b>Conclusion.</b> Path #2 (<code>RDDR</code>) reuses restored <code>(1,1) -&gt; (2,1) -&gt; (2,2)</code> -> finds both paths!" },
            ];
        },
    };

    /* N39. q-tree-lca-split */
    VIZ["q-tree-lca-split"] = {
        title: "LCA(5, 1) on Binary Tree: Split-Point Return Contract",
        legend: [["lg-act", "target hit (return self)"], ["lg-done", "both sides non-null -> LCA!"]],
        build() {
            const nodes = { n3: { x: 260, y: 26, label: "3" }, n5: { x: 155, y: 88, label: "5" }, n1: { x: 365, y: 88, label: "1" }, n6: { x: 100, y: 154, label: "6" }, n2: { x: 210, y: 154, label: "2" }, n0: { x: 310, y: 154, label: "0" }, n8: { x: 420, y: 154, label: "8" } };
            const edges = [["n3", "n5"], ["n3", "n1"], ["n5", "n6"], ["n5", "n2"], ["n1", "n0"], ["n1", "n8"]];
            return [
                { stage: treeSVG(520, 194, nodes, edges, { n3: "n-act" }), note: "Start <code>lca(3, p=5, q=1)</code>: ask both left and right subtrees." },
                { stage: treeSVG(520, 194, nodes, edges, { n3: "n-cmp", n5: "n-act" }, { "n3>n5": "e-act" }, { n5: "hit p=5!" }), note: "Left child hits <code>5 == p</code> -> immediately returns node <code>5</code> upward!" },
                { stage: treeSVG(520, 194, nodes, edges, { n3: "n-cmp", n5: "n-done", n1: "n-act" }, { "n3>n1": "e-act" }, { n5: "ret 5", n1: "hit q=1!" }), note: "Right child hits <code>1 == q</code> -> immediately returns node <code>1</code> upward!" },
                { stage: treeSVG(520, 194, nodes, edges, { n3: "n-done", n5: "n-done", n1: "n-done" }, { "n3>n5": "e-done", "n3>n1": "e-done" }, { n3: "L & R -> LCA=3!" }), note: "<b>Conclusion.</b> At node <code>3</code>, BOTH <code>left=5</code> and <code>right=1</code> are non-null -> <code>3</code> is the exact LCA in <code>O(N)</code>!" },
            ];
        },
    };

    /* N40. q-tree-max-path-sum */
    VIZ["q-tree-max-path-sum"] = {
        title: "Max Path Sum [-10, 9, 20, null, null, 15, 7]: Bent Path vs Upward Arm",
        legend: [["lg-done", "bent-path best = 42"], ["lg-act", "single arm returned"]],
        build() {
            const nodes = { r: { x: 260, y: 26, label: "-10" }, l: { x: 160, y: 90, label: "9" }, ri: { x: 360, y: 90, label: "20" }, a: { x: 305, y: 156, label: "15" }, b: { x: 415, y: 156, label: "7" } };
            const edges = [["r", "l"], ["r", "ri"], ["ri", "a"], ["ri", "b"]];
            return [
                { stage: treeSVG(520, 194, nodes, edges, { l: "n-done", a: "n-done", b: "n-done" }, {}, { l: "ret 9", a: "ret 15", b: "ret 7" }), note: "Leaves return their positive gains: <code>9</code>, <code>15</code>, and <code>7</code>." },
                { stage: treeSVG(520, 194, nodes, edges, { ri: "n-done", a: "n-done", b: "n-done" }, { "ri>a": "e-done", "ri>b": "e-done" }, { ri: "bent=42!" }), note: "At node <code>20</code>: bent path = <code>15 + 20 + 7 = 42</code> -> updates global <code>best = 42</code>!" },
                { stage: treeSVG(520, 194, nodes, edges, { ri: "n-act", a: "n-done" }, { "ri>a": "e-act" }, { ri: "ret 20+15=35" }), note: "CRITICAL: node <code>20</code> returns ONLY ONE arm upward: <code>20 + max(15, 7) = 35</code> (paths cannot fork!)." },
                { stage: treeSVG(520, 194, nodes, edges, { r: "n-cmp", l: "n-done", ri: "n-done", a: "n-done", b: "n-done" }, { "ri>a": "e-done", "ri>b": "e-done" }, { r: "9-10+35=34 < 42" }), note: "<b>Conclusion.</b> Root bent path is <code>34 &lt; 42</code> -> global maximum stays <code>42</code> (path <code>15 -&gt; 20 -&gt; 7</code>)!" },
            ];
        },
    };

    /* N41. q-undirected-cycle-parent */
    VIZ["q-undirected-cycle-parent"] = {
        title: "Undirected Cycle DFS Passing parent (nei != parent)",
        legend: [["lg-act", "exploring with parent"], ["lg-out", "cycle: visited != parent"]],
        build() {
            const nodes = { v0: { x: 110, y: 45, w: 68, h: 36, label: "0" }, v1: { x: 255, y: 45, w: 68, h: 36, label: "1" }, v2: { x: 182, y: 120, w: 68, h: 36, label: "2" }, v3: { x: 355, y: 120, w: 68, h: 36, label: "3" } };
            const edges = [{ a: "v0", b: "v1", id: "e01" }, { a: "v1", b: "v2", id: "e12" }, { a: "v2", b: "v0", id: "e20" }, { a: "v2", b: "v3", id: "e23" }];
            return [
                { stage: scene(520, 175, nodes, edges, { n: { v0: "n-act" }, sub: { v0: "parent=-1" } }), note: "Start <code>dfs(0, parent=-1)</code>: mark <code>0</code> visited." },
                { stage: scene(520, 175, nodes, edges, { n: { v0: "n-done", v1: "n-act" }, e: { e01: "e-act" }, sub: { v1: "parent=0" } }), note: "Move to <code>1</code> (<code>parent=0</code>): sees neighbor <code>0 == parent</code> -> safely IGNORED (not a cycle!)." },
                { stage: scene(520, 175, nodes, edges, { n: { v0: "n-done", v1: "n-done", v2: "n-act" }, e: { e01: "e-done", e12: "e-act" }, sub: { v2: "parent=1" } }), note: "Move to <code>2</code> (<code>parent=1</code>): ignores <code>1 == parent</code>, then inspects neighbor <code>0</code>." },
                { stage: scene(520, 175, nodes, edges, { n: { v0: "n-out", v1: "n-done", v2: "n-out" }, e: { e20: "e-act" }, sub: { v0: "visited!", v2: "0 != parent(1)!" } }), note: "<b>Conclusion.</b> Neighbor <code>0</code> is already visited AND <code>0 != parent(1)</code> -> undirected cycle detected in <code>O(V + E)</code>!" },
            ];
        },
    };

    /* N42. q-topo-sort-postorder */
    VIZ["q-topo-sort-postorder"] = {
        title: "Course Schedule II: Post-Order Unwind Reversal on 4-Course DAG",
        legend: [["lg-act", "unwinding BLACK"], ["lg-done", "reversed topo order"]],
        build() {
            return [
                { stage: stackHTML(rowHTML("Graph", ["0->1", "0->2", "1->3", "2->3"]), rowHTML("postOrder[]", [{ t: "(diving...)", c: "is-ghost" }])), note: "Dive from <code>0 -&gt; 1 -&gt; 3</code>. Node <code>3</code> has zero dependents -> finishes first!" },
                { stage: stackHTML(rowHTML("Unwind 3, then 1", [{ t: "3 finished", c: "is-done" }, { t: "1 finished", c: "is-done" }]), rowHTML("postOrder[]", [{ t: "3", c: "is-act" }, { t: "1", c: "is-act" }])), note: "Append <code>3</code> then <code>1</code> in Post-Work." },
                { stage: stackHTML(rowHTML("Unwind 2, then 0", [{ t: "2 finished", c: "is-done" }, { t: "0 finished", c: "is-done" }]), rowHTML("postOrder[]", ["3", "1", "2", "0"].map((x) => ({ t: x, c: "is-cmp" })))), note: "Visit <code>2</code> (skips finished <code>3</code>), append <code>2</code>, then finally append root <code>0</code>!" },
                { stage: rowHTML("Reversed Topo Order", ["0", "2", "1", "3"].map((x) => ({ t: x, c: "is-done" }))), note: "<b>Conclusion.</b> Reversing <code>[3, 1, 2, 0]</code> gives valid schedule <code>[0, 2, 1, 3]</code> — every prerequisite comes before its course!" },
            ];
        },
    };

    /* N43. q-quickselect-kth */
    VIZ["q-quickselect-kth"] = {
        title: "QuickSelect for 2nd Largest (target index 4) in [3, 2, 1, 5, 6, 4]",
        legend: [["lg-act", "pivot landed"], ["lg-idle", "entire side discarded!"], ["lg-done", "exact target found"]],
        build() {
            return [
                { stage: cellsHTML([3, 2, 1, 5, 6, 4], { 2: "is-active" }, { 2: "pivot=1", 4: "want idx 4" }), note: "2nd largest of 6 elements is 0-indexed <code>target = 6 - 2 = 4</code>. Partition around pivot <code>1</code>." },
                { stage: cellsHTML([1, 2, 4, 5, 6, 3], { 0: "is-dim", 3: "is-active" }, { 0: "store=0 < 4", 3: "pivot=5" }), note: "<code>store=0 &lt; 4</code> -> DISCARD left! Recurse ONLY right <code>[1..5]</code> with pivot <code>5</code>." },
                { stage: cellsHTML([1, 2, 4, 3, 5, 6], { 0: "is-dim", 1: "is-dim", 2: "is-dim", 3: "is-dim", 4: "is-done", 5: "is-dim" }, { 4: "store==4!" }), note: "Pivot <code>5</code> lands directly at <code>store = 4 == target</code>!" },
                { stage: cellsHTML([1, 2, 4, 3, 5, 6], { 4: "is-done" }, { 4: "ANS = 5" }), note: "<b>Conclusion.</b> Recursing on ONE side only gives expected <code>O(N)</code> time (<code>N + N/2 + N/4... = 2N</code>) without full sorting!" },
            ];
        },
    };

    /* N44. q-max-subarray-dnc */
    VIZ["q-max-subarray-dnc"] = {
        title: "Cross-Boundary Max Subarray on [-2, 1, -3, 4, -1, 2, 1, -5, 4]",
        legend: [["lg-cmp", "left / right best"], ["lg-done", "cross-mid winner = 6"]],
        build() {
            const arr = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
            return [
                { stage: cellsHTML(arr, { 4: "is-active" }, { 4: "mid=4" }), note: "Split at <code>mid = 4</code> into left <code>[-2,1,-3,4,-1]</code> and right <code>[2,1,-5,4]</code>." },
                { stage: cellsHTML(arr, { 3: "is-cmp", 5: "is-cmp", 6: "is-cmp", 8: "is-cmp" }, { 3: "leftBest=4", 8: "rightBest=4" }), note: "Recursive calls return <code>leftBest = 4</code> (<code>[4]</code>) and <code>rightBest = 4</code> (<code>[4]</code>)." },
                { stage: cellsHTML(arr, { 3: "is-done", 4: "is-done", 5: "is-done", 6: "is-done" }, { 3: "bestL=3", 6: "bestR=3" }), note: "Cross-mid combine: best suffix ending at 4 is <code>[4,-1] = 3</code>; best prefix from 5 is <code>[2,1] = 3</code> -> <code>3 + 3 = 6</code>!" },
                { stage: cellsHTML(arr, { 3: "is-done", 4: "is-done", 5: "is-done", 6: "is-done" }, { 4: "max(4,4,6)=6" }), note: "<b>Conclusion.</b> Cross-boundary subarray <code>[4, -1, 2, 1]</code> wins with sum <code>6</code> in <code>O(N log N)</code>!" },
            ];
        },
    };

    /* N45. q-calc-precedence-descent */
    VIZ["q-calc-precedence-descent"] = {
        title: "Precedence Descent Evaluating '-(2 + 3) * 4 + 10 / 2'",
        legend: [["lg-act", "active rule"], ["lg-done", "reduced value"]],
        build() {
            return [
                { stage: cellsHTML(["-(2+3)", "*", "4", "+", "10/2"], { 0: "is-active" }, { 0: "parse_factor" }), note: "Unary <code>'-'</code> inside <code>parse_factor</code> recurses into <code>(2 + 3) = 5</code> -> returns <code>-5</code>!" },
                { stage: cellsHTML(["-5", "*", "4", "+", "10/2"], { 0: "is-done", 1: "is-active", 2: "is-active" }, { 1: "parse_term" }), note: "<code>parse_term</code> multiplies <code>-5 * 4 = -20</code> BEFORE seeing outer <code>'+'</code>." },
                { stage: cellsHTML(["-20", "+", "10", "/", "2"], { 2: "is-active", 3: "is-active", 4: "is-active" }, { 3: "parse_term=5" }), note: "Right side of <code>'+'</code> calls <code>parse_term</code> -> evaluates <code>10 / 2 = 5</code>." },
                { stage: cellsHTML(["-20 + 5 = -15"], { 0: "is-done" }, { 0: "parse_expr" }), note: "<b>Conclusion.</b> Top-level <code>parse_expr</code> adds <code>-20 + 5 = -15</code> in one single <code>O(N)</code> cursor pass!" },
            ];
        },
    };

    /* N46. q-bool-prefix-parser */
    VIZ["q-bool-prefix-parser"] = {
        title: "Prefix Boolean Descent on '|(&(t,f,t),!(f))'",
        legend: [["lg-act", "parsing sub-expr"], ["lg-done", "evaluated boolean"]],
        build() {
            const nodes = { r: { x: 260, y: 26, label: "| (OR)" }, a: { x: 155, y: 92, label: "&(t,f,t)" }, b: { x: 365, y: 92, label: "!(f)" } };
            const edges = [["r", "a"], ["r", "b"]];
            return [
                { stage: treeSVG(520, 148, nodes, edges, { r: "n-act" }), note: "See <code>'|'</code> and consume <code>'('</code> -> parse comma-separated child expressions." },
                { stage: treeSVG(520, 148, nodes, edges, { r: "n-cmp", a: "n-done" }, { "r>a": "e-done" }, { a: "AND->False" }), note: "Child 1: <code>&amp;(t, f, t)</code> parses <code>[True, False, True]</code> -> returns <code>False</code>." },
                { stage: treeSVG(520, 148, nodes, edges, { r: "n-cmp", a: "n-done", b: "n-done" }, { "r>b": "e-done" }, { a: "False", b: "NOT->True" }), note: "Child 2: <code>!(f)</code> parses <code>[False]</code> -> returns <code>True</code>." },
                { stage: treeSVG(520, 148, nodes, edges, { r: "n-done", a: "n-done", b: "n-done" }, { "r>a": "e-done", "r>b": "e-done" }, { r: "OR -> True!" }), note: "<b>Conclusion.</b> Outer <code>any([False, True])</code> returns <code>True</code> in a single <code>O(N)</code> cursor pass!" },
            ];
        },
    };

    /* N47. q-mutual-and-mccarthy */
    VIZ["q-mutual-and-mccarthy"] = {
        title: "Mutual Parity (is_even <-> is_odd) & Nested McCarthy 91",
        legend: [["lg-act", "alternating / nested call"], ["lg-done", "converged answer"]],
        build() {
            return [
                { stage: cellsHTML(["even(4)", "odd(3)", "even(2)", "odd(1)", "even(0)"], { 0: "is-active", 1: "is-cmp" }), note: "<b>Mutual recursion:</b> <code>even</code> and <code>odd</code> hand off <code>n - 1</code> back and forth until <code>n == 0</code>." },
                { stage: cellsHTML(["even(4)", "odd(3)", "even(2)", "odd(1)", "True!"], { 4: "is-done" }), note: "Hits <code>even(0) = True</code> -> returns <code>True</code> cleanly up the alternating call chain." },
                { stage: cellsHTML(["M(99)", "M(M(110))", "M(100)", "M(M(111))", "M(101)"], { 0: "is-active", 1: "is-cmp" }), note: "<b>Nested McCarthy 91:</b> <code>M(99) = M(M(110)) = M(100) = M(M(111)) = M(101)</code>." },
                { stage: cellsHTML(["M(101) = 101 - 10 = 91!"], { 0: "is-done" }), note: "<b>Conclusion.</b> <code>M(n)</code> returns <code>91</code> for EVERY integer <code>n &lt;= 100</code> via nested self-composition!" },
            ];
        },
    };

    /* N48. q-cycle-safe-clone */
    VIZ["q-cycle-safe-clone"] = {
        title: "Cycle-Safe Deep Clone With seen Map (a.self = a)",
        legend: [["lg-act", "register BEFORE recursing"], ["lg-done", "cycle safely resolved!"]],
        build() {
            return [
                { stage: panesHTML([{ title: "orig (#1)", items: ["val: 42", "self -> #1"] }, { title: "seen Map", items: [] }]), note: "Naive structural recursion on <code>orig.self === orig</code> crashes with stack overflow!" },
                { stage: panesHTML([{ title: "clone (#2)", items: [{ text: "created empty {}", cls: "is-act" }] }, { title: "seen Map", items: [{ text: "#1 -> #2 (FIRST!)", cls: "is-done" }] }]), note: "CRITICAL: register <code>seen[#1] = #2</code> BEFORE recursing into any child properties!" },
                { stage: panesHTML([{ title: "clone (#2)", items: ["val: 42", { text: "cloning self -> sees #1 in seen!", cls: "is-act" }] }, { title: "seen Map", items: [{ text: "HIT: return #2", cls: "is-done" }] }]), note: "When cloning <code>orig.self (#1)</code>, <code>seen</code> hits immediately and returns <code>#2</code>!" },
                { stage: panesHTML([{ title: "clone (#2)", items: [{ text: "val: 42", cls: "is-done" }, { text: "self -> #2 (exact cycle!)", cls: "is-done" }] }]), note: "<b>Conclusion.</b> <code>clone !== orig</code> AND <code>clone.self === clone</code> — exact cyclic graph preserved in <code>O(V + E)</code>!" },
            ];
        },
    };

    /* N49. q-master-case2-vs-case3 */
    VIZ["q-master-case2-vs-case3"] = {
        title: "Empirical Work Growth: Case 2 (n log n) vs Case 3 (2n)",
        legend: [["lg-out", "Case 2: 2T(n/2)+n"], ["lg-done", "Case 3: 1T(n/2)+n"]],
        build() {
            return [
                { stage: barsHTML([80, 31], { 0: "is-out", 1: "is-done" }), note: "At <code>N = 16</code>: Case 2 = <code>80</code> (16 × 5 levels) vs Case 3 = <code>31</code> (&lt; 2×16)." },
                { stage: barsHTML([448, 127], { 0: "is-out", 1: "is-done" }), note: "At <code>N = 64</code>: Case 2 = <code>448</code> (64 × 7) vs Case 3 = <code>127</code> (&lt; 2×64)." },
                { stage: barsHTML([2304, 511], { 0: "is-out", 1: "is-done" }), note: "At <code>N = 256</code>: Case 2 = <code>2304</code> vs Case 3 = <code>511</code> (4.5× less work!)." },
                { stage: panesHTML([{ title: "Why Case 3 Is Linear O(N)", items: [{ text: "N + N/2 + N/4 + ... < 2N", cls: "is-done" }] }, { title: "Why Case 2 Is O(N log N)", items: [{ text: "N + N + N + ... (log N times)", cls: "is-cmp" }] }]), note: "<b>Conclusion.</b> Dropping one recursive half turns <code>O(N log N)</code> (Merge Sort) into linear <code>O(N)</code> (QuickSelect)!" },
            ];
        },
    };

    /* N50. q-unequal-split-tree */
    VIZ["q-unequal-split-tree"] = {
        title: "Unequal Split T(n) = T(n/3) + T(2n/3) + n (Recursion Tree)",
        legend: [["lg-act", "level sum <= N"], ["lg-done", "still O(N log N)!"]],
        build() {
            const rows = [
                ["Level 0", "n", "sum = n"],
                ["Level 1", "n/3 + 2n/3", "sum = n"],
                ["Level 2", "n/9 + 2n/9 + 2n/9 + 4n/9", "sum = n"],
                ["Depth", "longest spine = log_(3/2)(n)", "Total = O(n log n)!"],
            ];
            return rows.map((r, i) => ({
                stage: dataGridHTML(rows, { [`${i},0`]: "is-act", [`${i},2`]: i === 3 ? "is-done" : "is-act" }),
                note: i === 3
                    ? "<b>Conclusion.</b> Even without Master Theorem, because fractions sum to <code>1/3 + 2/3 = 1</code>, total work is still <code>O(N log N)</code>!"
                    : `<b>${r[0]}:</b> nodes <code>${r[1]}</code> -> <code>${r[2]}</code>.`,
            }));
        },
    };

    /* N51. q-coin-change-memo */
    VIZ["q-coin-change-memo"] = {
        title: "Coin Change([1, 3, 4], 6): Memoized DAG Beating Greedy",
        legend: [["lg-act", "solving rem"], ["lg-done", "optimal cached coins"]],
        build() {
            return [
                { stage: cellsHTML(["0", "1", "2", "1", "?", "?", "?"], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done" }), note: "Base & small states cached: <code>memo[0]=0, [1]=1, [2]=2, [3]=1</code>." },
                { stage: cellsHTML(["0", "1", "2", "1", "1", "2", "?"], { 4: "is-done", 5: "is-done" }), note: "<code>memo[4]=1</code> (coin 4), <code>memo[5]=2</code> (4+1)." },
                { stage: cellsHTML(["0", "1", "2", "1", "1", "2", "?"], { 6: "is-active", 3: "is-cmp" }, { 3: "dfs(3)=1!", 6: "1+min(2,1,2)" }), note: "<code>dfs(6)</code> checks coins <code>1, 3, 4</code> -> coin <code>3</code> hits cached <code>memo[3] = 1</code>!" },
                { stage: cellsHTML(["0", "1", "2", "1", "1", "2", "2"], { 6: "is-done" }, { 6: "2 coins (3+3)" }), note: "<b>Conclusion.</b> Optimal answer is <code>2</code> coins (<code>3 + 3</code>), beating greedy (<code>4 + 1 + 1 = 3</code>), in <code>O(A * C)</code>!" },
            ];
        },
    };

    /* N52. q-grid-obstacles-memo */
    VIZ["q-grid-obstacles-memo"] = {
        title: "Grid Unique Paths With Obstacle at (1,1) Using 2D Memo",
        legend: [["lg-out", "obstacle -> 0"], ["lg-done", "cached paths"]],
        build() {
            return [
                { stage: gridHTML([["?", "?", "?"], ["?", "X", "?"], ["?", "?", "1"]], { "1,1": "is-cmp", "2,2": "is-done" }), note: "Obstacle at <code>(1,1)</code> immediately returns <code>0</code>; goal <code>(2,2)</code> returns <code>1</code>." },
                { stage: gridHTML([["?", "?", "1"], ["?", "0", "1"], ["1", "1", "1"]], { "0,2": "is-done", "1,2": "is-done", "2,0": "is-done", "2,1": "is-done" }), note: "Border cells cache <code>1</code>; obstacle cell <code>(1,1)</code> blocks all paths through center (<code>0</code>)." },
                { stage: gridHTML([["?", "1", "1"], ["1", "0", "1"], ["1", "1", "1"]], { "0,1": "is-done", "1,0": "is-done" }), note: "<code>dfs(0,1) = 0 + 1 = 1</code> and <code>dfs(1,0) = 1 + 0 = 1</code>." },
                { stage: gridHTML([["2", "1", "1"], ["1", "0", "1"], ["1", "1", "1"]], { "0,0": "is-done" }), note: "<b>Conclusion.</b> <code>dfs(0,0) = 1 + 1 = 2</code> unique paths around the obstacle in <code>O(M * N)</code>!" },
            ];
        },
    };

    /* N53. q-bitmask-assign-state */
    VIZ["q-bitmask-assign-state"] = {
        title: "Bitmask Assignment: Packing Used Tasks Into 1 Integer Key",
        legend: [["lg-act", "setting bit (mask | 1<<t)"], ["lg-done", "optimal assignment = 9"]],
        build() {
            return [
                { stage: cellsHTML(["000 (w=0)", "010 (w=1)", "011 (w=2)", "111 (done)"], { 0: "is-active" }, { 0: "t1: +2" }), note: "<code>mask=000</code> (0 bits set -> Worker 0): picks Task 1 (cost <code>2</code>) -> <code>mask=010</code>." },
                { stage: cellsHTML(["000 (w=0)", "010 (w=1)", "011 (w=2)", "111 (done)"], { 0: "is-done", 1: "is-active" }, { 1: "t0: +6" }), note: "<code>mask=010</code> (1 bit set -> Worker 1): picks Task 0 (cost <code>6</code>) -> <code>mask=011</code>." },
                { stage: cellsHTML(["000 (w=0)", "010 (w=1)", "011 (w=2)", "111 (done)"], { 0: "is-done", 1: "is-done", 2: "is-active" }, { 2: "t2: +1" }), note: "<code>mask=011</code> (2 bits set -> Worker 2): picks Task 2 (cost <code>1</code>) -> <code>mask=111</code>." },
                { stage: cellsHTML(["000", "010 (+2)", "011 (+6)", "111 (+1)=9"], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done" }), note: "<b>Conclusion.</b> Total minimum cost = <code>2 + 6 + 1 = 9</code> with ONLY <code>2^N</code> single-integer cache keys!" },
            ];
        },
    };

    /* N54. q-target-sum-minimal */
    VIZ["q-target-sum-minimal"] = {
        title: "Target Sum on [1, 1, 1, 1, 1] -> 3: Merging Equal (i, cur_sum)",
        legend: [["lg-cmp", "2 paths merge to 1 state!"], ["lg-done", "5 total ways"]],
        build() {
            return [
                { stage: panesHTML([{ title: "Two Different Sign Histories", items: [{ text: "+1 - 1 = 0 at i=2", cls: "is-cmp" }, { text: "-1 + 1 = 0 at i=2", cls: "is-cmp" }] }]), note: "Both <code>+1 - 1</code> and <code>-1 + 1</code> arrive at the EXACT same future state <code>(i=2, sum=0)</code>!" },
                { stage: panesHTML([{ title: "Merged State Cache", items: [{ text: "memo[(2, 0)] computed ONCE!", cls: "is-done" }] }]), note: "Dropping the sign string history lets <code>memo[(i, cur_sum)]</code> reuse the answer in O(1)!" },
                { stage: cellsHTML(["(0,0)", "(1,+1)", "(2,0)", "(3,+1)", "(5,3)"], { 2: "is-active", 4: "is-done" }), note: "Only <code>N * S</code> unique <code>(i, cur_sum)</code> pairs exist instead of <code>2^N</code> sign strings." },
                { stage: rowHTML("5 Valid Expressions", ["+1+1+1+1-1", "+1+1+1-1+1", "+1+1-1+1+1", "+1-1+1+1+1", "-1+1+1+1+1"].map((x) => ({ t: x, c: "is-done" }))), note: "<b>Conclusion.</b> Minimal state <code>(i, cur_sum)</code> counts all <code>5</code> ways in <code>O(N * S)</code> time!" },
            ];
        },
    };

    /* N55. q-partition-equal-sum */
    VIZ["q-partition-equal-sum"] = {
        title: "Partition Equal Subset Sum on [1, 5, 11, 5] (total=22 -> target=11)",
        legend: [["lg-act", "searching target=11"], ["lg-done", "subset sum = 11 hit!"]],
        build() {
            const arr = [1, 5, 11, 5];
            return [
                { stage: cellsHTML(arr, {}, { 0: "sum=22 (even!)" }), note: "Total sum is <code>22</code> (even) -> reduces cleanly to Subset Sum for <code>target = 11</code>!" },
                { stage: cellsHTML(arr, { 0: "is-active" }, { 0: "take 1 -> r=10" }), note: "<code>i=0</code>: take <code>1</code> -> remaining target <code>10</code>." },
                { stage: cellsHTML(arr, { 0: "is-done", 1: "is-done", 2: "is-dim", 3: "is-active" }, { 1: "+5", 3: "+5 -> r=0!" }), note: "Take <code>5</code> (<code>r=5</code>), skip <code>11</code> (<code>&gt; 5</code>), take final <code>5</code> -> <code>rem == 0</code>!" },
                { stage: panesHTML([{ title: "Subset A", items: [{ text: "[1, 5, 5] = 11", cls: "is-done" }] }, { title: "Subset B", items: [{ text: "[11] = 11", cls: "is-done" }] }]), note: "<b>Conclusion.</b> Returns <code>True</code>! Memoized <code>(i, rem)</code> solves equal partitioning in <code>O(N * S)</code>." },
            ];
        },
    };

    /* N56. q-coin-change-ii-unbounded */
    VIZ["q-coin-change-ii-unbounded"] = {
        title: "Coin Change II (coins=[1,2,5], amount=5): Unbounded dfs(i, rem)",
        legend: [["lg-act", "take stays at i"], ["lg-done", "4 unique combinations"]],
        build() {
            return [
                { stage: cellsHTML([1, 2, 5], { 0: "is-active" }, { 0: "stay at i=0" }), note: "Take coin <code>1</code> stays at <code>i = 0</code> (unlimited reuse); skip moves to <code>i = 1</code> forever." },
                { stage: cellsHTML([1, 2, 5], { 1: "is-active" }, { 1: "2+2+1" }), note: "Passing index <code>i</code> guarantees sorted order (never double-counting <code>1+2+2</code> and <code>2+1+2</code>!)." },
                { stage: cellsHTML([1, 2, 5], { 2: "is-done" }, { 2: "5 -> rem=0!" }), note: "Skip <code>1</code> and <code>2</code>, take single coin <code>5</code> -> hits <code>rem == 0</code> (+1 way)." },
                { stage: rowHTML("All 4 Combinations", ["5", "2+2+1", "2+1+1+1", "1+1+1+1+1"].map((x) => ({ t: x, c: "is-done" }))), note: "<b>Conclusion.</b> Unbounded Knapsack <code>dfs(i, rem - c) + dfs(i + 1, rem)</code> counts <code>4</code> combinations in <code>O(N * A)</code>!" },
            ];
        },
    };

    /* N57. q-burst-balloons-interval */
    VIZ["q-burst-balloons-interval"] = {
        title: "Burst Balloons [3, 1, 5, 8]: Picking LAST Balloon k in (l, r)",
        legend: [["lg-cmp", "fixed boundary l & r"], ["lg-done", "optimal burst order = 167"]],
        build() {
            return [
                { stage: cellsHTML([1, 3, 1, 5, 8, 1], { 0: "is-cmp", 5: "is-cmp" }, { 0: "pad 1", 5: "pad 1" }), note: "Pad boundaries with <code>1</code>. Instead of popping first, pick which balloon <code>k</code> pops <b>LAST</b>!" },
                { stage: cellsHTML([1, 3, 1, 5, 8, 1], { 0: "is-cmp", 4: "is-active", 5: "is-cmp" }, { 4: "k=8 LAST!" }), note: "If <code>8</code> pops LAST in <code>(0, 5)</code>, its neighbors are guaranteed to be boundaries <code>1</code> and <code>1</code> (<code>1*8*1 = 8</code>)!" },
                { stage: cellsHTML([1, 3, 1, 5, 8, 1], { 1: "is-done", 2: "is-done", 3: "is-done", 4: "is-cmp" }, { 2: "15+120+24=159" }), note: "Left subproblem <code>(0, 4)</code> is now 100% independent and yields <code>159</code> coins!" },
                { stage: cellsHTML(["1*3*5=15", "3*5*8=120", "1*3*8=24", "1*8*1=8", "Sum=167"], { 4: "is-done" }), note: "<b>Conclusion.</b> Total = <code>159 + 8 = 167</code>! Reverse last-balloon perspective makes intervals independent in <code>O(N^3)</code>." },
            ];
        },
    };

    /* N58. q-nim-win-lose */
    VIZ["q-nim-win-lose"] = {
        title: "Subtraction Game (Take 1, 2, or 3): Win/Lose Negamax States",
        legend: [["lg-done", "W (winning state)"], ["lg-out", "L (losing state: multiples of 4!)"]],
        build() {
            return [
                { stage: cellsHTML(["0:L", "1:W", "2:W", "3:W", "4:?", "5:?"], { 0: "is-out", 1: "is-done", 2: "is-done", 3: "is-done" }), note: "<code>0</code> is Losing (no stones left). From <code>1, 2, 3</code> you can move directly to <code>0 (L)</code> -> all Winning!" },
                { stage: cellsHTML(["0:L", "1:W", "2:W", "3:W", "4:L", "5:?"], { 4: "is-out" }, { 4: "all -> W!" }), note: "At <code>4</code>: taking 1, 2, or 3 leaves <code>3, 2, or 1</code> (ALL Winning for opponent!) -> <code>4</code> is Losing!" },
                { stage: cellsHTML(["0:L", "1:W", "2:W", "3:W", "4:L", "5:W"], { 5: "is-done", 4: "is-out" }, { 5: "take 1 -> 4(L)!" }), note: "At <code>5</code>: take 1 stone to force opponent onto <code>4 (L)</code> -> <code>5</code> is Winning!" },
                { stage: cellsHTML(["1:W", "2:W", "3:W", "4:L", "5:W", "6:W", "7:W", "8:L"], { 3: "is-out", 7: "is-out", 0: "is-done", 4: "is-done" }), note: "<b>Conclusion.</b> Boolean Negamax discovers the winning invariant automatically: lose iff <code>n % 4 == 0</code>!" },
            ];
        },
    };

    /* N59. q-predict-winner-negamax */
    VIZ["q-predict-winner-negamax"] = {
        title: "Predict the Winner on [1, 5, 233, 7] via Memoized diff(l, r)",
        legend: [["lg-act", "taking edge"], ["lg-done", "Player 1 dominates (+222)"]],
        build() {
            const a = [1, 5, 233, 7];
            return [
                { stage: cellsHTML(a, { 0: "is-active", 3: "is-active" }, { 0: "L=0", 3: "R=3" }), note: "P1 chooses between taking <code>1</code> (leaving <code>[5, 233, 7]</code>) or taking <code>7</code> (leaving <code>[1, 5, 233]</code>)." },
                { stage: cellsHTML(a, { 0: "is-done", 1: "is-cmp", 2: "is-cmp", 3: "is-cmp" }, { 0: "P1 takes 1!" }), note: "If P1 takes <code>1</code>, P2 faces <code>[5, 233, 7]</code> — whichever end P2 takes, P2 exposes <code>233</code> to P1!" },
                { stage: cellsHTML(a, { 0: "is-done", 2: "is-done", 3: "is-out" }, { 2: "P1 grabs 233!" }), note: "Optimal subgame <code>diff(1, 3) = -221</code> -> P1 net advantage = <code>1 - (-221) = +222</code>!" },
                { stage: cellsHTML(["diff(0,3) = +222 >= 0 -> TRUE!"], { 0: "is-done" }), note: "<b>Conclusion.</b> Zero-sum Negamax + <code>(l, r)</code> memoization evaluates all ranges in <code>O(N^2)</code>!" },
            ];
        },
    };

    /* N60. q-rob-3stage-bridge */
    VIZ["q-rob-3stage-bridge"] = {
        title: "House Robber [2, 7, 9, 3, 1]: Table -> O(1) Rolling Variables",
        legend: [["lg-act", "cur = max(val+next2, next1)"], ["lg-done", "O(1) final answer = 12"]],
        options: [
            { value: "roll", label: "O(1) Rolling Variables" },
            { value: "table", label: "Bottom-Up 1D Table" },
        ],
        build(opt = "roll") {
            if (opt === "table") {
                return [
                    { stage: cellsHTML(["?", "?", "?", "?", "1", "0", "0"], { 4: "is-done", 5: "is-done", 6: "is-done" }), note: "Base padding <code>dp[5]=dp[6]=0</code>; <code>dp[4] = max(1+0, 0) = 1</code>." },
                    { stage: cellsHTML(["?", "?", "10", "3", "1", "0", "0"], { 2: "is-done", 3: "is-done" }), note: "Loop backward: <code>dp[3]=3</code>, <code>dp[2]=max(9+1, 3)=10</code>." },
                    { stage: cellsHTML(["?", "10", "10", "3", "1", "0", "0"], { 1: "is-done" }), note: "<code>dp[1] = max(7 + 3, 10) = 10</code>." },
                    { stage: cellsHTML(["12", "10", "10", "3", "1", "0", "0"], { 0: "is-done" }, { 0: "ANS=12" }), note: "<b>Conclusion.</b> <code>dp[0] = max(2 + 10, 10) = 12</code> iteratively with zero call stack!" },
                ];
            }
            return [
                { stage: cellsHTML(["val=1", "next1=1", "next2=0"], { 1: "is-active" }), note: "Start backward at <code>1</code>: <code>cur = max(1+0, 0) = 1</code> -> shift <code>(next2=0, next1=1)</code>." },
                { stage: cellsHTML(["val=3", "next1=3", "next2=1"], { 1: "is-active" }), note: "At <code>3</code>: <code>cur = max(3+0, 1) = 3</code> -> shift <code>(next2=1, next1=3)</code>." },
                { stage: cellsHTML(["val=9,7", "next1=10", "next2=10"], { 1: "is-active" }), note: "At <code>9</code> -> <code>10</code>; at <code>7</code> -> <code>max(7+3, 10) = 10</code>." },
                { stage: cellsHTML(["val=2", "next1=12!", "next2=10"], { 1: "is-done" }, { 1: "O(1) space!" }), note: "<b>Conclusion.</b> At <code>2</code>: <code>max(2+10, 10) = 12</code> using only TWO scalar variables (<code>O(1)</code> space)!" },
            ];
        },
    };

    /* N61. q-coin-change-bottomup */
    VIZ["q-coin-change-bottomup"] = {
        title: "Coin Change Bottom-Up Tabulation dp[0..6] (coins = [1, 3, 4])",
        legend: [["lg-act", "filling dp[a] forward"], ["lg-done", "finalized dp cell"]],
        build() {
            return [
                { stage: cellsHTML(["0", "∞", "∞", "∞", "∞", "∞", "∞"], { 0: "is-done" }, { 0: "base=0" }), note: "Seed <code>dp[0] = 0</code> and initialize <code>dp[1..6] = INF</code>." },
                { stage: cellsHTML(["0", "1", "2", "1", "∞", "∞", "∞"], { 1: "is-done", 2: "is-done", 3: "is-done" }, { 3: "coin 3!" }), note: "Forward loop <code>a = 1..3</code>: <code>dp[1]=1, dp[2]=2, dp[3]=1</code>." },
                { stage: cellsHTML(["0", "1", "2", "1", "1", "2", "∞"], { 4: "is-done", 5: "is-done" }, { 4: "coin 4!" }), note: "<code>a = 4</code> hits <code>1 + dp[0] = 1</code>; <code>a = 5</code> hits <code>1 + dp[1] = 2</code>." },
                { stage: cellsHTML(["0", "1", "2", "1", "1", "2", "2"], { 6: "is-done", 3: "is-cmp" }, { 6: "1+dp[3]=2!" }), note: "<b>Conclusion.</b> <code>dp[6] = min(1+dp[5], 1+dp[3], 1+dp[2]) = 2</code> iteratively — zero stack overflow even at <code>amount = 100,000</code>!" },
            ];
        },
    };

    /* N62. q-tail-list-reverse */
    VIZ["q-tail-list-reverse"] = {
        title: "Tail-Recursive Linked-List Reversal (Flip Link BEFORE Recursing)",
        legend: [["lg-act", "cur.next = prev (pre-work)"], ["lg-done", "reversed chain"]],
        build() {
            return [
                { stage: cellsHTML(["prev=None", "cur=1", "2", "3"], { 1: "is-active" }), note: "Call <code>rev(cur=1, prev=None)</code>: flip <code>1 -&gt; None</code> BEFORE tail call!" },
                { stage: cellsHTML(["1->None", "cur=2", "3"], { 0: "is-done", 1: "is-active" }), note: "Tail call <code>rev(cur=2, prev=1)</code>: flip <code>2 -&gt; 1</code> BEFORE next tail call!" },
                { stage: cellsHTML(["2->1->None", "cur=3"], { 0: "is-done", 1: "is-active" }), note: "Tail call <code>rev(cur=3, prev=2)</code>: flip <code>3 -&gt; 2</code>, tail call <code>rev(None, 3)</code>." },
                { stage: cellsHTML(["3", "2", "1", "None"], { 0: "is-done", 1: "is-done", 2: "is-done" }, { 0: "ret prev=3" }), note: "<b>Conclusion.</b> Base <code>cur == None</code> returns <code>prev = 3</code> directly — zero post-work after the recursive call!" },
            ];
        },
    };

    /* N63. q-tail-reverse-str */
    VIZ["q-tail-reverse-str"] = {
        title: "Tail String Reverse ('code') -> 1-to-1 Manual TCO Loop",
        legend: [["lg-act", "index i walking backward"], ["lg-done", "reversed buffer"]],
        build() {
            const s = ["c", "o", "d", "e"];
            return [
                { stage: stackHTML(cellsHTML(s, { 3: "is-active" }, { 3: "i=3" }), rowHTML("buf", [{ t: "e", c: "is-done" }])), note: "Start <code>i = 3</code>: push <code>'e'</code>, tail call <code>step(2)</code> (or <code>i--</code> in loop)." },
                { stage: stackHTML(cellsHTML(s, { 2: "is-active" }, { 2: "i=2" }), rowHTML("buf", ["e", { t: "d", c: "is-done" }])), note: "<code>i = 2</code>: push <code>'d'</code>, tail step to <code>i = 1</code>." },
                { stage: stackHTML(cellsHTML(s, { 1: "is-active" }, { 1: "i=1" }), rowHTML("buf", ["e", "d", { t: "o", c: "is-done" }])), note: "<code>i = 1</code>: push <code>'o'</code>, tail step to <code>i = 0</code>." },
                { stage: stackHTML(cellsHTML(s, { 0: "is-done" }), rowHTML("Joined", [{ t: "edoc", c: "is-done" }])), note: "<b>Conclusion.</b> <code>i = 0</code> pushes <code>'c'</code>; <code>i &lt; 0</code> joins to <code>\"edoc\"</code> — translating mechanically to an <code>O(1)</code>-stack <code>while</code> loop!" },
            ];
        },
    };

    /* N64. q-cps-factorial-chain */
    VIZ["q-cps-factorial-chain"] = {
        title: "CPS Factorial(4): Packing Pending '* n' Into Continuation k",
        legend: [["lg-act", "wrapping continuation k"], ["lg-done", "invoking chain from base 1"]],
        build() {
            return [
                { stage: panesHTML([{ title: "Call (strictly TAIL!)", items: [{ text: "fact_cps(4, id)", cls: "is-act" }] }, { title: "Heap Continuation k", items: ["k0 = x => x"] }]), note: "Start with identity continuation <code>k0 = x =&gt; x</code>." },
                { stage: panesHTML([{ title: "Tail Call", items: [{ text: "fact_cps(3, k1)", cls: "is-act" }] }, { title: "Heap Continuation k", items: ["k1(r) = k0(4 * r)"] }]), note: "Pack pending <code>4 * ?</code> inside closure <code>k1</code> and pass it downward in tail position!" },
                { stage: panesHTML([{ title: "Tail Call Base", items: [{ text: "fact_cps(1, k3)", cls: "is-done" }] }, { title: "Heap Chain Built", items: ["k3(r) -> k2(2*r) -> k1(3*r) -> k0(4*r)"] }]), note: "Base <code>n == 1</code> invokes <code>k3(1)</code> -> triggers <code>2 * 1 = 2 -&gt; 3 * 2 = 6 -&gt; 4 * 6 = 24</code>!" },
                { stage: panesHTML([{ title: "Final Return", items: [{ text: "24", cls: "is-done" }] }]), note: "<b>Conclusion.</b> CPS converts ANY non-tail post-work into tail calls by storing pending operations as heap closures!" },
            ];
        },
    };

    /* N65. q-cps-trampoline-tree */
    VIZ["q-cps-trampoline-tree"] = {
        title: "CPS + Trampoline Summing 2,500-Deep Skewed Tree at Stack Depth = 1",
        legend: [["lg-act", "bouncing heap thunk"], ["lg-done", "hardware stack O(1)"]],
        build() {
            return [
                { stage: panesHTML([{ title: "Hardware Call Stack", items: [{ text: "trampoline() [depth 1]", cls: "is-done" }] }, { title: "Heap Continuations", items: [{ text: "1 node -> thunk", cls: "is-act" }] }]), note: "Normal recursion on 2,500-node skewed tree crashes Python (limit 1,000)!" },
                { stage: panesHTML([{ title: "Hardware Call Stack", items: [{ text: "trampoline() [depth 1!]", cls: "is-done" }] }, { title: "Heap Continuations", items: [{ text: "1,250 closures on HEAP", cls: "is-cmp" }] }]), note: "Each node returns a thunk closure -> hardware call stack pops back to depth 1 every bounce!" },
                { stage: panesHTML([{ title: "Hardware Call Stack", items: [{ text: "trampoline() [depth 1!]", cls: "is-done" }] }, { title: "Heap Continuations", items: [{ text: "2,500 closures unwinding via thunks", cls: "is-act" }] }]), note: "Bottom leaf returns <code>() =&gt; k(0)</code>; heap continuations sum upward one thunk bounce at a time." },
                { stage: panesHTML([{ title: "Final Sum (1..2500)", items: [{ text: "3126250 (0 stack overflows!)", cls: "is-done" }] }]), note: "<b>Conclusion.</b> CPS + Trampoline moves arbitrary branching recursion off the tiny call stack onto gigabytes of heap!" },
            ];
        },
    };

    /* N66. q-preorder-explicit-stack */
    VIZ["q-preorder-explicit-stack"] = {
        title: "Iterative Pre-Order on [4, 2, 6, 1, 3]: Push Right BEFORE Left",
        legend: [["lg-act", "popped & emitted"], ["lg-done", "Pre-Order output"]],
        build() {
            return [
                { stage: makeStackPanes([{ text: "4", cls: "is-act" }], "Pre-Order", []), note: "Pop <code>4</code>, emit <code>4</code>, push <b>right (6)</b> THEN <b>left (2)</b> so 2 sits on top!" },
                { stage: makeStackPanes([{ text: "6" }, { text: "2", cls: "is-act" }], "Pre-Order", [{ text: "4", cls: "is-done" }]), note: "Pop <code>2</code>, emit <code>2</code>, push right <code>3</code> then left <code>1</code>." },
                { stage: makeStackPanes([{ text: "6" }, { text: "3" }, { text: "1", cls: "is-act" }], "Pre-Order", ["4", "2"]), note: "Pop <code>1</code> (emit), then pop <code>3</code> (emit)." },
                { stage: makeStackPanes([], "Pre-Order", ["4", "2", "1", "3", "6"].map((x) => ({ text: x, cls: "is-done" }))), note: "<b>Conclusion.</b> Finally pop <code>6</code> -> exact Pre-Order <code>[4, 2, 1, 3, 6]</code> using a plain heap stack!" },
            ];
        },
    };

    /* N67. q-hanoi-explicit-stack */
    VIZ["q-hanoi-explicit-stack"] = {
        title: "Iterative Tower of Hanoi (n = 2) Using Phase-Tagged Heap Stack",
        legend: [["lg-act", "expanding sub-task"], ["lg-done", "direct move emitted"]],
        build() {
            return [
                { stage: makeStackPanes([{ text: "(expand, 2, A, B, C)", cls: "is-act" }], "Moves", []), note: "Pop <code>(expand, 2, A,B,C)</code> -> push 3 tasks in exact REVERSE order!" },
                { stage: makeStackPanes([{ text: "(exp,1,B,A,C)" }, { text: "(MOVE,2,A->C)" }, { text: "(exp,1,A,C,B)", cls: "is-act" }], "Moves", []), note: "Top is <code>(exp, 1, A,C,B)</code> -> expands to direct move <code>D1: A-&gt;B</code>." },
                { stage: makeStackPanes([{ text: "(exp,1,B,A,C)" }, { text: "(MOVE,2,A->C)", cls: "is-done" }], "Moves", [{ text: "D1:A->B", cls: "is-done" }, { text: "D2:A->C", cls: "is-done" }]), note: "Pop <code>(MOVE, 2, A-&gt;C)</code> -> emits <code>D2:A-&gt;C</code>!" },
                { stage: makeStackPanes([], "Moves", ["D1:A->B", "D2:A->C", "D1:B->C"].map((x) => ({ text: x, cls: "is-done" }))), note: "<b>Conclusion.</b> Final task emits <code>D1:B-&gt;C</code> — exact same sequence as recursive Hanoi with zero call stack!" },
            ];
        },
    };

    /* N68. q-cache-leak-profile */
    VIZ["q-cache-leak-profile"] = {
        title: "Request-Scoped Inner Memo Cache: 0 Memory Leaks + Hit Profiling",
        legend: [["lg-done", "GC'd cleanly on return"], ["lg-act", "cache hits"]],
        build() {
            return [
                { stage: panesHTML([{ title: "solver.ways(15) starts", items: [{ text: "Allocates local memo inside call", cls: "is-act" }] }]), note: "Creates fresh inner cache scoped strictly to this single <code>ways(15)</code> invocation." },
                { stage: panesHTML([{ title: "During ways(15)", items: [{ text: "misses = 16 (states 0..15)", cls: "is-cmp" }, { text: "hits = 13 (O(1) reuse!)", cls: "is-done" }] }]), note: "Cache hits eliminate exponential re-computation -> returns <code>987</code> instantly." },
                { stage: panesHTML([{ title: "After ways(15) returns", items: [{ text: "Local cache refcount = 0 -> FREED!", cls: "is-done" }] }]), note: "Unlike <code>@lru_cache</code> on a method (which retains <code>self</code> forever), local cache frees 100% of RAM!" },
                { stage: panesHTML([{ title: "Second call ways(10)", items: [{ text: "ans=89, hits=8, misses=11 (clean!)", cls: "is-done" }] }]), note: "<b>Conclusion.</b> Always put unbounded memo caches on local inner helpers to prevent long-lived server memory leaks!" },
            ];
        },
    };

    /* N69. q-untrusted-depth-guard */
    VIZ["q-untrusted-depth-guard"] = {
        title: "Defensive max_depth Guard Against Deep Untrusted JSON Payloads",
        legend: [["lg-done", "safe within limit"], ["lg-out", "DoS payload rejected cleanly"]],
        build() {
            return [
                { stage: cellsHTML(["depth 0", "depth 1", "depth 2", "depth 3"], { 0: "is-done", 1: "is-done" }, { 1: "limit=1" }), note: "Untrusted payload arrives; defensive guard checks <code>if depth &gt; max_depth</code> BEFORE recursing." },
                { stage: cellsHTML(["depth 0", "depth 1", "depth 2", "depth 3"], { 2: "is-out" }, { 2: "2 > 1 REJECT!" }), note: "With <code>max_depth=1</code>, descending to <code>b: [1, 2]</code> immediately raises a controlled <code>ValueError</code>!" },
                { stage: cellsHTML(["depth 0", "depth 1", "depth 2", "depth 3"], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done" }, { 3: "limit=4 OK" }), note: "With <code>max_depth=4</code>, all 3 scalar leaves (<code>1, 2, 3</code>) are counted safely." },
                { stage: panesHTML([{ title: "Production Benefit", items: [{ text: "Controlled 400 Bad Request instead of SIGSEGV / crash!", cls: "is-done" }] }]), note: "<b>Conclusion.</b> Always enforce an explicit <code>max_depth</code> parameter whenever recursing over external JSON or ASTs!" },
            ];
        },
    };

    /* N70. q-fold-left-vs-right */
    VIZ["q-fold-left-vs-right"] = {
        title: "Non-Associative Grouping: fold_left (Top-Down) vs fold_right (Bottom-Up)",
        legend: [["lg-act", "fold_left (tail/acc)"], ["lg-done", "fold_right (post-work)"]],
        build() {
            return [
                { stage: panesHTML([{ title: "fold_left step 1", items: [{ text: "acc = (0-a)", cls: "is-act" }] }, { title: "fold_right dive", items: ["waiting for fold_right(['b','c'])"] }]), note: "<code>fold_left</code> combines immediately on the way DOWN (tail recursion)." },
                { stage: panesHTML([{ title: "fold_left step 2", items: [{ text: "acc = ((0-a)-b)", cls: "is-act" }] }, { title: "fold_right base", items: [{ text: "tail -> (c-0)", cls: "is-done" }] }]), note: "<code>fold_right</code> dives to the end first, combining from the right: <code>(c-0)</code>." },
                { stage: panesHTML([{ title: "fold_left done", items: [{ text: "(((0-a)-b)-c)", cls: "is-act" }] }, { title: "fold_right unwind", items: [{ text: "(b-(c-0))", cls: "is-done" }] }]), note: "<code>fold_left</code> finishes left-associated; <code>fold_right</code> unwinds right-associated." },
                { stage: panesHTML([{ title: "fold_left Result", items: [{ text: "(((0-a)-b)-c)", cls: "is-done" }] }, { title: "fold_right Result", items: [{ text: "(a-(b-(c-0)))", cls: "is-done" }] }]), note: "<b>Conclusion.</b> <code>fold_left</code> = Top-Down Tail Recursion; <code>fold_right</code> = Bottom-Up Post-Work Recursion!" },
            ];
        },
    };

    /* N71. q-unfold-and-zcomb */
    VIZ["q-unfold-and-zcomb"] = {
        title: "Unfold Anamorphism (Collatz Seed 6) & Nameless Z-Combinator pow2(8)",
        legend: [["lg-act", "unfolding next seed"], ["lg-done", "emitted stream / Z-result"]],
        build() {
            return [
                { stage: rowHTML("Unfold Seed 6", [{ t: "6", c: "is-act" }, { t: "even -> 3", c: "is-cmp" }]), note: "<code>unfold(6, collatz_step)</code> emits <code>6</code> and lazily recurses on seed <code>3</code>." },
                { stage: rowHTML("Collatz Stream", ["6", "3", "10", "5", "16"].map((x, i) => ({ t: x, c: i === 4 ? "is-act" : "is-done" }))), note: "Odd <code>3 -&gt; 10</code>, even <code>10 -&gt; 5</code>, odd <code>5 -&gt; 16</code>." },
                { stage: rowHTML("Collatz Complete", ["6", "3", "10", "5", "16", "8", "4", "2", "1"].map((x) => ({ t: x, c: "is-done" }))), note: "<code>16 -&gt; 8 -&gt; 4 -&gt; 2 -&gt; 1 -&gt; None</code> halts the lazy generator cleanly." },
                { stage: panesHTML([{ title: "Anonymous Z-Combinator", items: [{ text: "Z(self => n => n===0 ? 1 : 2*self(n-1))", cls: "is-cmp" }, { text: "pow2(8) = 256 (0 named self-calls!)", cls: "is-done" }] }]), note: "<b>Conclusion.</b> <code>unfold</code> generates structures from seeds, and the Z-combinator proves recursion needs no named function!" },
            ];
        },
    };


    /* ======================================================================
       TOPIC 4 DEEP-DIVE VISUAL LENS ANIMATIONS (4 New Dedicated Widgets)
       ====================================================================== */

    /* T4-1. rec-lens1-call-stack */
    VIZ["rec-lens1-call-stack"] = {
        title: "Lens 1 (Call Stack Boxes): Winding & Unwinding sum_odds(5)",
        legend: [["lg-act", "top active frame"], ["lg-cmp", "paused waiting frame"], ["lg-done", "substituted & popped"]],
        build() {
            const src = [
                "def sum_odds(n):",
                "    if n <= 1: return 1",
                "    sub = sum_odds(n - 2)",
                "    return n + sub",
            ];
            const frame = (line, stk, sideTitle, sideItems, note) => ({
                stage: stackHTML(
                    codeHTML(src, { [line]: "is-act" }),
                    makeStackPanes(stk, sideTitle, sideItems, "winding...")
                ),
                note,
            });
            return [
                frame(0, [{ text: "sum_odds(5) | n=5", cls: "is-act" }], "Stack Metrics", ["Depth = 1", "Phase: Winding"], "Push bottom box <code>sum_odds(5)</code>. Since <code>5 &gt; 1</code>, it pauses at line 3 waiting for <code>sum_odds(3)</code>."),
                frame(2, [{ text: "sum_odds(5): 5 + ?", cls: "is-cmp" }, { text: "sum_odds(3) | n=3", cls: "is-act" }], "Stack Metrics", ["Depth = 2", "Phase: Winding"], "Push <code>sum_odds(3)</code> directly on top. Notice <code>sum_odds(5)</code> stays frozen with its private <code>n=5</code>."),
                frame(2, [{ text: "sum_odds(5): 5 + ?", cls: "is-cmp" }, { text: "sum_odds(3): 3 + ?", cls: "is-cmp" }, { text: "sum_odds(1) | n=1", cls: "is-act" }], "Stack Metrics", ["Depth = 3 (PEAK!)", "Phase: Winding"], "Push <code>sum_odds(1)</code> on top. Peak stack height = <code>3</code> boxes -> determines <b>Space Complexity</b>!"),
                frame(1, [{ text: "sum_odds(5): 5 + ?", cls: "is-cmp" }, { text: "sum_odds(3): 3 + ?", cls: "is-cmp" }, { text: "sum_odds(1) -> ret 1", cls: "is-done" }], "Return Arrow", [{ text: "1 -> to sum_odds(3)", cls: "is-done" }], "Top box hits <b>Base Case</b> <code>n &lt;= 1</code>! Returns <code>1</code> and pops off the stack."),
                frame(3, [{ text: "sum_odds(5): 5 + ?", cls: "is-cmp" }, { text: "sum_odds(3): 3+1 = 4", cls: "is-done" }], "Return Arrow", [{ text: "4 -> to sum_odds(5)", cls: "is-done" }], "Unwind <code>sum_odds(3)</code>: substitutes <code>sub = 1</code> into <code>3 + ?</code> -> computes <code>4</code> and pops!"),
                frame(3, [{ text: "sum_odds(5): 5+4 = 9", cls: "is-done" }], "Final Result", [{ text: "returns 9!", cls: "is-done" }], "Unwind bottom box <code>sum_odds(5)</code>: substitutes <code>sub = 4</code> -> computes <code>5 + 4 = 9</code>."),
                frame(3, [], "Summary", [{ text: "Answer = 9", cls: "is-done" }, { text: "Peak = 3 frames", cls: "is-done" }], "<b>Conclusion.</b> Call Stack Boxes expose private locals, paused post-work, LIFO return order, and exact peak stack space!"),
            ];
        },
    };

    /* T4-2. rec-lens2-recursion-tree */
    VIZ["rec-lens2-recursion-tree"] = {
        title: "Lens 2 (Recursion Tree): DFS Order, Stack Reuse & Duplicates on fib(4)",
        legend: [["lg-act", "currently on stack"], ["lg-cmp", "duplicate fib(2)!"], ["lg-done", "returned & freed"]],
        build() {
            const nodes = {
                n1: { x: 295, y: 26, label: "#1 f(4)", w: 72 },
                n2: { x: 180, y: 86, label: "#2 f(3)", w: 72 },
                n7: { x: 430, y: 86, label: "#7 f(2)", w: 72 },
                n3: { x: 112, y: 148, label: "#3 f(2)", w: 72 },
                n6: { x: 252, y: 148, label: "#6 f(1)", w: 72 },
                n4: { x: 64,  y: 212, label: "#4 f(1)", w: 72 },
                n5: { x: 164, y: 212, label: "#5 f(0)", w: 72 },
                n8: { x: 378, y: 148, label: "#8 f(1)", w: 72 },
                n9: { x: 482, y: 148, label: "#9 f(0)", w: 72 },
            };
            const edges = [["n1", "n2"], ["n1", "n7"], ["n2", "n3"], ["n2", "n6"], ["n3", "n4"], ["n3", "n5"], ["n7", "n8"], ["n7", "n9"]];
            return [
                { stage: pillTreeSVG(560, 250, nodes, edges, { n1: "n-act" }), note: "Visit <code>#1 fib(4)</code>. Remember: execution runs <b>Depth-First Left-to-Right</b>, NOT level by level!" },
                { stage: pillTreeSVG(560, 250, nodes, edges, { n1: "n-act", n2: "n-act", n3: "n-act", n4: "n-act" }, { "n1>n2": "e-act", "n2>n3": "e-act", "n3>n4": "e-act" }, { n4: "base=1" }), note: "Left spine dives to <code>#4 f(1)</code>! Simultaneous stack depth hits peak = <b>4 frames (Tree Height = Space)</b>." },
                { stage: pillTreeSVG(560, 250, nodes, edges, { n1: "n-act", n2: "n-act", n3: "n-done", n4: "n-done", n5: "n-done" }, { "n3>n4": "e-done", "n3>n5": "e-done" }, { n3: "ret 1+0=1", n4: "1", n5: "0" }), note: "<code>#5 f(0)=0</code> returns -> <code>#3 f(2)</code> combines <code>1 + 0 = 1</code> and bubbles <code>1</code> up to <code>#2 f(3)</code>." },
                { stage: pillTreeSVG(560, 250, nodes, edges, { n1: "n-act", n2: "n-done", n3: "n-done", n4: "n-done", n5: "n-done", n6: "n-done" }, { "n2>n3": "e-done", "n2>n6": "e-done" }, { n2: "ret 1+1=2", n6: "1" }), note: "<code>#6 f(1)=1</code> returns -> entire left subtree <code>#2 f(3)=2</code> finishes and ALL its stack frames are popped!" },
                { stage: pillTreeSVG(560, 250, nodes, edges, { n1: "n-act", n2: "n-done", n3: "n-cmp", n4: "n-done", n5: "n-done", n6: "n-done", n7: "n-cmp" }, { "n1>n7": "e-act" }, { n3: "DUP f(2)!", n7: "DUP f(2)!" }), note: "Now right branch enters <code>#7 f(2)</code> — <b>LOOK!</b> <code>f(2)</code> is circled TWICE (<code>#3</code> and <code>#7</code>) -> exact Memoization signal!" },
                { stage: pillTreeSVG(560, 250, nodes, edges, { n1: "n-act", n2: "n-done", n3: "n-cmp", n4: "n-done", n5: "n-done", n6: "n-done", n7: "n-done", n8: "n-done", n9: "n-done" }, { "n7>n8": "e-done", "n7>n9": "e-done" }, { n7: "ret 1", n8: "1", n9: "0" }), note: "Without memoization, <code>#7 f(2)</code> re-expands <code>#8 f(1)</code> and <code>#9 f(0)</code> to recompute <code>1</code>." },
                { stage: pillTreeSVG(560, 250, nodes, edges, { n1: "n-done", n2: "n-done", n3: "n-cmp", n4: "n-done", n5: "n-done", n6: "n-done", n7: "n-cmp", n8: "n-done", n9: "n-done" }, { "n1>n2": "e-done", "n1>n7": "e-done" }, { n1: "2+1=3", n2: "2", n7: "1" }), note: "<b>Conclusion.</b> Recursion Tree reveals 3 facts at once: Time = <code>9</code> nodes (<code>O(2^N)</code>), Space = height <code>4</code> (<code>O(N)</code>), and duplicate <code>f(2)</code> -> Memoize!" },
            ];
        },
    };

    /* T4-3. rec-lens3-decision-tree */
    VIZ["rec-lens3-decision-tree"] = {
        title: "Lens 3 (Decision Tree): Input-Output Choice Branches on Subsets of 'ab'",
        legend: [["lg-act", "down edge = Choose"], ["lg-cmp", "up edge = Unchoose"], ["lg-done", "leaf (in == '')"]],
        build() {
            const nodes = {
                r:  { x: 300, y: 28,  label: '"" | "ab"', w: 94 },
                l:  { x: 155, y: 98,  label: '"a" | "b"', w: 94 },
                ri: { x: 445, y: 98,  label: '"" | "b"',  w: 88 },
                l1: { x: 78,  y: 170, label: '"ab" | ""', w: 94 },
                l2: { x: 226, y: 170, label: '"a" | ""',  w: 86 },
                r1: { x: 374, y: 170, label: '"b" | ""',  w: 86 },
                r2: { x: 522, y: 170, label: '"" | ""',   w: 82 },
            };
            const edges = [["r", "l"], ["r", "ri"], ["l", "l1"], ["l", "l2"], ["ri", "r1"], ["ri", "r2"]];
            const make = (nSt, eSt, subs, res, note) => ({
                stage: stackHTML(
                    pillTreeSVG(600, 214, nodes, edges, nSt, eSt, subs, 90, 34),
                    rowHTML("Collected Leaves", res.length ? res.map((x) => ({ t: x, c: "is-done" })) : [{ t: "(none yet)", c: "is-ghost" }])
                ),
                note,
            });
            return [
                make({ r: "n-act" }, {}, { r: "start" }, [], "Root starts with <code>out = \"\"</code> and <code>in = \"ab\"</code>. Every edge down makes 1 choice about the next char!"),
                make({ r: "n-cmp", l: "n-act" }, { "r>l": "e-act" }, { l: "pick 'a'" }, [], "Take LEFT edge (<b>Choose</b> <code>'a'</code>): <code>out</code> grows to <code>\"a\"</code>, <code>in</code> shrinks to <code>\"b\"</code>."),
                make({ r: "n-cmp", l: "n-cmp", l1: "n-done" }, { "r>l": "e-act", "l>l1": "e-done" }, { l1: "LEAF!" }, ['"ab"'], "Take LEFT edge (<b>Choose</b> <code>'b'</code>): <code>in == \"\"</code> -> LEAF reached! Record <code>\"ab\"</code>."),
                make({ r: "n-cmp", l: "n-act", l1: "n-done", l2: "n-done" }, { "r>l": "e-act", "l>l1": "e-done", "l>l2": "e-done" }, { l: "backtrack", l2: "skip 'b'" }, ['"ab"', '"a"'], "Walk UP edge (<b>Unchoose</b> <code>'b'</code>), take RIGHT edge (skip <code>'b'</code>) -> record leaf <code>\"a\"</code>!"),
                make({ r: "n-cmp", l: "n-done", l1: "n-done", l2: "n-done", ri: "n-act" }, { "r>l": "e-done", "r>ri": "e-act" }, { ri: "skip 'a'" }, ['"ab"', '"a"'], "Walk UP to root (<b>Unchoose</b> <code>'a'</code>), take RIGHT edge (skip <code>'a'</code>) -> <code>out=\"\" | in=\"b\"</code>."),
                make({ r: "n-cmp", l: "n-done", l1: "n-done", l2: "n-done", ri: "n-act", r1: "n-done" }, { "r>ri": "e-act", "ri>r1": "e-done" }, { r1: "pick 'b'" }, ['"ab"', '"a"', '"b"'], "Choose <code>'b'</code> -> reaches leaf <code>\"b\" | \"\"</code> -> record <code>\"b\"</code>!"),
                make({ r: "n-done", l: "n-done", ri: "n-done", l1: "n-done", l2: "n-done", r1: "n-done", r2: "n-done" }, { "r>l": "e-done", "r>ri": "e-done", "l>l1": "e-done", "l>l2": "e-done", "ri>r1": "e-done", "ri>r2": "e-done" }, { r2: "skip 'b'" }, ['"ab"', '"a"', '"b"', '""'], "<b>Conclusion.</b> Skip <code>'b'</code> records <code>\"\"</code>. In a Decision Tree, edges = choices, leaves = answers, and walking up = backtracking!"),
            ];
        },
    };

    /* T4-4. rec-lens4-box-reduction */
    VIZ["rec-lens4-box-reduction"] = {
        title: "Lens 4 (Box Reduction / IBH): Designing Without Unrolling Nested Calls",
        legend: [["lg-act", "peeled 1 piece"], ["lg-cmp", "Hypothesis (trusted black box)"], ["lg-done", "Induction (combined answer)"]],
        options: [
            { value: "str", label: 'IBH on String Reverse ("cat")' },
            { value: "list", label: "IBH on Linked List Length (1->2->3)" },
        ],
        build(opt = "str") {
            if (opt === "list") {
                const nodes = {
                    big:  { x: 14,  y: 66,  w: 136, h: 48, label: "1 -> 2 -> 3" },
                    head: { x: 214, y: 16,  w: 144, h: 46, label: "Head: 1 (+1)" },
                    sub:  { x: 186, y: 116, w: 200, h: 46, label: "Tail [2->3] (Trust!)" },
                    ans:  { x: 438, y: 66,  w: 144, h: 48, label: "1 + 2 = 3" },
                };
                const edges = [{ a: "big", b: "head", id: "bh" }, { a: "big", b: "sub", id: "bs" }, { a: "head", b: "ans", id: "ha" }, { a: "sub", b: "ans", id: "sa" }];
                return [
                    { stage: scene(600, 194, nodes, edges, { n: { big: "n-act", head: "hide", sub: "hide", ans: "hide" } }), note: "<b>Goal:</b> Design <code>length(head)</code> using ONLY 2 boxes — never unroll all nodes!" },
                    { stage: scene(600, 194, nodes, edges, { n: { big: "n-idle", head: "n-act", sub: "n-cmp", ans: "hide" }, e: { bh: "e-act", bs: "e-act" }, sub: { head: "1 node", sub: "smaller list" } }), note: "<b>Split:</b> Peel off <code>head (1)</code> and pass <code>head.next</code> into the smaller black box." },
                    { stage: scene(600, 194, nodes, edges, { n: { big: "n-idle", head: "n-act", sub: "n-cmp", ans: "hide" }, sub: { sub: "HYPOTHESIS -> ret 2" } }), note: "<b>Hypothesis (H):</b> Assume <code>length(head.next)</code> magically returns the right answer <code>2</code>!" },
                    { stage: scene(600, 194, nodes, edges, { n: { big: "n-done", head: "n-done", sub: "n-done", ans: "n-done" }, e: { bh: "e-done", bs: "e-done", ha: "e-done", sa: "e-done" }, sub: { ans: "Base: None -> 0" } }), note: "<b>Conclusion.</b> <b>Induction (I):</b> Combine <code>1 + length(head.next)</code>; <b>Base (B):</b> <code>None -&gt; 0</code>. Zero deep tracing needed!" },
                ];
            }
            const nodes = {
                big:  { x: 14,  y: 66,  w: 136, h: 48, label: 'Input: "cat"' },
                head: { x: 218, y: 16,  w: 136, h: 46, label: 'Peel: "c"' },
                sub:  { x: 184, y: 116, w: 204, h: 46, label: 'Black Box: rev("at")' },
                ans:  { x: 438, y: 66,  w: 144, h: 48, label: '"ta" + "c"' },
            };
            const edges = [{ a: "big", b: "head", id: "bh" }, { a: "big", b: "sub", id: "bs" }, { a: "head", b: "ans", id: "ha" }, { a: "sub", b: "ans", id: "sa" }];
            return [
                { stage: scene(600, 194, nodes, edges, { n: { big: "n-act", head: "hide", sub: "hide", ans: "hide" } }), note: "<b>Goal:</b> Design <code>reverse(\"cat\")</code> using the <b>IBH (Induction–Base–Hypothesis)</b> 2-box diagram." },
                { stage: scene(600, 194, nodes, edges, { n: { big: "n-idle", head: "n-act", sub: "n-cmp", ans: "hide" }, e: { bh: "e-act", bs: "e-act" }, sub: { head: "1st char", sub: "size N - 1" } }), note: "<b>Peel 1 piece:</b> Separate <code>\"c\"</code> from smaller suffix <code>\"at\"</code>." },
                { stage: scene(600, 194, nodes, edges, { n: { big: "n-idle", head: "n-act", sub: "n-cmp", ans: "hide" }, sub: { sub: 'HYPOTHESIS -> "ta"!' } }), note: "<b>Hypothesis (H):</b> Do NOT trace inside <code>rev(\"at\")</code> — trust it returns <code>\"ta\"</code>!" },
                { stage: scene(600, 194, nodes, edges, { n: { big: "n-idle", head: "n-act", sub: "n-cmp", ans: "n-act" }, e: { ha: "e-act", sa: "e-act" }, sub: { ans: '=> "tac"!' } }), note: "<b>Induction (I):</b> Wire combine arrow: place peeled <code>\"c\"</code> at the END -> <code>rev(s[1:]) + s[0]</code>!" },
                { stage: scene(600, 194, nodes, edges, { n: { big: "n-done", head: "n-done", sub: "n-done", ans: "n-done" }, e: { bh: "e-done", bs: "e-done", ha: "e-done", sa: "e-done" }, sub: { ans: 'Base: len<=1 -> s' } }), note: "<b>Conclusion.</b> <b>Base (B):</b> <code>len(s) &lt;= 1</code> returns <code>s</code>. The 2-box IBH diagram writes the entire recurrence in 15 seconds!" },
            ];
        },
    };

    /* ======================================================================
       TOPIC 3 DEEP-DIVE LEAP OF FAITH ANIMATIONS (4 New Dedicated Widgets)
       ====================================================================== */

    /* T4-1. rec-lof-induction */
    VIZ["rec-lof-induction"] = {
        title: "Pillar 4 (Strong Induction): Domino Chain Proving Every N",
        legend: [["lg-act", "currently proven domino"], ["lg-done", "mathematically guaranteed"]],
        build() {
            const labels = ["n=0 (Base)", "n=1", "n=2", "n=3", "n=4", "... n=N"];
            return [
                { stage: cellsHTML(labels, { 0: "is-active" }, { 0: "DIRECT!" }), note: "<b>Domino 0 (Base Case):</b> Checked directly with NO recursive call — <code>n = 0</code> is 100% proven true!" },
                { stage: cellsHTML(labels, { 0: "is-done", 1: "is-active" }, { 0: "TRUE", 1: "uses n=0" }), note: "<b>Domino 1:</b> Calls <code>f(0)</code> (already proven TRUE!) and applies your 1-layer bridge -> <code>n = 1</code> is forced TRUE!" },
                { stage: cellsHTML(labels, { 0: "is-done", 1: "is-done", 2: "is-active" }, { 0: "TRUE", 1: "TRUE", 2: "uses n=1" }), note: "<b>Domino 2:</b> Calls <code>f(1)</code> (now proven TRUE!) -> <code>n = 2</code> is forced TRUE!" },
                { stage: cellsHTML(labels, { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-active" }, { 0: "TRUE", 1: "TRUE", 2: "TRUE", 3: "uses n=2" }), note: "<b>Domino 3:</b> Strict shrinkage ensures every dependency points strictly left toward <code>n = 0</code> (zero cycles!)." },
                { stage: cellsHTML(labels, { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done", 4: "is-done", 5: "is-done" }, { 0: "TRUE", 1: "TRUE", 2: "TRUE", 3: "TRUE", 4: "TRUE", 5: "PROVEN!" }), note: "<b>Conclusion.</b> By <b>Strong Mathematical Induction</b>, Base Case + 1-Layer Bridge + Strict Shrinkage proves your function for EVERY <code>N</code>!" },
            ];
        },
    };

    /* ======================================================================
       TOPIC 5 DEEP-DIVE 5-STEP BLUEPRINT ANIMATIONS (5 New Dedicated Widgets)
       ====================================================================== */

    /* T5-1. rec-bp-step1-state */
    VIZ["rec-bp-step1-state"] = {
        title: "Step 1 (Minimal State): O(N^2) Array Slicing vs O(N) Index Pointer",
        legend: [["lg-act", "active index / copy"], ["lg-cmp", "wasted copy work"], ["lg-done", "O(1) transition"]],
        options: [
            { value: "index", label: "Good: Index Pointer i -> O(N)" },
            { value: "slice", label: "Bad: Array Slice arr[1:] -> O(N^2)" },
        ],
        build(opt = "index") {
            const arr = [2, 5, 7, 9];
            if (opt === "slice") {
                return [
                    { stage: stackHTML(cellsHTML(arr, { 0: "is-active", 1: "is-cmp", 2: "is-cmp", 3: "is-cmp" }, { 0: "cur" }), rowHTML("Copied Bytes", [{ t: "copy [5,7,9] (3 ops)", c: "is-cmp" }])), note: "Call 1 slices <code>arr[1:]</code> -> allocates a brand-new list <code>[5, 7, 9]</code> (3 copies)!" },
                    { stage: stackHTML(cellsHTML([5, 7, 9], { 0: "is-active", 1: "is-cmp", 2: "is-cmp" }, { 0: "cur" }), rowHTML("Copied Bytes", [{ t: "3 + 2 = 5 copies", c: "is-cmp" }])), note: "Call 2 slices <code>arr[1:]</code> again -> allocates <code>[7, 9]</code> (2 more copies)!" },
                    { stage: stackHTML(cellsHTML([7, 9], { 0: "is-active", 1: "is-cmp" }, { 0: "cur" }), rowHTML("Total Work", [{ t: "(N-1)+(N-2)+...+1 = O(N^2)!", c: "is-cmp" }])), note: "<b>Trap!</b> Slicing inside recursion silently explodes linear <code>O(N)</code> time and space into <code>O(N^2)</code>!" },
                ];
            }
            return [
                { stage: stackHTML(cellsHTML(arr, { 0: "is-active" }, { 0: "i=0" }), rowHTML("Shared Array (0 copies)", [{ t: "state = (i=0)", c: "is-done" }])), note: "Call 1 passes integer <code>i = 0</code> on the SAME array — zero copying! Compares <code>arr[0] &lt;= arr[1]</code>." },
                { stage: stackHTML(cellsHTML(arr, { 0: "is-done", 1: "is-active" }, { 1: "i=1" }), rowHTML("Shared Array (0 copies)", [{ t: "state = (i=1)", c: "is-done" }])), note: "Call 2 advances pointer to <code>i = 1</code> in <code>O(1)</code> time — compares <code>arr[1] &lt;= arr[2]</code>." },
                { stage: stackHTML(cellsHTML(arr, { 0: "is-done", 1: "is-done", 2: "is-active" }, { 2: "i=2" }), rowHTML("Shared Array (0 copies)", [{ t: "state = (i=2)", c: "is-done" }])), note: "Call 3 advances pointer to <code>i = 2</code> — compares <code>arr[2] &lt;= arr[3]</code>." },
                { stage: stackHTML(cellsHTML(arr, { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done" }, { 3: "i=3 BASE" }), rowHTML("Total Work", [{ t: "O(N) Time, 0 Extra Copies!", c: "is-done" }])), note: "<b>Conclusion.</b> Step 1 minimal state uses index pointer <code>i</code> instead of slices — fast, clean, and memoization-ready!" },
            ];
        },
    };

    /* T5-2. rec-bp-step2-sketch */
    VIZ["rec-bp-step2-sketch"] = {
        title: "Step 2 (Sketch N=2): Reading Base Cases & Recurrence Off Paper",
        legend: [["lg-act", "exploring branch"], ["lg-done", "goal leaf (ret 1)"], ["lg-cmp", "OOB leaf (ret 0)"]],
        build() {
            const nodes = {
                r: { x: 260, y: 26, label: "f(0, 5)" },
                l: { x: 150, y: 88, label: "f(1, 3)" },
                ri: { x: 370, y: 88, label: "f(1, 5)" },
                l1: { x: 85, y: 156, label: "f(2, 0)" },
                l2: { x: 215, y: 156, label: "f(2, 3)" },
                r1: { x: 310, y: 156, label: "f(2, 2)" },
                r2: { x: 435, y: 156, label: "f(2, 5)" },
            };
            const edges = [["r", "l"], ["r", "ri"], ["l", "l1"], ["l", "l2"], ["ri", "r1"], ["ri", "r2"]];
            return [
                { stage: treeSVG(520, 195, nodes, edges, { r: "n-act", l: "hide", ri: "hide", l1: "hide", l2: "hide", r1: "hide", r2: "hide" }, {}, { r: "nums=[2,3], rem=5" }, 22), note: "Pick tiny concrete input <code>nums = [2, 3]</code> (<code>N = 2</code>), <code>rem = 5</code>. Root is <code>f(i=0, rem=5)</code>." },
                { stage: treeSVG(520, 195, nodes, edges, { r: "n-idle", l: "n-act", ri: "n-act", l1: "hide", l2: "hide", r1: "hide", r2: "hide" }, { "r>l": "e-act", "r>ri": "e-act" }, { l: "take 2", ri: "skip 2" }, 22), note: "2 arrows leave root -> immediately reveals the recurrence: <code>f(i+1, rem-nums[i]) + f(i+1, rem)</code>!" },
                { stage: treeSVG(520, 195, nodes, edges, { r: "n-idle", l: "n-idle", ri: "n-idle", l1: "n-done", l2: "n-cmp", r1: "n-cmp", r2: "n-cmp" }, { "l>l1": "e-done", "l>l2": "e-idle", "ri>r1": "e-idle", "ri>r2": "e-idle" }, { l1: "GOAL=1!", l2: "OOB=0", r1: "OOB=0", r2: "OOB=0" }, 22), note: "Look at the 4 leaves! <code>f(2, 0)</code> has BOTH <code>i==2</code> AND <code>rem==0</code> -> proves <code>rem == 0</code> MUST be checked BEFORE <code>i == len(nums)</code>!" },
                { stage: treeSVG(520, 195, nodes, edges, { r: "n-done", l: "n-done", ri: "n-done", l1: "n-done", l2: "n-cmp", r1: "n-cmp", r2: "n-cmp" }, { "r>l": "e-done", "r>ri": "e-done", "l>l1": "e-done" }, { r: "1+0 = 1!", l: "1+0=1", ri: "0+0=0", l1: "1" }, 22), note: "<b>Conclusion.</b> A 20-second sketch for <code>N = 2</code> hands you the exact recurrence, branching factor, AND base-case order!" },
            ];
        },
    };

    /* T5-3. rec-bp-step3-base */
    VIZ["rec-bp-step3-base"] = {
        title: "Step 3 (Base Cases): Guard Ordering Trap on nums=[3], target=3",
        legend: [["lg-act", "line executing"], ["lg-cmp", "wrong guard fires!"], ["lg-done", "correct return"]],
        options: [
            { value: "correct", label: "Correct Order: Goal Before OOB" },
            { value: "buggy", label: "Buggy Order: OOB Before Goal" },
        ],
        build(opt = "correct") {
            if (opt === "buggy") {
                const src = [
                    "def ways(nums, i, rem):",
                    "    if i == len(nums): return 0  # BUG: runs first!",
                    "    if rem == 0: return 1        # NEVER REACHED!",
                    "    return ways(nums,i+1,rem-nums[i]) + ways(nums,i+1,rem)",
                ];
                return [
                    { stage: stackHTML(codeHTML(src, { 0: "is-act" }), panesHTML([{ title: "Call State", items: [{ text: "nums=[3], i=0, rem=3", cls: "is-act" }, { text: "Takes 3 -> calls ways(nums, i=1, rem=0)", cls: "is-act" }] }])), note: "We pick the only element <code>3</code>, calling <code>ways([3], i=1, rem=0)</code>." },
                    { stage: stackHTML(codeHTML(src, { 1: "is-cmp" }), panesHTML([{ title: "Guard Evaluation", items: [{ text: "i == 1 == len(nums) -> TRUE!", cls: "is-cmp" }, { text: "Returns 0 immediately (WRONG!)", cls: "is-cmp" }] }])), note: "<b>BUG!</b> Line 2 fires BEFORE checking <code>rem == 0</code>! The valid subset <code>[3]</code> is silently thrown away!" },
                ];
            }
            const src = [
                "def ways(nums, i, rem):",
                "    if rem == 0: return 1                    # 1. GOAL FIRST!",
                "    if rem < 0 or i == len(nums): return 0   # 2. INVALID / OOB",
                "    return ways(nums,i+1,rem-nums[i]) + ways(nums,i+1,rem)",
            ];
            return [
                { stage: stackHTML(codeHTML(src, { 0: "is-act" }), panesHTML([{ title: "Call State", items: [{ text: "nums=[3], i=0, rem=3", cls: "is-act" }, { text: "Takes 3 -> calls ways(nums, i=1, rem=0)", cls: "is-act" }] }])), note: "We pick the final element <code>3</code>, arriving at <code>ways([3], i=1, rem=0)</code>." },
                { stage: stackHTML(codeHTML(src, { 1: "is-done" }), panesHTML([{ title: "Guard Evaluation", items: [{ text: "rem == 0 -> TRUE! Returns 1!", cls: "is-done" }, { text: "Valid subset [3] counted!", cls: "is-done" }] }])), note: "<b>Conclusion.</b> Checking <b>Goal (<code>rem == 0</code>)</b> BEFORE <b>Out-of-Bounds (<code>i == len(nums)</code>)</b> guarantees last-element solutions are never lost!" },
            ];
        },
    };

    /* T5-4. rec-bp-step4-recurrence */
    VIZ["rec-bp-step4-recurrence"] = {
        title: "Step 4 (3-Slot Recurrence): Pre-Work -> Recurse -> Post-Work",
        legend: [["lg-act", "Slot A: Pre-Work"], ["lg-cmp", "Slot B: Recurse"], ["lg-done", "Slot C: Post-Work"]],
        options: [
            { value: "bottomup", label: "Bottom-Up Return (Subset Sum Count)" },
            { value: "backtrack", label: "Choose-Explore-Unchoose (Subsets)" },
        ],
        build(opt = "bottomup") {
            if (opt === "backtrack") {
                const src = [
                    "def dfs(i, path, res):",
                    "    if i == len(nums): res.append(path[:]); return",
                    "    path.append(nums[i])      # Slot A: Pre-Work (Choose)",
                    "    dfs(i + 1, path, res)     # Slot B: Recurse (Explore)",
                    "    path.pop()                # Slot C: Post-Work (Unchoose!)",
                    "    dfs(i + 1, path, res)     # Slot B: Recurse (Skip)",
                ];
                return [
                    { stage: stackHTML(codeHTML(src, { 2: "is-act" }), panesHTML([{ title: "Slot A: Pre-Work (Winding)", items: [{ text: "path.append(nums[0]) -> path = [1]", cls: "is-act" }] }])), note: "<b>Slot A (Pre-Work):</b> Runs on the way DOWN — commits choice <code>1</code> onto shared <code>path</code>." },
                    { stage: stackHTML(codeHTML(src, { 3: "is-cmp" }), panesHTML([{ title: "Slot B: Recurse (Leap of Faith)", items: [{ text: "dfs(1, [1], res) explores all subsets with 1", cls: "is-cmp" }] }])), note: "<b>Slot B (Recurse):</b> Trusts <code>dfs(i + 1)</code> to record every valid completion starting with <code>[1]</code>." },
                    { stage: stackHTML(codeHTML(src, { 4: "is-done" }), panesHTML([{ title: "Slot C: Post-Work (Unwinding)", items: [{ text: "path.pop() -> restores path = []", cls: "is-done" }] }])), note: "<b>Slot C (Post-Work):</b> Runs on the way UP — undoes the mutation cleanly before exploring the skip branch!" },
                ];
            }
            const src = [
                "def count_ways(nums, i, rem):",
                "    if rem == 0: return 1",
                "    if rem < 0 or i == len(nums): return 0",
                "    take = count_ways(nums, i + 1, rem - nums[i]) # Slot B",
                "    skip = count_ways(nums, i + 1, rem)           # Slot B",
                "    return take + skip                            # Slot C",
            ];
            return [
                { stage: stackHTML(codeHTML(src, { 1: "is-act", 2: "is-act" }), panesHTML([{ title: "Slot A: Guards / Pre-Work", items: [{ text: "Check rem == 0 / rem < 0 / i == len", cls: "is-act" }] }])), note: "<b>Slot A:</b> Base guards stop invalid or completed branches immediately before recursing." },
                { stage: stackHTML(codeHTML(src, { 3: "is-cmp", 4: "is-cmp" }), panesHTML([{ title: "Slot B: Recurse (Leap of Faith)", items: [{ text: "take -> returns 1 (trusted)", cls: "is-cmp" }, { text: "skip -> returns 1 (trusted)", cls: "is-cmp" }] }])), note: "<b>Slot B:</b> Delegate smaller suffix <code>i + 1</code> to both choices without unrolling." },
                { stage: stackHTML(codeHTML(src, { 5: "is-done" }), panesHTML([{ title: "Slot C: Post-Work (Combine)", items: [{ text: "return take + skip -> 1 + 1 = 2!", cls: "is-done" }] }])), note: "<b>Conclusion.</b> <b>Slot C (Post-Work):</b> Pulls both child answers upward and combines them into the parent's answer!" },
            ];
        },
    };

    /* T5-5. rec-bp-step5-verify */
    VIZ["rec-bp-step5-verify"] = {
        title: "Step 5 (Pre-Submit Audit): Catching the Empty-List Snapshot Bug",
        legend: [["lg-act", "auditing check"], ["lg-cmp", "bug caught!"], ["lg-done", "audit passed"]],
        build() {
            const checks = [
                "1. Termination: i strictly increases +1 -> hits len(nums)",
                "2. Snapshot: res.append(path) vs res.append(path[:])",
                "3. Undo: every path.append() matched by path.pop()",
                "4. Complexity: 2^N leaves x O(N) copy -> T(N*2^N), S(N)",
            ];
            return [
                { stage: panesHTML([{ title: "4-Point Audit", items: checks.map((c, j) => ({ text: c, cls: j === 0 ? "is-done" : "" })) }, { title: "Audit Verdict", items: [{ text: "Metric (len - i) drops by 1 every call -> Terminates!", cls: "is-done" }] }]), note: "<b>Check 1 (Termination):</b> Every recursive call passes <code>i + 1</code>, strictly shrinking <code>len(nums) - i</code> to 0." },
                { stage: panesHTML([{ title: "4-Point Audit", items: checks.map((c, j) => ({ text: c, cls: j === 0 ? "is-done" : j === 1 ? "is-cmp" : "" })) }, { title: "BUG CAUGHT!", items: [{ text: "res.append(path) stores LIVE reference!", cls: "is-cmp" }, { text: "After path.pop() -> res becomes [[], [], []]!", cls: "is-cmp" }] }]), note: "<b>Check 2 catches a classic bug!</b> Appending live <code>path</code> without copying causes later <code>pop()</code> calls to wipe out every saved answer!" },
                { stage: panesHTML([{ title: "4-Point Audit", items: checks.map((c, j) => ({ text: c, cls: j <= 2 ? "is-done" : "" })) }, { title: "Fixed & Verified", items: [{ text: "Fixed: res.append(path[:]) (snapshot copy!)", cls: "is-done" }, { text: "Every append paired with pop()!", cls: "is-done" }] }]), note: "<b>Check 2 &amp; 3 Fixed:</b> Snapshot with <code>path[:]</code> / <code>[...path]</code> and verify symmetric <code>pop()</code>." },
                { stage: panesHTML([{ title: "4-Point Audit", items: checks.map((c) => ({ text: c, cls: "is-done" })) }, { title: "Ready to Submit!", items: [{ text: "Time: O(N * 2^N)", cls: "is-done" }, { text: "Stack Space: O(N)", cls: "is-done" }] }]), note: "<b>Conclusion.</b> A 30-second Step 5 audit catches infinite loops, reference bugs, and hidden TLEs before you ever hit Submit!" },
            ];
        },
    };

    /* ======================================================================
       NEW EASY WARMUPS (Topics 1, 3, 4) & TOPIC 15 MULTI-CONTRACT PUZZLES
       ====================================================================== */

    /* q-power-simple */
    VIZ["q-power-simple"] = {
        title: "power(2, 4): Linear Multiplication Winding & Unwinding",
        legend: [["lg-act", "active frame"], ["lg-cmp", "waiting frame"], ["lg-done", "returned product"]],
        build() {
            const frames = [];
            frames.push({ stage: makeStackPanes([{ text: "power(2, 4): 2 * ?", cls: "is-act" }], "Returned Values", []), note: "Push <code>power(2, 4)</code>. Needs <code>power(2, 3)</code> first." });
            frames.push({ stage: makeStackPanes([{ text: "power(2, 4): 2 * ?", cls: "is-cmp" }, { text: "power(2, 3): 2 * ?", cls: "is-act" }], "Returned Values", []), note: "Push <code>power(2, 3)</code>. Needs <code>power(2, 2)</code>." });
            frames.push({ stage: makeStackPanes([{ text: "power(2, 4): 2 * ?", cls: "is-cmp" }, { text: "power(2, 3): 2 * ?", cls: "is-cmp" }, { text: "power(2, 2): 2 * ?", cls: "is-act" }], "Returned Values", []), note: "Push <code>power(2, 2)</code>. Needs <code>power(2, 1)</code>." });
            frames.push({ stage: makeStackPanes([{ text: "power(2, 4): 2 * ?", cls: "is-cmp" }, { text: "power(2, 3): 2 * ?", cls: "is-cmp" }, { text: "power(2, 2): 2 * ?", cls: "is-cmp" }, { text: "power(2, 1): 2 * ?", cls: "is-act" }], "Returned Values", []), note: "Push <code>power(2, 1)</code>. Needs base case <code>power(2, 0)</code>." });
            frames.push({ stage: makeStackPanes([{ text: "power(2, 4): 2 * ?", cls: "is-cmp" }, { text: "power(2, 3): 2 * ?", cls: "is-cmp" }, { text: "power(2, 2): 2 * ?", cls: "is-cmp" }, { text: "power(2, 1): 2 * ?", cls: "is-cmp" }, { text: "power(2, 0) -> base 1", cls: "is-done" }], "Returned Values", [{ text: "2^0 = 1", cls: "is-done" }]), note: "Base case <code>n == 0</code>! Any number to the 0th power returns <code>1</code>." });
            frames.push({ stage: makeStackPanes([{ text: "power(2, 4): 2 * ?", cls: "is-cmp" }, { text: "power(2, 3): 2 * ?", cls: "is-cmp" }, { text: "power(2, 2): 2 * ?", cls: "is-cmp" }, { text: "power(2, 1): 2 * 1 = 2", cls: "is-done" }], "Returned Values", [{ text: "2^1 = 2", cls: "is-done" }]), note: "Unwind: <code>2 * 1 = 2</code>." });
            frames.push({ stage: makeStackPanes([{ text: "power(2, 4): 2 * ?", cls: "is-cmp" }, { text: "power(2, 3): 2 * ?", cls: "is-cmp" }, { text: "power(2, 2): 2 * 2 = 4", cls: "is-done" }], "Returned Values", [{ text: "2^2 = 4", cls: "is-done" }]), note: "Unwind: <code>2 * 2 = 4</code>." });
            frames.push({ stage: makeStackPanes([{ text: "power(2, 4): 2 * ?", cls: "is-cmp" }, { text: "power(2, 3): 2 * 4 = 8", cls: "is-done" }], "Returned Values", [{ text: "2^3 = 8", cls: "is-done" }]), note: "Unwind: <code>2 * 4 = 8</code>." });
            frames.push({ stage: makeStackPanes([{ text: "power(2, 4): 2 * 8 = 16", cls: "is-done" }], "Returned Values", [{ text: "2^4 = 16", cls: "is-done" }]), note: "<b>Conclusion.</b> Peeling off one factor of <code>x</code> per call computes <code>2^4 = 16</code> in <code>O(N)</code> time and <code>O(N)</code> stack depth." });
            return frames;
        },
    };

    /* q-count-digits */
    VIZ["q-count-digits"] = {
        title: "count_digits(4729): Peeling One Digit Per Call",
        legend: [["lg-act", "active frame"], ["lg-cmp", "waiting frame"], ["lg-done", "returned count"]],
        build() {
            const frames = [];
            frames.push({ stage: makeStackPanes([{ text: "count(4729): 1 + ?", cls: "is-act" }], "Remaining Number", ["4729 -> 472"]), note: "<code>4729 &gt;= 10</code>: peel last digit with <code>4729 // 10 = 472</code>." });
            frames.push({ stage: makeStackPanes([{ text: "count(4729): 1 + ?", cls: "is-cmp" }, { text: "count(472): 1 + ?", cls: "is-act" }], "Remaining Number", ["472 -> 47"]), note: "<code>472 &gt;= 10</code>: peel last digit -> <code>47</code>." });
            frames.push({ stage: makeStackPanes([{ text: "count(4729): 1 + ?", cls: "is-cmp" }, { text: "count(472): 1 + ?", cls: "is-cmp" }, { text: "count(47): 1 + ?", cls: "is-act" }], "Remaining Number", ["47 -> 4"]), note: "<code>47 &gt;= 10</code>: peel last digit -> <code>4</code>." });
            frames.push({ stage: makeStackPanes([{ text: "count(4729): 1 + ?", cls: "is-cmp" }, { text: "count(472): 1 + ?", cls: "is-cmp" }, { text: "count(47): 1 + ?", cls: "is-cmp" }, { text: "count(4) -> base 1", cls: "is-done" }], "Return Count", [{ text: "1 digit", cls: "is-done" }]), note: "Base case <code>4 &lt; 10</code>! Single-digit integer returns <code>1</code>." });
            frames.push({ stage: makeStackPanes([{ text: "count(4729): 1 + ?", cls: "is-cmp" }, { text: "count(472): 1 + ?", cls: "is-cmp" }, { text: "count(47): 1 + 1 = 2", cls: "is-done" }], "Return Count", [{ text: "2 digits", cls: "is-done" }]), note: "Unwind <code>count(47)</code>: <code>1 + 1 = 2</code>." });
            frames.push({ stage: makeStackPanes([{ text: "count(4729): 1 + ?", cls: "is-cmp" }, { text: "count(472): 1 + 2 = 3", cls: "is-done" }], "Return Count", [{ text: "3 digits", cls: "is-done" }]), note: "Unwind <code>count(472)</code>: <code>1 + 2 = 3</code>." });
            frames.push({ stage: makeStackPanes([{ text: "count(4729): 1 + 3 = 4", cls: "is-done" }], "Return Count", [{ text: "4 digits", cls: "is-done" }]), note: "<b>Conclusion.</b> Each frame adds <code>1</code> on unwind, returning <code>4</code> in <code>O(log10 N)</code> time and space." });
            return frames;
        },
    };

    /* q-sum-first-n-stack */
    VIZ["q-sum-first-n-stack"] = {
        title: "sum_first_n([4, 2, 7, 1], 4): Watching Paused Stack Frames",
        legend: [["lg-act", "active frame"], ["lg-cmp", "paused frame"], ["lg-done", "returned sum"]],
        build() {
            const arr = [4, 2, 7, 1];
            const frames = [];
            frames.push({ stage: stackHTML(cellsHTML(arr, { 3: "is-act" }), makeStackPanes([{ text: "n=4: ? + arr[3](1)", cls: "is-act" }], "Unwind Sum", [])), note: "Push <code>n=4</code>. Pauses waiting for <code>sum_first_n(arr, 3)</code> before adding <code>arr[3] = 1</code>." });
            frames.push({ stage: stackHTML(cellsHTML(arr, { 2: "is-act" }), makeStackPanes([{ text: "n=4: ? + 1", cls: "is-cmp" }, { text: "n=3: ? + arr[2](7)", cls: "is-act" }], "Unwind Sum", [])), note: "Push <code>n=3</code>. Pauses waiting for <code>n=2</code> before adding <code>7</code>." });
            frames.push({ stage: stackHTML(cellsHTML(arr, { 1: "is-act" }), makeStackPanes([{ text: "n=4: ? + 1", cls: "is-cmp" }, { text: "n=3: ? + 7", cls: "is-cmp" }, { text: "n=2: ? + arr[1](2)", cls: "is-act" }], "Unwind Sum", [])), note: "Push <code>n=2</code>. Pauses waiting for <code>n=1</code> before adding <code>2</code>." });
            frames.push({ stage: stackHTML(cellsHTML(arr, { 0: "is-act" }), makeStackPanes([{ text: "n=4: ? + 1", cls: "is-cmp" }, { text: "n=3: ? + 7", cls: "is-cmp" }, { text: "n=2: ? + 2", cls: "is-cmp" }, { text: "n=1: ? + arr[0](4)", cls: "is-act" }], "Unwind Sum", [])), note: "Push <code>n=1</code>. Calls base case <code>n=0</code>." });
            frames.push({ stage: stackHTML(cellsHTML(arr, {}), makeStackPanes([{ text: "n=4: ? + 1", cls: "is-cmp" }, { text: "n=3: ? + 7", cls: "is-cmp" }, { text: "n=2: ? + 2", cls: "is-cmp" }, { text: "n=1: ? + 4", cls: "is-cmp" }, { text: "n=0 -> base 0", cls: "is-done" }], "Unwind Sum", [{ text: "0", cls: "is-done" }])), note: "Base case <code>n == 0</code>! Empty prefix sums to <code>0</code>." });
            frames.push({ stage: stackHTML(cellsHTML(arr, { 0: "is-done" }), makeStackPanes([{ text: "n=4: ? + 1", cls: "is-cmp" }, { text: "n=3: ? + 7", cls: "is-cmp" }, { text: "n=2: ? + 2", cls: "is-cmp" }, { text: "n=1: 0 + 4 = 4", cls: "is-done" }], "Unwind Sum", [{ text: "4", cls: "is-done" }])), note: "Pop <code>n=1</code>: <code>0 + 4 = 4</code>." });
            frames.push({ stage: stackHTML(cellsHTML(arr, { 0: "is-done", 1: "is-done" }), makeStackPanes([{ text: "n=4: ? + 1", cls: "is-cmp" }, { text: "n=3: ? + 7", cls: "is-cmp" }, { text: "n=2: 4 + 2 = 6", cls: "is-done" }], "Unwind Sum", [{ text: "6", cls: "is-done" }])), note: "Pop <code>n=2</code>: <code>4 + 2 = 6</code>." });
            frames.push({ stage: stackHTML(cellsHTML(arr, { 0: "is-done", 1: "is-done", 2: "is-done" }), makeStackPanes([{ text: "n=4: ? + 1", cls: "is-cmp" }, { text: "n=3: 6 + 7 = 13", cls: "is-done" }], "Unwind Sum", [{ text: "13", cls: "is-done" }])), note: "Pop <code>n=3</code>: <code>6 + 7 = 13</code>." });
            frames.push({ stage: stackHTML(cellsHTML(arr, { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done" }), makeStackPanes([{ text: "n=4: 13 + 1 = 14", cls: "is-done" }], "Unwind Sum", [{ text: "14", cls: "is-done" }])), note: "<b>Conclusion.</b> Every paused frame remembered its own <code>n</code> and added <code>arr[n - 1]</code> on unwind to produce <code>14</code>." });
            return frames;
        },
    };

    /* q-star-triangle-stack */
    VIZ["q-star-triangle-stack"] = {
        title: "Star Triangle (n = 3): Post-Call Growing vs Pre-Call Shrinking",
        legend: [["lg-act", "push / pre-work"], ["lg-cmp", "base case"], ["lg-done", "pop / post-work"]],
        options: [
            { value: "grow", label: "Growing: Post-Call (Unwinding)" },
            { value: "shrink", label: "Shrinking: Pre-Call (Winding)" },
        ],
        build(opt = "grow") {
            const frames = [];
            if (opt === "shrink") {
                frames.push({ stage: makeStackPanes([{ text: "f(3): emit '***'", cls: "is-act" }], "Rows Built", [{ text: "***", cls: "is-act" }]), note: "Pre-call work runs on frame push: append <code>'***'</code> first, then call <code>f(2)</code>." });
                frames.push({ stage: makeStackPanes([{ text: "f(3): paused", cls: "is-cmp" }, { text: "f(2): emit '**'", cls: "is-act" }], "Rows Built", [{ text: "***" }, { text: "**", cls: "is-act" }]), note: "Enter <code>f(2)</code>: append <code>'**'</code> before calling <code>f(1)</code>." });
                frames.push({ stage: makeStackPanes([{ text: "f(3): paused", cls: "is-cmp" }, { text: "f(2): paused", cls: "is-cmp" }, { text: "f(1): emit '*'", cls: "is-act" }], "Rows Built", [{ text: "***" }, { text: "**" }, { text: "*", cls: "is-act" }]), note: "Enter <code>f(1)</code>: append <code>'*'</code> before calling <code>f(0)</code>." });
                frames.push({ stage: makeStackPanes([{ text: "f(0): base return", cls: "is-done" }], "Rows Built", [{ text: "***", cls: "is-done" }, { text: "**", cls: "is-done" }, { text: "*", cls: "is-done" }]), note: "<b>Conclusion.</b> Appending BEFORE recursing produces <code>['***', '**', '*']</code> during winding." });
                return frames;
            }
            frames.push({ stage: makeStackPanes([{ text: "f(3): recurse first", cls: "is-act" }], "Rows Built", []), note: "Enter <code>f(3)</code>: calls <code>f(2)</code> immediately without appending yet." });
            frames.push({ stage: makeStackPanes([{ text: "f(3): wait", cls: "is-cmp" }, { text: "f(2): recurse first", cls: "is-act" }], "Rows Built", []), note: "Enter <code>f(2)</code>: calls <code>f(1)</code> immediately." });
            frames.push({ stage: makeStackPanes([{ text: "f(3): wait", cls: "is-cmp" }, { text: "f(2): wait", cls: "is-cmp" }, { text: "f(1): recurse first", cls: "is-act" }], "Rows Built", []), note: "Enter <code>f(1)</code>: calls base case <code>f(0)</code>." });
            frames.push({ stage: makeStackPanes([{ text: "f(3): wait", cls: "is-cmp" }, { text: "f(2): wait", cls: "is-cmp" }, { text: "f(1): wait", cls: "is-cmp" }, { text: "f(0) -> base", cls: "is-done" }], "Rows Built", []), note: "Hit base case <code>n == 0</code>! Now frames unwind in LIFO order." });
            frames.push({ stage: makeStackPanes([{ text: "f(3): wait", cls: "is-cmp" }, { text: "f(2): wait", cls: "is-cmp" }, { text: "f(1): emit '*'", cls: "is-done" }], "Rows Built", [{ text: "*", cls: "is-done" }]), note: "Unwind <code>f(1)</code>: appends <code>'*'</code> first!" });
            frames.push({ stage: makeStackPanes([{ text: "f(3): wait", cls: "is-cmp" }, { text: "f(2): emit '**'", cls: "is-done" }], "Rows Built", [{ text: "*", cls: "is-done" }, { text: "**", cls: "is-done" }]), note: "Unwind <code>f(2)</code>: appends <code>'**'</code>." });
            frames.push({ stage: makeStackPanes([{ text: "f(3): emit '***'", cls: "is-done" }], "Rows Built", [{ text: "*", cls: "is-done" }, { text: "**", cls: "is-done" }, { text: "***", cls: "is-done" }]), note: "<b>Conclusion.</b> Moving ONE line after the recursive call flips the output to <code>['*', '**', '***']</code>." });
            return frames;
        },
    };

    /* q-is-sorted-leap */
    VIZ["q-is-sorted-leap"] = {
        title: "Leap of Faith: is_sorted([1, 3, 5, 8]) One Layer at a Time",
        legend: [["lg-act", "current pair check"], ["lg-cmp", "trusted black box"], ["lg-done", "verified"]],
        build() {
            const arr = [1, 3, 5, 8];
            return [
                { stage: stackHTML(cellsHTML(arr, { 0: "is-act", 1: "is-act" }), panesHTML([{ title: "1-Layer Check", items: [{ text: "Compare arr[0]=1 <= arr[1]=3 (OK!)", cls: "is-act" }] }, { title: "Black-Box Trust", items: [{ text: "Trust is_sorted(i=1) for [3, 5, 8]", cls: "is-cmp" }] }])), note: "At <code>i = 0</code>: check ONLY <code>1 &lt;= 3</code>, then trust <code>is_sorted(arr, 1)</code> on the rest." },
                { stage: stackHTML(cellsHTML(arr, { 0: "is-done", 1: "is-act", 2: "is-act" }), panesHTML([{ title: "1-Layer Check", items: [{ text: "Compare arr[1]=3 <= arr[2]=5 (OK!)", cls: "is-act" }] }, { title: "Black-Box Trust", items: [{ text: "Trust is_sorted(i=2) for [5, 8]", cls: "is-cmp" }] }])), note: "At <code>i = 1</code>: check ONLY <code>3 &lt;= 5</code>, then delegate to <code>i = 2</code>." },
                { stage: stackHTML(cellsHTML(arr, { 0: "is-done", 1: "is-done", 2: "is-act", 3: "is-act" }), panesHTML([{ title: "1-Layer Check", items: [{ text: "Compare arr[2]=5 <= arr[3]=8 (OK!)", cls: "is-act" }] }, { title: "Black-Box Trust", items: [{ text: "Trust is_sorted(i=3) -> base True", cls: "is-cmp" }] }])), note: "At <code>i = 2</code>: check ONLY <code>5 &lt;= 8</code>, then delegate to base case <code>i = 3</code>." },
                { stage: stackHTML(cellsHTML(arr, { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done" }), panesHTML([{ title: "Base Case", items: [{ text: "i == len(arr) - 1 -> True", cls: "is-done" }] }, { title: "Final Answer", items: [{ text: "returns True!", cls: "is-done" }] }])), note: "<b>Conclusion.</b> A 1-element suffix is trivially sorted -> returns <code>True</code> all the way back up!" },
            ];
        },
    };

    /* q-count-target-leap */
    VIZ["q-count-target-leap"] = {
        title: "Leap of Faith: count_target([2, 5, 2, 8, 2], target = 2)",
        legend: [["lg-act", "peel arr[i]"], ["lg-cmp", "trusted rest"], ["lg-done", "combined count"]],
        build() {
            const arr = [2, 5, 2, 8, 2];
            return [
                { stage: stackHTML(cellsHTML(arr, { 0: "is-act", 1: "is-cmp", 2: "is-cmp", 3: "is-cmp", 4: "is-cmp" }), panesHTML([{ title: "Current Element", items: [{ text: "arr[0] == 2 -> match = 1", cls: "is-act" }] }, { title: "Trusted Black Box", items: [{ text: "count_target(i=1) promises -> 2", cls: "is-cmp" }] }])), note: "<b>Design view (1 layer!):</b> Peel <code>arr[0] = 2</code> (<code>match = 1</code>) and trust <code>count_target(i = 1)</code> to return <code>2</code> for <code>[5, 2, 8, 2]</code>." },
                { stage: stackHTML(cellsHTML(arr, { 0: "is-done", 1: "is-act", 2: "is-cmp", 3: "is-cmp", 4: "is-cmp" }), panesHTML([{ title: "Current Element", items: [{ text: "arr[1] == 5 != 2 -> match = 0", cls: "is-act" }] }, { title: "Trusted Black Box", items: [{ text: "count_target(i=2) promises -> 2", cls: "is-cmp" }] }])), note: "Same contract at <code>i = 1</code>: <code>match = 0</code> + trusted <code>2</code> = <code>2</code>." },
                { stage: stackHTML(cellsHTML(arr, { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done", 4: "is-done" }), panesHTML([{ title: "1-Layer Bridge", items: [{ text: "1 + 2 = 3", cls: "is-done" }] }, { title: "Base Case", items: [{ text: "i == len(arr) -> 0", cls: "is-done" }] }])), note: "<b>Conclusion.</b> Base case <code>i == len(arr)</code> returns <code>0</code>; every layer adds <code>1</code> or <code>0</code> to the trusted suffix count -> returns <code>3</code>." },
            ];
        },
    };

    /* q-sum-evens-leap */
    VIZ["q-sum-evens-leap"] = {
        title: "Leap of Faith: sum_evens([3, 4, 7, 2, 6])",
        legend: [["lg-act", "check arr[i]"], ["lg-cmp", "trusted rest"], ["lg-done", "returned sum"]],
        build() {
            const arr = [3, 4, 7, 2, 6];
            return [
                { stage: stackHTML(cellsHTML(arr, { 0: "is-act", 1: "is-cmp", 2: "is-cmp", 3: "is-cmp", 4: "is-cmp" }), panesHTML([{ title: "Current Element", items: [{ text: "arr[0]=3 (odd) -> add = 0", cls: "is-act" }] }, { title: "Trusted Black Box", items: [{ text: "sum_evens(i=1) promises -> 12", cls: "is-cmp" }] }])), note: "At <code>i = 0</code>: <code>3</code> is odd (<code>add = 0</code>). Trust <code>sum_evens(i = 1)</code> to return <code>4 + 2 + 6 = 12</code>." },
                { stage: stackHTML(cellsHTML(arr, { 0: "is-done", 1: "is-act", 2: "is-cmp", 3: "is-cmp", 4: "is-cmp" }), panesHTML([{ title: "Current Element", items: [{ text: "arr[1]=4 (even) -> add = 4", cls: "is-act" }] }, { title: "Trusted Black Box", items: [{ text: "sum_evens(i=2) promises -> 8", cls: "is-cmp" }] }])), note: "At <code>i = 1</code>: <code>4</code> is even (<code>add = 4</code>) + trusted <code>sum_evens(i = 2) = 8</code> -> <code>12</code>." },
                { stage: stackHTML(cellsHTML(arr, { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done", 4: "is-done" }), panesHTML([{ title: "1-Layer Bridge", items: [{ text: "0 + 4 + 0 + 2 + 6 = 12", cls: "is-done" }] }, { title: "Base Case", items: [{ text: "i == len(arr) -> 0", cls: "is-done" }] }])), note: "<b>Conclusion.</b> Empty suffix returns <code>0</code>; each frame bridges only <code>arr[i]</code> with the trusted suffix sum -> <code>12</code>." },
            ];
        },
    };

    /* rec-multi-contract-puzzles */
    VIZ["rec-multi-contract-puzzles"] = {
        title: "Multi-Contract Recursion: Composing Two Trusted Black Boxes",
        legend: [["lg-act", "outer contract"], ["lg-cmp", "helper contract"], ["lg-done", "combined result"]],
        build() {
            return [
                { stage: panesHTML([{ title: "Outer Contract: sort_stack(s)", items: [{ text: "Input: [3, 1, 4, 2] (top = 2)", cls: "is-act" }, { text: "Pop top = 2", cls: "is-act" }] }, { title: "Inner Contract: insert_sorted(s, val)", items: [{ text: "Waiting...", cls: "" }] }]), note: "<b>Step 1 (Outer):</b> Pop <code>top = 2</code> to shrink the stack from size 4 to size 3." },
                { stage: panesHTML([{ title: "Outer Contract: sort_stack(s)", items: [{ text: "Trust sort_stack([3, 1, 4])", cls: "is-cmp" }, { text: "Returns: [1, 3, 4] (sorted!)", cls: "is-done" }] }, { title: "Inner Contract: insert_sorted(s, val)", items: [{ text: "Ready to insert 2 into [1, 3, 4]", cls: "is-act" }] }]), note: "<b>Step 2 (Leap of Faith #1):</b> Trust <code>sort_stack</code> to sort the remaining 3 elements into <code>[1, 3, 4]</code>." },
                { stage: panesHTML([{ title: "Outer Contract: sort_stack(s)", items: [{ text: "Delegates insertion to helper!", cls: "is-done" }] }, { title: "Inner Contract: insert_sorted(s, 2)", items: [{ text: "Pop 4, pop 3 -> push 2 -> push 3, 4", cls: "is-act" }, { text: "Result: [1, 2, 3, 4]!", cls: "is-done" }] }]), note: "<b>Conclusion.</b> <b>Leap of Faith #2:</b> Trust a second recursive helper (<code>insert_sorted</code>) to place <code>2</code> in sorted order. Two simple 5-line contracts solve a tricky puzzle cleanly!" },
            ];
        },
    };

    /* q-repeat-str */
    VIZ["q-repeat-str"] = {
        title: 'repeat_str("ha", 3): Building a Repeated String Recursively',
        legend: [["lg-act", "active frame"], ["lg-cmp", "waiting frame"], ["lg-done", "returned string"]],
        build() {
            return [
                { stage: makeStackPanes([{ text: 'repeat("ha", 3): "ha" + ?', cls: "is-act" }], "Returned String", []), note: 'Push <code>n = 3</code>. Needs <code>repeat("ha", 2)</code> first.' },
                { stage: makeStackPanes([{ text: 'repeat("ha", 3): "ha" + ?', cls: "is-cmp" }, { text: 'repeat("ha", 2): "ha" + ?', cls: "is-act" }], "Returned String", []), note: 'Push <code>n = 2</code>. Needs <code>repeat("ha", 1)</code>.' },
                { stage: makeStackPanes([{ text: 'repeat("ha", 3): "ha" + ?', cls: "is-cmp" }, { text: 'repeat("ha", 2): "ha" + ?', cls: "is-cmp" }, { text: 'repeat("ha", 1): "ha" + ?', cls: "is-act" }], "Returned String", []), note: 'Push <code>n = 1</code>. Calls base case <code>n = 0</code>.' },
                { stage: makeStackPanes([{ text: 'repeat("ha", 3): "ha" + ?', cls: "is-cmp" }, { text: 'repeat("ha", 2): "ha" + ?', cls: "is-cmp" }, { text: 'repeat("ha", 1): "ha" + ?', cls: "is-cmp" }, { text: 'repeat("ha", 0) -> ""', cls: "is-done" }], "Returned String", [{ text: '""', cls: "is-done" }]), note: 'Base case <code>n == 0</code>! Repeating anything 0 times returns <code>""</code>.' },
                { stage: makeStackPanes([{ text: 'repeat("ha", 3): "ha" + ?', cls: "is-cmp" }, { text: 'repeat("ha", 2): "ha" + ?', cls: "is-cmp" }, { text: 'repeat("ha", 1): "ha" + ""', cls: "is-done" }], "Returned String", [{ text: '"ha"', cls: "is-done" }]), note: 'Unwind <code>n = 1</code>: returns <code>"ha"</code>.' },
                { stage: makeStackPanes([{ text: 'repeat("ha", 3): "ha" + ?', cls: "is-cmp" }, { text: 'repeat("ha", 2): "ha" + "ha"', cls: "is-done" }], "Returned String", [{ text: '"haha"', cls: "is-done" }]), note: 'Unwind <code>n = 2</code>: returns <code>"haha"</code>.' },
                { stage: makeStackPanes([{ text: 'repeat("ha", 3): "ha" + "haha"', cls: "is-done" }], "Returned String", [{ text: '"hahaha"', cls: "is-done" }]), note: '<b>Conclusion.</b> Peeling off 1 repetition per call returns <code>"hahaha"</code>.' },
            ];
        },
    };

    /* q-str-length */
    VIZ["q-str-length"] = {
        title: 'str_length("cat"): Peeling One Character Per Call',
        legend: [["lg-act", "peeled char"], ["lg-cmp", "waiting frame"], ["lg-done", "returned length"]],
        build() {
            return [
                { stage: makeStackPanes([{ text: 'len("cat"): 1 + len("at")', cls: "is-act" }], "Remaining String", ['"cat"']), note: 'Not empty: count <code>1</code> for <code>"c"</code> and recurse on <code>"at"</code>.' },
                { stage: makeStackPanes([{ text: 'len("cat"): 1 + ?', cls: "is-cmp" }, { text: 'len("at"): 1 + len("t")', cls: "is-act" }], "Remaining String", ['"at"']), note: 'Not empty: count <code>1</code> for <code>"a"</code> and recurse on <code>"t"</code>.' },
                { stage: makeStackPanes([{ text: 'len("cat"): 1 + ?', cls: "is-cmp" }, { text: 'len("at"): 1 + ?', cls: "is-cmp" }, { text: 'len("t"): 1 + len("")', cls: "is-act" }], "Remaining String", ['"t"']), note: 'Not empty: count <code>1</code> for <code>"t"</code> and recurse on <code>""</code>.' },
                { stage: makeStackPanes([{ text: 'len("cat"): 1 + ?', cls: "is-cmp" }, { text: 'len("at"): 1 + ?', cls: "is-cmp" }, { text: 'len("t"): 1 + ?', cls: "is-cmp" }, { text: 'len("") -> base 0', cls: "is-done" }], "Return Count", [{ text: "0", cls: "is-done" }]), note: 'Base case <code>s == ""</code>! Empty string has length <code>0</code>.' },
                { stage: makeStackPanes([{ text: 'len("cat"): 1 + ?', cls: "is-cmp" }, { text: 'len("at"): 1 + ?', cls: "is-cmp" }, { text: 'len("t"): 1 + 0 = 1', cls: "is-done" }], "Return Count", [{ text: "1", cls: "is-done" }]), note: 'Unwind <code>len("t")</code>: <code>1 + 0 = 1</code>.' },
                { stage: makeStackPanes([{ text: 'len("cat"): 1 + ?', cls: "is-cmp" }, { text: 'len("at"): 1 + 1 = 2', cls: "is-done" }], "Return Count", [{ text: "2", cls: "is-done" }]), note: 'Unwind <code>len("at")</code>: <code>1 + 1 = 2</code>.' },
                { stage: makeStackPanes([{ text: 'len("cat"): 1 + 2 = 3', cls: "is-done" }], "Return Count", [{ text: "3", cls: "is-done" }]), note: '<b>Conclusion.</b> Peeling 1 character per call computes length <code>3</code>.' },
            ];
        },
    };

    /* q-multiply-add */
    VIZ["q-multiply-add"] = {
        title: "multiply(4, 3): Repeated Addition via b -> b - 1",
        legend: [["lg-act", "active frame"], ["lg-cmp", "waiting frame"], ["lg-done", "returned sum"]],
        build() {
            return [
                { stage: makeStackPanes([{ text: "mul(4, 3): 4 + ?", cls: "is-act" }], "Running Sum", []), note: "Push <code>mul(4, 3)</code>: 4 added 3 times = <code>4 + mul(4, 2)</code>." },
                { stage: makeStackPanes([{ text: "mul(4, 3): 4 + ?", cls: "is-cmp" }, { text: "mul(4, 2): 4 + ?", cls: "is-act" }], "Running Sum", []), note: "Push <code>mul(4, 2)</code>: <code>4 + mul(4, 1)</code>." },
                { stage: makeStackPanes([{ text: "mul(4, 3): 4 + ?", cls: "is-cmp" }, { text: "mul(4, 2): 4 + ?", cls: "is-cmp" }, { text: "mul(4, 1): 4 + ?", cls: "is-act" }], "Running Sum", []), note: "Push <code>mul(4, 1)</code>: calls base case <code>mul(4, 0)</code>." },
                { stage: makeStackPanes([{ text: "mul(4, 3): 4 + ?", cls: "is-cmp" }, { text: "mul(4, 2): 4 + ?", cls: "is-cmp" }, { text: "mul(4, 1): 4 + ?", cls: "is-cmp" }, { text: "mul(4, 0) -> base 0", cls: "is-done" }], "Running Sum", [{ text: "0", cls: "is-done" }]), note: "Base case <code>b == 0</code>! Any number times 0 is <code>0</code>." },
                { stage: makeStackPanes([{ text: "mul(4, 3): 4 + ?", cls: "is-cmp" }, { text: "mul(4, 2): 4 + ?", cls: "is-cmp" }, { text: "mul(4, 1): 4 + 0 = 4", cls: "is-done" }], "Running Sum", [{ text: "4", cls: "is-done" }]), note: "Unwind <code>b = 1</code>: <code>4 + 0 = 4</code>." },
                { stage: makeStackPanes([{ text: "mul(4, 3): 4 + ?", cls: "is-cmp" }, { text: "mul(4, 2): 4 + 4 = 8", cls: "is-done" }], "Running Sum", [{ text: "8", cls: "is-done" }]), note: "Unwind <code>b = 2</code>: <code>4 + 4 = 8</code>." },
                { stage: makeStackPanes([{ text: "mul(4, 3): 4 + 8 = 12", cls: "is-done" }], "Running Sum", [{ text: "12", cls: "is-done" }]), note: "<b>Conclusion.</b> Unwinding adds <code>4</code> three times to return <code>12</code>." },
            ];
        },
    };

    /* q-first-index-blueprint */
    VIZ["q-first-index-blueprint"] = {
        title: "5-Step Blueprint: first_index([4, 7, 2, 7, 9], target = 7)",
        legend: [["lg-act", "checking arr[i]"], ["lg-cmp", "not a match"], ["lg-done", "found index"]],
        build() {
            const arr = [4, 7, 2, 7, 9];
            return [
                { stage: stackHTML(cellsHTML(arr, { 0: "is-act" }), makeStackPanes([{ text: "first_index(i=0): arr[0]=4", cls: "is-act" }], "Blueprint Check", ["4 != 7 -> recurse(i=1)"])), note: "<code>i = 0</code>: <code>arr[0] = 4 != 7</code>. Delegate to smaller suffix <code>i = 1</code>." },
                { stage: stackHTML(cellsHTML(arr, { 0: "is-cmp", 1: "is-done" }), makeStackPanes([{ text: "first_index(i=0): waiting", cls: "is-cmp" }, { text: "first_index(i=1): arr[1]=7!", cls: "is-done" }], "Blueprint Check", [{ text: "Hit Base Case -> return 1", cls: "is-done" }])), note: "<code>i = 1</code>: <code>arr[1] == 7</code>! Early-exit base case returns <code>1</code> immediately without scanning further." },
                { stage: stackHTML(cellsHTML(arr, { 1: "is-done" }), makeStackPanes([{ text: "first_index(i=0) -> 1", cls: "is-done" }], "Final Answer", [{ text: "index = 1", cls: "is-done" }])), note: "<b>Conclusion.</b> Frame <code>i = 0</code> passes <code>1</code> straight back up. Two base cases (<code>i == len</code> and <code>arr[i] == target</code>) handle every input cleanly." },
            ];
        },
    };

    /* q-remove-char-blueprint */
    VIZ["q-remove-char-blueprint"] = {
        title: '5-Step Blueprint: remove_char("cat", "a") -> "ct"',
        legend: [["lg-act", "inspect s[i]"], ["lg-cmp", "skipped char"], ["lg-done", "kept & combined"]],
        build() {
            const chars = ["c", "a", "t"];
            return [
                { stage: stackHTML(cellsHTML(chars, { 0: "is-act" }), makeStackPanes([{ text: 'i=0 ("c"): keep + ?', cls: "is-act" }], "Unwind Result", [])), note: '<code>i = 0</code>: <code>"c" != "a"</code> (keep). Recurse on <code>i = 1</code>.' },
                { stage: stackHTML(cellsHTML(chars, { 1: "is-cmp" }), makeStackPanes([{ text: 'i=0 ("c"): "c" + ?', cls: "is-cmp" }, { text: 'i=1 ("a"): skip -> ?', cls: "is-act" }], "Unwind Result", [])), note: '<code>i = 1</code>: <code>"a" == "a"</code> (skip!). Recurse on <code>i = 2</code>.' },
                { stage: stackHTML(cellsHTML(chars, { 2: "is-act" }), makeStackPanes([{ text: 'i=0: "c" + ?', cls: "is-cmp" }, { text: 'i=1: skip', cls: "is-cmp" }, { text: 'i=2 ("t"): "t" + ?', cls: "is-act" }], "Unwind Result", [])), note: '<code>i = 2</code>: <code>"t" != "a"</code> (keep). Calls base case <code>i = 3</code>.' },
                { stage: stackHTML(cellsHTML(chars, {}), makeStackPanes([{ text: 'i=0: "c" + ?', cls: "is-cmp" }, { text: 'i=1: skip', cls: "is-cmp" }, { text: 'i=2: "t" + ?', cls: "is-cmp" }, { text: 'i=3 -> base ""', cls: "is-done" }], "Unwind Result", [{ text: '""', cls: "is-done" }])), note: 'Base case <code>i == len(s)</code> returns <code>""</code>.' },
                { stage: stackHTML(cellsHTML(chars, { 2: "is-done" }), makeStackPanes([{ text: 'i=0: "c" + ?', cls: "is-cmp" }, { text: 'i=1: skip', cls: "is-cmp" }, { text: 'i=2: "t" + "" = "t"', cls: "is-done" }], "Unwind Result", [{ text: '"t"', cls: "is-done" }])), note: 'Unwind <code>i = 2</code>: keeps <code>"t"</code> -> returns <code>"t"</code>.' },
                { stage: stackHTML(cellsHTML(chars, { 1: "is-cmp", 2: "is-done" }), makeStackPanes([{ text: 'i=0: "c" + ?', cls: "is-cmp" }, { text: 'i=1: skips "a" -> "t"', cls: "is-done" }], "Unwind Result", [{ text: '"t"', cls: "is-done" }])), note: 'Unwind <code>i = 1</code>: skips <code>"a"</code> and passes <code>"t"</code> through unchanged.' },
                { stage: stackHTML(cellsHTML(chars, { 0: "is-done", 2: "is-done" }), makeStackPanes([{ text: 'i=0: "c" + "t" = "ct"', cls: "is-done" }], "Unwind Result", [{ text: '"ct"', cls: "is-done" }])), note: '<b>Conclusion.</b> Unwind <code>i = 0</code> prepends <code>"c"</code> -> returns <code>"ct"</code>!' },
            ];
        },
    };

});
