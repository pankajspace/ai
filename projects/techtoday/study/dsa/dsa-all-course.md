<!--
Source: dsa-all-course.html
Title: DSA All Course | TechToday
Description: Data structures and algorithms from basic to advanced: arrays, lists, hashing, trees, heaps, tries, range queries and graphs, then array patterns, sorting, searching, strings, backtracking, greedy, graph algorithms and dynamic programming.
Theme-color: #0b0d10
Stylesheets: dsa-study.css, ../../site-header.css
Scripts: dsa-all-viz.js, dsa-study.js
Body-class: is-all
Back-href: dsa-courses.html
Back-label: DSA Courses
Footer: DSA All Course
-->

Navigation: [TechToday](../../index.html) · [← DSA Courses](dsa-courses.html)

<a id="dsa-all-course"></a>

# DSA All

Start with **Basic** for the structures and patterns you will use every week, then continue to **Advanced** for internals, specialised structures and the full algorithm toolkit. Within each level, data structures come first and algorithms follow; expand any topic, solution or animation to explore step by step.

<a id="table-of-contents"></a>

## Table of Contents

**Basic**

*Unit 1 — Foundations · Complexity*

1. [Time & Space Complexity](#1-time-space-complexity)

*Unit 2 — Data Structures · Arrays, Matrices & Strings*

2. [Arrays & Subarrays](#2-arrays-subarrays)
3. [Matrices & Grids](#3-matrices-grids)
4. [Strings](#4-strings)

*Unit 3 — Data Structures · Linked Lists, Stacks & Queues*

5. [Singly Linked Lists](#5-singly-linked-lists)
6. [Stacks](#6-stacks)
7. [Queues & Circular Queues](#7-queues-circular-queues)

*Unit 4 — Data Structures · Hashing*

8. [Hash Sets & Hash Maps](#8-hash-sets-hash-maps)

*Unit 5 — Data Structures · Trees & Graphs*

9. [Binary & N-ary Trees](#9-binary-n-ary-trees)
10. [Graph Representations](#10-graph-representations)

*Unit 6 — Algorithms · Core Array Patterns*

11. [Prefix Sums & Carry Forward](#11-prefix-sums-carry-forward)
12. [Two Pointers](#12-two-pointers)
13. [Sliding Window](#13-sliding-window)

*Unit 7 — Algorithms · Searching & Simple Sorting*

14. [Linear & Binary Search](#14-linear-binary-search)
15. [Bubble, Selection & Insertion Sort](#15-bubble-selection-insertion-sort)

*Unit 8 — Algorithms · Recursion & Traversal*

16. [Recursion Basics](#16-recursion-basics)
17. [Tree & Graph Traversals](#17-tree-graph-traversals)
18. [Basic Recap](#18-basic-recap)

**Advanced**

*Unit 9 — Data Structures · Linear Structures in Depth*

19. [Doubly, Circular & Random-Pointer Lists](#19-doubly-circular-random-pointer-lists)
20. [Monotonic Stacks](#20-monotonic-stacks)
21. [Expression Evaluation Stacks](#21-expression-evaluation-stacks)
22. [Deques & Monotonic Queues](#22-deques-monotonic-queues)

*Unit 10 — Data Structures · Hash Table Internals*

23. [Hash Table Internals & Ordered Maps](#23-hash-table-internals-ordered-maps)

*Unit 11 — Data Structures · Search Trees*

24. [Binary Search Trees](#24-binary-search-trees)
25. [Balanced Trees & B-Trees](#25-balanced-trees-b-trees)

*Unit 12 — Data Structures · Heaps*

26. [Heaps & Priority Queues](#26-heaps-priority-queues)

*Unit 13 — Data Structures · Tries & Range Queries*

27. [Tries](#27-tries)
28. [Fenwick Trees](#28-fenwick-trees)
29. [Segment Trees](#29-segment-trees)

*Unit 14 — Data Structures · Set Partition & Design*

30. [Union-Find](#30-union-find)
31. [LRU & LFU Caches](#31-lru-lfu-caches)
32. [Snapshot Array, Iterators & Feed Design](#32-snapshot-array-iterators-feed-design)

*Unit 15 — Algorithms · Maths & Bits*

33. [Recurrences, Master Theorem & Memory](#33-recurrences-master-theorem-memory)
34. [Modular Arithmetic, GCD & Exponentiation](#34-modular-arithmetic-gcd-exponentiation)
35. [Primes, Sieves & Combinatorics](#35-primes-sieves-combinatorics)
36. [Bit Manipulation](#36-bit-manipulation)

*Unit 16 — Algorithms · Advanced Array Patterns*

37. [Kadane's Algorithm & Variants](#37-kadanes-algorithm-variants)
38. [Contribution, Difference Arrays & 2D Prefix Sums](#38-contribution-difference-arrays-2d-prefix-sums)
39. [Voting, Index Marking & Shuffling](#39-voting-index-marking-shuffling)
40. [Matrix Transformations](#40-matrix-transformations)
41. [Intervals & Sweep Line](#41-intervals-sweep-line)

*Unit 17 — Algorithms · Advanced Searching*

42. [Rotated, Jump & Interpolation Search](#42-rotated-jump-interpolation-search)
43. [Binary Search on Answer](#43-binary-search-on-answer)

*Unit 18 — Algorithms · Advanced Sorting*

44. [Merge Sort & Inversions](#44-merge-sort-inversions)
45. [Quick Sort, 3-Way Partition & Quickselect](#45-quick-sort-3-way-partition-quickselect)
46. [Shell, Heap, Hybrid & Custom Sorts](#46-shell-heap-hybrid-custom-sorts)
47. [Counting, Radix, Bucket & Cyclic Sort](#47-counting-radix-bucket-cyclic-sort)

*Unit 19 — Algorithms · Strings*

48. [Palindromes & Manacher's Algorithm](#48-palindromes-manachers-algorithm)
49. [Rabin-Karp & KMP](#49-rabin-karp-kmp)

*Unit 20 — Algorithms · Recursion & Backtracking*

50. [Recursion Patterns](#50-recursion-patterns)
51. [Tail Calls, Trampolines & Recursion to Iteration](#51-tail-calls-trampolines-recursion-to-iteration)
52. [Subsets, Combinations & Permutations](#52-subsets-combinations-permutations)
53. [Constraint Satisfaction & Grid Backtracking](#53-constraint-satisfaction-grid-backtracking)

*Unit 21 — Algorithms · Greedy & Heap Patterns*

54. [Greedy Algorithms](#54-greedy-algorithms)
55. [Heap Patterns](#55-heap-patterns)

*Unit 22 — Algorithms · Trees*

56. [Morris Traversal, Tree Metrics & Paths](#56-morris-traversal-tree-metrics-paths)
57. [Tree Construction, Serialization & LCA](#57-tree-construction-serialization-lca)

*Unit 23 — Algorithms · Graphs*

58. [Connectivity, Flood Fill & BFS Variants](#58-connectivity-flood-fill-bfs-variants)
59. [Cycles, Colouring & Topological Sort](#59-cycles-colouring-topological-sort)
60. [Shortest Paths](#60-shortest-paths)
61. [Minimum Spanning Trees](#61-minimum-spanning-trees)
62. [Network Flow](#62-network-flow)

*Unit 24 — Algorithms · Dynamic Programming & Games*

63. [DP Foundations & 1D DP](#63-dp-foundations-1d-dp)
64. [Longest Increasing Subsequence](#64-longest-increasing-subsequence)
65. [Grid DP & Catalan Numbers](#65-grid-dp-catalan-numbers)
66. [Knapsack](#66-knapsack)
67. [DP on Strings](#67-dp-on-strings)
68. [Partition & Interval DP](#68-partition-interval-dp)
69. [DP on Trees & Graphs](#69-dp-on-trees-graphs)
70. [Digit & Bitmask DP](#70-digit-bitmask-dp)
71. [Game Theory: Minimax & Alpha-Beta](#71-game-theory-minimax-alpha-beta)

*Unit 25 — Synthesis · Choosing & Applying*

72. [Multi-Approach Comparisons](#72-multi-approach-comparisons)
73. [Problem-Solving Playbook](#73-problem-solving-playbook)
74. [Mental Models & Visualisation Guide](#74-mental-models-visualisation-guide)
75. [Tips, Heuristics & Common Pitfalls](#75-tips-heuristics-common-pitfalls)
76. [Cheat Sheet & Where to Go Next](#76-cheat-sheet-where-to-go-next)

---

<a id="basic"></a>

## Basic

The structures and patterns you will use every week: complexity, arrays, strings, lists, stacks, queues, hashing, trees and graphs, then the core algorithms that run on them. After Basic you can solve most everyday interview and on-the-job problems.

<a id="unit-1"></a>

## Unit 1 — Foundations · Complexity

How to measure code before writing it. Every later topic is judged with these tools.

<a id="1-time-space-complexity"></a>

## 1. Time & Space Complexity

### Theory

- **Constant** `O(1)` <!-- great -->
- **Logarithmic** `O(log N)` <!-- great -->
- **Linear** `O(N)` <!-- good -->
- **Linearithmic** `O(N log N)` <!-- ok -->
- **Quadratic** `O(N^2)` <!-- bad -->
- **Exponential** `O(2^N)` <!-- bad -->

Time complexity describes how the number of steps grows as the input grows. Space complexity describes how the extra memory grows. Neither measures seconds: they measure the **shape of growth**, which stays the same on every machine.

1. **Count steps as a function of `N`.** One loop over the input is `N` steps; a loop inside a loop is `N * N`.
2. **Keep the fastest-growing term.** `3N^2 + 5N + 20` becomes `O(N^2)`, because the other terms stop mattering once `N` is large.
3. **Drop constant factors.** `O(3N)` and `O(N)` have the same shape: doubling `N` doubles both.
4. **Name every independent input.** Looping over `A` and then `B` is `O(N + M)`, not `O(N)`.
5. **Count only extra memory for space.** The input itself is usually excluded; the recursion stack is always included.

<a id="1-time-space-complexity-reading-complexity-from-code"></a>

#### Reading complexity from code

1. Statements in sequence add: `O(N) + O(N) = O(N)`.
2. Nested loops multiply: `O(N) * O(M) = O(N * M)`.
3. A variable that halves or doubles each step gives `O(log N)`.
4. A loop over `N` items with a halving loop inside gives `O(N log N)`.
5. A triangular loop, `j` from `i` to `N`, runs `N(N + 1) / 2` times, which is still `O(N^2)`.

```text
Steps for N = 1,000,000
O(log N)     about 20
O(N)         1,000,000
O(N log N)   about 20,000,000
O(N^2)       1,000,000,000,000   <- far too slow
```

> **Analogy** 📖
>
> **Picture it — a phone book**
>
> Finding a name by reading every page is `O(N)`. Opening the middle and discarding half each time is `O(log N)`: doubling the book adds only one more look. To visualise any algorithm, ask what happens to the work when the input doubles.

> **Interactive animation:** `all-t01-growth`

<a id="1-time-space-complexity-best-average-worst-and-amortized"></a>

#### Best, average, worst and amortized

1. **Best case** is the luckiest input: linear search finds the target first, `O(1)`.
2. **Worst case** is the promise you can rely on: the target is last or missing, `O(N)`. Quote this one unless asked otherwise.
3. **Average case** averages over typical inputs, such as `O(N log N)` for quick sort.
4. **Amortized cost** averages over a sequence of operations. A dynamic array append is occasionally `O(N)` because it copies, yet `N` appends together cost under `3N` writes, so each is `O(1)` amortized.

<a id="1-time-space-complexity-using-constraints-to-choose-an-approach"></a>

#### Using constraints to choose an approach

1. A judge or service typically allows around `10^7` to `10^8` simple steps per second.
2. `N <= 20` permits `O(2^N)`: subsets and bitmasks.
3. `N <= 500` permits `O(N^3)`; `N <= 5,000` permits `O(N^2)`.
4. `N <= 10^6` needs `O(N log N)` or `O(N)`.
5. `N` around `10^18` needs `O(log N)` or a formula.

```python
def count_halvings(n):
    steps = 0
    while n > 1:
        n //= 2      # the problem halves, so the loop runs log2(n) times
        steps += 1
    return steps

print(count_halvings(1024))  # 10
print(count_halvings(1_000_000))  # 19
```

> **Tip**
>
> Read the constraint line before the problem. It often tells you the target complexity, and that narrows the technique to two or three candidates.

> **Warning**
>
> Built-in calls hide loops. `x in some_list`, slicing and string concatenation are all `O(N)`, so using one inside a loop can quietly produce `O(N^2)`.

> **Interview**
>
> State time and space for every solution without being asked, and say what `N` is. Then name the bottleneck: the step you would attack to go faster.

### Questions

1. Count the steps of a halving inner loop

For each `i` from `1` to `N`, an inner loop starts at `N` and halves until it reaches `0`. How many times does the inner body run, and what is the complexity?

```text
N = 8: the inner loop visits 8, 4, 2, 1 -> 4 steps
Outer loop runs 8 times -> 8 * 4 = 32 steps
```

<a id="1-time-space-complexity-q1-count-by-simulation"></a>

#### 1. Count by simulation **T(N log N), S(1)**

Draw the inner loop as a line that is cut in half each time. The invariant is that after `k` steps `N / 2^k` remains, so it ends after about `log2 N` steps. The outer loop just repeats that `N` times.

```python
# Approach: Count by simulation
def count_steps(n):
    total = 0
    for _ in range(n):
        j = n
        while j > 0:
            total += 1
            j //= 2
    return total

print(count_steps(8))  # 32
print(count_steps(1000))  # 10000

# Time Complexity: O(N log N) - N outer passes, each with floor(log2 N) + 1 halvings
# Space Complexity: O(1) - two counters
```

```javascript
// Approach: Count by simulation
function countSteps(n) {
    let total = 0;
    for (let i = 0; i < n; i++) {
        for (let j = n; j > 0; j = Math.floor(j / 2)) total++;
    }
    return total;
}

console.log(countSteps(8));  // 32
console.log(countSteps(1000));  // 10000

// Time Complexity: O(N log N) - N outer passes, each with floor(log2 N) + 1 halvings
// Space Complexity: O(1) - two counters
```

<a id="1-time-space-complexity-q1-use-the-formula"></a>

#### 2. Use the formula **T(log N), S(1)**

Every outer pass does identical work, so count one pass and multiply. **Tip:** `floor(log2 N) + 1` is exactly the number of binary digits of `N`.

```python
# Approach: Use the formula
def count_steps(n):
    return n * n.bit_length()

print(count_steps(8))  # 32
print(count_steps(1000))  # 10000

# Time Complexity: O(log N) - the bit length is found by halving once
# Space Complexity: O(1) - a single counter
```

```javascript
// Approach: Use the formula
function countSteps(n) {
    return n * n.toString(2).length;
}

console.log(countSteps(8));  // 32
console.log(countSteps(1000));  // 10000

// Time Complexity: O(log N) - the bit length is found by halving once
// Space Complexity: O(1) - a single counter
```

> **Interactive animation:** `all-t01-halving`

2. Sum of the first N natural numbers

Given `N`, return `1 + 2 + ... + N`. Compare a loop with a formula.

<a id="1-time-space-complexity-q2-running-loop"></a>

#### 1. Running loop **T(N), S(1)**

The direct reading of the problem: hold a running total. It is correct but does `N` steps for an answer that depends only on `N`.

```python
# Approach: Running loop
def sum_loop(n):
    total = 0
    for value in range(1, n + 1):
        total += value
    return total

print(sum_loop(10))  # 55
print(sum_loop(100))  # 5050

# Time Complexity: O(N) - one addition per number
# Space Complexity: O(1) - one accumulator
```

```javascript
// Approach: Running loop
function sumLoop(n) {
    let total = 0;
    for (let value = 1; value <= n; value++) total += value;
    return total;
}

console.log(sumLoop(10));  // 55
console.log(sumLoop(100));  // 5050

// Time Complexity: O(N) - one addition per number
// Space Complexity: O(1) - one accumulator
```

<a id="1-time-space-complexity-q2-pairing-formula"></a>

#### 2. Pairing formula **T(1), S(1)**

Picture the numbers in a row and pair the ends: `1 + N`, `2 + (N - 1)` and so on. Every pair sums to `N + 1` and there are `N / 2` pairs. This same formula counts pairs and subarrays later.

```python
# Approach: Pairing formula
def sum_formula(n):
    return n * (n + 1) // 2

print(sum_formula(10))  # 55
print(sum_formula(100))  # 5050

# Time Complexity: O(1) - a fixed number of arithmetic operations
# Space Complexity: O(1) - no extra storage
```

```javascript
// Approach: Pairing formula
function sumFormula(n) {
    return (n * (n + 1)) / 2;
}

console.log(sumFormula(10));  // 55
console.log(sumFormula(100));  // 5050

// Time Complexity: O(1) - a fixed number of arithmetic operations
// Space Complexity: O(1) - no extra storage
```

> **Interactive animation:** `all-t01-pairing`

3. Why appending to a dynamic array is O(1) amortized

A dynamic array starts with capacity `1` and doubles when full, copying every element. How many element copies happen over `N` appends?

```text
Appends 1..8 -> copies happen at sizes 1, 2, 4 -> 1 + 2 + 4 = 7 copies
```

<a id="1-time-space-complexity-q3-simulate-the-growth"></a>

#### Simulate the growth **T(N), S(1)**

Track two numbers: size and capacity. Copies follow `1 + 2 + 4 + ...`, a sum that is always less than twice its last term. **Watch out:** growing by a fixed amount instead of doubling makes the total `O(N^2)`.

```python
# Approach: Simulate the growth
def count_copies(n):
    size, capacity, copies = 0, 1, 0
    for _ in range(n):
        if size == capacity:
            copies += size       # move every existing element
            capacity *= 2
        size += 1
    return copies

print(count_copies(8))  # 7
print(count_copies(1000), count_copies(1000) < 2 * 1000)  # 1023 True

# Time Complexity: O(N) - N appends plus fewer than 2N copies
# Space Complexity: O(1) - only counters are kept
```

```javascript
// Approach: Simulate the growth
function countCopies(n) {
    let size = 0, capacity = 1, copies = 0;
    for (let i = 0; i < n; i++) {
        if (size === capacity) {
            copies += size;      // move every existing element
            capacity *= 2;
        }
        size++;
    }
    return copies;
}

console.log(countCopies(8));  // 7
console.log(countCopies(1000), countCopies(1000) < 2 * 1000);  // 1023 true

// Time Complexity: O(N) - N appends plus fewer than 2N copies
// Space Complexity: O(1) - only counters are kept
```

> **Interactive animation:** `all-t01-amortized`

<a id="unit-2"></a>

## Unit 2 — Data Structures · Arrays, Matrices & Strings

Contiguous storage: the structure behind most problems and most other structures.

<a id="unit-3"></a>

## Unit 3 — Data Structures · Linked Lists, Stacks & Queues

Structures defined by how elements are linked and in what order they leave.

<a id="unit-4"></a>

## Unit 4 — Data Structures · Hashing

Trading memory for constant-time lookup.

<a id="unit-5"></a>

## Unit 5 — Data Structures · Trees & Graphs

Structures that model hierarchy and arbitrary connections.

<a id="unit-6"></a>

## Unit 6 — Algorithms · Core Array Patterns

Three patterns that turn quadratic scans into linear ones.

<a id="unit-7"></a>

## Unit 7 — Algorithms · Searching & Simple Sorting

Finding things quickly, and the three sorts that explain what sorting costs.

<a id="unit-8"></a>

## Unit 8 — Algorithms · Recursion & Traversal

Solving a problem through smaller copies of itself, then visiting every node of a tree or graph.

---

<a id="advanced"></a>

## Advanced

Internals, specialised structures and the full algorithm toolkit: balanced trees, range queries, design problems, number theory, advanced sorting, backtracking, greedy, graph algorithms and dynamic programming.

<a id="unit-9"></a>

## Unit 9 — Data Structures · Linear Structures in Depth

Two-way links, monotonic order and expression stacks.

<a id="unit-10"></a>

## Unit 10 — Data Structures · Hash Table Internals

What happens inside a map when keys collide and the table fills up.

<a id="unit-11"></a>

## Unit 11 — Data Structures · Search Trees

Keeping data sorted while it changes.

<a id="unit-12"></a>

## Unit 12 — Data Structures · Heaps

Fast access to the smallest or largest element and nothing more.

<a id="unit-13"></a>

## Unit 13 — Data Structures · Tries & Range Queries

Trees specialised for prefixes and for questions about ranges.

<a id="unit-14"></a>

## Unit 14 — Data Structures · Set Partition & Design

Tracking groups, and combining simple structures into caches, versioned arrays and feeds.

<a id="unit-15"></a>

## Unit 15 — Algorithms · Maths & Bits

The number tools behind hashing, counting problems and compact state.

<a id="unit-16"></a>

## Unit 16 — Algorithms · Advanced Array Patterns

Running state, contribution counting, in-place tricks and interval sweeps.

<a id="unit-17"></a>

## Unit 17 — Algorithms · Advanced Searching

Binary search beyond a plain sorted array.

<a id="unit-18"></a>

## Unit 18 — Algorithms · Advanced Sorting

Divide-and-conquer sorts, production hybrids and sorts that never compare.

<a id="unit-19"></a>

## Unit 19 — Algorithms · Strings

Linear-time palindromes and pattern matching.

<a id="unit-20"></a>

## Unit 20 — Algorithms · Recursion & Backtracking

Recursion as a design tool, how the runtime executes it, and systematic search.

<a id="unit-21"></a>

## Unit 21 — Algorithms · Greedy & Heap Patterns

When the best local choice is provably safe, and how a heap keeps finding it.

<a id="unit-22"></a>

## Unit 22 — Algorithms · Trees

Traversal without a stack, path metrics, rebuilding trees and finding ancestors.

<a id="unit-23"></a>

## Unit 23 — Algorithms · Graphs

Reachability, ordering, shortest routes, cheapest networks and maximum flow.

<a id="unit-24"></a>

## Unit 24 — Algorithms · Dynamic Programming & Games

From one-dimensional recurrences to bitmask states and adversarial search.

<a id="unit-25"></a>

## Unit 25 — Synthesis · Choosing & Applying

Comparing approaches on the same problem, then the reference toolkit.
