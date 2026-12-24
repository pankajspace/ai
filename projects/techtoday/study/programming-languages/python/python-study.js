/* ==========================================================================
   TechToday - Design Patterns study guide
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
const SH_KW = new Set(
    ("case do done elif else esac fi for function if in select then time until while export local " +
        "readonly return set unset source sudo").split(" ")
);
const SH_BUILTIN = new Set(
    ("echo cat grep awk sed cut sort uniq head tail wc curl jq mkdir cd ls rm cp mv chmod xargs " +
        "find diff less tree printf test exit python python3 pip pip3 uv poetry pytest ruff mypy " +
        "pyright venv virtualenv activate deactivate which env printenv").split(" ")
);
const YAML_KW = new Set("true false null yes no on off".split(" "));
const YAML_BUILTIN = new Set(
    ("name on jobs steps run uses with needs env if runs-on strategy matrix permissions").split(" ")
);
const INI_KW = new Set("true false on off yes no".split(" "));
const INI_BUILTIN = new Set(
    ("project build-system tool pytest ruff mypy dependencies optional-dependencies scripts " +
        "requires requires-python name version description readme authors license").split(" ")
);
const JSON_KW = new Set("true false null".split(" "));
const JSON_BUILTIN = new Set(
    ("name version scripts dependencies devDependencies config type url files main").split(" ")
);
const LANG_SPEC = {
    python: [PY_KW, PY_BUILTIN],
    javascript: [JS_KW, JS_BUILTIN],
    typescript: [TS_KW, TS_BUILTIN],
    bash: [SH_KW, SH_BUILTIN],
    yaml: [YAML_KW, YAML_BUILTIN],
    ini: [INI_KW, INI_BUILTIN],
    toml: [INI_KW, INI_BUILTIN],
    json: [JSON_KW, JSON_BUILTIN],
};

const buildTokenizer = (lang) => {
    const hashComment = lang === "python" || lang === "bash" || lang === "yaml" || lang === "ini" || lang === "toml";
    const comment = lang === "json" ? "(?!)" : hashComment ? "#[^\\n]*" : "\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/";
    /* Template literals may nest one level: `<tr>${cells.map((c) => `<td>${c}</td>`)}</tr>`. */
    const tplInner = "`(?:\\\\[\\s\\S]|[^`\\\\])*`";
    const tpl = "`(?:\\\\[\\s\\S]|\\$\\{(?:" + tplInner + "|\\{[^{}]*\\}|[^{}`])*\\}|[^`\\\\])*`";
    const strings =
        lang === "python"
            ? "[rbfu]{0,2}\"\"\"[\\s\\S]*?\"\"\"|[rbfu]{0,2}'''[\\s\\S]*?'''|[rbfu]{0,2}\"(?:\\\\.|[^\"\\\\])*\"|[rbfu]{0,2}'(?:\\\\.|[^'\\\\])*'"
            : tpl + "|\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\])*'";
    /* JS/TS regex literals, so quotes inside /[&<>"']/g don't open a string. "(?!)" never matches. */
    const regex = (hashComment || lang === "json") ? "(?!)" : "\\/(?![*/])(?:\\\\.|\\[(?:\\\\.|[^\\]\\\\\\n])*\\]|[^/\\\\\\n\\[])+\\/[dgimsuvy]*";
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
    bash: "Bash",
    json: "JSON",
    toml: "TOML",
    yaml: "YAML",
    ini: "INI",
    typescript: "TypeScript",
    javascript: "JavaScript",
    text: "Output",
};
const LANG_KEY = "tt-python-lang";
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

const nodeHTML = (x, y, label, state = "n-idle", r = 20, sub = "") => {
    const dark = state !== "n-idle" ? " n-label-dark" : "";
    return (
        `<circle cx="${x}" cy="${y}" r="${r}" class="${state}" stroke-width="2"/>` +
        `<text x="${x}" y="${y}" class="n-label${dark}">${esc(label)}</text>` +
        (sub ? `<text x="${x}" y="${y + r + 14}" class="n-sub">${esc(sub)}</text>` : "")
    );
};

const edgeHTML = (x1, y1, x2, y2, state = "e-idle") =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${state}"/>`;

const clone = (a) => a.slice();

/* ---- shared shapes ---- */

const boxHTML = (x, y, w, h, label, state = "n-idle", sub = "") => {
    const dark = state !== "n-idle" ? " n-label-dark" : "";
    return (
        `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" class="${state}" stroke-width="2"/>` +
        `<text x="${x + w / 2}" y="${y + h / 2}" class="n-label${dark}">${esc(label)}</text>` +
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
                    .map((it) => {
                        const cls = it.cls || it.state;
                        return `<div class="pane-item${cls ? ` ${cls}` : ""}">${esc(it.text)}</div>`;
                    })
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
   Python widgets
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


/* ---- 1. CPython execution pipeline ---- */
VIZ["py-exec-pipeline"] = {
    title: "CPython execution pipeline: .py to running VM",
    legend: [["lg-act", "current stage"], ["lg-done", "completed"], ["lg-idle", "waiting"]],
    build() {
        const nodes = {
            src:  { x: 16,  y: 62, w: 120, h: 56, label: "app.py", sub: "source text" },
            ast:  { x: 176, y: 62, w: 120, h: 56, label: "Lexer & AST", sub: "syntax tree" },
            pyc:  { x: 336, y: 62, w: 128, h: 56, label: "Bytecode", sub: "__pycache__/*.pyc" },
            vm:   { x: 504, y: 62, w: 120, h: 56, label: "CPython VM", sub: "eval loop" },
        };
        const edges = [
            { a: "src", b: "ast", id: "e1", label: "parse" },
            { a: "ast", b: "pyc", id: "e2", label: "compile" },
            { a: "pyc", b: "vm",  id: "e3", label: "exec" },
        ];
        const f = (st, note) => ({ stage: scene(640, 180, nodes, edges, st), note });
        return [
            f({}, "Running <code>python3 app.py</code> feeds your source file through four stages."),
            f({ n: { src: "n-act" } }, "CPython reads <code>app.py</code> as UTF-8 text from disk."),
            f({ n: { src: "n-done", ast: "n-act" }, e: { e1: "e-act" } }, "The tokenizer strips <code>#</code> comments and parses indentation into an <b>AST</b>."),
            f({ n: { src: "n-done", ast: "n-done", pyc: "n-act" }, e: { e1: "e-done", e2: "e-act" } }, "The compiler turns the AST into compact <b>bytecode</b> instructions (cached in <code>.pyc</code> for imports)."),
            f({ n: { src: "n-done", ast: "n-done", pyc: "n-done", vm: "n-act" }, e: { e1: "e-done", e2: "e-done", e3: "e-act" } }, "The CPython Virtual Machine executes bytecode top to bottom — <code>def</code> and <code>class</code> run here."),
            f({ n: { src: "n-done", ast: "n-done", pyc: "n-done", vm: "n-done" }, e: { e1: "e-done", e2: "e-done", e3: "e-done" } }, "<b>Conclusion.</b> CPython compiles to bytecode automatically and interprets it in one step — instant iteration, with runtime type checking."),
        ];
    },
};

/* ---- 2. Name binding: mutable alias vs immutable rebind ---- */
VIZ["name-binding"] = {
    title: "Variables are sticky labels pointing to heap objects",
    legend: [["lg-act", "bound / updated"], ["lg-done", "shared / unchanged"], ["lg-out", "mutated in place"]],
    options: [
        { value: "mutable", label: "Mutable list (alias)" },
        { value: "immutable", label: "Immutable int (rebind)" },
    ],
    build(opt = "mutable") {
        if (opt === "immutable") {
            const nodes = {
                x: { x: 40,  y: 34, w: 120, h: 46, label: "name: x", sub: "local frame" },
                y: { x: 40,  y: 112, w: 120, h: 46, label: "name: y", sub: "local frame" },
                o1: { x: 310, y: 34, w: 180, h: 46, label: "int(10)", sub: "immutable · refcnt=1" },
                o2: { x: 310, y: 112, w: 180, h: 46, label: "int(11)", sub: "new object · refcnt=1" },
            };
            const edges = [
                { a: "x", b: "o1", id: "xo1", label: "binds" },
                { a: "y", b: "o1", id: "yo1", label: "alias" },
                { a: "y", b: "o2", id: "yo2", label: "rebinds" },
            ];
            const f = (st, note) => ({ stage: scene(540, 190, nodes, edges, st), note });
            return [
                f({ n: { y: "n-ghost", o2: "hide" }, e: { yo1: "hide", yo2: "hide" } }, "Setup: local frame on the left, heap objects on the right."),
                f({ n: { x: "n-act", o1: "n-act", y: "n-ghost", o2: "hide" }, e: { xo1: "e-act", yo1: "hide", yo2: "hide" } }, "<code>x = 10</code> allocates <code>int(10)</code> on the heap and attaches label <code>x</code>."),
                f({ n: { x: "n-done", y: "n-act", o1: "n-done", o2: "hide" }, e: { xo1: "e-done", yo1: "e-act", yo2: "hide" }, sub: { o1: "immutable · refcnt=2" } }, "<code>y = x</code> does NOT copy 10 — it attaches label <code>y</code> to the same object."),
                f({ n: { x: "n-done", y: "n-act", o1: "n-done", o2: "n-act" }, e: { xo1: "e-done", yo1: "hide", yo2: "e-act" }, sub: { o1: "immutable · refcnt=1" } }, "<code>y = y + 1</code> cannot change <code>int(10)</code>; it creates a new <code>int(11)</code> and moves label <code>y</code>."),
                f({ n: { x: "n-done", y: "n-done", o1: "n-done", o2: "n-done" }, e: { xo1: "e-done", yo1: "hide", yo2: "e-done" } }, "<b>Conclusion.</b> Rebinding an immutable never affects aliases: <code>x</code> stays <code>10</code> while <code>y</code> is <code>11</code>."),
            ];
        }
        const nodes = {
            a: { x: 40,  y: 34, w: 120, h: 46, label: "name: a", sub: "local frame" },
            b: { x: 40,  y: 112, w: 120, h: 46, label: "name: b", sub: "local frame" },
            lst: { x: 300, y: 70, w: 200, h: 56, label: "list [1, 2]", sub: "mutable · refcnt=1" },
        };
        const edges = [
            { a: "a", b: "lst", id: "al", label: "binds" },
            { a: "b", b: "lst", id: "bl", label: "alias" },
        ];
        const f = (st, note) => ({ stage: scene(540, 190, nodes, edges, st), note });
        return [
            f({ n: { b: "n-ghost" }, e: { bl: "hide" } }, "Setup: names live in your frame; objects live on the heap."),
            f({ n: { a: "n-act", lst: "n-act", b: "n-ghost" }, e: { al: "e-act", bl: "hide" } }, "<code>a = [1, 2]</code> creates one list object and binds <code>a</code> to it."),
            f({ n: { a: "n-done", b: "n-act", lst: "n-done" }, e: { al: "e-done", bl: "e-act" }, sub: { lst: "mutable · refcnt=2" } }, "<code>b = a</code> attaches a second sticky label to the <b>same</b> list object."),
            f({ n: { a: "n-done", b: "n-act", lst: "n-out" }, e: { al: "e-done", bl: "e-act" }, label: { lst: "list [1, 2, 3]" }, sub: { lst: "mutated in place!" } }, "<code>b.append(3)</code> mutates the shared list in place — both <code>a</code> and <code>b</code> see <code>[1, 2, 3]</code>."),
            f({ n: { a: "n-done", b: "n-done", lst: "n-out" }, e: { al: "e-done", bl: "e-done" }, label: { lst: "list [1, 2, 3]" }, sub: { lst: "shared by a and b" } }, "<b>Conclusion.</b> Assignment never copies. Call <code>a.copy()</code> when you need an independent list."),
        ];
    },
};

/* ---- 3. Short-circuit evaluation ---- */
VIZ["short-circuit"] = {
    title: "Short-circuit evaluation returns the deciding operand",
    legend: [["lg-cmp", "checking truthiness"], ["lg-done", "returned operand"], ["lg-out", "skipped"]],
    build() {
        const nodes = {
            e1: { x: 20,  y: 62, w: 120, h: 56, label: '""', sub: "username (falsy)" },
            e2: { x: 185, y: 62, w: 120, h: 56, label: '"Guest"', sub: "fallback (truthy)" },
            e3: { x: 350, y: 62, w: 130, h: 56, label: "expensive()", sub: "never called" },
            out: { x: 520, y: 62, w: 105, h: 56, label: "Result", sub: "?" },
        };
        const edges = [
            { a: "e1", b: "e2", id: "s1", label: "or" },
            { a: "e2", b: "e3", id: "s2", label: "or" },
            { a: "e2", b: "out", id: "s3", label: "returns" },
        ];
        const f = (st, note) => ({ stage: scene(640, 180, nodes, edges, st), note });
        return [
            f({ e: { s3: "hide" } }, 'Evaluating <code>username or "Guest" or expensive()</code> left to right.'),
            f({ n: { e1: "n-cmp" }, e: { s3: "hide" } }, 'Check operand 1: <code>""</code> is empty, so <code>bool("")</code> is <code>False</code>. Keep going.'),
            f({ n: { e1: "n-idle", e2: "n-cmp" }, e: { s1: "e-act", s3: "hide" } }, 'Check operand 2: <code>"Guest"</code> is non-empty, so <code>bool("Guest")</code> is <code>True</code>!'),
            f({ n: { e2: "n-done", e3: "n-out", out: "n-done" }, e: { s1: "e-done", s2: "hide", s3: "e-done" }, sub: { out: '"Guest"' } }, 'Short-circuit! <code>expensive()</code> is skipped completely and <code>"Guest"</code> is returned.'),
            f({ n: { e2: "n-done", e3: "n-out", out: "n-done" }, e: { s1: "e-done", s2: "hide", s3: "e-done" }, sub: { out: '"Guest"' } }, "<b>Conclusion.</b> <code>or</code>/<code>and</code> stop at the first deciding value and return that value itself, saving work and guarding against errors."),
        ];
    },
};

/* ---- 4. String indexing & slicing ---- */
VIZ["string-slicing"] = {
    title: 'String slicing: word = "Python" -> word[1:5:2]',
    legend: [["lg-cmp", "visiting index"], ["lg-done", "picked into slice"], ["lg-idle", "skipped"]],
    build() {
        const chars = ["P", "y", "t", "h", "o", "n"];
        const tags = { 0: "0 / -6", 1: "1 / -5", 2: "2 / -4", 3: "3 / -3", 4: "4 / -2", 5: "5 / -1" };
        const f = (marks, note) => ({ stage: cellsHTML(chars, marks, tags), note });
        return [
            f({}, 'String <code>"Python"</code> has positive indices <code>0..5</code> and negative indices <code>-6..-1</code>.'),
            f({ 1: "is-window", 2: "is-window", 3: "is-window", 4: "is-window" }, "Slice <code>[1:5:2]</code> selects the half-open window <code>[1, 5)</code> — index <code>5</code> is excluded."),
            f({ 1: "is-active", 2: "is-window", 3: "is-window", 4: "is-window" }, "Start at index <code>1</code>: pick <code>'y'</code>."),
            f({ 1: "is-done", 2: "is-dim", 3: "is-active", 4: "is-window" }, "Step by <code>+2</code> to index <code>3</code>: pick <code>'h'</code>."),
            f({ 1: "is-done", 2: "is-dim", 3: "is-done", 4: "is-dim", 5: "is-out" }, "Next index <code>5</code> reaches stop bound — loop ends. New string <code>\"yh\"</code> returned."),
            f({ 1: "is-done", 3: "is-done" }, "<b>Conclusion.</b> Slicing is always half-open <code>[start:stop:step]</code> and returns a new string without mutating the original."),
        ];
    },
};

/* ---- 5. Control flow branching ---- */
VIZ["control-flow"] = {
    title: "if / elif / else: first matching branch wins",
    legend: [["lg-cmp", "testing condition"], ["lg-done", "taken branch"], ["lg-out", "false / skipped"]],
    build() {
        const lines = [
            "def classify(status):   # status = 404",
            "    if 200 <= status < 300:",
            '        return "success"',
            "    elif 400 <= status < 500:",
            '        return "client_error"',
            "    elif status >= 500:",
            '        return "server_error"',
            "    else:",
            '        return "other"',
        ];
        const f = (m, note) => ({ stage: codeHTML(lines, m), note });
        return [
            f({ 0: "is-act" }, "Call <code>classify(404)</code>. Conditions are evaluated strictly top to bottom."),
            f({ 1: "is-cmp" }, "Test <code>200 <= 404 < 300</code> → <code>False</code>. Skip its body."),
            f({ 1: "is-out", 3: "is-cmp" }, "Test <code>400 <= 404 < 500</code> → <code>True</code>!"),
            f({ 3: "is-done", 4: "is-act" }, 'Execute body and return <code>"client_error"</code>.'),
            f({ 4: "is-done", 5: "is-out", 7: "is-out" }, "Remaining <code>elif</code>/<code>else</code> branches are never tested — zero fall-through."),
            f({ 4: "is-done" }, "<b>Conclusion.</b> Order mutually exclusive branches from most specific (or most common) to general; use early returns to stay flat."),
        ];
    },
};

/* ---- 6. Loop iteration with enumerate & else ---- */
VIZ["loop-iteration"] = {
    title: "for / else loop: else runs only if break never triggers",
    legend: [["lg-cmp", "checking element"], ["lg-done", "passed / else ran"], ["lg-out", "skipped"]],
    build() {
        const nums = [2, 4, 6, 8];
        const tags = { 0: "i=0", 1: "i=1", 2: "i=2", 3: "i=3" };
        const f = (m, note) => ({ stage: cellsHTML(nums, m, tags), note });
        return [
            f({}, "Searching <code>[2, 4, 6, 8]</code> for an odd number using <code>for ... else</code>."),
            f({ 0: "is-cmp" }, "<code>i=0, n=2</code>: <code>2 % 2 != 0</code> is <code>False</code>."),
            f({ 0: "is-done", 1: "is-cmp" }, "<code>i=1, n=4</code>: <code>4 % 2 != 0</code> is <code>False</code>."),
            f({ 0: "is-done", 1: "is-done", 2: "is-cmp" }, "<code>i=2, n=6</code>: <code>6 % 2 != 0</code> is <code>False</code>."),
            f({ 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-cmp" }, "<code>i=3, n=8</code>: <code>8 % 2 != 0</code> is <code>False</code>."),
            f({ 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done" }, '<b>Conclusion.</b> Loop exhausted without hitting <code>break</code> → <code>else:</code> runs and prints <code>"All even"</code>. Think of loop <code>else</code> as "no-break".'),
        ];
    },
};

/* ---- 7. List dynamic array resize ---- */
VIZ["list-resize"] = {
    title: "List append() amortized O(1) via geometric overallocation",
    legend: [["lg-act", "appending"], ["lg-done", "occupied slot"], ["lg-idle", "pre-allocated spare"]],
    build() {
        const f = (arr, m, t, note) => ({ stage: cellsHTML(arr, m, t), note });
        return [
            f(["10", "20", "30", "·"], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-ghost" }, { 3: "spare" }, "List of length 3 inside a backing C array of capacity 4 (1 spare slot)."),
            f(["10", "20", "30", "40"], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-active" }, { 3: "O(1)" }, "<code>append(40)</code> drops straight into the spare slot — instant <code>O(1)</code>."),
            f(["10", "20", "30", "40"], { 0: "is-cmp", 1: "is-cmp", 2: "is-cmp", 3: "is-cmp" }, {}, "Now capacity is full (4/4). Next <code>append(50)</code> triggers a resize!"),
            f(["10", "20", "30", "40", "50", "·", "·", "·"], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done", 4: "is-active", 5: "is-ghost", 6: "is-ghost", 7: "is-ghost" }, { 4: "new", 7: "cap=8" }, "CPython allocates a larger array (cap 8), copies the 4 pointers, and writes <code>50</code>."),
            f(["10", "20", "30", "40", "50", "60", "·", "·"], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done", 4: "is-done", 5: "is-active", 6: "is-ghost", 7: "is-ghost" }, { 5: "O(1)" }, "Subsequent appends are <code>O(1)</code> again until capacity 8 fills."),
            f(["10", "20", "30", "40", "50", "60", "·", "·"], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done", 4: "is-done", 5: "is-done", 6: "is-ghost", 7: "is-ghost" }, {}, "<b>Conclusion.</b> Overallocation spreads resize cost across many appends so <code>append()</code> is <code>O(1)</code> amortized, while <code>insert(0)</code> always shifts all elements in <code>O(n)</code>."),
        ];
    },
};

/* ---- 8. Dict hash table lookup ---- */
VIZ["dict-hash-lookup"] = {
    title: 'Dict O(1) lookup: user["role"]',
    legend: [["lg-act", "hashing / probing"], ["lg-done", "key matched"], ["lg-idle", "other buckets"]],
    build() {
        const nodes = {
            key: { x: 20,  y: 72, w: 120, h: 50, label: '"role"', sub: "lookup key" },
            hfn: { x: 185, y: 72, w: 130, h: 50, label: "hash(key) % 4", sub: "slot index" },
            b0:  { x: 375, y: 12, w: 230, h: 36, label: '0: "name" -> "Ana"' },
            b1:  { x: 375, y: 56, w: 230, h: 36, label: "1: <empty>" },
            b2:  { x: 375, y: 100, w: 230, h: 36, label: '2: "role" -> "admin"' },
            b3:  { x: 375, y: 144, w: 230, h: 36, label: "3: <empty>" },
        };
        const edges = [
            { a: "key", b: "hfn", id: "e1", label: "hash" },
            { a: "hfn", b: "b2",  id: "e2", label: "slot 2" },
        ];
        const f = (st, note) => ({ stage: scene(630, 194, nodes, edges, st), note });
        return [
            f({ e: { e2: "hide" } }, 'Looking up <code>user["role"]</code> without scanning every entry.'),
            f({ n: { key: "n-act", hfn: "n-act" }, e: { e1: "e-act", e2: "hide" } }, 'CPython hashes <code>"role"</code> and masks the hash to table index <code>2</code>.'),
            f({ n: { key: "n-done", hfn: "n-done", b2: "n-cmp" }, e: { e1: "e-done", e2: "e-act" } }, 'Jump directly to bucket <code>2</code> and verify key equality (<code>"role" == "role"</code>).'),
            f({ n: { key: "n-done", hfn: "n-done", b2: "n-done" }, e: { e1: "e-done", e2: "e-done" } }, 'Match! Return <code>"admin"</code> in <code>O(1)</code> average time.'),
            f({ n: { key: "n-done", hfn: "n-done", b2: "n-done" }, e: { e1: "e-done", e2: "e-done" } }, "<b>Conclusion.</b> Hashing turns key lookup into direct bucket indexing — which is why keys must be hashable (immutable)."),
        ];
    },
};

/* ---- 9. Comprehension filter + transform pipeline ---- */
VIZ["comprehension-pipeline"] = {
    title: "Comprehension pipeline: [n * n for n in [1, 2, 3, 4] if n % 2 == 0]",
    legend: [["lg-cmp", "testing filter"], ["lg-out", "filtered out"], ["lg-done", "appended to result"]],
    build() {
        const mk = (src, flt, out, note) => ({
            stage: panesHTML([
                { title: "Input", items: src },
                { title: "if n % 2 == 0", items: flt },
                { title: "Output (n * n)", items: out },
            ]),
            note,
        });
        return [
            mk([{ text: "1" }, { text: "2" }, { text: "3" }, { text: "4" }], [], [], "Start with input <code>[1, 2, 3, 4]</code> and an empty result list."),
            mk([{ text: "1", state: "is-cmp" }, { text: "2" }, { text: "3" }, { text: "4" }], [{ text: "1 % 2 == 0 -> False", state: "is-out" }], [], "<code>n = 1</code> fails the filter and is dropped."),
            mk([{ text: "1", state: "is-ghost" }, { text: "2", state: "is-act" }, { text: "3" }, { text: "4" }], [{ text: "2 % 2 == 0 -> True", state: "is-done" }], [{ text: "4", state: "is-done" }], "<code>n = 2</code> passes! Transform <code>2 * 2 = 4</code> and append."),
            mk([{ text: "1", state: "is-ghost" }, { text: "2", state: "is-ghost" }, { text: "3", state: "is-cmp" }, { text: "4" }], [{ text: "3 % 2 == 0 -> False", state: "is-out" }], [{ text: "4", state: "is-done" }], "<code>n = 3</code> fails the filter and is dropped."),
            mk([{ text: "1", state: "is-ghost" }, { text: "2", state: "is-ghost" }, { text: "3", state: "is-ghost" }, { text: "4", state: "is-act" }], [{ text: "4 % 2 == 0 -> True", state: "is-done" }], [{ text: "4", state: "is-done" }, { text: "16", state: "is-done" }], "<code>n = 4</code> passes! Transform <code>4 * 2 -> 16</code> and append."),
            mk([{ text: "done", state: "is-done" }], [], [{ text: "4", state: "is-done" }, { text: "16", state: "is-done" }], "<b>Conclusion.</b> A comprehension streams items through filter -> transform -> <code>LIST_APPEND</code> in one fast, readable expression."),
        ];
    },
};

/* ---- 10. Mutable default argument bug vs fix ---- */
VIZ["call-stack-defaults"] = {
    title: "Default arguments are evaluated once at def time",
    legend: [["lg-act", "current call"], ["lg-out", "shared list mutated!"], ["lg-done", "fresh list"]],
    options: [
        { value: "bug", label: "Bug: items=[]" },
        { value: "fix", label: "Fix: items=None" },
    ],
    build(opt = "bug") {
        if (opt === "fix") {
            const mk = (c1, c2, heap, note) => ({
                stage: panesHTML([
                    { title: "Call 1: good(1)", items: c1 },
                    { title: "Call 2: good(2)", items: c2 },
                    { title: "Heap lists", items: heap },
                ]),
                note,
            });
            return [
                mk([], [], [{ text: "default = None", state: "is-done" }], "<code>def good(val, items=None):</code> stores immutable <code>None</code> as the default."),
                mk([{ text: "items is None -> []", state: "is-act" }], [], [{ text: "list#1: [1]", state: "is-done" }], "Call 1 creates a brand-new <code>list#1</code> and appends <code>1</code>."),
                mk([{ text: "returned [1]", state: "is-done" }], [{ text: "items is None -> []", state: "is-act" }], [{ text: "list#1: [1]", state: "is-done" }, { text: "list#2: [2]", state: "is-done" }], "Call 2 sees <code>None</code> again, allocates a fresh <code>list#2</code>, and appends <code>2</code>."),
                mk([{ text: "[1]", state: "is-done" }], [{ text: "[2]", state: "is-done" }], [{ text: "list#1: [1]", state: "is-done" }, { text: "list#2: [2]", state: "is-done" }], "<b>Conclusion.</b> Always use <code>None</code> as the sentinel default and instantiate mutable containers inside the function body."),
            ];
        }
        const mk = (fnObj, call, note) => ({
            stage: panesHTML([
                { title: "bad.__defaults__", items: fnObj },
                { title: "Calls", items: call },
            ]),
            note,
        });
        return [
            mk([{ text: "list#0: []", state: "is-act" }], [], "When <code>def bad(val, items=[]):</code> runs, Python creates <b>one</b> list and saves it in <code>bad.__defaults__</code>."),
            mk([{ text: "list#0: [1]", state: "is-out" }], [{ text: "bad(1) -> [1]", state: "is-act" }], "Call 1 mutates <code>list#0</code> in place to <code>[1]</code>."),
            mk([{ text: "list#0: [1, 2]", state: "is-out" }], [{ text: "bad(1) -> [1]", state: "is-done" }, { text: "bad(2) -> [1, 2] !", state: "is-out" }], "Call 2 reuses the <b>exact same</b> <code>list#0</code> — leaking state from Call 1!"),
            mk([{ text: "list#0: [1, 2]", state: "is-out" }], [{ text: "Switch to Fix tab ->", state: "is-done" }], "<b>Conclusion.</b> Never put <code>[]</code> or <code>{}</code> in a default parameter; switch to the <b>Fix</b> variant to see the safe pattern."),
        ];
    },
};

/* ---- 11. Class & instance attribute lookup ---- */
VIZ["class-instance-lookup"] = {
    title: "Attribute lookup: instance __dict__ -> class -> parent",
    legend: [["lg-cmp", "checking"], ["lg-done", "found"], ["lg-idle", "not checked"]],
    build() {
        const nodes = {
            inst: { x: 20,  y: 55, w: 175, h: 72, label: "acct (SavingsAccount)", sub: "owner='Ana', balance=150" },
            cls:  { x: 235, y: 55, w: 175, h: 72, label: "SavingsAccount", sub: "apply_interest()" },
            base: { x: 450, y: 55, w: 175, h: 72, label: "BankAccount", sub: "currency='USD', deposit()" },
        };
        const edges = [
            { a: "inst", b: "cls",  id: "e1", label: "__class__" },
            { a: "cls",  b: "base", id: "e2", label: "inherits" },
        ];
        const f = (st, note) => ({ stage: scene(640, 180, nodes, edges, st), note });
        return [
            f({}, "Evaluating <code>acct.currency</code> on a <code>SavingsAccount</code> instance."),
            f({ n: { inst: "n-cmp" } }, "Step 1: Check <code>acct.__dict__</code> — has <code>owner</code> and <code>balance</code>, not <code>currency</code>."),
            f({ n: { inst: "n-idle", cls: "n-cmp" }, e: { e1: "e-act" } }, "Step 2: Check <code>SavingsAccount.__dict__</code> — not found there either."),
            f({ n: { cls: "n-idle", base: "n-done" }, e: { e1: "e-done", e2: "e-done" } }, "Step 3: Check parent <code>BankAccount.__dict__</code> — found <code>currency = 'USD'</code>!"),
            f({ n: { base: "n-done" }, e: { e1: "e-done", e2: "e-done" } }, "<b>Conclusion.</b> Instance attributes shadow class attributes; methods and shared constants live once on the class rather than being copied per instance."),
        ];
    },
};

/* ---- 12. Exception propagation up the call stack ---- */
VIZ["exception-propagation"] = {
    title: "Exception unwinding: try -> except -> finally",
    legend: [["lg-act", "executing"], ["lg-out", "exception raised"], ["lg-done", "caught / cleaned up"]],
    build() {
        const nodes = {
            main:  { x: 30,  y: 58, w: 165, h: 66, label: "parse_port('abc')", sub: "try / except / finally" },
            inner: { x: 245, y: 58, w: 150, h: 66, label: "int('abc')", sub: "raises ValueError" },
            hand:  { x: 445, y: 20, w: 170, h: 52, label: "except ValueError", sub: "handles error" },
            fin:   { x: 445, y: 98, w: 170, h: 52, label: "finally:", sub: "always runs" },
        };
        const edges = [
            { a: "main",  b: "inner", id: "e1", label: "call" },
            { a: "inner", b: "hand",  id: "e2", label: "unwind" },
            { a: "hand",  b: "fin",   id: "e3", label: "then" },
        ];
        const f = (st, note) => ({ stage: scene(640, 174, nodes, edges, st), note });
        return [
            f({}, "Entering <code>try: port = int('abc')</code>."),
            f({ n: { main: "n-act", inner: "n-act" }, e: { e1: "e-act" } }, "<code>parse_port</code> calls <code>int('abc')</code> inside the <code>try</code> block."),
            f({ n: { inner: "n-out" }, e: { e1: "e-done" } }, "<code>int('abc')</code> raises <code>ValueError</code> — normal execution stops immediately."),
            f({ n: { inner: "n-out", hand: "n-done" }, e: { e2: "e-act" } }, "Stack unwinds to matching <code>except ValueError</code>; <code>else:</code> is skipped."),
            f({ n: { hand: "n-done", fin: "n-act" }, e: { e2: "e-done", e3: "e-act" } }, "<code>finally:</code> executes regardless of whether an exception happened."),
            f({ n: { hand: "n-done", fin: "n-done" }, e: { e2: "e-done", e3: "e-done" } }, "<b>Conclusion.</b> Catch specific exceptions so unexpected bugs still surface; put guaranteed cleanup in <code>finally</code> or a <code>with</code> block."),
        ];
    },
};

/* ---- 13. Context manager file lifecycle ---- */
VIZ["context-manager-file"] = {
    title: "with open(...) guarantees file.close() even on error",
    legend: [["lg-act", "active step"], ["lg-out", "error in body"], ["lg-done", "closed safely"]],
    build() {
        const nodes = {
            enter: { x: 20,  y: 62, w: 145, h: 56, label: "__enter__()", sub: "open OS file handle" },
            body:  { x: 205, y: 62, w: 175, h: 56, label: "with body", sub: "read / parse JSON" },
            exit:  { x: 420, y: 62, w: 195, h: 56, label: "__exit__(exc...)", sub: "flush & close handle" },
        };
        const edges = [
            { a: "enter", b: "body", id: "e1", label: "as f" },
            { a: "body",  b: "exit", id: "e2", label: "always" },
        ];
        const f = (st, note) => ({ stage: scene(635, 180, nodes, edges, st), note });
        return [
            f({}, "Entering <code>with cfg.open('r', encoding='utf-8') as f:</code>."),
            f({ n: { enter: "n-act" } }, "<code>__enter__()</code> opens the file descriptor and binds it to <code>f</code>."),
            f({ n: { enter: "n-done", body: "n-act" }, e: { e1: "e-act" } }, "Your code reads from <code>f</code> inside the <code>with</code> block."),
            f({ n: { enter: "n-done", body: "n-out" }, e: { e1: "e-done" } }, "Even if <code>json.load(f)</code> raises <code>JSONDecodeError</code> midway..."),
            f({ n: { enter: "n-done", body: "n-out", exit: "n-done" }, e: { e1: "e-done", e2: "e-done" } }, "...Python still calls <code>__exit__()</code> immediately, flushing and closing the OS file descriptor before propagating the error."),
            f({ n: { enter: "n-done", exit: "n-done" }, e: { e1: "e-done", e2: "e-done" } }, "<b>Conclusion.</b> Always use <code>with open(...)</code> — it eliminates leaked file descriptors and truncated writes."),
        ];
    },
};

/* ---- 14. Reference counting + cyclic GC ---- */
VIZ["refcount-gc"] = {
    title: "CPython memory: refcounting + generational cycle GC",
    legend: [["lg-act", "refcount updated"], ["lg-out", "unreachable cycle"], ["lg-done", "freed"]],
    build() {
        const nodes = {
            va: { x: 25,  y: 26, w: 100, h: 42, label: "var: a" },
            vb: { x: 25,  y: 112, w: 100, h: 42, label: "var: b" },
            na: { x: 215, y: 26, w: 165, h: 48, label: "Node A", sub: "refcnt = 1" },
            nb: { x: 215, y: 112, w: 165, h: 48, label: "Node B", sub: "refcnt = 1" },
            gc: { x: 455, y: 66, w: 155, h: 52, label: "Cyclic GC", sub: "gen 0 / 1 / 2" },
        };
        const edges = [
            { a: "va", b: "na", id: "ea" },
            { a: "vb", b: "nb", id: "eb" },
            { a: "na", b: "nb", id: "ab", label: ".peer", off: -10 },
            { a: "nb", b: "na", id: "ba", label: ".peer", off: -10 },
            { a: "gc", b: "na", id: "ga", label: "sweep" },
            { a: "gc", b: "nb", id: "gb" },
        ];
        const f = (st, note) => ({ stage: scene(630, 186, nodes, edges, st), note });
        return [
            f({ e: { ab: "hide", ba: "hide", ga: "hide", gb: "hide" } }, "Two objects <code>Node A</code> and <code>Node B</code> each start with <code>refcnt = 1</code>."),
            f({ n: { na: "n-act", nb: "n-act" }, e: { ab: "e-act", ba: "e-act", ga: "hide", gb: "hide" }, sub: { na: "refcnt = 2", nb: "refcnt = 2" } }, "<code>a.peer = b; b.peer = a</code> creates a cycle — both refcounts rise to <code>2</code>."),
            f({ n: { va: "n-ghost", vb: "n-ghost", na: "n-out", nb: "n-out" }, e: { ea: "hide", eb: "hide", ab: "e-act", ba: "e-act", ga: "hide", gb: "hide" }, sub: { na: "refcnt = 1 (leaked!)", nb: "refcnt = 1 (leaked!)" } }, "<code>del a, b</code> drops external names, yet refcounts stay at <code>1</code> because A and B point to each other."),
            f({ n: { va: "n-ghost", vb: "n-ghost", na: "n-out", nb: "n-out", gc: "n-act" }, e: { ea: "hide", eb: "hide", ab: "e-act", ba: "e-act", ga: "e-act", gb: "e-act" } }, "CPython's <b>generational cyclic GC</b> traces containers and discovers A & B have zero external roots."),
            f({ n: { va: "n-ghost", vb: "n-ghost", na: "n-done", nb: "n-done", gc: "n-done" }, e: { ea: "hide", eb: "hide", ab: "hide", ba: "hide", ga: "e-done", gb: "e-done" }, sub: { na: "freed", nb: "freed" } }, "<b>Conclusion.</b> Refcounting frees acyclic objects immediately; the cyclic GC cleans up unreachable reference cycles."),
        ];
    },
};

/* ---- 15. LEGB & late-binding closure ---- */
VIZ["legb-closure"] = {
    title: "Closures capture variable cells, not snapshot values",
    legend: [["lg-act", "cell / binding"], ["lg-out", "late-binding bug"], ["lg-done", "captured cleanly"]],
    options: [
        { value: "late", label: "Late-binding trap" },
        { value: "fixed", label: "Fix: lambda i=i" },
    ],
    build(opt = "late") {
        if (opt === "fixed") {
            const mk = (fns, call, note) => ({
                stage: panesHTML([
                    { title: "Functions (default arg)", items: fns },
                    { title: "Call results", items: call },
                ]),
                note,
            });
            return [
                mk([{ text: "fn0: default i=0", state: "is-done" }], [], "Iteration 0: default arg <code>i=0</code> is evaluated eagerly and stored on <code>fn0</code>."),
                mk([{ text: "fn0: i=0", state: "is-done" }, { text: "fn1: i=1", state: "is-done" }, { text: "fn2: i=2", state: "is-done" }], [], "Each lambda gets its own snapshot default: <code>0</code>, <code>1</code>, <code>2</code>."),
                mk([{ text: "fn0: i=0", state: "is-done" }, { text: "fn1: i=1", state: "is-done" }, { text: "fn2: i=2", state: "is-done" }], [{ text: "fn0() -> 0", state: "is-done" }, { text: "fn1() -> 1", state: "is-done" }, { text: "fn2() -> 2", state: "is-done" }], "<b>Conclusion.</b> Default arguments bind at definition time, giving <code>[0, 1, 2]</code>."),
            ];
        }
        const mk = (cell, fns, call, note) => ({
            stage: panesHTML([
                { title: "Shared cell i", items: cell },
                { title: "Lambdas", items: fns },
                { title: "Call results", items: call },
            ]),
            note,
        });
        return [
            mk([{ text: "i = 0", state: "is-act" }], [{ text: "fn0 -> cell(i)" }], [], "Loop <code>i = 0</code>: <code>fn0</code> stores a pointer to the shared cell <code>i</code>."),
            mk([{ text: "i = 1", state: "is-act" }], [{ text: "fn0 -> cell(i)" }, { text: "fn1 -> cell(i)" }], [], "Loop <code>i = 1</code>: <code>fn1</code> points to the <b>same</b> cell <code>i</code>."),
            mk([{ text: "i = 2 (final)", state: "is-out" }], [{ text: "fn0 -> cell(i)" }, { text: "fn1 -> cell(i)" }, { text: "fn2 -> cell(i)" }], [], "Loop finishes with <code>cell(i) == 2</code>. None of the lambdas has run yet!"),
            mk([{ text: "i = 2", state: "is-out" }], [{ text: "fn0..fn2 -> 2", state: "is-out" }], [{ text: "[2, 2, 2] !", state: "is-out" }], "<b>Conclusion.</b> All three lambdas read <code>cell(i)</code> at call time and return <code>2</code>. Switch to <b>Fix</b> to capture early."),
        ];
    },
};

/* ---- 16. Function parameter binding ---- */
VIZ["arg-binding"] = {
    title: 'Binding request("GET", "/items", 10, "Accept", retries=3, page=2)',
    legend: [["lg-act", "binding slot"], ["lg-done", "bound"], ["lg-idle", "waiting"]],
    build() {
        const mk = (call, slots, note) => ({
            stage: panesHTML([
                { title: "Call arguments", items: call },
                { title: "Parameter slots", items: slots },
            ]),
            note,
        });
        return [
            mk([{ text: '"GET"' }, { text: '"/items"' }, { text: "10" }, { text: '"Accept"' }, { text: "retries=3" }, { text: "page=2" }], [{ text: "pos-only (/): method, url" }, { text: "std: timeout=5" }, { text: "*headers: ()" }, { text: "kw-only (*): retries=1" }, { text: "**query: {}" }], "Python matches call arguments into 5 ordered parameter zones."),
            mk([{ text: '"GET"', state: "is-act" }, { text: '"/items"', state: "is-act" }, { text: "10" }, { text: '"Accept"' }, { text: "retries=3" }, { text: "page=2" }], [{ text: 'method="GET", url="/items"', state: "is-done" }, { text: "std: timeout=5" }, { text: "*headers: ()" }, { text: "kw-only (*): retries=1" }, { text: "**query: {}" }], "Positional-only params before <code>/</code> bind first; passing them by name would raise <code>TypeError</code>."),
            mk([{ text: "10", state: "is-act" }, { text: '"Accept"', state: "is-act" }, { text: "retries=3" }, { text: "page=2" }], [{ text: 'method="GET", url="/items"', state: "is-done" }, { text: "timeout = 10", state: "is-done" }, { text: 'headers = ("Accept",)', state: "is-done" }, { text: "kw-only (*): retries=1" }, { text: "**query: {}" }], "Standard param binds <code>timeout=10</code>; extra positional args collect into tuple <code>*headers</code>."),
            mk([{ text: "retries=3", state: "is-act" }, { text: "page=2", state: "is-act" }], [{ text: 'method="GET", url="/items"', state: "is-done" }, { text: "timeout = 10", state: "is-done" }, { text: 'headers = ("Accept",)', state: "is-done" }, { text: "retries = 3", state: "is-done" }, { text: "query = {'page': 2}", state: "is-done" }], "<b>Conclusion.</b> Keyword-only params after <code>*</code> bind by name, and leftover keywords sweep into <code>**query</code>."),
        ];
    },
};

/* ---- 17. Structural pattern matching ---- */
VIZ["pattern-matching"] = {
    title: 'match {"type": "click", "pos": [12, 34], "ts": 999}',
    legend: [["lg-cmp", "checking pattern"], ["lg-done", "matched & bound"], ["lg-out", "not reached"]],
    build() {
        const lines = [
            "match event:",
            '    case {"type": "click", "pos": [x, y]} if x >= 0:',
            '        return f"Click at ({x}, {y})"',
            "    case Point(x=0, y=0):",
            '        return "Origin"',
            "    case _:",
            '        return "Unhandled"',
        ];
        const f = (m, note) => ({ stage: codeHTML(lines, m), note });
        return [
            f({ 0: "is-act" }, 'Subject is <code>{"type": "click", "pos": [12, 34], "ts": 999}</code>.'),
            f({ 1: "is-cmp" }, 'Case 1: dict has <code>"type" == "click"</code> and 2-element sequence <code>"pos"</code>; extra key <code>"ts"</code> is ignored!'),
            f({ 1: "is-act" }, "Bind <code>x = 12, y = 34</code>, then evaluate guard <code>if x >= 0</code> -> <code>True</code>."),
            f({ 1: "is-done", 2: "is-done", 3: "is-out", 5: "is-out" }, '<b>Conclusion.</b> Case 1 matches and returns <code>"Click at (12, 34)"</code>; later cases are skipped.'),
        ];
    },
};

/* ---- 18. Unicode code points -> UTF-8 bytes ---- */
VIZ["unicode-utf8"] = {
    title: 'UTF-8 encoding: "café" (4 code points -> 5 bytes)',
    legend: [["lg-act", "encoding char"], ["lg-done", "1-byte ASCII"], ["lg-cmp", "2-byte UTF-8"]],
    build() {
        const mk = (cp, b, note) => ({
            stage: panesHTML([
                { title: "str (Unicode code points)", items: cp },
                { title: "bytes (UTF-8 octets)", items: b },
            ]),
            note,
        });
        return [
            mk([{ text: "'c' U+0063" }, { text: "'a' U+0061" }, { text: "'f' U+0066" }, { text: "'é' U+00E9" }], [], 'In memory, <code>"café"</code> has <code>len(s) == 4</code> Unicode code points.'),
            mk([{ text: "'c' U+0063", state: "is-done" }, { text: "'a' U+0061", state: "is-done" }, { text: "'f' U+0066", state: "is-done" }, { text: "'é' U+00E9" }], [{ text: "0x63", state: "is-done" }, { text: "0x61", state: "is-done" }, { text: "0x66", state: "is-done" }], "ASCII code points (<code>U+0000..U+007F</code>) encode to 1 byte each."),
            mk([{ text: "'c' U+0063", state: "is-done" }, { text: "'a' U+0061", state: "is-done" }, { text: "'f' U+0066", state: "is-done" }, { text: "'é' U+00E9", state: "is-cmp" }], [{ text: "0x63", state: "is-done" }, { text: "0x61", state: "is-done" }, { text: "0x66", state: "is-done" }, { text: "0xc3", state: "is-cmp" }, { text: "0xa9", state: "is-cmp" }], "<code>'é' (U+00E9)</code> needs 2 bytes in UTF-8: <code>\\xc3\\xa9</code>."),
            mk([{ text: "len(str) = 4", state: "is-done" }], [{ text: "len(bytes) = 5", state: "is-cmp" }], "<b>Conclusion.</b> Decode bytes at input boundaries and encode to UTF-8 at output boundaries — never assume 1 char == 1 byte."),
        ];
    },
};

/* ---- 19. C3 MRO diamond & cooperative super() ---- */
VIZ["mro-diamond"] = {
    title: "C3 MRO for Diamond(Left, Right) -> [Diamond, Left, Right, Base]",
    legend: [["lg-act", "active in super()"], ["lg-done", "visited once"], ["lg-idle", "pending"]],
    build() {
        const nodes = {
            D: { x: 250, y: 10,  w: 130, h: 42, label: "1. Diamond" },
            L: { x: 64,  y: 94,  w: 130, h: 42, label: "2. Left" },
            R: { x: 436, y: 94,  w: 130, h: 42, label: "3. Right" },
            B: { x: 250, y: 178, w: 130, h: 42, label: "4. Base" },
        };
        const edges = [
            { a: "D", b: "L", id: "dl", label: "super()" },
            { a: "L", b: "R", id: "lr", label: "super() -> MRO next!", dash: true },
            { a: "R", b: "B", id: "rb", label: "super()" },
            { a: "D", b: "R", id: "dr" },
            { a: "L", b: "B", id: "lb" },
        ];
        const f = (st, note) => ({ stage: scene(630, 232, nodes, edges, st), note });
        return [
            f({ e: { lr: "hide" } }, "Diamond inheritance: both <code>Left</code> and <code>Right</code> inherit from <code>Base</code>."),
            f({ n: { D: "n-act" }, e: { lr: "hide" } }, "Call <code>Diamond().trace()</code> -> starts at <code>Diamond</code>, calls <code>super().trace()</code>."),
            f({ n: { D: "n-done", L: "n-act" }, e: { dl: "e-act", lr: "hide" } }, "Next in MRO is <code>Left</code>. Inside <code>Left</code>, <code>super()</code> does NOT jump to <code>Base</code>..."),
            f({ n: { D: "n-done", L: "n-done", R: "n-act" }, e: { dl: "e-done", lr: "e-act" } }, "...<code>super()</code> steps across to <code>Right</code> (the next class in <code>Diamond.__mro__</code>)!"),
            f({ n: { D: "n-done", L: "n-done", R: "n-done", B: "n-done" }, e: { dl: "e-done", lr: "e-done", rb: "e-done" } }, "<b>Conclusion.</b> C3 MRO visits <code>Base</code> exactly once: <code>['Diamond', 'Left', 'Right', 'Base']</code>."),
        ];
    },
};

/* ---- 20. Dunder dispatch ---- */
VIZ["dunder-dispatch"] = {
    title: "Python Data Model: syntax dispatches to __dunder__ methods",
    legend: [["lg-act", "dispatching"], ["lg-done", "method invoked"]],
    build() {
        const nodes = {
            s1: { x: 30,  y: 16,  w: 170, h: 42, label: "v1 + v2" },
            s2: { x: 30,  y: 74,  w: 170, h: 42, label: "len(playlist)" },
            s3: { x: 30,  y: 132, w: 170, h: 42, label: "double(21)" },
            d1: { x: 360, y: 16,  w: 220, h: 42, label: "Vector.__add__(v1, v2)" },
            d2: { x: 360, y: 74,  w: 220, h: 42, label: "Playlist.__len__(playlist)" },
            d3: { x: 360, y: 132, w: 220, h: 42, label: "Multiplier.__call__(double, 21)" },
        };
        const edges = [
            { a: "s1", b: "d1", id: "e1", label: "dispatches" },
            { a: "s2", b: "d2", id: "e2", label: "dispatches" },
            { a: "s3", b: "d3", id: "e3", label: "dispatches" },
        ];
        const f = (st, note) => ({ stage: scene(610, 190, nodes, edges, st), note });
        return [
            f({}, "Python operators and built-ins delegate directly to dunder hooks on the object's class."),
            f({ n: { s1: "n-act", d1: "n-done" }, e: { e1: "e-act" } }, "<code>v1 + v2</code> calls <code>type(v1).__add__(v1, v2)</code> (falling back to <code>__radd__</code> if <code>NotImplemented</code>)."),
            f({ n: { s1: "n-done", d1: "n-done", s2: "n-act", d2: "n-done" }, e: { e1: "e-done", e2: "e-act" } }, "<code>len(playlist)</code> invokes <code>__len__</code> without needing a custom <code>.size()</code> method."),
            f({ n: { s1: "n-done", d1: "n-done", s2: "n-done", d2: "n-done", s3: "n-act", d3: "n-done" }, e: { e1: "e-done", e2: "e-done", e3: "e-act" } }, "<b>Conclusion.</b> Implementing standard dunders makes your classes plug seamlessly into Python's built-ins and syntax."),
        ];
    },
};

/* ---- 21. Descriptor lookup precedence ---- */
VIZ["descriptor-lookup"] = {
    title: "Attribute lookup priority: obj.attr",
    legend: [["lg-cmp", "checking tier"], ["lg-done", "wins lookup"], ["lg-idle", "lower priority"]],
    build() {
        const nodes = {
            t1: { x: 16,  y: 62, w: 136, h: 56, label: "1. Data Desc", sub: "__get__ + __set__" },
            t2: { x: 174, y: 62, w: 136, h: 56, label: "2. obj.__dict__", sub: "instance attrs" },
            t3: { x: 332, y: 62, w: 136, h: 56, label: "3. Non-Data Desc", sub: "methods, cached_prop" },
            t4: { x: 490, y: 62, w: 136, h: 56, label: "4. __getattr__", sub: "fallback hook" },
        };
        const edges = [
            { a: "t1", b: "t2", id: "e1" },
            { a: "t2", b: "t3", id: "e2" },
            { a: "t3", b: "t4", id: "e3" },
        ];
        const f = (st, note) => ({ stage: scene(642, 180, nodes, edges, st), note });
        return [
            f({}, "Evaluating <code>obj.attr</code> walks four strict priority tiers."),
            f({ n: { t1: "n-cmp" } }, "Tier 1: Data descriptors on the class (like <code>@property</code>) win even if the same key exists in <code>obj.__dict__</code>!"),
            f({ n: { t1: "n-idle", t2: "n-done" }, e: { e1: "e-act" } }, "Tier 2: Instance <code>obj.__dict__</code> beats non-data descriptors (which is how <code>@cached_property</code> caches itself!)."),
            f({ n: { t2: "n-idle", t3: "n-cmp" }, e: { e1: "e-done", e2: "e-act" } }, "Tier 3: Non-data descriptors (methods binding <code>self</code>) and plain class attributes."),
            f({ n: { t3: "n-idle", t4: "n-done" }, e: { e1: "e-done", e2: "e-done", e3: "e-act" } }, "<b>Conclusion.</b> Only if all three tiers miss does Python invoke <code>__getattr__</code> (or raise <code>AttributeError</code>)."),
        ];
    },
};

/* ---- 22. Generator lazy yield vs eager list ---- */
VIZ["generator-yield"] = {
    title: "Lazy generator (O(1) RAM) vs eager list (O(n) RAM)",
    legend: [["lg-act", "currently yielded / allocated"], ["lg-done", "consumed"], ["lg-out", "all in RAM at once"]],
    options: [
        { value: "generator", label: "Generator (yield)" },
        { value: "list", label: "Eager list" },
    ],
    build(opt = "generator") {
        if (opt === "list") {
            const mk = (ram, cons, note) => ({
                stage: panesHTML([
                    { title: "RAM (full list)", items: ram },
                    { title: "Consumer", items: cons },
                ]),
                note,
            });
            return [
                mk([{ text: "0", state: "is-out" }, { text: "1", state: "is-out" }, { text: "4", state: "is-out" }, { text: "9", state: "is-out" }, { text: "...1M items", state: "is-out" }], [], "List comprehension builds ALL 1,000,000 items in memory before the consumer sees item 0."),
                mk([{ text: "0", state: "is-done" }, { text: "1", state: "is-out" }, { text: "4", state: "is-out" }, { text: "9", state: "is-out" }, { text: "...1M items", state: "is-out" }], [{ text: "only needed first!", state: "is-act" }], "<b>Conclusion.</b> If you only need the first match or a running sum, an eager list wastes <code>O(n)</code> memory and CPU."),
            ];
        }
        const mk = (frame, out, note) => ({
            stage: panesHTML([
                { title: "Generator frame (paused)", items: frame },
                { title: "Yielded to caller", items: out },
            ]),
            note,
        });
        return [
            mk([{ text: "created (not started yet)", state: "is-act" }], [], "Calling <code>fibonacci(20)</code> returns a generator object immediately without running the body."),
            mk([{ text: "a=0, b=1 -> PAUSED at yield", state: "is-act" }], [{ text: "next() -> 0", state: "is-done" }], "First <code>next()</code> runs until <code>yield 0</code> and freezes the local frame."),
            mk([{ text: "a=1, b=1 -> PAUSED at yield", state: "is-act" }], [{ text: "next() -> 1", state: "is-done" }], "Second <code>next()</code> resumes right after <code>yield</code>, updates <code>a, b</code>, and yields <code>1</code>."),
            mk([{ text: "a=1, b=2 -> PAUSED at yield", state: "is-act" }], [{ text: "next() -> 1", state: "is-done" }], "<b>Conclusion.</b> Only one value exists in memory at a time (<code>O(1)</code> RAM), enabling infinite or multi-GB streams."),
        ];
    },
};

/* ---- 23. Decorator wrap at def time vs call time ---- */
VIZ["decorator-wrap"] = {
    title: "Decorator lifecycle: wrap once at def time, intercept every call",
    legend: [["lg-act", "executing"], ["lg-done", "wrapped / returned"]],
    build() {
        const nodes = {
            caller: { x: 20,  y: 62, w: 120, h: 56, label: "multiply(6, 7)", sub: "call site" },
            wrap:   { x: 185, y: 62, w: 165, h: 56, label: "trace.wrapper", sub: "@wraps(multiply)" },
            orig:   { x: 395, y: 62, w: 175, h: 56, label: "original multiply", sub: "return 6 * 7" },
        };
        const edges = [
            { a: "caller", b: "wrap", id: "e1", label: "call" },
            { a: "wrap",   b: "orig", id: "e2", label: "fn(*args)" },
            { a: "orig",   b: "wrap", id: "e3", label: "42", off: -16 },
        ];
        const f = (st, note) => ({ stage: scene(595, 180, nodes, edges, st), note });
        return [
            f({ n: { wrap: "n-act", orig: "n-done" }, e: { e1: "hide", e2: "hide", e3: "hide" } }, "<b>Definition time:</b> <code>@trace</code> runs <code>multiply = trace(multiply)</code> once when the module loads."),
            f({ n: { caller: "n-act", wrap: "n-act" }, e: { e1: "e-act", e2: "hide", e3: "hide" } }, "<b>Call time:</b> Calling <code>multiply(6, 7)</code> enters <code>wrapper(6, 7)</code> first."),
            f({ n: { wrap: "n-done", orig: "n-act" }, e: { e1: "e-done", e2: "e-act", e3: "hide" } }, "<code>wrapper</code> forwards arguments to the original <code>multiply(6, 7)</code>."),
            f({ n: { wrap: "n-act", orig: "n-done" }, e: { e1: "e-done", e2: "e-done", e3: "e-act" } }, "Original returns <code>42</code>; <code>wrapper</code> logs <code>multiply(6, 7) -> 42</code> and returns <code>42</code>."),
            f({ n: { caller: "n-done", wrap: "n-done", orig: "n-done" }, e: { e1: "e-done", e2: "e-done", e3: "e-done" } }, "<b>Conclusion.</b> Decorators wrap functions once at import time and preserve identity with <code>@functools.wraps(fn)</code>."),
        ];
    },
};

/* ---- 24. Context manager rollback on exception ---- */
VIZ["context-exit"] = {
    title: "Transactional context manager: rollback on error",
    legend: [["lg-act", "active"], ["lg-out", "exception raised"], ["lg-done", "rolled back cleanly"]],
    build() {
        const mk = (data, snap, status, note) => ({
            stage: panesHTML([
                { title: "data", items: data },
                { title: "snapshot", items: snap },
                { title: "Phase", items: status },
            ]),
            note,
        });
        return [
            mk([{ text: "[1, 2]" }], [{ text: "[1, 2]", state: "is-done" }], [{ text: "__enter__ / before yield", state: "is-act" }], "Before <code>yield</code>, save a snapshot <code>[1, 2]</code>."),
            mk([{ text: "[1, 2, 3]", state: "is-act" }], [{ text: "[1, 2]" }], [{ text: "inside with body", state: "is-act" }], "Body appends <code>3</code> to <code>data</code>."),
            mk([{ text: "[1, 2, 3]", state: "is-out" }], [{ text: "[1, 2]" }], [{ text: "RuntimeError('boom')!", state: "is-out" }], "An exception is raised inside the <code>with</code> block and thrown into <code>yield</code>."),
            mk([{ text: "[1, 2]", state: "is-done" }], [{ text: "[1, 2]", state: "is-done" }], [{ text: "except -> restore & re-raise", state: "is-done" }], "<b>Conclusion.</b> The <code>except</code> block restores <code>data[:] = snapshot</code> and re-raises — atomic rollback guaranteed."),
        ];
    },
};

/* ---- 25. deque.popleft() O(1) vs list.pop(0) O(n) ---- */
VIZ["deque-vs-list"] = {
    title: "Front removal: list.pop(0) shifts O(n) vs deque.popleft() O(1)",
    legend: [["lg-out", "popped"], ["lg-cmp", "shifted left O(n)"], ["lg-done", "untouched O(1)"]],
    options: [
        { value: "list", label: "list.pop(0) — O(n)" },
        { value: "deque", label: "deque.popleft() — O(1)" },
    ],
    build(opt = "list") {
        if (opt === "deque") {
            const f = (arr, m, t, note) => ({ stage: cellsHTML(arr, m, t), note });
            return [
                f(["A", "B", "C", "D"], { 0: "is-active" }, { 0: "head", 3: "tail" }, "<code>deque(['A', 'B', 'C', 'D'])</code> maintains head and tail pointers."),
                f(["B", "C", "D"], { 0: "is-done", 1: "is-done", 2: "is-done" }, { 0: "new head", 2: "tail" }, "<code>popleft()</code> moves the head pointer in <code>O(1)</code> — zero elements shifted!"),
                f(["B", "C", "D"], { 0: "is-done", 1: "is-done", 2: "is-done" }, {}, "<b>Conclusion.</b> Always use <code>collections.deque</code> for queues and BFS."),
            ];
        }
        const f = (arr, m, t, note) => ({ stage: cellsHTML(arr, m, t), note });
        return [
            f(["A", "B", "C", "D"], { 0: "is-out" }, { 0: "pop(0)" }, "<code>list.pop(0)</code> removes index <code>0</code>, leaving a hole at the front."),
            f(["·", "B", "C", "D"], { 0: "is-ghost", 1: "is-cmp", 2: "is-cmp", 3: "is-cmp" }, { 1: "shift <-" }, "Every remaining pointer (<code>B, C, D</code>) must shift left by one slot!"),
            f(["B", "C", "D"], { 0: "is-done", 1: "is-done", 2: "is-done" }, {}, "<b>Conclusion.</b> Shifting <code>n - 1</code> items makes <code>list.pop(0)</code> <code>O(n)</code>; switch to <code>deque.popleft()</code> for <code>O(1)</code>."),
        ];
    },
};

/* ---- 26. Regex greedy vs non-greedy backtracking ---- */
VIZ["regex-backtrack"] = {
    title: 'Greedy "<b>.*</b>" vs Non-greedy "<b>.*?</b>"',
    legend: [["lg-cmp", "scanning"], ["lg-out", "greedy overshoots"], ["lg-done", "minimal match"]],
    build() {
        const tokens = ["<b>", "one", "</b>", " and ", "<b>", "two", "</b>"];
        const f = (m, note) => ({ stage: cellsHTML(tokens, m, {}), note });
        return [
            f({}, 'Input: <code>"<b>one</b> and <b>two</b>"</code>.'),
            f({ 0: "is-cmp", 1: "is-out", 2: "is-out", 3: "is-out", 4: "is-out", 5: "is-out", 6: "is-out" }, "Greedy <code>.*</code> races all the way to the end of the string, then backtracks just enough to match the final <code>&lt;/b&gt;</code>!"),
            f({ 0: "is-done", 1: "is-done", 2: "is-done" }, "Non-greedy <code>.*?</code> expands one character at a time and stops at the very first <code>&lt;/b&gt;</code> -> <code>'&lt;b&gt;one&lt;/b&gt;'</code>."),
            f({ 0: "is-done", 1: "is-done", 2: "is-done", 4: "is-done", 5: "is-done", 6: "is-done" }, "<b>Conclusion.</b> Use lazy <code>.*?</code> (or negated classes like <code>[^&lt;]+</code>) to avoid overshooting and backtracking traps."),
        ];
    },
};

/* ---- 27. asyncio event loop: concurrent vs blocking ---- */
VIZ["asyncio-event-loop"] = {
    title: "asyncio event loop: cooperative await vs blocking time.sleep",
    legend: [["lg-act", "running on loop"], ["lg-cmp", "awaiting I/O"], ["lg-out", "loop frozen!"], ["lg-done", "finished"]],
    options: [
        { value: "concurrent", label: "Non-blocking (await)" },
        { value: "blocking", label: "Blocking (time.sleep)" },
    ],
    build(opt = "concurrent") {
        if (opt === "blocking") {
            const mk = (t1, t2, note) => ({
                stage: panesHTML([
                    { title: "Task 1", items: t1 },
                    { title: "Task 2", items: t2 },
                ]),
                note,
            });
            return [
                mk([{ text: "time.sleep(2) BLOCKS THREAD", state: "is-out" }], [{ text: "starved (cannot start!)", state: "is-out" }], "Task 1 calls synchronous <code>time.sleep(2)</code> — the single event-loop thread freezes."),
                mk([{ text: "done at t=2s", state: "is-done" }], [{ text: "finally starts at t=2s", state: "is-act" }], "Task 2 only begins after Task 1 finishes (total time = <code>4s</code>)."),
                mk([{ text: "done", state: "is-done" }], [{ text: "done at t=4s", state: "is-out" }], "<b>Conclusion.</b> Never call blocking I/O or <code>time.sleep</code> in <code>async def</code>; use <code>await asyncio.sleep</code> or <code>asyncio.to_thread</code>."),
            ];
        }
        const mk = (t1, t2, loop, note) => ({
            stage: panesHTML([
                { title: "Event Loop", items: loop },
                { title: "Task 1", items: t1 },
                { title: "Task 2", items: t2 },
            ]),
            note,
        });
        return [
            mk([{ text: "starts -> await I/O", state: "is-act" }], [{ text: "ready" }], [{ text: "running Task 1", state: "is-act" }], "Task 1 starts and hits <code>await asyncio.sleep(0.02)</code>, yielding control back to the loop."),
            mk([{ text: "waiting on I/O", state: "is-cmp" }], [{ text: "starts -> await I/O", state: "is-act" }], [{ text: "switched to Task 2", state: "is-act" }], "While Task 1 waits, the event loop immediately starts Task 2."),
            mk([{ text: "waiting on I/O", state: "is-cmp" }], [{ text: "resumed -> done!", state: "is-done" }], [{ text: "Task 2 ready", state: "is-done" }], "Task 2's I/O completes first; loop resumes and finishes Task 2."),
            mk([{ text: "resumed -> done!", state: "is-done" }], [{ text: "done", state: "is-done" }], [{ text: "all done in max(t1, t2)", state: "is-done" }], "<b>Conclusion.</b> Cooperative <code>await</code> overlaps I/O waits on one thread so total time is <code>max(delays)</code>, not <code>sum(delays)</code>."),
        ];
    },
};

/* ---- 28. GIL threading vs multiprocessing ---- */
VIZ["gil-vs-mp"] = {
    title: "CPU-bound work: Threading (1 GIL) vs Multiprocessing (N cores)",
    legend: [["lg-act", "running Python bytecode"], ["lg-out", "waiting for GIL"], ["lg-done", "parallel on own core"]],
    options: [
        { value: "threading", label: "Threading (GIL serialized)" },
        { value: "multiprocessing", label: "Multiprocessing (parallel)" },
    ],
    build(opt = "threading") {
        if (opt === "multiprocessing") {
            const mk = (p1, p2, note) => ({
                stage: panesHTML([
                    { title: "Core 1 (Process 1 · own GIL)", items: p1 },
                    { title: "Core 2 (Process 2 · own GIL)", items: p2 },
                ]),
                note,
            });
            return [
                mk([{ text: "crunching chunk 1", state: "is-done" }], [{ text: "crunching chunk 2", state: "is-done" }], "Each process has its own Python interpreter and its own GIL."),
                mk([{ text: "done in T/2", state: "is-done" }], [{ text: "done in T/2", state: "is-done" }], "<b>Conclusion.</b> Use <code>ProcessPoolExecutor</code> for pure-Python CPU-bound work to achieve true multi-core parallelism."),
            ];
        }
        const mk = (t1, t2, note) => ({
            stage: panesHTML([
                { title: "Thread 1 (same process)", items: t1 },
                { title: "Thread 2 (same process)", items: t2 },
            ]),
            note,
        });
        return [
            mk([{ text: "holds GIL -> running", state: "is-act" }], [{ text: "blocked waiting for GIL", state: "is-out" }], "Only one thread can hold the GIL to execute Python bytecode at a time."),
            mk([{ text: "yields GIL (blocked)", state: "is-out" }], [{ text: "acquires GIL -> running", state: "is-act" }], "CPython switches the GIL every ~5ms — threads take turns on CPU work (no speedup; great for I/O where GIL is released)."),
            mk([{ text: "total time >= T", state: "is-out" }], [{ text: "switch to Multiprocessing ->", state: "is-done" }], "<b>Conclusion.</b> Use <code>ThreadPoolExecutor</code> for blocking I/O (GIL released) and <code>ProcessPoolExecutor</code> for CPU-bound Python."),
        ];
    },
};

/* ---- 29. pytest fixture lifecycle ---- */
VIZ["pytest-fixture"] = {
    title: "pytest fixture lifecycle: setup -> yield -> test -> teardown",
    legend: [["lg-act", "running"], ["lg-done", "completed"], ["lg-idle", "pending"]],
    build() {
        const nodes = {
            setup: { x: 16,  y: 62, w: 145, h: 56, label: "1. Fixture Setup", sub: "create sample_cart" },
            test:  { x: 205, y: 62, w: 185, h: 56, label: "2. test_checkout(cart)", sub: "asserts run here" },
            tear:  { x: 434, y: 62, w: 175, h: 56, label: "3. Fixture Teardown", sub: "code after yield" },
        };
        const edges = [
            { a: "setup", b: "test", id: "e1", label: "yield cart" },
            { a: "test",  b: "tear", id: "e2", label: "always" },
        ];
        const f = (st, note) => ({ stage: scene(625, 180, nodes, edges, st), note });
        return [
            f({}, "<code>pytest</code> inspects <code>test_checkout(sample_cart)</code> and matches the fixture by parameter name."),
            f({ n: { setup: "n-act" } }, "Step 1: Run fixture code before <code>yield</code> to create a fresh <code>sample_cart</code>."),
            f({ n: { setup: "n-done", test: "n-act" }, e: { e1: "e-act" } }, "Step 2: Inject the yielded object into <code>test_checkout</code> and run assertions."),
            f({ n: { setup: "n-done", test: "n-done", tear: "n-act" }, e: { e1: "e-done", e2: "e-act" } }, "Step 3: Even if an assertion fails, <code>pytest</code> resumes the fixture after <code>yield</code> to clean up."),
            f({ n: { setup: "n-done", test: "n-done", tear: "n-done" }, e: { e1: "e-done", e2: "e-done" } }, "<b>Conclusion.</b> Fixtures keep tests isolated and guarantee teardown without repetitive <code>try/finally</code> boilerplate."),
        ];
    },
};


/* ---- 30. ThreadPoolExecutor: I/O-bound map vs submit + as_completed ---- */
VIZ["thread-pool-io"] = {
    title: "ThreadPoolExecutor: Overlapping I/O Waits (pool.map vs submit + as_completed)",
    legend: [
        ["lg-act", "running Python (holds GIL)"],
        ["lg-cmp", "waiting on I/O (GIL released)"],
        ["lg-done", "completed"],
        ["lg-idle", "idle / queued"],
    ],
    options: [
        { value: "map", label: "pool.map() — input order (~0.2s vs 0.6s)" },
        { value: "as_completed", label: "submit() + as_completed() — finish order" },
    ],
    build(opt = "map") {
        if (opt === "as_completed") {
            const ticks = [
                { at: 0, label: "0.0s" },
                { at: 1 / 3, label: "0.1s" },
                { at: 2 / 3, label: "0.2s" },
                { at: 1, label: "0.3s" },
            ];
            const mk = (w1, w2, w3, res, now, futuresPane, yieldedPane, listPane, note) => ({
                stage:
                    timelineHTML(660, [
                        { label: "Worker 1", marks: w1 },
                        { label: "Worker 2", marks: w2 },
                        { label: "Worker 3", marks: w3 },
                        { label: "Yielded", marks: res },
                    ], ticks, now) +
                    panesHTML([
                        { title: "Submitted Futures", items: futuresPane },
                        { title: "as_completed() Stream", items: yieldedPane, empty: "waiting for first..." },
                        { title: "finished = [...]", items: listPane, empty: "[ ] (empty)" },
                    ]),
                note,
            });
            return [
                mk(
                    [{ at: 0, width: 0.08, label: "0.3s", state: "n-act" }],
                    [{ at: 0, width: 0.08, label: "0.1s", state: "n-act" }],
                    [{ at: 0, width: 0.08, label: "0.2s", state: "n-act" }],
                    [],
                    0.02,
                    [
                        { text: "F1: wait_and_tag(0.3) -> queued", cls: "is-act" },
                        { text: "F2: wait_and_tag(0.1) -> queued", cls: "is-act" },
                        { text: "F3: wait_and_tag(0.2) -> queued", cls: "is-act" },
                    ],
                    [],
                    [],
                    "<b>Step 1 (t=0.00s):</b> <code>pool.submit()</code> immediately submits 3 tasks with different I/O delays (<code>0.3s</code>, <code>0.1s</code>, <code>0.2s</code>) and returns 3 <code>Future</code> handles without blocking."
                ),
                mk(
                    [{ at: 0, width: 0.18, label: "I/O 0.3s", state: "n-cmp" }],
                    [{ at: 0, width: 0.18, label: "I/O 0.1s", state: "n-cmp" }],
                    [{ at: 0, width: 0.18, label: "I/O 0.2s", state: "n-cmp" }],
                    [],
                    0.18,
                    [
                        { text: "F1 (0.3s): waiting on I/O", cls: "is-cmp" },
                        { text: "F2 (0.1s): waiting on I/O", cls: "is-cmp" },
                        { text: "F3 (0.2s): waiting on I/O", cls: "is-cmp" },
                    ],
                    [],
                    [],
                    "<b>Step 2 (t=0.05s):</b> All 3 worker threads enter <code>time.sleep()</code> and release the GIL — all 3 waits run at the same time while Main blocks on <code>as_completed(futures)</code>."
                ),
                mk(
                    [{ at: 0, width: 0.33, label: "I/O (0.2s left)", state: "n-cmp" }],
                    [{ at: 0, width: 0.33, label: "done-0.1s", state: "n-done" }],
                    [{ at: 0, width: 0.33, label: "I/O (0.1s left)", state: "n-cmp" }],
                    [{ at: 0.33, label: "F2", state: "n-act" }],
                    0.33,
                    [
                        { text: "F1 (0.3s): still waiting...", cls: "is-cmp" },
                        { text: "F2 (0.1s): FINISHED FIRST!", cls: "is-done" },
                        { text: "F3 (0.2s): still waiting...", cls: "is-cmp" },
                    ],
                    [{ text: "yields F2 -> f.result()", cls: "is-act" }],
                    [],
                    "<b>Step 3 (t=0.10s):</b> Worker 2 finishes first! Even though <code>F2</code> was submitted 2nd, <code>as_completed()</code> yields it immediately without waiting for slower <code>F1</code>."
                ),
                mk(
                    [{ at: 0, width: 0.5, label: "I/O (0.15s left)", state: "n-cmp" }],
                    [{ at: 0, width: 0.33, label: "done-0.1s", state: "n-done" }],
                    [{ at: 0, width: 0.5, label: "I/O (0.05s left)", state: "n-cmp" }],
                    [{ at: 0.33, label: "F2", state: "n-done" }],
                    0.5,
                    [
                        { text: "F1 (0.3s): still waiting...", cls: "is-cmp" },
                        { text: "F2 (0.1s): collected", cls: "is-done" },
                        { text: "F3 (0.2s): almost done...", cls: "is-cmp" },
                    ],
                    [{ text: "F2 delivered", cls: "is-done" }],
                    [{ text: "0: 'done-0.1s'", cls: "is-done" }],
                    "<b>Step 4 (t=0.15s):</b> Main appends <code>'done-0.1s'</code> to <code>finished</code> immediately while Workers 1 and 3 keep waiting in the background."
                ),
                mk(
                    [{ at: 0, width: 0.67, label: "I/O (0.1s left)", state: "n-cmp" }],
                    [{ at: 0, width: 0.33, label: "done-0.1s", state: "n-done" }],
                    [{ at: 0, width: 0.67, label: "done-0.2s", state: "n-done" }],
                    [{ at: 0.33, label: "F2", state: "n-done" }, { at: 0.67, label: "F3", state: "n-act" }],
                    0.67,
                    [
                        { text: "F1 (0.3s): still waiting...", cls: "is-cmp" },
                        { text: "F2 (0.1s): collected", cls: "is-done" },
                        { text: "F3 (0.2s): FINISHED 2ND!", cls: "is-done" },
                    ],
                    [{ text: "F2 delivered", cls: "is-done" }, { text: "yields F3 -> f.result()", cls: "is-act" }],
                    [{ text: "0: 'done-0.1s'", cls: "is-done" }, { text: "1: 'done-0.2s'", cls: "is-act" }],
                    "<b>Step 5 (t=0.20s):</b> Worker 3 finishes next and <code>as_completed()</code> immediately yields <code>F3</code> → <code>'done-0.2s'</code>."
                ),
                mk(
                    [{ at: 0, width: 0.86, label: "I/O (0.04s left)", state: "n-cmp" }],
                    [{ at: 0, width: 0.33, label: "done-0.1s", state: "n-done" }],
                    [{ at: 0, width: 0.67, label: "done-0.2s", state: "n-done" }],
                    [{ at: 0.33, label: "F2", state: "n-done" }, { at: 0.67, label: "F3", state: "n-done" }],
                    0.86,
                    [
                        { text: "F1 (0.3s): finishing soon...", cls: "is-cmp" },
                        { text: "F2 (0.1s): collected", cls: "is-done" },
                        { text: "F3 (0.2s): collected", cls: "is-done" },
                    ],
                    [{ text: "F2, F3 delivered", cls: "is-done" }, { text: "waiting on F1...", cls: "is-cmp" }],
                    [{ text: "0: 'done-0.1s'", cls: "is-done" }, { text: "1: 'done-0.2s'", cls: "is-done" }],
                    "<b>Step 6 (t=0.26s):</b> Two results are already processed and ready; only the slowest task (<code>F1</code>) remains."
                ),
                mk(
                    [{ at: 0, width: 1.0, label: "done-0.3s", state: "n-done" }],
                    [{ at: 0, width: 0.33, label: "done-0.1s", state: "n-done" }],
                    [{ at: 0, width: 0.67, label: "done-0.2s", state: "n-done" }],
                    [{ at: 0.33, label: "F2", state: "n-done" }, { at: 0.67, label: "F3", state: "n-done" }, { at: 1.0, label: "F1", state: "n-act" }],
                    1.0,
                    [
                        { text: "F1 (0.3s): FINISHED LAST!", cls: "is-done" },
                        { text: "F2 (0.1s): collected", cls: "is-done" },
                        { text: "F3 (0.2s): collected", cls: "is-done" },
                    ],
                    [{ text: "yields F1 -> f.result()", cls: "is-act" }],
                    [{ text: "0: 'done-0.1s'", cls: "is-done" }, { text: "1: 'done-0.2s'", cls: "is-done" }, { text: "2: 'done-0.3s'", cls: "is-act" }],
                    "<b>Step 7 (t=0.30s):</b> Worker 1 finishes at <code>0.3s</code> and <code>as_completed()</code> yields the final future <code>F1</code>."
                ),
                mk(
                    [{ at: 0, width: 1.0, label: "done-0.3s", state: "n-done" }],
                    [{ at: 0, width: 0.33, label: "done-0.1s", state: "n-done" }],
                    [{ at: 0, width: 0.67, label: "done-0.2s", state: "n-done" }],
                    [{ at: 0.33, label: "F2", state: "n-done" }, { at: 0.67, label: "F3", state: "n-done" }, { at: 1.0, label: "F1", state: "n-done" }],
                    1.0,
                    [
                        { text: "All 3 futures completed", cls: "is-done" },
                        { text: "Total wall time: ~0.3s", cls: "is-done" },
                    ],
                    [{ text: "Order: F2 -> F3 -> F1", cls: "is-done" }],
                    [{ text: "['done-0.1s', 'done-0.2s', 'done-0.3s']", cls: "is-done" }],
                    "<b>Conclusion.</b> Use <code>submit() + as_completed()</code> when you want to stream or handle fast responses right away instead of waiting for the slowest request. Total time is <code>max(0.3, 0.1, 0.2) = 0.3s</code>, not <code>0.6s</code>."
                ),
            ];
        }

        // Option 1: pool.map() — architecture + timeline + live GIL/output state
        const drawThreadArch = (st) => {
            let s = "";
            s += bandHTML(12, 8, 412, 202, "Single Python Process (Shared Memory · 1 GIL)");
            s += boxHTML(26, 48, 128, 44, "Main Thread", st.main || "n-idle", "pool.map([1,2,3])");
            s += boxHTML(26, 134, 128, 44, st.gilLabel || "GIL: Main", st.gil || "n-idle", "1 thread in Python");
            s += boxHTML(248, 44, 158, 38, st.t1Label || "Thread 1", st.t1 || "n-idle");
            s += boxHTML(248, 98, 158, 38, st.t2Label || "Thread 2", st.t2 || "n-idle");
            s += boxHTML(248, 152, 158, 38, st.t3Label || "Thread 3", st.t3 || "n-idle");
            s += boxHTML(486, 78, 160, 76, "Blocking I/O", st.io || "n-idle", "HTTP / DB / sleep(0.2)");
            s += arrowHTML(154, 64, 246, 63, st.d1 || "e-idle");
            s += arrowHTML(154, 70, 246, 117, st.d2 || "e-idle");
            s += arrowHTML(154, 76, 246, 171, st.d3 || "e-idle");
            s += arrowHTML(406, 63, 484, 100, st.io1 || "e-idle");
            s += arrowHTML(406, 117, 484, 116, st.io2 || "e-idle");
            s += arrowHTML(406, 171, 484, 132, st.io3 || "e-idle");
            return svgHTML(660, 222, s);
        };
        const mk = (st, clockPane, gilPane, resPane, note) => ({
            stage:
                drawThreadArch(st) +
                panesHTML([
                    { title: "Wall Clock Comparison", items: clockPane },
                    { title: "GIL & Worker State", items: gilPane },
                    { title: "pages = list(pool.map(...))", items: resPane, empty: "collecting..." },
                ]),
            note,
        });
        return [
            mk(
                { main: "n-act", gil: "n-act", gilLabel: "GIL: Main", t1Label: "T1: idle", t2Label: "T2: idle", t3Label: "T3: idle" },
                [{ text: "ThreadPool: 0.00s", cls: "is-act" }, { text: "Sequential: 0.00s", cls: "is-ghost" }],
                [{ text: "Main holds GIL", cls: "is-act" }, { text: "3 worker threads ready", cls: "is-ghost" }],
                [],
                "<b>Step 1 (t=0.00s):</b> <code>with ThreadPoolExecutor(max_workers=3) as pool:</code> creates a pool of 3 threads inside the same Python process."
            ),
            mk(
                { main: "n-act", gil: "n-act", gilLabel: "GIL: Dispatch", t1: "n-act", t2: "n-act", t3: "n-act", t1Label: "T1: page 1", t2Label: "T2: page 2", t3Label: "T3: page 3", d1: "e-act", d2: "e-act", d3: "e-act" },
                [{ text: "ThreadPool: 0.01s", cls: "is-act" }, { text: "Sequential: 0.01s (on p1)", cls: "is-ghost" }],
                [{ text: "Tasks queued in microseconds", cls: "is-act" }, { text: "No pickling needed (shared RAM)", cls: "is-done" }],
                [],
                "<b>Step 2 (t=0.01s):</b> <code>pool.map(fetch_page, [1, 2, 3])</code> hands inputs <code>1</code>, <code>2</code>, and <code>3</code> directly to Threads 1, 2, and 3 in shared memory."
            ),
            mk(
                { main: "n-idle", gil: "n-done", gilLabel: "GIL: Released!", t1: "n-cmp", t2: "n-cmp", t3: "n-cmp", io: "n-cmp", t1Label: "T1: sleep 0.2s", t2Label: "T2: sleep 0.2s", t3Label: "T3: sleep 0.2s", io1: "e-act", io2: "e-act", io3: "e-act" },
                [{ text: "ThreadPool: 0.05s (all 3 in-flight!)", cls: "is-cmp" }, { text: "Sequential: 0.05s (only p1)", cls: "is-ghost" }],
                [{ text: "GIL released by all 3 threads!", cls: "is-done" }, { text: "OS waits on all 3 I/O sockets at once", cls: "is-cmp" }],
                [],
                "<b>Step 3 (t=0.05s):</b> The key insight! Calling blocking I/O (<code>time.sleep</code>, HTTP, DB, disk) <b>releases the GIL</b>, so all 3 threads wait in parallel instead of taking turns."
            ),
            mk(
                { main: "n-idle", gil: "n-done", gilLabel: "GIL: Free", t1: "n-cmp", t2: "n-cmp", t3: "n-cmp", io: "n-cmp", t1Label: "T1: 50% wait", t2Label: "T2: 50% wait", t3Label: "T3: 50% wait", io1: "e-act", io2: "e-act", io3: "e-act" },
                [{ text: "ThreadPool: 0.10s (all 3 at 50%)", cls: "is-cmp" }, { text: "Sequential: 0.10s (p1 at 50%)", cls: "is-ghost" }],
                [{ text: "CPU mostly idle (~0% contention)", cls: "is-done" }, { text: "3x I/O overlap happening now", cls: "is-cmp" }],
                [],
                "<b>Step 4 (t=0.10s):</b> Halfway through the 0.2s wait. All 3 pages make progress simultaneously while sequential code hasn't even started <code>page-2</code> or <code>page-3</code>."
            ),
            mk(
                { main: "n-idle", gil: "n-act", gilLabel: "GIL: T2 brief", t1: "n-cmp", t2: "n-done", t3: "n-cmp", io: "n-done", t1Label: "T1: finishing...", t2Label: "T2 -> 'page-2'", t3Label: "T3: finishing...", io1: "e-act", io2: "e-done", io3: "e-act" },
                [{ text: "ThreadPool: 0.19s", cls: "is-act" }, { text: "Sequential: 0.19s (p1 almost done)", cls: "is-ghost" }],
                [{ text: "T2 wakes first -> grabs GIL briefly", cls: "is-act" }, { text: "pool.map holds slot[1] = 'page-2'", cls: "is-cmp" }],
                [{ text: "slot[0]: (waiting for T1)", cls: "is-ghost" }, { text: "slot[1]: 'page-2' (buffered)", cls: "is-cmp" }, { text: "slot[2]: (waiting for T3)", cls: "is-ghost" }],
                "<b>Step 5 (t=0.19s):</b> Suppose Thread 2 wakes a millisecond before Thread 1. Notice <code>pool.map()</code> buffers <code>'page-2'</code> in slot 1 so the output stays in <b>input order</b>!"
            ),
            mk(
                { main: "n-act", gil: "n-act", gilLabel: "GIL: T1 & T3", t1: "n-done", t2: "n-done", t3: "n-done", io: "n-done", t1Label: "T1 -> 'page-1'", t2Label: "T2 -> 'page-2'", t3Label: "T3 -> 'page-3'", io1: "e-done", io2: "e-done", io3: "e-done", d1: "e-done", d2: "e-done", d3: "e-done" },
                [{ text: "ThreadPool: 0.20s — ALL DONE!", cls: "is-done" }, { text: "Sequential: 0.20s (p1 done, 0.4s left)", cls: "is-out" }],
                [{ text: "T1 & T3 return 'page-1', 'page-3'", cls: "is-done" }, { text: "Context manager exits & joins pool", cls: "is-done" }],
                [{ text: "0: 'page-1'", cls: "is-done" }, { text: "1: 'page-2'", cls: "is-done" }, { text: "2: 'page-3'", cls: "is-done" }],
                "<b>Step 6 (t=0.20s):</b> All 3 threads finish together! <code>pool.map()</code> yields <code>['page-1', 'page-2', 'page-3']</code> in exact input order while sequential code still has <code>0.4s</code> to go."
            ),
            mk(
                { main: "n-done", gil: "n-done", gilLabel: "GIL: Main", t1: "n-done", t2: "n-done", t3: "n-done", io: "n-done", t1Label: "T1: closed", t2Label: "T2: closed", t3Label: "T3: closed", d1: "e-done", d2: "e-done", d3: "e-done", io1: "e-done", io2: "e-done", io3: "e-done" },
                [{ text: "ThreadPool: ~0.20s (3x faster!)", cls: "is-done" }, { text: "Sequential: 0.60s (3 x 0.2s)", cls: "is-out" }],
                [{ text: "Pool cleanly shut down by with-block", cls: "is-done" }],
                [{ text: "['page-1', 'page-2', 'page-3']", cls: "is-done" }],
                "<b>Conclusion.</b> For blocking I/O (HTTP, DB, files), <code>ThreadPoolExecutor</code> overlaps waits by releasing the GIL — finishing 3 tasks in <code>~0.2s</code> instead of <code>0.6s</code>, with <code>pool.map()</code> preserving input order."
            ),
        ];
    },
};

/* ---- 31. ProcessPoolExecutor: True multi-core CPU parallelism vs GIL ---- */
VIZ["process-pool-cpu"] = {
    title: "ProcessPoolExecutor: 4 Separate Python Processes (4 Cores) vs 1-GIL Threads",
    legend: [
        ["lg-act", "running Python bytecode"],
        ["lg-cmp", "pickle / IPC transfer"],
        ["lg-out", "blocked waiting for GIL"],
        ["lg-done", "finished"],
    ],
    options: [
        { value: "process", label: "ProcessPoolExecutor (4 cores · 4 GILs)" },
        { value: "gil", label: "Why Threads Can't Speed Up CPU (1 GIL)" },
    ],
    build(opt = "process") {
        if (opt === "gil") {
            const drawGil = (st) => {
                let s = "";
                s += bandHTML(20, 12, 620, 188, "Single Python Process — Only ONE GIL Exists!");
                s += boxHTML(248, 36, 164, 46, st.gilText || "SINGLE GIL", st.gil || "n-act", "Only 1 thread at a time");
                s += boxHTML(56, 124, 210, 52, st.t1Text || "Thread 1 (Core 1)", st.t1 || "n-idle", st.t1Sub || "sum_of_squares(20k)");
                s += boxHTML(394, 124, 210, 52, st.t2Text || "Thread 2 (Core 2)", st.t2 || "n-idle", st.t2Sub || "sum_of_squares(20k)");
                s += arrowHTML(248, 72, 162, 122, st.a1 || "e-idle", st.l1 || "");
                s += arrowHTML(412, 72, 498, 122, st.a2 || "e-idle", st.l2 || "");
                return svgHTML(660, 212, s);
            };
            const mk = (st, corePane, t1Pane, t2Pane, note) => ({
                stage:
                    drawGil(st) +
                    panesHTML([
                        { title: "CPU Utilization", items: corePane },
                        { title: "Thread 1 Progress", items: t1Pane },
                        { title: "Thread 2 Progress", items: t2Pane },
                    ]),
                note,
            });
            return [
                mk(
                    { gil: "n-act", gilText: "GIL -> Thread 1", t1: "n-act", t2: "n-out", t1Text: "Thread 1: RUNNING", t2Text: "Thread 2: BLOCKED", a1: "e-act", l1: "owns GIL", l2: "waiting" },
                    [{ text: "Active Cores: 1 / 2 (50% wasted!)", cls: "is-out" }, { text: "Pure Python holds GIL", cls: "is-act" }],
                    [{ text: "0% -> 25% (crunching...)", cls: "is-act" }],
                    [{ text: "0% (stuck waiting for GIL)", cls: "is-out" }],
                    "<b>Step 1 (Slice 1):</b> Both threads want to run pure-Python loops (<code>sum_of_squares</code>). Thread 1 grabs the single GIL; Thread 2 is blocked even though Core 2 is sitting idle!"
                ),
                mk(
                    { gil: "n-cmp", gilText: "GIL Switching...", t1: "n-cmp", t2: "n-cmp", t1Text: "Thread 1: pausing", t2Text: "Thread 2: waking", a1: "e-idle", a2: "e-act", l2: "handover" },
                    [{ text: "Active Cores: 0 / 2 (switch overhead)", cls: "is-cmp" }, { text: "Every ~5ms CPython swaps GIL", cls: "is-cmp" }],
                    [{ text: "25% (releases GIL)", cls: "is-cmp" }],
                    [{ text: "0% (acquiring GIL)", cls: "is-cmp" }],
                    "<b>Step 2 (GIL Switch):</b> After ~5ms, CPython forces Thread 1 to drop the GIL so Thread 2 can take a turn."
                ),
                mk(
                    { gil: "n-act", gilText: "GIL -> Thread 2", t1: "n-out", t2: "n-act", t1Text: "Thread 1: BLOCKED", t2Text: "Thread 2: RUNNING", a2: "e-act", l1: "waiting", l2: "owns GIL" },
                    [{ text: "Active Cores: 1 / 2 (still 1 core!)", cls: "is-out" }],
                    [{ text: "25% (frozen, waiting)", cls: "is-out" }],
                    [{ text: "0% -> 50% (crunching...)", cls: "is-act" }],
                    "<b>Step 3 (Slice 2):</b> Now Thread 2 runs on Core 2 while Thread 1 sits frozen on Core 1. Notice they NEVER execute Python bytecode at the same instant."
                ),
                mk(
                    { gil: "n-act", gilText: "GIL -> Thread 1", t1: "n-act", t2: "n-out", t1Text: "Thread 1: RUNNING", t2Text: "Thread 2: BLOCKED", a1: "e-act", l1: "owns GIL", l2: "waiting" },
                    [{ text: "Active Cores: 1 / 2", cls: "is-out" }],
                    [{ text: "25% -> 100% (done!)", cls: "is-done" }],
                    [{ text: "50% (frozen, waiting)", cls: "is-out" }],
                    "<b>Step 4 (Slice 3):</b> Thread 1 gets the GIL back and finishes its loop while Thread 2 waits again."
                ),
                mk(
                    { gil: "n-act", gilText: "GIL -> Thread 2", t1: "n-done", t2: "n-act", t1Text: "Thread 1: DONE", t2Text: "Thread 2: RUNNING", a1: "e-done", a2: "e-act", l2: "owns GIL" },
                    [{ text: "Active Cores: 1 / 2", cls: "is-out" }],
                    [{ text: "100% finished", cls: "is-done" }],
                    [{ text: "50% -> 100% (finishing...)", cls: "is-act" }],
                    "<b>Step 5 (Slice 4):</b> Finally Thread 2 finishes its second half."
                ),
                mk(
                    { gil: "n-done", gilText: "1 GIL = Serialized", t1: "n-done", t2: "n-done", t1Text: "Thread 1: DONE", t2Text: "Thread 2: DONE", a1: "e-done", a2: "e-done" },
                    [{ text: "Total Time >= T1 + T2 (NO speedup!)", cls: "is-out" }, { text: "Fix: use ProcessPoolExecutor", cls: "is-done" }],
                    [{ text: "100% finished", cls: "is-done" }],
                    [{ text: "100% finished", cls: "is-done" }],
                    "<b>Conclusion.</b> Pure-Python CPU loops hold the GIL, so threads merely take turns on 1 core (often slightly <i>slower</i> than sequential due to lock switching). Switch to <code>ProcessPoolExecutor</code> to get one GIL per core!"
                ),
            ];
        }

        // Option 1: ProcessPoolExecutor — 4 OS processes on 4 cores
        const drawProcArch = (st) => {
            let s = "";
            s += boxHTML(155, 8, 350, 44, st.mainText || "Main Process · ProcessPoolExecutor()", st.main || "n-idle");
            s += `<line x1="16" y1="88" x2="644" y2="88" class="e-idle" stroke-dasharray="6 5"/>`;
            const xs = [16, 178, 340, 502];
            const labels = [
                st.p1Text || "P1 · Core 1",
                st.p2Text || "P2 · Core 2",
                st.p3Text || "P3 · Core 3",
                st.p4Text || "P4 · Core 4",
            ];
            const subs = [
                st.p1Sub || "own GIL · 10k",
                st.p2Sub || "own GIL · 20k",
                st.p3Sub || "own GIL · 30k",
                st.p4Sub || "own GIL · 40k",
            ];
            const states = [st.p1 || "n-idle", st.p2 || "n-idle", st.p3 || "n-idle", st.p4 || "n-idle"];
            const arrows = [st.a1 || "e-idle", st.a2 || "e-idle", st.a3 || "e-idle", st.a4 || "e-idle"];
            xs.forEach((x, i) => {
                s += boxHTML(x, 128, 142, 52, labels[i], states[i], subs[i]);
                if (st.rev && st.rev[i]) {
                    s += arrowHTML(x + 71, 126, 250 + i * 52, 54, arrows[i]);
                } else {
                    s += arrowHTML(250 + i * 52, 54, x + 71, 126, arrows[i]);
                }
            });
            s += `<rect x="118" y="77" width="424" height="22" rx="6" fill="#0d1116" stroke="#28303a" stroke-width="1"/>`;
            s += capHTML(330, 91, st.ipcText || "IPC Pipe — Arguments & Results Pickled Across Processes");
            return svgHTML(660, 204, s);
        };
        const mk = (st, ipcPane, corePane, resPane, note) => ({
            stage:
                drawProcArch(st) +
                panesHTML([
                    { title: "IPC / Pickling", items: ipcPane },
                    { title: "CPU Cores Active", items: corePane },
                    { title: "results = list(pool.map(...))", items: resPane, empty: "waiting..." },
                ]),
            note,
        });
        return [
            mk(
                { main: "n-act", mainText: "if __name__ == '__main__':", p1Text: "P1 (spawning)", p2Text: "P2 (spawning)", p3Text: "P3 (spawning)", p4Text: "P4 (spawning)", p1: "n-cmp", p2: "n-cmp", p3: "n-cmp", p4: "n-cmp" },
                [{ text: "Workers re-import module", cls: "is-cmp" }, { text: "__main__ guard stops fork-bomb!", cls: "is-done" }],
                [{ text: "4 fresh Python interpreters", cls: "is-cmp" }, { text: "4 independent GILs", cls: "is-done" }],
                [],
                "<b>Step 1 (Spawn):</b> <code>ProcessPoolExecutor()</code> launches 4 separate Python OS processes (default = CPU count). Each worker re-imports your file, which is why <code>if __name__ == \"__main__\":</code> is mandatory!"
            ),
            mk(
                { main: "n-act", p1: "n-cmp", p2: "n-cmp", p3: "n-cmp", p4: "n-cmp", a1: "e-act", a2: "e-act", a3: "e-act", a4: "e-act", ipcText: "Pickling (sum_of_squares, n) -> 4 Worker Processes" },
                [{ text: "pickle(sum_of_squares, 10_000) -> P1", cls: "is-cmp" }, { text: "pickle(sum_of_squares, 20_000) -> P2", cls: "is-cmp" }, { text: "pickle(30_000)->P3, (40_000)->P4", cls: "is-cmp" }],
                [{ text: "Inputs sent over OS pipes", cls: "is-cmp" }, { text: "Must be top-level def (not lambda)", cls: "is-act" }],
                [],
                "<b>Step 2 (Pickle &amp; Dispatch):</b> Processes do NOT share RAM. Main serializes (pickles) the function name <code>sum_of_squares</code> and each number across the IPC pipe."
            ),
            mk(
                { main: "n-idle", p1: "n-act", p2: "n-act", p3: "n-act", p4: "n-act", p1Text: "P1: CRUNCHING", p2Text: "P2: CRUNCHING", p3Text: "P3: CRUNCHING", p4Text: "P4: CRUNCHING", a1: "e-idle", a2: "e-idle", a3: "e-idle", a4: "e-idle" },
                [{ text: "Zero IPC traffic during compute", cls: "is-done" }],
                [{ text: "Active Cores: 4 / 4 (100% parallel!)", cls: "is-done" }, { text: "4 GILs -> zero contention!", cls: "is-act" }],
                [],
                "<b>Step 3 (True Parallelism):</b> All 4 CPU cores execute Python loops at the <b>exact same instant</b>. Because each process has its own GIL, none blocks any other!"
            ),
            mk(
                { main: "n-idle", p1: "n-done", p2: "n-act", p3: "n-act", p4: "n-act", p1Text: "P1: DONE!", p2Text: "P2: CRUNCHING", p3Text: "P3: CRUNCHING", p4Text: "P4: CRUNCHING", a1: "e-done", rev: [true, false, false, false], ipcText: "P1 pickles 333283335000 back to Main" },
                [{ text: "P1 -> Main: 333283335000", cls: "is-done" }],
                [{ text: "Active Cores: 3 / 4", cls: "is-act" }, { text: "P2, P3, P4 keep running", cls: "is-act" }],
                [{ text: "0: 333283335000", cls: "is-done" }],
                "<b>Step 4 (First Result):</b> <code>sum_of_squares(10_000)</code> is smallest, so Core 1 finishes first and pickles <code>333283335000</code> back to Main."
            ),
            mk(
                { main: "n-idle", p1: "n-done", p2: "n-done", p3: "n-act", p4: "n-act", p1Text: "P1: DONE", p2Text: "P2: DONE!", p3Text: "P3: CRUNCHING", p4Text: "P4: CRUNCHING", a2: "e-done", rev: [true, true, false, false], ipcText: "P2 pickles 2666466670000 back to Main" },
                [{ text: "P2 -> Main: 2666466670000", cls: "is-done" }],
                [{ text: "Active Cores: 2 / 4", cls: "is-act" }, { text: "P3 & P4 still computing", cls: "is-act" }],
                [{ text: "0: 333283335000", cls: "is-done" }, { text: "1: 2666466670000", cls: "is-done" }],
                "<b>Step 5 (Second Result):</b> Core 2 finishes <code>20_000</code> and sends back <code>2666466670000</code>."
            ),
            mk(
                { main: "n-idle", p1: "n-done", p2: "n-done", p3: "n-done", p4: "n-act", p1Text: "P1: DONE", p2Text: "P2: DONE", p3Text: "P3: DONE!", p4Text: "P4: CRUNCHING", a3: "e-done", rev: [true, true, true, false], ipcText: "P3 pickles 8999550005000 back to Main" },
                [{ text: "P3 -> Main: 8999550005000", cls: "is-done" }],
                [{ text: "Active Cores: 1 / 4", cls: "is-act" }, { text: "P4 finishing largest chunk (40k)", cls: "is-act" }],
                [{ text: "0: 333283335000", cls: "is-done" }, { text: "1: 2666466670000", cls: "is-done" }, { text: "2: 8999550005000", cls: "is-done" }],
                "<b>Step 6 (Third Result):</b> Core 3 finishes <code>30_000</code>; only Core 4 (<code>40_000</code>) is left."
            ),
            mk(
                { main: "n-done", mainText: "Main: All 4 Collected!", p1: "n-done", p2: "n-done", p3: "n-done", p4: "n-done", p1Text: "P1: DONE", p2Text: "P2: DONE", p3Text: "P3: DONE", p4Text: "P4: DONE!", a1: "e-done", a2: "e-done", a3: "e-done", a4: "e-done", rev: [true, true, true, true], ipcText: "All 4 results unpickled in input order!" },
                [{ text: "P4 -> Main: 21332533340000", cls: "is-done" }, { text: "Pool shut down cleanly by with-block", cls: "is-done" }],
                [{ text: "Wall time ~= max(task) + startup", cls: "is-done" }],
                [{ text: "[333283335000, 2666466670000,", cls: "is-done" }, { text: " 8999550005000, 21332533340000]", cls: "is-done" }],
                "<b>Conclusion.</b> <code>ProcessPoolExecutor</code> achieves true multi-core CPU parallelism by giving every worker its own interpreter and GIL — keep payloads small so pickling overhead stays tiny compared to the compute time."
            ),
        ];
    },
};

/* ---- 32. Thread Safety: threading.Lock vs Race Condition & queue.Queue ---- */
VIZ["lock-and-queue"] = {
    title: "Thread Safety: Why counter += 1 Needs a Lock, and How queue.Queue Coordinates Threads",
    legend: [
        ["lg-act", "executing line / active"],
        ["lg-cmp", "waiting / queued"],
        ["lg-out", "blocked / lost update!"],
        ["lg-done", "safe / completed"],
    ],
    options: [
        { value: "lock", label: "With threading.Lock (safe)" },
        { value: "race", label: "Without Lock (lost-update bug!)" },
        { value: "queue", label: "queue.Queue producer/consumer" },
    ],
    build(opt = "lock") {
        if (opt === "race") {
            const lines = [
                "# counter += 1 is actually 3 non-atomic steps:",
                "tmp = counter        # 1. READ shared counter",
                "tmp = tmp + 1        # 2. ADD 1 in local register",
                "counter = tmp        # 3. WRITE back to shared memory",
            ];
            const mk = (marks, tA, mem, tB, note) => ({
                stage:
                    codeHTML(lines, marks) +
                    panesHTML([
                        { title: "Thread A (wants +1)", items: tA },
                        { title: "Shared Memory", items: mem },
                        { title: "Thread B (wants +1)", items: tB },
                    ]),
                note,
            });
            return [
                mk(
                    {},
                    [{ text: "ready to run counter += 1", cls: "is-ghost" }],
                    [{ text: "counter = 0", cls: "is-cmp" }, { text: "Lock: NONE", cls: "is-out" }],
                    [{ text: "ready to run counter += 1", cls: "is-ghost" }],
                    "<b>Step 1 (Initial):</b> Both Thread A and Thread B will execute <code>counter += 1</code> without a lock. Expected final value: <code>2</code>."
                ),
                mk(
                    { 1: "is-act" },
                    [{ text: "step 1: READ counter -> 0", cls: "is-act" }, { text: "local tmp_A = 0", cls: "is-act" }],
                    [{ text: "counter = 0", cls: "is-cmp" }],
                    [{ text: "waiting for CPU turn", cls: "is-ghost" }],
                    "<b>Step 2 (Thread A reads):</b> Thread A executes step 1 (<code>READ</code>) and loads <code>0</code> into its private register <code>tmp_A</code>."
                ),
                mk(
                    { 2: "is-act" },
                    [{ text: "step 2: tmp_A = 0 + 1 -> 1", cls: "is-act" }, { text: "PAUSED before write!", cls: "is-out" }],
                    [{ text: "counter = 0 (unchanged!)", cls: "is-cmp" }],
                    [{ text: "OS switches to Thread B!", cls: "is-cmp" }],
                    "<b>Step 3 (Context Switch!):</b> Thread A computes <code>tmp_A = 1</code>, but BEFORE it can write back, the OS switches to Thread B!"
                ),
                mk(
                    { 1: "is-out" },
                    [{ text: "paused (holds tmp_A = 1)", cls: "is-cmp" }],
                    [{ text: "counter = 0 (stale!)", cls: "is-out" }],
                    [{ text: "step 1: READ counter -> 0!", cls: "is-out" }, { text: "local tmp_B = 0", cls: "is-out" }],
                    "<b>Step 4 (Stale Read!):</b> Because Thread A hasn't written yet, Thread B ALSO reads <code>counter == 0</code>! The race condition has just started."
                ),
                mk(
                    { 2: "is-out" },
                    [{ text: "paused (holds tmp_A = 1)", cls: "is-cmp" }],
                    [{ text: "counter = 0", cls: "is-cmp" }],
                    [{ text: "step 2: tmp_B = 0 + 1 -> 1", cls: "is-act" }],
                    "<b>Step 5 (Duplicate Math):</b> Thread B adds 1 to its stale copy <code>0</code>, computing <code>tmp_B = 1</code>."
                ),
                mk(
                    { 3: "is-act" },
                    [{ text: "step 3: WRITE counter = 1", cls: "is-done" }],
                    [{ text: "counter = 1", cls: "is-done" }],
                    [{ text: "about to WRITE tmp_B = 1...", cls: "is-out" }],
                    "<b>Step 6 (Thread A writes):</b> Thread A resumes and writes <code>1</code> to shared <code>counter</code>."
                ),
                mk(
                    { 3: "is-out" },
                    [{ text: "done (+1)", cls: "is-done" }],
                    [{ text: "counter = 1 (EXPECTED 2!)", cls: "is-out" }],
                    [{ text: "step 3: OVERWRITES counter = 1!", cls: "is-out" }],
                    "<b>Conclusion.</b> Thread B writes its stale <code>1</code> right over Thread A's <code>1</code> — one increment vanishes silently! Always wrap shared read-modify-write code in <code>with lock:</code>."
                ),
            ];
        }

        if (opt === "queue") {
            const drawQ = (st) => {
                let s = "";
                s += boxHTML(12, 44, 138, 56, "Main (Producer)", st.prod || "n-idle", "jobs.put(item)");
                s += boxHTML(240, 36, 180, 72, st.qTitle || "queue.Queue", st.q || "n-idle", "Built-in thread-safe Lock");
                s += boxHTML(510, 44, 138, 56, "Worker (Consumer)", st.cons || "n-idle", "jobs.get()");
                s += arrowHTML(150, 72, 238, 72, st.a1 || "e-idle", st.l1 || "put()");
                s += arrowHTML(420, 72, 508, 72, st.a2 || "e-idle", st.l2 || "get()");
                return svgHTML(660, 134, s);
            };
            const mk = (st, mainP, qP, doneP, note) => ({
                stage:
                    drawQ(st) +
                    panesHTML([
                        { title: "Main Thread", items: mainP },
                        { title: "queue.Queue Buffer", items: qP, empty: "(empty)" },
                        { title: "Worker -> done[]", items: doneP, empty: "[ ] (empty)" },
                    ]),
                note,
            });
            return [
                mk(
                    { prod: "n-idle", q: "n-idle", cons: "n-cmp" },
                    [{ text: "consumer.start()", cls: "is-done" }],
                    [],
                    [{ text: "blocked at jobs.get()", cls: "is-cmp" }],
                    "<b>Step 1 (Start):</b> The worker thread starts and blocks efficiently inside <code>jobs.get()</code> (using 0% CPU) until an item arrives."
                ),
                mk(
                    { prod: "n-act", q: "n-act", cons: "n-cmp", a1: "e-act", l1: "put 3 items" },
                    [{ text: "jobs.put('chunk-a')", cls: "is-act" }, { text: "jobs.put('chunk-b')", cls: "is-act" }, { text: "jobs.put('chunk-c')", cls: "is-act" }],
                    [{ text: "front -> 'chunk-a'", cls: "is-cmp" }, { text: "'chunk-b'", cls: "is-cmp" }, { text: "'chunk-c'", cls: "is-cmp" }],
                    [{ text: "waking up...", cls: "is-cmp" }],
                    "<b>Step 2 (Enqueue Work):</b> Main puts 3 text chunks into <code>jobs</code>. <code>queue.Queue</code> handles internal locking automatically so you never need a manual <code>Lock</code>."
                ),
                mk(
                    { prod: "n-act", q: "n-cmp", cons: "n-act", a1: "e-act", a2: "e-act", l1: "put(None)", l2: "'chunk-a'" },
                    [{ text: "jobs.put(None)  # stop signal", cls: "is-out" }],
                    [{ text: "front -> 'chunk-b'", cls: "is-cmp" }, { text: "'chunk-c'", cls: "is-cmp" }, { text: "None (stop sentinel)", cls: "is-out" }],
                    [{ text: "popped 'chunk-a' -> 'CHUNK-A'", cls: "is-act" }],
                    "<b>Step 3 (Sentinel &amp; First Pop):</b> Main pushes <code>None</code> as the shutdown signal while Worker pops <code>'chunk-a'</code> and appends <code>'CHUNK-A'</code>."
                ),
                mk(
                    { prod: "n-cmp", q: "n-cmp", cons: "n-act", a2: "e-act", l2: "'chunk-b'" },
                    [{ text: "waiting at consumer.join()", cls: "is-cmp" }],
                    [{ text: "front -> 'chunk-c'", cls: "is-cmp" }, { text: "None (stop sentinel)", cls: "is-out" }],
                    [{ text: "'CHUNK-A'", cls: "is-done" }, { text: "popped 'chunk-b' -> 'CHUNK-B'", cls: "is-act" }],
                    "<b>Step 4 (FIFO Processing):</b> Main waits at <code>consumer.join()</code> while Worker processes <code>'chunk-b'</code> in strict FIFO order."
                ),
                mk(
                    { prod: "n-cmp", q: "n-cmp", cons: "n-act", a2: "e-act", l2: "'chunk-c'" },
                    [{ text: "waiting at consumer.join()", cls: "is-cmp" }],
                    [{ text: "front -> None (stop sentinel)", cls: "is-out" }],
                    [{ text: "'CHUNK-A'", cls: "is-done" }, { text: "'CHUNK-B'", cls: "is-done" }, { text: "popped 'chunk-c' -> 'CHUNK-C'", cls: "is-act" }],
                    "<b>Step 5 (Last Work Item):</b> Worker processes <code>'chunk-c'</code>. Only the <code>None</code> stop sentinel remains in the queue."
                ),
                mk(
                    { prod: "n-done", q: "n-done", cons: "n-done", a2: "e-done", l2: "None -> stop" },
                    [{ text: "consumer.join() returns!", cls: "is-done" }, { text: "print(done)", cls: "is-done" }],
                    [],
                    [{ text: "saw None -> loop exited!", cls: "is-done" }, { text: "['CHUNK-A', 'CHUNK-B', 'CHUNK-C']", cls: "is-done" }],
                    "<b>Conclusion.</b> When <code>(item := jobs.get()) is None</code>, the worker exits cleanly and <code>consumer.join()</code> unblocks. <code>queue.Queue</code> is the cleanest way to hand off work between threads."
                ),
            ];
        }

        // Option 1: With threading.Lock (safe)
        const lines = [
            "with lock:               # 1. acquire exclusive lock",
            "    tmp = counter        # 2. READ shared counter",
            "    tmp = tmp + 1        # 3. ADD 1 safely",
            "    counter = tmp        # 4. WRITE updated value",
            "# exit with-block        # 5. release lock automatically",
        ];
        const mk = (marks, tA, mem, tB, note) => ({
            stage:
                codeHTML(lines, marks) +
                panesHTML([
                    { title: "Thread A", items: tA },
                    { title: "Shared Memory & Lock", items: mem },
                    { title: "Thread B", items: tB },
                ]),
            note,
        });
        return [
            mk(
                { 0: "is-act" },
                [{ text: "acquires lock!", cls: "is-act" }],
                [{ text: "counter = 0", cls: "is-cmp" }, { text: "Lock owner: Thread A", cls: "is-act" }],
                [{ text: "tries with lock: -> BLOCKED", cls: "is-out" }],
                "<b>Step 1 (Acquire Lock):</b> Thread A enters <code>with lock:</code> first. When Thread B reaches the same line, it pauses automatically until the lock is free."
            ),
            mk(
                { 1: "is-act", 2: "is-act" },
                [{ text: "READ counter -> 0", cls: "is-act" }, { text: "ADD 1 -> tmp_A = 1", cls: "is-act" }],
                [{ text: "counter = 0", cls: "is-cmp" }, { text: "Lock owner: Thread A", cls: "is-act" }],
                [{ text: "safely waiting outside lock", cls: "is-out" }],
                "<b>Step 2 (Critical Section):</b> Even if the OS pauses Thread A mid-update, Thread B CANNOT read stale <code>counter == 0</code> because Thread A still owns the lock."
            ),
            mk(
                { 3: "is-act" },
                [{ text: "WRITE counter = 1", cls: "is-done" }],
                [{ text: "counter = 1", cls: "is-done" }, { text: "Lock owner: Thread A", cls: "is-act" }],
                [{ text: "safely waiting outside lock", cls: "is-out" }],
                "<b>Step 3 (Commit Update):</b> Thread A writes <code>counter = 1</code> safely with zero interference."
            ),
            mk(
                { 4: "is-cmp" },
                [{ text: "exits with-block -> releases lock", cls: "is-done" }],
                [{ text: "counter = 1", cls: "is-done" }, { text: "Lock owner: FREE", cls: "is-done" }],
                [{ text: "waking up to acquire lock!", cls: "is-cmp" }],
                "<b>Step 4 (Release Lock):</b> Leaving the <code>with lock:</code> block automatically releases the lock (even if an exception occurs!) and wakes Thread B."
            ),
            mk(
                { 0: "is-act", 1: "is-act" },
                [{ text: "finished (+1)", cls: "is-done" }],
                [{ text: "counter = 1", cls: "is-cmp" }, { text: "Lock owner: Thread B", cls: "is-act" }],
                [{ text: "acquires lock!", cls: "is-act" }, { text: "READ counter -> 1 (fresh!)", cls: "is-act" }],
                "<b>Step 5 (Thread B Enters):</b> Thread B acquires the lock and reads the fresh updated value <code>1</code>."
            ),
            mk(
                { 2: "is-act", 3: "is-act" },
                [{ text: "finished (+1)", cls: "is-done" }],
                [{ text: "counter = 2 (EXACT!)", cls: "is-done" }, { text: "Lock owner: Thread B", cls: "is-act" }],
                [{ text: "ADD 1 -> 2, WRITE counter = 2", cls: "is-done" }],
                "<b>Step 6 (Thread B Writes):</b> Thread B increments <code>1</code> to <code>2</code> and writes it to shared memory."
            ),
            mk(
                { 4: "is-cmp" },
                [{ text: "done (+1)", cls: "is-done" }],
                [{ text: "counter = 2 (no lost updates!)", cls: "is-done" }, { text: "Lock owner: FREE", cls: "is-done" }],
                [{ text: "releases lock -> done (+1)", cls: "is-done" }],
                "<b>Conclusion.</b> <code>with lock:</code> makes the 3-step read-modify-write sequence atomic across threads, guaranteeing <code>counter == 40000</code> across all 4 threads."
            ),
        ];
    },
};


/* ---- 33. Set operations & O(1) membership vs O(n) list scan ---- */
VIZ["set-operations"] = {
    title: "Sets: O(1) Hash Membership vs List Scan & Set Math (|, &, -, ^)",
    legend: [
        ["lg-act", "checking / active"],
        ["lg-cmp", "in both / hashed"],
        ["lg-done", "matched / in result"],
        ["lg-out", "excluded / missed"],
    ],
    options: [
        { value: "ops", label: "Set Math: |  &  -  ^" },
        { value: "lookup", label: "x in set O(1) vs x in list O(n)" },
    ],
    build(opt = "ops") {
        if (opt === "lookup") {
            const arr = ["cat", "dog", "fox", "owl", "yak"];
            const mk = (marks, tags, setPane, note) => ({
                stage:
                    cellsHTML(arr, marks, tags) +
                    panesHTML([
                        { title: "list lookup ('yak' in lst)", items: [{ text: "scans left-to-right: O(n)", cls: marks[4] === "is-done" ? "is-done" : "is-out" }] },
                        { title: "set lookup ('yak' in s)", items: setPane },
                    ]),
                note,
            });
            return [
                mk({ 0: "is-active" }, { 0: "i=0" }, [{ text: "hash('yak') -> bucket 4", cls: "is-act" }], "<b>Step 1:</b> Searching for <code>'yak'</code>. The <code>list</code> checks index <code>0 ('cat')</code> while the <code>set</code> computes <code>hash('yak')</code> directly."),
                mk({ 0: "is-out", 1: "is-active" }, { 1: "i=1" }, [{ text: "bucket[4] == 'yak' -> True!", cls: "is-done" }], "<b>Step 2:</b> The <code>set</code> ALREADY found <code>'yak'</code> in <b>1 step (O(1))</b>! Meanwhile, the <code>list</code> is still comparing index <code>1 ('dog')</code>."),
                mk({ 0: "is-out", 1: "is-out", 2: "is-active" }, { 2: "i=2" }, [{ text: "Done in 1 probe (O(1))", cls: "is-done" }], "<b>Step 3:</b> The <code>list</code> checks index <code>2 ('fox')</code> — miss."),
                mk({ 0: "is-out", 1: "is-out", 2: "is-out", 3: "is-active" }, { 3: "i=3" }, [{ text: "Done in 1 probe (O(1))", cls: "is-done" }], "<b>Step 4:</b> The <code>list</code> checks index <code>3 ('owl')</code> — miss."),
                mk({ 0: "is-out", 1: "is-out", 2: "is-out", 3: "is-out", 4: "is-done" }, { 4: "hit!" }, [{ text: "1 step vs 5 steps!", cls: "is-done" }], "<b>Conclusion.</b> Convert a lookup collection to a <code>set</code> whenever you check <code>x in collection</code> repeatedly — <code>O(1)</code> hash jump beats <code>O(n)</code> linear scan."),
            ];
        }
        const mk = (aItems, bItems, resTitle, resItems, note) => ({
            stage: panesHTML([
                { title: "A = {'py', 'sql', 'git'}", items: aItems },
                { title: "B = {'sql', 'git', 'go'}", items: bItems },
                { title: resTitle, items: resItems },
            ]),
            note,
        });
        return [
            mk(
                [{ text: "'py'" }, { text: "'sql'" }, { text: "'git'" }],
                [{ text: "'sql'" }, { text: "'git'" }, { text: "'go'" }],
                "Set Operations",
                [{ text: "Pick: |  &  -  ^", cls: "is-ghost" }],
                "Start with two unique-element sets: <code>A = {'py', 'sql', 'git'}</code> and <code>B = {'sql', 'git', 'go'}</code>."
            ),
            mk(
                [{ text: "'py'", cls: "is-done" }, { text: "'sql'", cls: "is-done" }, { text: "'git'", cls: "is-done" }],
                [{ text: "'sql'", cls: "is-done" }, { text: "'git'", cls: "is-done" }, { text: "'go'", cls: "is-done" }],
                "Union: A | B",
                [{ text: "'py'", cls: "is-done" }, { text: "'sql'", cls: "is-done" }, { text: "'git'", cls: "is-done" }, { text: "'go'", cls: "is-done" }],
                "<b>Union (<code>A | B</code>):</b> Combines every element from either set, automatically deduplicating <code>'sql'</code> and <code>'git'</code>."
            ),
            mk(
                [{ text: "'py'", cls: "is-out" }, { text: "'sql'", cls: "is-cmp" }, { text: "'git'", cls: "is-cmp" }],
                [{ text: "'sql'", cls: "is-cmp" }, { text: "'git'", cls: "is-cmp" }, { text: "'go'", cls: "is-out" }],
                "Intersection: A & B",
                [{ text: "'sql'", cls: "is-done" }, { text: "'git'", cls: "is-done" }],
                "<b>Intersection (<code>A &amp; B</code>):</b> Keeps only elements present in <b>both</b> sets → <code>{'sql', 'git'}</code>."
            ),
            mk(
                [{ text: "'py'", cls: "is-done" }, { text: "'sql'", cls: "is-out" }, { text: "'git'", cls: "is-out" }],
                [{ text: "'sql'", cls: "is-out" }, { text: "'git'", cls: "is-out" }, { text: "'go'", cls: "is-ghost" }],
                "Difference: A - B",
                [{ text: "'py'", cls: "is-done" }],
                "<b>Difference (<code>A - B</code>):</b> Items in <code>A</code> that are NOT in <code>B</code> → <code>{'py'}</code> (note <code>B - A</code> would be <code>{'go'}</code>)."
            ),
            mk(
                [{ text: "'py'", cls: "is-done" }, { text: "'sql'", cls: "is-out" }, { text: "'git'", cls: "is-out" }],
                [{ text: "'sql'", cls: "is-out" }, { text: "'git'", cls: "is-out" }, { text: "'go'", cls: "is-done" }],
                "Symmetric Diff: A ^ B",
                [{ text: "'py'", cls: "is-done" }, { text: "'go'", cls: "is-done" }],
                "<b>Conclusion.</b> <b>Symmetric difference (<code>A ^ B</code>)</b> keeps elements in exactly one set (<code>{'py', 'go'}</code>). Set operators express membership logic cleanly in one line."
            ),
        ];
    },
};

/* ---- 34. Star Unpacking & Destructuring ---- */
VIZ["star-unpacking"] = {
    title: "Unpacking & Destructuring: first, *middle, last = data",
    legend: [
        ["lg-act", "binding target"],
        ["lg-cmp", "starred *middle capture"],
        ["lg-done", "bound variable"],
    ],
    options: [
        { value: "seq", label: "Sequence: first, *mid, last" },
        { value: "dict", label: "Dict merge: {**defaults, **overrides}" },
    ],
    build(opt = "seq") {
        if (opt === "dict") {
            const mk = (d1, d2, out, note) => ({
                stage: panesHTML([
                    { title: "defaults", items: d1 },
                    { title: "overrides", items: d2 },
                    { title: "cfg = {**defaults, **overrides}", items: out, empty: "{ }" },
                ]),
                note,
            });
            return [
                mk(
                    [{ text: "'model': 'gpt-4o-mini'" }, { text: "'temp': 0.7" }, { text: "'retries': 2" }],
                    [{ text: "'temp': 0.0" }, { text: "'timeout': 30" }],
                    [],
                    "Start with two dicts: <code>defaults</code> and <code>overrides</code>. Neither original dict will be mutated."
                ),
                mk(
                    [{ text: "'model': 'gpt-4o-mini'", cls: "is-act" }, { text: "'temp': 0.7", cls: "is-act" }, { text: "'retries': 2", cls: "is-act" }],
                    [{ text: "'temp': 0.0" }, { text: "'timeout': 30" }],
                    [{ text: "'model': 'gpt-4o-mini'", cls: "is-done" }, { text: "'temp': 0.7", cls: "is-cmp" }, { text: "'retries': 2", cls: "is-done" }],
                    "<b>Step 1:</b> <code>**defaults</code> unpacks all key-value pairs from <code>defaults</code> into the new dict."
                ),
                mk(
                    [{ text: "'model': 'gpt-4o-mini'", cls: "is-done" }, { text: "'temp': 0.7", cls: "is-out" }, { text: "'retries': 2", cls: "is-done" }],
                    [{ text: "'temp': 0.0", cls: "is-act" }, { text: "'timeout': 30" }],
                    [{ text: "'model': 'gpt-4o-mini'", cls: "is-done" }, { text: "'temp': 0.0 (overwritten!)", cls: "is-act" }, { text: "'retries': 2", cls: "is-done" }],
                    "<b>Step 2:</b> <code>**overrides</code> unpacks next — matching key <code>'temp'</code> overwrites <code>0.7</code> with <code>0.0</code> (rightmost wins!)."
                ),
                mk(
                    [{ text: "'model': 'gpt-4o-mini'", cls: "is-done" }, { text: "'temp': 0.7", cls: "is-ghost" }, { text: "'retries': 2", cls: "is-done" }],
                    [{ text: "'temp': 0.0", cls: "is-done" }, { text: "'timeout': 30", cls: "is-act" }],
                    [{ text: "'model': 'gpt-4o-mini'", cls: "is-done" }, { text: "'temp': 0.0", cls: "is-done" }, { text: "'retries': 2", cls: "is-done" }, { text: "'timeout': 30", cls: "is-done" }],
                    "<b>Conclusion.</b> <code>{**defaults, **overrides}</code> (or <code>defaults | overrides</code> in Python 3.9+) merges dicts cleanly with rightmost keys winning and originals untouched."
                ),
            ];
        }
        const vals = [10, 20, 30, 40, 50];
        const mk = (marks, tags, varsPane, note) => ({
            stage:
                cellsHTML(vals, marks, tags) +
                panesHTML([
                    { title: "Pattern", items: [{ text: "first, *middle, last = vals", cls: "is-cmp" }] },
                    { title: "Bound Variables", items: varsPane, empty: "(unbound)" },
                ]),
            note,
        });
        return [
            mk({}, {}, [], "Evaluating <code>first, *middle, last = [10, 20, 30, 40, 50]</code>. Python matches fixed targets at both ends first, then gives everything in between to <code>*middle</code>."),
            mk({ 0: "is-active" }, { 0: "first" }, [{ text: "first = 10", cls: "is-act" }], "<b>Step 1:</b> Bind leading fixed target: <code>first = 10</code> (index 0)."),
            mk({ 0: "is-done", 4: "is-active" }, { 0: "first", 4: "last" }, [{ text: "first = 10", cls: "is-done" }, { text: "last = 50", cls: "is-act" }], "<b>Step 2:</b> Bind trailing fixed target from the right: <code>last = 50</code> (index 4)."),
            mk({ 0: "is-done", 1: "is-cmp", 2: "is-cmp", 3: "is-cmp", 4: "is-done" }, { 0: "first", 2: "*middle", 4: "last" }, [{ text: "first = 10", cls: "is-done" }, { text: "middle = [20, 30, 40]", cls: "is-cmp" }, { text: "last = 50", cls: "is-done" }], "<b>Step 3:</b> The starred target <code>*middle</code> absorbs all remaining items into a <code>list</code> (even if 0 items remain → <code>[]</code>)."),
            mk({ 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done", 4: "is-done" }, { 0: "first", 2: "*middle", 4: "last" }, [{ text: "first = 10", cls: "is-done" }, { text: "middle = [20, 30, 40]", cls: "is-done" }, { text: "last = 50", cls: "is-done" }], "<b>Conclusion.</b> Starred unpacking replaces error-prone manual indexing (<code>vals[0]</code>, <code>vals[1:-1]</code>, <code>vals[-1]</code>) and works on any iterable — lists, tuples, strings, and generators."),
        ];
    },
};

/* ---- 35. Python Sorting: key= function & Tuple Tie-Breaking ---- */
VIZ["python-sorting"] = {
    title: "sorted(users, key=lambda u: (u['score'], u['name'])) — Decorate-Sort-Undecorate",
    legend: [
        ["lg-act", "computing key"],
        ["lg-cmp", "comparing key tuples"],
        ["lg-done", "sorted output (stable)"],
    ],
    build() {
        const mk = (orig, keys, out, note) => ({
            stage: panesHTML([
                { title: "Original List (untouched)", items: orig },
                { title: "Key Projection: (score, name)", items: keys, empty: "not computed yet" },
                { title: "sorted(...) Result", items: out, empty: "waiting..." },
            ]),
            note,
        });
        return [
            mk(
                [{ text: "('Zoe', 90)" }, { text: "('Amy', 80)" }, { text: "('Bob', 90)" }, { text: "('Dan', 80)" }],
                [],
                [],
                "<b>Step 1:</b> <code>sorted(users, key=lambda u: (u[1], u[0]))</code> never mutates the original list. First it computes the sort key <b>once per item</b>."
            ),
            mk(
                [{ text: "('Zoe', 90)", cls: "is-act" }, { text: "('Amy', 80)", cls: "is-act" }, { text: "('Bob', 90)", cls: "is-act" }, { text: "('Dan', 80)", cls: "is-act" }],
                [{ text: "(90, 'Zoe')", cls: "is-act" }, { text: "(80, 'Amy')", cls: "is-act" }, { text: "(90, 'Bob')", cls: "is-act" }, { text: "(80, 'Dan')", cls: "is-act" }],
                [],
                "<b>Step 2 (Decorate):</b> Python evaluates <code>key(item)</code> exactly <code>N</code> times (O(N)), building lightweight key tuples <code>(score, name)</code>."
            ),
            mk(
                [{ text: "('Zoe', 90)" }, { text: "('Amy', 80)" }, { text: "('Bob', 90)" }, { text: "('Dan', 80)" }],
                [{ text: "(80, 'Amy')  <  (80, 'Dan')", cls: "is-cmp" }, { text: "(90, 'Bob')  <  (90, 'Zoe')", cls: "is-cmp" }],
                [],
                "<b>Step 3 (Compare Tuples):</b> Timsort compares element 0 (<code>score</code>) first; on ties (<code>80 == 80</code> and <code>90 == 90</code>), it automatically compares element 1 (<code>name</code>)!"
            ),
            mk(
                [{ text: "('Zoe', 90)" }, { text: "('Amy', 80)" }, { text: "('Bob', 90)" }, { text: "('Dan', 80)" }],
                [{ text: "(80, 'Amy')", cls: "is-done" }, { text: "(80, 'Dan')", cls: "is-done" }, { text: "(90, 'Bob')", cls: "is-done" }, { text: "(90, 'Zoe')", cls: "is-done" }],
                [{ text: "1. ('Amy', 80)", cls: "is-done" }, { text: "2. ('Dan', 80)", cls: "is-done" }, { text: "3. ('Bob', 90)", cls: "is-done" }, { text: "4. ('Zoe', 90)", cls: "is-done" }],
                "<b>Step 4 (Undecorate):</b> Timsort returns a brand-new list of the original objects ordered by their keys — preserving relative order of equal keys (<b>stable sort</b>)."
            ),
            mk(
                [{ text: "('Zoe', 90) — unchanged!", cls: "is-ghost" }, { text: "('Amy', 80) — unchanged!", cls: "is-ghost" }, { text: "('Bob', 90) — unchanged!", cls: "is-ghost" }, { text: "('Dan', 80) — unchanged!", cls: "is-ghost" }],
                [{ text: "O(N log N) Timsort", cls: "is-done" }, { text: "key() called only N times", cls: "is-done" }],
                [{ text: "('Amy', 80), ('Dan', 80),", cls: "is-done" }, { text: "('Bob', 90), ('Zoe', 90)", cls: "is-done" }],
                "<b>Conclusion.</b> Use <code>sorted(iterable, key=...)</code> for a new sorted list (any iterable) or <code>lst.sort(key=...)</code> to sort a list in-place (returns <code>None</code>). Tuple keys make multi-criteria tie-breaking effortless."
            ),
        ];
    },
};

/* ---- 36. Modules & Imports Resolution Pipeline ---- */
VIZ["python-import-pipeline"] = {
    title: "What Happens on `import config`: sys.modules Cache -> sys.path -> Execute Once",
    legend: [
        ["lg-act", "active lookup"],
        ["lg-cmp", "cache miss / searching"],
        ["lg-done", "cached & bound"],
    ],
    build() {
        const draw = (st) => {
            let s = "";
            s += boxHTML(14, 48, 124, 52, "import config", st.imp || "n-idle", "caller file");
            s += boxHTML(176, 48, 134, 52, "sys.modules", st.cache || "n-idle", st.cacheSub || "module cache");
            s += boxHTML(348, 48, 134, 52, "sys.path", st.path || "n-idle", "cwd -> venv -> stdlib");
            s += boxHTML(518, 48, 128, 52, "config.py", st.exec || "n-idle", st.execSub || "run top-to-bottom");
            s += arrowHTML(138, 74, 174, 74, st.a1 || "e-idle");
            s += arrowHTML(310, 74, 346, 74, st.a2 || "e-idle");
            s += arrowHTML(482, 74, 516, 74, st.a3 || "e-idle");
            return svgHTML(660, 132, s);
        };
        const mk = (st, cachePane, nsPane, note) => ({
            stage:
                draw(st) +
                panesHTML([
                    { title: "sys.modules Cache", items: cachePane, empty: "('config' not loaded)" },
                    { title: "Caller Namespace", items: nsPane, empty: "(unbound)" },
                ]),
            note,
        });
        return [
            mk(
                { imp: "n-act", cache: "n-cmp", a1: "e-act" },
                [{ text: "'sys': <module>", cls: "is-ghost" }, { text: "'config': MISS!", cls: "is-cmp" }],
                [],
                "<b>Step 1 (Check Cache):</b> Python ALWAYS checks <code>sys.modules</code> first. On the first import, <code>'config'</code> is not in the cache yet."
            ),
            mk(
                { imp: "n-idle", cache: "n-cmp", path: "n-act", a2: "e-act" },
                [{ text: "'config': MISS -> searching...", cls: "is-cmp" }],
                [],
                "<b>Step 2 (Search <code>sys.path</code>):</b> Python searches directories in order: your script's folder → <code>PYTHONPATH</code> → standard library → <code>site-packages</code> (never name your file <code>json.py</code> or it will shadow stdlib!)."
            ),
            mk(
                { path: "n-done", exec: "n-act", execSub: "__name__ == 'config'", a3: "e-act" },
                [{ text: "'config': <module> (loading)", cls: "is-act" }],
                [],
                "<b>Step 3 (Execute Once):</b> Found <code>config.py</code>! Python creates a module object, registers it in <code>sys.modules</code>, and executes the file top-to-bottom with <code>__name__ == 'config'</code> (so <code>if __name__ == '__main__':</code> is skipped!)."
            ),
            mk(
                { imp: "n-done", cache: "n-done", cacheSub: "cached!", exec: "n-done", a1: "e-done" },
                [{ text: "'config': <module 'config'>", cls: "is-done" }],
                [{ text: "config -> <module 'config'>", cls: "is-done" }],
                "<b>Step 4 (Bind Name):</b> The name <code>config</code> is bound in your file's namespace pointing to the cached module object."
            ),
            mk(
                { imp: "n-done", cache: "n-done", cacheSub: "CACHE HIT!", a1: "e-done" },
                [{ text: "'config': HIT! (0ms, no re-run)", cls: "is-done" }],
                [{ text: "2nd import reuses exact same object", cls: "is-done" }],
                "<b>Conclusion.</b> Any later <code>import config</code> in any file gets an instant <code>sys.modules</code> cache hit — module code runs only once per process, which is why module-level singletons work."
            ),
        ];
    },
};

/* ---- 37. Virtual Environments Isolation ---- */
VIZ["venv-isolation"] = {
    title: "Virtual Environments: How `source .venv/bin/activate` Isolates Dependencies",
    legend: [
        ["lg-act", "active interpreter / path"],
        ["lg-cmp", "project .venv"],
        ["lg-out", "global conflict avoided"],
        ["lg-done", "isolated & reproducible"],
    ],
    build() {
        const draw = (st) => {
            let s = "";
            s += boxHTML(26, 82, 186, 54, "Terminal ($PATH)", st.term || "n-idle", st.termSub || "runs python / pip");
            s += boxHTML(356, 12, 276, 46, "System Python (global)", st.sys || "n-idle", "pydantic 1.10 (shared)");
            s += boxHTML(356, 86, 276, 46, "Project A (.venv)", st.venvA || "n-idle", "pydantic 2.10 · fastapi");
            s += boxHTML(356, 160, 276, 46, "Project B (.venv)", st.venvB || "n-idle", "pydantic 1.10 · legacy");
            s += arrowHTML(212, 96, 354, 36, st.aSys || "e-idle");
            s += arrowHTML(212, 109, 354, 109, st.aA || "e-idle");
            s += arrowHTML(212, 122, 354, 182, st.aB || "e-idle");
            return svgHTML(660, 224, s);
        };
        const mk = (st, pathPane, pkgPane, note) => ({
            stage:
                draw(st) +
                panesHTML([
                    { title: "Active $PATH & sys.prefix", items: pathPane },
                    { title: "pip install / import Target", items: pkgPane },
                ]),
            note,
        });
        return [
            mk(
                { term: "n-act", sys: "n-out", aSys: "e-act", termSub: "before activate" },
                [{ text: "which python -> /usr/bin/python3", cls: "is-out" }, { text: "Shared global site-packages", cls: "is-out" }],
                [{ text: "Project A needs pydantic 2.x", cls: "is-cmp" }, { text: "Project B breaks on pydantic 2.x!", cls: "is-out" }],
                "<b>Step 1 (No venv):</b> Without a virtual environment, every project shares one global <code>site-packages</code> — upgrading a library for Project A breaks Project B."
            ),
            mk(
                { term: "n-act", venvA: "n-cmp", aA: "e-act", termSub: "python3 -m venv .venv" },
                [{ text: "Created .venv/bin/python", cls: "is-cmp" }, { text: "Created .venv/lib/site-packages/", cls: "is-cmp" }],
                [{ text: "Fresh empty site-packages folder", cls: "is-cmp" }],
                "<b>Step 2 (Create):</b> <code>python3 -m venv .venv</code> creates a self-contained folder with its own <code>bin/python</code>, <code>bin/pip</code>, and private <code>site-packages</code>."
            ),
            mk(
                { term: "n-done", venvA: "n-act", aA: "e-act", termSub: "(.venv) activated!" },
                [{ text: "PATH = .venv/bin : /usr/bin : ...", cls: "is-done" }, { text: "which python -> .venv/bin/python", cls: "is-act" }],
                [{ text: "pip install writes ONLY to .venv/", cls: "is-done" }],
                "<b>Step 3 (Activate):</b> <code>source .venv/bin/activate</code> simply prepends <code>.venv/bin</code> to the front of your shell's <code>$PATH</code> so <code>python</code> and <code>pip</code> resolve inside the project."
            ),
            mk(
                { term: "n-done", venvA: "n-done", venvB: "n-done", sys: "n-idle", aA: "e-done", aB: "e-done", termSub: "fully isolated" },
                [{ text: "Project A -> ProjectA/.venv", cls: "is-done" }, { text: "Project B -> ProjectB/.venv", cls: "is-done" }],
                [{ text: "Project A imports pydantic 2.10", cls: "is-done" }, { text: "Project B imports pydantic 1.10", cls: "is-done" }],
                "<b>Conclusion.</b> Each project gets its own isolated dependency tree without touching System Python. Commit <code>requirements.txt</code> (or <code>pyproject.toml</code>), never commit <code>.venv/</code>."
            ),
        ];
    },
};

/* ---- 38. Python Logging Pipeline: Level Filter -> Formatter -> Handlers ---- */
VIZ["logging-pipeline"] = {
    title: "Logging Pipeline: Severity Filter (level=INFO) -> Formatter -> Handlers",
    legend: [
        ["lg-act", "processing log record"],
        ["lg-out", "dropped (below threshold)"],
        ["lg-done", "formatted & emitted"],
    ],
    build() {
        const draw = (st) => {
            let s = "";
            s += boxHTML(14, 52, 134, 52, st.callText || "logger.debug()", st.call || "n-idle", st.callSub || "severity = 10");
            s += boxHTML(184, 52, 134, 52, "Level Filter", st.filt || "n-idle", "threshold: INFO (20)");
            s += boxHTML(354, 52, 128, 52, "Formatter", st.fmt || "n-idle", "time | level | msg");
            s += boxHTML(518, 16, 128, 44, "StreamHandler", st.h1 || "n-idle", "stderr console");
            s += boxHTML(518, 92, 128, 44, "FileHandler", st.h2 || "n-idle", "app.log file");
            s += arrowHTML(148, 78, 182, 78, st.a1 || "e-idle");
            s += arrowHTML(318, 78, 352, 78, st.a2 || "e-idle");
            s += arrowHTML(482, 72, 516, 40, st.a3 || "e-idle");
            s += arrowHTML(482, 84, 516, 112, st.a4 || "e-idle");
            return svgHTML(660, 152, s);
        };
        const mk = (st, lvlPane, outPane, note) => ({
            stage:
                draw(st) +
                panesHTML([
                    { title: "Severity Ladder", items: lvlPane },
                    { title: "Emitted Output", items: outPane, empty: "(nothing emitted)" },
                ]),
            note,
        });
        return [
            mk(
                { call: "n-act", filt: "n-out", a1: "e-act", callText: "logger.debug()", callSub: "level = 10" },
                [{ text: "DEBUG (10) < INFO (20) -> DROPPED", cls: "is-out" }, { text: "INFO (20) · WARNING (30) · ERROR (40)", cls: "is-ghost" }],
                [],
                "<b>Step 1 (DEBUG dropped):</b> Logger level is <code>INFO (20)</code>. <code>logger.debug('raw payload')</code> has level <code>10 &lt; 20</code>, so it is dropped immediately with near-zero overhead (use lazy <code>%s</code> formatting!)."
            ),
            mk(
                { call: "n-act", filt: "n-done", fmt: "n-act", a1: "e-done", a2: "e-act", callText: "logger.info()", callSub: "level = 20" },
                [{ text: "INFO (20) >= INFO (20) -> PASS!", cls: "is-done" }],
                [{ text: "Formatting: 2026-12-24 INFO Started", cls: "is-act" }],
                "<b>Step 2 (INFO passes):</b> <code>logger.info('Started')</code> meets the threshold (<code>20 &gt;= 20</code>), passes into the <code>Formatter</code>, and gets timestamp + logger name + level attached."
            ),
            mk(
                { call: "n-done", filt: "n-done", fmt: "n-done", h1: "n-done", h2: "n-done", a1: "e-done", a2: "e-done", a3: "e-done", a4: "e-done", callText: "logger.info()", callSub: "level = 20" },
                [{ text: "Emitted to BOTH handlers", cls: "is-done" }],
                [{ text: "stderr: 21:00 | INFO | Started", cls: "is-done" }, { text: "app.log: 21:00 | INFO | Started", cls: "is-done" }],
                "<b>Step 3 (Fan-out to Handlers):</b> A single log call can write simultaneously to console (<code>StreamHandler</code>) and rotating files (<code>FileHandler</code>) without changing application code."
            ),
            mk(
                { call: "n-out", filt: "n-done", fmt: "n-done", h1: "n-done", h2: "n-done", a1: "e-act", a2: "e-done", a3: "e-done", a4: "e-done", callText: "logger.exception()", callSub: "level = 40 + TB" },
                [{ text: "ERROR (40) >= INFO (20) -> PASS + Traceback!", cls: "is-out" }],
                [{ text: "stderr + app.log: ERROR Failed", cls: "is-out" }, { text: "Traceback (most recent call last)...", cls: "is-done" }],
                "<b>Conclusion.</b> Inside an <code>except</code> block, <code>logger.exception('Failed')</code> logs at <code>ERROR</code> level AND automatically attaches the full stack trace — far more maintainable than scattered <code>print()</code> calls."
            ),
        ];
    },
};

/* ---- 39. Generics & TypeVar Binding ---- */
VIZ["generics-typevar"] = {
    title: "Generics (class Box[T]): Static Type Binding vs Zero Runtime Overhead",
    legend: [
        ["lg-act", "binding T"],
        ["lg-cmp", "type checker (mypy/pyright)"],
        ["lg-out", "static type bug caught!"],
        ["lg-done", "verified safe"],
    ],
    build() {
        const lines = [
            "class Box[T]:",
            "    def __init__(self, value: T) -> None: self.value = value",
            "    def get(self) -> T: return self.value",
            "int_box: Box[int] = Box(42)          # T binds to int",
            "x: int = int_box.get()               # OK: returns int",
            "y: str = int_box.get()               # ERROR: int != str!",
        ];
        const mk = (marks, bindPane, checkPane, note) => ({
            stage:
                codeHTML(lines, marks) +
                panesHTML([
                    { title: "Type Parameter Binding", items: bindPane },
                    { title: "Static Checker vs Runtime", items: checkPane },
                ]),
            note,
        });
        return [
            mk(
                { 0: "is-act", 1: "is-act", 2: "is-act" },
                [{ text: "T = unbound type variable", cls: "is-cmp" }],
                [{ text: "One reusable class for ANY type T", cls: "is-cmp" }],
                "<b>Step 1 (Generic Blueprint):</b> <code>class Box[T]:</code> (Python 3.12+ syntax; or <code>Generic[T]</code> with <code>TypeVar</code>) declares a placeholder type <code>T</code> linking <code>__init__</code>'s input to <code>get()</code>'s return type."
            ),
            mk(
                { 3: "is-act" },
                [{ text: "int_box -> T := int", cls: "is-act" }, { text: "get() now returns int", cls: "is-done" }],
                [{ text: "Box(42) matches Box[int]", cls: "is-done" }],
                "<b>Step 2 (Specialize <code>T</code>):</b> Creating <code>Box(42)</code> binds <code>T = int</code> for <code>int_box</code>. Unlike <code>Any</code>, the type information is preserved instead of erased."
            ),
            mk(
                { 4: "is-cmp" },
                [{ text: "T = int -> int_box.get(): int", cls: "is-done" }],
                [{ text: "x: int = int -> PASS!", cls: "is-done" }],
                "<b>Step 3 (Safe Usage):</b> <code>x: int = int_box.get()</code> passes static checking and gives full IDE autocomplete for <code>int</code> methods."
            ),
            mk(
                { 5: "is-out" },
                [{ text: "T = int -> returns int", cls: "is-cmp" }, { text: "Expected str, got int!", cls: "is-out" }],
                [{ text: "mypy/pyright flags bug BEFORE running!", cls: "is-out" }, { text: "At runtime: Box[int] is zero overhead", cls: "is-done" }],
                "<b>Conclusion.</b> Generics preserve exact element types through containers and helper functions so static checkers catch mismatches before production — without duplicating classes per type."
            ),
        ];
    },
};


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
        toml: "TOML",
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

        label.addEventListener("click", (e) => {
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

    // 6. Sidebar TOC unit indication fallback & active-unit highlight sync
    (() => {
        const tocList = document.querySelector(".topic-menu .table-of-contents");
        if (!tocList) return;

        // If unit headers weren't pre-rendered in HTML, insert them before the first topic of each unit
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
})();
