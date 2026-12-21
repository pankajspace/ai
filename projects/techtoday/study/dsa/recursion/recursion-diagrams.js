/* ==========================================================================
   TechToday - Recursion Course Whiteboard SVG Diagrams (43 Static Diagrams)
   Hydrates <div class="cs-diagram" data-cs-diagram="..."></div> elements
   using the exact same visual language as Lens 1-4 diagrams in recursion-viz.js.
   ========================================================================== */

(() => {
    const F = 'font-family="ui-monospace,SFMono-Regular,Consolas,monospace"';
    const C = {
        bg: "#0d1116",
        blue: "#8cc8ff",
        blueBg: "rgba(140,200,255,0.12)",
        blueSoft: "rgba(140,200,255,0.08)",
        amber: "#e0af68",
        amberBg: "rgba(224,175,104,0.12)",
        amberSoft: "rgba(224,175,104,0.08)",
        green: "#73c991",
        greenBg: "rgba(115,201,145,0.14)",
        greenSoft: "rgba(115,201,145,0.08)",
        purple: "#c586c0",
        purpleBg: "rgba(197,134,192,0.12)",
        purpleSoft: "rgba(197,134,192,0.08)",
        red: "#f7768e",
        redBg: "rgba(247,118,142,0.12)",
        redSoft: "rgba(247,118,142,0.08)",
        slate: "#8ea0b5",
        muted: "#94a0ad",
        text: "#f3f8fc",
        sub: "#dce4ec",
    };

    const esc = (s) =>
        String(s)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");

    const svgWrap = (W, H, inner) => {
        const uid = "dg" + (++svgUid);
        const scoped = inner
            .replace(/id="arr-/g, `id="${uid}-arr-`)
            .replace(/url\(#arr-/g, `url(#${uid}-arr-`);
        return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" role="img">${scoped}</svg>`;
    };
    let svgUid = 0;

    const defsArrows = () => `
        <defs>
            <marker id="arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="${C.blue}"/>
            </marker>
            <marker id="arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="${C.green}"/>
            </marker>
            <marker id="arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="${C.amber}"/>
            </marker>
            <marker id="arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="${C.purple}"/>
            </marker>
            <marker id="arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="${C.red}"/>
            </marker>
            <marker id="arr-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="${C.slate}"/>
            </marker>
        </defs>`;

    const box = (x, y, w, h, stroke, fill, rx = 8, sw = 1.6, extra = "") =>
        `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" ${extra}/>`;

    const txt = (x, y, s, fill = C.text, size = 11, anchor = "middle", weight = "700") =>
        `<text x="${x}" y="${y}" fill="${fill}" ${F} font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${esc(s)}</text>`;

    const node = (cx, cy, w, h, lbl, sub, stroke, fill, subC) =>
        box(cx - w / 2, cy - h / 2, w, h, stroke, fill, 9, 1.8) +
        (sub
            ? txt(cx, cy - 3, lbl, C.text, 11.5) + txt(cx, cy + 12, sub, subC || stroke, 9.5)
            : txt(cx, cy + 4, lbl, C.text, 11.5));

    const pill = (x, y, w, h, label, stroke, fill, size = 10.5) =>
        box(x, y, w, h, stroke, fill, 7, 1.4) +
        txt(x + w / 2, y + h / 2 + 4, label, stroke, size);

    const panel = (x, y, w, h, title, stroke, fill) =>
        box(x, y, w, h, stroke, fill, 10, 1.6) +
        txt(x + w / 2, y + 21, title, stroke, 10.8) +
        `<line x1="${x + 12}" y1="${y + 30}" x2="${x + w - 12}" y2="${y + 30}" stroke="${stroke}" stroke-opacity="0.35" stroke-width="1"/>`;

    const arrow = (x1, y1, x2, y2, colName = "blue", stroke = C.blue, sw = 1.8, dash = "") =>
        `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}" ${dash ? `stroke-dasharray="${dash}"` : ""} marker-end="url(#arr-${colName})"/>`;

    const DIAGRAMS = {
        /* 1. Factorial unrolling */
        "d01-fact-unroll": {
            title: "Example 1 — Factorial Expansion & Base Case Unwind: fact(4) = 24",
            render() {
                const W = 720, H = 296;
                let s = defsArrows();
                const steps = [
                    { y: 16,  x: 24,  w: 230, lbl: "fact(4)", expr: "= 4 * fact(3)", st: C.blue, bg: C.blueBg },
                    { y: 60,  x: 56,  w: 262, lbl: "4 * fact(3)", expr: "= 4 * (3 * fact(2))", st: C.blue, bg: C.blueBg },
                    { y: 104, x: 88,  w: 294, lbl: "4 * (3 * fact(2))", expr: "= 4 * (3 * (2 * fact(1)))", st: C.amber, bg: C.amberBg },
                    { y: 148, x: 120, w: 326, lbl: "4 * (3 * (2 * fact(1)))", expr: "= 4 * (3 * (2 * (1 * fact(0))))", st: C.amber, bg: C.amberBg },
                    { y: 192, x: 152, w: 344, lbl: "BASE CASE: fact(0) = 1", expr: "4 * (3 * (2 * (1 * 1)))", st: C.green, bg: C.greenBg },
                ];
                steps.forEach((st, i) => {
                    s += box(st.x, st.y, st.w, 34, st.st, st.bg, 8, 1.6);
                    s += txt(st.x + 12, st.y + 21, st.lbl, C.text, 11, "start");
                    s += txt(st.x + st.w + 14, st.y + 21, st.expr, st.st, 10.5, "start");
                    if (i < steps.length - 1) {
                        s += arrow(st.x + 20, st.y + 34, steps[i + 1].x + 20, steps[i + 1].y - 2, i < 2 ? "blue" : "amber", i < 2 ? C.blue : C.amber, 1.6);
                    }
                });
                s += pill(24, 248, 330, 32, "Winding ↓ expands until fact(0) = 1", C.blue, C.blueSoft, 10.5);
                s += pill(368, 248, 328, 32, "Unwinding ↑ multiplies back: 4×3×2×1 = 24", C.green, C.greenBg, 10.8);
                return svgWrap(W, H, s);
            },
        },

        /* 2. Winding vs Unwinding */
        "d02-winding-unwinding": {
            title: "Call Stack Lifecycle — Winding (Pushing Frames) vs Unwinding (Returning & Popping)",
            render() {
                const W = 720, H = 258;
                let s = defsArrows();
                s += panel(16, 12, 316, 200, "WINDING (PUSHING FRAMES ↓)", C.blue, C.blueSoft);
                s += panel(388, 12, 316, 200, "UNWINDING (RETURNING & POPPING ↑)", C.green, C.greenSoft);

                const rows = [
                    { y: 54, left: "fact(1):  ret 1", right: "returns 1  (popped)", st: C.green, bg: C.greenBg },
                    { y: 106, left: "fact(2):  2 * [waiting]", right: "2 * 1 = 2  (popped)", st: C.amber, bg: C.amberBg },
                    { y: 158, left: "fact(3):  3 * [waiting]", right: "3 * 2 = 6  (popped)", st: C.amber, bg: C.amberBg },
                ];
                rows.forEach((r) => {
                    s += box(34, r.y, 280, 38, r.st, r.bg, 8, 1.6);
                    s += txt(174, r.y + 23, r.left, C.text, 11.5);
                    s += arrow(318, r.y + 19, 398, r.y + 19, "green", C.green, 2);
                    s += box(406, r.y, 280, 38, C.green, C.greenBg, 8, 1.6);
                    s += txt(546, r.y + 23, r.right, C.text, 11.5);
                });
                s += pill(16, 222, 688, 26, "LIFO Stack Order: Top frame fact(1) finishes FIRST → feeds 1 to fact(2) → feeds 2 to fact(3) → returns 6!", C.purple, C.purpleSoft, 10.5);
                return svgWrap(W, H, s);
            },
        },

        /* 3. Unrolling Trap vs 1-Layer Black-Box Trust */
        "d03-unrolling-vs-blackbox": {
            title: "Unrolling Trap vs 1-Layer Black-Box Trust on array_sum([4, 2, 7, 1])",
            render() {
                const W = 720, H = 266;
                let s = defsArrows();
                s += panel(14, 12, 336, 206, "UNROLLING TRAP (BRAIN OVERLOAD)", C.red, C.redSoft);
                const chain = [
                    { x: 28, y: 50, w: 210, t: "sum([4, 2, 7, 1])" },
                    { x: 52, y: 90, w: 218, t: "4 + sum([2, 7, 1])" },
                    { x: 76, y: 130, w: 218, t: "2 + sum([7, 1])" },
                    { x: 100, y: 170, w: 224, t: "7 + sum([1]) → 1 + sum([])" },
                ];
                chain.forEach((c, i) => {
                    s += box(c.x, c.y, c.w, 30, C.red, C.bg, 7, 1.5);
                    s += txt(c.x + c.w / 2, c.y + 19, c.t, C.text, 10.5);
                    if (i < chain.length - 1) s += arrow(c.x + 16, c.y + 30, chain[i + 1].x + 12, chain[i + 1].y - 1, "red", C.red, 1.5);
                });

                s += panel(368, 12, 338, 206, "BLACK-BOX TRUST (1-LAYER CLARITY!)", C.green, C.greenSoft);
                s += box(394, 48, 286, 30, C.slate, C.bg, 7, 1.5);
                s += txt(537, 67, "Input: [ 4  |  2, 7, 1 ]   (i = 0)", C.text, 11);
                s += arrow(468, 78, 444, 104, "amber", C.amber, 1.8);
                s += arrow(596, 78, 608, 104, "blue", C.blue, 1.8);
                s += node(444, 126, 128, 38, "arr[0] = 4", "PEEL CURRENT", C.amber, C.amberBg, C.amber);
                s += node(608, 126, 174, 38, "sum(i = 1) ⇒ 10", "BLACK BOX TRUST", C.blue, C.blueBg, C.blue);
                s += arrow(444, 145, 512, 174, "green", C.green, 1.8);
                s += arrow(608, 145, 560, 174, "green", C.green, 1.8);
                s += box(414, 176, 246, 32, C.green, C.greenBg, 8, 1.7);
                s += txt(537, 196, "1-Layer Bridge: 4 + 10 = 14!", C.text, 11.2);

                s += pill(14, 228, 692, 26, "Never trace 10 layers deep in your head — trust the recursive call on N - 1 and write ONLY the 1-layer bridge!", C.amber, C.amberSoft, 10.4);
                return svgWrap(W, H, s);
            },
        },

        /* 4. Step 1 Comparison — Bloated vs Minimal State */
        "d04-step1-state-compare": {
            title: "Step 1 Comparison — Bloated / Expensive State vs Minimal / DP-Ready State",
            render() {
                const W = 720, H = 250;
                let s = "";
                s += panel(14, 12, 336, 226, "BAD (BLOATED / EXPENSIVE)", C.red, C.redSoft);
                s += panel(370, 12, 336, 226, "GOOD (MINIMAL / O(1) / DP-READY)", C.green, C.greenSoft);

                // Row 1
                s += box(28, 52, 308, 76, C.red, C.bg, 8, 1.5);
                s += txt(42, 74, "is_sorted(arr[1:])", C.red, 11.5, "start");
                s += txt(42, 95, "• Copies N-1 elements every call!", C.sub, 10, "start");
                s += txt(42, 114, "• Total Time degrades to O(N²)!", C.amber, 10, "start");

                s += box(384, 52, 308, 76, C.green, C.bg, 8, 1.5);
                s += txt(398, 74, "is_sorted(arr, i)", C.green, 11.5, "start");
                s += txt(398, 95, "• Passes 1 integer index (zero copy)", C.sub, 10, "start");
                s += txt(398, 114, "• Total Time stays clean O(N)!", C.green, 10, "start");

                // Row 2
                s += box(28, 144, 308, 80, C.red, C.bg, 8, 1.5);
                s += txt(42, 166, "subsets(nums, cur_sum, cnt, path, i)", C.red, 10.5, "start");
                s += txt(42, 188, "• Redundant params bloat state space!", C.sub, 10, "start");
                s += txt(42, 208, "• Cannot memoize cleanly!", C.amber, 10, "start");

                s += box(384, 144, 308, 80, C.green, C.bg, 8, 1.5);
                s += txt(398, 166, "count_subset_sum(i, rem)", C.green, 11.5, "start");
                s += txt(398, 188, "• Just 2 integers (i, rem) define", C.sub, 10, "start");
                s += txt(398, 208, "  'ways using nums[i:] to reach rem'!", C.green, 10, "start");

                return svgWrap(W, H, s);
            },
        },

        /* 5. Step 2 Example — Sketching N=3 for Two Problems */
        "d05-step2-sketch-n3": {
            title: "Step 2 Example — Sketching Small N for Linear vs Branching Problems",
            render() {
                const W = 720, H = 286;
                let s = defsArrows();
                // Left panel: Linear IBH
                s += panel(14, 12, 276, 262, "A. LINEAR: is_sorted([2,5,7])", C.purple, C.purpleSoft);
                s += txt(152, 50, "Lens 4: Box Reduction", C.muted, 9.5);
                s += box(54, 64, 196, 32, C.slate, C.bg, 7, 1.5);
                s += txt(152, 84, "[ 2  |  5, 7 ]", C.text, 11.5);
                s += arrow(110, 96, 86, 128, "amber", C.amber, 1.7);
                s += arrow(194, 96, 214, 128, "blue", C.blue, 1.7);
                s += node(82, 150, 108, 38, "2 <= 5 ?", "CHECK HEAD", C.amber, C.amberBg, C.amber);
                s += node(212, 150, 128, 38, "is_sorted([5,7])", "TRUST → True", C.blue, C.blueBg, C.blue);
                s += arrow(82, 169, 134, 206, "green", C.green, 1.7);
                s += arrow(212, 169, 170, 206, "green", C.green, 1.7);
                s += box(42, 210, 220, 40, C.green, C.greenBg, 8, 1.7);
                s += txt(152, 234, "True AND True = True", C.text, 11.5);

                // Right panel: Branching Tree
                s += panel(306, 12, 400, 262, "B. BRANCHING: ways([2,3], rem=5)", C.blue, C.blueSoft);
                s += txt(506, 50, "Lens 2: Recursion Tree", C.muted, 9.5);
                const rN = {
                    r:  { x: 506, y: 78,  w: 152, h: 32, lbl: "f(0, rem=5)", sub: "returns 1+0=1", st: C.blue, bg: C.blueBg },
                    l:  { x: 406, y: 146, w: 112, h: 30, lbl: "f(1, rem=3)", sub: "", st: C.blue, bg: C.blueBg },
                    ri: { x: 606, y: 146, w: 112, h: 30, lbl: "f(1, rem=5)", sub: "", st: C.blue, bg: C.blueBg },
                    a:  { x: 356, y: 224, w: 84,  h: 36, lbl: "f(2,0)=1", sub: "GOAL!", st: C.green, bg: C.greenBg },
                    b:  { x: 454, y: 224, w: 84,  h: 36, lbl: "f(2,3)=0", sub: "OOB", st: C.red, bg: C.redSoft },
                    c:  { x: 556, y: 224, w: 84,  h: 36, lbl: "f(2,2)=0", sub: "OOB", st: C.red, bg: C.redSoft },
                    d:  { x: 654, y: 224, w: 84,  h: 36, lbl: "f(2,5)=0", sub: "OOB", st: C.red, bg: C.redSoft },
                };
                const edges = [
                    ["r", "l", "take 2", C.amber, -26], ["r", "ri", "skip 2", C.purple, 26],
                    ["l", "a", "take 3", C.amber, -20], ["l", "b", "skip 3", C.purple, 20],
                    ["ri", "c", "take 3", C.amber, -20], ["ri", "d", "skip 3", C.purple, 20],
                ];
                edges.forEach(([a, b, el, col, dx]) => {
                    const A = rN[a], B = rN[b];
                    s += `<line x1="${A.x}" y1="${A.y + A.h / 2}" x2="${B.x}" y2="${B.y - B.h / 2}" stroke="${col}" stroke-width="1.6"/>`;
                    s += txt((A.x + B.x) / 2 + dx, (A.y + B.y) / 2 + 2, el, col, 9);
                });
                Object.values(rN).forEach((n) => {
                    s += node(n.x, n.y, n.w, n.h, n.lbl, n.sub, n.st, n.bg, n.st);
                });
                return svgWrap(W, H, s);
            },
        },

        /* 6. Step 3 Guard Ordering Trap */
        "d06-step3-guard-order": {
            title: "Step 3 Guard Ordering Trap — Always Check Goal Before Out-of-Bounds!",
            render() {
                const W = 720, H = 228;
                let s = "";
                s += panel(14, 12, 336, 134, "BUGGY ORDER (DROPS LAST-ELEM GOAL!)", C.red, C.redSoft);
                s += box(28, 52, 308, 34, C.red, C.bg, 7, 1.5);
                s += txt(40, 73, "if i == len(nums): return 0  ← FIRST!", C.red, 10.2, "start");
                s += box(28, 96, 308, 34, C.slate, C.bg, 7, 1.2, 'stroke-dasharray="4 3"');
                s += txt(40, 117, "if rem == 0: return 1  ← NEVER HIT!", C.muted, 10.2, "start");

                s += panel(370, 12, 336, 134, "CORRECT ORDER (GOAL WINS AT LEAF!)", C.green, C.greenSoft);
                s += box(384, 52, 308, 34, C.green, C.greenBg, 7, 1.6);
                s += txt(396, 73, "if rem == 0: return 1  ← GOAL FIRST!", C.green, 10.2, "start");
                s += box(384, 96, 308, 34, C.blue, C.bg, 7, 1.4);
                s += txt(396, 117, "if rem < 0 or i == len: return 0", C.blue, 10.2, "start");

                s += box(14, 160, 692, 54, C.amber, C.amberSoft, 9, 1.5);
                s += txt(360, 181, "Trace on nums = [3], target = 3  →  take 3 calls f(i = 1, rem = 0):", C.amber, 10.8);
                s += txt(200, 202, "Buggy order returns 0 (WRONG!)", C.red, 11);
                s += txt(360, 202, "vs", C.muted, 10.5);
                s += txt(525, 202, "Correct order returns 1 (RIGHT!)", C.green, 11);
                return svgWrap(W, H, s);
            },
        },

        /* 7. Step 4 Anatomy — 3-Slot Recurrence Template */
        "d07-step4-three-slots": {
            title: "Step 4 Anatomy — The Universal 3-Slot Recurrence Template",
            render() {
                const W = 720, H = 278;
                let s = "";
                s += panel(14, 12, 336, 254, "BOTTOM-UP RETURN (count_subset_sum)", C.blue, C.blueSoft);
                s += panel(370, 12, 336, 254, "BACKTRACKING (subsets)", C.purple, C.purpleSoft);

                const leftSlots = [
                    { y: 48, h: 38, tag: "BASE CASES", code: "if rem==0: return 1 | OOB→0", st: C.green, bg: C.greenBg },
                    { y: 94, h: 38, tag: "SLOT A — PRE-WORK", code: "(none / optional prune)", st: C.amber, bg: C.amberSoft },
                    { y: 140, h: 52, tag: "SLOT B — RECURSE", code: "take = f(i+1, rem-nums[i])", code2: "skip = f(i+1, rem)", st: C.blue, bg: C.blueBg },
                    { y: 200, h: 48, tag: "SLOT C — POST-WORK", code: "return take + skip  (combine!)", st: C.purple, bg: C.purpleBg },
                ];
                const rightSlots = [
                    { y: 48, h: 38, tag: "BASE CASE (LEAF)", code: "if i==len: res.append(path[:])", st: C.green, bg: C.greenBg },
                    { y: 94, h: 38, tag: "SLOT A — CHOOSE", code: "path.append(nums[i])", st: C.amber, bg: C.amberBg },
                    { y: 140, h: 52, tag: "SLOT B — EXPLORE", code: "dfs(i + 1, path, res)", code2: "(dive into pick branch)", st: C.blue, bg: C.blueBg },
                    { y: 200, h: 48, tag: "SLOT C — UNCHOOSE", code: "path.pop()  # undo!", code2: "dfs(i + 1, path, res)  # skip", st: C.purple, bg: C.purpleBg },
                ];

                const drawSlots = (x, arr) => {
                    arr.forEach((sl) => {
                        s += box(x, sl.y, 308, sl.h, sl.st, sl.bg, 7, 1.5);
                        s += txt(x + 10, sl.y + 14, sl.tag, sl.st, 9, "start");
                        s += txt(x + 10, sl.y + 30, sl.code, C.text, 10.2, "start");
                        if (sl.code2) s += txt(x + 10, sl.y + 44, sl.code2, C.sub, 10, "start");
                    });
                };
                drawSlots(28, leftSlots);
                drawSlots(384, rightSlots);
                return svgWrap(W, H, s);
            },
        },

        /* 8. Step 5 Pre-Submit Audit Checklist */
        "d08-step5-audit-checklist": {
            title: "Step 5 Pre-Submit Audit Checklist — 4 Questions in 30 Seconds",
            render() {
                const W = 720, H = 200;
                let s = "";
                const cards = [
                    { x: 14,  y: 14, num: "1", title: "TERMINATION?", l1: "Does a metric strictly decrease on", l2: "EVERY branch? (Watch: 0-weight / cycles!)", st: C.blue, bg: C.blueSoft },
                    { x: 370, y: 14, num: "2", title: "MUTATION?", l1: "Did I snapshot path[:] at leaves AND", l2: "pop() / undo after EVERY recurse?", st: C.amber, bg: C.amberSoft },
                    { x: 14,  y: 108, num: "3", title: "TIME COMPLEXITY?", l1: "(# calls in tree) × (local work/call)", l2: "Does total time fit N constraints?", st: C.purple, bg: C.purpleSoft },
                    { x: 370, y: 108, num: "4", title: "SPACE / OPTIMIZE?", l1: "Max depth <= 1000 (stack safe)?", l2: "Duplicate states in tree → Memoize!", st: C.green, bg: C.greenSoft },
                ];
                cards.forEach((c) => {
                    s += box(c.x, c.y, 336, 78, c.st, c.bg, 9, 1.6);
                    s += `<circle cx="${c.x + 24}" cy="${c.y + 24}" r="12" fill="${C.bg}" stroke="${c.st}" stroke-width="1.6"/>`;
                    s += txt(c.x + 24, c.y + 28, c.num, c.st, 11);
                    s += txt(c.x + 46, c.y + 28, c.title, c.st, 11, "start");
                    s += txt(c.x + 18, c.y + 50, c.l1, C.text, 10, "start");
                    s += txt(c.x + 18, c.y + 66, c.l2, C.sub, 9.8, "start");
                });
                return svgWrap(W, H, s);
            },
        },

        /* 9. Full 5-Step Blueprint Side-by-Side */
        "d09-five-step-archetypes": {
            title: "Full 5-Step Blueprint Side-by-Side on Two Different Archetypes",
            render() {
                const W = 720, H = 304;
                let s = "";
                s += panel(14, 12, 336, 280, "ARCHETYPE 1: LINEAR — is_sorted(arr, i)", C.blue, C.blueSoft);
                s += panel(370, 12, 336, 280, "ARCHETYPE 2: BRANCHING — subset_sum(i,rem)", C.purple, C.purpleSoft);

                const a1 = [
                    ["1. CONTRACT", "True iff arr[i:] is non-decreasing"],
                    ["2. SKETCH N=3", "[2,5,7] → (2<=5) AND trust([5,7])"],
                    ["3. BASE CASES", "i >= len-1 → True | arr[i]>arr[i+1] → False"],
                    ["4. RECURRENCE", "Pre: check pair → return f(arr, i+1)"],
                    ["5. AUDIT", "i+=1; no mutation; T=O(N), S=O(N)"],
                ];
                const a2 = [
                    ["1. CONTRACT", "# of subsets of nums[i:] summing to rem"],
                    ["2. SKETCH N=2", "[2,3],5 → take(i+1,rem-2) + skip(i+1,rem)"],
                    ["3. BASE CASES", "rem==0 → 1 (FIRST!) | rem<0 or OOB → 0"],
                    ["4. RECURRENCE", "Recurse: take + skip; Post: return sum"],
                    ["5. AUDIT", "i+=1; pure; T=O(2^N) → Memo O(N·rem)!"],
                ];
                const cols = [C.blue, C.amber, C.green, C.purple, C.slate];
                const drawCol = (x, rows) => {
                    rows.forEach(([k, v], i) => {
                        const y = 46 + i * 47;
                        s += box(x, y, 308, 40, cols[i], C.bg, 7, 1.4);
                        s += txt(x + 10, y + 15, k, cols[i], 9.2, "start");
                        s += txt(x + 10, y + 32, v, C.text, 9.8, "start");
                    });
                };
                drawCol(28, a1);
                drawCol(384, a2);
                return svgWrap(W, H, s);
            },
        },

        /* 10. Pre-Work vs Post-Work */
        "d10-pre-vs-post-work": {
            title: "Pre-Work (Before Recursive Call) vs Post-Work (After Recursive Call)",
            render() {
                const W = 720, H = 236;
                let s = "";
                s += panel(14, 12, 336, 212, "PRE-WORK (TAIL-POSITIONED)", C.amber, C.amberSoft);
                s += panel(370, 12, 336, 212, "POST-WORK (HEAD RECURSION)", C.green, C.greenSoft);

                s += box(28, 50, 308, 114, C.slate, C.bg, 8, 1.3);
                s += txt(42, 72, "def down(n):", C.blue, 11, "start");
                s += txt(42, 94, "  if n == 0: return", C.muted, 10.5, "start");
                s += box(38, 102, 288, 24, C.amber, C.amberBg, 5, 1.3);
                s += txt(46, 118, "  print(n)      ← runs FIRST (winding)", C.amber, 10.5, "start");
                s += txt(42, 146, "  down(n - 1)", C.text, 10.5, "start");
                s += pill(28, 178, 308, 32, "down(3)  →  3,  2,  1  (descending)", C.amber, C.amberBg, 11);

                s += box(384, 50, 308, 114, C.slate, C.bg, 8, 1.3);
                s += txt(398, 72, "def up(n):", C.blue, 11, "start");
                s += txt(398, 94, "  if n == 0: return", C.muted, 10.5, "start");
                s += txt(398, 116, "  up(n - 1)     ← dives FIRST", C.text, 10.5, "start");
                s += box(394, 126, 288, 24, C.green, C.greenBg, 5, 1.3);
                s += txt(402, 142, "  print(n)      ← runs on UNWIND!", C.green, 10.5, "start");
                s += pill(384, 178, 308, 32, "up(3)  →  1,  2,  3  (ascending)", C.green, C.greenBg, 11);
                return svgWrap(W, H, s);
            },
        },

        /* 11. Parameterized (Top-Down) vs Functional (Bottom-Up) */
        "d11-param-vs-func": {
            title: "Parameterized (Top-Down Accumulator) vs Functional (Bottom-Up Return)",
            render() {
                const W = 720, H = 266;
                let s = defsArrows();
                s += panel(14, 12, 336, 242, "1. PARAMETERIZED (TOP-DOWN)", C.amber, C.amberSoft);
                s += panel(370, 12, 336, 242, "2. FUNCTIONAL (BOTTOM-UP)", C.blue, C.blueSoft);

                const pSteps = [
                    "sum_param(3, acc = 0)",
                    "sum_param(2, acc = 3)",
                    "sum_param(1, acc = 5)",
                    "sum_param(0, acc = 6) → 6",
                ];
                pSteps.forEach((t, i) => {
                    const y = 48 + i * 42;
                    const last = i === 3;
                    s += box(42, y, 280, 30, last ? C.green : C.amber, last ? C.greenBg : C.bg, 7, 1.5);
                    s += txt(182, y + 19, t, C.text, 10.8);
                    if (!last) s += arrow(182, y + 30, 182, y + 40, "amber", C.amber, 1.6);
                });
                s += pill(28, 216, 308, 26, "Answer flows DOWN in `acc` ↓", C.amber, C.amberBg, 10.5);

                const fSteps = [
                    "sum_func(3) = 3 + sum_func(2)",
                    "= 3 + (2 + sum_func(1))",
                    "= 3 + (2 + (1 + sum_func(0)))",
                    "= 3 + (2 + (1 + 0)) = 6",
                ];
                fSteps.forEach((t, i) => {
                    const y = 48 + i * 42;
                    const last = i === 3;
                    s += box(398, y, 280, 30, last ? C.green : C.blue, last ? C.greenBg : C.bg, 7, 1.5);
                    s += txt(538, y + 19, t, C.text, 10.5);
                    if (i > 0) s += arrow(538, y, 538, y - 10, "green", C.green, 1.6);
                });
                s += pill(384, 216, 308, 26, "Answer flows UP via `return` ↑", C.green, C.greenBg, 10.5);
                return svgWrap(W, H, s);
            },
        },

        /* 12. Slicing O(N^2) vs Index Pointer O(N) */
        "d12-slice-vs-index": {
            title: "Array Recursion — Slicing Copies O(N²) vs Passing Index i O(N)",
            render() {
                const W = 720, H = 248;
                let s = "";
                s += panel(14, 12, 336, 224, "BAD: SLICING COPIES EVERY CALL", C.red, C.redSoft);
                s += panel(370, 12, 336, 224, "GOOD: PASSING INDEX i (ZERO COPIES)", C.green, C.greenSoft);

                const slices = [
                    { y: 52, arr: "[1, 2, 3, 4]", note: "copies 3 elems", w: 140 },
                    { y: 96, arr: "[2, 3, 4]", note: "copies 2 elems", w: 112 },
                    { y: 140, arr: "[3, 4]", note: "copies 1 elem", w: 84 },
                ];
                slices.forEach((sl) => {
                    s += box(32, sl.y, sl.w, 32, C.red, C.bg, 7, 1.5);
                    s += txt(32 + sl.w / 2, sl.y + 20, sl.arr, C.text, 10.8);
                    s += txt(186, sl.y + 20, sl.note, C.amber, 10, "start");
                });
                s += pill(28, 190, 308, 32, "Total copied: N(N-1)/2 = O(N²)!", C.red, C.redBg, 10.8);

                // Shared array on right
                const vals = ["1", "2", "3", "4"];
                vals.forEach((v, i) => {
                    s += box(434 + i * 52, 54, 46, 34, C.blue, C.blueBg, 6, 1.5);
                    s += txt(457 + i * 52, 75, v, C.text, 12);
                    s += txt(457 + i * 52, 102, `i=${i}`, i < 3 ? C.green : C.muted, 9.5);
                });
                s += box(392, 118, 292, 56, C.green, C.bg, 8, 1.4);
                s += txt(538, 138, "sum_idx(arr, 0) → sum_idx(arr, 1) → ...", C.text, 10);
                s += txt(538, 158, "Same array in memory — passes 1 int!", C.green, 10);
                s += pill(384, 190, 308, 32, "Total work: N × O(1) = O(N)!", C.green, C.greenBg, 10.8);
                return svgWrap(W, H, s);
            },
        },

        /* 13. Time (Nodes) vs Space (Height) on fib(4) */
        "d13-time-vs-space-fib4": {
            title: "Time (9 Total Calls) vs Space (Peak Stack Height = 4) on fib(4)",
            render() {
                const W = 720, H = 264;
                let s = "";
                s += panel(14, 12, 340, 240, "RECURSION TREE (9 CALLS = TIME)", C.blue, C.blueSoft);
                const ns = {
                    f4: { x: 184, y: 66,  w: 62, h: 26, l: "fib(4)", st: C.blue, bg: C.blueBg },
                    f3: { x: 120, y: 118, w: 62, h: 26, l: "fib(3)", st: C.blue, bg: C.blueBg },
                    f2r:{ x: 264, y: 118, w: 62, h: 26, l: "fib(2)", st: C.amber, bg: C.amberBg },
                    f2l:{ x: 76,  y: 170, w: 60, h: 26, l: "fib(2)", st: C.amber, bg: C.amberBg },
                    f1m:{ x: 160, y: 170, w: 56, h: 26, l: "fib(1)", st: C.green, bg: C.greenBg },
                    f1r:{ x: 230, y: 170, w: 50, h: 26, l: "f(1)", st: C.green, bg: C.greenBg },
                    f0r:{ x: 298, y: 170, w: 50, h: 26, l: "f(0)", st: C.green, bg: C.greenBg },
                    f1b:{ x: 48,  y: 222, w: 48, h: 26, l: "f(1)", st: C.green, bg: C.greenBg },
                    f0b:{ x: 108, y: 222, w: 48, h: 26, l: "f(0)", st: C.green, bg: C.greenBg },
                };
                [["f4","f3"],["f4","f2r"],["f3","f2l"],["f3","f1m"],["f2l","f1b"],["f2l","f0b"],["f2r","f1r"],["f2r","f0r"]].forEach(([a,b]) => {
                    s += `<line x1="${ns[a].x}" y1="${ns[a].y+13}" x2="${ns[b].x}" y2="${ns[b].y-13}" stroke="${C.slate}" stroke-width="1.5"/>`;
                });
                Object.values(ns).forEach((n) => {
                    s += box(n.x - n.w/2, n.y - n.h/2, n.w, n.h, n.st, n.bg, 7, 1.5);
                    s += txt(n.x, n.y + 4, n.l, C.text, 10);
                });

                s += panel(368, 12, 338, 240, "MAX STACK ALIVE AT ONCE (HEIGHT 4 = SPACE)", C.purple, C.purpleSoft);
                const rows = [
                    { y: 52,  t: "1. [f(4), f(3), f(2), f(1)]  → depth 4", st: C.blue },
                    { y: 94,  t: "2. f(1) pops, f(0) pushes   → depth 4", st: C.amber },
                    { y: 136, t: "3. Left side of f(4) ALL POPPED!", st: C.green },
                    { y: 178, t: "4. [f(4), f(2), f(1)]       → depth 3", st: C.purple },
                ];
                rows.forEach((r) => {
                    s += box(382, r.y, 310, 32, r.st, C.bg, 7, 1.4);
                    s += txt(394, r.y + 20, r.t, C.text, 10.2, "start");
                });
                s += txt(537, 232, "fib(3)'s frames are GONE when fib(2) runs!", C.amber, 10);
                return svgWrap(W, H, s);
            },
        },

        /* 14. Merge Sort Recursion Tree Work */
        "d14-mergesort-tree-work": {
            title: "Recursion Tree Method — Merge Sort T(N) = 2·T(N/2) + O(N)",
            render() {
                const W = 720, H = 268;
                let s = "";
                const lvls = [
                    { y: 36, lbl: "Level 0", work: "work = N", boxes: [{ x: 290, w: 120, t: "[  N  ]" }], st: C.blue },
                    { y: 88, lbl: "Level 1", work: "N/2 + N/2 = N", boxes: [{ x: 195, w: 86, t: "[ N/2 ]" }, { x: 385, w: 86, t: "[ N/2 ]" }], st: C.blue },
                    { y: 140, lbl: "Level 2", work: "4 × N/4 = N", boxes: [{ x: 148, w: 66, t: "[N/4]" }, { x: 242, w: 66, t: "[N/4]" }, { x: 338, w: 66, t: "[N/4]" }, { x: 432, w: 66, t: "[N/4]" }], st: C.amber },
                    { y: 192, lbl: "Level logN", work: "N × 1 = N", boxes: [{ x: 148, w: 46, t: "[1]" }, { x: 210, w: 46, t: "[1]" }, { x: 290, w: 62, t: "… N …" }, { x: 372, w: 46, t: "[1]" }, { x: 432, w: 46, t: "[1]" }], st: C.green },
                ];
                // Connectors
                [[290, 195], [290, 385]].forEach(([a, b]) => s += `<line x1="${a}" y1="50" x2="${b}" y2="74" stroke="${C.blue}" stroke-width="1.5"/>`);
                [[195, 148], [195, 242], [385, 338], [385, 432]].forEach(([a, b]) => s += `<line x1="${a}" y1="102" x2="${b}" y2="126" stroke="${C.amber}" stroke-width="1.5"/>`);

                lvls.forEach((lv) => {
                    s += txt(20, lv.y + 4, lv.lbl, C.muted, 10, "start");
                    lv.boxes.forEach((b) => {
                        s += box(b.x - b.w / 2, lv.y - 14, b.w, 28, lv.st, C.bg, 7, 1.5);
                        s += txt(b.x, lv.y + 4, b.t, C.text, 10.5);
                    });
                    s += pill(524, lv.y - 14, 178, 28, `→ ${lv.work}`, C.green, C.greenSoft, 10);
                });
                s += pill(16, 228, 212, 28, "Levels = log₂(N) + 1", C.purple, C.purpleSoft, 10.5);
                s += pill(242, 228, 176, 28, "Work / level = N", C.amber, C.amberSoft, 10.5);
                s += pill(432, 228, 270, 28, "Total = N · log₂(N) = O(N log N)!", C.green, C.greenBg, 10.8);
                return svgWrap(W, H, s);
            },
        },

        /* 15. Reverse Linked List Unwind */
        "d15-reverse-ll-unwind": {
            title: "Recursive Linked List Reversal — Dive to Tail & Rewire Pointers on Unwind",
            render() {
                const W = 720, H = 236;
                let s = defsArrows();
                const rows = [
                    { y: 16,  badge: "1. DIVE TO TAIL", st: C.blue,   desc: "reverse(1) → reverse(2) → reverse(3) returns new_head = 3", list: "1 → 2 → 3 → None" },
                    { y: 70,  badge: "2. UNWIND AT 2",  st: C.amber,  desc: "2.next is 3 → set 3.next = 2 and 2.next = None", list: "3 → 2 → None" },
                    { y: 124, badge: "3. UNWIND AT 1",  st: C.purple, desc: "1.next is 2 → set 2.next = 1 and 1.next = None", list: "3 → 2 → 1 → None" },
                    { y: 178, badge: "4. RETURN HEAD",  st: C.green,  desc: "Bubble new_head = 3 unchanged all the way up!", list: "head = 3 (DONE!)" },
                ];
                rows.forEach((r) => {
                    s += box(14, r.y, 134, 42, r.st, C.bg, 8, 1.6);
                    s += txt(81, r.y + 25, r.badge, r.st, 10);
                    s += box(158, r.y, 366, 42, r.st, C.bg, 8, 1.3);
                    s += txt(170, r.y + 25, r.desc, C.text, 9.8, "start");
                    s += box(534, r.y, 172, 42, r.st, r.st === C.green ? C.greenBg : C.blueSoft, 8, 1.5);
                    s += txt(620, r.y + 25, r.list, C.text, 10.5);
                });
                return svgWrap(W, H, s);
            },
        },

        /* 16. Binary Tree DFS Traversals */
        "d16-tree-traversals": {
            title: "Binary Tree DFS Orders — Pre-Order, In-Order & Post-Order",
            render() {
                const W = 720, H = 216;
                let s = "";
                s += panel(14, 12, 224, 192, "BINARY TREE (BST)", C.blue, C.blueSoft);
                const t = { n4: [126, 68], n2: [80, 118], n6: [172, 118], n1: [52, 168], n3: [108, 168] };
                [["n4","n2"],["n4","n6"],["n2","n1"],["n2","n3"]].forEach(([a,b]) => {
                    s += `<line x1="${t[a][0]}" y1="${t[a][1]}" x2="${t[b][0]}" y2="${t[b][1]}" stroke="${C.blue}" stroke-width="1.8"/>`;
                });
                Object.entries(t).forEach(([k, [x, y]]) => {
                    s += `<circle cx="${x}" cy="${y}" r="16" fill="${C.bg}" stroke="${C.blue}" stroke-width="1.8"/>`;
                    s += txt(x, y + 4, k.slice(1), C.text, 12);
                });

                const orders = [
                    { y: 16,  title: "PRE-ORDER  (Root, L, R)", seq: "4, 2, 1, 3, 6", note: "Visit parent before children (clone / serialize)", st: C.amber, bg: C.amberSoft },
                    { y: 82,  title: "IN-ORDER   (L, Root, R)", seq: "1, 2, 3, 4, 6", note: "Always yields SORTED order for a BST!", st: C.green, bg: C.greenSoft },
                    { y: 148, title: "POST-ORDER (L, R, Root)", seq: "1, 3, 2, 6, 4", note: "Children before parent (height / delete / tree DP)", st: C.purple, bg: C.purpleSoft },
                ];
                orders.forEach((o) => {
                    s += box(254, o.y, 452, 54, o.st, o.bg, 9, 1.6);
                    s += txt(268, o.y + 22, o.title, o.st, 11, "start");
                    s += box(546, o.y + 8, 148, 22, o.st, C.bg, 6, 1.3);
                    s += txt(620, o.y + 23, o.seq, C.text, 10.8);
                    s += txt(268, o.y + 42, o.note, C.sub, 10, "start");
                });
                return svgWrap(W, H, s);
            },
        },

        /* 17. Divide, Conquer & Combine Diamond */
        "d17-divide-conquer-combine": {
            title: "Divide, Conquer & Combine — Merge Sort on [38, 27, 43, 10]",
            render() {
                const W = 720, H = 240;
                let s = defsArrows();
                s += panel(14, 12, 266, 216, "1. DIVIDE (SPLIT AT MID)", C.blue, C.blueSoft);
                s += panel(440, 12, 266, 216, "3. COMBINE (MERGE SORTED)", C.green, C.greenSoft);

                // Left divide tree
                const L = {
                    r: [147, 66, 144, "[38, 27, 43, 10]"],
                    a: [84, 126, 86, "[38, 27]"], b: [210, 126, 86, "[43, 10]"],
                    c: [52, 186, 48, "[38]"], d: [114, 186, 48, "[27]"], e: [178, 186, 48, "[43]"], f: [240, 186, 48, "[10]"],
                };
                [["r","a"],["r","b"],["a","c"],["a","d"],["b","e"],["b","f"]].forEach(([p, q]) => {
                    s += `<line x1="${L[p][0]}" y1="${L[p][1]+13}" x2="${L[q][0]}" y2="${L[q][1]-13}" stroke="${C.blue}" stroke-width="1.5"/>`;
                });
                Object.values(L).forEach(([x, y, w, t]) => {
                    s += box(x - w/2, y - 13, w, 26, C.blue, C.bg, 6, 1.5);
                    s += txt(x, y + 4, t, C.text, 10);
                });

                // Center Conquer bridge
                s += box(294, 90, 132, 68, C.amber, C.amberBg, 9, 1.6);
                s += txt(360, 114, "2. CONQUER", C.amber, 10.8);
                s += txt(360, 132, "base = len 1", C.text, 10);
                s += txt(360, 147, "each is sorted!", C.sub, 9.5);
                s += arrow(274, 186, 456, 186, "amber", C.amber, 2);

                // Right combine tree
                const R = {
                    r: [573, 66, 144, "[10, 27, 38, 43]"],
                    a: [510, 126, 86, "[27, 38]"], b: [636, 126, 86, "[10, 43]"],
                    c: [478, 186, 48, "[38]"], d: [540, 186, 48, "[27]"], e: [604, 186, 48, "[43]"], f: [666, 186, 48, "[10]"],
                };
                [["r","a"],["r","b"],["a","c"],["a","d"],["b","e"],["b","f"]].forEach(([p, q]) => {
                    s += `<line x1="${R[p][0]}" y1="${R[p][1]+13}" x2="${R[q][0]}" y2="${R[q][1]-13}" stroke="${C.green}" stroke-width="1.5"/>`;
                });
                Object.values(R).forEach(([x, y, w, t]) => {
                    s += box(x - w/2, y - 13, w, 26, C.green, C.bg, 6, 1.5);
                    s += txt(x, y + 4, t, C.text, 10);
                });
                return svgWrap(W, H, s);
            },
        },

        /* 18. 4-Step Recursion Debugging Triage */
        "d18-debug-triage-order": {
            title: "4-Step Recursion Debugging Triage — Check in This Exact Order",
            render() {
                const W = 720, H = 228;
                let s = defsArrows();
                const items = [
                    { y: 14,  num: "1", sym: "Crash: RecursionError?", fix: "Check base case (<= vs ==) & strict shrinking every branch", st: C.red },
                    { y: 68,  num: "2", sym: "Returns None / undefined?", fix: "Check missing `return` keyword before recursive call", st: C.amber },
                    { y: 122, num: "3", sym: "Collected lists all []?", fix: "Check missing snapshot copy: path[:] or [...path]", st: C.purple },
                    { y: 176, num: "4", sym: "Wrong answer on N=2,3?", fix: "Add 2 indented print lines (entry & exit) and trace N=3", st: C.green },
                ];
                items.forEach((it) => {
                    s += box(14, it.y, 236, 42, it.st, C.bg, 8, 1.6);
                    s += txt(30, it.y + 25, `${it.num}. ${it.sym}`, it.st, 10.5, "start");
                    s += arrow(252, it.y + 21, 284, it.y + 21, it.st === C.red ? "red" : it.st === C.amber ? "amber" : it.st === C.purple ? "purple" : "green", it.st, 1.8);
                    s += box(290, it.y, 416, 42, it.st, C.blueSoft, 8, 1.4);
                    s += txt(304, it.y + 25, it.fix, C.text, 10.2, "start");
                });
                return svgWrap(W, H, s);
            },
        },

        /* 19. Multi-Contract Blueprint */
        "d19-multi-contract-stack": {
            title: "Multi-Contract Blueprint — Sort a Stack Without Loops",
            render() {
                const W = 720, H = 228;
                let s = defsArrows();
                s += box(14, 14, 336, 66, C.blue, C.blueSoft, 9, 1.6);
                s += txt(182, 36, "OUTER CONTRACT: sort_stack(s)", C.blue, 11);
                s += txt(182, 58, "Sorts all elements in stack s in place.", C.sub, 10.2);

                s += box(370, 14, 336, 66, C.purple, C.purpleSoft, 9, 1.6);
                s += txt(538, 36, "HELPER CONTRACT: insert_sorted(s, x)", C.purple, 11);
                s += txt(538, 58, "Inserts x into an ALREADY-SORTED stack s.", C.sub, 10.2);

                s += panel(14, 96, 692, 118, "1-LAYER BRIDGE FOR sort_stack(s)", C.green, C.greenSoft);
                s += node(134, 166, 198, 52, "1. top = s.pop()", "shrink N → N - 1", C.amber, C.amberBg, C.amber);
                s += arrow(235, 166, 258, 166, "blue", C.blue, 2);
                s += node(360, 166, 198, 52, "2. sort_stack(s)", "BLACK BOX #1 (N-1 sorted)", C.blue, C.blueBg, C.blue);
                s += arrow(461, 166, 484, 166, "purple", C.purple, 2);
                s += node(586, 166, 198, 52, "3. insert_sorted(s, top)", "BLACK BOX #2 (place top)", C.purple, C.purpleBg, C.purple);
                return svgWrap(W, H, s);
            },
        },

        /* 20. Backtracking Choose -> Explore -> Unchoose */
        "d20-backtrack-choose-unchoose": {
            title: "Backtracking: Choose → Explore → Unchoose on [A, B] (Length 2)",
            render() {
                const W = 720, H = 250;
                let s = "";
                s += panel(14, 12, 330, 226, "DECISION TREE (LENGTH 2)", C.blue, C.blueSoft);
                const ns = {
                    r:  { x: 179, y: 66,  w: 50, h: 28, l: "[]", st: C.slate, bg: C.bg },
                    a:  { x: 102, y: 128, w: 56, h: 28, l: "[A]", st: C.blue, bg: C.blueBg },
                    b:  { x: 256, y: 128, w: 56, h: 28, l: "[B]", st: C.blue, bg: C.blueBg },
                    aa: { x: 64,  y: 196, w: 62, h: 28, l: "[A,A]", st: C.green, bg: C.greenBg },
                    ab: { x: 140, y: 196, w: 62, h: 28, l: "[A,B]", st: C.green, bg: C.greenBg },
                    ba: { x: 218, y: 196, w: 62, h: 28, l: "[B,A]", st: C.green, bg: C.greenBg },
                    bb: { x: 294, y: 196, w: 62, h: 28, l: "[B,B]", st: C.green, bg: C.greenBg },
                };
                [["r","a"],["r","b"],["a","aa"],["a","ab"],["b","ba"],["b","bb"]].forEach(([p,q]) => {
                    s += `<line x1="${ns[p].x}" y1="${ns[p].y+14}" x2="${ns[q].x}" y2="${ns[q].y-14}" stroke="${C.amber}" stroke-width="1.6"/>`;
                });
                Object.values(ns).forEach((n) => {
                    s += box(n.x - n.w/2, n.y - n.h/2, n.w, n.h, n.st, n.bg, 7, 1.5);
                    s += txt(n.x, n.y + 4, n.l, C.text, 10.5);
                });

                s += panel(360, 12, 346, 226, "ONE ACTIVE PATH ON CALL STACK", C.amber, C.amberSoft);
                const trace = [
                    { y: 52,  t: "1. push A → [A]", st: C.blue },
                    { y: 94,  t: "2. push A → [A,A] (save!) → pop → [A]", st: C.green },
                    { y: 136, t: "3. push B → [A,B] (save!) → pop → [A]", st: C.green },
                    { y: 178, t: "4. pop A  → [] (clean slate for [B]!)", st: C.purple },
                ];
                trace.forEach((tr) => {
                    s += box(374, tr.y, 318, 34, tr.st, C.bg, 7, 1.4);
                    s += txt(386, tr.y + 21, tr.t, C.text, 10.2, "start");
                });
                return svgWrap(W, H, s);
            },
        },

        /* 21. Subsets Model A vs Model B */
        "d21-subsets-model-a-vs-b": {
            title: "Subsets — Model A (Pick/Skip, 7 Nodes) vs Model B (Start-Index Loop, 4 Nodes)",
            render() {
                const W = 720, H = 266;
                let s = "";
                s += panel(14, 12, 370, 242, "MODEL A: PICK / SKIP (ANSWERS AT LEAVES)", C.blue, C.blueSoft);
                const A = {
                    r:  { x: 199, y: 66,  w: 84, h: 26, l: "i=0, []", st: C.slate, bg: C.bg },
                    l:  { x: 112, y: 128, w: 62, h: 26, l: "[1]", st: C.blue, bg: C.blueBg },
                    ri: { x: 286, y: 128, w: 62, h: 26, l: "[]", st: C.blue, bg: C.blueBg },
                    a:  { x: 66,  y: 196, w: 66, h: 28, l: "[1, 2]", st: C.green, bg: C.greenBg },
                    b:  { x: 154, y: 196, w: 58, h: 28, l: "[1]", st: C.green, bg: C.greenBg },
                    c:  { x: 242, y: 196, w: 58, h: 28, l: "[2]", st: C.green, bg: C.greenBg },
                    d:  { x: 330, y: 196, w: 58, h: 28, l: "[]", st: C.green, bg: C.greenBg },
                };
                [["r","l","pick 1",C.amber,-24],["r","ri","skip 1",C.purple,24],["l","a","pick 2",C.amber,-18],["l","b","skip 2",C.purple,18],["ri","c","pick 2",C.amber,-18],["ri","d","skip 2",C.purple,18]].forEach(([p,q,el,col,dx]) => {
                    s += `<line x1="${A[p].x}" y1="${A[p].y+13}" x2="${A[q].x}" y2="${A[q].y-13}" stroke="${col}" stroke-width="1.5"/>`;
                    s += txt((A[p].x+A[q].x)/2 + dx, (A[p].y+A[q].y)/2 + 2, el, col, 9);
                });
                Object.values(A).forEach((n) => {
                    s += box(n.x - n.w/2, n.y - n.h/2, n.w, n.h, n.st, n.bg, 7, 1.5);
                    s += txt(n.x, n.y + 4, n.l, C.text, 10);
                });

                s += panel(400, 12, 306, 242, "MODEL B: START-INDEX (ALL NODES!)", C.green, C.greenSoft);
                const B = {
                    r:  { x: 553, y: 66,  w: 62, h: 28, l: "[]" },
                    l:  { x: 486, y: 128, w: 62, h: 28, l: "[1]" },
                    ri: { x: 620, y: 128, w: 62, h: 28, l: "[2]" },
                    ll: { x: 486, y: 190, w: 72, h: 28, l: "[1, 2]" },
                };
                [["r","l"],["r","ri"],["l","ll"]].forEach(([p,q]) => {
                    s += `<line x1="${B[p].x}" y1="${B[p].y+14}" x2="${B[q].x}" y2="${B[q].y-14}" stroke="${C.green}" stroke-width="1.8"/>`;
                });
                Object.values(B).forEach((n) => {
                    s += box(n.x - n.w/2, n.y - n.h/2, n.w, n.h, C.green, C.greenBg, 7, 1.6);
                    s += txt(n.x, n.y + 4, n.l, C.text, 10.5);
                });
                s += pill(416, 218, 274, 24, "Only 4 nodes total vs 7 in Model A!", C.amber, C.amberBg, 10);
                return svgWrap(W, H, s);
            },
        },

        /* 22. Combination Variants Matrix */
        "d22-combination-variants": {
            title: "Combination & Target-Sum Variants — Next Index, Duplicate Guard & Pruning",
            render() {
                const W = 720, H = 204;
                let s = "";
                const headers = [
                    { x: 14,  w: 198, t: "PROBLEM VARIANT" },
                    { x: 220, w: 86,  t: "NEXT IDX" },
                    { x: 314, w: 178, t: "DUPLICATE GUARD?" },
                    { x: 500, w: 206, t: "EARLY PRUNE" },
                ];
                headers.forEach((h) => {
                    s += box(h.x, 12, h.w, 28, C.slate, C.bg, 6, 1.2);
                    s += txt(h.x + h.w / 2, 30, h.t, C.amber, 9.5);
                });
                const rows = [
                    { y: 48,  st: C.blue,   v: "1. Choose k from 1..n", idx: "j + 1", dup: "No", prune: "j <= n - (k - len) + 1" },
                    { y: 98,  st: C.green,  v: "2. Unlimited target sum", idx: "j", dup: "No (distinct)", prune: "sort + break if val > rem" },
                    { y: 148, st: C.purple, v: "3. Single-use target sum", idx: "j + 1", dup: "Yes (sort + j > start)", prune: "sort + break if val > rem" },
                ];
                rows.forEach((r) => {
                    s += box(14, r.y, 198, 40, r.st, C.bg, 7, 1.5);
                    s += txt(24, r.y + 24, r.v, C.text, 10.2, "start");
                    s += box(220, r.y, 86, 40, r.st, C.blueSoft, 7, 1.4);
                    s += txt(263, r.y + 24, r.idx, r.st, 11);
                    s += box(314, r.y, 178, 40, r.st, C.bg, 7, 1.4);
                    s += txt(403, r.y + 24, r.dup, C.sub, 10);
                    s += box(500, r.y, 206, 40, r.st, C.bg, 7, 1.4);
                    s += txt(603, r.y + 24, r.prune, C.green, 9.8);
                });
                return svgWrap(W, H, s);
            },
        },

        /* 23. Permutations Decision Tree */
        "d23-permutations-slots": {
            title: "Permutations Decision Tree — 3 × 2 × 1 = 3! = 6 Leaves",
            render() {
                const W = 720, H = 264;
                let s = "";
                const lvls = [
                    { y: 34,  lbl: "Slot 0 (3 choices)" },
                    { y: 92,  lbl: "Slot 1 (2 choices)" },
                    { y: 152, lbl: "Slot 2 (1 choice)" },
                    { y: 210, lbl: "Leaves (3! = 6)" },
                ];
                lvls.forEach((lv) => s += txt(16, lv.y + 4, lv.lbl, C.muted, 9.5, "start"));

                const root = [426, 34];
                const l1 = [[246, 92, "[1]"], [426, 92, "[2]"], [606, 92, "[3]"]];
                const l2 = [
                    [200, 152, "[1,2]", 0], [292, 152, "[1,3]", 0],
                    [380, 152, "[2,1]", 1], [472, 152, "[2,3]", 1],
                    [560, 152, "[3,1]", 2], [652, 152, "[3,2]", 2],
                ];
                const l3 = ["[1,2,3]", "[1,3,2]", "[2,1,3]", "[2,3,1]", "[3,1,2]", "[3,2,1]"];

                l1.forEach(([x, y]) => s += `<line x1="${root[0]}" y1="${root[1]+13}" x2="${x}" y2="${y-13}" stroke="${C.blue}" stroke-width="1.6"/>`);
                l2.forEach(([x, y, , pi]) => s += `<line x1="${l1[pi][0]}" y1="${l1[pi][1]+13}" x2="${x}" y2="${y-13}" stroke="${C.amber}" stroke-width="1.5"/>`);
                l2.forEach(([x, y], i) => s += `<line x1="${x}" y1="${y+13}" x2="${x}" y2="196" stroke="${C.green}" stroke-width="1.5"/>`);

                s += box(root[0] - 32, root[1] - 13, 64, 26, C.slate, C.bg, 7, 1.5) + txt(root[0], root[1] + 4, "[ ]", C.text, 10.5);
                l1.forEach(([x, y, t]) => { s += box(x - 28, y - 13, 56, 26, C.blue, C.blueBg, 7, 1.5) + txt(x, y + 4, t, C.text, 10.5); });
                l2.forEach(([x, y, t]) => { s += box(x - 32, y - 13, 64, 26, C.amber, C.amberBg, 7, 1.5) + txt(x, y + 4, t, C.text, 10); });
                l2.forEach(([x], i) => { s += box(x - 35, 197, 70, 26, C.green, C.greenBg, 7, 1.6) + txt(x, 214, l3[i], C.text, 10); });

                s += pill(170, 232, 520, 24, "Branching factor shrinks N → N-1 → … → 1  ⇒  N! leaves total!", C.purple, C.purpleSoft, 10.2);
                return svgWrap(W, H, s);
            },
        },

        /* 24. Palindrome Partitioning Tree */
        "d24-palindrome-partition": {
            title: 'Palindrome Partitioning Tree on "aab" (With Early Pruning)',
            render() {
                const W = 720, H = 260;
                let s = defsArrows();
                const ns = {
                    r:   { x: 360, y: 32,  w: 136, h: 30, l: 'start = 0 ("aab")', st: C.slate, bg: C.bg },
                    a:   { x: 168, y: 102, w: 126, h: 34, l: "start = 1", sub: 'cut "a" (pal!)', st: C.blue, bg: C.blueBg },
                    aa:  { x: 422, y: 102, w: 126, h: 34, l: "start = 2", sub: 'cut "aa" (pal!)', st: C.blue, bg: C.blueBg },
                    aab: { x: 616, y: 102, w: 144, h: 34, l: 'cut "aab"', sub: "NOT pal → PRUNE!", st: C.red, bg: C.redSoft, dash: "4 3" },
                    a_a: { x: 98,  y: 174, w: 126, h: 34, l: "start = 2", sub: 'cut "a" (pal!)', st: C.blue, bg: C.blueBg },
                    a_ab:{ x: 256, y: 174, w: 142, h: 34, l: 'cut "ab"', sub: "NOT pal → PRUNE!", st: C.red, bg: C.redSoft, dash: "4 3" },
                    ans1:{ x: 98,  y: 234, w: 146, h: 32, l: '["a", "a", "b"]', sub: 'cut "b" → VALID!', st: C.green, bg: C.greenBg },
                    ans2:{ x: 422, y: 174, w: 146, h: 34, l: '["aa", "b"]', sub: 'cut "b" → VALID!', st: C.green, bg: C.greenBg },
                };
                [["r","a",C.blue],["r","aa",C.blue],["r","aab",C.red],["a","a_a",C.blue],["a","a_ab",C.red],["a_a","ans1",C.green],["aa","ans2",C.green]].forEach(([p,q,col]) => {
                    const A = ns[p], B = ns[q];
                    s += `<line x1="${A.x}" y1="${A.y+A.h/2}" x2="${B.x}" y2="${B.y-B.h/2}" stroke="${col}" stroke-width="1.7" ${col===C.red?'stroke-dasharray="4 3"':""}/>`;
                });
                Object.values(ns).forEach((n) => {
                    s += box(n.x - n.w/2, n.y - n.h/2, n.w, n.h, n.st, n.bg, 8, 1.6, n.dash ? `stroke-dasharray="${n.dash}"` : "");
                    if (n.sub) {
                        s += txt(n.x, n.y - 2, n.l, C.text, 10.5);
                        s += txt(n.x, n.y + 11, n.sub, n.st, 9);
                    } else {
                        s += txt(n.x, n.y + 4, n.l, C.text, 10.8);
                    }
                });
                return svgWrap(W, H, s);
            },
        },

        /* 25. N-Queens Main vs Anti Diagonals */
        "d25-nqueens-diagonals": {
            title: "N-Queens O(1) Attack Checks — Main Diagonal (r - c) vs Anti-Diagonal (r + c)",
            render() {
                const W = 720, H = 258;
                let s = "";
                s += panel(16, 12, 330, 198, "MAIN DIAGONAL (r - c)", C.green, C.greenSoft);
                s += panel(374, 12, 330, 198, "ANTI-DIAGONAL (r + c)", C.purple, C.purpleSoft);

                const drawGrid = (ox, oy, fn, hlVal, hlCol, hlBg) => {
                    const cw = 64, ch = 34;
                    for (let r = 0; r < 4; r++) {
                        for (let c = 0; c < 4; c++) {
                            const v = fn(r, c);
                            const x = ox + c * (cw + 6);
                            const y = oy + r * (ch + 5);
                            const isHl = v === hlVal;
                            s += box(x, y, cw, ch, isHl ? hlCol : C.slate, isHl ? hlBg : C.bg, 6, isHl ? 1.8 : 1.1);
                            s += txt(x + cw / 2, y + 21, String(v), isHl ? hlCol : C.text, 12);
                        }
                    }
                };
                drawGrid(44, 50, (r, c) => r - c, 0, C.green, C.greenBg);
                drawGrid(402, 50, (r, c) => r + c, 3, C.purple, C.purpleBg);

                s += pill(16, 220, 688, 28, "Place Queen at (r, c) → add `c`, `r - c`, and `r + c` to 3 O(1) sets (and remove on Unchoose)!", C.amber, C.amberSoft, 10.5);
                return svgWrap(W, H, s);
            },
        },

        /* 26. Grid DFS Visited Rule */
        "d26-grid-visited-rule": {
            title: "Grid DFS Golden Rule — Permanent Mark vs Mark & Unmark (Backtracking)",
            render() {
                const W = 720, H = 212;
                let s = defsArrows();
                s += box(130, 12, 460, 42, C.amber, C.amberBg, 10, 1.8);
                s += txt(360, 38, 'Ask: "Can a DIFFERENT path legitimately reuse this cell?"', C.text, 11.2);

                s += arrow(250, 54, 180, 90, "green", C.green, 2);
                s += arrow(470, 54, 540, 90, "purple", C.purple, 2);
                s += txt(196, 74, "NO", C.green, 11);
                s += txt(524, 74, "YES", C.purple, 11);

                s += panel(16, 94, 330, 104, "MARK PERMANENTLY → O(R × C)", C.green, C.greenSoft);
                s += txt(181, 146, "Number of Islands • Flood Fill", C.text, 10.8);
                s += txt(181, 168, "Max Area of Island • Connected Components", C.sub, 10);
                s += txt(181, 188, "Each cell visited at most ONCE!", C.green, 10);

                s += panel(374, 94, 330, 104, "MARK & UNMARK → BACKTRACKING", C.purple, C.purpleSoft);
                s += txt(539, 146, "Word Search • Rat in a Maze", C.text, 10.8);
                s += txt(539, 168, "Unique Paths III • All Simple Paths", C.sub, 10);
                s += txt(539, 188, "Restore cell on unwind for other paths!", C.purple, 10);
                return svgWrap(W, H, s);
            },
        },

        /* 27. Tree DP Bent Path vs Single Arm */
        "d27-tree-dp-bent-vs-arm": {
            title: "Tree Path Sum — Bent Path Through Node vs Single Arm Returned to Parent",
            render() {
                const W = 720, H = 200;
                let s = defsArrows();
                s += panel(14, 12, 236, 176, "AT NODE 10", C.blue, C.blueSoft);
                s += `<line x1="132" y1="84" x2="78" y2="144" stroke="${C.amber}" stroke-width="2.4"/>`;
                s += `<line x1="132" y1="84" x2="186" y2="144" stroke="${C.green}" stroke-width="2.4"/>`;
                // Upward return arrow
                s += arrow(132, 66, 132, 46, "green", C.green, 2);
                [[132, 84, "10", C.blue], [78, 144, "20", C.amber], [186, 144, "30", C.green]].forEach(([x, y, l, col]) => {
                    s += `<circle cx="${x}" cy="${y}" r="20" fill="${C.bg}" stroke="${col}" stroke-width="2"/>`;
                    s += txt(x, y + 4, l, C.text, 12);
                });

                s += box(266, 18, 440, 76, C.amber, C.amberSoft, 9, 1.6);
                s += txt(282, 42, "1. BENT PATH THROUGH 10 (UPDATE GLOBAL BEST!)", C.amber, 10.8, "start");
                s += txt(282, 66, "20 + 10 + 30 = 60", C.text, 13, "start");
                s += txt(444, 66, "← uses BOTH arms, cannot extend upward", C.sub, 9.8, "start");

                s += box(266, 108, 440, 76, C.green, C.greenSoft, 9, 1.6);
                s += txt(282, 132, "2. VALUE RETURNED TO PARENT OF 10 (ONE ARM ONLY!)", C.green, 10.8, "start");
                s += txt(282, 156, "10 + max(20, 30) = 40", C.text, 13, "start");
                s += txt(476, 156, "← parent can attach to 1 arm!", C.sub, 9.8, "start");
                return svgWrap(W, H, s);
            },
        },

        /* 28. Diamond DAG vs Directed Cycle */
        "d28-dag-vs-cycle": {
            title: "3-Color Graph DFS — Diamond DAG (No Cycle) vs True Directed Cycle",
            render() {
                const W = 720, H = 224;
                let s = defsArrows();
                s += panel(14, 12, 336, 200, "DIAMOND DAG (NO CYCLE)", C.green, C.greenSoft);
                s += arrow(82, 108, 146, 72, "blue", C.blue, 1.8);
                s += arrow(82, 114, 146, 146, "blue", C.blue, 1.8);
                s += arrow(186, 72, 260, 106, "green", C.green, 1.8);
                s += arrow(186, 146, 260, 116, "green", C.green, 1.8);
                [[64,110,"A",C.blue],[166,70,"B",C.green],[166,150,"C",C.amber],[280,110,"D",C.green]].forEach(([x,y,l,col]) => {
                    s += `<circle cx="${x}" cy="${y}" r="18" fill="${C.bg}" stroke="${col}" stroke-width="1.8"/>`;
                    s += txt(x, y + 4, l, C.text, 12);
                });
                s += pill(28, 176, 308, 26, "C sees D: state[D] == 2 (DONE) → SAFE!", C.green, C.greenBg, 10);

                s += panel(370, 12, 336, 200, "TRUE DIRECTED CYCLE", C.red, C.redSoft);
                s += arrow(446, 98, 514, 98, "blue", C.blue, 1.8);
                s += arrow(556, 98, 624, 98, "amber", C.amber, 1.8);
                s += `<path d="M 642 118 C 642 156, 536 156, 536 120" fill="none" stroke="${C.red}" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#arr-red)"/>`;
                s += txt(589, 158, "BACK-EDGE!", C.red, 9.5);
                [[428,98,"A",C.blue],[536,98,"B",C.red],[642,98,"C",C.amber]].forEach(([x,y,l,col]) => {
                    s += `<circle cx="${x}" cy="${y}" r="18" fill="${C.bg}" stroke="${col}" stroke-width="1.8"/>`;
                    s += txt(x, y + 4, l, C.text, 12);
                });
                s += pill(384, 176, 308, 26, "C sees B: state[B] == 1 (ON STACK) → CYCLE!", C.red, C.redBg, 10);
                return svgWrap(W, H, s);
            },
        },

        /* 29. Counting Inversions in O(1) */
        "d29-count-inversions": {
            title: "Counting Inversions in O(1) During Merge Step",
            render() {
                const W = 720, H = 222;
                let s = defsArrows();
                s += panel(14, 12, 330, 118, "LEFT (SORTED)", C.blue, C.blueSoft);
                ["2", "5", "8"].forEach((v, i) => {
                    s += box(54 + i * 86, 52, 72, 38, C.blue, C.blueBg, 7, 1.6);
                    s += txt(90 + i * 86, 75, v, C.text, 13);
                });
                s += txt(90, 112, "▲ i = 0 (all 3 >= 2!)", C.amber, 10);

                s += panel(376, 12, 330, 118, "RIGHT (SORTED)", C.purple, C.purpleSoft);
                ["1", "6"].forEach((v, i) => {
                    s += box(450 + i * 96, 52, 72, 38, i === 0 ? C.green : C.purple, i === 0 ? C.greenBg : C.bg, 7, 1.6);
                    s += txt(486 + i * 96, 75, v, C.text, 13);
                });
                s += txt(486, 112, "▲ j = 0 (1 < 2!)", C.green, 10);

                s += box(14, 144, 692, 66, C.green, C.greenSoft, 9, 1.6);
                s += txt(360, 168, "Since right[0] = 1 < left[0] = 2 → 1 is smaller than 2, 5, AND 8!", C.text, 11);
                s += txt(360, 192, "Inversions added in O(1):  len(left) - i = 3 - 0 = 3 pairs → (2,1), (5,1), (8,1)", C.green, 10.8);
                return svgWrap(W, H, s);
            },
        },

        /* 30. Recursive Descent Grammar */
        "d30-recursive-descent-grammar": {
            title: "Recursive Descent Parser — Grammar Rules to Mutual Recursion",
            render() {
                const W = 720, H = 228;
                let s = defsArrows();
                const rows = [
                    { y: 18,  g: "expr   → term ( ('+' | '-') term )*", fn: "parse_expr()", call: "calls parse_term()", st: C.blue },
                    { y: 88,  g: "term   → factor ( ('*' | '/') factor )*", fn: "parse_term()", call: "calls parse_factor()", st: C.amber },
                    { y: 158, g: "factor → NUMBER | '(' expr ')'", fn: "parse_factor()", call: "calls parse_expr() on '('!", st: C.purple },
                ];
                rows.forEach((r, i) => {
                    s += box(16, r.y, 336, 50, r.st, C.bg, 8, 1.5);
                    s += txt(30, r.y + 30, r.g, C.text, 10.5, "start");
                    s += arrow(354, r.y + 25, 394, r.y + 25, r.st === C.blue ? "blue" : r.st === C.amber ? "amber" : "purple", r.st, 1.8);
                    s += box(400, r.y, 260, 50, r.st, C.blueSoft, 8, 1.6);
                    s += txt(530, r.y + 21, r.fn, r.st, 11);
                    s += txt(530, r.y + 39, r.call, C.sub, 9.8);
                    if (i < 2) s += arrow(530, r.y + 50, 530, rows[i + 1].y - 2, "slate", C.slate, 1.5);
                });
                // Mutual recursion feedback arc
                s += `<path d="M 662 183 C 706 183, 706 43, 664 43" fill="none" stroke="${C.purple}" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#arr-purple)"/>`;
                s += txt(694, 118, "'('", C.purple, 11);
                return svgWrap(W, H, s);
            },
        },

        /* 31. Structural Recursion flatten_json */
        "d31-flatten-json-dispatch": {
            title: "Structural Recursion Type-Dispatch — flatten_json(value)",
            render() {
                const W = 720, H = 204;
                let s = defsArrows();
                s += box(246, 14, 228, 38, C.slate, C.bg, 9, 1.7);
                s += txt(360, 38, "flatten_json(value, path)", C.text, 11.5);

                s += arrow(300, 52, 126, 94, "blue", C.blue, 1.8);
                s += arrow(360, 52, 360, 94, "purple", C.purple, 1.8);
                s += arrow(420, 52, 594, 94, "green", C.green, 1.8);

                const cols = [
                    { x: 14,  st: C.blue,   bg: C.blueSoft,   t: "dict (object)", l1: "for k, v in value.items():", l2: 'recurse(v, f"{path}.{k}")' },
                    { x: 248, st: C.purple, bg: C.purpleSoft, t: "list (array)",  l1: "for idx, v in enumerate():", l2: 'recurse(v, f"{path}[{idx}]")' },
                    { x: 482, st: C.green,  bg: C.greenBg,    t: "primitive (BASE CASE)", l1: "int / str / bool / None", l2: "emit (path, value)!" },
                ];
                cols.forEach((c) => {
                    s += panel(c.x, 96, 224, 94, c.t, c.st, c.bg);
                    s += txt(c.x + 112, 150, c.l1, C.text, 9.8);
                    s += txt(c.x + 112, 172, c.l2, c.st, 10);
                });
                return svgWrap(W, H, s);
            },
        },

        /* 32. Master Theorem 3 Cases */
        "d32-master-theorem-cases": {
            title: "Master Theorem — Compare Root Exponent d vs Leaf Exponent log_b(a)",
            render() {
                const W = 720, H = 196;
                let s = "";
                const cases = [
                    { x: 14,  st: C.amber, bg: C.amberSoft, title: "CASE 1: d < log_b(a)", sub: "LEAVES WIN", big: "O( n^(log_b a) )", ex1: "Karatsuba: 3T(n/2)+O(n)", ex2: "→ O(n^1.585)" },
                    { x: 248, st: C.blue,  bg: C.blueSoft,  title: "CASE 2: d == log_b(a)", sub: "TIE AT EVERY LEVEL!", big: "O( n^d · log n )", ex1: "MergeSort: 2T(n/2)+O(n)", ex2: "→ O(n log n)" },
                    { x: 482, st: C.green, bg: C.greenSoft, title: "CASE 3: d > log_b(a)", sub: "ROOT WINS", big: "O( n^d )", ex1: "QuickSelect: T(n/2)+O(n)", ex2: "→ O(n)" },
                ];
                cases.forEach((c) => {
                    s += panel(c.x, 12, 224, 172, c.title, c.st, c.bg);
                    s += txt(c.x + 112, 60, c.sub, c.st, 10);
                    s += box(c.x + 18, 72, 188, 34, c.st, C.bg, 7, 1.5);
                    s += txt(c.x + 112, 93, c.big, C.text, 11.5);
                    s += txt(c.x + 112, 134, c.ex1, C.sub, 9.6);
                    s += txt(c.x + 112, 154, c.ex2, c.st, 10.5);
                });
                return svgWrap(W, H, s);
            },
        },

        /* 33. Pure Recursion Tree vs Memoized DAG */
        "d33-pure-tree-vs-memo-dag": {
            title: "Pure Recursion Tree (Exponential) vs Memoized DAG (Each State Solved ONCE!)",
            render() {
                const W = 720, H = 252;
                let s = defsArrows();
                s += panel(14, 12, 336, 228, "PURE RECURSION TREE (EXPONENTIAL)", C.red, C.redSoft);
                const L = {
                    f4: [182, 64], f3: [120, 114], f2r: [252, 114],
                    f2l: [78, 164], f1m: [160, 164], f1r: [224, 164], f0r: [284, 164],
                    f1b: [52, 214], f0b: [106, 214],
                };
                [["f4","f3"],["f4","f2r"],["f3","f2l"],["f3","f1m"],["f2l","f1b"],["f2l","f0b"],["f2r","f1r"],["f2r","f0r"]].forEach(([a,b]) => {
                    s += `<line x1="${L[a][0]}" y1="${L[a][1]+12}" x2="${L[b][0]}" y2="${L[b][1]-12}" stroke="${C.slate}" stroke-width="1.4"/>`;
                });
                Object.entries(L).forEach(([k, [x, y]]) => {
                    const isDup = k === "f2r" || k === "f2l";
                    s += box(x - 24, y - 12, 48, 24, isDup ? C.amber : C.blue, isDup ? C.amberBg : C.bg, 6, 1.5);
                    s += txt(x, y + 4, `f(${k[1]})`, C.text, 9.8);
                });
                s += txt(296, 98, "DUP!", C.amber, 9.5);

                s += panel(370, 12, 336, 228, "MEMOIZED DAG (O(N) STATES!)", C.green, C.greenSoft);
                const R = { f4: [538, 64], f3: [470, 114], f2: [538, 164], f1: [470, 214], f0: [604, 214] };
                s += arrow(R.f4[0]-12, R.f4[1]+12, R.f3[0]+8, R.f3[1]-12, "blue", C.blue, 1.7);
                s += arrow(R.f4[0]+14, R.f4[1]+12, R.f2[0]+14, R.f2[1]-14, "purple", C.purple, 1.9, "4 3");
                s += arrow(R.f3[0]+8, R.f3[1]+12, R.f2[0]-10, R.f2[1]-12, "blue", C.blue, 1.7);
                s += arrow(R.f3[0], R.f3[1]+12, R.f1[0], R.f1[1]-14, "purple", C.purple, 1.7, "4 3");
                s += arrow(R.f2[0]-10, R.f2[1]+12, R.f1[0]+10, R.f1[1]-12, "green", C.green, 1.7);
                s += arrow(R.f2[0]+10, R.f2[1]+12, R.f0[0]-10, R.f0[1]-12, "green", C.green, 1.7);
                Object.entries(R).forEach(([k, [x, y]]) => {
                    const isBase = k === "f1" || k === "f0";
                    s += box(x - 26, y - 12, 52, 24, isBase ? C.green : C.blue, isBase ? C.greenBg : C.blueBg, 6, 1.6);
                    s += txt(x, y + 4, `f(${k[1]})`, C.text, 10.5);
                });
                s += txt(628, 120, "cached hit", C.purple, 9.8);
                s += txt(628, 134, "= O(1)!", C.purple, 9.8);
                return svgWrap(W, H, s);
            },
        },

        /* 34. LCS Bloated vs Minimal State */
        "d34-lcs-bloated-vs-minimal": {
            title: "2D DP State Design (LCS) — Bloated History vs Minimal Suffix State",
            render() {
                const W = 720, H = 190;
                let s = "";
                s += pill(14, 12, 692, 30, "Problem: Given two strings s1 (len M) and s2 (len N), find Longest Common Subsequence length", C.blue, C.blueSoft, 10.5);

                s += panel(14, 54, 336, 122, "BLOATED STATE (AVOID!)", C.red, C.redSoft);
                s += box(28, 94, 308, 30, C.red, C.bg, 6, 1.5);
                s += txt(182, 113, "dfs(i, j, matched_so_far)", C.red, 11);
                s += txt(182, 144, "O(M · N · min(M, N)) states!", C.amber, 10.5);
                s += txt(182, 163, "matched_so_far is redundant history!", C.sub, 9.8);

                s += panel(370, 54, 336, 122, "MINIMAL STATE (OPTIMAL!)", C.green, C.greenSoft);
                s += box(384, 94, 308, 30, C.green, C.greenBg, 6, 1.6);
                s += txt(538, 113, "dfs(i, j)", C.green, 11.5);
                s += txt(538, 144, "ONLY O(M · N) states!", C.green, 10.8);
                s += txt(538, 163, "Returns LCS length of s1[i:] and s2[j:]", C.sub, 9.8);
                return svgWrap(W, H, s);
            },
        },

        /* 35. Knapsack vs Interval Split */
        "d35-knapsack-vs-interval": {
            title: "2D DP Families — Knapsack (Index + Budget) vs Interval Split ([l..r])",
            render() {
                const W = 720, H = 204;
                let s = "";
                s += panel(14, 12, 336, 180, "1. KNAPSACK (INDEX + BUDGET)", C.blue, C.blueSoft);
                s += box(28, 52, 308, 28, C.blue, C.blueBg, 6, 1.5) + txt(182, 70, "dfs(i, cap):", C.text, 11);
                s += box(28, 88, 308, 28, C.purple, C.bg, 6, 1.3) + txt(182, 106, "skip = dfs(i + 1, cap)", C.sub, 10.2);
                s += box(28, 122, 308, 28, C.amber, C.bg, 6, 1.3) + txt(182, 140, "take = val[i] + dfs(i + 1, cap - wt[i])", C.sub, 10.2);
                s += pill(28, 156, 308, 26, "return max(skip, take)", C.green, C.greenBg, 10.5);

                s += panel(370, 12, 336, 180, "2. INTERVAL SPLIT (SUBRANGE [l..r])", C.purple, C.purpleSoft);
                s += box(384, 52, 308, 28, C.purple, C.purpleBg, 6, 1.5) + txt(538, 70, "dfs(l, r):", C.text, 11);
                s += box(384, 88, 308, 28, C.amber, C.bg, 6, 1.3) + txt(538, 106, "for k in range(l, r):  # try every split", C.sub, 10);
                s += box(384, 122, 308, 28, C.blue, C.bg, 6, 1.3) + txt(538, 140, "cost = dfs(l,k) + dfs(k+1,r) + merge", C.sub, 10);
                s += pill(384, 156, 308, 26, "return min(cost)", C.green, C.greenBg, 10.5);
                return svgWrap(W, H, s);
            },
        },

        /* 36. Minimax Zero-Sum Stones */
        "d36-minimax-stones": {
            title: "Zero-Sum Minimax Tree — Stones [1, 5, 2] (Score Differential)",
            render() {
                const W = 720, H = 236;
                let s = defsArrows();
                s += node(360, 38, 250, 42, "diff(0, 2) on [1, 5, 2]", "max(-2, -2) = -2", C.blue, C.blueBg, C.amber);
                s += arrow(290, 59, 186, 106, "amber", C.amber, 1.8);
                s += arrow(430, 59, 534, 106, "purple", C.purple, 1.8);
                s += txt(202, 82, "take left (1)", C.amber, 10);
                s += txt(518, 82, "take right (2)", C.purple, 10);

                s += box(22, 108, 324, 70, C.amber, C.amberSoft, 9, 1.6);
                s += txt(184, 130, "1 - diff(1, 2)  on [5, 2]", C.text, 11);
                s += txt(184, 150, "Opponent plays optimally → gets 5 - 2 = 3", C.sub, 9.8);
                s += txt(184, 168, "Net score: 1 - 3 = -2", C.red, 10.8);

                s += box(374, 108, 324, 70, C.purple, C.purpleSoft, 9, 1.6);
                s += txt(536, 130, "2 - diff(0, 1)  on [1, 5]", C.text, 11);
                s += txt(536, 150, "Opponent plays optimally → gets 5 - 1 = 4", C.sub, 9.8);
                s += txt(536, 168, "Net score: 2 - 4 = -2", C.red, 10.8);

                s += pill(22, 192, 676, 30, "diff(0, 2) = -2  ⇒  Player 1 loses by 2 even with optimal play!", C.red, C.redBg, 10.8);
                return svgWrap(W, H, s);
            },
        },

        /* 37. Top-Down Memo -> Bottom-Up DP Table */
        "d37-topdown-vs-bottomup-dp": {
            title: "Edit Distance — 1-to-1 Translation: Top-Down Memoization → Bottom-Up DP Table",
            render() {
                const W = 720, H = 250;
                let s = defsArrows();
                s += panel(14, 12, 320, 226, "TOP-DOWN MEMOIZED RECURSION", C.blue, C.blueSoft);
                s += panel(386, 12, 320, 226, "BOTTOM-UP DP TABLE", C.green, C.greenSoft);
                s += arrow(338, 126, 382, 126, "amber", C.amber, 2.4);

                const L = [
                    "dfs(i, j):",
                    "  if i == m: return n - j  (base)",
                    "  if j == n: return m - i  (base)",
                    "  if a[i] == b[j]:",
                    "    return dfs(i + 1, j + 1)",
                    "  return 1 + min(",
                    "    dfs(i+1, j), dfs(i, j+1),",
                    "    dfs(i+1, j+1) )",
                ];
                const R = [
                    "for i in range(m-1, -1, -1):",
                    "  for j in range(n-1, -1, -1):",
                    "    if a[i] == b[j]:",
                    "      dp[i][j] = dp[i+1][j+1]",
                    "    else:",
                    "      dp[i][j] = 1 + min(",
                    "        dp[i+1][j], dp[i][j+1],",
                    "        dp[i+1][j+1] )",
                ];
                s += box(26, 48, 296, 178, C.slate, C.bg, 8, 1.3);
                s += box(398, 48, 296, 178, C.slate, C.bg, 8, 1.3);
                L.forEach((line, i) => s += txt(36, 70 + i * 20, line, i === 0 ? C.blue : i >= 5 ? C.amber : C.text, 10, "start"));
                R.forEach((line, i) => s += txt(408, 70 + i * 20, line, i <= 1 ? C.green : i >= 5 ? C.amber : C.text, 10, "start"));
                return svgWrap(W, H, s);
            },
        },

        /* 38. Regular Recursion vs TCO Tail Recursion */
        "d38-regular-vs-tco-stack": {
            title: "Regular Recursion O(N) Stack vs TCO Tail Recursion O(1) Frame Reuse",
            render() {
                const W = 720, H = 232;
                let s = "";
                s += panel(14, 12, 336, 208, "REGULAR: return n * f(n - 1)", C.amber, C.amberSoft);
                const frames = [
                    { y: 50,  t: "f(1)  →  1", st: C.green, bg: C.greenBg },
                    { y: 94,  t: "f(2): waiting for 2 * ?", st: C.amber, bg: C.bg },
                    { y: 138, t: "f(3): waiting for 3 * ?", st: C.amber, bg: C.bg },
                ];
                frames.forEach((f) => {
                    s += box(36, f.y, 292, 34, f.st, f.bg, 7, 1.5);
                    s += txt(182, f.y + 21, f.t, C.text, 11);
                });
                s += pill(36, 182, 292, 26, "Stack grows to N frames → O(N) Space", C.red, C.redSoft, 10);

                s += panel(370, 12, 336, 208, "TCO TAIL: return f(n - 1, acc * n)", C.green, C.greenSoft);
                s += box(392, 62, 292, 92, C.green, C.greenBg, 9, 1.8);
                s += txt(538, 86, "ONE FRAME REUSED IN PLACE", C.green, 10.5);
                s += txt(538, 112, "(n=3, acc=1) → (2, 3)", C.text, 11.2);
                s += txt(538, 134, "→ (1, 6) → returns 6!", C.text, 11.2);
                s += pill(392, 182, 292, 26, "Stack depth stays strictly O(1)!", C.green, C.greenBg, 10.5);
                return svgWrap(W, H, s);
            },
        },

        /* 39. Direct Recursion vs Trampoline */
        "d39-direct-vs-trampoline": {
            title: "Direct Recursion (50,000 Frames → CRASH!) vs Trampoline (Depth = 2 Forever!)",
            render() {
                const W = 720, H = 228;
                let s = defsArrows();
                s += panel(14, 12, 692, 74, "DIRECT RECURSION (STACK GROWS TO 50,000 → CRASH!)", C.red, C.redSoft);
                const dBoxes = [
                    { x: 28,  w: 112, t: "f(50000)" },
                    { x: 168, w: 112, t: "f(49999)" },
                    { x: 308, w: 112, t: "f(49998)" },
                    { x: 448, w: 72,  t: "…" },
                    { x: 548, w: 142, t: "RecursionError!", red: true },
                ];
                dBoxes.forEach((b, i) => {
                    s += box(b.x, 48, b.w, 28, C.red, b.red ? C.redBg : C.bg, 6, 1.5);
                    s += txt(b.x + b.w / 2, 66, b.t, b.red ? C.red : C.text, 10.5);
                    if (i < dBoxes.length - 1) s += arrow(b.x + b.w + 2, 62, dBoxes[i + 1].x - 3, 62, "red", C.red, 1.6);
                });

                s += panel(14, 100, 692, 116, "TRAMPOLINE LOOP (STACK DEPTH STAYS = 2 FOREVER!)", C.green, C.greenSoft);
                s += node(152, 162, 210, 44, "trampoline() while loop", "depth = 1 (never grows)", C.green, C.greenBg, C.green);
                s += node(442, 162, 206, 44, "thunk() single step", "depth = 2 → returns next thunk", C.blue, C.blueBg, C.blue);
                s += `<path d="M 258 150 C 296 134, 306 134, 338 150" fill="none" stroke="${C.amber}" stroke-width="1.8" marker-end="url(#arr-amber)"/>`;
                s += txt(298, 134, "call", C.amber, 9.5);
                s += `<path d="M 338 176 C 306 192, 296 192, 258 176" fill="none" stroke="${C.green}" stroke-width="1.8" marker-end="url(#arr-green)"/>`;
                s += txt(298, 202, "pop + next thunk", C.green, 9.5);
                s += node(626, 162, 126, 44, "50,000× safe!", "returns final val", C.purple, C.purpleBg, C.purple);
                s += arrow(546, 162, 560, 162, "purple", C.purple, 1.8);
                return svgWrap(W, H, s);
            },
        },

        /* 40. Universal Explicit Stack Push Orders */
        "d40-explicit-stack-orders": {
            title: "Universal Explicit Stack — Push in REVERSE of Desired Execution Order",
            render() {
                const W = 720, H = 204;
                let s = "";
                const rows = [
                    { y: 14,  name: "PRE-ORDER",  want: "Node → L → R",  st: C.amber,  pushes: [["(R, F)", C.blue], ["(L, F)", C.blue], ["(Node, T)", C.green]] },
                    { y: 76,  name: "IN-ORDER",   want: "L → Node → R",  st: C.green,  pushes: [["(R, F)", C.blue], ["(Node, T)", C.green], ["(L, F)", C.blue]] },
                    { y: 138, name: "POST-ORDER", want: "L → R → Node",  st: C.purple, pushes: [["(Node, T)", C.green], ["(R, F)", C.blue], ["(L, F)", C.blue]] },
                ];
                rows.forEach((r) => {
                    s += box(14, r.y, 212, 50, r.st, C.bg, 8, 1.6);
                    s += txt(120, r.y + 21, r.name, r.st, 11);
                    s += txt(120, r.y + 39, `Goal: ${r.want}`, C.sub, 10);

                    s += box(238, r.y, 468, 50, C.slate, C.blueSoft, 8, 1.3);
                    s += txt(252, r.y + 29, "Push order:", C.muted, 9.8, "start");
                    r.pushes.forEach(([lbl, col], i) => {
                        const bx = 336 + i * 116;
                        s += box(bx, r.y + 10, 102, 30, col, col === C.green ? C.greenBg : C.bg, 6, 1.5);
                        s += txt(bx + 51, r.y + 29, lbl, C.text, 10.5);
                    });
                    s += txt(696, r.y + 29, "← TOP", C.amber, 9.2, "end");
                });
                return svgWrap(W, H, s);
            },
        },

        /* 41. Runtime Stack Limits Comparison */
        "d41-runtime-stack-limits": {
            title: "Default Call Stack Limits Across 4 Production Runtimes",
            render() {
                const W = 720, H = 224;
                let s = "";
                const rows = [
                    { y: 14,  rt: "1. Python (CPython)", barW: 36,  st: C.red,    limit: "1,000 frames (soft)", detail: "sys.getrecursionlimit(); hard C-stack crash if raised too high!" },
                    { y: 66,  rt: "2. JVM / Java",       barW: 112, st: C.amber,  limit: "~5K–10K frames", detail: "Default -Xss512k..1m → throws StackOverflowError" },
                    { y: 118, rt: "3. Node.js / V8",     barW: 146, st: C.blue,   limit: "~8K–13K frames", detail: "~1 MB stack → RangeError: Maximum call stack size exceeded" },
                    { y: 170, rt: "4. C / C++ / Rust",   barW: 260, st: C.green,  limit: "~100K+ frames", detail: "OS stack (~8 MB Linux, 1 MB Win) → SIGSEGV if exceeded" },
                ];
                rows.forEach((r) => {
                    s += box(14, r.y, 692, 42, r.st, C.bg, 8, 1.4);
                    s += txt(26, r.y + 17, r.rt, r.st, 10.5, "start");
                    s += txt(26, r.y + 34, r.detail, C.sub, 9.2, "start");
                    // Visual scale bar on right
                    s += box(430, r.y + 11, 262, 20, C.slate, "rgba(255,255,255,0.03)", 5, 1);
                    s += box(430, r.y + 11, r.barW, 20, r.st, r.st === C.red ? C.redBg : r.st === C.amber ? C.amberBg : r.st === C.blue ? C.blueBg : C.greenBg, 5, 1.4);
                    s += txt(686, r.y + 25, r.limit, C.text, 9.5, "end");
                });
                return svgWrap(W, H, s);
            },
        },

        /* 42. FOLD vs UNFOLD Duality */
        "d42-fold-vs-unfold": {
            title: "Functional Recursion Duality — FOLD (Catamorphism) vs UNFOLD (Anamorphism)",
            render() {
                const W = 720, H = 180;
                let s = defsArrows();
                // FOLD row
                s += box(14, 16, 692, 68, C.blue, C.blueSoft, 9, 1.6);
                s += txt(28, 36, "FOLD (CATAMORPHISM) — Structure → Single Value", C.blue, 10.5, "start");
                s += box(28, 46, 150, 28, C.blue, C.bg, 6, 1.5) + txt(103, 64, "[1, 2, 3, 4]", C.text, 11);
                s += arrow(182, 60, 380, 60, "green", C.green, 2);
                s += box(226, 48, 116, 24, C.amber, C.amberBg, 6, 1.3) + txt(284, 64, "combine (+)", C.amber, 10);
                s += box(386, 46, 92, 28, C.green, C.greenBg, 6, 1.6) + txt(432, 64, "10", C.text, 12);
                s += txt(594, 64, "Collapses data down", C.sub, 10);

                // UNFOLD row
                s += box(14, 98, 692, 68, C.purple, C.purpleSoft, 9, 1.6);
                s += txt(28, 118, "UNFOLD (ANAMORPHISM) — Single Seed → Structure", C.purple, 10.5, "start");
                s += box(28, 128, 92, 28, C.amber, C.amberBg, 6, 1.6) + txt(74, 146, "4", C.text, 12);
                s += arrow(124, 142, 326, 142, "purple", C.purple, 2);
                s += box(172, 130, 108, 24, C.amber, C.amberBg, 6, 1.3) + txt(226, 146, "step (n - 1)", C.amber, 10);
                s += box(332, 128, 150, 28, C.purple, C.bg, 6, 1.5) + txt(407, 146, "[4, 3, 2, 1]", C.text, 11);
                s += txt(594, 146, "Expands seed outward", C.sub, 10);
                return svgWrap(W, H, s);
            },
        },

        /* 43. Visual Compass — 1-Second Diagram Picker */
        "d43-visual-compass": {
            title: "Visual Compass — 1-Second Diagram Picker",
            render() {
                const W = 720, H = 266;
                let s = defsArrows();
                const rows = [
                    { y: 14,  n: "1", clue: "Single sequence shrinking?", lens: "Call Stack Boxes / Two Bookmarks", st: C.amber },
                    { y: 64,  n: "2", clue: "Linked list or binary tree?", lens: "Box Reduction (Top-Down vs Bottom-Up)", st: C.purple },
                    { y: 114, n: "3", clue: "Splitting array into disjoint halves?", lens: "Split-and-Merge Diamond (Master Theorem)", st: C.blue },
                    { y: 164, n: "4", clue: '"Generate all…" / "Can we place…"?', lens: "Decision Tree (Edges = Choices, Undo on Pop)", st: C.green },
                    { y: 214, n: "5", clue: '"Count ways" / "Min or Max cost"?', lens: "Recursion Tree → Circle Duplicates → Memo DAG!", st: C.red },
                ];
                rows.forEach((r) => {
                    const colName = r.st === C.amber ? "amber" : r.st === C.purple ? "purple" : r.st === C.blue ? "blue" : r.st === C.green ? "green" : "red";
                    s += box(14, r.y, 312, 40, r.st, C.bg, 8, 1.5);
                    s += txt(28, r.y + 24, `${r.n}. ${r.clue}`, C.text, 10.4, "start");
                    s += arrow(328, r.y + 20, 360, r.y + 20, colName, r.st, 1.8);
                    s += box(366, r.y, 340, 40, r.st, C.blueSoft, 8, 1.6);
                    s += txt(380, r.y + 24, r.lens, r.st, 10.4, "start");
                });
                return svgWrap(W, H, s);
            },
        },
    };

    const hydrateCourseDiagrams = () => {
        document.querySelectorAll(".cs-diagram[data-cs-diagram]").forEach((el) => {
            const spec = DIAGRAMS[el.dataset.csDiagram];
            if (!spec || !spec.render) return;
            const stageHTML = spec.render();
            if (!stageHTML) return;
            el.innerHTML =
                `<div class="cs-diagram-title">${esc(spec.title)}</div>` +
                `<div class="cs-diagram-stage">${stageHTML}</div>`;
        });
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", hydrateCourseDiagrams);
    } else {
        hydrateCourseDiagrams();
    }
})();
