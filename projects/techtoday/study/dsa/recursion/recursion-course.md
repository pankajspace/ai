<!--
Source: recursion-course.html
Title: Recursion Course | TechToday
Description: A complete Recursion course from core mental models, call stacks, visualization techniques, and the 5-step solving blueprint to backtracking, trees, graphs, memoization, tail calls, trampolines, and decision playbooks.
Theme-color: #0b0d10
Stylesheets: recursion-study.css, ../../../site-header.css
Scripts: recursion-viz.js, recursion-study.js
Back-href: ../dsa-courses.html
Back-label: DSA Courses
Footer: Recursion Course
-->

Navigation: [TechToday](../../../index.html) · [← DSA Courses](../dsa-courses.html)

<a id="recursion-course"></a>

# Recursion

Start with **Basic** (Topics 1–16) to build rock-solid mental models, visualize call stacks and recursion trees effortlessly, and solve linear, array, list, tree, and divide-and-conquer problems with a repeatable 5-step blueprint. Continue into **Advanced** (Topics 17–44) to master backtracking decision trees, graph/tree DP, recursive descent parsing, memoization-to-DP conversion, tail-call internals, trampolines, and a complete pattern-recognition playbook.

<a id="table-of-contents"></a>

## Table of Contents

**Basic**

1. [What Is Recursion & Self-Similarity](#1-what-is-recursion-and-self-similarity)
2. [Four Ways to Visualize Recursion](#2-four-ways-to-visualize-recursion)
3. [The Call Stack & Stack Frames](#3-the-call-stack-and-stack-frames)
4. [The Leap of Faith Mental Model](#4-the-leap-of-faith-mental-model)
5. [How to Approach Any Recursion Problem: 5-Step Blueprint](#5-how-to-approach-any-recursion-problem)
6. [Linear Recursion: Pre-Work vs Post-Work](#6-linear-recursion-pre-vs-post-work)
7. [Parameterized (Top-Down) vs Functional (Bottom-Up) Recursion](#7-accumulators-and-parameterized-vs-functional-recursion)
8. [Recursion on Arrays & Strings](#8-recursion-on-arrays-and-strings)
9. [Binary Branching & Recursion Trees](#9-binary-branching-and-recursion-trees)
10. [Time & Space Complexity of Recursion](#10-time-and-space-complexity-of-recursion)
11. [Recursion on Linked Lists](#11-linked-list-recursion)
12. [Recursion on Binary Trees](#12-binary-tree-recursion)
13. [Divide & Conquer Fundamentals](#13-divide-and-conquer-fundamentals)
14. [Common Recursion Bugs, Debugging Tips & Tracing Tricks](#14-common-recursion-bugs-and-debugging-tips)
15. [Classic Recursive Puzzles & Multi-Contract Challenges](#15-classic-recursive-puzzles-and-multi-contract-challenges)
16. [Basic Recap](#16-basic-recap)

**Advanced**

17. [The Backtracking Mental Model: Choose, Explore, Unchoose](#17-the-backtracking-mental-model)
18. [Subsets & Include/Exclude Decision Trees](#18-subsets-and-power-set-patterns)
19. [Combinations & Target-Sum Patterns](#19-combinations-and-target-sum-patterns)
20. [Permutations: Visited Array vs In-Place Swapping](#20-permutations-and-swapping-trees)
21. [String Partitioning & Valid Structure Generation](#21-string-partitioning-and-generation)
22. [Constraint Satisfaction Backtracking: N-Queens & Sudoku](#22-constraint-satisfaction-backtracking)
23. [Grid & Matrix DFS Recursion](#23-grid-and-matrix-dfs-recursion)
24. [Advanced Tree Recursion: Multi-Value Returns & Rerooting](#24-tree-dp-and-multi-value-returns)
25. [Graph Recursion: Cycles, 3-Color DFS & Topological Sort](#25-graph-dfs-cycles-and-topological-sort)
26. [Advanced Divide & Conquer](#26-divide-and-conquer-advanced)
27. [Recursive Descent Parsing & AST Evaluation](#27-expression-parsing-and-recursive-descent)
28. [Mutual, Indirect & Structural Recursion](#28-indirect-mutual-and-structural-recursion)
29. [Solving Recurrences & The Master Theorem](#29-master-theorem-and-recurrence-solving)
30. [Overlapping Subproblems: Turning Trees into DAGs](#30-overlapping-subproblems-and-memoization)
31. [Designing Minimal Recursive State](#31-designing-minimal-recursive-state)
32. [Knapsack, Interval & Partition Recursion](#32-partition-interval-and-knapsack-recursion)
33. [Game Theory Recursion: Minimax & Alpha-Beta Pruning](#33-game-theory-and-minimax-recursion)
34. [Bridging Top-Down Recursion to Bottom-Up DP](#34-converting-memoized-recursion-to-bottom-up-dp)
35. [Tail Recursion & Tail Call Optimization (TCO)](#35-tail-recursion-and-tco-internals)
36. [Continuation-Passing Style (CPS) & Trampolines](#36-continuation-passing-style-and-trampolines)
37. [Systematic Recursion-to-Iteration Conversion](#37-converting-recursion-to-iteration)
38. [Stack Limits, Memory Overhead & Performance Profiling](#38-stack-limits-memory-overhead-and-performance)
39. [Functional Recursion: Folds, Unfolds & Fixed-Point Combinators](#39-functional-recursion-patterns)
40. [Visual Mental Model Gallery: Problem Type to Diagram](#40-visual-mental-model-gallery)
41. [Practical Tips, Heuristics & Interview Signals](#41-recursion-tips-heuristics-and-interview-signals)
42. [Recursion Cheat Sheet](#42-recursion-cheat-sheet)
43. [Pattern-Recognition & Decision Playbook](#43-pattern-recognition-and-decision-playbook)
44. [Where to Go Next](#44-where-to-go-next)

---

<a id="basic"></a>

## Basic

Foundational mental models, visual diagrams, the 5-step problem-solving blueprint, linear and branching recursion, and core recursive data structures. After Topic 16 you can reason about any recursive function without getting lost in mental tracing.

<a id="unit-1"></a>

## Unit 1 — Mental Models & How Recursion Works

Build the mental machinery that turns recursion from confusing magic into a mechanical, predictable tool.

---

<a id="1-what-is-recursion-and-self-similarity"></a>

## 1. What Is Recursion & Self-Similarity

### Theory

- **Base Case** `Halts the chain` <!-- great -->
- **Recursive Step** `Shrinks input` <!-- good -->
- **Invariant** `Strict progress toward base` <!-- ok -->

Recursion is defining a problem in terms of a smaller, identically shaped copy of itself until the problem becomes so small that the answer is trivial. Whenever a data structure or problem exhibits **self-similarity** (a list is a head plus a smaller list; a tree is a root plus smaller trees; a directory contains files and smaller directories), recursion lets code mirror the structure directly.

1. **Base Case (Termination Condition):** The smallest valid input whose answer is known immediately without making another recursive call (for example, `n == 0`, an empty string `""`, or a `None` tree node).
2. **Recursive Case (Self-Similar Reduction):** Reduces the current input strictly toward a base case, delegates the smaller problem to the same function, and combines the result with the current step's work.
3. **Strict Progress Invariant:** Every recursive call must move strictly closer to a base case along a well-founded measure (for example, `n - 1`, `right - left`, or `node.next`). Without strict progress, the call chain never ends and crashes with stack overflow.
4. **Iterative vs Recursive Mindset:** Iteration asks *"how do I mutate state step by step inside a loop?"* Recursion asks *"if I already knew the answer for a smaller input, how would I build the answer for this input?"*

#### The Two Required Pieces of Every Recursive Function

```text
Example 1: Factorial n! = n * (n - 1)!
  fact(4)
  = 4 * fact(3)
  = 4 * (3 * fact(2))
  = 4 * (3 * (2 * fact(1)))
  = 4 * (3 * (2 * (1 * fact(0))))   <-- base case reached: fact(0) = 1
  = 4 * (3 * (2 * (1 * 1)))
  = 24
```

> **Analogy** 🎬
>
> **Picture it — Russian nesting dolls (Matryoshka)**
>
> Suppose you want to count how many dolls are inside a closed Matryoshka doll. You open the outer doll: if it is solid (the **base case**), the answer is `1`. Otherwise, the answer is `1 + count(inner_doll)` (the **recursive step**). You never need to know how deep the nesting goes in advance.

> **Interactive animation:** `rec-self-similarity`

```python
# Count nested boxes represented as nested lists: [[[[]]]]
def count_layers(box):
    # Base case: innermost empty box counts as 1 layer
    if not box:
        return 1
    # Recursive step: 1 for this box + layers inside the inner box
    return 1 + count_layers(box[0])


print(count_layers([]))          # 1
print(count_layers([[[[]]]]))    # 4
```

```javascript
// Count nested boxes represented as nested arrays: [[[[]]]]
function countLayers(box) {
    // Base case: innermost empty array counts as 1 layer
    if (box.length === 0) return 1;
    // Recursive step: 1 for this box + layers inside the inner box
    return 1 + countLayers(box[0]);
}

console.log(countLayers([]));        // 1
console.log(countLayers([[[[]]]]));  // 4
```

- **Strength — Mirrors self-similar structure.** Trees, graphs, nested JSON, and grammar rules become 5-line definitions instead of tangled manual stacks.
- **Weakness — Call-frame overhead.** Each active recursive call consumes stack memory (`O(depth)` space) and function-call overhead compared to a simple loop.

> **Key idea**
>
> Recursion is not a fancy loop. It is **problem decomposition**: peel off one piece of work, delegate the smaller identical problem, and assemble the final answer.

### Questions

1. Compute Factorial of a Non-Negative Integer

```text
Given a non-negative integer n, return n! = n * (n - 1) * ... * 1 (with 0! = 1).
Example: n = 5 -> 120
```

#### 1. Recursive Definition

Directly translates the mathematical recurrence `fact(n) = n * fact(n - 1)` with base case `fact(0) = 1`.

```python
# Approach: Direct Linear Recursion
# Goal: Compute n! by reducing n -> n - 1 until n <= 1.
def factorial_recursive(n):
    # Base case: 0! and 1! are both 1
    if n <= 1:
        return 1
    # Recursive step: multiply n by the factorial of (n - 1)
    return n * factorial_recursive(n - 1)


print(factorial_recursive(0))  # 1
print(factorial_recursive(5))  # 120

# Time Complexity: O(N) - makes N recursive calls, O(1) multiplication each.
# Space Complexity: O(N) - N stack frames live simultaneously at maximum depth.
```

```javascript
// Approach: Direct Linear Recursion
function factorialRecursive(n) {
    if (n <= 1) return 1;
    return n * factorialRecursive(n - 1);
}

console.log(factorialRecursive(0));  // 1
console.log(factorialRecursive(5));  // 120

// Time Complexity: O(N) - N recursive calls with O(1) work per call.
// Space Complexity: O(N) - call stack grows to depth N.
```

#### 2. Iterative Loop Baseline

Replaces the call stack with a single running product variable `result`.

```python
# Approach: Iterative Accumulation
# Goal: Compute n! in O(1) auxiliary space by accumulating bottom-up.
def factorial_iterative(n):
    result = 1
    for k in range(2, n + 1):
        result *= k
    return result


print(factorial_iterative(0))  # 1
print(factorial_iterative(5))  # 120

# Time Complexity: O(N) - one multiplication per integer from 2 to N.
# Space Complexity: O(1) - only one integer accumulator in memory.
```

```javascript
// Approach: Iterative Accumulation
function factorialIterative(n) {
    let result = 1;
    for (let k = 2; k <= n; k++) {
        result *= k;
    }
    return result;
}

console.log(factorialIterative(0));  // 1
console.log(factorialIterative(5));  // 120

// Time Complexity: O(N) - single pass from 2 to N.
// Space Complexity: O(1) - constant memory.
```

> **Interactive animation:** `q-factorial-compare`

2. Repeat a String n Times Recursively

```text
Given a string s and a non-negative integer n, return s repeated n times without using loops or *.
Example: s = "ha", n = 3 -> "hahaha"; n = 0 -> ""
```

#### 1. Peel One Repetition Per Call

Repeating `s` zero times is the empty string `""` (base case). Otherwise, attach one copy of `s` in front of repeating `s` `n - 1` times.

```python
# Approach: Direct Linear Self-Similarity
# Goal: Repeat s n times by shrinking n -> n - 1 until n == 0.
def repeat_str(s, n):
    # Base case: repeating 0 times yields empty string
    if n == 0:
        return ""
    # Recursive step: one copy of s + (n - 1) copies of s
    return s + repeat_str(s, n - 1)


print(repr(repeat_str("ha", 3)))  # 'hahaha'
print(repr(repeat_str("hi", 0)))  # ''

# Time Complexity: O(N^2 * L) - string concatenation copies growing result of length up to N * L.
# Space Complexity: O(N) - N + 1 call stack frames (excluding output string).
```

```javascript
// Approach: Direct Linear Self-Similarity
function repeatStr(s, n) {
    if (n === 0) return "";
    return s + repeatStr(s, n - 1);
}

console.log(JSON.stringify(repeatStr("ha", 3)));  // "hahaha"
console.log(JSON.stringify(repeatStr("hi", 0)));  // ""

// Time Complexity: O(N^2 * L) - repeated string concatenation across N calls.
// Space Complexity: O(N) - call stack depth N + 1.
```

> **Interactive animation:** `q-repeat-str`

3. Compute the Length of a String Recursively

```text
Given a string s, return its character count recursively without using len() / .length.
Example: s = "hello" -> 5; s = "" -> 0
```

#### 1. Peel One Character and Add 1

An empty string has length `0` (base case). Any non-empty string has length `1` (for its first character) plus the length of the remaining characters.

```python
# Approach: Self-Similar String Peeling
# Goal: Count characters by peeling one character per call until s == "".
def str_length(s):
    # Base case: empty string has 0 characters
    if s == "":
        return 0
    # Recursive step: 1 for the first character + length of the rest
    return 1 + str_length(s[1:])


print(str_length("hello"))  # 5
print(str_length(""))       # 0

# Time Complexity: O(N^2) - slicing s[1:] copies the remaining suffix at each step.
# Space Complexity: O(N) - call stack depth is N + 1.
```

```javascript
// Approach: Self-Similar String Peeling
function strLength(s) {
    if (s === "") return 0;
    return 1 + strLength(s.slice(1));
}

console.log(strLength("hello"));  // 5
console.log(strLength(""));       // 0

// Time Complexity: O(N^2) - s.slice(1) creates a new substring on each call.
// Space Complexity: O(N) - call stack depth N + 1.
```

> **Interactive animation:** `q-str-length`

4. Multiply Two Non-Negative Integers Using Repeated Addition

```text
Given two non-negative integers a and b, compute a * b recursively using only addition (+).
Example: a = 4, b = 3 -> 4 + 4 + 4 = 12; a = 7, b = 0 -> 0
```

#### 1. Peel One Addition Per Call

Uses the definition `a * b = a + a * (b - 1)` with base case `a * 0 = 0`, reducing `b` by `1` on every call.

```python
# Approach: Linear Repeated Addition
# Goal: Compute a * b by adding a to multiply(a, b - 1) until b == 0.
def multiply(a, b):
    # Base case: any number multiplied by 0 is 0
    if b == 0:
        return 0
    # Recursive step: add one copy of a + product of a and (b - 1)
    return a + multiply(a, b - 1)


print(multiply(4, 3))  # 12
print(multiply(7, 0))  # 0

# Time Complexity: O(B) - makes B recursive calls, O(1) addition each.
# Space Complexity: O(B) - call stack grows to depth B + 1.
```

```javascript
// Approach: Linear Repeated Addition
function multiply(a, b) {
    if (b === 0) return 0;
    return a + multiply(a, b - 1);
}

console.log(multiply(4, 3));  // 12
console.log(multiply(7, 0));  // 0

// Time Complexity: O(B) - B recursive calls with O(1) addition each.
// Space Complexity: O(B) - call stack depth B + 1.
```

> **Interactive animation:** `q-multiply-add`
---

<a id="2-four-ways-to-visualize-recursion"></a>

## 2. Four Ways to Visualize Recursion

### Theory

- **Linear / Debug** `Call Stack Boxes` <!-- great -->
- **Branching / DP** `Recursion Tree` <!-- good -->
- **Backtracking** `Decision Tree` <!-- good -->
- **Design / Shrink** `Box Reduction (IBH)` <!-- great -->

One diagram does not fit every recursion problem. Beginners often struggle because they try to trace a backtracking problem using stack boxes, or try to design a linked-list recurrence by drawing a giant branching tree. Expert problem solvers keep **four distinct visual lenses** in their toolkit and pick the exact diagram that matches the structure of the problem on paper **before writing a single line of code**.

1. **Visual Lens 1 — Call Stack Boxes (Vertical LIFO Stack):** Draws paused function frames stacked vertically from bottom to top, exposing local variables, pending post-work, and exact return arrows. Best for **linear recursion, Pre-Work vs Post-Work order, stack space measurement, and debugging bugs**.
2. **Visual Lens 2 — Recursion Tree (Subproblem Tree):** Draws each call `f(state)` as a circle and spawns child circles for every recursive call it makes, with DFS execution numbers and return-value arrows. Best for **branching recursion (Fibonacci, Merge Sort, Divide & Conquer), reading Time & Space complexity directly off paper, and spotting overlapping subproblems for Memoization**.
3. **Visual Lens 3 — Decision / State-Space Tree (Input-Output Choice Branches):** Labels every **edge** with a *choice* (`pick` vs `skip`, `'0'` vs `'1'`, `'('` vs `')'`) and every **node** with the `(built_output, remaining_input)` state. Best for **Backtracking, Subsets, Combinations, Permutations, Partitioning, and Constraint Satisfaction**.
4. **Visual Lens 4 — Box-Reduction / IBH Diagram (Induction–Base–Hypothesis):** Draws one big box for input `N`, splits off a single piece (`head` or `last`), treats the `N - 1` box as a trusted black box (Hypothesis), and wires the combine step (Induction). Best for **designing clean recurrences from scratch on Linked Lists, Binary Trees, Stacks, and Math Induction** without ever unrolling nested calls.

#### Lens 1 Deep Dive — Call Stack Boxes (Vertical LIFO Stack)

Use Call Stack Boxes whenever a function makes **1 recursive call per frame** or whenever you want to understand *exactly when* a line of code runs during winding vs unwinding.

1. **What to draw:** Stack horizontal rectangles upward — the oldest call sits at the bottom and the currently executing call always sits on **top**.
2. **What to write inside each box:** Three things: (a) the call signature `f(n)`, (b) private local variables, and (c) the **paused expression** waiting for the child's return value (e.g., `5 + [waiting...]`).
3. **How to read the diagram:** Moving **upward** is Winding (Pre-Work). Hitting the top solid box is the **Base Case**. Moving **downward** while erasing boxes and substituting returned numbers into `[waiting...]` is Unwinding (Post-Work).
4. **What it tells you instantly:** The **tallest height** the stack ever reaches equals your **Space Complexity** (`O(depth)`), and you can predict print/mutation order down to the exact line.

```text
Lens 1 Example — Call Stack Boxes for sum_odds(5) = 5 + 3 + 1:

    WINDING (push upward)                  UNWINDING (substitute & pop downward)
    +------------------------------+       +------------------------------+
    | sum_odds(1) -> BASE: ret 1   |  ==>  returns 1  (popped!)
    +------------------------------+       +------------------------------+
    | sum_odds(3): 3 + [waiting]   |  ==>  3 + 1 = 4  (popped!)
    +------------------------------+       +------------------------------+
    | sum_odds(5): 5 + [waiting]   |  ==>  5 + 4 = 9  (final answer!)
    +------------------------------+       +------------------------------+
    Peak stack height = 3 frames => Space = O(N)
```

> **Interactive animation:** `rec-lens1-call-stack`

#### Lens 2 Deep Dive — Recursion Tree (Subproblem & Complexity Map)

Use a Recursion Tree whenever a frame spawns **two or more recursive calls** (Fibonacci, Climbing Stairs, Merge Sort, Grid Paths, Tree DFS).

1. **What to draw:** Write the root call `f(n)` in a circle at the top. Draw one downward branch to every recursive call it triggers. Stop expanding any circle that hits a **Base Case** (draw a double border or box around leaves).
2. **Trace DFS visit order, NOT breadth-first:** Label nodes `1, 2, 3...` in **Depth-First Left-to-Right** order so you remember the CPU finishes the entire left subtree and reclaims its stack frames before touching the right subtree!
3. **Label return values bubbling back UP:** Write the returned number beside each upward arrow so you see how parent nodes combine child answers.
4. **Three insights a Recursion Tree hands you for free:**
   - **Time Complexity** = Total nodes in the tree × local work per node.
   - **Space Complexity** = **Height** of the single tallest root-to-leaf path (NOT total nodes!).
   - **Memoization Trigger** = Circle any two nodes with the **exact same label** (like `fib(2)` appearing twice below) — identical circles prove overlapping subproblems!

```text
Lens 2 Example — Recursion Tree for fib(4) (DFS order #1..#9, duplicates marked [*]):

                        #1 fib(4) ---> returns 2 + 1 = 3
                        /        \
            #2 fib(3) (ret 2)    #7 fib(2) [*] (ret 1)  <-- DUPLICATE SUBTREE!
             /       \            /       \
   #3 fib(2) [*]    #6 fib(1)  #8 fib(1)  #9 fib(0)
      (ret 1)        (base=1)   (base=1)   (base=0)
      /     \
 #4 fib(1) #5 fib(0)
  (base=1)  (base=0)

Reading the tree:
  - Total calls (Time) = 9 nodes -> grows O(1.618^N)
  - Max height (Space) = 4 nodes (#1 -> #2 -> #3 -> #4) -> O(N)
  - Duplicate nodes [*] = fib(2) computed twice -> Memoize to collapse Tree into O(N) DAG!
```

> **Interactive animation:** `rec-lens2-recursion-tree`

#### Lens 3 Deep Dive — Decision / State-Space Tree (Input-Output Choice Branches)

Use a Decision Tree whenever the problem asks you to **generate all valid subsets, combinations, permutations, partitions, or board placements**, or asks *"is there a sequence of choices that reaches a goal?"*

1. **What to put on EDGES vs NODES:** Unlike a Recursion Tree (where nodes are math subproblems), in a Decision Tree every **edge** is a **decision you make** (e.g., `"pick 'a'"` vs `"skip 'a'"`), and every **node** shows **`output_so_far | remaining_input`**.
2. **Input shrinks to empty at the leaves:** At the root, `output = ""` and `input = "ab"`. Every step down removes one character from `input` and decides whether to add it to `output`. When `input == ""` (leaf!), `output` is a complete answer!
3. **Spot pruning visually:** If a branch violates a constraint (like placing `')'` when `closed == opened`, or `sum > target`), draw a big **`X`** on that edge — that `X` becomes your exact `if` guard (proactive pruning) in code!
4. **Watch the live backtracking cycle:** Moving **down an edge** is `Choose` (`path.append`); moving **back up that edge** is `Unchoose` (`path.pop`).

```text
Lens 3 Example — Input-Output Decision Tree for Subsets of "ab":

                     out="" | in="ab"
                    /                \
         pick 'a' /                    \ skip 'a'
                 /                      \
       out="a" | in="b"            out="" | in="b"
         /          \                /          \
 pick 'b'/      skip 'b'\    pick 'b'/      skip 'b'\
       /              \            /              \
  out="ab"|""     out="a"|""   out="b"|""     out=""|""
   (LEAF!)         (LEAF!)      (LEAF!)        (LEAF!)

Every edge = 1 choice in code; every leaf (in == "") = 1 base-case snapshot!
```

> **Interactive animation:** `rec-lens3-decision-tree`

#### Lens 4 Deep Dive — Box-Reduction / IBH Diagram (Induction–Base–Hypothesis)

Use Box Reduction (also called the **IBH Method**: **I**nduction – **B**ase – **H**ypothesis) when **designing** a recursive algorithm from scratch on arrays, strings, linked lists, stacks, or trees — whenever you do NOT want to expand a multi-level tree at all.

1. **H — Hypothesis (Draw the Big Box and the Smaller Black Box):** Draw a box for size `N` (`reverse("cat")`), peel off ONE unit (`'c'`), and draw a smaller opaque box for size `N - 1` (`reverse("at")`). Write its **trusted output** right underneath it (`"ta"`) without peeking inside!
2. **I — Induction Step (Wire the Combine Arrow):** Draw arrows combining your peeled piece (`'c'`) with the trusted black-box output (`"ta"`) to form the final size-`N` answer (`"ta" + "c" = "tac"`). That wiring diagram IS your recursive line of code!
3. **B — Base Case (Smallest Valid Input):** Shrink the box mentally until nothing can be peeled off (`len(s) <= 1` -> returns `s`).
4. **Why IBH beats tracing during design:** Tracing `N = 5` floods working memory with 5 frames. IBH uses **2 boxes total** (`N` and `N - 1`), no matter whether `N = 5` or `N = 10,000`!

```text
Lens 4 Example — Box-Reduction (IBH) Diagram for Reversing "cat":

   Big Input (size N):        [  "c"  |   "at" (size N - 1)   ]
                                 |               |
                         peel 1 char      HYPOTHESIS (trust!)
                                 |               v
                                 |      [ trusted ans: "ta" ]
                                 |               |
                                 +-------+-------+
                                         |
                                  INDUCTION (combine)
                                         v
                                 "ta" + "c" = "tac"

   Base Case: len(s) <= 1 -> return s directly!
```

> **Interactive animation:** `rec-lens4-box-reduction`

#### Choosing the Right Visual Lens in 5 Seconds

Follow this decision flowchart whenever you read a new recursion problem:

```mermaid
flowchart TD
    Q["Read Recursion Problem"] --> C1{"Generating all valid<br/>subsets / perms / paths?"}
    C1 -->|Yes| L3["Draw Lens 3:<br/>Decision Tree"]:::good
    C1 -->|No| C2{"Makes 2+ calls per frame<br/>or asks Count / Min / Max?"}
    C2 -->|Yes| L2["Draw Lens 2:<br/>Recursion Tree"]:::hl
    C2 -->|No| C3{"Debugging order / bugs<br/>or tracing linear stack?"}
    C3 -->|Yes| L1["Draw Lens 1:<br/>Call Stack Boxes"]:::good
    C3 -->|No| L4["Draw Lens 4:<br/>Box Reduction (IBH)"]:::hl
```

```text
Side-by-Side Comparison of All 4 Lenses:
1. Call Stack Boxes          2. Recursion Tree            3. Decision Tree           4. Box Reduction (IBH)
   [ f(1) -> 1 ]                 f(4)                      "" | "ab"                  [ head |  tail (N-1) ]
   [ f(2) = 2 * ? ]            /      \                  /           \                   |          |
   [ f(3) = 3 * ? ]         f(3)      f(2) [*]        "a"|"b"       ""|"b"               |     [trusted ans]
                            /  \      /  \            /    \        /    \               v          v
   Use for: Linear,       f(2)* f(1) f(1) f(0)     "ab"   "a"     "b"    ""           combine(head, ans)
   order & debugging.     Use for: Complexity      Use for: Backtracking              Use for: Designing
                          & Memoization DAGs.      (edges = choices).                 clean recurrences.
```

#### Recognizing When You Picked the Wrong Diagram

1. **Boxes overflowing your page sideways?** You tried to use **Call Stack Boxes** on a branching problem — switch immediately to a **Recursion Tree** or **Decision Tree**.
2. **Staring at `f(n - 1)` wondering how to combine it with `arr[0]`?** Stop drawing deeper levels! Switch to **Box Reduction (IBH)** with just 2 boxes (`size N` and `size N - 1`).
3. **Confused where to put `path.append()` vs `path.pop()`?** You drew a subproblem tree without labeling choices on edges — switch to an **Input-Output Decision Tree** where downward arrows = `Choose` and upward arrows = `Unchoose`.
4. **Code returns `None` or prints backwards?** Switch to **Call Stack Boxes** for `N = 2` or `N = 3` and trace every push and pop line by line.

> **Analogy** 🎬
>
> **Picture it — Four maps of the same city**
>
> A subway map, a topographic elevation map, a street-turn map, and an architectural floor plan all describe the same physical world, yet each answers a completely different question. Drawing a Decision Tree for linked-list reversal feels awkward; drawing a Box-Reduction diagram makes it effortless.

> **Interactive animation:** `rec-four-visualizations`

```python
# Live Terminal Visualizers: print BOTH a Recursion Tree (Lens 2) and Decision Tree (Lens 3)!
def fib_tree(n, depth=0):
    print(f"{'  ' * depth}|- fib({n})")
    if n <= 1:
        return n
    return fib_tree(n - 1, depth + 1) + fib_tree(n - 2, depth + 1)


def subset_decision_tree(s, idx=0, out="", depth=0):
    rem = s[idx:]
    tag = " [LEAF]" if idx == len(s) else ""
    print(f"{'  ' * depth}|- out={out!r} | in={rem!r}{tag}")
    if idx == len(s):
        return
    subset_decision_tree(s, idx + 1, out + s[idx], depth + 1)  # Edge: pick s[idx]
    subset_decision_tree(s, idx + 1, out, depth + 1)           # Edge: skip s[idx]


print("Fib Result:", fib_tree(3))
# |- fib(3)
#   |- fib(2)
#     |- fib(1)
#     |- fib(0)
#   |- fib(1)
# Fib Result: 2

subset_decision_tree("ab")
# |- out='' | in='ab'
#   |- out='a' | in='b'
#     |- out='ab' | in='' [LEAF]
#     |- out='a' | in='' [LEAF]
#   |- out='' | in='b'
#     |- out='b' | in='' [LEAF]
#     |- out='' | in='' [LEAF]
```

```javascript
// Live Terminal Visualizers: print BOTH a Recursion Tree (Lens 2) and Decision Tree (Lens 3)!
function fibTree(n, depth = 0) {
    console.log(`${"  ".repeat(depth)}|- fib(${n})`);
    if (n <= 1) return n;
    return fibTree(n - 1, depth + 1) + fibTree(n - 2, depth + 1);
}

function subsetDecisionTree(s, idx = 0, out = "", depth = 0) {
    const rem = s.slice(idx);
    const tag = idx === s.length ? " [LEAF]" : "";
    console.log(`${"  ".repeat(depth)}|- out='${out}' | in='${rem}'${tag}`);
    if (idx === s.length) return;
    subsetDecisionTree(s, idx + 1, out + s[idx], depth + 1);  // Edge: pick s[idx]
    subsetDecisionTree(s, idx + 1, out, depth + 1);           // Edge: skip s[idx]
}

console.log("Fib Result:", fibTree(3));
// |- fib(3)
//   |- fib(2)
//     |- fib(1)
//     |- fib(0)
//   |- fib(1)
// Fib Result: 2

subsetDecisionTree("ab");
// |- out='' | in='ab'
//   |- out='a' | in='b'
//     |- out='ab' | in='' [LEAF]
//     |- out='a' | in='' [LEAF]
//   |- out='' | in='b'
//     |- out='b' | in='' [LEAF]
//     |- out='' | in='' [LEAF]
```

- **Strength — Eliminates guesswork.** Once you draw 2–3 levels of the right diagram on paper, the base case, parameters, pruning guards, and return value become visually obvious.
- **Weakness — Drawing too deep wastes time.** Drawing a tree for `n = 6` creates clutter; always draw `n = 2` or `n = 3` (the smallest non-trivial input) to extract the general pattern.

> **Key idea**
>
> Never force every recursion problem into one picture. Match the lens to the question: **Call Stack Boxes** for execution order & debugging, **Recursion Tree** for branching & DP complexity, **Decision Tree** for choices & backtracking, and **Box Reduction (IBH)** for designing recurrences from scratch.

> **Tip**
>
> **Golden Drawing Rule:** If arrows point to *smaller subproblems* (`f(n-1)`, `f(n-2)`), draw a **Recursion Tree**. If arrows represent *choices you make* (`pick` / `skip`, `L` / `R` / `U` / `D`), draw a **Decision Tree**. If you only need to combine `1 piece` with a trusted `N - 1` answer, draw a **2-box IBH Reduction**.

### Questions

1. Sum of First N Natural Numbers 1 + 2 + ... + N (Lens 1 — Call Stack Boxes)

```text
Given a non-negative integer n, return the sum 1 + 2 + ... + n using recursion.
Example: n = 5 -> 1 + 2 + 3 + 4 + 5 = 15
```

#### 1. Recursive Call Stack Accumulation (3-Step Trace)

Split every frame into **3 numbered steps**: (1) check base case `n == 0` → return `0`, (2) pause and store `val = sum(n - 1)`, (3) resume on unwind and return `val + n`, wiping out each frame as it pops. (For example, the sum of the first 4 whole numbers `0 + 1 + 2 + 3 = 6`, and `sum(5) = 15`.)

```python
# ==============================================================================
# STEP-BY-STEP APPROACH (Lens 1 — Call Stack Boxes, 3-Step Trace):
# ==============================================================================
# 1. Step 1 (Base Case): if `n == 0`, return 0 and stop pushing frames.
# 2. Step 2 (Winding / Push): each frame pauses at `val = sum_first_n(n - 1)`
#    and pushes the next smaller frame onto the Call Stack:
#      main -> sum(5) -> sum(4) -> sum(3) -> sum(2) -> sum(1) -> sum(0) [ret 0]
# 3. Step 3 (Unwinding / Pop & Wipe Out): each frame receives `val` from the
#    frame above it, computes `val + n`, returns the result, and is wiped out:
#      n=1: 0+1=1 -> n=2: 1+2=3 -> n=3: 3+3=6 -> n=4: 6+4=10 -> n=5: 10+5=15
# ==============================================================================

def sum_first_n(n):
    # Step 1: Base case — stop pushing boxes and return 0
    if n == 0:
        return 0

    # Step 2: Pause this frame and wait for sum_first_n(n - 1) -> stored in `val`
    val = sum_first_n(n - 1)

    # Step 3: Resume on unwind, add `n`, return result, and wipe out this frame
    return val + n


print(sum_first_n(0))   # 0
print(sum_first_n(3))   # 6  (sum of first 4 whole numbers: 0 + 1 + 2 + 3)
print(sum_first_n(5))   # 15
print(sum_first_n(10))  # 55

# Time Complexity: O(N) - makes N + 1 calls with O(1) addition per frame.
# Space Complexity: O(N) - N + 1 call stack boxes live simultaneously at peak depth.
```

```javascript
/**
 * STEP-BY-STEP APPROACH (Lens 1 — Call Stack Boxes, 3-Step Trace):
 * ----------------------------------------------------------------
 * 1. Step 1 (Base Case): if `n === 0`, return 0 immediately (stops stack growth).
 * 2. Step 2 (Winding / Push): pause at `const val = sumFirstN(n - 1)` and push:
 *    main -> sum(5) -> sum(4) -> sum(3) -> sum(2) -> sum(1) -> sum(0) [ret 0].
 * 3. Step 3 (Unwinding / Pop): receive `val`, return `val + n`, wipe out frame:
 *    0+1=1 -> 1+2=3 -> 3+3=6 -> 6+4=10 -> 10+5=15.
 */

function sumFirstN(n) {
    // Step 1: Base case — stop pushing stack boxes at n === 0
    if (n === 0) {
        return 0;
    }

    // Step 2: Pause this frame until sumFirstN(n - 1) returns into `val`
    const val = sumFirstN(n - 1);

    // Step 3: Resume on unwind, compute val + n, return, and wipe out frame
    return val + n;
}

console.log(sumFirstN(0));   // 0
console.log(sumFirstN(3));   // 6  (0 + 1 + 2 + 3)
console.log(sumFirstN(5));   // 15
console.log(sumFirstN(10));  // 55

// Time Complexity: O(N) - N + 1 calls with O(1) addition each.
// Space Complexity: O(N) - call stack holds N + 1 frames at peak depth.
```

#### 2. Gauss Formula Baseline

Closed-form arithmetic formula `n * (n + 1) // 2` — zero call stack boxes needed.

```python
# ==============================================================================
# STEP-BY-STEP APPROACH (Closed-Form Baseline):
# ==============================================================================
# 1. Pair terms from both ends: (1 + n), (2 + n - 1), ... -> n / 2 pairs of (n + 1).
# 2. Compute `n * (n + 1) // 2` directly in O(1) time and O(1) space.
# ==============================================================================

def sum_first_n_formula(n):
    return n * (n + 1) // 2


print(sum_first_n_formula(5))   # 15
print(sum_first_n_formula(10))  # 55

# Time Complexity: O(1) - constant number of arithmetic operations.
# Space Complexity: O(1) - zero recursion stack frames.
```

```javascript
/**
 * STEP-BY-STEP APPROACH (Closed-Form Baseline):
 * ---------------------------------------------
 * 1. Sum of arithmetic progression 1..n equals n * (n + 1) / 2.
 * 2. Computes the answer directly without using the call stack.
 */

function sumFirstNFormula(n) {
    return (n * (n + 1)) / 2;
}

console.log(sumFirstNFormula(5));   // 15
console.log(sumFirstNFormula(10));  // 55

// Time Complexity: O(1) - single constant-time arithmetic expression.
// Space Complexity: O(1) - zero call stack frames.
```

```text
Complete Call Stack Diagram — sum(5) -> 15:
  | n = 0 | 1. ✓ -> Yes (return 0)           | -> (0)  [wiped out]
  +------------------------------------------+
  | n = 1 | val = 0  | 1.✓ 2.✓ 3. 0+1 = 1    | -> (1)  [wiped out]
  +------------------------------------------+
  | n = 2 | val = 1  | 1.✓ 2.✓ 3. 1+2 = 3    | -> (3)  [wiped out]
  +------------------------------------------+
  | n = 3 | val = 3  | 1.✓ 2.✓ 3. 3+3 = 6    | -> (6)  [wiped out]
  +------------------------------------------+
  | n = 4 | val = 6  | 1.✓ 2.✓ 3. 6+4 = 10   | -> (10) [wiped out]
  +------------------------------------------+
  | n = 5 | val = 10 | 1.✓ 2.✓ 3. 10+5 = 15  | -> (15) [wiped out]
  +------------------------------------------+
  | main  | sum(5) -> 15                     | op: 15
  +------------------------------------------+
```

> **Interactive animation:** `q-sum-n-boxes`

2. Collect Numbers N to 1 vs 1 to N (Lens 1 — Call Stack Boxes)

```text
Given a positive integer n, return [n, n-1, ..., 1] (work while winding) and [1, 2, ..., n] (work while unwinding).
Example: n = 5 -> N to 1: [5, 4, 3, 2, 1] | 1 to N: [1, 2, 3, 4, 5]
```

#### 1. N to 1 — Work Before Recursive Call (Winding Phase)

Appending `n` **before** recursing executes work as each stack box is **pushed**, producing descending order `[5, 4, 3, 2, 1]`.

```python
# ==============================================================================
# STEP-BY-STEP APPROACH (Lens 1 — Winding / Pre-Order Work):
# ==============================================================================
# 1. Base Case: when `n == 0`, return the accumulated list (stop pushing boxes).
# 2. Pre-Work (Before Call): append `n` BEFORE calling `collect_n_to_1(n - 1)`.
# 3. Because work happens on the way DOWN the call stack (winding):
#      push(5) records 5 -> push(4) records 4 -> ... -> push(1) records 1 -> base(0)
# 4. Result: [5, 4, 3, 2, 1].
# ==============================================================================

def collect_n_to_1(n, out=None):
    if out is None:
        out = []

    # Step 1 (Base Case): stop pushing boxes when n == 0
    if n == 0:
        return out

    # Step 2 (Pre-Work / Winding): record `n` into shared `out` BEFORE recursing
    out.append(n)

    # Step 3 (Recursive Call): push the next smaller box onto the call stack
    return collect_n_to_1(n - 1, out)


print(collect_n_to_1(5))  # [5, 4, 3, 2, 1]

# Time Complexity: O(N) - visits each integer from N down to 1 once with O(1) append.
# Space Complexity: O(N) - N call stack frames + O(N) output list.
```

```javascript
/**
 * STEP-BY-STEP APPROACH (Lens 1 — Winding / Pre-Order Work):
 * ----------------------------------------------------------
 * 1. Base Case: when `n === 0`, return `out` (stop pushing frames).
 * 2. Pre-Work: push `n` into `out` BEFORE the recursive call.
 * 3. Output builds on the way DOWN the stack: [5, 4, 3, 2, 1].
 */

function collectNTo1(n, out = []) {
    // Step 1 (Base Case): stop recursing when n reaches 0
    if (n === 0) return out;

    // Step 2 (Pre-Work / Winding): record n into shared `out` BEFORE recursing
    out.push(n);

    // Step 3 (Recursive Call): push the next smaller frame
    return collectNTo1(n - 1, out);
}

console.log(collectNTo1(5)); // [ 5, 4, 3, 2, 1 ]

// Time Complexity: O(N) - N recursive calls with O(1) push each.
// Space Complexity: O(N) - N call stack frames + O(N) output array.
```

#### 2. 1 to N — Work After Recursive Call (Unwinding Phase)

Moving `out.append(n)` **after** the recursive call delays work until each stack box is **popped** (LIFO), reversing the order to `[1, 2, 3, 4, 5]`!

```python
# ==============================================================================
# STEP-BY-STEP APPROACH (Lens 1 — Unwinding / Post-Order Work):
# ==============================================================================
# 1. Base Case: when `n == 0`, return immediately (all 5 boxes are now stacked).
# 2. Recursive Call First: push(5) -> push(4) -> push(3) -> push(2) -> push(1) -> base(0).
# 3. Post-Work (After Call): as boxes pop in LIFO order:
#      pop(1) records 1 -> pop(2) records 2 -> ... -> pop(5) records 5
# 4. Just swapping two lines flips [5, 4, 3, 2, 1] into [1, 2, 3, 4, 5]!
# ==============================================================================

def collect_1_to_n(n, out=None):
    if out is None:
        out = []

    # Step 1 (Base Case): reached 0, now start popping stack boxes in LIFO order
    if n == 0:
        return out

    # Step 2 (Recursive Call FIRST): push all smaller frames before recording `n`
    collect_1_to_n(n - 1, out)

    # Step 3 (Post-Work / Unwinding): record `n` into shared `out` as this frame pops
    out.append(n)
    return out


print(collect_1_to_n(5))  # [1, 2, 3, 4, 5]

# Time Complexity: O(N) - N recursive calls with O(1) append on unwind.
# Space Complexity: O(N) - N call stack frames + O(N) output list.
```

```javascript
/**
 * STEP-BY-STEP APPROACH (Lens 1 — Unwinding / Post-Order Work):
 * -------------------------------------------------------------
 * 1. Base Case: when `n === 0`, return `out` and begin unwinding.
 * 2. Recurse FIRST so frames 5, 4, 3, 2, 1 stack up on the call stack.
 * 3. Post-Work: push `n` AFTER the call returns (LIFO pop order) -> [1, 2, 3, 4, 5].
 */

function collect1ToN(n, out = []) {
    // Step 1 (Base Case): stop pushing and start unwinding
    if (n === 0) return out;

    // Step 2 (Recursive Call FIRST): reach n = 0 at the top of the stack
    collect1ToN(n - 1, out);

    // Step 3 (Post-Work / Unwinding): record n into shared `out` as this frame pops
    out.push(n);
    return out;
}

console.log(collect1ToN(5)); // [ 1, 2, 3, 4, 5 ]

// Time Complexity: O(N) - N recursive calls with O(1) push on unwind.
// Space Complexity: O(N) - N call stack frames + O(N) output array.
```

```text
Complete Call Stack Diagram — Decreasing N to 1: dec(5, out) -> [5, 4, 3, 2, 1]:
  | n = 0 | 1. ✓ -> Yes (return)             |        [wiped out]
  +------------------------------------------+
  | n = 1 | out.add(1) ✓ | 1.✓ 2.✓ 3. dec(0) | (+1)   [wiped out]
  +------------------------------------------+
  | n = 2 | out.add(2) ✓ | 1.✓ 2.✓ 3. dec(1) | (+2)   [wiped out]
  +------------------------------------------+
  | n = 3 | out.add(3) ✓ | 1.✓ 2.✓ 3. dec(2) | (+3)   [wiped out]
  +------------------------------------------+
  | n = 4 | out.add(4) ✓ | 1.✓ 2.✓ 3. dec(3) | (+4)   [wiped out]
  +------------------------------------------+
  | n = 5 | out.add(5) ✓ | 1.✓ 2.✓ 3. dec(4) | (+5)   [wiped out]
  +------------------------------------------+
  | main  | dec(5, out) -> done              | op: [5,4,3,2,1]
  +------------------------------------------+

Complete Call Stack Diagram — Increasing 1 to N: inc(5, out) -> [1, 2, 3, 4, 5]:
  | n = 0 | 1. ✓ -> Yes (return)             |        [wiped out]
  +------------------------------------------+
  | n = 1 | out.add(1) ✓ | 1.✓ 2.✓ 3. +1 ✓   | (+1)   [wiped out]
  +------------------------------------------+
  | n = 2 | out.add(2) ✓ | 1.✓ 2.✓ 3. +2 ✓   | (+2)   [wiped out]
  +------------------------------------------+
  | n = 3 | out.add(3) ✓ | 1.✓ 2.✓ 3. +3 ✓   | (+3)   [wiped out]
  +------------------------------------------+
  | n = 4 | out.add(4) ✓ | 1.✓ 2.✓ 3. +4 ✓   | (+4)   [wiped out]
  +------------------------------------------+
  | n = 5 | out.add(5) ✓ | 1.✓ 2.✓ 3. +5 ✓   | (+5)   [wiped out]
  +------------------------------------------+
  | main  | inc(5, out) -> done              | op: [1,2,3,4,5]
  +------------------------------------------+
```

> **Interactive animation:** `q-print-1-to-n-boxes`

3. Factorial of a Number N! (Lens 1 — Call Stack Boxes)

```text
Given a non-negative integer n, return n! = n * (n - 1) * ... * 1 using recursion (with 0! = 1).
Example: n = 4 -> 4 * 3 * 2 * 1 = 24
```

#### 1. Recursive Call Stack Multiplication (3-Step Trace)

Split every frame into **3 numbered steps**: (1) check base case `n == 0` → return `1`, (2) pause and store `a = fact(n - 1)`, (3) resume on unwind and return `a * n`, wiping out each frame as it pops.

```python
# ==============================================================================
# STEP-BY-STEP APPROACH (Lens 1 — Call Stack Boxes, 3-Step Trace):
# ==============================================================================
# 1. Step 1 (Base Case): if `n == 0`, return 1 (since 0! = 1) and stop pushing.
# 2. Step 2 (Winding / Push): each frame pauses at `a = fact(n - 1)` and pushes
#    the next smaller frame onto the Call Stack:
#      main -> fact(4) -> fact(3) -> fact(2) -> fact(1) -> fact(0) [ret 1]
# 3. Step 3 (Unwinding / Pop & Wipe Out): each frame receives `a` from the
#    frame above it, computes `a * n`, returns the product, and is wiped out:
#      n=1: 1*1=1 -> n=2: 1*2=2 -> n=3: 2*3=6 -> n=4: 6*4=24
# ==============================================================================

def fact(n):
    # Step 1: Base case — 0! is 1, stop pushing stack boxes
    if n == 0:
        return 1

    # Step 2: Pause this frame and wait for fact(n - 1) -> stored in `a`
    a = fact(n - 1)

    # Step 3: Resume on unwind, multiply a * n, return result, and wipe out frame
    return a * n


print(fact(0))  # 1
print(fact(4))  # 24
print(fact(5))  # 120

# Time Complexity: O(N) - makes N + 1 calls with O(1) multiplication per frame.
# Space Complexity: O(N) - N + 1 call stack boxes live simultaneously at peak depth.
```

```javascript
/**
 * STEP-BY-STEP APPROACH (Lens 1 — Call Stack Boxes, 3-Step Trace):
 * ----------------------------------------------------------------
 * 1. Step 1 (Base Case): if `n === 0`, return 1 immediately (0! = 1).
 * 2. Step 2 (Winding / Push): pause at `const a = fact(n - 1)` and push:
 *    main -> fact(4) -> fact(3) -> fact(2) -> fact(1) -> fact(0) [ret 1].
 * 3. Step 3 (Unwinding / Pop): receive `a`, return `a * n`, wipe out frame:
 *    1*1=1 -> 1*2=2 -> 2*3=6 -> 6*4=24.
 */

function fact(n) {
    // Step 1: Base case — stop pushing stack boxes at n === 0
    if (n === 0) {
        return 1;
    }

    // Step 2: Pause this frame until fact(n - 1) returns into `a`
    const a = fact(n - 1);

    // Step 3: Resume on unwind, compute a * n, return, and wipe out frame
    return a * n;
}

console.log(fact(0)); // 1
console.log(fact(4)); // 24
console.log(fact(5)); // 120

// Time Complexity: O(N) - N + 1 calls with O(1) multiplication each.
// Space Complexity: O(N) - call stack holds N + 1 frames at peak depth.
```

#### 2. Iterative Loop Baseline (O(1) Space)

Multiply `result` from `1` up to `n` in a single loop — same `O(N)` time, but `O(1)` space with zero extra stack frames.

```python
# ==============================================================================
# STEP-BY-STEP APPROACH (Iterative Baseline):
# ==============================================================================
# 1. Start with `res = 1` (handles n = 0 and n = 1 automatically).
# 2. Multiply `res *= k` for k = 2..n in a single stack frame.
# ==============================================================================

def fact_iter(n):
    res = 1
    for k in range(2, n + 1):
        res *= k
    return res


print(fact_iter(4))  # 24
print(fact_iter(5))  # 120

# Time Complexity: O(N) - single loop of N - 1 multiplications.
# Space Complexity: O(1) - zero extra call stack frames.
```

```javascript
/**
 * STEP-BY-STEP APPROACH (Iterative Baseline):
 * -------------------------------------------
 * 1. Initialize `res = 1` (handles n = 0 and n = 1).
 * 2. Multiply `res *= k` from k = 2 to n in O(1) extra space.
 */

function factIter(n) {
    let res = 1;
    for (let k = 2; k <= n; k++) {
        res *= k;
    }
    return res;
}

console.log(factIter(4)); // 24
console.log(factIter(5)); // 120

// Time Complexity: O(N) - single loop of N - 1 multiplications.
// Space Complexity: O(1) - zero recursion stack frames.
```

```text
Complete Call Stack Diagram — fact(4) -> 24:
  | n = 0 | 1. ✓ -> Yes (return 1)          | -> (1)  [wiped out]
  +-----------------------------------------+
  | n = 1 | a = 1 | 1.✓ 2.✓ 3. 1*1 = 1      | -> (1)  [wiped out]
  +-----------------------------------------+
  | n = 2 | a = 1 | 1.✓ 2.✓ 3. 1*2 = 2      | -> (2)  [wiped out]
  +-----------------------------------------+
  | n = 3 | a = 2 | 1.✓ 2.✓ 3. 2*3 = 6      | -> (6)  [wiped out]
  +-----------------------------------------+
  | n = 4 | a = 6 | 1.✓ 2.✓ 3. 6*4 = 24     | -> (24) [wiped out]
  +-----------------------------------------+
  | main  | fact(4) -> 24                   | op: 24
  +-----------------------------------------+
```

> **Interactive animation:** `q-fact-n-boxes`

4. Climbing Stairs — Count Distinct Ways (Lens 2 — Recursion Tree)

```text
You are climbing a staircase with n steps. Each time you can climb 1 or 2 steps.
Return the number of distinct ways to reach the top.
Example: n = 5 -> 8 ways (n = 4 -> 5 ways)
```

#### 1. Pure Recursion Tree

Every step branches into two subproblems `ways(n - 1) + ways(n - 2)`. Drawing the Recursion Tree for `n = 5` immediately exposes repeated subtrees (`w(3)` computed 2×, `w(2)` computed 3×).

```python
# ==============================================================================
# STEP-BY-STEP APPROACH (Lens 2 — Pure Recursion Tree):
# ==============================================================================
# 1. State Meaning: `climb_pure(n)` = number of distinct ways to climb `n` stairs.
# 2. Base Cases:
#    - n = 0 -> 1 way (already at the top: take 0 steps)
#    - n = 1 -> 1 way (take a single 1-step)
# 3. Two-Way Branching Recurrence:
#    - Last jump was 1 step  -> `climb_pure(n - 1)` ways
#    - Last jump was 2 steps -> `climb_pure(n - 2)` ways
#    - Total = `climb_pure(n - 1) + climb_pure(n - 2)`
# 4. Why the Recursion Tree warns us: for n = 5, `w(3)` is solved 2 times and
#    `w(2)` is solved 3 times (15 total calls!), exploding exponentially to O(2^N).
# ==============================================================================

def climb_pure(n):
    # Base cases: 0 or 1 stair left -> exactly 1 way to finish
    if n <= 1:
        return 1

    # Two recursive branches: take 1 step OR take 2 steps
    return climb_pure(n - 1) + climb_pure(n - 2)


print(climb_pure(4))  # 5
print(climb_pure(5))  # 8

# Time Complexity: O(2^N) - binary recursion tree recomputes overlapping subproblems (15 calls for n=5).
# Space Complexity: O(N) - maximum recursion stack depth is N along the leftmost spine.
```

```javascript
/**
 * STEP-BY-STEP APPROACH (Lens 2 — Pure Recursion Tree):
 * -----------------------------------------------------
 * 1. Base Case: if `n <= 1`, return 1 (1 way to stand at step 0 or climb 1 step).
 * 2. Recurrence: from step `n`, branch into `climbPure(n - 1) + climbPure(n - 2)`.
 * 3. Tree Insight: at `n = 5`, `w(3)` runs 2x and `w(2)` runs 3x (15 total calls),
 *    visually proving why pure branching costs O(2^N) time.
 */

function climbPure(n) {
    // Base cases: 0 or 1 step remaining -> 1 way
    if (n <= 1) return 1;

    // Two branches: 1-step jump + 2-step jump
    return climbPure(n - 1) + climbPure(n - 2);
}

console.log(climbPure(4)); // 5
console.log(climbPure(5)); // 8

// Time Complexity: O(2^N) - unpruned binary recursion tree duplicates subtrees exponentially.
// Space Complexity: O(N) - call stack reaches depth N along the leftmost path.
```

#### 2. Memoized Recursion DAG

Caching each solved stair count in `memo[n]` collapses every duplicate subtree into an `O(1)` cache hit — turning the exponential tree into a linear `O(N)` DAG.

```python
# ==============================================================================
# STEP-BY-STEP APPROACH (Lens 2 — Memoized Recursion DAG):
# ==============================================================================
# 1. Keep a dictionary `memo` mapping `n -> ways(n)`.
# 2. Base Case: if `n <= 1`, return 1.
# 3. Cache Check: if `n in memo`, return `memo[n]` in O(1) — pruning the entire
#    duplicate subtree!
# 4. Compute & Store: `memo[n] = climb_memo(n - 1) + climb_memo(n - 2)` and return it.
# 5. For n = 5, total calls drop from 15 to 9 (and for n = 40, from 331 million to 79!).
# ==============================================================================

def climb_memo(n, memo=None):
    if memo is None:
        memo = {}

    # Base case: 0 or 1 step left -> 1 way
    if n <= 1:
        return 1

    # O(1) cache hit: reuse previously computed answer instead of re-expanding subtree
    if n in memo:
        return memo[n]

    # Solve once, cache in `memo[n]`, and return
    memo[n] = climb_memo(n - 1, memo) + climb_memo(n - 2, memo)
    return memo[n]


print(climb_memo(5))   # 8
print(climb_memo(10))  # 89

# Time Complexity: O(N) - each stair count 0..N is computed at most once; repeated calls hit memo in O(1).
# Space Complexity: O(N) - memo dictionary stores N entries plus O(N) recursion stack depth.
```

```javascript
/**
 * STEP-BY-STEP APPROACH (Lens 2 — Memoized Recursion DAG):
 * --------------------------------------------------------
 * 1. Store solved stair counts in `memo` so no subproblem is ever solved twice.
 * 2. Base Case: `n <= 1` returns 1.
 * 3. Cache Hit: if `n in memo`, return `memo[n]` in O(1) without recursing.
 * 4. Otherwise compute, store in `memo[n]`, and return.
 */

function climbMemo(n, memo = {}) {
    // Base case: 0 or 1 step remaining
    if (n <= 1) return 1;

    // Cache hit: prune duplicate subtree in O(1)
    if (n in memo) return memo[n];

    // Solve once and save in memo
    memo[n] = climbMemo(n - 1, memo) + climbMemo(n - 2, memo);
    return memo[n];
}

console.log(climbMemo(5));  // 8
console.log(climbMemo(10)); // 89

// Time Complexity: O(N) - each subproblem 0..N is computed once with O(1) cache lookups.
// Space Complexity: O(N) - memo object + O(N) call stack depth.
```

```text
Complete Recursion Tree — Climbing Stairs ways(5) -> 8 (duplicates marked [*]):
                  w(5)=8
                /        \
           w(4)=5        w(3)*=3
           /    \        /     \
       w(3)=3  w(2)*=2  w(2)*  w(1)=1
       /   \    /   \    /  \
    w(2)=2 w(1) w(1) w(0) w(1) w(0)
    /   \
  w(1)  w(0)
Total calls = 15 (8 duplicate calls) -> Memoize to cut to 9 calls O(N)!
```

> **Interactive animation:** `q-climb-stairs`

5. Nth Fibonacci Number (Lens 2 — Recursion Tree)

```text
Given a non-negative integer n, return the n-th Fibonacci number where F(0) = 0, F(1) = 1, and F(n) = F(n - 1) + F(n - 2).
Example: n = 5 -> 5 (sequence: 0, 1, 1, 2, 3, 5)
```

#### 1. Pure Recursion Tree

Direct translation of `F(n) = F(n - 1) + F(n - 2)`. For `n = 5`, the Recursion Tree spawns 15 calls with `F(3)` repeated 2× and `F(2)` repeated 3×.

```python
# ==============================================================================
# STEP-BY-STEP APPROACH (Lens 2 — Pure Fibonacci Recursion Tree):
# ==============================================================================
# 1. Base Cases: F(0) = 0 and F(1) = 1 (combined cleanly as `if n <= 1: return n`).
# 2. Two-Way Recurrence: every node spawns left child `fib_pure(n - 1)` and right
#    child `fib_pure(n - 2)`, then adds their return values.
# 3. Recursion Tree Diagnosis (n = 5):
#      fib(5) calls fib(4) + fib(3)
#      fib(4) ALSO calls fib(3) + fib(2) -> entire fib(3) subtree is recomputed!
# ==============================================================================

def fib_pure(n):
    # Base cases: F(0) = 0, F(1) = 1
    if n <= 1:
        return n

    # Binary branching: sum of previous two Fibonacci numbers
    return fib_pure(n - 1) + fib_pure(n - 2)


print(fib_pure(5))  # 5
print(fib_pure(7))  # 13

# Time Complexity: O(2^N) - unpruned binary tree recomputes overlapping subtrees exponentially (15 calls for n=5).
# Space Complexity: O(N) - recursion stack reaches depth N along the left spine.
```

```javascript
/**
 * STEP-BY-STEP APPROACH (Lens 2 — Pure Fibonacci Recursion Tree):
 * ---------------------------------------------------------------
 * 1. Base Cases: F(0) = 0, F(1) = 1 (`if (n <= 1) return n`).
 * 2. Recurrence: return `fibPure(n - 1) + fibPure(n - 2)`.
 * 3. Tree Diagnosis: at `n = 5`, `fib(3)` runs twice and `fib(2)` runs 3 times (15 calls).
 */

function fibPure(n) {
    // Base cases: F(0) = 0, F(1) = 1
    if (n <= 1) return n;

    // Two recursive branches
    return fibPure(n - 1) + fibPure(n - 2);
}

console.log(fibPure(5)); // 5
console.log(fibPure(7)); // 13

// Time Complexity: O(2^N) - binary recursion tree duplicates subproblems exponentially.
// Space Complexity: O(N) - max recursion stack depth is N.
```

#### 2. Memoized Recursion DAG

Storing every computed `F(k)` in `memo` cuts `fib(5)` from 15 calls down to 9 and scales effortlessly to `n = 50+`.

```python
# ==============================================================================
# STEP-BY-STEP APPROACH (Lens 2 — Memoized Fibonacci DAG):
# ==============================================================================
# 1. Base Cases: if `n <= 1`, return `n`.
# 2. Cache Hit: if `n in memo`, return `memo[n]` in O(1) — zero subtree expansion.
# 3. Compute Once: save `memo[n] = fib_memo(n - 1) + fib_memo(n - 2)` and return it.
# ==============================================================================

def fib_memo(n, memo=None):
    if memo is None:
        memo = {}

    # Base cases: F(0) = 0, F(1) = 1
    if n <= 1:
        return n

    # O(1) cache lookup prunes duplicate subtrees
    if n in memo:
        return memo[n]

    # Compute once, store in memo, and return
    memo[n] = fib_memo(n - 1, memo) + fib_memo(n - 2, memo)
    return memo[n]


print(fib_memo(5))   # 5
print(fib_memo(10))  # 55

# Time Complexity: O(N) - each state F(0)..F(N) is computed at most once.
# Space Complexity: O(N) - memo cache + O(N) recursion call stack.
```

```javascript
/**
 * STEP-BY-STEP APPROACH (Lens 2 — Memoized Fibonacci DAG):
 * --------------------------------------------------------
 * 1. Base Cases: F(0) = 0, F(1) = 1.
 * 2. Cache Check: if `n in memo`, return `memo[n]` in O(1).
 * 3. Compute once, cache in `memo[n]`, and return.
 */

function fibMemo(n, memo = {}) {
    if (n <= 1) return n;
    if (n in memo) return memo[n];

    memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
    return memo[n];
}

console.log(fibMemo(5));  // 5
console.log(fibMemo(10)); // 55

// Time Complexity: O(N) - computes each Fibonacci number 0..N once.
// Space Complexity: O(N) - memo dictionary + O(N) call stack depth.
```

```text
Complete Recursion Tree — Fibonacci F(5) -> 5 (duplicates marked [*]):
                  F(5)=5
                /        \
           F(4)=3        F(3)*=2
           /    \        /     \
       F(3)=2  F(2)*=1  F(2)*  F(1)=1
       /   \    /   \    /  \
    F(2)=1 F(1) F(1) F(0) F(1) F(0)
    /   \
  F(1)  F(0)
Total calls = 15 (8 duplicate calls) -> Memoize to cut to 9 calls O(N)!
```

> **Interactive animation:** `q-fib-recursion-tree`

6. Generate All Subsequences of a String (Lens 3 — Decision Tree)

```text
Given a string s, return all 2^N subsequences using the Input / Output decision tree.
Example: s = "abc" -> ["", "c", "b", "bc", "a", "ac", "ab", "abc"]
```

#### 1. Input / Output Decision Tree (Exclude vs Include)

Maintain two separate variables: `inp` (undecided characters) and `out` (subsequence built so far). At each step, branch into **exclude** vs **include** `inp[0]` until `inp == ""`.

```python
# ==============================================================================
# STEP-BY-STEP APPROACH (Lens 3 — Input / Output Decision Tree):
# ==============================================================================
# 1. State Variables:
#    - `inp`: remaining characters we still need to decide on (starts as `s`).
#    - `out`: subsequence built from earlier choices (starts as `""`).
# 2. Base Case (Leaf): when `len(inp) == 0`, every character has been decided;
#    record `out` into `result` and return.
# 3. Two Decision Branches for `inp[0]`:
#    - Branch 1 (Exclude): `solve(inp[1:], out)`           (drop inp[0], keep out)
#    - Branch 2 (Include): `solve(inp[1:], out + inp[0])`  (drop inp[0], append inp[0])
# 4. Because strings are immutable, neither branch mutates shared state -> no undo!
# 5. For s = "abc" (N = 3), the binary decision tree has 2^3 = 8 leaves.
# ==============================================================================

def all_subsequences(s):
    result = []

    def solve(inp, out):
        # Base case: no characters left in `inp` -> leaf reached!
        if len(inp) == 0:
            result.append(out)
            return

        # Branch 1 (Exclude): skip inp[0] and shrink `inp`
        solve(inp[1:], out)

        # Branch 2 (Include): take inp[0] into a fresh `out` string and shrink `inp`
        solve(inp[1:], out + inp[0])

    # Start at root with full string as `inp` and empty string as `out`
    solve(s, "")
    return result


print(all_subsequences("abc"))
# ['', 'c', 'b', 'bc', 'a', 'ac', 'ab', 'abc']

# Time Complexity: O(N * 2^N) - visits 2^(N + 1) - 1 decision nodes with O(N) string slicing/copying across 2^N leaves.
# Space Complexity: O(N^2) auxiliary (O(N * 2^N) total) - depth-N stack holding O(N) copied characters per frame plus 2^N output strings.
```

```javascript
/**
 * STEP-BY-STEP APPROACH (Lens 3 — Input / Output Decision Tree):
 * --------------------------------------------------------------
 * 1. State: `input` (undecided chars) and `output` (subsequence built so far).
 * 2. Base Case: when `input.length === 0`, push `output` to `result` and return.
 * 3. Decision Branches for `input[0]`:
 *    - Exclude: `solve(input.slice(1), output)`
 *    - Include: `solve(input.slice(1), output + input[0])`
 * 4. For "abc", the binary tree produces all 2^3 = 8 subsequences at its leaves.
 */

function allSubsequences(s) {
    const result = [];

    function solve(input, output) {
        // Base case: input is empty -> emit this leaf's subsequence
        if (input.length === 0) {
            result.push(output);
            return;
        }

        // Branch 1 (Exclude): drop input[0], keep output unchanged
        solve(input.slice(1), output);

        // Branch 2 (Include): drop input[0], append input[0] to a fresh string
        solve(input.slice(1), output + input[0]);
    }

    solve(s, "");
    return result;
}

console.log(allSubsequences("abc"));
// [ '', 'c', 'b', 'bc', 'a', 'ac', 'ab', 'abc' ]

// Time Complexity: O(N * 2^N) - 2^(N + 1) - 1 decision nodes with O(N) string slicing/concatenation across 2^N leaves.
// Space Complexity: O(N^2) auxiliary (O(N * 2^N) total) - depth-N call stack holding O(N) copied characters per frame plus 2^N output strings.
```

#### 2. Backtracking (Choose, Explore, Unchoose with Mutable path)

Instead of copying strings on every branch, maintain one shared mutable `path` list. Record `"".join(path)` on entry to every node, then loop `i` from `start` to `n - 1`: **Choose** (`path.append(s[i])`) → **Explore** (`dfs(i + 1)`) → **Unchoose** (`path.pop()`).

```python
# ==============================================================================
# STEP-BY-STEP APPROACH (Lens 3 — Backtracking: Choose, Explore, Unchoose):
# ==============================================================================
# 1. Maintain one shared mutable `path = []` and `res = []`.
# 2. On entering `dfs(start)`, snapshot `"".join(path)` into `res` immediately
#    (every node in the backtracking tree is a valid subsequence!).
# 3. For each index `i` from `start` to `len(s) - 1`:
#    - CHOOSE:   `path.append(s[i])`
#    - EXPLORE:  `dfs(i + 1)`
#    - UNCHOOSE: `path.pop()` (restore `path` cleanly for the next sibling)
# 4. Produces all 2^N subsequences without slicing `s` on every call!
# ==============================================================================

def subsequences_backtrack(s):
    res = []
    path = []

    def dfs(start):
        # Record snapshot at every node in the backtracking tree
        res.append("".join(path))

        for i in range(start, len(s)):
            # Step 1 (Choose): add s[i] to the shared path
            path.append(s[i])

            # Step 2 (Explore): recurse with remaining indices i + 1..n-1
            dfs(i + 1)

            # Step 3 (Unchoose / Backtrack): remove s[i] before next branch
            path.pop()

    dfs(0)
    return res


print(subsequences_backtrack("abc"))
# ['', 'a', 'ab', 'abc', 'ac', 'b', 'bc', 'c']

# Time Complexity: O(N * 2^N) - 2^N subsequences, O(N) to join each snapshot.
# Space Complexity: O(N) auxiliary stack + mutable `path` (excluding O(N * 2^N) output).
```

```javascript
/**
 * STEP-BY-STEP APPROACH (Lens 3 — Backtracking: Choose, Explore, Unchoose):
 * -------------------------------------------------------------------------
 * 1. Keep one shared mutable `path = []` and `res = []`.
 * 2. Snapshot `path.join("")` on entry to every node in the tree.
 * 3. Loop `i` from `start` to `s.length - 1`:
 *    - CHOOSE:   `path.push(s[i])`
 *    - EXPLORE:  `dfs(i + 1)`
 *    - UNCHOOSE: `path.pop()`
 */

function subsequencesBacktrack(s) {
    const res = [];
    const path = [];

    function dfs(start) {
        // Record snapshot at every node
        res.push(path.join(""));

        for (let i = start; i < s.length; i++) {
            // Step 1 (Choose): append s[i] to shared path
            path.push(s[i]);

            // Step 2 (Explore): recurse on indices i + 1..n-1
            dfs(i + 1);

            // Step 3 (Unchoose / Backtrack): restore path
            path.pop();
        }
    }

    dfs(0);
    return res;
}

console.log(subsequencesBacktrack("abc"));
// [ '', 'a', 'ab', 'abc', 'ac', 'b', 'bc', 'c' ]

// Time Complexity: O(N * 2^N) - 2^N subsequences, O(N) join per snapshot.
// Space Complexity: O(N) auxiliary stack + mutable `path` (excluding output).
```

```text
Backtracking Tree (Choose / Explore / Unchoose) for "abc" (8 Nodes):
                    "" (start=0)
           +a/pop  /     |     \ +c/pop
                  /   +b/pop    \
               "a"      "b"     "c"
        +b/pop / \ +c/pop | +c/pop
            "ab" "ac"   "bc"
      +c/pop |
           "abc"
Collected order: ["", "a", "ab", "abc", "ac", "b", "bc", "c"]
```

> **Interactive animation:** `q-subsequences-decision-tree`

7. Generate All Subsets of an Array (Lens 3 — Decision Tree)

```text
Given an array of distinct integers nums, return all 2^N subsets (the power set) using the Input / Output decision tree.
Example: nums = [1, 2, 3] -> [[], [3], [2], [2, 3], [1], [1, 3], [1, 2], [1, 2, 3]]
```

#### 1. Input / Output Decision Tree (Exclude vs Include)

Exact same Decision Tree pattern as Q5 applied to arrays: shrink `inp` via `inp[1:]` and branch between `out` (exclude) and `out + [inp[0]]` (include).

```python
# ==============================================================================
# STEP-BY-STEP APPROACH (Lens 3 — Array Subsets via Input / Output Tree):
# ==============================================================================
# 1. State Variables:
#    - `inp`: remaining numbers to decide on (starts as `nums`).
#    - `out`: subset built so far (starts as `[]`).
# 2. Base Case (Leaf): when `len(inp) == 0`, append `out` to `result` and return.
# 3. Two Decision Branches for `inp[0]`:
#    - Exclude: `solve(inp[1:], out)`
#    - Include: `solve(inp[1:], out + [inp[0]])` (creates a new list -> no pop()!)
# 4. For nums = [1, 2, 3], the binary decision tree emits all 2^3 = 8 subsets.
# ==============================================================================

def all_subsets(nums):
    result = []

    def solve(inp, out):
        # Base case: decided on every element -> leaf holds one complete subset
        if len(inp) == 0:
            result.append(out)
            return

        # Branch 1 (Exclude): skip inp[0]
        solve(inp[1:], out)

        # Branch 2 (Include): append inp[0] into a fresh list copy
        solve(inp[1:], out + [inp[0]])

    # Start at root with full array as `inp` and empty list as `out`
    solve(nums, [])
    return result


print(all_subsets([1, 2, 3]))
# [[], [3], [2], [2, 3], [1], [1, 3], [1, 2], [1, 2, 3]]

# Time Complexity: O(N * 2^N) - visits 2^(N + 1) - 1 nodes with O(N) list slicing/copying across 2^N subsets.
# Space Complexity: O(N^2) auxiliary (O(N * 2^N) total) - depth-N stack with O(N) copied elements per frame plus 2^N stored subsets.
```

```javascript
/**
 * STEP-BY-STEP APPROACH (Lens 3 — Array Subsets via Input / Output Tree):
 * -----------------------------------------------------------------------
 * 1. State: `input` (undecided numbers) and `output` (subset built so far).
 * 2. Base Case: when `input.length === 0`, push `output` to `result` and return.
 * 3. Decision Branches for `input[0]`:
 *    - Exclude: `solve(input.slice(1), output)`
 *    - Include: `solve(input.slice(1), [...output, input[0]])`
 * 4. For [1, 2, 3], generates all 2^3 = 8 subsets with zero push/pop backtracking.
 */

function allSubsets(nums) {
    const result = [];

    function solve(input, output) {
        // Base case: no undecided elements left -> record this subset
        if (input.length === 0) {
            result.push(output);
            return;
        }

        // Branch 1 (Exclude): skip input[0]
        solve(input.slice(1), output);

        // Branch 2 (Include): copy output with input[0] appended
        solve(input.slice(1), [...output, input[0]]);
    }

    solve(nums, []);
    return result;
}

console.log(allSubsets([1, 2, 3]));
// [ [], [ 3 ], [ 2 ], [ 2, 3 ], [ 1 ], [ 1, 3 ], [ 1, 2 ], [ 1, 2, 3 ] ]

// Time Complexity: O(N * 2^N) - 2^(N + 1) - 1 decision nodes with O(N) array slicing/spreading across 2^N leaves.
// Space Complexity: O(N^2) auxiliary (O(N * 2^N) total) - depth-N call stack holding O(N) copied elements per frame plus 2^N output arrays.
```

#### 2. Backtracking (Choose, Explore, Unchoose with Mutable path)

Same Backtracking template as Q6 applied to arrays: share one mutable `path` list, snapshot `path.copy()` at every node, then **Choose** (`path.append(nums[i])`) → **Explore** (`dfs(i + 1)`) → **Unchoose** (`path.pop()`).

```python
# ==============================================================================
# STEP-BY-STEP APPROACH (Lens 3 — Backtracking: Choose, Explore, Unchoose):
# ==============================================================================
# 1. Maintain one shared mutable `path = []` and `res = []`.
# 2. On entering `dfs(start)`, append a snapshot `path[:]` to `res`
#    (never append `path` directly, or later `pop()` calls will erase it!).
# 3. For each index `i` from `start` to `len(nums) - 1`:
#    - CHOOSE:   `path.append(nums[i])`
#    - EXPLORE:  `dfs(i + 1)`
#    - UNCHOOSE: `path.pop()`
# ==============================================================================

def subsets_backtrack(nums):
    res = []
    path = []

    def dfs(start):
        # Record a shallow copy of current `path` at every node
        res.append(path[:])

        for i in range(start, len(nums)):
            # Step 1 (Choose): include nums[i] in mutable path
            path.append(nums[i])

            # Step 2 (Explore): generate all subsets starting after index i
            dfs(i + 1)

            # Step 3 (Unchoose / Backtrack): pop nums[i] to try next choice
            path.pop()

    dfs(0)
    return res


print(subsets_backtrack([1, 2, 3]))
# [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]

# Time Complexity: O(N * 2^N) - 2^N subsets, O(N) to copy each snapshot.
# Space Complexity: O(N) auxiliary stack + mutable `path` (excluding O(N * 2^N) output).
```

```javascript
/**
 * STEP-BY-STEP APPROACH (Lens 3 — Backtracking: Choose, Explore, Unchoose):
 * -------------------------------------------------------------------------
 * 1. Keep one shared mutable `path = []` and `res = []`.
 * 2. Snapshot `[...path]` on entry to every node (copy before mutating!).
 * 3. Loop `i` from `start` to `nums.length - 1`:
 *    - CHOOSE:   `path.push(nums[i])`
 *    - EXPLORE:  `dfs(i + 1)`
 *    - UNCHOOSE: `path.pop()`
 */

function subsetsBacktrack(nums) {
    const res = [];
    const path = [];

    function dfs(start) {
        // Record a shallow copy of current `path`
        res.push([...path]);

        for (let i = start; i < nums.length; i++) {
            // Step 1 (Choose): add nums[i]
            path.push(nums[i]);

            // Step 2 (Explore): recurse on remaining indices
            dfs(i + 1);

            // Step 3 (Unchoose / Backtrack): undo choice
            path.pop();
        }
    }

    dfs(0);
    return res;
}

console.log(subsetsBacktrack([1, 2, 3]));
// [ [], [ 1 ], [ 1, 2 ], [ 1, 2, 3 ], [ 1, 3 ], [ 2 ], [ 2, 3 ], [ 3 ] ]

// Time Complexity: O(N * 2^N) - 2^N subsets, O(N) copy per snapshot.
// Space Complexity: O(N) auxiliary stack + mutable `path` (excluding output).
```

```text
Backtracking Tree (Choose / Explore / Unchoose) for [1, 2, 3] (8 Nodes):
                    [] (start=0)
           +1/pop  /     |     \ +3/pop
                  /   +2/pop    \
               [1]      [2]     [3]
        +2/pop / \ +3/pop | +3/pop
           [1,2] [1,3]  [2,3]
      +3/pop |
          [1,2,3]
Collected order: [[], [1], [1,2], [1,2,3], [1,3], [2], [2,3], [3]]
```

> **Interactive animation:** `q-subsets-decision-tree`

8. Find Maximum Element in an Array (Lens 4 — Box-Reduction / IBH)

```text
Given a non-empty array of integers arr, return the largest element using the Box-Reduction (IBH) lens.
Example: arr = [3, 9, 2, 7, 5] -> 9
```

#### 1. Box-Reduction Head + Suffix Maximum (IBH)

Peel off `arr[idx]` and shrink the remaining box to `arr[idx+1..]`. Trust the **Hypothesis** that the smaller box returns its maximum, then combine via `max(arr[idx], rest_max)`.

```python
# ==============================================================================
# STEP-BY-STEP APPROACH (Lens 4 — Box-Reduction / IBH):
# ==============================================================================
# 1. Base Case (B): when the box shrinks to 1 element (`idx == len(arr) - 1`),
#    that single element is trivially the maximum -> return `arr[idx]`.
# 2. Hypothesis (H): trust that `find_max(arr, idx + 1)` correctly returns the
#    maximum of the smaller suffix box `arr[idx + 1 ..]`.
# 3. Induction (I): combine the peeled head `arr[idx]` with `rest_max`:
#      return `max(arr[idx], rest_max)`.
# 4. Trace on [3, 9, 2, 7, 5]:
#      [5]->5 | max(7,5)=7 | max(2,7)=7 | max(9,7)=9 | max(3,9)=9.
# ==============================================================================

def find_max(arr, idx=0):
    # Base case (B): 1-element box -> return its only element
    if idx == len(arr) - 1:
        return arr[idx]

    # Hypothesis (H): trust recursive call on the smaller suffix box arr[idx+1..]
    rest_max = find_max(arr, idx + 1)

    # Induction (I): compare peeled head against smaller box's maximum
    return arr[idx] if arr[idx] > rest_max else rest_max


print(find_max([3, 9, 2, 7, 5]))  # 9
print(find_max([-5, -2, -8]))     # -2
print(find_max([42]))             # 42

# Time Complexity: O(N) - visits each index once with O(1) comparison per box.
# Space Complexity: O(N) - N stack frames (uses index pointer, zero array slicing).
```

```javascript
/**
 * STEP-BY-STEP APPROACH (Lens 4 — Box-Reduction / IBH):
 * -----------------------------------------------------
 * 1. Base Case (B): single-element box (`idx === arr.length - 1`) returns `arr[idx]`.
 * 2. Hypothesis (H): trust `findMax(arr, idx + 1)` returns the max of `arr[idx + 1..]`.
 * 3. Induction (I): return the larger of `arr[idx]` and `restMax`.
 * 4. Trace on [3, 9, 2, 7, 5]: 5 -> 7 -> 7 -> 9 -> 9.
 */

function findMax(arr, idx = 0) {
    // Base case (B): single-element box
    if (idx === arr.length - 1) return arr[idx];

    // Hypothesis (H): trust recursive call on the smaller suffix box
    const restMax = findMax(arr, idx + 1);

    // Induction (I): combine peeled head with smaller box's maximum
    return arr[idx] > restMax ? arr[idx] : restMax;
}

console.log(findMax([3, 9, 2, 7, 5])); // 9
console.log(findMax([-5, -2, -8]));    // -2
console.log(findMax([42]));            // 42

// Time Complexity: O(N) - one recursive call and O(1) comparison per element.
// Space Complexity: O(N) - N stack frames (no array slicing).
```

```text
Box-Reduction (IBH) Diagram — find_max([3, 9, 2, 7, 5]) -> 9:
  Big Box (N):  [  3  |  9, 2, 7, 5 (N - 1)  ]
                   |              |
             peel head     H: Hypothesis (trust!)
                   |              v
                   |    [ find_max([9,2,7,5]) -> 9 ]
                   +------+-------+
                          v  I: Induction (combine)
                    max(3, 9) = 9
  Base Case (B): 1-element box [5] -> returns 5!
```

> **Interactive animation:** `q-box-reduction-max`

9. Reverse a String Recursively (Lens 4 — Box-Reduction / IBH)

```text
Given a string s, return its reverse using the Box-Reduction (IBH) lens.
Example: s = "hello" -> "olleh"
```

#### 1. Box-Reduction Peel First Character (IBH)

Peel off `s[0]`, trust the **Hypothesis** that `reverse(s[1:])` reverses the smaller box `"ello" → "olle"`, then glue `s[0]` onto the back: `"olle" + "h" = "olleh"`.

```python
# ==============================================================================
# STEP-BY-STEP APPROACH (Lens 4 — Box-Reduction / IBH on Strings):
# ==============================================================================
# 1. Base Case (B): empty or 1-character string (`len(s) <= 1`) is already reversed.
# 2. Hypothesis (H): trust `reverse_str(s[1:])` returns the reverse of the
#    smaller box `s[1:]` (e.g., "ello" -> "olle").
# 3. Induction (I): place the peeled first character `s[0]` at the END:
#      `reverse_str("hello") = reverse_str("ello") + "h" = "olle" + "h" = "olleh"`.
# ==============================================================================

def reverse_str_ibh(s):
    # Base case (B): 0 or 1 character is already its own reverse
    if len(s) <= 1:
        return s

    # Hypothesis (H) + Induction (I): reverse smaller box s[1:], then append s[0]
    return reverse_str_ibh(s[1:]) + s[0]


print(reverse_str_ibh("hello"))      # olleh
print(reverse_str_ibh("recursion"))  # noisrucer

# Time Complexity: O(N^2) - slicing s[1:] and concatenating strings copies O(N) chars across N calls.
# Space Complexity: O(N^2) - N stack frames holding sliced substrings of total length N + (N-1) + ... + 1.
```

```javascript
/**
 * STEP-BY-STEP APPROACH (Lens 4 — Box-Reduction / IBH on Strings):
 * ----------------------------------------------------------------
 * 1. Base Case (B): string of length <= 1 is already reversed.
 * 2. Hypothesis (H): trust `reverseStrIBH(s.slice(1))` reverses the suffix box.
 * 3. Induction (I): append peeled `s[0]` to the end of the reversed suffix.
 */

function reverseStrIBH(s) {
    // Base case (B): 0 or 1 char
    if (s.length <= 1) return s;

    // Hypothesis (H) + Induction (I): reverse suffix box, then glue s[0] at the back
    return reverseStrIBH(s.slice(1)) + s[0];
}

console.log(reverseStrIBH("hello"));     // olleh
console.log(reverseStrIBH("recursion")); // noisrucer

// Time Complexity: O(N^2) - string slicing and concatenation cost O(N) per call across N calls.
// Space Complexity: O(N^2) - N stack frames each holding a sliced suffix copy.
```

#### 2. Index-Pointer Box-Reduction (No Slicing — O(N))

Same IBH Box-Reduction without string slicing: shrink the box using an index pointer `idx + 1` and collect characters into a mutable list on unwind, then `join()` once in `O(N)`.

```python
# ==============================================================================
# STEP-BY-STEP APPROACH (Lens 4 — Slicing-Free IBH in O(N)):
# ==============================================================================
# 1. Instead of slicing `s[1:]` (O(N^2)), represent the shrinking box by `idx`.
# 2. Base Case (B): when `idx == len(s)`, the box is empty -> return.
# 3. Hypothesis (H): `helper(idx + 1)` appends the reverse of `s[idx + 1 ..]` into `chars`.
# 4. Induction (I): append `s[idx]` AFTER the recursive call, then `"".join(chars)` once!
# ==============================================================================

def reverse_str_index(s):
    chars = []

    def helper(idx):
        # Base case (B): reached end of string (empty suffix box)
        if idx == len(s):
            return
        # Hypothesis (H): reverse smaller suffix box starting at idx + 1 first
        helper(idx + 1)
        # Induction (I): append peeled head s[idx] at the back on unwind
        chars.append(s[idx])

    helper(0)
    return "".join(chars)


print(reverse_str_index("hello"))      # olleh
print(reverse_str_index("recursion"))  # noisrucer

# Time Complexity: O(N) - visits each index once with O(1) list append and one O(N) join.
# Space Complexity: O(N) - N stack frames + O(N) output character buffer.
```

```javascript
/**
 * STEP-BY-STEP APPROACH (Lens 4 — Slicing-Free IBH in O(N)):
 * ----------------------------------------------------------
 * 1. Shrink the box using index `idx + 1` (zero string slicing!).
 * 2. Base Case (B): `idx === s.length` returns immediately.
 * 3. Hypothesis + Induction: recurse on `idx + 1` first, then push `s[idx]` on unwind.
 * 4. Join once at the end in O(N).
 */

function reverseStrIndex(s) {
    const chars = [];

    function helper(idx) {
        // Base case (B): empty suffix box
        if (idx === s.length) return;
        // Hypothesis (H): reverse smaller suffix box first
        helper(idx + 1);
        // Induction (I): append peeled head s[idx] on unwind
        chars.push(s[idx]);
    }

    helper(0);
    return chars.join("");
}

console.log(reverseStrIndex("hello"));     // olleh
console.log(reverseStrIndex("recursion")); // noisrucer

// Time Complexity: O(N) - O(1) push per index + one O(N) join at the end.
// Space Complexity: O(N) - N call stack frames + O(N) character array.
```

```text
Box-Reduction (IBH) Diagram — reverse("hello") -> "olleh":
  Big Box (N):  [ "h" |  "ello" (N - 1)  ]
                   |            |
             peel head   H: Hypothesis (trust!)
                   |            v
                   |    [ reverse("ello") -> "olle" ]
                   +------+-----+
                          v  I: Induction (combine)
                   "olle" + "h" = "olleh"
  Base Case (B): 1-char box "o" -> returns "o"!
```

> **Interactive animation:** `q-box-reduction-reverse`

---

<a id="3-the-call-stack-and-stack-frames"></a>

## 3. The Call Stack & Stack Frames

### Theory

- **Order** `LIFO (Last In, First Out)` <!-- great -->
- **Memory** `O(max_depth) stack frames` <!-- ok -->
- **Failure Mode** `Stack Overflow` <!-- bad -->

In Topic 2 you sketched paused calls as **Call Stack Boxes (Lens 1)** — here we look inside what the runtime actually stores in each box. Every time a function is called — recursive or not — the runtime pushes a **stack frame** onto the **call stack**. A stack frame is a private scratchpad holding that specific call's parameters, local variables, and the exact instruction address to resume once any inner call finishes.

1. **Two Distinct Phases:** Execution has a **Winding (Descent) phase** where frames are pushed onto the stack until a base case triggers, and an **Unwinding (Ascent) phase** where each frame receives its child's return value, finishes its remaining lines, and pops off the stack.
2. **Private Local Variables:** Each frame owns its own copy of local variables. Changing `n` in `f(2)` never alters `n` in its paused caller `f(3)`.
3. **Paused Execution Point:** When `f(3)` calls `f(2)` on line 4, `f(3)` freezes right at line 4. It does not disappear; it waits patiently until `f(2)` returns.
4. **Why Stack Overflow Happens:** The call stack has a fixed maximum size (around 1,000 frames by default in Python; ~10,000–15,000 frames in V8/Node depending on frame size). Infinite or overly deep recursion exhausts this limit and throws `RecursionError` (Python) or `RangeError: Maximum call stack size exceeded` (JavaScript).

#### Anatomy of Stack Frames During `fact(3)`

```text
Winding (Pushing frames)           Unwinding (Returning & popping)
+------------------------+         +------------------------+
| fact(1): ret 1         |  --->   returns 1 (popped)
+------------------------+         +------------------------+
| fact(2): 2 * [waiting] |  --->   2 * 1 = 2 (popped)
+------------------------+         +------------------------+
| fact(3): 3 * [waiting] |  --->   3 * 2 = 6 (popped)
+------------------------+         +------------------------+
```

> **Analogy** 🎬
>
> **Picture it — A stack of sticky notes on your desk**
>
> You are working on task #3, realize you need task #2 first, write task #3's paused status on a sticky note, and place task #2's note directly on top. You only ever work on the **top** note. When the top note finishes, you peel it off, hand its answer to the note underneath, and resume where you left off.

> **Interactive animation:** `rec-call-stack`

```python
# Trace both winding (push) and unwinding (pop) phases explicitly
def trace_stack(n):
    print(f"PUSH  frame n={n}")
    if n == 1:
        print(f"BASE  frame n=1 -> returns 1")
        return 1
    sub = trace_stack(n - 1)
    ans = n + sub
    print(f"POP   frame n={n} -> received {sub}, returns {ans}")
    return ans


print("Result:", trace_stack(3))
# PUSH  frame n=3
# PUSH  frame n=2
# PUSH  frame n=1
# BASE  frame n=1 -> returns 1
# POP   frame n=2 -> received 1, returns 3
# POP   frame n=3 -> received 3, returns 6
# Result: 6
```

```javascript
// Trace both winding (push) and unwinding (pop) phases explicitly
function traceStack(n) {
    console.log(`PUSH  frame n=${n}`);
    if (n === 1) {
        console.log("BASE  frame n=1 -> returns 1");
        return 1;
    }
    const sub = traceStack(n - 1);
    const ans = n + sub;
    console.log(`POP   frame n=${n} -> received ${sub}, returns ${ans}`);
    return ans;
}

console.log("Result:", traceStack(3));
// PUSH  frame n=3
// PUSH  frame n=2
// PUSH  frame n=1
// BASE  frame n=1 -> returns 1
// POP   frame n=2 -> received 1, returns 3
// POP   frame n=3 -> received 3, returns 6
// Result: 6
```

- **Strength — Automatic state bookmarking.** The call stack remembers every paused variable and return address for you automatically.
- **Weakness — Fixed depth ceiling.** Deep linear chains (like `N = 100,000` on a skewed linked list) will overflow the call stack even though the algorithm is `O(N)` time.

> **Warning**
>
> A common misconception is that recursion is slow because "functions call themselves". In reality, stack overflow happens because **paused frames stay alive in memory** until the deepest call returns.

### Questions

1. Predict Exact Execution Order Around a Recursive Call

```text
Given countdown_and_up(n), trace what lines execute before vs after the recursive call for n = 3.
Example: n = 3 -> ["down:3", "down:2", "down:1", "base:0", "up:1", "up:2", "up:3"]
```

#### 1. Recording Winding and Unwinding Phases

Appends before the recursive call (winding order) and after the recursive call (unwinding order) into a shared log list.

```python
# Approach: Pre-Call and Post-Call Instrumentation
# Goal: Observe LIFO call-stack symmetry by logging before and after recursion.
def countdown_and_up(n, log=None):
    if log is None:
        log = []
    if n == 0:
        log.append("base:0")
        return log
    # Runs during winding (frame push)
    log.append(f"down:{n}")
    countdown_and_up(n - 1, log)
    # Runs during unwinding (frame pop, in exact reverse order)
    log.append(f"up:{n}")
    return log


print(countdown_and_up(3))
# ['down:3', 'down:2', 'down:1', 'base:0', 'up:1', 'up:2', 'up:3']

# Time Complexity: O(N) - visits each frame from N down to 0 once.
# Space Complexity: O(N) - N + 1 stack frames plus O(N) output list.
```

```javascript
// Approach: Pre-Call and Post-Call Instrumentation
function countdownAndUp(n, log = []) {
    if (n === 0) {
        log.push("base:0");
        return log;
    }
    log.push(`down:${n}`);
    countdownAndUp(n - 1, log);
    log.push(`up:${n}`);
    return log;
}

console.log(countdownAndUp(3));
// [ 'down:3', 'down:2', 'down:1', 'base:0', 'up:1', 'up:2', 'up:3' ]

// Time Complexity: O(N) - linear number of frames.
// Space Complexity: O(N) - call stack depth N + 1.
```

> **Interactive animation:** `q-call-order-mirror`

2. Sum the First n Elements of an Array (Tracing Paused Stack Frames)

```text
Given an array arr and an integer n (0 <= n <= len(arr)), return the sum of the first n elements.
Example: arr = [4, 2, 7, 1], n = 4 -> 14; n = 0 -> 0
```

#### 1. Winding Down and Summing on Unwind

Each call pauses at `sub = sum_first_n(arr, n - 1)` while remembering its own local `n`. Once `n == 0` returns `0`, every frame resumes and adds `arr[n - 1]` as the stack unwinds.

```python
# Approach: Linear Prefix Sum via Call Stack Unwinding
# Goal: Observe each paused frame holding its own n until the child returns.
def sum_first_n(arr, n):
    # Base case: sum of 0 elements is 0
    if n == 0:
        return 0
    # Winding: pause this frame while computing the first (n - 1) elements
    sub = sum_first_n(arr, n - 1)
    # Unwinding: resume with our private n and add arr[n - 1]
    return sub + arr[n - 1]


print(sum_first_n([4, 2, 7, 1], 4))  # 14
print(sum_first_n([4, 2, 7, 1], 0))  # 0

# Time Complexity: O(N) - pushes and pops N + 1 frames.
# Space Complexity: O(N) - call stack reaches depth N + 1.
```

```javascript
// Approach: Linear Prefix Sum via Call Stack Unwinding
function sumFirstN(arr, n) {
    if (n === 0) return 0;
    const sub = sumFirstN(arr, n - 1);
    return sub + arr[n - 1];
}

console.log(sumFirstN([4, 2, 7, 1], 4));  // 14
console.log(sumFirstN([4, 2, 7, 1], 0));  // 0

// Time Complexity: O(N) - visits each prefix length once.
// Space Complexity: O(N) - stack depth N + 1.
```

> **Interactive animation:** `q-sum-first-n-stack`

3. Verify Private Local Variable Isolation Across Stacked Frames

```text
Demonstrate that reassigning a local variable `x` inside a child frame does NOT overwrite
`x` inside its paused parent frame when control returns upward.
Example: isolate_trace(3) -> ["enter:3", "enter:2", "enter:1", "exit:1", "exit:2", "exit:3"]
```

#### 1. Per-Frame Local Copy Proof

Mutates a local variable `local_tag` inside every call and logs it before and after recursing, proving each stack frame preserves its own private bindings.

```python
# Approach: Per-Frame Local Variable Isolation Demo
# Goal: Confirm paused parent frames retain their own local values after child calls return.
def isolate_trace(n, log=None):
    if log is None:
        log = []
    local_val = n * 10  # Private to THIS stack frame only
    log.append(f"enter:{local_val}")
    if n > 1:
        isolate_trace(n - 1, log)
    # local_val here is STILL n * 10 — completely untouched by deeper frames!
    log.append(f"exit:{local_val}")
    return log


print(isolate_trace(3))
# ['enter:30', 'enter:20', 'enter:10', 'exit:10', 'exit:20', 'exit:30']

# Time Complexity: O(N) - N frames pushed and popped.
# Space Complexity: O(N) - N private frame bindings alive at peak depth.
```

```javascript
// Approach: Per-Frame Local Variable Isolation Demo
function isolateTrace(n, log = []) {
    const localVal = n * 10;
    log.push(`enter:${localVal}`);
    if (n > 1) isolateTrace(n - 1, log);
    log.push(`exit:${localVal}`);
    return log;
}

console.log(isolateTrace(3));
// [ 'enter:30', 'enter:20', 'enter:10', 'exit:10', 'exit:20', 'exit:30' ]

// Time Complexity: O(N) - visits N frames.
// Space Complexity: O(N) - N private lexical scopes on the call stack.
```

> **Interactive animation:** `q-frame-isolation`

4. Build a Star Triangle Pattern (Pre-Call vs Post-Call Stack Order)

```text
Given a positive integer n, collect n rows of stars representing a growing triangle
(["*", "**", "***"]) vs a shrinking triangle (["***", "**", "*"]) by changing ONLY whether
the append runs before or after the recursive call.
```

#### 1. Growing Triangle — Work After Recursive Call (Unwinding)

Recurses down to `n == 0` first, then appends `"*" * n` as frames pop in LIFO order (`1, 2, ..., n`).

```python
# Approach: Post-Call Work (Unwinding Order)
# Goal: Emit rows 1..n by appending after the recursive call returns.
def growing_triangle(n, rows=None):
    if rows is None:
        rows = []
    if n == 0:
        return rows
    growing_triangle(n - 1, rows)
    rows.append("*" * n)  # Runs on unwind: 1, 2, ..., n
    return rows


print(growing_triangle(3))  # ['*', '**', '***']

# Time Complexity: O(N^2) - total stars created across N rows is N*(N+1)/2.
# Space Complexity: O(N) - call stack depth is N + 1 (excluding output).
```

```javascript
// Approach: Post-Call Work (Unwinding Order)
function growingTriangle(n, rows = []) {
    if (n === 0) return rows;
    growingTriangle(n - 1, rows);
    rows.push("*".repeat(n));
    return rows;
}

console.log(growingTriangle(3));  // [ '*', '**', '***' ]

// Time Complexity: O(N^2) - total stars built across N rows.
// Space Complexity: O(N) - call stack depth N + 1.
```

#### 2. Shrinking Triangle — Work Before Recursive Call (Winding)

Moves the single `append` line *above* the recursive call so rows are emitted immediately during winding (`n, n - 1, ..., 1`).

```python
# Approach: Pre-Call Work (Winding Order)
# Goal: Emit rows n..1 by appending before the recursive call.
def shrinking_triangle(n, rows=None):
    if rows is None:
        rows = []
    if n == 0:
        return rows
    rows.append("*" * n)  # Runs on wind: n, n - 1, ..., 1
    shrinking_triangle(n - 1, rows)
    return rows


print(shrinking_triangle(3))  # ['***', '**', '*']

# Time Complexity: O(N^2) - total stars created across N rows is N*(N+1)/2.
# Space Complexity: O(N) - call stack depth is N + 1 (excluding output).
```

```javascript
// Approach: Pre-Call Work (Winding Order)
function shrinkingTriangle(n, rows = []) {
    if (n === 0) return rows;
    rows.push("*".repeat(n));
    shrinkingTriangle(n - 1, rows);
    return rows;
}

console.log(shrinkingTriangle(3));  // [ '***', '**', '*' ]

// Time Complexity: O(N^2) - total stars built across N rows.
// Space Complexity: O(N) - call stack depth N + 1.
```

> **Interactive animation:** `q-star-triangle-stack`
---

<a id="4-the-leap-of-faith-mental-model"></a>

## 4. The Leap of Faith Mental Model

### Theory

- **Core Rule** `Trust the smaller call` <!-- great -->
- **Anti-Pattern** `Unrolling every nested call` <!-- bad -->
- **Math Twin** `Strong Induction` <!-- good -->
- **Design Scope** `1 Layer Only` <!-- great -->

The #1 reason beginners get stuck on recursion is trying to mentally simulate 10 levels of nested stack frames inside their head. Human working memory holds only 4–7 items at once, so tracing a branching recursion tree collapses immediately. Professionals do the exact opposite: they use the **Recursive Leap of Faith** — write an airtight **contract** for what the function returns, treat any strictly smaller recursive call as an already-working **black box**, and spend 100% of their brainpower on **only the current layer**.

1. **Pillar 1 — State an Airtight Function Contract (Input → Output Promise):** Write one crisp sentence defining what `solve(input)` promises to return (and its exact base convention), before touching any code.
2. **Pillar 2 — Treat Smaller Calls as a Trusted Black Box (The Hypothesis):** Pretend a senior teammate already implemented `solve(smaller)` and it is 100% bug-free for every input strictly smaller than yours — **never peek inside**.
3. **Pillar 3 — Bridge ONLY the Current Layer (The Inductive Step):** Using only the current element(s) and the trusted answer(s) returned by `solve(smaller)`, assemble the answer for `input`.
4. **Pillar 4 — Anchor the Base Case & Strict Shrinkage (Why Induction Holds):** Verify that the smallest input returns directly without recursing, and that every recursive call strictly shrinks the problem size toward that base case.

#### Pillar 1 Deep Dive — State an Airtight Function Contract (Input → Output Promise)

Every Leap of Faith stands or falls on how precisely you define your function's promise. A vague contract creates off-by-one bugs; an airtight contract practically writes the code for you.

1. **Name the exact inputs and return value in one sentence:** Say *"returns the number of nodes on the longest root-to-leaf path from `node`"*, NOT *"finds tree height"* (which leaves empty-tree = `0` vs `-1` ambiguous!).
2. **Lock down edge-case conventions upfront:** Explicitly state what happens for empty inputs (`None`, `[]`, `""`, `n == 0`) — for example, *"empty tree has height `0`"* vs *"empty tree has height `-1` (edge count)"*.
3. **Decide Pure Return vs In-Place Mutation:** Clarify whether `solve(x)` returns a **new value** (like `reverse(s)` returning `"tac"`) or mutates a shared container / pointer structure in place (like `reverse_list(head)` rewiring `.next` pointers and returning the new head).
4. **Keep the contract identical at every level:** Your function cannot promise one meaning at the root call and a slightly different meaning on recursive calls — if you need extra tracking state (like `min_val, max_val` or `index`), define a clean helper function with its own airtight contract!

```text
Vague vs Airtight Contracts — Spot the Difference:

  VAGUE CONTRACT (causes bugs!)             AIRTIGHT CONTRACT (writes code for you!)
  ---------------------------------------   ------------------------------------------------------
  "height(node) finds the height"           "height(node) returns node-count on longest path from
   -> Empty node: 0 or -1?                   node to a leaf; height(None) = 0."
   -> Leaf node: 0 or 1?                     -> Immediately forces: Leaf = 1 + max(0, 0) = 1!

  "reverse(head) reverses the list"         "reverse(head) reverses head..tail in place and
   -> What does it return?                   returns the NEW head pointer (original tail), while
   -> What is head.next afterward?           leaving head as the new tail with head.next = None."
```

> **Interactive animation:** `rec-lof-contract`

#### Pillar 2 Deep Dive — Treat Smaller Calls as a Trusted Black Box (The Hypothesis)

Once your contract is written, put an **opaque wall** around every recursive call. Your job during design is NOT to act like a CPU simulator — your job is to act like an architect calling a verified library function.

1. **Why unrolling fails (`O(2^N)` vs `O(1)` brain load):** If you trace `hanoi(4)` -> `hanoi(3)` -> `hanoi(2)` -> `hanoi(1)`, your head fills with 15 frames and you lose track of which peg is `src` vs `aux`. Treating `hanoi(n - 1)` as one opaque black box collapses all `2^N - 1` moves into **one trusted step**.
2. **Draw a literal sealed box on paper:** Label the box with the smaller call (`merge_sort([8, 3])`) and write its promised output underneath (`[3, 8]`) without ever asking *how* the box sorted it.
3. **The Only Entrance Ticket — Strictly Smaller Input:** You are legally allowed to trust the black box **ONLY** if the argument you pass into it is strictly closer to the base case (`n - 1`, `n // 2`, `head.next`, `node.left`). Passing the same size (`f(n)`) is circular reasoning and causes infinite recursion!
4. **Separate DESIGN time from DEBUG time:** Use **Black-Box Trust** while *writing* the code; switch to **Call Stack Boxes (Lens 1)** on `N = 2` or `N = 3` *only* if a test fails and you need to debug.

```text
Unrolling Trap vs Black-Box Trust on merge_sort([8, 3, 5, 1]):

  UNROLLING TRAP (Brain Overload!)          BLACK-BOX TRUST (1-Level Clarity!)
  merge_sort([8, 3, 5, 1])                  Input: [8, 3, 5, 1]
   |- merge_sort([8, 3])                      |--> [ BLACK BOX: merge_sort([8, 3]) ] ==> [3, 8]
   |   |- merge_sort([8]) -> [8]              |--> [ BLACK BOX: merge_sort([5, 1]) ] ==> [1, 5]
   |   |- merge_sort([3]) -> [3]              |
   |   `- merge([8],[3]) -> [3,8]             +--> Your ONLY job: merge([3, 8], [1, 5])
   |- merge_sort([5, 1])                                       ==> [1, 3, 5, 8]!
   |   |- ... (cognitive overflow!)
```

> **Interactive animation:** `rec-lof-blackbox`

#### Pillar 3 Deep Dive — Bridge ONLY the Current Layer (The Inductive Step)

With the trusted black-box output(s) sitting right in front of you, write the tiny glue code that connects the current layer to those answers. Almost every recursion problem uses one of **three classic bridge shapes**:

1. **Shape A — Peel-1 & Combine (Linear Structures):** Peel off `arr[0]` or `head`, trust `solve(rest)`, and attach the peeled item before or after the returned answer (e.g., `sum(arr) = arr[0] + sum(arr[1:])`, `rev(s) = rev(s[1:]) + s[0]`).
2. **Shape B — Fan-Out & Aggregate (Trees & Divide-and-Conquer):** Trust both sub-calls `left_ans = solve(node.left)` and `right_ans = solve(node.right)`, then aggregate them with the current node (`1 + max(left_ans, right_ans)` for height; `merge(left_sorted, right_sorted)` for Merge Sort).
3. **Shape C — Multi-Step Delegation (Tower of Hanoi & Complex Rewiring):** Delegate a smaller sub-goal to clear the way, perform **your single manual action**, then delegate a second smaller sub-goal to finish the job (we solve Tower of Hanoi and multi-contract stack puzzles in full in Topic 15).
4. **Never micromanage what the child already returned:** If `reverse_list(head.next)` already reversed `2 -> 3 -> 4` into `4 -> 3 -> 2` (with `head.next` pointing to `2`), your ONLY job is two lines: `head.next.next = head` and `head.next = None`!

```text
Applying the 1-Layer Bridge to Two Classic Problems:

  1. Tower of Hanoi: hanoi(n, src, aux, dst)
     Step A (Trust):  hanoi(n - 1, src, dst, aux)  -> moves top (n - 1) disks safely onto aux
     Step B (Manual): Move single Disk n directly  -> src -> dst
     Step C (Trust):  hanoi(n - 1, aux, src, dst)  -> moves (n - 1) disks from aux onto Disk n
     Base Case: n == 0 -> do nothing! (You NEVER trace how n - 1 disks move!)

  2. Binary Tree Height: tree_height(node)
     Step A (Trust):  left_h  = tree_height(node.left)   -> exact height of left subtree
     Step B (Trust):  right_h = tree_height(node.right)  -> exact height of right subtree
     Step C (Bridge): return 1 + max(left_h, right_h)    -> add current node (+1)
     Base Case: node is None -> return 0!
```

> **Interactive animation:** `rec-lof-bridge`

#### Pillar 4 Deep Dive — Anchor the Base Case & Prove Strong Induction

New learners often worry: *"Isn't assuming my own function works cheating — like circular logic?"* It is **NOT** circular — it is **Strong Mathematical Induction** running on a computer!

1. **Domino 0 (The Base Case):** You prove by direct inspection that the smallest input (`n = 0` or `node is None`) returns the exact right answer **without making any recursive call**. Domino 0 definitely falls.
2. **The Domino Rule (Your Inductive Bridge):** Your 1-layer bridge proves: *"IF the function is right for every size `< k`, THEN it is guaranteed right for size `k`."*
3. **Why it is NOT circular:** Size `k` only depends on strictly smaller sizes (`k - 1`, `k // 2`, children of smaller height). Because natural numbers cannot decrease forever (the **Well-Ordering Principle**), every chain of dependencies MUST hit Domino 0 in finitely many steps!
4. **The Chain Reaction:** Since Domino 0 is proven true -> Domino 1 is forced true -> Domino 2 is forced true -> ... -> Domino 10,000 is mathematically guaranteed true without ever tracing it!

```text
Strong Induction Domino Chain (Why the Leap of Faith Is Mathematically Airtight):

  [ n = 0 ] ===> [ n = 1 ] ===> [ n = 2 ] ===> [ n = 3 ] ===> ... ===> [ n = N ]
   BASE CASE      calls n=0      calls n=1      calls n=2               calls n=N-1
   (Direct        (n=0 is        (n=1 is        (n=2 is                 (proven true
    truth!)        proven!)       proven!)       proven!)                by chain!)

  Two guarantees required:
    1. Base Case is directly true (Domino 0 falls).
    2. Every call strictly shrinks size AND bridges smaller -> current (Domino k-1 knocks k).
```

> **Interactive animation:** `rec-lof-induction`

#### The Leap of Faith Design vs Debug Loop

Know exactly when to **trust the black box** and when to **open the hood**:

```mermaid
flowchart TD
    S["Start Recursion Problem"] --> C["Pillar 1: Write Airtight<br/>1-Sentence Contract"]:::hl
    C --> B["Pillar 2 & 3: Trust f(smaller)<br/>& Write 1-Layer Bridge"]:::good
    B --> A["Pillar 4: Anchor Base Case<br/>& Check Strict Shrinkage"]:::good
    A --> T{"Run on N=0, N=1,<br/>and N=3 — Passes?"}
    T -->|Yes| D["Done! Induction Guarantees<br/>Correctness for All N"]:::good
    T -->|No| X["Switch to Debug Mode:<br/>Trace N=2 with Call Stack Boxes"]:::bad
    X --> F["Find Which Pillar Broke<br/>(Contract / Bridge / Base)"]:::hl
    F --> B
```

```text
All 4 Pillars Side-by-Side Across 3 Classic Problems:
1. Tower of Hanoi            2. Binary Tree Height         3. Reverse Linked List
   Contract: Move n disks       Contract: Longest node-       Contract: Reverse list,
    src->dst using aux.          count from node (None->0).    return new head pointer.
   Black Box: hanoi(n-1)        Black Box: h(left), h(right)  Black Box: rev(head.next)
   1-Layer Bridge:              1-Layer Bridge:               1-Layer Bridge:
    move(n-1)->aux, Disk n,      return 1 + max(L, R)          head.next.next = head
    move(n-1)->dst                                             head.next = None
   Base: n == 0 -> return       Base: node is None -> 0       Base: !head or !head.next
```

#### 4 Ways People Accidentally Break the Leap of Faith

1. **Shifting the Contract Mid-Function:** Returning an `int` in the base case (`0`) but forgetting a `return` statement in the recursive branch (returning `None`) breaks the contract for the caller waiting above.
2. **Violating Strict Shrinkage (Circular Faith):** Calling `solve(n)` or `solve(mid, right)` where `mid == left` passes the *same* problem size into the black box — Domino `k` now depends on Domino `k`, causing `RecursionError`.
3. **Corrupting Input Before Delegating:** Mutating a linked-list pointer (`head.next = prev`) or array before calling `solve(head.next)` destroys the smaller subproblem before the black box even sees it!
4. **Micromanaging Two Levels Down:** Writing special cases like `if node.left and node.left.left:` instead of trusting `solve(node.left)` duplicates logic, explodes edge cases, and defeats the entire mental model.

> **Analogy** 🎬
>
> **Picture it — Delegating to an expert assistant**
>
> Imagine you are a manager asked to sort 100 invoices. Instead of sorting all 100 yourself, you hand 50 to Assistant A and 50 to Assistant B, trust that each hands back a perfectly sorted pile, and spend your only energy merging two sorted piles. You never peek over their shoulders to watch how they hired their own assistants.

> **Interactive animation:** `rec-leap-of-faith`

```python
# Example 1: Tower of Hanoi solved purely via the Leap of Faith
def hanoi(n, src, aux, dst, moves=None):
    if moves is None:
        moves = []
    # Pillar 4 (Base case): 0 disks require 0 moves
    if n == 0:
        return moves
    # Pillar 2 (Trust): move top n - 1 disks to auxiliary peg
    hanoi(n - 1, src, dst, aux, moves)
    # Pillar 3 (Bridge): move the single largest disk directly to destination
    moves.append(f"Disk {n}: {src} -> {dst}")
    # Pillar 2 (Trust): move n - 1 disks from auxiliary peg onto Disk n
    hanoi(n - 1, aux, src, dst, moves)
    return moves


# Example 2: Binary Tree Height via the Leap of Faith (no unrolling!)
# Pillar 1 (Contract): returns longest root-to-leaf node count; None -> 0.
class Node:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right


def tree_height(node):
    if node is None:
        return 0
    left_h = tree_height(node.left)    # Trust black box on left subtree
    right_h = tree_height(node.right)  # Trust black box on right subtree
    return 1 + max(left_h, right_h)    # Bridge ONLY the current root


print("Hanoi(3) moves:", len(hanoi(3, "A", "B", "C")))  # Hanoi(3) moves: 7
for step in hanoi(3, "A", "B", "C"):
    print(step)
# Disk 1: A -> C
# Disk 2: A -> B
# Disk 1: C -> B
# Disk 3: A -> C
# Disk 1: B -> A
# Disk 2: B -> C
# Disk 1: A -> C

root = Node(10, Node(5, Node(2)), Node(20))
print("Tree height:", tree_height(root))  # Tree height: 3
```

```javascript
// Example 1: Tower of Hanoi solved purely via the Leap of Faith
function hanoi(n, src, aux, dst, moves = []) {
    // Pillar 4 (Base case): 0 disks require 0 moves
    if (n === 0) return moves;
    // Pillar 2 (Trust): move top n - 1 disks to auxiliary peg
    hanoi(n - 1, src, dst, aux, moves);
    // Pillar 3 (Bridge): move the single largest disk directly to destination
    moves.push(`Disk ${n}: ${src} -> ${dst}`);
    // Pillar 2 (Trust): move n - 1 disks from auxiliary peg onto Disk n
    hanoi(n - 1, aux, src, dst, moves);
    return moves;
}

// Example 2: Binary Tree Height via the Leap of Faith (no unrolling!)
// Pillar 1 (Contract): returns longest root-to-leaf node count; null -> 0.
class Node {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function treeHeight(node) {
    if (node === null) return 0;
    const leftH = treeHeight(node.left);   // Trust black box on left subtree
    const rightH = treeHeight(node.right); // Trust black box on right subtree
    return 1 + Math.max(leftH, rightH);    // Bridge ONLY the current root
}

console.log("Hanoi(3) moves:", hanoi(3, "A", "B", "C").length);  // Hanoi(3) moves: 7
for (const step of hanoi(3, "A", "B", "C")) {
    console.log(step);
}
// Disk 1: A -> C
// Disk 2: A -> B
// Disk 1: C -> B
// Disk 3: A -> C
// Disk 1: B -> A
// Disk 2: B -> C
// Disk 1: A -> C

const root = new Node(10, new Node(5, new Node(2)), new Node(20));
console.log("Tree height:", treeHeight(root));  // Tree height: 3
```

- **Strength — Collapses exponential complexity in your head to O(1) thinking.** You reason about one single frame and one clear contract instead of trying to juggle `2^n` frames at once.
- **Weakness — Requires an airtight contract.** If you are vague about what your function returns (for example, forgetting whether an empty tree has height `0` or `-1`), the leap of faith silently builds on a broken assumption.

> **Key idea**
>
> The Leap of Faith is not blind guessing — it is **Strong Mathematical Induction**: an airtight **Contract**, a **Black-Box Hypothesis** on strictly smaller inputs, a **1-Layer Bridge**, and a directly verified **Base Case** together prove correctness for every `N`.

> **Tip**
>
> Whenever you catch yourself saying *"and then that calls `f(n-2)` which calls `f(n-3)`..."*, **STOP**. Trace the full call stack only for tiny inputs (`n = 2` or `n = 3`) while debugging; when *designing*, always stay strictly at the one-level Leap of Faith.

### Questions

1. Check If an Array Is Sorted (One-Layer Leap of Faith)

```text
Given an array of integers arr, return True if it is sorted in non-decreasing order, else False.
Example: [1, 3, 5, 8] -> True; [1, 5, 3, 8] -> False
```

#### 1. One-Pair Check + Trusted Suffix

**Contract:** `is_sorted(arr, i)` returns `True` iff the suffix `arr[i:]` is sorted. Check ONLY the adjacent pair `(arr[i], arr[i + 1])`, then trust the black box `is_sorted(arr, i + 1)` for the rest.

```python
# Approach: One-Layer Leap of Faith
# Contract: is_sorted(arr, i) returns True iff arr[i:] is non-decreasing.
def is_sorted(arr, i=0):
    # Base case: 0 or 1 element remaining is always sorted
    if i >= len(arr) - 1:
        return True
    # 1-layer check: if current pair is out of order, fail fast
    if arr[i] > arr[i + 1]:
        return False
    # Leap of faith: trust is_sorted on the strictly smaller suffix arr[i + 1:]
    return is_sorted(arr, i + 1)


print(is_sorted([1, 3, 5, 8]))  # True
print(is_sorted([1, 5, 3, 8]))  # False

# Time Complexity: O(N) - compares at most N - 1 adjacent pairs.
# Space Complexity: O(N) - call stack depth up to N.
```

```javascript
// Approach: One-Layer Leap of Faith
function isSorted(arr, i = 0) {
    if (i >= arr.length - 1) return true;
    if (arr[i] > arr[i + 1]) return false;
    return isSorted(arr, i + 1);
}

console.log(isSorted([1, 3, 5, 8]));  // true
console.log(isSorted([1, 5, 3, 8]));  // false

// Time Complexity: O(N) - at most N - 1 adjacent comparisons.
// Space Complexity: O(N) - call stack depth up to N.
```

> **Interactive animation:** `q-is-sorted-leap`

2. Count Occurrences of a Target in an Array (One-Layer Leap of Faith)

```text
Given a flat array arr and a target value, return how many times target appears in arr.
Example: arr = [2, 5, 2, 8, 2], target = 2 -> 3
```

#### 1. Peel One Element and Add Trusted Suffix Count

**Contract:** `count_target(arr, target, i)` returns the count of `target` in `arr[i:]`. Check ONLY `arr[i]` (`1` if match else `0`) and add the trusted black-box answer for `i + 1`.

```python
# Approach: One-Layer Leap of Faith (Peel-1 & Combine)
# Contract: count_target(arr, target, i) returns occurrences of target in arr[i:].
def count_target(arr, target, i=0):
    # Base case: empty suffix contains 0 matches
    if i == len(arr):
        return 0
    # 1-layer bridge: current element contribution + trusted suffix count
    match = 1 if arr[i] == target else 0
    return match + count_target(arr, target, i + 1)


print(count_target([2, 5, 2, 8, 2], 2))  # 3
print(count_target([1, 3, 5], 2))        # 0

# Time Complexity: O(N) - inspects each element once without slicing.
# Space Complexity: O(N) - call stack reaches depth N + 1.
```

```javascript
// Approach: One-Layer Leap of Faith (Peel-1 & Combine)
function countTarget(arr, target, i = 0) {
    if (i === arr.length) return 0;
    const match = arr[i] === target ? 1 : 0;
    return match + countTarget(arr, target, i + 1);
}

console.log(countTarget([2, 5, 2, 8, 2], 2));  // 3
console.log(countTarget([1, 3, 5], 2));        // 0

// Time Complexity: O(N) - visits each index once.
// Space Complexity: O(N) - call stack depth N + 1.
```

> **Interactive animation:** `q-count-target-leap`

3. Sum All Even Numbers in an Array (One-Layer Leap of Faith)

```text
Given an array of integers arr, return the sum of all even elements using recursion.
Example: arr = [3, 4, 7, 2, 6] -> 4 + 2 + 6 = 12
```

#### 1. Filter Current Element + Trusted Suffix Sum

**Contract:** `sum_evens(arr, i)` returns the sum of all even numbers in `arr[i:]`. Decide whether `arr[i]` contributes `arr[i]` or `0`, and add the trusted black-box sum of `arr[i + 1:]`.

```python
# Approach: One-Layer Leap of Faith (Conditional Combine)
# Contract: sum_evens(arr, i) returns sum of even integers in arr[i:].
def sum_evens(arr, i=0):
    # Base case: empty suffix sums to 0
    if i == len(arr):
        return 0
    # 1-layer bridge: include arr[i] only if even, then trust suffix i + 1
    add = arr[i] if arr[i] % 2 == 0 else 0
    return add + sum_evens(arr, i + 1)


print(sum_evens([3, 4, 7, 2, 6]))  # 12
print(sum_evens([1, 3, 5]))        # 0

# Time Complexity: O(N) - visits each element once.
# Space Complexity: O(N) - call stack depth N + 1.
```

```javascript
// Approach: One-Layer Leap of Faith (Conditional Combine)
function sumEvens(arr, i = 0) {
    if (i === arr.length) return 0;
    const add = arr[i] % 2 === 0 ? arr[i] : 0;
    return add + sumEvens(arr, i + 1);
}

console.log(sumEvens([3, 4, 7, 2, 6]));  // 12
console.log(sumEvens([1, 3, 5]));        // 0

// Time Complexity: O(N) - single pass across N indices.
// Space Complexity: O(N) - call stack depth N + 1.
```

> **Interactive animation:** `q-sum-evens-leap`
---

<a id="5-how-to-approach-any-recursion-problem"></a>

## 5. How to Approach Any Recursion Problem: 5-Step Blueprint

### Theory

- **Framework** `5 Repeatable Steps` <!-- great -->
- **First Question** `What does f(state) mean?` <!-- good -->
- **Core Habit** `Draw N=2 before coding` <!-- great -->
- **Last Check** `Boundaries & Termination` <!-- ok -->

When staring at a blank editor in an interview or on a real engineering problem, beginners often jump straight into typing `def solve(...)` and hope the base cases work out later. That leads to missing boundaries, bloated state parameters, and frantic trial-and-error debugging. Instead, run **every** recursion problem — linear, tree, divide-and-conquer, backtracking, or DP — through this **5-Step Blueprint** in strict order **before writing line 1 of code**:

1. **Step 1 — Define the Function Contract & Minimal State:** Write in one sentence what `f(state)` returns (or collects) and choose the leanest parameters that uniquely identify a subproblem (`index` instead of array slices, `(r, c)` on grids, `rem` for remaining target).
2. **Step 2 — Pick the Right Visual Lens & Sketch `N = 2` or `N = 3`:** Choose one of the 4 lenses from Topic 2 and draw 2–3 levels on a tiny concrete input so the branching factor, parameter changes, and leaves jump off the page.
3. **Step 3 — Identify Every Base Case (Valid + Invalid + Early-Exit):** List all stopping conditions — both **success/goal** hits and **invalid/out-of-bounds** guards — and put them in the exact order that prevents crashes or wrong counts.
4. **Step 4 — Write the Recurrence (Pre-Work → Recurse → Post-Work):** Fill the three clean slots of the function body using the Leap of Faith, choosing either **Bottom-Up Return** or **Top-Down / Backtracking** flow.
5. **Step 5 — Verify Termination, Shared Mutation & Complexity:** Run a 30-second audit proving every branch strictly shrinks toward a base case, every mutable container (`path`, `visited`) is copied/undone safely, and Time/Space stay within constraints.

#### Step 1 Deep Dive — Define the Function Contract & Minimal State

The single highest-leverage decision in any recursive algorithm is choosing the **state signature** — the exact parameters passed into `f(...)`.

1. **Separate Changing State from Read-Only Constants:** Keep read-only inputs (`nums`, `grid`, `target`) outside the state in an enclosing closure or pass them untouched; put ONLY the variables that **change between subproblems** into your mental state tuple (`i`, `(r, c)`, `(i, rem)`).
2. **Pass Indices (`i`, `left, right`), Never Slices (`arr[1:]`):** Slicing an array or string creates an `O(N)` copy on every call, turning an `O(N)` algorithm into `O(N^2)`! Passing integer pointer `i` costs `O(1)` time and `O(1)` space per frame.
3. **Match State to Future Memoization:** Ask *"If two calls arrive with the exact same parameters, do they ALWAYS have the exact same answer?"* If yes, your state is **minimal and cache-ready** — adding `@lru_cache` or a `memo` map later becomes a 2-line upgrade!
4. **Choose Return-Value Style vs Collector Style Upfront:**
   - **Pure Return Value** (`count_ways(i, rem) -> int`, `max_depth(node) -> int`): best for counting, min/max, booleans, and DP memoization.
   - **Shared Collector + Path** (`dfs(i, path, res) -> None`): best for enumerating all subsets, combinations, or permutations.

```text
Step 1 Comparison — Bloated State vs Minimal State:

  BAD (Bloated / Expensive)                    GOOD (Minimal / O(1) Transition / DP-Ready)
  ------------------------------------------   -----------------------------------------------
  is_sorted(arr[1:])                           is_sorted(arr, i)
    -> Copies N-1 elements every call!           -> Passes 1 integer index -> O(N) total!
    -> Total Time becomes O(N^2)!

  subsets(nums, cur_sum, count, path, idx)     count_subset_sum(i, rem)
    -> Redundant variables bloat state space!    -> Just 2 integers (i, rem) uniquely define
                                                    "ways using nums[i:] to reach rem"!
```

> **Interactive animation:** `rec-bp-step1-state`

#### Step 2 Deep Dive — Pick the Visual Lens & Sketch `N = 2` or `N = 3`

Never guess a recurrence in your head. Spending 20 seconds sketching the **smallest non-trivial example** exposes every detail before you touch the keyboard.

1. **Pick the Goldilocks Input Size (`N = 2` or `N = 3`):** `N = 0` or `N = 1` hides the recursive transition; `N = 6` explodes into 64 nodes and wastes time. Always choose `N = 2` or `N = 3` with **distinct elements** (like `[2, 5, 7]` or `"ab"`) so you can tell which element went where!
2. **Match the Lens to the Problem (Topic 2):**
   - Linear array / linked list / tree design -> **Box Reduction (IBH)** (2 boxes).
   - Counting / min-max / branching math -> **Recursion Tree** (with return arrows).
   - Generate all valid subsets / perms / boards -> **Decision Tree** (choices on edges).
3. **Read the Code Directly Off Your Sketch:** Count how many arrows leave the root (that's your number of recursive calls or loop choices), read how the label changes across an arrow (that's your next-state argument), and circle every terminal leaf (those are your base cases!).
4. **Test One "Negative / Tricky" Case on Paper:** Sketch one failing input too (like `[2, 8, 7]` for `is_sorted`, or `rem < 0` for subset sum) so you don't miss early-exit or failure base cases.

```text
Step 2 Example — Sketching N = 3 for Two Different Problems:

  A. Linear Check: is_sorted([2, 5, 7])          B. Branching Count: ways([2, 3], rem=5)
     (Lens 4: Box Reduction)                        (Lens 2: Recursion Tree)

     [ 2 | 5, 7 ]                                        f(i=0, rem=5) --> returns 1 + 0 = 1
       |     |                                          /             \
     2<=5?  trust is_sorted([5, 7]) -> True     take 2 /               \ skip 2
       \     /                                   f(1, rem=3)         f(1, rem=5)
        v   v                                     /       \           /       \
       True AND True = True                 take 3/   skip 3\   take 3/   skip 3\
                                           f(2,0)=1   f(2,3)=0  f(2,2)=0   f(2,5)=0
                                           [GOAL!]    [OOB!]    [OOB!]     [OOB!]
```

> **Interactive animation:** `rec-bp-step2-sketch`

#### Step 3 Deep Dive — Catch Every Base Case (Valid + Invalid + Early-Exit)

Most recursion bugs — `IndexError`, `NoneType` crashes, off-by-one answers, and stack overflows — come from missing a base case or writing two base cases in the **wrong order**.

1. **Category 1 — Valid / Goal Base Case (Success!):** The problem is solved and returns the identity or records a solution (e.g., `rem == 0 -> return 1`, `i == len(arr) -> res.append(path[:])`, `n == 0 -> return 1` for factorial/power).
2. **Category 2 — Invalid / Boundary Base Case (Stop & Reject!):** A branch stepped out of bounds or violated a constraint (`rem < 0 -> return 0`, `node is None -> return 0`, `r < 0 or r >= R -> return`). Always return the **neutral/identity element** (`0` for sum/count, `float('inf')` for min, `True` for AND, `False` for OR).
3. **Category 3 — Early-Exit Base Case (Short-Circuit!):** You already know the answer without going deeper (e.g., `arr[i] > arr[i + 1] -> return False` in `is_sorted`, or `node.val == target -> return True`).
4. **The Base-Case Ordering Rule (CRITICAL!):**
   - Put **Goal (`rem == 0`) BEFORE Out-of-Elements (`i == len(nums)`)!** If you picked the very last element and hit `rem == 0` at `i == len(nums)`, checking `i == len(nums)` first would wrongly return `0` instead of `1`!
   - Put **Null / Bounds Guards (`node is None`, `i >= len(arr) - 1`) BEFORE Dereferencing (`node.val`, `arr[i + 1]`)!**

```text
Step 3 Guard Ordering Trap — Spot the Subtle Bug!

  BUGGY ORDER (drops last-element solutions!):     CORRECT ORDER (goal wins at leaf!):
  if i == len(nums): return 0  <-- RUNS FIRST!     if rem == 0: return 1   <-- GOAL CHECKED FIRST!
  if rem == 0:       return 1  <-- NEVER HIT!      if rem < 0 or i == len(nums): return 0

  Trace on nums = [3], target = 3:
    take 3 -> calls f(i=1, rem=0)
    Buggy order returns 0 (WRONG!)   vs   Correct order returns 1 (RIGHT!)
```

> **Interactive animation:** `rec-bp-step3-base`

#### Step 4 Deep Dive — Write the Recurrence (Pre-Work → Recurse → Post-Work)

Every recursive function body is simply **three ordered slots** around the recursive call(s). Knowing which slot owns which line removes all guesswork.

1. **Slot A — Pre-Work (Runs During Winding, Going DOWN):** Validate/prune illegal choices, compute local values, or push a choice onto shared state (`path.append(x)`, `visited.add((r, c))`).
2. **Slot B — Recursive Call(s) (The Leap of Faith):** Delegate to 1 child (linear), 2 children (`left`/`right` or `take`/`skip`), or a `for` loop of `k` choices (permutations/grids) using strictly smaller states.
3. **Slot C — Post-Work (Runs During Unwinding, Coming UP):** Combine returned child answers (`return take + skip`, `return 1 + max(L, R)`) OR undo any mutation from Slot A (`path.pop()`, `visited.remove((r, c))`).
4. **Choose Data Flow Direction Consciously:**
   - **Bottom-Up (Pull via `return`):** Work happens in **Slot C** after children return (`tree_sum`, `count_subset_sum`, `merge_sort`).
   - **Top-Down / Backtracking (Push via args/path):** Work happens in **Slot A** before recursing, and **Slot C** restores state (`subsets`, `path_sum`, `n_queens`).

```text
Step 4 Anatomy — The 3-Slot Recurrence Template:

  BOTTOM-UP RETURN (e.g. count_subset_sum)         BACKTRACKING (e.g. subsets)
  --------------------------------------------     --------------------------------------------
  def f(i, rem):                                   def dfs(i, path, res):
      [Base Cases]                                     if i == len(nums): res.append(path[:]); return
      # Slot A (Pre-Work): (none / prune)              # Slot A (Pre-Work): Choose nums[i]
      # Slot B (Recurse):                              path.append(nums[i])
      take = f(i + 1, rem - nums[i])                   # Slot B (Recurse): Explore
      skip = f(i + 1, rem)                             dfs(i + 1, path, res)
      # Slot C (Post-Work): Combine returns!           # Slot C (Post-Work): Unchoose (Undo!)
      return take + skip                               path.pop()
                                                       dfs(i + 1, path, res)  # Skip branch
```

> **Interactive animation:** `rec-bp-step4-recurrence`

#### Step 5 Deep Dive — Verify Termination, Shared Mutation & Complexity

Before you declare your solution done (or hit Submit in an interview), run this **4-point engineering audit** in 30 seconds.

1. **Audit 1 — Termination Proof (Strict Decreasing Metric):** Name the exact non-negative integer that strictly drops on **every** recursive call (e.g., `len(arr) - i` drops by 1; `rem` drops by `nums[i] > 0`; unvisited cells drop by 1). Watch for zero-value traps like `nums[i] == 0` when reusing elements!
2. **Audit 2 — Shared Mutable State & Snapshot Check:** If you pass a mutable `path` list or `visited` set:
   - Did you save a **copy** (`path[:]` / `[...path]`) at the base case instead of `res.append(path)` (which stores empty references)?
   - Does every `append` / `add` in Slot A have a matching `pop` / `remove` in Slot C on EVERY code path (even after `return` or `continue`)?
3. **Audit 3 — Time Complexity (`#Nodes × Work/Node`):** Read total nodes from your Step 2 tree (`O(N)` for linear, `O(2^N)` for binary choices, `O(N!)` for permutations) and multiply by work inside one frame (`O(1)` vs `O(N)` copy/slice!).
4. **Audit 4 — Space Complexity & Optimization Trigger:** Stack space = **maximum recursion depth** (tree height). If depth exceeds `~10^4` -> consider iterative stack or binary halving; if your Step 2 tree shows **duplicate `(i, rem)` nodes** -> add Memoization (`@lru_cache` / DP)!

```text
Step 5 Pre-Submit Audit Checklist (4 Questions in 30 Seconds):

  [1] Termination?  Does a metric strictly decrease on EVERY branch? (Watch: 0-weight / cycles!)
  [2] Mutation?     Did I snapshot `path[:]` at leaves AND `pop()` after EVERY recurse?
  [3] Time?         (# calls in tree) x (local work per call) -> Fits N constraints?
  [4] Space / Opt?  Max depth <= 1000? Duplicate states in tree -> Add Memoization!
```

> **Interactive animation:** `rec-bp-step5-verify`

#### The Complete 5-Step Blueprint Pipeline (From Blank Editor to Verified Code)

Follow this exact pipeline on every recursion problem — including the optimization feedback loop at Step 5:

```mermaid
flowchart TD
    S1["Step 1: Define Contract<br/>& Minimal State f(state)"]:::hl --> S2["Step 2: Pick Visual Lens<br/>& Sketch N=2 or N=3"]:::hl
    S2 --> S3["Step 3: List Base Cases<br/>(Goal + Invalid + Early-Exit)"]:::good
    S3 --> S4["Step 4: Fill 3-Slot Body<br/>(Pre-Work -> Recurse -> Post-Work)"]:::good
    S4 --> S5{"Step 5 Audit:<br/>Terminates? Safe? Fast?"}
    S5 -->|Duplicate States| M["Add Memoization / DP<br/>(Cache f(state))"]:::hl
    S5 -->|Depth Too Deep| I["Convert to Iterative Stack<br/>or Halve Input O(log N)"]:::hl
    S5 -->|All Checks Pass| OK["Clean, Verified<br/>Recursive Solution!"]:::good
```

```text
Full 5-Step Blueprint Side-by-Side on Two Different Archetypes:

  ARCHETYPE 1: Linear Check — is_sorted(arr, i)
    Step 1 (Contract):   is_sorted(arr, i) returns True iff arr[i:] is non-decreasing.
    Step 2 (Sketch N=3): [2, 5, 7] -> check (2 <= 5) AND trust is_sorted([5, 7]).
    Step 3 (Base cases): i >= len(arr) - 1 -> True (0 or 1 item); arr[i] > arr[i+1] -> False.
    Step 4 (Recurrence): Pre: check pair; Recurse: return is_sorted(arr, i + 1); Post: none.
    Step 5 (Audit):      i increases +1 to len-1; no shared mutation; T = O(N), S = O(N).

  ARCHETYPE 2: Branching Count — count_subset_sum(nums, i, rem)
    Step 1 (Contract):   returns # of subsets of nums[i:] that sum to rem.
    Step 2 (Sketch N=2): nums=[2,3], rem=5 -> branch take(i+1, rem-2) + skip(i+1, rem).
    Step 3 (Base cases): rem == 0 -> 1 (FIRST!); rem < 0 or i == len(nums) -> 0.
    Step 4 (Recurrence): Recurse: take + skip; Post: return take + skip.
    Step 5 (Audit):      i increases +1 each call; pure returns; T = O(2^N) -> Memoize to O(N*rem)!
```

#### 5 Blueprint Mistakes That Cause 90% of Recursion Bugs (and Instant Fixes)

1. **Symptom: Code runs in `O(N^2)` and hits Time Limit Exceeded -> Broken Step 1.** You sliced `arr[1:]` or `s[1:]` in recursive calls instead of passing an integer index `i`. **Fix:** Replace slices with index pointers (`i`, `left, right`).
2. **Symptom: Staring blankly unsure how to combine child results -> Broken Step 2.** You skipped sketching `N = 2` or `N = 3` on paper. **Fix:** Draw a 2-level diagram with concrete numbers like `[2, 5, 7]` and label return arrows.
3. **Symptom: Valid answers using the last element return `0`, or `IndexError` on empty input -> Broken Step 3.** Base cases are either missing or in the wrong order. **Fix:** Check `rem == 0` *before* `i == len(nums)`, and check `i >= len(arr) - 1` *before* reading `arr[i + 1]`.
4. **Symptom: Function returns `None` or forgets a branch's value -> Broken Step 4.** You called `f(smaller)` in Slot B without writing `return` or saving its result in a variable. **Fix:** Verify every path returns the exact type promised in Step 1.
5. **Symptom: Result list is full of empty lists `[[], [], []]` -> Broken Step 5.** You pushed a live reference `res.append(path)` instead of a snapshot copy, and later `path.pop()` emptied it! **Fix:** Always snapshot `res.append(path[:])` (Python) or `res.push([...path])` (JS).

> **Analogy** 🎬
>
> **Picture it — A pilot's pre-flight checklist**
>
> Even 20-year airline captains never rely on vibes before takeoff; they run a 5-point checklist every single flight. Running the 5-Step Blueprint takes 60 seconds and eliminates 90% of off-by-one, missing-base-case, wrong-parameter, and mutation bugs before you write line 1 of code.

> **Interactive animation:** `rec-five-step-blueprint`

```python
# Blueprint Demo 1 (Linear): Check if arr[i:] is non-decreasing
# Step 1 (Contract): is_sorted(arr, i) -> True iff arr[i:] is sorted.
def is_sorted(arr, i=0):
    # Step 3 (Base case): empty or single remaining element is trivially sorted
    if i >= len(arr) - 1:
        return True
    # Step 3/4 (Early-exit Pre-Work): adjacent inversion immediately fails
    if arr[i] > arr[i + 1]:
        return False
    # Step 4 (Recurse): Leap of Faith on suffix starting at i + 1
    return is_sorted(arr, i + 1)


# Blueprint Demo 2 (Branching): Count subsets of nums[i:] summing to rem
# Step 1 (Contract): count_subset_sum(nums, i, rem) -> # of valid subsets.
def count_subset_sum(nums, i, rem):
    # Step 3 (Ordered Base Cases): Goal FIRST, then invalid/out-of-bounds!
    if rem == 0:
        return 1
    if rem < 0 or i == len(nums):
        return 0
    # Step 4 (Recurse + Post-Work): take nums[i] OR skip nums[i], then sum
    take = count_subset_sum(nums, i + 1, rem - nums[i])
    skip = count_subset_sum(nums, i + 1, rem)
    return take + skip


print(is_sorted([2, 5, 7, 9]))                # True
print(is_sorted([2, 8, 7, 9]))                # False
print(is_sorted([]))                          # True
print(count_subset_sum([2, 3, 5, 6], 0, 8))   # 2
```

```javascript
// Blueprint Demo 1 (Linear): Check if arr[i..] is non-decreasing
// Step 1 (Contract): isSorted(arr, i) -> true iff arr[i..] is sorted.
function isSorted(arr, i = 0) {
    // Step 3 (Base case): empty or single remaining element is trivially sorted
    if (i >= arr.length - 1) return true;
    // Step 3/4 (Early-exit Pre-Work): adjacent inversion immediately fails
    if (arr[i] > arr[i + 1]) return false;
    // Step 4 (Recurse): Leap of Faith on suffix starting at i + 1
    return isSorted(arr, i + 1);
}

// Blueprint Demo 2 (Branching): Count subsets of nums[i..] summing to rem
// Step 1 (Contract): countSubsetSum(nums, i, rem) -> # of valid subsets.
function countSubsetSum(nums, i, rem) {
    // Step 3 (Ordered Base Cases): Goal FIRST, then invalid/out-of-bounds!
    if (rem === 0) return 1;
    if (rem < 0 || i === nums.length) return 0;
    // Step 4 (Recurse + Post-Work): take nums[i] OR skip nums[i], then sum
    const take = countSubsetSum(nums, i + 1, rem - nums[i]);
    const skip = countSubsetSum(nums, i + 1, rem);
    return take + skip;
}

console.log(isSorted([2, 5, 7, 9]));               // true
console.log(isSorted([2, 8, 7, 9]));               // false
console.log(isSorted([]));                         // true
console.log(countSubsetSum([2, 3, 5, 6], 0, 8));   // 2
```

- **Strength — Works across every recursion family.** Linear, tree, backtracking, divide-and-conquer, and dynamic programming all follow the exact same five steps in the exact same order.
- **Weakness — Tempting to skip Step 1 and Step 2.** Jumping straight to code before stating what `f(state)` returns and sketching `N = 2` is the fastest way to tangle yourself mid-implementation.

> **Key idea**
>
> Never code recursion by intuition alone. Lock down **Step 1 (Minimal State)** -> **Step 2 (Sketch `N = 2..3`)** -> **Step 3 (Ordered Base Cases)** -> **Step 4 (3-Slot Recurrence)** -> **Step 5 (Termination, Mutation & Complexity Audit)** every single time.

> **Warning**
>
> Base-case order matters! When combining a **Goal** condition (`rem == 0`) with an **End-of-Array** condition (`i == len(nums)`), always check the Goal *first* — otherwise valid solutions that use the final element are silently discarded.

> **Interview**
>
> Saying your **Step 1 contract** aloud to the interviewer (*"Let `dfs(i, rem)` return the number of ways to make `rem` using coins from index `i` onward"*) signals senior-level clarity immediately — even before you write the base case.

### Questions

1. Find the First Index of a Target in an Array (5-Step Blueprint Walkthrough)

```text
Given an array arr and a target value, return the first index where target appears, or -1 if absent.
Example: arr = [4, 7, 2, 7, 9], target = 7 -> 1; target = 5 -> -1
```

#### 1. Applying the 5-Step Blueprint With Two Base Cases

**Step 1 (Contract):** `first_index(arr, target, i)` returns the first index `>= i` matching `target`, or `-1`. **Step 3 (Base Cases):** `i == len(arr)` returns `-1` (not found); `arr[i] == target` returns `i` (found!). **Step 4 (Recurse):** otherwise delegate to `i + 1`.

```python
# Approach: 5-Step Blueprint (Two Base Cases + Index Progress)
# Contract: first_index(arr, target, i) returns first index >= i where arr[idx] == target, else -1.
def first_index(arr, target, i=0):
    # Base case 1: reached end of array without finding target
    if i == len(arr):
        return -1
    # Base case 2: current element matches -> return index immediately
    if arr[i] == target:
        return i
    # Recursive step: shrink remaining suffix via i -> i + 1
    return first_index(arr, target, i + 1)


print(first_index([4, 7, 2, 7, 9], 7))  # 1
print(first_index([4, 7, 2], 5))        # -1

# Time Complexity: O(N) - checks each element at most once.
# Space Complexity: O(N) - call stack depth up to N + 1.
```

```javascript
// Approach: 5-Step Blueprint (Two Base Cases + Index Progress)
function firstIndex(arr, target, i = 0) {
    if (i === arr.length) return -1;
    if (arr[i] === target) return i;
    return firstIndex(arr, target, i + 1);
}

console.log(firstIndex([4, 7, 2, 7, 9], 7));  // 1
console.log(firstIndex([4, 7, 2], 5));        // -1

// Time Complexity: O(N) - linear scan via index i.
// Space Complexity: O(N) - call stack depth up to N + 1.
```

> **Interactive animation:** `q-first-index-blueprint`

2. Remove All Occurrences of a Character From a String (5-Step Blueprint Walkthrough)

```text
Given a string s and a single character ch, return a new string with every occurrence of ch removed.
Example: s = "banana", ch = "a" -> "bnn"; s = "aaa", ch = "a" -> ""
```

#### 1. 5-Step Blueprint: Filter Current Character + Trusted Suffix

**Step 1 (Contract):** `remove_char(s, ch, i)` returns `s[i:]` with all `ch` removed. **Step 3 (Base Case):** `i == len(s)` returns `""`. **Step 4 (Recurse & Post-Work):** trust `rest = remove_char(s, ch, i + 1)` and prepend `s[i]` only when `s[i] != ch`.

```python
# Approach: 5-Step Blueprint (Index Passing + Post-Work Filter)
# Contract: remove_char(s, ch, i) returns s[i:] with all copies of ch removed.
def remove_char(s, ch, i=0):
    # Base case: empty suffix returns empty string
    if i == len(s):
        return ""
    # Recurse: trust remove_char on the strictly smaller suffix s[i + 1:]
    rest = remove_char(s, ch, i + 1)
    # Post-work: skip s[i] if it equals ch, otherwise prepend s[i]
    return rest if s[i] == ch else s[i] + rest


print(repr(remove_char("banana", "a")))  # 'bnn'
print(repr(remove_char("aaa", "a")))     # ''

# Time Complexity: O(N^2) - string concatenation builds a new string at each kept character.
# Space Complexity: O(N) - call stack depth is N + 1.
```

```javascript
// Approach: 5-Step Blueprint (Index Passing + Post-Work Filter)
function removeChar(s, ch, i = 0) {
    if (i === s.length) return "";
    const rest = removeChar(s, ch, i + 1);
    return s[i] === ch ? rest : s[i] + rest;
}

console.log(JSON.stringify(removeChar("banana", "a")));  // "bnn"
console.log(JSON.stringify(removeChar("aaa", "a")));     // ""

// Time Complexity: O(N^2) - repeated string concatenation on unwind.
// Space Complexity: O(N) - call stack depth N + 1.
```

> **Interactive animation:** `q-remove-char-blueprint`

3. Count Zero Digits in a Non-Negative Integer (Edge Base-Case Verification)

```text
Given a non-negative integer n, count how many '0' digits appear in its decimal form.
Watch the tricky edge case: n = 0 itself has ONE zero digit (not zero!).
Example: n = 10205 -> 2; n = 0 -> 1
```

#### 1. Wrapper + Single-Digit Base Case (`n < 10`)

Checking `if n < 10: return 1 if n == 0 else 0` cleanly handles BOTH `n = 0` at the top level and terminating recursion without falsely counting leading zero `0 // 10`!

```python
# Approach: 5-Step Blueprint With Single-Digit Base Guard
# Contract: count_zeros(n) returns count of '0' digits in non-negative integer n.
def count_zeros(n):
    # Base case stops at a single digit so top-level n=0 returns 1, while n=5 returns 0
    if n < 10:
        return 1 if n == 0 else 0
    return (1 if n % 10 == 0 else 0) + count_zeros(n // 10)


print(count_zeros(10205))  # 2
print(count_zeros(0))      # 1
print(count_zeros(456))    # 0

# Time Complexity: O(D) where D = number of base-10 digits.
# Space Complexity: O(D) - stack depth equals digit count.
```

```javascript
// Approach: 5-Step Blueprint With Single-Digit Base Guard
function countZeros(n) {
    if (n < 10) return n === 0 ? 1 : 0;
    return (n % 10 === 0 ? 1 : 0) + countZeros(Math.floor(n / 10));
}

console.log(countZeros(10205));  // 2
console.log(countZeros(0));      // 1
console.log(countZeros(456));    // 0

// Time Complexity: O(D) where D is decimal digit count.
// Space Complexity: O(D) - recursion stack depth D.
```

> **Interactive animation:** `q-count-zeros-edge`

<a id="unit-2"></a>

## Unit 2 — Core Recursion Shapes & Mechanics

Master how work timing (pre vs post), state flow (top-down vs bottom-up), indexing without slicing, binary branching, and complexity counting work together.
---

<a id="6-linear-recursion-pre-vs-post-work"></a>

## 6. Linear Recursion: Pre-Work vs Post-Work

### Theory

- **Branching Factor** `1 call per frame` <!-- great -->
- **Pre-Work** `Runs on way down` <!-- good -->
- **Post-Work** `Runs on way back up` <!-- good -->

In **linear recursion**, each call spawns at most **one** recursive call, forming a single chain of stack frames. Moving a single line of code from **above** the recursive call to **below** it completely reverses the order of execution!

1. **Pre-Work (Before the Recursive Call — Winding Phase):** Executes while the call stack is growing downward toward the base case. Putting `print(n)` before `f(n - 1)` prints `N, N-1, ..., 1` (**Tail-positioned recursion** when no work follows the call).
2. **Post-Work (After the Recursive Call — Unwinding Phase):** Executes only after the deeper call finishes and returns. Putting `print(n)` after `f(n - 1)` prints `1, 2, ..., N` (**Head recursion**).
3. **Sandwich Work (Both Before and After):** Putting code both above and below produces palindromic/symmetric actions — for example, opening a tag/bracket on descent and closing it on ascent, or `choose` before recursing and `unchoose` after recursing in Backtracking!
4. **Why This Mental Shift Matters:** Whenever you need to process elements from **right to left** or **bottom to top** (like reversing a linked list or computing tree height), let recursion dive to the end first and put your real work in the **Post-Work** slot.

#### Same Function, One Line Moved

```text
Pre-Work (Tail-positioned)                Post-Work (Head recursion)
def down(n):                              def up(n):
    if n == 0: return                         if n == 0: return
    print(n)        # <-- runs FIRST          up(n - 1)       # <-- dives FIRST
    down(n - 1)                               print(n)        # <-- runs on UNWIND

down(3) -> 3, 2, 1                        up(3) -> 1, 2, 3
```

> **Analogy** 🎬
>
> **Picture it — Walking down a hallway turning on lights**
>
> **Pre-work** is flipping each switch as you walk *into* the hallway (rooms 1, 2, 3). **Post-work** is walking silently all the way to the dead end, turning around, and flipping switches on your way *back out* (rooms 3, 2, 1).

> **Interactive animation:** `rec-pre-vs-post`

```python
# Compare pre-work (descent) vs post-work (ascent) on the same range
def collect_down(n, out):
    if n == 0:
        return
    out.append(n)           # Pre-work: runs while descending
    collect_down(n - 1, out)


def collect_up(n, out):
    if n == 0:
        return
    collect_up(n - 1, out)
    out.append(n)           # Post-work: runs while unwinding


a, b = [], []
collect_down(4, a)
collect_up(4, b)
print("Pre-work (down):", a)  # Pre-work (down): [4, 3, 2, 1]
print("Post-work (up): ", b)  # Post-work (up):  [1, 2, 3, 4]
```

```javascript
// Compare pre-work (descent) vs post-work (ascent) on the same range
function collectDown(n, out) {
    if (n === 0) return;
    out.push(n);           // Pre-work: runs while descending
    collectDown(n - 1, out);
}

function collectUp(n, out) {
    if (n === 0) return;
    collectUp(n - 1, out);
    out.push(n);           // Post-work: runs while unwinding
}

const a = [], b = [];
collectDown(4, a);
collectUp(4, b);
console.log("Pre-work (down):", a);  // Pre-work (down): [ 4, 3, 2, 1 ]
console.log("Post-work (up): ", b);  // Post-work (up):  [ 1, 2, 3, 4 ]
```

- **Strength — Reverses traversal order for free.** You can visit a singly linked list in reverse without mutating pointers or creating an explicit stack.
- **Weakness — Post-work prevents tail-call reuse.** Any operation waiting *after* the recursive call forces the frame to stay on the stack until return.

> **Key idea**
>
> Ask yourself: *"Does my current step depend on the child's answer?"* If **no**, do it in **Pre-Work** (top-down). If **yes**, do it in **Post-Work** (bottom-up).

### Questions

1. Find First and Last Occurrence of a Target in an Array

```text
Given an integer array arr and a target value, find:
(a) the FIRST index of target (using pre-work before recursing), and
(b) the LAST index of target (using post-work after recursing). Return -1 if absent.
Example: arr = [4, 2, 7, 2, 9, 2], target = 2 -> first = 1, last = 5
```

#### 1. Pre-Work Check for First Occurrence

Inspects `arr[i]` *before* recursing so the leftmost match short-circuits immediately.

```python
# Approach: Pre-Work Linear Recursion (Short-Circuit on Descent)
# Contract: first_index(arr, target, i) returns earliest index >= i matching target, else -1.
def first_index(arr, target, i=0):
    if i == len(arr):
        return -1
    # Pre-work: check current index first before exploring further
    if arr[i] == target:
        return i
    return first_index(arr, target, i + 1)


print(first_index([4, 2, 7, 2, 9, 2], 2))  # 1
print(first_index([4, 2, 7, 2, 9, 2], 5))  # -1

# Time Complexity: O(N) - scans left-to-right, stopping at first match.
# Space Complexity: O(N) - call stack depth up to N.
```

```javascript
// Approach: Pre-Work Linear Recursion (Short-Circuit on Descent)
function firstIndex(arr, target, i = 0) {
    if (i === arr.length) return -1;
    if (arr[i] === target) return i;
    return firstIndex(arr, target, i + 1);
}

console.log(firstIndex([4, 2, 7, 2, 9, 2], 2));  // 1
console.log(firstIndex([4, 2, 7, 2, 9, 2], 5));  // -1

// Time Complexity: O(N) - inspects each index at most once.
// Space Complexity: O(N) - recursion stack depth up to N.
```

#### 2. Post-Work Check for Last Occurrence

Dives to the end of the array *first*; during unwinding, the deeper match wins over any earlier match.

```python
# Approach: Post-Work Linear Recursion (Decide on Unwind)
# Contract: last_index(arr, target, i) returns latest index >= i matching target, else -1.
def last_index(arr, target, i=0):
    if i == len(arr):
        return -1
    # Dive to the end first so rightmost matches are evaluated first
    deeper = last_index(arr, target, i + 1)
    if deeper != -1:
        return deeper
    # Post-work: only return i if no match existed to the right
    return i if arr[i] == target else -1


print(last_index([4, 2, 7, 2, 9, 2], 2))  # 5
print(last_index([4, 2, 7, 2, 9, 2], 5))  # -1

# Time Complexity: O(N) - always traverses all N elements.
# Space Complexity: O(N) - call stack depth is N.
```

```javascript
// Approach: Post-Work Linear Recursion (Decide on Unwind)
function lastIndex(arr, target, i = 0) {
    if (i === arr.length) return -1;
    const deeper = lastIndex(arr, target, i + 1);
    if (deeper !== -1) return deeper;
    return arr[i] === target ? i : -1;
}

console.log(lastIndex([4, 2, 7, 2, 9, 2], 2));  // 5
console.log(lastIndex([4, 2, 7, 2, 9, 2], 5));  // -1

// Time Complexity: O(N) - visits all N elements.
// Space Complexity: O(N) - call stack reaches depth N.
```

> **Interactive animation:** `q-first-last-index`

2. Convert a Positive Integer to Binary String

```text
Given a positive integer n, return its binary representation as a string using recursion.
Example: n = 13 -> "1101"
```

#### 1. Post-Work Remainder Assembly

Repeatedly divides `n // 2` on the way down so the most significant bit is produced first, then appends `str(n % 2)` during post-work unwind.

```python
# Approach: Post-Work Base-2 Decomposition
# Contract: to_binary(n) returns binary string for integer n >= 0.
def to_binary(n):
    if n < 2:
        return str(n)
    # Most significant bits come from n // 2; least significant bit is n % 2
    return to_binary(n // 2) + str(n % 2)


print(to_binary(0))   # 0
print(to_binary(13))  # 1101

# Time Complexity: O((log N)^2) due to string concatenation (O(log N) with list join).
# Space Complexity: O(log N) - one stack frame per bit.
```

```javascript
// Approach: Post-Work Base-2 Decomposition
function toBinary(n) {
    if (n < 2) return String(n);
    return toBinary(Math.floor(n / 2)) + String(n % 2);
}

console.log(toBinary(0));   // 0
console.log(toBinary(13));  // 1101

// Time Complexity: O((log N)^2) from string concatenation across log N bits.
// Space Complexity: O(log N) - stack depth equals number of bits.
```

> **Interactive animation:** `q-to-binary`

3. Build a Sandwiched Palindromic Sequence `[N..1, 1..N]` (Pre + Post Combined)

```text
Given a positive integer n, build the mirror sequence descending from n to 1 and ascending
back from 1 to n in a single recursive pass.
Example: n = 3 -> [3, 2, 1, 1, 2, 3]
```

#### 1. Sandwich Work Around One Recursive Call

Appends `n` on descent (Pre-Work), recurses to `n - 1`, and appends `n` again on unwind (Post-Work).

```python
# Approach: Pre-Work + Post-Work Sandwich
# Contract: mirror_seq(n, out) appends [n..1, 1..n] into out.
def mirror_seq(n, out=None):
    if out is None:
        out = []
    if n == 0:
        return out
    out.append(n)            # Pre-work: winding descent
    mirror_seq(n - 1, out)
    out.append(n)            # Post-work: unwinding ascent
    return out


print(mirror_seq(3))  # [3, 2, 1, 1, 2, 3]
print(mirror_seq(1))  # [1, 1]

# Time Complexity: O(N) - emits 2N values across N frames.
# Space Complexity: O(N) - stack depth N + output list.
```

```javascript
// Approach: Pre-Work + Post-Work Sandwich
function mirrorSeq(n, out = []) {
    if (n === 0) return out;
    out.push(n);
    mirrorSeq(n - 1, out);
    out.push(n);
    return out;
}

console.log(mirrorSeq(3));  // [ 3, 2, 1, 1, 2, 3 ]
console.log(mirrorSeq(1));  // [ 1, 1 ]

// Time Complexity: O(N) - 2N appends across N frames.
// Space Complexity: O(N) - call stack depth N.
```

> **Interactive animation:** `q-sandwich-mirror`

4. Collect Singly Linked-List Values in Reverse Order Without Mutation (Post-Work)

```text
Given the head of a singly linked list, return an array of its values in reverse order
WITHOUT reversing any next pointers.
Example: 10 -> 20 -> 30 -> None  ==>  [30, 20, 10]
```

#### 1. Post-Work List Unwind

Dives to `None` first, then appends `node.val` while unwinding — yielding exact reverse order without touching `.next` pointers!

```python
# Approach: Non-Mutating Post-Work Reverse Read
class Node:
    def __init__(self, val, nxt=None):
        self.val = val
        self.next = nxt


def read_reverse(head, out=None):
    if out is None:
        out = []
    if head is None:
        return out
    read_reverse(head.next, out)
    out.append(head.val)  # Post-work runs tail-to-head!
    return out


lst = Node(10, Node(20, Node(30)))
print(read_reverse(lst))  # [30, 20, 10]

# Time Complexity: O(N) - visits each node once.
# Space Complexity: O(N) - N stack frames replace an explicit stack.
```

```javascript
// Approach: Non-Mutating Post-Work Reverse Read
class Node {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

function readReverse(head, out = []) {
    if (!head) return out;
    readReverse(head.next, out);
    out.push(head.val);
    return out;
}

const lst = new Node(10, new Node(20, new Node(30)));
console.log(readReverse(lst));  // [ 30, 20, 10 ]

// Time Complexity: O(N) - visits every node once.
// Space Complexity: O(N) - recursion stack depth N.
```

> **Interactive animation:** `q-read-list-reverse`

5. Sum the Digits of a Positive Integer

```text
Given a non-negative integer n, return the sum of its base-10 digits without converting to a string.
Example: n = 4729 -> 4 + 7 + 2 + 9 = 22
```

#### 1. Peel Last Digit Recursively

Uses `n % 10` to peel off the rightmost digit and `n // 10` to shrink the number by one digit on every call.

```python
# Approach: Base-10 Digit Reduction
# Goal: Split n into last digit (n % 10) and remaining prefix (n // 10).
def sum_digits(n):
    # Base case: single-digit number equals its own digit sum
    if n < 10:
        return n
    # Recursive step: last digit + sum of remaining digits
    return (n % 10) + sum_digits(n // 10)


print(sum_digits(0))     # 0
print(sum_digits(4729))  # 22

# Time Complexity: O(D) where D = floor(log10(N)) + 1 is the number of digits.
# Space Complexity: O(D) - one stack frame per digit peeled.
```

```javascript
// Approach: Base-10 Digit Reduction
function sumDigits(n) {
    if (n < 10) return n;
    return (n % 10) + sumDigits(Math.floor(n / 10));
}

console.log(sumDigits(0));     // 0
console.log(sumDigits(4729));  // 22

// Time Complexity: O(D) where D is the number of decimal digits.
// Space Complexity: O(D) - recursion stack depth equals digit count.
```

> **Interactive animation:** `q-sum-digits`

6. Compute Power x^n Recursively (Simple Linear Multiplication)

```text
Given a base number x and a non-negative integer exponent n, compute x^n using recursion.
Example: x = 2, n = 5 -> 32; x = 3, n = 0 -> 1
```

#### 1. Peel One Multiplication Per Call

Uses the self-similar identity `x^n = x * x^(n - 1)` with base case `x^0 = 1`, reducing the exponent by `1` on every call.

```python
# Approach: Linear Exponent Reduction
# Goal: Compute x^n by reducing n -> n - 1 until n == 0.
def power(x, n):
    # Base case: any number raised to 0 is 1
    if n == 0:
        return 1
    # Recursive step: multiply x by x^(n - 1)
    return x * power(x, n - 1)


print(power(2, 5))  # 32
print(power(3, 0))  # 1

# Time Complexity: O(N) - makes N recursive calls, O(1) work per call.
# Space Complexity: O(N) - call stack grows to depth N.
```

```javascript
// Approach: Linear Exponent Reduction
function power(x, n) {
    if (n === 0) return 1;
    return x * power(x, n - 1);
}

console.log(power(2, 5));  // 32
console.log(power(3, 0));  // 1

// Time Complexity: O(N) - N recursive calls with O(1) multiplication each.
// Space Complexity: O(N) - call stack depth is N.
```

> **Interactive animation:** `q-power-simple`

7. Count Total Digits in a Non-Negative Integer

```text
Given a non-negative integer n, return how many decimal digits it has without converting to a string.
Example: n = 4729 -> 4; n = 0 -> 1
```

#### 1. Peel One Digit and Add 1

Single-digit integers (`n < 10`) have exactly `1` digit. Otherwise, drop the rightmost digit via `n // 10` and add `1` to the recursive count.

```python
# Approach: Base-10 Digit Peeling
# Goal: Count digits by dividing by 10 until a single digit remains.
def count_digits(n):
    # Base case: any single-digit number (0..9) has 1 digit
    if n < 10:
        return 1
    # Recursive step: 1 for the peeled digit + digits in n // 10
    return 1 + count_digits(n // 10)


print(count_digits(0))     # 1
print(count_digits(4729))  # 4

# Time Complexity: O(D) where D = floor(log10(N)) + 1 is the number of digits.
# Space Complexity: O(D) - one stack frame per digit peeled.
```

```javascript
// Approach: Base-10 Digit Peeling
function countDigits(n) {
    if (n < 10) return 1;
    return 1 + countDigits(Math.floor(n / 10));
}

console.log(countDigits(0));     // 1
console.log(countDigits(4729));  // 4

// Time Complexity: O(D) where D is the number of decimal digits.
// Space Complexity: O(D) - recursion stack depth equals digit count.
```

> **Interactive animation:** `q-count-digits`
---

<a id="7-accumulators-and-parameterized-vs-functional-recursion"></a>

## 7. Parameterized (Top-Down) vs Functional (Bottom-Up) Recursion

### Theory

- **Top-Down** `Carries answer in parameter` <!-- good -->
- **Bottom-Up** `Returns answer upward` <!-- great -->
- **Memoization** `Needs Functional style` <!-- great -->

Every recursive computation can be written in one of two fundamental data-flow styles: **Parameterized (Top-Down)**, where partial results travel *downward* via extra arguments (accumulators), or **Functional (Bottom-Up)**, where subproblems *return* values upward and the caller combines them.

1. **Parameterized (Top-Down / Accumulator) Style:** Pass a running accumulator (`acc`, `cur_sum`, `path`) down into every call. When you reach a base case, the answer is already finished inside the accumulator, so you emit or return it directly.
2. **Functional (Bottom-Up / Return-Value) Style:** Pass *only* the subproblem description (`n`, `i`, `node`). Do not pass an answer parameter. Instead, receive the answer back from recursive call(s), combine them, and `return` the combined value.
3. **Why Functional Style Unlocks Memoization & DP:** Because a functional call `f(i)` depends *only* on the remaining subproblem (never on the history accumulated above it), its return value can be cached in `memo[i]`. Parameterized calls like `f(i, running_sum)` bloat the state space with path history!
4. **When Parameterized Style Shines:** Backtracking (carrying the current `path` list down to leaves), Tree root-to-leaf path problems (passing `running_sum` or `depth` downward), and transforming recursion into **Tail Recursion**.

#### Side-by-Side Comparison: Sum `1..N`

```text
1. Parameterized (Top-Down)               2. Functional (Bottom-Up)
   sum_param(3, acc=0)                       sum_func(3)
     -> sum_param(2, acc=3)                    = 3 + sum_func(2)
       -> sum_param(1, acc=5)                  = 3 + (2 + sum_func(1))
         -> sum_param(0, acc=6) -> 6           = 3 + (2 + (1 + 0)) = 6

   Answer flows DOWN in `acc`.               Answer flows UP via `return`.
```

> **Analogy** 🎬
>
> **Picture it — Passing a clipboard down vs collecting reports up**
>
> **Parameterized** is handing a single clipboard down a line of workers: each worker adds their number to the running total on the clipboard, and the last worker holds the final sum. **Functional** is asking each manager to report back the total of their subtree; each manager sums their team's reports and sends one number upward.

> **Interactive animation:** `rec-param-vs-func`

```python
# Parameterized (top-down accumulator) vs Functional (bottom-up return)
def sum_top_down(n, acc=0):
    if n == 0:
        return acc
    return sum_top_down(n - 1, acc + n)


def sum_bottom_up(n):
    if n == 0:
        return 0
    return n + sum_bottom_up(n - 1)


print("Top-down: ", sum_top_down(5))   # Top-down:  15
print("Bottom-up:", sum_bottom_up(5))  # Bottom-up: 15
```

```javascript
// Parameterized (top-down accumulator) vs Functional (bottom-up return)
function sumTopDown(n, acc = 0) {
    if (n === 0) return acc;
    return sumTopDown(n - 1, acc + n);
}

function sumBottomUp(n) {
    if (n === 0) return 0;
    return n + sumBottomUp(n - 1);
}

console.log("Top-down: ", sumTopDown(5));   // Top-down:  15
console.log("Bottom-up:", sumBottomUp(5));  // Bottom-up: 15
```

- **Strength — Knowing both styles gives you architectural choice.** Use Functional for counting/optimization/DP and tree aggregations; use Parameterized for collecting root-to-leaf paths and tail-call conversion.
- **Weakness — Mixing both styles accidentally.** Carrying an accumulator *and* trying to combine return values simultaneously is a classic source of double-counting bugs.

> **Tip**
>
> If a problem asks for **a single number/boolean** (min cost, max height, count of ways, `True`/`False`), default to **Functional (Bottom-Up)** first — it is cleaner and immediately memoizable. If it asks to **collect all paths/combinations**, default to **Parameterized (Top-Down)** with a `path` parameter.

### Questions

1. Maximum Element in an Array (Top-Down vs Bottom-Up)

```text
Given a non-empty array of integers arr, return its maximum value using recursion.
Example: arr = [3, 9, 2, 14, 6] -> 14
```

#### 1. Parameterized (Top-Down Accumulator)

Carries `best_so_far` downward as a parameter; when `i == len(arr)`, `best_so_far` is the final answer.

```python
# Approach: Parameterized Top-Down Accumulator
# Contract: max_top_down(arr, i, best) returns max of best and arr[i:].
def max_top_down(arr, i=0, best=None):
    if best is None:
        best = arr[0]
    if i == len(arr):
        return best
    return max_top_down(arr, i + 1, max(best, arr[i]))


print(max_top_down([3, 9, 2, 14, 6]))  # 14
print(max_top_down([-8, -3, -10]))     # -3

# Time Complexity: O(N) - visits each element once.
# Space Complexity: O(N) - call stack depth is N.
```

```javascript
// Approach: Parameterized Top-Down Accumulator
function maxTopDown(arr, i = 0, best = arr[0]) {
    if (i === arr.length) return best;
    return maxTopDown(arr, i + 1, Math.max(best, arr[i]));
}

console.log(maxTopDown([3, 9, 2, 14, 6]));  // 14
console.log(maxTopDown([-8, -3, -10]));     // -3

// Time Complexity: O(N) - linear pass.
// Space Complexity: O(N) - stack depth N.
```

#### 2. Functional (Bottom-Up Return)

Computes the maximum of the suffix `arr[i+1:]` via return value, then returns `max(arr[i], rest_max)`.

```python
# Approach: Functional Bottom-Up Return
# Contract: max_bottom_up(arr, i) returns max value in arr[i:].
def max_bottom_up(arr, i=0):
    if i == len(arr) - 1:
        return arr[i]
    rest_max = max_bottom_up(arr, i + 1)
    return arr[i] if arr[i] > rest_max else rest_max


print(max_bottom_up([3, 9, 2, 14, 6]))  # 14
print(max_bottom_up([-8, -3, -10]))     # -3

# Time Complexity: O(N) - visits each index once.
# Space Complexity: O(N) - call stack depth is N.
```

```javascript
// Approach: Functional Bottom-Up Return
function maxBottomUp(arr, i = 0) {
    if (i === arr.length - 1) return arr[i];
    const restMax = maxBottomUp(arr, i + 1);
    return arr[i] > restMax ? arr[i] : restMax;
}

console.log(maxBottomUp([3, 9, 2, 14, 6]));  // 14
console.log(maxBottomUp([-8, -3, -10]));     // -3

// Time Complexity: O(N) - linear traversal.
// Space Complexity: O(N) - call stack depth N.
```

> **Interactive animation:** `q-max-two-styles`

2. Reverse an Integer's Digits Without Strings

```text
Given a non-negative integer n, return the integer formed by reversing its base-10 digits.
Example: n = 1234 -> 4321
```

#### 1. Top-Down Accumulator Shift (`acc * 10 + n % 10`)

Notice how cleanly Parameterized recursion solves this: shifting `acc` left by one decimal place and adding `n % 10` avoids needing to know how many digits remain!

```python
# Approach: Parameterized Decimal Accumulator
# Contract: reverse_int(n, acc) reverses digits of n onto the right end of acc.
def reverse_int(n, acc=0):
    if n == 0:
        return acc
    return reverse_int(n // 10, acc * 10 + (n % 10))


print(reverse_int(1234))  # 4321
print(reverse_int(5070))  # 705

# Time Complexity: O(D) where D is the number of decimal digits.
# Space Complexity: O(D) - one stack frame per digit.
```

```javascript
// Approach: Parameterized Decimal Accumulator
function reverseInt(n, acc = 0) {
    if (n === 0) return acc;
    return reverseInt(Math.floor(n / 10), acc * 10 + (n % 10));
}

console.log(reverseInt(1234));  // 4321
console.log(reverseInt(5070));  // 705

// Time Complexity: O(D) - one frame per decimal digit.
// Space Complexity: O(D) - stack depth equals digit count.
```

> **Interactive animation:** `q-reverse-int`

3. Collect All Indices Matching Target (Parameterized Accumulator vs Functional List)

```text
Given an array arr and a target value, return all indices where arr[i] == target.
Example: arr = [5, 2, 7, 2, 9, 2], target = 2 -> [1, 3, 5]
```

#### 1. Parameterized Shared Accumulator

Carries one shared `acc` list downward so every match appends in `O(1)` — avoiding repeated list concatenation!

```python
# Approach: Parameterized Accumulator Collection (O(N))
def all_indices_param(arr, target):
    acc = []

    def walk(i):
        if i == len(arr):
            return
        if arr[i] == target:
            acc.append(i)
        walk(i + 1)

    walk(0)
    return acc


print(all_indices_param([5, 2, 7, 2, 9, 2], 2))  # [1, 3, 5]

# Time Complexity: O(N) - O(1) amortized append per match.
# Space Complexity: O(N) - call stack depth N + accumulator list.
```

```javascript
// Approach: Parameterized Accumulator Collection (O(N))
function allIndicesParam(arr, target) {
    const acc = [];
    function walk(i) {
        if (i === arr.length) return;
        if (arr[i] === target) acc.push(i);
        walk(i + 1);
    }
    walk(0);
    return acc;
}

console.log(allIndicesParam([5, 2, 7, 2, 9, 2], 2));  // [ 1, 3, 5 ]

// Time Complexity: O(N) - single pass with O(1) push.
// Space Complexity: O(N) - stack depth N + result array.
```

#### 2. Pure Functional Return Assembly

Builds and returns sub-lists upward without mutating any external state — pure, but prepending `[i] + rest` allocates fresh lists on each match.

```python
# Approach: Pure Functional Return Assembly
def all_indices_func(arr, target, i=0):
    if i == len(arr):
        return []
    rest = all_indices_func(arr, target, i + 1)
    return ([i] + rest) if arr[i] == target else rest


print(all_indices_func([5, 2, 7, 2, 9, 2], 2))  # [1, 3, 5]

# Time Complexity: O(N^2) worst-case if all elements match (list copies); O(N) for sparse matches.
# Space Complexity: O(N) - call stack depth N.
```

```javascript
// Approach: Pure Functional Return Assembly
function allIndicesFunc(arr, target, i = 0) {
    if (i === arr.length) return [];
    const rest = allIndicesFunc(arr, target, i + 1);
    return arr[i] === target ? [i, ...rest] : rest;
}

console.log(allIndicesFunc([5, 2, 7, 2, 9, 2], 2));  // [ 1, 3, 5 ]

// Time Complexity: O(N^2) worst-case due to array spread copying per match.
// Space Complexity: O(N) - stack depth N.
```

> **Interactive animation:** `q-all-indices-styles`

4. Minimum Cost Climbing Stairs — Why Functional Style Unlocks Memoization

```text
Each step i has a cost[i]. Starting at step 0 or 1, you can climb 1 or 2 steps at a time.
Return the minimum total cost to reach past the last step.
Example: cost = [10, 15, 20] -> 15 (start at index 1, pay 15, jump 2 to finish)
```

#### 1. Functional Return `min_cost(i)` (1-Line Memoizable!)

Because `dfs(i)` returns the minimum cost *from index `i` to the top* with zero running-sum parameter, caching `memo[i]` works immediately in `O(N)`!

```python
# Approach: Functional Return Style (Directly Memoizable!)
# Contract: dfs(i) returns min cost to reach top starting AT step i.
def min_cost_stairs(cost):
    memo = {}

    def dfs(i):
        if i >= len(cost):
            return 0
        if i not in memo:
            memo[i] = cost[i] + min(dfs(i + 1), dfs(i + 2))
        return memo[i]

    return min(dfs(0), dfs(1))


print(min_cost_stairs([10, 15, 20]))                        # 15
print(min_cost_stairs([1, 100, 1, 1, 1, 100, 1, 1, 100, 1]))  # 6

# Time Complexity: O(N) - N unique index states cached cleanly.
# Space Complexity: O(N) - memo table + call stack depth N.
```

```javascript
// Approach: Functional Return Style (Directly Memoizable!)
function minCostStairs(cost) {
    const memo = new Array(cost.length).fill(-1);
    function dfs(i) {
        if (i >= cost.length) return 0;
        if (memo[i] === -1) {
            memo[i] = cost[i] + Math.min(dfs(i + 1), dfs(i + 2));
        }
        return memo[i];
    }
    return Math.min(dfs(0), dfs(1));
}

console.log(minCostStairs([10, 15, 20]));                         // 15
console.log(minCostStairs([1, 100, 1, 1, 1, 100, 1, 1, 100, 1])); // 6

// Time Complexity: O(N) - each step index solved once.
// Space Complexity: O(N) - memo array + stack depth N.
```

> **Interactive animation:** `q-min-cost-functional`

---

<a id="8-recursion-on-arrays-and-strings"></a>

## 8. Recursion on Arrays & Strings

### Theory

- **Pointer Passing** `O(1) per call` <!-- great -->
- **Slicing `arr[1:]`** `O(N^2) hidden trap!` <!-- bad -->
- **Two-Pointer** `Shrink both ends` <!-- good -->

Arrays and strings are contiguous sequences, so shrinking them recursively comes down to **narrowing index bounds** `(i)` or `(left, right)` rather than physically copying slices on every recursive call.

1. **Never Slice Inside a Recursive Call Unless Necessary:** Writing `f(arr[1:])` or `f(s[1:-1])` copies `O(N)` characters on *every* frame, turning an `O(N)` algorithm into an accidental `O(N^2)` time and `O(N^2)` memory disaster. Pass integer indices `i` (or `left, right`) instead!
2. **Single-Index Suffix Pattern `f(arr, i)`:** Represents the virtual subarray `arr[i:]`. Base case is `i == len(arr)` (empty suffix) or `i == len(arr) - 1` (single element).
3. **Two-Pointer Converging Pattern `f(s, left, right)`:** Represents the virtual slice `s[left..right]`. Base case is `left >= right` (0 or 1 element left in the middle). Ideal for palindromes, in-place reversal, and binary search.
4. **Immutable Strings vs Mutable Lists:** In Python and JavaScript, strings are immutable. When recursively building a modified string, collect characters into a list/array and `"".join(...)` once at the end, or return a built list — avoid repeated `s = s + ch` inside deep chains.

#### The Hidden `O(N^2)` Slicing Trap vs Index Pointers

```text
BAD: Slicing copies every call             GOOD: Passing index `i` (zero copies)
sum_slice([1,2,3,4])   copies 3 elems      sum_idx(arr, 0)   passes integer 0
  sum_slice([2,3,4])   copies 2 elems        sum_idx(arr, 1) passes integer 1
    sum_slice([3,4])   copies 1 elem           sum_idx(arr, 2) passes integer 2
Total copied: N(N-1)/2 = O(N^2)!           Total work: N * O(1) = O(N)!
```

> **Analogy** 🎬
>
> **Picture it — Reading a book with two bookmarks**
>
> If you want to check whether a chapter reads the same forwards and backwards, you do not photocopy the entire chapter minus the first and last page on every step (`s[1:-1]`). You move two bookmarks (`left` and `right`) inward on the **same** book.

> **Interactive animation:** `rec-array-pointers`

```python
# Compare O(N) two-pointer recursion on strings (zero slicing)
def is_palindrome(s, left=0, right=None):
    if right is None:
        right = len(s) - 1
    # Base case: 0 or 1 character left in the middle
    if left >= right:
        return True
    # Mismatch short-circuits immediately
    if s[left] != s[right]:
        return False
    return is_palindrome(s, left + 1, right - 1)


print(is_palindrome("racecar"))  # True
print(is_palindrome("abba"))     # True
print(is_palindrome("robot"))    # False
```

```javascript
// Compare O(N) two-pointer recursion on strings (zero slicing)
function isPalindrome(s, left = 0, right = s.length - 1) {
    // Base case: 0 or 1 character left in the middle
    if (left >= right) return true;
    // Mismatch short-circuits immediately
    if (s[left] !== s[right]) return false;
    return isPalindrome(s, left + 1, right - 1);
}

console.log(isPalindrome("racecar"));  // true
console.log(isPalindrome("abba"));     // true
console.log(isPalindrome("robot"));    // false
```

- **Strength — Index boundaries turn any slice view into O(1) state.** You also make the function ready for memoization using `(left, right)` integer keys.
- **Weakness — Extra helper signature.** Public APIs usually take `(s)` rather than `(s, left, right)`, so wrap the index helper cleanly inside the outer function.

> **Warning**
>
> In interviews, writing `s[1:]` in a recursive string function almost always triggers an immediate follow-up: *"What is the true time complexity of slicing on every call?"* Pass `(i)` or `(left, right)` from the start.

### Questions

1. Check Whether a String Is a Palindrome (Slicing vs Two-Pointer Indices)

```text
Given a string s, return True if s reads the same forward and backward, else False.
Example: s = "madam" -> True; s = "hello" -> False
```

#### 1. Naive String Slicing

Readable one-liner, but `s[1:-1]` allocates a fresh copy of length `N - 2, N - 4, ...` on every call.

```python
# Approach: Naive String Slicing (Anti-Pattern for Large Inputs)
# Contract: is_pal_slice(s) returns True iff s is a palindrome.
def is_pal_slice(s):
    if len(s) <= 1:
        return True
    if s[0] != s[-1]:
        return False
    # O(N) copy per recursive call -> O(N^2) total time & memory
    return is_pal_slice(s[1:-1])


print(is_pal_slice("madam"))  # True
print(is_pal_slice("hello"))  # False

# Time Complexity: O(N^2) - slicing copies O(N) chars across N/2 frames.
# Space Complexity: O(N^2) - all live sliced copies sit on the call stack.
```

```javascript
// Approach: Naive String Slicing (Anti-Pattern for Large Inputs)
function isPalSlice(s) {
    if (s.length <= 1) return true;
    if (s[0] !== s[s.length - 1]) return false;
    return isPalSlice(s.slice(1, -1));
}

console.log(isPalSlice("madam"));  // true
console.log(isPalSlice("hello"));  // false

// Time Complexity: O(N^2) - slicing copies substrings repeatedly.
// Space Complexity: O(N^2) - copies held across N/2 active frames.
```

#### 2. Two-Pointer Index Recursion

Passes `(left, right)` indices on the original string — zero allocations, strict `O(N)` time.

```python
# Approach: Two-Pointer Index Recursion (Optimal Recursive)
# Contract: helper(l, r) returns True iff s[l..r] is a palindrome.
def is_pal_indices(s):
    def helper(l, r):
        if l >= r:
            return True
        if s[l] != s[r]:
            return False
        return helper(l + 1, r - 1)

    return helper(0, len(s) - 1)


print(is_pal_indices("madam"))  # True
print(is_pal_indices("hello"))  # False

# Time Complexity: O(N) - compares at most N / 2 pairs in O(1) each.
# Space Complexity: O(N) - N / 2 stack frames (no substring copies).
```

```javascript
// Approach: Two-Pointer Index Recursion (Optimal Recursive)
function isPalIndices(s) {
    function helper(l, r) {
        if (l >= r) return true;
        if (s[l] !== s[r]) return false;
        return helper(l + 1, r - 1);
    }
    return helper(0, s.length - 1);
}

console.log(isPalIndices("madam"));  // true
console.log(isPalIndices("hello"));  // false

// Time Complexity: O(N) - at most N / 2 constant-time comparisons.
// Space Complexity: O(N) - stack depth N / 2.
```

> **Interactive animation:** `q-palindrome-compare`

2. Remove All Adjacent Duplicate Characters Recursively (Index + Output Stack)

```text
Given a string s, remove every consecutive duplicate character so only one remains from each run.
Example: s = "aaabbcddd" -> "abcd"
```

#### 1. Index-Driven Recursive Run Compression

Walks index `i` across `s` without slicing, appending `s[i]` to a result list only when it differs from the previous character.

```python
# Approach: Index-Driven String Filtering
# Contract: dedup_runs(s, i, out) appends non-repeating chars from s[i:] into out.
def dedup_runs(s):
    out = []

    def walk(i):
        if i == len(s):
            return
        if not out or out[-1] != s[i]:
            out.append(s[i])
        walk(i + 1)

    walk(0)
    return "".join(out)


print(dedup_runs("aaabbcddd"))  # abcd
print(dedup_runs("a"))          # a

# Time Complexity: O(N) - visits each character once + single O(N) join.
# Space Complexity: O(N) - recursion stack depth N + output buffer.
```

```javascript
// Approach: Index-Driven String Filtering
function dedupRuns(s) {
    const out = [];
    function walk(i) {
        if (i === s.length) return;
        if (out.length === 0 || out[out.length - 1] !== s[i]) {
            out.push(s[i]);
        }
        walk(i + 1);
    }
    walk(0);
    return out.join("");
}

console.log(dedupRuns("aaabbcddd"));  // abcd
console.log(dedupRuns("a"));          // a

// Time Complexity: O(N) - single pass with O(1) push and final join.
// Space Complexity: O(N) - call stack depth N + output array.
```

> **Interactive animation:** `q-dedup-runs`

3. Reverse an Array In-Place Using Two-Pointer Recursion

```text
Given an array arr, reverse its elements in-place using two converging index pointers
(left, right) without allocating any new array.
Example: [1, 2, 3, 4, 5] -> [5, 4, 3, 2, 1]
```

#### 1. Converging Two-Pointer Swap

Swaps `arr[left]` and `arr[right]` and recurses inward on `(left + 1, right - 1)` until `left >= right`.

```python
# Approach: Two-Pointer In-Place Recursive Swap
# Contract: reverse_in_place(arr, l, r) reverses arr[l..r] in place.
def reverse_in_place(arr, l=0, r=None):
    if r is None:
        r = len(arr) - 1
    if l >= r:
        return arr
    arr[l], arr[r] = arr[r], arr[l]
    return reverse_in_place(arr, l + 1, r - 1)


nums = [1, 2, 3, 4, 5]
print(reverse_in_place(nums))  # [5, 4, 3, 2, 1]

# Time Complexity: O(N) - performs N / 2 in-place swaps.
# Space Complexity: O(N) - N / 2 recursion frames (zero heap array copies).
```

```javascript
// Approach: Two-Pointer In-Place Recursive Swap
function reverseInPlace(arr, l = 0, r = arr.length - 1) {
    if (l >= r) return arr;
    [arr[l], arr[r]] = [arr[r], arr[l]];
    return reverseInPlace(arr, l + 1, r - 1);
}

const nums = [1, 2, 3, 4, 5];
console.log(reverseInPlace(nums));  // [ 5, 4, 3, 2, 1 ]

// Time Complexity: O(N) - N / 2 swaps.
// Space Complexity: O(N) - stack depth N / 2.
```

> **Interactive animation:** `q-reverse-array-2ptr`

4. Replace All Occurrences of `'pi'` With `'3.14'` Without String Slicing

```text
Given a string s, replace every occurrence of substring "pi" with "3.14" using recursion
and index pointers (no slicing copies and no built-in .replace()).
Example: s = "xpipix" -> "x3.143.14x"
```

#### 1. Index-Pointer + Mutable Output Buffer

Checks `s[i:i+2] == "pi"` by direct indexing (`s[i] == 'p' and s[i+1] == 'i'`), appends to a buffer, advances by `i + 2` (or `i + 1`), and joins once at the end.

```python
# Approach: Zero-Slicing Index Scan + Buffer Join
# Contract: replace_pi(s) replaces every "pi" with "3.14" in O(N) time.
def replace_pi(s):
    out = []

    def walk(i):
        if i >= len(s):
            return
        if i + 1 < len(s) and s[i] == "p" and s[i + 1] == "i":
            out.append("3.14")
            walk(i + 2)
        else:
            out.append(s[i])
            walk(i + 1)

    walk(0)
    return "".join(out)


print(replace_pi("xpipix"))   # x3.143.14x
print(replace_pi("pip"))      # 3.14p

# Time Complexity: O(N) - single index pass + single O(N) join.
# Space Complexity: O(N) - recursion stack + output buffer.
```

```javascript
// Approach: Zero-Slicing Index Scan + Buffer Join
function replacePi(s) {
    const out = [];
    function walk(i) {
        if (i >= s.length) return;
        if (i + 1 < s.length && s[i] === "p" && s[i + 1] === "i") {
            out.push("3.14");
            walk(i + 2);
        } else {
            out.push(s[i]);
            walk(i + 1);
        }
    }
    walk(0);
    return out.join("");
}

console.log(replacePi("xpipix"));  // x3.143.14x
console.log(replacePi("pip"));     // 3.14p

// Time Complexity: O(N) - inspects each char once.
// Space Complexity: O(N) - stack depth up to N + output array.
```

> **Interactive animation:** `q-replace-pi-index`

---

<a id="9-binary-branching-and-recursion-trees"></a>

## 9. Binary Branching & Recursion Trees

### Theory

- **Calls per Frame** `2 or more (b >= 2)` <!-- ok -->
- **Tree Width** `O(b^depth) — Time` <!-- bad -->
- **Tree Height** `O(depth) — Space` <!-- great -->

When a single frame makes **two or more** recursive calls (like `fib(n - 1) + fib(n - 2)`), execution no longer forms a straight chain — it explodes into a **Recursion Tree**. Understanding the difference between the **tree's total nodes** and its **maximum height** is the single most important insight for branching recursion.

1. **Depth-First Exploration Order:** The CPU has only one call stack, so it **does NOT run both branches in parallel**. It fully explores the entire left subtree down to its leaves, unwinds back to the parent, and *only then* begins the right subtree!
2. **Why Space Is Height, Not Total Nodes:** Once the left subtree finishes, every one of its stack frames is **popped and reclaimed** before the right subtree reuses that exact same stack memory. That is why Fibonacci takes `O(2^N)` **Time** (total nodes visited) yet only `O(N)` **Space** (tallest single path alive at once)!
3. **Exponential Blowup (`b^d`):** Every extra level multiplies the number of calls by the branching factor `b`. At `b = 2` and `d = 40`, `2^40` is over **1 trillion calls** — completely unusable unless pruned or memoized.
4. **Spotting Overlapping Subproblems Visually:** Drawing just 4 levels of `fib(5)` immediately reveals `fib(3)` computed twice and `fib(2)` computed three times — the visual trigger for Memoization (Topic 30).

#### Depth-First Execution Order vs Simultaneous Stack Memory on `fib(4)`

```text
Recursion Tree (9 total calls = Time)      Max Stack Alive at Once (height = 4 = Space)
              fib(4)                       1. [fib(4), fib(3), fib(2), fib(1)] -> depth 4
             /      \                      2. fib(1) pops, fib(0) pushes -> depth 4
         fib(3)     fib(2)                 3. left side of fib(4) ALL POPPED!
         /    \     /    \                 4. Now [fib(4), fib(2), fib(1)] -> depth 3
      fib(2) fib(1) f(1) f(0)              Notice: fib(3)'s frames are GONE when fib(2) runs!
      /    \
    f(1)  f(0)
```

> **Analogy** 🎬
>
> **Picture it — Exploring a branching maze with one ball of string**
>
> The **total distance you walk** exploring every corridor is **Time (`O(2^N)`)**. The **longest piece of string** ever unrolled at one moment is **Space (`O(N)`)**, because you rewind the string back to every junction before walking down the next branch.

> **Interactive animation:** `rec-binary-tree-calls`

```python
# Count exact recursive calls made by naive Fibonacci
calls = 0

def fib_count(n):
    global calls
    calls += 1
    if n <= 1:
        return n
    return fib_count(n - 1) + fib_count(n - 2)


for k in [4, 6, 10]:
    calls = 0
    val = fib_count(k)
    print(f"fib({k}) = {val}, total calls = {calls}")
# fib(4) = 3, total calls = 9
# fib(6) = 8, total calls = 25
# fib(10) = 55, total calls = 177
```

```javascript
// Count exact recursive calls made by naive Fibonacci
let calls = 0;

function fibCount(n) {
    calls++;
    if (n <= 1) return n;
    return fibCount(n - 1) + fibCount(n - 2);
}

for (const k of [4, 6, 10]) {
    calls = 0;
    const val = fibCount(k);
    console.log(`fib(${k}) = ${val}, total calls = ${calls}`);
}
// fib(4) = 3, total calls = 9
// fib(6) = 8, total calls = 25
// fib(10) = 55, total calls = 177
```

- **Strength — Natural expression of choice & decomposition.** Binary trees, subsets, divide-and-conquer, and recurrence definitions all branch cleanly.
- **Weakness — Silent exponential explosion.** Calling the same subproblem twice (for example, writing `fast_pow(x, n//2) * fast_pow(x, n//2)` instead of storing `half`) destroys `O(log N)` performance and turns it into `O(N)`!

> **Warning**
>
> **Never write `f(n // 2) * f(n // 2)`!** Calling a recursive function twice with identical arguments spawns two identical subtrees, doubling work at every level (`2^(log2 N) = N`). Always store `half = f(n // 2)` in a local variable first.

### Questions

1. Fibonacci Numbers — Naive Tree vs Linear Pair Recursion

```text
Compute the n-th Fibonacci number where F(0) = 0, F(1) = 1, and F(n) = F(n - 1) + F(n - 2).
Example: n = 7 -> 13
```

#### 1. Naive Binary Branching

Directly translates the recurrence with two recursive calls per frame, creating `~1.618^N` calls.

```python
# Approach: Naive Binary Branching
# Contract: fib_naive(n) returns the n-th Fibonacci number.
def fib_naive(n):
    if n <= 1:
        return n
    return fib_naive(n - 1) + fib_naive(n - 2)


print(fib_naive(7))   # 13
print(fib_naive(10))  # 55

# Time Complexity: O(phi^N) (~1.618^N, bounded by O(2^N)) due to duplicate subtrees.
# Space Complexity: O(N) - max stack depth along the left spine.
```

```javascript
// Approach: Naive Binary Branching
function fibNaive(n) {
    if (n <= 1) return n;
    return fibNaive(n - 1) + fibNaive(n - 2);
}

console.log(fibNaive(7));   // 13
console.log(fibNaive(10));  // 55

// Time Complexity: O(1.618^N) - exponential duplicate subproblems.
// Space Complexity: O(N) - maximum recursion depth is N.
```

#### 2. Linear Pair-Returning Recursion

Eliminates binary branching completely by having each call return **both** `(F(n), F(n - 1))` in one single downward chain!

```python
# Approach: Single-Branch Tuple Return
# Contract: fib_pair(n) returns (F(n), F(n - 1)) in a single linear chain.
def fib_fast_rec(n):
    if n == 0:
        return 0

    def pair(k):
        if k == 1:
            return (1, 0)
        prev, prev2 = pair(k - 1)
        return (prev + prev2, prev)

    return pair(n)[0]


print(fib_fast_rec(7))   # 13
print(fib_fast_rec(30))  # 832040

# Time Complexity: O(N) - only 1 recursive call per frame!
# Space Complexity: O(N) - linear call stack of depth N.
```

```javascript
// Approach: Single-Branch Tuple Return
function fibFastRec(n) {
    if (n === 0) return 0;
    function pair(k) {
        if (k === 1) return [1, 0];
        const [prev, prev2] = pair(k - 1);
        return [prev + prev2, prev];
    }
    return pair(n)[0];
}

console.log(fibFastRec(7));   // 13
console.log(fibFastRec(30));  // 832040

// Time Complexity: O(N) - single recursive call per step.
// Space Complexity: O(N) - call stack depth N.
```

> **Interactive animation:** `q-fib-branch-vs-linear`

2. Count Ways to Reach Bottom-Right of a Grid (Right or Down Only)

```text
Starting at (0, 0) in an m x n grid, you can move only Right or Down.
Count the total unique paths to reach (m - 1, n - 1).
Example: m = 3, n = 3 -> 6
```

#### 1. Pure Two-Branch Grid Recursion

Every cell branches into `paths(r + 1, c)` (Down) and `paths(r, c + 1)` (Right), forming a binary recursion tree of depth `M + N - 2`.

```python
# Approach: Binary Branching Grid Recursion
# Contract: grid_paths(r, c) returns unique paths from (r, c) to (m - 1, n - 1).
def unique_paths_rec(m, n):
    def dfs(r, c):
        if r == m - 1 and c == n - 1:
            return 1
        if r >= m or c >= n:
            return 0
        return dfs(r + 1, c) + dfs(r, c + 1)

    return dfs(0, 0)


print(unique_paths_rec(3, 3))  # 6
print(unique_paths_rec(2, 4))  # 4

# Time Complexity: O(2^(M + N)) - binary branching along path length M + N - 2.
# Space Complexity: O(M + N) - max call stack depth is M + N - 1.
```

```javascript
// Approach: Binary Branching Grid Recursion
function uniquePathsRec(m, n) {
    function dfs(r, c) {
        if (r === m - 1 && c === n - 1) return 1;
        if (r >= m || c >= n) return 0;
        return dfs(r + 1, c) + dfs(r, c + 1);
    }
    return dfs(0, 0);
}

console.log(uniquePathsRec(3, 3));  // 6
console.log(uniquePathsRec(2, 4));  // 4

// Time Complexity: O(2^(M + N)) - explores every path without caching.
// Space Complexity: O(M + N) - stack depth equals path length.
```

> **Interactive animation:** `q-grid-paths-tree`

3. Tribonacci Numbers — 3-Way Branching Depth vs Total Calls

```text
Tribonacci is defined by T(0) = 0, T(1) = 1, T(2) = 1, and T(n) = T(n-1) + T(n-2) + T(n-3).
Compare pure 3-way branching O(3^N) against memoized O(N) for n = 7.
Example: n = 7 -> 24
```

#### 1. Pure 3-Way Branching Tree

Each frame makes 3 recursive calls (`b = 3`), causing explosive `O(3^N)` time while peak call-stack depth remains `O(N)`.

```python
# Approach: Pure 3-Way Branching Recursion
def tribonacci_naive(n):
    if n == 0:
        return 0
    if n <= 2:
        return 1
    return tribonacci_naive(n - 1) + tribonacci_naive(n - 2) + tribonacci_naive(n - 3)


print(tribonacci_naive(7))  # 24

# Time Complexity: O(3^N) - ternary recursion tree without caching.
# Space Complexity: O(N) - max stack depth along n-1 spine.
```

```javascript
// Approach: Pure 3-Way Branching Recursion
function tribonacciNaive(n) {
    if (n === 0) return 0;
    if (n <= 2) return 1;
    return tribonacciNaive(n - 1) + tribonacciNaive(n - 2) + tribonacciNaive(n - 3);
}

console.log(tribonacciNaive(7));  // 24

// Time Complexity: O(3^N) - 3-way exponential tree.
// Space Complexity: O(N) - stack height N.
```

#### 2. Memoized 3-Way DAG

Caches every state `0..n` so 3-way branching collapses from `O(3^N)` straight to `O(N)`.

```python
# Approach: Memoized Tribonacci DAG
def tribonacci_memo(n, memo=None):
    if memo is None:
        memo = {0: 0, 1: 1, 2: 1}
    if n not in memo:
        memo[n] = tribonacci_memo(n - 1, memo) + tribonacci_memo(n - 2, memo) + tribonacci_memo(n - 3, memo)
    return memo[n]


print(tribonacci_memo(7))   # 24
print(tribonacci_memo(25))  # 1389537

# Time Complexity: O(N) - each state solved once.
# Space Complexity: O(N) - memo cache + stack depth N.
```

```javascript
// Approach: Memoized Tribonacci DAG
function tribonacciMemo(n, memo = { 0: 0, 1: 1, 2: 1 }) {
    if (!(n in memo)) {
        memo[n] = tribonacciMemo(n - 1, memo) + tribonacciMemo(n - 2, memo) + tribonacciMemo(n - 3, memo);
    }
    return memo[n];
}

console.log(tribonacciMemo(7));   // 24
console.log(tribonacciMemo(25));  // 1389537

// Time Complexity: O(N) - linear unique states.
// Space Complexity: O(N) - cache + recursion stack.
```

> **Interactive animation:** `q-tribonacci-3way`

---

<a id="10-time-and-space-complexity-of-recursion"></a>

## 10. Time & Space Complexity of Recursion

### Theory

- **Time Formula** `Sum of work over all calls` <!-- great -->
- **Space Formula** `Max stack depth * frame size` <!-- great -->
- **Quick Shortcut** `Branches^Depth * Work` <!-- good -->

You do not need heavy calculus to calculate the Time and Space complexity of 95% of recursive algorithms. Two visual rules over the **Recursion Tree** handle almost every problem you will ever encounter.

1. **Universal Time Formula:** `Total Time = Sum over every node in the recursion tree of (local non-recursive work done inside that node)`. When every node does the same `O(W)` work, this simplifies cleanly to **`Total Nodes × O(W)`**.
2. **Universal Space Formula:** `Total Auxiliary Space = (Maximum Root-to-Leaf Depth of the Recursion Tree) × (Local Memory Allocated per Frame) + (Any Shared Structures like Memo Tables)`. Remember: sibling branches **reuse** stack memory!
3. **The 5 Classic Complexity Shapes to Memorize:**
   - **Shrink by 1, 1 branch** (`T(n) = T(n-1) + O(1)`): `N` nodes, depth `N` → **Time `O(N)`, Space `O(N)`**.
   - **Shrink by half, 1 branch** (`T(n) = T(n/2) + O(1)`): `log N` nodes, depth `log N` → **Time `O(log N)`, Space `O(log N)`** (Binary Search, Fast Power).
   - **Shrink by half, 2 branches, `O(1)` work** (`T(n) = 2T(n/2) + O(1)`): `2N - 1` nodes, depth `log N` → **Time `O(N)`, Space `O(log N)`** (Balanced Binary Tree traversal).
   - **Shrink by half, 2 branches, `O(n)` work** (`T(n) = 2T(n/2) + O(n)`): `log N` levels × `O(N)` work per level → **Time `O(N log N)`, Space `O(N)` or `O(log N)`** (Merge Sort).
   - **Shrink by 1, `b` branches, `O(1)` work** (`T(n) = b·T(n-1) + O(1)`): `O(b^N)` nodes, depth `N` → **Time `O(b^N)`, Space `O(N)`** (Subsets, Fibonacci).
4. **Watch Out for Hidden Per-Node Work:** Copying a `path` of length `N` at every leaf of a subset tree multiplies `2^N` leaves by `O(N)` copy work → `O(N · 2^N)` time! Always check whether the work happens at **every node** or **only at the leaves**.

#### Reading Time & Space Straight Off a Recursion Tree

```text
Merge Sort: T(N) = 2*T(N/2) + O(N)
Level 0:            [   N   ]                  -> work = N
                   /         \
Level 1:       [ N/2 ]     [ N/2 ]             -> work = N/2 + N/2 = N
               /    \       /    \
Level 2:    [N/4]  [N/4] [N/4]  [N/4]          -> work = 4 * N/4 = N
   ...
Level logN: [1] [1] ... [1] (N leaves)         -> work = N

Number of levels = log2(N) + 1
Work per level   = N
Total Time       = N * log2(N) = O(N log N)!
```

> **Analogy** 🎬
>
> **Picture it — Paying a company of contractors**
>
> **Time Complexity** is the company's total payroll across every contractor who ever worked (every node in the org chart). **Space Complexity** is the number of chairs needed along the deepest chain of command currently on a phone call at the same instant.

> **Interactive animation:** `rec-complexity-tree`

```python
# Compare call counts across the 4 fundamental recurrence shapes for N = 16
def count_linear(n):
    return 1 if n <= 1 else 1 + count_linear(n - 1)

def count_log(n):
    return 1 if n <= 1 else 1 + count_log(n // 2)

def count_tree_linear(n):
    return 1 if n <= 1 else 1 + count_tree_linear(n // 2) + count_tree_linear(n // 2)

def count_exp(n):
    return 1 if n <= 1 else 1 + count_exp(n - 1) + count_exp(n - 1)


n = 16
print("T(n-1)      calls:", count_linear(n))       # T(n-1)      calls: 16
print("T(n/2)      calls:", count_log(n))          # T(n/2)      calls: 5
print("2*T(n/2)    calls:", count_tree_linear(n))  # 2*T(n/2)    calls: 31
print("2*T(n-1)    calls:", count_exp(n))          # 2*T(n-1)    calls: 65535
```

```javascript
// Compare call counts across the 4 fundamental recurrence shapes for N = 16
const countLinear = (n) => (n <= 1 ? 1 : 1 + countLinear(n - 1));
const countLog = (n) => (n <= 1 ? 1 : 1 + countLog(Math.floor(n / 2)));
const countTreeLinear = (n) => (n <= 1 ? 1 : 1 + countTreeLinear(Math.floor(n / 2)) + countTreeLinear(Math.floor(n / 2)));
const countExp = (n) => (n <= 1 ? 1 : 1 + countExp(n - 1) + countExp(n - 1));

const n = 16;
console.log("T(n-1)      calls:", countLinear(n));       // T(n-1)      calls: 16
console.log("T(n/2)      calls:", countLog(n));          // T(n/2)      calls: 5
console.log("2*T(n/2)    calls:", countTreeLinear(n));   // 2*T(n/2)    calls: 31
console.log("2*T(n-1)    calls:", countExp(n));          // 2*T(n-1)    calls: 65535
```

- **Strength — Visual tree summing works even when Master Theorem does not apply.** Uneven splits like `T(n) = T(n-1) + T(n-2)` or pruning trees can still be estimated cleanly by counting nodes per level.
- **Weakness — Forgetting hidden work inside built-ins.** Slicing, string concatenation, or copying a subset inside a base case can quietly add a factor of `N`.

> **Interview**
>
> Always state **both** Time and Space cleanly and mention **whether Space includes output storage**: *"Time is `O(N · 2^N)` because there are `2^N` subsets and copying each takes up to `O(N)`. Auxiliary stack space is `O(N)` (excluding the `O(N · 2^N)` output list)."*

### Questions

1. Identify Time & Space Complexity of Tricky Double-Call Bug

```text
Compare two recursive implementations of finding the maximum of arr[l..r]:
(a) Calling helper twice on the same subrange by mistake vs
(b) Splitting into left half [l..mid] and right half [mid+1..r].
Example: arr = [5, 1, 9, 3, 7, 2, 8, 4] -> 9
```

#### 1. Divide-and-Conquer Halving `2*T(N/2) + O(1)`

Each call splits the range in half and does `O(1)` comparison on return. Total nodes across the tree is `2N - 1 = O(N)`, and tree height is `O(log N)` — strictly better stack space than linear `O(N)` recursion!

```python
# Approach: Balanced Divide-and-Conquer Max
# Recurrence: T(N) = 2*T(N/2) + O(1) -> Time O(N), Stack Space O(log N).
def max_dnc(arr, l=0, r=None):
    if r is None:
        r = len(arr) - 1
    if l == r:
        return arr[l]
    mid = (l + r) // 2
    left_max = max_dnc(arr, l, mid)
    right_max = max_dnc(arr, mid + 1, r)
    return left_max if left_max > right_max else right_max


print(max_dnc([5, 1, 9, 3, 7, 2, 8, 4]))  # 9

# Time Complexity: O(N) - total tree nodes = 2N - 1, O(1) work per node.
# Space Complexity: O(log N) - balanced recursion tree has logarithmic height!
```

```javascript
// Approach: Balanced Divide-and-Conquer Max
function maxDnc(arr, l = 0, r = arr.length - 1) {
    if (l === r) return arr[l];
    const mid = Math.floor((l + r) / 2);
    const leftMax = maxDnc(arr, l, mid);
    const rightMax = maxDnc(arr, mid + 1, r);
    return leftMax > rightMax ? leftMax : rightMax;
}

console.log(maxDnc([5, 1, 9, 3, 7, 2, 8, 4]));  // 9

// Time Complexity: O(N) - visits 2N - 1 tree nodes, O(1) each.
// Space Complexity: O(log N) - call stack height is log2(N).
```

> **Interactive animation:** `q-complexity-dnc-max`

2. Count Total Nodes vs Maximum Stack Depth Dynamically

```text
Instrument a branching function T(n) = T(n - 1) + T(n - 2) to measure both
total calls (Time proxy) and peak simultaneous call stack depth (Space proxy) for n = 5.
Example: n = 5 -> (value=5, total_calls=15, max_depth=5)
```

#### 1. Depth-and-Call Instrumented Runner

Tracks `cur_depth` going down and updates `max_depth` on entry, proving experimentally that `max_depth = N` even while `total_calls` grows exponentially.

```python
# Approach: Runtime Instrumentation of Calls vs Peak Stack Depth
# Goal: Verify experimentally why Time = O(2^N) while Space = O(N).
def measure_fib(n):
    stats = {"calls": 0, "max_depth": 0}

    def fib(k, depth):
        stats["calls"] += 1
        if depth > stats["max_depth"]:
            stats["max_depth"] = depth
        if k <= 1:
            return k
        return fib(k - 1, depth + 1) + fib(k - 2, depth + 1)

    val = fib(n, 1)
    return val, stats["calls"], stats["max_depth"]


print(measure_fib(5))   # (5, 15, 5)
print(measure_fib(8))   # (21, 67, 8)

# Time Complexity: O(1.618^N) - total_calls grows exponentially.
# Space Complexity: O(N) - max_depth stays strictly equal to N!
```

```javascript
// Approach: Runtime Instrumentation of Calls vs Peak Stack Depth
function measureFib(n) {
    const stats = { calls: 0, maxDepth: 0 };
    function fib(k, depth) {
        stats.calls++;
        if (depth > stats.maxDepth) stats.maxDepth = depth;
        if (k <= 1) return k;
        return fib(k - 1, depth + 1) + fib(k - 2, depth + 1);
    }
    const val = fib(n, 1);
    return [val, stats.calls, stats.maxDepth];
}

console.log(measureFib(5));  // [ 5, 15, 5 ]
console.log(measureFib(8));  // [ 21, 67, 8 ]

// Time Complexity: O(1.618^N) - exponential calls.
// Space Complexity: O(N) - peak active depth equals N.
```

> **Interactive animation:** `q-measure-calls-depth`

3. Measure Hidden Leaf-Copy Work in Subset Generation (`O(N * 2^N)` vs `O(2^N)`)

```text
Compute both (a) total recursive nodes visited and (b) total elements copied at leaves
when generating all subsets of an array of size N.
Example: N = 4 -> 16 subsets, 31 tree nodes, 32 total copied elements (= N * 2^(N-1) = O(N * 2^N))
```

#### 1. Leaf-Copy Cost Profiler

Demonstrates why copying `path[:]` at every leaf adds a factor of `N` to Time (`O(N * 2^N)`) while auxiliary stack space stays `O(N)`.

```python
# Approach: Empirical Leaf-Copy Work Counter
def profile_subset_work(n):
    stats = {"nodes": 0, "copied_elems": 0}
    path = []

    def dfs(i):
        stats["nodes"] += 1
        if i == n:
            stats["copied_elems"] += len(path)
            return
        dfs(i + 1)
        path.append(i)
        dfs(i + 1)
        path.pop()

    dfs(0)
    return stats["nodes"], stats["copied_elems"]


for size in (3, 4, 5):
    nodes, copied = profile_subset_work(size)
    print(f"N={size}: nodes={nodes}, copied_elems={copied}")
# N=3: nodes=15, copied_elems=12
# N=4: nodes=31, copied_elems=32
# N=5: nodes=63, copied_elems=80

# Time Complexity: O(N * 2^N) - total copied elements = N * 2^(N - 1).
# Space Complexity: O(N) - auxiliary stack + path (excluding output storage).
```

```javascript
// Approach: Empirical Leaf-Copy Work Counter
function profileSubsetWork(n) {
    let nodes = 0, copiedElems = 0;
    const path = [];
    function dfs(i) {
        nodes++;
        if (i === n) {
            copiedElems += path.length;
            return;
        }
        dfs(i + 1);
        path.push(i);
        dfs(i + 1);
        path.pop();
    }
    dfs(0);
    return [nodes, copiedElems];
}

for (const size of [3, 4, 5]) {
    const [nodes, copied] = profileSubsetWork(size);
    console.log(`N=${size}: nodes=${nodes}, copiedElems=${copied}`);
}
// N=3: nodes=15, copiedElems=12
// N=4: nodes=31, copiedElems=32
// N=5: nodes=63, copiedElems=80

// Time Complexity: O(N * 2^N) - leaf copying dominates node count by factor N.
// Space Complexity: O(N) - stack depth N.
```

> **Interactive animation:** `q-leaf-copy-cost`

<a id="unit-3"></a>

## Unit 3 — Everyday Recursive Patterns & Data Structures

Apply the Leap of Faith and visual models to the three places recursion shines daily: Linked Lists, Binary Trees, and Divide & Conquer — plus practical debugging habits.

---

<a id="11-linked-list-recursion"></a>

## 11. Recursion on Linked Lists

### Theory

- **Definition** `Head + Smaller List` <!-- great -->
- **Base Case** `node is None` <!-- good -->
- **Key Trick** `Rewire on unwind` <!-- great -->

A singly linked list is a **recursive data structure by definition**: a linked list is either `None` (empty) or a `Node(val, next)` where `next` is itself the head of a smaller linked list.

1. **The Linked-List Box-Reduction Lens:** Treat `head` as the single node you own and `head.next` as an already-handled smaller linked list.
2. **Pre-Work vs Post-Work on Lists:** Reading or searching forward uses **Pre-Work** (inspect `head`, then recurse on `head.next`). Reversing links or deleting from the back uses **Post-Work** (dive to the tail first, then rewire pointers as the call stack unwinds).
3. **Return the (Possibly New) Head Contract:** Whenever a recursive list function can insert, delete, or reverse nodes, define its contract as **`f(head) -> new_head_of_modified_sublist`** and always assign `head.next = f(head.next)`. That single habit handles head-deletion and pointer rewiring with zero special cases!
4. **Watch the Stack Limit:** Linked lists are linear chains, so recursion depth is `O(N)`. Fine for `N <= 1000` (or interviews), but switch to iterative two-pointer loops for production lists with `100,000+` nodes.

#### Pointer Rewiring on Unwind: Reversing `1 -> 2 -> 3`

```text
1. Dive to tail:  reverse(1) -> reverse(2) -> reverse(3) returns new_head = 3
2. Unwind at 2:   2.next is 3. Set 3.next = 2, and 2.next = None.  Now: 3 -> 2 -> None
3. Unwind at 1:   1.next is 2. Set 2.next = 1, and 1.next = None.  Now: 3 -> 2 -> 1 -> None
4. Return new_head = 3 all the way up!
```

> **Analogy** 🎬
>
> **Picture it — Turning around a conga line**
>
> Everyone has their hands on the shoulders of the person ahead. Instead of shuffling seats, you tap the person in front until the message reaches the leader at the end. Then, one by one walking backward, each person tells the person ahead of them: *"Turn around and grab MY shoulders, and I'll let go of yours."*

> **Interactive animation:** `rec-linked-list-reverse`

```python
# Clean recursive linked-list node helper + remove all occurrences of val
class ListNode:
    def __init__(self, val, nxt=None):
        self.val = val
        self.next = nxt


def from_list(arr):
    head = None
    for x in reversed(arr):
        head = ListNode(x, head)
    return head


def to_list(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out


# Contract: remove_val(head, val) returns new head with all `val` nodes removed
def remove_val(head, val):
    if head is None:
        return None
    head.next = remove_val(head.next, val)
    return head.next if head.val == val else head


print(to_list(remove_val(from_list([1, 2, 6, 3, 6]), 6)))  # [1, 2, 3]
```

```javascript
// Clean recursive linked-list node helper + remove all occurrences of val
class ListNode {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

function fromList(arr) {
    let head = null;
    for (let i = arr.length - 1; i >= 0; i--) head = new ListNode(arr[i], head);
    return head;
}

function toList(head) {
    const out = [];
    while (head) {
        out.push(head.val);
        head = head.next;
    }
    return out;
}

// Contract: removeVal(head, val) returns new head with all `val` nodes removed
function removeVal(head, val) {
    if (!head) return null;
    head.next = removeVal(head.next, val);
    return head.val === val ? head.next : head;
}

console.log(toList(removeVal(fromList([1, 2, 6, 3, 6]), 6)));  // [ 1, 2, 3 ]
```

- **Strength — Eliminates dummy-node & prev-pointer gymnastics.** Assigning `head.next = f(head.next)` makes deletion, merging, and reversal remarkably short.
- **Weakness — `O(N)` stack space.** Unlike iterative `O(1)` pointer loops, recursive list processing consumes `O(N)` stack frames.

> **Tip**
>
> In recursive linked-list reversal (`head.next.next = head; head.next = None`), **never forget `head.next = None`**. Omitting it leaves a 2-node cycle between the original first two nodes (`1 <-> 2`)!

### Questions

1. Reverse a Singly Linked List Recursively

```text
Given the head of a singly linked list, reverse the list and return its new head.
Example: 1 -> 2 -> 3 -> 4 -> None  ==>  4 -> 3 -> 2 -> 1 -> None
```

#### 1. Post-Work Pointer Rewiring

Trusts `reverse_list(head.next)` to reverse the tail and return the final `new_head`, then flips `head.next`'s pointer back to `head` and detaches `head.next`.

```python
# Approach: Post-Work Recursive Pointer Rewiring
# Contract: reverse_list(head) reverses the list starting at head and returns new head.
class Node:
    def __init__(self, val, nxt=None):
        self.val = val
        self.next = nxt


def reverse_list(head):
    # Base case: empty list or single node is already reversed
    if head is None or head.next is None:
        return head
    # Leap of faith: reverse everything after head
    new_head = reverse_list(head.next)
    # Flip the link right after head to point backward, then sever old forward link
    head.next.next = head
    head.next = None
    return new_head


# Build 1 -> 2 -> 3 -> 4 and reverse
h = Node(1, Node(2, Node(3, Node(4))))
rev = reverse_list(h)
out = []
while rev:
    out.append(rev.val)
    rev = rev.next
print(out)  # [4, 3, 2, 1]

# Time Complexity: O(N) - visits each node once on descent and once on unwind.
# Space Complexity: O(N) - N stack frames on the call stack.
```

```javascript
// Approach: Post-Work Recursive Pointer Rewiring
class Node {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

function reverseList(head) {
    if (!head || !head.next) return head;
    const newHead = reverseList(head.next);
    head.next.next = head;
    head.next = null;
    return newHead;
}

const h = new Node(1, new Node(2, new Node(3, new Node(4))));
let rev = reverseList(h);
const out = [];
while (rev) {
    out.push(rev.val);
    rev = rev.next;
}
console.log(out);  // [ 4, 3, 2, 1 ]

// Time Complexity: O(N) - each node processed once.
// Space Complexity: O(N) - call stack holds N frames.
```

> **Interactive animation:** `q-reverse-linked-list`

2. Merge Two Sorted Linked Lists

```text
Given heads of two sorted linked lists l1 and l2, merge them into one sorted linked list
by splicing existing nodes and return the merged head.
Example: l1 = [1, 3, 5], l2 = [2, 4, 6] -> [1, 2, 3, 4, 5, 6]
```

#### 1. Recursive Head Selection

Whichever head has the smaller value becomes the merged head; its `.next` is recursively assigned to the merge of the remaining nodes!

```python
# Approach: Recursive Smaller-Head Splice
# Contract: merge_two(l1, l2) returns head of sorted merged list of l1 and l2.
class Node:
    def __init__(self, val, nxt=None):
        self.val = val
        self.next = nxt


def merge_two(l1, l2):
    if l1 is None:
        return l2
    if l2 is None:
        return l1
    if l1.val <= l2.val:
        l1.next = merge_two(l1.next, l2)
        return l1
    l2.next = merge_two(l1, l2.next)
    return l2


a = Node(1, Node(3, Node(5)))
b = Node(2, Node(4, Node(6)))
m = merge_two(a, b)
res = []
while m:
    res.append(m.val)
    m = m.next
print(res)  # [1, 2, 3, 4, 5, 6]

# Time Complexity: O(M + N) - advances one node per call until one list empties.
# Space Complexity: O(M + N) - recursion stack depth up to M + N.
```

```javascript
// Approach: Recursive Smaller-Head Splice
class Node {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

function mergeTwo(l1, l2) {
    if (!l1) return l2;
    if (!l2) return l1;
    if (l1.val <= l2.val) {
        l1.next = mergeTwo(l1.next, l2);
        return l1;
    }
    l2.next = mergeTwo(l1, l2.next);
    return l2;
}

const a = new Node(1, new Node(3, new Node(5)));
const b = new Node(2, new Node(4, new Node(6)));
let m = mergeTwo(a, b);
const res = [];
while (m) {
    res.push(m.val);
    m = m.next;
}
console.log(res);  // [ 1, 2, 3, 4, 5, 6 ]

// Time Complexity: O(M + N) - every node visited once.
// Space Complexity: O(M + N) - call stack depth up to M + N.
```

> **Interactive animation:** `q-merge-sorted-lists`

3. Swap Every Two Adjacent Nodes in a Linked List (Return-New-Head Contract)

```text
Given a linked list, swap every two adjacent nodes and return the new head
(rewiring links, not modifying node values).
Example: 1 -> 2 -> 3 -> 4  ==>  2 -> 1 -> 4 -> 3
```

#### 1. Pair-Swap Box Reduction

Isolates `first = head` and `second = head.next`, trusts `swap_pairs(second.next)` for the rest of the list, rewires `first.next = swapped_rest` and `second.next = first`, and returns `second` as the new head!

```python
# Approach: Recursive Pair-Swap (Return-New-Head Contract)
class Node:
    def __init__(self, val, nxt=None):
        self.val = val
        self.next = nxt


def swap_pairs(head):
    if head is None or head.next is None:
        return head
    first = head
    second = head.next
    first.next = swap_pairs(second.next)
    second.next = first
    return second


h = Node(1, Node(2, Node(3, Node(4))))
cur = swap_pairs(h)
out = []
while cur:
    out.append(cur.val)
    cur = cur.next
print(out)  # [2, 1, 4, 3]

# Time Complexity: O(N) - visits each pair once.
# Space Complexity: O(N) - N / 2 stack frames.
```

```javascript
// Approach: Recursive Pair-Swap (Return-New-Head Contract)
class Node {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

function swapPairs(head) {
    if (!head || !head.next) return head;
    const first = head;
    const second = head.next;
    first.next = swapPairs(second.next);
    second.next = first;
    return second;
}

const h = new Node(1, new Node(2, new Node(3, new Node(4))));
let cur = swapPairs(h);
const out = [];
while (cur) { out.push(cur.val); cur = cur.next; }
console.log(out);  // [ 2, 1, 4, 3 ]

// Time Complexity: O(N) - linear pass over pairs.
// Space Complexity: O(N) - recursion depth N / 2.
```

> **Interactive animation:** `q-swap-list-pairs`

4. Remove All Nodes With Value `val` From a Linked List (Post-Work Filtering)

```text
Given the head of a linked list and an integer val, delete every node whose value equals val
(including possibly the head itself) and return the new head.
Example: 6 -> 1 -> 6 -> 3 -> 6, val = 6  ==>  1 -> 3
```

#### 1. Post-Work `head.next = remove(head.next)`

Recursively cleans the tail first, then decides whether to keep `head` or return `head.next` — handling head deletion with zero dummy node!

```python
# Approach: Post-Work Linked-List Filtering
class Node:
    def __init__(self, val, nxt=None):
        self.val = val
        self.next = nxt


def remove_elements(head, val):
    if head is None:
        return None
    head.next = remove_elements(head.next, val)
    return head.next if head.val == val else head


h = Node(6, Node(1, Node(6, Node(3, Node(6)))))
cur = remove_elements(h, 6)
out = []
while cur:
    out.append(cur.val)
    cur = cur.next
print(out)  # [1, 3]

# Time Complexity: O(N) - inspects every node once.
# Space Complexity: O(N) - call stack depth N.
```

```javascript
// Approach: Post-Work Linked-List Filtering
class Node {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

function removeElements(head, val) {
    if (!head) return null;
    head.next = removeElements(head.next, val);
    return head.val === val ? head.next : head;
}

const h = new Node(6, new Node(1, new Node(6, new Node(3, new Node(6)))));
let cur = removeElements(h, 6);
const out = [];
while (cur) { out.push(cur.val); cur = cur.next; }
console.log(out);  // [ 1, 3 ]

// Time Complexity: O(N) - visits each node once.
// Space Complexity: O(N) - stack depth N.
```

> **Interactive animation:** `q-remove-list-val`

---

<a id="12-binary-tree-recursion"></a>

## 12. Recursion on Binary Trees

### Theory

- **Natural Fit** `Tree = Root + Left + Right` <!-- great -->
- **Stack Space** `O(H) — log N balanced, N skewed` <!-- good -->
- **Two Patterns** `Top-Down vs Bottom-Up` <!-- great -->

Binary trees are the native playground of recursion. Every single binary tree problem boils down to one of **two mental templates**: **Top-Down** (pass info down from parent to children) or **Bottom-Up** (ask left and right children for answers, combine at the parent, and return upward).

1. **The Three DFS Visit Slots Around Two Calls:** Every node has three moments you can do work:
   - **Pre-order** (before left & right): root-first actions (cloning a tree, passing path sums downward).
   - **In-order** (between left & right): yields sorted order on a Binary Search Tree (BST).
   - **Post-order** (after left & right): bottom-up aggregation (height, size, sum, deleting children before parent).
2. **Base Case Discipline:** Almost every tree function starts with `if node is None: return <identity>` where the identity matches your operation (`0` for count/height/sum, `True` for boolean validity, `float("-inf")` for max).
3. **Top-Down Mental Model:** *"What information does a child need from its ancestors?"* Example: checking BST validity passes `(low, high)` bounds down; Path Sum passes `remaining_target` down.
4. **Bottom-Up Mental Model:** *"If my left subtree tells me X and my right subtree tells me Y, how do I compute my own answer?"* Example: `height(node) = 1 + max(height(left), height(right))`.

#### Pre-Order vs In-Order vs Post-Order on One Tree

```text
        4
       / \          Pre-order  (Root, L, R): 4, 2, 1, 3, 6
      2   6         In-order   (L, Root, R): 1, 2, 3, 4, 6  (sorted for BST!)
     / \            Post-order (L, R, Root): 1, 3, 2, 6, 4  (children before parent)
    1   3
```

> **Analogy** 🎬
>
> **Picture it — A corporate hierarchy report**
>
> **Top-down** is the CEO emailing a budget limit down to VPs who forward adjusted limits to managers. **Bottom-up** is asking *"How many total engineers are under you?"* — every manager asks their two leads, adds `1` for themselves, and sends one integer upward.

> **Interactive animation:** `rec-tree-traversals`

```python
# Three DFS traversals differ by moving ONE single line!
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def traverse(node, pre, ino, post):
    if node is None:
        return
    pre.append(node.val)                # Pre-order slot
    traverse(node.left, pre, ino, post)
    ino.append(node.val)                # In-order slot
    traverse(node.right, pre, ino, post)
    post.append(node.val)               # Post-order slot


root = TreeNode(4, TreeNode(2, TreeNode(1), TreeNode(3)), TreeNode(6))
pre, ino, post = [], [], []
traverse(root, pre, ino, post)
print("Pre: ", pre)   # Pre:  [4, 2, 1, 3, 6]
print("In:  ", ino)   # In:   [1, 2, 3, 4, 6]
print("Post:", post)  # Post: [1, 3, 2, 6, 4]
```

```javascript
// Three DFS traversals differ by moving ONE single line!
class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function traverse(node, pre, ino, post) {
    if (!node) return;
    pre.push(node.val);                   // Pre-order slot
    traverse(node.left, pre, ino, post);
    ino.push(node.val);                   // In-order slot
    traverse(node.right, pre, ino, post);
    post.push(node.val);                  // Post-order slot
}

const root = new TreeNode(4, new TreeNode(2, new TreeNode(1), new TreeNode(3)), new TreeNode(6));
const pre = [], ino = [], post = [];
traverse(root, pre, ino, post);
console.log("Pre: ", pre);   // Pre:  [ 4, 2, 1, 3, 6 ]
console.log("In:  ", ino);   // In:   [ 1, 2, 3, 4, 6 ]
console.log("Post:", post);  // Post: [ 1, 3, 2, 6, 4 ]
```

- **Strength — Cleanest possible tree algorithms.** Tree traversals, inversion, symmetry, and subtree queries take 4–8 lines of crystal-clear code.
- **Weakness — Skewed trees degrade stack space to `O(N)`.** Always analyze space as `O(H)` (tree height), noting `O(log N)` balanced vs `O(N)` worst-case skewed.

> **Key idea**
>
> Whenever you face a Binary Tree problem, immediately ask: **"Is this Top-Down (ancestors inform children) or Bottom-Up (children report to parent)?"** Answering that single question writes 80% of the code for you.

### Questions

1. Maximum Depth of a Binary Tree (Bottom-Up vs Top-Down)

```text
Given the root of a binary tree, return its maximum depth (number of nodes along the longest
path from root down to the farthest leaf).
Example: [3, 9, 20, null, null, 15, 7] -> 3
```

#### 1. Bottom-Up Functional Return

Each node asks left and right for their heights and returns `1 + max(left_h, right_h)`.

```python
# Approach: Bottom-Up Post-Order Aggregation
# Contract: max_depth_bu(node) returns max depth of subtree rooted at node.
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def max_depth_bu(node):
    if node is None:
        return 0
    return 1 + max(max_depth_bu(node.left), max_depth_bu(node.right))


tree = TreeNode(3, TreeNode(9), TreeNode(20, TreeNode(15), TreeNode(7)))
print(max_depth_bu(tree))  # 3
print(max_depth_bu(None))  # 0

# Time Complexity: O(N) - visits every node once.
# Space Complexity: O(H) - call stack height H (log N balanced, N skewed).
```

```javascript
// Approach: Bottom-Up Post-Order Aggregation
class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function maxDepthBU(node) {
    if (!node) return 0;
    return 1 + Math.max(maxDepthBU(node.left), maxDepthBU(node.right));
}

const tree = new TreeNode(3, new TreeNode(9), new TreeNode(20, new TreeNode(15), new TreeNode(7)));
console.log(maxDepthBU(tree));  // 3
console.log(maxDepthBU(null));  // 0

// Time Complexity: O(N) - visits each node once.
// Space Complexity: O(H) - recursion depth equals tree height.
```

#### 2. Top-Down Parameterized Depth Passing

Passes the current `depth` downward and updates `best` whenever a node is visited.

```python
# Approach: Top-Down Pre-Order Parameter Passing
# Goal: Carry current depth downward and record the deepest node seen.
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def max_depth_td(root):
    best = 0

    def dfs(node, depth):
        nonlocal best
        if node is None:
            return
        if depth > best:
            best = depth
        dfs(node.left, depth + 1)
        dfs(node.right, depth + 1)

    dfs(root, 1)
    return best


tree = TreeNode(3, TreeNode(9), TreeNode(20, TreeNode(15), TreeNode(7)))
print(max_depth_td(tree))  # 3

# Time Complexity: O(N) - visits every node once.
# Space Complexity: O(H) - stack height H.
```

```javascript
// Approach: Top-Down Pre-Order Parameter Passing
class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function maxDepthTD(root) {
    let best = 0;
    function dfs(node, depth) {
        if (!node) return;
        if (depth > best) best = depth;
        dfs(node.left, depth + 1);
        dfs(node.right, depth + 1);
    }
    dfs(root, 1);
    return best;
}

const tree = new TreeNode(3, new TreeNode(9), new TreeNode(20, new TreeNode(15), new TreeNode(7)));
console.log(maxDepthTD(tree));  // 3

// Time Complexity: O(N) - visits each node once.
// Space Complexity: O(H) - call stack height H.
```

> **Interactive animation:** `q-tree-max-depth`

2. Check If a Binary Tree Has a Root-to-Leaf Path Sum

```text
Given a binary tree and an integer target_sum, return True if there exists a root-to-leaf
path whose node values add up to target_sum.
Example: tree = [5, 4, 8, 11, null, 13, 4], target = 20 -> True (5 -> 4 -> 11)
```

#### 1. Top-Down Remaining-Target Subtraction

Subtracts `node.val` from `rem` on the way down. Crucially, checks the base case strictly at a **leaf** (`node.left is None and node.right is None`), never at a `None` child!

```python
# Approach: Top-Down Target Reduction
# Contract: has_path_sum(node, rem) returns True iff a leaf path in node sums to rem.
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def has_path_sum(node, rem):
    if node is None:
        return False
    rem -= node.val
    # Must stop ONLY at an actual leaf (both children None)
    if node.left is None and node.right is None:
        return rem == 0
    return has_path_sum(node.left, rem) or has_path_sum(node.right, rem)


t = TreeNode(5, TreeNode(4, TreeNode(11)), TreeNode(8, TreeNode(13), TreeNode(4)))
print(has_path_sum(t, 20))  # True
print(has_path_sum(t, 9))   # False (5 -> 4 is not a leaf!)

# Time Complexity: O(N) - visits each node at most once.
# Space Complexity: O(H) - call stack depth H.
```

```javascript
// Approach: Top-Down Target Reduction
class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function hasPathSum(node, rem) {
    if (!node) return false;
    rem -= node.val;
    if (!node.left && !node.right) return rem === 0;
    return hasPathSum(node.left, rem) || hasPathSum(node.right, rem);
}

const t = new TreeNode(5, new TreeNode(4, new TreeNode(11)), new TreeNode(8, new TreeNode(13), new TreeNode(4)));
console.log(hasPathSum(t, 20));  // true
console.log(hasPathSum(t, 9));   // false

// Time Complexity: O(N) - visits each node at most once.
// Space Complexity: O(H) - recursion depth equals tree height.
```

> **Interactive animation:** `q-tree-path-sum`

3. Invert (Mirror) a Binary Tree (Bottom-Up Subtree Swap)

```text
Given the root of a binary tree, invert the tree by swapping every node's left and right
subtrees and return the root.
Example: [4, 2, 7, 1, 3, 6, 9] -> in-order flips from [1,2,3,4,6,7,9] to [9,7,6,4,3,2,1]
```

#### 1. Recursive Mirror Swap

Trusts `invert_tree(node.left)` and `invert_tree(node.right)` to mirror each child subtree, then swaps `node.left` and `node.right`.

```python
# Approach: Recursive Subtree Mirroring
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def invert_tree(node):
    if node is None:
        return None
    left_inv = invert_tree(node.left)
    right_inv = invert_tree(node.right)
    node.left, node.right = right_inv, left_inv
    return node


def inorder(node, out):
    if node:
        inorder(node.left, out)
        out.append(node.val)
        inorder(node.right, out)
    return out


t = TreeNode(4, TreeNode(2, TreeNode(1), TreeNode(3)), TreeNode(7, TreeNode(6), TreeNode(9)))
print(inorder(invert_tree(t), []))  # [9, 7, 6, 4, 3, 2, 1]

# Time Complexity: O(N) - visits and swaps every node once.
# Space Complexity: O(H) - call stack depth equals tree height H.
```

```javascript
// Approach: Recursive Subtree Mirroring
class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function invertTree(node) {
    if (!node) return null;
    const leftInv = invertTree(node.left);
    const rightInv = invertTree(node.right);
    node.left = rightInv;
    node.right = leftInv;
    return node;
}

function inorder(node, out = []) {
    if (!node) return out;
    inorder(node.left, out);
    out.push(node.val);
    inorder(node.right, out);
    return out;
}

const t = new TreeNode(4, new TreeNode(2, new TreeNode(1), new TreeNode(3)), new TreeNode(7, new TreeNode(6), new TreeNode(9)));
console.log(inorder(invertTree(t)));  // [ 9, 7, 6, 4, 3, 2, 1 ]

// Time Complexity: O(N) - swaps every node once.
// Space Complexity: O(H) - stack height H.
```

> **Interactive animation:** `q-invert-binary-tree`

4. Validate a Binary Search Tree Using Top-Down `(low, high)` Bounds

```text
Given the root of a binary tree, determine if it is a valid BST where every node in a left
subtree is strictly less than its ancestors and every right subtree node is strictly greater.
Example: [5, 1, 7, null, null, 4, 8] -> False (4 is in the right subtree of 5!)
```

#### 1. Top-Down Ancestor Range Propagation

Simply checking `left.val < node.val < right.val` is a famous trap! Passing narrowed `(low, high)` bounds **top-down** catches deep ancestor violations like `4 < 5` immediately.

```python
# Approach: Top-Down Ancestor Bounds Validation
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def is_valid_bst(root):
    def dfs(node, low, high):
        if node is None:
            return True
        if not (low < node.val < high):
            return False
        return dfs(node.left, low, node.val) and dfs(node.right, node.val, high)

    return dfs(root, float("-inf"), float("inf"))


valid = TreeNode(5, TreeNode(2), TreeNode(7, TreeNode(6), TreeNode(8)))
tricky = TreeNode(5, TreeNode(1), TreeNode(7, TreeNode(4), TreeNode(8)))
print(is_valid_bst(valid))   # True
print(is_valid_bst(tricky))  # False

# Time Complexity: O(N) - inspects every node at most once.
# Space Complexity: O(H) - stack depth equals tree height H.
```

```javascript
// Approach: Top-Down Ancestor Bounds Validation
class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function isValidBST(root) {
    function dfs(node, low, high) {
        if (!node) return true;
        if (node.val <= low || node.val >= high) return false;
        return dfs(node.left, low, node.val) && dfs(node.right, node.val, high);
    }
    return dfs(root, -Infinity, Infinity);
}

const valid = new TreeNode(5, new TreeNode(2), new TreeNode(7, new TreeNode(6), new TreeNode(8)));
const tricky = new TreeNode(5, new TreeNode(1), new TreeNode(7, new TreeNode(4), new TreeNode(8)));
console.log(isValidBST(valid));   // true
console.log(isValidBST(tricky));  // false

// Time Complexity: O(N) - visits each node once.
// Space Complexity: O(H) - recursion depth H.
```

> **Interactive animation:** `q-validate-bst-bounds`

---

<a id="13-divide-and-conquer-fundamentals"></a>

## 13. Divide & Conquer Fundamentals

### Theory

- **Phase 1** `Divide into disjoint pieces` <!-- great -->
- **Phase 2** `Conquer independently` <!-- good -->
- **Phase 3** `Combine results` <!-- good -->

**Divide & Conquer (D&C)** splits a problem into **disjoint** (non-overlapping) smaller subproblems of roughly equal size, solves each independently using recursion, and combines their answers. Because subproblems do not overlap, D&C avoids exponential blowup and typically achieves `O(log N)` or `O(N log N)` speed!

1. **Divide:** Partition the input into two (or `k`) strictly smaller, **non-overlapping** regions (for example, split `arr[lo..hi]` at `mid = (lo + hi) // 2`).
2. **Conquer:** Solve each piece recursively using the Leap of Faith until pieces hit the trivial base case (`lo >= hi` — 0 or 1 element).
3. **Combine:** Merge the sub-answers into the answer for the full region. Where the heavy work lives tells you the flavor of D&C:
   - **Work in Combine (Post-Work):** Merge Sort does `O(1)` split and `O(N)` merge on unwind.
   - **Work in Divide (Pre-Work):** QuickSort does `O(N)` partition on descent and `O(1)` combine.
   - **Discard One Half (Decrease & Conquer):** Binary Search and Fast Exponentiation recurse on **only one** subproblem, cutting work to `O(log N)`.
4. **D&C vs Dynamic Programming:** D&C subproblems are **independent/disjoint** (left half of an array never shares elements with the right half). DP subproblems **overlap** (like `fib(n-1)` and `fib(n-2)` both needing `fib(n-3)`).

#### Divide & Conquer Architecture: Merge Sort on `[38, 27, 43, 10]`

```text
Divide (split at mid)             Conquer (base = len 1)        Combine (merge sorted)
[38, 27, 43, 10]                                                [10, 27, 38, 43]
   /         \                                                     /         \
[38, 27]   [43, 10]                                          [27, 38]      [10, 43]
 /    \     /    \                                            /    \        /    \
[38]  [27] [43]  [10]  ------->  each is sorted  ---------> [38]  [27]    [43]  [10]
```

> **Analogy** 🎬
>
> **Picture it — Counting votes across a country**
>
> You do not ship every paper ballot to one desk. Each precinct counts its own ballots in parallel (Divide & Conquer), reports a single regional total up to the state, and the state simply adds the regional totals (Combine).

> **Interactive animation:** `rec-divide-and-conquer`

```python
# Classic Decrease & Conquer: Recursive Binary Search
def binary_search(arr, target, lo=0, hi=None):
    if hi is None:
        hi = len(arr) - 1
    if lo > hi:
        return -1
    mid = lo + (hi - lo) // 2
    if arr[mid] == target:
        return mid
    if arr[mid] < target:
        return binary_search(arr, target, mid + 1, hi)
    return binary_search(arr, target, lo, mid - 1)


nums = [3, 9, 14, 21, 35, 48, 62]
print(binary_search(nums, 35))  # 4
print(binary_search(nums, 20))  # -1
```

```javascript
// Classic Decrease & Conquer: Recursive Binary Search
function binarySearch(arr, target, lo = 0, hi = arr.length - 1) {
    if (lo > hi) return -1;
    const mid = lo + Math.floor((hi - lo) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) return binarySearch(arr, target, mid + 1, hi);
    return binarySearch(arr, target, lo, mid - 1);
}

const nums = [3, 9, 14, 21, 35, 48, 62];
console.log(binarySearch(nums, 35));  // 4
console.log(binarySearch(nums, 20));  // -1
```

- **Strength — Turns quadratic `O(N^2)` tasks into `O(N log N)` or `O(log N)`.** Balanced halving also keeps the call stack shallow (`O(log N)` frames — even for 1 billion elements, `log2(10^9) ≈ 30` frames!).
- **Weakness — Unbalanced splits hurt.** If a partition splits `N` into `1` and `N - 1` (like worst-case QuickSort), stack depth degrades from `O(log N)` to `O(N)`.

> **Key idea**
>
> Because `log2(1,000,000,000) ≈ 30`, balanced Divide & Conquer recursion **almost never overflows the call stack** in practice — 30 stack frames is tiny!

### Questions

1. Merge Sort — Classic Split-Solve-Combine

```text
Sort an array of integers in ascending order using recursive Merge Sort.
Example: [38, 27, 43, 3, 9, 82, 10] -> [3, 9, 10, 27, 38, 43, 82]
```

#### 1. Top-Down Recursive Merge Sort

Splits `[lo..hi]` at `mid`, trusts recursive calls to sort left and right halves, and merges two sorted halves in `O(N)` linear time.

```python
# Approach: Divide & Conquer Merge Sort
# Contract: merge_sort(arr) returns a new sorted list containing arr's elements.
def merge_sort(arr):
    if len(arr) <= 1:
        return arr[:]
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)


def merge(left, right):
    out = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            out.append(left[i])
            i += 1
        else:
            out.append(right[j])
            j += 1
    out.extend(left[i:])
    out.extend(right[j:])
    return out


print(merge_sort([38, 27, 43, 3, 9, 82, 10]))  # [3, 9, 10, 27, 38, 43, 82]

# Time Complexity: O(N log N) - log N levels, O(N) total merge work per level.
# Space Complexity: O(N) - temporary merge buffers + O(log N) stack frames.
```

```javascript
// Approach: Divide & Conquer Merge Sort
function merge(left, right) {
    const out = [];
    let i = 0, j = 0;
    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) out.push(left[i++]);
        else out.push(right[j++]);
    }
    return out.concat(left.slice(i), right.slice(j));
}

function mergeSort(arr) {
    if (arr.length <= 1) return arr.slice();
    const mid = Math.floor(arr.length / 2);
    return merge(mergeSort(arr.slice(0, mid)), mergeSort(arr.slice(mid)));
}

console.log(mergeSort([38, 27, 43, 3, 9, 82, 10]));  // [ 3, 9, 10, 27, 38, 43, 82 ]

// Time Complexity: O(N log N) - guaranteed even on already-sorted or reverse input.
// Space Complexity: O(N) - merge arrays plus O(log N) recursion stack.
```

> **Interactive animation:** `q-merge-sort-dnc`

2. Find First Position of Target in a Sorted Array with Duplicates

```text
Given a sorted array with possible duplicate values and a target, find the leftmost (first)
index of target using recursive Divide & Conquer, or return -1 if not found.
Example: arr = [1, 2, 2, 2, 3, 4], target = 2 -> 1
```

#### 1. Recursive Left-Bias Binary Search

When `arr[mid] == target`, records `mid` as a candidate and keeps searching the left half `[lo..mid - 1]` to see if an even earlier occurrence exists.

```python
# Approach: Recursive Left-Biased Binary Search
# Contract: search(lo, hi, best) returns leftmost index of target in arr[lo..hi] or best.
def first_position(arr, target):
    def search(lo, hi, best):
        if lo > hi:
            return best
        mid = lo + (hi - lo) // 2
        if arr[mid] == target:
            return search(lo, mid - 1, mid)
        if arr[mid] < target:
            return search(mid + 1, hi, best)
        return search(lo, mid - 1, best)

    return search(0, len(arr) - 1, -1)


print(first_position([1, 2, 2, 2, 3, 4], 2))  # 1
print(first_position([1, 2, 2, 2, 3, 4], 5))  # -1

# Time Complexity: O(log N) - discards half the search space each call.
# Space Complexity: O(log N) - logarithmic recursion depth.
```

```javascript
// Approach: Recursive Left-Biased Binary Search
function firstPosition(arr, target) {
    function search(lo, hi, best) {
        if (lo > hi) return best;
        const mid = lo + Math.floor((hi - lo) / 2);
        if (arr[mid] === target) return search(lo, mid - 1, mid);
        if (arr[mid] < target) return search(mid + 1, hi, best);
        return search(lo, mid - 1, best);
    }
    return search(0, arr.length - 1, -1);
}

console.log(firstPosition([1, 2, 2, 2, 3, 4], 2));  // 1
console.log(firstPosition([1, 2, 2, 2, 3, 4], 5));  // -1

// Time Complexity: O(log N) - halves interval every call.
// Space Complexity: O(log N) - call stack height is log2(N).
```

> **Interactive animation:** `q-first-pos-bsearch`

3. QuickSort — Work in Divide (Pre-Work Partition) vs Merge Sort Combine

```text
Sort an array in ascending order using in-place recursive QuickSort, where O(N) partition
work happens BEFORE recursing (Pre-Work) and Combine is O(1).
Example: [10, 7, 8, 9, 1, 5] -> [1, 5, 7, 8, 9, 10]
```

#### 1. Lomuto In-Place Recursive QuickSort

Places a middle pivot in its exact final index `store`, then recursively sorts `[lo..store - 1]` and `[store + 1..hi]` with zero post-work combine needed!

```python
# Approach: Divide-Heavy In-Place QuickSort (Pre-Work Partition, O(1) Combine)
def quicksort(nums):
    arr = nums[:]

    def sort(lo, hi):
        if lo >= hi:
            return
        mid = (lo + hi) // 2
        arr[mid], arr[hi] = arr[hi], arr[mid]
        pivot = arr[hi]
        store = lo
        for i in range(lo, hi):
            if arr[i] <= pivot:
                arr[store], arr[i] = arr[i], arr[store]
                store += 1
        arr[store], arr[hi] = arr[hi], arr[store]
        sort(lo, store - 1)
        sort(store + 1, hi)

    sort(0, len(arr) - 1)
    return arr


print(quicksort([10, 7, 8, 9, 1, 5]))  # [1, 5, 7, 8, 9, 10]

# Time Complexity: O(N log N) expected (O(N^2) worst-case on adversarial pivots).
# Space Complexity: O(log N) average stack depth (in-place, no merge buffers!).
```

```javascript
// Approach: Divide-Heavy In-Place QuickSort (Pre-Work Partition, O(1) Combine)
function quicksort(nums) {
    const arr = [...nums];
    function sort(lo, hi) {
        if (lo >= hi) return;
        const mid = (lo + hi) >> 1;
        [arr[mid], arr[hi]] = [arr[hi], arr[mid]];
        const pivot = arr[hi];
        let store = lo;
        for (let i = lo; i < hi; i++) {
            if (arr[i] <= pivot) {
                [arr[store], arr[i]] = [arr[i], arr[store]];
                store++;
            }
        }
        [arr[store], arr[hi]] = [arr[hi], arr[store]];
        sort(lo, store - 1);
        sort(store + 1, hi);
    }
    sort(0, arr.length - 1);
    return arr;
}

console.log(quicksort([10, 7, 8, 9, 1, 5]));  // [ 1, 5, 7, 8, 9, 10 ]

// Time Complexity: O(N log N) expected - O(N) partition per level across O(log N) expected levels (O(N^2) worst-case on adversarial pivots).
// Space Complexity: O(log N) average stack frames (in-place).
```

> **Interactive animation:** `q-quicksort-divide`

4. Find Any Peak Element in `O(log N)` (Decrease & Conquer Halving)

```text
A peak element is strictly greater than its neighbors (boundaries count as -infinity).
Return the index of any peak element in O(log N) using recursive halving.
Example: [1, 2, 1, 3, 5, 6, 4] -> 5 (value 6)
```

#### 1. Recursive Slope-Climbing Binary Search

Compares `arr[mid]` with `arr[mid + 1]`: if rising (`arr[mid] < arr[mid + 1]`), a peak is guaranteed to exist on the right `[mid + 1..hi]`; otherwise on the left `[lo..mid]`!

```python
# Approach: Decrease & Conquer Slope Halving
# Contract: find_peak(arr, lo, hi) returns a valid peak index in arr[lo..hi].
def find_peak(arr):
    def search(lo, hi):
        if lo == hi:
            return lo
        mid = (lo + hi) // 2
        if arr[mid] < arr[mid + 1]:
            return search(mid + 1, hi)
        return search(lo, mid)

    return search(0, len(arr) - 1)


print(find_peak([1, 2, 1, 3, 5, 6, 4]))  # 5
print(find_peak([1, 2, 3, 1]))           # 2

# Time Complexity: O(log N) - discards half the array on every slope comparison.
# Space Complexity: O(log N) - call stack height is log2(N).
```

```javascript
// Approach: Decrease & Conquer Slope Halving
function findPeak(arr) {
    function search(lo, hi) {
        if (lo === hi) return lo;
        const mid = (lo + hi) >> 1;
        if (arr[mid] < arr[mid + 1]) return search(mid + 1, hi);
        return search(lo, mid);
    }
    return search(0, arr.length - 1);
}

console.log(findPeak([1, 2, 1, 3, 5, 6, 4]));  // 5
console.log(findPeak([1, 2, 3, 1]));           // 2

// Time Complexity: O(log N) - halves range each call.
// Space Complexity: O(log N) - logarithmic stack depth.
```

> **Interactive animation:** `q-find-peak-dnc`

5. Power Function `x^n` (Integer Exponent, Including Negative Exponents)

```text
Compute x raised to the integer power n (x^n), supporting positive, zero, and negative n.
Example: x = 2.0, n = 10 -> 1024.0; x = 2.0, n = -2 -> 0.25
```

#### 1. Linear Reduction `x * pow(x, n - 1)`

Shrinks `n` by `1` on each call — works for small `n` but overflows the stack for large `n`.

```python
# Approach: Linear Exponentiation
# Contract: power_linear(x, n) returns x^n for any integer n.
def power_linear(x, n):
    if n == 0:
        return 1.0
    if n < 0:
        return 1.0 / power_linear(x, -n)
    return x * power_linear(x, n - 1)


print(power_linear(2.0, 5))   # 32.0
print(power_linear(2.0, -2))  # 0.25

# Time Complexity: O(|N|) - multiplies x by itself |N| times.
# Space Complexity: O(|N|) - stack depth is |N|.
```

```javascript
// Approach: Linear Exponentiation
function powerLinear(x, n) {
    if (n === 0) return 1;
    if (n < 0) return 1 / powerLinear(x, -n);
    return x * powerLinear(x, n - 1);
}

console.log(powerLinear(2, 5));   // 32
console.log(powerLinear(2, -2));  // 0.25

// Time Complexity: O(|N|) - linear recursion depth.
// Space Complexity: O(|N|) - call stack grows linearly with |N|.
```

#### 2. Halving Reduction (Binary Exponentiation)

Shrinks `n` by **half** on every call: compute `half = pow(x, n // 2)` once, then square it (multiplying by `x` if `n` is odd).

```python
# Approach: Binary Exponentiation (Exponentiation by Squaring)
# Contract: fast_pow(x, n) computes x^n in O(log |n|) multiplications.
def fast_pow(x, n):
    if n == 0:
        return 1.0
    if n < 0:
        return 1.0 / fast_pow(x, -n)
    # Compute half ONCE (calling fast_pow twice would degrade to O(N)!)
    half = fast_pow(x, n // 2)
    return half * half if n % 2 == 0 else half * half * x


print(fast_pow(2.0, 10))  # 1024.0
print(fast_pow(2.0, -2))  # 0.25

# Time Complexity: O(log |N|) - exponent halves on every call.
# Space Complexity: O(log |N|) - call stack depth is floor(log2(|N|)) + 1.
```

```javascript
// Approach: Binary Exponentiation (Exponentiation by Squaring)
function fastPow(x, n) {
    if (n === 0) return 1;
    if (n < 0) return 1 / fastPow(x, -n);
    const half = fastPow(x, Math.floor(n / 2));
    return n % 2 === 0 ? half * half : half * half * x;
}

console.log(fastPow(2, 10));  // 1024
console.log(fastPow(2, -2));  // 0.25

// Time Complexity: O(log |N|) - halves n at every step.
// Space Complexity: O(log |N|) - logarithmic stack depth.
```

> **Interactive animation:** `q-fast-pow`
---

<a id="14-common-recursion-bugs-and-debugging-tips"></a>

## 14. Common Recursion Bugs, Debugging Tips & Tracing Tricks

### Theory

- **Bug #1** `Missing / skipped base case` <!-- bad -->
- **Bug #2** `Shared mutable reference` <!-- bad -->
- **Best Debug Tool** `Depth-indented trace log` <!-- great -->

Almost every recursion bug falls into one of **six recurring failure modes**. Knowing them by name — plus a 3-line indented trace logger — cuts debugging time from 30 minutes to 30 seconds.

1. **Bug 1 — Skipped Base Case (Jumping Right Past Zero):** Checking `if n == 0` while stepping by `n - 2` on an odd `n` (`3 -> 1 -> -1 -> -3 -> ...`) causes infinite recursion. Always prefer inequality guards (`if n <= 0`) when decrementing!
2. **Bug 2 — Forgetting `return` on the Recursive Call:** Writing `solve(n - 1)` instead of `return solve(n - 1)` computes the right answer in the child frame and then throws it in the trash, returning `None` / `undefined` to the caller!
3. **Bug 3 — Shared Mutable Reference Aliasing (`result.append(path)`):** Pushing the live `path` list into `result` stores a *reference* to the same list that later gets popped empty during backtracking — leaving `result` full of `[[], [], []]`. Always snapshot a copy: `result.append(path[:])` (Python) or `result.push([...path])` (JS)!
4. **Bug 4 — Mutable Default Argument Trap (Python):** Writing `def f(x, seen=[])` shares that single list across *all future top-level calls*! Always write `seen=None` and initialize `if seen is None: seen = []`.
5. **Bug 5 — Non-Shrinking Progress (`mid` Stuck in Binary Search / Cycles in Graphs):** Recursing on `(lo, mid)` when `mid == hi`, or visiting a cyclic graph without a `visited` set, repeats the same state forever.
6. **Bug 6 — The Indented Trace Logger Technique:** Add a `depth=0` parameter and print `"  " * depth + f"-> f({state})"` on entry and `"  " * depth + f"<- {ans}"` before returning. In 3 seconds, your terminal draws the exact call stack and return flow!

#### The 60-Second Recursion Debugging Checklist

```text
When a recursive function breaks, check in this exact order:
  1. Does it crash with RecursionError?  -> Check base case (<= vs ==) & strict shrinking.
  2. Does it return None / undefined?    -> Check missing `return` keyword before recursive call.
  3. Are collected lists all empty []?   -> Check missing copy: path[:] or [...path].
  4. Wrong answer on small N = 2 or 3?   -> Add 2 indented print lines (entry & exit) and run N = 3.
```

> **Analogy** 🎬
>
> **Picture it — Putting a tiny GPS tracker on one parcel**
>
> Never try to debug recursion on an input of size 50. Shrink the input to `N = 2` or `N = 3`, print every entry and exit indented by `depth`, and the exact frame where reality diverges from your contract jumps straight off the screen.

> **Interactive animation:** `rec-debug-bugs`

```python
# Reusable 6-line debug tracer decorator for ANY recursive function!
def trace(fn):
    depth = 0
    def wrapper(*args):
        nonlocal depth
        indent = "| " * depth
        print(f"{indent}-> {fn.__name__}{args}")
        depth += 1
        res = fn(*args)
        depth -= 1
        print(f"{indent}<- {res}")
        return res
    return wrapper


@trace
def gcd(a, b):
    if b == 0:
        return a
    return gcd(b, a % b)


print("Answer:", gcd(48, 18))
# -> gcd(48, 18)
# | -> gcd(18, 12)
# | | -> gcd(12, 6)
# | | | -> gcd(6, 0)
# | | | <- 6
# | | <- 6
# | <- 6
# <- 6
# Answer: 6
```

```javascript
// Reusable debug tracer wrapper for ANY recursive function!
function trace(name, fn) {
    let depth = 0;
    return function wrapped(...args) {
        const indent = "| ".repeat(depth);
        console.log(`${indent}-> ${name}(${args.join(", ")})`);
        depth++;
        const res = fn(wrapped, ...args);
        depth--;
        console.log(`${indent}<- ${res}`);
        return res;
    };
}

const gcd = trace("gcd", (self, a, b) => (b === 0 ? a : self(b, a % b)));
console.log("Answer:", gcd(48, 18));
// -> gcd(48, 18)
// | -> gcd(18, 12)
// | | -> gcd(12, 6)
// | | | -> gcd(6, 0)
// | | | <- 6
// | | <- 6
// | <- 6
// <- 6
// Answer: 6
```

- **Strength — Indented tracing makes invisible stack frames visible.** You immediately spot skipped base cases, duplicated states, and missing returns.
- **Weakness — Tracing large inputs floods stdout.** Always test on the smallest failing case (`N = 0, 1, 2, 3`).

> **Warning**
>
> **Snapshot bug #3 is the #1 interview bug in Backtracking.** Train muscle memory: whenever you save a mutable `path` into `results`, type `path.copy()` / `path[:]` / `[...path]` automatically without even thinking.

### Questions

1. Spot & Fix the Three Classic Bugs in a Recursive Subsets Builder

```text
A buggy function tries to collect all subsets of [1, 2] using a shared `path` list,
but it returns [[], [], [], []] instead of [[], [2], [1], [1, 2]].
Fix the aliasing bug and verify all subsets are preserved independently.
```

#### 1. Copy Snapshot vs Aliasing Reference

Demonstrates why `res.append(path)` corrupts all stored subsets once `path.pop()` unwinds, and how `res.append(path[:])` fixes it cleanly.

```python
# Approach: Proper Snapshot Copy on Base Case
# Buggy version did: res.append(path) -> stores 4 references to the SAME list!
def subsets_fixed(nums):
    res = []
    path = []

    def dfs(i):
        if i == len(nums):
            # Snapshot a fresh copy so later path.pop() cannot mutate saved answers
            res.append(path[:])
            return
        # Exclude nums[i]
        dfs(i + 1)
        # Include nums[i], explore, then undo
        path.append(nums[i])
        dfs(i + 1)
        path.pop()

    dfs(0)
    return res


print(subsets_fixed([1, 2]))  # [[], [2], [1], [1, 2]]

# Time Complexity: O(N * 2^N) - 2^N subsets, each copied in O(N).
# Space Complexity: O(N) - recursion depth N + shared path list.
```

```javascript
// Approach: Proper Snapshot Copy on Base Case
function subsetsFixed(nums) {
    const res = [];
    const path = [];
    function dfs(i) {
        if (i === nums.length) {
            res.push([...path]);
            return;
        }
        dfs(i + 1);
        path.push(nums[i]);
        dfs(i + 1);
        path.pop();
    }
    dfs(0);
    return res;
}

console.log(subsetsFixed([1, 2]));  // [ [], [ 2 ], [ 1 ], [ 1, 2 ] ]

// Time Complexity: O(N * 2^N) - 2^N leaves with O(N) spread copy.
// Space Complexity: O(N) - stack depth N + shared path array.
```

> **Interactive animation:** `q-bug-aliasing-fix`

2. Fix a Skipped-Base-Case Infinite Recursion in Step-2 Countdown

```text
Given an integer n (even or odd), return the sum of every second positive integer
starting at n: n + (n - 2) + (n - 4) + ... while > 0.
Example: n = 6 -> 6 + 4 + 2 = 12; n = 5 -> 5 + 3 + 1 = 9
```

#### 1. Inequality Guard `n <= 0` Instead of Exact `n == 0`

Exact equality `n == 0` works for `n = 6` (`6 -> 4 -> 2 -> 0`) but explodes on `n = 5` (`5 -> 3 -> 1 -> -1 -> -3 -> ...`). Guarding `n <= 0` safely handles both parities and negative inputs.

```python
# Approach: Defensive Inequality Base Case
# Contract: step2_sum(n) returns n + (n-2) + ... for all positive terms.
def step2_sum(n):
    # Safe inequality guard prevents skipping past 0 on odd numbers
    if n <= 0:
        return 0
    return n + step2_sum(n - 2)


print(step2_sum(6))   # 12
print(step2_sum(5))   # 9
print(step2_sum(-3))  # 0

# Time Complexity: O(N) - roughly N / 2 calls.
# Space Complexity: O(N) - stack depth ceil(N / 2).
```

```javascript
// Approach: Defensive Inequality Base Case
function step2Sum(n) {
    if (n <= 0) return 0;
    return n + step2Sum(n - 2);
}

console.log(step2Sum(6));   // 12
console.log(step2Sum(5));   // 9
console.log(step2Sum(-3));  // 0

// Time Complexity: O(N) - N / 2 recursive calls.
// Space Complexity: O(N) - stack depth ceil(N / 2).
```

> **Interactive animation:** `q-bug-base-guard`

3. Fix the Missing `return` Keyword Bug in Recursive Binary Search

```text
A buggy binary search finds the target in the base case, yet returns None / undefined to
the caller because the recursive call lines forgot `return`. Diagnose and fix it.
Example: arr = [2, 5, 8, 12, 16], target = 12 -> 3 (not None!)
```

#### 1. Propagating Return Values Up Every Branch

Every recursive branch must explicitly `return` the child call's result so the found index travels all the way back to the top-level caller.

```python
# Approach: Explicit Return Propagation Fix
# Buggy version wrote: search(mid + 1, hi)  <-- discards the child's return value!
def binary_search_fixed(arr, target):
    def search(lo, hi):
        if lo > hi:
            return -1
        mid = (lo + hi) // 2
        if arr[mid] == target:
            return mid
        if arr[mid] < target:
            return search(mid + 1, hi)  # Must RETURN the child result!
        return search(lo, mid - 1)      # Must RETURN the child result!

    return search(0, len(arr) - 1)


print(binary_search_fixed([2, 5, 8, 12, 16], 12))  # 3
print(binary_search_fixed([2, 5, 8, 12, 16], 9))   # -1

# Time Complexity: O(log N) - standard binary search halving.
# Space Complexity: O(log N) - logarithmic recursion depth.
```

```javascript
// Approach: Explicit Return Propagation Fix
function binarySearchFixed(arr, target) {
    function search(lo, hi) {
        if (lo > hi) return -1;
        const mid = (lo + hi) >> 1;
        if (arr[mid] === target) return mid;
        if (arr[mid] < target) return search(mid + 1, hi);
        return search(lo, mid - 1);
    }
    return search(0, arr.length - 1);
}

console.log(binarySearchFixed([2, 5, 8, 12, 16], 12));  // 3
console.log(binarySearchFixed([2, 5, 8, 12, 16], 9));   // -1

// Time Complexity: O(log N) - halves search window each step.
// Space Complexity: O(log N) - stack depth log2(N).
```

> **Interactive animation:** `q-bug-missing-return`

4. Fix the Mutable Default Argument Trap Across Independent Calls

```text
Write collect_evens(nums) recursively so calling it twice on two different arrays
never leaks results from the first call into the second call.
Example: call 1 on [1, 2, 4] -> [2, 4]; call 2 on [3, 6] -> [6] (NOT [2, 4, 6]!)
```

#### 1. Fresh Sentinel `out=None` Initialization

In Python, `def f(nums, out=[])` binds ONE list object at function-definition time and mutates it across every future call! Initializing `out=None` (or wrapping an inner helper) guarantees isolation on every call.

```python
# Approach: Safe None-Sentinel Initialization (Eliminates Cross-Call Leak)
def collect_evens_safe(nums, i=0, out=None):
    if out is None:
        out = []  # Fresh list allocated per top-level call!
    if i == len(nums):
        return out
    if nums[i] % 2 == 0:
        out.append(nums[i])
    return collect_evens_safe(nums, i + 1, out)


print(collect_evens_safe([1, 2, 4]))  # [2, 4]
print(collect_evens_safe([3, 6]))     # [6]

# Time Complexity: O(N) - visits every element once.
# Space Complexity: O(N) - call stack depth N + fresh output list.
```

```javascript
// Approach: Fresh Default Allocation per Call
// Note: JS re-evaluates `out = []` per call, unlike Python's single definition-time default!
function collectEvensSafe(nums, i = 0, out = []) {
    if (i === nums.length) return out;
    if (nums[i] % 2 === 0) out.push(nums[i]);
    return collectEvensSafe(nums, i + 1, out);
}

console.log(collectEvensSafe([1, 2, 4]));  // [ 2, 4 ]
console.log(collectEvensSafe([3, 6]));     // [ 6 ]

// Time Complexity: O(N) - linear pass.
// Space Complexity: O(N) - stack depth N.
```

> **Interactive animation:** `q-bug-mutable-default`

---

<a id="15-classic-recursive-puzzles-and-multi-contract-challenges"></a>

## 15. Classic Recursive Puzzles & Multi-Contract Challenges

### Theory

- **Pattern** `Multi-Contract Delegation` <!-- great -->
- **Key Skill** `Composing 2 Black Boxes` <!-- good -->
- **Pitfall** `Tracing Nested Calls` <!-- bad -->

Now that you have practiced linear recursion, branching trees, linked lists, binary trees, and divide & conquer, you are ready for the famous **recursive puzzles** that trip up beginners when tackled too early. Each of these problems stretches the Leap of Faith one step further: instead of a single recursive call shrinking `n - 1`, you either **compose two separate recursive contracts** (one outer function plus one recursive helper), **swap parameter roles** across two recursive calls (Tower of Hanoi), or shrink arguments **non-linearly via modulo** (Euclidean GCD).

1. **Multi-Contract Composition (Outer + Helper):** When the 1-layer bridge itself requires recursion (like inserting an element into the bottom or sorted position of a stack without loops), define a **second function with its own airtight contract** and treat BOTH functions as independent black boxes.
2. **Role-Swapping Delegation:** In puzzles like Tower of Hanoi, the recursive calls pass the same three pegs in permuted roles (`(src, dst, aux)` and `(aux, src, dst)`) — trust the contract by *parameter role*, never by hardcoded peg names.
3. **Non-Linear Progress Measures:** Strict progress does not have to be `n - 1`. In Euclidean GCD, `(a, b) -> (b, a % b)` strictly shrinks the second argument because `0 <= a % b < b`, reaching the base case in `O(log min(a, b))` calls.

#### How Two Recursive Contracts Compose

```text
Multi-Contract Blueprint (Sort a Stack Without Loops):
  Outer Contract:  sort_stack(s)        -> sorts all elements in s in place.
  Helper Contract: insert_sorted(s, x)  -> inserts x into an ALREADY-SORTED stack s.

  1-Layer Bridge for sort_stack(s):
    1. top = s.pop()            (shrink stack from N to N - 1)
    2. sort_stack(s)            (Black Box #1: trust remaining N - 1 are sorted)
    3. insert_sorted(s, top)    (Black Box #2: trust helper places top in order)
```

> **Analogy** 🎬
>
> **Picture it — Two specialist teams on an assembly line**
>
> Team A knows how to sort a stack of trays by removing the top tray and handing the rest back to Team A. Once the smaller stack returns sorted, Team A hands the single leftover tray to Team B (the insertion specialist) to slide it into the right slot. Neither team needs to know how the other works internally.

> **Interactive animation:** `rec-multi-contract-puzzles`

- **Strength — Keeps each function 5 lines long.** Separating the outer recursion from the recursive helper prevents tangled state and makes both contracts easy to prove by induction.
- **Weakness — Hidden quadratic time.** Calling an `O(N)` recursive helper inside each of `N` outer frames yields `O(N^2)` total work — always check per-frame helper cost!

> **Tip**
>
> Whenever your 1-layer bridge feels too complicated to write in 2 lines, ask: *"What tiny helper contract would make this bridge 1 line?"* Write that helper separately with its own base case.

### Questions

1. Greatest Common Divisor via Euclidean Algorithm (Strict Progress Invariant)

```text
Given two non-negative integers a and b (not both zero), return their greatest common divisor.
Example: a = 48, b = 18 -> 6
```

#### 1. Euclidean Remainder Reduction

Every recursive call replaces `(a, b)` with `(b, a % b)`. Because `0 <= a % b < b`, the second argument strictly decreases toward the base case `b == 0`, guaranteeing termination in logarithmic steps.

```python
# Approach: Euclidean Remainder Reduction
# Contract: gcd(a, b) returns the greatest common divisor of a and b.
def gcd(a, b):
    if b == 0:
        return a
    return gcd(b, a % b)


print(gcd(48, 18))  # 6
print(gcd(1071, 462))  # 21

# Time Complexity: O(log min(a, b)) - remainder shrinks by at least half every 2 steps.
# Space Complexity: O(log min(a, b)) - logarithmic call stack depth.
```

```javascript
// Approach: Euclidean Remainder Reduction
function gcd(a, b) {
    if (b === 0) return a;
    return gcd(b, a % b);
}

console.log(gcd(48, 18));    // 6
console.log(gcd(1071, 462)); // 21

// Time Complexity: O(log min(a, b)) - fast geometric shrinkage via modulo.
// Space Complexity: O(log min(a, b)) - logarithmic recursion depth.
```

> **Interactive animation:** `q-euclidean-gcd`

2. Tower of Hanoi — Minimum Moves & Sequence

```text
Move n disks stacked in increasing size from peg A to peg C using helper peg B.
Rules: move one disk at a time, and never place a larger disk on top of a smaller disk.
Example: n = 2 -> ["Disk 1: A -> B", "Disk 2: A -> C", "Disk 1: B -> C"]
```

#### 1. Leap-of-Faith Three-Step Recurrence

Delegates moving `n - 1` disks twice and performs one direct move for disk `n`. Total moves equal `2^n - 1`.

```python
# Approach: Recursive Leap of Faith (Tower of Hanoi)
# Contract: Move n disks from src to dst using aux, appending each move.
def solve_hanoi(n, src="A", aux="B", dst="C"):
    moves = []

    def move(k, s, a, d):
        if k == 0:
            return
        move(k - 1, s, d, a)
        moves.append(f"{s}->{d}")
        move(k - 1, a, s, d)

    move(n, src, aux, dst)
    return moves


print(solve_hanoi(2))  # ['A->B', 'A->C', 'B->C']
print(len(solve_hanoi(4)))  # 15

# Time Complexity: O(2^N) - satisfies T(N) = 2*T(N - 1) + 1 = 2^N - 1.
# Space Complexity: O(N) - call stack depth is N (excluding output list).
```

```javascript
// Approach: Recursive Leap of Faith (Tower of Hanoi)
function solveHanoi(n, src = "A", aux = "B", dst = "C") {
    const moves = [];
    function move(k, s, a, d) {
        if (k === 0) return;
        move(k - 1, s, d, a);
        moves.push(`${s}->${d}`);
        move(k - 1, a, s, d);
    }
    move(n, src, aux, dst);
    return moves;
}

console.log(solveHanoi(2));        // [ 'A->B', 'A->C', 'B->C' ]
console.log(solveHanoi(4).length); // 15

// Time Complexity: O(2^N) - 2^N - 1 total moves.
// Space Complexity: O(N) - maximum recursion depth is N.
```

> **Interactive animation:** `q-tower-of-hanoi`

3. Reverse a Stack Using Only Recursion (No Extra Data Structures)

```text
Given a stack (Python list / JS array where the end is the top), reverse its elements in-place
using only push/pop operations and recursion — no auxiliary arrays or loops.
Example: [1, 2, 3, 4] (4 on top) -> [4, 3, 2, 1] (1 on top)
```

#### 1. Two-Level Leap of Faith (Reverse + Insert at Bottom)

Pop the top element, trust `reverse_stack` to reverse the remaining `N - 1` elements, then trust a helper `insert_at_bottom` to place the popped element underneath the reversed stack.

```python
# Approach: Nested Leap of Faith (Helper Contract + Main Contract)
# Helper Contract: insert_at_bottom(stack, val) places val at index 0.
def insert_at_bottom(stack, val):
    if not stack:
        stack.append(val)
        return
    top = stack.pop()
    insert_at_bottom(stack, val)
    stack.append(top)


# Main Contract: reverse_stack(stack) reverses stack in-place.
def reverse_stack(stack):
    if len(stack) <= 1:
        return
    top = stack.pop()
    # Trust reverse_stack on the smaller stack of size N - 1
    reverse_stack(stack)
    # Put the original top at the very bottom
    insert_at_bottom(stack, top)


s = [1, 2, 3, 4]
reverse_stack(s)
print(s)  # [4, 3, 2, 1]

# Time Complexity: O(N^2) - N calls to insert_at_bottom, taking O(N) each.
# Space Complexity: O(N) - call stack reaches depth N.
```

```javascript
// Approach: Nested Leap of Faith (Helper Contract + Main Contract)
function insertAtBottom(stack, val) {
    if (stack.length === 0) {
        stack.push(val);
        return;
    }
    const top = stack.pop();
    insertAtBottom(stack, val);
    stack.push(top);
}

function reverseStack(stack) {
    if (stack.length <= 1) return;
    const top = stack.pop();
    reverseStack(stack);
    insertAtBottom(stack, top);
}

const s = [1, 2, 3, 4];
reverseStack(s);
console.log(s);  // [ 4, 3, 2, 1 ]

// Time Complexity: O(N^2) - each of N frames calls O(N) insertAtBottom.
// Space Complexity: O(N) - call stack holds up to N paused elements.
```

> **Interactive animation:** `q-reverse-stack`

4. Sort a Stack Recursively Using Only Push/Pop (Multi-Contract Leap of Faith)

```text
Given an unsorted stack (end = top), sort it in ascending order (largest on top) using
only push/pop and recursion — no loops or auxiliary arrays.
Example: [3, 1, 4, 2] -> [1, 2, 3, 4]
```

#### 1. Recursive Sort + Sorted-Insert Helper

Pop `top`, trust `sort_stack` to sort the remaining `N - 1` items, and trust `insert_sorted` to slide `top` into its exact sorted slot.

```python
# Approach: Two-Contract Leap of Faith (Sort + Sorted Insert)
def insert_sorted(stack, val):
    if not stack or stack[-1] <= val:
        stack.append(val)
        return
    higher = stack.pop()
    insert_sorted(stack, val)
    stack.append(higher)


def sort_stack(stack):
    if len(stack) <= 1:
        return
    top = stack.pop()
    sort_stack(stack)           # Leap of faith: remaining N - 1 items are now sorted
    insert_sorted(stack, top)   # Place popped element in sorted position


stk = [3, 1, 4, 2]
sort_stack(stk)
print(stk)  # [1, 2, 3, 4]

# Time Complexity: O(N^2) - N calls to O(N) insert_sorted.
# Space Complexity: O(N) - call stack holds up to N popped values.
```

```javascript
// Approach: Two-Contract Leap of Faith (Sort + Sorted Insert)
function insertSorted(stack, val) {
    if (stack.length === 0 || stack[stack.length - 1] <= val) {
        stack.push(val);
        return;
    }
    const higher = stack.pop();
    insertSorted(stack, val);
    stack.push(higher);
}

function sortStack(stack) {
    if (stack.length <= 1) return;
    const top = stack.pop();
    sortStack(stack);
    insertSorted(stack, top);
}

const stk = [3, 1, 4, 2];
sortStack(stk);
console.log(stk);  // [ 1, 2, 3, 4 ]

// Time Complexity: O(N^2) - insertion sort behavior over stack frames.
// Space Complexity: O(N) - stack depth N.
```

> **Interactive animation:** `q-sort-stack-leap`

5. Josephus Problem — Find the Last Survivor in a Circle

```text
n people numbered 0..n-1 stand in a circle. Starting at 0, every k-th person is eliminated
until only one person remains. Return the 0-based index of the survivor.
Example: n = 5, k = 2 -> 2 (eliminations: 1, 3, 0, 4 -> survivor 2)
```

#### 1. Index-Shift Recurrence via 5-Step Blueprint

After eliminating 1 person from a circle of `n`, `n - 1` people remain in an identical circle whose starting position shifted by `k`. By the Leap of Faith, shifting `josephus(n - 1, k)` forward by `k` (mod `n`) maps the smaller circle's survivor back to the original circle!

```python
# Approach: Mathematical Index-Shift Recurrence
# Contract: josephus(n, k) returns the 0-based survivor index among n people.
def josephus(n, k):
    # Base case: with 1 person, index 0 is the survivor
    if n == 1:
        return 0
    # Shift survivor index from the (n - 1)-person circle by k positions mod n
    return (josephus(n - 1, k) + k) % n


print(josephus(5, 2))  # 2
print(josephus(7, 3))  # 3

# Time Complexity: O(N) - N recursive steps, O(1) arithmetic each.
# Space Complexity: O(N) - call stack depth is N.
```

```javascript
// Approach: Mathematical Index-Shift Recurrence
function josephus(n, k) {
    if (n === 1) return 0;
    return (josephus(n - 1, k) + k) % n;
}

console.log(josephus(5, 2));  // 2
console.log(josephus(7, 3));  // 3

// Time Complexity: O(N) - reduces n by 1 on each call.
// Space Complexity: O(N) - recursion depth is N.
```

> **Interactive animation:** `q-josephus`
---

<a id="16-basic-recap"></a>

## 16. Basic Recap

### Theory

- **Level 1 Done** `15 Core Topics` <!-- great -->
- **Toolkit Ready** `4 Visual Lenses + 5-Step Blueprint` <!-- good -->

You now have every fundamental mental model required to read, design, analyze, and debug everyday recursive code without ever getting tangled in manual frame unrolling.

#### Core Takeaways to Carry Into Advanced

1. **Self-Similarity & Contract First:** Every recursive function needs a one-sentence contract, at least one base case, and a recursive step that makes strict progress toward that base case.
2. **Pick the Right Visual Lens (Topic 2):** Draw **Call Stack Boxes** for linear order & debugging, **Recursion Trees** for branching & complexity, **Decision Trees** for choices & backtracking, and **Box Reduction** for linked lists & induction.
3. **Call Stack Mechanics (Topic 3):** Winding pushes frames (Pre-Work); unwinding pops frames in LIFO order (Post-Work). Peak stack depth determines **Space**, while total frames × per-frame work determines **Time**.
4. **The Leap of Faith (Topic 4):** Never simulate 8 nested levels in your head while designing — trust that `f(smaller)` obeys its contract, and verify only the current layer plus the base case.
5. **Follow the 5-Step Blueprint (Topic 5):** Contract → Draw `N = 2..3` → All Base Cases → Pre/Recurse/Post Recurrence → Verify Termination, Mutation & Complexity.
6. **Top-Down vs Bottom-Up:** Pass state down (Parameterized) when accumulating paths or building tail recursion; return values up (Functional) when computing aggregates, counts, or memoizable DP states.
7. **Everyday Hygiene:** Pass indices `(i)` or `(l, r)` instead of slicing `O(N^2)` copies; snapshot mutable paths (`path[:]`); guard base cases with inequalities (`<=`); and use an indented trace logger whenever stuck.
8. **Multi-Contract Puzzles (Topic 15):** When a 1-layer bridge needs recursion itself (like sorting or reversing a stack without loops), compose two separate recursive contracts — an outer function plus a focused recursive helper.

#### You Can Now Confidently

1. Trace exact Pre-Work vs Post-Work execution order and explain why a `O(2^N)` branching tree still uses only `O(N)` call-stack space.
2. Solve linear, array, string, linked-list, binary-tree, and divide-and-conquer recursion problems cleanly in Python and JavaScript.
3. Estimate Time and Space complexity directly from a recursion tree and catch the 6 most common recursion bugs on sight.
4. Step directly into **Advanced** (Topics 17–44) to master Backtracking decision trees, Graph/Tree DP, Memoization, Tail Call Optimization, Trampolines, and full pattern-recognition playbooks.

---

<a id="advanced"></a>

## Advanced

Master every major recursion family and production technique: Backtracking decision trees, Graph/Tree DP, Recursive Descent parsing, Memoization-to-DP conversion, Tail Call Optimization, CPS/Trampolines, iterative stack conversion, plus a complete Visual Gallery, Cheat Sheet, and Decision Playbook.

<a id="unit-4"></a>

## Unit 4 — Decision Trees & Backtracking Mastery

Learn to model combinatorial search as a state-space tree with the universal Choose → Explore → Unchoose skeleton, pruning, and deduplication invariants.

---

<a id="17-the-backtracking-mental-model"></a>

## 17. The Backtracking Mental Model: Choose, Explore, Unchoose

### Theory

- **Core Skeleton** `Choose -> Explore -> Unchoose` <!-- great -->
- **Key Speedup** `Prune invalid branches early` <!-- great -->
- **Memory** `Shared mutable path O(depth)` <!-- good -->

**Backtracking** is depth-first search over an implicit **Decision (State-Space) Tree** where you build a candidate solution one choice at a time and immediately **abandon ("prune")** any branch that cannot possibly lead to a valid answer.

1. **The Universal 3-Line Backtracking Heartbeat:**
   - **Choose (Pre-Work):** Commit one candidate decision to the shared `state` / `path` (e.g., `path.append(x)` or mark `used[i] = True`).
   - **Explore (Recurse):** Recurse deeper to make the next decision.
   - **Unchoose (Post-Work):** Undo the exact mutation you made (`path.pop()` or `used[i] = False`) so the next sibling branch sees a clean state!
2. **Proactive vs Reactive Pruning:**
   - **Reactive pruning** recurses first and checks `if invalid: return` at the top of the child frame.
   - **Proactive pruning** checks `if is_valid(choice):` *before* making the recursive call — saving millions of useless stack frame pushes in dense search spaces like Sudoku and N-Queens.
3. **Mutable Shared State vs Immutable Copies:** Passing `path + [x]` copies the whole list on every node (clean, zero unchoose needed, but `O(depth)` extra allocation per node). Mutating one shared `path` with `append`/`pop` is faster and only copies at valid leaves (`res.append(path[:])`).
4. **The Three Questions That Design Any Backtracking Function:**
   - **What is a valid goal state (leaf)?** (When do we record a snapshot?)
   - **What choices are legal from the current state?** (Loop bounds + pruning constraints)
   - **What state changes on Choose and must be restored on Unchoose?** (Keep the undo mirror 100% symmetric!)

#### State-Space Tree vs Call Stack During Backtracking

```text
Choose -> Explore -> Unchoose on choices [A, B] of length 2:
              []                     Call stack only holds ONE active branch at a time:
           /      \                  1. push A -> [A]
        [A]        [B]               2. push A -> [A, A] (record!) -> pop A -> [A]
       /   \      /   \              3. push B -> [A, B] (record!) -> pop B -> [A]
    [A,A] [A,B] [B,A] [B,B]          4. pop A  -> []  (clean slate for [B] branch!)
```

> **Analogy** 🎬
>
> **Picture it — Trying keys on a locked corridor of doors**
>
> You walk through door #1 leaving a chalk mark (`Choose`), explore rooms behind it (`Explore`), and when you hit a dead end you walk back out and **erase the chalk mark** (`Unchoose`) before trying door #2 so the hallway looks untouched.

> **Interactive animation:** `rec-backtracking-cycle`

```python
# Canonical Choose -> Explore -> Unchoose template: all length-k strings from alphabet
def k_length_words(chars, k):
    res = []
    path = []

    def backtrack():
        if len(path) == k:
            res.append("".join(path))
            return
        for ch in chars:
            path.append(ch)     # 1. Choose
            backtrack()         # 2. Explore
            path.pop()          # 3. Unchoose

    backtrack()
    return res


print(k_length_words(["a", "b"], 2))  # ['aa', 'ab', 'ba', 'bb']
```

```javascript
// Canonical Choose -> Explore -> Unchoose template: all length-k strings from alphabet
function kLengthWords(chars, k) {
    const res = [];
    const path = [];

    function backtrack() {
        if (path.length === k) {
            res.push(path.join(""));
            return;
        }
        for (const ch of chars) {
            path.push(ch);      // 1. Choose
            backtrack();        // 2. Explore
            path.pop();         // 3. Unchoose
        }
    }

    backtrack();
    return res;
}

console.log(kLengthWords(["a", "b"], 2));  // [ 'aa', 'ab', 'ba', 'bb' ]
```

- **Strength — Solves NP-hard search problems cleanly when `N` is small (`N <= 20–30`).** Pruning often reduces astronomical search trees by orders of magnitude.
- **Weakness — Easy to forget one piece of Unchoose.** Forgetting to unmark a `visited` flag or restore a counter silently corrupts all subsequent sibling branches.

> **Key idea**
>
> **Symmetry Rule:** Every mutation written *above* the recursive call MUST have its exact inverse written *below* the recursive call in reverse order.

### Questions

1. Binary Strings Without Consecutive Ones (Reactive vs Proactive Pruning)

```text
Given an integer n, return all binary strings of length n that do NOT contain "11".
Example: n = 3 -> ["000", "001", "010", "100", "101"]
```

#### 1. Reactive Pruning (Check After Recursing)

Generates both `'0'` and `'1'` branches unconditionally, rejecting `"11"` inside the child frame's base guard.

```python
# Approach: Reactive Backtracking (Prune Inside Child)
# Contract: dfs(path) collects valid length-n strings with no adjacent '1's.
def no_consec_ones_reactive(n):
    res = []
    path = []

    def dfs():
        # Reactive guard: reject invalid state after entering the frame
        if len(path) >= 2 and path[-1] == "1" and path[-2] == "1":
            return
        if len(path) == n:
            res.append("".join(path))
            return
        for bit in ("0", "1"):
            path.append(bit)
            dfs()
            path.pop()

    dfs()
    return res


print(no_consec_ones_reactive(3))  # ['000', '001', '010', '100', '101']

# Time Complexity: O(N * Fib(N + 2)) - still pushes invalid child frames before returning.
# Space Complexity: O(N) - path and call stack depth N.
```

```javascript
// Approach: Reactive Backtracking (Prune Inside Child)
function noConsecOnesReactive(n) {
    const res = [];
    const path = [];
    function dfs() {
        if (path.length >= 2 && path[path.length - 1] === "1" && path[path.length - 2] === "1") return;
        if (path.length === n) {
            res.push(path.join(""));
            return;
        }
        for (const bit of ["0", "1"]) {
            path.push(bit);
            dfs();
            path.pop();
        }
    }
    dfs();
    return res;
}

console.log(noConsecOnesReactive(3));  // [ '000', '001', '010', '100', '101' ]

// Time Complexity: O(N * Fib(N + 2)) - enters invalid leaves before rejecting.
// Space Complexity: O(N) - stack depth N.
```

#### 2. Proactive Pruning (Guard Before Recursing)

Only explores `'1'` when the previous character is not `'1'`, eliminating every invalid stack frame before it is ever allocated!

```python
# Approach: Proactive Backtracking (Prune Before Pushing Frame)
# Contract: dfs(prev_one) extends path only with legal next bits.
def no_consec_ones_proactive(n):
    res = []
    path = []

    def dfs(prev_one):
        if len(path) == n:
            res.append("".join(path))
            return
        # '0' is always legal
        path.append("0")
        dfs(False)
        path.pop()
        # Proactively skip '1' if previous bit was already '1'
        if not prev_one:
            path.append("1")
            dfs(True)
            path.pop()

    dfs(False)
    return res


print(no_consec_ones_proactive(3))  # ['000', '001', '010', '100', '101']

# Time Complexity: O(N * Fib(N + 2)) - zero wasted invalid frames pushed!
# Space Complexity: O(N) - call stack depth is N.
```

```javascript
// Approach: Proactive Backtracking (Prune Before Pushing Frame)
function noConsecOnesProactive(n) {
    const res = [];
    const path = [];
    function dfs(prevOne) {
        if (path.length === n) {
            res.push(path.join(""));
            return;
        }
        path.push("0");
        dfs(false);
        path.pop();
        if (!prevOne) {
            path.push("1");
            dfs(true);
            path.pop();
        }
    }
    dfs(false);
    return res;
}

console.log(noConsecOnesProactive(3));  // [ '000', '001', '010', '100', '101' ]

// Time Complexity: O(N * Fib(N + 2)) - visits only valid prefixes.
// Space Complexity: O(N) - stack depth N.
```

> **Interactive animation:** `q-proactive-vs-reactive`

2. Generate All Length-`k` Words From an Alphabet (Mutable Path vs Immutable Copy)

```text
Given an array of distinct characters chars and an integer k, return all strings of length k
formed by picking characters (repetition allowed).
Example: chars = ["a", "b"], k = 2 -> ["aa", "ab", "ba", "bb"]
```

#### 1. Shared Mutable Path (Choose -> Explore -> Unchoose)

Mutates one shared `path` buffer (`append` / `pop`) and copies only at valid length-`k` leaves, avoiding `O(k)` intermediate copies on every internal node.

```python
# Approach: Mutable Path Backtracking (Choose -> Explore -> Unchoose)
def gen_words_mutable(chars, k):
    res, path = [], []

    def dfs():
        if len(path) == k:
            res.append("".join(path))
            return
        for ch in chars:
            path.append(ch)
            dfs()
            path.pop()

    dfs()
    return res


print(gen_words_mutable(["a", "b"], 2))  # ['aa', 'ab', 'ba', 'bb']

# Time Complexity: O(k * M^k) where M = len(chars).
# Space Complexity: O(k) - single shared path + stack depth k.
```

```javascript
// Approach: Mutable Path Backtracking (Choose -> Explore -> Unchoose)
function genWordsMutable(chars, k) {
    const res = [], path = [];
    function dfs() {
        if (path.length === k) {
            res.push(path.join(""));
            return;
        }
        for (const ch of chars) {
            path.push(ch);
            dfs();
            path.pop();
        }
    }
    dfs();
    return res;
}

console.log(genWordsMutable(["a", "b"], 2));  // [ 'aa', 'ab', 'ba', 'bb' ]

// Time Complexity: O(k * M^k) - M^k leaves joined in O(k).
// Space Complexity: O(k) - stack depth k + shared path.
```

#### 2. Immutable Prefix Passing (Zero Unchoose Needed)

Passes `prefix + ch` down by value — concise and immune to undo bugs, at the cost of allocating intermediate string copies on every internal node.

```python
# Approach: Immutable Prefix Passing
def gen_words_immutable(chars, k):
    res = []

    def dfs(prefix):
        if len(prefix) == k:
            res.append(prefix)
            return
        for ch in chars:
            dfs(prefix + ch)

    dfs("")
    return res


print(gen_words_immutable(["a", "b"], 2))  # ['aa', 'ab', 'ba', 'bb']

# Time Complexity: O(k * M^k) - copies prefix on every node.
# Space Complexity: O(k^2) - live intermediate string prefixes across k frames.
```

```javascript
// Approach: Immutable Prefix Passing
function genWordsImmutable(chars, k) {
    const res = [];
    function dfs(prefix) {
        if (prefix.length === k) {
            res.push(prefix);
            return;
        }
        for (const ch of chars) dfs(prefix + ch);
    }
    dfs("");
    return res;
}

console.log(genWordsImmutable(["a", "b"], 2));  // [ 'aa', 'ab', 'ba', 'bb' ]

// Time Complexity: O(k * M^k) - copies prefix on every node across M^k leaves of length k.
// Space Complexity: O(k^2) - live prefix strings across k frames.
```

> **Interactive animation:** `q-mutable-vs-immutable-path`

3. Letter Case Permutation (Selective Branching on Letters Only)

```text
Given an alphanumeric string s, transform every letter individually to lowercase or uppercase
to generate all possible strings (digits do NOT branch).
Example: s = "a1b" -> ["a1b", "a1B", "A1b", "A1B"]
```

#### 1. Conditional-Branch Backtracking

Only creates 2 branches when `s[i]` is alphabetic (`L` letters total); digits take 1 straight step with zero wasted branching.

```python
# Approach: Selective-Branch Backtracking
def letter_case_permutation(s):
    res, path = [], []

    def dfs(i):
        if i == len(s):
            res.append("".join(path))
            return
        if s[i].isalpha():
            for ch in (s[i].lower(), s[i].upper()):
                path.append(ch)
                dfs(i + 1)
                path.pop()
        else:
            path.append(s[i])
            dfs(i + 1)
            path.pop()

    dfs(0)
    return res


print(letter_case_permutation("a1b"))  # ['a1b', 'a1B', 'A1b', 'A1B']

# Time Complexity: O(N * 2^L) where L is the count of letters in s.
# Space Complexity: O(N) - call stack depth N + shared path.
```

```javascript
// Approach: Selective-Branch Backtracking
function letterCasePermutation(s) {
    const res = [], path = [];
    function dfs(i) {
        if (i === s.length) {
            res.push(path.join(""));
            return;
        }
        if (/[a-zA-Z]/.test(s[i])) {
            for (const ch of [s[i].toLowerCase(), s[i].toUpperCase()]) {
                path.push(ch);
                dfs(i + 1);
                path.pop();
            }
        } else {
            path.push(s[i]);
            dfs(i + 1);
            path.pop();
        }
    }
    dfs(0);
    return res;
}

console.log(letterCasePermutation("a1b"));  // [ 'a1b', 'a1B', 'A1b', 'A1B' ]

// Time Complexity: O(N * 2^L) where L is number of alphabetic chars.
// Space Complexity: O(N) - call stack depth N.
```

> **Interactive animation:** `q-letter-case-branch`

---

<a id="18-subsets-and-power-set-patterns"></a>

## 18. Subsets & Include/Exclude Decision Trees

### Theory

- **Total Subsets** `2^N` <!-- ok -->
- **Tree Shape A** `Pick / Not-Pick Binary Tree` <!-- great -->
- **Tree Shape B** `Start-Index For-Loop Tree` <!-- great -->

Generating subsets (the power set) is the **atom of combinatorial recursion**. There are **two equivalent mental models** — learning both unlocks every downstream Combinations, Partitioning, and Knapsack problem.

1. **Mental Model A — Include / Exclude (Pick vs Skip) Binary Tree:** At index `i`, make a binary decision about `nums[i]`: either **include** it in `path` or **exclude** it. Every leaf at `i == len(nums)` is one complete subset (`2^N` leaves). Best when translating directly into **0/1 Knapsack DP**.
2. **Mental Model B — Start-Index For-Loop Tree:** At `dfs(start)`, record `path[:]` at **every node** (not just leaves!), then loop `j` from `start` to `n - 1` to pick the *next* element to append, recursing with `dfs(j + 1)`. Every node in the tree is a distinct subset. Best when **deduplicating duplicates** or enforcing **fixed-size combinations**.
3. **Handling Duplicate Elements (`Subsets II`):** If `nums = [1, 2, 2]`, naive branching produces `[1, 2]` twice. The airtight fix has two lines:
   - **Sort `nums` first** so identical elements are adjacent.
   - **Skip same-level duplicates:** inside the for-loop, `if j > start and nums[j] == nums[j - 1]: continue`! Why `j > start` (and NOT `j > 0`)? Because picking the second `2` at a **deeper level** (`[2, 2]`) is allowed (`j == start`), whereas starting a **sibling branch** at the *same level* with the same value (`j > start`) would duplicate the exact subtree we just explored!

#### Comparing Both Subset Trees on `[1, 2]`

```text
Model A: Pick / Skip (answers at leaves)      Model B: Start-Index Loop (answers at ALL nodes)
                i=0, []                                        []
              /         \                                    /    \
       pick 1            skip 1                           [1]      [2]
         [1]               []                              |
       /     \           /    \                         [1, 2]
   pick 2  skip 2    pick 2  skip 2
   [1, 2]   [1]       [2]     []              Notice: Only 4 nodes total vs 7 in Model A!
```

> **Analogy** 🎬
>
> **Picture it — Building a pizza topping order**
>
> **Model A (Pick/Skip)** walks down the menu asking *"Yes or No?"* for each topping one by one. **Model B (Start-Index)** says *"Here is a valid pizza as-is; optionally add one more topping listed *after* your last chosen topping so you never build `{pepperoni, mushroom}` and `{mushroom, pepperoni}` twice."*

> **Interactive animation:** `rec-subsets-two-trees`

```python
# Model B (Start-Index) cleanly handles duplicates with `if j > start and nums[j] == nums[j-1]`
def subsets_with_dup(nums):
    nums = sorted(nums)
    res, path = [], []

    def dfs(start):
        res.append(path[:])
        for j in range(start, len(nums)):
            # Skip duplicate value at the SAME decision level
            if j > start and nums[j] == nums[j - 1]:
                continue
            path.append(nums[j])
            dfs(j + 1)
            path.pop()

    dfs(0)
    return res


print(subsets_with_dup([1, 2, 2]))  # [[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]
```

```javascript
// Model B (Start-Index) cleanly handles duplicates with `j > start && nums[j] === nums[j - 1]`
function subsetsWithDup(nums) {
    const sorted = [...nums].sort((a, b) => a - b);
    const res = [], path = [];

    function dfs(start) {
        res.push([...path]);
        for (let j = start; j < sorted.length; j++) {
            // Skip duplicate value at the SAME decision level
            if (j > start && sorted[j] === sorted[j - 1]) continue;
            path.push(sorted[j]);
            dfs(j + 1);
            path.pop();
        }
    }

    dfs(0);
    return res;
}

console.log(subsetsWithDup([1, 2, 2]));
// [ [], [ 1 ], [ 1, 2 ], [ 1, 2, 2 ], [ 2 ], [ 2, 2 ] ]
```

- **Strength — Start-index guarantees unordered uniqueness without sets.** Passing `j + 1` enforces sorted index order (`i1 < i2 < ...`) so permutations of the same subset never arise.
- **Weakness — Forgetting to sort before applying the `j > start` rule.** Duplicate skipping relies completely on equal values sitting next to each other.

> **Interview**
>
> When explaining `if j > start and nums[j] == nums[j - 1]: continue`, always say the magic phrase: **"This skips duplicate choices at the *same tree level* while still allowing duplicate elements along the *same root-to-leaf path*."**

### Questions

1. Generate All Subsets of Distinct Integers (Pick/Skip vs Start-Index)

```text
Given an array of distinct integers nums, return all possible subsets (the power set).
Example: nums = [1, 2, 3] -> [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]
```

#### 1. Pick / Not-Pick Binary Decision Tree

Makes an explicit include/exclude decision at each index `i`, recording snapshots only at leaves (`i == len(nums)`).

```python
# Approach: Binary Pick / Skip Decision Tree
# Contract: dfs(i) explores both excluding and including nums[i].
def subsets_pick_skip(nums):
    res, path = [], []

    def dfs(i):
        if i == len(nums):
            res.append(path[:])
            return
        # Choice 1: Include nums[i]
        path.append(nums[i])
        dfs(i + 1)
        path.pop()
        # Choice 2: Exclude nums[i]
        dfs(i + 1)

    dfs(0)
    return res


print(subsets_pick_skip([1, 2, 3]))
# [[1, 2, 3], [1, 2], [1, 3], [1], [2, 3], [2], [3], []]

# Time Complexity: O(N * 2^N) - 2^N leaves, O(N) copy per leaf.
# Space Complexity: O(N) - recursion depth N + shared path.
```

```javascript
// Approach: Binary Pick / Skip Decision Tree
function subsetsPickSkip(nums) {
    const res = [], path = [];
    function dfs(i) {
        if (i === nums.length) {
            res.push([...path]);
            return;
        }
        path.push(nums[i]);
        dfs(i + 1);
        path.pop();
        dfs(i + 1);
    }
    dfs(0);
    return res;
}

console.log(subsetsPickSkip([1, 2, 3]));
// [ [ 1, 2, 3 ], [ 1, 2 ], [ 1, 3 ], [ 1 ], [ 2, 3 ], [ 2 ], [ 3 ], [] ]

// Time Complexity: O(N * 2^N) - copies each of 2^N subsets.
// Space Complexity: O(N) - stack depth N.
```

#### 2. Start-Index For-Loop Tree

Records `path[:]` at every node and loops over candidate indices `start..n-1` — fewer total frames and directly extensible to duplicates and fixed-size combinations.

```python
# Approach: Start-Index For-Loop Tree
# Contract: dfs(start) records current subset and extends with elements from start onward.
def subsets_loop(nums):
    res, path = [], []

    def dfs(start):
        res.append(path[:])
        for j in range(start, len(nums)):
            path.append(nums[j])
            dfs(j + 1)
            path.pop()

    dfs(0)
    return res


print(subsets_loop([1, 2, 3]))
# [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]

# Time Complexity: O(N * 2^N) - 2^N tree nodes total, O(N) copy each.
# Space Complexity: O(N) - call stack depth N.
```

```javascript
// Approach: Start-Index For-Loop Tree
function subsetsLoop(nums) {
    const res = [], path = [];
    function dfs(start) {
        res.push([...path]);
        for (let j = start; j < nums.length; j++) {
            path.push(nums[j]);
            dfs(j + 1);
            path.pop();
        }
    }
    dfs(0);
    return res;
}

console.log(subsetsLoop([1, 2, 3]));
// [ [], [ 1 ], [ 1, 2 ], [ 1, 2, 3 ], [ 1, 3 ], [ 2 ], [ 2, 3 ], [ 3 ] ]

// Time Complexity: O(N * 2^N) - 2^N nodes, O(N) copy each.
// Space Complexity: O(N) - stack depth N.
```

> **Interactive animation:** `q-subsets-compare`

2. Subsets II — Unique Subsets With Duplicate Elements (Sort + `j > start` Dedup)

```text
Given an integer array nums that may contain duplicates, return all unique subsets
(the solution set must not contain duplicate subsets).
Example: nums = [1, 2, 2] -> [[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]
```

#### 1. Sorted Start-Index Loop With Same-Level Skip

Sorts first so identical values sit adjacent, then skips `j > start and nums[j] == nums[j - 1]` to block duplicate sibling subtrees while still permitting `[2, 2]` along the same path!

```python
# Approach: Sorted Start-Index With Level Deduplication
def subsets_ii(nums):
    arr = sorted(nums)
    res, path = [], []

    def dfs(start):
        res.append(path[:])
        for j in range(start, len(arr)):
            if j > start and arr[j] == arr[j - 1]:
                continue
            path.append(arr[j])
            dfs(j + 1)
            path.pop()

    dfs(0)
    return res


print(subsets_ii([1, 2, 2]))  # [[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]

# Time Complexity: O(N * 2^N) worst-case (all distinct).
# Space Complexity: O(N) - call stack depth N + shared path.
```

```javascript
// Approach: Sorted Start-Index With Level Deduplication
function subsetsII(nums) {
    const arr = [...nums].sort((a, b) => a - b);
    const res = [], path = [];
    function dfs(start) {
        res.push([...path]);
        for (let j = start; j < arr.length; j++) {
            if (j > start && arr[j] === arr[j - 1]) continue;
            path.push(arr[j]);
            dfs(j + 1);
            path.pop();
        }
    }
    dfs(0);
    return res;
}

console.log(subsetsII([1, 2, 2]));
// [ [], [ 1 ], [ 1, 2 ], [ 1, 2, 2 ], [ 2 ], [ 2, 2 ] ]

// Time Complexity: O(N * 2^N) worst-case - 2^N subsets when all elements are distinct, O(N) copy per subset.
// Space Complexity: O(N) - call stack depth N.
```

> **Interactive animation:** `q-subsets-ii-dedup`

3. Subsets of Exact Size `k` Summing to `target` (Depth + Sum Pruning)

```text
Given an array of positive distinct integers nums, size k, and target sum, return all subsets
of exact length k whose elements add up to target.
Example: nums = [1, 2, 3, 4, 5], k = 3, target = 9 -> [[1, 3, 5], [2, 3, 4]]
```

#### 1. Sorted Start-Index With Dual Length & Sum Pruning

Prunes whenever `len(path) == k`, remaining elements `< k - len(path)`, or `nums[j] > rem`!

```python
# Approach: Dual-Pruned Subset Search (Length + Sorted Sum Bound)
def k_size_target_subsets(nums, k, target):
    arr = sorted(nums)
    res, path = [], []

    def dfs(start, rem):
        need = k - len(path)
        if need == 0:
            if rem == 0:
                res.append(path[:])
            return
        limit = len(arr) - need + 1
        for j in range(start, limit):
            if arr[j] > rem:
                break
            path.append(arr[j])
            dfs(j + 1, rem - arr[j])
            path.pop()

    dfs(0, target)
    return res


print(k_size_target_subsets([1, 2, 3, 4, 5], 3, 9))  # [[1, 3, 5], [2, 3, 4]]

# Time Complexity: O(k * C(N, k)) upper bound, tightly pruned by sum & remaining-count guards.
# Space Complexity: O(k) - recursion depth bounded by k.
```

```javascript
// Approach: Dual-Pruned Subset Search (Length + Sorted Sum Bound)
function kSizeTargetSubsets(nums, k, target) {
    const arr = [...nums].sort((a, b) => a - b);
    const res = [], path = [];
    function dfs(start, rem) {
        const need = k - path.length;
        if (need === 0) {
            if (rem === 0) res.push([...path]);
            return;
        }
        const limit = arr.length - need + 1;
        for (let j = start; j < limit; j++) {
            if (arr[j] > rem) break;
            path.push(arr[j]);
            dfs(j + 1, rem - arr[j]);
            path.pop();
        }
    }
    dfs(0, target);
    return res;
}

console.log(kSizeTargetSubsets([1, 2, 3, 4, 5], 3, 9));  // [ [ 1, 3, 5 ], [ 2, 3, 4 ] ]

// Time Complexity: O(k * C(N, k)) worst-case, sharply pruned.
// Space Complexity: O(k) - call stack depth k.
```

> **Interactive animation:** `q-subsets-k-sum`

---

<a id="19-combinations-and-target-sum-patterns"></a>

## 19. Combinations & Target-Sum Patterns

### Theory

- **Order Matters?** `No (use start index)` <!-- great -->
- **Reuse Same Element?** `dfs(j) vs dfs(j + 1)` <!-- great -->
- **Early Pruning** `Sort + break when val > rem` <!-- good -->

Combinations and Target-Sum problems are controlled variations of the **Start-Index For-Loop Tree** with just **three dial settings** you flip depending on the problem constraints:

1. **Dial 1 — Unlimited Reuse vs Single Use:**
   - **Unlimited reuse** (`Combination Sum I`, coin change): recurse with **`dfs(j, rem - nums[j])`** (stay at index `j` so you can pick `nums[j]` again, while still forbidding earlier indices `< j` so `[2, 3]` and `[3, 2]` are not duplicated!).
   - **Single use per element** (`Combination Sum II`, `k`-combinations): recurse with **`dfs(j + 1, rem - nums[j])`** (advance past `j`).
2. **Dial 2 — Duplicates in Input Array:** If input has duplicate numbers and output must contain unique combinations only, **sort first** and add `if j > start and nums[j] == nums[j - 1]: continue`.
3. **Dial 3 — Aggressive Early Pruning (Sort + `break`):**
   - For **Target Sum** with positive numbers: sort `candidates` first. Inside the loop, as soon as `candidates[j] > rem`, **`break`** (not just `continue`!) because every later candidate is even larger!
   - For **Fixed-Size `k` Combinations** (`1..n`): stop the loop when fewer elements remain than you still need: `need = k - len(path)`, so `j` only needs to run up to `n - need + 1`!

#### The 3 Combination Dial Settings at a Glance

```text
Problem Variant               Next Index   Duplicate Guard?             Early Prune
1. Choose k from 1..n         j + 1        No                           j <= n - (k - len(path)) + 1
2. Unlimited target sum       j            No (distinct candidates)     sort + break if val > rem
3. Single-use target sum      j + 1        Yes (sort + j > start)       sort + break if val > rem
```

> **Analogy** 🎬
>
> **Picture it — Making exact change from sorted coin trays**
>
> You inspect coin trays from smallest to largest (`start` moves right, never left). For unlimited coins, you can keep dipping into the current tray (`j`). The instant a tray's coin value exceeds your remaining change (`coin > rem`), you stop looking at all larger trays immediately (`break`).

> **Interactive animation:** `rec-combination-sum-prune`

```python
# Fixed-size k combinations from 1..n with upper-bound pruning
def combine_k(n, k):
    res, path = [], []

    def dfs(start):
        need = k - len(path)
        if need == 0:
            res.append(path[:])
            return
        # Prune: must leave at least `need` numbers from j..n inclusive
        limit = n - need + 1
        for j in range(start, limit + 1):
            path.append(j)
            dfs(j + 1)
            path.pop()

    dfs(1)
    return res


print(combine_k(4, 2))  # [[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]]
```

```javascript
// Fixed-size k combinations from 1..n with upper-bound pruning
function combineK(n, k) {
    const res = [], path = [];

    function dfs(start) {
        const need = k - path.length;
        if (need === 0) {
            res.push([...path]);
            return;
        }
        // Prune: must leave at least `need` numbers from j..n inclusive
        const limit = n - need + 1;
        for (let j = start; j <= limit; j++) {
            path.push(j);
            dfs(j + 1);
            path.pop();
        }
    }

    dfs(1);
    return res;
}

console.log(combineK(4, 2));
// [ [ 1, 2 ], [ 1, 3 ], [ 1, 4 ], [ 2, 3 ], [ 2, 4 ], [ 3, 4 ] ]
```

- **Strength — One single 10-line template solves an entire family of LeetCode/interview problems.** Changing `j` vs `j + 1` and adding one `break` handles every variant.
- **Weakness — `break` pruning fails if negative numbers exist.** Only `break` on `val > rem` when all remaining candidates are strictly non-negative!

> **Warning**
>
> Always verify whether candidates are guaranteed **positive**. If negative numbers are allowed, a larger prefix could later be brought back down by a negative number — so `val > rem` pruning would wrongly discard valid answers!

### Questions

1. Combination Sum (Unlimited Reuse) & Combination Sum II (Single Use + Duplicates)

```text
Given positive candidates and a target:
(a) Combination Sum I: candidates are distinct and each may be used unlimited times.
(b) Combination Sum II: candidates may contain duplicates and each element used at most once.
Example (a): candidates = [2, 3, 6, 7], target = 7 -> [[2, 2, 3], [7]]
Example (b): candidates = [10, 1, 2, 7, 6, 1, 5], target = 8 -> [[1, 1, 6], [1, 2, 5], [1, 7], [2, 6]]
```

#### 1. Unlimited Reuse (`dfs(j, rem - c)`)

Sorts candidates so `if c > rem: break` cuts dead subtrees instantly, and passes `j` (not `j + 1`) to allow reusing the same coin.

```python
# Approach: Sorted Start-Index Backtracking (Unlimited Reuse)
# Contract: dfs(start, rem) collects combinations from candidates[start:] summing to rem.
def combination_sum_unlimited(candidates, target):
    candidates = sorted(candidates)
    res, path = [], []

    def dfs(start, rem):
        if rem == 0:
            res.append(path[:])
            return
        for j in range(start, len(candidates)):
            val = candidates[j]
            if val > rem:
                break  # All remaining candidates are >= val > rem
            path.append(val)
            dfs(j, rem - val)  # Stay at j to allow unlimited reuse
            path.pop()

    dfs(0, target)
    return res


print(combination_sum_unlimited([2, 3, 6, 7], 7))  # [[2, 2, 3], [7]]

# Time Complexity: O(N^(T / M + 1)) worst-case where T = target, M = min(candidates).
# Space Complexity: O(T / M) - max depth occurs picking the smallest candidate repeatedly.
```

```javascript
// Approach: Sorted Start-Index Backtracking (Unlimited Reuse)
function combinationSumUnlimited(candidates, target) {
    const nums = [...candidates].sort((a, b) => a - b);
    const res = [], path = [];
    function dfs(start, rem) {
        if (rem === 0) {
            res.push([...path]);
            return;
        }
        for (let j = start; j < nums.length; j++) {
            if (nums[j] > rem) break;
            path.push(nums[j]);
            dfs(j, rem - nums[j]);
            path.pop();
        }
    }
    dfs(0, target);
    return res;
}

console.log(combinationSumUnlimited([2, 3, 6, 7], 7));  // [ [ 2, 2, 3 ], [ 7 ] ]

// Time Complexity: O(N^(T / M + 1)) where M = min(candidates).
// Space Complexity: O(T / M) - recursion depth bounded by target / min_val.
```

#### 2. Single Use With Duplicate Skipping (`dfs(j + 1, rem - c)`)

Flips two dials: advances to `j + 1` (single use) and skips same-level duplicates (`j > start and nums[j] == nums[j - 1]`).

```python
# Approach: Sorted Start-Index Backtracking (Single Use + Level Dedup)
# Contract: dfs(start, rem) finds unique single-use subsets summing to rem.
def combination_sum_unique(candidates, target):
    nums = sorted(candidates)
    res, path = [], []

    def dfs(start, rem):
        if rem == 0:
            res.append(path[:])
            return
        for j in range(start, len(nums)):
            if j > start and nums[j] == nums[j - 1]:
                continue  # Skip duplicate choice at same level
            if nums[j] > rem:
                break
            path.append(nums[j])
            dfs(j + 1, rem - nums[j])  # Advance j + 1 for single use
            path.pop()

    dfs(0, target)
    return res


print(combination_sum_unique([10, 1, 2, 7, 6, 1, 5], 8))
# [[1, 1, 6], [1, 2, 5], [1, 7], [2, 6]]

# Time Complexity: O(N * 2^N) worst-case (significantly faster with sorting + pruning).
# Space Complexity: O(N) - max recursion depth is N.
```

```javascript
// Approach: Sorted Start-Index Backtracking (Single Use + Level Dedup)
function combinationSumUnique(candidates, target) {
    const nums = [...candidates].sort((a, b) => a - b);
    const res = [], path = [];
    function dfs(start, rem) {
        if (rem === 0) {
            res.push([...path]);
            return;
        }
        for (let j = start; j < nums.length; j++) {
            if (j > start && nums[j] === nums[j - 1]) continue;
            if (nums[j] > rem) break;
            path.push(nums[j]);
            dfs(j + 1, rem - nums[j]);
            path.pop();
        }
    }
    dfs(0, target);
    return res;
}

console.log(combinationSumUnique([10, 1, 2, 7, 6, 1, 5], 8));
// [ [ 1, 1, 6 ], [ 1, 2, 5 ], [ 1, 7 ], [ 2, 6 ] ]

// Time Complexity: O(N * 2^N) worst-case, heavily pruned in practice.
// Space Complexity: O(N) - call stack depth up to N.
```

> **Interactive animation:** `q-comb-sum-dials`

2. All `k`-Combinations From `1..n` With Upper-Bound Pruning

```text
Given two integers n and k, return all possible combinations of k numbers chosen from 1..n.
Use the upper-bound formula `limit = n - (k - len(path)) + 1` to prune dead tail branches.
Example: n = 4, k = 2 -> [[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]]
```

#### 1. Upper-Bound Pruned Combinations

Never starts a branch if fewer than `need = k - len(path)` numbers remain in `j..n`.

```python
# Approach: Upper-Bound Pruned k-Combinations
def combinations_k(n, k):
    res, path = [], []

    def dfs(start):
        need = k - len(path)
        if need == 0:
            res.append(path[:])
            return
        for j in range(start, n - need + 2):
            path.append(j)
            dfs(j + 1)
            path.pop()

    dfs(1)
    return res


print(combinations_k(4, 2))  # [[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]]

# Time Complexity: O(k * C(n, k)) - zero dead-end branches explored!
# Space Complexity: O(k) - stack depth k.
```

```javascript
// Approach: Upper-Bound Pruned k-Combinations
function combinationsK(n, k) {
    const res = [], path = [];
    function dfs(start) {
        const need = k - path.length;
        if (need === 0) {
            res.push([...path]);
            return;
        }
        for (let j = start; j <= n - need + 1; j++) {
            path.push(j);
            dfs(j + 1);
            path.pop();
        }
    }
    dfs(1);
    return res;
}

console.log(combinationsK(4, 2));
// [ [ 1, 2 ], [ 1, 3 ], [ 1, 4 ], [ 2, 3 ], [ 2, 4 ], [ 3, 4 ] ]

// Time Complexity: O(k * C(n, k)) - exact count of valid combinations.
// Space Complexity: O(k) - call stack height k.
```

> **Interactive animation:** `q-combinations-k-prune`

3. Combination Sum III — `k` Distinct Digits `1..9` Summing to `n`

```text
Find all valid combinations of k distinct numbers from 1..9 that sum to n.
Example: k = 3, n = 9 -> [[1, 2, 6], [1, 3, 5], [2, 3, 4]]
```

#### 1. Dual Upper-Bound & Remaining-Sum Pruning

Combines `j <= 9 - need + 1` with `if j > rem: break` to solve the fixed `1..9` search space in microseconds.

```python
# Approach: Dual-Pruned Digit Combinations (1..9)
def combination_sum3(k, n):
    res, path = [], []

    def dfs(start, rem):
        need = k - len(path)
        if need == 0:
            if rem == 0:
                res.append(path[:])
            return
        for j in range(start, 10 - need + 1):
            if j > rem:
                break
            path.append(j)
            dfs(j + 1, rem - j)
            path.pop()

    dfs(1, n)
    return res


print(combination_sum3(3, 9))  # [[1, 2, 6], [1, 3, 5], [2, 3, 4]]
print(combination_sum3(3, 7))  # [[1, 2, 4]]

# Time Complexity: O(k * C(9, k)) <= O(1) constant ceiling (at most 126 subsets).
# Space Complexity: O(k) - depth at most 9.
```

```javascript
// Approach: Dual-Pruned Digit Combinations (1..9)
function combinationSum3(k, n) {
    const res = [], path = [];
    function dfs(start, rem) {
        const need = k - path.length;
        if (need === 0) {
            if (rem === 0) res.push([...path]);
            return;
        }
        for (let j = start; j <= 9 - need + 1; j++) {
            if (j > rem) break;
            path.push(j);
            dfs(j + 1, rem - j);
            path.pop();
        }
    }
    dfs(1, n);
    return res;
}

console.log(combinationSum3(3, 9));  // [ [ 1, 2, 6 ], [ 1, 3, 5 ], [ 2, 3, 4 ] ]
console.log(combinationSum3(3, 7));  // [ [ 1, 2, 4 ] ]

// Time Complexity: O(k * C(9, k)) - tightly bounded.
// Space Complexity: O(k) - stack depth k <= 9.
```

> **Interactive animation:** `q-comb-sum-iii`

---

<a id="20-permutations-and-swapping-trees"></a>

## 20. Permutations: Visited Array vs In-Place Swapping

### Theory

- **Total Permutations** `N! (factorial)` <!-- bad -->
- **Order Matters?** `Yes (loop from 0, NOT start)` <!-- great -->
- **Two Styles** `used[] array vs Swap-in-place` <!-- good -->

In **Permutations**, order matters (`[1, 2]` and `[2, 1]` are *both* distinct answers), so we can no longer restrict the loop to `start..n-1`. Instead, at every slot we can choose **any element not yet chosen**.

1. **Mental Model A — `used[]` Boolean Array (Clean & Preserves Lexicographic Order):** Loop `i` from `0` to `n - 1`. Skip if `used[i]` is `True`; otherwise mark `used[i] = True`, `path.append(nums[i])`, recurse, and undo both! Total leaves = `N * (N - 1) * ... * 1 = N!`.
2. **Mental Model B — In-Place Swapping (`swap(nums[idx], nums[j])`):** Divide the array mentally into a **locked prefix `nums[0..idx-1]`** and a **remaining pool `nums[idx..n-1]`**. Loop `j` from `idx` to `n - 1`: swap `nums[j]` into slot `idx`, recurse `dfs(idx + 1)`, and swap back on unwind! Zero `used[]` array and zero separate `path` list.
3. **Handling Duplicate Elements (`Permutations II`):**
   - With **`used[]` + sorted input**: skip if `i > 0 and nums[i] == nums[i - 1] and not used[i - 1]`. Why `not used[i - 1]`? It forces identical copies to be used strictly left-to-right; trying the second copy while the first copy is *not currently in use* means we are at the same tree level and would repeat an identical subtree!
   - With **In-Place Swapping**: keep a local `seen_at_level = set()` inside each frame to ensure you never swap the same value into slot `idx` twice.

#### Permutations Decision Tree on `[1, 2, 3]`

```text
Slot 0 (3 choices):        [ ]
                      /     |     \
                    [1]    [2]    [3]
Slot 1 (2 choices): / \    / \    / \
                 [1,2][1,3][2,1][2,3][3,1][3,2]
Slot 2 (1 choice): |    |    |    |    |    |
                [123][132][213][231][312][321]   (3! = 6 leaves)
```

> **Analogy** 🎬
>
> **Picture it — Assigning 3 runners to Lanes 1, 2, and 3**
>
> For Lane 1, pick any of the 3 runners (`used[r] = True`). For Lane 2, pick any runner *not yet standing in a lane*. Once Lane 3 is filled, take a photo, then tell runners to step out of their lanes (`used[r] = False`) so you can try the next assignment.

> **Interactive animation:** `rec-permutations-tree`

```python
# Permutations II (with duplicates) using sorted + used[] guard
def permute_unique(nums):
    nums = sorted(nums)
    res, path = [], []
    used = [False] * len(nums)

    def dfs():
        if len(path) == len(nums):
            res.append(path[:])
            return
        for i in range(len(nums)):
            if used[i]:
                continue
            # Only allow nums[i] if its identical predecessor is already used in current path
            if i > 0 and nums[i] == nums[i - 1] and not used[i - 1]:
                continue
            used[i] = True
            path.append(nums[i])
            dfs()
            path.pop()
            used[i] = False

    dfs()
    return res


print(permute_unique([1, 1, 2]))  # [[1, 1, 2], [1, 2, 1], [2, 1, 1]]
```

```javascript
// Permutations II (with duplicates) using sorted + used[] guard
function permuteUnique(nums) {
    const sorted = [...nums].sort((a, b) => a - b);
    const res = [], path = [];
    const used = new Array(sorted.length).fill(false);

    function dfs() {
        if (path.length === sorted.length) {
            res.push([...path]);
            return;
        }
        for (let i = 0; i < sorted.length; i++) {
            if (used[i]) continue;
            // Only allow sorted[i] if its identical predecessor is already used in current path
            if (i > 0 && sorted[i] === sorted[i - 1] && !used[i - 1]) continue;
            used[i] = true;
            path.push(sorted[i]);
            dfs();
            path.pop();
            used[i] = false;
        }
    }

    dfs();
    return res;
}

console.log(permuteUnique([1, 1, 2]));
// [ [ 1, 1, 2 ], [ 1, 2, 1 ], [ 2, 1, 1 ] ]
```

- **Strength — `used[]` preserves sorted lexicographic output and makes deduplication trivial.** In-place swapping avoids auxiliary `used`/`path` arrays.
- **Weakness — Factorial growth (`10! = 3.6M`, `12! = 479M`).** Never attempt full permutation generation when `N > 10–11` unless heavy pruning or bitmask DP applies.

> **Key idea**
>
> **Subsets / Combinations vs Permutations in One Sentence:** Subsets & Combinations loop from **`start` to `n - 1`** (order doesn't matter); Permutations loop from **`0` to `n - 1`** with a `used[]` array (or swap from `idx` to `n - 1`) because order *does* matter.

### Questions

1. Generate All Permutations of Distinct Integers (`used[]` vs In-Place Swap)

```text
Given an array of distinct integers nums, return all N! permutations.
Example: nums = [1, 2, 3] -> [[1,2,3], [1,3,2], [2,1,3], [2,3,1], [3,1,2], [3,2,1]]
```

#### 1. `used[]` Boolean Array Approach

Builds `path` slot by slot while tracking chosen indices in `used[]`, yielding permutations in exact lexicographic order.

```python
# Approach: Visited/Used Array Backtracking
# Contract: dfs() fills remaining slots using any unused element.
def permute_used(nums):
    res, path = [], []
    used = [False] * len(nums)

    def dfs():
        if len(path) == len(nums):
            res.append(path[:])
            return
        for i in range(len(nums)):
            if used[i]:
                continue
            used[i] = True
            path.append(nums[i])
            dfs()
            path.pop()
            used[i] = False

    dfs()
    return res


print(permute_used([1, 2, 3]))
# [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]

# Time Complexity: O(N * N!) - N! leaves, O(N) copy per leaf.
# Space Complexity: O(N) - stack depth N + used[] + path.
```

```javascript
// Approach: Visited/Used Array Backtracking
function permuteUsed(nums) {
    const res = [], path = [];
    const used = new Array(nums.length).fill(false);
    function dfs() {
        if (path.length === nums.length) {
            res.push([...path]);
            return;
        }
        for (let i = 0; i < nums.length; i++) {
            if (used[i]) continue;
            used[i] = true;
            path.push(nums[i]);
            dfs();
            path.pop();
            used[i] = false;
        }
    }
    dfs();
    return res;
}

console.log(permuteUsed([1, 2, 3]));
// [ [ 1, 2, 3 ], [ 1, 3, 2 ], [ 2, 1, 3 ], [ 2, 3, 1 ], [ 3, 1, 2 ], [ 3, 2, 1 ] ]

// Time Complexity: O(N * N!) - N! permutations copied in O(N) each.
// Space Complexity: O(N) - call stack + used + path arrays.
```

#### 2. In-Place Swapping Approach

Swaps each candidate `j >= idx` directly into position `idx`, recurses on `idx + 1`, and swaps back on unwind — eliminating `used[]` and `path`.

```python
# Approach: In-Place Swapping Backtracking
# Contract: dfs(idx) fixes slot idx by swapping each nums[j] (j >= idx) into idx.
def permute_swap(nums):
    arr = nums[:]
    res = []

    def dfs(idx):
        if idx == len(arr):
            res.append(arr[:])
            return
        for j in range(idx, len(arr)):
            arr[idx], arr[j] = arr[j], arr[idx]  # Choose
            dfs(idx + 1)                         # Explore
            arr[idx], arr[j] = arr[j], arr[idx]  # Unchoose

    dfs(0)
    return res


print(permute_swap([1, 2, 3]))
# [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 2, 1], [3, 1, 2]]

# Time Complexity: O(N * N!) - N! permutations, O(N) copy per leaf.
# Space Complexity: O(N) - recursion stack only (no extra used/path arrays).
```

```javascript
// Approach: In-Place Swapping Backtracking
function permuteSwap(nums) {
    const arr = [...nums];
    const res = [];
    function dfs(idx) {
        if (idx === arr.length) {
            res.push([...arr]);
            return;
        }
        for (let j = idx; j < arr.length; j++) {
            [arr[idx], arr[j]] = [arr[j], arr[idx]];
            dfs(idx + 1);
            [arr[idx], arr[j]] = [arr[j], arr[idx]];
        }
    }
    dfs(0);
    return res;
}

console.log(permuteSwap([1, 2, 3]));
// [ [ 1, 2, 3 ], [ 1, 3, 2 ], [ 2, 1, 3 ], [ 2, 3, 1 ], [ 3, 2, 1 ], [ 3, 1, 2 ] ]

// Time Complexity: O(N * N!) - N! leaves.
// Space Complexity: O(N) - call stack depth N only.
```

> **Interactive animation:** `q-permute-compare`

2. Permutations II — Unique Permutations With Duplicate Elements (`not used[i - 1]`)

```text
Given an array nums that may contain duplicates, return all unique permutations.
Example: nums = [1, 1, 2] -> [[1, 1, 2], [1, 2, 1], [2, 1, 1]]
```

#### 1. Sorted `used[]` With Left-to-Right Duplicate Lock

Skips `nums[i]` whenever `nums[i] == nums[i - 1] and not used[i - 1]`, guaranteeing identical values are only chosen in strictly increasing index order per level.

```python
# Approach: Sorted used[] Array With Duplicate-Sibling Pruning
def permute_ii(nums):
    arr = sorted(nums)
    res, path = [], []
    used = [False] * len(arr)

    def dfs():
        if len(path) == len(arr):
            res.append(path[:])
            return
        for i in range(len(arr)):
            if used[i]:
                continue
            if i > 0 and arr[i] == arr[i - 1] and not used[i - 1]:
                continue
            used[i] = True
            path.append(arr[i])
            dfs()
            path.pop()
            used[i] = False

    dfs()
    return res


print(permute_ii([1, 1, 2]))  # [[1, 1, 2], [1, 2, 1], [2, 1, 1]]

# Time Complexity: O(N * N! / prod(freq!)) - visits only unique permutations.
# Space Complexity: O(N) - call stack + used[] + path.
```

```javascript
// Approach: Sorted used[] Array With Duplicate-Sibling Pruning
function permuteII(nums) {
    const arr = [...nums].sort((a, b) => a - b);
    const res = [], path = [];
    const used = new Array(arr.length).fill(false);
    function dfs() {
        if (path.length === arr.length) {
            res.push([...path]);
            return;
        }
        for (let i = 0; i < arr.length; i++) {
            if (used[i]) continue;
            if (i > 0 && arr[i] === arr[i - 1] && !used[i - 1]) continue;
            used[i] = true;
            path.push(arr[i]);
            dfs();
            path.pop();
            used[i] = false;
        }
    }
    dfs();
    return res;
}

console.log(permuteII([1, 1, 2]));
// [ [ 1, 1, 2 ], [ 1, 2, 1 ], [ 2, 1, 1 ] ]

// Time Complexity: O(N * unique_perms) - visits only unique permutations, O(N) copy per leaf.
// Space Complexity: O(N) - stack depth N.
```

> **Interactive animation:** `q-permute-ii-dedup`

3. `k`-Permutations (Ordered Arrangements of Length `k` From `n` Elements)

```text
Given an array of distinct elements nums and an integer k <= len(nums), return all ordered
arrangements of length k (P(n, k) = n! / (n - k)!).
Example: nums = [1, 2, 3], k = 2 -> [[1, 2], [1, 3], [2, 1], [2, 3], [3, 1], [3, 2]]
```

#### 1. Depth-Capped `used[]` Backtracking

Identical to full permutations except the base case stops early at `len(path) == k` instead of `len(nums)`.

```python
# Approach: Depth-Capped Permutation Backtracking
def k_permutations(nums, k):
    res, path = [], []
    used = [False] * len(nums)

    def dfs():
        if len(path) == k:
            res.append(path[:])
            return
        for i in range(len(nums)):
            if used[i]:
                continue
            used[i] = True
            path.append(nums[i])
            dfs()
            path.pop()
            used[i] = False

    dfs()
    return res


print(k_permutations([1, 2, 3], 2))
# [[1, 2], [1, 3], [2, 1], [2, 3], [3, 1], [3, 2]]

# Time Complexity: O(k * n! / (n - k)!) - stops immediately at depth k.
# Space Complexity: O(n) - used[] of size n + stack depth k.
```

```javascript
// Approach: Depth-Capped Permutation Backtracking
function kPermutations(nums, k) {
    const res = [], path = [];
    const used = new Array(nums.length).fill(false);
    function dfs() {
        if (path.length === k) {
            res.push([...path]);
            return;
        }
        for (let i = 0; i < nums.length; i++) {
            if (used[i]) continue;
            used[i] = true;
            path.push(nums[i]);
            dfs();
            path.pop();
            used[i] = false;
        }
    }
    dfs();
    return res;
}

console.log(kPermutations([1, 2, 3], 2));
// [ [ 1, 2 ], [ 1, 3 ], [ 2, 1 ], [ 2, 3 ], [ 3, 1 ], [ 3, 2 ] ]

// Time Complexity: O(k * P(n, k)) - stops at depth k, O(k) copy per length-k permutation.
// Space Complexity: O(n) - used array + depth k stack.
```

> **Interactive animation:** `q-k-permutations`

---

<a id="21-string-partitioning-and-generation"></a>

## 21. String Partitioning & Valid Structure Generation

### Theory

- **Generation Rule** `Maintain prefix invariant` <!-- great -->
- **Partition Rule** `Try every valid cut [start..end]` <!-- good -->
- **Pruning** `Never build invalid prefixes` <!-- great -->

String backtracking problems split cleanly into two mental patterns: **Constructive Generation** (append one legal character at a time while preserving an invariant like `close <= open`) and **Prefix-Cut Partitioning** (choose where to place the next scissor cut `end` so `s[start..end]` is valid, then recurse on `end + 1`).

1. **Constructive Generation (Invariant-Guarded Choices):** For *Generate Parentheses* of `n` pairs, track `(open_used, close_used)`. You may place `'('` only when `open_used < n`, and you may place `')'` only when `close_used < open_used`. That two-line invariant guarantees **100% of generated paths are valid** (Catalan number `C_n`), never wasting a single branch on unbalanced strings!
2. **Prefix-Cut Partitioning (`for end in range(start, n)`):** For *Palindrome Partitioning*, *Restore IP Addresses*, and *Word Break II*, visualize placing scissor cuts across `s`. At index `start`, try every substring `s[start : end + 1]`. If that prefix satisfies the rule (is a palindrome / valid IP octet `0..255` / dictionary word), append it to `path`, recurse on `end + 1`, and pop on unwind!
3. **Why Partitioning Has `2^(N - 1)` Possible Cuts:** Between `N` characters sit `N - 1` gaps; each gap either gets a cut or does not. Pruning invalid prefixes early (for example, IP octets longer than 3 chars or with leading zeros) collapses that exponential tree dramatically.

#### Prefix-Cut Partitioning Tree on `"aab"`

```text
start = 0:
  cut "a" (pal!) -> start = 1:
                      cut "a" (pal!) -> start = 2: cut "b" (pal!) -> ["a", "a", "b"]
                      cut "ab" (NOT pal -> PRUNE!)
  cut "aa" (pal!) -> start = 2:
                      cut "b" (pal!) -> ["aa", "b"]
  cut "aab" (NOT pal -> PRUNE!)
```

> **Analogy** 🎬
>
> **Picture it — Cutting a ribbon into valid badges**
>
> Hold scissors at position `start`. Try cutting a 1-inch, 2-inch, or 3-inch piece (`end`). If the cut piece fails inspection, throw the cut away and slide the scissors wider; if it passes, pin it to your board and cut the rest of the ribbon from `end + 1`.

> **Interactive animation:** `rec-generate-parens`

```python
# Constructive generation: all valid n-pair parentheses via open/close invariant
def generate_parens(n):
    res, path = [], []

    def dfs(opened, closed):
        if len(path) == 2 * n:
            res.append("".join(path))
            return
        if opened < n:
            path.append("(")
            dfs(opened + 1, closed)
            path.pop()
        if closed < opened:
            path.append(")")
            dfs(opened, closed + 1)
            path.pop()

    dfs(0, 0)
    return res


print(generate_parens(3))
# ['((()))', '(()())', '(())()', '()(())', '()()()']
```

```javascript
// Constructive generation: all valid n-pair parentheses via open/close invariant
function generateParens(n) {
    const res = [], path = [];

    function dfs(opened, closed) {
        if (path.length === 2 * n) {
            res.push(path.join(""));
            return;
        }
        if (opened < n) {
            path.push("(");
            dfs(opened + 1, closed);
            path.pop();
        }
        if (closed < opened) {
            path.push(")");
            dfs(opened, closed + 1);
            path.pop();
        }
    }

    dfs(0, 0);
    return res;
}

console.log(generateParens(3));
// [ '((()))', '(()())', '(())()', '()(())', '()()()' ]
```

- **Strength — Maintaining a prefix invariant guarantees zero wasted leaves.** Every leaf reached is an automatically valid answer.
- **Weakness — Checking validity of `s[start..end]` repeatedly.** For long strings in Palindrome Partitioning, precomputing a 2D `is_pal[i][j]` boolean table turns every cut check from `O(N)` into `O(1)`.

> **Tip**
>
> Whenever a problem says *"split string `s` into valid pieces / octets / palindromes / words"*, immediately reach for the **Prefix-Cut Loop**: `for end in range(start, len(s)): if valid(s[start:end+1]): dfs(end + 1)`.

### Questions

1. Palindrome Partitioning (All Ways to Cut `s` into Palindromes)

```text
Given a string s, partition s such that every substring of the partition is a palindrome.
Return all possible palindrome partitionings of s.
Example: s = "aab" -> [["a", "a", "b"], ["aa", "b"]]
```

#### 1. Prefix-Cut Backtracking

At each `start`, tries every prefix `s[start..end]`, recursing on `end + 1` only when the cut is a palindrome.

```python
# Approach: Prefix-Cut Backtracking
# Contract: dfs(start) partitions s[start:] into palindromic pieces.
def palindrome_partition(s):
    res, path = [], []

    def is_pal(l, r):
        while l < r:
            if s[l] != s[r]:
                return False
            l += 1
            r -= 1
        return True

    def dfs(start):
        if start == len(s):
            res.append(path[:])
            return
        for end in range(start, len(s)):
            if is_pal(start, end):
                path.append(s[start : end + 1])
                dfs(end + 1)
                path.pop()

    dfs(0)
    return res


print(palindrome_partition("aab"))  # [['a', 'a', 'b'], ['aa', 'b']]
print(palindrome_partition("aba"))  # [['a', 'b', 'a'], ['aba']]

# Time Complexity: O(N * 2^N) - up to 2^(N - 1) cut patterns, O(N) palindrome/copy work.
# Space Complexity: O(N) - recursion depth and current partition path at most N.
```

```javascript
// Approach: Prefix-Cut Backtracking
function palindromePartition(s) {
    const res = [], path = [];
    function isPal(l, r) {
        while (l < r) {
            if (s[l] !== s[r]) return false;
            l++;
            r--;
        }
        return true;
    }
    function dfs(start) {
        if (start === s.length) {
            res.push([...path]);
            return;
        }
        for (let end = start; end < s.length; end++) {
            if (isPal(start, end)) {
                path.push(s.slice(start, end + 1));
                dfs(end + 1);
                path.pop();
            }
        }
    }
    dfs(0);
    return res;
}

console.log(palindromePartition("aab"));  // [ [ 'a', 'a', 'b' ], [ 'aa', 'b' ] ]
console.log(palindromePartition("aba"));  // [ [ 'a', 'b', 'a' ], [ 'aba' ] ]

// Time Complexity: O(N * 2^N) - at most 2^(N - 1) partitions.
// Space Complexity: O(N) - stack depth up to N.
```

> **Interactive animation:** `q-palindrome-partition`

2. Generate All Valid `n`-Pair Parentheses (Prefix Invariant Generation)

```text
Given n pairs of parentheses, generate all combinations of well-formed parentheses.
Example: n = 3 -> ["((()))", "(()())", "(())()", "()(())", "()()()"]
```

#### 1. Open/Close Counter Invariant Backtracking

Only appends `'('` when `opened < n` and only appends `')'` when `closed < opened`, ensuring 100% of generated paths are valid Catalan structures.

```python
# Approach: Constructive Invariant Backtracking (Zero Invalid Leaves)
def gen_parentheses(n):
    res, path = [], []

    def dfs(opened, closed):
        if len(path) == 2 * n:
            res.append("".join(path))
            return
        if opened < n:
            path.append("(")
            dfs(opened + 1, closed)
            path.pop()
        if closed < opened:
            path.append(")")
            dfs(opened, closed + 1)
            path.pop()

    dfs(0, 0)
    return res


print(gen_parentheses(3))
# ['((()))', '(()())', '(())()', '()(())', '()()()']

# Time Complexity: O(4^n / sqrt(n)) - exact Catalan number C_n valid strings.
# Space Complexity: O(n) - stack depth 2n.
```

```javascript
// Approach: Constructive Invariant Backtracking (Zero Invalid Leaves)
function genParentheses(n) {
    const res = [], path = [];
    function dfs(opened, closed) {
        if (path.length === 2 * n) {
            res.push(path.join(""));
            return;
        }
        if (opened < n) {
            path.push("(");
            dfs(opened + 1, closed);
            path.pop();
        }
        if (closed < opened) {
            path.push(")");
            dfs(opened, closed + 1);
            path.pop();
        }
    }
    dfs(0, 0);
    return res;
}

console.log(genParentheses(3));
// [ '((()))', '(()())', '(())()', '()(())', '()()()' ]

// Time Complexity: O(4^n / sqrt(n)) - Catalan growth, zero wasted invalid paths.
// Space Complexity: O(n) - stack depth 2n.
```

> **Interactive animation:** `q-gen-parentheses`

3. Restore All Valid IPv4 Addresses (Bounded 1–3 Digit Prefix-Cut Partitioning)

```text
Given a string s containing only digits, return all valid IPv4 addresses formed by inserting
exactly 3 dots (4 octets, each 0..255 with no leading zeros like "01").
Example: s = "25525511135" -> ["255.255.11.135", "255.255.111.35"]
```

#### 1. 4-Segment Bounded Prefix-Cut Backtracking

Cuts 1, 2, or 3 digits per octet (`len <= 3`), rejects leading zeros or `> 255`, and prunes immediately if remaining digits cannot fit in the remaining octets!

```python
# Approach: Bounded 4-Segment Prefix-Cut Backtracking
def restore_ip_addresses(s):
    res, parts = [], []

    def dfs(start):
        if len(parts) == 4:
            if start == len(s):
                res.append(".".join(parts))
            return
        rem_segs = 4 - len(parts)
        rem_chars = len(s) - start
        if rem_chars < rem_segs or rem_chars > rem_segs * 3:
            return  # Prune impossible remaining lengths!
        for length in range(1, 4):
            if start + length > len(s):
                break
            seg = s[start : start + length]
            if (len(seg) > 1 and seg[0] == "0") or int(seg) > 255:
                continue
            parts.append(seg)
            dfs(start + length)
            parts.pop()

    dfs(0)
    return res


print(restore_ip_addresses("25525511135"))  # ['255.255.11.135', '255.255.111.35']
print(restore_ip_addresses("0000"))         # ['0.0.0.0']

# Time Complexity: O(1) - bounded by at most 3^4 = 81 branches.
# Space Complexity: O(1) - recursion depth strictly <= 4.
```

```javascript
// Approach: Bounded 4-Segment Prefix-Cut Backtracking
function restoreIpAddresses(s) {
    const res = [], parts = [];
    function dfs(start) {
        if (parts.length === 4) {
            if (start === s.length) res.push(parts.join("."));
            return;
        }
        const remSegs = 4 - parts.length;
        const remChars = s.length - start;
        if (remChars < remSegs || remChars > remSegs * 3) return;
        for (let len = 1; len <= 3 && start + len <= s.length; len++) {
            const seg = s.slice(start, start + len);
            if ((seg.length > 1 && seg[0] === "0") || Number(seg) > 255) continue;
            parts.push(seg);
            dfs(start + len);
            parts.pop();
        }
    }
    dfs(0);
    return res;
}

console.log(restoreIpAddresses("25525511135"));  // [ '255.255.11.135', '255.255.111.35' ]
console.log(restoreIpAddresses("0000"));         // [ '0.0.0.0' ]

// Time Complexity: O(1) - at most 81 candidate paths.
// Space Complexity: O(1) - max depth 4.
```

> **Interactive animation:** `q-restore-ip-cuts`

---

<a id="22-constraint-satisfaction-backtracking"></a>

## 22. Constraint Satisfaction Backtracking: N-Queens & Sudoku

### Theory

- **Core Trick** `O(1) constraint lookup sets` <!-- great -->
- **Branching Unit** `One row / one empty cell per level` <!-- great -->
- **N-Queens Diagonals** `(r - c)` and `(r + c)` <!-- good -->

**Constraint Satisfaction Problems (CSPs)** like **N-Queens** and **Sudoku** assign values to variables under strict conflict rules. Naive board scanning makes every check `O(N)`; turning constraints into **`O(1)` hash sets or bitmasks** speeds backtracking up by 10×–100×!

1. **Choose the Tightest Branching Dimension:** Never branch over all `N^2` cells for N-Queens (that would be `C(N^2, N)`!). Because every row must hold **exactly one queen**, make **row `r`** the recursion level (`r = 0..N-1`) and loop only over column `c = 0..N-1` — immediately reducing the branching space from `N^2` to `N!`.
2. **The Two Diagonal Invariants (Memorize These!):** On any 2D grid `(r, c)`:
   - Every cell on the same **main diagonal (`\`)** shares the exact same **`r - c`**.
   - Every cell on the same **anti-diagonal (`/`)** shares the exact same **`r + c`**.
   - Tracking `cols`, `diag1` (`r - c`), and `diag2` (`r + c`) as sets makes conflict detection **`O(1)`** instead of scanning the board!
3. **Sudoku Box Index Formula:** A `9x9` board divides into nine `3x3` boxes indexed `0..8` by **`box = (r // 3) * 3 + (c // 3)`**. Track `row_used[r]`, `col_used[c]`, and `box_used[box]` so checking if digit `d` fits at `(r, c)` is `O(1)`.
4. **Fail-First Heuristic (Minimum Remaining Values — MRV):** In hard CSPs like Sudoku, always pick the empty cell with the **fewest legal candidates** next. Failing early at depth 3 prunes millions of branches compared to failing at depth 40!

#### O(1) Queen Attack Invariants on a `4x4` Board

```text
Main Diagonal (r - c)          Anti-Diagonal (r + c)
  0  -1  -2  -3                  0   1   2   3
  1   0  -1  -2                  1   2   3   4
  2   1   0  -1                  2   3   4   5
  3   2   1   0                  3   4   5   6

Placing a queen at (r, c) simply adds `c`, `r - c`, and `r + c` to 3 sets (and removes on Unchoose)!
```

> **Analogy** 🎬
>
> **Picture it — Laser tripwires across a chessboard**
>
> Instead of walking down every row and diagonal to see if another queen can see you, placing a queen flips three switches (`col[c]`, `diag1[r-c]`, `diag2[r+c]`). Checking safety is just glancing at three indicator lights in `O(1)` time.

> **Interactive animation:** `rec-n-queens`

```python
# Count all valid N-Queens solutions using O(1) column & diagonal sets
def total_n_queens(n):
    cols, d1, d2 = set(), set(), set()
    count = 0

    def place_row(r):
        nonlocal count
        if r == n:
            count += 1
            return
        for c in range(n):
            if c in cols or (r - c) in d1 or (r + c) in d2:
                continue
            cols.add(c); d1.add(r - c); d2.add(r + c)      # Choose
            place_row(r + 1)                                # Explore
            cols.remove(c); d1.remove(r - c); d2.remove(r + c)  # Unchoose

    place_row(0)
    return count


for size in (1, 4, 5, 8):
    print(f"N={size} -> {total_n_queens(size)} solutions")
# N=1 -> 1 solutions
# N=4 -> 2 solutions
# N=5 -> 10 solutions
# N=8 -> 92 solutions
```

```javascript
// Count all valid N-Queens solutions using O(1) column & diagonal sets
function totalNQueens(n) {
    const cols = new Set(), d1 = new Set(), d2 = new Set();
    let count = 0;

    function placeRow(r) {
        if (r === n) {
            count++;
            return;
        }
        for (let c = 0; c < n; c++) {
            if (cols.has(c) || d1.has(r - c) || d2.has(r + c)) continue;
            cols.add(c); d1.add(r - c); d2.add(r + c);        // Choose
            placeRow(r + 1);                                   // Explore
            cols.delete(c); d1.delete(r - c); d2.delete(r + c); // Unchoose
        }
    }

    placeRow(0);
    return count;
}

for (const size of [1, 4, 5, 8]) {
    console.log(`N=${size} -> ${totalNQueens(size)} solutions`);
}
// N=1 -> 1 solutions
// N=4 -> 2 solutions
// N=5 -> 10 solutions
// N=8 -> 92 solutions
```

- **Strength — O(1) constraint sets + row-level branching make `N = 8` run in under 1 millisecond.** Bitmask integers make it even faster in C/Python/JS.
- **Weakness — Still exponential for large `N`.** N-Queens beyond `N ≈ 15` requires bitmask parallelism or symmetry halving.

> **Tip**
>
> For any CSP that asks **"find ONE valid solution"** (like Sudoku Solver), make `backtrack()` return a **boolean `True`/`False`**. The moment a recursive call returns `True`, propagate `return True` immediately up the stack *without* undoing the final winning board!

### Questions

1. N-Queens — Return All Valid Board Placements

```text
Place n queens on an n x n chessboard so no two queens attack each other
(same row, column, or diagonal). Return every valid board configuration.
Example: n = 4 -> 2 valid boards: [".Q..", "...Q", "Q...", "..Q."] and ["..Q.", "Q...", "...Q", ".Q.."]
```

#### 1. Row-by-Row Backtracking with `O(1)` Diagonal Sets

Places one queen per row `r = 0..n-1`, pruning conflicting columns and diagonals in `O(1)` before recursing.

```python
# Approach: Row-by-Row CSP Backtracking with O(1) Conflict Sets
# Contract: place(r) explores all valid column placements for row r..n-1.
def solve_n_queens(n):
    cols, d1, d2 = set(), set(), set()
    queens = []  # queens[r] = column of queen in row r
    boards = []

    def place(r):
        if r == n:
            boards.append(["." * c + "Q" + "." * (n - c - 1) for c in queens])
            return
        for c in range(n):
            if c in cols or (r - c) in d1 or (r + c) in d2:
                continue
            cols.add(c); d1.add(r - c); d2.add(r + c); queens.append(c)
            place(r + 1)
            queens.pop(); cols.remove(c); d1.remove(r - c); d2.remove(r + c)

    place(0)
    return boards


for idx, b in enumerate(solve_n_queens(4), 1):
    print(f"Board {idx}:", b)
# Board 1: ['.Q..', '...Q', 'Q...', '..Q.']
# Board 2: ['..Q.', 'Q...', '...Q', '.Q..']

# Time Complexity: O(N!) - at most N choices row 0, N - 1 row 1, ..., heavily pruned by diagonals.
# Space Complexity: O(N) - recursion stack, queens array, and three O(N) conflict sets.
```

```javascript
// Approach: Row-by-Row CSP Backtracking with O(1) Conflict Sets
function solveNQueens(n) {
    const cols = new Set(), d1 = new Set(), d2 = new Set();
    const queens = [], boards = [];
    function place(r) {
        if (r === n) {
            boards.push(queens.map((c) => ".".repeat(c) + "Q" + ".".repeat(n - c - 1)));
            return;
        }
        for (let c = 0; c < n; c++) {
            if (cols.has(c) || d1.has(r - c) || d2.has(r + c)) continue;
            cols.add(c); d1.add(r - c); d2.add(r + c); queens.push(c);
            place(r + 1);
            queens.pop(); cols.delete(c); d1.delete(r - c); d2.delete(r + c);
        }
    }
    place(0);
    return boards;
}

solveNQueens(4).forEach((b, i) => console.log(`Board ${i + 1}:`, b));
// Board 1: [ '.Q..', '...Q', 'Q...', '..Q.' ]
// Board 2: [ '..Q.', 'Q...', '...Q', '.Q..' ]

// Time Complexity: O(N!) - pruned sharply by diagonal sets.
// Space Complexity: O(N) - stack depth N + O(N) conflict sets.
```

> **Interactive animation:** `q-n-queens-4x4`

2. Mini Sudoku (`4x4`) Solver With `O(1)` Row/Col/Box Sets & Early Boolean Return

```text
Solve a 4x4 Sudoku board (digits 1..4 unique in every row, column, and 2x2 box; 0 = empty).
Stop immediately once ONE valid solution is found by returning True up the call stack!
Example: [[1,0,0,4],[0,4,1,0],[0,1,0,3],[4,0,0,1]] -> solved 4x4 grid
```

#### 1. O(1) Row/Col/Box Sets + Boolean Short-Circuit

Pre-collects empty cell coordinates, tracks `row_used[r]`, `col_used[c]`, and `box_used[(r//2)*2 + (c//2)]`, and propagates `return True` without undoing the winning board!

```python
# Approach: CSP Backtracking With O(1) Constraint Sets & Early Return
def solve_sudoku_4x4(board):
    rows = [set() for _ in range(4)]
    cols = [set() for _ in range(4)]
    boxes = [set() for _ in range(4)]
    empties = []

    for r in range(4):
        for c in range(4):
            v = board[r][c]
            if v == 0:
                empties.append((r, c))
            else:
                b = (r // 2) * 2 + (c // 2)
                rows[r].add(v); cols[c].add(v); boxes[b].add(v)

    def dfs(idx):
        if idx == len(empties):
            return True  # Found a complete valid board!
        r, c = empties[idx]
        b = (r // 2) * 2 + (c // 2)
        for d in range(1, 5):
            if d in rows[r] or d in cols[c] or d in boxes[b]:
                continue
            board[r][c] = d
            rows[r].add(d); cols[c].add(d); boxes[b].add(d)
            if dfs(idx + 1):
                return True  # Short-circuit: keep winning placement!
            board[r][c] = 0
            rows[r].remove(d); cols[c].remove(d); boxes[b].remove(d)
        return False

    dfs(0)
    return board


puzzle = [
    [1, 0, 0, 4],
    [0, 4, 1, 0],
    [0, 1, 0, 3],
    [4, 0, 0, 1],
]
print(solve_sudoku_4x4(puzzle))
# [[1, 2, 3, 4], [3, 4, 1, 2], [2, 1, 4, 3], [4, 3, 2, 1]]

# Time Complexity: O(4^E) worst-case where E = empty cells (instant with O(1) pruning).
# Space Complexity: O(E) - recursion depth equals empty cell count.
```

```javascript
// Approach: CSP Backtracking With O(1) Constraint Sets & Early Return
function solveSudoku4x4(board) {
    const rows = Array.from({ length: 4 }, () => new Set());
    const cols = Array.from({ length: 4 }, () => new Set());
    const boxes = Array.from({ length: 4 }, () => new Set());
    const empties = [];

    for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
            const v = board[r][c];
            if (v === 0) empties.push([r, c]);
            else {
                const b = Math.floor(r / 2) * 2 + Math.floor(c / 2);
                rows[r].add(v); cols[c].add(v); boxes[b].add(v);
            }
        }
    }

    function dfs(idx) {
        if (idx === empties.length) return true;
        const [r, c] = empties[idx];
        const b = Math.floor(r / 2) * 2 + Math.floor(c / 2);
        for (let d = 1; d <= 4; d++) {
            if (rows[r].has(d) || cols[c].has(d) || boxes[b].has(d)) continue;
            board[r][c] = d;
            rows[r].add(d); cols[c].add(d); boxes[b].add(d);
            if (dfs(idx + 1)) return true;
            board[r][c] = 0;
            rows[r].delete(d); cols[c].delete(d); boxes[b].delete(d);
        }
        return false;
    }

    dfs(0);
    return board;
}

const puzzle = [
    [1, 0, 0, 4],
    [0, 4, 1, 0],
    [0, 1, 0, 3],
    [4, 0, 0, 1],
];
console.log(solveSudoku4x4(puzzle));
// [ [ 1, 2, 3, 4 ], [ 3, 4, 1, 2 ], [ 2, 1, 4, 3 ], [ 4, 3, 2, 1 ] ]

// Time Complexity: O(4^E) worst-case, heavily pruned by O(1) sets.
// Space Complexity: O(E) - call stack depth equals number of empty cells.
```

> **Interactive animation:** `q-sudoku-4x4-csp`

3. Graph M-Coloring — Assign `m` Colors With No Adjacent Conflicts (General CSP)

```text
Given an undirected graph with n vertices and an integer m, return a valid coloring
array (colors 1..m) so no two adjacent vertices share a color, or None if impossible.
Example: triangle + 4th vertex [[1,2],[0,2],[0,1,3],[2]], m = 3 -> [1, 2, 3, 1]
```

#### 1. Vertex-by-Vertex Proactive CSP Backtracking

Tries colors `1..m` for vertex `v`, checks all already-colored neighbors proactively before recursing, and short-circuits `True` on the first valid coloring.

```python
# Approach: General CSP Vertex-Coloring Backtracking
def graph_m_coloring(adj, m):
    n = len(adj)
    color = [0] * n

    def is_safe(u, c):
        return all(color[nei] != c for nei in adj[u])

    def dfs(u):
        if u == n:
            return True
        for c in range(1, m + 1):
            if is_safe(u, c):
                color[u] = c
                if dfs(u + 1):
                    return True
                color[u] = 0
        return False

    return color if dfs(0) else None


g = [[1, 2], [0, 2], [0, 1, 3], [2]]
print(graph_m_coloring(g, 3))  # [1, 2, 3, 1]
print(graph_m_coloring(g, 2))  # None

# Time Complexity: O(M^V) worst-case (pruned proactively by neighbor checks).
# Space Complexity: O(V) - color array + call stack depth V.
```

```javascript
// Approach: General CSP Vertex-Coloring Backtracking
function graphMColoring(adj, m) {
    const n = adj.length;
    const color = new Array(n).fill(0);
    const isSafe = (u, c) => adj[u].every((nei) => color[nei] !== c);

    function dfs(u) {
        if (u === n) return true;
        for (let c = 1; c <= m; c++) {
            if (isSafe(u, c)) {
                color[u] = c;
                if (dfs(u + 1)) return true;
                color[u] = 0;
            }
        }
        return false;
    }

    return dfs(0) ? color : null;
}

const g = [[1, 2], [0, 2], [0, 1, 3], [2]];
console.log(graphMColoring(g, 3));  // [ 1, 2, 3, 1 ]
console.log(graphMColoring(g, 2));  // null

// Time Complexity: O(M^V) worst-case - up to M color choices per vertex, pruned proactively by neighbor checks.
// Space Complexity: O(V) - stack depth V + color array.
```

> **Interactive animation:** `q-graph-m-coloring`

---

<a id="23-grid-and-matrix-dfs-recursion"></a>

## 23. Grid & Matrix DFS Recursion

### Theory

- **Directions** `4-dir: (-1,0),(1,0),(0,-1),(0,1)` <!-- great -->
- **Permanent Mark** `Flood Fill / Count Islands` <!-- good -->
- **Temporary Mark** `Word Search / Maze Paths` <!-- great -->

2D grids are simply implicit graphs where every cell `(r, c)` has up to 4 (or 8) neighbors. The **single most critical distinction** in Grid DFS is knowing whether to **permanently mark** visited cells or **unmark them on backtrack**!

1. **Type 1 — Flood Fill / Connected Components (Permanent Visited — NO Unchoose!):** When counting islands or painting a region, once a cell is visited it belongs to that component forever. Never unmark it! That guarantees each cell is visited at most once → **`O(R * C)` linear time**.
2. **Type 2 — Path Search / Word Search / Rat in a Maze (Temporary Visited — MUST Unchoose!):** When searching for a specific path or all paths that cannot reuse a cell *along the same path*, cell `(r, c)` might fail on path #1 yet succeed on path #2! You **must** mark `(r, c)` visited on Choose and **restore** its original value on Unchoose!
3. **Clean Boundary Guard First:** Always check `if r < 0 or r >= R or c < 0 or c >= C` *before* indexing `grid[r][c]`.
4. **In-Place Sentinel Trick:** Instead of allocating a separate `R x C` `visited` matrix, temporarily overwrite `saved = grid[r][c]; grid[r][c] = "#"` before recursing, then restore `grid[r][c] = saved` on unwind — zero extra visited memory!

#### Permanent Mark vs Temporary Mark Decision Rule

```text
Ask: "Can a DIFFERENT path legitimately reuse this cell?"
  - NO  (Number of Islands, Flood Fill, Max Area of Island) -> Mark PERMANENTLY -> O(R * C) time!
  - YES (Word Search, Rat in a Maze, Unique Paths III)      -> Mark & UNMARK    -> Backtracking!
```

> **Analogy** 🎬
>
> **Picture it — Spray paint vs breadcrumbs in a floor maze**
>
> Counting islands is like **spray-painting** every connected room green so you never recount it (permanent). Word Search is like **standing on tiles** while spelling a word — when you step backward off a tile, another route can still step onto that tile (temporary + undo).

> **Interactive animation:** `rec-grid-word-search`

```python
# Type 1 (Permanent mark): Count connected islands of '1's in O(R * C)
def count_islands(grid):
    g = [row[:] for row in grid]
    rows, cols = len(g), len(g[0])

    def sink(r, c):
        if r < 0 or r >= rows or c < 0 or c >= cols or g[r][c] != "1":
            return
        g[r][c] = "0"  # Permanent mark: never undo!
        for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
            sink(r + dr, c + dc)

    islands = 0
    for r in range(rows):
        for c in range(cols):
            if g[r][c] == "1":
                islands += 1
                sink(r, c)
    return islands


sample = [
    ["1", "1", "0", "0"],
    ["1", "0", "0", "1"],
    ["0", "0", "1", "1"],
]
print("Islands:", count_islands(sample))  # Islands: 2
```

```javascript
// Type 1 (Permanent mark): Count connected islands of '1's in O(R * C)
function countIslands(grid) {
    const g = grid.map((row) => [...row]);
    const rows = g.length, cols = g[0].length;
    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];

    function sink(r, c) {
        if (r < 0 || r >= rows || c < 0 || c >= cols || g[r][c] !== "1") return;
        g[r][c] = "0";  // Permanent mark: never undo!
        for (const [dr, dc] of dirs) sink(r + dr, c + dc);
    }

    let islands = 0;
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (g[r][c] === "1") {
                islands++;
                sink(r, c);
            }
        }
    }
    return islands;
}

const sample = [
    ["1", "1", "0", "0"],
    ["1", "0", "0", "1"],
    ["0", "0", "1", "1"],
];
console.log("Islands:", countIslands(sample));  // Islands: 2
```

- **Strength — Direction arrays `((-1,0),(1,0),(0,-1),(0,1))` keep code dry and bug-free.** In-place marking saves `O(R * C)` auxiliary matrix memory.
- **Weakness — Deep snake-shaped grids can hit Python's 1,000-frame recursion limit.** On large `100 x 100` grids where a connected component snakes through 10,000 cells, convert Flood Fill to iterative BFS/stack!

> **Warning**
>
> If you accidentally forget to **unmark** in Word Search, valid overlapping paths will fail silently. Conversely, if you accidentally **unmark** in Count Islands, your `O(R * C)` algorithm explodes into `O(4^(R*C))` infinite-feeling exponential time!

### Questions

1. Word Search in a 2D Character Grid

```text
Given an m x n character board and a string word, return True if word exists in the grid
by moving horizontally or vertically to adjacent cells without reusing the same cell twice.
Example: board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED" -> True
```

#### 1. Grid Backtracking with In-Place Sentinel Restore

Starts DFS from every cell matching `word[0]`, temporarily marks visited cells with `"#"`, explores 4 neighbors for `word[idx + 1]`, and restores the original letter on unwind.

```python
# Approach: 4-Direction Grid Backtracking with In-Place Restore
# Contract: dfs(r, c, idx) returns True iff word[idx:] can be matched starting at (r, c).
def word_exists(board, word):
    rows, cols = len(board), len(board[0])

    def dfs(r, c, idx):
        if idx == len(word):
            return True
        if r < 0 or r >= rows or c < 0 or c >= cols or board[r][c] != word[idx]:
            return False
        saved = board[r][c]
        board[r][c] = "#"  # Choose: temporarily lock cell on current path
        for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
            if dfs(r + dr, c + dc, idx + 1):
                board[r][c] = saved  # Restore before returning True
                return True
        board[r][c] = saved  # Unchoose: free cell for other paths
        return False

    for r in range(rows):
        for c in range(cols):
            if dfs(r, c, 0):
                return True
    return False


grid = [
    ["A", "B", "C", "E"],
    ["S", "F", "C", "S"],
    ["A", "D", "E", "E"],
]
print(word_exists(grid, "ABCCED"))  # True
print(word_exists(grid, "ABCB"))    # False

# Time Complexity: O(M * N * 3^L) - after first move, at most 3 unvisited directions per char.
# Space Complexity: O(L) - recursion depth equals word length L.
```

```javascript
// Approach: 4-Direction Grid Backtracking with In-Place Restore
function wordExists(board, word) {
    const rows = board.length, cols = board[0].length;
    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    function dfs(r, c, idx) {
        if (idx === word.length) return true;
        if (r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] !== word[idx]) return false;
        const saved = board[r][c];
        board[r][c] = "#";
        for (const [dr, dc] of dirs) {
            if (dfs(r + dr, c + dc, idx + 1)) {
                board[r][c] = saved;
                return true;
            }
        }
        board[r][c] = saved;
        return false;
    }
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (dfs(r, c, 0)) return true;
        }
    }
    return false;
}

const grid = [
    ["A", "B", "C", "E"],
    ["S", "F", "C", "S"],
    ["A", "D", "E", "E"],
];
console.log(wordExists(grid, "ABCCED"));  // true
console.log(wordExists(grid, "ABCB"));    // false

// Time Complexity: O(M * N * 3^L) where L is word length.
// Space Complexity: O(L) - recursion stack depth equals L.
```

> **Interactive animation:** `q-word-search-grid`

2. Max Area of an Island (Permanent Mark Flood Fill — No Unchoose!)

```text
Given a binary grid where 1 = land and 0 = water, return the maximum area (cell count)
of any 4-directionally connected island.
Example: [[1,1,0,0],[1,0,0,1],[0,0,1,1]] -> 3
```

#### 1. Permanent-Mark Area Aggregation DFS

Sinks each visited land cell permanently (`grid[r][c] = 0`, NEVER undone!) and returns `1 + sum(4 neighbors)`, guaranteeing every cell is processed at most once.

```python
# Approach: Permanent-Mark Flood-Fill DFS (Zero Unchoose!)
def max_island_area(grid):
    g = [row[:] for row in grid]
    rows, cols = len(g), len(g[0])

    def area(r, c):
        if r < 0 or r >= rows or c < 0 or c >= cols or g[r][c] != 1:
            return 0
        g[r][c] = 0  # Permanent mark -> linear O(R * C) time!
        return 1 + area(r - 1, c) + area(r + 1, c) + area(r, c - 1) + area(r, c + 1)

    best = 0
    for r in range(rows):
        for c in range(cols):
            if g[r][c] == 1:
                best = max(best, area(r, c))
    return best


mat = [[1, 1, 0, 0], [1, 0, 0, 1], [0, 0, 1, 1]]
print(max_island_area(mat))  # 3

# Time Complexity: O(R * C) - each cell visited at most once.
# Space Complexity: O(R * C) worst-case call stack on an all-land grid.
```

```javascript
// Approach: Permanent-Mark Flood-Fill DFS (Zero Unchoose!)
function maxIslandArea(grid) {
    const g = grid.map((r) => [...r]);
    const rows = g.length, cols = g[0].length;
    function area(r, c) {
        if (r < 0 || r >= rows || c < 0 || c >= cols || g[r][c] !== 1) return 0;
        g[r][c] = 0;
        return 1 + area(r - 1, c) + area(r + 1, c) + area(r, c - 1) + area(r, c + 1);
    }
    let best = 0;
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (g[r][c] === 1) best = Math.max(best, area(r, c));
        }
    }
    return best;
}

const mat = [[1, 1, 0, 0], [1, 0, 0, 1], [0, 0, 1, 1]];
console.log(maxIslandArea(mat));  // 3

// Time Complexity: O(R * C) - permanent visited marking visits every cell once.
// Space Complexity: O(R * C) worst-case recursion depth.
```

> **Interactive animation:** `q-max-island-area`

3. Rat in a Maze — Find All Paths From `(0,0)` to `(N-1,N-1)` (Temporary Mark + Restore)

```text
Given an N x N binary maze (1 = open, 0 = blocked), return all valid paths from (0, 0)
to (N - 1, N - 1) using moves 'D', 'L', 'R', 'U' without revisiting any cell on the same path.
Example: [[1,0,0],[1,1,0],[0,1,1]] -> ["DRDR"]
```

#### 1. 4-Direction Grid Backtracking With Temporary Lock

Because two different routes may share an open cell, marks `maze[r][c] = 0` on Choose and restores `maze[r][c] = 1` on Unchoose!

```python
# Approach: Temporary-Mark Grid Backtracking (Rat in a Maze)
def rat_in_maze(maze):
    n = len(maze)
    if maze[0][0] == 0 or maze[n - 1][n - 1] == 0:
        return []
    g = [row[:] for row in maze]
    res, path = [], []
    dirs = [(1, 0, "D"), (0, -1, "L"), (0, 1, "R"), (-1, 0, "U")]

    def dfs(r, c):
        if r == n - 1 and c == n - 1:
            res.append("".join(path))
            return
        g[r][c] = 0  # Temporary mark on current path
        for dr, dc, move in dirs:
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n and g[nr][nc] == 1:
                path.append(move)
                dfs(nr, nc)
                path.pop()
        g[r][c] = 1  # Restore so OTHER paths can reuse (r, c)!

    dfs(0, 0)
    return res


m = [[1, 1, 0], [1, 1, 0], [0, 1, 1]]
print(rat_in_maze(m))  # ['DRDR', 'RDDR']

# Time Complexity: O(3^(N^2)) worst-case open grid (all simple paths).
# Space Complexity: O(N^2) - max path length and recursion depth.
```

```javascript
// Approach: Temporary-Mark Grid Backtracking (Rat in a Maze)
function ratInMaze(maze) {
    const n = maze.length;
    if (maze[0][0] === 0 || maze[n - 1][n - 1] === 0) return [];
    const g = maze.map((r) => [...r]);
    const res = [], path = [];
    const dirs = [[1, 0, "D"], [0, -1, "L"], [0, 1, "R"], [-1, 0, "U"]];

    function dfs(r, c) {
        if (r === n - 1 && c === n - 1) {
            res.push(path.join(""));
            return;
        }
        g[r][c] = 0;
        for (const [dr, dc, move] of dirs) {
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < n && nc >= 0 && nc < n && g[nr][nc] === 1) {
                path.push(move);
                dfs(nr, nc);
                path.pop();
            }
        }
        g[r][c] = 1;
    }

    dfs(0, 0);
    return res;
}

const m = [[1, 1, 0], [1, 1, 0], [0, 1, 1]];
console.log(ratInMaze(m));  // [ 'DRDR', 'RDDR' ]

// Time Complexity: O(3^(N^2)) worst-case on open grid - up to 3 unvisited directions per cell across all simple paths.
// Space Complexity: O(N^2) - recursion stack + path buffer.
```

> **Interactive animation:** `q-rat-in-maze`

<a id="unit-5"></a>

## Unit 5 — Graphs, Trees & Advanced Divide-and-Conquer

Extend recursion to multi-value tree DP, 3-color graph cycle detection, inversion-counting D&C, grammar-driven recursive descent parsers, mutual recursion, and the Master Theorem.

---

<a id="24-tree-dp-and-multi-value-returns"></a>

## 24. Advanced Tree Recursion: Multi-Value Returns & Rerooting

### Theory

- **Core Pattern** `Return a tuple of states` <!-- great -->
- **Avoids** `O(N^2) nested helper calls` <!-- great -->
- **Examples** `Diameter, House Robber III, LCA` <!-- good -->

When a tree question asks for a global property that depends on *two* pieces of subtree information (like **Diameter**, **Balanced Binary Tree**, or **House Robber III**), naive recursion calls a separate helper at every node and burns `O(N^2)` time. The senior move is **Multi-Value Post-Order Returns**: compute a small tuple of states in **one single `O(N)` pass**!

1. **The Multi-Value Return Mental Model:** Ask *"What minimal tuple of facts must every child hand back to its parent so the parent can compute its own tuple in `O(1)`?"*
   - **Diameter of Binary Tree:** Return `(height, best_diameter_in_subtree)` — or update a `nonlocal best` while returning `height`.
   - **House Robber III (no two adjacent nodes robbed):** Return `(rob_this_node, skip_this_node)`. Then `rob = node.val + left_skip + right_skip`, and `skip = max(left) + max(right)`!
   - **Validate BST Bottom-Up:** Return `(is_valid, subtree_min, subtree_max)`.
2. **Splitting "Through-Node Answer" vs "Extendable-Upward Answer":** A path like *Binary Tree Maximum Path Sum* can bend at `node` (`left_gain + node.val + right_gain`) to update the global best, **but** what `node` returns upward to its parent can only pick **one** branch (`node.val + max(left_gain, right_gain)`), because a path cannot fork!
3. **Lowest Common Ancestor (LCA) Mental Model:** Define `lca(node, p, q)` to return `p` if found, `q` if found, the LCA if *both* were found in opposite subtrees, or `None` otherwise. If both `left` and `right` are non-null, `node` is the exact split point!

#### Splitting Global Bent Path vs Single Return Arm

```text
         10
        /  \        At node 10:
       20   30      - Bent path THROUGH 10:  20 + 10 + 30 = 60 (update global best!)
                    - Value RETURNED to parent of 10: 10 + max(20, 30) = 40 (only ONE arm!)
```

> **Analogy** 🎬
>
> **Picture it — Shipping a 2-number summary slip instead of re-auditing**
>
> Instead of an executive repeatedly walking down to every department to re-measure its size (`O(N^2)`), every department sends one index card upward containing **both** numbers its boss needs (`(with_me, without_me)`), finishing the entire company audit in one single sweep (`O(N)`).

> **Interactive animation:** `rec-tree-dp-robber`

```python
# House Robber III: return (rob_node, skip_node) in one single O(N) post-order pass
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def rob_tree(root):
    # Contract: dfs(node) returns (max_if_rob_node, max_if_skip_node)
    def dfs(node):
        if node is None:
            return (0, 0)
        l_rob, l_skip = dfs(node.left)
        r_rob, r_skip = dfs(node.right)
        # If we rob node, children MUST be skipped
        rob_here = node.val + l_skip + r_skip
        # If we skip node, each child is free to rob or skip
        skip_here = max(l_rob, l_skip) + max(r_rob, r_skip)
        return (rob_here, skip_here)

    return max(dfs(root))


t = TreeNode(3, TreeNode(2, None, TreeNode(3)), TreeNode(3, None, TreeNode(1)))
print("Max loot:", rob_tree(t))  # Max loot: 7
```

```javascript
// House Robber III: return [robNode, skipNode] in one single O(N) post-order pass
class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function robTree(root) {
    // Contract: dfs(node) returns [maxIfRobNode, maxIfSkipNode]
    function dfs(node) {
        if (!node) return [0, 0];
        const [lRob, lSkip] = dfs(node.left);
        const [rRob, rSkip] = dfs(node.right);
        const robHere = node.val + lSkip + rSkip;
        const skipHere = Math.max(lRob, lSkip) + Math.max(rRob, rSkip);
        return [robHere, skipHere];
    }
    return Math.max(...dfs(root));
}

const t = new TreeNode(3, new TreeNode(2, null, new TreeNode(3)), new TreeNode(3, null, new TreeNode(1)));
console.log("Max loot:", robTree(t));  // Max loot: 7
```

- **Strength — Collapses `O(N^2)` double-recursion into clean `O(N)` single-pass Tree DP.** Zero memo dictionary even needed because a tree has no overlapping subproblems!
- **Weakness — Confusing what is returned upward vs what updates the global optimum.** Always write a comment stating the exact meaning of every element in your returned tuple.

> **Interview**
>
> Whenever an interviewer asks a tree problem where the optimal path doesn't have to pass through the root (Diameter, Max Path Sum), immediately say: *"I'll separate the **upward-extendable value** returned by `dfs(node)` from the **bent-path candidate** checked at `node`."*

### Questions

1. Diameter of a Binary Tree (Naive `O(N^2)` vs Single-Pass `O(N)`)

```text
The diameter of a binary tree is the length (number of edges) of the longest path
between any two nodes in the tree (not necessarily passing through the root).
Example: [1, 2, 3, 4, 5] -> 3 (path 4 -> 2 -> 1 -> 3 or 5 -> 2 -> 1 -> 3)
```

#### 1. Naive Separate-Height Calls

Recomputes `height(left)` and `height(right)` from scratch at every node, causing quadratic work on skewed trees.

```python
# Approach: Naive Double Recursion (Recomputes Height per Node)
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def height(node):
    if node is None:
        return 0
    return 1 + max(height(node.left), height(node.right))


def diameter_naive(node):
    if node is None:
        return 0
    through_root = height(node.left) + height(node.right)
    return max(through_root, diameter_naive(node.left), diameter_naive(node.right))


root = TreeNode(1, TreeNode(2, TreeNode(4), TreeNode(5)), TreeNode(3))
print(diameter_naive(root))  # 3

# Time Complexity: O(N^2) worst-case on skewed trees (re-walks subtrees at every node).
# Space Complexity: O(H) - recursion stack height.
```

```javascript
// Approach: Naive Double Recursion (Recomputes Height per Node)
class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function height(node) {
    if (!node) return 0;
    return 1 + Math.max(height(node.left), height(node.right));
}

function diameterNaive(node) {
    if (!node) return 0;
    const throughRoot = height(node.left) + height(node.right);
    return Math.max(throughRoot, diameterNaive(node.left), diameterNaive(node.right));
}

const root = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3));
console.log(diameterNaive(root));  // 3

// Time Complexity: O(N^2) worst-case on skewed trees - re-walks subtrees at every node.
// Space Complexity: O(H) - stack height H.
```

#### 2. Single-Pass Multi-Value Return `(height, diameter)`

Returns `(height, best_diameter)` together from each child so every node is visited strictly once.

```python
# Approach: Single-Pass Multi-Value Post-Order Recursion
# Contract: dfs(node) returns (subtree_height, max_diameter_inside_subtree).
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def diameter_optimal(root):
    def dfs(node):
        if node is None:
            return (0, 0)
        lh, ld = dfs(node.left)
        rh, rd = dfs(node.right)
        cur_h = 1 + max(lh, rh)
        cur_d = max(ld, rd, lh + rh)
        return (cur_h, cur_d)

    return dfs(root)[1]


root = TreeNode(1, TreeNode(2, TreeNode(4), TreeNode(5)), TreeNode(3))
print(diameter_optimal(root))  # 3

# Time Complexity: O(N) - visits every node exactly once.
# Space Complexity: O(H) - call stack height H.
```

```javascript
// Approach: Single-Pass Multi-Value Post-Order Recursion
class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function diameterOptimal(root) {
    function dfs(node) {
        if (!node) return [0, 0];
        const [lh, ld] = dfs(node.left);
        const [rh, rd] = dfs(node.right);
        return [1 + Math.max(lh, rh), Math.max(ld, rd, lh + rh)];
    }
    return dfs(root)[1];
}

const root = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3));
console.log(diameterOptimal(root));  // 3

// Time Complexity: O(N) - single post-order traversal.
// Space Complexity: O(H) - recursion stack height H.
```

> **Interactive animation:** `q-tree-diameter`

2. Lowest Common Ancestor (LCA) of Two Nodes in a Binary Tree

```text
Given a binary tree and two distinct target values p and q present in the tree,
return the value of their Lowest Common Ancestor (deepest node having both as descendants).
Example: [3, 5, 1, 6, 2, 0, 8], p = 5, q = 1 -> 3; p = 5, q = 2 -> 5
```

#### 1. Split-Point Post-Order Return Contract

`lca(node)` returns `node` immediately if `node.val in (p, q)`; otherwise asks left and right. If BOTH return non-null, `node` is the exact split point (LCA); else bubbles up whichever side is non-null!

```python
# Approach: Single-Pass Split-Point LCA Contract
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def find_lca(root, p, q):
    def dfs(node):
        if node is None or node.val == p or node.val == q:
            return node
        left = dfs(node.left)
        right = dfs(node.right)
        if left and right:
            return node  # p and q live in opposite subtrees -> node is LCA!
        return left if left else right

    ans = dfs(root)
    return ans.val if ans else None


t = TreeNode(3, TreeNode(5, TreeNode(6), TreeNode(2)), TreeNode(1, TreeNode(0), TreeNode(8)))
print(find_lca(t, 5, 1))  # 3
print(find_lca(t, 5, 2))  # 5

# Time Complexity: O(N) - visits each node at most once.
# Space Complexity: O(H) - stack height H.
```

```javascript
// Approach: Single-Pass Split-Point LCA Contract
class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function findLCA(root, p, q) {
    function dfs(node) {
        if (!node || node.val === p || node.val === q) return node;
        const left = dfs(node.left);
        const right = dfs(node.right);
        if (left && right) return node;
        return left || right;
    }
    const ans = dfs(root);
    return ans ? ans.val : null;
}

const t = new TreeNode(3, new TreeNode(5, new TreeNode(6), new TreeNode(2)), new TreeNode(1, new TreeNode(0), new TreeNode(8)));
console.log(findLCA(t, 5, 1));  // 3
console.log(findLCA(t, 5, 2));  // 5

// Time Complexity: O(N) - single DFS traversal.
// Space Complexity: O(H) - recursion depth equals tree height.
```

> **Interactive animation:** `q-tree-lca-split`

3. Binary Tree Maximum Path Sum (Bent Path vs Single-Arm Return)

```text
Given a binary tree with positive and negative values, find the maximum sum of any non-empty
path connecting any two nodes (a path cannot branch/fork).
Example: [-10, 9, 20, null, null, 15, 7] -> 42 (15 -> 20 -> 7)
```

#### 1. Separate Global Bent-Path Update & Single-Arm Return

Clamps negative child gains to `0` (`max(0, dfs(child))`), updates `best` with the bent path `left_gain + node.val + right_gain`, and returns **only one arm** (`node.val + max(left_gain, right_gain)`) upward!

```python
# Approach: Bent-Path Global Best + Single-Arm Upward Return
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def max_path_sum(root):
    best = float("-inf")

    def max_gain(node):
        nonlocal best
        if node is None:
            return 0
        left_gain = max(0, max_gain(node.left))
        right_gain = max(0, max_gain(node.right))
        # Candidate bent path passing through node
        best = max(best, node.val + left_gain + right_gain)
        # Value returned to parent can pick AT MOST ONE branch!
        return node.val + max(left_gain, right_gain)

    max_gain(root)
    return best


t = TreeNode(-10, TreeNode(9), TreeNode(20, TreeNode(15), TreeNode(7)))
print(max_path_sum(t))  # 42

# Time Complexity: O(N) - visits every node once.
# Space Complexity: O(H) - recursion depth H.
```

```javascript
// Approach: Bent-Path Global Best + Single-Arm Upward Return
class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function maxPathSum(root) {
    let best = -Infinity;
    function maxGain(node) {
        if (!node) return 0;
        const leftGain = Math.max(0, maxGain(node.left));
        const rightGain = Math.max(0, maxGain(node.right));
        best = Math.max(best, node.val + leftGain + rightGain);
        return node.val + Math.max(leftGain, rightGain);
    }
    maxGain(root);
    return best;
}

const t = new TreeNode(-10, new TreeNode(9), new TreeNode(20, new TreeNode(15), new TreeNode(7)));
console.log(maxPathSum(t));  // 42

// Time Complexity: O(N) - single post-order sweep.
// Space Complexity: O(H) - stack height H.
```

> **Interactive animation:** `q-tree-max-path-sum`

---

<a id="25-graph-dfs-cycles-and-topological-sort"></a>

## 25. Graph Recursion: Cycles, 3-Color DFS & Topological Sort

### Theory

- **Time** `O(V + E)` <!-- great -->
- **Directed Cycle** `3 states (White/Gray/Black)` <!-- great -->
- **Topo Sort** `Reverse post-order of DFS` <!-- good -->

Unlike trees, graphs can contain **cycles** and **multiple paths to the same node**. A simple 2-state `visited` boolean works for undirected connectivity, **but fails for cycle detection in directed graphs** — which is why 3-Color DFS is essential!

1. **Why 2 States Fail on Directed Graphs:** In a diamond DAG (`A -> B`, `A -> C`, `B -> D`, `C -> D`), visiting `D` a second time from `C` is **NOT** a cycle — `D` was already *finished* earlier! A directed cycle exists **if and only if** an edge leads to a node **currently active on the recursion call stack** (a back-edge).
2. **The 3-Color (3-State) DFS Invariant:**
   - **`0` (White / Unvisited):** Never entered yet.
   - **`1` (Gray / Visiting — ON CALL STACK):** Currently exploring descendants of this node. Seeing a `1` neighbor means **CYCLE DETECTED!**
   - **`2` (Black / Visited — FINISHED):** Completely explored with zero cycles reachable from it. Safe to skip in `O(1)` if reached again!
3. **Undirected Cycle Detection:** Pass `parent` into `dfs(node, parent)`. Any visited neighbor `nei != parent` proves an undirected cycle.
4. **Topological Sort via Post-Order Unwind:** In a Directed Acyclic Graph (DAG), appending `node` to `order` in **Post-Work** (after all outgoing dependencies finish!) guarantees every dependency appears *before* its dependents — reversing `order` gives a valid topological order!

#### 3-Color DFS Distinguishing a Diamond DAG from a True Cycle

```text
Diamond DAG (NO cycle)               True Directed Cycle
    A -> B -> D                          A -> B -> C
    \         ^                               ^    |
     --> C ---/                               |____|
When C sees D, state[D] == 2 (DONE). When C sees B, state[B] == 1 (ON STACK) -> CYCLE!
```

> **Analogy** 🎬
>
> **Picture it — Checking circular course prerequisites**
>
> **White** = course not checked yet. **Gray** = course currently sitting open on your desk while you trace its prerequisites. **Black** = course verified safe and filed away. If tracing prerequisites leads you back to a course **still open on your desk (Gray)**, you found an impossible circular dependency!

> **Interactive animation:** `rec-graph-3color-dfs`

```python
# 3-Color DFS Topological Sort + Cycle Detection in O(V + E)
def topo_sort_dfs(num_nodes, edges):
    adj = [[] for _ in range(num_nodes)]
    for u, v in edges:
        adj[u].append(v)

    state = [0] * num_nodes  # 0=unvisited, 1=visiting(on stack), 2=done
    post_order = []

    def dfs(u):
        state[u] = 1  # Mark GRAY (active on call stack)
        for v in adj[u]:
            if state[v] == 1:
                return False  # Back-edge -> cycle!
            if state[v] == 0 and not dfs(v):
                return False
        state[u] = 2  # Mark BLACK (finished)
        post_order.append(u)  # Post-work: dependents come after prerequisites
        return True

    for node in range(num_nodes):
        if state[node] == 0 and not dfs(node):
            return []  # Cycle detected
    return post_order[::-1]


print(topo_sort_dfs(4, [(0, 1), (0, 2), (1, 3), (2, 3)]))  # [0, 2, 1, 3]
print(topo_sort_dfs(3, [(0, 1), (1, 2), (2, 0)]))          # []
```

```javascript
// 3-Color DFS Topological Sort + Cycle Detection in O(V + E)
function topoSortDfs(numNodes, edges) {
    const adj = Array.from({ length: numNodes }, () => []);
    for (const [u, v] of edges) adj[u].push(v);

    const state = new Array(numNodes).fill(0); // 0=white, 1=gray(stack), 2=black(done)
    const postOrder = [];

    function dfs(u) {
        state[u] = 1;
        for (const v of adj[u]) {
            if (state[v] === 1) return false;  // Back-edge -> cycle!
            if (state[v] === 0 && !dfs(v)) return false;
        }
        state[u] = 2;
        postOrder.push(u);
        return true;
    }

    for (let node = 0; node < numNodes; node++) {
        if (state[node] === 0 && !dfs(node)) return [];
    }
    return postOrder.reverse();
}

console.log(topoSortDfs(4, [[0, 1], [0, 2], [1, 3], [2, 3]]));  // [ 0, 2, 1, 3 ]
console.log(topoSortDfs(3, [[0, 1], [1, 2], [2, 0]]));          // []
```

- **Strength — Detects directed cycles AND produces topological order in one `O(V + E)` pass.** Zero extra data structures beyond the `state` array.
- **Weakness — Deep linear chains (`V = 50,000`) can exceed call stack limits.** Use iterative Kahn's Algorithm (BFS in-degrees) for massive DAGs in production.

> **Key idea**
>
> Remember the exact meaning of **Gray (`state == 1`)**: it is literally a fast `O(1)` lookup telling you *"Is this node currently sitting inside my active recursion call stack?"*

### Questions

1. Course Schedule — Detect If All Courses Can Be Finished

```text
There are n courses labeled 0..n-1 and prerequisite pairs [course, prereq] meaning you must
take prereq before course. Return True if all courses can be finished (no cycle), else False.
Example: n = 3, prereqs = [[1, 0], [2, 1]] -> True; [[1, 0], [0, 1]] -> False
```

#### 1. 3-Color Recursive Cycle Detection

Builds a directed graph `prereq -> course` and runs 3-Color DFS from every unvisited node, returning `False` the instant any back-edge hits a `GRAY (1)` node.

```python
# Approach: 3-Color Recursive DFS Cycle Detection
# Contract: has_cycle(u) returns True iff a cycle is reachable from node u.
def can_finish(n, prerequisites):
    adj = [[] for _ in range(n)]
    for course, prereq in prerequisites:
        adj[prereq].append(course)

    color = [0] * n  # 0=white, 1=gray(in-stack), 2=black(safe)

    def has_cycle(u):
        color[u] = 1
        for v in adj[u]:
            if color[v] == 1:
                return True
            if color[v] == 0 and has_cycle(v):
                return True
        color[u] = 2
        return False

    return not any(color[i] == 0 and has_cycle(i) for i in range(n))


print(can_finish(3, [[1, 0], [2, 1]]))          # True
print(can_finish(2, [[1, 0], [0, 1]]))          # False
print(can_finish(4, [[1, 0], [2, 0], [3, 1], [3, 2]]))  # True (diamond DAG)

# Time Complexity: O(V + E) - each vertex and edge inspected once.
# Space Complexity: O(V + E) - adjacency list + O(V) color array + recursion stack.
```

```javascript
// Approach: 3-Color Recursive DFS Cycle Detection
function canFinish(n, prerequisites) {
    const adj = Array.from({ length: n }, () => []);
    for (const [course, prereq] of prerequisites) adj[prereq].push(course);
    const color = new Array(n).fill(0);

    function hasCycle(u) {
        color[u] = 1;
        for (const v of adj[u]) {
            if (color[v] === 1) return true;
            if (color[v] === 0 && hasCycle(v)) return true;
        }
        color[u] = 2;
        return false;
    }

    for (let i = 0; i < n; i++) {
        if (color[i] === 0 && hasCycle(i)) return false;
    }
    return true;
}

console.log(canFinish(3, [[1, 0], [2, 1]]));                  // true
console.log(canFinish(2, [[1, 0], [0, 1]]));                  // false
console.log(canFinish(4, [[1, 0], [2, 0], [3, 1], [3, 2]]));  // true

// Time Complexity: O(V + E) - every node and edge explored once.
// Space Complexity: O(V + E) - graph storage plus O(V) stack/color state.
```

> **Interactive animation:** `q-course-schedule-cycle`

2. Undirected Graph Cycle Detection Passing `parent`

```text
Given an undirected graph with n nodes and edge list, return True if the graph contains
any cycle, else False. Remember: stepping immediately back along the edge you arrived from
(nei == parent) is NOT a cycle!
Example: n = 4, edges = [[0,1],[1,2],[2,0],[2,3]] -> True; [[0,1],[1,2],[2,3]] -> False
```

#### 1. Parent-Aware Undirected DFS

Passes `parent` down into `dfs(u, parent)`: any already-visited neighbor `v != parent` proves a cycle in an undirected graph.

```python
# Approach: Parent-Aware Undirected Graph DFS
def has_undirected_cycle(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)

    visited = [False] * n

    def dfs(u, parent):
        visited[u] = True
        for v in adj[u]:
            if not visited[v]:
                if dfs(v, u):
                    return True
            elif v != parent:
                return True  # Visited neighbor other than direct parent -> cycle!
        return False

    return any(not visited[i] and dfs(i, -1) for i in range(n))


print(has_undirected_cycle(4, [[0, 1], [1, 2], [2, 0], [2, 3]]))  # True
print(has_undirected_cycle(4, [[0, 1], [1, 2], [2, 3]]))          # False

# Time Complexity: O(V + E) - visits each vertex and edge at most once.
# Space Complexity: O(V + E) - adjacency list + visited[] + recursion stack.
```

```javascript
// Approach: Parent-Aware Undirected Graph DFS
function hasUndirectedCycle(n, edges) {
    const adj = Array.from({ length: n }, () => []);
    for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }
    const visited = new Array(n).fill(false);

    function dfs(u, parent) {
        visited[u] = true;
        for (const v of adj[u]) {
            if (!visited[v]) {
                if (dfs(v, u)) return true;
            } else if (v !== parent) {
                return true;
            }
        }
        return false;
    }

    for (let i = 0; i < n; i++) {
        if (!visited[i] && dfs(i, -1)) return true;
    }
    return false;
}

console.log(hasUndirectedCycle(4, [[0, 1], [1, 2], [2, 0], [2, 3]]));  // true
console.log(hasUndirectedCycle(4, [[0, 1], [1, 2], [2, 3]]));          // false

// Time Complexity: O(V + E) - visits each vertex and edge at most once.
// Space Complexity: O(V + E) - adjacency list, visited/color state, and recursion stack.
```

> **Interactive animation:** `q-undirected-cycle-parent`

3. Course Schedule II — Return Valid Topological Ordering via Post-Order Unwind

```text
Given n courses and prerequisite pairs [course, prereq], return a valid order to take all
courses (or [] if a cycle makes finishing impossible).
Example: n = 4, prereqs = [[1,0],[2,0],[3,1],[3,2]] -> [0, 2, 1, 3]
```

#### 1. 3-Color Post-Order DFS Reversal

Appends each node to `order` in **Post-Work** (only after all courses depending on it have finished), then reverses `order` so every prerequisite appears before its dependents!

```python
# Approach: 3-Color Post-Order Topological Sort
def find_course_order(n, prerequisites):
    adj = [[] for _ in range(n)]
    for course, prereq in prerequisites:
        adj[prereq].append(course)

    state = [0] * n  # 0=white, 1=gray, 2=black
    order = []

    def dfs(u):
        state[u] = 1
        for v in adj[u]:
            if state[v] == 1:
                return False
            if state[v] == 0 and not dfs(v):
                return False
        state[u] = 2
        order.append(u)  # Post-work append
        return True

    for i in range(n):
        if state[i] == 0 and not dfs(i):
            return []
    return order[::-1]


print(find_course_order(4, [[1, 0], [2, 0], [3, 1], [3, 2]]))  # [0, 2, 1, 3]
print(find_course_order(2, [[1, 0], [0, 1]]))                  # []

# Time Complexity: O(V + E) - single 3-color DFS pass + O(V) reverse.
# Space Complexity: O(V + E) - graph + color state + stack.
```

```javascript
// Approach: 3-Color Post-Order Topological Sort
function findCourseOrder(n, prerequisites) {
    const adj = Array.from({ length: n }, () => []);
    for (const [course, prereq] of prerequisites) adj[prereq].push(course);
    const state = new Array(n).fill(0);
    const order = [];

    function dfs(u) {
        state[u] = 1;
        for (const v of adj[u]) {
            if (state[v] === 1) return false;
            if (state[v] === 0 && !dfs(v)) return false;
        }
        state[u] = 2;
        order.push(u);
        return true;
    }

    for (let i = 0; i < n; i++) {
        if (state[i] === 0 && !dfs(i)) return [];
    }
    return order.reverse();
}

console.log(findCourseOrder(4, [[1, 0], [2, 0], [3, 1], [3, 2]]));  // [ 0, 2, 1, 3 ]
console.log(findCourseOrder(2, [[1, 0], [0, 1]]));                  // []

// Time Complexity: O(V + E) - visits each vertex and edge at most once.
// Space Complexity: O(V + E) - adjacency list, visited/color state, and recursion stack.
```

> **Interactive animation:** `q-topo-sort-postorder`

---

<a id="26-divide-and-conquer-advanced"></a>

## 26. Advanced Divide & Conquer

### Theory

- **QuickSelect** `Expected O(N), one branch` <!-- great -->
- **Count Inversions** `O(N log N) via Merge Sort` <!-- great -->
- **Cross-Boundary** `Combine answers across mid` <!-- good -->

Beyond basic Merge Sort and Binary Search, **Advanced Divide & Conquer** solves problems that look strictly `O(N^2)` by exploiting two killer insights: **piggybacking extra counting onto Merge Sort's combine step**, and **recursing on only ONE partition side** (QuickSelect).

1. **Cross-Boundary Combine Pattern (Inversions & Maximum Subarray):** When splitting `[lo..hi]` at `mid`, every valid pair `(i, j)` lies in one of three disjoint places: (a) both in the left half, (b) both in the right half, or (c) **crossing `mid`** (`i <= mid < j`). Recursion automatically handles (a) and (b); your **only** job is designing an `O(N)` combine step for cross-boundary pairs!
2. **Piggybacking on Merge Sort (Counting Inversions):** During `merge(left, right)`, whenever `right[j] < left[i]`, because `left` is already sorted, **every remaining element `left[i..end]`** forms an inversion with `right[j]`! Adding `len(left) - i` in `O(1)` counts all cross-boundary inversions for free in `O(N log N)` total time!
3. **Prune-and-Search (QuickSelect):** To find the `k`-th smallest element without sorting the whole array, partition around a pivot (Pre-Work). If the pivot lands at index `p == k`, return immediately; otherwise recurse **only** into the side containing `k`! Because work halves (`N + N/2 + N/4 + ... = 2N`), expected time drops from `O(N log N)` to **`O(N)`**!

#### Counting Cross-Boundary Inversions in `O(1)` During Merge

```text
Left (sorted):  [2, 5, 8]      Right (sorted): [1, 6]
                 ^                              ^
                 i=0                            j=0

Since right[0] = 1 < left[0] = 2:
  1 is smaller than 2, AND therefore smaller than 5 and 8 too!
  Inversions added in O(1): len(left) - i = 3 - 0 = 3 pairs: (2,1), (5,1), (8,1)!
```

> **Analogy** 🎬
>
> **Picture it — Counting line-cutters across two sorted queues**
>
> If two lines of people are already sorted by ticket number and someone from the back line steps ahead of person #`i` in the front line, you don't need to interview everyone behind person #`i` — you immediately know they jumped ahead of all `len(front) - i` people in one subtraction!

> **Interactive animation:** `rec-count-inversions`

```python
# QuickSelect: find k-th smallest (0-indexed) in expected O(N) time by recursing on 1 side
def quickselect(nums, k):
    arr = nums[:]

    def select(lo, hi):
        # Deterministic middle pivot avoids worst-case on already-sorted arrays
        mid = (lo + hi) // 2
        arr[mid], arr[hi] = arr[hi], arr[mid]
        pivot = arr[hi]
        store = lo
        for i in range(lo, hi):
            if arr[i] <= pivot:
                arr[store], arr[i] = arr[i], arr[store]
                store += 1
        arr[store], arr[hi] = arr[hi], arr[store]

        if store == k:
            return arr[store]
        if k < store:
            return select(lo, store - 1)
        return select(store + 1, hi)

    return select(0, len(arr) - 1)


print(quickselect([7, 10, 4, 3, 20, 15], 2))  # 7 (3rd smallest: [3, 4, 7, 10, 15, 20])
```

```javascript
// QuickSelect: find k-th smallest (0-indexed) in expected O(N) time by recursing on 1 side
function quickselect(nums, k) {
    const arr = [...nums];

    function select(lo, hi) {
        const mid = (lo + hi) >> 1;
        [arr[mid], arr[hi]] = [arr[hi], arr[mid]];
        const pivot = arr[hi];
        let store = lo;
        for (let i = lo; i < hi; i++) {
            if (arr[i] <= pivot) {
                [arr[store], arr[i]] = [arr[i], arr[store]];
                store++;
            }
        }
        [arr[store], arr[hi]] = [arr[hi], arr[store]];

        if (store === k) return arr[store];
        if (k < store) return select(lo, store - 1);
        return select(store + 1, hi);
    }

    return select(0, arr.length - 1);
}

console.log(quickselect([7, 10, 4, 3, 20, 15], 2));  // 7
```

- **Strength — Unlocks `O(N log N)` for pair-counting problems (`i < j` with condition) and `O(N)` for order statistics.**
- **Weakness — QuickSelect worst case is `O(N^2)` if pivots are adversarial.** Randomizing or median-of-three pivot choice makes worst-case probability negligible.

> **Tip**
>
> Whenever you see **"count pairs `(i, j)` where `i < j` and `arr[i] > arr[j]` (or `arr[i] > 2 * arr[j]`)"**, immediately think **Merge Sort Divide & Conquer** — the left half is automatically `i < j` relative to the right half!

### Questions

1. Count Inversions in an Array (`O(N^2)` vs `O(N log N)` Merge Sort D&C)

```text
An inversion is a pair of indices (i, j) such that i < j and arr[i] > arr[j].
Return the total number of inversions in arr.
Example: arr = [2, 4, 1, 3, 5] -> 3 inversions: (2,1), (4,1), (4,3)
```

#### 1. Brute-Force Pair Check

Checks every `(i, j)` pair with `i < j` directly.

```python
# Approach: Brute-Force All Pairs
def count_inversions_brute(arr):
    inv = 0
    for i in range(len(arr)):
        for j in range(i + 1, len(arr)):
            if arr[i] > arr[j]:
                inv += 1
    return inv


print(count_inversions_brute([2, 4, 1, 3, 5]))  # 3

# Time Complexity: O(N^2) - checks N(N - 1)/2 pairs.
# Space Complexity: O(1) - constant extra space.
```

```javascript
// Approach: Brute-Force All Pairs
function countInversionsBrute(arr) {
    let inv = 0;
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] > arr[j]) inv++;
        }
    }
    return inv;
}

console.log(countInversionsBrute([2, 4, 1, 3, 5]));  // 3

// Time Complexity: O(N^2) - quadratic pair scan.
// Space Complexity: O(1) - constant memory.
```

#### 2. Merge-Sort Cross-Boundary Inversion Count

Returns `(sorted_subarray, inversion_count)` from each recursive call and counts all cross-mid inversions in `O(1)` whenever `right[j] < left[i]`.

```python
# Approach: Divide & Conquer Inversion Counting via Merge Sort
# Contract: sort_and_count(arr) returns (sorted_arr, total_inversions).
def count_inversions_dnc(arr):
    def sort_count(sub):
        if len(sub) <= 1:
            return sub[:], 0
        mid = len(sub) // 2
        left, inv_l = sort_count(sub[:mid])
        right, inv_r = sort_count(sub[mid:])

        merged = []
        i = j = 0
        cross = 0
        while i < len(left) and j < len(right):
            if left[i] <= right[j]:
                merged.append(left[i])
                i += 1
            else:
                merged.append(right[j])
                # Every remaining element left[i:] is strictly greater than right[j]
                cross += len(left) - i
                j += 1
        merged.extend(left[i:])
        merged.extend(right[j:])
        return merged, inv_l + inv_r + cross

    return sort_count(arr)[1]


print(count_inversions_dnc([2, 4, 1, 3, 5]))  # 3
print(count_inversions_dnc([5, 4, 3, 2, 1]))  # 10

# Time Complexity: O(N log N) - identical recurrence to Merge Sort: T(N) = 2*T(N/2) + O(N).
# Space Complexity: O(N) - merge buffers + O(log N) recursion stack.
```

```javascript
// Approach: Divide & Conquer Inversion Counting via Merge Sort
function countInversionsDnc(arr) {
    function sortCount(sub) {
        if (sub.length <= 1) return [sub.slice(), 0];
        const mid = Math.floor(sub.length / 2);
        const [left, invL] = sortCount(sub.slice(0, mid));
        const [right, invR] = sortCount(sub.slice(mid));
        const merged = [];
        let i = 0, j = 0, cross = 0;
        while (i < left.length && j < right.length) {
            if (left[i] <= right[j]) {
                merged.push(left[i++]);
            } else {
                merged.push(right[j++]);
                cross += left.length - i;
            }
        }
        return [merged.concat(left.slice(i), right.slice(j)), invL + invR + cross];
    }
    return sortCount(arr)[1];
}

console.log(countInversionsDnc([2, 4, 1, 3, 5]));  // 3
console.log(countInversionsDnc([5, 4, 3, 2, 1]));  // 10

// Time Complexity: O(N log N) - cross-boundary inversions counted in O(1) per right pick.
// Space Complexity: O(N) - temporary merged arrays plus O(log N) call stack.
```

> **Interactive animation:** `q-count-inversions-compare`

2. Kth Largest Element via QuickSelect (Prune-and-Search `O(N)` Expected)

```text
Given an unsorted integer array nums and integer k (1-indexed), find the k-th largest element
without fully sorting the array.
Example: nums = [3, 2, 1, 5, 6, 4], k = 2 -> 5
```

#### 1. Single-Branch Partition Recursion (`T(N) = T(N/2) + O(N)`)

Converts `k`-th largest to `target_idx = len(nums) - k`, partitions around a pivot, and recurses ONLY into the half holding `target_idx`!

```python
# Approach: QuickSelect Prune-and-Search (One Branch Only!)
def find_kth_largest(nums, k):
    arr = nums[:]
    target = len(arr) - k

    def select(lo, hi):
        mid = (lo + hi) // 2
        arr[mid], arr[hi] = arr[hi], arr[mid]
        pivot = arr[hi]
        store = lo
        for i in range(lo, hi):
            if arr[i] <= pivot:
                arr[store], arr[i] = arr[i], arr[store]
                store += 1
        arr[store], arr[hi] = arr[hi], arr[store]
        if store == target:
            return arr[store]
        if target < store:
            return select(lo, store - 1)
        return select(store + 1, hi)

    return select(0, len(arr) - 1)


print(find_kth_largest([3, 2, 1, 5, 6, 4], 2))  # 5
print(find_kth_largest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4))  # 4

# Time Complexity: O(N) expected (N + N/2 + N/4 + ... = 2N).
# Space Complexity: O(log N) average stack frames.
```

```javascript
// Approach: QuickSelect Prune-and-Search (One Branch Only!)
function findKthLargest(nums, k) {
    const arr = [...nums];
    const target = arr.length - k;
    function select(lo, hi) {
        const mid = (lo + hi) >> 1;
        [arr[mid], arr[hi]] = [arr[hi], arr[mid]];
        const pivot = arr[hi];
        let store = lo;
        for (let i = lo; i < hi; i++) {
            if (arr[i] <= pivot) {
                [arr[store], arr[i]] = [arr[i], arr[store]];
                store++;
            }
        }
        [arr[store], arr[hi]] = [arr[hi], arr[store]];
        if (store === target) return arr[store];
        return target < store ? select(lo, store - 1) : select(store + 1, hi);
    }
    return select(0, arr.length - 1);
}

console.log(findKthLargest([3, 2, 1, 5, 6, 4], 2));           // 5
console.log(findKthLargest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4));  // 4

// Time Complexity: O(N) expected - geometric work N + N/2 + N/4 + ... = 2N on random pivots.
// Space Complexity: O(log N) average stack depth.
```

> **Interactive animation:** `q-quickselect-kth`

3. Maximum Subarray Sum via Cross-Boundary Divide & Conquer

```text
Given an integer array nums (may contain negatives), find the contiguous subarray with the
largest sum using Divide & Conquer (left best, right best, and cross-mid best).
Example: nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4] -> 6 ([4, -1, 2, 1])
```

#### 1. Split + `O(N)` Cross-Boundary Combine

Computes best suffix ending at `mid` + best prefix starting at `mid + 1` in `O(N)`, then returns `max(left_best, right_best, cross_best)`.

```python
# Approach: Cross-Boundary Divide & Conquer Max Subarray
def max_subarray_dnc(nums):
    def solve(lo, hi):
        if lo == hi:
            return nums[lo]
        mid = (lo + hi) // 2
        left_best = solve(lo, mid)
        right_best = solve(mid + 1, hi)

        # Cross-boundary best: max suffix ending at mid + max prefix starting at mid + 1
        cur = 0
        best_l = float("-inf")
        for i in range(mid, lo - 1, -1):
            cur += nums[i]
            if cur > best_l:
                best_l = cur
        cur = 0
        best_r = float("-inf")
        for j in range(mid + 1, hi + 1):
            cur += nums[j]
            if cur > best_r:
                best_r = cur
        return max(left_best, right_best, best_l + best_r)

    return solve(0, len(nums) - 1)


print(max_subarray_dnc([-2, 1, -3, 4, -1, 2, 1, -5, 4]))  # 6

# Time Complexity: O(N log N) - Master Theorem Case 2: T(N) = 2T(N/2) + O(N).
# Space Complexity: O(log N) - balanced call stack height.
```

```javascript
// Approach: Cross-Boundary Divide & Conquer Max Subarray
function maxSubarrayDnc(nums) {
    function solve(lo, hi) {
        if (lo === hi) return nums[lo];
        const mid = (lo + hi) >> 1;
        const leftBest = solve(lo, mid);
        const rightBest = solve(mid + 1, hi);
        let cur = 0, bestL = -Infinity;
        for (let i = mid; i >= lo; i--) {
            cur += nums[i];
            if (cur > bestL) bestL = cur;
        }
        cur = 0;
        let bestR = -Infinity;
        for (let j = mid + 1; j <= hi; j++) {
            cur += nums[j];
            if (cur > bestR) bestR = cur;
        }
        return Math.max(leftBest, rightBest, bestL + bestR);
    }
    return solve(0, nums.length - 1);
}

console.log(maxSubarrayDnc([-2, 1, -3, 4, -1, 2, 1, -5, 4]));  // 6

// Time Complexity: O(N log N) - O(N) cross-boundary scan across log N levels.
// Space Complexity: O(log N) - logarithmic call stack depth.
```

> **Interactive animation:** `q-max-subarray-dnc`

---

<a id="27-expression-parsing-and-recursive-descent"></a>

## 27. Recursive Descent Parsing & AST Evaluation

### Theory

- **Core Principle** `One function per grammar rule` <!-- great -->
- **Precedence** `Deeper function = higher precedence` <!-- great -->
- **Cursor** `Shared index pointer `i`` <!-- good -->

Whenever a string contains **nested structures** — nested brackets (`3[a2[c]]`), arithmetic expressions (`2 + 3 * (4 - 1)`), JSON objects, or HTML/XML — **Recursive Descent Parsing** turns the grammar directly into mutually recursive functions advancing a single shared index pointer!

1. **Precedence Ladder Rule:** Place the **lowest-precedence** operator at the top of the call chain and the **highest-precedence** atoms (numbers, parenthesized sub-expressions) at the bottom:
   - `parse_expr()` handles `+` and `-` by calling `parse_term()`.
   - `parse_term()` handles `*` and `/` by calling `parse_factor()`.
   - `parse_factor()` parses an integer literal OR consumes `'('`, calls **`parse_expr()` recursively**, and consumes `')'`!
2. **Why Shared Cursor Index `pos` Beats Splitting Strings:** Passing a single shared cursor (or returning `(value, next_index)`) ensures every character is scanned **once (`O(N)` total time)** instead of repeatedly hunting for matching closing brackets in `O(N^2)`!
3. **Decoding Nested Bracket Strings (`3[a2[c]] -> "accaccacc"`):** Whenever you see `'['`, make a recursive call to decode everything inside until the matching `']'`, return the inner string, multiply it by the pending repeat count, and keep going!

#### Grammar-to-Function Mapping for Arithmetic Expressions

```text
Grammar Rule                                 Function
expr   -> term ( ('+' | '-') term )*         def parse_expr():  calls parse_term()
term   -> factor ( ('*' | '/') factor )*     def parse_term():  calls parse_factor()
factor -> NUMBER | '(' expr ')'              def parse_factor(): calls parse_expr() on '('!
```

> **Analogy** 🎬
>
> **Picture it — Reading nested shipping manifests**
>
> Whenever a manifest line says *"3 × [Open Inner Crate]"*, you pause reading the outer sheet, open the inner crate and read its sheet until `"End Crate"`, multiply its contents by 3, and resume the outer sheet at the very next character.

> **Interactive animation:** `rec-recursive-descent`

```python
# Clean O(N) Recursive Descent Evaluator supporting +, -, *, / and nested parentheses
def eval_expr(s):
    tokens = s.replace(" ", "")
    pos = 0

    def parse_expr():
        nonlocal pos
        val = parse_term()
        while pos < len(tokens) and tokens[pos] in "+-":
            op = tokens[pos]; pos += 1
            rhs = parse_term()
            val = val + rhs if op == "+" else val - rhs
        return val

    def parse_term():
        nonlocal pos
        val = parse_factor()
        while pos < len(tokens) and tokens[pos] in "*/":
            op = tokens[pos]; pos += 1
            rhs = parse_factor()
            val = val * rhs if op == "*" else val // rhs
        return val

    def parse_factor():
        nonlocal pos
        if tokens[pos] == "(":
            pos += 1  # consume '('
            val = parse_expr()
            pos += 1  # consume ')'
            return val
        num = 0
        while pos < len(tokens) and tokens[pos].isdigit():
            num = num * 10 + int(tokens[pos])
            pos += 1
        return num

    return parse_expr()


print(eval_expr("2 + 3 * (4 + 5)"))  # 29
print(eval_expr("(10 - 2) * 3 / 4"))  # 6
```

```javascript
// Clean O(N) Recursive Descent Evaluator supporting +, -, *, / and nested parentheses
function evalExpr(s) {
    const tokens = s.replace(/\s+/g, "");
    let pos = 0;

    function parseExpr() {
        let val = parseTerm();
        while (pos < tokens.length && (tokens[pos] === "+" || tokens[pos] === "-")) {
            const op = tokens[pos++];
            const rhs = parseTerm();
            val = op === "+" ? val + rhs : val - rhs;
        }
        return val;
    }

    function parseTerm() {
        let val = parseFactor();
        while (pos < tokens.length && (tokens[pos] === "*" || tokens[pos] === "/")) {
            const op = tokens[pos++];
            const rhs = parseFactor();
            val = op === "*" ? val * rhs : Math.trunc(val / rhs);
        }
        return val;
    }

    function parseFactor() {
        if (tokens[pos] === "(") {
            pos++; // consume '('
            const val = parseExpr();
            pos++; // consume ')'
            return val;
        }
        let num = 0;
        while (pos < tokens.length && tokens[pos] >= "0" && tokens[pos] <= "9") {
            num = num * 10 + Number(tokens[pos++]);
        }
        return num;
    }

    return parseExpr();
}

console.log(evalExpr("2 + 3 * (4 + 5)"));    // 29
console.log(evalExpr("(10 - 2) * 3 / 4"));   // 6
```

- **Strength — Zero operator-stack bugs and exact `O(N)` linear speed.** Adding unary minus or exponentiation is just adding one tiny grammar level.
- **Weakness — Left-recursive grammars (`expr -> expr + term`) cause infinite recursion!** Always rewrite left recursion as a `while` loop (`term ('+' term)*`).

> **Key idea**
>
> **Left Recursion Trap:** Never write `parse_expr()` calling `parse_expr()` as its *first* action without consuming a token — that spins in an infinite loop. Use `val = parse_term()` followed by `while op in "+-": ...` instead.

### Questions

1. Decode Nested String `k[encoded_string]`

```text
Given an encoded string like "3[a2[c]]", where k[inner] means repeat inner k times,
return the decoded string. Brackets may be arbitrarily nested.
Example: "3[a2[c]]" -> "accaccacc"; "2[abc]3[cd]ef" -> "abcabccdcdcdef"
```

#### 1. Shared-Cursor Recursive Descent

Advances one shared index `i` across `s`: on `'['`, recurses to decode the nested bracket body until `']'`, multiplies by `num`, and continues linearly.

```python
# Approach: Single-Cursor Recursive Descent Decoder
# Contract: decode_block() decodes characters from pos until ']' or end of string.
def decode_string(s):
    pos = 0

    def decode_block():
        nonlocal pos
        out = []
        num = 0
        while pos < len(s):
            ch = s[pos]
            if ch.isdigit():
                num = num * 10 + int(ch)
                pos += 1
            elif ch == "[":
                pos += 1  # consume '['
                inner = decode_block()
                out.append(inner * num)
                num = 0
            elif ch == "]":
                pos += 1  # consume ']' and return block to caller
                return "".join(out)
            else:
                out.append(ch)
                pos += 1
        return "".join(out)

    return decode_block()


print(decode_string("3[a2[c]]"))        # accaccacc
print(decode_string("2[abc]3[cd]ef"))   # abcabccdcdcdef

# Time Complexity: O(N + OutputLength) - each input char scanned once, output built linearly.
# Space Complexity: O(Depth + OutputLength) - call stack depth equals max bracket nesting.
```

```javascript
// Approach: Single-Cursor Recursive Descent Decoder
function decodeString(s) {
    let pos = 0;
    function decodeBlock() {
        let out = "";
        let num = 0;
        while (pos < s.length) {
            const ch = s[pos];
            if (ch >= "0" && ch <= "9") {
                num = num * 10 + Number(ch);
                pos++;
            } else if (ch === "[") {
                pos++;
                const inner = decodeBlock();
                out += inner.repeat(num);
                num = 0;
            } else if (ch === "]") {
                pos++;
                return out;
            } else {
                out += ch;
                pos++;
            }
        }
        return out;
    }
    return decodeBlock();
}

console.log(decodeString("3[a2[c]]"));       // accaccacc
console.log(decodeString("2[abc]3[cd]ef"));  // abcabccdcdcdef

// Time Complexity: O(N + OutputLength) - single cursor scan across input.
// Space Complexity: O(Depth + OutputLength) - stack depth equals nesting depth.
```

> **Interactive animation:** `q-decode-string-descent`

2. Basic Calculator Supporting `+`, `-`, `*`, `/`, Unary Minus & Parentheses

```text
Evaluate an arithmetic expression string containing non-negative integers, +, -, *, /,
unary minus, spaces, and nested parentheses using Recursive Descent.
Example: "-(2 + 3) * 4 + 10 / 2" -> -15
```

#### 1. Three-Level Precedence Ladder (`expr -> term -> factor`)

Advances a single cursor `pos` across stripped tokens; unary `-` sits cleanly inside `parse_factor()`!

```python
# Approach: Precedence-Ladder Recursive Descent With Unary Minus
def calculate(expr):
    s = expr.replace(" ", "")
    pos = 0

    def parse_expr():
        nonlocal pos
        val = parse_term()
        while pos < len(s) and s[pos] in "+-":
            op = s[pos]; pos += 1
            rhs = parse_term()
            val = val + rhs if op == "+" else val - rhs
        return val

    def parse_term():
        nonlocal pos
        val = parse_factor()
        while pos < len(s) and s[pos] in "*/":
            op = s[pos]; pos += 1
            rhs = parse_factor()
            val = val * rhs if op == "*" else int(val / rhs)
        return val

    def parse_factor():
        nonlocal pos
        if s[pos] == "-":
            pos += 1
            return -parse_factor()
        if s[pos] == "(":
            pos += 1
            val = parse_expr()
            pos += 1
            return val
        num = 0
        while pos < len(s) and s[pos].isdigit():
            num = num * 10 + int(s[pos]); pos += 1
        return num

    return parse_expr()


print(calculate("-(2 + 3) * 4 + 10 / 2"))  # -15
print(calculate("3 + 2 * (1 + 3 * 2)"))    # 17

# Time Complexity: O(N) - single linear cursor scan across all characters.
# Space Complexity: O(Depth) - recursion stack bounded by parenthesis nesting.
```

```javascript
// Approach: Precedence-Ladder Recursive Descent With Unary Minus
function calculate(expr) {
    const s = expr.replace(/\s+/g, "");
    let pos = 0;

    function parseExpr() {
        let val = parseTerm();
        while (pos < s.length && (s[pos] === "+" || s[pos] === "-")) {
            const op = s[pos++];
            const rhs = parseTerm();
            val = op === "+" ? val + rhs : val - rhs;
        }
        return val;
    }

    function parseTerm() {
        let val = parseFactor();
        while (pos < s.length && (s[pos] === "*" || s[pos] === "/")) {
            const op = s[pos++];
            const rhs = parseFactor();
            val = op === "*" ? val * rhs : Math.trunc(val / rhs);
        }
        return val;
    }

    function parseFactor() {
        if (s[pos] === "-") { pos++; return -parseFactor(); }
        if (s[pos] === "(") {
            pos++;
            const val = parseExpr();
            pos++;
            return val;
        }
        let num = 0;
        while (pos < s.length && s[pos] >= "0" && s[pos] <= "9") {
            num = num * 10 + Number(s[pos++]);
        }
        return num;
    }

    return parseExpr();
}

console.log(calculate("-(2 + 3) * 4 + 10 / 2"));  // -15
console.log(calculate("3 + 2 * (1 + 3 * 2)"));    // 17

// Time Complexity: O(N) - single pass with shared cursor.
// Space Complexity: O(Depth) - call stack equals nesting depth.
```

> **Interactive animation:** `q-calc-precedence-descent`

3. Parse & Evaluate Nested Boolean Prefix Expressions (`&(...)`, `|(...)`, `!(...)`)

```text
Evaluate a boolean expression where 't'=True, 'f'=False, '!(e)'=NOT, '&(e1,e2,...)'=AND,
and '|(e1,e2,...)'=OR.
Example: "|(&(t,f,t),!(f))" -> True
```

#### 1. Shared-Cursor Prefix-AST Recursive Descent

Dispatches on the operator character `s[pos]`, parses comma-separated child expressions until `')'`, and reduces them with `not` / `all` / `any`.

```python
# Approach: Single-Cursor Prefix Boolean Expression Parser
def eval_bool_expr(expr):
    pos = 0

    def parse():
        nonlocal pos
        ch = expr[pos]
        pos += 1
        if ch == "t":
            return True
        if ch == "f":
            return False
        # ch is '!', '&', or '|' followed immediately by '('
        pos += 1  # consume '('
        vals = []
        while True:
            vals.append(parse())
            if expr[pos] == ")":
                pos += 1  # consume ')'
                break
            pos += 1  # consume ','
        if ch == "!":
            return not vals[0]
        return all(vals) if ch == "&" else any(vals)

    return parse()


print(eval_bool_expr("|(&(t,f,t),!(f))"))  # True
print(eval_bool_expr("&(t,|(f,!(t)))"))    # False

# Time Complexity: O(N) - inspects every character exactly once.
# Space Complexity: O(Depth) - recursion stack equals nesting depth.
```

```javascript
// Approach: Single-Cursor Prefix Boolean Expression Parser
function evalBoolExpr(expr) {
    let pos = 0;
    function parse() {
        const ch = expr[pos++];
        if (ch === "t") return true;
        if (ch === "f") return false;
        pos++; // consume '('
        const vals = [];
        while (true) {
            vals.push(parse());
            if (expr[pos] === ")") { pos++; break; }
            pos++; // consume ','
        }
        if (ch === "!") return !vals[0];
        return ch === "&" ? vals.every(Boolean) : vals.some(Boolean);
    }
    return parse();
}

console.log(evalBoolExpr("|(&(t,f,t),!(f))"));  // true
console.log(evalBoolExpr("&(t,|(f,!(t)))"));    // false

// Time Complexity: O(N) - linear single-cursor pass.
// Space Complexity: O(Depth) - nesting depth.
```

> **Interactive animation:** `q-bool-prefix-parser`

---

<a id="28-indirect-mutual-and-structural-recursion"></a>

## 28. Mutual, Indirect & Structural Recursion

### Theory

- **Mutual Recursion** `A calls B, B calls A` <!-- good -->
- **Structural Recursion** `Follows data type variants` <!-- great -->
- **Nested Recursion** `f(f(n + 11))` <!-- ok -->

Not all recursion is `f` calling `f` directly. Real-world compilers, JSON/DOM walkers, and state machines use **mutual**, **structural**, and **nested** recursion.

1. **Mutual (Indirect) Recursion (`A -> B -> A`):** Function `A` delegates to `B`, which delegates back to `A` on a strictly smaller input. Examples: `is_even(n)` calling `is_odd(n - 1)`, `parse_expr()` calling `parse_factor()` calling `parse_expr()`, and two-player game functions `max_turn()` ↔ `min_turn()`.
2. **Structural Recursion (Data-Driven Dispatch):** Instead of decrementing a counter `n`, recursion follows the **type variants of a recursive data schema** (for example, a JSON value is either a primitive, a `list` of JSON values, or a `dict` mapping keys to JSON values). Every recursive call descends strictly into a strict child sub-value, so termination is guaranteed automatically on finite acyclic data!
3. **Nested Recursion (`f(f(...))`):** A function passes the *result* of a recursive call as the *argument* to another call to itself — like the famous **McCarthy 91 function** (`M(n) = n - 10` if `n > 100` else `M(M(n + 11))`, which returns `91` for every `n <= 100`!) or the **Ackermann function**. Termination here requires a clever decreasing metric (like `101 - n`), not just `n`.
4. **Preventing Infinite Cycles in Structural Walkers:** If real-world object graphs can contain **circular references** (e.g., `obj["self"] = obj`), pass a `seen_ids` set tracking `id(obj)` (Python) or a `WeakSet` (JavaScript) before descending.

#### Structural Recursion Dispatch on Arbitrary Nested JSON

```text
flatten_json(value):
  ├── dict  -> for k, v in value.items(): recurse on v with prefix f"{path}.{k}"
  ├── list  -> for idx, v in enumerate(value): recurse on v with prefix f"{path}[{idx}]"
  └── primitive (int/str/bool/None) -> BASE CASE: emit (path, value)
```

> **Analogy** 🎬
>
> **Picture it — Passing a relay baton between two specialists**
>
> In **mutual recursion**, a "List Inspector" and an "Object Inspector" sit side by side. Whenever the Object Inspector opens a field containing a list, it hands it to the List Inspector; whenever the List Inspector sees an object inside the list, it hands it back — always going one level deeper until only plain values remain.

> **Interactive animation:** `rec-mutual-structural`

```python
# Structural recursion: flatten arbitrarily nested JSON-like dicts & lists
def flatten_json(data, prefix="", out=None):
    if out is None:
        out = {}
    if isinstance(data, dict):
        for k, v in data.items():
            key = f"{prefix}.{k}" if prefix else k
            flatten_json(v, key, out)
    elif isinstance(data, list):
        for i, v in enumerate(data):
            flatten_json(v, f"{prefix}[{i}]", out)
    else:
        # Base case: leaf primitive
        out[prefix] = data
    return out


payload = {"user": {"name": "Ada", "tags": ["ai", "math"]}, "active": True}
print(flatten_json(payload))
# {'user.name': 'Ada', 'user.tags[0]': 'ai', 'user.tags[1]': 'math', 'active': True}
```

```javascript
// Structural recursion: flatten arbitrarily nested JSON-like objects & arrays
function flattenJson(data, prefix = "", out = {}) {
    if (Array.isArray(data)) {
        data.forEach((v, i) => flattenJson(v, `${prefix}[${i}]`, out));
    } else if (data !== null && typeof data === "object") {
        for (const [k, v] of Object.entries(data)) {
            flattenJson(v, prefix ? `${prefix}.${k}` : k, out);
        }
    } else {
        // Base case: leaf primitive
        out[prefix] = data;
    }
    return out;
}

const payload = { user: { name: "Ada", tags: ["ai", "math"] }, active: true };
console.log(flattenJson(payload));
// { 'user.name': 'Ada', 'user.tags[0]': 'ai', 'user.tags[1]': 'math', active: true }
```

- **Strength — Structural recursion handles arbitrary nesting depth in 10 lines.** Ideal for JSON serializers, AST transformers, file-system walkers, and deep equality checks.
- **Weakness — Untrusted deeply nested JSON can trigger stack overflow (DoS risk).** Production JSON parsers enforce a `max_depth` parameter (e.g. `if depth > 64: raise ValueError("too deep")`).

> **Warning**
>
> Always add a `max_depth` guard (or `seen` cycle set) when running structural recursion on **user-supplied JSON or object graphs** in production APIs.

### Questions

1. Deep Equality Check for Arbitrarily Nested JSON Objects & Arrays

```text
Write deep_equal(a, b) using structural recursion to compare two nested values
(primitives, lists/arrays, dicts/plain objects) for exact structural equality.
Example: {"x": [1, {"y": 2}]} vs {"x": [1, {"y": 2}]} -> True
```

#### 1. Type-Dispatched Structural Recursion

Dispatches on primitive, array, or object cases; verifies keys/lengths match first before recursively comparing every child value.

```python
# Approach: Structural Type-Dispatch Recursion
# Contract: deep_equal(a, b) returns True iff a and b have identical recursive structure & values.
def deep_equal(a, b):
    if type(a) is not type(b):
        return False
    if isinstance(a, list):
        return len(a) == len(b) and all(deep_equal(x, y) for x, y in zip(a, b))
    if isinstance(a, dict):
        return a.keys() == b.keys() and all(deep_equal(a[k], b[k]) for k in a)
    # Base case: primitive scalar
    return a == b


print(deep_equal({"x": [1, {"y": 2}]}, {"x": [1, {"y": 2}]}))  # True
print(deep_equal({"x": [1, {"y": 2}]}, {"x": [1, {"y": 3}]}))  # False
print(deep_equal([1, True], [1, 1]))                          # False (bool vs int)

# Time Complexity: O(N) - visits each node/primitive across both structures at most once.
# Space Complexity: O(D) - call stack depth equals maximum nesting depth D.
```

```javascript
// Approach: Structural Type-Dispatch Recursion
function deepEqual(a, b) {
    if (a === b) return true;
    if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (Array.isArray(a)) {
        return a.length === b.length && a.every((v, i) => deepEqual(v, b[i]));
    }
    const keysA = Object.keys(a), keysB = Object.keys(b);
    if (keysA.length !== keysB.length) return false;
    return keysA.every((k) => Object.prototype.hasOwnProperty.call(b, k) && deepEqual(a[k], b[k]));
}

console.log(deepEqual({ x: [1, { y: 2 }] }, { x: [1, { y: 2 }] }));  // true
console.log(deepEqual({ x: [1, { y: 2 }] }, { x: [1, { y: 3 }] }));  // false
console.log(deepEqual([1, true], [1, 1]));                            // false

// Time Complexity: O(N) - inspects every key and value once.
// Space Complexity: O(D) - stack depth equals nesting depth D.
```

> **Interactive animation:** `q-deep-equal-structural`

2. Mutual Recursion (`is_even` / `is_odd`) & McCarthy 91 Nested Recursion

```text
Implement:
(a) Mutually recursive is_even(n) <-> is_odd(n) for non-negative integers, and
(b) McCarthy's 91 function M(n) = n - 10 if n > 100 else M(M(n + 11)), verifying M(n) == 91 for all n <= 100.
Example: is_even(6) -> True; mccarthy91(87) -> 91; mccarthy91(105) -> 95
```

#### 1. Mutual Pair + Nested Self-Composition

Demonstrates both indirect recursion (`A -> B -> A`) and nested recursion (`M(M(n + 11))`) whose termination relies on the metric `101 - n`.

```python
# Approach: Mutual Recursion & Nested McCarthy 91 Function
def is_even(n):
    return True if n == 0 else is_odd(n - 1)


def is_odd(n):
    return False if n == 0 else is_even(n - 1)


def mccarthy91(n):
    if n > 100:
        return n - 10
    # Nested recursion: outer call receives the return value of inner call!
    return mccarthy91(mccarthy91(n + 11))


print(is_even(6), is_odd(6))               # True False
print(mccarthy91(87), mccarthy91(105))     # 91 95

# Time Complexity: O(N) for parity; O(101 - n) for McCarthy 91.
# Space Complexity: O(N) stack frames for parity; O(101 - n) for McCarthy 91.
```

```javascript
// Approach: Mutual Recursion & Nested McCarthy 91 Function
function isEven(n) { return n === 0 ? true : isOdd(n - 1); }
function isOdd(n) { return n === 0 ? false : isEven(n - 1); }
function mccarthy91(n) { return n > 100 ? n - 10 : mccarthy91(mccarthy91(n + 11)); }

console.log(isEven(6), isOdd(6));             // true false
console.log(mccarthy91(87), mccarthy91(105)); // 91 95

// Time Complexity: O(N) for parity; O(101 - n) for McCarthy 91.
// Space Complexity: O(N) stack depth.
```

> **Interactive animation:** `q-mutual-and-mccarthy`

3. Cycle-Safe Deep Clone of an Object Graph With Circular References

```text
Deep-clone an object/dict graph that may contain circular references (e.g. a["self"] = a)
without infinite recursion, preserving the exact cyclic reference topology in the clone.
Example: a = {"val": 1}; a["self"] = a -> clone is NOT a, yet clone["self"] IS clone!
```

#### 1. Structural Recursion With `seen` Memo Map

Records `seen[id(obj)] = clone` *before* recursing into children so any back-reference returns the already-created clone in `O(1)`!

```python
# Approach: Cycle-Safe Structural Clone Using seen Map
def deep_clone(obj, seen=None):
    if seen is None:
        seen = {}
    if not isinstance(obj, (dict, list)):
        return obj
    oid = id(obj)
    if oid in seen:
        return seen[oid]  # Break cycle and preserve identical graph topology!
    if isinstance(obj, list):
        copy = []
        seen[oid] = copy  # Register BEFORE recursing into children
        for item in obj:
            copy.append(deep_clone(item, seen))
        return copy
    copy = {}
    seen[oid] = copy      # Register BEFORE recursing into values
    for k, v in obj.items():
        copy[k] = deep_clone(v, seen)
    return copy


orig = {"val": 42}
orig["self"] = orig
cloned = deep_clone(orig)
print(cloned is not orig, cloned["self"] is cloned, cloned["val"])  # True True 42

# Time Complexity: O(V + E) - every object and reference edge cloned once.
# Space Complexity: O(V) - seen map + recursion stack.
```

```javascript
// Approach: Cycle-Safe Structural Clone Using WeakMap
function deepClone(obj, seen = new WeakMap()) {
    if (obj === null || typeof obj !== "object") return obj;
    if (seen.has(obj)) return seen.get(obj);
    const copy = Array.isArray(obj) ? [] : {};
    seen.set(obj, copy);  // Register BEFORE recursing into properties!
    for (const key of Object.keys(obj)) {
        copy[key] = deepClone(obj[key], seen);
    }
    return copy;
}

const orig = { val: 42 };
orig.self = orig;
const cloned = deepClone(orig);
console.log(cloned !== orig, cloned.self === cloned, cloned.val);  // true true 42

// Time Complexity: O(V + E) - visits each object once.
// Space Complexity: O(V) - WeakMap + call stack.
```

> **Interactive animation:** `q-cycle-safe-clone`

4. Count Occurrences of Target in Arbitrarily Nested Lists (Self-Similar Reduction)

```text
Given a nested list containing integers and arbitrary sublists, count how many times
target appears at any depth.
Example: nested = [1, [2, [1, 3], 1], 4], target = 1 -> 3
```

#### 1. Self-Similar Element Dispatch

Each element is either a smaller nested list (delegate recursively) or a scalar integer (base check against `target`).

```python
# Approach: Self-Similar Structural Reduction
# Contract: count_nested(items, target) returns total occurrences of target at any depth.
def count_nested(items, target):
    total = 0
    for elem in items:
        if isinstance(elem, list):
            total += count_nested(elem, target)
        elif elem == target:
            total += 1
    return total


print(count_nested([1, [2, [1, 3], 1], 4], 1))  # 3
print(count_nested([[], [[5]], 5], 5))          # 2

# Time Complexity: O(N) - visits every scalar and sublist container once.
# Space Complexity: O(D) - call stack depth equals maximum nesting depth D.
```

```javascript
// Approach: Self-Similar Structural Reduction
function countNested(items, target) {
    let total = 0;
    for (const elem of items) {
        if (Array.isArray(elem)) total += countNested(elem, target);
        else if (elem === target) total++;
    }
    return total;
}

console.log(countNested([1, [2, [1, 3], 1], 4], 1));  // 3
console.log(countNested([[], [[5]], 5], 5));          // 2

// Time Complexity: O(N) - inspects every item once.
// Space Complexity: O(D) - stack depth equals nesting depth D.
```

> **Interactive animation:** `q-count-nested`

5. Measure Maximum Nesting Depth of Arbitrarily Nested Lists

```text
Given a nested list containing integers and sublists, compute its maximum nesting depth.
An empty list [] or flat list [1, 2] has depth 1; [1, [2, [3]]] has depth 3.
```

#### 1. Recursive Depth Tracking

Each frame asks every nested sublist for its depth, takes the maximum, and adds `1` for the current list level.

```python
# Approach: Structural Depth Recursion
# Goal: Return 1 + max depth among all nested list elements.
def max_nesting_depth(items):
    best_child = 0
    for elem in items:
        if isinstance(elem, list):
            best_child = max(best_child, max_nesting_depth(elem))
    # Add 1 for the current list container itself
    return 1 + best_child


print(max_nesting_depth([]))                # 1
print(max_nesting_depth([1, [2, [3]], 4]))  # 3

# Time Complexity: O(N) - inspects every element and sublist container once.
# Space Complexity: O(D) - call stack reaches maximum nesting depth D.
```

```javascript
// Approach: Structural Depth Recursion
function maxNestingDepth(items) {
    let bestChild = 0;
    for (const elem of items) {
        if (Array.isArray(elem)) {
            bestChild = Math.max(bestChild, maxNestingDepth(elem));
        }
    }
    return 1 + bestChild;
}

console.log(maxNestingDepth([]));                // 1
console.log(maxNestingDepth([1, [2, [3]], 4]));  // 3

// Time Complexity: O(N) - visits each item and nested array once.
// Space Complexity: O(D) - stack depth equals max nesting depth D.
```

> **Interactive animation:** `q-nested-depth`
---

<a id="29-master-theorem-and-recurrence-solving"></a>

## 29. Solving Recurrences & The Master Theorem

### Theory

- **Standard Form** `T(n) = a * T(n / b) + f(n)` <!-- great -->
- **Critical Exponent** `c_crit = log_b(a)` <!-- great -->
- **Intuition** `Root work vs Leaf count` <!-- good -->

For Divide & Conquer recurrences of the form `T(n) = a * T(n / b) + O(n^d)` (`a >= 1` subproblems, each shrunk by factor `b > 1`, plus `O(n^d)` divide/combine work), the **Master Theorem** gives you the exact asymptotic complexity in 5 seconds by running a **tug-of-war** between the **top (root work `n^d`)** and the **bottom (number of leaves `n^(log_b a)`)**!

1. **Compute the Leaf Power `c = log_b(a)`:** The recursion tree has `log_b(n)` levels and `a^(log_b n) = n^(log_b a)` leaves. Compare `d` (work exponent at root) against `c = log_b(a)` (leaf exponent):
2. **Case 1 — Leaves Win (`d < log_b(a)`):** Work grows geometrically as you go *down* the tree, so total work is dominated by the **bottom leaves** → **`T(n) = O(n^(log_b a))`**. Example: `T(n) = 2T(n/2) + O(1)` (`a=2, b=2, d=0 < 1`) → `O(n)`.
3. **Case 2 — Perfect Tie (`d == log_b(a)`):** Every single level does the exact same amount of work `O(n^d)`, across `log n` levels → **`T(n) = O(n^d log n)`**. Example: Merge Sort `T(n) = 2T(n/2) + O(n)` (`a=2, b=2, d=1 == 1`) → `O(n log n)`; Binary Search `T(n) = 1T(n/2) + O(1)` (`a=1, b=2, d=0 == 0`) → `O(log n)`.
4. **Case 3 — Root Wins (`d > log_b(a)`):** Work shrinks geometrically as you go *down*, so the **very first call (root)** dominates everything below it → **`T(n) = O(n^d)`**. Example: QuickSelect `T(n) = 1T(n/2) + O(n)` (`a=1, b=2, d=1 > 0`) → `O(n)`!
5. **When Master Theorem Does NOT Apply (Use Recursion Tree Instead):**
   - **Subtractive recurrences** like `T(n) = T(n - 1) + O(n)` → sum `1 + 2 + ... + n = O(n^2)`.
   - **Exponential branching** like `T(n) = 2T(n - 1) + O(1)` → `O(2^n)`.
   - **Unequal splits** like `T(n) = T(n/3) + T(2n/3) + O(n)` → Akra-Bazzi / Recursion-Tree intuition shows work per level is `<= n` across `O(log n)` depth → `O(n log n)`.

#### The Tug-of-War Cheat Sheet for `T(n) = a*T(n/b) + O(n^d)`

```text
Compare root work exponent `d` vs leaf exponent `log_b(a)`:
  1. d < log_b(a)  (Leaves win)  ->  O(n^(log_b a))   e.g. Karatsuba: 3T(n/2) + O(n) -> O(n^1.585)
  2. d == log_b(a) (Tie!)        ->  O(n^d * log n)   e.g. MergeSort: 2T(n/2) + O(n) -> O(n log n)
  3. d > log_b(a)  (Root wins)   ->  O(n^d)           e.g. QuickSelect: T(n/2) + O(n) -> O(n)
```

> **Analogy** 🎬
>
> **Picture it — Pyramid payroll: CEO vs Workers**
>
> **Case 3 (Root wins)** is a company where the CEO makes more than all employees combined — total payroll ≈ CEO's salary (`O(n^d)`). **Case 1 (Leaves win)** is a massive factory where the bottom-floor workers dominate payroll (`O(n^(log_b a))`). **Case 2 (Tie)** is a company where every management tier costs the exact same total — payroll = `(tier cost) × (number of tiers)` (`O(n^d log n)`).

> **Interactive animation:** `rec-master-theorem`

```python
# Programmatically evaluate Master Theorem case for T(n) = a*T(n/b) + O(n^d)
import math

def master_theorem(a, b, d):
    leaf_exp = math.log(a, b)
    if abs(d - leaf_exp) < 1e-9:
        term = f"n^{d} log n" if d > 0 else "log n"
        return f"Case 2 (Tie, log_{b}({a})={leaf_exp:.2f}): O({term})"
    if d < leaf_exp:
        return f"Case 1 (Leaves win, log_{b}({a})={leaf_exp:.2f}): O(n^{leaf_exp:.2f})"
    return f"Case 3 (Root wins, d={d} > {leaf_exp:.2f}): O(n^{d})"


print(master_theorem(1, 2, 0))  # Binary Search
print(master_theorem(2, 2, 1))  # Merge Sort
print(master_theorem(1, 2, 1))  # QuickSelect
print(master_theorem(3, 2, 1))  # Karatsuba Multiplication
# Case 2 (Tie, log_2(1)=0.00): O(log n)
# Case 2 (Tie, log_2(2)=1.00): O(n^1 log n)
# Case 3 (Root wins, d=1 > 0.00): O(n^1)
# Case 1 (Leaves win, log_2(3)=1.58): O(n^1.58)
```

```javascript
// Programmatically evaluate Master Theorem case for T(n) = a*T(n/b) + O(n^d)
function masterTheorem(a, b, d) {
    const leafExp = Math.log(a) / Math.log(b);
    if (Math.abs(d - leafExp) < 1e-9) {
        const term = d > 0 ? `n^${d} log n` : "log n";
        return `Case 2 (Tie, log_${b}(${a})=${leafExp.toFixed(2)}): O(${term})`;
    }
    if (d < leafExp) {
        return `Case 1 (Leaves win, log_${b}(${a})=${leafExp.toFixed(2)}): O(n^${leafExp.toFixed(2)})`;
    }
    return `Case 3 (Root wins, d=${d} > ${leafExp.toFixed(2)}): O(n^${d})`;
}

console.log(masterTheorem(1, 2, 0));  // Case 2 (Tie, log_2(1)=0.00): O(log n)
console.log(masterTheorem(2, 2, 1));  // Case 2 (Tie, log_2(2)=1.00): O(n^1 log n)
console.log(masterTheorem(1, 2, 1));  // Case 3 (Root wins, d=1 > 0.00): O(n^1)
console.log(masterTheorem(3, 2, 1));  // Case 1 (Leaves win, log_2(3)=1.58): O(n^1.58)
```

- **Strength — Gives instant, rigorous bounds for any balanced Divide & Conquer recurrence.** Also explains *why* Karatsuba (`3` recursive multiplications instead of `4`) beats schoolbook `O(n^2)` multiplication!
- **Weakness — Blindly applying it to `T(n) = 2T(n - 1) + O(1)`.** Remember `b` must be a **divisor** (`n / b`), never a subtraction (`n - 1`).

> **Tip**
>
> If you ever forget the Master Theorem formula in an interview, simply draw **3 levels of the recursion tree** (`level 0`, `level 1`, `level 2`) and compare the total work on level 0 vs level 1: if it **grows**, leaves win; if it **stays equal**, multiply by `log n`; if it **shrinks**, root wins!

### Questions

1. Karatsuba-Style Recurrence Speedup: Compare 4 vs 3 Subproblems

```text
Demonstrate how reducing the number of half-size recursive calls from 4 (schoolbook O(N^2))
to 3 (Karatsuba O(N^1.585)) changes exact call counts for N = 64.
Example: N = 64 -> 4-branch leaves = 4096 (= 64^2), 3-branch leaves = 729 (= 64^1.585)
```

#### 1. Recursive Work Simulator (4-Way vs 3-Way Halving)

Simulates exact leaf counts for `a = 4` vs `a = 3` at `b = 2`, illustrating Case 1 of the Master Theorem concretely.

```python
# Approach: Empirical Verification of Master Theorem Case 1
# Compare T4(n) = 4*T4(n/2) + O(n) vs T3(n) = 3*T3(n/2) + O(n).
def simulate_leaves(n, branches):
    if n <= 1:
        return 1
    return sum(simulate_leaves(n // 2, branches) for _ in range(branches))


for size in (8, 16, 64):
    l4 = simulate_leaves(size, 4)
    l3 = simulate_leaves(size, 3)
    print(f"N={size:2d}: 4-way leaves={l4:4d} (N^2), 3-way leaves={l3:3d} (N^1.585)")
# N= 8: 4-way leaves=  64 (N^2), 3-way leaves= 27 (N^1.585)
# N=16: 4-way leaves= 256 (N^2), 3-way leaves= 81 (N^1.585)
# N=64: 4-way leaves=4096 (N^2), 3-way leaves=729 (N^1.585)

# Time Complexity: O(N^2) for 4-way vs O(N^1.585) for 3-way (Master Theorem Case 1).
# Space Complexity: O(log N) - stack depth is log2(N).
```

```javascript
// Approach: Empirical Verification of Master Theorem Case 1
function simulateLeaves(n, branches) {
    if (n <= 1) return 1;
    let total = 0;
    for (let i = 0; i < branches; i++) {
        total += simulateLeaves(Math.floor(n / 2), branches);
    }
    return total;
}

for (const size of [8, 16, 64]) {
    console.log(`N=${size}: 4-way=${simulateLeaves(size, 4)}, 3-way=${simulateLeaves(size, 3)}`);
}
// N=8: 4-way=64, 3-way=27
// N=16: 4-way=256, 3-way=81
// N=64: 4-way=4096, 3-way=729

// Time Complexity: O(N^(log2(branches))) by Master Theorem Case 1.
// Space Complexity: O(log N) - call stack height is log2(N).
```

> **Interactive animation:** `q-master-theorem-leaves`

2. Verify Master Theorem Case 2 (Tie) vs Case 3 (Root Wins) Empirically

```text
Measure exact total work done across all recursion levels for:
(a) Case 2 (Merge Sort): T(n) = 2*T(n/2) + n -> O(n log n)
(b) Case 3 (QuickSelect): T(n) = 1*T(n/2) + n -> O(n)
for N = 64.
Example: N = 64 -> Case 2 work = 448 (= 64 * 7), Case 3 work = 127 (< 2 * 64)
```

#### 1. Recurrence Work Counter (Case 2 vs Case 3)

Sums the exact `O(n)` local work done at every node, showing why Case 3 converges to `< 2N` while Case 2 grows by `log2(N) + 1`.

```python
# Approach: Empirical Master Theorem Case 2 vs Case 3 Work Counter
def work_case2(n):
    if n <= 1:
        return n
    return n + work_case2(n // 2) + work_case2(n // 2)


def work_case3(n):
    if n <= 1:
        return n
    return n + work_case3(n // 2)


for n in (16, 64, 256):
    print(f"N={n:3d}: Case2(n log n)={work_case2(n):4d}, Case3(2n)={work_case3(n):3d}")
# N= 16: Case2(n log n)=  80, Case3(2n)= 31
# N= 64: Case2(n log n)= 448, Case3(2n)=127
# N=256: Case2(n log n)=2304, Case3(2n)=511

# Time Complexity: O(N) to simulate both recurrences.
# Space Complexity: O(log N) - stack depth log2(N).
```

```javascript
// Approach: Empirical Master Theorem Case 2 vs Case 3 Work Counter
const workCase2 = (n) => (n <= 1 ? n : n + workCase2(n >> 1) + workCase2(n >> 1));
const workCase3 = (n) => (n <= 1 ? n : n + workCase3(n >> 1));

for (const n of [16, 64, 256]) {
    console.log(`N=${n}: Case2=${workCase2(n)}, Case3=${workCase3(n)}`);
}
// N=16: Case2=80, Case3=31
// N=64: Case2=448, Case3=127
// N=256: Case2=2304, Case3=511

// Time Complexity: O(N) - simulates both recurrences linearly.
// Space Complexity: O(log N) stack depth.
```

> **Interactive animation:** `q-master-case2-vs-case3`

3. Unequal Split Recurrence `T(n) = T(n/3) + T(2n/3) + n` (When Master Theorem Doesn't Apply)

```text
Simulate total work and longest branch depth for the unequal-split recurrence
T(n) = T(n // 3) + T(2 * n // 3) + n (common in unbalanced QuickSort).
Example: N = 81 -> total work scales as O(N log N) because every full level sums to <= N!
```

#### 1. Unequal-Split Recursion-Tree Simulator

Confirms Akra-Bazzi / Recursion-Tree intuition: since `1/3 + 2/3 == 1`, work per level stays `<= N` across `log_{3/2}(N)` depth → still `O(N log N)`!

```python
# Approach: Unequal-Split Recursion Tree Work & Depth Simulator
def unequal_split_stats(n):
    def sim(k):
        if k <= 1:
            return k, 1
        w1, d1 = sim(k // 3)
        w2, d2 = sim((2 * k) // 3)
        return k + w1 + w2, 1 + max(d1, d2)

    return sim(n)


for size in (27, 81, 243):
    work, depth = unequal_split_stats(size)
    print(f"N={size:3d}: total_work={work:4d}, max_depth={depth}")
# N= 27: total_work= 139, max_depth=8
# N= 81: total_work= 544, max_depth=10
# N=243: total_work=2026, max_depth=13

# Time Complexity: O(N log N) - work per level <= N across log_{3/2}(N) levels.
# Space Complexity: O(log N) - longest spine follows 2/3 factor.
```

```javascript
// Approach: Unequal-Split Recursion Tree Work & Depth Simulator
function unequalSplitStats(n) {
    function sim(k) {
        if (k <= 1) return [k, 1];
        const [w1, d1] = sim(Math.floor(k / 3));
        const [w2, d2] = sim(Math.floor((2 * k) / 3));
        return [k + w1 + w2, 1 + Math.max(d1, d2)];
    }
    return sim(n);
}

for (const size of [27, 81, 243]) {
    const [work, depth] = unequalSplitStats(size);
    console.log(`N=${size}: totalWork=${work}, maxDepth=${depth}`);
}
// N=27: totalWork=139, maxDepth=8
// N=81: totalWork=544, maxDepth=10
// N=243: totalWork=2026, maxDepth=13

// Time Complexity: O(N log N) - Akra-Bazzi intuition: fractions sum to 1.
// Space Complexity: O(log N) - longest spine depth.
```

> **Interactive animation:** `q-unequal-split-tree`

<a id="unit-6"></a>

## Unit 6 — From Recursion to Memoization & Dynamic Programming

Discover the exact moment an exponential recursion tree collapses into a polynomial DAG — and how to design minimal states, handle Knapsack/Interval/Game recurrences, and convert top-down memoization to bottom-up DP.

---

<a id="30-overlapping-subproblems-and-memoization"></a>

## 30. Overlapping Subproblems: Turning Trees into DAGs

### Theory

- **Trigger** `Same state visited repeatedly` <!-- great -->
- **Transformation** `Exponential Tree -> Polynomial DAG` <!-- great -->
- **Complexity** `(# Unique States) * (Work per State)` <!-- great -->

**Memoization** is literally *"recursion with a memory cache"*. Whenever a recursion tree calls the exact same pure function with the exact same arguments multiple times, caching the first return value turns a massive exponential tree into a compact **Directed Acyclic Graph (DAG)** of unique states!

1. **The Two Requirements for Memoization:**
   - **Overlapping Subproblems:** Multiple branches reach the identical state (e.g., `coin_change(rem=5)` reached via `1+1+3` and `2+3`).
   - **Pure Functional Style (No Hidden Path Dependency):** The return value of `f(state)` must depend **only** on `state`, never on mutable global variables or how you arrived at `state`!
2. **Instant Complexity Formula for Memoized Recursion:**
   - **`Time = (Total Number of Distinct States) × (Non-Recursive Work Inside One Call)`**
   - **`Space = (Total Distinct States in Memo Table) + (Max Recursion Stack Depth)`**
   - Example: if `dfs(i, rem)` has `0 <= i <= N` and `0 <= rem <= T`, and does `O(1)` work per call, total time is instantly **`O(N * T)`** instead of `O(2^N)`!
3. **Python & JavaScript Memo Idioms:**
   - In Python, decorate a pure inner function with `@functools.lru_cache(maxsize=None)` (or `@functools.cache` in Python 3.9+), or use a plain `memo = {}` dict keyed by a tuple `(i, rem)`.
   - In JavaScript, use a `Map` or plain object keyed by `` `${i},${rem}` `` (or a pre-allocated 2D array `dp[i][rem]` filled with `-1` / `undefined` for maximum speed).

#### Collapsing a Tree Into a DAG

```text
Pure Recursion Tree (exponential calls)      Memoized DAG (each state solved ONCE!)
            f(4)                                  f(4)
           /    \                                /  |
        f(3)    f(2) <--- duplicate!          f(3)  |
        /  \    /  \                          /  \  |
      f(2) f(1) f(1) f(0)                  f(2)   \ |
      /  \                                 /  \    \|
    f(1) f(0)                           f(1)  f(0)  (cached hit = O(1)!)
```

> **Analogy** 🎬
>
> **Picture it — Writing answers on a whiteboard the first time you solve them**
>
> If ten coworkers walk up to your desk asking *"What is 37 × 84?"*, pure recursion multiplies it from scratch ten times. Memoization writes `37 × 84 = 3108` on a sticky note the first time and points to the note in `O(1)` for the next nine people.

> **Interactive animation:** `rec-tree-to-dag-memo`

```python
# Coin Change (minimum coins to make amount): Tree O(C^A) -> Memo DAG O(A * C)
from functools import lru_cache

def min_coins(coins, amount):
    INF = float("inf")

    @lru_cache(maxsize=None)
    def dfs(rem):
        if rem == 0:
            return 0
        if rem < 0:
            return INF
        return 1 + min(dfs(rem - c) for c in coins)

    ans = dfs(amount)
    return -1 if ans == INF else ans


print(min_coins([1, 3, 4], 6))   # 2 (3 + 3, beating greedy 4 + 1 + 1!)
print(min_coins([2], 3))         # -1
```

```javascript
// Coin Change (minimum coins to make amount): Tree O(C^A) -> Memo DAG O(A * C)
function minCoins(coins, amount) {
    const memo = new Map();

    function dfs(rem) {
        if (rem === 0) return 0;
        if (rem < 0) return Infinity;
        if (memo.has(rem)) return memo.get(rem);
        let best = Infinity;
        for (const c of coins) best = Math.min(best, 1 + dfs(rem - c));
        memo.set(rem, best);
        return best;
    }

    const ans = dfs(amount);
    return ans === Infinity ? -1 : ans;
}

console.log(minCoins([1, 3, 4], 6));  // 2
console.log(minCoins([2], 3));        // -1
```

- **Strength — Turns exponential brute-force recursion into optimal DP in 3 lines.** Keeps the intuitive top-down mental model intact and computes only reachable states.
- **Weakness — Still uses call-stack space (`O(depth)`) and hash-table overhead.** For `N = 100,000` deep chains, convert to iterative bottom-up DP (Topic 34).

> **Key idea**
>
> **Do not try to jump straight to 2D DP tables!** Write the clean **Functional Recursion** first (Step 1), verify it on small examples, add a 3-line **Memo Cache** (Step 2), and only convert to Bottom-Up DP (Step 3) if stack depth or tight constant factors demand it.

### Questions

1. House Robber — Maximum Non-Adjacent Sum (Naive Tree vs Memoized DAG)

```text
Given an array nums representing money in houses along a street, you cannot rob two adjacent
houses. Return the maximum amount of money you can rob.
Example: nums = [2, 7, 9, 3, 1] -> 12 (2 + 9 + 1)
```

#### 1. Naive Pick / Skip Recursion

At house `i`, either rob `nums[i]` and jump to `i + 2`, or skip `nums[i]` and step to `i + 1`. Recomputes identical suffixes exponentially.

```python
# Approach: Pure Pick/Skip Functional Recursion
# Contract: rob_rec(i) returns max loot from houses[i:].
def rob_naive(nums):
    def dfs(i):
        if i >= len(nums):
            return 0
        return max(nums[i] + dfs(i + 2), dfs(i + 1))

    return dfs(0)


print(rob_naive([2, 7, 9, 3, 1]))  # 12
print(rob_naive([1, 2, 3, 1]))     # 4

# Time Complexity: O(2^N) - exponential duplicate suffix calls.
# Space Complexity: O(N) - call stack depth up to N.
```

```javascript
// Approach: Pure Pick/Skip Functional Recursion
function robNaive(nums) {
    function dfs(i) {
        if (i >= nums.length) return 0;
        return Math.max(nums[i] + dfs(i + 2), dfs(i + 1));
    }
    return dfs(0);
}

console.log(robNaive([2, 7, 9, 3, 1]));  // 12
console.log(robNaive([1, 2, 3, 1]));     // 4

// Time Complexity: O(2^N) - explores overlapping suffixes repeatedly.
// Space Complexity: O(N) - call stack depth N.
```

#### 2. Memoized Top-Down DAG

Caches `memo[i]` so each index `0..N-1` is solved at most once in `O(1)` work per state.

```python
# Approach: Top-Down Memoized Recursion
# Contract: dfs(i) returns max loot from nums[i:], cached by index i.
def rob_memo(nums):
    memo = {}

    def dfs(i):
        if i >= len(nums):
            return 0
        if i in memo:
            return memo[i]
        memo[i] = max(nums[i] + dfs(i + 2), dfs(i + 1))
        return memo[i]

    return dfs(0)


print(rob_memo([2, 7, 9, 3, 1]))  # 12
print(rob_memo([2, 1, 1, 2]))     # 4

# Time Complexity: O(N) - N unique states * O(1) work each.
# Space Complexity: O(N) - memo dict + call stack depth N.
```

```javascript
// Approach: Top-Down Memoized Recursion
function robMemo(nums) {
    const memo = new Array(nums.length).fill(-1);
    function dfs(i) {
        if (i >= nums.length) return 0;
        if (memo[i] !== -1) return memo[i];
        memo[i] = Math.max(nums[i] + dfs(i + 2), dfs(i + 1));
        return memo[i];
    }
    return dfs(0);
}

console.log(robMemo([2, 7, 9, 3, 1]));  // 12
console.log(robMemo([2, 1, 1, 2]));     // 4

// Time Complexity: O(N) - each index evaluated once.
// Space Complexity: O(N) - memo array + recursion stack.
```

> **Interactive animation:** `q-house-robber-memo`

2. Coin Change — Minimum Coins to Make Amount (Memoized DAG `O(A * C)`)

```text
Given coin denominations coins[] and a target amount, return the fewest coins needed to make
amount, or -1 if impossible. Notice greedy fails on coins=[1, 3, 4], amount=6!
Example: coins = [1, 3, 4], amount = 6 -> 2 (3 + 3)
```

#### 1. Top-Down Memoized `dfs(rem)`

Caches every remaining amount `0..amount` so the exponential tree collapses into `A` states × `C` transitions.

```python
# Approach: Memoized Top-Down Coin Change
def coin_change_memo(coins, amount):
    INF = float("inf")
    memo = {}

    def dfs(rem):
        if rem == 0:
            return 0
        if rem < 0:
            return INF
        if rem not in memo:
            memo[rem] = 1 + min(dfs(rem - c) for c in coins)
        return memo[rem]

    ans = dfs(amount)
    return -1 if ans == INF else ans


print(coin_change_memo([1, 3, 4], 6))  # 2
print(coin_change_memo([2], 3))        # -1

# Time Complexity: O(A * C) - A unique states, C coin transitions each.
# Space Complexity: O(A) - memo dictionary + recursion depth up to A.
```

```javascript
// Approach: Memoized Top-Down Coin Change
function coinChangeMemo(coins, amount) {
    const memo = new Map();
    function dfs(rem) {
        if (rem === 0) return 0;
        if (rem < 0) return Infinity;
        if (memo.has(rem)) return memo.get(rem);
        let best = Infinity;
        for (const c of coins) best = Math.min(best, 1 + dfs(rem - c));
        memo.set(rem, best);
        return best;
    }
    const ans = dfs(amount);
    return ans === Infinity ? -1 : ans;
}

console.log(coinChangeMemo([1, 3, 4], 6));  // 2
console.log(coinChangeMemo([2], 3));        // -1

// Time Complexity: O(A * C) - A unique amount states with C coin transitions each.
// Space Complexity: O(A) - cache + call stack.
```

> **Interactive animation:** `q-coin-change-memo`

3. Unique Paths in a Grid With Obstacles (2D `(r, c)` Memoization)

```text
Given an m x n grid where 0 = open and 1 = obstacle, count unique Right/Down paths from
(0, 0) to (m - 1, n - 1).
Example: [[0,0,0],[0,1,0],[0,0,0]] -> 2
```

#### 1. 2D Coordinate Memoization `dfs(r, c)`

Returns `0` immediately on obstacles or out-of-bounds and caches `(r, c)` so every grid cell is computed at most once.

```python
# Approach: 2D Grid Memoization With Obstacle Guards
def unique_paths_obstacles(grid):
    m, n = len(grid), len(grid[0])
    memo = {}

    def dfs(r, c):
        if r >= m or c >= n or grid[r][c] == 1:
            return 0
        if r == m - 1 and c == n - 1:
            return 1
        if (r, c) not in memo:
            memo[(r, c)] = dfs(r + 1, c) + dfs(r, c + 1)
        return memo[(r, c)]

    return dfs(0, 0)


print(unique_paths_obstacles([[0, 0, 0], [0, 1, 0], [0, 0, 0]]))  # 2

# Time Complexity: O(M * N) - at most M * N coordinate states.
# Space Complexity: O(M * N) - memo table + O(M + N) stack depth.
```

```javascript
// Approach: 2D Grid Memoization With Obstacle Guards
function uniquePathsObstacles(grid) {
    const m = grid.length, n = grid[0].length;
    const memo = Array.from({ length: m }, () => new Array(n).fill(-1));
    function dfs(r, c) {
        if (r >= m || c >= n || grid[r][c] === 1) return 0;
        if (r === m - 1 && c === n - 1) return 1;
        if (memo[r][c] === -1) memo[r][c] = dfs(r + 1, c) + dfs(r, c + 1);
        return memo[r][c];
    }
    return dfs(0, 0);
}

console.log(uniquePathsObstacles([[0, 0, 0], [0, 1, 0], [0, 0, 0]]));  // 2

// Time Complexity: O(M * N) - at most M * N memoized coordinate states.
// Space Complexity: O(M * N) - memo table for M * N states plus O(M + N) recursion depth.
```

> **Interactive animation:** `q-grid-obstacles-memo`

---

<a id="31-designing-minimal-recursive-state"></a>

## 31. Designing Minimal Recursive State

### Theory

- **Rule** `Fewer parameters = faster DP` <!-- great -->
- **Eliminate** `Derived / redundant arguments` <!-- great -->
- **Compress** `Sets of <= 20 items -> bitmask int` <!-- good -->

The difference between a **Time Limit Exceeded** memoized solution and an **instant `O(N^2)` solution** almost always comes down to **State Design**: shrinking your function's parameter tuple to the *smallest* set of independent variables that uniquely determines the future!

1. **Delete Derived Parameters:** If parameter `B` can be computed mathematically from parameter `A` (for example, in two-person game or split problems where `j = total_steps - i`, or `remaining_sum = total - taken_sum`), **never pass both**! Removing one redundant `O(N)` parameter shrinks your state table by an entire factor of `N`!
2. **Delete Path History (Convert Accumulator to Return Value):** Passing `cur_sum` into `dfs(i, cur_sum)` when you only care about *maximum sum from `i` onward* explodes `O(N)` states into `O(N * Sum)` states! Keep only what constrains *future* valid decisions (like `remaining_budget` or `prev_index`).
3. **Bitmask State Compression (When `N <= 20`):** When a function needs to remember *"which subset of elements has been visited so far"* (like Traveling Salesperson or Can I Win), passing a Python `list` is unhashable and slow. Pack the boolean array into a **single integer bitmask** (`mask | (1 << j)` to mark `j`, `(mask >> j) & 1` to test `j`) — `O(1)` hashable integer key!

#### Shrinking a Bloated 3D State to 2D

```text
Problem: Given two strings s1, s2, find Longest Common Subsequence length.
BLOATED: dfs(i, j, matched_so_far) -> O(M * N * min(M,N)) states! (matched_so_far is history!)
MINIMAL: dfs(i, j) -> returns LCS length of s1[i:] and s2[j:] -> ONLY O(M * N) states!
```

> **Analogy** 🎬
>
> **Picture it — Packing a carry-on bag**
>
> Every extra parameter you put in `dfs(...)` multiplies the size of your memo table (`N` → `N^2` → `N^3`). Ask of every single argument: *"If two paths arrive here with different values of this argument, could their **future** optimal answers differ?"* If NO, throw that argument out!

> **Interactive animation:** `rec-state-compression`

```python
# Bitmask state compression: minimum cost to assign N workers to N tasks (N <= 15)
from functools import lru_cache

def min_assignment_cost(cost):
    n = len(cost)

    # Worker index is DERIVED from popcount(mask)! No need for dfs(worker, mask)!
    @lru_cache(maxsize=None)
    def dfs(mask):
        worker = mask.bit_count()
        if worker == n:
            return 0
        best = float("inf")
        for task in range(n):
            if not (mask & (1 << task)):
                best = min(best, cost[worker][task] + dfs(mask | (1 << task)))
        return best

    return dfs(0)


matrix = [
    [9, 2, 7],
    [6, 4, 3],
    [5, 8, 1],
]
print("Min cost:", min_assignment_cost(matrix))  # Min cost: 9 (worker0->task1=2, worker1->task0=6, worker2->task2=1)
```

```javascript
// Bitmask state compression: minimum cost to assign N workers to N tasks (N <= 15)
function minAssignmentCost(cost) {
    const n = cost.length;
    const memo = new Map();

    const popcount = (x) => {
        let cnt = 0;
        while (x) { x &= x - 1; cnt++; }
        return cnt;
    };

    // Worker index is DERIVED from popcount(mask)! No need for dfs(worker, mask)!
    function dfs(mask) {
        const worker = popcount(mask);
        if (worker === n) return 0;
        if (memo.has(mask)) return memo.get(mask);
        let best = Infinity;
        for (let task = 0; task < n; task++) {
            if ((mask & (1 << task)) === 0) {
                best = Math.min(best, cost[worker][task] + dfs(mask | (1 << task)));
            }
        }
        memo.set(mask, best);
        return best;
    }

    return dfs(0);
}

const matrix = [
    [9, 2, 7],
    [6, 4, 3],
    [5, 8, 1],
];
console.log("Min cost:", minAssignmentCost(matrix));  // Min cost: 9
```

- **Strength — Deriving `worker = mask.bit_count()` removes an entire `O(N)` dimension from the cache (`N * 2^N` → `2^N`).**
- **Weakness — Bitmask states only scale to `N <= 20–22` (`2^20 ≈ 10^6`).** Always check the input constraint `N` before reaching for bitmasks.

> **Tip**
>
> **The Markov Test for State Design:** A state tuple `S` is sufficient **if and only if** knowing `S` makes the past completely irrelevant to choosing the optimal future.

### Questions

1. Longest Common Subsequence (LCS) — Minimal 2-Index State

```text
Given two strings text1 and text2, return the length of their longest common subsequence.
Example: text1 = "abcde", text2 = "ace" -> 3 ("ace")
```

#### 1. Minimal Two-Pointer Functional State `dfs(i, j)`

State `(i, j)` represents the suffixes `text1[i:]` and `text2[j:]` — zero accumulated string or count passed down!

```python
# Approach: Minimal 2-Index Memoized Recursion
# Contract: dfs(i, j) returns LCS length of text1[i:] and text2[j:].
def lcs_length(text1, text2):
    memo = {}

    def dfs(i, j):
        if i == len(text1) or j == len(text2):
            return 0
        if (i, j) in memo:
            return memo[(i, j)]
        if text1[i] == text2[j]:
            ans = 1 + dfs(i + 1, j + 1)
        else:
            ans = max(dfs(i + 1, j), dfs(i, j + 1))
        memo[(i, j)] = ans
        return ans

    return dfs(0, 0)


print(lcs_length("abcde", "ace"))  # 3
print(lcs_length("abc", "def"))    # 0

# Time Complexity: O(M * N) - at most M * N distinct (i, j) pairs, O(1) work each.
# Space Complexity: O(M * N) - memo table + O(M + N) recursion depth.
```

```javascript
// Approach: Minimal 2-Index Memoized Recursion
function lcsLength(text1, text2) {
    const m = text1.length, n = text2.length;
    const memo = Array.from({ length: m }, () => new Array(n).fill(-1));
    function dfs(i, j) {
        if (i === m || j === n) return 0;
        if (memo[i][j] !== -1) return memo[i][j];
        if (text1[i] === text2[j]) {
            memo[i][j] = 1 + dfs(i + 1, j + 1);
        } else {
            memo[i][j] = Math.max(dfs(i + 1, j), dfs(i, j + 1));
        }
        return memo[i][j];
    }
    return dfs(0, 0);
}

console.log(lcsLength("abcde", "ace"));  // 3
console.log(lcsLength("abc", "def"));    // 0

// Time Complexity: O(M * N) - M * N unique states, O(1) transition.
// Space Complexity: O(M * N) - 2D memo table + O(M + N) call stack.
```

> **Interactive animation:** `q-lcs-state-grid`

2. Minimum Cost Worker-Task Assignment (Bitmask Compression Deriving `worker`)

```text
Given an N x N cost matrix where cost[w][t] is the cost for worker w to do task t,
assign each worker a unique task to minimize total cost.
Notice: worker = popcount(mask) is DERIVED, eliminating an entire O(N) state dimension!
Example: [[9,2,7],[6,4,3],[5,8,1]] -> 9
```

#### 1. Compressed Single-Integer Bitmask State `dfs(mask)`

Packs the entire `used_tasks` boolean array into one integer `mask` and derives `worker` from set-bit count (`bit_count()`).

```python
# Approach: Single-Integer Bitmask DP (Eliminates Redundant worker Parameter)
def min_worker_task_cost(cost):
    n = len(cost)
    memo = {}

    def dfs(mask):
        worker = mask.bit_count()
        if worker == n:
            return 0
        if mask not in memo:
            best = float("inf")
            for task in range(n):
                if not (mask & (1 << task)):
                    best = min(best, cost[worker][task] + dfs(mask | (1 << task)))
            memo[mask] = best
        return memo[mask]

    return dfs(0)


print(min_worker_task_cost([[9, 2, 7], [6, 4, 3], [5, 8, 1]]))  # 9

# Time Complexity: O(N * 2^N) - 2^N masks * N candidate tasks.
# Space Complexity: O(2^N) - single-dimension memo dict + O(N) stack.
```

```javascript
// Approach: Single-Integer Bitmask DP (Eliminates Redundant worker Parameter)
function minWorkerTaskCost(cost) {
    const n = cost.length;
    const memo = new Map();
    const popcount = (x) => { let c = 0; while (x) { x &= x - 1; c++; } return c; };

    function dfs(mask) {
        const worker = popcount(mask);
        if (worker === n) return 0;
        if (memo.has(mask)) return memo.get(mask);
        let best = Infinity;
        for (let task = 0; task < n; task++) {
            if ((mask & (1 << task)) === 0) {
                best = Math.min(best, cost[worker][task] + dfs(mask | (1 << task)));
            }
        }
        memo.set(mask, best);
        return best;
    }

    return dfs(0);
}

console.log(minWorkerTaskCost([[9, 2, 7], [6, 4, 3], [5, 8, 1]]));  // 9

// Time Complexity: O(N * 2^N) - 2^N bitmask states with N candidate transitions each.
// Space Complexity: O(2^N) - single-dimension memo cache plus O(N) call stack.
```

> **Interactive animation:** `q-bitmask-assign-state`

3. Target Sum With `+` and `-` Signs (Dropping Path Expression to `(i, cur_sum)`)

```text
Given an integer array nums and a target, count ways to assign '+' or '-' before every
number so the expression evaluates to target.
Example: nums = [1, 1, 1, 1, 1], target = 3 -> 5
```

#### 1. Minimal 2-Parameter State `(i, cur_sum)`

We do NOT care *which* signs produced `cur_sum` before index `i` — only `(i, cur_sum)` determines future valid completions!

```python
# Approach: Minimal State (i, cur_sum) Memoization
def count_target_sum_ways(nums, target):
    memo = {}

    def dfs(i, cur_sum):
        if i == len(nums):
            return 1 if cur_sum == target else 0
        if (i, cur_sum) not in memo:
            memo[(i, cur_sum)] = dfs(i + 1, cur_sum + nums[i]) + dfs(i + 1, cur_sum - nums[i])
        return memo[(i, cur_sum)]

    return dfs(0, 0)


print(count_target_sum_ways([1, 1, 1, 1, 1], 3))  # 5
print(count_target_sum_ways([1], 1))              # 1

# Time Complexity: O(N * S) where S = 2 * sum(nums) + 1 possible sums.
# Space Complexity: O(N * S) - memo cache + O(N) call stack.
```

```javascript
// Approach: Minimal State (i, curSum) Memoization
function countTargetSumWays(nums, target) {
    const memo = new Map();
    function dfs(i, curSum) {
        if (i === nums.length) return curSum === target ? 1 : 0;
        const key = `${i},${curSum}`;
        if (memo.has(key)) return memo.get(key);
        const ways = dfs(i + 1, curSum + nums[i]) + dfs(i + 1, curSum - nums[i]);
        memo.set(key, ways);
        return ways;
    }
    return dfs(0, 0);
}

console.log(countTargetSumWays([1, 1, 1, 1, 1], 3));  // 5
console.log(countTargetSumWays([1], 1));              // 1

// Time Complexity: O(N * S) where S is range of achievable sums.
// Space Complexity: O(N * S) - memo cache for (i, sum) states plus O(N) call stack.
```

> **Interactive animation:** `q-target-sum-minimal`

---

<a id="32-partition-interval-and-knapsack-recursion"></a>

## 32. Knapsack, Interval & Partition Recursion

### Theory

- **0/1 Knapsack** `dfs(i, cap): take vs skip` <!-- great -->
- **Interval DP** `dfs(l, r): try every split k` <!-- great -->
- **Partition** `Target = total // 2` <!-- good -->

Three classic recursive patterns dominate medium-to-hard optimization problems. Each has an unmistakable **signature shape** you can recognize in 10 seconds:

1. **0/1 Knapsack & Subset Sum (`dfs(i, rem_cap)`):** Given items with weight/value (or numbers) and a capacity/target, decide at index `i` to **skip** (`dfs(i + 1, cap)`) or **take** (`val[i] + dfs(i + 1, cap - wt[i])` when `wt[i] <= cap`). *Partition Equal Subset Sum* is simply Subset Sum with `target = sum(nums) // 2`!
2. **Unbounded Knapsack (`dfs(i, rem_cap)`):** Identical to 0/1 Knapsack except the **take** branch stays at index `i` (`val[i] + dfs(i, cap - wt[i])`) so item `i` can be chosen again.
3. **Interval / Split-Point Recursion (`dfs(l, r)`):** When a problem merges adjacent items, parenthesizes matrices, or bursts balloons across a contiguous range `[l..r]`, try **every split point `k` between `l` and `r`**, recursively solve left `[l..k]` and right `[k+1..r]`, and pay the merge cost!
   - State count: `O(N^2)` pairs `(l, r)`.
   - Loop inside each frame: `O(N)` choices of `k`.
   - Total memoized complexity: **`O(N^3)` time, `O(N^2)` space**.

#### Comparing Knapsack vs Interval Recursion Shapes

```text
1. Knapsack (index + budget)                2. Interval Split (subrange [l..r])
   dfs(i, cap):                                dfs(l, r):
     skip = dfs(i + 1, cap)                      for k in range(l, r):
     take = val[i] + dfs(i + 1, cap - wt[i])       cost = dfs(l, k) + dfs(k + 1, r) + merge_cost(l, k, r)
     return max(skip, take)                      return min(cost)
```

> **Analogy** 🎬
>
> **Picture it — Packing a backpack vs cutting a wooden plank**
>
> **Knapsack** walks down a shelf of items deciding *in or out* with a shrinking weight budget (`dfs(i, cap)`). **Interval Recursion** holds a wooden plank spanning `[l..r]` and tries making the **last** (or first) saw cut at every notch `k` (`dfs(l, k)` + `dfs(k+1, r)`).

> **Interactive animation:** `rec-knapsack-interval`

```python
# Interval Recursion: Matrix Chain Multiplication minimum scalar multiplications
from functools import lru_cache

def matrix_chain_min(dims):
    # Matrix i has dimensions dims[i] x dims[i + 1], for i in 0..n-1
    n = len(dims) - 1

    @lru_cache(maxsize=None)
    def dfs(l, r):
        if l == r:
            return 0  # Single matrix requires 0 multiplications
        best = float("inf")
        for k in range(l, r):
            cost = dfs(l, k) + dfs(k + 1, r) + dims[l] * dims[k + 1] * dims[r + 1]
            if cost < best:
                best = cost
        return best

    return dfs(0, n - 1)


# Matrices: (10x30), (30x5), (5x60) -> optimal ((A*B)*C) = 10*30*5 + 10*5*60 = 4500
print("Min multiplications:", matrix_chain_min([10, 30, 5, 60]))  # Min multiplications: 4500
```

```javascript
// Interval Recursion: Matrix Chain Multiplication minimum scalar multiplications
function matrixChainMin(dims) {
    const n = dims.length - 1;
    const memo = Array.from({ length: n }, () => new Array(n).fill(-1));

    function dfs(l, r) {
        if (l === r) return 0;  // Single matrix requires 0 multiplications
        if (memo[l][r] !== -1) return memo[l][r];
        let best = Infinity;
        for (let k = l; k < r; k++) {
            const cost = dfs(l, k) + dfs(k + 1, r) + dims[l] * dims[k + 1] * dims[r + 1];
            if (cost < best) best = cost;
        }
        memo[l][r] = best;
        return best;
    }

    return dfs(0, n - 1);
}

console.log("Min multiplications:", matrixChainMin([10, 30, 5, 60]));  // Min multiplications: 4500
```

- **Strength — Recognizable templates.** Once you see `[l..r]` merging or `(i, budget)` selection, the state and recurrence write themselves.
- **Weakness — Forgetting the base case for empty/single intervals (`l >= r`).** Always test `n = 1` and `n = 2` on paper first.

> **Tip**
>
> In **Burst Balloons**, popping balloon `k` *first* makes left and right neighbors suddenly become adjacent, breaking subproblem independence. Flip the perspective: pick which balloon `k` is popped **LAST** inside `(l, r)` — then its neighbors are guaranteed to be the fixed boundaries `l` and `r`, making `(l, k)` and `(k, r)` 100% independent!

### Questions

1. 0/1 Knapsack — Maximum Value Within Weight Capacity

```text
Given weights[], values[], and maximum capacity W, choose a subset of items (each at most once)
to maximize total value without exceeding W.
Example: weights = [1, 3, 4, 5], values = [1, 4, 5, 7], W = 7 -> 9 (items of wt 3 & 4: 4 + 5)
```

#### 1. Top-Down Memoized Pick / Skip `dfs(i, cap)`

At item `i`, evaluates skipping (`dfs(i + 1, cap)`) vs taking (`values[i] + dfs(i + 1, cap - weights[i])`) and caches `(i, cap)`.

```python
# Approach: Memoized 0/1 Knapsack Recursion
# Contract: dfs(i, cap) returns max value from items[i:] fitting inside capacity cap.
def knapsack_01(weights, values, capacity):
    memo = {}

    def dfs(i, cap):
        if i == len(weights) or cap == 0:
            return 0
        if (i, cap) in memo:
            return memo[(i, cap)]
        best = dfs(i + 1, cap)  # Option 1: skip item i
        if weights[i] <= cap:
            best = max(best, values[i] + dfs(i + 1, cap - weights[i]))  # Option 2: take item i
        memo[(i, cap)] = best
        return best

    return dfs(0, capacity)


print(knapsack_01([1, 3, 4, 5], [1, 4, 5, 7], 7))  # 9

# Time Complexity: O(N * W) - at most N * W distinct (i, cap) states, O(1) each.
# Space Complexity: O(N * W) - memo table + O(N) call stack.
```

```javascript
// Approach: Memoized 0/1 Knapsack Recursion
function knapsack01(weights, values, capacity) {
    const memo = Array.from({ length: weights.length }, () => new Array(capacity + 1).fill(-1));
    function dfs(i, cap) {
        if (i === weights.length || cap === 0) return 0;
        if (memo[i][cap] !== -1) return memo[i][cap];
        let best = dfs(i + 1, cap);
        if (weights[i] <= cap) {
            best = Math.max(best, values[i] + dfs(i + 1, cap - weights[i]));
        }
        memo[i][cap] = best;
        return best;
    }
    return dfs(0, capacity);
}

console.log(knapsack01([1, 3, 4, 5], [1, 4, 5, 7], 7));  // 9

// Time Complexity: O(N * W) - N * W distinct states.
// Space Complexity: O(N * W) - memo table + O(N) stack depth.
```

> **Interactive animation:** `q-knapsack-01`

2. Partition Equal Subset Sum (Reduction to Subset-Sum `target = total // 2`)

```text
Given a non-empty array of positive integers nums, return True if it can be partitioned
into two subsets with equal sum, else False.
Example: [1, 5, 11, 5] -> True ([1, 5, 5] and [11]); [1, 2, 3, 5] -> False
```

#### 1. Memoized Subset-Sum `dfs(i, rem)`

If `sum(nums)` is odd, returns `False` immediately; otherwise runs standard 0/1 Pick-Skip memoization for `target = total // 2`.

```python
# Approach: Partition Reduction -> Memoized 0/1 Subset Sum
def can_partition(nums):
    total = sum(nums)
    if total % 2 != 0:
        return False
    target = total // 2
    memo = {}

    def dfs(i, rem):
        if rem == 0:
            return True
        if i == len(nums) or rem < 0:
            return False
        if (i, rem) not in memo:
            memo[(i, rem)] = dfs(i + 1, rem - nums[i]) or dfs(i + 1, rem)
        return memo[(i, rem)]

    return dfs(0, target)


print(can_partition([1, 5, 11, 5]))  # True
print(can_partition([1, 2, 3, 5]))   # False

# Time Complexity: O(N * total / 2) - memoized (i, rem) states.
# Space Complexity: O(N * total / 2) - memo dictionary + O(N) stack.
```

```javascript
// Approach: Partition Reduction -> Memoized 0/1 Subset Sum
function canPartition(nums) {
    const total = nums.reduce((a, b) => a + b, 0);
    if (total % 2 !== 0) return false;
    const memo = new Map();
    function dfs(i, rem) {
        if (rem === 0) return true;
        if (i === nums.length || rem < 0) return false;
        const key = `${i},${rem}`;
        if (!memo.has(key)) {
            memo.set(key, dfs(i + 1, rem - nums[i]) || dfs(i + 1, rem));
        }
        return memo.get(key);
    }
    return dfs(0, total / 2);
}

console.log(canPartition([1, 5, 11, 5]));  // true
console.log(canPartition([1, 2, 3, 5]));   // false

// Time Complexity: O(N * S) - N items times S achievable sum states.
// Space Complexity: O(N * S) - memo cache for (i, sum) states plus O(N) call stack.
```

> **Interactive animation:** `q-partition-equal-sum`

3. Coin Change II — Count Unique Combinations (Unbounded Knapsack Staying at `i`)

```text
Given coin denominations coins[] (unlimited supply of each) and a target amount, return the
number of DISTINCT combinations (order does NOT matter) that make up amount.
Example: coins = [1, 2, 5], amount = 5 -> 4 (5, 2+2+1, 2+1+1+1, 1+1+1+1+1)
```

#### 1. Unbounded Knapsack `dfs(i, rem)` (`take` stays at `i`!)

Passing `i` (not `0`) prevents duplicate orderings like `1+2` vs `2+1`, while the **take** branch stays at `i` (`dfs(i, rem - coins[i])`) for unlimited reuse!

```python
# Approach: Unbounded Knapsack Memoized Recursion
def change_combinations(amount, coins):
    memo = {}

    def dfs(i, rem):
        if rem == 0:
            return 1
        if i == len(coins) or rem < 0:
            return 0
        if (i, rem) not in memo:
            take = dfs(i, rem - coins[i])      # Stay at i (unlimited reuse)
            skip = dfs(i + 1, rem)             # Move past coin i forever
            memo[(i, rem)] = take + skip
        return memo[(i, rem)]

    return dfs(0, amount)


print(change_combinations(5, [1, 2, 5]))  # 4
print(change_combinations(3, [2]))        # 0

# Time Complexity: O(N * A) - N coins * A remaining amounts.
# Space Complexity: O(N * A) - memo table + O(N + A) call stack.
```

```javascript
// Approach: Unbounded Knapsack Memoized Recursion
function changeCombinations(amount, coins) {
    const memo = Array.from({ length: coins.length }, () => new Array(amount + 1).fill(-1));
    function dfs(i, rem) {
        if (rem === 0) return 1;
        if (i === coins.length || rem < 0) return 0;
        if (memo[i][rem] === -1) {
            memo[i][rem] = dfs(i, rem - coins[i]) + dfs(i + 1, rem);
        }
        return memo[i][rem];
    }
    return dfs(0, amount);
}

console.log(changeCombinations(5, [1, 2, 5]));  // 4
console.log(changeCombinations(3, [2]));        // 0

// Time Complexity: O(N * A) - N coins times A remaining amount states.
// Space Complexity: O(N * A) - memo table for (i, rem) states plus O(N + A) call stack.
```

> **Interactive animation:** `q-coin-change-ii-unbounded`

4. Burst Balloons — Interval Split Choosing Which Balloon Pops LAST

```text
Given n balloons with numbers nums[], bursting balloon k yields nums[left] * nums[k] * nums[right]
coins (out-of-bounds boundaries act as 1). Return the maximum coins obtainable.
Example: nums = [3, 1, 5, 8] -> 167 (burst 1 -> 5 -> 3 -> 8)
```

#### 1. Reverse-Perspective Interval Split `dfs(l, r)`

Pad `arr = [1] + nums + [1]`. Picking which balloon `k` bursts **LAST** inside open interval `(l, r)` guarantees its neighbors are fixed as `arr[l]` and `arr[r]`, keeping `(l, k)` and `(k, r)` completely independent!

```python
# Approach: Interval DP (Pick LAST Balloon k Inside Open Interval (l, r))
def max_burst_coins(nums):
    arr = [1] + nums + [1]
    memo = {}

    def dfs(l, r):
        if r - l <= 1:
            return 0  # No balloons strictly between l and r
        if (l, r) not in memo:
            best = 0
            for k in range(l + 1, r):
                coins = arr[l] * arr[k] * arr[r] + dfs(l, k) + dfs(k, r)
                if coins > best:
                    best = coins
            memo[(l, r)] = best
        return memo[(l, r)]

    return dfs(0, len(arr) - 1)


print(max_burst_coins([3, 1, 5, 8]))  # 167
print(max_burst_coins([1, 5]))        # 10

# Time Complexity: O(N^3) - O(N^2) intervals * O(N) choices of last balloon k.
# Space Complexity: O(N^2) - memo table of interval pairs (l, r).
```

```javascript
// Approach: Interval DP (Pick LAST Balloon k Inside Open Interval (l, r))
function maxBurstCoins(nums) {
    const arr = [1, ...nums, 1];
    const n = arr.length;
    const memo = Array.from({ length: n }, () => new Array(n).fill(-1));

    function dfs(l, r) {
        if (r - l <= 1) return 0;
        if (memo[l][r] !== -1) return memo[l][r];
        let best = 0;
        for (let k = l + 1; k < r; k++) {
            best = Math.max(best, arr[l] * arr[k] * arr[r] + dfs(l, k) + dfs(k, r));
        }
        memo[l][r] = best;
        return best;
    }

    return dfs(0, n - 1);
}

console.log(maxBurstCoins([3, 1, 5, 8]));  // 167
console.log(maxBurstCoins([1, 5]));        // 10

// Time Complexity: O(N^3) - O(N^2) intervals times O(N) choices of last balloon k.
// Space Complexity: O(N^2) - memo table for interval pairs (l, r) plus O(N) call stack.
```

> **Interactive animation:** `q-burst-balloons-interval`

---

<a id="33-game-theory-and-minimax-recursion"></a>

## 33. Game Theory Recursion: Minimax & Alpha-Beta Pruning

### Theory

- **Win/Lose Rule** `I win iff ANY move makes opponent lose` <!-- great -->
- **Zero-Sum Score** `score(state) = max(gain - score(next))` <!-- great -->
- **Pruning** `Alpha-Beta skips dominated branches` <!-- good -->

Two-player, perfect-information, turn-based games (Tic-Tac-Toe, Nim, Stone Game, Chess) are solved by **adversarial recursion**: you assume your opponent plays **optimally** to hurt you on the very next turn!

1. **Boolean Win/Lose Formulation (Negamax Logic):** Define `can_win(state)` as *"can the **current player to move** force a win from `state`?"*
   - **Winning move rule:** `can_win(state) = True` if **there exists AT LEAST ONE legal move `next_state` where `not can_win(next_state)`**!
   - If *every* legal move hands the opponent a winning position, then `can_win(state) = False`.
2. **Score-Difference Formulation (Zero-Sum Negamax):** Instead of tracking two separate scores `(p1, p2)` and a `turn` boolean, define **`diff(state)` = (current player's score − opponent's score) from `state` onward**! When the current player takes `points`, it becomes the opponent's turn, so the opponent's relative advantage flips sign:
   - **`diff(state) = max over moves (points_taken - diff(next_state))`**!
   - Eliminating the `turn` parameter cuts the state space in **half** and unifies `max` and `min` into one clean negation!
3. **Alpha-Beta Pruning:** In classic Minimax (`max` player vs `min` player), pass `(alpha, beta)` bounds — the best score `max` is already guaranteed (`alpha`) and the best score `min` is already guaranteed (`beta`). The moment **`alpha >= beta`**, the opponent would never allow play to reach this branch, so **prune the rest of the sibling moves immediately**! In ideal move ordering, Alpha-Beta reduces `O(b^d)` search to **`O(b^(d/2))`** (doubling searchable game depth!).

#### Why Negating Score Difference Simplifies Game Recursion

```text
Array of stones: [1, 5, 2] — players take from either end, maximize score.
diff(0, 2) = max(
    1 - diff(1, 2),   # take left (1), opponent plays optimally on [5, 2] -> gets 5 - 2 = 3 -> 1 - 3 = -2
    2 - diff(0, 1),   # take right (2), opponent plays optimally on [1, 5] -> gets 5 - 1 = 4 -> 2 - 4 = -2
) = -2  ==> Player 1 loses by 2 even with optimal play!
```

> **Analogy** 🎬
>
> **Picture it — Looking two moves ahead in chess**
>
> You don't pick a move hoping your opponent makes a blunder. You ask *"If I play Move A, what is the single nastiest reply my opponent has?"* And with **Alpha-Beta pruning**, the instant you spot one refutation to Move B that is already worse than Move A's guaranteed outcome, you stop analyzing Move B completely!

> **Interactive animation:** `rec-minimax-alphabeta`

```python
# Predict the Winner (zero-sum Negamax + memoization on [l..r])
from functools import lru_cache

def can_first_player_win(nums):
    @lru_cache(maxsize=None)
    def diff(l, r):
        if l == r:
            return nums[l]
        take_left = nums[l] - diff(l + 1, r)
        take_right = nums[r] - diff(l, r - 1)
        return max(take_left, take_right)

    return diff(0, len(nums) - 1) >= 0


print(can_first_player_win([1, 5, 2]))        # False (best diff = -2)
print(can_first_player_win([1, 5, 233, 7]))   # True  (best diff = +222)
```

```javascript
// Predict the Winner (zero-sum Negamax + memoization on [l..r])
function canFirstPlayerWin(nums) {
    const n = nums.length;
    const memo = Array.from({ length: n }, () => new Array(n).fill(null));

    function diff(l, r) {
        if (l === r) return nums[l];
        if (memo[l][r] !== null) return memo[l][r];
        const takeLeft = nums[l] - diff(l + 1, r);
        const takeRight = nums[r] - diff(l, r - 1);
        memo[l][r] = Math.max(takeLeft, takeRight);
        return memo[l][r];
    }

    return diff(0, n - 1) >= 0;
}

console.log(canFirstPlayerWin([1, 5, 2]));        // false
console.log(canFirstPlayerWin([1, 5, 233, 7]));   // true
```

- **Strength — Negamax collapses alternating `max`/`min` functions into a single recursive formula.** Alpha-Beta pruning returns the **exact same answer** as full Minimax while skipping massive subtrees.
- **Weakness — Game trees without memoization or pruning grow exponentially (`b^d`).** Real game engines combine Alpha-Beta with move ordering, iterative deepening, and transposition tables (memo caches).

> **Key idea**
>
> **Always write game recursion from the perspective of "the player whose turn it is right now."** That single shift removes the `is_player_one` boolean flag completely.

### Questions

1. Minimax vs Alpha-Beta Pruning on a Game Tree

```text
Given a complete binary game tree whose leaf scores are [3, 5, 6, 9, 1, 2, 0, -1]
(root is MAX player, next level MIN, next level MAX), compute the optimal root value
and compare how many leaf nodes plain Minimax vs Alpha-Beta Pruning visits.
Example: optimal value = 5 (Minimax visits 8 leaves; Alpha-Beta prunes branches!)
```

#### 1. Plain Minimax Recursion

Explores every single leaf unconditionally (`8` leaves), alternating `max` and `min` at each depth.

```python
# Approach: Plain Minimax Game Tree Search
# Contract: minimax(idx, depth, is_max) returns optimal score for subtree at idx.
def minimax_eval(leaves):
    visited = 0

    def dfs(l, r, is_max):
        nonlocal visited
        if l == r:
            visited += 1
            return leaves[l]
        mid = (l + r) // 2
        left = dfs(l, mid, not is_max)
        right = dfs(mid + 1, r, not is_max)
        return max(left, right) if is_max else min(left, right)

    return dfs(0, len(leaves) - 1, True), visited


print(minimax_eval([3, 5, 6, 9, 1, 2, 0, -1]))  # (5, 8)

# Time Complexity: O(b^d) - inspects every leaf node.
# Space Complexity: O(d) - call stack depth equals tree height d.
```

```javascript
// Approach: Plain Minimax Game Tree Search
function minimaxEval(leaves) {
    let visited = 0;
    function dfs(l, r, isMax) {
        if (l === r) {
            visited++;
            return leaves[l];
        }
        const mid = Math.floor((l + r) / 2);
        const left = dfs(l, mid, !isMax);
        const right = dfs(mid + 1, r, !isMax);
        return isMax ? Math.max(left, right) : Math.min(left, right);
    }
    return [dfs(0, leaves.length - 1, true), visited];
}

console.log(minimaxEval([3, 5, 6, 9, 1, 2, 0, -1]));  // [ 5, 8 ]

// Time Complexity: O(b^d) - evaluates all leaves.
// Space Complexity: O(d) - stack depth d.
```

#### 2. Alpha-Beta Pruning

Passes `(alpha, beta)` guarantees downward and cuts off the right child whenever `beta <= alpha`, returning the exact same optimal value `5` while skipping hopeless leaves!

```python
# Approach: Minimax with Alpha-Beta Pruning
# Contract: ab(l, r, is_max, alpha, beta) returns optimal score while pruning dominated subtrees.
def alphabeta_eval(leaves):
    visited = 0

    def dfs(l, r, is_max, alpha, beta):
        nonlocal visited
        if l == r:
            visited += 1
            return leaves[l]
        mid = (l + r) // 2
        if is_max:
            best = max(float("-inf"), dfs(l, mid, False, alpha, beta))
            alpha = max(alpha, best)
            if beta <= alpha:
                return best  # Beta cutoff: MIN above would never enter here!
            best = max(best, dfs(mid + 1, r, False, alpha, beta))
            return best
        best = min(float("inf"), dfs(l, mid, True, alpha, beta))
        beta = min(beta, best)
        if beta <= alpha:
            return best  # Alpha cutoff: MAX above already has a better option!
        best = min(best, dfs(mid + 1, r, True, alpha, beta))
        return best

    return dfs(0, len(leaves) - 1, True, float("-inf"), float("inf")), visited


print(alphabeta_eval([3, 5, 6, 9, 1, 2, 0, -1]))  # (5, 5)

# Time Complexity: O(b^(d/2)) best case (O(b^d) worst case) - visits only 5 of 8 leaves here!
# Space Complexity: O(d) - call stack depth d.
```

```javascript
// Approach: Minimax with Alpha-Beta Pruning
function alphabetaEval(leaves) {
    let visited = 0;
    function dfs(l, r, isMax, alpha, beta) {
        if (l === r) {
            visited++;
            return leaves[l];
        }
        const mid = Math.floor((l + r) / 2);
        if (isMax) {
            let best = dfs(l, mid, false, alpha, beta);
            alpha = Math.max(alpha, best);
            if (beta <= alpha) return best;
            return Math.max(best, dfs(mid + 1, r, false, alpha, beta));
        }
        let best = dfs(l, mid, true, alpha, beta);
        beta = Math.min(beta, best);
        if (beta <= alpha) return best;
        return Math.min(best, dfs(mid + 1, r, true, alpha, beta));
    }
    return [dfs(0, leaves.length - 1, true, -Infinity, Infinity), visited];
}

console.log(alphabetaEval([3, 5, 6, 9, 1, 2, 0, -1]));  // [ 5, 5 ]

// Time Complexity: O(b^(d/2)) with good move ordering (same answer, fewer leaves).
// Space Complexity: O(d) - recursion stack height d.
```

> **Interactive animation:** `q-minimax-vs-alphabeta`

2. Subtraction Game (Take 1, 2, or 3 Stones) — Boolean Win/Lose Negamax

```text
Two players alternate removing 1, 2, or 3 stones from a pile of n stones. The player who
takes the last stone wins. Return True if the current player can force a win with optimal play.
Example: n = 4 -> False (every move leaves 1..3 for opponent); n = 5 -> True (take 1 -> leave 4!)
```

#### 1. Boolean Win/Lose Memoized Negamax

Applies the golden game rule: `can_win(n)` is `True` iff **at least one** move `take in (1, 2, 3)` leaves `not can_win(n - take)`.

```python
# Approach: Boolean Win/Lose Negamax Recursion
def can_win_nim(n):
    memo = {0: False}

    def dfs(stones):
        if stones not in memo:
            # I win iff there exists ANY move that forces opponent into a losing state!
            memo[stones] = any(stones >= k and not dfs(stones - k) for k in (1, 2, 3))
        return memo[stones]

    return dfs(n)


print([can_win_nim(k) for k in range(1, 9)])
# [True, True, True, False, True, True, True, False]

# Time Complexity: O(N) - N states * 3 moves each.
# Space Complexity: O(N) - memo dict + stack depth N.
```

```javascript
// Approach: Boolean Win/Lose Negamax Recursion
function canWinNim(n) {
    const memo = new Map([[0, false]]);
    function dfs(stones) {
        if (!memo.has(stones)) {
            let win = false;
            for (const k of [1, 2, 3]) {
                if (stones >= k && !dfs(stones - k)) { win = true; break; }
            }
            memo.set(stones, win);
        }
        return memo.get(stones);
    }
    return dfs(n);
}

console.log([1, 2, 3, 4, 5, 6, 7, 8].map(canWinNim));
// [ true, true, true, false, true, true, true, false ]

// Time Complexity: O(N) - N states * 3 moves each.
// Space Complexity: O(N) - memo dict + stack depth N.
```

> **Interactive animation:** `q-nim-win-lose`

3. Predict the Winner — Zero-Sum Score-Difference Negamax (`diff(l, r)`)

```text
Two players alternate taking a number from either end of nums[]. Each adds that number
to their score. Return True if Player 1 can achieve score >= Player 2 under optimal play.
Example: [1, 5, 2] -> False; [1, 5, 233, 7] -> True
```

#### 1. Zero-Sum Negamax Score Difference + Memo

Defines `diff(l, r)` as (current player score − opponent score) on `nums[l..r]` — eliminating the `turn` flag completely!

```python
# Approach: Zero-Sum Score-Difference Negamax + Memoization
def predict_winner(nums):
    memo = {}

    def diff(l, r):
        if l == r:
            return nums[l]
        if (l, r) not in memo:
            memo[(l, r)] = max(nums[l] - diff(l + 1, r), nums[r] - diff(l, r - 1))
        return memo[(l, r)]

    return diff(0, len(nums) - 1) >= 0


print(predict_winner([1, 5, 2]))        # False
print(predict_winner([1, 5, 233, 7]))   # True

# Time Complexity: O(N^2) - N^2 unique (l, r) subranges.
# Space Complexity: O(N^2) - memo cache + O(N) recursion stack.
```

```javascript
// Approach: Zero-Sum Score-Difference Negamax + Memoization
function predictWinner(nums) {
    const n = nums.length;
    const memo = Array.from({ length: n }, () => new Array(n).fill(null));
    function diff(l, r) {
        if (l === r) return nums[l];
        if (memo[l][r] === null) {
            memo[l][r] = Math.max(nums[l] - diff(l + 1, r), nums[r] - diff(l, r - 1));
        }
        return memo[l][r];
    }
    return diff(0, n - 1) >= 0;
}

console.log(predictWinner([1, 5, 2]));        // false
console.log(predictWinner([1, 5, 233, 7]));   // true

// Time Complexity: O(N^2) - N^2 unique (l, r) subranges, O(1) transition each.
// Space Complexity: O(N^2) - memo table for interval pairs (l, r) plus O(N) call stack.
```

> **Interactive animation:** `q-predict-winner-negamax`

---

<a id="34-converting-memoized-recursion-to-bottom-up-dp"></a>

## 34. Bridging Top-Down Recursion to Bottom-Up DP

### Theory

- **Recipe** `4 Mechanical Translation Steps` <!-- great -->
- **Benefit 1** `Zero stack-overflow risk` <!-- great -->
- **Benefit 2** `Rolling-array space compression` <!-- great -->

Once you have a working **Top-Down Memoized Recursion**, converting it into an iterative **Bottom-Up DP table** is a completely **mechanical 4-step translation** — no guessing required!

1. **Step 1 — Allocate the DP Table Matching Your Memo Parameters:**
   - 1 parameter `dfs(i)` → 1D array `dp[0..N]`.
   - 2 parameters `dfs(i, j)` → 2D table `dp[0..M][0..N]`.
2. **Step 2 — Copy Base Cases Into Initial Table Cells:** Every `if base_case: return val` in your recursive function becomes the pre-filled boundary row/column of `dp` (for example, `dp[n] = 0` or `dp[0][j] = j`).
3. **Step 3 — Reverse the Recursion Direction for Loop Order:** Look at what your recursive call depends on!
   - If `dfs(i)` calls `dfs(i + 1)` and `dfs(i + 2)` → loop `i` **backward** from `N - 1` down to `0` so `dp[i + 1]` and `dp[i + 2]` are already computed!
   - If `dfs(i)` calls `dfs(i - 1)` → loop `i` **forward** from `1` up to `N`.
   - For intervals `dfs(l, r)` calling shorter subranges `(l, k)` and `(k+1, r)` → outer loop over **interval length `length = 2..N`**!
4. **Step 4 — Copy the Recurrence Body Verbatim & Optionally Compress Space:** Replace every `dfs(x, y)` call with `dp[x][y]`. Finally, check if row `i` only reads row `i + 1` — if so, replace the whole 2D `O(M * N)` table with two 1D rows (`O(N)` space) or two scalar variables (`O(1)` space)!

#### 1-to-1 Mechanical Translation: Edit Distance

```text
Top-Down Memoized Recursion                     Bottom-Up DP Table
------------------------------------------      ------------------------------------------
dfs(i, j):                                      for i in range(m - 1, -1, -1):
  if i == m: return n - j   (base)                for j in range(n - 1, -1, -1):
  if j == n: return m - i   (base)                  if a[i] == b[j]:
  if a[i] == b[j]: return dfs(i+1, j+1)               dp[i][j] = dp[i + 1][j + 1]
  return 1 + min(dfs(i+1, j),                       else:
                 dfs(i, j+1),                         dp[i][j] = 1 + min(dp[i+1][j],
                 dfs(i+1, j+1))                                          dp[i][j+1],
                                                                         dp[i+1][j+1])
```

> **Analogy** 🎬
>
> **Picture it — Building a Lego castle from the foundation up**
>
> Top-down memoization starts at the roof flag and asks *"What bricks support me?"* recursively down to the ground. Bottom-up DP simply looks at the blueprint you already drew and lays the ground bricks first, then row 2, then row 3 — and once row 3 is built, you can even throw away row 1 (rolling array space optimization)!

> **Interactive animation:** `rec-topdown-to-bottomup`

```python
# Mechanical 3-stage evolution on Climbing Stairs / Fibonacci: Memo -> Tabulation -> O(1) Rolling
def ways_memo(n):
    memo = {}
    def dfs(k):
        if k <= 1:
            return 1
        if k not in memo:
            memo[k] = dfs(k - 1) + dfs(k - 2)
        return memo[k]
    return dfs(n)


def ways_table(n):
    dp = [1] * (n + 1)
    for k in range(2, n + 1):
        dp[k] = dp[k - 1] + dp[k - 2]
    return dp[n]


def ways_o1(n):
    prev2, prev1 = 1, 1
    for _ in range(2, n + 1):
        prev2, prev1 = prev1, prev1 + prev2
    return prev1


print(ways_memo(10), ways_table(10), ways_o1(10))  # 89 89 89
```

```javascript
// Mechanical 3-stage evolution on Climbing Stairs: Memo -> Tabulation -> O(1) Rolling
function waysMemo(n) {
    const memo = {};
    function dfs(k) {
        if (k <= 1) return 1;
        if (!(k in memo)) memo[k] = dfs(k - 1) + dfs(k - 2);
        return memo[k];
    }
    return dfs(n);
}

function waysTable(n) {
    const dp = new Array(n + 1).fill(1);
    for (let k = 2; k <= n; k++) dp[k] = dp[k - 1] + dp[k - 2];
    return dp[n];
}

function waysO1(n) {
    let prev2 = 1, prev1 = 1;
    for (let k = 2; k <= n; k++) [prev2, prev1] = [prev1, prev1 + prev2];
    return prev1;
}

console.log(waysMemo(10), waysTable(10), waysO1(10));  // 89 89 89
```

- **Strength — Eliminates stack overflow completely and unlocks `O(1)` / `O(N)` rolling-row space optimization.**
- **Weakness — Bottom-up computes EVERY cell in the table even if only 10% of states are reachable.** When the state graph is sparse (like irregular jumps or bitmask subsets), top-down memoization can actually be faster!

> **Interview**
>
> Always present this progression: *"First I'll write the clean recursive relation + memoization so correctness is airtight; then if you'd like, I can translate it mechanically into a bottom-up rolling-array DP to cut stack overhead and memory."*

### Questions

1. Edit Distance (Levenshtein Distance) — Top-Down Memo vs Bottom-Up Space-Optimized DP

```text
Given two strings word1 and word2, return the minimum number of operations
(insert, delete, or replace a character) required to convert word1 into word2.
Example: word1 = "horse", word2 = "ros" -> 3 (horse -> rorse -> rose -> ros)
```

#### 1. Top-Down Memoized Recursion

Directly mirrors the 3 edit choices (replace, delete, insert) on suffixes `(i, j)`.

```python
# Approach: Top-Down Memoized Edit Distance
# Contract: dfs(i, j) returns min edits to transform word1[i:] into word2[j:].
def edit_distance_memo(word1, word2):
    m, n = len(word1), len(word2)
    memo = {}

    def dfs(i, j):
        if i == m:
            return n - j  # Insert remaining chars of word2
        if j == n:
            return m - i  # Delete remaining chars of word1
        if (i, j) in memo:
            return memo[(i, j)]
        if word1[i] == word2[j]:
            ans = dfs(i + 1, j + 1)
        else:
            ans = 1 + min(
                dfs(i + 1, j),      # Delete word1[i]
                dfs(i, j + 1),      # Insert word2[j]
                dfs(i + 1, j + 1),  # Replace word1[i] -> word2[j]
            )
        memo[(i, j)] = ans
        return ans

    return dfs(0, 0)


print(edit_distance_memo("horse", "ros"))        # 3
print(edit_distance_memo("intention", "execution"))  # 5

# Time Complexity: O(M * N) - at most M * N states evaluated once.
# Space Complexity: O(M * N) - memo dictionary + O(M + N) recursion depth.
```

```javascript
// Approach: Top-Down Memoized Edit Distance
function editDistanceMemo(word1, word2) {
    const m = word1.length, n = word2.length;
    const memo = Array.from({ length: m }, () => new Array(n).fill(-1));
    function dfs(i, j) {
        if (i === m) return n - j;
        if (j === n) return m - i;
        if (memo[i][j] !== -1) return memo[i][j];
        if (word1[i] === word2[j]) {
            memo[i][j] = dfs(i + 1, j + 1);
        } else {
            memo[i][j] = 1 + Math.min(dfs(i + 1, j), dfs(i, j + 1), dfs(i + 1, j + 1));
        }
        return memo[i][j];
    }
    return dfs(0, 0);
}

console.log(editDistanceMemo("horse", "ros"));            // 3
console.log(editDistanceMemo("intention", "execution"));  // 5

// Time Complexity: O(M * N) - M * N unique states.
// Space Complexity: O(M * N) - 2D memo table + O(M + N) stack.
```

#### 2. Bottom-Up Rolling-Row DP

Translates the exact recurrence backward (`i = m-1..0`, `j = n-1..0`) and keeps only two rows (`next_row` and `cur_row`), slashing memory from `O(M * N)` to `O(N)` with zero call stack!

```python
# Approach: Bottom-Up Rolling-Row DP (Translated Mechanically From Memo)
def edit_distance_dp(word1, word2):
    m, n = len(word1), len(word2)
    # Base row i = m: dp[m][j] = n - j
    next_row = [n - j for j in range(n + 1)]
    for i in range(m - 1, -1, -1):
        cur_row = [0] * (n + 1)
        cur_row[n] = m - i  # Base col j = n
        for j in range(n - 1, -1, -1):
            if word1[i] == word2[j]:
                cur_row[j] = next_row[j + 1]
            else:
                cur_row[j] = 1 + min(next_row[j], cur_row[j + 1], next_row[j + 1])
        next_row = cur_row
    return next_row[0]


print(edit_distance_dp("horse", "ros"))            # 3
print(edit_distance_dp("intention", "execution"))  # 5

# Time Complexity: O(M * N) - fills M * N transitions iteratively.
# Space Complexity: O(N) - only two rows of length N + 1 live in memory!
```

```javascript
// Approach: Bottom-Up Rolling-Row DP (Translated Mechanically From Memo)
function editDistanceDP(word1, word2) {
    const m = word1.length, n = word2.length;
    let nextRow = Array.from({ length: n + 1 }, (_, j) => n - j);
    for (let i = m - 1; i >= 0; i--) {
        const curRow = new Array(n + 1).fill(0);
        curRow[n] = m - i;
        for (let j = n - 1; j >= 0; j--) {
            if (word1[i] === word2[j]) {
                curRow[j] = nextRow[j + 1];
            } else {
                curRow[j] = 1 + Math.min(nextRow[j], curRow[j + 1], nextRow[j + 1]);
            }
        }
        nextRow = curRow;
    }
    return nextRow[0];
}

console.log(editDistanceDP("horse", "ros"));            // 3
console.log(editDistanceDP("intention", "execution"));  // 5

// Time Complexity: O(M * N) - iterative loops with zero recursion overhead.
// Space Complexity: O(N) - rolling 1D rows only.
```

> **Interactive animation:** `q-edit-distance-bridge`

2. House Robber — Complete 3-Stage Conversion (Memo -> 1D Table -> `O(1)` Rolling)

```text
Convert recursive House Robber dfs(i) = max(nums[i] + dfs(i + 2), dfs(i + 1)) into:
(1) Bottom-up 1D DP array, and (2) O(1)-space two-variable rolling DP.
Example: [2, 7, 9, 3, 1] -> 12
```

#### 1. Bottom-Up 1D Table (`i` Backward From `N - 1` to `0`)

Directly reverses the recursion direction `i -> i + 1, i + 2` into a backward loop filling `dp[i]`.

```python
# Approach: Mechanical Step 1-3 Bottom-Up 1D Table
def rob_table(nums):
    n = len(nums)
    dp = [0] * (n + 2)  # Base cases: dp[n] = dp[n + 1] = 0
    for i in range(n - 1, -1, -1):
        dp[i] = max(nums[i] + dp[i + 2], dp[i + 1])
    return dp[0]


print(rob_table([2, 7, 9, 3, 1]))  # 12

# Time Complexity: O(N) - single iterative loop.
# Space Complexity: O(N) - 1D table, zero recursion stack!
```

```javascript
// Approach: Mechanical Step 1-3 Bottom-Up 1D Table
function robTable(nums) {
    const n = nums.length;
    const dp = new Array(n + 2).fill(0);
    for (let i = n - 1; i >= 0; i--) {
        dp[i] = Math.max(nums[i] + dp[i + 2], dp[i + 1]);
    }
    return dp[0];
}

console.log(robTable([2, 7, 9, 3, 1]));  // 12

// Time Complexity: O(N) - single iterative loop.
// Space Complexity: O(N) table, zero call stack.
```

#### 2. Step 4 Rolling-Variable Compression

Since `dp[i]` reads only `dp[i + 1]` and `dp[i + 2]`, collapses the whole array into two scalars (`next1`, `next2`)!

```python
# Approach: Mechanical Step 4 Rolling-Variable O(1) Space DP
def rob_o1(nums):
    next1 = next2 = 0  # Correspond to dp[i + 1] and dp[i + 2]
    for val in reversed(nums):
        cur = max(val + next2, next1)
        next2, next1 = next1, cur
    return next1


print(rob_o1([2, 7, 9, 3, 1]))  # 12
print(rob_o1([2, 1, 1, 2]))     # 4

# Time Complexity: O(N) - single pass.
# Space Complexity: O(1) - two integer variables only!
```

```javascript
// Approach: Mechanical Step 4 Rolling-Variable O(1) Space DP
function robO1(nums) {
    let next1 = 0, next2 = 0;
    for (let i = nums.length - 1; i >= 0; i--) {
        const cur = Math.max(nums[i] + next2, next1);
        next2 = next1;
        next1 = cur;
    }
    return next1;
}

console.log(robO1([2, 7, 9, 3, 1]));  // 12
console.log(robO1([2, 1, 1, 2]));     // 4

// Time Complexity: O(N) - single pass.
// Space Complexity: O(1) - keeps only two scalar variables with zero call stack.
```

> **Interactive animation:** `q-rob-3stage-bridge`

3. Coin Change — Translating `dfs(rem)` Mechanically Into Bottom-Up `dp[0..amount]`

```text
Translate top-down Coin Change dfs(rem) = 1 + min(dfs(rem - c)) into an iterative bottom-up
DP table that handles amount = 10,000+ safely without hitting recursion depth limits.
Example: coins = [1, 3, 4], amount = 6 -> 2
```

#### 1. Bottom-Up Forward Tabulation `dp[1..amount]`

Since `dfs(rem)` depends on *smaller* values `rem - c`, loops `a` **forward** from `1` up to `amount`, seeding `dp[0] = 0`.

```python
# Approach: Bottom-Up Forward Tabulation Translated From dfs(rem)
def coin_change_dp(coins, amount):
    INF = amount + 1
    dp = [INF] * (amount + 1)
    dp[0] = 0  # Base case: 0 coins needed to make amount 0
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], 1 + dp[a - c])
    return -1 if dp[amount] == INF else dp[amount]


print(coin_change_dp([1, 3, 4], 6))  # 2
print(coin_change_dp([2], 3))        # -1

# Time Complexity: O(A * C) - zero function-call or hash-lookup overhead.
# Space Complexity: O(A) - flat array only, zero call stack risk.
```

```javascript
// Approach: Bottom-Up Forward Tabulation Translated From dfs(rem)
function coinChangeDP(coins, amount) {
    const INF = amount + 1;
    const dp = new Array(amount + 1).fill(INF);
    dp[0] = 0;
    for (let a = 1; a <= amount; a++) {
        for (const c of coins) {
            if (c <= a) dp[a] = Math.min(dp[a], 1 + dp[a - c]);
        }
    }
    return dp[amount] === INF ? -1 : dp[amount];
}

console.log(coinChangeDP([1, 3, 4], 6));  // 2
console.log(coinChangeDP([2], 3));        // -1

// Time Complexity: O(A * C) - A unique amount states with C coin transitions each.
// Space Complexity: O(A) - iterative, safe for large amounts.
```

> **Interactive animation:** `q-coin-change-bottomup`

<a id="unit-7"></a>

## Unit 7 — Runtime Internals, Tail Calls & Eliminating Recursion

Understand what happens inside compilers and language runtimes, how to eliminate stack overflow with trampolines or explicit stacks, and how functional programming abstracts recursion itself.

---

<a id="35-tail-recursion-and-tco-internals"></a>

## 35. Tail Recursion & Tail Call Optimization (TCO)

### Theory

- **Tail Position** `Recursive call is the VERY LAST operation` <!-- great -->
- **With TCO** `O(1) stack frame reuse` <!-- great -->
- **Python / V8 / JVM** `No guaranteed TCO!` <!-- bad -->

A recursive call is in **tail position** if the caller performs **zero work** after the recursive call returns — it immediately returns the callee's value untouched (`return f(...)`, NEVER `return n * f(...)`!).

1. **Why Non-Tail Recursion Cannot Reuse Frames:** In `return n * fact(n - 1)`, the caller *must* stay alive on the stack to remember `n` and perform the multiplication `*` once `fact(n - 1)` comes back.
2. **How Tail Call Optimization (TCO) Works Inside a Compiler:** In `return fact_tail(n - 1, acc * n)`, nothing remains to do in the current frame. A TCO-capable compiler overwrites the current stack frame's arguments in place and emits a plain **`JMP` instruction** instead of `CALL` — collapsing `O(N)` stack space into **`O(1)` loop-equivalent space**!
3. **Which Languages Actually Guarantee TCO (Critical Production Reality!):**
   - **Guaranteed TCO:** Scheme/Racket, Erlang/Elixir, Haskell (lazy), OCaml, Lua, Clojure (`recur` explicit), Kotlin (`tailrec` explicit), Scala (`@tailrec`), and C/C++/Rust under `-O2` (best-effort optimization, not guaranteed in debug builds).
   - **NO TCO in Practice:** **Python** (Guido van Rossum intentionally rejected TCO to preserve full stack tracebacks), **JavaScript V8/Node/Chrome** (despite ES6 spec wording, only Safari JavaScriptCore implements PTC), and the **JVM/Java**.
4. **Converting Any Linear Recursion to Tail Form via Accumulator-Passing:** Move the pending post-work operator into an extra `acc` parameter initialized to the operator's identity (`0` for `+`, `1` for `*`, `[]` for list building), and compute the updated `acc` *before* making the tail call!

#### Stack Frame Reuse: Regular Call vs TCO Frame Overwrite

```text
Regular Recursion: return n * f(n - 1)          TCO Tail Recursion: return f(n - 1, acc * n)
+-------------------------+                     +-----------------------------+
| f(1) -> 1               |                     | ONE frame reused in place:  |
+-------------------------+                     | (n=3, acc=1) -> (2, 3)      |
| f(2): waiting for 2 * ? |                     | -> (1, 6) -> returns 6!     |
+-------------------------+                     +-----------------------------+
| f(3): waiting for 3 * ? |                     Stack depth stays strictly O(1)!
+-------------------------+
```

> **Analogy** 🎬
>
> **Picture it — Forwarding a phone call vs staying on hold**
>
> **Non-tail recursion** is calling a colleague and staying on hold so you can add your signature when they answer back. **Tail recursion** is transferring the caller directly to your colleague and hanging up your own line (`O(1)` open lines at any instant).

> **Interactive animation:** `rec-tail-call-reuse`

```python
# Converting non-tail factorial to tail-recursive form (note: Python still lacks TCO!)
def fact_non_tail(n):
    if n <= 1:
        return 1
    return n * fact_non_tail(n - 1)  # Pending `* n` keeps frame alive


def fact_tail(n, acc=1):
    if n <= 1:
        return acc
    return fact_tail(n - 1, acc * n)  # Tail position: zero work after call!


print(fact_non_tail(6), fact_tail(6))  # 720 720
```

```javascript
// Converting non-tail factorial to tail-recursive form (note: V8/Node lacks TCO!)
function factNonTail(n) {
    if (n <= 1) return 1;
    return n * factNonTail(n - 1);  // Pending `* n` keeps frame alive
}

function factTail(n, acc = 1) {
    if (n <= 1) return acc;
    return factTail(n - 1, acc * n);  // Tail position: zero work after call!
}

console.log(factNonTail(6), factTail(6));  // 720 720
```

- **Strength — Tail-recursive form is trivial to translate 1-to-1 into a `while` loop.** In Scheme, Erlang, or Kotlin `tailrec`, it runs infinitely without blowing the stack.
- **Weakness — Assuming Python or Node.js optimizes tail calls.** Calling `fact_tail(5000)` in Python still raises `RecursionError`!

> **Warning**
>
> Never tell an interviewer *"I rewrote this in tail-recursive style so Python/Node uses `O(1)` stack space."* Say instead: *"Python and V8 don't perform TCO, so tail-recursive form doesn't save stack frames directly — **but** it makes converting to an `O(1)`-space `while` loop or trampoline trivial."*

### Questions

1. Rewrite Fibonacci & GCD in Tail-Recursive Form and Convert to `O(1)` Loop

```text
Convert recursive Fibonacci F(n) into:
(1) a tail-recursive function passing two rolling accumulators (a, b), and
(2) its exact 1-to-1 O(1)-space while-loop equivalent.
Example: n = 10 -> 55
```

#### 1. Tail-Recursive Two-Accumulator Form

Carries `(a, b) = (F(k), F(k + 1))` forward as parameters; each call updates `(a, b) -> (b, a + b)` in tail position.

```python
# Approach: Tail-Recursive Accumulator Passing
# Contract: fib_tail(n, a, b) returns the n-th step starting from (a, b).
def fib_tail(n, a=0, b=1):
    if n == 0:
        return a
    return fib_tail(n - 1, b, a + b)


print(fib_tail(10))  # 55
print(fib_tail(20))  # 6765

# Time Complexity: O(N) - N tail steps.
# Space Complexity: O(N) in Python (no TCO); O(1) in TCO runtimes.
```

```javascript
// Approach: Tail-Recursive Accumulator Passing
function fibTail(n, a = 0, b = 1) {
    if (n === 0) return a;
    return fibTail(n - 1, b, a + b);
}

console.log(fibTail(10));  // 55
console.log(fibTail(20));  // 6765

// Time Complexity: O(N) - single linear chain.
// Space Complexity: O(N) in V8/Node (no TCO); O(1) in TCO engines.
```

#### 2. Mechanical TCO-to-`while` Loop Translation

Replaces the tail call `return fib_tail(n - 1, b, a + b)` directly with parameter reassignment inside `while True` — guaranteed `O(1)` space in every language!

```python
# Approach: Manual TCO Loop (Guaranteed O(1) Space Everywhere)
def fib_tco_loop(n, a=0, b=1):
    while n > 0:
        n, a, b = n - 1, b, a + b
    return a


print(fib_tco_loop(10))  # 55
print(fib_tco_loop(50))  # 12586269025

# Time Complexity: O(N) - N loop iterations.
# Space Complexity: O(1) - three variables only; safe for N = 100,000+.
```

```javascript
// Approach: Manual TCO Loop (Guaranteed O(1) Space Everywhere)
function fibTcoLoop(n, a = 0, b = 1) {
    while (n > 0) {
        [n, a, b] = [n - 1, b, a + b];
    }
    return a;
}

console.log(fibTcoLoop(10));  // 55
console.log(fibTcoLoop(50));  // 12586269025

// Time Complexity: O(N) - N iterations.
// Space Complexity: O(1) - constant memory, zero call stack growth.
```

> **Interactive animation:** `q-tail-fib-to-loop`

2. Convert Array Sum & Linked-List Reversal to Accumulator-Passing Tail Form

```text
Rewrite two classic non-tail functions into strict tail-recursive form (zero work after the
recursive call): (a) array sum, and (b) linked-list reversal passing `prev` as accumulator.
Example: sum [4, 7, 2, 9] -> 22; reverse 1->2->3 -> [3, 2, 1]
```

#### 1. Tail-Positioned Accumulator Passing (`prev` & `acc`)

Reverses each link **before** making the recursive tail call (`cur.next = prev`), leaving zero work after the call returns!

```python
# Approach: Accumulator-Passing Tail Recursion (Array Sum & Linked-List Reverse)
class Node:
    def __init__(self, val, nxt=None):
        self.val = val
        self.next = nxt


def sum_tail(arr, i=0, acc=0):
    if i == len(arr):
        return acc
    return sum_tail(arr, i + 1, acc + arr[i])  # Tail call!


def reverse_list_tail(cur, prev=None):
    if cur is None:
        return prev
    nxt = cur.next
    cur.next = prev  # Do pointer flip BEFORE recursing!
    return reverse_list_tail(nxt, cur)  # Strict tail call!


print(sum_tail([4, 7, 2, 9]))  # 22
h = reverse_list_tail(Node(1, Node(2, Node(3))))
out = []
while h:
    out.append(h.val)
    h = h.next
print(out)  # [3, 2, 1]

# Time Complexity: O(N) for both.
# Space Complexity: O(1) in TCO compilers (O(N) in Python/V8, but 1-to-1 convertible to while!).
```

```javascript
// Approach: Accumulator-Passing Tail Recursion (Array Sum & Linked-List Reverse)
class Node {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

function sumTail(arr, i = 0, acc = 0) {
    if (i === arr.length) return acc;
    return sumTail(arr, i + 1, acc + arr[i]);
}

function reverseListTail(cur, prev = null) {
    if (!cur) return prev;
    const nxt = cur.next;
    cur.next = prev;
    return reverseListTail(nxt, cur);
}

console.log(sumTail([4, 7, 2, 9]));  // 22
let h = reverseListTail(new Node(1, new Node(2, new Node(3))));
const out = [];
while (h) { out.push(h.val); h = h.next; }
console.log(out);  // [ 3, 2, 1 ]

// Time Complexity: O(N) for both.
// Space Complexity: O(1) with TCO (O(N) in V8).
```

> **Interactive animation:** `q-tail-list-reverse`

3. Tail-Recursive String Reversal -> Exact `O(1)`-Stack Loop

```text
Write reverse_str_tail(s) accumulating characters into a buffer in tail position, then show
its exact manual TCO while-loop translation.
Example: "recursion" -> "noisrucer"
```

#### 1. Tail Buffer Accumulation -> Manual TCO Loop

Walks index `i` from `len(s) - 1` down to `0` pushing into `buf` in tail position — translating directly into a zero-stack `while i >= 0` loop.

```python
# Approach: Tail-Recursive Index Reverse -> O(1)-Stack Manual TCO Loop
def reverse_str_tail(s):
    buf = []

    def step(i):
        if i < 0:
            return "".join(buf)
        buf.append(s[i])
        return step(i - 1)  # Tail position

    return step(len(s) - 1)


def reverse_str_loop(s):
    buf = []
    i = len(s) - 1
    while i >= 0:
        buf.append(s[i])
        i -= 1
    return "".join(buf)


print(reverse_str_tail("recursion"))  # noisrucer
print(reverse_str_loop("recursion"))  # noisrucer

# Time Complexity: O(N) - linear pass + O(N) join.
# Space Complexity: O(1) stack frames for loop (O(N) output buffer).
```

```javascript
// Approach: Tail-Recursive Index Reverse -> O(1)-Stack Manual TCO Loop
function reverseStrTail(s) {
    const buf = [];
    function step(i) {
        if (i < 0) return buf.join("");
        buf.push(s[i]);
        return step(i - 1);
    }
    return step(s.length - 1);
}

function reverseStrLoop(s) {
    const buf = [];
    for (let i = s.length - 1; i >= 0; i--) buf.push(s[i]);
    return buf.join("");
}

console.log(reverseStrTail("recursion"));  // noisrucer
console.log(reverseStrLoop("recursion"));  // noisrucer

// Time Complexity: O(N) - linear pass + O(N) join.
// Space Complexity: O(1) stack frames for loop.
```

> **Interactive animation:** `q-tail-reverse-str`

---

<a id="36-continuation-passing-style-and-trampolines"></a>

## 36. Continuation-Passing Style (CPS) & Trampolines

### Theory

- **Trampoline** `Loop bounces thunk closures` <!-- great -->
- **CPS** `Pass "what to do next" as callback k` <!-- good -->
- **Memory Trade** `Call stack -> Heap (no stack overflow!)` <!-- great -->

What if you must run **deep recursion (50,000 frames)** in Python or JavaScript where TCO does not exist? Two powerful functional techniques — **Trampolines** and **Continuation-Passing Style (CPS)** — move pending call frames off the tiny fixed-size call stack onto the spacious **heap**, eliminating stack overflow completely!

1. **The Trampoline Pattern (For Tail Calls):** Instead of calling `f(next_args)` directly (which pushes a stack frame), return a **zero-argument thunk closure** `lambda: f(next_args)` (Python) or `() => f(nextArgs)` (JS). A tiny 4-line driver loop (`while callable(result): result = result()`) calls each thunk one by one — keeping call-stack depth strictly **`O(1)`**!
2. **Continuation-Passing Style (CPS — For Arbitrary Non-Tail & Branching Recursion):** Instead of *returning* a value to a paused caller, every function accepts an extra callback parameter `k` (**the continuation**: *"here is what to do with my answer once you compute it"*). Every single call becomes a **tail call** because you wrap all pending post-work inside a new continuation closure passed downward!
3. **Combining CPS + Trampoline:** Wrap every tail call inside a thunk returned to the trampoline. Now **even deeply nested binary trees or mutual recursion** execute with **`O(1)` hardware call-stack depth** (allocating continuation closures on the heap instead, so total memory is still `O(depth)` on the heap, never crashing the 1,000-frame stack limit)!

#### How a Trampoline Bounces Thunks Without Growing the Stack

```text
Direct Recursion (stack grows to 50,000 -> CRASH!):
  f(50000) -> f(49999) -> f(49998) -> ... RecursionError!

Trampoline (stack depth stays = 2 forever!):
  trampoline() calls thunk() -> returns next thunk (stack pops back to depth 1!)
  trampoline() calls thunk() -> returns next thunk (stack pops back to depth 1!)
  ... repeats 50,000 times -> returns final value!
```

> **Analogy** 🎬
>
> **Picture it — Bouncing on a trampoline instead of building a tower**
>
> Normal recursion stacks boxes higher and higher until they hit the ceiling (stack overflow). A trampoline jumps up one step, hands back a ticket describing the next jump, lands back on the ground (`depth = 1`), and bounces again — never hitting the ceiling no matter how many steps you take!

> **Interactive animation:** `rec-trampoline-cps`

```python
# Trampoline running 5,000 recursive steps in Python (5x past default recursion limit!)
def trampoline(fn, *args):
    res = fn(*args)
    while callable(res):
        res = res()
    return res


def sum_trampolined(n, acc=0):
    if n == 0:
        return acc
    # Return a thunk instead of calling directly -> pops current frame immediately!
    return lambda: sum_trampolined(n - 1, acc + n)


print(trampoline(sum_trampolined, 5000))  # 12502500
```

```javascript
// Trampoline running 5,000 recursive steps in JavaScript at O(1) call-stack depth!
function trampoline(fn, ...args) {
    let res = fn(...args);
    while (typeof res === "function") {
        res = res();
    }
    return res;
}

function sumTrampolined(n, acc = 0) {
    if (n === 0) return acc;
    // Return a thunk instead of calling directly -> pops current frame immediately!
    return () => sumTrampolined(n - 1, acc + n);
}

console.log(trampoline(sumTrampolined, 5000));  // 12502500
```

- **Strength — Enables arbitrarily deep mutual or CPS recursion in Python/JS with zero stack overflow.** Essential in interpreters, parsers, and functional compilers.
- **Weakness — Closure allocation overhead per step.** For simple linear loops, a plain `while` loop is still 5×–10× faster than allocating a closure per bounce.

> **Key idea**
>
> **CPS doesn't eliminate `O(depth)` memory — it relocates it from the tiny Call Stack to the Heap.** You trade a 1 MB stack ceiling for gigabytes of heap memory.

### Questions

1. Deep Mutual Recursion (`is_even` / `is_odd`) via Trampoline

```text
Write mutually recursive is_even(n) and is_odd(n) that work safely for n = 5000
in Python and JavaScript without overflowing the call stack, using a Trampoline.
Example: n = 5000 -> is_even True; n = 5001 -> is_even False
```

#### 1. Trampolined Thunk Mutual Recursion

Both `even_step` and `odd_step` return zero-argument thunks to each other; `trampoline` loops until a boolean value returns.

```python
# Approach: Trampolined Mutual Recursion
# Goal: Execute mutually recursive calls across 5,000+ steps in O(1) call-stack depth.
def trampoline(thunk_or_val):
    val = thunk_or_val
    while callable(val):
        val = val()
    return val


def even_step(n):
    return True if n == 0 else (lambda: odd_step(n - 1))


def odd_step(n):
    return False if n == 0 else (lambda: even_step(n - 1))


print(trampoline(even_step(5000)))  # True
print(trampoline(even_step(5001)))  # False

# Time Complexity: O(N) - N thunk bounces.
# Space Complexity: O(1) call stack & O(1) heap (tail thunks are immediately garbage collected).
```

```javascript
// Approach: Trampolined Mutual Recursion
function trampoline(fn) {
    let res = fn;
    while (typeof res === "function") {
        res = res();
    }
    return res;
}

const evenStep = (n) => (n === 0 ? true : () => oddStep(n - 1));
const oddStep = (n) => (n === 0 ? false : () => evenStep(n - 1));

console.log(trampoline(evenStep(5000)));  // true
console.log(trampoline(evenStep(5001)));  // false

// Time Complexity: O(N) - N trampoline iterations.
// Space Complexity: O(1) - constant call stack and heap space.
```

> **Interactive animation:** `q-trampoline-mutual`

2. Continuation-Passing Style (CPS) Factorial — Putting Non-Tail Work Into `k`

```text
Rewrite factorial(n) in pure Continuation-Passing Style (CPS): fact_cps(n, k) passes
"what to do with the result" as callback k so EVERY recursive call is strictly a tail call!
Example: fact_cps(5, identity) -> 120
```

#### 1. Pure CPS Transformation

Instead of returning `n * fact(n - 1)`, wraps `n * res` inside a fresh continuation `lambda res: k(n * res)` passed downward!

```python
# Approach: Continuation-Passing Style (CPS) Factorial
def fact_cps(n, k=lambda x: x):
    if n <= 1:
        return k(1)
    # Every call is now in TAIL POSITION by packing pending `* n` into continuation k!
    return fact_cps(n - 1, lambda res: k(n * res))


print(fact_cps(5))  # 120
print(fact_cps(6))  # 720

# Time Complexity: O(N) - builds N nested continuation closures, then invokes chain.
# Space Complexity: O(N) - continuation closures store paused `n` values.
```

```javascript
// Approach: Continuation-Passing Style (CPS) Factorial
function factCPS(n, k = (x) => x) {
    if (n <= 1) return k(1);
    return factCPS(n - 1, (res) => k(n * res));
}

console.log(factCPS(5));  // 120
console.log(factCPS(6));  // 720

// Time Complexity: O(N) - N continuation links built and invoked.
// Space Complexity: O(N) - heap closures + stack (unless paired with a trampoline).
```

> **Interactive animation:** `q-cps-factorial-chain`

3. CPS + Trampoline Sum of a Deep Skewed Binary Tree (2,500 Nodes — Zero Stack Overflow!)

```text
Sum all node values in a skewed binary tree of depth 2,500 (2.5x past Python's default
1,000-frame recursion limit!) using CPS + Trampoline so hardware call-stack depth stays O(1).
Example: chain 1 -> 2 -> ... -> 2500 -> sum = 3126250
```

#### 1. Trampolined CPS Tree Sum

Combines CPS continuations (handling two-branch tree recursion cleanly!) with thunk returns driven by a 4-line trampoline loop!

```python
# Approach: CPS + Trampoline (Zero Hardware Stack Overflow on Depth 2,500!)
class Node:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def trampoline(res):
    while callable(res):
        res = res()
    return res


def tree_sum_cps(node, k):
    if node is None:
        return lambda: k(0)
    # Evaluate left, then right, then invoke continuation k(node.val + lsum + rsum)
    return lambda: tree_sum_cps(
        node.left,
        lambda lsum: lambda: tree_sum_cps(
            node.right,
            lambda rsum: lambda: k(node.val + lsum + rsum),
        ),
    )


# Build skewed 2,500-node tree (normal recursion crashes with RecursionError!)
root = None
for v in range(2500, 0, -1):
    root = Node(v, root, None)

print(trampoline(tree_sum_cps(root, lambda ans: ans)))  # 3126250

# Time Complexity: O(N) - visits each node once via heap thunks.
# Space Complexity: O(1) hardware call stack, O(D) heap continuation chain!
```

```javascript
// Approach: CPS + Trampoline (O(1) Call Stack on Deep Skewed Trees)
class Node {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function trampoline(res) {
    while (typeof res === "function") res = res();
    return res;
}

function treeSumCPS(node, k) {
    if (!node) return () => k(0);
    return () => treeSumCPS(
        node.left,
        (lsum) => () => treeSumCPS(
            node.right,
            (rsum) => () => k(node.val + lsum + rsum)
        )
    );
}

let root = null;
for (let v = 2500; v >= 1; v--) root = new Node(v, root, null);
console.log(trampoline(treeSumCPS(root, (ans) => ans)));  // 3126250

// Time Complexity: O(N) - visits each node once via heap thunks.
// Space Complexity: O(1) call stack, O(D) heap continuations.
```

> **Interactive animation:** `q-cps-trampoline-tree`

---

<a id="37-converting-recursion-to-iteration"></a>

## 37. Systematic Recursion-to-Iteration Conversion

### Theory

- **Tail Recursion** `Direct while loop -> O(1) space` <!-- great -->
- **General Recursion** `Explicit heap stack of frames` <!-- great -->
- **Post-Order Trick** `Store (node, visited_bool) phase` <!-- great -->

Every recursive algorithm in existence can be converted mechanically into an **iterative algorithm** — because the runtime itself is literally just executing a `while` loop over a hidden call stack! Making that stack **explicit on the heap** gives you full control over memory and eliminates stack overflow forever.

1. **Case 1 — Tail Recursion → Plain `while` Loop (`O(1)` Space):** Replace `if base: return ans` with `while not base:` and replace `return f(new_args)` with `args = new_args`. Examples: Binary Search, Linked-List search, GCD, Tail Factorial.
2. **Case 2 — Single-Branch Pre-Order / DFS → Simple Explicit Stack (`O(depth)` Heap Space):** Push the initial root/state onto `stack = [start]`. While `stack` is non-empty, `pop()` the top state, process it, and push its children in **reverse order** (for example, push `right` *before* `left` so `left` pops first — matching recursive Pre-Order!).
3. **Case 3 — General / Post-Order / Multi-Phase Recursion → `(state, phase)` Frame Stack:** This is the **universal master trick** that converts *any* recursive function (In-Order, Post-Order, Tower of Hanoi, QuickSort, Backtracking) in 30 seconds!
   - Push `(node, False)` meaning *"first time visiting `node` (winding)"*.
   - When you pop `(node, False)`: push the frame back as `(node, True)` (*"ready to execute post-work"*), and push its child calls in **reverse order** of how they appear in the recursive code!
   - When you pop `(node, True)`: execute the post-work (or visit `node.val`)!

#### One Universal `(node, expanded)` Stack Handles Pre, In, AND Post-Order!

```text
Push children & (node, True) in REVERSE of desired execution order:
  - Pre-order  (Node, L, R): push (R, F), (L, F), (Node, T)
  - In-order   (L, Node, R): push (R, F), (Node, T), (L, F)
  - Post-order (L, R, Node): push (Node, T), (R, F), (L, F)
```

> **Analogy** 🎬
>
> **Picture it — Replacing an automated conveyor with your own tray stack**
>
> Instead of letting Python/JS manage the sticky-note stack invisibly inside the CPU, you create `stack = []` on your desk and write each paused frame's `(data, phase)` on an index card yourself. Same exact order of work, zero recursion-depth limit!

> **Interactive animation:** `rec-explicit-stack-convert`

```python
# Universal (node, expanded) explicit stack: identical template for Pre, In, and Post-order!
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def iterative_postorder(root):
    if root is None:
        return []
    out = []
    stack = [(root, False)]
    while stack:
        node, expanded = stack.pop()
        if expanded:
            out.append(node.val)  # Post-work executes after both children finished!
        else:
            # Push in REVERSE of (Left, Right, Node): Node(T), Right(F), Left(F)
            stack.append((node, True))
            if node.right:
                stack.append((node.right, False))
            if node.left:
                stack.append((node.left, False))
    return out


t = TreeNode(4, TreeNode(2, TreeNode(1), TreeNode(3)), TreeNode(6))
print("Iterative Post-order:", iterative_postorder(t))  # Iterative Post-order: [1, 3, 2, 6, 4]
```

```javascript
// Universal [node, expanded] explicit stack: identical template for Pre, In, and Post-order!
class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function iterativePostorder(root) {
    if (!root) return [];
    const out = [];
    const stack = [[root, false]];
    while (stack.length) {
        const [node, expanded] = stack.pop();
        if (expanded) {
            out.push(node.val);  // Post-work executes after both children finished!
        } else {
            // Push in REVERSE of (Left, Right, Node): Node(T), Right(F), Left(F)
            stack.push([node, true]);
            if (node.right) stack.push([node.right, false]);
            if (node.left) stack.push([node.left, false]);
        }
    }
    return out;
}

const t = new TreeNode(4, new TreeNode(2, new TreeNode(1), new TreeNode(3)), new TreeNode(6));
console.log("Iterative Post-order:", iterativePostorder(t));  // Iterative Post-order: [ 1, 3, 2, 6, 4 ]
```

- **Strength — One unified mental pattern converts *any* recursive function to safe heap-backed iteration.** Never freezes on skewed trees of 100,000 nodes.
- **Weakness — Slightly more verbose than 4-line recursion.** Always prototype the clean recursive version first unless stack depth exceeds ~500 frames.

> **Interview**
>
> If an interviewer asks *"How would you write iterative post-order traversal without getting tangled in `last_visited` pointer edge cases?"*, the **`(node, expanded)` phase stack** is the cleanest, most bug-proof answer you can give — and works identically for pre-order, in-order, and Tower of Hanoi!

### Questions

1. Convert Recursive In-Order Tree Traversal to Iterative Explicit Stack

```text
Given a binary tree root, return its in-order traversal (Left, Root, Right)
without using any recursive function calls.
Example: [4, 2, 6, 1, 3] -> [1, 2, 3, 4, 6]
```

#### 1. Classic Left-Spine Pointer Stack

Drives `cur` down the left spine pushing paused parents onto `stack`, pops and records one node, then shifts `cur = node.right`.

```python
# Approach: Iterative Left-Spine Explicit Stack
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def inorder_spine(root):
    out, stack = [], []
    cur = root
    while cur or stack:
        while cur:
            stack.append(cur)
            cur = cur.left
        cur = stack.pop()
        out.append(cur.val)
        cur = cur.right
    return out


t = TreeNode(4, TreeNode(2, TreeNode(1), TreeNode(3)), TreeNode(6))
print(inorder_spine(t))  # [1, 2, 3, 4, 6]

# Time Complexity: O(N) - every node pushed and popped once.
# Space Complexity: O(H) - explicit heap stack holds at most tree height H nodes.
```

```javascript
// Approach: Iterative Left-Spine Explicit Stack
class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function inorderSpine(root) {
    const out = [], stack = [];
    let cur = root;
    while (cur || stack.length) {
        while (cur) {
            stack.push(cur);
            cur = cur.left;
        }
        cur = stack.pop();
        out.push(cur.val);
        cur = cur.right;
    }
    return out;
}

const t = new TreeNode(4, new TreeNode(2, new TreeNode(1), new TreeNode(3)), new TreeNode(6));
console.log(inorderSpine(t));  // [ 1, 2, 3, 4, 6 ]

// Time Complexity: O(N) - each node pushed/popped once.
// Space Complexity: O(H) - heap stack bounded by tree height.
```

#### 2. Universal `(node, expanded)` Phase Stack

Emulates the exact call-stack frames using a boolean phase marker — pushing `(right, False)`, `(node, True)`, `(left, False)` in exact reverse of `(Left, Node, Right)`.

```python
# Approach: Universal (node, expanded) Phase-Frame Stack
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def inorder_phase_stack(root):
    if root is None:
        return []
    out, stack = [], [(root, False)]
    while stack:
        node, expanded = stack.pop()
        if expanded:
            out.append(node.val)
        else:
            if node.right:
                stack.append((node.right, False))
            stack.append((node, True))
            if node.left:
                stack.append((node.left, False))
    return out


t = TreeNode(4, TreeNode(2, TreeNode(1), TreeNode(3)), TreeNode(6))
print(inorder_phase_stack(t))  # [1, 2, 3, 4, 6]

# Time Complexity: O(N) - each node expanded once and emitted once.
# Space Complexity: O(H) - heap stack bounded by tree height H.
```

```javascript
// Approach: Universal (node, expanded) Phase-Frame Stack
class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function inorderPhaseStack(root) {
    if (!root) return [];
    const out = [], stack = [[root, false]];
    while (stack.length) {
        const [node, expanded] = stack.pop();
        if (expanded) {
            out.push(node.val);
        } else {
            if (node.right) stack.push([node.right, false]);
            stack.push([node, true]);
            if (node.left) stack.push([node.left, false]);
        }
    }
    return out;
}

const t = new TreeNode(4, new TreeNode(2, new TreeNode(1), new TreeNode(3)), new TreeNode(6));
console.log(inorderPhaseStack(t));  // [ 1, 2, 3, 4, 6 ]

// Time Complexity: O(N) - linear visits.
// Space Complexity: O(H) - heap stack height H.
```

> **Interactive animation:** `q-inorder-explicit-stack`

2. Iterative Pre-Order Tree Traversal (Reverse-Child Push Stack)

```text
Convert recursive Pre-Order traversal (Root, Left, Right) into a simple explicit stack loop
without needing phase booleans — pushing RIGHT before LEFT so LEFT pops first!
Example: [4, 2, 6, 1, 3] -> [4, 2, 1, 3, 6]
```

#### 1. Simple Explicit Heap Stack (Push Right Then Left)

Because Pre-Order visits the root immediately before its children, a plain node stack works cleanly as long as you push children in reverse order (`right`, then `left`).

```python
# Approach: Simple Explicit Stack Pre-Order (Reverse Child Push)
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def preorder_iterative(root):
    if root is None:
        return []
    out, stack = [], [root]
    while stack:
        node = stack.pop()
        out.append(node.val)
        # Push right BEFORE left so LIFO stack pops left first!
        if node.right:
            stack.append(node.right)
        if node.left:
            stack.append(node.left)
    return out


t = TreeNode(4, TreeNode(2, TreeNode(1), TreeNode(3)), TreeNode(6))
print(preorder_iterative(t))  # [4, 2, 1, 3, 6]

# Time Complexity: O(N) - every node pushed and popped once.
# Space Complexity: O(H) - heap stack bounded by tree height H.
```

```javascript
// Approach: Simple Explicit Stack Pre-Order (Reverse Child Push)
class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function preorderIterative(root) {
    if (!root) return [];
    const out = [], stack = [root];
    while (stack.length) {
        const node = stack.pop();
        out.push(node.val);
        if (node.right) stack.push(node.right);
        if (node.left) stack.push(node.left);
    }
    return out;
}

const t = new TreeNode(4, new TreeNode(2, new TreeNode(1), new TreeNode(3)), new TreeNode(6));
console.log(preorderIterative(t));  // [ 4, 2, 1, 3, 6 ]

// Time Complexity: O(N) - every node pushed and popped once.
// Space Complexity: O(H) heap stack.
```

> **Interactive animation:** `q-preorder-explicit-stack`

3. Iterative Tower of Hanoi Using Explicit Phase Frames

```text
Convert recursive Tower of Hanoi (which makes TWO recursive calls with work in between)
into a 100% iterative loop using explicit phase-tagged stack frames!
Example: n = 3 -> 7 exact moves matching recursive hanoi(3, 'A', 'B', 'C')
```

#### 1. Explicit `(is_move, k, src, aux, dst)` Frame Stack

Pushes the 3 sub-tasks in exact **reverse** order onto an explicit heap stack: `(False, k-1, aux, src, dst)`, `(True, k, src, aux, dst)`, `(False, k-1, src, dst, aux)`!

```python
# Approach: Universal Explicit-Frame Iterative Tower of Hanoi
def hanoi_iterative(n, src="A", aux="B", dst="C"):
    moves = []
    # Frame: (direct_move_flag, disk_count, src, aux, dst)
    stack = [(False, n, src, aux, dst)]
    while stack:
        direct, k, s, a, d = stack.pop()
        if k == 0:
            continue
        if direct:
            moves.append(f"D{k}:{s}->{d}")
        else:
            # Push in exact REVERSE of recursive execution order!
            stack.append((False, k - 1, a, s, d))  # 3rd: move k-1 aux -> dst
            stack.append((True, k, s, a, d))       # 2nd: move disk k src -> dst
            stack.append((False, k - 1, s, d, a))  # 1st: move k-1 src -> aux
    return moves


print(hanoi_iterative(3))
# ['D1:A->C', 'D2:A->B', 'D1:C->B', 'D3:A->C', 'D1:B->A', 'D2:B->C', 'D1:A->C']

# Time Complexity: O(2^N) - emits all 2^N - 1 moves.
# Space Complexity: O(N) - explicit heap stack depth bounded by 3N.
```

```javascript
// Approach: Universal Explicit-Frame Iterative Tower of Hanoi
function hanoiIterative(n, src = "A", aux = "B", dst = "C") {
    const moves = [];
    const stack = [[false, n, src, aux, dst]];
    while (stack.length) {
        const [direct, k, s, a, d] = stack.pop();
        if (k === 0) continue;
        if (direct) {
            moves.push(`D${k}:${s}->${d}`);
        } else {
            stack.push([false, k - 1, a, s, d]);
            stack.push([true, k, s, a, d]);
            stack.push([false, k - 1, s, d, a]);
        }
    }
    return moves;
}

console.log(hanoiIterative(3));
// [ 'D1:A->C', 'D2:A->B', 'D1:C->B', 'D3:A->C', 'D1:B->A', 'D2:B->C', 'D1:A->C' ]

// Time Complexity: O(2^N) - emits all 2^N - 1 disk moves.
// Space Complexity: O(N) heap stack.
```

> **Interactive animation:** `q-hanoi-explicit-stack`

---

<a id="38-stack-limits-memory-overhead-and-performance"></a>

## 38. Stack Limits, Memory Overhead & Performance Profiling

### Theory

- **Python Default** `1,000 frames (sys.getrecursionlimit())` <!-- bad -->
- **Node/V8 Default** `~10,000 frames (varies by locals)` <!-- ok -->
- **OS C-Stack** `~8 MB Linux / 1 MB Windows` <!-- ok -->

Understanding exact runtime limits and frame memory anatomy saves you from mysterious crashes in production services and competitive programming judges.

1. **What Lives Inside One Stack Frame:** Every call allocates space for: (a) return instruction pointer, (b) saved frame pointer/registers, (c) parameter references, and (d) local variables & temporary evaluation slots. A Python frame object is relatively heavy (~200–400 bytes), whereas a compiled C frame with 2 ints can be just 32 bytes.
2. **Why V8 Stack Depth Depends on Local Variables:** In JavaScript (V8), there is no fixed frame counter — instead, there is a fixed byte size (~1 MB stack). A tiny recursive function with 1 argument may reach ~13,000 calls, whereas a recursive function with 15 local variables may overflow at ~3,000 calls!
3. **Python's `sys.setrecursionlimit(k)` Danger:** Raising Python's limit to `50000` only lifts Python's *software* safety guard — if the underlying OS C-thread stack (~8 MB on Linux, 1 MB on Windows/macOS threads) runs out first, Python doesn't throw a catchable `RecursionError`: it **hard-crashes the entire process with a Segmentation Fault (SIGSEGV)**!
4. **The Three Hidden Performance Killers in Recursion:**
   - **Per-call slicing (`arr[1:]`, `s[1:]`):** Turns `O(N)` into `O(N^2)`.
   - **Duplicate calls without caching (`f(n//2) + f(n//2)`):** Turns `O(log N)` into `O(N)`, or `O(N)` into `O(2^N)`.
   - **Unbounded `@lru_cache(maxsize=None)` Memory Leaks:** Caching calls on a long-lived web server method or passing `self` as a cache key retains objects in RAM forever! Always bound `maxsize` or keep `@lru_cache` strictly on **local inner helper functions** that get garbage-collected when the outer call returns!

#### Stack Limit Comparison Across Runtimes

```text
1. Python (CPython)   : Soft limit = 1,000 frames (sys.getrecursionlimit()); hard C-stack crash if raised too high!
2. Node.js / V8       : ~1 MB stack -> ~8,000–13,000 small frames (RangeError: Maximum call stack size exceeded).
3. JVM / Java         : Default -Xss512k..1m -> ~5,000–10,000 frames (StackOverflowError).
4. C / C++ / Rust     : OS stack (~8 MB Linux, 1 MB Windows) -> ~100,000+ tiny frames; crashes with SIGSEGV if exceeded.
```

> **Analogy** 🎬
>
> **Picture it — Raising a bridge's weight-limit sign without strengthening the steel**
>
> Calling `sys.setrecursionlimit(100000)` in Python is like crossing out *"Max 5 Tons"* on a bridge sign and painting *"Max 500 Tons"*. The sign stops warning you, but the bridge (OS stack) still collapses cleanly into a Segmentation Fault!

> **Interactive animation:** `rec-stack-anatomy`

```python
# Inspect Python's actual recursion limit and demonstrate safe inner-function caching
import sys
from functools import lru_cache

print("Default Python recursion limit:", sys.getrecursionlimit())  # Default Python recursion limit: 1000


def safe_cached_solve(n):
    # Inner cache lives ONLY for this single call -> zero long-term memory leak!
    @lru_cache(maxsize=None)
    def dp(k):
        if k <= 1:
            return k
        return dp(k - 1) + dp(k - 2)

    ans = dp(n)
    info = dp.cache_info()
    return ans, info.hits, info.misses


print("Result, hits, misses:", safe_cached_solve(20))  # Result, hits, misses: (6765, 18, 21)
```

```javascript
// Measure actual V8/Node call stack limit and demonstrate leak-free inner-closure caching
function safeCachedSolve(n) {
    // Inner Map lives ONLY for this call -> automatically garbage-collected on return!
    const memo = new Map();
    let hits = 0, misses = 0;

    function dp(k) {
        if (memo.has(k)) {
            hits++;
            return memo.get(k);
        }
        misses++;
        const ans = k <= 1 ? k : dp(k - 1) + dp(k - 2);
        memo.set(k, ans);
        return ans;
    }

    return [dp(n), hits, misses];
}

console.log("Result, hits, misses:", safeCachedSolve(20));  // Result, hits, misses: [ 6765, 18, 21 ]
```

- **Strength — Local inner `@lru_cache` gives instant memoization with automatic garbage collection.** Knowing `cache_info()` lets you profile cache hit rates directly.
- **Weakness — Blind recursion on unbounded external data.** Always check worst-case depth (`N <= 500`? Safe in Python. `N = 100,000`? Use iteration or balanced D&C!).

> **Warning**
>
> Never decorate an instance method (`class Solver: @lru_cache def dfs(self, i)`) in production code — the cache holds strong references to every `self` instance ever created, causing a classic memory leak! Use an inner helper closure inside the method instead.

### Questions

1. Compare Memory & Speed of Slicing vs Index Passing vs Iteration

```text
Compute the sum of an array of integers using:
(a) Index-based recursion (O(N) time, O(N) stack), and
(b) Iterative loop (O(N) time, O(1) space), and verify safe handling for N = 5000.
Example: sum(1..5000) -> 12502500
```

#### 1. Divide-and-Conquer Balanced Sum (`O(log N)` Stack Depth!)

Surprising pro trick: if you MUST stay recursive on `N = 5,000` elements in Python (past the 1,000-frame limit!), splitting the range in **half** uses only **`ceil(log2(5000)) = 13` stack frames** instead of 5,000!

```python
# Approach: Balanced Halving Recursion (Only 13 Stack Frames for N = 5,000!)
# Contract: sum_dnc(arr, lo, hi) sums arr[lo..hi] in O(log N) stack depth.
def sum_dnc(arr, lo=0, hi=None):
    if not arr:
        return 0
    if hi is None:
        hi = len(arr) - 1
    if lo == hi:
        return arr[lo]
    mid = (lo + hi) // 2
    return sum_dnc(arr, lo, mid) + sum_dnc(arr, mid + 1, hi)


big = list(range(1, 5001))
print(sum_dnc(big))  # 12502500 (runs in 13 stack frames — zero RecursionError!)

# Time Complexity: O(N) - 2N - 1 total nodes, O(1) addition each.
# Space Complexity: O(log N) - ONLY 13 frames for 5,000 items (30 frames for 1 billion!).
```

```javascript
// Approach: Balanced Halving Recursion (O(log N) Stack Depth)
function sumDnc(arr, lo = 0, hi = arr.length - 1) {
    if (arr.length === 0) return 0;
    if (lo === hi) return arr[lo];
    const mid = (lo + hi) >> 1;
    return sumDnc(arr, lo, mid) + sumDnc(arr, mid + 1, hi);
}

const big = Array.from({ length: 5000 }, (_, i) => i + 1);
console.log(sumDnc(big));  // 12502500

// Time Complexity: O(N) - linear total work.
// Space Complexity: O(log N) - logarithmic call stack height.
```

> **Interactive animation:** `q-linear-vs-log-stack`

2. Leak-Free Inner-Function Memoization & Cache Hit-Rate Profiling

```text
Write a reusable solver class whose method uses an INNER local memo cache (garbage-collected
after every call) instead of a leaking method-level cache, and report exact cache hits & misses.
Example: solver.ways(15) -> (answer=987, hits=13, misses=16)
```

#### 1. Request-Scoped Local Cache With Hit/Miss Telemetry

Keeping the cache strictly inside `ways(n)` ensures zero `self`-reference retention between requests while still delivering full `O(N)` memoization speedup.

```python
# Approach: Request-Scoped Inner Memo Cache (Zero Memory Leak!)
from functools import lru_cache

class StairSolver:
    def ways(self, n):
        # Local closure cache dies automatically when ways() returns!
        @lru_cache(maxsize=None)
        def dp(k):
            if k <= 1:
                return 1
            return dp(k - 1) + dp(k - 2)

        ans = dp(n)
        info = dp.cache_info()
        return ans, info.hits, info.misses


solver = StairSolver()
print(solver.ways(15))  # (987, 13, 16)
print(solver.ways(10))  # (89, 8, 11)

# Time Complexity: O(N) - linear unique states.
# Space Complexity: O(N) transient during call; O(0) retained after return!
```

```javascript
// Approach: Request-Scoped Inner Memo Cache (Zero Memory Leak!)
class StairSolver {
    ways(n) {
        const memo = new Map();
        let hits = 0, misses = 0;
        function dp(k) {
            if (memo.has(k)) { hits++; return memo.get(k); }
            misses++;
            const ans = k <= 1 ? 1 : dp(k - 1) + dp(k - 2);
            memo.set(k, ans);
            return ans;
        }
        return [dp(n), hits, misses];
    }
}

const solver = new StairSolver();
console.log(solver.ways(15));  // [ 987, 13, 16 ]
console.log(solver.ways(10));  // [ 89, 8, 11 ]

// Time Complexity: O(N) - linear unique states.
// Space Complexity: O(N) transient, immediately GC-eligible on return.
```

> **Interactive animation:** `q-cache-leak-profile`

3. Guarding Structural Recursion Against Untrusted Deep JSON Payloads

```text
Validate an untrusted nested JSON-like object by rejecting any structure nested deeper than
max_depth (preventing stack-overflow DoS attacks) while counting total scalar leaves.
Example: {"a": {"b": [1, 2]}}, max_depth = 4 -> 2; max_depth = 1 -> error
```

#### 1. Explicit `max_depth` Defensive Guard

Checks `if depth > max_depth` BEFORE descending into child dicts/lists so malicious 5,000-deep payloads fail cleanly in microseconds instead of crashing the server!

```python
# Approach: Defensive max_depth Guard for Untrusted Nested Data
def count_leaves_safe(obj, max_depth=16, depth=0):
    if depth > max_depth:
        raise ValueError(f"Payload too deep (limit={max_depth})")
    if isinstance(obj, dict):
        return sum(count_leaves_safe(v, max_depth, depth + 1) for v in obj.values())
    if isinstance(obj, list):
        return sum(count_leaves_safe(v, max_depth, depth + 1) for v in obj)
    return 1


payload = {"a": {"b": [1, 2]}, "c": 3}
print(count_leaves_safe(payload, max_depth=4))  # 3
try:
    count_leaves_safe(payload, max_depth=1)
except ValueError as e:
    print(e)  # Payload too deep (limit=1)

# Time Complexity: O(N) up to max_depth.
# Space Complexity: O(min(D, max_depth)) - immune to stack-overflow DoS.
```

```javascript
// Approach: Defensive maxDepth Guard for Untrusted Nested Data
function countLeavesSafe(obj, maxDepth = 16, depth = 0) {
    if (depth > maxDepth) throw new Error(`Payload too deep (limit=${maxDepth})`);
    if (Array.isArray(obj)) {
        return obj.reduce((acc, v) => acc + countLeavesSafe(v, maxDepth, depth + 1), 0);
    }
    if (obj !== null && typeof obj === "object") {
        return Object.values(obj).reduce((acc, v) => acc + countLeavesSafe(v, maxDepth, depth + 1), 0);
    }
    return 1;
}

const payload = { a: { b: [1, 2] }, c: 3 };
console.log(countLeavesSafe(payload, 4));  // 3
try {
    countLeavesSafe(payload, 1);
} catch (e) {
    console.log(e.message);  // Payload too deep (limit=1)
}

// Time Complexity: O(N) within safe depth.
// Space Complexity: O(min(D, maxDepth)) - call stack depth capped by maxDepth, preventing stack overflow.
```

> **Interactive animation:** `q-untrusted-depth-guard`

4. Safe Depth-Bounded Recursive Folder Size Sum (Preventing Stack Overflow)

```text
Given a nested dictionary representing a folder tree (integers = file sizes, dicts = subfolders),
compute total size while raising a clear ValueError if nesting exceeds max_depth.
Example: {"a": 10, "sub": {"b": 20}}, max_depth = 3 -> 30
```

#### 1. Depth-Guarded Structural Sum

Tracks `depth` downward and fails fast with a controlled error before OS/runtime stack overflow can ever happen.

```python
# Approach: Depth-Guarded Tree Aggregation
# Contract: folder_size(node, depth, max_depth) sums file sizes safely up to max_depth.
def folder_size(node, depth=0, max_depth=3):
    if depth > max_depth:
        raise ValueError(f"Nesting exceeded max_depth={max_depth}")
    if isinstance(node, int):
        return node
    return sum(folder_size(child, depth + 1, max_depth) for child in node.values())


fs = {"readme": 10, "src": {"main": 25, "util": {"math": 15}}}
print(folder_size(fs, max_depth=4))  # 50
try:
    folder_size(fs, max_depth=1)
except ValueError as err:
    print(err)  # Nesting exceeded max_depth=1

# Time Complexity: O(N) - visits every file and folder up to max_depth.
# Space Complexity: O(min(D, max_depth)) - strictly capped call stack height.
```

```javascript
// Approach: Depth-Guarded Tree Aggregation
function folderSize(node, depth = 0, maxDepth = 3) {
    if (depth > maxDepth) {
        throw new Error(`Nesting exceeded maxDepth=${maxDepth}`);
    }
    if (typeof node === "number") return node;
    let total = 0;
    for (const child of Object.values(node)) {
        total += folderSize(child, depth + 1, maxDepth);
    }
    return total;
}

const fs = { readme: 10, src: { main: 25, util: { math: 15 } } };
console.log(folderSize(fs, 0, 4));  // 50
try {
    folderSize(fs, 0, 1);
} catch (err) {
    console.log(err.message);  // Nesting exceeded maxDepth=1
}

// Time Complexity: O(N) - sums all entries within safe depth.
// Space Complexity: O(min(D, maxDepth)) - bounded stack depth.
```

> **Interactive animation:** `q-depth-guard-overflow`
---

<a id="39-functional-recursion-patterns"></a>

## 39. Functional Recursion: Folds, Unfolds & Fixed-Point Combinators

### Theory

- **Fold (Catamorphism)** `Collapse structure -> value` <!-- great -->
- **Unfold (Anamorphism)** `Expand seed -> structure` <!-- good -->
- **Y-Combinator** `Recursion without named functions` <!-- ok -->

In functional programming, you rarely write raw recursive loops by hand because almost every structural recursion falls into two universal higher-order abstractions — **Fold (reduce)** and **Unfold (generate)** — and even recursion itself can be derived mathematically from pure anonymous lambdas!

1. **Fold / Catamorphism (Tearing Down a Structure):** Collapses a recursive data structure into a single value by replacing the base case with `init` and each recursive step with a combining function `fn(acc, elem)`.
   - `fold_left` (Python `functools.reduce`, JS `Array.prototype.reduce`) corresponds to **Top-Down Tail Recursion** (`f(f(f(init, a), b), c)`).
   - `fold_right` corresponds to **Bottom-Up Post-Work Recursion** (`f(a, f(b, f(c, init)))`).
2. **Unfold / Anamorphism (Building Up a Structure):** The exact dual of Fold! Given a seed value `s` and a step function `step(s) -> (emit_val, next_seed) | None`, Unfold recursively generates a lazy stream or list (`yield` / `yield from` in Python; `function*` / `yield*` in JavaScript).
3. **Lazy Recursive Generators (`yield from` / `yield*`):** Walking a massive nested tree or directory with a recursive generator yields one item at a time on demand — computing only as many nodes as the consumer asks for!
4. **The Fixed-Point (Z / Y) Combinator Intuition:** Can an anonymous lambda call itself if it has no name? Yes! Pass the function *to itself* as an argument (`self(self, n - 1)`), and abstract that self-application pattern into a helper `Z(maker)` (the strict-language **Z-combinator**). It proves mathematically that recursion is not even a primitive requirement of computation — anonymous functions alone are Turing-complete!

#### Fold vs Unfold Duality

```text
FOLD (Catamorphism):    [1, 2, 3, 4]  ---(combine +)--->  10       (Structure -> Single Value)
UNFOLD (Anamorphism):   4             ---(step n-1)---->  [4,3,2,1] (Single Seed -> Structure)
```

> **Analogy** 🎬
>
> **Picture it — Folding an accordion vs pulling it open**
>
> **Fold** squeezes an entire list or tree down into a single summary number (like sum, max, or depth). **Unfold** takes a single seed (like `n = 5` or a root directory path) and stretches it outward into a stream of values on demand.

> **Interactive animation:** `rec-fold-unfold-gen`

```python
# Lazy recursive generator (yield from) + Strict Z-combinator anonymous factorial
def walk_leaves(nested):
    if isinstance(nested, list):
        for item in nested:
            yield from walk_leaves(item)
    else:
        yield nested


print("Lazy leaves:", list(walk_leaves([1, [2, [3, 4]], 5])))  # Lazy leaves: [1, 2, 3, 4, 5]

# Strict Z-combinator: recursion using ZERO named recursive references!
Z = lambda f: (lambda x: f(lambda v: x(x)(v)))(lambda x: f(lambda v: x(x)(v)))
fact_anon = Z(lambda self_fn: lambda n: 1 if n <= 1 else n * self_fn(n - 1))
print("Anonymous Z-combinator 5!:", fact_anon(5))  # Anonymous Z-combinator 5!: 120
```

```javascript
// Lazy recursive generator (yield*) + Strict Z-combinator anonymous factorial
function* walkLeaves(nested) {
    if (Array.isArray(nested)) {
        for (const item of nested) yield* walkLeaves(item);
    } else {
        yield nested;
    }
}

console.log("Lazy leaves:", [...walkLeaves([1, [2, [3, 4]], 5])]);  // Lazy leaves: [ 1, 2, 3, 4, 5 ]

// Strict Z-combinator: recursion using ZERO named recursive references!
const Z = (f) => ((x) => f((v) => x(x)(v)))((x) => f((v) => x(x)(v)));
const factAnon = Z((selfFn) => (n) => (n <= 1 ? 1 : n * selfFn(n - 1)));
console.log("Anonymous Z-combinator 5!:", factAnon(5));  // Anonymous Z-combinator 5!: 120
```

- **Strength — `yield from` / `yield*` lets you stop searching a million-node tree after finding the first 3 matches!** Folds eliminate boilerplate recursion across lists and trees.
- **Weakness — Deeply nested `yield from` chains still occupy Python/JS call frames** (depth equals nesting depth `D`).

> **Key idea**
>
> Whenever a problem asks *"find the first `k` valid elements in a huge recursive structure"*, writing a **lazy recursive generator (`yield` / `yield from`)** lets the caller pull `next()` just `k` times and stop immediately without building the entire output array!

### Questions

1. Lazy Recursive Generator to Flatten Arbitrarily Nested Lists on Demand

```text
Write a recursive generator flatten_gen(nested) that yields scalar leaves lazily
from arbitrarily nested arrays, allowing a caller to take just the first k values.
Example: nested = [1, [2, [3, 4], 5], [6]], take first 3 -> [1, 2, 3]
```

#### 1. Recursive Delegation Generator (`yield from` / `yield*`)

Uses `yield from` (Python) and `yield*` (JavaScript) to pause execution at every single leaf without materializing the full flattened list.

```python
# Approach: Lazy Recursive Generator (yield from)
# Contract: flatten_gen(item) lazily yields each non-list leaf in left-to-right order.
def flatten_gen(item):
    if isinstance(item, list):
        for child in item:
            yield from flatten_gen(child)
    else:
        yield item


data = [1, [2, [3, 4], 5], [6]]
gen = flatten_gen(data)
first_three = [next(gen) for _ in range(3)]
print("First 3:", first_three)       # First 3: [1, 2, 3]
print("All:    ", list(flatten_gen(data)))  # All:     [1, 2, 3, 4, 5, 6]

# Time Complexity: O(K + D) to produce the first K leaves (never visits unrequested branches!).
# Space Complexity: O(D) - generator frame stack equals nesting depth D.
```

```javascript
// Approach: Lazy Recursive Generator (yield*)
function* flattenGen(item) {
    if (Array.isArray(item)) {
        for (const child of item) {
            yield* flattenGen(child);
        }
    } else {
        yield item;
    }
}

const data = [1, [2, [3, 4], 5], [6]];
const gen = flattenGen(data);
const firstThree = [gen.next().value, gen.next().value, gen.next().value];
console.log("First 3:", firstThree);        // First 3: [ 1, 2, 3 ]
console.log("All:    ", [...flattenGen(data)]);  // All:     [ 1, 2, 3, 4, 5, 6 ]

// Time Complexity: O(K + D) to lazily pull K items.
// Space Complexity: O(D) - generator call stack depth D.
```

> **Interactive animation:** `q-lazy-flatten-gen`

2. Implement Recursive `fold_left` (Top-Down) & `fold_right` (Bottom-Up)

```text
Implement fold_left(fn, init, arr) and fold_right(fn, init, arr) recursively and compare
their outputs on a non-associative operator like string grouping `f"({a}-{b})"`.
Example: arr = ["a", "b", "c"], init = "0" -> fold_left: "(((0-a)-b)-c)", fold_right: "(a-(b-(c-0)))"
```

#### 1. Top-Down `fold_left` vs Bottom-Up `fold_right`

Shows directly why `fold_left` is parameterized tail recursion (associating left-to-right) while `fold_right` is post-work functional recursion (associating right-to-left)!

```python
# Approach: Recursive Catamorphisms (fold_left vs fold_right)
def fold_left(fn, acc, arr, i=0):
    if i == len(arr):
        return acc
    return fold_left(fn, fn(acc, arr[i]), arr, i + 1)


def fold_right(fn, init, arr, i=0):
    if i == len(arr):
        return init
    return fn(arr[i], fold_right(fn, init, arr, i + 1))


combine = lambda x, y: f"({x}-{y})"
print("fold_left: ", fold_left(combine, "0", ["a", "b", "c"]))   # fold_left:  (((0-a)-b)-c)
print("fold_right:", fold_right(combine, "0", ["a", "b", "c"]))  # fold_right: (a-(b-(c-0)))

# Time Complexity: O(N) calls (O(N^2) for nested string demo, O(N) for arithmetic ops).
# Space Complexity: O(N) - recursion depth N.
```

```javascript
// Approach: Recursive Catamorphisms (foldLeft vs foldRight)
function foldLeft(fn, acc, arr, i = 0) {
    if (i === arr.length) return acc;
    return foldLeft(fn, fn(acc, arr[i]), arr, i + 1);
}

function foldRight(fn, init, arr, i = 0) {
    if (i === arr.length) return init;
    return fn(arr[i], foldRight(fn, init, arr, i + 1));
}

const combine = (x, y) => `(${x}-${y})`;
console.log("foldLeft: ", foldLeft(combine, "0", ["a", "b", "c"]));   // foldLeft:  (((0-a)-b)-c)
console.log("foldRight:", foldRight(combine, "0", ["a", "b", "c"]));  // foldRight: (a-(b-(c-0)))

// Time Complexity: O(N) recursive calls.
// Space Complexity: O(N) - stack depth N.
```

> **Interactive animation:** `q-fold-left-vs-right`

3. Recursive `unfold` Generator & Anonymous Z-Combinator Power Function

```text
Implement:
(a) a generic lazy recursive `unfold(seed, step)` generator producing the Collatz sequence from 6, and
(b) an anonymous `pow2(n)` computing 2^n using the strict Z-combinator with ZERO named recursive calls!
Example: unfold Collatz(6) -> [6, 3, 10, 5, 16, 8, 4, 2, 1]; Z-combinator pow2(8) -> 256
```

#### 1. Anamorphism `unfold` + Strict Z-Combinator

Demonstrates both the exact dual of `fold` (`unfold`) and nameless recursion via self-application!

```python
# Approach: Recursive Unfold (Anamorphism) + Strict Z-Combinator
def unfold(seed, step):
    nxt = step(seed)
    if nxt is None:
        return
    val, next_seed = nxt
    yield val
    yield from unfold(next_seed, step)


def collatz_step(n):
    if n is None:
        return None
    if n == 1:
        return (1, None)
    return (n, n // 2 if n % 2 == 0 else 3 * n + 1)


print("Collatz(6):", list(unfold(6, collatz_step)))  # Collatz(6): [6, 3, 10, 5, 16, 8, 4, 2, 1]

# Strict Z-combinator computing 2^n anonymously
Z = lambda f: (lambda x: f(lambda v: x(x)(v)))(lambda x: f(lambda v: x(x)(v)))
pow2 = Z(lambda self_fn: lambda n: 1 if n == 0 else 2 * self_fn(n - 1))
print("Z pow2(8):", pow2(8))  # Z pow2(8): 256

# Time Complexity: O(K) where K is emitted stream length (O(N) for pow2).
# Space Complexity: O(K) generator stack depth.
```

```javascript
// Approach: Recursive Unfold (Anamorphism) + Strict Z-Combinator
function* unfold(seed, step) {
    const nxt = step(seed);
    if (nxt === null) return;
    const [val, nextSeed] = nxt;
    yield val;
    yield* unfold(nextSeed, step);
}

const collatzStep = (n) => {
    if (n === null) return null;
    if (n === 1) return [1, null];
    return [n, n % 2 === 0 ? n / 2 : 3 * n + 1];
};

console.log("Collatz(6):", [...unfold(6, collatzStep)]);
// Collatz(6): [ 6, 3, 10, 5, 16, 8, 4, 2, 1 ]

const Z = (f) => ((x) => f((v) => x(x)(v)))((x) => f((v) => x(x)(v)));
const pow2 = Z((selfFn) => (n) => (n === 0 ? 1 : 2 * selfFn(n - 1)));
console.log("Z pow2(8):", pow2(8));  // Z pow2(8): 256

// Time Complexity: O(K) for unfold stream; O(N) for pow2.
// Space Complexity: O(K) generator frames.
```

> **Interactive animation:** `q-unfold-and-zcomb`

<a id="unit-8"></a>

## Unit 8 — Reference Mastery: Mental Models, Tips, Cheat Sheet & Playbook

Everything you need to recognize any recursion problem in seconds, draw the exact right mental model on paper, recall clean templates, and pick the optimal strategy under pressure.

---

<a id="40-visual-mental-model-gallery"></a>

## 40. Visual Mental Model Gallery: Problem Type to Diagram

### Theory

- **10 Archetypes** `Problem Type -> Exact Diagram` <!-- great -->
- **Golden Habit** `Draw N = 2 or 3 before coding` <!-- great -->

Use this gallery whenever you read a new problem statement. Match the problem's structure to one of the **10 archetypes** below, sketch **2–3 levels** of its exact diagram, and let the diagram hand you the parameters, base case, and recurrence!

#### The 10 Recursion Archetypes & Their Exact Mental Models

1. **Linear Chain (`f(n - 1)`, `f(arr, i + 1)`):** Draw a **Vertical Call Stack** (boxes stacked upward) to see whether your work belongs in Pre-Work (going down) or Post-Work (coming back up).
2. **Two-Pointer Shrink (`f(s, l + 1, r - 1)`):** Draw an **Array with Two Bookmarks** moving inward until `l >= r`. Zero slicing, `O(1)` per call.
3. **Linked List (`head + head.next`):** Draw a **Box-Reduction Diagram** isolating `head` on the left and a black-box `"already solved tail"` on the right, always assigning `head.next = f(head.next)`.
4. **Binary Tree Top-Down (`dfs(node, info_from_parent)`):** Draw arrows pointing **DOWN** from parent to children carrying bounds (`lo, hi`), `depth`, or `remaining_sum`.
5. **Binary Tree Bottom-Up (`dfs(node) -> tuple`):** Draw arrows pointing **UP** from left and right children carrying one summary tuple (`height`, `(rob, skip)`, `(h, diam)`).
6. **Divide & Conquer (`f(lo, mid)` + `f(mid + 1, hi)`):** Draw a **Split-and-Merge Diamond** — divide into disjoint halves on the way down, merge/count cross-boundary pairs on the way up (`O(log N)` stack height).
7. **Subsets & Combinations (`Pick/Skip` or `for j in start..n-1`):** Draw a **Decision Tree** where **edges are choices** (`pick x` vs `skip x`, or `append nums[j]`). Keep `start` moving right so unordered duplicates never appear.
8. **Permutations (`for i in 0..n-1` with `used[]` or `swap(idx, j)`):** Draw a **Slot-Filling Tree** with `N` branches at level 0, `N - 1` at level 1, ..., `1` at level `N - 1` (`N!` leaves).
9. **Grid / Graph DFS (`(r, c)` or `node`):** Draw a **2D Grid / Node Graph with State Colors** — decide upfront: **permanent mark** (Flood Fill / Islands) vs **temporary mark + undo** (Word Search / Maze) vs **3-color White/Gray/Black** (Directed Graph Cycles).
10. **Memoized DP & Game Theory (`Tree -> DAG`):** Draw a **Recursion Tree**, circle two identical `f(state)` nodes, merge them into **one shared DAG node**, and list the minimal parameter tuple that uniquely determines future moves!

```text
Visual Compass — 1-Second Diagram Picker:
  1. Single sequence shrinking?            -> Call Stack Boxes / Two Bookmarks
  2. Linked list or tree?                  -> Box Reduction (Top-Down arrows vs Bottom-Up arrows)
  3. Splitting array into disjoint halves? -> Split-and-Merge Diamond (Master Theorem)
  4. "Generate all..." / "Can we place..." -> Decision Tree (Edges = Choices, Undo on Pop)
  5. "Count ways" / "Min/Max cost"?        -> Recursion Tree -> Circle Duplicates -> Memo DAG!
```

> **Interactive animation:** `rec-mental-model-gallery`

> **Key idea**
>
> Never stare at blank code trying to "feel" the recursion. Spending **45 seconds** sketching `N = 2` or `N = 3` with the matching diagram above cuts coding and debugging time in half.

---

<a id="41-recursion-tips-heuristics-and-interview-signals"></a>

## 41. Practical Tips, Heuristics & Interview Signals

### Theory

- **Input Size `N`** `Strongest clue to algorithm class` <!-- great -->
- **Parameter Hygiene** `Keep state minimal & immutable` <!-- good -->
- **Stack Safety** `Watch N > 500 in Python` <!-- bad -->

Experienced problem solvers read constraints and problem wording like X-rays. Apply these **12 battle-tested heuristics** before writing your first line of recursive code:

#### Reading Input Constraints (`N`) Like a Radar

1. **`N <= 10–11`:** Screams **Permutations (`O(N!)`)** or heavy **N-Queens / CSP Backtracking** (`10! = 3.6M`).
2. **`N <= 18–22`:** Screams **Subsets / Pick-Skip Backtracking (`O(2^N)`)** or **Bitmask Memoized Recursion (`O(N * 2^N)`)** (`2^20 ≈ 10^6`).
3. **`N <= 100–500`:** Screams **Interval DP (`O(N^3)`), 2D Memoized Recursion (`O(N^2)`), or Knapsack (`O(N * W)`)** — safely within Python's 1,000-frame recursion limit.
4. **`N <= 10^5–10^6`:** Linear recursion **WILL overflow Python's stack** (`RecursionError`). Use either **Balanced Divide & Conquer (`O(log N)` depth ≈ 20 frames)**, **Iterative Bottom-Up DP**, or an **Explicit Heap Stack**.

#### Coding & Problem-Solving Tips That Prevent Bugs

5. **Always Separate Wrapper From Inner Helper:** Keep the public function signature clean (`def solve(nums):`) and put the recursive helper `def dfs(i, ...):` inside it. That gives you clean access to `nums`, `res`, and `memo` without polluting the public API or risking mutable default arguments!
6. **Guard Invalid Base Cases BEFORE Indexing:** Write `if r < 0 or r >= R or c < 0 or c >= C:` or `if node is None:` as Line 1 of every recursive helper so null/bounds crashes become impossible.
7. **Prefer `<=` Over `==` in Decrementing Base Cases:** `if n <= 0:` is immune to jumping past zero when stepping by `-2` or `-coin`.
8. **Snapshot Mutable Paths Immediately:** Every `res.append(path)` should trigger an instant red alarm in your head — always write `res.append(path[:])` (Python) or `res.push([...path])` (JS).
9. **Think About "What Should This Function Return?" First:** Do not default to `void` + global mutation if a clean Functional return value works. Functional returns compose effortlessly and take 1 decorator to memoize.
10. **Watch Out for "Same-Value Duplicate" Bugs:** Whenever input can contain duplicate numbers (`[1, 2, 2]`), immediately ask: *"Do I need to sort first and skip same-level siblings (`j > start and nums[j] == nums[j-1]`)?"*
11. **Know When NOT to Use Recursion:** Avoid recursion for simple flat scans/accumulations (`sum`, `max`, linear search on `10^6` arrays), huge linear linked lists in production, or tight inner loops where frame overhead matters — plain loops are faster, safer, and just as clear.
12. **Interview Communication Script (3 Sentences That Impress):**
    - Sentence 1 (Contract): *"I'll define `dfs(state)` to return [exact meaning]."*
    - Sentence 2 (Recurrence & Base): *"Base cases are [X]; at each step I branch on [choices] and combine via [rule]."*
    - Sentence 3 (Complexity & Upgrade Path): *"Pure recursion is `O(...)` time and `O(...)` stack space; since `(state)` repeats, memoizing cuts time to `O(states * work)`."*

> **Interview**
>
> Interviewers rarely penalize starting with a clean recursive + memoized solution — what impresses them is immediately spotting **whether stack depth could overflow** on `N = 10^5` and explaining the 4-step translation to Bottom-Up DP or an explicit stack!

---

<a id="42-recursion-cheat-sheet"></a>

## 42. Recursion Cheat Sheet

### Theory

- **Quick Reference** `Templates, Complexities & Rules` <!-- great -->
- **Format** `Scannable Numbered Checklists` <!-- good -->

Keep this single-stop reference handy for review before coding sessions or interviews.

#### 1. The 5-Step Blueprint Checklist

1. **Contract:** Write one sentence defining what `f(state)` returns (or mutates).
2. **Diagram:** Draw `N = 2` or `N = 3` using the matching visual lens (Stack / Tree / Decision Tree / Box Reduction).
3. **Base Cases:** List smallest valid inputs AND invalid/empty boundaries (`None`, `i == n`, `rem < 0`, out-of-bounds).
4. **Recurrence:** Write Pre-Work → Recursive Call(s) (Leap of Faith) → Post-Work (combine or undo).
5. **Verify:** Check strict shrinking metric, copy snapshots (`path[:]`), and Time (`#calls * work`) / Space (`max depth`).

#### 2. Six Copy-Ready Canonical Code Templates

```python
# --- Template 1: Linear Index / Two-Pointer (O(N) time, O(N) stack, ZERO slicing) ---
def linear_index(arr, i=0):
    if i == len(arr):
        return 0
    return arr[i] + linear_index(arr, i + 1)


# --- Template 2: Subsets / Combinations (Start-Index Loop + Duplicate Skip) ---
def subsets_template(nums):
    nums = sorted(nums)
    res, path = [], []
    def dfs(start):
        res.append(path[:])
        for j in range(start, len(nums)):
            if j > start and nums[j] == nums[j - 1]:
                continue
            path.append(nums[j])
            dfs(j + 1)  # Use dfs(j) for unlimited reuse!
            path.pop()
    dfs(0)
    return res


# --- Template 3: Permutations (used[] array + Duplicate Skip) ---
def permute_template(nums):
    nums = sorted(nums)
    res, path, used = [], [], [False] * len(nums)
    def dfs():
        if len(path) == len(nums):
            res.append(path[:])
            return
        for i in range(len(nums)):
            if used[i] or (i > 0 and nums[i] == nums[i - 1] and not used[i - 1]):
                continue
            used[i] = True; path.append(nums[i])
            dfs()
            path.pop(); used[i] = False
    dfs()
    return res


# --- Template 4: Grid DFS (Uncomment restore line for Word Search; omit for Flood Fill) ---
def grid_template(grid, r, c):
    if r < 0 or r >= len(grid) or c < 0 or c >= len(grid[0]) or grid[r][c] == "#":
        return 0
    saved = grid[r][c]
    grid[r][c] = "#"
    total = 1
    for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
        total += grid_template(grid, r + dr, c + dc)
    # grid[r][c] = saved  # <-- Uncomment ONLY for backtracking path search!
    return total


# --- Template 5: Memoized Top-Down DP (Minimal State) ---
def memo_dp_template(n):
    memo = {}
    def dfs(state):
        if state <= 1:
            return state
        if state not in memo:
            memo[state] = dfs(state - 1) + dfs(state - 2)
        return memo[state]
    return dfs(n)


# --- Template 6: Universal Iterative Explicit Stack (Zero RecursionError!) ---
def iterative_dfs_template(root):
    if not root:
        return []
    out, stack = [], [(root, False)]
    while stack:
        node, expanded = stack.pop()
        if expanded:
            out.append(node["val"])
        else:
            stack.append((node, True))          # Post-order: move between R/L for In-order, after L for Pre-order
            if node.get("right"): stack.append((node["right"], False))
            if node.get("left"):  stack.append((node["left"], False))
    return out


print("T1:", linear_index([1, 2, 3, 4]))                                   # T1: 10
print("T2:", subsets_template([1, 2]))                                     # T2: [[], [1], [1, 2], [2]]
print("T3:", permute_template([1, 2]))                                     # T3: [[1, 2], [2, 1]]
print("T4:", grid_template([["1", "1"], ["#", "1"]], 0, 0))                # T4: 3
print("T5:", memo_dp_template(7))                                          # T5: 13
print("T6:", iterative_dfs_template({"val": 2, "left": {"val": 1}, "right": {"val": 3}}))  # T6: [1, 3, 2]
```

```javascript
// --- Template 1: Linear Index / Two-Pointer (O(N) time, O(N) stack, ZERO slicing) ---
function linearIndex(arr, i = 0) {
    if (i === arr.length) return 0;
    return arr[i] + linearIndex(arr, i + 1);
}

// --- Template 2: Subsets / Combinations (Start-Index Loop + Duplicate Skip) ---
function subsetsTemplate(nums) {
    const sorted = [...nums].sort((a, b) => a - b);
    const res = [], path = [];
    function dfs(start) {
        res.push([...path]);
        for (let j = start; j < sorted.length; j++) {
            if (j > start && sorted[j] === sorted[j - 1]) continue;
            path.push(sorted[j]);
            dfs(j + 1);  // Use dfs(j) for unlimited reuse!
            path.pop();
        }
    }
    dfs(0);
    return res;
}

// --- Template 3: Permutations (used[] array + Duplicate Skip) ---
function permuteTemplate(nums) {
    const sorted = [...nums].sort((a, b) => a - b);
    const res = [], path = [], used = new Array(sorted.length).fill(false);
    function dfs() {
        if (path.length === sorted.length) {
            res.push([...path]);
            return;
        }
        for (let i = 0; i < sorted.length; i++) {
            if (used[i] || (i > 0 && sorted[i] === sorted[i - 1] && !used[i - 1])) continue;
            used[i] = true; path.push(sorted[i]);
            dfs();
            path.pop(); used[i] = false;
        }
    }
    dfs();
    return res;
}

// --- Template 4: Grid DFS (Uncomment restore line for Word Search; omit for Flood Fill) ---
function gridTemplate(grid, r, c) {
    if (r < 0 || r >= grid.length || c < 0 || c >= grid[0].length || grid[r][c] === "#") return 0;
    const saved = grid[r][c];
    grid[r][c] = "#";
    let total = 1;
    for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
        total += gridTemplate(grid, r + dr, c + dc);
    }
    // grid[r][c] = saved; // <-- Uncomment ONLY for backtracking path search!
    return total;
}

// --- Template 5: Memoized Top-Down DP (Minimal State) ---
function memoDpTemplate(n) {
    const memo = {};
    function dfs(state) {
        if (state <= 1) return state;
        if (!(state in memo)) memo[state] = dfs(state - 1) + dfs(state - 2);
        return memo[state];
    }
    return dfs(n);
}

// --- Template 6: Universal Iterative Explicit Stack (Zero RangeError!) ---
function iterativeDfsTemplate(root) {
    if (!root) return [];
    const out = [], stack = [[root, false]];
    while (stack.length) {
        const [node, expanded] = stack.pop();
        if (expanded) {
            out.push(node.val);
        } else {
            stack.push([node, true]);
            if (node.right) stack.push([node.right, false]);
            if (node.left) stack.push([node.left, false]);
        }
    }
    return out;
}

console.log("T1:", linearIndex([1, 2, 3, 4]));                                        // T1: 10
console.log("T2:", subsetsTemplate([1, 2]));                                          // T2: [ [], [ 1 ], [ 1, 2 ], [ 2 ] ]
console.log("T3:", permuteTemplate([1, 2]));                                          // T3: [ [ 1, 2 ], [ 2, 1 ] ]
console.log("T4:", gridTemplate([["1", "1"], ["#", "1"]], 0, 0));                     // T4: 3
console.log("T5:", memoDpTemplate(7));                                                // T5: 13
console.log("T6:", iterativeDfsTemplate({ val: 2, left: { val: 1 }, right: { val: 3 } }));  // T6: [ 1, 3, 2 ]
```

#### 3. Complexity Quick-Lookup Reference

1. **`T(n) = T(n - 1) + O(1)`** (Linear recursion, linked list, factorial) → **Time `O(N)`, Space `O(N)`**.
2. **`T(n) = T(n / 2) + O(1)`** (Binary search, binary exponentiation) → **Time `O(log N)`, Space `O(log N)`**.
3. **`T(n) = T(n / 2) + O(n)`** (QuickSelect average — Master Theorem Case 3) → **Time `O(N)`, Space `O(log N)`**.
4. **`T(n) = 2T(n / 2) + O(1)`** (Binary tree traversal, balanced max — Master Case 1) → **Time `O(N)`, Space `O(log N)`** (`O(N)` skewed).
5. **`T(n) = 2T(n / 2) + O(n)`** (Merge Sort, Counting Inversions — Master Case 2) → **Time `O(N log N)`, Space `O(N)`** (merge) / `O(log N)` (stack).
6. **`T(n) = 2T(n - 1) + O(1)`** (Tower of Hanoi, Subsets, Pick/Skip) → **Time `O(2^N)`** (`O(N * 2^N)` with leaf copy), **Space `O(N)`**.
7. **`T(n) = N * T(n - 1)`** (Permutations, N-Queens unpruned) → **Time `O(N * N!)`**, **Space `O(N)`**.
8. **Memoized Recursion (`S` distinct states, `W` local work per state)** → **Time `O(S * W)`, Space `O(S + max_depth)`**.

#### 4. The 4-Step Recursion-to-Iteration & DP Conversion Rules

1. **Tail Recursion (`return f(next_args)`):** Rewrite directly as a `while` loop updating `args` in place (`O(1)` space).
2. **General Recursion / Tree Traversals:** Push `(state, expanded_bool)` frames onto an explicit heap `stack = []`, pushing child frames in **reverse** execution order.
3. **Deep Functional / Mutual Recursion in Py/JS:** Return zero-arg thunk closures (`lambda: f(...)`) to a 4-line `trampoline` driver loop (`O(1)` hardware stack).
4. **Memoized Recursion → Bottom-Up DP:** Create `dp` array matching state dimensions → seed base cases → loop opposite to dependency direction → compress to rolling row if `dp[i]` only reads `dp[i + 1]`.

---

<a id="43-pattern-recognition-and-decision-playbook"></a>

## 43. Pattern-Recognition & Decision Playbook

### Theory

- **How to Use** `Match cue -> Pick pattern -> Know why` <!-- great -->

When you encounter a new problem, scan this numbered decision playbook from top to bottom and match the exact structural cue:

1. **When you see** *"return ALL subsets / combinations / ways to partition"* (unordered output, `N <= 20`) → **reach for Start-Index Backtracking (`for j in range(start, n)`)** because passing `j + 1` (single use) or `j` (unlimited reuse) prevents duplicate orderings automatically without a hash set.
2. **When you see** *"return ALL orderings / arrangements / permutations"* (`N <= 10`) → **reach for Permutations Backtracking (`used[]` looping `0..n-1` or in-place `swap(idx, j)`)** because order matters so every unused element remains eligible at every slot.
3. **When you see** *"duplicate elements in input, unique combinations/subsets/permutations in output"* → **reach for Sort First + Same-Level Sibling Skip (`j > start and nums[j] == nums[j-1]` or `not used[i-1]`)** because sorting groups identical choices side-by-side so you prune duplicate subtrees at `O(1)` cost.
4. **When you see** *"cut a string into valid pieces (palindromes, IP octets, dictionary words)"* → **reach for Prefix-Cut Backtracking (`for end in range(start, n): if valid(s[start:end+1]): dfs(end + 1)`)** because each call simply places the next scissor cut.
5. **When you see** *"place items on a board under row/col/diagonal/box rules (N-Queens, Sudoku)"* → **reach for CSP Row/Cell Backtracking + `O(1)` Conflict Sets (`cols`, `r - c`, `r + c`, `box`)** because proactive `O(1)` pruning eliminates invalid branches before recursing.
6. **When you see** *"connected regions / islands / paint fill on a 2D grid"* → **reach for Grid DFS with PERMANENT Visited Marking** because no cell ever needs to be revisited by a second path (`O(R * C)` time).
7. **When you see** *"find a word / Hamiltonian path / non-overlapping route on a 2D grid"* → **reach for Grid Backtracking with TEMPORARY Mark + Restore on Unwind** because a cell that fails on path A may be required by path B.
8. **When you see** *"binary tree property needing ancestor info (BST bounds, root-to-leaf path sum)"* → **reach for Top-Down Parameterized Tree Recursion** because each parent passes updated constraints downward in `O(1)`.
9. **When you see** *"binary tree property needing subtree summaries (height, diameter, House Robber III, LCA)"* → **reach for Bottom-Up Multi-Value Post-Order Returns** because returning a small tuple `(a, b)` computes everything in one single `O(N)` pass instead of `O(N^2)`.
10. **When you see** *"detect cycle or order dependencies in a directed graph"* → **reach for 3-Color DFS (`0=white, 1=gray on-stack, 2=black done`)** because a back-edge to a `1` (Gray) node distinguishes a true cycle from a harmless diamond DAG!
11. **When you see** *"count pairs `(i, j)` with `i < j` and an ordering condition (inversions, reverse pairs)"* → **reach for Merge Sort Divide & Conquer** because sorted left and right halves let you count all cross-boundary pairs in `O(N)` per level (`O(N log N)` total).
12. **When you see** *"nested brackets, arithmetic precedence, JSON, or AST evaluation"* → **reach for Single-Cursor Recursive Descent Parsing** because each grammar rule becomes one small function advancing a shared pointer in `O(N)` time.
13. **When you see** *"count ways / min cost / max score"* AND two branches can reach the exact same remaining state → **reach for Functional Recursion + Memoization (`Tree -> DAG`)** because caching minimal state drops `O(2^N)` to `O(states * work)`.
14. **When you see** *"merge adjacent items / burst balloons / parenthesize `[l..r]`"* → **reach for Interval Split Recursion `dfs(l, r)` trying every split `k` + Memoization** because each subrange `[l..r]` decomposes cleanly into `(l, k)` and `(k+1, r)` in `O(N^3)`.
15. **When you see** *"two players taking turns optimally in a zero-sum game"* → **reach for Negamax Score-Difference Recursion (`max(gain - diff(next))`) + Memoization (or Alpha-Beta Pruning)** because expressing the score from the current player's perspective halves the state space.
16. **When you see** *"deep linear chain `N > 1,000` in Python (or `> 10,000` in JS)"* → **reach for Bottom-Up DP, Explicit `(node, expanded)` Heap Stack, Balanced D&C Halving, or a Trampoline** because hardware call stacks are strictly bounded and Python/V8 do not perform TCO!

---

<a id="44-where-to-go-next"></a>

## 44. Where to Go Next

### Theory

Now that you have mastered recursion from call-stack fundamentals through backtracking, DP, parsing, and runtime internals, put these mental models to work across the full curriculum:

1. **[DSA Courses Catalog](../dsa-courses.html):** Return to the Data Structures & Algorithms hub to explore all DSA courses.
2. **[DSA Course](../dsa-course.html):** Apply your recursion mastery directly inside full Trees, Graphs, Dynamic Programming, Divide & Conquer, and Segment Tree units.
3. **[DSA My Advanced Course](../dsa-my-advanced-course.html):** Practice dozens of full interview-grade Backtracking, Tree, Graph, and DP problem sets with multi-approach solutions.
4. **[Python Documentation — `functools.lru_cache` & `sys.setrecursionlimit`](https://docs.python.org/3/library/functools.html):** Official reference on Python memoization caches, `cache_info()`, and interpreter recursion limits.
5. **[MIT OpenCourseWare 6.006 — Introduction to Algorithms](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/):** Rigorous lectures covering Recursion Trees, the Master Theorem, Dynamic Programming DAGs, and Graph DFS.
6. **[Visualgo — Recursion Tree & DFS/Backtracking Visualizers](https://visualgo.net/):** Interactive step-by-step visual exploration of recursion trees, graph DFS, and sorting algorithms.
