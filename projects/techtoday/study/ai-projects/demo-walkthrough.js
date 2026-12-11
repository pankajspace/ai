/* ==========================================================================
   TechToday — Interactive Animated AI Demo Walkthrough Engine
   Renders Simulated Demo UI + Live Architecture Pipeline + Explanatory Steps
   ========================================================================== */

(() => {
    const esc = (s) =>
        String(s ?? "").replace(/[&<>"]/g, (c) => (
            { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]
        ));

    const PY_KW = new Set(
        ("False None True and as assert async await break class continue def del elif else except " +
            "finally for from global if import in is lambda nonlocal not or pass raise return try " +
            "while with yield match case self cls").split(" ")
    );

    const highlightPython = (code) => {
        const src = String(code || "").trim();
        const re = /(#[^\n]*)|([rbfuRBFU]{0,2}"""[\s\S]*?"""|[rbfuRBFU]{0,2}'''[\s\S]*?'''|[rbfuRBFU]{0,2}"(?:\\.|[^"\\\n])*"|[rbfuRBFU]{0,2}'(?:\\.|[^'\\\n])*')|(\b\d+(?:\.\d+)?\b)|(@[A-Za-z_]\w*|\b[A-Za-z_]\w*\b)/g;
        let out = "";
        let last = 0;
        let prevWord = "";
        let m;
        while ((m = re.exec(src)) !== null) {
            out += esc(src.slice(last, m.index));
            last = m.index + m[0].length;
            const [, com, str, num, word] = m;
            if (com !== undefined) {
                out += `<span class="tok-com">${esc(com)}</span>`;
            } else if (str !== undefined) {
                out += `<span class="tok-str">${esc(str)}</span>`;
            } else if (num !== undefined) {
                out += `<span class="tok-num">${esc(num)}</span>`;
            } else if (word !== undefined) {
                const nextChar = src.slice(last).match(/^\s*\(/);
                let cls = "";
                if (word.startsWith("@")) cls = "tok-fn";
                else if (PY_KW.has(word)) cls = "tok-kw";
                else if (prevWord === "def" || prevWord === "class" || nextChar) cls = "tok-fn";
                out += cls ? `<span class="${cls}">${esc(word)}</span>` : esc(word);
                prevWord = word;
                continue;
            }
            prevWord = "";
        }
        return out + esc(src.slice(last));
    };

    const highlightPayload = (text) => {
        const src = String(text || "").trim();
        const re = /(#[^\n]*|\/\/[^\n]*)|("(?:\\.|[^"\\\n])*")(\s*:)?|(\b(?:true|false|null|None|True|False|POST|GET|HTTP)\b)|(\b\d+(?:\.\d+)?\b)/g;
        let out = "";
        let last = 0;
        let m;
        while ((m = re.exec(src)) !== null) {
            out += esc(src.slice(last, m.index));
            last = m.index + m[0].length;
            const [, com, str, colon, kw, num] = m;
            if (com !== undefined) {
                out += `<span class="tok-com">${esc(com)}</span>`;
            } else if (str !== undefined) {
                if (colon !== undefined) {
                    out += `<span class="tok-key">${esc(str)}</span>${esc(colon)}`;
                } else {
                    out += `<span class="tok-str">${esc(str)}</span>`;
                }
            } else if (kw !== undefined) {
                out += `<span class="tok-kw">${esc(kw)}</span>`;
            } else if (num !== undefined) {
                out += `<span class="tok-num">${esc(num)}</span>`;
            }
        }
        return out + esc(src.slice(last));
    };

    const copyToClipboard = async (text) => {
        if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(text);
            return;
        }
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
    };

    const initProjectWalkthrough = () => {
        const cfg = window.PROJECT_WALKTHROUGH;
        const root = document.getElementById("dw-app");
        if (!cfg || !root) return;

        const demos = cfg.demos || [];
        const controllers = new Map();

        // Build top-level shell
        let navTabsHTML = "";
        if (demos.length > 1) {
            navTabsHTML = `
                <nav class="dw-demo-nav" aria-label="Demo selector">
                    <span class="dw-demo-nav-label">Demos (${demos.length}):</span>
                    <button type="button" class="dw-demo-tab is-active" data-filter="all">Show All (${demos.length})</button>
                    ${demos
                        .map(
                            (d) =>
                                `<button type="button" class="dw-demo-tab" data-filter="${esc(d.id)}">${esc(d.number)} &middot; ${esc(d.title)}</button>`
                        )
                        .join("")}
                </nav>
            `;
        }

        const docBtnHTML = cfg.docLink
            ? `<a class="dw-doc-btn" href="${esc(cfg.docLink.href)}">${esc(cfg.docLink.label)} &rarr;</a>`
            : "";

        root.innerHTML = `
            <header class="dw-site-header">
                <div class="dw-container dw-site-nav">
                    <a href="../../../index.html" class="dw-brand">
                        <span class="dw-brand-logo" aria-hidden="true"></span>
                        <span>TechToday</span>
                    </a>
                    <div class="dw-nav-links">
                        <a href="../ai-projects.html" class="dw-back-link">&larr; AI Demos</a>
                    </div>
                </div>
            </header>

            <main class="dw-container">
                <section class="dw-hero">
                    <div class="dw-hero-left">
                        <div class="dw-hero-icon" aria-hidden="true">${cfg.icon || "✨"}</div>
                        <div>
                            <div class="dw-hero-badges">
                                <span class="dw-pill dw-pill-cyan">&#9654; Animated Demo Walkthrough</span>
                                <span class="dw-pill dw-pill-emerald">${demos.length} ${demos.length === 1 ? "Interactive App" : "Interactive Demos"}</span>
                            </div>
                            <h1 class="dw-hero-title">${esc(cfg.title)}</h1>
                            <p class="dw-hero-tagline">${esc(cfg.tagline)}</p>
                        </div>
                    </div>
                    <div class="dw-hero-actions">
                        ${docBtnHTML}
                    </div>
                </section>

                ${navTabsHTML}

                <div class="dw-demos-stack" id="dw-demos-stack"></div>
            </main>

            <footer class="dw-footer">
                <div class="dw-container">
                    TechToday &middot; ${esc(cfg.title)} &middot; Interactive Step-by-Step Demo &amp; Architecture Walkthrough
                </div>
            </footer>
        `;

        const stackEl = document.getElementById("dw-demos-stack");

        demos.forEach((demo) => {
            const card = document.createElement("article");
            card.className = "dw-card";
            card.id = `demo-${demo.id}`;
            stackEl.appendChild(card);

            let scenarioIdx = 0;
            let stepIdx = 0;
            let timer = null;
            let speedMs = 2400;

            const stopTimer = () => {
                if (timer) {
                    clearInterval(timer);
                    timer = null;
                }
            };

            const explainerHTML = demo.explainerHref
                ? `<a class="dw-explainer-link" href="${esc(demo.explainerHref)}" title="Open full deep-dive &amp; code flow">&#x24D8; Deep-Dive &amp; Code Flow &rarr;</a>`
                : "";

            card.innerHTML = `
                <div class="dw-card-head">
                    <div>
                        <div class="dw-card-title-row">
                            <span class="dw-card-num">DEMO ${esc(demo.number)}</span>
                            <h2 class="dw-card-title">${esc(demo.title)}</h2>
                        </div>
                        <p class="dw-card-concept">${esc(demo.concept)}</p>
                    </div>
                    ${explainerHTML}
                </div>

                <div class="dw-controls-bar">
                    <div class="dw-controls-top">
                        <div class="dw-scenarios" data-role="scenarios"></div>
                        <div class="dw-transport">
                            <button type="button" class="dw-btn dw-btn-play" data-action="play">&#9654; Play Demo</button>
                            <button type="button" class="dw-btn" data-action="prev" title="Previous step">&#9664; Prev</button>
                            <button type="button" class="dw-btn" data-action="next" title="Next step">Next &#9654;</button>
                            <button type="button" class="dw-btn" data-action="reset" title="Reset to Step 1">&#8634; Reset</button>
                            <select class="dw-speed-select" data-role="speed" aria-label="Playback speed">
                                <option value="3300">0.7&times; Slow</option>
                                <option value="2300" selected>1&times; Normal</option>
                                <option value="1400">1.5&times; Fast</option>
                            </select>
                            <span class="dw-step-counter" data-role="counter">Step 1 / 1</span>
                        </div>
                    </div>
                    <div class="dw-timeline" data-role="timeline"></div>
                </div>

                <div class="dw-stage-grid">
                    <div class="dw-sim-pane">
                        <div class="dw-pane-header">
                            <span class="dw-pane-label">
                                <span class="dw-window-dots" aria-hidden="true"><span></span><span></span><span></span></span>
                                <span>Simulated Demo UI</span>
                            </span>
                            <span class="dw-endpoint-tag">${esc(demo.endpoint || "Interactive App")}</span>
                        </div>
                        <div class="dw-sim-window" data-role="sim-window">
                            <div data-role="sim-fields"></div>
                            <div class="dw-sim-chips" data-role="sim-chips"></div>
                            <button type="button" class="dw-sim-action-btn" data-action="sim-run"></button>
                            <div class="dw-field-group">
                                <span class="dw-field-label">Demo Output</span>
                                <div class="dw-sim-output" data-role="sim-output"></div>
                            </div>
                        </div>
                    </div>

                    <div class="dw-pipe-pane">
                        <div class="dw-pane-header">
                            <span class="dw-pane-label">&#9889; Live Execution Pipeline</span>
                            <span class="dw-pill dw-pill-purple" data-role="active-layer">Ready</span>
                        </div>
                        <div class="dw-pipeline-track" data-role="pipeline"></div>
                        <div class="dw-inspector">
                            <div class="dw-inspector-head">
                                <span class="dw-inspector-title">&#128225; Live Step Payload &amp; Internal State</span>
                                <span class="dw-inspector-meta" data-role="inspector-meta"></span>
                            </div>
                            <div class="dw-inspector-narrative" data-role="inspector-narrative"></div>
                            <pre class="dw-inspector-code" data-role="inspector-code"></pre>
                        </div>
                    </div>
                </div>

                <div class="dw-steps-section">
                    <div class="dw-section-heading">
                        <h3 class="dw-section-title">How It Works &mdash; Explanatory Steps</h3>
                        <span class="dw-section-hint">Click any step below to inspect that exact stage in the UI &amp; pipeline</span>
                    </div>
                    <ol class="dw-steps-list" data-role="steps-list"></ol>
                </div>

                <details class="dw-code-drawer">
                    <summary class="dw-code-summary">
                        <span>&#128187; View Core Python Implementation &amp; Engineering Takeaways (${esc(demo.codeFile || "Python Backend")})</span>
                        <span class="dw-code-chevron">&#9660;</span>
                    </summary>
                    <div class="dw-code-body">
                        <div class="dw-code-block-wrap">
                            <div class="dw-code-topbar">
                                <span>${esc(demo.codeFile || "app.py")}</span>
                                <button type="button" class="dw-copy-btn" data-action="copy-code">Copy</button>
                            </div>
                            <pre class="dw-code-pre"><code>${highlightPython(demo.code || "")}</code></pre>
                        </div>
                        <div class="dw-takeaways-box">
                            <div>
                                <h4 class="dw-takeaways-title">Key Architecture Takeaways</h4>
                                <ol class="dw-takeaways-list">
                                    ${(demo.takeaways || []).map((t) => `<li>${t}</li>`).join("")}
                                </ol>
                            </div>
                            ${
                                demo.explainerHref
                                    ? `<a class="dw-explainer-link" style="align-self:flex-start;" href="${esc(demo.explainerHref)}">&#x24D8; Open Full Line-by-Line Explainer &amp; Mermaid Flow &rarr;</a>`
                                    : ""
                            }
                        </div>
                    </div>
                </details>
            `;

            const scenariosEl = card.querySelector('[data-role="scenarios"]');
            const timelineEl = card.querySelector('[data-role="timeline"]');
            const counterEl = card.querySelector('[data-role="counter"]');
            const playBtn = card.querySelector('[data-action="play"]');
            const prevBtn = card.querySelector('[data-action="prev"]');
            const nextBtn = card.querySelector('[data-action="next"]');
            const speedSel = card.querySelector('[data-role="speed"]');
            const simWindow = card.querySelector('[data-role="sim-window"]');
            const simFields = card.querySelector('[data-role="sim-fields"]');
            const simChips = card.querySelector('[data-role="sim-chips"]');
            const simRunBtn = card.querySelector('[data-action="sim-run"]');
            const simOutput = card.querySelector('[data-role="sim-output"]');
            const pipelineEl = card.querySelector('[data-role="pipeline"]');
            const activeLayerEl = card.querySelector('[data-role="active-layer"]');
            const inspectorMeta = card.querySelector('[data-role="inspector-meta"]');
            const inspectorNarrative = card.querySelector('[data-role="inspector-narrative"]');
            const inspectorCode = card.querySelector('[data-role="inspector-code"]');
            const stepsListEl = card.querySelector('[data-role="steps-list"]');

            const render = () => {
                const scenarios = demo.scenarios || [];
                const sc = scenarios[scenarioIdx] || scenarios[0];
                if (!sc) return;
                const steps = sc.steps || [];
                if (stepIdx >= steps.length) stepIdx = steps.length - 1;
                if (stepIdx < 0) stepIdx = 0;
                const step = steps[stepIdx] || {};

                // 1. Scenarios bar & simulated preset chips
                scenariosEl.innerHTML =
                    `<span class="dw-scenario-label">Preset Scenario:</span>` +
                    scenarios
                        .map(
                            (s, idx) =>
                                `<button type="button" class="dw-scenario-btn ${idx === scenarioIdx ? "is-active" : ""}" data-sc="${idx}">${esc(s.label)}</button>`
                        )
                        .join("");

                simChips.innerHTML =
                    scenarios.length > 1
                        ? `<span class="dw-sim-chip-label">Quick pick:</span>` +
                          scenarios
                              .map(
                                  (s, idx) =>
                                      `<button type="button" class="dw-sim-chip ${idx === scenarioIdx ? "is-active" : ""}" data-sc="${idx}">${esc(s.chipLabel || s.label)}</button>`
                              )
                              .join("")
                        : "";

                // 2. Transport controls & timeline
                counterEl.textContent = `Step ${stepIdx + 1} / ${steps.length}`;
                prevBtn.disabled = stepIdx === 0;
                nextBtn.disabled = stepIdx >= steps.length - 1;

                if (timer) {
                    playBtn.classList.add("is-playing");
                    playBtn.innerHTML = `&#10074;&#10074; Pause`;
                } else {
                    playBtn.classList.remove("is-playing");
                    playBtn.innerHTML =
                        stepIdx >= steps.length - 1
                            ? `&#8634; Replay Demo`
                            : `&#9654; Play Demo`;
                }

                timelineEl.innerHTML = steps
                    .map((st, idx) => {
                        const cls =
                            idx === stepIdx
                                ? "is-active"
                                : idx < stepIdx
                                  ? "is-done"
                                  : "";
                        return `<button type="button" class="dw-timeline-seg ${cls}" data-step="${idx}" title="Step ${idx + 1}: ${esc(st.title)}" aria-label="Go to step ${idx + 1}"></button>`;
                    })
                    .join("");

                // 3. Simulated UI Window
                const uiState =
                    step.uiState ||
                    (stepIdx === 0
                        ? "input"
                        : stepIdx === steps.length - 1
                          ? "complete"
                          : "processing");
                simWindow.className = `dw-sim-window state-${uiState}`;

                // Render fields & optional grid rows
                let fieldsHTML = "";
                if (sc.options && sc.options.length) {
                    fieldsHTML += `<div class="dw-field-row" style="margin-bottom:0.55rem;">${sc.options
                        .map(
                            (opt) => `
                        <div class="dw-field-group">
                            <span class="dw-field-label">${esc(opt.label)}</span>
                            <div class="dw-sim-input">${esc(opt.value)}</div>
                        </div>`
                        )
                        .join("")}</div>`;
                }
                (sc.fields || []).forEach((f, fIdx) => {
                    const val =
                        step.fieldOverrides && step.fieldOverrides[fIdx] !== undefined
                            ? step.fieldOverrides[fIdx]
                            : f.value;
                    fieldsHTML += `
                        <div class="dw-field-group" style="margin-bottom:0.45rem;">
                            <span class="dw-field-label">${esc(f.label)}</span>
                            <div class="dw-sim-input">${esc(val)}</div>
                        </div>
                    `;
                });
                simFields.innerHTML = fieldsHTML;

                if (uiState === "submitting" || uiState === "processing") {
                    simRunBtn.className = "dw-sim-action-btn is-busy";
                    simRunBtn.innerHTML = `<span class="dw-spinner"></span><span>${esc(step.buttonText || demo.busyLabel || "Running pipeline…")}</span>`;
                } else if (uiState === "complete") {
                    simRunBtn.className = "dw-sim-action-btn is-done";
                    simRunBtn.innerHTML = `<span>&#10003;</span><span>${esc(demo.actionLabel || "Run Demo")} (Replay)</span>`;
                } else {
                    simRunBtn.className = "dw-sim-action-btn";
                    simRunBtn.innerHTML = `<span>&#9654;</span><span>${esc(demo.actionLabel || "Run Demo")}</span>`;
                }

                if (uiState === "complete") {
                    simOutput.className = "dw-sim-output is-ready";
                    let outHTML = "";
                    const metrics = step.metrics || sc.metrics;
                    if (metrics && metrics.length) {
                        outHTML += `<div class="dw-sim-metrics">${metrics
                            .map(
                                (m) => `
                            <div class="dw-sim-metric">
                                <div class="dw-sim-metric-k">${esc(m.k)}</div>
                                <div class="dw-sim-metric-v">${esc(m.v)}</div>
                            </div>`
                            )
                            .join("")}</div>`;
                    }
                    outHTML += `<div>${esc(step.output || sc.output || "")}</div>`;
                    simOutput.innerHTML = outHTML;
                } else if (step.partialOutput) {
                    simOutput.className = "dw-sim-output";
                    simOutput.textContent = step.partialOutput;
                } else if (uiState === "submitting" || uiState === "processing") {
                    simOutput.className = "dw-sim-output is-waiting";
                    simOutput.innerHTML = `<span class="dw-spinner"></span><span>${esc(step.statusText || `Step ${stepIdx + 1}: ${step.title}…`)}</span>`;
                } else {
                    simOutput.className = "dw-sim-output is-waiting";
                    simOutput.innerHTML = `<span>Click <strong>&ldquo;${esc(demo.actionLabel || "Run Demo")}&rdquo;</strong> or <strong>&ldquo;&#9654; Play Demo&rdquo;</strong> above to watch the animated execution.</span>`;
                }

                // 4. Pipeline Track & Live Wire Inspector
                const nodes = demo.nodes || [];
                const states = step.nodeStates || [];
                const subs = step.nodeSubs || {};
                pipelineEl.innerHTML = nodes
                    .map((n, idx) => {
                        const st = states[idx] || "idle";
                        const stateCls =
                            st === "active"
                                ? "is-active"
                                : st === "tool"
                                  ? "is-tool"
                                  : st === "warn"
                                    ? "is-warn"
                                    : st === "done"
                                      ? "is-done"
                                      : "";
                        const nextSt = states[idx + 1] || "idle";
                        const arrowCls =
                            st === "active" || st === "tool"
                                ? "is-active"
                                : st === "done" && nextSt !== "idle"
                                  ? "is-done"
                                  : "";
                        const arrowHTML =
                            idx < nodes.length - 1
                                ? `<span class="dw-arrow ${arrowCls}" aria-hidden="true">&rarr;</span>`
                                : "";
                        return `
                            <div class="dw-node-wrap">
                                <div class="dw-node ${stateCls}">
                                    <span class="dw-node-kind">${esc(n.kind)}</span>
                                    <span class="dw-node-name">${esc(n.name)}</span>
                                    <span class="dw-node-sub">${esc(subs[idx] || n.sub || "")}</span>
                                </div>
                                ${arrowHTML}
                            </div>
                        `;
                    })
                    .join("");

                activeLayerEl.textContent = step.layer || "Pipeline";
                inspectorMeta.textContent = step.meta || `Step ${stepIdx + 1} of ${steps.length}`;
                inspectorNarrative.innerHTML = step.narrative || esc(step.desc || "");
                inspectorCode.innerHTML = highlightPayload(step.payload || "");

                // 5. Numbered Explanatory Steps Grid
                stepsListEl.innerHTML = steps
                    .map((st, idx) => {
                        const cls =
                            idx === stepIdx
                                ? "is-active"
                                : idx < stepIdx
                                  ? "is-done"
                                  : "";
                        return `
                            <li class="dw-step-item ${cls}" data-step="${idx}" tabindex="0" role="button" aria-label="Step ${idx + 1}: ${esc(st.title)}">
                                <div class="dw-step-top">
                                    <div class="dw-step-title-wrap">
                                        <span class="dw-step-num">${idx + 1}</span>
                                        <span class="dw-step-name">${esc(st.title)}</span>
                                    </div>
                                    <span class="dw-step-layer">${esc(st.layer || "Step")}</span>
                                </div>
                                <p class="dw-step-desc">${st.desc || ""}</p>
                            </li>
                        `;
                    })
                    .join("");
            };

            const startPlay = () => {
                const sc = (demo.scenarios || [])[scenarioIdx];
                if (!sc) return;
                const total = (sc.steps || []).length;
                // Pause all sibling animations so only one runs at a time
                controllers.forEach((ctrl, id) => {
                    if (id !== demo.id) ctrl.pause();
                });
                if (stepIdx >= total - 1) {
                    stepIdx = 0;
                } else if (stepIdx === 0) {
                    // Advance immediately to step 1 after a crisp visual beat if user clicked Run
                    stepIdx = 1 < total ? 1 : 0;
                }
                render();
                stopTimer();
                timer = setInterval(() => {
                    const curSc = (demo.scenarios || [])[scenarioIdx];
                    const len = (curSc?.steps || []).length;
                    if (stepIdx < len - 1) {
                        stepIdx += 1;
                        render();
                    } else {
                        stopTimer();
                        render();
                    }
                }, speedMs);
                render();
            };

            const pausePlay = () => {
                stopTimer();
                render();
            };

            controllers.set(demo.id, { pause: pausePlay });

            card.addEventListener("click", async (e) => {
                const scBtn = e.target.closest("[data-sc]");
                if (scBtn) {
                    stopTimer();
                    scenarioIdx = parseInt(scBtn.dataset.sc, 10) || 0;
                    stepIdx = 0;
                    render();
                    return;
                }

                const stepBtn = e.target.closest("[data-step]");
                if (stepBtn) {
                    stopTimer();
                    stepIdx = parseInt(stepBtn.dataset.step, 10) || 0;
                    render();
                    return;
                }

                const actEl = e.target.closest("[data-action]");
                if (!actEl) return;
                const act = actEl.dataset.action;

                if (act === "play" || act === "sim-run") {
                    if (timer) {
                        pausePlay();
                    } else {
                        startPlay();
                    }
                } else if (act === "prev") {
                    stopTimer();
                    if (stepIdx > 0) stepIdx -= 1;
                    render();
                } else if (act === "next") {
                    stopTimer();
                    const sc = (demo.scenarios || [])[scenarioIdx];
                    if (sc && stepIdx < sc.steps.length - 1) stepIdx += 1;
                    render();
                } else if (act === "reset") {
                    stopTimer();
                    stepIdx = 0;
                    render();
                } else if (act === "copy-code") {
                    try {
                        await copyToClipboard((demo.code || "").trim());
                        actEl.textContent = "Copied!";
                    } catch (_) {
                        actEl.textContent = "Failed";
                    }
                    setTimeout(() => {
                        actEl.textContent = "Copy";
                    }, 1400);
                }
            });

            card.addEventListener("keydown", (e) => {
                if (e.key !== "Enter" && e.key !== " ") return;
                const stepItem = e.target.closest(".dw-step-item[data-step]");
                if (!stepItem) return;
                e.preventDefault();
                stopTimer();
                stepIdx = parseInt(stepItem.dataset.step, 10) || 0;
                render();
            });

            speedSel.addEventListener("change", () => {
                speedMs = parseInt(speedSel.value, 10) || 2300;
                if (timer) {
                    stopTimer();
                    timer = setInterval(() => {
                        const curSc = (demo.scenarios || [])[scenarioIdx];
                        const len = (curSc?.steps || []).length;
                        if (stepIdx < len - 1) {
                            stepIdx += 1;
                            render();
                        } else {
                            stopTimer();
                            render();
                        }
                    }, speedMs);
                }
            });

            render();
        });

        // Demo filter tabs
        const navEl = root.querySelector(".dw-demo-nav");
        if (navEl) {
            navEl.addEventListener("click", (e) => {
                const tab = e.target.closest(".dw-demo-tab[data-filter]");
                if (!tab) return;
                const filter = tab.dataset.filter;
                navEl.querySelectorAll(".dw-demo-tab").forEach((b) => b.classList.toggle("is-active", b === tab));
                controllers.forEach((ctrl) => ctrl.pause());
                stackEl.querySelectorAll(".dw-card").forEach((c) => {
                    const match = filter === "all" || c.id === `demo-${filter}`;
                    c.classList.toggle("is-hidden", !match);
                });
            });
        }
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initProjectWalkthrough);
    } else {
        initProjectWalkthrough();
    }
})();
