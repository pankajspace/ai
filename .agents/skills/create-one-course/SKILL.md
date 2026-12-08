---
description: "Use when: creating ONE course (not a crash + detailed pair) for a topic on the TechToday study site, split into a Basic level (fundamental, most-used concepts) and an Advanced level (everything about the topic in depth), with mental models, animated visualisations, code snippets whose outputs are shown as comments, a catalog page and a homepage hub tile"
name: "create-one-course"
argument-hint: "One topic (e.g. 'Kubernetes', 'SQL', 'React')"
---

For one topic, build **one course page** with two levels:

1. **Basic**: the fundamental and most commonly used concepts, i.e. what a practitioner touches every week, taught with mental models and animations.
2. **Advanced**: everything else about the topic in detail: internals, edge cases, performance, less common features, patterns and pitfalls.

Also create a **catalog page** and a **hub tile** in `projects/techtoday/index.html`. Every concept is explained with a mental model, an animation or diagram where something moves, and **code snippets with their outputs written as comments**.

This skill replaces the two-course `create-course` flow for this request. Don't also produce a crash or detailed course.

Reference implementations (copy them; don't invent a new design system):

| Reference | Path under `projects/techtoday/study/` | Take from it |
|---|---|---|
| Design Patterns | `design-patterns/` | Page shell, toolbar, unit dividers, collapsible topic accordions with Theory/Questions parts, the widget engine and diagram helpers. Everything is self-contained in `design-patterns-study.css/.js`. |
| DSA | `dsa/` | Teaching style and animation quality (`dsa-crash-course.html`) |
| Python My Course | `programming-languages/python/python-my-course.html` | A single course that runs from everyday essentials to advanced topics, with **outputs as trailing comments** in every snippet |

---

## 1. Layout and rules

```
projects/techtoday/study/<slug>/      ← <slug> = lowercase-hyphenated topic
├── <slug>-courses.html / .md         ← catalog page
├── <slug>-course.md / .html          ← THE course (Basic + Advanced on one page)
├── <slug>-study.css                  ← copied from design-patterns-study.css (§5)
└── <slug>-study.js                   ← copied from design-patterns-study.js, widgets stripped (§5)
```

- **Markdown first, then HTML.** Every `.html` has a same-named `.md` beside it, and both change together.
- **Incremental.** Write 3–5 sections per pass and append to the file. Never generate the whole course in one pass.
- No frameworks, build step, CDN, web fonts or external images. The folder is self-contained except the shared `../../site-header.css`.
- Catalog name: always `<slug>-courses.html`. Don't copy the legacy `programming-languages/programming-languages.html` name.
- **The topic folder already exists** (for example, it already has crash/detailed courses): add `<slug>-course.*` beside them, reuse the existing `<slug>-study.css/.js` (only add the level-divider CSS from §6 and any new widgets), and add a card to the existing catalog instead of creating a new one.
- **The topic belongs under a shared tile** (for example, a language under Programming): nest it as `study/<tile-slug>/<slug>/`, like `study/programming-languages/python/` or `study/devops/docker/`. Nested pages need an extra `../` (`../../../site-header.css`, `../../../logo.svg`), and the back link points to `../<tile-slug>-courses.html` (or `../programming-languages.html`).

---

## 2. Plan the syllabus first

Write and confirm the full TOC before any content. Every anchor and HTML ID depends on it.

### Structure: Level → Unit → Section

```
Basic       (level divider)
  Unit 1 …  (unit divider)
    1. …    (topic section)
  Unit 2 …
Advanced    (level divider)
  Unit 3 …  ← unit numbers continue across levels
    16. …   ← section numbers continue across levels: 1…N for the whole page
```

- **Basic: 12–18 sections in 2–4 units.** Cover the fundamentals and what people use daily, in the order a newcomer needs them. A reader who stops after Basic should be productive. Open with the one prerequisite idea that makes the rest legible (DSA: Big-O; Git: the commit graph; Kubernetes: desired state and the control loop). Close Basic with a short **"Basic recap"** section: a one-screen summary table plus "you can now…" bullets.
- **Advanced: 25–40 sections in 4–6 units.** Cover *everything else* in depth: how it works internally, the full API or feature surface, configuration, performance, concurrency, security, failure modes, debugging, testing, idioms and anti-patterns, ecosystem and tooling, and real-world patterns. Each section depends only on earlier ones (Basic included). Don't repeat Basic. Build on it: "In §4 you saw X. Here is how X actually works."
- The **last Advanced unit** ends with a **cheat sheet**, a **pattern-recognition / decision playbook** ("when you see X, reach for Y"), and **"Where to go next"** (numbered links to the catalog and 2–3 external official resources).
- A unit is a teaching arc, not a filing label (DSA: Linear Structures → Relational Structures → Core Algorithms; Design Patterns: Principles → Creational → Structural → Behavioural → In Practice). Order sections so each unit builds on the previous one.
- IDs are `<n>-<kebab-title>`. The Markdown heading carries the number (`## 14. Sorting`). In HTML the number moves into the topic badge and the title stays clean.
- Size guide: the HTML runs ~2,500–3,500 lines for Basic and ~6,000–9,000 for Advanced.

Present the TOC to the user (levels, units and numbered sections) and get it approved before writing.

### Section rhythm

**Basic section** (practical, mental-model first):

1. Meta-strip: the 2–4 facts or commands worth memorising.
2. A plain-language definition paragraph: what it is and *why it exists*.
3. Analogy: an everyday mental model (`.analogy`).
4. An animation (preferred) or a diagram.
5. Code with outputs as comments (§3): the idiomatic, everyday usage.
6. Strength/weakness `card-grid`: the trade-off.
7. A gotcha callout (`callout-warn`) for the mistake people actually make.
8. Questions part: 1–2 worked questions (reasoning in prose, then code with outputs).

**Advanced section** (depth, mechanism, edge cases):

1. Meta-strip.
2. "How it really works": the mechanism or internals, with an animation that steps through it.
3. A mental model that refines the Basic one ("the jar label was a simplification; really…").
4. `h3` subsections for each sub-feature, each with code and outputs.
5. Edge cases and failure modes, shown with code whose comments include the error output.
6. Performance and complexity notes, plus a comparison table of alternatives.
7. Best practices vs anti-patterns (`card-grid`), and a `callout-interview` for what interviewers probe.
8. Questions part: 2–4 worked questions, harder than Basic (design, debugging, "what does this print and why").

Always explain the *why* and the trade-off. Never write a section that is only a definition and a code block.

---

## 3. Code snippets with outputs as comments

This is a defining feature of this course. Follow `python-my-course.html`:

```python
nums = [3, 1, 2]
nums.sort()
print(nums)              # [1, 2, 3]
print(len(nums), nums[-1])  # 3 3

for i, n in enumerate(nums):
    print(i, n)
# 0 1
# 1 2
# 2 3

int("abc")               # ValueError: invalid literal for int() with base 10: 'abc'
```

```javascript
const user = { name: "Ana", tags: ["a", "b"] };
const copy = structuredClone(user);
copy.tags.push("c");
console.log(user.tags);   // [ 'a', 'b' ]
console.log(copy.tags);   // [ 'a', 'b', 'c' ]
```

```bash
git status --short
# M  src/app.py
# ?? notes.txt
```

Rules:

1. **Every line that produces output gets its exact output as a comment.** Single-line output goes in a trailing comment (`# …` for Python, bash, YAML and Ruby; `// …` for JS, TS, Java, Go, C and Rust; `-- …` for SQL), aligned in a column when several lines are close together. Multi-line output goes as comment lines directly below the statement.
2. **Show errors the same way:** `# TypeError: …` / `// Uncaught TypeError: …` with the real first line of the message.
3. **The outputs must be real.** Snippets are self-contained and run top to bottom. Execute each runnable snippet (`python3`, `node`, `bash`, `sqlite3`, …) and paste the actual output. Never guess it.
4. **Make output deterministic.** Avoid printing memory addresses, timestamps, random values or unordered set/hash iteration. If you can't avoid it, write `# e.g. 0x7f3a…` or `# (order may vary)`.
5. **Non-runnable snippets** (config files, manifests, Dockerfiles): follow the config with the command that uses it and that command's output as comments, or a separate `text` block labelled Output.
6. Keep snippets short (5–25 lines), with one idea per snippet and meaningful names (`order_total`, not `x`). A comment *above* a line explains intent; a comment *after* it shows output. Don't mix the two.
7. Language choice: use the topic's own language(s). For language-agnostic topics (DSA, design patterns, system design), use Python for Theory snippets and Python/JavaScript tabs for worked questions, with outputs as comments in both.
8. In HTML, escape `<`, `>` and `&` inside code, including in output comments (`# <class 'int'>` becomes `# &lt;class 'int'&gt;`).

---

## 4. Markdown course

Review the teaching here, while it's cheap to change. The HTML pass is then mechanical.

````markdown
<!--
Source: <slug>-course.html
Title: <Topic> Course | TechToday
Description: One sentence, specific, no marketing.
-->

<a id="<slug>-course"></a>

# <Topic>

Two or three sentences on how to read the page: start with Basic, and move to Advanced once Basic feels natural.

<a id="table-of-contents"></a>

## Table of Contents

**Basic**

1. [The first idea](#1-the-first-idea)

**Advanced**

16. [How it really works](#16-how-it-really-works)

---

<a id="basic"></a>

## Basic

One sentence: what Basic covers and who can stop here.

<a id="unit-1"></a>

## Unit 1 — Foundations

One sentence on what this unit covers and why it comes first.

<a id="1-the-first-idea"></a>

## 1. The first idea

- **Access** `O(1)` <!-- great -->

One paragraph of plain-language definition.

> **Analogy** 🎬
>
> **Picture it — cinema seats**
>
> The everyday mental model.

> **Interactive animation:** `cache-eviction` — rendered by the page script in the HTML version.

```python
seats = ["A1", "A2"]
print(seats[0])   # A1
```

- **Strength — …** …
- **Weakness — …** …

> **Warning**
>
> The gotcha people actually hit.

**Interview question**

*The question.*

The reasoning, in prose, before any code.

**Answer — move zeroes in place**

```python
…
print(arr)   # [1, 3, 0, 0]
```

```javascript
…
console.log(arr);   // [ 1, 3, 0, 0 ]
```

<a id="advanced"></a>

## Advanced

One sentence: what Advanced adds.
````

Markdown ⇄ HTML mapping:

1. `<a id="…"></a>` before a heading ⇄ `id` on `<h1>`–`<h4>` plus its `.headerlink`.
2. `## Basic` / `## Advanced` plus their description paragraph ⇄ `.level-divider` (§6).
3. `## Unit n — Title` plus its description paragraph ⇄ `.unit-divider` (§6).
4. `> **Key idea** / **Tip** / **Warning** / **Interview**` ⇄ `.callout-key` / `-tip` / `-warn` / `-interview`.
5. `> **Analogy** 🎬` plus a bold title ⇄ `.analogy` (`.analogy-icon`, `.analogy-body`).
6. `**Term**` plus value bullets ⇄ `ul.meta-strip`, where a trailing `<!-- great | good | ok | bad -->` picks the `.big-o` colour. `**Strength — …**` / `**Weakness — …**` bullets ⇄ `ul.card-grid` (`is-good` / `is-bad`).
7. `**Interview question**` plus an italic question and prose ⇄ `.worked` with `.worked-q`.
8. Consecutive fenced blocks under a bold label ⇄ `.code-tabs[data-label]`, with one `.tab-pane` per language.
9. A standalone fenced block ⇄ `<pre><code data-lang="<lang>">…</code></pre>`. Every fence declares its language.
10. `> **Interactive animation:** \`name\`` ⇄ `<div class="viz" data-viz="name"></div>`. Pin a variant with `` `name` (variant `opt`) `` ⇄ `data-option="opt"`.
11. Fenced `text` ⇄ `div.ascii` (diagrams) or `<pre><code data-lang="text">` (program output). An italic caption ⇄ `figcaption.viz-caption`. A table ⇄ `<table>`. A raw `<figure class="figure">` block passes through unchanged.
12. Everything in a section except `.worked` blocks ⇄ the **Theory** part. Every `.worked` block ⇄ the **Questions** part. End a worked question at a heading, a blockquote or the next question, never mid-theory.

The Markdown must read as a complete course before the HTML starts. Producing the HTML with a throwaway converter script (kept in `/tmp`, never committed) is recommended. Make it fail loudly when TOC and section IDs disagree, when a `data-viz` has no `VIZ` key, or when a fence has no language.

---

## 5. Scaffold assets

```bash
cd projects/techtoday/study && mkdir -p <slug>
cp design-patterns/design-patterns-study.css <slug>/<slug>-study.css
cp design-patterns/design-patterns-study.js  <slug>/<slug>-study.js
```

Always copy Design Patterns. It is the only study JS that has the full engine, the `scene` helper, the player, the accordion and the collapsible questions in one file. The others are missing pieces (for example, DSA keeps its accordion inline and `ai-study` has no player). Its highlighter only knows `python`, `javascript` and `typescript`, so **port the highlighter rules for any other language** (the keyword/builtin sets, the `LANG_SPEC` entry, the comment and string rules in `buildTokenizer`, and the `LANG_LABEL` entry) from a study JS that already has them:

| Port from | Extra languages it highlights |
|---|---|
| `git/git-study.js` | bash, yaml, ini, json |
| `devops/docker/docker-study.js` | bash, yaml, json, hcl |
| `dsa/dsa-study.js` | java, bash, yaml, json |
| `os/os-study.js` | c, bash |
| `distributed-communication-patterns/distributed-communication-patterns-study.js` | bash, yaml, json, proto, graphql |
| `ai-study/ai-study-study.js` | bash, sql, yaml, json, dockerfile, html |

If no file has a language, add it yourself. Typed languages can reuse a parent's sets (TypeScript = JavaScript sets plus `interface implements private readonly …`). After porting, check that the comment syntax in `buildTokenizer` matches the language (`#`, `//` or `--`); otherwise the output comments won't be highlighted as comments.

1. **CSS**: update the header comment and the eyebrow, `.study>h1:first-child::before { content: "<Topic> course"; }`. Delete the eyebrow rules for body classes you don't use (`is-crash`, `is-quick`, `is-advanced`). Append the level-divider CSS from §6.
2. **JS**: update the header comment and set `const LANG_KEY = "tt-<slug>-lang";`. Delete the copied topic widgets (every `VIZ[...]` between the `Design pattern widgets` banner and the `viz player` marker, including the whole `Detailed-course widgets` section). Keep everything else:
   - the engine helpers, including `bandHTML`/`pathHTML` and the `Extra render helpers`;
   - the shared helpers that sit *just under* the banner, before the first `VIZ[...]` (`linkHTML`, `classHTML`, `scene`, `chipHTML`/`rowHTML`/`stackHTML`). Don't delete them along with the widgets;
   - the player;
   - the **collapsible questions** block (`/* ---------------- collapsible questions */`), which adds the `+`/`-` `.worked-arrow` toggle and wraps answers in `.worked-body` (`hidden="until-found"`);
   - the accordion block;
   - the **syntax highlighter** (`esc`, the keyword/builtin sets, `LANG_SPEC`, `buildTokenizer`, `highlight`, `dedent` and the `pre > code` loop).

   Rename the banner to `<Topic> widgets`, then run `node --check <slug>-study.js`.

---

## 6. HTML page and components

Convert the approved Markdown section by section. Headings, IDs, prose and code stay verbatim; only the wrappers are new. Copy the shell from `design-patterns/design-patterns-crash-course.html`: `header.tt-site-header` → `div.progress` → `main.study-layout > nav.topic-menu + script + article.study` → `footer.study-footer` → `button.back-to-top` → `<script src="<slug>-study.js">`. Then change:

- `<title>`: `<Topic> Course | TechToday`
- the meta description: one specific sentence naming the actual topics
- the CSS/JS filenames
- the `<body>` element: remove the `is-crash` class
- the back link: `<slug>-courses.html`
- the `<h1>` and the footer text

Must-haves:

- `<p class="lede">` after the `<h1>`. It says the page runs Basic → Advanced and tells the reader to press **Play** on animations.
- Every `<h1>`–`<h4>` ends with `<a class="headerlink" href="#id" title="Permanent link">#</a>`.
- Pre-render the sidebar: `<nav class="topic-menu" aria-label="Topics"><details class="topic-menu-panel"><summary>Topics</summary><ol class="table-of-contents table-of-contents-numbered">…</ol></details></nav>`, followed by the desktop auto-open `<script>` (copy both from the reference) directly inside `main.study-layout`, before `article.study`. Use one `<li><a href="#<id>">Title</a></li>` per section, with the title unnumbered and no level or unit entries, so the scroll-spy and the numbering stay intact.
- The toolbar, then the Basic level divider, its units and sections, then the Advanced level divider, its units and sections.
- A `<!-- ============================================================ n -->` ruler before each section, and `<!-- ==== BASIC -->` / `<!-- ==== ADVANCED -->` rulers before the level dividers.

### Toolbar

```html
<div class="course-toolbar">
    <div class="course-toolbar-info">
        <span>Basic · 15 Topics</span>
        <span class="dot">&bull;</span>
        <span>Advanced · 32 Topics</span>
        <span class="dot">&bull;</span>
        <span>Mental Models, Interactive Animations &amp; Runnable Code</span>
    </div>
</div>
<div class="course-toolbar-actions">
    <button type="button" class="action-btn" data-course-action="expand-all">…svg…<span>Expand All</span></button>
    <button type="button" class="action-btn" data-course-action="collapse-all">…svg…<span>Collapse All</span></button>
</div>
```

### Level divider (Basic / Advanced)

```html
<!-- ==== BASIC -->
<div class="level-divider level-basic" id="basic">
    <div class="level-divider-badge">Level 1 · Topics 1–15</div>
    <h2 class="level-divider-title">Basic<a class="headerlink" href="#basic" title="Permanent link">#</a></h2>
    <p class="level-divider-desc">One sentence from the Markdown.</p>
</div>
```

For Advanced, use `level-advanced`, `id="advanced"` and `Level 2 · Topics 16–47`. Append this CSS to `<slug>-study.css`. It is deliberately heavier than `.unit-divider`, so the two levels read as the page's top-level split:

```css
/* ------------------------------------------------------------------
   Level divider (Basic / Advanced)
   ------------------------------------------------------------------ */
.level-divider {
    margin: 36px 0 14px;
    padding: 16px 18px;
    border: 1px solid rgba(56, 189, 248, 0.35);
    border-radius: 12px;
    background: linear-gradient(135deg, rgba(56, 189, 248, 0.14) 0%, rgba(56, 189, 248, 0.02) 100%);
}
.level-divider.level-advanced {
    border-color: rgba(167, 139, 250, 0.4);
    background: linear-gradient(135deg, rgba(167, 139, 250, 0.16) 0%, rgba(167, 139, 250, 0.02) 100%);
}
.level-divider-badge {
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #38bdf8;
}
.level-advanced .level-divider-badge { color: #a78bfa; }
.level-divider-title {
    margin: 4px 0 4px !important;
    padding: 0 !important;
    border: none !important;
    font-size: 24px !important;
    font-weight: 800 !important;
    color: #f8fafc !important;
}
.level-divider-desc {
    margin: 0 !important;
    font-size: 16px !important;
    color: #94a3b8 !important;
    line-height: 1.5;
}
```

### Unit divider

A unit divider sits between sections, never inside one. Units are numbered 1…U across the whole page:

```html
<div class="unit-divider" id="unit-3">
    <div class="unit-divider-badge">Unit 3</div>
    <div class="unit-divider-text">
        <h2 class="unit-divider-title">Internals<a class="headerlink" href="#unit-3" title="Permanent link">#</a></h2>
        <p class="unit-divider-desc">One sentence from the Markdown.</p>
    </div>
</div>
```

### Topic accordion

Every section is a collapsed card with a Theory part and, when it has worked questions, a Questions part. Nothing is expanded on load. Copy the chevron and arrow SVGs from the reference page:

```html
<section class="topic-section is-collapsed" id="sec-<id>" data-topic="<id>">
    <div class="topic-header" role="button" tabindex="0" aria-expanded="false" aria-controls="content-<id>">
        <div class="topic-header-main">
            <span class="topic-badge">3</span>
            <h2 id="<id>" class="topic-title">Factories<a class="headerlink" href="#<id>" title="Permanent link">#</a></h2>
        </div>
        <div class="topic-header-meta"><span class="topic-chevron" aria-hidden="true">…svg…</span></div>
    </div>
    <div class="topic-content" id="content-<id>">
        <div class="part-section is-collapsed" id="<id>-theory">
            <div class="part-header" role="button" tabindex="0" aria-expanded="false" aria-controls="body-<id>-theory">
                <div class="part-header-left">
                    <span class="part-indicator ind-theory"></span>
                    <h3 class="part-heading">Theory<a class="headerlink" href="#<id>-theory" title="Permanent link">#</a></h3>
                </div>
                <div class="part-header-right"><span class="part-arrow" aria-hidden="true">…svg…</span></div>
            </div>
            <div class="part-body" id="body-<id>-theory">…meta-strip, prose, analogy, viz, code, card-grid, h3 subsections, callouts…</div>
        </div>
        <div class="part-section is-collapsed" id="<id>-questions">
            …the same header with ind-questions, "Questions", and <span class="part-counter">2</span> before the arrow…
            <div class="part-body" id="body-<id>-questions">…every .worked block of the section…</div>
        </div>
    </div>
</section>
```

- Follow the ID pattern exactly (`sec-`, `content-`, `-theory`, `-questions`, `body-…`). The JS and deep links depend on it.
- `part-counter` equals the number of `.worked` blocks. Omit the Questions part when a section has none (recap, cheat sheet, playbook, where-to-go-next).
- Don't add inline scripts. The copied JS handles header click and Enter/Space toggles, TOC and `#hash` deep links (it opens the topic and part, then scrolls), Expand All / Collapse All for topics, parts and answers, the `+`/`-` toggles on `.worked` cards, code-tab labels and copy buttons.

### Components

These are styled by the copied CSS. Never use ad-hoc inline styles:

```html
<div class="callout callout-key">…</div>   <!-- also callout-tip, callout-warn (gotcha), callout-interview -->

<div class="analogy">
    <span class="analogy-icon">🎬</span>
    <div class="analogy-body"><b>Picture it — cinema seats</b><p>…</p></div>
</div>

<ul class="meta-strip">
    <li><b>Access</b> <code class="big-o o-great">O(1)</code></li>   <!-- o-great, o-good, o-ok, o-bad -->
</ul>

<ul class="card-grid">
    <li class="is-good"><b>Strength — …</b>…</li>
    <li class="is-bad"><b>Weakness — …</b>…</li>
</ul>

<div class="ascii">plain-text diagram, preserved whitespace</div>

<pre><code data-lang="python">
total = sum([1, 2, 3])
print(total)   # 6
</code></pre>

<div class="worked">
    <b>Interview question</b>
    <p class="worked-q">The question.</p>
    <p>The reasoning, in prose, before any code.</p>
    <div class="code-tabs" data-label="Answer — move zeroes in place">
        <div class="tab-pane" data-lang="python"><pre><code data-lang="python">
…
print(arr)   # [1, 3, 0, 0]
</code></pre></div>
        <div class="tab-pane" data-lang="javascript"><pre><code data-lang="javascript">
…
console.log(arr);   // [ 1, 3, 0, 0 ]
</code></pre></div>
    </div>
</div>
```

Code-block rules:

1. Every `<pre><code>` has `data-lang="<lang>"`, and that language is registered in `LANG_SPEC`. Unregistered values (e.g. `js`, `py`, `sh`) render as plain text.
2. In `.code-tabs`, each `.tab-pane` and its `<code>` share the same `data-lang`, and that language is in `LANG_LABEL`.
3. Escape `<`, `>` and `&` inside `<code>`.
4. Start code on the line after `<code data-lang="…">` and close it on its own line. `dedent()` strips the common indentation.
5. `text` is not a code language. Use `bash` for shell, Dockerfiles, `.env` and `requirements.txt`; `yaml` for Compose, Kubernetes and CI files; `json`; and `ini` (where registered) for git config files. Reserve `data-lang="text"` for program output, logs, prompts, ASCII diagrams, folder trees and checklists.
6. Tables need no wrapper (the JS adds `.table-wrap`).

---

## 7. Animations: the part that matters most

Preference order: **animated widget → SVG/ASCII diagram → table → prose**. Any stepwise process (a request travelling, a rebase, a scheduler switch, an event loop tick, a query plan) is a widget, not a paragraph.

Targets: **every Basic section has a widget or diagram, and at least ~70% have a widget.** Advanced sections get a widget for every mechanism they explain ("how it really works"). Each Markdown animation marker becomes a widget of the same name.

```html
<div class="viz" data-viz="linked-list"></div>
<div class="viz" data-viz="sorting" data-option="merge"></div>   <!-- pins a variant; omit for the picker -->
```

Register widgets in `<slug>-study.js`, above the `viz player` section:

```js
VIZ["cache-eviction"] = {
    title: "LRU cache eviction",
    legend: [["lg-act", "touched"], ["lg-out", "evicted"], ["lg-idle", "cold"]],
    options: [{ value: "lru", label: "LRU" }, { value: "lfu", label: "LFU" }],  // optional
    build(option) {
        const frames = [];
        frames.push({ stage: cellsHTML(arr, marks, tags), note: "Explain <em>this</em> step." });
        return frames;
    },
};
```

- `build()` precomputes every frame as `[{ stage, note }]` HTML strings. The player only swaps `innerHTML`, so playback is deterministic, scrubbable and reversible. Never use `setTimeout` in a widget.
- The player provides the controls, scrubber, speed, `step n / N`, autoplay on scroll-in (once, respecting `prefers-reduced-motion`) and auto-pause on scroll-out.
- `note` is where the teaching happens: one sentence on what changed and why, with `<code>` for state (`lo=0`). Aim for 8–20 frames, never more than ~30.
- Array and graph helpers: `cellsHTML(arr, marks, tags)`, `barsHTML(arr, marks)`, `gridHTML(rows, marks)`, `dataGridHTML(rows, marks)`, `svgHTML(w, h, body)`, `nodeHTML(x, y, label, state, r, sub)`, `edgeHTML(x1, y1, x2, y2, state)`, `esc()`, `clone()`.
- Diagram helpers: `boxHTML`, `arrowHTML`, `capHTML`, `seqHTML` (sequence diagrams), `timelineHTML`, `codeHTML(lines, marks)` (steps through source lines, which suits "what does this print" walkthroughs), `panesHTML(panes)` (side-by-side stacks, queues, memory) and `chipHTML`/`rowHTML`/`stackHTML`.
- `scene(W, H, nodes, edges, state)` is the workhorse for anything with boxes and arrows. Declare the layout once (`nodes = { id: { x, y, w, h, label, iface?, sub? } }`, `edges = [{ a, b, id?, label?, off?, dash? }]`). Each frame then passes only what changed: `{ n: { id: state }, e: { edgeId: state }, sub, label, elabel, caps }`. Arrows clip to box borders, `off` separates a request/response pair, and `iface: true` draws a dashed `«interface»` box.

Valid state classes (anything else fails silently as an unstyled frame):

1. `cellsHTML`: `is-active`, `is-cmp`, `is-done`, `is-out`, `is-window`, `is-dim`, `is-ghost`. Don't use `is-act` here.
2. `barsHTML`: `is-cmp`, `is-act`, `is-done`, `is-out`, `is-aux`.
3. `gridHTML` / `dataGridHTML` (keyed `"r,c"`): `is-head`, `is-act`, `is-cmp`, `is-done`, `is-empty`.
4. `nodeHTML`, `boxHTML` and `scene` nodes: `n-idle`, `n-act`, `n-cmp`, `n-done`, `n-out`. `scene` also accepts `n-ghost` and `hide`.
5. `edgeHTML`, `arrowHTML` and `scene` edges: `e-idle`, `e-act`, `e-done`. `scene` also accepts `hide`.
6. `codeHTML` lines and `panesHTML` items: `is-act`, `is-cmp`, `is-done`, `is-out` (panes also accept `is-ghost`).
7. Chips: `is-act`, `is-cmp`, `is-done`, `is-out`, `is-ghost`.
8. `legend`: `lg-cmp`, `lg-act`, `lg-done`, `lg-out`, `lg-idle`.

Widget design rules:

1. **One idea per widget.** The title states it, and every frame serves it.
2. **Set the scene, then move one thing per frame.** Frame 1 shows the layout with nothing active. Each later frame changes one or two states.
3. **Finish on the lesson.** The last note starts with `<b>Conclusion.</b>` and names the trade-off.
4. **Compare with variants.** Before/after or A vs B is one widget with `options` on the same layout. In Advanced, prefer variants that contrast the naive Basic approach with the advanced one.
5. **Colour means something, the same thing on the whole page:** `n-act` running, `n-done` finished, `n-out` failed or must change, `n-cmp` being checked. Every colour used has a legend entry.
6. **Labels fit.** Keep text inside its box, put long values in a `sub` line, and use `caps` counters for the number the widget is about.
7. **Check widgets headlessly.** Build every widget and variant in Node (slice the JS from `const VIZ = {};` to the `viz player` marker) and assert the frame count, a closing conclusion, no `undefined`/`NaN`, and only the state classes above.

Static pictures: inline `<svg role="img" aria-label="…">` inside `<figure class="figure">` with `<figcaption class="viz-caption">`, reusing the `n-*`/`e-*`/`vz-text` classes.

---

## 8. Catalog page

Copy `study/dsa/dsa-courses.html` (plus its `.md`), then change the title, description, favicon, hero copy and cards. It uses `../../style.css`, not the study CSS. For a single course, use one card in `.grid` (or `.grid.grid-2` if you add a second card, such as an external resources card). Each card is `.card > .card-header (span.icon + h3)`, a `<p>` that names the actual sections covered in Basic and Advanced (not adjectives), and `<a href="<slug>-course.html">Start learning &rarr;</a>`. If the catalog already exists, add the card beside the existing ones. The `.md` counterpart contains the title, the hero copy and one bullet per card with its link.

---

## 9. Homepage hub tile

Edit `.hub-grid` in `projects/techtoday/index.html`:

- **The topic already has a live tile** (e.g. Python, DSA): add `<li><a href="study/<slug>/<slug>-course.html"><Topic> Course</a></li>` before the `Show All &rarr;` bullet.
- **A WIP placeholder tile matches** (LLD, HLD, Databases, HTML & CSS, React Stack, MERN, Software Architecture, Software Projects, Web Performance, Web Security, …): convert it in place. Keep its position, `data-tile-id` and icon, change `hub-status wip`/`WIP` to `live`/`Live`, and replace `<p class="hub-tile-desc">…</p>` with the bullet list.
- **Otherwise, append a new tile:**

```html
<!-- <Topic> Tile -->
<div class="hub-tile is-collapsed" data-tile-id="<slug>">
    <div class="hub-tile-header" role="button" tabindex="0" aria-expanded="false"
        aria-label="Expand <Topic> tile">
        <div class="hub-tile-title">
            <span class="icon" aria-hidden="true"><svg …>…</svg></span>
            <h2><Topic></h2>
        </div>
        <span class="hub-status live">Live</span>
    </div>
    <div class="hub-tile-body">
        <ul class="hub-bullet-list">
            <li><a href="study/<slug>/<slug>-course.html"><Topic> Course</a></li>
            <li><a href="study/<slug>/<slug>-courses.html">Show All &rarr;</a></li>
        </ul>
    </div>
</div>
```

- Keep `is-collapsed`, `data-tile-id` and the header's `role`/`tabindex`/`aria-*` attributes.
- Icon: an inline 24×24 SVG with a gradient and a glow filter, like the other tiles. Give gradient and filter IDs a unique, topic-prefixed name (`k8sGrad`, `k8sGlow`), because every tile shares one document.
- Live tiles have no `hub-tile-desc` and no `.hub-cta`. The last bullet is always `Show All &rarr;`.

---

## 10. Update the docs

1. `projects/techtoday/README.md`: add the folder line under *Project Structure* (`├── <slug>/ ← <slug>-courses.html catalog + course (Basic + Advanced)`). Keep the tile counts in sync with `index.html`: the `index.html (N hub tiles)` comment in the tree, and *Design* item 3 (the total tiles, the category list and the "N are populated" count). Converting a WIP tile changes only the populated count. A new tile changes all three. Adding a course to an existing live tile changes none of them.
2. Root `TODO.md`: if the topic is listed under *Software & AI Engineering Courses*, append ` // done`.

---

## 11. Verification checklist

- [ ] `<slug>-course.html` and `<slug>-course.md` have the same levels, units, sections, prose and code.
- [ ] The Basic and Advanced level dividers render. Units sit inside levels. Section numbers run 1…N and unit numbers run 1…U across both levels.
- [ ] Basic has 12–18 sections and ends with the recap. Advanced has 25–40 sections and ends with the cheat sheet, the playbook and "Where to go next".
- [ ] Every runnable snippet was executed and its output comments match the real output. Every output-producing line has an output comment.
- [ ] Everything loads collapsed. Header click and Enter/Space toggle. Expand All / Collapse All drive topics, parts and answers. A `#<id>` URL and every sidebar link open and scroll to the right topic.
- [ ] Every section with `.worked` blocks has a Questions part whose counter matches. Each card has the `+`/`-` toggle, and answers start hidden.
- [ ] The sidebar renders, scroll-spy highlights the current topic, and at 390 px it collapses into the "Topics" drawer.
- [ ] Every `data-viz` has a `VIZ` key: `grep -o 'data-viz="[a-z0-9-]*"' study/<slug>/<slug>-course.html | sort -u`. The headless widget check passes for every variant, and widgets play, scrub and reverse.
- [ ] Every `<code>` has a registered `data-lang`, no code snippet is labelled `text`, and rendered non-`text` blocks contain `.tok-*` spans. Entities are escaped, copy buttons copy clean source, and tabs switch and persist.
- [ ] `node --check <slug>-study.js` passes. The page makes no external network requests, and the browser console has no errors.
- [ ] Course ↔ catalog ↔ homepage links resolve, including `../../index.html`.
- [ ] The README tile counts match `grep -c 'class="hub-tile is-collapsed"' projects/techtoday/index.html`, and `TODO.md` is updated.
