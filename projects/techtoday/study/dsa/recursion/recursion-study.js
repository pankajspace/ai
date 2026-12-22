/* ==========================================================================
   TechToday - Recursion study guide
   Page chrome, syntax highlighting, language tabs and the animation engine.
   ========================================================================== */

/* ------------------------------------------------------------------ chrome */

const progress = document.querySelector(".progress");
const backToTop = document.querySelector(".back-to-top");
const toc = document.querySelector(".table-of-contents");
const article = document.querySelector("article.study");
const main = document.querySelector("main");
const desktopMenu = window.matchMedia("(min-width: 961px)");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const setupTopicMenu = () => {
    let nav = document.querySelector(".topic-menu");
    let panel, list;
    if (nav) {
        panel = nav.querySelector(".topic-menu-panel");
        list = nav.querySelector(".table-of-contents");
    } else {
        if (!toc || !article || !main) return null;

        nav = document.createElement("nav");
        nav.className = "topic-menu";
        nav.setAttribute("aria-label", "Topics");

        panel = document.createElement("details");
        panel.className = "topic-menu-panel";

        const summary = document.createElement("summary");
        summary.textContent = "Topics";

        list = toc.cloneNode(true);
        panel.append(summary, list);
        nav.append(panel);
        main.classList.add("study-layout");
        main.prepend(nav);
    }
    if (!panel || !list) return nav;

    const links = [...list.querySelectorAll("a:not(.toc-unit-link)")];
    const sections = links
        .map((link) => {
            const href = link.getAttribute("href") || "";
            if (!href.startsWith("#")) return null;
            const id = decodeURIComponent(href.slice(1));
            return { link, heading: document.getElementById(id) };
        })
        .filter((item) => item && item.heading);

    const syncPanel = () => {
        panel.open = desktopMenu.matches;
    };

    const setActive = () => {
        const marker = 96;
        let current = sections[0];
        for (const item of sections) {
            if (item.heading.getBoundingClientRect().top <= marker) current = item;
        }
        links.forEach((link) => link.classList.toggle("is-active", link === current?.link));
    };

    list.addEventListener("click", (event) => {
        if (!desktopMenu.matches && event.target.closest("a")) panel.open = false;
    });

    desktopMenu.addEventListener("change", syncPanel);
    window.addEventListener("scroll", setActive, { passive: true });
    syncPanel();
    setActive();
    return nav;
};

setupTopicMenu();

const copyText = async (text) => {
    if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return;
    }
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.append(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    textarea.remove();
    if (!copied) throw new Error("Copy failed");
};

document.querySelectorAll("table").forEach((table) => {
    const wrapper = document.createElement("div");
    wrapper.className = "table-wrap";
    table.before(wrapper);
    wrapper.append(table);
});

const updateScroll = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progress.style.width = `${Math.min(percentage, 100)}%`;
    backToTop.classList.toggle("visible", window.scrollY > 600);
};

window.addEventListener("scroll", updateScroll, { passive: true });
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
updateScroll();

/* ------------------------------------------------------------ highlighting */

const esc = (s) =>
    String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));

const PY_KW = new Set(
    ("False None True and as assert async await break class continue def del elif else except " +
        "finally for from global if import in is lambda nonlocal not or pass raise return try " +
        "while with yield match case self cls").split(" ")
);
const PY_BUILTIN = new Set(
    ("abs all any bin bool chr dict divmod enumerate filter float format frozenset getattr hash " +
        "hex id input int isinstance issubclass iter len list map max min next object ord pow print " +
        "range repr reversed round set setattr slice sorted str sum super tuple type zip " +
        "deque defaultdict Counter dataclass field Enum Optional List Dict Any Literal " +
        "Protocol ABC abstractmethod property staticmethod classmethod Callable Iterator Iterable " +
        "Generic TypeVar Self Final ClassVar functools partial wraps lru_cache cache singledispatch " +
        "copy deepcopy weakref contextmanager itertools threading uuid " +
        "pytest asyncio json os time math random logging").split(" ")
);
const JS_KW = new Set(
    ("await break case catch class const continue debugger default delete do else export extends " +
        "finally for function if import in instanceof let new of return static super switch this " +
        "throw try typeof var void while yield async get set null undefined true false").split(" ")
);
const JS_BUILTIN = new Set(
    ("Array Object Map Set WeakMap WeakSet WeakRef Math JSON Number String Boolean Symbol Promise " +
        "Infinity NaN globalThis console parseInt parseFloat isNaN isFinite BigInt Proxy Reflect Date " +
        "RegExp Error TypeError RangeError SyntaxError ReferenceError AggregateError Int32Array " +
        "Uint8Array ArrayBuffer structuredClone queueMicrotask require module exports process Buffer " +
        "setTimeout setInterval clearTimeout clearInterval setImmediate fetch AbortController URL " +
        "URLSearchParams Headers Response Request document window Intl localStorage").split(" ")
);
/* TypeScript = JavaScript plus the words that make interfaces and access modifiers visible. */
const TS_KW = new Set([
    ...JS_KW,
    ...("interface implements type enum abstract private protected public readonly declare namespace " +
        "keyof is as satisfies override infer asserts").split(" "),
]);
const TS_BUILTIN = new Set([
    ...JS_BUILTIN,
    ...("string number boolean void never unknown any object bigint symbol " +
        "Record Partial Readonly Required Pick Omit ReturnType Parameters Awaited " +
        "Iterable Iterator IterableIterator Generator PropertyKey ReadonlyArray").split(" "),
]);
const LANG_SPEC = {
    python: [PY_KW, PY_BUILTIN],
    javascript: [JS_KW, JS_BUILTIN],
    typescript: [TS_KW, TS_BUILTIN],
};

const buildTokenizer = (lang) => {
    const hashComment = lang === "python";
    const comment = hashComment ? "#[^\\n]*" : "\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/";
    /* Template literals may nest one level: `<tr>${cells.map((c) => `<td>${c}</td>`)}</tr>`. */
    const tplInner = "`(?:\\\\[\\s\\S]|[^`\\\\])*`";
    const tpl = "`(?:\\\\[\\s\\S]|\\$\\{(?:" + tplInner + "|\\{[^{}]*\\}|[^{}`])*\\}|[^`\\\\])*`";
    const strings =
        lang === "python"
            ? "[rbfu]{0,2}\"\"\"[\\s\\S]*?\"\"\"|[rbfu]{0,2}'''[\\s\\S]*?'''|[rbfu]{0,2}\"(?:\\\\.|[^\"\\\\])*\"|[rbfu]{0,2}'(?:\\\\.|[^'\\\\])*'"
            : tpl + "|\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\])*'";
    /* JS/TS regex literals, so quotes inside /[&<>"']/g don't open a string. "(?!)" never matches. */
    const regex = hashComment ? "(?!)" : "\\/(?![*/])(?:\\\\.|\\[(?:\\\\.|[^\\]\\\\\\n])*\\]|[^/\\\\\\n\\[])+\\/[dgimsuvy]*";
    return new RegExp(
        `(${comment})|(${strings})` +
        "|(\\b0[xXbBoO][0-9a-fA-F_]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b)" +
        "|(@?[A-Za-z_$][\\w$]*)" +
        "|([{}()\\[\\],;])" +
        `|(${regex})` +
        "|([+\\-*%=<>!&|^~?:.]+|\\/=?)",
        "g"
    );
};

const highlight = (code, lang) => {
    const [kw, builtin] = LANG_SPEC[lang] || LANG_SPEC.javascript;
    const re = buildTokenizer(lang);
    let out = "";
    let last = 0;
    let previous = "";
    /* True after a value (name, number, string, ")" or "]"), where "/" means division. */
    let afterValue = false;
    let match;

    while ((match = re.exec(code)) !== null) {
        if (match[6] !== undefined && afterValue) {
            re.lastIndex = match.index + 1;
            match = ["/", undefined, undefined, undefined, undefined, undefined, undefined, "/"];
            match.index = re.lastIndex - 1;
        }
        out += esc(code.slice(last, match.index));
        last = match.index + match[0].length;
        const [, com, str, num, word, pun, rx, op] = match;
        if (com === undefined) {
            afterValue = str !== undefined || num !== undefined || rx !== undefined ||
                (word !== undefined && (!kw.has(word) || /^(this|super|true|false|null|undefined)$/.test(word))) ||
                pun === ")" || pun === "]";
        }

        if (com !== undefined) {
            out += `<span class="tok-com">${esc(com)}</span>`;
        } else if (str !== undefined) {
            out += `<span class="tok-str">${esc(str)}</span>`;
        } else if (num !== undefined) {
            out += `<span class="tok-num">${esc(num)}</span>`;
        } else if (word !== undefined) {
            const after = code.slice(last).match(/^\s*\(/);
            let cls = "";
            if (word.startsWith("@")) cls = "tok-fn";
            else if (kw.has(word)) cls = "tok-kw";
            else if (previous === "def" || previous === "function") cls = "tok-fn";
            else if (previous === "class") cls = "tok-typ";
            else if (builtin.has(word)) cls = "tok-bui";
            else if (after) cls = "tok-fn";
            else if (/^[A-Z][A-Za-z0-9_]*$/.test(word)) cls = "tok-typ";
            out += cls ? `<span class="${cls}">${esc(word)}</span>` : esc(word);
            previous = word;
            continue;
        } else if (pun !== undefined) {
            out += `<span class="tok-pun">${esc(pun)}</span>`;
        } else if (rx !== undefined) {
            out += `<span class="tok-str">${esc(rx)}</span>`;
        } else if (op !== undefined) {
            out += `<span class="tok-op">${esc(op)}</span>`;
        }
        previous = "";
    }
    out += esc(code.slice(last));
    return out;
};

const dedent = (text) => {
    const lines = text.replace(/\t/g, "    ").replace(/^\n/, "").replace(/\s+$/, "").split("\n");
    const indents = lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length);
    const pad = indents.length ? Math.min(...indents) : 0;
    return lines.map((l) => l.slice(pad)).join("\n");
};

/* ------------------------------------------------------ mermaid diagrams */
/* A small offline renderer for the `flowchart` subset used by the .md files:
   nodes A[..] A(..) A{..} A((..)), edges --> --- -.-> ==> with |labels|,
   chains, and :::good / :::bad / :::hl node classes. Layered layout. */

const renderMermaid = (source, uid) => {
    const lines = source.split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("%%"));
    const header = (lines.shift() || "").match(/^(?:flowchart|graph)\s+(TD|TB|LR|RL|BT)?/i);
    const horizontal = header && /LR|RL/i.test(header[1] || "");
    const nodes = new Map();
    const edges = [];

    const NODE_RE = /^([A-Za-z_]\w*)\s*(\(\("[^"]*"\)\)|\(\([^)]*\)\)|\(\["[^"]*"\]\)|\(\[[^\]]*\]\)|\["[^"]*"\]|\[[^\]]*\]|\("[^"]*"\)|\([^)]*\)|\{"[^"]*"\}|\{[^}]*\})?(?::::(\w+))?/;
    const EDGE_RE = /^(-->|---|-\.->|-\.-|==>)(?:\|([^|]*)\|)?|^--\s*([^>]+?)\s*-->|^-\.\s*([^.]+?)\s*\.->/;

    const addNode = (token) => {
        const m = token.match(NODE_RE);
        if (!m) return null;
        const [, id, shapeText, cls] = m;
        let shape = "rect";
        let label = id;
        if (shapeText) {
            const pairs = [["((", "))", "circle"], ["([", "])", "round"], ["[", "]", "rect"], ["(", ")", "round"], ["{", "}", "diamond"]];
            const [open, close, kind] = pairs.find(([o, c]) => shapeText.startsWith(o) && shapeText.endsWith(c));
            shape = kind;
            label = shapeText.slice(open.length, -close.length).replace(/^"(.*)"$/, "$1");
        }
        const node = nodes.get(id) || { id, shape: "rect", label: id, cls: "", order: nodes.size };
        if (shapeText) {
            node.shape = shape;
            node.label = label;
        }
        if (cls) node.cls = cls;
        nodes.set(id, node);
        return { node, rest: token.slice(m[0].length) };
    };

    lines.forEach((line) => {
        if (/^(classDef|class|style|linkStyle|subgraph|end|direction)\b/.test(line)) return;
        let parsed = addNode(line);
        while (parsed) {
            let rest = parsed.rest.trim();
            const em = rest.match(EDGE_RE);
            if (!em) break;
            rest = rest.slice(em[0].length).trim();
            const op = em[1] || (em[4] !== undefined ? "-.->" : "-->");
            const label = (em[2] ?? em[3] ?? em[4] ?? "").trim().replace(/^"(.*)"$/, "$1");
            const arrow = op !== "---" && op !== "-.-";
            const dashed = op.startsWith("-.");
            const thick = op === "==>";
            const parts = rest.split(/\s*&\s*/);
            let nextParsed = null;
            for (const part of parts) {
                const next = addNode(part.trim());
                if (next) {
                    edges.push({
                        from: parsed.node.id,
                        to: next.node.id,
                        label,
                        arrow,
                        dashed,
                        thick,
                    });
                    nextParsed = next;
                }
            }
            parsed = parts.length === 1 ? nextParsed : null;
        }
    });

    const list = [...nodes.values()];
    if (!list.length) return "";

    // Rank = longest path over forward edges; edges into a node already on the DFS stack are back edges.
    const out = new Map(list.map((n) => [n.id, []]));
    const state = new Map();
    const dfs = (id) => {
        state.set(id, 1);
        edges.forEach((e) => {
            if (e.from !== id) return;
            if (state.get(e.to) === 1) e.back = true;
            else {
                out.get(id).push(e.to);
                if (!state.has(e.to)) dfs(e.to);
            }
        });
        state.set(id, 2);
    };
    list.forEach((n) => !state.has(n.id) && dfs(n.id));
    const rank = new Map(list.map((n) => [n.id, 0]));
    for (let pass = 0; pass < list.length; pass += 1) {
        let changed = false;
        edges.forEach((e) => {
            if (!e.back && rank.get(e.to) < rank.get(e.from) + 1) {
                rank.set(e.to, rank.get(e.from) + 1);
                changed = true;
            }
        });
        if (!changed) break;
    }

    // Measure labels (wrap at ~24 chars, honour <br>).
    list.forEach((n) => {
        const words = n.label.split(/<br\s*\/?>/i);
        const wrapped = [];
        words.forEach((chunk) => {
            let current = "";
            chunk.split(/\s+/).forEach((w) => {
                if ((current + " " + w).trim().length > 24 && current) {
                    wrapped.push(current);
                    current = w;
                } else current = `${current} ${w}`.trim();
            });
            wrapped.push(current);
        });
        n.lines = wrapped;
        const textW = Math.max(...wrapped.map((l) => l.length)) * 7.2 + 26;
        const textH = wrapped.length * 16 + 16;
        if (n.shape === "diamond") {
            n.w = textW * 1.35;
            n.h = textH * 1.55;
        } else if (n.shape === "circle") {
            n.w = n.h = Math.max(textW, textH) * 0.95;
        } else {
            n.w = textW;
            n.h = textH;
        }
    });

    const layers = [];
    list.forEach((n) => {
        const r = rank.get(n.id);
        (layers[r] = layers[r] || []).push(n);
    });
    for (let sweep = 0; sweep < 2; sweep += 1) {
        layers.forEach((layer, r) => {
            if (!r) return;
            const posOf = new Map(layers[r - 1].map((n, i) => [n.id, i]));
            layer.forEach((n) => {
                const parents = edges.filter((e) => e.to === n.id && posOf.has(e.from)).map((e) => posOf.get(e.from));
                n.bary = parents.length ? parents.reduce((a, b) => a + b, 0) / parents.length : n.order;
            });
            layer.sort((a, b) => a.bary - b.bary || a.order - b.order);
        });
    }

    const measureEdgeLabel = (text) => {
        if (!text) return 0;
        let charUnits = 0;
        for (const ch of text) {
            charUnits += ch.codePointAt(0) > 0x2000 ? 2 : 1;
        }
        return Math.ceil(charUnits * 6.8 + 16);
    };

    const PAD = 16;
    const GAP_ACROSS = horizontal ? 18 : 28;
    const DEFAULT_GAP_ALONG = horizontal ? 64 : 56;
    const across = (n) => (horizontal ? n.h : n.w);
    const along = (n) => (horizontal ? n.w : n.h);
    const spans = layers.map((layer) => layer.reduce((s, n) => s + across(n), 0) + GAP_ACROSS * (layer.length - 1));
    const maxSpan = Math.max(...spans);

    // Dynamic layer gaps along flow direction based on edge labels between adjacent layers
    const layerGaps = [];
    for (let r = 0; r < layers.length - 1; r++) {
        let reqGap = DEFAULT_GAP_ALONG;
        edges.forEach((e) => {
            const rA = rank.get(e.from);
            const rB = rank.get(e.to);
            const minR = Math.min(rA, rB);
            const maxR = Math.max(rA, rB);
            if (minR === r && maxR === r + 1 && e.label) {
                if (horizontal) {
                    const lw = measureEdgeLabel(e.label);
                    reqGap = Math.max(reqGap, lw + 36);
                }
            }
        });
        layerGaps[r] = reqGap;
    }

    let cursor = PAD;
    layers.forEach((layer, r) => {
        const depth = Math.max(...layer.map(along));
        let offset = PAD + (maxSpan - spans[r]) / 2;
        layer.forEach((n) => {
            const a = offset + across(n) / 2;
            const b = cursor + depth / 2;
            n.x = horizontal ? b : a;
            n.y = horizontal ? a : b;
            offset += across(n) + GAP_ACROSS;
        });
        cursor += depth + (r < layers.length - 1 ? layerGaps[r] : 0);
    });

    const clip = (n, dx, dy) => {
        const hw = n.w / 2;
        const hh = n.h / 2;
        if (!dx && !dy) return 0;
        if (n.shape === "circle") return hw / Math.hypot(dx, dy);
        if (n.shape === "diamond") return 1 / (Math.abs(dx) / hw + Math.abs(dy) / hh);
        return Math.min(dx ? hw / Math.abs(dx) : Infinity, dy ? hh / Math.abs(dy) : Infinity);
    };

    let body = `<defs><marker id="mm-arrow-${uid}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="mm-arrowhead"/></marker></defs>`;
    let labelsSvg = "";

    const pairCounts = new Map();
    edges.forEach((e) => {
        const key = `${e.from}-->${e.to}`;
        pairCounts.set(key, (pairCounts.get(key) || 0) + 1);
    });
    const pairSeen = new Map();

    let minX = 0, minY = 0, maxX = cursor + PAD, maxY = maxSpan + PAD * 2;
    if (!horizontal) {
        maxX = maxSpan + PAD * 2;
        maxY = cursor + PAD;
    }

    edges.forEach((e) => {
        const a = nodes.get(e.from);
        const b = nodes.get(e.to);
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const x1 = a.x + dx * clip(a, dx, dy);
        const y1 = a.y + dy * clip(a, dx, dy);
        const x2 = b.x - dx * clip(b, -dx, -dy);
        const y2 = b.y - dy * clip(b, -dx, -dy);
        const cls = `mm-edge${e.dashed ? " is-dashed" : ""}${e.thick ? " is-thick" : ""}`;
        const marker = e.arrow ? ` marker-end="url(#mm-arrow-${uid})"` : "";

        const key = `${e.from}-->${e.to}`;
        const totalThisDir = pairCounts.get(key) || 1;
        const seenIdx = pairSeen.get(key) || 0;
        pairSeen.set(key, seenIdx + 1);

        let mx = (x1 + x2) / 2;
        let my = (y1 + y2) / 2;
        const isBidiCollinear = edges.some((other) => other.from === e.to && other.to === e.from) && (horizontal ? Math.abs(dy) < 30 : Math.abs(dx) < 30);
        if (isBidiCollinear) {
            const shift = e.from < e.to ? -14 : 14;
            if (horizontal) mx += shift;
            else my += shift;
        }
        const isMulti = totalThisDir > 1;

        if (e.back || a === b || Math.abs(rank.get(e.to) - rank.get(e.from)) > 1 || isMulti) {
            const len = Math.hypot(dx, dy) || 1;
            let nx = -dy / len;
            let ny = dx / len;
            let curveOffset = 46;
            if (isMulti) {
                curveOffset = (seenIdx % 2 === 0 ? 1 : -1) * (40 + Math.floor(seenIdx / 2) * 30);
            } else {
                const centerVal = horizontal ? (maxSpan / 2) : (cursor / 2);
                const curVal = horizontal ? my : mx;
                const normVal = horizontal ? ny : nx;
                if ((curVal < centerVal && normVal > 0) || (curVal >= centerVal && normVal < 0)) {
                    curveOffset = -curveOffset;
                }
            }
            const cx = mx + nx * curveOffset;
            const cy = my + ny * curveOffset;
            body += `<path d="M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}" class="${cls}"${marker}/>`;
            mx = (mx + cx) / 2;
            my = (my + cy) / 2;
            minX = Math.min(minX, cx - 20, mx - 20);
            maxX = Math.max(maxX, cx + 20, mx + 20);
            minY = Math.min(minY, cy - 20, my - 20);
            maxY = Math.max(maxY, cy + 20, my + 20);
        } else {
            body += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}"${marker}/>`;
        }

        if (e.label) {
            const w = measureEdgeLabel(e.label);
            labelsSvg += `<rect x="${mx - w / 2}" y="${my - 10}" width="${w}" height="20" rx="4" class="mm-edge-bg"/><text x="${mx}" y="${my}" class="mm-edge-label">${esc(e.label)}</text>`;
            minX = Math.min(minX, mx - w / 2 - 4);
            maxX = Math.max(maxX, mx + w / 2 + 4);
            minY = Math.min(minY, my - 14);
            maxY = Math.max(maxY, my + 14);
        }
    });

    list.forEach((n) => {
        const cls = `mm-node${n.cls ? ` mm-${n.cls}` : ""}`;
        const { x, y, w, h } = n;
        let shape;
        if (n.shape === "diamond") shape = `<polygon points="${x},${y - h / 2} ${x + w / 2},${y} ${x},${y + h / 2} ${x - w / 2},${y}"/>`;
        else if (n.shape === "circle") shape = `<circle cx="${x}" cy="${y}" r="${w / 2}"/>`;
        else shape = `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${n.shape === "round" ? h / 2 : 6}"/>`;
        const top = y - ((n.lines.length - 1) * 16) / 2;
        const text = n.lines.map((l, i) => `<tspan x="${x}" y="${top + i * 16}">${esc(l)}</tspan>`).join("");
        body += `<g class="${cls}">${shape}<text class="mm-text">${text}</text></g>`;
    });

    body += labelsSvg;

    const padBox = PAD;
    const vbX = Math.floor(minX - (minX < 0 ? padBox : 0));
    const vbY = Math.floor(minY - (minY < 0 ? padBox : 0));
    const width = Math.ceil(maxX - vbX + padBox);
    const height = Math.ceil(maxY - vbY + padBox);

    return `<svg viewBox="${vbX} ${vbY} ${width} ${height}" width="${width}" class="mm-svg" role="img" aria-label="Diagram">${body}</svg>`;
};

document.querySelectorAll("pre.mermaid").forEach((block, i) => {
    const svg = renderMermaid(block.textContent, i);
    if (!svg) return;
    const wrap = document.createElement("div");
    wrap.className = "mm-wrap";
    wrap.innerHTML = svg;
    block.replaceWith(wrap);
});


document.querySelectorAll("pre > code").forEach((block) => {
    const lang = block.dataset.lang || "text";
    const source = dedent(block.textContent);
    block.dataset.source = source;
    block.innerHTML = LANG_SPEC[lang] ? highlight(source, lang) : esc(source);
});

document.querySelectorAll("pre").forEach((block) => {
    const button = document.createElement("button");
    button.className = "copy-code";
    button.type = "button";
    button.textContent = "Copy";
    button.setAttribute("aria-label", "Copy code");
    button.addEventListener("click", async () => {
        try {
            const code = block.querySelector("code");
            await copyText(code.dataset.source ?? code.textContent);
            button.textContent = "Copied";
        } catch {
            button.textContent = "Copy failed";
        }
        window.setTimeout(() => {
            button.textContent = "Copy";
        }, 1400);
    });
    block.append(button);
});

/* -------------------------------------------------------------- code tabs */

const LANG_LABEL = {
    python: "Python",
    typescript: "TypeScript",
    javascript: "JavaScript",
    text: "Output",
};
const LANG_KEY = "tt-recursion-lang";
const tabGroups = [];

const selectLang = (lang, persist = true) => {
    tabGroups.forEach((group) => group(lang));
    if (persist) {
        try {
            localStorage.setItem(LANG_KEY, lang);
        } catch {
            /* storage unavailable - preference is simply not remembered */
        }
    }
};

document.querySelectorAll(".code-tabs").forEach((wrap) => {
    const panes = [...wrap.querySelectorAll(".tab-pane")];
    if (panes.length < 2) return;

    const bar = document.createElement("div");
    bar.className = "tab-bar";
    bar.setAttribute("role", "tablist");

    if (wrap.dataset.label) {
        const label = document.createElement("span");
        label.className = "tab-label";
        label.textContent = wrap.dataset.label;
        bar.append(label);
    }

    const buttons = panes.map((pane) => {
        const lang = pane.dataset.lang;
        const button = document.createElement("button");
        button.className = "tab";
        button.type = "button";
        button.textContent = LANG_LABEL[lang] || lang;
        button.setAttribute("role", "tab");
        button.addEventListener("click", () => selectLang(lang));
        bar.append(button);
        return { button, pane, lang };
    });

    wrap.prepend(bar);

    const apply = (lang) => {
        const known = buttons.some((b) => b.lang === lang) ? lang : buttons[0].lang;
        buttons.forEach(({ button, pane, lang: own }) => {
            const on = own === known;
            button.setAttribute("aria-selected", String(on));
            pane.hidden = !on;
        });
    };

    tabGroups.push(apply);
    apply("python");
});

let storedLang = "python";
try {
    storedLang = localStorage.getItem(LANG_KEY) || "python";
} catch {
    /* ignore */
}
selectLang(storedLang, false);

/* ==========================================================================
   Animation engine
   Every widget precomputes an array of frames: { stage, note }.
   The player just swaps innerHTML, so playback is always deterministic.
   ========================================================================== */

const VIZ = {};

/* ---- render helpers ---- */

const cellsHTML = (arr, marks = {}, tags = {}) =>
    `<div class="cells">${arr
        .map((value, i) => {
            const cls = marks[i] ? ` ${marks[i]}` : "";
            const tag = tags[i] ? `<span class="cell-tag">${tags[i]}</span>` : "";
            return `<div class="cell${cls}">${tag}<div class="cell-box">${esc(value)}</div><div class="cell-idx">${i}</div></div>`;
        })
        .join("")}</div>`;

const barsHTML = (arr, marks = {}) => {
    const max = Math.max(...arr, 1);
    return `<div class="bars">${arr
        .map((value, i) => {
            const cls = marks[i] ? ` ${marks[i]}` : "";
            const h = Math.round((value / max) * 155) + 12;
            return `<div class="bar${cls}" style="height:${h}px"><span>${value}</span></div>`;
        })
        .join("")}</div>`;
};

const gridHTML = (rows, marks = {}) =>
    `<div class="gridviz" style="grid-template-columns:repeat(${rows[0].length},auto)">${rows
        .map((row, r) =>
            row
                .map((value, c) => {
                    const cls = marks[`${r},${c}`] || "";
                    const empty = value === "" || value === null ? " is-empty" : "";
                    return `<div class="gcell ${cls}${empty}">${esc(value ?? "")}</div>`;
                })
                .join("")
        )
        .join("")}</div>`;

const svgHTML = (w, h, body) =>
    `<svg viewBox="0 0 ${w} ${h}" width="${w}" role="img" aria-hidden="true">${body}</svg>`;

const fitTextAttrs = (label, maxW, maxH = 20, baseFs = 13, minFs = 7.5) => {
    const str = String(label ?? "");
    const len = str.length;
    if (!len) return "";
    const charRatio = 0.62;
    const widthFs = maxW / (len * charRatio);
    const heightFs = maxH * 0.72;
    const fs = Math.max(minFs, Math.min(baseFs, widthFs, heightFs));
    const attrs = [];
    if (fs < baseFs - 0.1) attrs.push(`style="font-size:${fs.toFixed(1)}px"`);
    if (len * fs * charRatio > maxW) {
        attrs.push(`textLength="${maxW.toFixed(1)}" lengthAdjust="spacingAndGlyphs"`);
    }
    return attrs.length ? " " + attrs.join(" ") : "";
};

const nodeHTML = (x, y, label, state = "n-idle", r = 20, sub = "") => {
    const dark = state !== "n-idle" ? " n-label-dark" : "";
    const fit = fitTextAttrs(label, Math.max(12, 2 * r - 7), Math.max(12, 2 * r - 6));
    return (
        `<circle cx="${x}" cy="${y}" r="${r}" class="${state}" stroke-width="2"/>` +
        `<text x="${x}" y="${y}" class="n-label${dark}"${fit}>${esc(label)}</text>` +
        (sub ? `<text x="${x}" y="${y + r + 14}" class="n-sub">${esc(sub)}</text>` : "")
    );
};

const edgeHTML = (x1, y1, x2, y2, state = "e-idle") =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${state}"/>`;

const clone = (a) => a.slice();

/* ---- shared shapes ---- */

const boxHTML = (x, y, w, h, label, state = "n-idle", sub = "") => {
    const dark = state !== "n-idle" ? " n-label-dark" : "";
    const fit = fitTextAttrs(label, Math.max(12, w - 8), Math.max(12, h - 6));
    return (
        `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" class="${state}" stroke-width="2"/>` +
        `<text x="${x + w / 2}" y="${y + h / 2}" class="n-label${dark}"${fit}>${esc(label)}</text>` +
        (sub ? `<text x="${x + w / 2}" y="${y + h + 14}" class="n-sub">${esc(sub)}</text>` : "")
    );
};

const capHTML = (x, y, text, anchor = "middle") =>
    `<text x="${x}" y="${y}" class="n-sub" style="text-anchor:${anchor}">${esc(text)}</text>`;

const bandHTML = (x, y, w, h, label) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="none" stroke="#28303a" stroke-dasharray="5 5"/>` +
    capHTML(x + 12, y + 18, label, "start");

const pathHTML = (d, state = "e-idle") => `<path d="${d}" class="${state}"/>`;

/* gridHTML sizes cells for matrices; these tables hold addresses and states,
   so they need the wider .is-text variant. */
const dataGridHTML = (rows, marks = {}) =>
    `<div class="gridviz is-text" style="grid-template-columns:repeat(${rows[0].length},auto)">${rows
        .map((row, r) =>
            row
                .map((value, c) => {
                    const cls = marks[`${r},${c}`] || "";
                    const empty = value === "" || value === null ? " is-empty" : "";
                    return `<div class="gcell ${cls}${empty}">${esc(value ?? "")}</div>`;
                })
                .join("")
        )
        .join("")}</div>`;

/* An arrow whose head is stroked, not filled - the .e-* classes set fill:none. */
const arrowHTML = (x1, y1, x2, y2, state = "e-idle", label = "") => {
    const a = Math.atan2(y2 - y1, x2 - x1);
    const hx = x2 - 9 * Math.cos(a);
    const hy = y2 - 9 * Math.sin(a);
    const wing = 5;
    const p1x = hx - wing * Math.sin(a);
    const p1y = hy + wing * Math.cos(a);
    const p2x = hx + wing * Math.sin(a);
    const p2y = hy - wing * Math.cos(a);
    return (
        `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${state}"/>` +
        `<path d="M${p1x.toFixed(1)} ${p1y.toFixed(1)} L${x2} ${y2} L${p2x.toFixed(1)} ${p2y.toFixed(1)}" class="${state}"/>` +
        (label ? capHTML((x1 + x2) / 2, Math.min(y1, y2) - 8, label) : "")
    );
};

/* A sequence diagram: vertical lifelines with labelled arrows between them. */
const seqHTML = (W, H, lanes, msgs, marks = []) => {
    let s = "";
    lanes.forEach((ln) => {
        s += `<line x1="${ln.x}" y1="80" x2="${ln.x}" y2="${H - 10}" class="e-idle" stroke-dasharray="4 6"/>`;
        s += boxHTML(ln.x - 84, 14, 168, 40, ln.label, ln.state || "n-idle", ln.sub || "");
    });
    msgs.forEach((m) => {
        const x1 = lanes[m.from].x;
        const x2 = lanes[m.to].x;
        const dir = x2 > x1 ? 1 : -1;
        s += arrowHTML(x1 + 4 * dir, m.y, x2 - 6 * dir, m.y, m.state || "e-idle", m.text);
    });
    marks.forEach((k) => {
        s += capHTML(k.x, k.y, k.text, k.anchor || "middle");
    });
    return svgHTML(W, H, s);
};

/* ==========================================================================
   Extra render helpers
   ========================================================================== */

/* A source listing with per-line state: marks is { lineIndex: "is-act" }. */
const codeHTML = (lines, marks = {}) =>
    `<div class="codeviz">${lines
        .map((src, i) => {
            const cls = marks[i] ? ` ${marks[i]}` : "";
            return `<div class="cline${cls}"><span class="cline-no">${i + 1}</span><span class="cline-src">${esc(src)}</span></div>`;
        })
        .join("")}</div>`;

/* Side-by-side panels. Each pane is { title, items, stack, empty }, where an
   item is a string or { text, cls }. */
const panesHTML = (panes) =>
    `<div class="panes">${panes
        .map((p) => {
            const items = (p.items || []).map((it) => (typeof it === "string" ? { text: it } : it));
            const body = items.length
                ? `<div class="pane-items">${items
                    .map((it) => `<div class="pane-item${it.cls ? ` ${it.cls}` : ""}">${esc(it.text)}</div>`)
                    .join("")}</div>`
                : `<div class="pane-empty">${esc(p.empty || "empty")}</div>`;
            return `<div class="pane${p.stack ? " is-stack" : ""}"><div class="pane-title">${esc(p.title)}</div>${body}</div>`;
        })
        .join("")}</div>`;

/* A horizontal time axis with events plotted on lanes. */
const timelineHTML = (W, lanes, ticks, now) => {
    const H = 44 + lanes.length * 54;
    const x0 = 92;
    const x1 = W - 24;
    const at = (t) => x0 + (x1 - x0) * t;
    let s = `<line x1="${x0}" y1="${H - 20}" x2="${x1}" y2="${H - 20}" class="e-idle"/>`;
    ticks.forEach((t) => {
        s += `<line x1="${at(t.at)}" y1="${H - 26}" x2="${at(t.at)}" y2="${H - 14}" class="e-idle"/>`;
        s += capHTML(at(t.at), H - 2, t.label);
    });
    lanes.forEach((lane, i) => {
        const y = 30 + i * 54;
        s += capHTML(x0 - 10, y + 20, lane.label, "end");
        s += `<line x1="${x0}" y1="${y + 15}" x2="${x1}" y2="${y + 15}" class="e-idle" stroke-dasharray="3 6"/>`;
        (lane.marks || []).forEach((m) => {
            const w = m.width ? (x1 - x0) * m.width : 0;
            if (w) s += `<rect x="${at(m.at)}" y="${y + 2}" width="${w}" height="26" rx="5" class="${m.state || "n-idle"}" stroke-width="2"/>`;
            else s += nodeHTML(at(m.at), y + 15, m.label || "", m.state || "n-idle", 12);
            if (w) s += `<text x="${at(m.at) + w / 2}" y="${y + 15}" class="n-label${m.state && m.state !== "n-idle" ? " n-label-dark" : ""}">${esc(m.label || "")}</text>`;
        });
    });
    if (now !== undefined) s += `<line x1="${at(now)}" y1="14" x2="${at(now)}" y2="${H - 14}" class="e-act"/>`;
    return svgHTML(W, H, s);
};

/* ==========================================================================
   Design pattern widgets
   ========================================================================== */

/* Most widgets are object diagrams: a fixed set of boxes and arrows whose
   states change frame by frame. A node is { x, y, w, h, label, iface?, sub? };
   an edge is { a, b, id?, label?, off?, dash? }. A frame's state object is
   { n: {id: state}, e: {edgeId: state}, sub: {id: text}, label: {id: text},
     elabel: {edgeId: text}, caps: [[x, y, text, anchor]] }.
   Node states: n-idle n-act n-cmp n-done n-out, plus "n-ghost" and "hide". */

const edgeId = (e) => e.id || `${e.a}>${e.b}`;

/* Where the line from box a towards box b leaves a's border. */
const borderPt = (a, b, pad = 0) => {
    const ax = a.x + a.w / 2;
    const ay = a.y + a.h / 2;
    const dx = b.x + b.w / 2 - ax;
    const dy = b.y + b.h / 2 - ay;
    if (Math.abs(dx) * a.h >= Math.abs(dy) * a.w) {
        const sx = Math.sign(dx) || 1;
        return [ax + sx * (a.w / 2 + pad), ay + (dy * (a.w / 2 + pad)) / Math.abs(dx || 1)];
    }
    const sy = Math.sign(dy) || 1;
    return [ax + (dx * (a.h / 2 + pad)) / Math.abs(dy || 1), ay + sy * (a.h / 2 + pad)];
};

const linkHTML = (A, B, state = "e-idle", label = "", off = 0, dash = false) => {
    let [x1, y1] = borderPt(A, B, 2);
    let [x2, y2] = borderPt(B, A, 4);
    const len = Math.hypot(x2 - x1, y2 - y1) || 1;
    let ny = 0;
    if (off) {
        const nx = (-(y2 - y1) / len) * off;
        ny = ((x2 - x1) / len) * off;
        x1 += nx;
        x2 += nx;
        y1 += ny;
        y2 += ny;
    }
    const a = Math.atan2(y2 - y1, x2 - x1);
    const hx = x2 - 9 * Math.cos(a);
    const hy = y2 - 9 * Math.sin(a);
    const wing = 5;
    const da = dash ? ' stroke-dasharray="6 5"' : "";
    let s =
        `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="${state}"${da}/>` +
        `<path d="M${(hx - wing * Math.sin(a)).toFixed(1)} ${(hy + wing * Math.cos(a)).toFixed(1)} ` +
        `L${x2.toFixed(1)} ${y2.toFixed(1)} L${(hx + wing * Math.sin(a)).toFixed(1)} ${(hy - wing * Math.cos(a)).toFixed(1)}" class="${state}"/>`;
    if (label) {
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        const flat = Math.abs(x2 - x1) >= Math.abs(y2 - y1);
        // A line pushed below its twin carries its label underneath, so paired labels never collide.
        const below = ny > 0 && flat;
        s += flat
            ? capHTML(mx, below ? my + 15 : my - 7, label)
            : capHTML(mx + 8, my + 4, label, "start");
    }
    return s;
};

const classHTML = (n, state = "n-idle", sub = "", label = n.label) => {
    const { x, y, w, h } = n;
    const ghost = state === "n-ghost";
    const cls = ghost ? "n-idle" : state;
    const dash = n.iface || ghost ? ' stroke-dasharray="6 4"' : "";
    const dark = !ghost && state !== "n-idle" ? " n-label-dark" : "";
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" class="${cls}" stroke-width="2"${dash}/>`;
    if (n.iface) {
        s += `<text x="${x + w / 2}" y="${y + 13}" class="n-label${dark}" style="font-size:10px">\u00abinterface\u00bb</text>`;
        s += `<text x="${x + w / 2}" y="${y + h / 2 + 7}" class="n-label${dark}">${esc(label)}</text>`;
    } else if (ghost) {
        s += `<text x="${x + w / 2}" y="${y + h / 2 + 4}" class="n-sub">${esc(label)}</text>`;
    } else {
        s += `<text x="${x + w / 2}" y="${y + h / 2}" class="n-label${dark}">${esc(label)}</text>`;
    }
    if (sub) s += `<text x="${x + w / 2}" y="${y + h + 15}" class="n-sub">${esc(sub)}</text>`;
    return s;
};

const headlineHTML = (x, y, text, anchor = "middle") =>
    `<text x="${x}" y="${y}" class="vz-text" style="text-anchor:${anchor}">${esc(text)}</text>`;

const scene = (W, H, nodes, edges, st = {}) => {
    const ns = st.n || {};
    const es = st.e || {};
    const shown = (id) => (ns[id] ?? nodes[id].state ?? "n-idle") !== "hide";
    let s = "";
    edges.forEach((e) => {
        const key = edgeId(e);
        const state = es[key] ?? e.state ?? "e-idle";
        if (state === "hide" || !shown(e.a) || !shown(e.b)) return;
        const label = st.elabel?.[key] ?? e.label ?? "";
        s += linkHTML(nodes[e.a], nodes[e.b], state, label, e.off || 0, e.dash);
    });
    Object.entries(nodes).forEach(([id, n]) => {
        const state = ns[id] ?? n.state ?? "n-idle";
        if (state === "hide") return;
        s += classHTML(n, state, st.sub?.[id] ?? n.sub ?? "", st.label?.[id] ?? n.label);
    });
    (st.caps || []).forEach(([x, y, text, anchor]) => (s += headlineHTML(x, y, text, anchor)));
    return svgHTML(W, H, s);
};

/* HTML building blocks for widgets that are lists rather than diagrams. */
const chipHTML = (item) => {
    const it = typeof item === "string" ? { t: item } : item;
    return `<span class="chip${it.c ? ` ${it.c}` : ""}">${esc(it.t)}</span>`;
};
const rowHTML = (label, items) =>
    `<div class="vrow"><span class="vrow-label">${esc(label)}</span><div class="chips">${items.map(chipHTML).join("")}</div></div>`;
const stackHTML = (...parts) => `<div class="vstack">${parts.join("")}</div>`;

/* Recursion widgets live in recursion-viz.js (registered via window.COURSE_VIZ_PLUGINS). */

const rectSVG = (x, y, w, h, cls = "n-idle", rx = 6) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${cls}" stroke-width="2"/>`;
const textSVG = (x, y, txt, cls = "n-label") =>
    `<text x="${x}" y="${y}" class="${cls}">${esc(txt)}</text>`;

/* ------------------------------------------------------------ viz player */

const mountViz = (root) => {
    const spec = VIZ[root.dataset.viz];
    if (!spec) return;

    const optValue = root.dataset.option;
    const optObj = spec.options ? spec.options.find((o) => o.value === optValue) : null;

    const head = document.createElement("div");
    head.className = "viz-head";
    const title = document.createElement("span");
    title.className = "viz-title";
    let defaultTitle = spec.title;
    if (optObj) {
        defaultTitle = `${optObj.label}, step by step`;
    }
    title.textContent = root.dataset.title || defaultTitle;
    const counter = document.createElement("span");
    counter.className = "viz-step";
    head.append(title, counter);

    const stage = document.createElement("div");
    stage.className = "viz-stage";

    const note = document.createElement("div");
    note.className = "viz-note";

    const controls = document.createElement("div");
    controls.className = "viz-controls";

    const button = (label, cls = "") => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = `viz-btn ${cls}`.trim();
        b.innerHTML = label;
        controls.append(b);
        return b;
    };

    const resetBtn = button("&#x21BA;");
    resetBtn.title = "Restart";
    const prevBtn = button("&#x2039;");
    prevBtn.title = "Previous step";
    const playBtn = button("Play", "is-primary");
    const nextBtn = button("&#x203A;");
    nextBtn.title = "Next step";

    const scrub = document.createElement("input");
    scrub.type = "range";
    scrub.className = "viz-scrub";
    scrub.min = "0";
    scrub.setAttribute("aria-label", "Step");
    controls.append(scrub);

    const speed = document.createElement("select");
    speed.className = "viz-select";
    speed.setAttribute("aria-label", "Speed");
    [["900", "0.5×"], ["450", "1×"], ["200", "2×"], ["80", "4×"]].forEach(([v, l]) => {
        const opt = document.createElement("option");
        opt.value = v;
        opt.textContent = l;
        if (v === "450") opt.selected = true;
        speed.append(opt);
    });
    controls.append(speed);

    let picker = null;
    if (spec.options && !optValue) {
        picker = document.createElement("select");
        picker.className = "viz-select";
        picker.setAttribute("aria-label", "Variant");
        spec.options.forEach(({ value, label }) => {
            const opt = document.createElement("option");
            opt.value = value;
            opt.textContent = label;
            picker.append(opt);
        });
        head.append(picker);
    }

    root.append(head, controls, stage, note);

    if (spec.legend) {
        const legend = document.createElement("div");
        legend.className = "viz-legend";
        legend.innerHTML = spec.legend.map(([cls, label]) => `<span class="${cls}">${label}</span>`).join("");
        root.append(legend);
    }

    let frames = [];
    let index = 0;
    let timer = null;

    const draw = () => {
        const frame = frames[index];
        if (!frame) return;
        stage.innerHTML = frame.stage;
        note.innerHTML = frame.note;
        counter.textContent = `step ${index + 1} / ${frames.length}`;
        scrub.value = String(index);
        prevBtn.disabled = index === 0;
        nextBtn.disabled = index === frames.length - 1;
    };

    const stop = () => {
        window.clearInterval(timer);
        timer = null;
        playBtn.textContent = "Play";
    };

    const play = () => {
        if (timer) return stop();
        if (index === frames.length - 1) index = 0;
        playBtn.textContent = "Pause";
        timer = window.setInterval(() => {
            if (index >= frames.length - 1) return stop();
            index += 1;
            draw();
        }, Number(speed.value));
    };

    const load = () => {
        stop();
        frames = spec.build(picker ? picker.value : root.dataset.option);
        index = 0;
        scrub.max = String(frames.length - 1);
        draw();
    };

    resetBtn.addEventListener("click", () => {
        stop();
        index = 0;
        draw();
    });
    prevBtn.addEventListener("click", () => {
        stop();
        index = Math.max(0, index - 1);
        draw();
    });
    nextBtn.addEventListener("click", () => {
        stop();
        index = Math.min(frames.length - 1, index + 1);
        draw();
    });
    playBtn.addEventListener("click", play);
    scrub.addEventListener("input", () => {
        stop();
        index = Number(scrub.value);
        draw();
    });
    speed.addEventListener("change", () => {
        if (timer) {
            stop();
            play();
        }
    });
    picker?.addEventListener("change", () => {
        if (!root.dataset.title && spec.options) {
            const curOpt = spec.options.find((o) => o.value === picker.value);
            if (curOpt) title.textContent = `${curOpt.label}, step by step`;
        }
        load();
    });

    load();

    if (!reduceMotion.matches && "IntersectionObserver" in window) {
        let autoplayed = false;
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && !autoplayed && index === 0) {
                        autoplayed = true;
                        play();
                    } else if (!entry.isIntersecting && timer) {
                        stop();
                    }
                });
            },
            { threshold: 0.55 }
        );
        observer.observe(root);
    }
};

const VIZ_API = {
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
    bandHTML,
    pathHTML,
    arrowHTML,
    seqHTML,
    codeHTML,
    panesHTML,
    timelineHTML,
    linkHTML,
    classHTML,
    headlineHTML,
    scene,
    chipHTML,
    rowHTML,
    stackHTML,
    rectSVG,
    textSVG,
};

if (Array.isArray(window.COURSE_VIZ_PLUGINS)) {
    window.COURSE_VIZ_PLUGINS.forEach((register) => register(VIZ_API));
}

document.querySelectorAll("[data-viz]").forEach(mountViz);

/* ------------------------------------------------ collapsible questions */

(() => {
    const TRIGGER = ".worked.is-collapsible > .worked-q, .worked.is-collapsible > b:first-child, .worked-arrow";
    const cards = [];

    const setOpen = (card, open) => {
        card.classList.toggle("is-open", open);
        card.querySelector(":scope > .worked-q").setAttribute("aria-expanded", String(open));
        const body = card.querySelector(":scope > .worked-body");
        if (open) body.removeAttribute("hidden");
        // "until-found" lets the browser's find-in-page reveal collapsed answers.
        else body.setAttribute("hidden", "until-found");
    };

    document.querySelectorAll(".worked").forEach((card, i) => {
        const question = card.querySelector(":scope > .worked-q");
        if (!question) return;
        const label = card.querySelector(":scope > b:first-child");
        const rest = [...card.childNodes].filter((node) => node !== question && node !== label);
        if (!rest.some((node) => node.nodeType === Node.ELEMENT_NODE || node.textContent.trim())) return;

        const body = document.createElement("div");
        body.className = "worked-body";
        body.id = `worked-body-${i}`;
        body.append(...rest);
        body.addEventListener("beforematch", () => setOpen(card, true));

        const arrow = document.createElement("span");
        arrow.className = "worked-arrow";
        arrow.setAttribute("aria-hidden", "true");
        arrow.innerHTML =
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"></line><line class="worked-arrow-v" x1="12" y1="5" x2="12" y2="19"></line></svg>';

        question.setAttribute("role", "button");
        question.tabIndex = 0;
        question.setAttribute("aria-controls", body.id);
        card.classList.add("is-collapsible");
        card.append(arrow, body);
        setOpen(card, false);
        cards.push(card);
    });

    document.addEventListener("click", (e) => {
        const trigger = e.target.closest(TRIGGER);
        if (trigger && !e.target.closest("a")) {
            const card = trigger.closest(".worked");
            setOpen(card, !card.classList.contains("is-open"));
            return;
        }
        const action = e.target.closest("[data-course-action]")?.dataset.courseAction;
        if (action === "expand-all" || action === "collapse-all") {
            cards.forEach((card) => setOpen(card, action === "expand-all"));
        }
    });

    document.addEventListener("keydown", (e) => {
        if ((e.key !== "Enter" && e.key !== " ") || !e.target.matches(".worked.is-collapsible > .worked-q")) return;
        e.preventDefault();
        const card = e.target.closest(".worked");
        setOpen(card, !card.classList.contains("is-open"));
    });

    const openHashTarget = () => {
        const id = decodeURIComponent(window.location.hash.slice(1));
        const card = id && document.getElementById(id)?.closest(".worked.is-collapsible");
        if (card) setOpen(card, true);
    };
    openHashTarget();
    window.addEventListener("hashchange", openHashTarget);
})();

/* ------------------------------------------------- shared header behaviour */

(() => {
    const isAiUrl = () => {
        const href = window.location.href.toLowerCase();
        const pathname = window.location.pathname.toLowerCase().replace(/\/+$/, "");
        const search = window.location.search.toLowerCase();
        const hash = window.location.hash.toLowerCase();

        if (
            href.startsWith("https://techtoday.click/ai") ||
            href.startsWith("https://www.techtoday.click/ai") ||
            href.startsWith("http://techtoday.click/ai") ||
            href.startsWith("http://www.techtoday.click/ai")
        ) {
            return true;
        }
        if (pathname === "/ai" || pathname.endsWith("/ai")) return true;
        if (search.includes("ai") || hash === "#ai") return true;
        return false;
    };

    const updateAiMenuVisibility = () => {
        const aiGroup = document.getElementById("ai-study-group");
        if (!aiGroup) return;
        if (isAiUrl()) {
            aiGroup.removeAttribute("hidden");
            aiGroup.style.display = "";
        } else {
            aiGroup.setAttribute("hidden", "");
            aiGroup.style.display = "none";
        }
    };

    updateAiMenuVisibility();
    window.addEventListener("popstate", updateAiMenuVisibility);
    window.addEventListener("hashchange", updateAiMenuVisibility);
})();

/* ------------------------------------------------ topic & part accordions */

// Move code-tab labels above code boxes so tab-bar never cramps on narrow viewports
document.querySelectorAll(".code-tabs").forEach((wrap) => {
    let label = wrap.querySelector(".tab-bar .tab-label");
    if (!label && wrap.dataset.label) {
        label = document.createElement("span");
        label.textContent = wrap.dataset.label;
    }
    if (label && wrap.parentNode) {
        label.className = "code-tab-label";
        wrap.parentNode.insertBefore(label, wrap);
    }
});

// Topic & Inner Part Accordion Interactive Logic
(() => {
    const toggleCard = (card, headerSelector, forceOpen = null) => {
        if (!card) return;
        const header = card.querySelector(headerSelector);
        const willOpen = forceOpen !== null ? forceOpen : card.classList.contains("is-collapsed");
        card.classList.toggle("is-collapsed", !willOpen);
        if (header) {
            header.setAttribute("aria-expanded", String(willOpen));
        }
    };

    const openAndScrollTo = (targetId) => {
        if (!targetId) return;
        const cleanId = targetId.startsWith("#") ? targetId.slice(1) : targetId;
        const target = document.getElementById(decodeURIComponent(cleanId));
        if (!target) return;

        // Expand part if target is a part or inside a part
        const part = target.closest(".part-section");
        if (part) {
            toggleCard(part, ".part-header", true);
        }

        // Expand topic
        const section = target.closest(".topic-section");
        if (section) {
            toggleCard(section, ".topic-header", true);
            setTimeout(() => {
                target.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 60);
        } else {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    // Click handler for topic and part headers
    document.addEventListener("click", (e) => {
        if (e.target.closest(".headerlink")) return;

        const partHeader = e.target.closest(".part-header");
        if (partHeader) {
            const part = partHeader.closest(".part-section");
            toggleCard(part, ".part-header");
            return;
        }

        const topicHeader = e.target.closest(".topic-header");
        if (topicHeader) {
            const section = topicHeader.closest(".topic-section");
            toggleCard(section, ".topic-header");
            return;
        }

        const link = e.target.closest("a");
        if (link) {
            const href = link.getAttribute("href");
            if (href && href.startsWith("#") && href.length > 1) {
                openAndScrollTo(href);
            }
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            const partHeader = e.target.closest(".part-header");
            if (partHeader) {
                e.preventDefault();
                const part = partHeader.closest(".part-section");
                toggleCard(part, ".part-header");
                return;
            }

            const topicHeader = e.target.closest(".topic-header");
            if (topicHeader) {
                e.preventDefault();
                const section = topicHeader.closest(".topic-section");
                toggleCard(section, ".topic-header");
            }
        }
    });

    document.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-course-action]");
        if (!btn) return;
        const action = btn.dataset.courseAction;
        if (action === "expand-all") {
            document.querySelectorAll(".topic-section").forEach((sec) => toggleCard(sec, ".topic-header", true));
            document.querySelectorAll(".part-section").forEach((p) => toggleCard(p, ".part-header", true));
        } else if (action === "collapse-all") {
            document.querySelectorAll(".topic-section").forEach((sec) => toggleCard(sec, ".topic-header", false));
            document.querySelectorAll(".part-section").forEach((p) => toggleCard(p, ".part-header", false));
        }
    });

    if (window.location.hash) {
        setTimeout(() => openAndScrollTo(window.location.hash), 150);
    }
    window.addEventListener("hashchange", () => openAndScrollTo(window.location.hash));
})();

/* ---------------- collapsible solutions, code snippets & animations */

(() => {
    const LANG_NAMES = {
        python: "Python",
        javascript: "JavaScript",
        typescript: "TypeScript",
        java: "Java",
        c: "C",
        go: "Go",
        rust: "Rust",
        sql: "SQL",
        bash: "Bash",
        yaml: "YAML",
        json: "JSON",
        hcl: "HCL",
        proto: "Protobuf",
        graphql: "GraphQL",
        html: "HTML",
        ini: "INI",
        dockerfile: "Dockerfile",
        text: "Output",
    };
    const TOGGLE_SVG =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"></line><line class="code-toggle-v" x1="12" y1="5" x2="12" y2="19"></line></svg>';
    const codeBlocks = [];

    const makeToggleBtn = (extraClass = "") => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = extraClass ? `code-toggle ${extraClass}` : "code-toggle";
        btn.setAttribute("aria-expanded", "false");
        btn.setAttribute("aria-label", "Show code");
        btn.title = "Show code";
        btn.innerHTML = TOGGLE_SVG;
        return btn;
    };

    const setCodeOpen = (entry, open) => {
        entry.el.classList.toggle("is-code-collapsed", !open);
        entry.btn.setAttribute("aria-expanded", String(open));
        const label = open ? "Hide code" : "Show code";
        entry.btn.setAttribute("aria-label", label);
        entry.btn.title = label;
        if (open) {
            entry.body.removeAttribute("hidden");
        } else {
            entry.body.setAttribute("hidden", "until-found");
        }
    };

    const NON_SOLUTION_HEADINGS = new Set([
        "input / output",
        "input/output",
        "input/output examples",
        "explanation",
        "dry run",
        "diagrams",
        "theory",
        "theory / observations",
        "constraints",
        "scenario-based question",
    ]);

    const findSolutionTitle = (wrap) => {
        const worked = wrap.closest(".worked");
        if (!worked) return null;
        let prev = wrap.previousElementSibling;
        while (prev) {
            if (/^H[4-6]$/.test(prev.tagName)) {
                const txt = prev.textContent.replace(/#$/, "").trim().toLowerCase();
                if (NON_SOLUTION_HEADINGS.has(txt)) return null;
                return prev.classList.contains("solution-title-toggle") ? null : prev;
            }
            if (
                prev.classList.contains("code-tabs") ||
                prev.classList.contains("worked-q") ||
                prev.tagName === "B"
            ) {
                return null;
            }
            prev = prev.previousElementSibling;
        }
        return null;
    };

    // 1. All .code-tabs blocks (named solutions inside .worked, or plain .code-tabs)
    document.querySelectorAll(".code-tabs").forEach((wrap) => {
        let bar = wrap.querySelector(":scope > .tab-bar");
        const panes = [...wrap.querySelectorAll(":scope > .tab-pane")];
        if (!panes.length) return;

        if (!bar) {
            bar = document.createElement("div");
            bar.className = "tab-bar";
            const lang = panes[0].dataset.lang || "text";
            const tab = document.createElement("span");
            tab.className = "tab";
            tab.setAttribute("aria-selected", "true");
            tab.textContent = LANG_NAMES[lang] || lang;
            bar.append(tab);
            wrap.prepend(bar);
        }

        const titleEl = findSolutionTitle(wrap);
        const btn = makeToggleBtn();

        if (titleEl) {
            titleEl.classList.add("solution-title-toggle");
            titleEl.append(btn);
            wrap.classList.add("has-solution-title");

            // Group any explanation prose between titleEl and wrap, wrap itself,
            // and any trailing solution notes into one collapsible .solution-body.
            const solBody = document.createElement("div");
            solBody.className = "solution-body";

            const toMove = [];
            let cur = titleEl.nextElementSibling;
            while (cur && cur !== wrap) {
                toMove.push(cur);
                cur = cur.nextElementSibling;
            }
            toMove.push(wrap);

            let next = wrap.nextElementSibling;
            while (next) {
                if (
                    next.classList.contains("viz") ||
                    next.classList.contains("cs-diagram") ||
                    next.classList.contains("code-tabs") ||
                    next.classList.contains("solution-title-toggle") ||
                    next.classList.contains("solution-body")
                ) {
                    break;
                }
                if (/^H[4-6]$/.test(next.tagName)) {
                    const txt = next.textContent.replace(/#$/, "").trim().toLowerCase();
                    if (!NON_SOLUTION_HEADINGS.has(txt)) break;
                }
                toMove.push(next);
                next = next.nextElementSibling;
            }

            titleEl.after(solBody);
            solBody.append(...toMove);

            const entry = { el: titleEl, body: solBody, btn };
            solBody.addEventListener("beforematch", () => setCodeOpen(entry, true));
            setCodeOpen(entry, false);
            codeBlocks.push(entry);

            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                setCodeOpen(entry, titleEl.classList.contains("is-code-collapsed"));
            });

            titleEl.addEventListener("click", (e) => {
                if (e.target.closest(".code-toggle") || e.target.closest(".headerlink")) return;
                setCodeOpen(entry, titleEl.classList.contains("is-code-collapsed"));
            });
        } else {
            const body = document.createElement("div");
            body.className = "code-body";
            body.append(...panes);
            wrap.append(body);

            bar.append(btn);

            const entry = { el: wrap, body, btn };
            body.addEventListener("beforematch", () => setCodeOpen(entry, true));
            setCodeOpen(entry, false);
            codeBlocks.push(entry);

            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                setCodeOpen(entry, wrap.classList.contains("is-code-collapsed"));
            });

            bar.addEventListener("click", (e) => {
                if (e.target.closest(".code-toggle")) return;
                if (e.target.closest("button.tab")) {
                    if (wrap.classList.contains("is-code-collapsed")) {
                        setCodeOpen(entry, true);
                    }
                    return;
                }
                setCodeOpen(entry, wrap.classList.contains("is-code-collapsed"));
            });
        }
    });

    // 2. Wrap question description elements that appear before the first solution/code
    document.querySelectorAll(".worked").forEach((card) => {
        const container = card.querySelector(":scope > .worked-body") || card;
        const firstSol = container.querySelector(":scope > .solution-title-toggle, :scope > .code-tabs");
        if (!firstSol) return;

        const descNodes = [];
        for (const child of [...container.children]) {
            if (child === firstSol) break;
            if (
                child.tagName === "B" ||
                child.classList.contains("worked-q") ||
                child.classList.contains("worked-arrow") ||
                child.classList.contains("viz") ||
                child.classList.contains("cs-diagram") ||
                child.classList.contains("question-desc")
            ) {
                continue;
            }
            descNodes.push(child);
        }

        if (descNodes.length) {
            const descWrap = document.createElement("div");
            descWrap.className = "question-desc";
            firstSol.before(descWrap);
            descWrap.append(...descNodes);
        }
    });

    // 3. Standalone <pre><code data-lang="..."> outside .code-tabs and .mermaid-fig
    document.querySelectorAll("pre").forEach((pre) => {
        if (pre.closest(".code-tabs") || pre.closest(".mermaid-fig")) return;
        const code = pre.querySelector(":scope > code");
        if (!code) return;

        const lang = code.dataset.lang || "text";
        const label = document.createElement("span");
        label.className = "pre-code-label";
        label.textContent = LANG_NAMES[lang] || lang;

        const btn = makeToggleBtn("pre-code-toggle");
        pre.classList.add("is-collapsible-code");
        pre.prepend(label);
        pre.append(btn);

        const entry = { el: pre, body: code, btn };
        code.addEventListener("beforematch", () => setCodeOpen(entry, true));
        setCodeOpen(entry, false);
        codeBlocks.push(entry);

        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            setCodeOpen(entry, pre.classList.contains("is-code-collapsed"));
        });

        pre.addEventListener("click", (e) => {
            if (!pre.classList.contains("is-code-collapsed")) return;
            if (e.target.closest(".code-toggle")) return;
            setCodeOpen(entry, true);
        });
    });

    // 4. Collapsible animations (.viz)
    const vizBlocks = [];

    const setVizOpen = (entry, open) => {
        entry.el.classList.toggle("is-viz-collapsed", !open);
        entry.btn.setAttribute("aria-expanded", String(open));
        const label = open ? "Hide animation" : "Show animation";
        entry.btn.setAttribute("aria-label", label);
        entry.btn.title = label;
        if (open) {
            entry.body.removeAttribute("hidden");
        } else {
            const playBtn = entry.body.querySelector(".viz-btn.is-primary");
            if (playBtn && playBtn.textContent.trim() === "Pause") {
                playBtn.click();
            }
            entry.body.setAttribute("hidden", "until-found");
        }
    };

    document.querySelectorAll(".viz").forEach((viz) => {
        const head = viz.querySelector(":scope > .viz-head");
        if (!head) return;
        const rest = [...viz.children].filter((child) => child !== head);
        if (!rest.length) return;

        const body = document.createElement("div");
        body.className = "viz-body";
        body.append(...rest);
        viz.append(body);

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "viz-toggle";
        btn.setAttribute("aria-expanded", "false");
        btn.setAttribute("aria-label", "Show animation");
        btn.title = "Show animation";
        btn.innerHTML = TOGGLE_SVG;
        head.append(btn);

        viz.classList.add("is-collapsible-viz");
        const entry = { el: viz, body, btn };
        body.addEventListener("beforematch", () => setVizOpen(entry, true));
        setVizOpen(entry, false);
        vizBlocks.push(entry);

        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            setVizOpen(entry, viz.classList.contains("is-viz-collapsed"));
        });

        head.addEventListener("click", (e) => {
            if (e.target.closest(".viz-toggle") || e.target.closest("select")) return;
            setVizOpen(entry, viz.classList.contains("is-viz-collapsed"));
        });
    });

    // 4b. Group Theory subheadings (h3/h4) into sleek collapsible .theory-block concept cards
    const theoryBlocks = [];

    const setTheoryBlockOpen = (entry, open) => {
        entry.el.classList.toggle("is-theory-collapsed", !open);
        entry.head.setAttribute("aria-expanded", String(open));
        entry.btn.setAttribute("aria-expanded", String(open));
        const label = open ? "Collapse sub-section" : "Expand sub-section";
        entry.btn.setAttribute("aria-label", label);
        entry.btn.title = label;
        if (open) {
            entry.body.removeAttribute("hidden");
        } else {
            entry.body.setAttribute("hidden", "until-found");
        }
    };

    const theoryBodies = new Set([
        ...document.querySelectorAll('.part-section:has(.ind-theory) > .part-body'),
        ...document.querySelectorAll('.part-body[id$="-theory"]'),
    ]);

    theoryBodies.forEach((partBody) => {
        const hasH3 = Boolean(partBody.querySelector(":scope > h3"));
        const hasH4 = Boolean(partBody.querySelector(":scope > h4"));
        const headingTag = hasH3 ? "H3" : hasH4 ? "H4" : null;
        if (!headingTag) return;

        const children = [...partBody.children];
        let i = 0;
        while (i < children.length) {
            const node = children[i];
            if (node.tagName !== headingTag) {
                i++;
                continue;
            }

            const block = document.createElement("div");
            block.className = "theory-block";

            const head = document.createElement("div");
            head.className = "theory-block-head";
            head.setAttribute("role", "button");
            head.setAttribute("tabindex", "0");
            head.setAttribute("aria-expanded", "true");

            const pip = document.createElement("span");
            pip.className = "theory-block-pip";
            pip.setAttribute("aria-hidden", "true");

            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "theory-block-toggle";
            btn.setAttribute("aria-expanded", "true");
            btn.setAttribute("aria-label", "Collapse sub-section");
            btn.title = "Collapse sub-section";
            btn.innerHTML = TOGGLE_SVG;

            const body = document.createElement("div");
            body.className = "theory-block-body";

            const bodyNodes = [];
            let j = i + 1;
            while (j < children.length && children[j].tagName !== headingTag) {
                bodyNodes.push(children[j]);
                j++;
            }

            node.before(block);
            head.append(pip, node, btn);
            body.append(...bodyNodes);
            block.append(head, body);

            const entry = { el: block, head, body, btn };
            body.addEventListener("beforematch", () => setTheoryBlockOpen(entry, true));
            setTheoryBlockOpen(entry, true);
            theoryBlocks.push(entry);

            const toggleBlock = () => {
                setTheoryBlockOpen(entry, block.classList.contains("is-theory-collapsed"));
            };

            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                toggleBlock();
            });

            head.addEventListener("click", (e) => {
                if (e.target.closest(".theory-block-toggle") || e.target.closest(".headerlink")) return;
                toggleBlock();
            });

            head.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleBlock();
                }
            });

            i = j;
        }
    });

    // 5. Sync with toolbar Expand All / Collapse All and #hash deep links
    document.addEventListener("click", (e) => {
        const action = e.target.closest("[data-course-action]")?.dataset.courseAction;
        if (action === "expand-all") {
            codeBlocks.forEach((entry) => setCodeOpen(entry, true));
            vizBlocks.forEach((entry) => setVizOpen(entry, true));
            theoryBlocks.forEach((entry) => setTheoryBlockOpen(entry, true));
        } else if (action === "collapse-all") {
            codeBlocks.forEach((entry) => setCodeOpen(entry, false));
            vizBlocks.forEach((entry) => setVizOpen(entry, false));
        }
    });

    const openHashLeaf = () => {
        const id = decodeURIComponent(window.location.hash.slice(1));
        if (!id) return;
        const target = document.getElementById(id);
        if (!target) return;
        const codeEntry = codeBlocks.find(
            (entry) => entry.el === target || entry.el.contains(target) || entry.body.contains(target)
        );
        if (codeEntry) setCodeOpen(codeEntry, true);
        const vizEntry = vizBlocks.find(
            (entry) => entry.el === target || entry.body.contains(target)
        );
        if (vizEntry) setVizOpen(vizEntry, true);
        const theoryEntry = theoryBlocks.find(
            (entry) => entry.el === target || entry.el.contains(target) || entry.body.contains(target)
        );
        if (theoryEntry) setTheoryBlockOpen(theoryEntry, true);
    };
    openHashLeaf();
    window.addEventListener("hashchange", openHashLeaf);
})();

/* === UNIT TOC SYNC START === */
(() => {
    const tocList = document.querySelector(".topic-menu .table-of-contents");
    if (!tocList) return;

    if (!tocList.querySelector("li.toc-unit-heading")) {
        const dividers = [...document.querySelectorAll("article.study .unit-divider")];
        dividers.forEach((div) => {
            let nextEl = div.nextElementSibling;
            while (nextEl && !nextEl.classList.contains("topic-section") && !nextEl.classList.contains("unit-divider")) {
                nextEl = nextEl.nextElementSibling;
            }
            if (!nextEl || !nextEl.classList.contains("topic-section")) return;
            const h2 = nextEl.querySelector("h2[id]");
            if (!h2) return;
            const topicLink = tocList.querySelector(`a[href="#${CSS.escape(h2.id)}"]`);
            const topicLi = topicLink?.closest("li");
            if (!topicLi) return;

            const badgeText = div.querySelector(".unit-divider-badge")?.textContent.trim() || "";
            const titleEl = div.querySelector(".unit-divider-title");
            const titleText = titleEl
                ? [...titleEl.childNodes]
                      .filter((n) => n.nodeType === 3 || !n.classList?.contains("headerlink"))
                      .map((n) => n.textContent)
                      .join("")
                      .trim()
                : "";
            if (!badgeText && !titleText) return;

            const unitLi = document.createElement("li");
            unitLi.className = "toc-unit-heading";
            const unitA = document.createElement("a");
            unitA.className = "toc-unit-link";
            unitA.href = div.id ? `#${div.id}` : `#${h2.id}`;
            if (badgeText) {
                const bSpan = document.createElement("span");
                bSpan.className = "toc-unit-badge";
                bSpan.textContent = badgeText;
                unitA.append(bSpan);
            }
            if (titleText) {
                const tSpan = document.createElement("span");
                tSpan.className = "toc-unit-title";
                tSpan.textContent = titleText;
                unitA.append(tSpan);
            }
            unitLi.append(unitA);
            topicLi.before(unitLi);
        });
    }

    const unitLis = [...tocList.querySelectorAll("li.toc-unit-heading")];
    if (!unitLis.length) return;

    const syncActiveUnit = () => {
        const activeLink = tocList.querySelector("li:not(.toc-unit-heading):not(.toc-level-heading) > a.is-active");
        let activeUnit = null;
        if (activeLink) {
            let prev = activeLink.closest("li")?.previousElementSibling;
            while (prev) {
                if (prev.classList.contains("toc-unit-heading")) {
                    activeUnit = prev;
                    break;
                }
                prev = prev.previousElementSibling;
            }
        }
        unitLis.forEach((u) => u.classList.toggle("is-active-unit", u === activeUnit));
    };

    window.addEventListener("scroll", syncActiveUnit, { passive: true });
    syncActiveUnit();
})();
/* === UNIT TOC SYNC END === */
