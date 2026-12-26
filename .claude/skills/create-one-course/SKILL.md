---
description: "Use when: creating ONE course (not a crash + detailed pair) for a topic on the TechToday study site, split into a Basic level (fundamental, most-used concepts) and an Advanced level (everything about the topic in depth), following the dsa-my-course UI, layout, 5-tier progressive-disclosure components, numbered-list theory, problem-solving approaches, mental models and visualisation guides, practical tips, multi-approach collapsible solutions, animated visualisations, code snippets with outputs as comments, cheatsheets and helpful reference playbooks, a catalog page and a homepage hub tile"
name: "create-one-course"
argument-hint: "One topic (e.g. 'Kubernetes', 'SQL', 'React')"
---

For one topic, build **one course page** with two levels:

1. **Basic**: the fundamental and most commonly used concepts — what a practitioner touches every week — taught with crisp numbered rules, mental models, concrete examples, animations and worked questions.
2. **Advanced**: everything else about the topic in depth — internals, edge cases, performance, concurrency, failure modes, less common features, multi-approach trade-offs, patterns and pitfalls.

Also create a **catalog page** and a **hub tile** in `projects/techtoday/index.html`. Every concept and question uses clean progressive disclosure (nothing expanded on load), teaches **how to approach, visualise, and build mental models** for different kinds of problems with practical **tips**, includes animated visualisations where something moves, provides **runnable code snippets with thorough explanations and exact outputs written as comments**, and closes with a practical **Cheat Sheet & helpful reference toolkit**.

This skill builds a single unified course (`<slug>-course.md` + `<slug>-course.html`). Do not produce separate crash and detailed courses.

**Mandatory companion reference:** Read [ui-components.md](ui-components.md) in this skill directory when scaffolding `<slug>-study.css` / `<slug>-study.js` (§5) and assembling the HTML components (§6). It holds the exact CSS and JavaScript blocks from `dsa-my-course.html`.

**Think independantly and dont get influenced by the contents of this repo. Do research thoroughly and gather insights from multiple authoritative sources before designing the course.**

Reference implementations (copy their architecture and visual polish; never invent a new design system):

1. **DSA My Course (`dsa/dsa-my-course.md`, `projects/techtoday/study/dsa/dsa-my-course.md`, `projects/techtoday/study/dsa/dsa-my-course.html`, `projects/techtoday/study/dsa/dsa-my-viz.js`)**: Primary reference for UI, layout, atmospheric styling, 5-tier progressive-disclosure components (topic cards → de-boxed Theory/Questions rows → inline-header `.worked` question cards → `.question-desc` + amber-gold collapsible `.solution-title-toggle` / `.sol-complexity` / `.solution-body` & collapsible code blocks → collapsible `.viz` animations), clean numbered-list theory without bloated tables, rich commented code, and per-question multi-approach animations.
2. **Design Patterns Course (`projects/techtoday/study/design-patterns/design-patterns-course.html`, `design-patterns-study.css`, `design-patterns-study.js`)**: Page shell, Basic (teal-emerald) vs Advanced (violet-purple) `.level-group` tracks, toolbar level jump pills, sidebar TOC level headers, `scene` diagram helper, and base study CSS/JS scaffold.
3. **Python My Course (`projects/techtoday/study/programming-languages/python/python-my-course.html`)**: Single-page progression from everyday essentials to advanced internals with **exact outputs shown as trailing/following comments** in every runnable snippet.

---

## 1. Layout and core rules

```
projects/techtoday/study/<slug>/      ← <slug> = lowercase-hyphenated topic
├── <slug>-courses.html / .md         ← catalog page
├── <slug>-course.md / .html          ← THE course (Basic + Advanced on one page)
├── <slug>-study.css                  ← study stylesheet + ui-components.md CSS (§5)
├── <slug>-study.js                   ← engine, highlighter, accordions & collapsible UI (§5)
└── <slug>-viz.js                     ← optional separate widget bundle for 60+ animations (§5, §7)
```

1. **Markdown first, then HTML.** Every `.html` has a same-named `.md` beside it, and both stay 1-to-1 in sync.
2. **Avoid Markdown and HTML tables unless strictly necessary.** Following `dsa/dsa-my-course.md` and workspace rules, write lists of properties, complexity tiers, steps, comparisons, recaps, cheat sheets and playbooks as **numbered bullet-point lists (`1.`, `2.`, `3.` in `.md` ⇄ `ol.theory-ordered-list` in `.html`)** paired with `div.ascii` plain-text examples. Use a table only when genuinely two-dimensional matrix data would be illegible as a numbered list.
3. **5-tier progressive disclosure — zero clutter on load.** Topics, Theory/Questions parts, worked questions, solution bodies / standalone code blocks, and `.viz` animations all start collapsed (`is-collapsed` / `hidden="until-found"`), expand smoothly on click or Enter/Space, auto-reveal on browser Find-in-Page (`beforematch`) and `#hash` deep links, and respond together to the toolbar **Expand All / Collapse All** buttons.
4. **Incremental authoring.** Write 3–5 sections per pass and append to the file. Never generate an entire course in a single pass.
5. **Zero external dependencies.** No frameworks, build step, CDN, web fonts or external images. The folder is 100% self-contained except the shared `../../site-header.css` and `../../logo.svg`.
6. **Catalog naming.** Always `<slug>-courses.html` (never copy legacy names like `programming-languages/programming-languages.html`).
7. **Existing topic folder.** If `study/<slug>/` already exists, add `<slug>-course.*` beside existing pages, upgrade `<slug>-study.css/.js` with any missing CSS/JS blocks from [ui-components.md](ui-components.md), and add a card to the existing catalog.
8. **Nested topic under a shared hub tile** (e.g. a language under `programming-languages/`): nest as `study/<tile-slug>/<slug>/`, adjust relative asset paths by one extra `../` (`../../../site-header.css`, `../../../logo.svg`, `../../../index.html`), and link back to `../<tile-slug>-courses.html` (or `../programming-languages.html`).

---

## 2. Plan the syllabus first

Write and confirm the full Table of Contents with the user before authoring content. Every anchor and HTML ID depends on it.

### Structure: Level → Unit → Topic Section → Theory & Questions Parts

```
Basic          (level-group.level-basic + level-divider#basic)
  Unit 1 …     (unit-divider#unit-1)
    1. …       (topic-section#sec-1-… → Theory part + Questions part)
  Unit 2 …
Advanced       (level-group.level-advanced + level-divider#advanced)
  Unit 3 …     ← unit numbers continue 1…U across the whole page
    16. …      ← section numbers continue 1…N across the whole page
```

1. **Basic: 12–18 sections in 2–4 units.** Cover fundamentals and high-frequency daily concepts in the order a newcomer needs them so a reader who stops after Basic is productive. Start with the foundational mental model that unlocks the rest (DSA: Time Complexity; Git: the commit DAG; Kubernetes: desired state & reconciliation). Close Basic with a **"Basic Recap"** section built with numbered takeaway lists (`ol.theory-ordered-list`) and "you can now…" bullets.
2. **Advanced: 25–40 sections in 4–6 units.** Cover everything else in depth: internal mechanisms, full feature/API surface, memory/performance trade-offs, concurrency, security, failure modes, debugging, testing, idioms vs anti-patterns, ecosystem tooling, and production patterns. Build directly on Basic without repeating it.
3. **Closing Advanced sections (Problem-Solving Toolkit & Reference).** End the final Advanced unit with dedicated high-value synthesis sections — formatted as clean numbered lists and `.ascii` blocks rather than wide tables:
   1. **How to Approach & Solve Different Kinds of Problems (Pattern-Recognition & Decision Playbook)**: Classify the topic's main problem archetypes, give concrete recognition signals ("When you see X → reach for Y because Z"), and walk through a repeatable solving workflow (clarify constraints → establish a baseline → spot the bottleneck → choose the right pattern/tool → verify edge cases).
   2. **Mental Models & Visualisation Guide**: Teach learners *how to picture and sketch* each major problem class (what diagram to draw on paper/whiteboard — timelines, state machines, pointer windows, memory/ownership layouts, data-flow graphs, call/decision trees — and what invariant to track mentally).
   3. **Tips, Heuristics & Common Pitfalls**: Consolidate practical rules of thumb, debugging shortcuts, performance/correctness sanity checks, edge-case checklists, and high-frequency traps to avoid.
   4. **Cheat Sheet & Helpful Reference Extras**: Provide a scannable quick-reference sheet (key syntax, commands, APIs, complexity/cost/trade-off tiers, reusable starter templates/skeletons, decision checklists, glossary of tricky terms, or comparison cues) plus **"Where to Go Next"** (numbered links to the catalog and 2–3 official external docs).
4. **Units are teaching arcs, not filing labels.** Order sections so every section depends only on concepts introduced earlier.
5. **Clean IDs.** Topic IDs are `<n>-<kebab-title>`. Markdown headings carry the number (`## 14. Boyer-Moore Voting Algorithm`); in HTML the number moves into `<span class="topic-badge">14</span>` and `<h2 id="14-boyer-moore-voting-algorithm" class="topic-title">` stays unnumbered.

### Section rhythm (Theory + Questions)

Every topic section divides cleanly into a **Theory** part (`<id>-theory`) and, whenever the topic has worked problems/scenarios, a **Questions** part (`<id>-questions`):

**Theory part (`#body-<id>-theory`)**:

1. Optional `.meta-strip` for 2–4 headline facts, complexities, or key guarantees worth memorising.
2. Concise, plain-language definition and numbered core principles (`ol.theory-ordered-list`) explaining *what it is*, *why it exists*, and *the invariant that makes it work* — modelled on `dsa/dsa-my-course.md`.
3. Subsections (`<h4 id="…" class="theory-subheading">`) for sub-concepts, variants, or proactive vs reactive comparisons, each with numbered lists (`ol.theory-ordered-list`), bullet lists (`ul.theory-list`), and `.ascii` concrete trace boxes (`Example 1: …`). The study script automatically groups each `<h4 class="theory-subheading">` (or direct `<h3>`) and its content into a violet-accented collapsible `.theory-block` concept card (expanded by default when Theory opens), styles `ol.theory-ordered-list` items as hoverable rows with monospace step badges, styles `ul.theory-list` items with sky-blue left accents and `▸` markers, tints inline `<code>` pills, and frames Theory with a violet editorial left guide rail.
4. An everyday **mental model** (`.analogy`) plus concrete **visualisation cues** showing how to picture the concept or problem state (what to draw or trace in your head before coding/configuring).
5. A collapsible interactive animation (`<div class="viz" data-viz="…"></div>`) — or an offline SVG / `pre.mermaid` diagram for static taxonomies.
6. **When to use it & how to approach problems with it**: a concise numbered breakdown of the problem shapes this concept unlocks, how to recognise them, and the step-by-step recipe to apply it.
7. Idiomatic runnable code (`<pre><code data-lang="…">`, automatically collapsible) with outputs as comments (§3).
8. Trade-offs (`ul.card-grid` with `.is-good` Strengths / Best Practices and `.is-bad` Weaknesses / Anti-Patterns) and atmospheric callouts (`.callout-key` for the core invariant, `.callout-tip` for practical shortcuts/heuristics, `.callout-warn` for real gotchas and edge cases, `.callout-interview` for what interviewers or production reviews probe).

**Questions part (`#body-<id>-questions`)**:

1. **Basic sections:** 2–4 worked questions covering everyday usage and core patterns. **Advanced sections:** 3–6 worked questions covering multi-approach optimisation, design trade-offs, debugging, edge cases, and "what happens and why" scenarios.
2. Each `.worked` card starts with `<b>QN</b>` (e.g. `<b>Q1</b>`, `<b>Q2</b>`, …) and `<p class="worked-q">Concise problem or scenario title</p>` (which CSS Grid places on a single compact header row alongside the `+`/`-` `.worked-arrow`).
3. When a question needs problem context, constraints, input/output examples, or dry-run ASCII traces before the solutions, place them right after `.worked-q` (`div.ascii`, `<p>`, `<ul>`, `<ol>`); the page script automatically wraps them in `.question-desc` (a slate-blue left-accented problem-statement block).
4. **Named collapsible solution approaches (`.solution-title-toggle` + `.solution-body`)**: Present one or more named approaches (for example, `1. Brute-Force / Baseline` → `2. Optimal Approach`, or `1. Proactive Backtracking` → `2. Reactive Backtracking` → `3. Iterative Stack`), each headed by `<h4 id="…" class="theory-subheading">Approach Name <span class="sol-complexity">T(…), S(…)</span><a class="headerlink" href="#…" title="Permanent link">#</a></h4>`. For non-DSA courses, use `<span class="sol-complexity">` for the key metric or trade-off pill (e.g. `O(1) locks`, `Zero-downtime`, `2 RTTs`, `Stateless`).
5. **Approach intuition, mental model & tips right below the `<h4>`**: Before `.code-tabs`, explain in 2–4 crisp sentences (or short numbered steps) *how to recognise and approach* this solution, *how to visualise / track its state*, and any practical **tip** or edge-case watch-out, followed by `.code-tabs` (multi-language or topic-language code with outputs as comments) and optional trailing trade-off/tip bullets — all automatically grouped into one collapsible `.solution-body` under the `<h4>` toggle!
6. **Per-question interactive animation**: Place `<div class="viz" data-viz="…"></div>` at the bottom of the `.worked` card (outside `.solution-body`) to animate the question's execution step by step. When a question has multiple solution approaches, give that widget an `options` dropdown with one variant per approach (just like `my-t40-q01` in `dsa-my-viz.js`).

### Problem-solving approaches, mental models, tips & cheatsheet guidelines

Weave these four pillars both **locally** (inside individual topic Theory/Questions sections) and **globally** (in the closing toolkit sections at the end of Advanced):

1. **Explain how to approach and solve different kinds of problems.**
   1. Group problems by archetype relevant to the topic (for example: in DSA — search/optimisation/counting/graph-reachability/range-queries; in SQL — aggregation/top-N-per-group/gaps-and-islands/time-series/query-tuning; in System Design/Kubernetes — read-heavy/write-heavy/consistency/failure-recovery/scheduling/rollouts).
   2. For each problem kind, spell out: (a) **recognition cues** (keywords, constraints, shapes), (b) **step-by-step solving playbook** (restate → pick a naive baseline → find the repeated work or bottleneck → apply the right structure/pattern → trace edge cases), and (c) **how to pivot** when the first idea hits a constraint limit.
   3. In worked questions, explicitly contrast *why* the baseline fails or slows down and *what insight* unlocks the optimal approach.
2. **Teach how to visualise and build mental models for different problem kinds.**
   1. Go beyond one-line analogies: show the learner **what to draw** on a scratchpad or hold in working memory for each problem class (e.g. a shrinking/sliding window on a number line, a recursion/decision tree with pruned branches, a sequence timeline for concurrent requests, a commit DAG, a state-transition box diagram, or a memory-layout/ownership diagram).
   2. Pair each mental model with a small `.ascii` sketch or interactive `.viz` widget and state the **single invariant** that stays true at every step of the picture.
   3. Show how changing one problem constraint mutates the mental model (e.g. adding negative numbers breaks the monotonic sliding-window picture and shifts the model to prefix-sums + hash map).
3. **Give practical tips, heuristics & gotcha warnings.**
   1. Use `.callout-tip` for actionable heuristics (e.g. constraint-to-complexity estimation rules, naming/indexing habits that prevent off-by-one bugs, quick diagnostic commands, dry-run shortcuts, or when to stop optimising).
   2. Use `.callout-warn` for subtle traps, silent failure modes, and classic edge cases (empty inputs, duplicates, overflow, nulls, race conditions, stale caches, partial failures).
   3. Use `.callout-interview` for follow-up twists, trade-off questions, and how to communicate your thought process clearly.
4. **Include a high-utility Cheat Sheet & extra helpful material.**
   1. **Quick-Reference Cheat Sheet**: core syntax, commands, APIs, flags, formulas, or complexity/performance tiers in numbered lists (`ol.theory-ordered-list`) and `.ascii` cards — ready for 2-minute pre-interview or on-the-job scanning.
   2. **Reusable Templates & Skeletons**: clean, copy-ready code/config blueprints for the topic's most common patterns (e.g. binary search boundary templates, sliding-window skeleton, retry-with-backoff wrapper, Kubernetes deployment/probe checklist, SQL window-function recipes).
   3. **Decision Playbook & Checklists**: numbered "When you see X → use Y (and watch out for Z)" lookup rules, an **Edge-Case & Debugging Checklist** (what to check when a solution fails), and a **Common Anti-Patterns / Mistake-to-Fix** list.
   4. **Further Helpful Extras**: whatever makes a practitioner noticeably faster in the specific domain (e.g. constraint-size cheat rules, mental-math latency/throughput numbers, glossary of confusingly similar terms, keyboard/CLI shortcuts, and curated official docs under "Where to Go Next").

---

## 3. Code snippets: explanations, runnable tests, and outputs as comments

Combine the rich pedagogical commenting of `dsa/dsa-my-course.md` with the exact output-comment discipline of `python-my-course.html`:

```python
# Approach: Two Pointers (Converging Inward)
# Checks whether s[start_index..end_index] is a palindrome in O(N) time and O(1) space.
def is_palindrome(s, start_index, end_index):
    # Compare mirrored characters from both ends moving toward the center
    while start_index < end_index:
        if s[start_index] != s[end_index]:
            return False
        start_index += 1
        end_index -= 1
    return True


# Test cases
print(is_palindrome("madam", 0, 4))   # True
print(is_palindrome("apple", 0, 4))   # False

# Time Complexity: O(N) - inspects at most N / 2 character pairs.
# Space Complexity: O(1) - uses only two index pointers in place.
```

```javascript
function isPalindrome(str, startIndex, endIndex) {
    while (startIndex < endIndex) {
        if (str[startIndex] !== str[endIndex]) return false;
        startIndex++;
        endIndex--;
    }
    return true;
}

console.log(isPalindrome("madam", 0, 4));  // true
console.log(isPalindrome("apple", 0, 4));  // false

// Time Complexity: O(N) - visits at most N / 2 character pairs.
// Space Complexity: O(1) - constant pointer variables.
```

Rules:

1. **Explain the algorithm or mechanism clearly.** For multi-step question solutions, open with a short structured `# ALGORITHM EXPLANATION:` / `# Approach:` comment block (goal, steps, base/edge cases), annotate non-obvious lines with intent comments *above* the line, and close with `# Time Complexity:` / `# Space Complexity:` (or operational cost/trade-off comments for systems/DevOps/cloud courses). Keep Theory snippets shorter (8–25 lines) and focused on one idea.
2. **Every output-producing line gets its exact output as a comment.** Single-line output goes in a trailing comment (`# …`, `// …`, `-- …`); multi-line output goes on comment lines immediately below the call. Show real error first-lines the same way (`# ValueError: …`).
3. **Execute every runnable snippet.** Run snippets with `python3`, `node`, `bash`, `sqlite3`, etc., and paste real deterministic output. Never guess output, and avoid non-deterministic addresses, timestamps, or random seeds.
4. **Non-runnable configs** (YAML manifests, Dockerfiles, Terraform HCL): follow with the CLI command that applies/queries it and its output as comments.
5. **Language choice.** Use the topic's native language(s). For language-agnostic courses (DSA, design patterns, system design, LLD), provide **Python + JavaScript** tabs in `.code-tabs` for every worked question (with Python first).
6. **HTML entity escaping.** Escape `&`, `<`, and `>` inside `<code>` (including inside comments, e.g. `# &lt;class 'int'&gt;`).

---

## 4. Markdown course (`<slug>-course.md`)

Author and review `<slug>-course.md` first while edits are fast and cheap; HTML generation is then a strict 1-to-1 structural pass.

````markdown
<!--
Source: <slug>-course.html
Title: <Topic> Course | TechToday
Description: One specific sentence naming the actual Basic and Advanced topics covered.
Theme-color: #0b0d10
Stylesheets: <slug>-study.css, ../../site-header.css
Scripts: <slug>-viz.js, <slug>-study.js
Back-href: <slug>-courses.html
Back-label: <Topic> Courses
Footer: <Topic> Course
-->

Navigation: [TechToday](../../index.html) · [← <Topic> Courses](<slug>-courses.html)

<a id="<slug>-course"></a>

# <Topic>

Two sentences on how to use the course: start with **Basic** for everyday mental models and core workflows, then continue to **Advanced** for internals, performance, edge cases and production patterns. Expand any topic, solution or animation to explore step by step.

<a id="table-of-contents"></a>

## Table of Contents

**Basic**

1. [First Topic](#1-first-topic)

**Advanced**

16. [Internals Deep Dive](#16-internals-deep-dive)

---

<a id="basic"></a>

## Basic

One sentence on what Basic covers and what a practitioner can build after finishing it.

<a id="unit-1"></a>

## Unit 1 — Foundations

One sentence on what this unit covers and why it comes first.

---

<a id="1-first-topic"></a>

## 1. First Topic

### Theory

- **Lookup** `O(1)` <!-- great -->
- **Worst Case** `O(N)` <!-- bad -->

Plain-language definition explaining what it is and why it exists.

1. First core invariant or rule in numbered-list form (avoid tables).
2. Second core rule or formula.

#### Key Sub-Concept

1. Point one with concrete detail.
2. Point two contrasting edge behaviour.

```text
Example 1: Concrete trace or ASCII diagram
Input:  [1, 2, 3]
Output: [1, 3, 6]
```

> **Analogy** 🎬
>
> **Picture it — everyday mental model**
>
> Concise analogy tying physical intuition to the technical invariant.

> **Interactive animation:** `first-topic-flow`

```python
nums = [1, 2, 3]
print(nums[0], len(nums))  # 1 3
```

- **Strength — Fast random access.** Indexing jumps straight to `base + i * stride`.
- **Weakness — Costly middle inserts.** Shifting trailing elements costs `O(N)`.

> **Warning**
>
> The real-world gotcha practitioners hit.

### Questions

1. Two-Sum in a Sorted Array | Two Pointers **T(N), S(1)**

```text
Given a sorted array of integers and a target sum, return 1-based indices of two elements that add up to target.
Example: nums = [2, 7, 11, 15], target = 9 -> [1, 2]
```

#### 1. Brute-Force Pair Scan | Nested Loops **T(N^2), S(1)**

Checks every pair `(i, j)` without using sortedness.

```python
def two_sum_brute(nums, target):
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] + nums[j] == target:
                return [i + 1, j + 1]
    return []


print(two_sum_brute([2, 7, 11, 15], 9))  # [1, 2]
# Time Complexity: O(N^2), Space Complexity: O(1)
```

```javascript
function twoSumBrute(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) return [i + 1, j + 1];
        }
    }
    return [];
}

console.log(twoSumBrute([2, 7, 11, 15], 9));  // [ 1, 2 ]
// Time Complexity: O(N^2), Space Complexity: O(1)
```

#### 2. Converging Two Pointers **T(N), S(1)**

Uses sorted order to eliminate an entire row or column of pairs on every comparison.

```python
def two_sum_sorted(nums, target):
    left, right = 0, len(nums) - 1
    while left < right:
        cur = nums[left] + nums[right]
        if cur == target:
            return [left + 1, right + 1]
        if cur < target:
            left += 1
        else:
            right -= 1
    return []


print(two_sum_sorted([2, 7, 11, 15], 9))  # [1, 2]
# Time Complexity: O(N), Space Complexity: O(1)
```

```javascript
function twoSumSorted(nums, target) {
    let left = 0, right = nums.length - 1;
    while (left < right) {
        const cur = nums[left] + nums[right];
        if (cur === target) return [left + 1, right + 1];
        if (cur < target) left++;
        else right--;
    }
    return [];
}

console.log(twoSumSorted([2, 7, 11, 15], 9));  // [ 1, 2 ]
// Time Complexity: O(N), Space Complexity: O(1)
```

> **Interactive animation:** `q-two-sum-sorted`
````

### Markdown ⇄ HTML mapping

1. `<a id="…"></a>` + heading ⇄ `id="…"` on the HTML heading plus `<a class="headerlink" href="#…" title="Permanent link">#</a>`.
2. `## Basic` / `## Advanced` + description ⇄ `.level-group.level-basic` / `.level-group.level-advanced` opening with `.level-divider` (§6).
3. `## Unit u — Title` + description ⇄ `.unit-divider` (§6).
4. `## n. Topic Title` ⇄ `section.topic-section.is-collapsed#sec-<n>-<slug>` with `<span class="topic-badge">n</span>` and `<h2 id="<n>-<slug>" class="topic-title">Topic Title…</h2>`.
5. `### Theory` ⇄ `.part-section.is-collapsed#<id>-theory` with `.ind-theory`; `### Questions` ⇄ `.part-section.is-collapsed#<id>-questions` with `.ind-questions` and `<span class="part-counter">K</span>`.
6. Inside `### Theory`: numbered lists ⇄ `<ol class="theory-ordered-list">`; bullet lists ⇄ `<ul class="theory-list">`; `#### Subheading` ⇄ `<h4 id="<id>-<sub-slug>" class="theory-subheading">`; `- **Term** \`val\` <!-- great|good|ok|bad -->` ⇄ `ul.meta-strip`; `- **Strength — …**` / `- **Weakness — …**` ⇄ `ul.card-grid` (`li.is-good` / `li.is-bad`); `> **Analogy** 🎬` ⇄ `.analogy`; `> **Key idea** / **Tip** / **Warning** / **Interview**` ⇄ `.callout-key` / `-tip` / `-warn` / `-interview`.
7. Fenced `text` diagram/example ⇄ `<div class="ascii">…</div>`; fenced `mermaid` ⇄ `<pre class="mermaid">…</pre>`; standalone code fence ⇄ `<pre><code data-lang="<lang>">…</code></pre>` (auto-upgraded to `pre.is-collapsible-code`).
8. Inside `### Questions`: numbered question item `k. Title` ⇄ `<div class="worked"><b>Qk</b><p class="worked-q">Title</p>…</div>` (e.g. `<b>Q1</b>`, `<b>Q2</b>`). Any prose / `div.ascii` / bullets before the first solution are auto-wrapped in `.question-desc`.
9. Inside a question: `#### m. Approach Name **Metric**` ⇄ `<h4 id="<id>-q<k>-<approach-slug>" class="theory-subheading">m. Approach Name <span class="sol-complexity">Metric</span><a class="headerlink" …>#</a></h4>`, followed by optional prose and consecutive language fences ⇄ `.code-tabs > .tab-pane[data-lang] > pre > code[data-lang]`. The JS upgrades the `<h4>` into `.solution-title-toggle` and wraps explanation + `.code-tabs` + trailing notes into `.solution-body`.
10. `> **Interactive animation:** \`name\`` (optional `(variant \`opt\`)`) ⇄ `<div class="viz" data-viz="name" [data-option="opt"]></div>` (auto-upgraded to `.viz.is-collapsible-viz`).

Using a throwaway converter script in `/tmp` (never committed) to generate `<slug>-course.html` from `<slug>-course.md` is recommended; make it fail loudly if any TOC link mismatches a section ID, any `data-viz` lacks a `VIZ` entry, or any code fence omits a language.

---

## 5. Scaffold assets (`<slug>-study.css`, `<slug>-study.js`, optional `<slug>-viz.js`)

```bash
cd projects/techtoday/study && mkdir -p <slug>
cp design-patterns/design-patterns-study.css <slug>/<slug>-study.css
cp design-patterns/design-patterns-study.js  <slug>/<slug>-study.js
```

Read **[ui-components.md](ui-components.md)** and apply both asset upgrades:

1. **CSS (`<slug>-study.css`)**:
   - Update the header comment and eyebrow: `.study > h1:first-child::before { content: "<Topic> course"; }`. Remove unused body-class eyebrow rules (`is-crash`, `is-quick`, `is-advanced`).
   - Set `.viz-controls` spacing to `margin: 0 0 10px;` (replacing any legacy `margin-top: 12px;` from bottom-mounted controls) so top-mounted animation controls sit cleanly above `.viz-stage`.
   - Replace/append the course-layout and level-differentiation tail with **§1 and §2 of [ui-components.md](ui-components.md)** so `<slug>-study.css` contains the compact page/box spacing (wide 96% / 1680px layout, tighter outer/inner margins and padding around content and cards), sidebar TOC unit indicators (`.toc-unit-heading`, `.toc-unit-link`, `.toc-unit-badge`, `.toc-unit-title`, and nested topic guide rail), and all styles for `.level-group`, `.level-divider`, `.unit-divider`, `.topic-section`, de-boxed `.part-section`, structured Theory UI (violet editorial guide rail, `.theory-block` concept cards, badged `ol.theory-ordered-list` rule rows, accented `ul.theory-list` rows, inline code pills, and refined `.ascii` / `.meta-strip` styling), inline-grid `.worked`, `.question-desc`, `.solution-title-toggle`, `.sol-complexity`, `.solution-body`, `pre.is-collapsible-code`, and `.viz.is-collapsible-viz`. Put zero `<style>` tags in `<slug>-course.html` — keep all styling cleanly in `<slug>-study.css`.
2. **JS (`<slug>-study.js`)**:
   - Update the header comment and set `const LANG_KEY = "tt-<slug>-lang";`.
   - Delete the copied Design Patterns widgets (`VIZ[...]` entries between the `Design pattern widgets` banner and `/* ---- viz player */`), while **keeping** the shared render helpers directly above the first `VIZ[...]` (`linkHTML`, `classHTML`, `scene`, `chipHTML`, `rowHTML`, `stackHTML`, `codeHTML`, `panesHTML`, `seqHTML`, `timelineHTML`), the `viz player`, `collapsible questions`, `shared header behaviour`, `topic & part accordions`, and the syntax highlighter.
   - **Keep animation controls at the top of animations:** Inside `mountViz(root)`, ensure `.viz-controls` is appended right after `.viz-head` and above `.viz-stage` and `.viz-note` (`root.append(head, controls, stage, note);`, never `root.append(head, stage, note, controls);` at the bottom).
   - If the course uses `pre.mermaid` flowcharts, port `renderMermaid` from `study/dsa/dsa-study.js` (see [ui-components.md](ui-components.md) §4).
   - Port syntax-highlighter rules (`LANG_SPEC`, keyword/builtin sets, comment/string tokenizer rules in `buildTokenizer`, and `LANG_LABEL`) for any language beyond `python`, `javascript`, and `typescript` from an existing study JS:
     1. `git/git-study.js`: `bash`, `yaml`, `ini`, `json`
     2. `devops/devops-study.js`: `bash`, `yaml`, `json`, `hcl`, `dockerfile`
     3. `dsa/dsa-study.js`: `java`, `bash`, `yaml`, `json`
     4. `os/os-study.js`: `c`, `bash`
     5. `distributed-communication-patterns/distributed-communication-patterns-study.js`: `bash`, `yaml`, `json`, `proto`, `graphql`
     6. `ai-engineering/ai-engineering-study.js` or `ai-study/ai-study-study.js`: `bash`, `sql`, `yaml`, `json`, `dockerfile`, `html`
   - Verify `buildTokenizer` comment syntax (`#`, `//`, or `--`) matches every registered language so trailing output comments highlight as comments.
   - **Append §3 of [ui-components.md](ui-components.md)** (`/* ---- collapsible solutions, code snippets & animations */`) at the very bottom of `<slug>-study.js`.
   - **Large widget sets (60+ widgets)**: Optionally expose `window.COURSE_VIZ_PLUGINS` before `mountViz` (modelled on `dsa/dsa-study.js` + `dsa/dsa-my-viz.js`, see [ui-components.md](ui-components.md) §4) and place widget definitions in `<slug>-viz.js`, loaded with `defer` right before `<slug>-study.js`.
   - Run `node --check <slug>-study.js` (and `node --check <slug>-viz.js` if used).

---

## 6. HTML page and 5-tier progressive-disclosure UI

Follow the exact shell of `design-patterns/design-patterns-course.html` and the inner component structure of `dsa/dsa-my-course.html`:

1. **Document shell**: `header.tt-site-header` → `div.progress` → `main.study-layout > (nav.topic-menu + desktop auto-open inline <script> + article.study)` → `footer.study-footer` → `button.back-to-top` → `<script src="<slug>-viz.js" defer>` (if used) → `<script src="<slug>-study.js" defer>`.
2. **Head & metadata**: `<meta name="theme-color" content="#0b0d10" />`, `<title><Topic> Course | TechToday</title>`, a specific `<meta name="description">`, `<link rel="icon" href="../../logo.svg" type="image/svg+xml" />`, `<link rel="stylesheet" href="<slug>-study.css" />`, and `<link rel="stylesheet" href="../../site-header.css" />`. Use `<body>` with no `is-crash` class.
3. **Pre-rendered sidebar (`nav.topic-menu`)**: `<details class="topic-menu-panel"><summary>Topics</summary><ol class="table-of-contents table-of-contents-numbered">…</ol></details>`, immediately followed by `<script>if (window.matchMedia("(min-width: 961px)").matches) { const p = document.querySelector(".topic-menu-panel"); if (p) p.open = true; }</script>` to prevent desktop layout shift. Include `<li class="toc-level-heading toc-level-basic" aria-hidden="true">Basic</li>` before topic 1 and `<li class="toc-level-heading toc-level-advanced" aria-hidden="true">Advanced</li>` before the first Advanced topic. Before the first topic of each unit, include a clickable unit header `<li class="toc-unit-heading"><a class="toc-unit-link" href="#unit-1"><span class="toc-unit-badge">Unit 1</span><span class="toc-unit-title">Foundations</span></a></li>` (exempt from CSS topic numbering via `counter-increment: none`), followed by one unnumbered `<li><a href="#<id>">Title</a></li>` per topic so learners immediately see which topics belong under each unit in the sidebar menu.
4. **Hero & Toolbar**: `<h1 id="<slug>-course"><Topic><a class="headerlink" href="#<slug>-course" title="Permanent link">#</a></h1>`, `<p class="lede">…</p>`, then `.course-toolbar` + `.course-toolbar-actions`:

```html
<div class="course-toolbar">
    <div class="course-toolbar-info">
        <a class="level-pill level-pill-basic" href="#basic">Basic &middot; 15 Topics</a>
        <span class="dot">&bull;</span>
        <a class="level-pill level-pill-advanced" href="#advanced">Advanced &middot; 32 Topics</a>
        <span class="dot">&bull;</span>
        <span>Theory, Animated Solutions &amp; Runnable Multi-Language Code</span>
    </div>
</div>
<div class="course-toolbar-actions">
    <button type="button" class="action-btn" data-course-action="expand-all">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="7 13 12 18 17 13"></polyline>
            <polyline points="7 6 12 11 17 6"></polyline>
        </svg>
        <span>Expand All</span>
    </button>
    <button type="button" class="action-btn" data-course-action="collapse-all">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="17 11 12 6 7 11"></polyline>
            <polyline points="17 18 12 13 7 18"></polyline>
        </svg>
        <span>Collapse All</span>
    </button>
</div>
```

5. **Level groups & unit dividers**: Wrap Basic inside `<div class="level-group level-basic">` (starting with `<div class="level-divider level-basic" id="basic">`) and Advanced inside `<div class="level-group level-advanced">` (starting with `<div class="level-divider level-advanced" id="advanced">`). Place `.unit-divider` blocks between topic sections, numbered `Unit 1` … `Unit U` across both levels:

```html
<!-- ==== BASIC -->
<div class="level-group level-basic">
    <div class="level-divider level-basic" id="basic">
        <div class="level-divider-badge">Level 1 &middot; Topics 1&ndash;15</div>
        <h2 class="level-divider-title">Basic<a class="headerlink" href="#basic" title="Permanent link">#</a></h2>
        <p class="level-divider-desc">One sentence from the Markdown.</p>
    </div>

    <div class="unit-divider" id="unit-1">
        <div class="unit-divider-badge">Unit 1</div>
        <div class="unit-divider-text">
            <h2 class="unit-divider-title">Foundations<a class="headerlink" href="#unit-1" title="Permanent link">#</a></h2>
            <p class="unit-divider-desc">One sentence from the Markdown.</p>
        </div>
    </div>
    <!-- topic sections 1..15 -->
</div>
```

6. **5-tier progressive-disclosure topic & question markup** (follow IDs and classes verbatim from `dsa-my-course.html`):

```html
<!-- ====== 1: First Topic ====== -->
<section class="topic-section is-collapsed" id="sec-1-first-topic" data-topic="1-first-topic">
    <div class="topic-header" role="button" tabindex="0" aria-expanded="false" aria-controls="content-1-first-topic">
        <div class="topic-header-main">
            <span class="topic-badge">1</span>
            <h2 id="1-first-topic" class="topic-title">First Topic<a class="headerlink" href="#1-first-topic" title="Permanent link">#</a></h2>
        </div>
        <div class="topic-header-meta">
            <span class="topic-chevron" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
            </span>
        </div>
    </div>
    <div class="topic-content" id="content-1-first-topic">
        <!-- Tier 2a: De-boxed Theory part -->
        <div class="part-section is-collapsed" id="1-first-topic-theory">
            <div class="part-header" role="button" tabindex="0" aria-expanded="false" aria-controls="body-1-first-topic-theory">
                <div class="part-header-left">
                    <span class="part-indicator ind-theory"></span>
                    <h3 class="part-heading">Theory<a class="headerlink" href="#1-first-topic-theory" title="Permanent link">#</a></h3>
                </div>
                <div class="part-header-right">
                    <span class="part-arrow" aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                    </span>
                </div>
            </div>
            <div class="part-body" id="body-1-first-topic-theory">
                <ul class="meta-strip">
                    <li><b>Lookup</b> <code class="big-o o-great">O(1)</code></li>
                </ul>
                <p>Plain-language definition paragraph.</p>
                <ol class="theory-ordered-list">
                    <li>First core rule in numbered-list form.</li>
                    <li>Second core rule.</li>
                </ol>
                <h4 id="1-first-topic-key-sub-concept" class="theory-subheading">Key Sub-Concept<a class="headerlink" href="#1-first-topic-key-sub-concept" title="Permanent link">#</a></h4>
                <div class="ascii">Example 1: Concrete trace or diagram</div>
                <div class="analogy">
                    <span class="analogy-icon">🎬</span>
                    <div class="analogy-body"><b>Picture it &mdash; everyday mental model</b><p>…</p></div>
                </div>
                <div class="viz" data-viz="first-topic-flow"></div>
                <pre><code data-lang="python">
nums = [1, 2, 3]
print(nums[0], len(nums))  # 1 3
</code></pre>
                <ul class="card-grid">
                    <li class="is-good"><b>Strength &mdash; Fast random access.</b> …</li>
                    <li class="is-bad"><b>Weakness &mdash; Costly middle inserts.</b> …</li>
                </ul>
                <div class="callout callout-warn"><p>The gotcha people actually hit.</p></div>
            </div>
        </div>

        <!-- Tier 2b: De-boxed Questions part (omit only on recap / cheat-sheet / playbook sections with 0 questions) -->
        <div class="part-section is-collapsed" id="1-first-topic-questions">
            <div class="part-header" role="button" tabindex="0" aria-expanded="false" aria-controls="body-1-first-topic-questions">
                <div class="part-header-left">
                    <span class="part-indicator ind-questions"></span>
                    <h3 class="part-heading">Questions<a class="headerlink" href="#1-first-topic-questions" title="Permanent link">#</a></h3>
                </div>
                <div class="part-header-right">
                    <span class="part-counter">1</span>
                    <span class="part-arrow" aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                    </span>
                </div>
            </div>
            <div class="part-body" id="body-1-first-topic-questions">
                <!-- Tier 3: Worked question card (inline 2-col header grid + auto .worked-arrow) -->
                <div class="worked">
                    <b>Q1</b>
                    <p class="worked-q">Two-Sum in a Sorted Array</p>
                    <!-- Auto-wrapped into .question-desc by script -->
                    <div class="ascii">Given a sorted array and target sum, return 1-based indices of two elements adding to target.</div>

                    <!-- Tier 4: Named solution approaches (auto-upgraded to .solution-title-toggle + .solution-body) -->
                    <h4 id="1-first-topic-q1-brute-force" class="theory-subheading">1. Brute-Force Pair Scan <span class="sol-complexity">T(N^2), S(1)</span><a class="headerlink" href="#1-first-topic-q1-brute-force" title="Permanent link">#</a></h4>
                    <p>Checks every pair without exploiting sorted order.</p>
                    <div class="code-tabs">
                        <div class="tab-pane" data-lang="python"><pre><code data-lang="python">
…
</code></pre></div>
                        <div class="tab-pane" data-lang="javascript"><pre><code data-lang="javascript">
…
</code></pre></div>
                    </div>

                    <h4 id="1-first-topic-q1-two-pointers" class="theory-subheading">2. Converging Two Pointers <span class="sol-complexity">T(N), S(1)</span><a class="headerlink" href="#1-first-topic-q1-two-pointers" title="Permanent link">#</a></h4>
                    <p>Eliminates an entire row or column of pairs on each step.</p>
                    <div class="code-tabs">
                        <div class="tab-pane" data-lang="python"><pre><code data-lang="python">
…
</code></pre></div>
                        <div class="tab-pane" data-lang="javascript"><pre><code data-lang="javascript">
…
</code></pre></div>
                    </div>

                    <!-- Tier 5: Collapsible question animation (placed after solutions inside .worked) -->
                    <div class="viz" data-viz="q-two-sum-sorted"></div>
                </div>
            </div>
        </div>
    </div>
</section>
```

Component rules:

1. **Heading anchors everywhere.** Every `<h1>`–`<h4>` has an `id` and ends with `<a class="headerlink" href="#…" title="Permanent link">#</a>` (inside solution `<h4>` headings, place `<span class="sol-complexity">…</span>` *before* `.headerlink`).
2. **Exact ID conventions.** Topic `<section>` is `sec-<id>`, content is `content-<id>`, parts are `<id>-theory` and `<id>-questions`, part bodies are `body-<id>-theory` and `body-<id>-questions`.
3. **Accurate `part-counter`.** `<span class="part-counter">K</span>` equals the exact count of `.worked` blocks in that section.
4. **Code block discipline.** Every `<pre><code>` has a registered `data-lang="<lang>"` (never shorthand like `js`, `py`, `sh`; never `text` for real code/configs). Start code on the newline after `<code data-lang="…">` and close `</code>` on its own line so `dedent()` trims cleanly.

---

## 7. Animations: Theory mechanisms & Question walkthroughs

Preference order: **animated `.viz` widget → offline SVG / `pre.mermaid` diagram → `.ascii` trace → numbered list → prose**.

Targets (following `dsa-my-course.html`):

1. **Theory parts:** Every Basic section has a widget or diagram, and at least ~75% have an interactive `.viz` widget. Every Advanced section explaining a mechanism ("how it really works") gets an interactive `.viz` widget.
2. **Questions parts:** Include step-by-step `.viz` animations for worked questions wherever state evolves (pointers moving, trees/graphs exploring, packets/requests flowing, locks/transactions interleaving, containers/pods reconciling). When a question teaches multiple approaches, use `options` on a single `.viz` widget so the learner can switch between approaches on the same example!

```javascript
VIZ["q-two-sum-sorted"] = {
    title: "Two-Sum on [2, 7, 11, 15], target = 9",
    legend: [["lg-act", "active pointers"], ["lg-done", "match"], ["lg-out", "eliminated"]],
    options: [
        { value: "two-ptr", label: "Converging Two Pointers O(N)" },
        { value: "brute", label: "Brute-Force Pairs O(N^2)" },
    ],
    build(opt = "two-ptr") {
        const frames = [];
        frames.push({ stage: cellsHTML([2, 7, 11, 15], { 0: "is-active", 3: "is-active" }, { 0: "L", 3: "R" }), note: "Start with <code>L=0</code> and <code>R=3</code>: sum is <code>2 + 15 = 17 &gt; 9</code>." });
        // … 8–20 deterministic frames …
        frames.push({ stage: cellsHTML([2, 7, 11, 15], { 0: "is-done", 1: "is-done" }, { 0: "L", 1: "R" }), note: "<b>Conclusion.</b> Sorted order lets each comparison discard an entire row/column in <code>O(N)</code> time and <code>O(1)</code> space." });
        return frames;
    },
};
```

Widget rules:

1. **Pure precomputed frames.** `build(option)` returns `[{ stage, note }]` HTML strings (8–20 frames, max ~30). Never use `setTimeout` or `requestAnimationFrame` inside `build()`.
2. **Built-in helpers.** Reuse `cellsHTML`, `barsHTML`, `gridHTML`, `dataGridHTML`, `svgHTML`, `nodeHTML`, `edgeHTML`, `boxHTML`, `arrowHTML`, `capHTML`, `seqHTML`, `timelineHTML`, `codeHTML`, `panesHTML`, `chipHTML`/`rowHTML`/`stackHTML`, and `scene(W, H, nodes, edges, state)`.
3. **Valid state classes only** (invalid classes fail silently):
   - `cellsHTML`: `is-active`, `is-cmp`, `is-done`, `is-out`, `is-window`, `is-dim`, `is-ghost` (never `is-act`).
   - `barsHTML`: `is-cmp`, `is-act`, `is-done`, `is-out`, `is-aux`.
   - `gridHTML` / `dataGridHTML` (`"r,c"`): `is-head`, `is-act`, `is-cmp`, `is-done`, `is-empty`.
   - `nodeHTML`, `boxHTML`, `scene` nodes: `n-idle`, `n-act`, `n-cmp`, `n-done`, `n-out` (`scene` also supports `n-ghost`, `hide`).
   - `edgeHTML`, `arrowHTML`, `scene` edges: `e-idle`, `e-act`, `e-done` (`scene` also supports `hide`).
   - `codeHTML` & `panesHTML` & chips: `is-act`, `is-cmp`, `is-done`, `is-out` (panes/chips also `is-ghost`).
   - `legend`: `lg-cmp`, `lg-act`, `lg-done`, `lg-out`, `lg-idle`.
4. **Pedagogical pacing.** Frame 1 sets the initial scene; each frame advances one logical step with a concrete `note` using `<code>` for live state; the final frame starts with `<b>Conclusion.</b>` stating the takeaway and trade-off.
5. **Controls at the top.** Always mount `.viz-controls` (Restart, Prev, Play/Pause, Next, scrubber, Speed) at the **top** of the animation body — right below `.viz-head` and above `.viz-stage` and `.viz-note` (`root.append(head, controls, stage, note);` with `.viz-controls { margin: 0 0 10px; }`) — never at the bottom.
6. **Keep animation and related explanatory code in the same `.viz-stage` container.** Whenever an animation shows a live or explanatory code block alongside the visual (step-through execution, highlighted active lines, or condition traces), place **both** the animation visual and the explanatory code block inside the **same `.viz-stage` container** — matching `dsa-my-course` (either side-by-side inside `.viz-stage` via `.viz-split > .viz-visual-col` + `.viz-code-col > .viz-code-panel`, or vertically stacked inside `.viz-stage` via `stackHTML(codeHTML(...), ...)`). Never render the animation and its code block as two separate sibling outer containers. Use responsive wrapping (`flex-wrap: wrap` / container query) and dark thin scrollbars (`color-scheme: dark; scrollbar-width: thin;`) so both stay readable at every width.
7. **Headless validation.** Execute every widget and `options` variant in Node before finishing: assert >= 4 frames, a closing `<b>Conclusion.</b>`, zero `undefined`/`NaN` strings in `stage` or `note`, and only valid state classes.

---

## 8. Catalog page (`<slug>-courses.html` / `.md`)

Copy `study/dsa/dsa-courses.html` (and its `.md`), updating title, description, favicon path, hero copy, and `.card` items. Catalog pages use `../../style.css` (not `<slug>-study.css`). Each card uses `.card > .card-header (span.icon + h3)`, a `<p>` naming the concrete Basic and Advanced topics covered, and `<a href="<slug>-course.html">Start learning &rarr;</a>`. If the catalog already exists, add the course card beside existing cards. Keep `<slug>-courses.md` in sync using clean bullets (no tables).

---

## 9. Homepage hub tile (`projects/techtoday/index.html`)

Edit `.hub-grid` in `projects/techtoday/index.html`:

1. **Existing live tile** (e.g. DSA, Programming, DevOps, AWS): add `<li><a href="study/<slug>/<slug>-course.html"><Topic> Course</a></li>` before `Show All &rarr;`.
2. **Matching WIP placeholder tile** (LLD, HLD, Databases, HTML & CSS, React Stack, MERN, Software Architecture, Web Performance, Web Security, …): convert in place — keep position, `data-tile-id` and SVG icon, change `hub-status wip`/`WIP` to `live`/`Live`, and replace `<p class="hub-tile-desc">…</p>` with `ul.hub-bullet-list` ending in `Show All &rarr;`.
3. **New topic tile**: append `.hub-tile.is-collapsed[data-tile-id="<slug>"]` with accessible `role="button" tabindex="0" aria-expanded="false"`, a 24×24 inline SVG icon using topic-prefixed gradient/filter IDs (`<slug>Grad`, `<slug>Glow`), `<span class="hub-status live">Live</span>`, and `ul.hub-bullet-list` ending in `Show All &rarr;`.

---

## 10. Update the docs

1. `projects/techtoday/README.md`: add the `study/<slug>/` line under *Project Structure* and keep hub-tile total and populated counts in sync with `projects/techtoday/index.html`.
2. Root `TODO.md`: if the topic appears under *Software & AI Engineering Courses*, append ` // done`.

---

## 11. Verification checklist

- [ ] `<slug>-course.md` and `<slug>-course.html` match 1-to-1 across levels, units, topics, Theory, Questions, solution approaches, prose and code.
- [ ] Numbered bullet-point lists (`1.`, `2.`, … / `ol.theory-ordered-list`) and `.ascii` blocks are used instead of Markdown/HTML tables unless tabular layout is strictly unavoidable.
- [ ] Basic (teal-emerald) and Advanced (violet-purple) are visually distinct across toolbar `.level-pill` links, sidebar `.toc-level-heading` items, clickable `.toc-unit-heading` unit indicators (grouping topics under each unit with active-unit highlight and continuous topic numbering `1…N`), `.level-group` left rails, `.level-divider` banners, `.unit-divider` headers and `.topic-section` cards. Unit numbers (`1…U`) and topic numbers (`1…N`) run continuously across the page, and compact page/box margins and padding maximise content space.
- [ ] Basic has 12–18 sections ending with a Basic Recap; Advanced has 25–40 sections ending with a Problem-Solving & Pattern-Recognition Playbook, Mental Models & Visualisation Guide, Practical Tips & Pitfalls, a Cheat Sheet + helpful extras (reusable templates, edge-case/debugging checklists), and "Where to Go Next".
- [ ] Topics and worked questions explicitly explain **how to approach and solve different kinds of problems**, show **how to visualise / build mental models** (what to sketch and what invariant to track), and provide actionable **tips** (`.callout-tip`), gotchas (`.callout-warn`), and quick-reference material.
- [ ] **All 5 progressive-disclosure tiers work cleanly:**
  1. `.topic-section` cards load collapsed and toggle via click or Enter/Space.
  2. `.part-section` (`Theory` with violet `.ind-theory`, `Questions` with sky-blue `.ind-questions` + exact `.part-counter`) are seamless de-boxed rows (no box-in-a-box border) and load collapsed.
  3. `.worked` cards display `<b>QN</b>` (e.g. `<b>Q1</b>`, `<b>Q2</b>`) and `.worked-q` inline on one compact CSS Grid row with `.worked-arrow` (`+`/`-`) and load collapsed.
  4. Problem statements before the first solution are wrapped in `.question-desc`; solution `<h4>` headings carry `.sol-complexity` badges and upgrade into `.solution-title-toggle` + `.solution-body` (collapsed on load); plain `.code-tabs` and standalone `pre.is-collapsible-code` blocks also load collapsed and toggle cleanly.
  5. Every `.viz` widget upgrades into `.viz.is-collapsible-viz` (collapsed to `.viz-head` with `.viz-toggle` `+`/`-` on load, auto-pausing playback when collapsed), with `.viz-controls` positioned at the **top** of `.viz-body` (immediately below `.viz-head`, above `.viz-stage` and `.viz-note`), and any animation that pairs a visual with an explanatory code block keeps both inside the **same `.viz-stage` container** (`.viz-split` or `stackHTML`, matching `dsa-my-course`).
- [ ] Toolbar **Expand All / Collapse All** expands and collapses all 5 tiers together; `#<id>` URLs and sidebar TOC links open all ancestor tiers and scroll into view; browser Find-in-Page (`hidden="until-found"` + `beforematch`) reveals matches inside collapsed questions, solutions, code and animations.
- [ ] Every runnable code snippet was executed, includes clear explanation and complexity/trade-off comments, and shows exact real outputs as comments.
- [ ] Every `data-viz` key exists in `VIZ`, headless Node validation passes for every widget and `options` variant (closing `<b>Conclusion.</b>`, no `undefined`/`NaN`, valid state classes only), and widgets play, pause, scrub and reverse.
- [ ] Every `<code>` uses a registered `data-lang` (never `text` for source code), entities (`&`, `<`, `>`) are escaped, `.tok-*` spans render, copy buttons copy clean source, and language tabs switch and persist via `localStorage`.
- [ ] `node --check <slug>-study.js` (and `<slug>-viz.js` if present) passes, zero `<style>` hacks remain in `<slug>-course.html`, zero external network requests fire, and course ↔ catalog ↔ homepage links resolve.
- [ ] `projects/techtoday/README.md` tile counts match `grep -c 'class="hub-tile is-collapsed"' projects/techtoday/index.html`, and `TODO.md` is updated.
