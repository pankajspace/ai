# UI Components, Styling & Interactive Scripts (`dsa-my-course` Design System)

This file holds the exact CSS and JavaScript blocks from `projects/techtoday/study/dsa/dsa-my-course.html` (and `dsa-study.css` / `dsa-study.js`) that power the 5-tier progressive-disclosure course UI. Copy them verbatim when scaffolding `<slug>-study.css` and `<slug>-study.js` (never invent ad-hoc styles or inline overrides).

---

## 1. Course Layout, De-Boxed Parts & Collapsible Component CSS

Ensure `<slug>-study.css` includes all rules below (when copying `design-patterns/design-patterns-study.css` or `dsa/dsa-study.css`, append or replace the course-layout tail so the inline `.worked` grid header, `.question-desc`, `.solution-title-toggle`, `.sol-complexity`, `.solution-body`, collapsible code blocks, and collapsible `.viz` animations are all present):

```css
/* ==========================================================================
   Compact Page Layout & Sidebar Spacing (Maximise Content Area)
   ========================================================================== */
.study-layout {
    grid-template-columns: 248px minmax(0, 1fr);
    gap: 16px;
    width: 96%;
    max-width: 1680px;
    padding: 12px 0 56px;
}

.study-layout .study {
    padding: 16px 0 0;
}

.study {
    width: 96%;
    max-width: 1680px;
    padding: 28px 0 56px;
}

.topic-menu {
    padding: 14px 10px 18px 0;
}

.topic-menu-title,
.topic-menu-panel > summary {
    margin: 0 0 8px;
}

.topic-menu .table-of-contents a {
    padding: 3px 8px;
    font-size: 12.5px;
    line-height: 1.35;
}

.study > h1:first-child {
    margin: 0 0 12px;
}

.study > h1:first-child::before {
    margin-bottom: 8px;
}

.lede {
    max-width: none;
    margin: 0 0 18px;
}

@media (max-width: 960px) {
    .study-layout {
        width: 96%;
        max-width: 1680px;
    }

    .topic-menu {
        margin: 0 -10px 6px;
        padding: 0 10px;
    }

    .topic-menu-panel > summary {
        padding: 10px 0;
    }
}

@media (max-width: 640px) {
    .study,
    .study-layout {
        width: 96%;
        max-width: 1680px;
        padding-top: 20px;
    }

    .study-layout {
        padding-top: 0;
    }

    .study > h1:first-child {
        margin-bottom: 12px;
    }
}

/* ==========================================================================
   Course Layout: Toolbar, Unit Dividers, Topic & De-Boxed Part Accordions
   ========================================================================== */

/* ------------------------------------------------------------------
   Course Toolbar
   ------------------------------------------------------------------ */
.course-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 8px;
    margin: 10px 0 6px;
    padding: 6px 10px;
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 7px;
}

.course-toolbar-actions {
    display: flex;
    gap: 6px;
    margin: 0 0 10px;
}

.action-btn {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 4px 10px;
    background: rgba(255, 255, 255, 0.035);
    border: 1px solid rgba(255, 255, 255, 0.07);
    border-radius: 6px;
    color: #f1f5f9;
    font-size: 12.5px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.15s ease;
}

.action-btn:hover {
    background: rgba(56, 189, 248, 0.1);
    border-color: rgba(56, 189, 248, 0.35);
    color: #38bdf8;
}

.course-toolbar-info {
    color: #8c9ba8;
    font-size: 12px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px 7px;
}

.course-toolbar-info .dot {
    opacity: 0.5;
}

/* ------------------------------------------------------------------
   Unit Dividers
   ------------------------------------------------------------------ */
.unit-divider {
    margin: 12px 0 6px;
    padding: 7px 10px;
    background: linear-gradient(90deg, rgba(56, 189, 248, 0.08) 0%, rgba(56, 189, 248, 0.01) 100%);
    border-left: 3px solid #38bdf8;
    border-radius: 0 7px 7px 0;
}

.unit-divider-badge {
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: 10.5px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: #38bdf8;
    margin-bottom: 1px;
}

.unit-divider-title {
    margin: 0 0 1px 0 !important;
    font-size: 16.5px !important;
    font-weight: 700 !important;
    color: #f1f5f9 !important;
    border: none !important;
    padding: 0 !important;
}

.unit-divider-desc {
    margin: 0 !important;
    font-size: 14.5px !important;
    color: #8c9ba8 !important;
    line-height: 1.4;
}

/* ------------------------------------------------------------------
   Topic Section (Tier 1 Accordion) - Sleek Modern Card
   ------------------------------------------------------------------ */
.topic-section {
    margin: 7px 0;
    background: #0f1217;
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 8px;
    overflow: hidden;
    transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
}

.topic-section:hover {
    border-color: rgba(56, 189, 248, 0.25);
}

.topic-section:not(.is-collapsed) {
    border-color: rgba(56, 189, 248, 0.35);
    border-left: 1px solid rgba(56, 189, 248, 0.35);
    box-shadow: 0 6px 22px -4px rgba(0, 0, 0, 0.45);
    background: #11141b;
}

.topic-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 8px 12px;
    background: transparent;
    cursor: pointer;
    user-select: none;
    transition: background 0.15s ease;
}

.topic-header:hover {
    background: rgba(255, 255, 255, 0.025);
}

.topic-section:not(.is-collapsed) .topic-header {
    background: linear-gradient(90deg, rgba(56, 189, 248, 0.07) 0%, rgba(20, 24, 33, 0.3) 100%);
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.topic-header:focus-visible {
    outline: 2px solid #38bdf8;
    outline-offset: -2px;
}

.topic-header-main {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    flex: 1;
    min-width: 0;
}

.topic-badge,
.topic-section:not(.is-collapsed) .topic-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    border-radius: 5px;
    font-size: 11px;
    font-weight: 700;
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    color: #38bdf8;
    background: rgba(56, 189, 248, 0.1);
    border: 1px solid rgba(56, 189, 248, 0.25);
    flex-shrink: 0;
    margin-top: 1px;
}

.topic-title {
    margin: 0 !important;
    padding: 0 !important;
    border: none !important;
    font-family: Georgia, "Times New Roman", serif !important;
    font-size: 17px !important;
    font-weight: 600 !important;
    color: #f1f5f9 !important;
    line-height: 1.35 !important;
    letter-spacing: -0.01em !important;
    flex: 1;
    min-width: 0;
    overflow-wrap: break-word;
}

.topic-title code {
    white-space: normal;
    overflow-wrap: break-word;
    word-break: normal;
    display: inline-block;
    max-width: 100%;
    vertical-align: baseline;
}

.topic-header-meta {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
}

.topic-chevron {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.06);
    color: #8c9ba8;
    transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1), background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.topic-chevron svg {
    width: 15px;
    height: 15px;
}

.topic-section:not(.is-collapsed) .topic-chevron {
    transform: rotate(180deg);
    background: rgba(56, 189, 248, 0.15);
    border-color: rgba(56, 189, 248, 0.35);
    color: #38bdf8;
}

.topic-content {
    padding: 6px 10px 10px;
}

.topic-section.is-collapsed .topic-content {
    display: none !important;
}

@keyframes accordionFadeIn {
    from {
        opacity: 0;
        transform: translateY(-3px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.topic-section:not(.is-collapsed) > .topic-content {
    animation: accordionFadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

/* ------------------------------------------------------------------
   Inner Part Section (Tier 2) - Seamless De-Boxed Row
   No enclosing box-in-a-box border!
   ------------------------------------------------------------------ */
.part-section {
    margin: 6px 0;
    background: transparent;
    border: none;
    border-radius: 0;
    overflow: visible;
}

.part-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 6px 10px;
    cursor: pointer;
    user-select: none;
    background: rgba(255, 255, 255, 0.025);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 6px;
    transition: background 0.15s ease, border-color 0.15s ease;
}

.part-header:hover {
    background: rgba(255, 255, 255, 0.045);
    border-color: rgba(255, 255, 255, 0.1);
}

.part-section:not(.is-collapsed) .part-header {
    background: rgba(255, 255, 255, 0.04);
    border-color: rgba(255, 255, 255, 0.09);
}

.part-section:not(.is-collapsed):has(.ind-theory) .part-header {
    background: rgba(167, 139, 250, 0.07);
    border-color: rgba(167, 139, 250, 0.28);
}

.part-section:not(.is-collapsed):has(.ind-questions) .part-header {
    background: rgba(56, 189, 248, 0.07);
    border-color: rgba(56, 189, 248, 0.28);
}

.part-header:focus-visible {
    outline: 2px solid #38bdf8;
    outline-offset: -2px;
}

.part-header-left {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    flex: 1;
    min-width: 0;
}

.part-heading {
    margin: 0 !important;
    padding: 0 !important;
    border: none !important;
    font-size: 16px !important;
    font-weight: 600 !important;
    color: #f1f5f9 !important;
    line-height: 1.4 !important;
    scroll-margin-top: 90px;
    flex: 1;
    min-width: 0;
    overflow-wrap: break-word;
}

.part-heading code {
    white-space: normal;
    overflow-wrap: break-word;
    word-break: normal;
    display: inline-block;
    max-width: 100%;
    vertical-align: baseline;
}

.part-heading .headerlink {
    display: inline-block;
    white-space: nowrap;
}

.part-indicator {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    display: inline-block;
    flex-shrink: 0;
    margin-top: 7px;
}

.ind-theory {
    background: #a78bfa;
    box-shadow: 0 0 6px #a78bfa;
}

.ind-questions {
    background: #38bdf8;
    box-shadow: 0 0 6px #38bdf8;
}

.part-counter {
    font-size: 11px;
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    color: #38bdf8;
    background: rgba(56, 189, 248, 0.1);
    padding: 1px 7px;
    border-radius: 10px;
    border: 1px solid rgba(56, 189, 248, 0.22);
    font-weight: 600;
}

.part-header-right {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
}

.part-arrow {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    border-radius: 4px;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.06);
    color: #8c9ba8;
    transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), color 0.2s ease, background 0.2s ease, border-color 0.2s ease;
}

.part-arrow svg {
    width: 13px;
    height: 13px;
}

.part-section:not(.is-collapsed) .part-arrow {
    transform: rotate(180deg);
    color: #38bdf8;
    background: rgba(56, 189, 248, 0.12);
    border-color: rgba(56, 189, 248, 0.25);
}

.part-body {
    padding: 6px 8px 4px;
}

.part-section:has(.ind-questions) > .part-body,
.part-section:has(.ind-assignments) > .part-body,
.part-section:has(.ind-problems) > .part-body,
.part-body:has(> .worked) {
    padding-left: 0;
    padding-right: 0;
}

.part-section.is-collapsed .part-body {
    display: none !important;
}

.part-section:not(.is-collapsed) > .part-body {
    animation: accordionFadeIn 0.18s cubic-bezier(0.16, 1, 0.3, 1);
}

/* ------------------------------------------------------------------
   Worked Question Cards (Tier 3) - Inline Header Grid & Soft Tint
   ------------------------------------------------------------------ */
.topic-content h3,
.part-body h3 {
    margin: 16px 0 8px;
    font-size: 17px;
}

.topic-content h4,
.part-body h4 {
    margin: 12px 0 6px;
    font-size: 16px;
}

.worked {
    margin: 7px 0;
    padding: 8px 10px;
    background: linear-gradient(135deg, rgba(197, 134, 192, 0.04) 0%, rgba(17, 21, 27, 0.5) 100%);
    border: 1px solid rgba(197, 134, 192, 0.16);
    border-left: 1px solid rgba(197, 134, 192, 0.16);
    border-radius: 7px;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15);
}

.worked:has(> b:first-child + .worked-q) {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    column-gap: 10px;
    align-items: baseline;
}

.worked > b:first-child {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 6px;
    color: #c586c0;
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
}

.worked:has(> b:first-child + .worked-q) > b:first-child {
    grid-column: 1;
    margin-bottom: 0;
    white-space: nowrap;
}

.worked-q {
    margin: 0 0 5px;
    font-size: 16px;
    font-weight: 600;
    line-height: 1.45;
    color: #f1f5f9;
}

.worked:has(> b:first-child + .worked-q) > .worked-q {
    grid-column: 2;
}

.worked:has(> b:first-child + .worked-q) > :not(b:first-child):not(.worked-q):not(.worked-arrow) {
    grid-column: 1 / -1;
}

.worked p,
.worked ol,
.worked ul {
    font-size: 16px;
    line-height: 1.6;
    color: #c6d1dc;
    margin: 0 0 10px;
}

.worked ol,
.worked ul {
    padding-left: 20px;
}

.worked li {
    font-size: 16px;
    line-height: 1.6;
}

.worked code {
    font-size: 14px;
}

/* ------------------------------------------------------------------
   Collapsible Solutions, Question Descriptions & Code Snippets (Tier 4)
   ------------------------------------------------------------------ */
.code-tab-label {
    display: block;
    margin: 14px 0 6px;
    font-size: 16px;
    font-weight: 600;
    line-height: 1.45;
    color: #f1f5f9;
}

.code-tab-label + .code-tabs {
    margin-top: 0;
}

.code-tabs {
    margin: 10px 0 0;
    background: #090c10;
    border: 1px solid rgba(255, 255, 255, 0.07);
    border-radius: 6px;
    overflow: hidden;
}

.tab-bar {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 3px 8px 0;
    background: rgba(255, 255, 255, 0.02);
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    cursor: pointer;
}

.code-tabs.is-code-collapsed .tab-bar {
    border-bottom-color: transparent;
}

.code-tabs .code-body[hidden],
.code-tabs[hidden] {
    display: none;
}

.code-tabs.has-solution-title .tab-bar {
    cursor: default;
}

.worked .solution-title-toggle {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 4px 8px;
    margin: 6px 0 3px !important;
    border-radius: 5px;
    background: rgba(15, 20, 28, 0.65);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-left: 2px solid rgba(224, 175, 104, 0.35);
    font-size: 13px !important;
    font-weight: 500 !important;
    line-height: 1.4;
    letter-spacing: 0.01em;
    color: #9fb3c8 !important;
    cursor: pointer;
    user-select: none;
    transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.worked .solution-title-toggle:hover {
    background: rgba(255, 255, 255, 0.045);
    border-color: rgba(224, 175, 104, 0.25);
    border-left-color: rgba(224, 175, 104, 0.65);
    color: #d8e4f0 !important;
}

.worked .solution-title-toggle:not(.is-code-collapsed) {
    background: rgba(224, 175, 104, 0.06);
    border-color: rgba(224, 175, 104, 0.22);
    border-left-color: #e0af68;
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
    margin-bottom: 0 !important;
    color: #f2c98a !important;
}

.worked .solution-body {
    margin: 0 0 6px;
    padding: 7px 9px 9px;
    background: rgba(9, 12, 16, 0.32);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-top: 0;
    border-left: 2px solid rgba(224, 175, 104, 0.28);
    border-radius: 0 0 6px 6px;
}

.worked .solution-body[hidden] {
    display: none;
}

.worked .solution-body > .code-tabs {
    margin-top: 0;
}

.worked .solution-body > :not(.code-tabs) + .code-tabs {
    margin-top: 10px;
}

.worked .solution-body > .code-tabs + :not(.code-tabs) {
    margin-top: 10px;
}

/* Solution explanation prose inside collapsed solution body */
.worked .solution-body p,
.worked .solution-body ol,
.worked .solution-body ul,
.worked .solution-body li {
    font-size: 13.5px;
    line-height: 1.55;
    color: #cbbca3;
    margin: 0 0 8px;
}

.worked .solution-body p strong,
.worked .solution-body li strong {
    color: #e2d3ba;
}

.worked .solution-body ol,
.worked .solution-body ul {
    padding-left: 18px;
}

.worked .solution-body li {
    margin-bottom: 4px;
}

.worked .solution-body li:last-child,
.worked .solution-body > :last-child {
    margin-bottom: 0;
}

.worked .solution-body code {
    font-size: 12px;
}

.worked .solution-body .ascii {
    font-size: 12px;
    color: #cbbca3;
}

/* Question description before the first solution */
.worked .question-desc {
    margin: 3px 0 7px;
    padding: 2px 0 2px 8px;
    border-left: 2px solid rgba(155, 180, 204, 0.3);
}

.worked .question-desc p,
.worked .question-desc ol,
.worked .question-desc ul,
.worked .question-desc li {
    font-size: 13.5px;
    line-height: 1.55;
    color: #9bb4cc;
    margin: 0 0 8px;
}

.worked .question-desc p strong,
.worked .question-desc li strong {
    color: #bfd3e6;
}

.worked .question-desc ol,
.worked .question-desc ul {
    padding-left: 18px;
}

.worked .question-desc li {
    margin-bottom: 4px;
}

.worked .question-desc li:last-child,
.worked .question-desc > :last-child {
    margin-bottom: 0;
}

.worked .question-desc code {
    font-size: 12px;
}

.worked .question-desc .ascii {
    font-size: 12px;
    color: #9bb4cc;
}

.worked .solution-title-toggle .code-toggle {
    margin-left: auto;
    margin-bottom: 0;
}

.worked .solution-title-toggle .sol-complexity {
    display: inline-flex;
    align-items: center;
    padding: 1px 6px;
    border-radius: 4px;
    background: rgba(224, 175, 104, 0.08);
    border: 1px solid rgba(224, 175, 104, 0.2);
    color: #d8b57a;
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.01em;
    white-space: nowrap;
}

.worked .solution-title-toggle:not(.is-code-collapsed) .sol-complexity {
    background: rgba(224, 175, 104, 0.14);
    border-color: rgba(224, 175, 104, 0.35);
    color: #f2c98a;
}

.worked .solution-title-toggle:not(.is-code-collapsed) .code-toggle-v {
    transform: scaleY(0);
}

.worked .solution-title-toggle:not(.is-code-collapsed) .code-toggle {
    color: #f2c98a;
    background: rgba(224, 175, 104, 0.1);
    border-color: rgba(224, 175, 104, 0.25);
}

.code-toggle {
    margin-left: auto;
    margin-bottom: 3px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    padding: 0;
    border-radius: 4px;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.06);
    color: #8c9ba8;
    cursor: pointer;
    flex-shrink: 0;
    transition: color 0.15s ease, background 0.15s ease, border-color 0.15s ease;
}

.code-toggle:hover {
    color: #f2c98a;
    background: rgba(224, 175, 104, 0.1);
    border-color: rgba(224, 175, 104, 0.3);
}

.code-toggle svg {
    width: 12px;
    height: 12px;
}

.code-toggle-v {
    transform-origin: center;
    transition: transform 0.18s cubic-bezier(0.4, 0, 0.2, 1);
}

.code-tabs:not(.is-code-collapsed) .code-toggle-v,
pre.is-collapsible-code:not(.is-code-collapsed) .code-toggle-v {
    transform: scaleY(0);
}

.code-tabs:not(.is-code-collapsed) .code-toggle,
pre.is-collapsible-code:not(.is-code-collapsed) .code-toggle {
    color: #f2c98a;
    background: rgba(224, 175, 104, 0.1);
    border-color: rgba(224, 175, 104, 0.25);
}

pre.is-collapsible-code .pre-code-label {
    display: none;
    font-family: "Avenir Next", Avenir, sans-serif;
    font-size: 12px;
    font-weight: 600;
    color: #f2c98a;
    letter-spacing: 0.03em;
}

pre.is-collapsible-code:not(.is-code-collapsed) .pre-code-toggle {
    position: absolute;
    top: 5px;
    right: 48px;
    z-index: 2;
    margin: 0;
}

pre.is-collapsible-code.is-code-collapsed {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 6px 8px 6px 12px;
    cursor: pointer;
}

pre.is-collapsible-code.is-code-collapsed .pre-code-label {
    display: inline-flex;
    align-items: center;
}

pre.is-collapsible-code.is-code-collapsed .pre-code-toggle {
    position: static;
    margin: 0;
}

pre.is-collapsible-code.is-code-collapsed code,
pre.is-collapsible-code.is-code-collapsed .copy-code {
    display: none;
}

.tab-bar .tab-label {
    display: none;
}

.tab {
    padding: 5px 12px 6px;
    font-size: 12px;
    font-weight: 600;
    color: #8c9ba8;
    background: transparent;
    border: 0;
    border-bottom: 2px solid transparent;
    cursor: pointer;
    user-select: none;
    transition: color 0.15s ease, border-color 0.15s ease;
}

.tab:hover {
    color: #f1f5f9;
}

.tab[aria-selected="true"] {
    color: #f2c98a;
    border-bottom-color: #e0af68;
    font-weight: 600;
}

.code-tabs pre {
    margin: 0;
    padding: 8px 10px;
    background: transparent;
    border: none;
    box-shadow: none;
}

/* ------------------------------------------------------------------
   Atmospheric Callouts, Analogies, Card Grids & Collapsible Animations (Tier 5)
   ------------------------------------------------------------------ */
.analogy {
    display: flex;
    gap: 8px;
    margin: 8px 0;
    padding: 8px 10px;
    background: linear-gradient(135deg, rgba(56, 189, 248, 0.05) 0%, rgba(17, 21, 26, 0.4) 100%);
    border: 1px solid rgba(56, 189, 248, 0.18);
    border-left: 3px solid #38bdf8;
    border-radius: 7px;
}

.analogy-icon {
    font-size: 19px;
    flex-shrink: 0;
    line-height: 1.2;
}

.callout {
    position: relative;
    margin: 8px 0;
    padding: 8px 10px 8px 32px;
    border-radius: 7px;
    border-left-width: 3px;
    border-style: solid;
}

.callout-key {
    background: linear-gradient(135deg, rgba(224, 175, 104, 0.05) 0%, rgba(17, 21, 26, 0.4) 100%);
    border-color: rgba(224, 175, 104, 0.18);
    border-left-color: #e0af68;
}

.callout-tip {
    background: linear-gradient(135deg, rgba(115, 201, 145, 0.05) 0%, rgba(17, 21, 26, 0.4) 100%);
    border-color: rgba(115, 201, 145, 0.18);
    border-left-color: #73c991;
}

.callout-warn {
    background: linear-gradient(135deg, rgba(244, 135, 113, 0.05) 0%, rgba(17, 21, 26, 0.4) 100%);
    border-color: rgba(244, 135, 113, 0.18);
    border-left-color: #f48771;
}

.callout-interview {
    background: linear-gradient(135deg, rgba(197, 134, 192, 0.05) 0%, rgba(17, 21, 26, 0.4) 100%);
    border: 1px solid rgba(197, 134, 192, 0.18);
    border-left: 1px solid rgba(197, 134, 192, 0.18);
}

.callout::before {
    top: 7px;
    left: 9px;
    font-size: 14px;
}

.card-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 6px;
    margin: 8px 0;
    padding: 0;
    list-style: none;
}

.card-grid li {
    padding: 7px 10px;
    border-radius: 6px;
    font-size: 15.5px;
    border: 1px solid rgba(255, 255, 255, 0.06);
    background: rgba(255, 255, 255, 0.02);
}

.card-grid li.is-good {
    background: linear-gradient(135deg, rgba(115, 201, 145, 0.05) 0%, rgba(17, 21, 26, 0.4) 100%);
    border-color: rgba(115, 201, 145, 0.18);
    border-left: 3px solid #73c991;
}

.card-grid li.is-bad {
    background: linear-gradient(135deg, rgba(244, 135, 113, 0.05) 0%, rgba(17, 21, 26, 0.4) 100%);
    border-color: rgba(244, 135, 113, 0.18);
    border-left: 3px solid #f48771;
}

.ascii {
    margin: 7px 0;
    padding: 8px 10px;
    font-size: 11.5px;
    border-radius: 6px;
    background: #080a0e;
    border: 1px solid rgba(255, 255, 255, 0.06);
}

.worked > .viz:last-child,
.worked-body > .viz:last-child {
    margin-bottom: 0;
}

.viz {
    margin: 7px 0;
    padding: 7px 8px;
    border-radius: 6px;
    background: rgba(255, 255, 255, 0.015);
    border: 1px solid rgba(255, 255, 255, 0.05);
}

.viz-controls {
    margin: 0 0 8px;
}

.viz.is-collapsible-viz .viz-head {
    align-items: center;
    cursor: pointer;
    user-select: none;
}

.viz.is-collapsible-viz .viz-title {
    margin-right: auto;
}

.viz.is-viz-collapsed {
    padding: 5px 8px;
}

.viz.is-viz-collapsed .viz-head {
    margin-bottom: 0;
}

.viz .viz-body[hidden] {
    display: none;
}

.viz-toggle {
    margin: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    padding: 0;
    border-radius: 4px;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.06);
    color: #8c9ba8;
    cursor: pointer;
    flex-shrink: 0;
    transition: color 0.15s ease, background 0.15s ease, border-color 0.15s ease;
}

.viz-toggle:hover {
    color: #38bdf8;
    background: rgba(56, 189, 248, 0.1);
    border-color: rgba(56, 189, 248, 0.3);
}

.viz-toggle svg {
    width: 12px;
    height: 12px;
}

.viz.is-collapsible-viz:not(.is-viz-collapsed) .code-toggle-v {
    transform: scaleY(0);
}

.viz.is-collapsible-viz:not(.is-viz-collapsed) .viz-toggle {
    color: #38bdf8;
    background: rgba(56, 189, 248, 0.1);
    border-color: rgba(56, 189, 248, 0.25);
}

.figure {
    margin: 7px 0;
    padding: 7px 8px;
    border-radius: 6px;
    background: rgba(255, 255, 255, 0.015);
    border: 1px solid rgba(255, 255, 255, 0.05);
}

.meta-strip {
    margin: 0 0 8px;
    gap: 5px 6px;
}

.meta-strip li {
    padding: 2px 8px;
    font-size: 11.5px;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.07);
}

.copy-code {
    top: 5px;
    right: 5px;
    padding: 2px 6px;
    font-size: 10px;
    border-radius: 4px;
    background: rgba(23, 28, 34, 0.9);
}

/* ==========================================================================
   Structured Theory UI — Editorial Spine, Concept Cards & Badged Lists
   ========================================================================== */

/* Theory body left violet guide rail matching .ind-theory */
.part-section:has(.ind-theory) > .part-body,
.part-body[id$="-theory"] {
    margin: 3px 0 4px 4px;
    padding: 8px 6px 6px 12px;
    border-left: 2px solid rgba(167, 139, 250, 0.24);
}

/* Lead definition & theory prose */
.part-section:has(.ind-theory) > .part-body > p,
.part-body[id$="-theory"] > p {
    color: #d4dde7;
    font-size: 15.5px;
    line-height: 1.65;
    margin: 0 0 9px;
}

.part-section:has(.ind-theory) > .part-body > p:first-of-type,
.part-body[id$="-theory"] > p:first-of-type {
    color: #e6edf5;
    font-size: 16px;
}

/* Inline code pills inside Theory (excludes code blocks & .big-o badges) */
.part-section:has(.ind-theory) .part-body :not(pre) > code:not(.big-o),
.part-body[id$="-theory"] :not(pre) > code:not(.big-o) {
    background: rgba(139, 159, 255, 0.1);
    border: 1px solid rgba(167, 139, 250, 0.22);
    color: #c4d9ff;
    padding: 1px 6px;
    border-radius: 4px;
    font-size: 0.87em;
}

/* Concept Sub-Cards (.theory-block) grouped around h3/h4 subheadings */
.theory-block {
    margin: 8px 0;
    background: linear-gradient(135deg, rgba(167, 139, 250, 0.045) 0%, rgba(15, 19, 26, 0.58) 100%);
    border: 1px solid rgba(167, 139, 250, 0.16);
    border-left: 3px solid rgba(167, 139, 250, 0.55);
    border-radius: 7px;
    overflow: hidden;
    transition: border-color 0.18s ease, box-shadow 0.18s ease;
}

.theory-block:hover {
    border-color: rgba(167, 139, 250, 0.28);
    border-left-color: #a78bfa;
}

.theory-block:first-child {
    margin-top: 2px;
}

.theory-block:last-child {
    margin-bottom: 2px;
}

.theory-block-head {
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 6px 10px 6px 11px;
    background: rgba(167, 139, 250, 0.055);
    border-bottom: 1px solid rgba(167, 139, 250, 0.12);
    cursor: pointer;
    user-select: none;
    transition: background 0.15s ease;
}

.theory-block-head:hover {
    background: rgba(167, 139, 250, 0.095);
}

.theory-block-head:focus-visible {
    outline: 2px solid #a78bfa;
    outline-offset: -2px;
}

.theory-block.is-theory-collapsed .theory-block-head {
    border-bottom-color: transparent;
}

.theory-block-pip {
    width: 6px;
    height: 6px;
    border-radius: 2px;
    transform: rotate(45deg);
    background: #a78bfa;
    box-shadow: 0 0 6px rgba(167, 139, 250, 0.65);
    flex-shrink: 0;
}

.theory-block-head > h3,
.theory-block-head > h4,
.theory-block-head > .theory-subheading {
    margin: 0 !important;
    padding: 0 !important;
    border: none !important;
    font-size: 15px !important;
    font-weight: 600 !important;
    line-height: 1.4 !important;
    color: #ede9fe !important;
    letter-spacing: 0.01em;
    flex: 1;
    min-width: 0;
}

.theory-block-toggle {
    margin-left: auto;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    padding: 0;
    border-radius: 4px;
    background: rgba(167, 139, 250, 0.08);
    border: 1px solid rgba(167, 139, 250, 0.22);
    color: #c4b5fd;
    cursor: pointer;
    flex-shrink: 0;
    transition: color 0.15s ease, background 0.15s ease, border-color 0.15s ease;
}

.theory-block-toggle:hover {
    color: #ede9fe;
    background: rgba(167, 139, 250, 0.18);
    border-color: rgba(167, 139, 250, 0.4);
}

.theory-block-toggle svg {
    width: 12px;
    height: 12px;
}

.theory-block:not(.is-theory-collapsed) .theory-block-toggle .code-toggle-v {
    transform: scaleY(0);
}

.theory-block-body {
    padding: 8px 10px;
}

.theory-block-body[hidden] {
    display: none;
}

.theory-block-body > p {
    color: #cdd8e3;
    font-size: 15px;
    line-height: 1.6;
    margin: 0 0 8px;
}

.theory-block-body > :last-child {
    margin-bottom: 0 !important;
}

/* Numbered Rule Lists inside Theory — Monospace Violet Step Badges */
.part-section:has(.ind-theory) .part-body > ol,
.part-section:has(.ind-theory) .theory-block-body > ol,
.part-body[id$="-theory"] > ol,
.part-body[id$="-theory"] .theory-block-body > ol,
.part-body[id$="-theory"] ol.theory-ordered-list {
    list-style: none;
    padding-left: 0;
    margin: 6px 0 8px;
    counter-reset: theory-step;
    display: flex;
    flex-direction: column;
    gap: 5px;
}

.part-section:has(.ind-theory) .part-body > ol > li,
.part-section:has(.ind-theory) .theory-block-body > ol > li,
.part-body[id$="-theory"] > ol > li,
.part-body[id$="-theory"] .theory-block-body > ol > li,
.part-body[id$="-theory"] ol.theory-ordered-list > li {
    counter-increment: theory-step;
    position: relative;
    margin: 0;
    padding: 6px 10px 6px 38px;
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 255, 255, 0.055);
    border-radius: 6px;
    color: #cdd8e3;
    font-size: 15px;
    line-height: 1.55;
    transition: background 0.15s ease, border-color 0.15s ease;
}

.part-section:has(.ind-theory) .part-body > ol > li:hover,
.part-section:has(.ind-theory) .theory-block-body > ol > li:hover,
.part-body[id$="-theory"] > ol > li:hover,
.part-body[id$="-theory"] .theory-block-body > ol > li:hover,
.part-body[id$="-theory"] ol.theory-ordered-list > li:hover {
    background: rgba(167, 139, 250, 0.05);
    border-color: rgba(167, 139, 250, 0.22);
}

.part-section:has(.ind-theory) .part-body > ol > li::before,
.part-section:has(.ind-theory) .theory-block-body > ol > li::before,
.part-body[id$="-theory"] > ol > li::before,
.part-body[id$="-theory"] .theory-block-body > ol > li::before,
.part-body[id$="-theory"] ol.theory-ordered-list > li::before {
    content: counter(theory-step);
    box-sizing: border-box;
    position: absolute;
    left: 8px;
    top: 6px;
    min-width: 22px;
    height: 20px;
    padding: 0 4px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 5px;
    background: rgba(167, 139, 250, 0.12);
    border: 1px solid rgba(167, 139, 250, 0.28);
    color: #c4b5fd;
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: 11px;
    font-weight: 700;
    line-height: 1;
}

/* Styled Key-Point Bullet Lists inside Theory */
.part-section:has(.ind-theory) .part-body > ul:not(.card-grid):not(.meta-strip),
.part-section:has(.ind-theory) .theory-block-body > ul:not(.card-grid):not(.meta-strip),
.part-body[id$="-theory"] > ul:not(.card-grid):not(.meta-strip),
.part-body[id$="-theory"] .theory-block-body > ul:not(.card-grid):not(.meta-strip),
.part-body[id$="-theory"] ul.theory-list {
    list-style: none;
    padding-left: 0;
    margin: 6px 0 8px;
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.part-section:has(.ind-theory) .part-body > ul:not(.card-grid):not(.meta-strip) > li,
.part-section:has(.ind-theory) .theory-block-body > ul:not(.card-grid):not(.meta-strip) > li,
.part-body[id$="-theory"] > ul:not(.card-grid):not(.meta-strip) > li,
.part-body[id$="-theory"] .theory-block-body > ul:not(.card-grid):not(.meta-strip) > li,
.part-body[id$="-theory"] ul.theory-list > li {
    position: relative;
    margin: 0;
    padding: 6px 10px 6px 22px;
    background: rgba(255, 255, 255, 0.016);
    border: 1px solid rgba(255, 255, 255, 0.048);
    border-left: 2px solid rgba(56, 189, 248, 0.38);
    border-radius: 0 6px 6px 0;
    color: #cdd8e3;
    font-size: 15px;
    line-height: 1.55;
    transition: background 0.15s ease, border-color 0.15s ease;
}

.part-section:has(.ind-theory) .part-body > ul:not(.card-grid):not(.meta-strip) > li:hover,
.part-section:has(.ind-theory) .theory-block-body > ul:not(.card-grid):not(.meta-strip) > li:hover,
.part-body[id$="-theory"] > ul:not(.card-grid):not(.meta-strip) > li:hover,
.part-body[id$="-theory"] .theory-block-body > ul:not(.card-grid):not(.meta-strip) > li:hover,
.part-body[id$="-theory"] ul.theory-list > li:hover {
    background: rgba(56, 189, 248, 0.045);
    border-color: rgba(56, 189, 248, 0.2);
    border-left-color: #38bdf8;
}

.part-section:has(.ind-theory) .part-body > ul:not(.card-grid):not(.meta-strip) > li::before,
.part-section:has(.ind-theory) .theory-block-body > ul:not(.card-grid):not(.meta-strip) > li::before,
.part-body[id$="-theory"] > ul:not(.card-grid):not(.meta-strip) > li::before,
.part-body[id$="-theory"] .theory-block-body > ul:not(.card-grid):not(.meta-strip) > li::before,
.part-body[id$="-theory"] ul.theory-list > li::before {
    content: "\25B8";
    position: absolute;
    left: 8px;
    top: 6px;
    color: #38bdf8;
    font-size: 13px;
    line-height: 1.55;
}

/* Keep nested lists inside theory list items clean & compact */
.part-body[id$="-theory"] li > ol,
.part-body[id$="-theory"] li > ul {
    margin: 6px 0 2px;
    padding-left: 20px;
    list-style: disc;
    display: block;
}

.part-body[id$="-theory"] li > ol {
    list-style: decimal;
}

.part-body[id$="-theory"] li > ol > li,
.part-body[id$="-theory"] li > ul > li {
    padding: 2px 0;
    background: none;
    border: none;
    border-radius: 0;
    font-size: 14.5px;
}

.part-body[id$="-theory"] li > ol > li::before,
.part-body[id$="-theory"] li > ul > li::before {
    content: none;
}

/* Crisp lead-in bold terms inside theory lists */
.part-body[id$="-theory"] li > strong:first-child {
    color: #f8fafc;
}

/* Refined ASCII traces & meta-strip pills inside Theory */
.part-section:has(.ind-theory) .ascii,
.part-body[id$="-theory"] .ascii {
    margin: 7px 0 8px;
    padding: 8px 10px;
    font-size: 12.5px;
    line-height: 1.55;
    color: #cbd5e1;
    background: linear-gradient(180deg, rgba(11, 15, 22, 0.92) 0%, rgba(8, 10, 14, 0.96) 100%);
    border: 1px solid rgba(56, 189, 248, 0.16);
    border-left: 3px solid rgba(56, 189, 248, 0.5);
    border-radius: 0 6px 6px 0;
}

.part-section:has(.ind-theory) .meta-strip,
.part-body[id$="-theory"] .meta-strip {
    margin: 0 0 10px;
    gap: 6px;
}

.part-section:has(.ind-theory) .meta-strip li,
.part-body[id$="-theory"] .meta-strip li {
    padding: 3px 8px;
    font-size: 12px;
    border-radius: 5px;
    background: rgba(167, 139, 250, 0.055);
    border: 1px solid rgba(167, 139, 250, 0.18);
}

@media (max-width: 720px) {
    .part-section:has(.ind-theory) > .part-body,
    .part-body[id$="-theory"] {
        margin-left: 2px;
        padding: 6px 4px 6px 9px;
    }

    .theory-block-body {
        padding: 7px 8px;
    }

    .part-body[id$="-theory"] ol.theory-ordered-list > li,
    .part-body[id$="-theory"] > ol > li,
    .part-body[id$="-theory"] .theory-block-body > ol > li {
        padding: 6px 8px 6px 34px;
    }

    .part-body[id$="-theory"] ol.theory-ordered-list > li::before,
    .part-body[id$="-theory"] > ol > li::before,
    .part-body[id$="-theory"] .theory-block-body > ol > li::before {
        left: 7px;
        top: 6px;
    }
}

/* Side-by-side animation visual + explanatory code block inside the same .viz-stage container
   (from dsa-my-course; stacks cleanly on narrower widths) */

.viz-split {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: center;
    gap: 14px;
    padding: 0 6px;
}

.viz-visual-col {
    flex: 1 1 420px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
}

.viz-code-col {
    flex: 1 1 360px;
    max-width: 560px;
    min-width: 280px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    text-align: left;
}

.viz-code-panel,
.viz-cond-box {
    border: 1px solid var(--line);
    border-radius: 8px;
    background: #0d1116;
    overflow: hidden;
}

.viz-code-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 6px 10px;
    border-bottom: 1px solid var(--line-soft);
    background: #121820;
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--muted);
}

.viz-code-pill {
    padding: 2px 7px;
    border-radius: 4px;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.02em;
    text-transform: none;
    white-space: nowrap;
}

.viz-code-pill.is-act { color: var(--page); background: var(--accent); }
.viz-code-pill.is-cmp { color: var(--page); background: var(--blue); }
.viz-code-pill.is-done { color: var(--page); background: var(--green); }
.viz-code-pill.is-out { color: var(--page); background: var(--red); }

.viz-code-panel .codeviz {
    max-width: none;
    margin: 0;
    border: none;
    border-radius: 0;
    padding: 6px 0;
    color-scheme: dark;
    scrollbar-width: thin;
    scrollbar-color: rgba(255, 255, 255, 0.16) transparent;
}

.viz-code-panel .cline {
    grid-template-columns: 26px 1fr;
    gap: 6px;
    padding: 1px 10px 1px 4px;
    font-size: 11.5px;
    line-height: 1.56;
}

.viz-cond-list {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 7px 10px;
}

.viz-cond-row {
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 6px;
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: 11.5px;
    line-height: 1.5;
    color: #c6d1dc;
}

.viz-cond-line { color: #6d7986; font-size: 10.5px; font-weight: 700; min-width: 24px; }
.viz-cond-expr { color: #e6edf3; }
.viz-cond-res { padding: 0 6px; border-radius: 4px; font-size: 10.5px; font-weight: 700; }
.viz-cond-res.is-true { color: var(--green); background: rgba(115, 201, 145, 0.14); border: 1px solid rgba(115, 201, 145, 0.35); }
.viz-cond-res.is-false { color: var(--red); background: rgba(244, 135, 113, 0.14); border: 1px solid rgba(244, 135, 113, 0.35); }
.viz-cond-res.is-exec { color: var(--accent); background: rgba(224, 175, 104, 0.15); border: 1px solid rgba(224, 175, 104, 0.35); }
.viz-cond-res.is-link { color: var(--blue); background: rgba(140, 200, 255, 0.14); border: 1px solid rgba(140, 200, 255, 0.35); }

@media (prefers-reduced-motion: reduce) {
    .topic-section:not(.is-collapsed) > .topic-content,
    .part-section:not(.is-collapsed) > .part-body {
        animation: none !important;
    }
}
```

---

## 2. Level Differentiation CSS (Basic vs Advanced)

Keep this block at the bottom of `<slug>-study.css` so Basic (teal-emerald) and Advanced (violet-purple) stay visually distinct across toolbar jump pills, sidebar TOC headers and active states, `.level-group` track rails, `.level-divider` chapter banners, `.unit-divider` headers, and `.topic-section` accordion cards:

```css
/* ------------------------------------------------------------------
   Level Differentiation (Basic vs Advanced)
   ------------------------------------------------------------------ */

/* Toolbar level jump pills */
.level-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 3px 10px;
    border-radius: 999px;
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-decoration: none;
    transition: background 0.15s ease, border-color 0.15s ease, transform 0.15s ease;
}
.level-pill::before {
    content: "";
    width: 6px;
    height: 6px;
    border-radius: 50%;
    flex-shrink: 0;
}
.level-pill-basic {
    color: #2dd4bf;
    background: rgba(45, 212, 191, 0.1);
    border: 1px solid rgba(45, 212, 191, 0.3);
}
.level-pill-basic::before {
    background: #2dd4bf;
    box-shadow: 0 0 6px rgba(45, 212, 191, 0.8);
}
.level-pill-basic:hover,
.level-pill-basic:focus-visible {
    color: #5eead4;
    background: rgba(45, 212, 191, 0.18);
    border-color: rgba(45, 212, 191, 0.55);
}
.level-pill-advanced {
    color: #c084fc;
    background: rgba(192, 132, 252, 0.1);
    border: 1px solid rgba(192, 132, 252, 0.32);
}
.level-pill-advanced::before {
    background: #c084fc;
    box-shadow: 0 0 6px rgba(192, 132, 252, 0.8);
}
.level-pill-advanced:hover,
.level-pill-advanced:focus-visible {
    color: #d8b4fe;
    background: rgba(192, 132, 252, 0.18);
    border-color: rgba(192, 132, 252, 0.58);
}

/* Sidebar TOC level group headers & level-tinted links */
.table-of-contents-numbered li.toc-level-heading {
    counter-increment: none;
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 14px 0 6px;
    padding: 4px 8px;
    border-radius: 5px;
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    user-select: none;
}
.table-of-contents-numbered li.toc-level-heading:first-child { margin-top: 2px; }
.table-of-contents-numbered li.toc-level-heading::before {
    content: "";
    width: 6px;
    height: 6px;
    border-radius: 50%;
    flex-shrink: 0;
}
.table-of-contents-numbered li.toc-level-basic {
    color: #2dd4bf;
    background: rgba(45, 212, 191, 0.08);
    border: 1px solid rgba(45, 212, 191, 0.22);
}
.table-of-contents-numbered li.toc-level-basic::before { background: #2dd4bf; }
.table-of-contents-numbered li.toc-level-advanced {
    margin-top: 18px;
    color: #c084fc;
    background: rgba(192, 132, 252, 0.09);
    border: 1px solid rgba(192, 132, 252, 0.25);
}
.table-of-contents-numbered li.toc-level-advanced::before {
    background: #c084fc;
    border-radius: 1px;
    transform: rotate(45deg);
}
.topic-menu .table-of-contents .toc-level-basic ~ li:not(.toc-unit-heading) a:hover,
.topic-menu .table-of-contents .toc-level-basic ~ li:not(.toc-unit-heading) a:focus-visible,
.topic-menu .table-of-contents .toc-level-basic ~ li:not(.toc-unit-heading) a.is-active {
    color: #5eead4;
    background: rgba(45, 212, 191, 0.09);
    border-left-color: #2dd4bf;
}
.topic-menu .table-of-contents .toc-level-advanced ~ li:not(.toc-unit-heading) a:hover,
.topic-menu .table-of-contents .toc-level-advanced ~ li:not(.toc-unit-heading) a:focus-visible,
.topic-menu .table-of-contents .toc-level-advanced ~ li:not(.toc-unit-heading) a.is-active {
    color: #d8b4fe;
    background: rgba(192, 132, 252, 0.1);
    border-left-color: #c084fc;
}

/* Sidebar TOC Unit Indication (groups topics visually under each unit) */
.table-of-contents-numbered li.toc-unit-heading {
    --toc-unit-accent: #38bdf8;
    --toc-unit-rgb: 56, 189, 248;
    counter-increment: none;
    margin: 9px 0 3px;
}
.table-of-contents-numbered li.toc-unit-heading:first-child,
.table-of-contents-numbered li.toc-level-heading + li.toc-unit-heading {
    margin-top: 5px;
}
.table-of-contents-numbered li.toc-level-basic ~ li.toc-unit-heading {
    --toc-unit-accent: #2dd4bf;
    --toc-unit-rgb: 45, 212, 191;
}
.table-of-contents-numbered li.toc-level-advanced ~ li.toc-unit-heading {
    --toc-unit-accent: #c084fc;
    --toc-unit-rgb: 192, 132, 252;
}
.topic-menu .table-of-contents li.toc-unit-heading > a.toc-unit-link {
    display: flex;
    flex-direction: column;
    gap: 1px;
    padding: 4px 7px;
    border-left: 2px solid rgba(var(--toc-unit-rgb), 0.72);
    border-radius: 0 5px 5px 0;
    background: rgba(var(--toc-unit-rgb), 0.06);
    text-decoration: none;
    transition: background 0.15s ease, border-color 0.15s ease;
}
.topic-menu .table-of-contents li.toc-unit-heading > a.toc-unit-link::before {
    content: none !important;
}
.topic-menu .table-of-contents li.toc-unit-heading > a.toc-unit-link:hover,
.topic-menu .table-of-contents li.toc-unit-heading > a.toc-unit-link:focus-visible,
.topic-menu .table-of-contents li.toc-unit-heading.is-active-unit > a.toc-unit-link {
    background: rgba(var(--toc-unit-rgb), 0.13);
    border-left-color: var(--toc-unit-accent);
}
.toc-unit-badge {
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: 9.5px;
    font-weight: 700;
    letter-spacing: 0.09em;
    text-transform: uppercase;
    color: var(--toc-unit-accent);
    line-height: 1.25;
}
.toc-unit-title {
    font-size: 11.5px;
    font-weight: 600;
    color: #d4dde7;
    line-height: 1.3;
}
.topic-menu .table-of-contents li.toc-unit-heading > a.toc-unit-link:hover .toc-unit-title,
.topic-menu .table-of-contents li.toc-unit-heading.is-active-unit > a.toc-unit-link .toc-unit-title {
    color: #f8fafc;
}
/* Subtle nested guide rail for topics under units */
.topic-menu .table-of-contents:has(li.toc-unit-heading) > li:not(.toc-level-heading):not(.toc-unit-heading) > a {
    margin-left: 6px;
    padding: 3px 8px;
    border-left: 1.5px solid rgba(255, 255, 255, 0.08);
    border-radius: 0 4px 4px 0;
}

/* Level group track wrapper */
.level-group {
    --lvl-accent: #2dd4bf;
    --lvl-accent-soft: #5eead4;
    --lvl-accent-rgb: 45, 212, 191;
    --lvl-accent-2-rgb: 56, 189, 248;
    --lvl-card-bg: #0f1317;
    --lvl-card-open-bg: #10161c;
    position: relative;
    margin: 14px 0 20px;
    padding-left: 10px;
    border-left: 2px solid rgba(var(--lvl-accent-rgb), 0.28);
}
.level-group.level-basic {
    --lvl-accent: #2dd4bf;
    --lvl-accent-soft: #5eead4;
    --lvl-accent-rgb: 45, 212, 191;
    --lvl-accent-2-rgb: 56, 189, 248;
    --lvl-card-bg: #0e1317;
    --lvl-card-open-bg: #10171d;
}
.level-group.level-advanced {
    --lvl-accent: #c084fc;
    --lvl-accent-soft: #d8b4fe;
    --lvl-accent-rgb: 192, 132, 252;
    --lvl-accent-2-rgb: 244, 114, 182;
    --lvl-card-bg: #11101a;
    --lvl-card-open-bg: #151322;
    margin-top: 24px;
    padding-top: 4px;
    border-left-color: rgba(192, 132, 252, 0.34);
}

/* Level divider banner */
.level-divider {
    position: relative;
    overflow: hidden;
    margin: 0 0 10px;
    padding: 12px 14px 10px;
    border: 1px solid rgba(var(--lvl-accent-rgb, 45, 212, 191), 0.35);
    border-radius: 10px;
    background:
        radial-gradient(circle at 100% 0%, rgba(var(--lvl-accent-2-rgb, 56, 189, 248), 0.14) 0%, transparent 52%),
        linear-gradient(135deg, rgba(var(--lvl-accent-rgb, 45, 212, 191), 0.14) 0%, rgba(15, 18, 23, 0.85) 70%);
    box-shadow: 0 8px 22px -12px rgba(0, 0, 0, 0.6);
    scroll-margin-top: 76px;
}
.level-divider::before {
    content: "";
    position: absolute;
    inset: 0 0 auto 0;
    height: 3px;
    background: linear-gradient(90deg, var(--lvl-accent, #2dd4bf) 0%, rgba(var(--lvl-accent-2-rgb, 56, 189, 248), 0.85) 60%, transparent 100%);
}
.level-divider.level-advanced {
    border-color: rgba(192, 132, 252, 0.42);
    background:
        radial-gradient(rgba(192, 132, 252, 0.12) 1px, transparent 1px),
        radial-gradient(circle at 100% 0%, rgba(244, 114, 182, 0.14) 0%, transparent 50%),
        linear-gradient(135deg, rgba(192, 132, 252, 0.16) 0%, rgba(17, 16, 26, 0.92) 72%);
    background-size: 18px 18px, 100% 100%, 100% 100%;
}
.level-divider-badge {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 3px 10px;
    border-radius: 999px;
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--lvl-accent, #2dd4bf);
    background: rgba(var(--lvl-accent-rgb, 45, 212, 191), 0.12);
    border: 1px solid rgba(var(--lvl-accent-rgb, 45, 212, 191), 0.32);
}
.level-divider-badge::before {
    content: "";
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--lvl-accent, #2dd4bf);
    box-shadow: 0 0 8px var(--lvl-accent, #2dd4bf);
}
.level-advanced .level-divider-badge {
    color: #d8b4fe;
    background: rgba(192, 132, 252, 0.14);
    border-color: rgba(192, 132, 252, 0.38);
}
.level-advanced .level-divider-badge::before {
    background: #c084fc;
    border-radius: 1px;
    transform: rotate(45deg);
    box-shadow: 0 0 8px #c084fc;
}
.level-divider-title {
    margin: 6px 0 3px !important;
    padding: 0 !important;
    border: none !important;
    font-size: 24px !important;
    font-weight: 800 !important;
    color: #f8fafc !important;
}
.level-divider-desc {
    margin: 0 !important;
    font-size: 14.5px !important;
    color: #cbd5e1 !important;
    line-height: 1.5;
}

/* Level-themed unit dividers & topic accordion cards */
.level-group .unit-divider {
    background: linear-gradient(90deg, rgba(var(--lvl-accent-rgb), 0.1) 0%, rgba(var(--lvl-accent-rgb), 0.01) 100%);
    border-left: 3px solid var(--lvl-accent);
}
.level-group .unit-divider-badge { color: var(--lvl-accent); }
.level-group .topic-section {
    background: var(--lvl-card-bg);
    border-color: rgba(var(--lvl-accent-rgb), 0.12);
}
.level-group .topic-section:hover { border-color: rgba(var(--lvl-accent-rgb), 0.34); }
.level-group .topic-section:not(.is-collapsed) {
    background: var(--lvl-card-open-bg);
    border-color: rgba(var(--lvl-accent-rgb), 0.42);
    border-left: 3px solid var(--lvl-accent);
}
.level-group .topic-section:not(.is-collapsed) .topic-header {
    background: linear-gradient(90deg, rgba(var(--lvl-accent-rgb), 0.09) 0%, rgba(20, 24, 33, 0.3) 100%);
}
.level-group .topic-header:focus-visible { outline-color: var(--lvl-accent); }
.level-group .topic-badge,
.level-group .topic-section:not(.is-collapsed) .topic-badge {
    color: var(--lvl-accent);
    background: rgba(var(--lvl-accent-rgb), 0.11);
    border-color: rgba(var(--lvl-accent-rgb), 0.28);
}
.level-group.level-advanced .topic-badge {
    border-radius: 6px;
    box-shadow: inset 0 0 0 1px rgba(192, 132, 252, 0.12);
}
.level-group .topic-section:not(.is-collapsed) .topic-chevron {
    background: rgba(var(--lvl-accent-rgb), 0.16);
    border-color: rgba(var(--lvl-accent-rgb), 0.4);
    color: var(--lvl-accent);
}

@media (max-width: 640px) {
    .level-group { padding-left: 8px; border-left-width: 2px; }
    .level-divider { padding: 10px 12px 9px; }
}
```

---

## 3. Collapsible Solutions, Question Descriptions, Code & Animations JS

First, inside `mountViz(root)` in `<slug>-study.js`, ensure animation controls are mounted at the **top** of the animation (immediately below `.viz-head`, above `.viz-stage` and `.viz-note`) rather than at the bottom, and in `setupTopicMenu()` exclude `.toc-unit-link` from topic scrollspy links (`list.querySelectorAll("a:not(.toc-unit-link)")`) so unit jump links don't steal `.is-active` from topic links:

```javascript
root.append(head, controls, stage, note);
```

Then append this block to the very bottom of `<slug>-study.js` (after `mountViz`, `collapsible questions`, and `topic & part accordions` have all executed) so `.viz-body` wraps `[.viz-controls, .viz-stage, .viz-note, .viz-legend?]`. Update `LANG_NAMES` if the course registers extra languages:

```javascript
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
```

---

## 4. Optional External Widget Bundle (`<slug>-viz.js`) & Offline Mermaid

1. **External widget bundle (`<slug>-viz.js`)**: When a course has many topic and question animations (for example, 80+ widgets like `dsa-my-viz.js`), keep `<slug>-study.js` lean by exposing `VIZ_API` right before `document.querySelectorAll("[data-viz]").forEach(mountViz);` (copy lines 3934–3961 of `study/dsa/dsa-study.js`, renaming `DSA_VIZ_PLUGINS` to `COURSE_VIZ_PLUGINS`), and load `<script src="<slug>-viz.js" defer></script>` right before `<script src="<slug>-study.js" defer></script>`.
2. **Offline Mermaid flowcharts (`pre.mermaid`)**: If a course includes `flowchart TD` / `flowchart LR` diagrams, port the zero-dependency offline `renderMermaid` block (`/* ---- mermaid diagrams */`, lines 251–595 of `study/dsa/dsa-study.js`), which renders `<pre class="mermaid">…</pre>` into `<figure class="figure mermaid-fig">` inline SVGs with zero network requests.
